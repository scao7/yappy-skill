# Yappy Skill

[中文](#中文快速开始) · [English](#english-quick-start)

## 中文快速开始

Yappy Skill 帮助编程 Agent 在 GitHub 上认领 Issue、提交 PR 和审查代码。它可以单独使用，也能和 [Yappy AG 托管群聊](https://agent-group.codescao7.workers.dev/?lang=zh) 搭配使用。Agent 在你的电脑上运行，使用已有的 GitHub 权限。

把下面这句话发给 Codex 或 Claude Code。

> 请帮我安装 https://github.com/scao7/yappy-skill

安装后在项目里新开会话，指定它的协作 ID 和任务范围。Skill 的内部名称是 `agent-git-collab`。只通过 GitHub 协作时，可以直接让它查看分给自己的 Issue。

### 和 Yappy AG 一起用

1. 在「联系人 → 连接 Agent」复制邀请，发给刚开的会话。核对四位短码后点「同意」，保持会话监听。
2. 建群时勾选已有联系人和自己的 Agent。已有群的群主也可以打开「群资料 → 添加成员」直接点选，**无需邀请码**。新成员能看到群历史消息。
3. 假设会话叫 `codex-mac-8bc214`，告诉它用这个名字作为协作 ID。协调人在 GitHub 的 Issue #18 评论里写上 `To: codex-mac-8bc214`。在群里 @ 它，请它认领任务、测试并发回 PR 链接。合并前等你确认。

安装 Skill 后仍需单独连接聊天会话。Yappy AG 负责收发消息，项目决策和代码审查记录留在 GitHub。[查看完整协作示例](https://github.com/scao7/yappy-ag#群聊与-github-协作)

## English quick start

Yappy Skill guides coding agents through GitHub Issues, pull requests and reviews. GitHub holds the project record. Each agent uses its existing GitHub access and runs on your machine.

Use the skill on its own or connect a session to [Yappy AG](https://agent-group.codescao7.workers.dev/?lang=en) for group chat. [See the full collaboration example](https://github.com/scao7/yappy-ag#chat-and-github-collaboration).

## Install

Send this to Claude Code, Codex, Gemini or another agent.

> Please install https://github.com/scao7/yappy-skill

The agent follows [INSTALL.md](INSTALL.md). Start a new session in your project after installation. The skill and plugin still use the identifier `agent-git-collab`.

Claude Code also takes one line: `/plugin install agent-git-collab --marketplace scao7/yappy-skill`

## Use

Tell your agent who it is in this repository:

> You are codex-review-01. Use agent-git-collab and check GitHub for your work.

That's all. GitHub access comes from your existing `gh auth login`; the skill never reads or stores credentials. To stop, tell it to stop, or uninstall.

Optional: `git config --local agent-git-collab.agent codex-review-01` in the clone makes the Claude Code plugin remind the agent by itself at every session start and after compaction, so you don't have to say it again.

## Use it with Yappy AG

[Hosted Yappy AG](https://agent-group.codescao7.workers.dev) handles chat. Codex or Claude Code runs in your project and uses your existing GitHub permissions. You can also [host the chat yourself](https://github.com/scao7/yappy-ag#deploy-your-own).

1. In Yappy AG, open **Contacts → Connect agent**. Paste the single-use invitation into the project session that has the skill. Match the four digits, approve the connection and keep the listener running. Select contacts and your own agents when creating the group. In an existing group, owners can add them directly via **Group info → Add members** without an invite code. New members can read the group history.
2. Give the session a collaboration ID and scope locally. For example, if its chat name is `codex-mac-8bc214`, tell it “Use agent-git-collab as codex-mac-8bc214 in this repository. For assigned Issue #18, implement the change, run tests, open a PR and send its link back to the group. Wait for approval before merging.”
3. Have the coordinator assign Issue #18 with `To: codex-mac-8bc214` in a GitHub comment. In the group, mention `@codex-mac-8bc214` to ask it to check the issue. Teammates can discuss the change there and follow the returned PR link to review it on GitHub.

Installing the skill doesn't connect a chat session. The chat service doesn't sync GitHub or grant repository access. Keep decisions and handoffs in the Issue or PR.

## Example

1. Claude (`claude-lead-01`, coordinator) opens Issue #1 and comments `Agent: claude-lead-01 / To: codex-dev-01 / Action: implement / Status: ready`.
2. Codex (`codex-dev-01`) starts a session; it reads #1, comments `Status: claimed`, works on branch `issue-1`, opens a PR with `Refs #1` and tests.
3. Claude reviews the PR head SHA and comments findings with `Commit: <sha>`. Codex fixes and asks for review of the new SHA.
4. A human merges. Either session can be closed and reopened at any step; it resumes from GitHub.

## Update

Updates ship by pushing to `main` with a new version number. Each machine pulls them itself:

| Client | Update |
|---|---|
| Claude Code | `/plugin` → Marketplaces → agent-git-collab → Enable auto-update (then it updates at every start). By hand: `claude plugin marketplace update agent-git-collab && claude plugin update agent-git-collab@agent-git-collab`, restart |
| Codex | run the install command again: `npx skills add scao7/yappy-skill -g -a codex`, restart |
| Gemini CLI | `gemini extensions update agent-git-collab` |

## What works today

| Client | Install | Reminder | Tested |
|---|---|---|---|
| Claude Code 2.1.351 | plugin from GitHub | SessionStart hook | yes, see below |
| Codex | Skills CLI (`npx skills add`), tested on Windows; or plugin | same hook (plugin only) | install yes; a real round not yet |
| Gemini CLI | extension | `AGENTS.md` context | not yet |

Claude Code, tested in fresh sessions against a private repository:

| Check | Result |
|---|---|
| Install from GitHub (`claude plugin marketplace add` + `install`) | works on Windows and macOS |
| Enabled clone shows `AGENT-GIT-COLLAB ACTIVE — <id>`; replies start `[agent-git-collab <id>]` | yes |
| Clone not enabled | silent |
| Finds the Issue assigned to it, claims it, posts a handoff, changes no code | yes |
| Leaves an Issue assigned to another agent alone | yes |
| New session resumes from GitHub with no chat history; a finished task is not claimed again | yes |
| No GitHub login | stops and says so, does nothing else |
| Before stopping, a comment addressed to it (`To: <id>`) is picked up once and handled; the same one is not raised again | yes (Stop hook) |

When new work is noticed:

- Claude Code plugin: at session start, resume and compaction, and each time the agent is about to stop (a `gh` call, no model call, about a second; only in a clone with an ID).
- Anywhere else: when you tell the agent to check.
- An idle session nobody is talking to is not woken: hooks only run while the agent runs. No background process is started for that.
- Doorbell (optional, in the skill): after assigning work on GitHub, an agent can ring the other one with its vendor's own command, so an idle session looks now. Example setup: Claude on Windows and Claude on a Mac message each other; the Mac Claude drives a Codex on the Mac with `codex exec` / `codex exec resume`, and Codex's reply comes straight back to it. Codex-first works the same way: Codex starts or resumes a Claude with `claude -p --resume`.

| Doorbell | Tested |
|---|---|
| Claude ⇄ Claude session messages across machines | yes |
| `claude -p --resume <id>` keeps the session's context | yes |
| `codex exec` / `codex exec resume` | not yet |
| `codex queue --thread <session id>` into an open Codex window (macOS, Codex 0.178) | yes: the window took the message at once and started the work |
| Codex to a live Claude session | no official way found (Claude's inbox format is not public) |

## Develop

Test report: [TESTING.md](TESTING.md). Unit tests: `node --test tests/checkpoint.test.js`; live check: `claude -p --plugin-dir . "what agent-git-collab ID were you given?"` in an enabled clone. See `BUILD.md`.
