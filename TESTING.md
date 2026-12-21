# Yappy Skill test history

[Installation](INSTALL.md) · [Current progress](README.md#progress) · [中文](#当前验证范围)

## Version 0.6.0

| Check | Result |
| --- | --- |
| Node tests | All nine tests passed. Coverage includes hook opt-in, migration, comment routing, manifests and the README assignment. |
| Codex CLI 0.179.0 on macOS | Installed and removed `yappy-skill@yappy-skill` in an isolated home. The installed instructions matched the repository. |
| Claude Code 2.1.220 on macOS | Installed and removed the same version in an isolated home. The plugin and marketplace passed strict validation. |
| Skill and documentation | Validated the skill file, local links, headings and workflow image. |

The latest checks used the local marketplace and temporary settings. A live model was outside this test run. See [remaining platform and review checks](README.md#progress).

## 当前验证范围

当前版本已通过九项自动化测试。macOS 上的 Codex 和 Claude Code 都在独立的临时目录里完成了安装、内容比对和卸载。下面保留了旧版本的实测记录。当前版本仍需复测跨客户端审查流程、Windows 和 Linux 安装及 Gemini CLI 任务。

## Historical results for version 0.5.1

The identifiers in this section describe that release. Current installations use `yappy-skill`.

Tested 2026-12-17 on Windows 11 (Claude Code 2.1.351, Codex CLI 0.178.0-alpha.5) and macOS (Claude Code, Codex CLI 0.172.0), against two private repositories. Short runs used Claude Haiku. See [INSTALL.md](INSTALL.md) for the current installation commands.

### Passed

| Check | How | Result |
|---|---|---|
| Claude Code install from GitHub | `claude plugin marketplace add` + `install`, Windows and macOS | works |
| Codex install | `npx skills add` with the GitHub repository (Windows) | installed to `~/.agents/skills`, same file as GitHub |
| Activation indicator | An enabled clone showed its agent ID at startup and in replies. Other clones stayed silent. | yes |
| Takes its own work | A fresh session as `claude-test-01` found and claimed its issue, posted a handoff and left the code unchanged. | yes |
| Leaves others' work | the same session left an Issue for `codex-review-01` alone | yes |
| Resumes from GitHub | A new session without chat history read a finished task and left it closed. | yes |
| No GitHub login | stopped and said so, did nothing else | yes |
| Picks up work before stopping (Stop hook) | The session read a new comment addressed to `claude-test-02` once at the next checkpoint. | yes |
| Real review round, Claude ⇄ Codex | Codex reviewed merged code and found 3 bugs with reproductions. Claude claimed the task, opened a fix PR and requested review of the new commit. | yes, Codex re-review pending |
| Busy agent not interrupted | A Claude session on macOS queued a new task until its deployment finished. | yes |
| Only approved repositories | Mac Claude asked the user before working a new repository | yes |
| Doorbell, Claude ⇄ Claude across machines | session messages between Windows and Mac sessions | yes |
| Doorbell, resume a Claude session | `claude -p --resume <id>` kept the session's context | yes |
| Claude assigns, Codex implements (MVP 1) | Codex on the Mac (visible window, `--approve-for-me`) claimed an Issue, branched, opened a PR with tests and asked Claude on Windows to review. Claude reviewed the commit and found no issues. | yes |
| Codex reviews Claude, fix round (MVP 2) | Codex suggested one optional test. Claude added it and Codex reviewed the updated commit with no further findings. | yes |
| Doorbell, Claude to an open Codex window | Mac Claude ran `codex queue --thread <session id> --message "<review request>"`. The window took it at once and started the review. | yes |

### Unverified in 0.5.1

- `codex exec` / `codex exec resume` as a doorbell (Mac Claude driving Mac Codex).
- Codex plugin installation with hooks and Gemini CLI installation.
- Renaming sessions after agent IDs (Claude Code `/rename`, Codex threads).

### Observations from the 0.5.1 runs

- In the Windows sandbox used for these runs, Codex could not access the Windows credential store for `gh`. Initializing the sandbox from the home folder also stalled in one run.
- In that Codex build, `--approve-for-me` selected a workspace sandbox and was incompatible with `-s`. Notifications needed the main session ID.
- Machine labels made it easier to select a session. Today each session uses its own short name, such as `codex-mac-8bc214`. Keep its full ID private.
- The hooks checked for work only at session events. GitHub mentions of cloud agents did not wake the local session.
- Sessions that shared a GitHub account left review comments. The owner handled the merge.
