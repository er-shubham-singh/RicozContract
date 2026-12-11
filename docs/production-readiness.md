# Before production use

This repository is a functional MVP foundation. It is not yet a legally validated, production-hardened CLM product. Complete and independently test the following before real contracts or sensitive customer records are stored.

## Security and operations

- Deploy only over HTTPS; set secure cookies and correct trusted-proxy settings.
- Generate a strong secret for `JWT_SECRET`; rotate it under a documented session-revocation plan.
- Add email verification, password reset, MFA, invitation acceptance, account lockout policy, and refresh/session revocation.
- Review CSRF protection for the exact deployment topology. The current Origin allow-list and SameSite cookie settings are defense-in-depth, not a full substitute for a dedicated CSRF-token design where required.
- Configure rate limits per user and per IP, centralized structured logs, alerting, database backups, restore tests, and audit retention.
- Test tenant isolation and authorization with negative integration tests for every endpoint and role.
- Use private S3-compatible storage or an equivalent provider, signed URLs or authenticated streaming, antivirus/malware scanning, and content-signature checks. Local uploads are for development only.
- Review dependency advisories and run `npm audit` before deployment and on a regular schedule.

## Legal and contract workflow

- Have legal counsel review retention, privacy, consent, e-signature, and audit requirements for the countries where the product will be used.
- Integrate a real e-signature provider, validate webhook signatures, implement provider retries/idempotency, and store provider evidence. This starter does not create legally binding signatures.
- Add a versioned document/diff engine for true redlining. The present starter preserves uploaded files but does not implement paragraph-level redlining or DOCX diffing.
- Define sequential/parallel approval rules, delegation, quorum, segregation of duties, escalation, and re-approval on material changes.
- Add obligation and milestone models, recurring tasks, and idempotent notifications before advertising those modules as complete.

## Scalability

- Add queue-backed background jobs rather than relying on a single in-process cron worker for multi-instance production deployments.
- Add indexes after measuring actual query patterns; review text-search behavior and pagination under production data volume.
- Add multi-organization memberships and invitation lifecycle if users must belong to more than one tenant. Super-admin and external-party account types exist in the schema but are intentionally blocked from this MVP until their separate portal/API permission models are implemented.
- Add organization-specific document retention and export/delete workflows.
