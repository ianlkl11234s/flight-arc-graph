import { readAnalyticsChoice } from "../privacy/analyticsChoice";

const measurementId = "G-HRQ0W1G983";
const productionOrigin = "https://flight-arc.itsmigu.com";

const disableKey = `ga-disable-${measurementId}`;

export function isAnalyticsPage() {
  return import.meta.env.PROD && typeof window !== "undefined"
    && location.origin === productionOrigin && window.top === window;
}

function gtag(..._args: unknown[]) {
  (window as Window & { dataLayer?: IArguments[] }).dataLayer?.push(arguments);
}

/** Loads GA only after an explicit choice, and only on the canonical production origin. */
export function initGoogleAnalytics() {
  if (!isAnalyticsPage() || readAnalyticsChoice() !== "granted") return;
  if (document.getElementById(measurementId)) {
    if (Reflect.get(window, disableKey)) {
      Object.assign(window, { [disableKey]: false });
      gtag("consent", "update", { analytics_storage: "granted" });
    }
    return;
  }

  const host = window as Window & { dataLayer?: IArguments[] };
  host.dataLayer ??= [];
  gtag("consent", "default", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  gtag("js", new Date());
  const referrerOrigin = document.referrer.match(/^https?:\/\/[^/?#@]+(?=\/|$)/)?.[0] ?? "";
  gtag("config", measurementId, {
    cookie_domain: "flight-arc.itsmigu.com",
    cookie_prefix: "flight_arc",
    // Query state can contain a flight ID or camera coordinates. GA must never receive it.
    page_location: `${productionOrigin}${location.pathname}`,
    page_title: "Flight Arc",
    page_referrer: referrerOrigin,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });

  const script = document.createElement("script");
  script.id = measurementId;
  script.async = true;
  script.referrerPolicy = "origin";
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
  document.head.appendChild(script);
}

export function stopGoogleAnalytics() {
  if (!isAnalyticsPage() || !document.getElementById(measurementId)) return;
  Object.assign(window, { [disableKey]: true });
  gtag("consent", "update", { analytics_storage: "denied" });
}

export function airportCode(value: string): string | null {
  if (!value) return null;
  const code = value.trim().toUpperCase();
  return /^[A-Z0-9]{3,4}$/.test(code) ? code : null;
}

export function routeCode(origin: string, destination: string): string | null {
  const from = airportCode(origin);
  const to = airportCode(destination);
  return from && to ? `${from}-${to}` : null;
}

type EventName = "airport_select" | "flight_click" | "route_explore" | "timeline_play" | "map_mode_change" | "share_map";

/** Sends only allowlisted, non-identifying interaction values. */
export function trackFlightArcEvent(name: EventName, value?: string) {
  if (!isAnalyticsPage() || readAnalyticsChoice() !== "granted" || !document.getElementById(measurementId)) return;
  const params: Record<string, string> = { send_to: measurementId };
  if (name === "airport_select") {
    const code = value ? airportCode(value) : null;
    if (!code) return;
    params.airport_code = code;
  } else if (name === "route_explore") {
    if (!value || !/^[A-Z0-9]{3,4}-[A-Z0-9]{3,4}$/.test(value)) return;
    params.route_code = value;
  } else if (name === "map_mode_change") {
    if (value !== "2d" && value !== "3d") return;
    params.map_mode = value;
  }
  gtag("event", name, params);
}
