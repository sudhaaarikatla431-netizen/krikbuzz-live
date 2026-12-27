const test = require('node:test'), assert = require('node:assert'), { spawn } = require('child_process');
const { points, oversText } = require('./server');
test('scoring and overs', () => {
  assert.deepEqual([points('0-5', 5), points('6-10', 5), points('11+', 5)], [10, 3, 0]);
  assert.equal(oversText(13), '2.1');
});
test('API and WebSocket contract', async t => {
  const data = require('os').tmpdir() + `/kb-${Date.now()}.jsonl`;
  const p = spawn('node', ['server.js'], { cwd: __dirname, env: { ...process.env, PORT: '4567', TICK_MS: '100', DATA: data, LLM_KEY: '' } });
  t.after(() => p.kill());
  await new Promise(r => setTimeout(r, 800));
  const call = async (path, body, token) => {
    const r = await fetch('http://localhost:4567/api/' + path, body && { method: 'POST', headers: { authorization: 'Bearer ' + token }, body: JSON.stringify(body) });
    return [r.status, await r.json()];
  };
  assert.equal((await call('health'))[1].status, 'ok');
  const [, { token }] = await call('auth/signup', { email: 'a@b.co', password: 'secret1', name: 'A' });
  assert.equal((await call('matches/demo/simulate', {}, token))[0], 403);
  const pick = { innings: 1, over: 15, bucket: '6-10' };
  assert.equal((await call('matches/demo/predictions', pick, token))[0], 201);
  assert.equal((await call('matches/demo/predictions', pick, token))[0], 409);
  assert.equal((await call('matches/demo/predictions', { ...pick, over: 1 }, token))[0], 409);
  for (let i = 0; i < 5; i++) await call('matches/demo/chat', { text: 'go team' }, token);
  assert.equal((await call('matches/demo/chat', { text: 'go' }, token))[0], 429);
  const seqs = await new Promise(res => {
    const got = [], ws = new WebSocket('ws://localhost:4567/ws?matchId=demo&since=2');
    ws.onmessage = e => { const m = JSON.parse(e.data); if (m.type === 'ball' && got.push(m.seq) === 8) { ws.close(); res(got); } };
  });
  assert.deepEqual(seqs, [3, 4, 5, 6, 7, 8, 9, 10]);
});
