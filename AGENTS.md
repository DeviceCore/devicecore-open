# DeviceCore Open AGENTS

This project is the open-source/public package surface for DeviceCore.

Before implementation, read:

```text
/Volumes/ExternalSSD/Orgs/devicecore/notes/codex-context.md
/Volumes/ExternalSSD/Orgs/devicecore/notes/app-structure.md
/Volumes/ExternalSSD/Orgs/devicecore/notes/source-deviceshells-map.md
/Volumes/ExternalSSD/Orgs/devicecore/notes/api-and-data-contracts.md
/Volumes/ExternalSSD/Orgs/devicecore/notes/ui-system.md
/Volumes/ExternalSSD/Orgs/devicecore/notes/development-testing.md
```

If a public package or docs change mentions production delivery, asset hosting, Cloudflare, API routing, or deployment, also read:

```text
/Volumes/ExternalSSD/Orgs/devicecore/notes/production-deployment-handoff.md
```

Also read:

```text
/Volumes/ExternalSSD/Orgs/devicecore/plans/00-devicecore-master-plan.md
/Volumes/ExternalSSD/Orgs/devicecore/plans/02-phase-1-open-free-frames.md
/Volumes/ExternalSSD/Orgs/devicecore/plans/08-phase-6-ui-system-and-frontends.md
/Volumes/ExternalSSD/Orgs/devicecore/plans/07-migration-runbook.md
```

## Scope

This repo should contain only open/free code and assets:

- `@devicecore/core`
- `@devicecore/react`
- `@devicecore/frames-free`
- docs/demo
- tests

Do not add:

- billing
- private API keys
- admin-only workflows
- paid frame/model assets
- raw manufacturer models
- full DeviceShells asset corpus

Production infrastructure is owned by `devicecore-platform`; do not add Terraform, Wrangler production routes, production secrets, or private deployment automation to this public repo.

## UI Rules

Any docs/demo UI must use the DeviceCore UI system: Tailwind CSS, shadcn/ui, and Kibo UI where useful. Do not migrate the old DeviceShells visual theme or global styles.

## Free MVP Catalog

Keep this exact unless the user changes it:

```text
apple/phone/iphone-17       black      front, back
google/phone/pixel-10       frost      front, back
samsung/phone/galaxy-s26    black      front, back
```

Tests must prove pro/plus/ultra/fold variants are not public free devices.

## Migration Source

Use DeviceShells only as a reference:

```text
/Volumes/ExternalSSD/Orgs/Roamar/projects/deviceshells
```

If that path does not exist, check:

```text
/Volumes/ExternalSSD/Orgs/roamar/projects/deviceshells
```

Do not modify the source repo.
