export type AnalyticsEventName =
  | 'concierge_opened'
  | 'service_selected'
  | 'whatsapp_clicked'
  | 'email_clicked'

export function trackEvent(
  eventName: AnalyticsEventName,
  properties?: Record<string, string | number | boolean>,
) {
  if (typeof window === 'undefined') return

  const payload = {
    event: eventName,
    path: window.location.pathname,
    ...properties,
  }

  const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag
  if (typeof gtag === 'function') {
    gtag('event', eventName, payload)
  }
}
