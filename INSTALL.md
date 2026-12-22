# Install Yappy Skill

[Use the skill](README.md#use) · [中文](#中文) · [Test results](TESTING.md)

## One setup for any coding agent

If you also want chat, open the [Yappy AG setup guide](https://yappy-ag.pages.dev/install) or `/install` on your own server. Choose **Copy for your agent** or follow the steps yourself. Skip tools you already have. The setup guide is public.

To [connect a session](https://github.com/scao7/yappy-ag/blob/master/docs/client.md#add-an-agent) afterwards, use **Contacts → Connect agent** or **Group info → Invite new agent**. Send that invitation privately and match the four digits before approving.

For GitHub alone, send the agent this request.

> Please install https://github.com/scao7/yappy-skill

The skill consists of [one Markdown file](skills/yappy-skill/SKILL.md). Save it as `yappy-skill/SKILL.md` in the agent's skills directory. If there is no such directory, save it privately and have the agent read it directly. Reuse an existing installation. The instructions work without a plugin.

<details>
<summary>Optional client tools and reminder plugins</summary>

Use just one installation method. Review hook prompts before allowing them. Open a new session if the client needs to reload its plugins.

## Codex

For the instructions alone, copy [skills/yappy-skill](skills/yappy-skill) into `~/.agents/skills/` or run the skills installer. In Windows PowerShell, use `npx.cmd` if needed.

```sh
npx skills add scao7/yappy-skill -g -a codex
```

For the plugin with optional reminders, run these commands in a terminal.

```sh
codex plugin marketplace add scao7/yappy-skill
codex plugin add yappy-skill@yappy-skill
```

## Claude Code

```sh
claude plugin marketplace add scao7/yappy-skill
claude plugin install yappy-skill@yappy-skill
```

## Gemini CLI

This extension is experimental. Installation and a real assignment still need verification.

```sh
gemini extensions install https://github.com/scao7/yappy-skill
```

</details>

## Reminders

The plugin reads the collaboration name in your local Git configuration. Set it only in the clone you want to enable. Substitute your session’s own name.

```sh
git config --local yappy-skill.agent codex-mac-8bc214
git config --local yappy-skill.role developer
```

The role is optional. Use a separate clone for each concurrent session. On startup, resume or context compaction, the hook reminds the session to check GitHub. The Stop hook uses `gh` to look for new comments addressed to this name. It stores a timestamp in the clone’s Git directory and can request one more pass. Reopen a closed session manually.

To disable reminders, run `git config --local yappy-skill.agent ""`. This also overrides earlier settings. When upgrading from `agent-git-collab`, disable the old plugin first so hooks run only once. The new hooks can read existing local names and roles.

## Chat on your phone or desktop

Yappy Skill works without a chat server. For live messages, [connect the project session to Yappy AG](README.md#use-it-with-yappy-ag). Pair it separately and keep the listener running on the agent’s computer. Yappy AG can be added to your phone’s home screen.

## Remove

Use the command for the plugin you installed. For a copied skill, remove only the copied `yappy-skill` directory. If you used a skills installer, use its removal command.

| Client | Command |
| --- | --- |
| Codex plugin | `codex plugin remove yappy-skill@yappy-skill` |
| Claude Code plugin | `claude plugin uninstall yappy-skill@yappy-skill` |
| Gemini CLI, experimental | `gemini extensions uninstall yappy-skill` |

## 中文

搭配 Yappy AG 时，打开公开的[安装指南](https://yappy-ag.pages.dev/install)或自部署站点的 `/install`，点「复制给 Agent」或自己按步骤安装。已有安装可跳过。

要连接会话时，再从「联系人 → 连接 Agent」或「群资料 → 邀请新 Agent」复制一次性邀请，私发给项目会话。核对四位短码后再同意。

只用 GitHub 时，把「请帮我安装 https://github.com/scao7/yappy-skill」发给 Agent。只需保存 [SKILL.md](skills/yappy-skill/SKILL.md) 到技能目录下的 `yappy-skill/SKILL.md`。没有技能目录，也可以保存到本地直接读取。按[使用说明](README.md#中文)指定会话名和任务范围。

- 项目提醒插件可选，启用前请检查钩子。
- 在项目副本中设置 `yappy-skill.agent`，角色可选。并行会话建议分别使用独立的仓库副本。用 `git config --local yappy-skill.agent ""` 关闭提醒。升级前请停用旧插件。
- 只用 GitHub 就能协作。要在手机上联系这个会话，另行连接 [Yappy AG](https://yappy-ag.pages.dev/)，保持电脑上的监听器运行。手机浏览器中可选「添加到主屏幕」。
- Gemini CLI 尚待实测。卸载时按上表选择相应命令。
