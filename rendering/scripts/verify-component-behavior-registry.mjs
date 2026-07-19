import { readFileSync } from "node:fs";
import path from "node:path";

const renderingRoot = process.cwd();
const registryPath = path.join(
  renderingRoot,
  "src/lib/sitecore/component-behavior-registry.ts",
);
const registry = readFileSync(registryPath, "utf8");
const errors = [];

const requiredDashboardSections = [
  "overview",
  "booking",
  "inbox",
  "points",
  "financials",
  "documents",
  "referrals",
  "settings",
];

for (const section of requiredDashboardSections) {
  if (!registry.includes(`dashboardSection: "${section}"`)) {
    errors.push(`Missing dashboard component behavior for section: ${section}`);
  }
}

const requiredDashboardApiPaths = [
  "/mock/dashboard/hero",
  "/mock/dashboard/my-booking",
  "/mock/dashboard-point/my-point",
  "/mock/dashboard-point/transaction-history",
  "/mock/financials",
  "/mock/documents",
  "/mock/referral",
  "/mock/my-profile/personal-info",
];

for (const apiPath of requiredDashboardApiPaths) {
  if (!registry.includes(apiPath)) {
    errors.push(
      `Missing dashboard API path in component behavior registry: ${apiPath}`,
    );
  }
}

if (
  !registry.includes(
    "export const POINT_CONVERSION_COMPONENT_BEHAVIOR_RULES",
  )
) {
  errors.push("Missing point-conversion component behavior registry.");
}

if (
  !/family:\s*"loyalty",\s*runtime:\s*"point-conversion-auth-data"/m.test(
    registry,
  )
) {
  errors.push(
    "Point-conversion behavior rules must use loyalty point-conversion-auth-data runtime.",
  );
}

const requiredPointConversionSurfaces = [
  "landing",
  "partners",
  "detail",
  "history",
];

for (const surface of requiredPointConversionSurfaces) {
  if (!registry.includes(`pointConversionSurface: "${surface}"`)) {
    errors.push(
      `Missing point-conversion component behavior for surface: ${surface}`,
    );
  }
}

const requiredPointConversionComponents = [
  "MHDashboardPointsLandingBanner",
  "MHDashboardPartnersPointsConversion",
  "MHDashboardPointsConversion",
  "MHDashboardPointsConversionHistory",
];

for (const componentName of requiredPointConversionComponents) {
  if (!registry.includes(componentName)) {
    errors.push(
      `Missing point-conversion component in behavior registry: ${componentName}`,
    );
  }
}

const requiredPointConversionApiPaths = [
  "/v1/point-conversion/partners",
  "/v1/point-conversion/partners/{partnerId}",
  "/v1/point-conversion/history",
];

for (const apiPath of requiredPointConversionApiPaths) {
  if (!registry.includes(apiPath)) {
    errors.push(
      `Missing point-conversion API path in component behavior registry: ${apiPath}`,
    );
  }
}

if (
  !registry.includes(
    "export const POINT_REDEMPTION_COMPONENT_BEHAVIOR_RULES",
  )
) {
  errors.push("Missing point-redemption component behavior registry.");
}

if (
  !/family:\s*"loyalty",\s*runtime:\s*"point-redemption-auth-data"/m.test(
    registry,
  )
) {
  errors.push(
    "Point-redemption behavior rules must use loyalty point-redemption-auth-data runtime.",
  );
}

const requiredPointRedemptionSurfaces = ["partners", "history"];

for (const surface of requiredPointRedemptionSurfaces) {
  if (!registry.includes(`pointRedemptionSurface: "${surface}"`)) {
    errors.push(
      `Missing point-redemption component behavior for surface: ${surface}`,
    );
  }
}

const requiredPointRedemptionComponents = [
  "MHDashboardPartnersPointsRedemption",
  "MHDashboardPointsRedemptionHistory",
];

for (const componentName of requiredPointRedemptionComponents) {
  if (!registry.includes(componentName)) {
    errors.push(
      `Missing point-redemption component in behavior registry: ${componentName}`,
    );
  }
}

if (errors.length > 0) {
  console.error("Component behavior registry verification failed:");
  for (const error of errors) {
    console.error(`- ${error}`);
  }
  process.exit(1);
}

console.log("Component behavior registry verification passed.");
