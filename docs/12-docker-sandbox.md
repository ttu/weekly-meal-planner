# 12 — Docker Sandbox

Optional, beside the dev container (`10-dev-container.md`). Runs Claude Code
for this repo in a [Docker Sandbox](https://docs.docker.com/ai/sandboxes/)
(`sbx`, signed in with `sbx login`), on the checkout itself: edits in the
sandbox are edits to the host files.

```sh
export GH_MENAMI_TOKEN=...          # the fine-grained PAT, see below
sbx env run                         # create on first run, then attach Claude
sbx env exec -- pnpm run e2e        # run a command in the sandbox
sbx ports weekly-meal-planner       # host ports for 8081 / 6006 / 8787
sbx env rm                          # remove the sandbox and its secret
```

## What is in it

| Piece                                  | Source                                                            |
| -------------------------------------- | ----------------------------------------------------------------- |
| Agent, workspace, ports, GitHub secret | `sbxenv.yaml`                                                     |
| Node 24.9.0, pnpm 10.33.0, gh, jq      | `.sbx/weekly-meal-planner/weekly-meal-planner.yaml`, install hook |
| Chromium for Playwright 1.63.0 and MCP | same; bump with `@playwright/test` and `@playwright/mcp`          |
| `pnpm install`, Playwright MCP server  | same, startup hooks, every boot                                   |
| Outbound allow list                    | same, `network-policy`                                            |

Versions in the kit move with `.tool-versions`, `.nvmrc` and `package.json`.
A changed kit or secret takes effect on the next create:
`sbx env rm && sbx env run`.

## Host files

The checkout is mounted read-write at its host path, `node_modules` included.
`pnpm.supportedArchitectures` in `package.json` installs both the macOS and
the Linux native binaries, so one `node_modules` serves both sides. Accepted
risk: the agent can change code the host later runs — `.husky/`,
`.git/hooks`, `package.json` scripts, `node_modules`, `.claude/`. Review
those before running them on the host, or switch `sbxenv.yaml` to clone mode.

## GitHub

`GH_MENAMI_TOKEN` is the same fine-grained PAT as the dev container's
(`10-dev-container.md`, The PAT): this repo only, no settings, secrets or
workflows. `sbxenv.yaml` reads it on the host when the sandbox is created;
the sandbox's proxy adds it to requests to `github.com` and `api.github.com`,
and the sandbox only sees a placeholder `GH_TOKEN`. git is sent over HTTPS
(SSH `origin` is rewritten in the sandbox's own `~/.gitconfig`), so pushes use
the PAT too, never your SSH key. Commits carry your host git name and email.

The ruleset on `main` and the `production` environment rule
(`10-dev-container.md`) bound the rest. The guardrail hook
(`.claude/hooks/block-dangerous-git.sh`) runs in its host mode here: no
merges, force pushes or pushes to `main`, and of `gh api` writes only review
replies and resolving threads.
