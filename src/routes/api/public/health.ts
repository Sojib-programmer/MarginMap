import { createFileRoute } from "@tanstack/react-router";

/**
 * Public liveness probe for free uptime monitoring. It proves the app server
 * responds; it deliberately makes no database or data-source claim.
 */
export const Route = createFileRoute("/api/public/health")({
  server: {
    handlers: {
      GET: async () =>
        Response.json(
          { ok: true, service: "marginmap", time: new Date().toISOString() },
          { headers: { "cache-control": "no-store" } },
        ),
    },
  },
});
