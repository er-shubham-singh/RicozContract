# Stack research notes (checked 10 December 2026)

This project uses the requested split: Next.js for the public site and browser application, and a separate Express API structured around routes, controllers, services, and Mongoose models.

## Version choices

- Next.js `16.5.1` — current npm stable tag checked on 10 Dec 2026. The project uses the App Router. See https://www.npmjs.com/package/next and https://nextjs.org/docs/app.
- React and React DOM `19.3.1` — current stable tag checked on 10 Dec 2026. See https://www.npmjs.com/package/react.
- Express `5.3.0` — current npm stable tag checked on 10 Dec 2026. See https://www.npmjs.com/package/express.
- Mongoose `9.13.4` — current npm stable tag checked on 10 Dec 2026. See https://www.npmjs.com/package/mongoose.
- Node engine is set to `>=20.9.0`; use an actively supported Node LTS release for local development and production.

The `package.json` files use compatible caret ranges. Review `npm view <package> version`, release notes, and vulnerability advisories before future upgrades; do not blindly auto-upgrade production dependencies.

## Architecture choices

- The public website and private dashboard share one Next.js application. That avoids maintaining two browser applications while retaining separate route groups and layouts.
- Express remains a separate process and is the single owner of business rules, authorization, persistence, and REST endpoints. Next.js is not used as a replacement backend for this build.
- Authentication is carried in an HTTP-only cookie rather than localStorage. The API verifies token issuer/audience and checks the current account and organization on each request.
- The API has a frontend-origin allow-list, a state-changing request Origin guard, Helmet, JSON size limits, and a login/register rate limit. These are baseline controls, not a complete security review.
- Contract queries are scoped with `organizationId`; approver-facing contract access is further restricted to contracts assigned to that approver.
- The light/dark palette is centralized in CSS custom properties. `next-themes` manages light, dark, and system choices on the client.

## Security references

- Next.js authentication guide distinguishes authentication, session management, and authorization and recommends considering an established auth library for production: https://nextjs.org/docs/app/guides/authentication
- Express production security guidance recommends TLS, input validation, Helmet, secure handling of sessions, rate limiting authorization attempts, and dependency review: https://expressjs.com/en/advanced/best-practice-security/
- OWASP recommends strong, unpredictable session identifiers, HTTPS, HttpOnly/Secure cookie attributes, and explicit SameSite configuration: https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html

## Why this is an MVP rather than a finished CLM product

A complete enterprise CLM requires jurisdiction-specific legal review and detailed business rules. This starter implements organization registration, core contract records, approval tasks, file attachment storage for local development, in-app renewal reminders, and user roles. It does not claim to implement legal-grade e-signatures, full DOCX redlining, advanced workflow orchestration, full obligation management, subscription billing, or production-grade storage and operations. Those boundaries are listed in `production-readiness.md` and `README.md`.
