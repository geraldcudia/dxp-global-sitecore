import { createRobotsRouteHandler } from '@sitecore-content-sdk/nextjs/route-handler';
import sites from '.sitecore/sites.json';
import type { NextRequest } from 'next/server';

export const dynamic = 'force-dynamic';

/**
 * API route for serving robots.txt
 *
 * This Next.js API route handler generates and returns the robots.txt content dynamically
 * based on the resolved site name. It is commonly
 * used by search engine crawlers to determine crawl and indexing rules.
 */

type GetHandler = (request: NextRequest) => Promise<Response>;

const hasSitecoreConfig = Boolean(
  process.env.SITECORE_EDGE_CONTEXT_ID ||
    (process.env.SITECORE_API_HOST && process.env.SITECORE_API_KEY)
);

const fallbackRobotsText = 'User-agent: *\nAllow: /\n';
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
      new Response(fallbackRobotsText, {
        headers: { 'content-type': 'text/plain; charset=utf-8' },
      });
    return cachedGetHandler;
  }

  try {
    const { default: client } = await import('lib/sitecore-client');
    const routeHandler = createRobotsRouteHandler({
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
      new Response(fallbackRobotsText, {
        headers: { 'content-type': 'text/plain; charset=utf-8' },
      });
    return cachedGetHandler;
  }
}

export async function GET(request: NextRequest): Promise<Response> {
  const handler = await resolveGetHandler();
  return handler(request);
}
