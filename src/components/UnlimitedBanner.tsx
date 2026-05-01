/* The "Meiro is completely unlimited" banner */

export default function UnlimitedBanner() {
  return (
    <section
      style={{
        backgroundColor: '#0e0f0f',
        width: '100%',
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '0',
        gap: '10px',
      }}
    >
      <div
        style={{
          backgroundColor: '#171818',
          borderRadius: '42px',
          width: '1200px',
          maxWidth: 'calc(100% - 48px)',
          height: '174px',
          position: 'relative',
          overflow: 'hidden',
          flexShrink: 0,
        }}
      >
        {/* Text content — left side */}
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '60px',
            transform: 'translateY(-50%)',
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            gap: '70px',
            overflow: 'hidden',
            zIndex: 1,
          }}
        >
          {/* Heading */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              gap: '0',
            }}
          >
            <span
              style={{
                fontFamily: '"TT Hoves DemiBold", sans-serif',
                fontSize: '32px',
                fontWeight: 400,
                lineHeight: '140%',
                color: '#fff',
                whiteSpace: 'pre-wrap',
                wordBreak: 'break-word',
                width: '390px',
              }}
            >
              Meiro is completely{'\n'}unlimited
            </span>
          </div>

          {/* Description */}
          <p
            style={{
              fontFamily: '"TT Hoves Regular", sans-serif',
              fontSize: '18px',
              fontWeight: 400,
              lineHeight: '150%',
              color: '#ced1d1',
              maxWidth: '390px',
              whiteSpace: 'pre-wrap',
              wordBreak: 'break-word',
            }}
          >
            {`Don't worry about the number of quizzes and tests, questions, views, and the number of completions. Feel free!`}
          </p>
        </div>

        {/* Gradient shape — right side (SVG from Framer) */}
        <svg
          width="811"
          height="215"
          viewBox="0 0 811 215"
          fill="none"
          style={{
            position: 'absolute',
            top: '50%',
            right: '-491px',
            transform: 'translateY(-50%)',
            pointerEvents: 'none',
            zIndex: 0,
          }}
        >
          <path
            d="M148.911 0H811v113.976H192.042c-19.33 0-35 15.67-35 35V215H0V100.694h113.911c19.33 0 35-15.67 35-35V0Z"
            fill="url(#ug)"
          />
          <defs>
            <linearGradient id="ug" x1="-14.5" y1="226" x2="208.031" y2="-103.911" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FED8ED"/>
              <stop offset=".572" stopColor="#FFE0C9"/>
              <stop offset="1" stopColor="#D5FE52"/>
            </linearGradient>
          </defs>
        </svg>
      </div>
    </section>
  )
}
