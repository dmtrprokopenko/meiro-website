# meiro-website — Claude project context

## Что это

Перенос маркетингового сайта **meiro.cc** из Framer в **Next.js 15 App Router**.
Ориентир — живой сайт `https://meiro.cc` (Framer-оригинал).

Dev-сервер: `npm run dev` → `http://localhost:3000`
Запустить сервер можно через `server.command` в корне проекта.

---

## Стек

| Слой | Технология |
|---|---|
| Фреймворк | Next.js 15.3.1, App Router, React 19 |
| Язык | TypeScript |
| Стили | Tailwind CSS 3 + inline styles (mix) |
| Анимации | framer-motion 12 |
| Шрифты | TT Hoves Regular / Medium / DemiBold (woff, self-hosted) |
| Деплой | Vercel (предполагается) |

---

## Структура файлов

```
src/
  app/
    layout.tsx          — root layout, metadata, globals.css импорт
    page.tsx            — главная страница (порядок секций ниже)
    globals.css         — шрифты, CSS-переменные, утилиты, nav/tooltip/pricing CSS
  components/
    Header.tsx
    HeroSection.tsx
    ReviewsSection.tsx      ← много работы, см. ниже
    FeaturesScrollSection.tsx
    UnlimitedBanner.tsx
    FeaturesGridSection.tsx
    UseCasesSection.tsx
    Footer.tsx
    LegalPageLayout.tsx
    PricingClient.tsx       — клиентский компонент с логикой цен
    StatsBenefitsStrip.tsx
    UseCaseHeroSection.tsx
public/
  fonts/   — TTHoves-Regular/Medium/DemiBold.woff
  images/  — все растровые и svg-ассеты
  video/   — hero-full.webm, hero.mp4
```

### Порядок секций на главной (page.tsx)

```
Header → HeroSection → ReviewsSection
  → [divider 1px #202222, ширина 83%]
  → FeaturesScrollSection → UnlimitedBanner
  → FeaturesGridSection → UseCasesSection → Footer
```

---

## Дизайн-система

### Цвета (tailwind.config.ts + в коде)

| Токен | HEX / RGB |
|---|---|
| `m-900` / фон страницы | `#0e0f0f` |
| `m-800` / фон карточек | `#171818` |
| `m-700` | `#202222` |
| `m-600` / разделители | `#2e3030` |
| `m-100` / вторичный текст | `#ced1d1` |
| `lime-primary` / акцент | `#d5fe52` |
| TrustPilot green | `rgb(0, 182, 122)` |
| G2 red | `rgb(255, 73, 44)` |
| `meiro-red` | `#FF7C7C` |

### Шрифты

В коде используются строковые имена семейств:
- `'TT Hoves Regular'` — основной текст
- `'TT Hoves Medium'` — заголовки, названия, UI-элементы
- `'TT Hoves DemiBold'` — жирные акценты

Tailwind-утилиты: `.font-regular`, `.font-medium`, `.font-demibold`

### Сетка и отступы

- Внешний горизонтальный padding секций: `px-3 md:px-6` (12px / 24px)
- Максимальная ширина контейнера: `1280px` (в некоторых секциях `1200px`)
- Страница: `max-width: 100%` с центровкой через `margin: 0 auto`

---

## MCP-серверы доступные в проекте

### 1. `mcp__chrome-devtools__*` — Chrome DevTools

Используется для:
- Снятия скриншотов (`take_screenshot`)
- Инспекции DOM, вычисленных стилей, размеров элементов (`evaluate_script`)
- Навигации по страницам (`navigate_page`, `list_pages`)
- Измерения пиксельных значений на живом сайте meiro.cc

Типичный рабочий процесс: открыть `https://meiro.cc` в Chrome → делать скриншоты / evaluate JS → сравнивать с localhost:3000.

**Пример измерения элемента:**
```js
// в evaluate_script:
const el = document.querySelector('.some-selector')
const r = el.getBoundingClientRect()
JSON.stringify({ w: r.width, h: r.height, top: r.top, left: r.left })
```

### 2. `mcp__unframer__*` — Unframer (Framer export)

Доступ к оригинальному Framer-проекту через API.
Используется для получения XML-структуры нод, когда непонятно как устроен оригинал.

Ключевые инструменты:
- `getProjectXml` — весь проект
- `getNodeXml` — конкретная нода
- `getProjectWebsiteUrl` — URL живого Framer-сайта

### 3. `mcp__figma__*` — Figma

Для работы с Figma-файлами (если появятся).
- `get_design_context` — получить код + скриншот нода
- `get_screenshot` — снять скриншот фрейма

### 4. `mcp__Claude_in_Chrome__*` — Claude in Chrome

Альтернативный браузер-контроль (иногда доступен вместо devtools).

---

## ReviewsSection — детали реализации

Самый сложный компонент, много итераций.

### Структура (desktop)

```
section#review
  └── div (max-width 1280px)
        ├── h2 "Loved by 30,000+ happy users"
        └── div.hidden.md:flex [row, gap: 72px]
              ├── LEFT col [width: 520px, flexShrink: 0]
              │     ├── G2 badge + TrustPilot badge [gap: 18px]
              │     └── G2 award badges row [gap: 24px]
              └── RIGHT col [flex: 1 0 0, gap: 8px]
                    ├── Carousel (drag-enabled, full-width slides)
                    └── Dot indicators
```

### Карусель — ключевые решения

- Слайды: `flex: '0 0 100%'` — каждый занимает 100% ширины контейнера
- Drag: Pointer Events API (`onPointerDown/Move/Up/Cancel/Leave`)
  - `e.preventDefault()` в onPointerDown — блокирует нативный drag изображений
  - `el.style.scrollSnapType = 'none'` во время drag, восстанавливается в endDrag
  - `setPointerCapture` — удерживает pointer даже вне элемента
  - После реального drag: window-level click suppression (once, capture) — предотвращает случайный переход по Link
- Автоплей: `AUTOPLAY_MS = 7500`, `setInterval(advance, 7500)`
- `advance()` читает позицию из DOM (`el.scrollLeft`), **не из state** — избегает гонок
- `setActiveIndex(next)` вызывается **сразу** в `advance()`, до начала scroll-анимации — точки переключаются синхронно с картой
- `handleScroll` дебаунсирован 120ms — не мигает в середине анимации

### Dot-индикаторы

- Внешний wrapper: `gap: 0`
- Каждая кнопка: `padding: '14px 4px'` — расширяет зону клика без увеличения точки
- Активная точка: `width: 20px`, неактивная: `8px`, `height: 8px`, `borderRadius: 4px`
- Переход: `transition: 'width 0.3s ease, background-color 0.3s ease'`

### Данные отзывов и цвета звёзд

| Имя | Аватар | Цвет звёзд |
|---|---|---|
| Luke S. | `/images/avatar-2.webp` | `rgb(0, 182, 122)` (TrustPilot green) |
| Steve Smith | `/images/avatar-1.jpg` | `rgb(255, 73, 44)` (G2 red) |
| Calvin H. | `/images/avatar-3.png` | `rgb(0, 182, 122)` (TrustPilot green) |

### SVG-ассеты ReviewsSection

| Файл | Размер | Что это |
|---|---|---|
| `/images/trustpilot-logo.svg` | 32×32 | TrustPilot звезда (зелёная) |
| `/images/g2-logo.svg` | 32×32 | G2 логотип |
| `/images/g2-badge-1.svg` | 87×100 | G2 High Performer Winter 2025 |
| `/images/g2-badge-2.svg` | 87×100 | G2 High Performer Spring 2025 |
| `/images/g2-badge-3.svg` | 87×100 | G2 High Performer Spring 2025 SB |

---

## Известные gotcha и решённые баги

### `overflow-x: clip` на body (не `hidden`)
`overflow-x: hidden` создаёт scroll container → ломает `position: sticky` и `IntersectionObserver`. Используем `overflow-x: clip`.

### Pricing — gradient border через `::before` + mask
Animated border на featured-карточке реализован через CSS `mask-composite: exclude` (не через `box-shadow` или `outline`). Класс `.pricing-featured-card`.

### Carousel — порядок слайдов 1→3→2 (баг, решён)
Гонка между `setInterval` и `handleScroll`. Решение: `advance()` читает позицию из DOM, `handleScroll` дебаунсирован.

### Drag мышью не работает (решён)
Native image drag перехватывал pointer. Решение: `e.preventDefault()` в `onPointerDown`.

### Scroll-snap vs ручной scrollLeft конфликт (решён)
`scrollSnapType` отключается на время drag, восстанавливается в `endDrag`.

---

## Типичные команды

```bash
# Dev-сервер
npm run dev

# TypeScript check
npx tsc --noEmit

# Lint
npm run lint

# Скопировать ассет с Desktop в public
cp ~/Desktop/file.svg public/images/file.svg
```

---

## Как инспектировать оригинал на meiro.cc

1. Открыть Chrome, перейти на `https://meiro.cc`
2. Использовать `mcp__chrome-devtools__take_screenshot` для скриншота
3. Использовать `mcp__chrome-devtools__evaluate_script` для измерения элементов
4. Сравнить с `http://localhost:3000` (второй скриншот)

Пример JS для измерения gap между элементами:
```js
const items = document.querySelectorAll('.selector > *')
const a = items[0].getBoundingClientRect()
const b = items[1].getBoundingClientRect()
b.top - a.bottom  // вертикальный gap
b.left - a.right  // горизонтальный gap
```
