# Invitation Email Scenarios

This note captures the current working agreement for invitation and password email flows. It is intentionally short so agents can align Confluence/client docs with the implementation without overloading `AGENTS.md`.

## Current Scenarios

| Scenario | Systems | Notes |
| --- | --- | --- |
| 1st invitation link | Contract close / Echo -> BFF -> Invitation DB -> Echo -> Salesforce -> Owner email | BFF creates the invitation record and link only. Echo/Salesforce owns first-email delivery. |
| Owner contacts Admin to request link | Admin / Echo -> BFF -> Invitation DB -> Echo -> Salesforce -> Owner email | Same technical flow as the first invitation link. The difference is the business trigger is manual/admin initiated. |
| Request invitation link again | Web -> BFF -> Invitation DB -> MH SES -> Owner email | Web-triggered resend flow. BFF reissues a link only when an invitation exists and is not accepted/deleted. Latest team direction is to send via MH SES, replacing the current Teams webhook mock. |
| Request reset password | Web -> BFF -> AWS Cognito -> Password Reset DB -> MH SES -> Owner email | BFF creates a reset token only for an existing `CONFIRMED` Cognito user. Latest team direction is to send via MH SES, replacing the current Teams webhook mock. |

## Cognito Timing

- `POST /user/v1/external/invitations` does not create an AWS Cognito user.
- `POST /user/v1/invitations/request` does not create an AWS Cognito user.
- `POST /user/v1/invitations/validate` does not create an AWS Cognito user.
- Cognito user creation/update happens when the owner completes activation with `POST /user/v1/signin?method=password` plus `invitationToken`, or through a social-provider activation callback.
- Cognito welcome email is suppressed by `MessageAction: SUPPRESS`; MH-controlled notification channels own customer-facing email delivery.

## Current Code Notes

- `MH-user` currently wires invitation and password-reset delivery through `mailRepository.send()`.
- The current `mock-mail.repository.ts` implementation posts text to `TEAMS_WEBHOOK_URL`.
- Treat Teams webhook delivery as current/dev behavior, not the target production customer-email flow.
- For the latest discussed target, web-triggered resend invitation and password reset should use MH SES.
- External invitation remains caller/Echo/Salesforce-owned for email delivery.

## Resend Invitation Behavior

`POST /user/v1/invitations/request` accepts only email:

| Case | Behavior |
| --- | --- |
| Email has an invitation and it is not accepted/deleted | Creates a fresh activation token/link and sends via the configured delivery path. |
| Invitation is expired but not accepted/deleted | Creates a fresh activation token/link and sends via the configured delivery path. |
| Email has no invitation | Returns success, creates no token, sends nothing. |
| Invitation is accepted | Returns success, creates no token, sends nothing. |
| Invitation is deleted/revoked | Returns success, creates no token, sends nothing. |

The success response for no-op cases avoids email enumeration. Production email delivery should add rate limiting/cooldown and audit logging before customer-facing rollout.


