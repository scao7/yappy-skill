# Yappy Skill test history

## Version 0.6.0

On macOS, the local marketplace installed `yappy-skill@yappy-skill` in isolated homes for Codex CLI 0.179.0 and Claude Code 2.1.220. Both reported version 0.6.0. Claude Code strict validation passed for the marketplace and plugin. `node --test` covers identifiers, migration, opt-in, startup and addressed comments. These checks do not exercise a live model. Pending cross-client and OS checks are in the [README](README.md#progress).

## Historical results for version 0.5.1

The identifiers in this section describe that release. Current installations use `yappy-skill`.

Tested 2026-12-17 on Windows 11 (Claude Code 2.1.351, Codex CLI 0.178.0-alpha.5) and macOS (Claude Code, Codex CLI 0.172.0), against two private repositories. Short runs used Claude Haiku. See [INSTALL.md](INSTALL.md) for the current installation commands.

### Passed

| Check | How | Result |
|---|---|---|
| Claude Code install from GitHub | `claude plugin marketplace add` + `install`, Windows and macOS | works |
| Codex install | `npx skills add` with the GitHub repository (Windows) | installed to `~/.agents/skills`, same file as GitHub |
| Shows it is on | enabled clone: `AGENT-GIT-COLLAB ACTIVE — <id>` at start, replies begin `[agent-git-collab <id>]`; other clones: nothing | yes |
| Takes its own work | fresh session as `claude-test-01`: found the Issue assigned to it, claimed it, posted a handoff, changed no code | yes |
| Leaves others' work | the same session left an Issue for `codex-review-01` alone | yes |
| Resumes from GitHub | new session, no chat history: read the finished task, did not claim it again | yes |
| No GitHub login | stopped and said so, did nothing else | yes |
| Picks up work before stopping (Stop hook) | a comment `To: claude-test-02` arrived; at its next stop the session was held once and read it; the same comment not raised again; no loop | yes |
| Real review round, Claude ⇄ Codex | Codex reviewed merged code and found 3 bugs with reproductions. Claude claimed the task, opened a fix PR and requested review of the new commit. | yes, Codex re-review pending |
| Busy agent not interrupted | Mac Claude got a new task while deploying: kept it queued, answered it comes after the deploy | yes |
| Only approved repositories | Mac Claude asked the user before working a new repository | yes |
| Doorbell, Claude ⇄ Claude across machines | session messages between Windows and Mac sessions | yes |
| Doorbell, resume a Claude session | `claude -p --resume <id>` kept the session's context | yes |
| Claude assigns, Codex implements (MVP 1) | Codex on the Mac (visible window, `--approve-for-me`) claimed an Issue, branched, opened a PR with tests and asked Claude on Windows to review. Claude reviewed the commit and found no issues. | yes |
| Codex reviews Claude, fix round (MVP 2) | Codex suggested one optional test. Claude added it and Codex reviewed the updated commit with no further findings. | yes |
| Doorbell, Claude to an open Codex window | Mac Claude ran `codex queue --thread <session id> --message "<review request>"`. The window took it at once and started the review. | yes |

## Not yet tested

- `codex exec` / `codex exec resume` as a doorbell (Mac Claude driving Mac Codex).
- Codex plugin install with its hook; Gemini CLI at all.
- Renaming sessions after agent IDs (Claude Code `/rename`, Codex threads).

## Found along the way

- Codex on Windows cannot use the `gh` login inside its sandbox (credentials are in the Windows credential store); run Codex on macOS or Linux for now.
- `--approve-for-me` cannot be combined with `-s`; it implies the workspace-write sandbox. It adds a guardian reviewer sub-session: ring the main session's id.
- An agent ID must say which machine it is on (`codex-mac-01`, not `codex-review-01`), or another agent cannot tell where to ring it.

- Codex on Windows hung on every command while setting up its sandbox when started in the home folder; start it inside a project folder.
- An idle session nobody talks to is not woken by hooks. `@claude` / `@codex` on GitHub start new cloud agents, not a local session.
- Agents share one GitHub account here, so reviews are comments, not approvals; the owner merges.
