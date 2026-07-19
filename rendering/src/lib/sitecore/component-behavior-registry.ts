export type ComponentMovePolicy = "yes" | "conditional" | "no-not-yet";

export type ComponentBehaviorRuntime =
  | "dashboard-auth-data"
  | "point-conversion-auth-data"
  | "point-redemption-auth-data"
  | "metadata-only";

export type ComponentBehaviorFamily = "dashboard" | "booking" | "loyalty";

export type ComponentBehaviorRule = {
  family: ComponentBehaviorFamily;
  runtime: ComponentBehaviorRuntime;
  componentNames: readonly string[];
  authPolicyPath: string | null;
  apiPaths: readonly string[];
  moveInSitecore: ComponentMovePolicy;
  moveConditions: string;
};

export type DashboardComponentSection =
  | "overview"
  | "booking"
  | "inbox"
  | "points"
  | "financials"
  | "documents"
  | "referrals"
  | "settings";

export type DashboardSectionBehaviorRule = ComponentBehaviorRule & {
  family: "dashboard";
  runtime: "dashboard-auth-data";
  authPolicyPath: string;
  dashboardSection: DashboardComponentSection;
};

export type DashboardHeroBehaviorRule = ComponentBehaviorRule & {
  family: "dashboard";
  runtime: "dashboard-auth-data";
  authPolicyPath: string;
  dashboardSurface: "hero";
};

export type PointConversionSurface =
  | "landing"
  | "partners"
  | "detail"
  | "history";

export type PointConversionComponentBehaviorRule = ComponentBehaviorRule & {
  family: "loyalty";
  runtime: "point-conversion-auth-data";
  pointConversionSurface: PointConversionSurface;
  authPolicyPath: string;
};

export type PointRedemptionSurface =
  | "partners"
  | "history";

export type PointRedemptionComponentBehaviorRule = ComponentBehaviorRule & {
  family: "loyalty";
  runtime: "point-redemption-auth-data";
  pointRedemptionSurface: PointRedemptionSurface;
  authPolicyPath: string;
};

export const DASHBOARD_HERO_COMPONENT_BEHAVIOR: DashboardHeroBehaviorRule = {
  family: "dashboard",
  runtime: "dashboard-auth-data",
  dashboardSurface: "hero",
  componentNames: ["MHDashboardBanner", "Dashboard Banner"],
  authPolicyPath: "/dashboard",
  apiPaths: ["/mock/dashboard/hero"],
  moveInSitecore: "yes",
  moveConditions:
    "Safe on live authored pages. Presence of this component enforces dashboard auth and prefetches dashboard hero data.",
};

export const DASHBOARD_COMPONENT_BEHAVIOR_RULES: readonly DashboardSectionBehaviorRule[] =
  [
    {
      family: "dashboard",
      runtime: "dashboard-auth-data",
      dashboardSection: "overview",
      componentNames: ["MHDashboardOverview", "Dashboard Overview"],
      authPolicyPath: "/dashboard/overview",
      apiPaths: [
        "/mock/dashboard/tier",
        "/mock/dashboard/my-benefit",
        "/mock/dashboard/my-booking",
        "/mock/dashboard/my-point",
        "/mock/dashboard/owner-essential",
        "/mock/dashboard/secondary-card",
        "/mock/dashboard/snapbook",
      ],
      moveInSitecore: "yes",
      moveConditions:
        "Safe component-only rule. Moving this component to a live Sitecore page should make that page dashboard-authenticated and prefetch overview data.",
    },
    {
      family: "dashboard",
      runtime: "dashboard-auth-data",
      dashboardSection: "booking",
      componentNames: ["MHDashboardBooking", "Dashboard Booking"],
      authPolicyPath: "/dashboard/booking",
      apiPaths: ["/mock/dashboard/my-booking"],
      moveInSitecore: "yes",
      moveConditions:
        "Safe component-only rule. Booking edit/cancel actions remain separately guarded by booking-submit.",
    },
    {
      family: "dashboard",
      runtime: "dashboard-auth-data",
      dashboardSection: "inbox",
      componentNames: ["MHDashboardInbox", "Dashboard Inbox"],
      authPolicyPath: "/dashboard/inbox",
      apiPaths: [
        "/mock/inbox",
        "/mock/inbox?filter[tab]=bookings&filter[unreadOnly]=true",
        "/mock/inbox?filter[tab]=benefits",
        "/mock/inbox?filter[tab]=points",
        "/mock/inbox?filter[tab]=announcements&filter[unreadOnly]=true",
        "/mock/inbox?filter[tab]=promotions",
        "/mock/inbox?scenario=empty",
      ],
      moveInSitecore: "yes",
      moveConditions: "Safe component-only rule.",
    },
    {
      family: "dashboard",
      runtime: "dashboard-auth-data",
      dashboardSection: "points",
      componentNames: [
        "MHDashboardPoints",
        "MH Dashboard Points",
        "MH Dashboard Point",
        "Dashboard Points",
        "Dashboard Point",
      ],
      authPolicyPath: "/dashboard/points",
      apiPaths: [
        "/mock/dashboard-point/my-point",
        "/mock/dashboard-point/transaction-history",
      ],
      moveInSitecore: "yes",
      moveConditions: "Safe component-only rule.",
    },
    {
      family: "dashboard",
      runtime: "dashboard-auth-data",
      dashboardSection: "financials",
      componentNames: [
        "MHDashboardFinancials",
        "Dashboard Financial",
        "Dashboard Financials",
      ],
      authPolicyPath: "/dashboard/financials",
      apiPaths: ["/mock/financials"],
      moveInSitecore: "yes",
      moveConditions:
        "Safe component-only rule. Staff mode is read-only from the route matrix.",
    },
    {
      family: "dashboard",
      runtime: "dashboard-auth-data",
      dashboardSection: "documents",
      componentNames: ["MHDashboardDocuments", "Dashboard Documents"],
      authPolicyPath: "/dashboard/documents",
      apiPaths: ["/mock/documents"],
      moveInSitecore: "yes",
      moveConditions:
        "Safe component-only rule. Download/open behavior should still follow BFF document authorization when real API replaces mock.",
    },
    {
      family: "dashboard",
      runtime: "dashboard-auth-data",
      dashboardSection: "referrals",
      componentNames: [
        "MHDashboardReferral",
        "Dashboard Referral",
        "Dashboard Referrals",
      ],
      authPolicyPath: "/dashboard/referrals",
      apiPaths: ["/mock/referral"],
      moveInSitecore: "yes",
      moveConditions:
        "Safe component-only rule. Staff mode is read-only from the route matrix.",
    },
    {
      family: "dashboard",
      runtime: "dashboard-auth-data",
      dashboardSection: "settings",
      componentNames: ["MHDashboardSettings", "Dashboard Settings"],
      authPolicyPath: "/dashboard/settings",
      apiPaths: [
        "/mock/my-profile/personal-info",
        "/mock/my-profile/family",
        "/mock/my-profile/preferences",
        "/mock/my-profile/guest-info",
        "/mock/my-profile/loyalty-programmes",
        "/mock/my-profile/settings",
      ],
      moveInSitecore: "yes",
      moveConditions:
        "Safe component-only rule for page auth and prefetch. Edit controls are hidden/disabled for read-only staff via viewer access.",
    },
  ] as const;

export const POINT_CONVERSION_COMPONENT_BEHAVIOR_RULES: readonly PointConversionComponentBehaviorRule[] =
  [
    {
      family: "loyalty",
      runtime: "point-conversion-auth-data",
      pointConversionSurface: "landing",
      componentNames: ["MHDashboardPointsLandingBanner"],
      authPolicyPath: "/points-conversion",
      apiPaths: [],
      moveInSitecore: "yes",
      moveConditions:
        "Safe to move within authenticated points-conversion pages. This component is static/authored but still makes the page part of the authenticated points-conversion area.",
    },
    {
      family: "loyalty",
      runtime: "point-conversion-auth-data",
      pointConversionSurface: "partners",
      componentNames: ["MHDashboardPartnersPointsConversion"],
      authPolicyPath: "/points-conversion",
      apiPaths: ["/v1/point-conversion/partners"],
      moveInSitecore: "yes",
      moveConditions:
        "Safe component-driven rule. Moving this component to a live Sitecore page should make that page authenticated and prefetch point-conversion partners.",
    },
    {
      family: "loyalty",
      runtime: "point-conversion-auth-data",
      pointConversionSurface: "detail",
      componentNames: [
        "MHDashboardPointsConversion",
        "Dashboard Points Conversion",
      ],
      authPolicyPath: "/points-conversion/detail",
      apiPaths: [
        "/v1/point-conversion/partners/{partnerId}",
        "/v1/point-conversion/partners/{partnerId}/point-selection",
        "/v1/point-conversion/partners/{partnerId}/information-detail",
        "/v1/point-conversion/partners/{partnerId}/summary",
        "/v1/point-conversion/partners/{partnerId}/tnc",
      ],
      moveInSitecore: "conditional",
      moveConditions:
        "Requires a partnerId or id query parameter, otherwise the component falls back to the default configured partner.",
    },
    {
      family: "loyalty",
      runtime: "point-conversion-auth-data",
      pointConversionSurface: "history",
      componentNames: [
        "MHDashboardPointsConversionHistory",
        "Dashboard Points Conversion History",
      ],
      authPolicyPath: "/points-conversion/history",
      apiPaths: ["/v1/point-conversion/history"],
      moveInSitecore: "yes",
      moveConditions:
        "Safe component-driven rule for authenticated point-conversion history. Staff mode remains read-only through the route/page matrix.",
    },
  ] as const;

export const POINT_REDEMPTION_COMPONENT_BEHAVIOR_RULES: readonly PointRedemptionComponentBehaviorRule[] =
  [
    {
      family: "loyalty",
      runtime: "point-redemption-auth-data",
      pointRedemptionSurface: "partners",
      componentNames: [
        "MHDashboardPartnersPointsRedemption",
        "Dashboard Partners Points Redemption",
        "Dashboard Points Redemption Partners",
      ],
      authPolicyPath: "/pointredemptionlandingpage",
      apiPaths: [],
      moveInSitecore: "conditional",
      moveConditions:
        "Authenticated point-redemption landing/partners surface. Safe to move only within point-redemption pages until final BFF endpoint paths are confirmed; Sitecore preview renders skeleton data.",
    },
    {
      family: "loyalty",
      runtime: "point-redemption-auth-data",
      pointRedemptionSurface: "history",
      componentNames: [
        "MHDashboardPointsRedemptionHistory",
        "Dashboard Points Redemption History",
      ],
      authPolicyPath: "/points-redemption/history",
      apiPaths: [],
      moveInSitecore: "conditional",
      moveConditions:
        "Authenticated point-redemption history surface. Safe to move only within redemption history pages until final BFF endpoint paths are confirmed; Sitecore preview renders skeleton data.",
    },
  ] as const;

export const COMPONENT_BEHAVIOR_RULES: readonly ComponentBehaviorRule[] = [
  DASHBOARD_HERO_COMPONENT_BEHAVIOR,
  ...DASHBOARD_COMPONENT_BEHAVIOR_RULES,
  ...POINT_CONVERSION_COMPONENT_BEHAVIOR_RULES,
  ...POINT_REDEMPTION_COMPONENT_BEHAVIOR_RULES,
] as const;

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return Boolean(value && typeof value === "object" && !Array.isArray(value));
}

function normalizeComponentName(value: string): string {
  return value.replace(/[^a-z0-9]/gi, "").toLowerCase();
}

function matchesComponentName(
  componentName: string,
  componentNames: ReadonlySet<string> | readonly string[],
): boolean {
  const candidate = normalizeComponentName(componentName);
  const names = Array.isArray(componentNames)
    ? componentNames
    : [...componentNames];

  return names.some(
    (name) =>
      name === componentName || normalizeComponentName(name) === candidate,
  );
}

export function hasSitecoreComponentName(
  value: unknown,
  componentNames: ReadonlySet<string> | readonly string[],
): boolean {
  if (Array.isArray(value)) {
    return value.some((item) => hasSitecoreComponentName(item, componentNames));
  }

  if (!isPlainObject(value)) {
    return false;
  }

  const componentName = value.componentName;
  const hasComponentName =
    typeof componentName === "string" &&
    matchesComponentName(componentName, componentNames);

  if (hasComponentName) {
    return true;
  }

  return Object.values(value).some((item) =>
    hasSitecoreComponentName(item, componentNames),
  );
}

export function hasDashboardHeroComponent(layout: unknown): boolean {
  return hasSitecoreComponentName(
    layout,
    DASHBOARD_HERO_COMPONENT_BEHAVIOR.componentNames,
  );
}

export function resolveDashboardSectionsFromLayout(
  layout: unknown,
): Set<DashboardComponentSection> {
  const sections = new Set<DashboardComponentSection>();

  for (const rule of DASHBOARD_COMPONENT_BEHAVIOR_RULES) {
    if (hasSitecoreComponentName(layout, rule.componentNames)) {
      sections.add(rule.dashboardSection);
    }
  }

  return sections;
}

export function resolveDashboardAuthPolicyPaths(input: {
  sections: ReadonlySet<DashboardComponentSection>;
  includeHero: boolean;
}): string[] {
  const authPaths = new Set<string>();

  for (const rule of DASHBOARD_COMPONENT_BEHAVIOR_RULES) {
    if (input.sections.has(rule.dashboardSection)) {
      authPaths.add(rule.authPolicyPath);
    }
  }

  if (input.includeHero) {
    authPaths.add(DASHBOARD_HERO_COMPONENT_BEHAVIOR.authPolicyPath);
  }

  return [...authPaths];
}

export function resolvePointConversionSurfacesFromLayout(
  layout: unknown,
): Set<PointConversionSurface> {
  const surfaces = new Set<PointConversionSurface>();

  for (const rule of POINT_CONVERSION_COMPONENT_BEHAVIOR_RULES) {
    if (hasSitecoreComponentName(layout, rule.componentNames)) {
      surfaces.add(rule.pointConversionSurface);
    }
  }

  return surfaces;
}

export function resolvePointConversionAuthPolicyPaths(input: {
  surfaces: ReadonlySet<PointConversionSurface>;
}): string[] {
  const authPaths = new Set<string>();

  for (const rule of POINT_CONVERSION_COMPONENT_BEHAVIOR_RULES) {
    if (input.surfaces.has(rule.pointConversionSurface)) {
      authPaths.add(rule.authPolicyPath);
    }
  }

  return [...authPaths];
}

export function resolvePointRedemptionSurfacesFromLayout(
  layout: unknown,
): Set<PointRedemptionSurface> {
  const surfaces = new Set<PointRedemptionSurface>();

  for (const rule of POINT_REDEMPTION_COMPONENT_BEHAVIOR_RULES) {
    if (hasSitecoreComponentName(layout, rule.componentNames)) {
      surfaces.add(rule.pointRedemptionSurface);
    }
  }

  return surfaces;
}

export function resolvePointRedemptionAuthPolicyPaths(input: {
  surfaces: ReadonlySet<PointRedemptionSurface>;
}): string[] {
  const authPaths = new Set<string>();

  for (const rule of POINT_REDEMPTION_COMPONENT_BEHAVIOR_RULES) {
    if (input.surfaces.has(rule.pointRedemptionSurface)) {
      authPaths.add(rule.authPolicyPath);
    }
  }

  return [...authPaths];
}
