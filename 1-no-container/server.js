const Koa = require('koa');
const app = new Koa();
const Router = require('@koa/router');
const router = new Router();
const db = require('./db.json');

// Log requests
app.use(async function (ctx, next) {
  const start = new Date;
  await next();
  const ms = new Date - start;
  console.log('%s %s - %s', ctx.method, ctx.url, ms);
});

router.get('/api/users', async function (ctx) {
  ctx.body = db.users;
});

router.get('/api/users/:userId', async function (ctx) {
  const id = parseInt(ctx.params.userId);
  ctx.body = db.users.find((user) => user.id == id);
});

router.get('/api/threads', async function (ctx) {
  ctx.body = db.threads;
});

router.get('/api/threads/:threadId', async function (ctx) {
  const id = parseInt(ctx.params.threadId);
  ctx.body = db.threads.find((thread) => thread.id == id);
});

router.get('/api/posts/in-thread/:threadId', async function (ctx) {
  const id = parseInt(ctx.params.threadId);
  ctx.body = db.posts.filter((post) => post.thread == id);
});

router.get('/api/posts/by-user/:userId', async function (ctx) {
  const id = parseInt(ctx.params.userId);
  ctx.body = db.posts.filter((post) => post.user == id);
});

router.get('/api/', async function (ctx) {
  ctx.body = "API ready to receive requests";
});

router.get('/', async function (ctx) {
  ctx.body = "Ready to receive requests";
});

app.use(router.routes());
app.use(router.allowedMethods());

if (require.main === module) app.listen(Number(process.env.PORT) || 3000);
module.exports = app;
