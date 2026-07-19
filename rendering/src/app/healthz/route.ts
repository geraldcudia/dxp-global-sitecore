/**
 * Health check endpoint for Azure Container Apps / DevOps monitoring.
 * Returns 200 without requiring any Sitecore or external env variables.
 *
 * GET /healthz
 */
export const dynamic = "force-dynamic";

export async function GET() {
  return Response.json(
    {
      status: "ok",
      timestamp: new Date().toISOString(),
    },
    { status: 200 }
  );
}
