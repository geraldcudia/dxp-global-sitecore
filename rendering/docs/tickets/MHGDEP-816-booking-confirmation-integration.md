# Implementation: Booking Confirmation Dynamic Route

## 1. Goal

Create a **completely new** route (no reuse of any existing route) for the _booking confirmation_ page, which:

- Is triggered from the **Pay Now** button in `BookingContainer`.
- Final URL: `/{locale}/confirmation/{confirmationId}`
  - Example: `http://localhost:3000/en/booking/123456123456` → click **Pay Now** → `http://localhost:3000/en/confirmation/123456123456`
- Is Sitecore-ready (manageable as a component/route from Sitecore, not hardcoded plain React).
- Renders the `BookingConfirmationContainer` you've already built at:
  `rendering/src/mh-web-core/ui-kit/src/components/molecules/BookingConfirmationContainer`

### ⚠️ Isolation constraint

If the codebase already has similarly-named files, folders, functions, or Sitecore items (e.g. an existing `confirmation` route, a differently-implemented booking confirmation component, similar orval-generated functions, similar rendering/template names, etc.), **ignore them** — those belong to a different/other project base. This implementation must create its own, fully independent set of files for this project and must not reuse, reference, extend, or merge with anything from that other codebase, even if the names look identical.

### 📌 Current Scope

**Main focus: get the route working first** (section 3–5.4 + 6). Integration with Juspay/the payment gateway (`payment.needMethodSelection`) is **not ready yet** and is **out of scope** for this document/implementation right now.

The consequence for `handlePayNow` (section 5.5): for now it's enough to **call `confirmReservation` → `router.push` straight to `confirmation/{orderId}`**, without branching logic based on `needMethodSelection`. The Juspay branch becomes a separate note/TODO for later, not part of this route implementation.

---

## 2. ⚠️ Important Assumption (please confirm)

The path you mentioned:

```
rendering/src/app/[site]/[locale]/[[...path]]/confirmation
```

In the Next.js App Router, this **will never be routed to** if `confirmation` is placed as a _child folder_ inside `[[...path]]`, because the optional catch-all (`[[...path]]`) itself already captures **every** possible path (including empty) at that level — a child folder underneath it becomes dead code / unreachable by the router.

The structure that will actually match `/en/confirmation/123456123456` is to make `confirmation` a **sibling** of `[[...path]]`, at the same level inside `[locale]`:

```
rendering/src/app/[site]/[locale]/
├── [[...path]]/              ← existing catch-all (Sitecore JSS page renderer)
│   └── page.tsx
└── confirmation/             ← new route, sibling, LITERAL segment
    └── [confirmationId]/     ← dynamic segment for confirmationId
        └── page.tsx
```

Next.js will prioritize the literal segment (`confirmation`) over the catch-all sitting alongside it, so there's no conflict with `[[...path]]`.

> If it turns out your project has some other custom routing mechanism (middleware/rewrite) that always routes every path through `[[...path]]` first, let me know — the structure would need to be adjusted (e.g. the new route registered via a middleware rewrite instead of a plain Next.js folder).

This document proceeds with the **sibling structure** assumption above.

---

## 3. Folder Structure Being Created

```
rendering/src/app/[site]/[locale]/confirmation/[confirmationId]/
├── page.tsx            # Route entry point, server component
├── loading.tsx         # Skeleton/loading state
├── not-found.tsx       # When confirmationId is invalid / not found
└── error.tsx           # Error boundary (client component)
```

All of these files are **new**, and do not touch/reuse the existing `booking/[bookingId]` folder.

---

## 4. Trigger Flow (End-to-End)

```
User opens /en/booking/123456123456
        │
        ▼
Booking.tsx (Sitecore component)
  - "bookingConfirmationUrl" field comes from Sitecore:
      { href: "/confirmation/{confirmationId}", text: "View Confirmation" }
  - Booking.tsx passes this field down as a prop to <BookingContainer />
        │
        ▼
BookingContainer (ui-kit)
  - User clicks "Pay Now"
  - handlePayNow():
      1. Get confirmationId from the booking result (e.g. from
         computedPayToday context / booking state / create-booking API response)
      2. Build final URL = bookingConfirmationUrl.href
         with the "{confirmationId}" token replaced → actual ID
      3. router.push(finalUrl)
        │
        ▼
Browser navigates to /en/confirmation/123456123456
        │
        ▼
app/[site]/[locale]/confirmation/[confirmationId]/page.tsx
  - Read confirmationId from params
  - Fetch booking confirmation data (Sitecore layout data + booking data API)
  - Render <BookingConfirmationContainer data={...} />
```

**Note:** the `bookingConfirmationUrl` field's value is `/confirmation/{confirmationId}` — this **already matches** the route folder name being created (`confirmation`), so no change to the Sitecore value is needed. See point 6.1.

---

## 5. Implementation Details

### 5.1 Route: `page.tsx`

```tsx
// rendering/src/app/[site]/[locale]/confirmation/[confirmationId]/page.tsx

import { notFound } from "next/navigation";
import { getBookingConfirmationLayoutData } from "@/lib/sitecore/get-confirmation-layout-data"; // example, adjust to match the layout-service fetch pattern you use for /booking
import BookingConfirmationContainer from "mh-web-core/ui-kit/src/components/molecules/BookingConfirmationContainer";

type Props = {
  params: Promise<{ site: string; locale: string; confirmationId: string }>;
};

export default async function BookingConfirmationPage({ params }: Props) {
  const { site, locale, confirmationId } = await params;

  if (!confirmationId) {
    notFound();
  }

  // 1) Fetch Sitecore layout data for the "Booking Confirmation" page
  //    (a static Sitecore item, containing fields like title, copy, etc. — NOT booking data)
  const layoutData = await getBookingConfirmationLayoutData({ site, locale });

  if (!layoutData) {
    notFound();
  }

  // 2) Fetch the actual booking data by confirmationId from the booking API/service
  //    (not from Sitecore — this is transactional data)
  const bookingConfirmationData =
    await fetchBookingConfirmationById(confirmationId);

  if (!bookingConfirmationData) {
    notFound();
  }

  return (
    <BookingConfirmationContainer
      confirmationId={confirmationId}
      booking={bookingConfirmationData}
      fields={layoutData.fields}
    />
  );
}
```

> Replace `getBookingConfirmationLayoutData` and `fetchBookingConfirmationById` with the utils/services matching the fetching pattern you already use in the `booking/[bookingId]` route (likely a `graphql-layout-service` client + a separate booking REST/GraphQL client). Since I don't have direct access to the source, I'm not guessing the exact function names — please adjust these import names to match what exists in your codebase.

### 5.2 `loading.tsx`

```tsx
export default function Loading() {
  return <div className="confirmation-skeleton">Loading confirmation...</div>;
}
```

### 5.3 `not-found.tsx`

```tsx
export default function NotFound() {
  return (
    <div className="confirmation-not-found">
      <h1>Booking confirmation not found</h1>
      <p>We couldn&apos;t find a booking with this confirmation ID.</p>
    </div>
  );
}
```

### 5.4 `error.tsx`

```tsx
"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="confirmation-error">
      <h1>Something went wrong</h1>
      <button onClick={reset}>Try again</button>
    </div>
  );
}
```

---

### 5.5 Update `handlePayNow` in `booking-container.tsx`

**API being used (confirmed):**

- Generated by **orval** from the BFF, endpoint:

  ```
  PATCH /reservations/v1/reservations/{reservationId}/confirm
  ```

- BFF semantics: _"Confirm a reservation -> used when a user clicks the PAY NOW button."_
- The generated function called in `handlePayNow` (not `getConfirmReservationUrl` directly — that's only used internally inside this function):

  ```typescript
  export const confirmReservation = async (
    reservationId: string,
    confirmReservationRequest: ConfirmReservationRequest,
    options?: RequestInit,
  ): Promise<confirmReservationResponse> => {
    return customInstance<confirmReservationResponse>(
      getConfirmReservationUrl(reservationId),
      {
        ...options,
        method: "PATCH",
        headers: { "Content-Type": "application/json", ...options?.headers },
        body: JSON.stringify(confirmReservationRequest),
      },
    );
  };
  ```

- **`reservationId` confirmed**: the existing Sitecore `bookingFormUrl` field proves that `reservationId` is what's used in the booking page URL:

  ```typescript
  bookingFormUrl: {
    value: {
      href: "/booking/{reservationId}",
      text: "Book Now",
    },
  },
  ```

  So `123456123456` in `/en/booking/123456123456` = the same `reservationId` sent to `confirmReservation(reservationId, ...)`.

- **Request body (`ConfirmReservationRequest`) — shape confirmed from the curl example:**

  ```json
  {
    "primaryGuest": {
      "firstName": "Ada",
      "lastName": "Lovelace",
      "email": "guest@example.com",
      "nationality": "TH",
      "phone": {
        "countryCode": "+66",
        "number": "812345678"
      }
    },
    "guestRooms": [
      {
        "guests": [
          { "firstName": "Ada", "lastName": "Lovelace" },
          { "firstName": "Charles", "lastName": "Babbage" }
        ]
      }
    ],
    "roomPreferences": [{ "type": "BED_TYPE", "value": "KING" }]
  }
  ```

  This data (`primaryGuest`, `guestRooms`, `roomPreferences`) most likely comes from the form the user already filled in `BookingContainer` before clicking Pay Now (guest details, room/bed preference, etc.) — not from `computedPayToday`/`paymentMethod` as originally assumed. Payment method & amount are likely already stored on the reservation from an earlier step, and this confirm call is purely about "finalizing" the reservation with guest data.

- **⚠️ Required header: `Idempotency-Key`**

  ```
  Idempotency-Key: 1234561234561234
  ```

  Must be generated client-side (e.g. UUID v4) before calling this PATCH, so that if the user double-clicks Pay Now / the request is retried due to a network issue, it doesn't produce a duplicate confirm. **This needs to be added to `options.headers` when calling `confirmReservation`.**

- **Response (`confirmReservationResponse`) — shape confirmed:**

  ```json
  {
    "data": {
      "orderId": "order_u6qfbjv3b1",
      "payment": {
        "needMethodSelection": false,
        "service": "JUSPAY"
      }
    }
  }
  ```

  So the `confirmationId` used to build the redirect URL is **`response.data.orderId`**, not `reservationId`.

> **📌 Scope note**: `payment.needMethodSelection` + `payment.service: "JUSPAY"` in the response indicate there may be a payment method selection step / redirect to Juspay before the booking is actually fully paid. **This is out of scope for the current implementation** — for now, `handlePayNow` just redirects straight to `confirmation/{orderId}` after a successful confirm, regardless of `needMethodSelection`. The Juspay branching logic becomes a separate follow-up once that integration is ready.

Before:

```tsx
const handlePayNow = () => {
  alert(
    `Redirecting to secure gateway to pay ${computedPayToday.toLocaleString()} ${pricing.currency} via ${paymentMethod}...`,
  );
};
```

After (function name & endpoint are confirmed; the `confirmationId` response field is still a placeholder until its type is confirmed):

```tsx
import { useRouter } from "next/navigation";
import { confirmReservation } from "@/orval/generated/reservations"; // adjust to the actual import path

// inside the component
const router = useRouter();
const [isConfirming, setIsConfirming] = useState(false);

const handlePayNow = async () => {
  setIsConfirming(true);
  const idempotencyKey = crypto.randomUUID(); // 1 key per attempt/click

  try {
    // 1. Confirm the reservation via the BFF (PATCH .../reservations/{reservationId}/confirm)
    const response = await confirmReservation(
      reservationId,
      {
        primaryGuest: {
          firstName: guestForm.firstName,
          lastName: guestForm.lastName,
          email: guestForm.email,
          nationality: guestForm.nationality,
          phone: {
            countryCode: guestForm.phone.countryCode,
            number: guestForm.phone.number,
          },
        },
        guestRooms: guestForm.guestRooms, // adjust to match your existing form state
        roomPreferences: guestForm.roomPreferences, // adjust to match your existing form state
      },
      {
        headers: {
          "Idempotency-Key": idempotencyKey,
        },
      },
    );

    // 2. Get confirmationId from the response
    const confirmationId = response.data.orderId;

    // NOTE: the response also has `response.data.payment.needMethodSelection` +
    // `payment.service` (Juspay) — payment gateway integration is NOT handled
    // here, it's out of scope for now. For now always redirect straight to
    // the confirmation page after a successful confirm.

    // 3. Build the URL from the Sitecore bookingConfirmationUrl field (token replace)
    const targetUrl = bookingConfirmationUrl.href.replace(
      "{confirmationId}",
      confirmationId,
    );

    // 4. Navigate
    router.push(targetUrl);
  } catch (error) {
    console.error("Confirm reservation failed", error);
    // TODO: show an error state in the UI
  } finally {
    setIsConfirming(false);
  }
};
```

Notes:

- `reservationId`'s source is confirmed = the `/booking/{reservationId}` route param (see `bookingFormUrl` above) — it's most likely already available in `BookingContainer` via props/context since the booking page was opened, no need to re-fetch it.
- `bookingConfirmationUrl` is a separate prop from `Booking.tsx` (the Sitecore field) passed down to `BookingContainer`. If `BookingContainer` doesn't currently receive this prop, it needs to be added to its props interface.
- Add `isConfirming` as a disabled/loading state on the Pay Now button so the user can't double-click while the confirm request is in flight.
- Since this is a PATCH (not a POST create), the reservation was already created earlier (when the `booking/[reservationId]` page was first loaded) — "Pay Now" purely transitions the reservation's status to _confirmed_, it doesn't create a new booking.

---

## 6. Sitecore-Ready Checklist

### 6.1 `bookingConfirmationUrl` field value — already matches, no change needed

Current Sitecore config:

```tsx
bookingConfirmationUrl: {
  value: {
    href: "/confirmation/{confirmationId}",
    text: "View Confirmation",
  },
},
```

**✅ Final decision**: the route folder uses `confirmation`, which is an **exact match** for the existing Sitecore field value. So **no change** is needed in Sitecore Content Editor/Experience Editor for this field — the `{confirmationId}` token replace in `handlePayNow` is directly compatible with the `confirmation/[confirmationId]` folder created in points 2 & 3.

### 6.2 Register the Component in Sitecore

1. Create a new **Rendering item** in Sitecore for `BookingConfirmationContainer` (analogous to the existing `Booking` rendering item for `Booking.tsx`).
2. Register the component in the component factory / `component-builder.ts` (same pattern used to register `Booking.tsx`).
3. Create **Template + Data Template fields** if `BookingConfirmationContainer` needs fields from Sitecore (copy text, page title, etc. — not transactional booking data).

### 6.3 Create a Content Item for the Route

Since `confirmationId` is dynamic (not a static per-booking page), the correct Sitecore JSS pattern is:

1. Create a single **"Booking Confirmation"** page item in the content tree, under the site root, at the same level as the "Booking" page.
2. Under that item, create an item named **`*` (wildcard item)**. This wildcard item is what lets the Sitecore Layout Service resolve _any_ value in the `[confirmationId]` segment to that same "Booking Confirmation" item.
3. A Layout Service call for the path `/confirmation/123456123456` will resolve to this wildcard item, and `page.tsx` simply reads `confirmationId` from the Next.js route params (not from the Sitecore path segment), then fetches the actual booking data from a separate booking service.

### 6.4 Multisite (`[site]`) & Locale

- Make sure `getBookingConfirmationLayoutData` accepts `site` and `locale` the same way the fetching pattern in `booking/[bookingId]` does, so the multisite context stays consistent (site resolver, language embedding, etc.).

---

## 7. Testing Checklist

- [ ] Open `/en/booking/123456123456`, fill out the form, click **Pay Now**
- [ ] Redirects to `/en/confirmation/123456123456`
- [ ] `BookingConfirmationContainer` renders with the correct booking data for that `confirmationId`
- [ ] Open `/en/confirmation/xxx-invalid-id` directly → shows `not-found.tsx`
- [ ] Refresh the confirmation page directly (deep link) → still renders (not just via client-side navigation)
- [ ] Switch locale (`/id/confirmation/123456123456`) → still resolves correctly
- [ ] Switch `[site]` (if multisite) → still resolves correctly
- [ ] The `confirmation` route doesn't clash with / break the `[[...path]]` route for other pages

---

## 8. Things to Confirm Before Coding

1. ~~**Folder structure**~~ ✅ confirmed: `confirmation` as a sibling of `[[...path]]`.
2. ~~**Segment naming**~~ ✅ confirmed: `confirmation`, an exact match for the existing Sitecore `bookingConfirmationUrl.href` field value — **no Sitecore change needed** (see point 6.1).
3. ~~**Source of `confirmationId`**~~ ✅ confirmed: `response.data.orderId` from the result of calling `confirmReservation(reservationId, body, { headers: { 'Idempotency-Key': ... } })`.
4. **Sitecore data-fetching pattern** used in `booking/[reservationId]` today — so `getBookingConfirmationLayoutData` in point 5.1 can be adjusted to match the existing util instead of introducing a new pattern.
5. **GET reservation by ID for deep-link/refresh** — the `confirmation/[confirmationId]/page.tsx` page needs a way to re-fetch booking data when the user refreshes/opens the URL directly (since the `confirmReservation` response is only available momentarily after the mutation, it doesn't persist). A separate GET endpoint by `orderId` is likely needed.

**🔜 Out of scope for now (future follow-up):**

- Juspay integration / payment method selection (`payment.needMethodSelection`) — not ready yet, so `handlePayNow` currently always redirects straight to the confirmation page without this branching logic.
