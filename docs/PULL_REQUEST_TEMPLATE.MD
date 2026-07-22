<!--- ⚠️ IMPORTANT: All pull requests must target the `develop` branch -->
<!--- Please ensure your base branch is set to `develop` before submitting this PR on Bitbucket -->

# 🚀 Pull Request

## 📋 Ticket / Context Reference

- **Ticket ID:** <!-- e.g., DEV-1819 or MHGDEP-565 -->
- **Ticket Link:** <!-- Link to Jira or local tickets doc -->
- **Ticket Doc Path:** `docs/tickets/DEV-xxx.md` <!-- Path to local tracking markdown file -->

---

## 📝 Description & Motivation

_Please describe the context and motivation for this change. Why is this PR necessary? What problem does it solve or what feature does it add?_
_Include major design decisions, approaches taken, and any backend (Helix C#) or frontend (Rendering Next.js) details important for reviewers to know._

---

## 🛠️ Types of Changes

<!--- What types of changes does your code introduce? Mark as Checked (✅) or Unchecked (⬜) as applicable: -->

- ⬜ **Bug Fix** (non-breaking change which fixes an issue)
- ⬜ **New Component / Feature** (non-breaking change which adds functionality)
- ⬜ **Architectural Refactor** (reorganization or code cleanups)
- ⬜ **Sitecore / Helix Backend Change** (C# Platform, serialization, Spe scripts)
- ⬜ **Breaking Change** (fix or feature that would cause existing functionality to change or require database/schema updates)

---

## 🧪 Verification & Checklist

<!--- Mark as Checked (✅) or Unchecked (⬜) to verify. -->

### Frontend (Rendering) Validation

- ⬜ I ran **`npm run type-check`** in `rendering/` and verified it compiles with **0 errors**.
- ⬜ I ran **`npm run lint`** (or `npm run lint:migration`) in `rendering/` and verified **0 lint errors**.
- ⬜ I ran **`npm run agent:verify`** in `rendering/` and confirmed that all architectural, route auth, and component-behavior checks pass with **0 failures**.
- ⬜ I added or updated unit tests or Storybook stories (`npm run storybook`) where appropriate.

### Sitecore Experience Editor & Preview Support

- ⬜ If this PR adds or modifies a dynamic Sitecore rendering:
  - Verified it renders a **shape-aware placeholder skeleton** in Sitecore Preview / Editing mode when unauthenticated.
  - Keeps standard fields (like titles, links, and background media) fully editable or properly structured to not block inline Page Builder functions.
  - Handled the layout correctly when rendered inside a Partial Design vs. Page Design context.

---

## 📂 Key Modified Areas

_Scribble down which folders/features are impacted by this change (e.g., `rendering/src/components/_`, `src/feature/_`, `authoring/_`):_

---

## 🤝 Code of Conduct Agreements

- ⬜ I agree to follow this project's [Code of Conduct](CODE_OF_CONDUCT.md).
- ⬜ I have verified that no sensitive credentials, secrets, or API tokens are leaked or committed.
- ⬜ I have matched the commit and PR message style with existing repo conventions.
