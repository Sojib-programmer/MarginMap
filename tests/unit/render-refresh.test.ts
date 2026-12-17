import { describe, expect, it, vi } from "vitest";

// @ts-expect-error Plain Node entry point used by Render cron.
import { parseSourceIds, refreshUrl, runRefresh } from "../../scripts/render-refresh.mjs";

const SOURCE_ID = "123e4567-e89b-12d3-a456-426614174000";

describe("Render refresh cron", () => {
  it("parses and de-duplicates source UUIDs", () => {
    expect(parseSourceIds(`${SOURCE_ID}, ${SOURCE_ID}`)).toEqual([SOURCE_ID]);
  });

  it("rejects missing or invalid source IDs", () => {
    expect(() => parseSourceIds("")).toThrow("MARGINMAP_SOURCE_IDS is required");
    expect(() => parseSourceIds("ebay")).toThrow("non-UUID");
  });

  it("requires an https MarginMap origin", () => {
    expect(refreshUrl("https://marginmap.assistant.bd", SOURCE_ID)).toBe(
      `https://marginmap.assistant.bd/api/public/refresh/${SOURCE_ID}`,
    );
    expect(() => refreshUrl("http://marginmap.assistant.bd", SOURCE_ID)).toThrow("https");
  });

  it("calls the existing refresh endpoint without logging the secret", async () => {
    const fetchImpl = vi.fn(async () => Response.json({ status: "success" }, { status: 200 }));
    const log = vi.fn();

    await expect(
      runRefresh({
        secret: "test-secret",
        sourceIds: [SOURCE_ID],
        fetchImpl,
        log,
      }),
    ).resolves.toEqual([{ sourceId: SOURCE_ID, status: "success" }]);

    expect(fetchImpl).toHaveBeenCalledWith(
      `https://marginmap.assistant.bd/api/public/refresh/${SOURCE_ID}`,
      expect.objectContaining({
        method: "POST",
        headers: { "x-refresh-secret": "test-secret" },
      }),
    );
    expect(log.mock.calls.flat().join(" ")).not.toContain("test-secret");
  });

  it("fails closed without the shared secret", async () => {
    await expect(runRefresh({ sourceIds: [SOURCE_ID] })).rejects.toThrow(
      "SOURCE_REFRESH_SECRET is required",
    );
  });
});
