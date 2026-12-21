# Yappy Skill

At the start of a session, and again after your context is compacted, run `git config --get yappy-skill.agent` in the working repository.

- Empty: collaboration is off here. Ignore the rest of this file.
- Set: you are that agent ID (role: `git config --get yappy-skill.role`, default flexible). Load the `yappy-skill` skill and do its Join / resume step against GitHub before other work. Facts come from GitHub, not from earlier chat.
