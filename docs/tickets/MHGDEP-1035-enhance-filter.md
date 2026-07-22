# MHGDEP-1035: Enhance Filter

## Summary / Scope

- **Ticket Link:** `https://minorgroup.atlassian.net/browse/MHGDEP-1035`
- **Figma Link:** `https://www.figma.com/design/vERAdOLYJQxvTpoWtF1g5w/Design-Drops?node-id=1688-23437&m=dev`

### Core Objectives

- **Streamline Filter Options:** Simplify the available properties and hotel filter choices by deprecating and removing unnecessary filter criteria from the Sitecore data template.
- **Clean Up Obsolete Data Templates:** Safely delete the template items for filter checkboxes and selections that are no longer part of the target user experience, reducing content authoring overhead.
- **Maintain Front-End Compatibility:** Keep the front-end components compatible with the newly simplified data structure without requiring disruptive visual modifications.

---

## Technical Details & Architecture

### Component & State Management

- **Streamlined Filter Template options:** The filters are simplified by removing several secondary options (Bed Type, Minor Discovery Member status, Payment Terms, Rate Type, and Refund policies) from the `_Filter` template options folder. 
- **Graceful De-cluttering:** The Next.js client component (`PropertyFilter.tsx`) already contains conditional checks (e.g., `props.fields?.ShowBedType?.value`) for rendering these blocks. Deleting these fields from the Sitecore serialization files removes them from the authoring UI and data-source outputs, safely disabling these sections on the front-end without breaking any hardcoded rendering logic or interfaces.

### Authentication & Preview Behaviour

- **Preview Support:** The `PropertyFilter` component is a public-facing search element. In Sitecore Preview/Editing mode, it renders based on available authored options. Unauthenticated placeholder skeletons are not required as the filter panel is static/public and does not depend on authenticated user state.
- **Route / RBAC Policy:** Public accessibility. No role-based access restrictions apply.

---

## Component Implementation & File Changes

### 📂 Modified Workspace Files

- **Sitecore Helix Serialization (Backend Templates)**
  - `src/feature/MH.Components/MH.BaseComponentsTemplates/items/templatesCommon/Common/_Filter/Filter Options/BedType.yml`: Deleted the `BedType` template field serialization file.
  - `src/feature/MH.Components/MH.BaseComponentsTemplates/items/templatesCommon/Common/_Filter/Filter Options/MinorDiscoveryMember.yml`: Deleted the `MinorDiscoveryMember` template field serialization file.
  - `src/feature/MH.Components/MH.BaseComponentsTemplates/items/templatesCommon/Common/_Filter/Filter Options/PaymentTerm.yml`: Deleted the `PaymentTerm` template field serialization file.
  - `src/feature/MH.Components/MH.BaseComponentsTemplates/items/templatesCommon/Common/_Filter/Filter Options/RateType.yml`: Deleted the `RateType` template field serialization file.
  - `src/feature/MH.Components/MH.BaseComponentsTemplates/items/templatesCommon/Common/_Filter/Filter Options/Refund.yml`: Deleted the `Refund` template field serialization file.
  - `src/feature/MH.Components/MH.BaseComponentsTemplates/items/templatesCommon/Common/_Filter/Filter Options/ShowBedType.yml`: Deleted the `ShowBedType` template field serialization file.
  - `src/feature/MH.Components/MH.BaseComponentsTemplates/items/templatesCommon/Common/_Filter/Filter Options/ShowMinorDiscoveryMember.yml`: Deleted the `ShowMinorDiscoveryMember` template field serialization file.
  - `src/feature/MH.Components/MH.BaseComponentsTemplates/items/templatesCommon/Common/_Filter/Filter Options/ShowPaymentTerm.yml`: Deleted the `ShowPaymentTerm` template field serialization file.
  - `src/feature/MH.Components/MH.BaseComponentsTemplates/items/templatesCommon/Common/_Filter/Filter Options/ShowRateType.yml`: Deleted the `ShowRateType` template field serialization file.
  - `src/feature/MH.Components/MH.BaseComponentsTemplates/items/templatesCommon/Common/_Filter/Filter Options/ShowRefund.yml`: Deleted the `ShowRefund` template field serialization file.

---

## Verification & Testing

### 🧪 Local Quality Checklist

- [ ] **Type Check:** Verified Next.js compilation runs successfully (`npm run type-check` compiles with 0 errors).
- [ ] **Lint Validation:** Verified linting passes cleanly (`npm run lint` or `npm run lint:migration` with 0 errors).
- [ ] **Architectural Verification:** Ran and validated architecture rules (`npm run agent:verify` passed successfully with 0 failures).
- [ ] **Visual / Storybook Validation:** Verified components render cleanly and match specs in Storybook/isolated environment.

### 📝 Validation Results / Evidence

- Successfully updated the serialization tree to remove deprecated and obsolete filter option fields under the Sitecore template folders.
- Clean compilation of the rendering host and no schema/TS errors since the front-end types gracefully support optionality for these Sitecore fields.
