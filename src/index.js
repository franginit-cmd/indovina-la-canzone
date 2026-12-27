// Indovina la canzone — server in tempo reale su Cloudflare Workers.
// Ogni partita (codice di 4 lettere) è un Durable Object che tiene aperte
// le connessioni WebSocket dello schermo e dei telefoni e inoltra a tutti
// lo stato di ciascuno ("presenza").

import { DurableObject } from "cloudflare:workers";

const ROOM_RE = /^g-[a-z0-9]{4}$/;
const MAX_MSG = 4096;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const m = url.pathname.match(/^\/ws\/([^/]+)$/);
    if (m) {
      const name = m[1].toLowerCase();
      if (!ROOM_RE.test(name)) return new Response("Codice non valido", { status: 400 });
      if (request.headers.get("Upgrade") !== "websocket")
        return new Response("Serve una connessione WebSocket", { status: 426 });
      const stub = env.GAME.get(env.GAME.idFromName(name));
      return stub.fetch(request);
    }
    return env.ASSETS.fetch(request);
  },
};

export class Game extends DurableObject {
  async fetch(request) {
    const pair = new WebSocketPair();
    const [client, server] = Object.values(pair);
    const id = crypto.randomUUID().slice(0, 8);
    this.ctx.acceptWebSocket(server);
    server.serializeAttachment({ id, pr: {}, at: Date.now() });

    server.send(JSON.stringify({ t: "hello", id }));
    const list = this.ctx.getWebSockets()
      .filter((ws) => ws !== server)
      .map((ws) => ws.deserializeAttachment())
      .filter(Boolean);
    server.send(JSON.stringify({ t: "peers", list }));
    // Brani già usciti in questa partita (codice fisso): servono a non ripeterli tra una serata e l'altra.
    try { server.send(JSON.stringify({ t: "used", list: (await this.ctx.storage.get("used")) || [] })); } catch {}
    return new Response(null, { status: 101, webSocket: client });
  }

  async webSocketMessage(ws, message) {
    if (typeof message !== "string" || message.length > MAX_MSG) return;
    let msg;
    try { msg = JSON.parse(message); } catch { return; }
    if (msg?.t === "ping") { ws.send('{"t":"pong"}'); return; }
    if (msg?.t === "used" && Array.isArray(msg.add)) {
      const add = msg.add.filter((x) => typeof x === "string").map((x) => x.slice(0, 120)).slice(0, 60);
      if (!add.length) return;
      const old = (await this.ctx.storage.get("used")) || [];
      await this.ctx.storage.put("used", [...old, ...add].slice(-2000));
      return;
    }
    if (msg?.t !== "pr" || typeof msg.pr !== "object" || msg.pr === null) return;
    const att = ws.deserializeAttachment() || {};
    const next = { id: att.id, pr: msg.pr, at: Date.now() };
    ws.serializeAttachment(next);
    this.broadcast({ t: "upd", ...next });
  }

  async webSocketClose(ws) { this.left(ws); }
  async webSocketError(ws) { this.left(ws); }

  left(ws) {
    const att = ws.deserializeAttachment();
    if (att?.id) this.broadcast({ t: "left", id: att.id }, ws);
    try { ws.close(1000, "bye"); } catch {}
  }

  broadcast(obj, skip) {
    const s = JSON.stringify(obj);
    for (const ws of this.ctx.getWebSockets()) {
      if (ws === skip) continue;
      try { ws.send(s); } catch {}
    }
  }
}
