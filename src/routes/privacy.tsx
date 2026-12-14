import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/privacy')({
  component: PrivacyPage,
})

function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12 text-neutral-900">
      <h1 className="text-3xl font-semibold tracking-tight">Privacy Policy</h1>
      <p className="mt-4 text-base leading-relaxed">
        NyumbaCare Kenya respects your privacy and keeps client properties and
        personal details discreet. We only collect minimal, privacy-safe
        website usage counts (such as page visits, concierge opens, service
        selections, and WhatsApp or email link clicks) and the information you
        choose to share when contacting us.
      </p>
      <h2 className="mt-8 text-xl font-semibold">How We Use Information</h2>
      <p className="mt-2 text-base leading-relaxed">
        We use inquiry details to respond to cleaning and home-care requests,
        and we use lightweight event counts to understand how visitors use the
        site in line with Kenya&apos;s Data Protection Act, 2019 and core
        data-protection principles.
      </p>
      <h2 className="mt-8 text-xl font-semibold">Contact &amp; Requests</h2>
      <p className="mt-2 text-base leading-relaxed">
        To ask a privacy question or request updates or removal of inquiry
        details, reach out via{' '}
        <a className="underline" href="mailto:info@nyumbacarekenya.co.ke">
          info@nyumbacarekenya.co.ke
        </a>{' '}
        or WhatsApp at +254 184 172 735.
      </p>
    </main>
  )
}
