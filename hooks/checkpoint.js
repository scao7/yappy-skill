#!/usr/bin/env node
// SessionStart (startup/resume/compact): in an opted-in clone, remind the agent to load
// yappy-skill and check GitHub. Silent elsewhere. No network, no credentials, no state.
const { execFileSync } = require('child_process');

function git(cwd, key) {
  try {
    return execFileSync('git', ['config', '--local', '--get', key], { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
  } catch { return undefined; }
}

// Read existing local opt-ins during migration. An explicitly empty new key disables both.
function identity(cwd) {
  const configured = git(cwd, 'yappy-skill.agent');
  const key = configured === undefined ? 'agent-git-collab' : 'yappy-skill';
  const agent = configured ?? git(cwd, key + '.agent');
  return agent ? { agent, role: git(cwd, key + '.role') || 'flexible' } : {};
}

function context(cwd, source, { agent, role } = identity(cwd)) {
  if (!agent) return '';
  const why = source === 'compact' ? 'Context was compacted' : source === 'resume' ? 'Session resumed' : 'Session started';
  return `yappy-skill is enabled in this clone. You are agent ${agent}, role ${role}. ` +
    `${why}: load the yappy-skill skill and run its Join / resume step against GitHub ` +
    `(your open feedback first, then assigned reviews/fixes, then assigned Issues) before other work. ` +
    `Facts come from GitHub, not from earlier chat. ` +
    `Begin every reply to the user with: [yappy-skill ${agent}] <Issue/PR you are on, or "no assigned work">.`;
}

if (require.main === module) {
  let raw = '';
  process.stdin.on('data', d => (raw += d)).on('end', () => {
    let input = {};
    try { input = JSON.parse(raw || '{}'); } catch {}
    const cwd = input.cwd || process.cwd(), who = identity(cwd);
    const text = context(cwd, input.source, who);
    if (!text) return;
    const out = { hookSpecificOutput: { hookEventName: 'SessionStart', additionalContext: text } };
    // Claude Code shows systemMessage to the user; Codex (sets PLUGIN_DATA) shows it as a warning, and shows the context line anyway.
    if (!process.env.PLUGIN_DATA) out.systemMessage = `YAPPY SKILL ACTIVE — ${who.agent}`;
    process.stdout.write(JSON.stringify(out));
  });
}
module.exports = { context, identity };
