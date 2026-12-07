import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const store = new Map<string, string>();
const gtag = vi.fn();
const dispatchEvent = vi.fn();

beforeEach(() => {
  store.clear();
  gtag.mockClear();
  dispatchEvent.mockClear();
  vi.stubGlobal("window", { gtag, dispatchEvent });
  vi.stubGlobal("localStorage", {
    getItem: (k: string) => store.get(k) ?? null,
    setItem: (k: string, v: string) => void store.set(k, v),
    removeItem: (k: string) => void store.delete(k),
  });
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("analytics consent", () => {
  it("names Google Analytics in the notice and consent record", async () => {
    const { NOTICE_TEXT, RECORD_KEY, saveConsent } = await import("@/lib/consent");
    expect(NOTICE_TEXT).toContain("Google Analytics");
    saveConsent("denied");
    const record = JSON.parse(store.get(RECORD_KEY) ?? "{}") as {
      purposes: string[];
      recipients: string[];
    };
    expect(record.purposes).toContain("Analytics measurement");
    expect(record.recipients).toContain("Google Analytics");
  });

  it("withdrawal denies analytics_storage and broadcasts the change", async () => {
    const { CONSENT_CHANGE_EVENT, saveConsent } = await import("@/lib/consent");
    saveConsent("denied");
    expect(gtag).toHaveBeenCalledWith(
      "consent",
      "update",
      expect.objectContaining({ analytics_storage: "denied" }),
    );
    expect(dispatchEvent).toHaveBeenCalledWith(
      expect.objectContaining({ type: CONSENT_CHANGE_EVENT, detail: "denied" }),
    );
  });
});
