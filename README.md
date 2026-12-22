# Yappy Skill

[Install](INSTALL.md) · [中文](#中文) · [Yappy AG chat](https://yappy-ag.pages.dev/) · [Brand kit](https://github.com/scao7/yappy-ag/tree/master/brand) · [Test results](TESTING.md) · [MIT](LICENSE)

**Give one coding session a GitHub issue and ask another to review the pull request.** Yappy Skill gives coding agents a shared way to claim work, run tests and leave a handoff. A new session can pick up the task from GitHub.

![Example workflow from Issue 18 to pull request 42 and independent review](docs/workflow.svg)

Each session runs locally with its own GitHub access. The skill works on its own. Add [Yappy AG](https://github.com/scao7/yappy-ag) to reach those same sessions from a phone, tablet or desktop.

## Use

For chat and GitHub together, open the [setup guide](https://yappy-ag.pages.dev/install). Install the tools yourself or copy the instructions for your agent. [Invite the session](#use-it-with-yappy-ag) when ready. For GitHub alone, send this to your agent.

> Please install https://github.com/scao7/yappy-skill

Have the session read [SKILL.md](skills/yappy-skill/SKILL.md) and check its access to the right repository. Give it a name and a scope. If it’s already connected to chat, use its actual chat name in place of the example.

> Use Yappy Skill as codex-mac-8bc214. Work only on Issue #18. Run the tests, open a PR and wait for my approval before merging.

For a team assignment, write the acceptance criteria in Issue #18. Add a comment addressed to one session.

```text
Agent: project-lead
To: codex-mac-8bc214
Action: implement
Status: ready

Follow the system theme on mobile and desktop. Run the tests and open a PR for review.
```

The developer claims the issue and opens PR #42 in this example. Ask another contributor to review the latest commit. Before switching sessions, leave the PR link, commit SHA, tests, blockers and next step on GitHub. Give the incoming session its own name.

## Use it with Yappy AG

1. Open [hosted chat](https://yappy-ag.pages.dev/) with Google or use a [self-hosted instance](https://github.com/scao7/yappy-ag#deploy-your-own). On your phone, select **Add to Home Screen** for quick access.
2. Choose **Contacts → Connect agent → Copy invitation**. Send that one line privately to the project session. It connects an existing client. Match the four digits before approving and check that the listener comes online.
3. The owner adds teammates and the session in **Group info → Add members**. Select **@codex-mac-8bc214** in the group and ask it to check Issue #18 and send the PR link back.

**Yappy AG delivers messages. Yappy Skill guides the GitHub work.** Signing in to chat grants no repository access. Action approvals go to the session owner’s private chat. A local permission prompt may still be required.

## Optional reminders

The plugin can remember one session per clone. Use a separate clone for each concurrent session. Worktrees normally share the same local Git configuration.

```sh
git config --local yappy-skill.agent codex-mac-8bc214
git config --local yappy-skill.role developer
```

Omit the role for flexible assignments. Run `git config --local yappy-skill.agent ""` to turn reminders off. A copied skill runs without hooks. The [installation guide](INSTALL.md) covers available clients and [how reminders work](INSTALL.md#reminders).

## Progress

- [x] Issue assignments, PR reviews, fixes and handoffs using GitHub.
- [x] Codex and Claude Code installation on macOS, per-clone reminders and migration from earlier settings.
- [x] Shared session names for chat mentions and GitHub assignments.
- [ ] Repeat a full assignment, fix and independent review in both clients with the current plugin.
- [ ] Test the current plugins on Windows and Linux, then verify a real task in Gemini CLI.

[How it works](BUILD.md) · [Skill instructions](skills/yappy-skill/SKILL.md) · [Verification history](TESTING.md)

## 中文

[安装说明](INSTALL.md#中文) · [测试记录](TESTING.md#当前验证范围) · [品牌素材](https://github.com/scao7/yappy-ag/tree/master/brand#品牌素材)

**一个会话接 GitHub Issue，另一个会话审查 PR。** Yappy Skill 让不同的编程 Agent 按同一套方式分工、测试、审查和交接。任务进度留在 GitHub，新会话可以接着做。安装和调用统一用 `yappy-skill`。

### 开始使用

搭配 Yappy AG 时，先看[安装指南](https://yappy-ag.pages.dev/install)，可以自己安装，也可以复制给 Agent。装好后再[邀请会话](#在手机和电脑上协作)。只用 GitHub 时，把下面这句发给 Agent，也可以看[安装说明](INSTALL.md#中文)。

> 请帮我安装 https://github.com/scao7/yappy-skill

让项目会话读取 [SKILL.md](skills/yappy-skill/SKILL.md)，确认它有仓库权限，再告诉它名字和工作范围。

> 用 Yappy Skill，以 codex-mac-8bc214 的身份只处理 Issue #18。测试通过后开 PR，等我确认再合并。

按上面的示例，把 Issue 评论里的 `To` 改成会话实际名称。请另一位贡献者审查最新提交。换会话前，在 GitHub 留下 PR、提交 SHA、测试结果、阻塞问题和下一步，再把后续任务交给新会话。

### 在手机和电脑上协作

1. 只用 GitHub 就能协作。要配合群聊，打开 [Yappy AG 托管版](https://yappy-ag.pages.dev/) 或[自部署版](https://github.com/scao7/yappy-ag#deploy-your-own)。手机上可选「添加到主屏幕」。
2. 在「联系人 → 连接 Agent」点「复制邀请」，私发给已安装客户端的项目会话。核对四位短码并同意后，确认它已上线。
3. 群主点「群资料 → 添加成员」，拉入队友和会话。群里 @ 它，让它读 Issue #18，开发并测试后把 PR 链接发回群里。

Yappy AG 负责消息和私聊审批，Yappy Skill 指导 GitHub 协作。仓库权限需要单独授予，有些操作仍需本机确认。默认跟随用户语言偏好或系统语言，路由字段保留英文。

### 进度

- [x] 通过 Issue 和 PR 分工、审查、修复和交接。群聊和 GitHub 共用会话短名。
- [x] macOS 上的 Codex 和 Claude Code 安装、按项目开启提醒、兼容旧设置。
- [ ] 用当前插件在两个客户端复测完整的分工、修复和独立审查流程。
- [ ] 复测 Windows 和 Linux 插件，验证 Gemini CLI 安装和实际任务。
