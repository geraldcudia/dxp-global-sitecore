import type { LinkField } from "@sitecore-content-sdk/nextjs";

export function sanitizeSitecoreLinkField(
  field?: LinkField | null
): LinkField | undefined {
  if (!field) {
    return undefined;
  }

  const valueCandidate = (field as { value?: unknown }).value;
  if (!valueCandidate || typeof valueCandidate !== "object") {
    return field;
  }

  const localeValue = (valueCandidate as { locale?: unknown }).locale;
  if (typeof localeValue !== "boolean") {
    return field;
  }

  const rest = { ...(valueCandidate as Record<string, unknown>) };
  delete rest.locale;
  return {
    ...field,
    value: rest as LinkField["value"],
  };
}
