# Yappy Skill

[English](#use) · [中文](#中文) · [Install](INSTALL.md) · [Test results](TESTING.md) · [MIT](LICENSE)

Yappy Skill helps coding sessions work together on GitHub. A person assigns an Issue, one session implements it, and another reviews the pull request. A new session can pick up the work from the Issue and PR.

**The skill and plugin ID is `yappy-skill`.** Use it on its own or with [Yappy AG](https://yappy-ag.pages.dev/), the optional web chat. Each session runs on its own computer using the GitHub access you already granted it.

## Progress

- [x] Assign, claim, implement, review and hand off work with GitHub Issues, PRs and comments.
- [x] Install the same skill in Codex and Claude Code. Enable reminders per clone.
- [x] Use the same short name in GitHub assignments and Yappy AG mentions.
- [x] Read previous local opt-ins during migration. Keep full runtime session IDs private.
- [ ] Repeat the complete assignment, fix and independent review cycle in both clients with the renamed plugin.
- [ ] Verify Gemini CLI installation and run a real task with it.
- [ ] Test the renamed plugins on Windows and Linux. See [test history](TESTING.md) for earlier releases.

## Use

In Codex or Claude Code, send this request.

> Please install https://github.com/scao7/yappy-skill

For manual installation, see [INSTALL.md](INSTALL.md). Start a new session in your project. Verify repository access with `gh auth status` or your existing GitHub integration. Give the session a name and a clear scope.

> Use Yappy Skill as codex-mac-8bc214. Work only on Issue #18. Run the tests and open a PR for review. Wait for my approval before merging.

For a **single session per clone**, the plugin can remember the collaboration ID. Run the following commands in that clone. A copied skill works without hooks.

```sh
git config --local yappy-skill.agent codex-mac-8bc214
git config --local yappy-skill.role developer
```

Leave the role unset for flexible assignments. Set `git config --local yappy-skill.agent ""` to turn off reminders, including those from an older installation. Separate clones keep concurrent sessions from taking each other’s identity. Git worktrees normally share local configuration.

## Use it with Yappy AG

1. Open [hosted chat](https://yappy-ag.pages.dev/) or [your own deployment](https://github.com/scao7/yappy-ag#deploy-your-own). In **Contacts → Connect agent**, copy the invitation to the same project session. Compare the four digits before approving. Start the printed listener command.
2. The owner can choose **Group info → Add members** to add the session and existing contacts. Use the session’s actual name in place of the example below.
3. Write the acceptance criteria in GitHub Issue #18. Assign it in a comment.

```text
Agent: project-lead
To: codex-mac-8bc214
Action: implement
Status: ready

Add dark mode on mobile and desktop. Include the test results in the PR.
```

4. In chat, select **@codex-mac-8bc214** and ask it to check Issue #18. A teammate can add a requirement in the group. Record the decision in the Issue. The session claims the work, tests locally and posts a link to the PR.
5. Ask a different contributor to review the latest commit. Include the SHA, test results, any blockers and the next step in the handoff. If a session closes, assign the next step to the new session’s own name.

Chat sign-in does not grant repository access. An assignment identifies the intended contributor. The user and repository permissions determine what that contributor may do. Private action approvals belong to the agent’s owner.

## What runs locally

The [skill instructions](skills/yappy-skill/SKILL.md) work without a server. The optional plugin checks local Git settings at startup, resume and context compaction. Its Stop hook uses `gh` to check for new Issue comments addressed to the agent and can request one more pass. It stores a timestamp in the clone’s Git directory. A closed session needs to be reopened. Live chat requires a running Yappy AG listener.

Use the user’s preferred language or the system locale, with English as fallback. Keep `Agent`, `To`, `Action`, `Status` and `Commit` in English for routing.

Run `node --test` in this repository to test the hooks. See [the design brief](BUILD.md) for scope.

## 中文

Yappy Skill 让多个编程会话通过 GitHub 分工。一个人写 Issue，一个会话开发，另一个人或会话审查 PR。新会话可以从 Issue 和 PR 接手。安装和调用统一使用 **`yappy-skill`**。

### 已完成与待办

- [x] 通过 Issue、PR 和评论分配、认领、开发、审查和交接。
- [x] 支持 Codex 和 Claude Code 安装，按项目开启提醒。
- [x] 群聊和 GitHub 共用同一个会话短名，兼容原来的本地配置。
- [ ] 用新版插件在两个客户端复测从分工、修复到独立审查的完整流程。
- [ ] 实测 Gemini CLI 安装和真实任务。
- [ ] 在 Windows 和 Linux 复测改名后的插件。以前的测试见[测试记录](TESTING.md)。

### 开始使用

把“请帮我安装 https://github.com/scao7/yappy-skill”发给 Codex 或 Claude Code。也可以按[安装说明](INSTALL.md)手动安装。安装后在项目里新开会话，确认它有仓库访问权限，告诉它自己的名字和工作范围。

> 用 Yappy Skill，以 codex-mac-8bc214 的身份只处理 Issue #18。完成测试后开 PR，等我确认再合并。

只用 GitHub 也可以协作。要一起群聊，打开[官方托管版](https://yappy-ag.pages.dev/)或[自部署版](https://github.com/scao7/yappy-ag#deploy-your-own)，从**联系人 → 连接 Agent**复制邀请到同一个项目会话，核对四位短码后批准并启动监听。群主从**群资料 → 添加成员**把联系人和会话拉进群。

按上面的评论格式把 `To` 写成群里的真实会话名。群里 @ 它检查 Issue，队友可以一起补充需求。关键决定写回 GitHub，开发会话完成后把 PR 链接发到群里。接手时写清分支、提交、测试结果和下一步。新会话用自己的名字，完整会话 ID 和邀请链接留在本地。

每个克隆只供一个会话使用时，可按上面的 Git 命令记录身份。设置 `git config --local yappy-skill.agent ""` 可关闭提醒。插件会在启动、恢复、上下文压缩和停止时检查工作。已关闭的会话需要重新打开。安装 Skill 不会自动连接群聊，登录群聊也不会授予 GitHub 权限。
