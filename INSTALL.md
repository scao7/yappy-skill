# Install Yappy Skill

[Use the skill](README.md#use) · [中文](#中文) · [Test results](TESTING.md)

Choose **one** method for your client. The skill and plugin ID is `yappy-skill`. Review any hook prompts before allowing them. Open a new session in your project after installation.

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

## Other clients

Clients that support Agent Skills can copy [skills/yappy-skill](skills/yappy-skill) to their skills directory. Gemini CLI has an extension manifest. Its installation and a real assignment still need verification.

```sh
gemini extensions install https://github.com/scao7/yappy-skill
```

## Remove

Use the command for the plugin you installed. For a copied skill, remove only the copied `yappy-skill` directory. If you used a skills installer, use its removal command.

| Client | Command |
| --- | --- |
| Codex plugin | `codex plugin remove yappy-skill@yappy-skill` |
| Claude Code plugin | `claude plugin uninstall yappy-skill@yappy-skill` |
| Gemini CLI, experimental | `gemini extensions uninstall yappy-skill` |

## 中文

选择上方对应客户端的一种安装方式。安装后在项目里新开会话，按[使用说明](README.md#中文)指定会话名和任务范围。

- 只需协作指令，可复制 `skills/yappy-skill/`。需要项目提醒时，选插件安装，检查钩子后再决定是否信任。
- 在项目副本中设置 `yappy-skill.agent`，角色可选。并行会话建议分别使用独立的仓库副本。用 `git config --local yappy-skill.agent ""` 关闭提醒。升级前请停用旧插件。
- 只用 GitHub 就能协作。要在手机上联系这个会话，另行连接 [Yappy AG](https://yappy-ag.pages.dev/)，保持电脑上的监听器运行。手机浏览器中可选「添加到主屏幕」。
- Gemini CLI 尚待实测。卸载时按上表选择相应命令。
