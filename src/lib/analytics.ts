/**
 * Consent-gated Google Analytics layer. The GA tag loads and events are
 * sent only when the visitor's consent choice (or non-consent region)
 * allows tracking. Blocked events are dropped, never queued.
 */

import { CONSENT_CHANGE_EVENT, canTrackAds, reportSignupConversion, storedChoice } from "./consent";

declare global {
  interface Window {
    dataLayer?: unknown[];
    [key: `ga-disable-${string}`]: boolean | undefined;
  }
}

const MEASUREMENT_ID = import.meta.env["VITE_LOVABLE_CONNECTOR_GOOGLE_ANALYTICS_API_KEY"] as
  string | undefined;

let initialized = false;
let listening = false;

function setGaDisabled(disabled: boolean) {
  if (!MEASUREMENT_ID || typeof window === "undefined") return;
  window[`ga-disable-${MEASUREMENT_ID}`] = disabled;
}

function push(args: unknown[]) {
  if (typeof window === "undefined") return;
  if (window.gtag) {
    window.gtag(...args);
    return;
  }
  const dl = (window.dataLayer = window.dataLayer ?? []);
  dl.push(args);
}

async function loadAnalytics() {
  if (initialized || typeof window === "undefined" || !MEASUREMENT_ID) return;
  if (!(await canTrackAds())) {
    setGaDisabled(true);
    return;
  }
  initialized = true;
  setGaDisabled(false);

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`;
  script.dataset["googleAnalytics"] = "";
  document.head.appendChild(script);

  push(["js", new Date()]);
  push(["config", MEASUREMENT_ID]);
}

export function analyticsConfigured() {
  return Boolean(MEASUREMENT_ID);
}

export function initAnalytics() {
  if (typeof window === "undefined" || !MEASUREMENT_ID) return;
  if (!listening) {
    listening = true;
    window.addEventListener(CONSENT_CHANGE_EVENT, (event) => {
      const decision = (event as CustomEvent<string>).detail;
      if (decision === "denied") setGaDisabled(true);
      if (decision === "granted") void loadAnalytics();
    });
    window.addEventListener("storage", (event) => {
      if (event.key !== "cookie_consent") return;
      if (event.newValue === "denied") setGaDisabled(true);
      if (event.newValue === "granted") void loadAnalytics();
    });
  }
  void loadAnalytics();
}

async function track(args: unknown[]) {
  if (!MEASUREMENT_ID || typeof window === "undefined") return;
  if (storedChoice() === "denied") return;
  await loadAnalytics();
  if (!initialized || !(await canTrackAds())) return;
  push(args);
}

export function trackPageView(path: string) {
  void track(["event", "page_view", { page_path: path }]);
}

export function trackEvent(name: string, params: Record<string, unknown> = {}) {
  void track(["event", name, params]);
}

/** Primary ad conversion: a new account was created. */
export function trackSignUp(method: "email" | "google" | "apple") {
  trackEvent("sign_up", { method });
  void reportSignupConversion();
}

/** Secondary conversion: an existing account returned. */
export function trackLogin(method: "email" | "google" | "apple") {
  trackEvent("login", { method });
}
