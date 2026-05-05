import LegalPageLayout, { LegalSection, P, A } from '@/components/LegalPageLayout'

export const metadata = {
  title: 'Refund Policy — Meiro',
  description: 'Meiro refund policy for subscriptions and payments.',
}

export default function RefundPolicyPage() {
  return (
    <LegalPageLayout title="Refund Policy">

      <LegalSection heading="1. Introduction">
        <P>Meiro is an AI-powered builder for quizzes and tests. Our platform allows users to create interactive content such as tests, quizzes, and text games (soon) with ease. We aim to provide an all-in-one platform for impactful content that educates, entertains, and engages audiences.</P>
      </LegalSection>

      <LegalSection heading="2. Free Trial">
        <P>We offer a 10-day free trial for users to experience the features and benefits of Meiro without any commitment.</P>
      </LegalSection>

      <LegalSection heading="3. Payment Plans">
        <P>We offer four distinct payment plans:</P>
        <P>— Manual Plan: $19/month (monthly) or $12/month (annually)</P>
        <P>— AI Magic Plan: $39/month (monthly) or $24/month (annually)</P>
        <P>— AI Magic Max Plan: $69/month (monthly) or $42/month (annually)</P>
        <P>Opting for an annual payment allows you to save 40% compared to monthly payments.</P>
      </LegalSection>

      <LegalSection heading="4. Refund Policy">
        <P>For annual plans and Lifetime Access: We offer a 14-day refund period from the date of purchase. If you&apos;re not satisfied with our service, you can request a full refund within this period.</P>
        <P>For monthly plans: We operate on a no-refund policy.</P>
      </LegalSection>

      <LegalSection heading="5. Non-refundable Situations">
        <P>Refunds will not be granted in the following situations:</P>
        <P>— If you purchase a monthly plan.</P>
        <P>— If you fail to cancel your subscription before its renewal.</P>
        <P>— Claims of unused time on the platform.</P>
        <P>— Change of mind after purchase.</P>
        <P>— If it&apos;s been more than 14 days after the purchase of an annual subscription or Lifetime Access.</P>
      </LegalSection>

      <LegalSection heading="6. Refund Processing">
        <P>Once a refund is approved, it will be processed within 24 hours. Please note that the exact processing time may vary depending on your bank, and the amount will be credited to the original payment method used during the purchase.</P>
      </LegalSection>

      <LegalSection heading="7. Service Access After Cancellation">
        <P>If you decide to cancel your subscription, here&apos;s what you can expect regarding your challenges and account features:</P>
        <P>Creation and Publishing: Post-cancellation, you will lose the ability to create and publish any new challenges.</P>
        <P>Disabling and Unpublishing: All active challenges you have at the time of cancellation will be automatically disabled and unpublished. This ensures that no new participants can join or engage with these challenges.</P>
        <P>Generation and Regeneration: The generation and regeneration buttons will become unavailable once your subscription is canceled.</P>
        <P>Analytics and Data Files: Even after cancellation, you will retain access to the Analytics feature. This allows you to monitor the performance and engagement levels of your challenges. You will also have the capability to download data in .csv file format.</P>
        <P>Viewing Challenges and Content: You can still view all your challenges and the content generated during your subscription period. This ensures you can revisit and track the progress of your past challenges.</P>
      </LegalSection>

      <LegalSection heading="8. Automatic Renewals">
        <P>Users are responsible for canceling automatic renewals before the renewal date. Refunds will not be issued for failure to cancel in time.</P>
      </LegalSection>

      <LegalSection heading="9. Currency">
        <P>All refunds will be processed in US Dollars.</P>
      </LegalSection>

      <LegalSection heading="10. Contact Us">
        <P>For any questions or to request a refund, please reach out to us through online chat or by emailing <A href="mailto:care@meiro.cc">care@meiro.cc</A></P>
      </LegalSection>

      <LegalSection heading="11. Changes to This Policy">
        <P>We reserve the right to update this Refund Policy as necessary. Any changes will be updated on the Meiro website and in our Help Center.</P>
        <P>We only give refunds if you can&apos;t use or access our service for a long time because of a technical problem. If this happens, please email <A href="mailto:care@meiro.cc">care@meiro.cc</A></P>
      </LegalSection>

    </LegalPageLayout>
  )
}
