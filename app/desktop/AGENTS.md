# Desktop frontend and adapter rules

Follow root [AGENT.md](../../AGENT.md). The desktop uses Vue, TypeScript, Vite, Tailwind CSS, shadcn-vue, and Electron. Organize code by capability and keep the existing Python controller and launcher independent.

## Ownership and public interfaces

- `web/src/App.vue` composes the workspace and settings. `web/src/features/` owns manual operation, program presentation, toolpath rendering, settings, and workspace chrome.
- `web/src/components/ui/` contains local shadcn-vue primitives; `web/src/style.css` owns visual tokens and application layout. Preserve upstream licenses and provenance. `web/src/catalog/` owns menu metadata and localized labels.
- `web/src/connection/client.ts` exposes snapshots, program data, and the narrow desktop bridge. Vue components must not import Node, Electron, controller internals, or machine libraries, or create a network control gateway. Browser previews remain offline.
- `web/electron/preload.cts` exposes explicit methods through contextBridge. Do not expose raw IPC, filesystem, process, or arbitrary command APIs. Keep context isolation, renderer sandboxing, and disabled Node integration.
- `web/electron/session.ts` owns v2 Unix framing and request lifecycle. `main.ts` owns window lifecycle, IPC authorization, freshness, and program presentation. `maintenance.ts` invokes fixed public maintenance CLIs without a shell.
- `app/` contains thin executable wrappers for the completed Electron bundle and read-only connection CLI. Python `bettercnc.session` retains its public standard-library client and `bettercnc.__version__` retains application metadata. Underscore-prefixed Python files are private.
- The desktop must not start LinuxCNC or the controller service. The launcher owns supervision. The controller owns machine rules, validated machine-file writes, and the sole command/error channels. Native LinuxCNC owns real-time control.
- Preserve the installed package identity `betterlinuxcnc-qt` for updater compatibility; it does not describe the frontend framework.

## Presentation and operation requirements

- Preserve action IDs, shortcuts, focus, editable-input behavior, guided/professional layouts, and compact-window usability. The primary target is 1024×600. Keep infrequent options in the full-window settings page and stop/emergency stop accessible.
- Display switches use a neutral off state and light-green on state. The settings back button has no background. Place coordinate readouts at the toolpath viewport's bottom-right; do not restore the removed top control strip.
- View changes affect presentation only. Coordinates and machine state come from service snapshots; unavailable state remains unknown. Distinguish axes/joints, machine/work coordinates, actual/commanded positions, and linear/angular units.
- Jogging requires UI heartbeat and service leases. Stop on release, drag cancellation, focus loss, hidden UI, and stale heartbeat. Reconnection restores observation without replaying commands. Accepted commands are not necessarily completed.
- Render only service-interpreted geometry and actual machine traces. Keep fixtures test-only. Large preview transfers must remain bounded and must not monopolize command handling.
- Serve assets locally without CDNs, external fonts, or telemetry. Keep program selection confined to configured program/inbox directories in the dedicated operator session. File writes go through service validation against fresh state.
- `--check-connection` uses unattached `machine.status` without a window or control rights: exit 0 connected, 2 service reachable but machine offline, 1 transport/protocol error. `--kiosk-status` displays launcher startup state without a control session.
- Updater and Mesa operations use their independent public CLIs and fixed maintenance requests. Do not pass arbitrary paths, URLs, commands, board addresses, or versions to privileged operations. A request does not establish completion or authorize motion.

## Verification

Builds, dependency installation for testing, source tests, and packaging run only in GitHub-hosted CI. Local and target source builds/tests, including Docker, are prohibited. Targets install completed CI packages and perform explicitly authorized acceptance.

`app/desktop/scripts/ci-check.sh` owns desktop boundary checks, Python session checks, TypeScript compilation, protocol tests, Playwright interaction/layout checks, Electron startup smoke checks, and bundle creation. Python wheel checks use `.github/ci/python-check.sh desktop`; root CMake and the separate DEB CI job own full installation packaging. Dependency-rule changes require a temporary prohibited import to fail in CI, followed by restoration and a valid check.

Tests observe public interfaces and real sockets with controlled substitutes. Never start LinuxCNC, simulators, real-time threads, or hardware. Container checks do not establish Debian target graphics, touch, font/scaling, or machine acceptance. Report pending verification accurately.

## Reading and protected documentation

Follow the root [AGENT.md](../../AGENT.md) and every ancestor directory guide. Before implementation, read every Markdown file in this directory and each affected child directory, plus the relevant linked interface contracts. Inspect existing code and dependencies before choosing a location or library.

This guide and all other Markdown are protected: AI must neither change them autonomously nor proactively propose changes. An explicit human request and a second confirmation of the intended scope are required before any write. Keep documentation and explanatory comments English; never append change records, progress reports, operational logs, email addresses, key material, or credentials.

Extend an existing class/module when the new behavior belongs to it. Add a focused file/directory only for a distinct responsibility, lifecycle, interface, or privilege boundary. Reuse verified public APIs; do not invent dependencies, duplicate rules, or import sibling private internals. In long source files, bracket substantial feature-owning classes with the language-appropriate English BEGIN/END markers defined in root AGENT.md. Builds and source tests run only in GitHub CI.

## Directory responsibilities

- [app/AGENTS.md](app/AGENTS.md): Installed and source executable wrappers.
- [python/AGENTS.md](python/AGENTS.md): Headless Python session API and application metadata.
- `web/src/`: Renderer components, feature presentation, catalog, and bridge types.
- `web/electron/`: Main process, restricted preload, Unix session, and fixed maintenance adapters.
- `web/tests/`: Browser interaction and layout checks; protocol checks live beside the Electron session module.
- [scripts/AGENTS.md](scripts/AGENTS.md): Hosted CI entry and static dependency-boundary checker.
- [tests/AGENTS.md](tests/AGENTS.md): Python public interfaces and controlled service fixtures.
