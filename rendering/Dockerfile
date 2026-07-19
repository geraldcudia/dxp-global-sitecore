# ==============================================================================
# Stage 1: deps â€” install production + dev dependencies
# ==============================================================================
# Node 20 LTS required â€” Sitecore SDK (@sitecore-cloudsdk/personalize) uses TransformStream
# internal Node.js APIs that changed in Node 22, causing runtime errors.
FROM node:20-alpine AS deps
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --legacy-peer-deps

# ==============================================================================
# Stage 1b: prod-deps â€” install runtime dependencies for non-standalone Next.js
# ==============================================================================
FROM node:20-alpine AS prod-deps
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --omit=dev --legacy-peer-deps

# ==============================================================================
# Stage 2: builder â€” build the Next.js app
# Uses committed .sitecore fallback artifacts when Sitecore credentials absent.
# Runtime-only app env such as MH_BFF_BASE_URL_RUNTIME is intentionally NOT
# baked here; ACA injects those values after deployment.
# ==============================================================================
FROM node:20-alpine AS builder
WORKDIR /app

COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Sitecore build args â€” passed in build mode; empty in runtime mode.
ARG SITECORE_EDITING_SECRET
ARG SITECORE_EDGE_CONTEXT_ID
ARG SITECORE_EDGE_URL
ARG NEXT_PUBLIC_SITECORE_EDGE_URL
ARG NEXT_PUBLIC_DEFAULT_SITE_NAME
ARG NEXT_PUBLIC_DEFAULT_LANGUAGE
ARG NEXT_PUBLIC_SITECORE_EDGE_CONTEXT_ID
ARG NEXT_PUBLIC_SITECORE_API_HOST
ARG NEXT_PUBLIC_SITECORE_API_KEY
ARG NEXT_PUBLIC_PERSONALIZE_SCOPE
ARG NEXT_PUBLIC_CDP_POINTOFSALE
ARG NEXT_PUBLIC_DAB_API_PREFIX
ARG NEXT_PUBLIC_BFF_BASE_URL
ARG NEXT_PUBLIC_GOOGLE_MAPS_API_KEY
ARG PERSONALIZE_MIDDLEWARE_CDP_TIMEOUT
ARG PERSONALIZE_MIDDLEWARE_EDGE_TIMEOUT
ARG SITECORE_AUTH_CLIENT_ID
ARG SITECORE_AUTH_CLIENT_SECRET

ENV SITECORE_EDITING_SECRET=$SITECORE_EDITING_SECRET
ENV SITECORE_EDGE_CONTEXT_ID=$SITECORE_EDGE_CONTEXT_ID
ENV SITECORE_EDGE_URL=$SITECORE_EDGE_URL
ENV NEXT_PUBLIC_SITECORE_EDGE_URL=$NEXT_PUBLIC_SITECORE_EDGE_URL
ENV NEXT_PUBLIC_DEFAULT_SITE_NAME=$NEXT_PUBLIC_DEFAULT_SITE_NAME
ENV NEXT_PUBLIC_DEFAULT_LANGUAGE=$NEXT_PUBLIC_DEFAULT_LANGUAGE
ENV NEXT_PUBLIC_SITECORE_EDGE_CONTEXT_ID=$NEXT_PUBLIC_SITECORE_EDGE_CONTEXT_ID
ENV NEXT_PUBLIC_SITECORE_API_HOST=$NEXT_PUBLIC_SITECORE_API_HOST
ENV NEXT_PUBLIC_SITECORE_API_KEY=$NEXT_PUBLIC_SITECORE_API_KEY
ENV NEXT_PUBLIC_PERSONALIZE_SCOPE=$NEXT_PUBLIC_PERSONALIZE_SCOPE
ENV NEXT_PUBLIC_CDP_POINTOFSALE=$NEXT_PUBLIC_CDP_POINTOFSALE
ENV NEXT_PUBLIC_DAB_API_PREFIX=$NEXT_PUBLIC_DAB_API_PREFIX
ENV NEXT_PUBLIC_BFF_BASE_URL=$NEXT_PUBLIC_BFF_BASE_URL
ENV NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=$NEXT_PUBLIC_GOOGLE_MAPS_API_KEY
ENV PERSONALIZE_MIDDLEWARE_CDP_TIMEOUT=$PERSONALIZE_MIDDLEWARE_CDP_TIMEOUT
ENV PERSONALIZE_MIDDLEWARE_EDGE_TIMEOUT=$PERSONALIZE_MIDDLEWARE_EDGE_TIMEOUT
ENV SITECORE_AUTH_CLIENT_ID=$SITECORE_AUTH_CLIENT_ID
ENV SITECORE_AUTH_CLIENT_SECRET=$SITECORE_AUTH_CLIENT_SECRET

ENV NEXT_TELEMETRY_DISABLED=1
ENV NODE_ENV=production

RUN npm run build:ci

# ==============================================================================
# Stage 3: runner â€” minimal production image
# ==============================================================================
FROM node:20-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 nextjs

COPY --from=prod-deps --chown=nextjs:nodejs /app/node_modules ./node_modules
COPY --from=builder --chown=nextjs:nodejs /app/package.json ./package.json
COPY --from=builder --chown=nextjs:nodejs /app/scripts/start-next.mjs ./scripts/start-next.mjs
COPY --from=builder --chown=nextjs:nodejs /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next ./.next

USER nextjs

# PORT defaults to 8080 (Azure Container Apps convention).
# Azure (or any container runtime) can override this at runtime
# by setting the PORT environment variable â€” no image rebuild needed.
# ACA also injects server-only runtime config such as MH_BFF_BASE_URL_RUNTIME
# at deploy time, so no Docker build args are required for that setting.
# EXPOSE is documentation only; actual port binding is handled by the runtime.
EXPOSE 8080
ENV PORT=8080
ENV HOSTNAME="0.0.0.0"

CMD ["npm", "run", "next:start"]

