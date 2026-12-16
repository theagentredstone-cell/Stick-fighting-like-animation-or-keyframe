// Online play: two players connect directly (WebRTC) using PeerJS.
// The PeerJS server only introduces them; after that, game data flows peer to peer.
import { Peer } from 'peerjs';

const LETTERS = 'ABCDEFGHJKLMNPQRSTUVWXYZ'; // no I or O
const PREFIX = 'sfight-';

export const makeCode = () => Array.from({ length: 4 }, () => LETTERS[(Math.random() * LETTERS.length) | 0]).join('');
export const cleanCode = (s) => String(s || '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4);
const idFor = (code) => PREFIX + code.toLowerCase();

export const GITHUB_URL = 'https://theagentredstone-cell.github.io/Stick-fighting-like-animation-or-keyframe/';

// Online play can't work inside the Claude page: it blocks outside servers and WebRTC.
export function onlineBlockedHere() {
  const q = new URLSearchParams(location.search);
  if (q.get('artifact') === '1') return true;
  if (typeof RTCPeerConnection === 'undefined') return true;
  return /(^|\.)(claude\.ai|claudeusercontent\.com|anthropic\.com)$/.test(location.hostname);
}

function peerOptions() {
  const q = new URLSearchParams(location.search);
  const o = { debug: 0, config: { iceServers: [{ urls: 'stun:stun.l.google.com:19302' }] } };
  if (q.get('peerhost')) {
    o.host = q.get('peerhost');
    o.port = +(q.get('peerport') || 443);
    o.path = q.get('peerpath') || '/';
    o.secure = q.get('peersecure') !== '0';
  }
  if (q.get('ice') === 'none') o.config = { iceServers: [] };
  return o;
}

const FRIENDLY = {
  'peer-unavailable': 'Nobody is hosting with that code. Check the letters and try again.',
  network: "Couldn't reach the matchmaking server. Check your internet and try again.",
  'server-error': "Couldn't reach the matchmaking server. Try again in a moment.",
  'socket-error': "Couldn't reach the matchmaking server. Check your internet and try again.",
  'socket-closed': 'Lost the connection to the matchmaking server.',
  'browser-incompatible': "This browser can't do online play. Try Chrome, Safari or Edge.",
  webrtc: 'The connection to your friend failed. Some networks block direct connections.',
  disconnected: 'Lost the connection to the matchmaking server.',
};
export const friendly = (err) => FRIENDLY[err && err.type] || (err && err.message) || 'Something went wrong with the connection.';

// One match between two players. Two channels: "ctl" (reliable, ordered) for events,
// "snap" (unordered) for position snapshots many times a second.
export class Net {
  constructor() {
    this.peer = null; this.ctl = null; this.snap = null;
    this.role = null; this.code = ''; this.ready = false; this.closed = false;
    this.lastRecv = 0;
    this.on = { code: null, ready: null, msg: null, snap: null, close: null, error: null };
  }

  host(tries = 3) {
    this.role = 'host';
    this.code = makeCode();
    const peer = (this.peer = new Peer(idFor(this.code), peerOptions()));
    peer.on('open', () => this.on.code?.(this.code));
    peer.on('connection', (c) => {
      if (this.ready || (c.label === 'ctl' && this.ctl) || (c.label === 'snap' && this.snap)) { c.close(); return; }
      this.attach(c);
    });
    peer.on('error', (e) => {
      if (e.type === 'unavailable-id' && tries > 1 && !this.closed) { peer.destroy(); this.host(tries - 1); return; }
      this.fail(e);
    });
    peer.on('disconnected', () => { if (!this.ready && !this.closed) this.fail({ type: 'disconnected' }); });
  }

  join(code) {
    this.role = 'guest';
    this.code = cleanCode(code);
    const peer = (this.peer = new Peer(peerOptions()));
    peer.on('open', () => {
      const to = idFor(this.code);
      this.attach(peer.connect(to, { label: 'ctl', reliable: true, serialization: 'json' }));
      this.attach(peer.connect(to, { label: 'snap', reliable: false, serialization: 'json' }));
    });
    peer.on('error', (e) => this.fail(e));
    peer.on('disconnected', () => { if (!this.ready && !this.closed) this.fail({ type: 'disconnected' }); });
  }

  attach(c) {
    if (c.label === 'snap') this.snap = c; else this.ctl = c;
    c.on('open', () => this.checkReady());
    c.on('data', (d) => {
      this.lastRecv = performance.now();
      if (c.label === 'snap') this.on.snap?.(d); else this.on.msg?.(d);
    });
    c.on('close', () => this.drop());
    c.on('error', (e) => this.fail({ type: 'webrtc', message: e && e.message }));
    if (c.open) this.checkReady();
  }

  checkReady() {
    if (this.ready || !this.ctl || !this.snap || !this.ctl.open || !this.snap.open) return;
    this.ready = true;
    this.lastRecv = performance.now();
    this.on.ready?.(this.role);
  }

  send(msg) { if (this.ctl && this.ctl.open) this.ctl.send(msg); }
  sendSnap(s) { if (this.snap && this.snap.open) this.snap.send(s); }

  // the other player went away
  drop() {
    if (this.closed) return;
    const wasReady = this.ready;
    this.close();
    this.on.close?.(wasReady);
  }

  fail(e) {
    if (this.closed) return;
    const wasReady = this.ready;
    this.close();
    if (wasReady) this.on.close?.(true); else this.on.error?.(e);
  }

  close() {
    if (this.closed) return;
    this.closed = true;
    try { this.send({ t: 'bye' }); } catch (e) { /* ignore */ }
    try { this.ctl && this.ctl.close(); } catch (e) { /* ignore */ }
    try { this.snap && this.snap.close(); } catch (e) { /* ignore */ }
    try { this.peer && this.peer.destroy(); } catch (e) { /* ignore */ }
  }
}

// Keeps recent snapshots of the other player and plays them back slightly in the past,
// so their movement looks smooth even when packets arrive unevenly.
export class SnapBuffer {
  constructor() { this.list = []; this.lastSeq = -1; this.offs = []; }

  push(s) {
    if (s.s <= this.lastSeq) return; // old or duplicate
    this.lastSeq = s.s;
    const off = performance.now() - s.t;
    this.offs.push(off);
    if (this.offs.length > 90) this.offs.shift();
    this.list.push(s);
    if (this.list.length > 40) this.list.shift();
  }

  // render time in the sender's clock
  sample(delay = 70) {
    const L = this.list;
    if (!L.length) return null;
    const off = Math.min(...this.offs);
    const rt = performance.now() - off - delay;
    if (rt <= L[0].t) return { a: L[0], b: L[0], k: 0, ex: 0 };
    for (let i = L.length - 1; i > 0; i--) {
      if (L[i - 1].t <= rt) {
        const a = L[i - 1], b = L[i];
        if (rt >= b.t) return { a: b, b, k: 0, ex: Math.min(0.12, (rt - b.t) / 1000) };
        return { a, b, k: (rt - a.t) / Math.max(1, b.t - a.t), ex: 0 };
      }
    }
    const last = L[L.length - 1];
    return { a: last, b: last, k: 0, ex: Math.min(0.12, (rt - last.t) / 1000) };
  }

  clear() { this.list = []; this.lastSeq = -1; this.offs = []; }
}
