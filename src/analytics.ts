type AnalyticsValue = string | number | boolean
type AnalyticsProperties = Record<string, AnalyticsValue>
type PendingEvent = { name: string; properties?: AnalyticsProperties }

declare global {
  interface Window {
    umami?: { track: (name: string, properties?: AnalyticsProperties) => void }
  }
}

const scriptUrl = import.meta.env.VITE_ANALYTICS_SCRIPT_URL?.trim()
const websiteId = import.meta.env.VITE_ANALYTICS_WEBSITE_ID?.trim()
const enabledInDevelopment = import.meta.env.VITE_ANALYTICS_ENABLE_IN_DEV === 'true'
const enabled = Boolean(scriptUrl && websiteId) && (import.meta.env.PROD || enabledInDevelopment)
const pendingEvents: PendingEvent[] = []
const maxPendingEvents = 100

const flushPendingEvents = () => {
  if (!window.umami) return
  pendingEvents.splice(0).forEach(({ name, properties }) => window.umami?.track(name, properties))
}

export const initializeAnalytics = () => {
  if (!enabled || document.querySelector('script[data-analytics-provider]')) return

  const script = document.createElement('script')
  script.async = true
  script.defer = true
  script.src = scriptUrl!
  script.dataset.websiteId = websiteId!
  script.dataset.analyticsProvider = 'umami'
  script.addEventListener('load', flushPendingEvents, { once: true })
  document.head.appendChild(script)
}

export const trackEvent = (name: string, properties?: AnalyticsProperties) => {
  if (!enabled) return
  if (window.umami) {
    window.umami.track(name, properties)
    return
  }
  if (pendingEvents.length >= maxPendingEvents) pendingEvents.shift()
  pendingEvents.push({ name, properties })
}