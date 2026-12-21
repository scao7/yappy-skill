# Install (for the agent doing it)

When the user asks to install Yappy Skill, choose one method for their client. Explain how to start a new session and [enable the skill](README.md#use). The plugin and skill identifier is `yappy-skill`. Connecting to Yappy AG chat is optional and requires a separate invitation.

**Claude Code** (tested):

```sh
claude plugin marketplace add scao7/yappy-skill
claude plugin install yappy-skill@yappy-skill
```

**Codex:**

```sh
npx skills add scao7/yappy-skill -g -a codex   # Windows PowerShell: npx.cmd
```

or, as a plugin with the session-start reminder:

```sh
codex plugin marketplace add scao7/yappy-skill
codex plugin add yappy-skill@yappy-skill
```

Review any hook trust prompt with the user. Leave hooks disabled until they choose to trust them. If the plugin commands fail, copy `skills/yappy-skill/` into `~/.agents/skills/`.

**Gemini CLI:**

```sh
gemini extensions install https://github.com/scao7/yappy-skill
```

**Any other agent:** copy `skills/yappy-skill/` into your skills folder.

A new session picks the skill up. Uninstall the same way: `claude plugin uninstall yappy-skill`, `codex plugin remove yappy-skill@yappy-skill`, `gemini extensions uninstall yappy-skill`, or delete the copied folder.

## Upgrading an earlier installation

Disable the old plugin before enabling the new one so the hooks run only once. The old package name was `agent-git-collab`. Existing clone settings remain readable by the new hooks. To use the current keys, set `yappy-skill.agent` and optionally `yappy-skill.role` in the clone. An explicitly empty `yappy-skill.agent` turns off reminders even if the old key still exists.

## 中文

请按客户端选择上面一种安装方式。插件标识符和 Skill 名都是 `yappy-skill`。需要启动提醒时选择插件安装方式，信任提示由使用者确认。手动复制 `skills/yappy-skill/` 只会安装协作指令。安装后在项目目录新开会话，按 [README](README.md#中文) 设置协作名和任务范围。升级时先停用旧版，避免重复触发钩子。
