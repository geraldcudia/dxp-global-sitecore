import { createSitemapRouteHandler } from '@sitecore-content-sdk/nextjs/route-handler';
import sites from '.sitecore/sites.json';
import type { NextRequest } from 'next/server';

export const dynamic = 'force-dynamic';

/**
 * API route for generating sitemap.xml
 *
 * This Next.js API route handler dynamically generates and serves the sitemap XML for your site.
 * The sitemap configuration can be managed within XM Cloud.
 */

type GetHandler = (request: NextRequest) => Promise<Response>;

const hasSitecoreConfig = Boolean(
  process.env.SITECORE_EDGE_CONTEXT_ID ||
    (process.env.SITECORE_API_HOST && process.env.SITECORE_API_KEY)
);

const fallbackSitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"></urlset>`;
let cachedGetHandler: GetHandler | null = null;

function isMissingSitecoreConfigError(error: unknown): boolean {
  return (
    error instanceof Error &&
    error.message.includes(
      'Configuration error: provide either Edge contextId (api.edge.contextId) or local credentials'
    )
  );
}

async function resolveGetHandler(): Promise<GetHandler> {
  if (cachedGetHandler) return cachedGetHandler;

  if (!hasSitecoreConfig) {
    cachedGetHandler = async () =>
      new Response(fallbackSitemapXml, {
        headers: { 'content-type': 'application/xml; charset=utf-8' },
      });
    return cachedGetHandler;
  }

  try {
    const { default: client } = await import('lib/sitecore-client');
    const routeHandler = createSitemapRouteHandler({
      client,
      sites,
    });
    cachedGetHandler = routeHandler.GET as GetHandler;
    return cachedGetHandler;
  } catch (error) {
    if (!isMissingSitecoreConfigError(error)) {
      throw error;
    }

    cachedGetHandler = async () =>
      new Response(fallbackSitemapXml, {
        headers: { 'content-type': 'application/xml; charset=utf-8' },
      });
    return cachedGetHandler;
  }
}

export async function GET(request: NextRequest): Promise<Response> {
  const handler = await resolveGetHandler();
  return handler(request);
}
