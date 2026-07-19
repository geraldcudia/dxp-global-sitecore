// =============================================================
// Sitecore Engage SDK Initializer
// -------------------------------------------------------------
// IMPORTANT: Replace YOUR_CLIENT_KEY with your actual client key.
// In production, inject this via your server-side template or
// a build-time environment variable — never commit secrets to
// source control.
// =============================================================

(function () {
  "use strict";

  // ----------------------------------------------------------
  // CONFIG — update these values for your environment
  // ----------------------------------------------------------
  var ENGAGE_CONFIG = {
    clientKey: "ed9e7cb24b22e6095f07cb777e8da4da",                       
    targetURL: "https://api-engage-ap.sitecorecloud.io",
    pointOfSale: "mh_web",
    cookieExpiryDays: 365,
    forceServerCookieMode: false,
    includeUTMParameters: true,
    webPersonalization: true,
  };

  // ----------------------------------------------------------
  // Shared event base — avoids repeating channel/currency/language
  // ----------------------------------------------------------
  var BASE_EVENT = {
    channel: "WEB",
    language: "EN",
    currency: "USD",
    pointOfSale: ENGAGE_CONFIG.pointOfSale,
  };

  // ----------------------------------------------------------
  // Main function — runs after the Engage SDK script loads
  // ----------------------------------------------------------
  async function onEngageLoaded() {
    var engage;

    try {
      engage = await window.Engage.init(ENGAGE_CONFIG);
    } catch (err) {
      console.error("[Engage] Failed to initialize SDK:", err);
      return;
    }

    // --------------------------------------------------------
    // 1. PAGE VIEW — must fire first to open a session
    // --------------------------------------------------------
    try {
      await engage.pageView(BASE_EVENT);
      console.log("[Engage] pageView sent.");
    } catch (err) {
      console.error("[Engage] pageView failed:", err);
    }

    // --------------------------------------------------------
    // 2. IDENTITY — identify the current user
    // NOTE: `identifiers` array is REQUIRED by the SDK.
    //       `phone` is not a valid top-level field — pass it
    //        in the extensionData object instead.
    // --------------------------------------------------------
    try {
      await engage.identity(
        {
          ...BASE_EVENT,
          email: "jane@example.com",
          firstName: "Jane",
          lastName: "Doe",
          identifiers: [
            {
              id: "jane@example.com", // unique ID for this guest
              provider: "email",      // the provider/source of the ID
            },
          ],
        },
        {
          // extensionData — custom fields not in the standard schema
          phone: "+1234567890",
        }
      );
      console.log("[Engage] identity sent.");
    } catch (err) {
      console.error("[Engage] identity failed:", err);
    }

    // --------------------------------------------------------
    // 3. ADD_TO_CART — custom event
    // --------------------------------------------------------
    try {
      await engage.event("ADD_TO_CART", {
        ...BASE_EVENT,
        page: "/products/shoes",
        productId: "SKU-123",
        productName: "Swimming gear",
        price: 89.99,
      });
      console.log("[Engage] ADD_TO_CART sent.");
    } catch (err) {
      console.error("[Engage] ADD_TO_CART failed:", err);
    }

    // --------------------------------------------------------
    // 4. BOOKING_HOTEL — custom event
    // --------------------------------------------------------
    try {
      await engage.event("BOOKING_HOTEL", {
        ...BASE_EVENT,
        page: "/experiences/resort",
        hotelName: "Hotel MH",
        hotelLocation: "Phuket, Thailand",
        price: 200.99,
      });
      console.log("[Engage] BOOKING_HOTEL sent.");
    } catch (err) {
      console.error("[Engage] BOOKING_HOTEL failed:", err);
    }

    // --------------------------------------------------------
    // DEBUG — paste the browser ID into Sitecore Personalize:
    // Developer Center > Event Viewer > Search field
    // Remove or guard this block in production
    // --------------------------------------------------------
    if (typeof engage.getBrowserId === "function") {
      console.log(
        "[Engage] Paste into Sitecore Personalize > Developer Center > Event Viewer:"
      );
      console.log(engage.getBrowserId());
    }
  }

  // ----------------------------------------------------------
  // Inject the Engage SDK <script> tag and boot on load
  // ----------------------------------------------------------
  var engageScript = document.createElement("script");
  engageScript.type = "text/javascript";
  engageScript.async = true;
  engageScript.src =
    "https://d1mj578wat5n4o.cloudfront.net/sitecore-engage-v.1.4.3.min.js";

  engageScript.addEventListener("load", onEngageLoaded);
  engageScript.addEventListener("error", function () {
    console.error("[Engage] Failed to load the Engage SDK script.");
  });

  var firstScript = document.querySelector("script");
  firstScript.parentNode.insertBefore(engageScript, firstScript);
})();