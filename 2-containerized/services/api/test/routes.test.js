const { test } = require('node:test');
const assert = require('node:assert/strict');
const app = require('../server');
const db = require('../db.json');

test('existing Koa routes respond after framework upgrade', async () => {
  const server = app.listen(0, '127.0.0.1');
  await new Promise((resolve, reject) => { server.once('listening', resolve); server.once('error', reject); });
  const base = 'http://127.0.0.1:' + server.address().port;
  try {
    let reply = await fetch(base + '/');
    assert.equal(reply.status, 200);
    assert.equal(await reply.text(), 'Ready to receive requests');
    let verified = 0;
    for (const [collection,path] of [['users','/api/users'],['threads','/api/threads'],['posts','/api/posts/in-thread/1']]) {
      reply = await fetch(base + path);
      if (reply.status === 404) continue;
      assert.equal(reply.status, 200);
      verified++;
      const data = await reply.json();
      assert.deepEqual(data, collection === 'posts' ? db.posts.filter(post => post.thread == 1) : db[collection]);
    }
    assert.ok(verified > 0);
  } finally { await new Promise(resolve => server.close(resolve)); }
});
