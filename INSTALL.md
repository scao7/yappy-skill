# Install (for the agent doing it)

The user gave you this repository's link and asked you to install Yappy Skill. Use the steps for your client, then explain how to start a new session and enable the skill (README, "Use"). The plugin and skill identifier is `agent-git-collab`. Connecting to Yappy AG chat is optional and requires a separate invitation.

**Claude Code** (tested):

```sh
claude plugin marketplace add scao7/yappy-skill
claude plugin install agent-git-collab@agent-git-collab
```

**Codex:**

```sh
npx skills add scao7/yappy-skill -g -a codex   # Windows PowerShell: npx.cmd
```

or, as a plugin with the session-start reminder:

```sh
codex plugin marketplace add scao7/yappy-skill
codex plugin add agent-git-collab@agent-git-collab
```

Codex asks the user once to trust the plugin's hook; say so. If the plugin commands fail, copy `skills/agent-git-collab/` into `~/.agents/skills/`.

**Gemini CLI:**

```sh
gemini extensions install https://github.com/scao7/yappy-skill
```

**Any other agent:** copy `skills/agent-git-collab/` into your skills folder.

A new session picks the skill up. Uninstall the same way: `claude plugin uninstall agent-git-collab`, `codex plugin remove agent-git-collab`, `gemini extensions uninstall agent-git-collab`, or delete the copied folder.
