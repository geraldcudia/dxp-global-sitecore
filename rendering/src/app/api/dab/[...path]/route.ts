import { type NextRequest, NextResponse } from 'next/server';
import { auth } from '@mhadm/sdk-next';
import { resolveBffBaseUrl, resolveDabApiPrefix } from 'src/lib/env/bff';
import { resolveDabApiAccessDecision } from 'src/lib/rbac/api-access';

function asBearerToken(value: unknown): string | null {
  if (typeof value !== 'string') {
    return null;
  }

  const trimmed = value.trim();
  return trimmed.length > 0 ? `Bearer ${trimmed}` : null;
}

function resolveSessionAuthorization(session: unknown): string | null {
  if (!session || typeof session !== 'object') {
    return null;
  }

  const rootAccessToken =
    'accessToken' in session ? asBearerToken(session.accessToken) : null;
  if (rootAccessToken) {
    return rootAccessToken;
  }

  const user =
    'user' in session && session.user && typeof session.user === 'object'
      ? session.user
      : null;

  return user && 'accessToken' in user ? asBearerToken(user.accessToken) : null;
}

async function proxyDabRequest(
  request: NextRequest,
  { params }: { params: Promise<{ path: string[] }> },
  method: 'GET' | 'POST',
): Promise<NextResponse> {
  const bffTarget = resolveBffBaseUrl();

  if (!bffTarget) {
    return NextResponse.json(
      {
        error:
          'BFF base URL is not configured. Configure MH_BFF_BASE_URL_RUNTIME or MH_BFF_BASE_URL_BUILD. Legacy fallbacks: BFF_API_PROXY_TARGET, MH_BFF_BASE_URL.',
      },
      { status: 502 },
    );
  }

  const { path } = await params;
  const upstream = `${bffTarget}${resolveDabApiPrefix()}/${path.join('/')}${request.nextUrl.search}`;
  const session = await auth();
  const accessDecision = resolveDabApiAccessDecision({
    method,
    path,
    session,
  });

  if (!accessDecision.allowed) {
    return NextResponse.json(
      {
        status: 'fail',
        code: accessDecision.code,
        message: accessDecision.message,
      },
      { status: accessDecision.status },
    );
  }

  const forwardedAuthorization = request.headers.get('authorization');
  const sessionAuthorization = resolveSessionAuthorization(session);

  try {
    const requestBody =
      method === 'POST' ? await request.text() : undefined;
    const response = await fetch(upstream, {
      method,
      headers: {
        accept: 'application/json',
        ...(method === 'POST' ? { 'content-type': 'application/json' } : {}),
        ...(forwardedAuthorization
          ? { authorization: forwardedAuthorization }
          : sessionAuthorization
            ? { authorization: sessionAuthorization }
            : {}),
        ...(request.headers.get('x-channel')
          ? { 'x-channel': request.headers.get('x-channel')! }
          : {}),
        ...(request.headers.get('accept-language')
          ? { 'accept-language': request.headers.get('accept-language')! }
          : {}),
      },
      ...(requestBody ? { body: requestBody } : {}),
    });

    const body = await response.text();
    return new NextResponse(body, {
      status: response.status,
      headers: { 'content-type': response.headers.get('content-type') ?? 'application/json' },
    });
  } catch (err) {
    console.error('[/api/dab] proxy error:', err);
    return NextResponse.json({ error: 'Upstream request failed' }, { status: 502 });
  }
}

/**
 * Server-side proxy for /api/dab/* → resolved BFF target + DAB path.
 * Keeps the external API call on the server so the browser never hits it directly,
 * avoiding CORS issues entirely.
 */
export async function GET(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> },
): Promise<NextResponse> {
  return proxyDabRequest(request, context, 'GET');
}

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> },
): Promise<NextResponse> {
  return proxyDabRequest(request, context, 'POST');
}
