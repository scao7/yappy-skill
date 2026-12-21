# How Yappy Skill works

[Quick start](README.md#use) · [中文](#设计说明) · [Install](INSTALL.md) · [Test history](TESTING.md)

Yappy Skill gives people and coding sessions a common workflow using GitHub Issues, pull requests, reviews and commits. Each contributor works with their existing GitHub access and coding tools. The project needs no central scheduler, database, model proxy or background service.

## Components

| Component | Responsibility |
| --- | --- |
| [SKILL.md](skills/yappy-skill/SKILL.md) | Scope, assignment, implementation, review and handoff instructions shared by clients. |
| [Startup hook](hooks/checkpoint.js) | Read the opted-in clone’s session name and remind it to check GitHub on start, resume and context compaction. |
| [Stop hook](hooks/stop.js) | Look for new addressed comments with `gh`. Store the last check time in the Git directory and request at most one extra pass per turn. |
| Plugin manifests | Package the same instructions for Codex and Claude Code. The Gemini CLI extension is experimental. |
| [Yappy AG](https://github.com/scao7/yappy-ag) | Optional, separately installed chat client and hosted or self-hosted web service. A listener delivers mentions to a running session. |

## Working agreements

- Opt in per repository. Each active session has its own short name. A name routes a task. Repository access and the user’s authorization determine what a contributor may do.
- Assign one developer per issue. Claim the work in a comment, check for conflicting assignments and use a separate branch. A GitHub comment provides no locking guarantee.
- Review the latest commit and record its SHA, tests and remaining findings. Contributors sharing one GitHub account can leave review comments. A required independent GitHub approval needs a separate eligible reviewer.
- Keep decisions and handoffs on GitHub. A replacement session gets its own name and reads the issue and PR to resume. Never put credentials, full runtime session IDs or invite links in public comments.
- Use the user’s preferred language or system locale, falling back to English. Keep the routing fields in English. Check for work at safe points without interrupting a running task or waking an idle model repeatedly. Quota information is optional and self-reported.

## Verification

Run `node --test` at the repository root. The tests exercise opt-in, identity migration, hook output, comment routing and metadata. They use temporary Git repositories. Record actual client versions and limitations in [TESTING.md](TESTING.md).

A full client check includes installation, enabling and disabling reminders, one assigned issue, a tested pull request, independent review, a fix and review of the new commit, and an authorized merge. Check that an incoming task waits while the agent is busy, a fresh session can resume from GitHub and missing access stops work safely.

## 设计说明

Yappy Skill 复用 GitHub 的 Issue、PR、审查和提交。每个编程会话沿用自己的工具与授权。核心指令只有一份，Codex 和 Claude Code 插件按需提供提醒，Gemini CLI 仍待实测。

- 每个仓库单独开启协作。短名负责分配任务，操作权限由用户和仓库决定。一个 Issue 指定一位开发者，动手前检查是否有人重复认领。
- 审查最新提交，记录 SHA、测试结果和遗留问题。共用同一个 GitHub 账号时可以评论，需要独立批准的仓库仍需另一位合格审查者。
- 新会话使用自己的名字，从 Issue 和 PR 了解进度。聊天可选，手机和电脑上的消息由独立的 Yappy AG 负责。敏感操作按用户选定的方式审批。
- 在项目根目录运行 `node --test`。真实客户端验收还包括安装、停用、分工、审查、修复、交接、授权合并和权限不足时的处理。

## References

The original design considered [Ponytail](https://github.com/DietrichGebert/ponytail), the [Agent Skills specification](https://agentskills.io/specification) and the [skills installer](https://github.com/vercel-labs/skills).
