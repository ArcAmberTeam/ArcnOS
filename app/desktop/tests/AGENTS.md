# Desktop behavior and presentation tests

## Purpose and ownership

Own Python public-session behavior tests, controlled service fixtures, and deterministic program inputs. Browser UI checks live in ../web/tests/.

## Interfaces and feature placement

Test observable public UI rather than private types. Fixtures remain test-only. Automated checks run in GitHub CI and do not establish real-machine or target-display acceptance.

Read the [parent guide](../AGENTS.md) before changing this directory.

## Reading and protected documentation

Follow the root [AGENT.md](../../../AGENT.md) and every ancestor directory guide. Before implementation, read every Markdown file in this directory and each affected child directory, plus the relevant linked interface contracts. Inspect existing code and dependencies before choosing a location or library.

This guide and all other Markdown are protected: AI must neither change them autonomously nor proactively propose changes. An explicit human request and a second confirmation of the intended scope are required before any write. Keep documentation and explanatory comments English; never append change records, progress reports, operational logs, email addresses, key material, or credentials.

Extend an existing class/module when the new behavior belongs to it. Add a focused file/directory only for a distinct responsibility, lifecycle, interface, or privilege boundary. Reuse verified public APIs; do not invent dependencies, duplicate rules, or import sibling private internals. In long source files, bracket substantial feature-owning classes with the language-appropriate English BEGIN/END markers defined in root AGENT.md. Builds and source tests run only in GitHub CI.

## Child directory guides

- [interactive/AGENTS.md](interactive/AGENTS.md): Own the controlled vendor interface and test-only service host.
- [programs/AGENTS.md](programs/AGENTS.md): Own small deterministic G-code inputs used by desktop and preview tests.
- [python/AGENTS.md](python/AGENTS.md): Verify public bettercnc.session behavior with controlled dependencies and real socket interfaces.
