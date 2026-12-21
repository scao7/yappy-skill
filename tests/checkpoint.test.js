const test = require('node:test');
const assert = require('node:assert');
const { execFileSync } = require('child_process');
const fs = require('fs'), os = require('os'), path = require('path');
const { context } = require('../hooks/checkpoint');
const roots = [];
test.after(() => { for (const dir of roots) fs.rmSync(dir, { recursive: true, force: true }); });

function repo(init = true) {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'gc-'));
  roots.push(d);
  if (init) execFileSync('git', ['init', '-q'], { cwd: d });
  return d;
}

test('silent in a clone that is not opted in', () => {
  assert.strictEqual(context(repo(), 'startup'), '');
});

test('silent outside git', () => {
  assert.strictEqual(context(repo(false), 'startup'), '');
});

test('names agent, role and the checkpoint when opted in', () => {
  const d = repo();
  execFileSync('git', ['config', '--local', 'yappy-skill.agent', 'codex-dev-01'], { cwd: d });
  const t = context(d, 'compact');
  assert.match(t, /codex-dev-01/);
  assert.match(t, /role flexible/);
  assert.match(t, /compacted/);
});

test('hook prints Claude/Codex SessionStart JSON', () => {
  const d = repo();
  execFileSync('git', ['config', '--local', 'yappy-skill.agent', 'claude-lead-01'], { cwd: d });
  const out = execFileSync('node', [path.join(__dirname, '../hooks/checkpoint.js')],
    { input: JSON.stringify({ cwd: d, source: 'startup' }), encoding: 'utf8' });
  const j = JSON.parse(out);
  assert.strictEqual(j.hookSpecificOutput.hookEventName, 'SessionStart');
  assert.match(j.hookSpecificOutput.additionalContext, /claude-lead-01/);
  assert.strictEqual(j.systemMessage, 'YAPPY SKILL ACTIVE — claude-lead-01');
});

const { addressed } = require('../hooks/stop');

test('one published name and version across plugin manifests and the installed skill', () => {
  const read = name => fs.readFileSync(path.join(__dirname, '..', name), 'utf8');
  const file = read('skills/yappy-skill/SKILL.md');
  const description = JSON.parse(read('.claude-plugin/marketplace.json')).plugins[0].description;
  assert.match(description, /GitHub/);
  assert.match(file, /^name: yappy-skill$/m);
  const version = file.match(/^  version: "([^"]+)"$/m)[1];
  for (const entry of ['.claude-plugin/plugin.json', '.codex-plugin/plugin.json', 'gemini-extension.json']) {
    const m = JSON.parse(read(entry));
    assert.strictEqual(m.name, 'yappy-skill');
    assert.strictEqual(m.version, version);
    assert.strictEqual(m.description, description);
  }
  for (const entry of ['.claude-plugin/marketplace.json', '.agents/plugins/marketplace.json']) {
    const m = JSON.parse(read(entry));
    assert.strictEqual(m.name, 'yappy-skill');
    assert.deepStrictEqual(m.plugins.map(p => p.name), ['yappy-skill']);
  }
});

test('the illustrated README assignment reaches the session in the example', () => {
  const read = name => fs.readFileSync(path.join(__dirname, '..', name), 'utf8');
  const doc = read('README.md');
  const comment = { body: doc.match(/```text\n([\s\S]+?)\n```/)[1] };
  const id = comment.body.match(/^To: (\S+)$/m)[1];
  assert.deepStrictEqual(addressed([comment], id), [comment]);
  assert.deepStrictEqual(addressed([comment], 'someone-else'), []);
  assert.ok(doc.includes('@' + id));
  assert.ok(doc.includes('](docs/workflow.svg)'));
  const figure = read('docs/workflow.svg');
  for (const text of [id, 'Issue #18', 'Pull request #42']) assert.ok(figure.includes(text), text);
  assert.ok(doc.includes('Please install https://github.com/scao7/yappy-skill'));
  assert.ok(doc.includes('https://yappy-ag.pages.dev/'));
});

test('existing clones keep their identity until they set or explicitly clear the new key', () => {
  const cwd = repo();
  const set = (key, value) => execFileSync('git', ['config', '--local', key, value], { cwd });
  set('agent-git-collab.agent', 'original');
  set('agent-git-collab.role', 'reviewer');
  const saved = context(cwd, 'resume');
  assert.match(saved, /agent original, role reviewer/);
  assert.match(saved, /load the yappy-skill skill/);
  assert.doesNotMatch(saved, /agent-git-collab/);
  set('yappy-skill.agent', 'new');
  assert.match(context(cwd), /agent new, role flexible/);
  set('yappy-skill.agent', '');
  assert.strictEqual(context(cwd), '');
  assert.strictEqual(require('../hooks/stop').check(cwd), null);
});

test('stop hook picks only comments addressed to this agent, not its own', () => {
  const c = [
    { body: 'Agent: claude-win-01\nTo: codex-review-01\nAction: review' },
    { body: 'Agent: codex-review-01\nTo: claude-win-01\nStatus: done' },
    { body: 'To: claude-win-01x' },
    { body: 'just a note' },
  ];
  assert.deepStrictEqual(addressed(c, 'claude-win-01').map(x => x.body), [c[1].body]);
  assert.strictEqual(addressed(c, 'codex-review-01').length, 1);
});

test('stop hook is silent in a clone that is not opted in', () => {
  const out = execFileSync('node', [path.join(__dirname, '../hooks/stop.js')], { input: JSON.stringify({ cwd: repo() }), encoding: 'utf8' });
  assert.strictEqual(out, '');
});
