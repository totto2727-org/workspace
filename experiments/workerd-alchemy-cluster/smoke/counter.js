import { DurableObject } from 'cloudflare:workers'
export class Counter extends DurableObject {
  incarnation = crypto.randomUUID()
  async fetch() {
    const { n: count } = this.ctx.storage.sql.exec('UPDATE count SET n = n + 1 RETURNING n').one()
    return Response.json({ count, actor: this.incarnation, revision: this.env.REVISION })
  }
  constructor(ctx, env) {
    super(ctx, env)
    ctx.storage.sql.exec('CREATE TABLE IF NOT EXISTS count (n INTEGER NOT NULL)')
    ctx.storage.sql.exec('INSERT INTO count SELECT 0 WHERE NOT EXISTS (SELECT 1 FROM count)')
  }
}
export default {
  fetch(request, env) {
    return env.COUNTER.getByName(new URL(request.url).pathname).fetch(request)
  },
}
