export type AnalyticsChoice = "granted" | "denied" | null;

const CHOICE_KEY = "flight-arc-analytics-choice";

export function readAnalyticsChoice(): AnalyticsChoice {
  if (typeof window === "undefined") return null;
  try {
    const value = window.localStorage.getItem(CHOICE_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
}

export function writeAnalyticsChoice(choice: Exclude<AnalyticsChoice, null>) {
  try { window.localStorage.setItem(CHOICE_KEY, choice); } catch { /* private browsing may block storage */ }
}
