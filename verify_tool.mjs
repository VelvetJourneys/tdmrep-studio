#!/usr/bin/env node
/* ============================================================
   TDMRep AI Opt-Out Studio — verify_tool.mjs
   Full security audit + headless-Chromium functional test.

   ZERO npm dependencies: uses Node's native http, fs, child_process,
   fetch and WebSocket to drive headless Chrome over CDP.

   Exits 0 only when 100% ALL PASS.
   ============================================================ */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import crypto from 'node:crypto';
import { spawn, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const APP_DIR = __dirname;

// Same secret as app.js / generate_license_key.mjs (shipped client-side by design).
const SECRET = 'e941e813560b045f5d067eaaad7a54f0d9eba58084ab97972b4b6d1f87c4d10d';
const EDITION = '0001';
const LICENSE_NAMESPACE = 'http://www.w3.org/ns/tdmrep/';
const POLICY_URL = 'https://example.com/tdm-policy.html';

// Real-world fixtures (independent of the app — compiled by the Velvet KDP factory).
const REAL_PDF = 'D:\\Projects\\velvet-cook-factory\\output\\book-04-high-protein-mediterranean-for-one\\high-protein-mediterranean-kitchen-for-one-paperback-6x9.pdf';
const REAL_EPUB = 'D:\\Projects\\velvet-cook-factory\\output\\book-04-high-protein-mediterranean-for-one\\high-protein-mediterranean-kitchen-for-one-kindle.epub';

// Independent Python pymupdf + zipfile/XML validation (run once per build).
const PYTHON_SOURCE = [
"import sys, json, zipfile",
"import xml.etree.ElementTree as ET",
"def _fullpath(root):",
"    for el in root.iter():",
"        if el.tag.split('}')[-1] == 'rootfile':",
"            return el.attrib.get('full-path')",
"    return None",
"def check_pdf(path, spec):",
"    c = {}",
"    try:",
"        import pymupdf",
"        doc = pymupdf.open(path)",
"        c['opens'] = True",
"        c['pages'] = doc.page_count",
"        c['pages_ok'] = doc.page_count == spec.get('pages', doc.page_count)",
"        xmp = doc.get_xml_metadata() or ''",
"        c['xmp_res'] = '<tdm:reservation>1</tdm:reservation>' in xmp",
"        c['xmp_pol'] = ('<tdm:policy>' + spec.get('policy','') + '</tdm:policy>') in xmp",
"        for name in spec.get('preserve', []):",
"            c['preserve:' + name] = name in xmp",
"        for key in spec.get('expect', {}):",
"            c[key] = key in xmp",
"        txt = doc.load_page(0).get_text() if doc.page_count > 0 else ''",
"        if spec.get('text'):",
"            c['text'] = spec['text'] in txt",
"        doc.close()",
"    except Exception as e:",
"        c['opens'] = False",
"        c['error'] = repr(e)",
"    return c",
"def check_epub(path, spec):",
"    c = {}",
"    try:",
"        zf = zipfile.ZipFile(path)",
"        infos = zf.infolist()",
"        c['mimetype_first'] = infos[0].filename == 'mimetype'",
"        c['mimetype_store'] = infos[0].compress_type == 0",
"        c['mimetype_bytes'] = zf.read('mimetype') == b'application/epub+zip'",
"        container = zf.read('META-INF/container.xml')",
"        fp = _fullpath(ET.fromstring(container))",
"        c['opf_present'] = fp is not None",
"        opf = zf.read(fp).decode('utf-8')",
"        ET.fromstring(opf.encode('utf-8'))",
"        c['opf_xml_valid'] = True",
"        pol = spec.get('policy','')",
"        c['reservation'] = opf.count('<meta property=\"tdm:reservation\">1</meta>')",
"        c['policy'] = opf.count('<meta property=\"tdm:policy\">' + pol + '</meta>')",
"        c['no_dup_reservation'] = c['reservation'] == 1",
"        c['no_dup_policy'] = c['policy'] == 1",
"        c['prefix_ok'] = ('prefix=' in opf) and ('tdm: http://www.w3.org/ns/tdmrep#' in opf)",
"        zf.close()",
"    except Exception as e:",
"        c['opf_xml_valid'] = False",
"        c['error'] = repr(e)",
"    return c",
"manifest = json.load(open(sys.argv[1], encoding='utf-8'))",
"out = []",
"for item in manifest:",
"    checks = check_pdf(item['path'], item) if item['kind'] == 'pdf' else check_epub(item['path'], item)",
"    out.append({'path': item['path'], 'kind': item['kind'], 'checks': checks})",
"print(json.dumps(out))",
].join('\n');

function runPythonChecks(manifest, tmpDir) {
  const manifestPath = path.join(tmpDir, 'py-manifest.json');
  const scriptPath = path.join(tmpDir, 'py-check.py');
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));
  fs.writeFileSync(scriptPath, PYTHON_SOURCE);
  const r = spawnSync('python', ['-I', scriptPath, manifestPath], { encoding: 'utf8', timeout: 180000 });
  if (r.status !== 0) return { error: 'python exit ' + r.status + '\n' + (r.stderr || '').slice(0, 800) };
  const line = (r.stdout || '').trim().split('\n').pop();
  try { return { results: JSON.parse(line) }; }
  catch (e) { return { error: 'python parse: ' + (r.stderr || r.stdout || '').slice(0, 800) }; }
}

function sha256Hex(s) { return crypto.createHash('sha256').update(s, 'utf8').digest('hex'); }
function makeLicenseKey(serial) {
  serial = serial.trim().toUpperCase();
  const checksum = sha256Hex(SECRET + ':' + serial + ':' + EDITION).slice(0, 4).toUpperCase();
  return 'TDM-PRO-' + serial + '-' + EDITION + '-' + checksum;
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/* ------------------------------------------------------------
   Static security audit (no browser)
   ------------------------------------------------------------ */
function stripJsComments(src) {
  let out = '';
  let i = 0;
  const n = src.length;
  while (i < n) {
    const c = src[i], nc = src[i + 1];
    if (c === '/' && nc === '/') { while (i < n && src[i] !== '\n') i++; continue; }
    if (c === '/' && nc === '*') { i += 2; while (i < n && !(src[i] === '*' && src[i + 1] === '/')) i++; i += 2; continue; }
    if (c === '"' || c === "'" || c === '`') {
      const q = c; out += c; i++;
      while (i < n) {
        const ch = src[i];
        if (ch === '\\') { out += src[i] + (src[i + 1] || ''); i += 2; continue; }
        out += ch; i++;
        if (ch === q) break;
      }
      continue;
    }
    out += c; i++;
  }
  return out;
}

function staticAudit() {
  const problems = [];
  const html = fs.readFileSync(path.join(APP_DIR, 'index.html'), 'utf8');
  const js = fs.readFileSync(path.join(APP_DIR, 'app.js'), 'utf8');
  const css = fs.readFileSync(path.join(APP_DIR, 'styles.css'), 'utf8');

  // HTML: CSP meta present & strict (content value contains single quotes)
  const csp = /<meta[^>]*http-equiv\s*=\s*["']Content-Security-Policy["'][^>]*content\s*=\s*(?:"([^"]*)"|'([^']*)')/i.exec(html);
  const cspValue = csp ? (csp[1] !== undefined ? csp[1] : csp[2]) : null;
  if (!cspValue) problems.push('HTML: missing CSP meta tag');
  else {
    const v = cspValue;
    if (!/default-src\s+'none'/.test(v)) problems.push('HTML: CSP default-src must be \'none\'');
    if (!/script-src\s+'self'/.test(v)) problems.push('HTML: CSP script-src must be \'self\'');
    if (!/style-src\s+'self'/.test(v)) problems.push('HTML: CSP style-src must be \'self\'');
    if (/'unsafe-inline'/.test(v)) problems.push('HTML: CSP must not contain unsafe-inline');
    if (/'unsafe-eval'/.test(v)) problems.push('HTML: CSP must not contain unsafe-eval');
  }

  // HTML: no inline executable script/style/handlers (JSON-LD data blocks allowed)
  if (/<script(?![^>]*\bsrc=)(?![^>]*type\s*=\s*["']application\/ld\+json["'])[^>]*>/i.test(html)) problems.push('HTML: inline <script> present');
  if (/<style[\s>]/i.test(html)) problems.push('HTML: inline <style> present');
  if (/\son[a-z]+\s*=/i.test(html)) problems.push('HTML: inline event handler attribute present');
  if (/\sstyle\s*=\s*["']/i.test(html)) problems.push('HTML: inline style attribute present');

  // JS: no dangerous sinks (scan comment-stripped source)
  const jsStripped = stripJsComments(js);
  const sinks = [
    ['innerHTML', /\binnerHTML\b/],
    ['outerHTML', /\bouterHTML\b/],
    ['insertAdjacentHTML', /\binsertAdjacentHTML\b/],
    ['document.write', /\bdocument\.write\b/],
    ['eval(', /\beval\s*\(/],
    ['new Function', /new\s+Function\s*\(/],
  ];
  for (const [name, re] of sinks) if (re.test(jsStripped)) problems.push('JS: forbidden sink used: ' + name);

  // CSS: no external imports / remote url()
  if (/@import\b/i.test(css)) problems.push('CSS: @import present (external dependency)');
  if (/url\(\s*['"]?\s*https?:\/\//i.test(css)) problems.push('CSS: remote url() present');

  return problems;
}

/* ------------------------------------------------------------
   Independent PDF incremental-update validator (Node-side)
   ------------------------------------------------------------ */
function pdfLatin(buf) { return Buffer.from(buf).toString('latin1'); }

function readPdfDict(s, start) {
  let i = s.indexOf('<<', start);
  if (i < 0) return null;
  let depth = 0, j = i;
  while (j < s.length) {
    const c = s[j];
    if (c === '(') { j = skipPdfString(s, j); continue; }
    if (c === '<' && s[j + 1] === '<') { depth++; j += 2; continue; }
    if (c === '>' && s[j + 1] === '>') { depth--; j += 2; if (depth === 0) return s.slice(i, j); continue; }
    j++;
  }
  return null;
}
function skipPdfString(s, i) {
  let d = 0, j = i;
  while (j < s.length) {
    const c = s[j];
    if (c === '\\') { j += 2; continue; }
    if (c === '(') { d++; j++; continue; }
    if (c === ')') { d--; j++; if (d === 0) return j; continue; }
    j++;
  }
  return j;
}
function findObjIdx(s, num) {
  const needle = num + ' 0 obj';
  let from = 0;
  while (true) {
    const i = s.indexOf(needle, from);
    if (i < 0) return -1;
    const prev = i === 0 ? '\n' : s[i - 1];
    const next = s[i + needle.length];
    if (!/[0-9]/.test(prev) && (next === undefined || !/[0-9]/.test(next))) return i;
    from = i + 1;
  }
}
function parseXrefTable(s, offset) {
  // returns {entries:[{num, offset}], trailerDict, size, prev, root}
  let p = offset;
  if (s.slice(p, p + 4) !== 'xref') return null;
  const entries = [];
  let trailerDict = null;
  const trailerIdx = s.indexOf('trailer', p);
  if (trailerIdx < 0) return null;
  let q = p + 4;
  while (q < trailerIdx) {
    // read subsection header "start count"
    const m = /^\s*(\d+)\s+(\d+)\s*\n/.exec(s.slice(q, trailerIdx));
    if (!m) break;
    const start = parseInt(m[1], 10);
    const count = parseInt(m[2], 10);
    q += m[0].length;
    for (let k = 0; k < count; k++) {
      const line = s.slice(q, q + 20);
      if (line.length < 18) { q += 20; continue; }
      const off = parseInt(line.slice(0, 10), 10);
      const type = line[17]; // 'n' or 'f'
      if (type === 'n') entries.push({ num: start + k, offset: off });
      q += 20;
    }
  }
  trailerDict = readPdfDict(s, trailerIdx + 7);
  if (!trailerDict) return null;
  const getNum = (name) => {
    const m = new RegExp('/' + name + '\\s+(\\d+)\\s+0\\s+R').exec(trailerDict);
    return m ? parseInt(m[1], 10) : null;
  };
  return {
    entries,
    size: (/\/(Size)\s+(\d+)/.exec(trailerDict) || [])[2] ? parseInt((/\/Size\s+(\d+)/.exec(trailerDict))[2], 10) : null,
    root: getNum('Root'),
    prev: (() => { const m = /\/Prev\s+(\d+)/.exec(trailerDict); return m ? parseInt(m[1], 10) : null; })(),
    trailerDict,
  };
}

function validatePdfIncremental(buf) {
  const errs = [];
  const s = pdfLatin(buf);
  if (!s.startsWith('%PDF-')) { errs.push('not a PDF (missing %PDF- header)'); return errs; }
  const lastStartxref = s.lastIndexOf('startxref');
  if (lastStartxref < 0) { errs.push('missing startxref'); return errs; }
  const xrefOffset = parseInt((/startxref\s+(\d+)/.exec(s.slice(lastStartxref)) || [])[1], 10);
  if (Number.isNaN(xrefOffset)) { errs.push('bad startxref'); return errs; }

  // walk the xref /Prev chain
  const xrefs = [];
  let off = xrefOffset;
  for (let i = 0; i < 12 && off != null; i++) {
    const x = parseXrefTable(s, off);
    if (!x) { errs.push('xref table unparseable at ' + off); break; }
    xrefs.push(x);
    off = x.prev;
  }
  if (xrefs.length === 0) { errs.push('no xref found'); return errs; }

  // every 'n' entry in the newest xref must point to a real object
  const newest = xrefs[0];
  for (const e of newest.entries) {
    if (s.slice(e.offset, e.offset + 20).indexOf(e.num + ' 0 obj') !== 0) {
      errs.push('xref entry ' + e.num + ' points to bad offset ' + e.offset);
    }
  }
  if (newest.prev == null) errs.push('incremental update missing /Prev (no prior xref chain)');

  // effective root must reference /Metadata
  const root = newest.root;
  if (root == null) { errs.push('newest trailer missing /Root'); return errs; }
  const rootIdx = findObjIdx(s, root);
  if (rootIdx < 0) { errs.push('root object ' + root + ' not found'); return errs; }
  const rootDict = readPdfDict(s, rootIdx);
  if (!rootDict) { errs.push('root dict unparseable'); return errs; }
  const metaRef = /\/Metadata\s+(\d+)\s+0\s+R/.exec(rootDict);
  if (!metaRef) { errs.push('root catalog missing /Metadata'); return errs; }
  const metaNum = parseInt(metaRef[1], 10);
  const metaIdx = findObjIdx(s, metaNum);
  if (metaIdx < 0) { errs.push('metadata object not found'); return errs; }
  const streamIdx = s.indexOf('stream', metaIdx);
  if (streamIdx < 0) { errs.push('metadata object has no stream'); return errs; }
  const metaDict = s.slice(metaIdx, streamIdx);
  if (!/\/Type\s*\/Metadata/.test(metaDict)) errs.push('metadata object not /Type /Metadata');
  if (!/\/Subtype\s*\/XML/.test(metaDict)) errs.push('metadata object not /Subtype /XML');
  const lm = /\/Length\s+(\d+)/.exec(metaDict);
  if (!lm) { errs.push('metadata stream missing /Length'); }
  else {
    let dataStart = streamIdx + 6;
    if (s[dataStart] === '\r') dataStart++;
    if (s[dataStart] === '\n') dataStart++;
    const length = parseInt(lm[1], 10);
    const xmp = s.slice(dataStart, dataStart + length);
    if (xmp.indexOf('<tdm:reservation>1</tdm:reservation>') < 0) errs.push('XMP missing <tdm:reservation>1</tdm:reservation>');
    if (xmp.indexOf('<tdm:policy>' + POLICY_URL + '</tdm:policy>') < 0) errs.push('XMP missing <tdm:policy>');
    if (xmp.indexOf('xmlns:tdm="' + LICENSE_NAMESPACE + '"') < 0) errs.push('XMP missing tdm namespace');
  }
  return errs;
}

/* ------------------------------------------------------------
   Minimal HTTP static server
   ------------------------------------------------------------ */
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
  '.pdf': 'application/pdf',
  '.epub': 'application/epub+zip',
  '.zip': 'application/zip',
};
function startServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      try {
        let urlPath = decodeURIComponent(new URL(req.url, 'http://x').pathname);
        if (urlPath === '/') urlPath = '/index.html';
        const rel = urlPath.replace(/^\/+/, '');
        const full = path.normalize(path.join(APP_DIR, rel));
        if (!full.startsWith(APP_DIR)) { res.writeHead(403); res.end('forbidden'); return; }
        if (!fs.existsSync(full) || fs.statSync(full).isDirectory()) { res.writeHead(404); res.end('not found'); return; }
        const ext = path.extname(full).toLowerCase();
        res.writeHead(200, {
          'Content-Type': MIME[ext] || 'application/octet-stream',
          'Cache-Control': 'no-store',
        });
        res.end(fs.readFileSync(full));
      } catch (e) {
        res.writeHead(500); res.end('error');
      }
    });
    server.listen(0, '127.0.0.1', () => resolve(server));
  });
}

/* ------------------------------------------------------------
   CDP client over native WebSocket
   ------------------------------------------------------------ */
class CDP {
  constructor(ws) { this.ws = ws; this.id = 0; this.pending = new Map(); this.events = []; this.handlers = new Map(); }
  static connect(url) {
    return new Promise((resolve, reject) => {
      const ws = new WebSocket(url);
      const c = new CDP(ws);
      ws.addEventListener('message', (ev) => c._onMessage(ev.data));
      ws.addEventListener('open', () => resolve(c));
      ws.addEventListener('error', (e) => reject(new Error('ws error')));
      ws.addEventListener('close', () => { for (const p of c.pending.values()) p.reject(new Error('ws closed')); });
    });
  }
  _onMessage(data) {
    let msg;
    try { msg = JSON.parse(typeof data === 'string' ? data : data.toString()); } catch (e) { return; }
    if (msg.id) {
      const p = this.pending.get(msg.id);
      if (p) { this.pending.delete(msg.id); msg.error ? p.reject(new Error(JSON.stringify(msg.error))) : p.resolve(msg.result); }
    } else if (msg.method) {
      this.events.push(msg);
      const hs = this.handlers.get(msg.method);
      if (hs) for (const h of hs) h(msg.params);
    }
  }
  send(method, params = {}) {
    const id = ++this.id;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  on(method, handler) {
    if (!this.handlers.has(method)) this.handlers.set(method, []);
    this.handlers.get(method).push(handler);
  }
  close() { try { this.ws.close(); } catch (e) {} }
}

async function evaluate(cdp, expression) {
  const r = await cdp.send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
  if (r.exceptionDetails) throw new Error('page exception: ' + (r.exceptionDetails.exception && r.exceptionDetails.exception.description ? r.exceptionDetails.exception.description : JSON.stringify(r.exceptionDetails)));
  return r.result ? r.result.value : undefined;
}

/* ------------------------------------------------------------
   Test harness
   ------------------------------------------------------------ */
const results = [];
function record(name, ok, detail) {
  results.push({ name, ok, detail: detail || '' });
  const mark = ok ? 'PASS' : 'FAIL';
  console.log('  [' + mark + '] ' + name + (detail ? '  — ' + detail : ''));
}
function summary() {
  const failed = results.filter((r) => !r.ok);
  console.log('\n========================================================');
  if (failed.length === 0) {
    console.log('RESULT: ALL PASS (' + results.length + '/' + results.length + ')');
    console.log('========================================================');
    return 0;
  }
  console.log('RESULT: ' + failed.length + ' FAILED of ' + results.length);
  for (const f of failed) console.log('  FAIL — ' + f.name + (f.detail ? ' — ' + f.detail : ''));
  console.log('========================================================');
  return 1;
}

async function waitFor(fn, timeout = 8000, interval = 100) {
  const start = Date.now();
  while (Date.now() - start < timeout) {
    const v = await fn();
    if (v) return v;
    await sleep(interval);
  }
  throw new Error('waitFor timed out');
}

/* ------------------------------------------------------------
   Main
   ------------------------------------------------------------ */
async function main() {
  console.log('TDMRep AI Opt-Out Studio — verification\n');

  // 1. Static security audit
  console.log('[1] Static security audit');
  const staticProblems = staticAudit();
  record('static audit — no CSP/inline/dangerous-sink violations',
    staticProblems.length === 0,
    staticProblems.length === 0 ? '' : staticProblems.join(' | '));

  // 2. Start servers + Chrome
  const server = await startServer();
  const port = server.address().port;
  const baseUrl = 'http://127.0.0.1:' + port + '/index.html';
  console.log('    serving app at ' + baseUrl);

  const chrome = findChrome();
  if (!chrome) { record('Chrome located', false, 'set CHROME_PATH to your chrome.exe'); return summary(); }
  record('Chrome located', true, chrome);

  const debugPort = 21000 + Math.floor(Math.random() * 20000);
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'tdmrep-verify-'));
  const downloadDir = path.join(tmpDir, 'downloads');
  fs.mkdirSync(downloadDir);

  const chromeProc = spawn(chrome, [
    '--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check',
    '--disable-background-networking', '--disable-extensions', '--disable-component-update',
    '--hide-scrollbars', '--window-size=1440,900',
    '--remote-debugging-port=' + debugPort, '--user-data-dir=' + path.join(tmpDir, 'profile'),
    'about:blank',
  ], { stdio: 'ignore' });

  let cdp;
  try {
    await waitFor(async () => {
      try { const r = await fetch('http://127.0.0.1:' + debugPort + '/json/version'); return r.ok; } catch (e) { return false; }
    }, 15000, 200);

    let targets = await (await fetch('http://127.0.0.1:' + debugPort + '/json')).json();
    let page = targets.find((x) => x.type === 'page');
    if (!page) {
      await fetch('http://127.0.0.1:' + debugPort + '/json/new?about:blank', { method: 'PUT' });
      targets = await (await fetch('http://127.0.0.1:' + debugPort + '/json')).json();
      page = targets.find((x) => x.type === 'page');
    }
    cdp = await CDP.connect(page.webSocketDebuggerUrl);
    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');
    await cdp.send('Log.enable');
    await cdp.send('Network.enable');
    await cdp.send('DOM.enable');
    await cdp.send('Browser.setDownloadBehavior', { behavior: 'allow', downloadPath: downloadDir, eventsEnabled: true });

    let loadResolve = null;
    cdp.on('Page.loadEventFired', () => { if (loadResolve) { loadResolve(); loadResolve = null; } });
    const goto = async (url) => {
      const p = new Promise((res) => { loadResolve = res; });
      await cdp.send('Page.navigate', { url });
      await Promise.race([p, sleep(10000)]);
      await waitFor(async () => evaluate(cdp, '!!(window.__tdmrep)').catch(() => false));
    };
    const gotoPlain = async (url) => {
      const p = new Promise((res) => { loadResolve = res; });
      await cdp.send('Page.navigate', { url });
      await Promise.race([p, sleep(10000)]);
      await waitFor(async () => evaluate(cdp, 'document.readyState === "complete"').catch(() => false));
    };
    const reloadFresh = async (url) => {
      await goto(url);
      await evaluate(cdp, 'localStorage.clear()');
      await cdp.send('Page.reload');
      await new Promise((res) => { loadResolve = res; });
      await sleep(300);
      await waitFor(async () => evaluate(cdp, '!!(window.__tdmrep)').catch(() => false));
    };
    const eventsSince = (n) => cdp.events.slice(n);

    // --- 2a. Network egress + console errors on first load
    console.log('[2] Browser load — zero errors / zero egress');
    const netStart = cdp.events.length;
    await goto(baseUrl);
    await sleep(500);

    const requests = cdp.events.filter((e) => e.method === 'Network.requestWillBeSent')
      .map((e) => e.params.request && e.params.request.url).filter(Boolean);
    const external = requests.filter((u) => !u.startsWith('http://127.0.0.1:' + port) && !u.startsWith('data:') && !u.startsWith('blob:'));
    record('no external network requests', external.length === 0, external.length ? external.slice(0, 3).join(' | ') : requests.length + ' requests, all local');

    const loadingFailed = cdp.events.filter((e) => e.method === 'Network.loadingFailed');
    record('no failed network requests', loadingFailed.length === 0, loadingFailed.length ? loadingFailed[0].params.errorText : '');

    const consoleErrs = cdp.events.filter((e) =>
      (e.method === 'Runtime.consoleAPICalled' && e.params.type === 'error') ||
      (e.method === 'Log.entryAdded' && e.params.entry && e.params.entry.level === 'error'));
    const pageExceptions = cdp.events.filter((e) => e.method === 'Runtime.exceptionThrown');
    const violations = cdp.events.filter((e) =>
      e.method === 'Log.entryAdded' && e.params.entry &&
      (e.params.entry.source === 'violation' || /Content Security Policy|Refused to|violat/i.test(e.params.entry.text || '')));
    record('zero console errors', consoleErrs.length === 0, consoleErrs.length ? consoleErrs[0].params.entry ? consoleErrs[0].params.entry.text : consoleErrs[0].params.type : '');
    record('zero uncaught page exceptions', pageExceptions.length === 0, pageExceptions.length ? JSON.stringify(pageExceptions[0].params.exceptionDetails).slice(0, 200) : '');
    record('zero CSP violations', violations.length === 0, violations.length ? violations[0].params.entry.text.slice(0, 200) : '');

    const hookOk = await evaluate(cdp, '!!(window.__tdmrep && window.__tdmrep.synthesizePdfDemo)');
    record('test hook exposed', hookOk === true, '');

    // --- 2b. Empty Before/After pill bug (hidden until injection)
    console.log('[2b] Before/After pill visibility');
    let res = await evaluate(cdp, `(() => {
      const strip = document.getElementById('pdf-result');
      const filebar = document.getElementById('pdf-filebar');
      return {
        stripHiddenAttr: strip.hasAttribute('hidden'),
        stripDisplay: getComputedStyle(strip).display,
        filebarHiddenAttr: filebar.hasAttribute('hidden'),
        filebarDisplay: getComputedStyle(filebar).display,
      };
    })()`);
    record('pill strip hidden before injection (no empty Before/After ovals)', res.stripHiddenAttr === true && res.stripDisplay === 'none', 'display=' + res.stripDisplay);
    record('filebar hidden before file load', res.filebarHiddenAttr === true && res.filebarDisplay === 'none', 'display=' + res.filebarDisplay);

    await evaluate(cdp, `(async () => {
      document.getElementById('demo-missing').click();
      await new Promise(r => setTimeout(r, 150));
      const pol = document.getElementById('pdf-policy');
      pol.value = '${POLICY_URL}';
      pol.dispatchEvent(new Event('input', { bubbles: true }));
    })()`);
    await evaluate(cdp, `document.getElementById('pdf-inject').click()`);
    await sleep(500);
    res = await evaluate(cdp, `(() => {
      const strip = document.getElementById('pdf-result');
      const before = document.getElementById('pdf-result-before');
      const after = document.getElementById('pdf-result-after');
      return {
        stripDisplay: getComputedStyle(strip).display,
        beforeText: before.textContent,
        afterText: after.textContent,
      };
    })()`);
    record('pill strip visible after injection with non-empty Before/After text', res.stripDisplay !== 'none' && res.beforeText.trim().length > 0 && res.afterText.trim().length > 0, 'before="' + res.beforeText + '" after="' + res.afterText + '"');

    // --- 2c. legal.html load & CSP
    console.log('[2c] legal.html load & CSP');
    {
      const lgNetStart = cdp.events.length;
      await gotoPlain('http://127.0.0.1:' + port + '/legal.html');
      await sleep(400);
      const lgConsole = cdp.events.slice(lgNetStart).filter((e) =>
        (e.method === 'Runtime.consoleAPICalled' && e.params.type === 'error') ||
        (e.method === 'Log.entryAdded' && e.params.entry && e.params.entry.level === 'error') ||
        (e.method === 'Runtime.exceptionThrown') ||
        (e.method === 'Log.entryAdded' && e.params.entry && /Content Security Policy|Refused to/i.test(e.params.entry.text || '')));
      record('legal.html → 0 console/CSP errors', lgConsole.length === 0, lgConsole.length ? lgConsole[0].params.entry ? lgConsole[0].params.entry.text : '' : '');
      res = await evaluate(cdp, `(() => {
        const ids = ['pricing', 'terms', 'privacy', 'refund'];
        const missing = ids.filter(id => !document.getElementById(id));
        const back = Array.from(document.querySelectorAll('a[href="index.html"]')).length;
        const overflow = document.documentElement.scrollWidth > document.documentElement.clientWidth;
        return { missing, back, overflow, title: document.title };
      })()`);
      record('legal.html → all 4 anchors present + back link', res.missing.length === 0 && res.back >= 1, 'missing=' + res.missing.join(',') + ' back=' + res.back);
      record('legal.html → no horizontal overflow', res.overflow === false, '');
      await goto(baseUrl);
      await sleep(300);
    }

    // --- 3. PDF round-trips (via hook)
    console.log('[3] PDF round-trips');

    // missing demo
    res = await evaluate(cdp, `(async () => {
      const b64 = window.__tdmrep.synthesizePdfDemo('missing');
      const before = await window.__tdmrep.auditPdf(b64);
      const after_b64 = await window.__tdmrep.injectPdf(b64, { reservation: '1', policyUrl: '${POLICY_URL}', includePdfaExt: false, pdfaPart: null, pdfaConformance: null });
      const after = await window.__tdmrep.auditPdf(after_b64);
      return { before, after, after_b64 };
    })()`);
    record('PDF(missing) before → XMP absent, reservation null', res.before.xmpFound === false && res.before.reservation === null, JSON.stringify(res.before.reservation));
    record('PDF(missing) inject → reservation=1, policy valid, verdict pass', res.after.reservation === '1' && res.after.policyValid === true && res.after.verdict === 'pass' && res.after.passCount === 7, res.after.passCount + '/7 ' + res.after.verdict);
    {
      const struct = validatePdfIncremental(Buffer.from(res.after_b64, 'base64'));
      record('PDF(missing) output passes independent incremental-update validator', struct.length === 0, struct.join(' | '));
    }
    {
      const raw = Buffer.from(res.after_b64, 'base64').toString('latin1');
      record('PDF(missing) original page objects preserved', raw.indexOf('/Count 1') >= 0 && raw.indexOf('(TDMRep Opt-Out Test Document)') >= 0, '');
      record('PDF(missing) XMP stream is uncompressed plain text', raw.indexOf('<tdm:reservation>1</tdm:reservation>') >= 0 && raw.indexOf('<tdm:policy>' + POLICY_URL + '</tdm:policy>') >= 0, '');
    }

    // pdfa demo
    res = await evaluate(cdp, `(async () => {
      const b64 = window.__tdmrep.synthesizePdfDemo('pdfa');
      const before = await window.__tdmrep.auditPdf(b64);
      const after_b64 = await window.__tdmrep.injectPdf(b64, { reservation: '1', policyUrl: '${POLICY_URL}', includePdfaExt: true, pdfaPart: before.pdfaPart, pdfaConformance: before.pdfaConformance });
      const after = await window.__tdmrep.auditPdf(after_b64);
      return { before, after, after_b64 };
    })()`);
    record('PDF/A before → isPdfa, no extension schema', res.before.isPdfa === true && res.before.extensionDeclared === false && res.before.verdict === 'fail', 'part=' + res.before.pdfaPart + '/' + res.before.pdfaConformance);
    record('PDF/A after → extension schema declared, verdict pass', res.after.extensionDeclared === true && res.after.verdict === 'pass' && res.after.passCount === 7, res.after.passCount + '/7');
    {
      const raw = Buffer.from(res.after_b64, 'base64').toString('latin1');
      record('PDF/A after → pdfaExtension:schemas + tdm namespace present', raw.indexOf('pdfaExtension:schemas') >= 0 && raw.indexOf(LICENSE_NAMESPACE) >= 0, '');
    }

    // encrypted demo
    res = await evaluate(cdp, `(async () => {
      const b64 = window.__tdmrep.synthesizePdfDemo('encrypted');
      const before = await window.__tdmrep.auditPdf(b64);
      let threw = false;
      try { await window.__tdmrep.injectPdf(b64, { reservation: '1', policyUrl: '${POLICY_URL}', includePdfaExt: false, pdfaPart: null, pdfaConformance: null }); } catch (e) { threw = true; }
      return { before, threw };
    })()`);
    record('PDF(encrypted) detected', res.before.encrypted === true && res.before.verdict === 'fail', '');
    record('PDF(encrypted) injection safely blocked', res.threw === true, '');

    // policy escaping with & (XML escaping)
    res = await evaluate(cdp, `(async () => {
      const b64 = window.__tdmrep.synthesizePdfDemo('missing');
      const after_b64 = await window.__tdmrep.injectPdf(b64, { reservation: '1', policyUrl: 'https://example.com/p?a=1&b=2', includePdfaExt: false, pdfaPart: null, pdfaConformance: null });
      return { b64: after_b64 };
    })()`);
    {
      const raw = Buffer.from(res.b64, 'base64').toString('latin1');
      record('PDF policy URL XML-escaped (& → &amp;)', raw.indexOf('&amp;') >= 0, '');
    }

    // --- 3b. UTF-8 XMP merge + /Type /XRef stream + real 86-page PDF
    console.log('[3b] UTF-8 XMP merge, /Type /XRef stream, real 86-page PDF');

    res = await evaluate(cdp, `(async () => {
      const b64 = window.__tdmrep.synthesizeUtf8XmpDemo();
      const before = await window.__tdmrep.auditPdf(b64);
      const after_b64 = await window.__tdmrep.injectPdf(b64, { reservation: '1', policyUrl: '${POLICY_URL}', includePdfaExt: false, pdfaPart: null, pdfaConformance: null });
      const after = await window.__tdmrep.auditPdf(after_b64);
      return { before, after, after_b64 };
    })()`);
    record('UTF-8 XMP before → found (publisher metadata present)', res.before.xmpFound === true, '');
    {
      const raw = Buffer.from(res.after_b64, 'base64').toString('latin1');
      const xmp = res.after.xmpPreview || '';
      record('UTF-8 XMP merge → dc:title "München — Łódź — Éditions" preserved', xmp.indexOf('München — Łódź — Éditions') >= 0, '');
      record('UTF-8 XMP merge → dc:creator "Véronique Müller" preserved', xmp.indexOf('Véronique Müller') >= 0, '');
      record('UTF-8 XMP merge → pdfaid:part preserved', xmp.indexOf('<pdfaid:part>2</pdfaid:part>') >= 0, '');
      record('UTF-8 XMP merge → exactly one tdm:reservation (no duplicate)', (xmp.match(/<tdm:reservation>/g) || []).length === 1, '');
    }
    fs.writeFileSync(path.join(tmpDir, 'utf8xmp-patched.pdf'), Buffer.from(res.after_b64, 'base64'));
    res = await evaluate(cdp, `(async () => {
      const b64 = window.__tdmrep.synthesizeUtf8XmpDemo();
      const after_b64 = await window.__tdmrep.injectPdf(b64, { reservation: '1', policyUrl: '${POLICY_URL}', includePdfaExt: false, pdfaPart: null, pdfaConformance: null });
      const bytes = window.__tdmrep.b64decode(after_b64);
      let latin1 = '';
      for (let i = 0; i < bytes.length; i++) latin1 += String.fromCharCode(bytes[i]);
      const mi = latin1.lastIndexOf('/Type /Metadata');
      const lm = /\\/Length\\s+(\\d+)/.exec(latin1.slice(mi));
      const si = latin1.indexOf('stream', mi) + 6;
      let ds = si; if (latin1[ds] === '\\r') ds++; if (latin1[ds] === '\\n') ds++;
      const n = parseInt(lm[1], 10);
      const xmp = new TextDecoder().decode(bytes.slice(ds, ds + n));
      const utf8Len = new TextEncoder().encode(xmp).length;
      return { length: n, utf8Len: utf8Len, hasMultibyte: xmp.indexOf('München') >= 0 };
    })()`);
    record('UTF-8 XMP → /Length equals TextEncoder byte length (multi-byte safe)', res.length === res.utf8Len && res.hasMultibyte === true, 'len=' + res.length + ' utf8=' + res.utf8Len);

    res = await evaluate(cdp, `(async () => {
      const b64 = await window.__tdmrep.synthesizeXrefStreamDemo();
      const before = await window.__tdmrep.auditPdf(b64);
      const after_b64 = await window.__tdmrep.injectPdf(b64, { reservation: '1', policyUrl: '${POLICY_URL}', includePdfaExt: false, pdfaPart: null, pdfaConformance: null });
      const after = await window.__tdmrep.auditPdf(after_b64);
      return { before, after, after_b64 };
    })()`);
    record('/Type /XRef before → PDF 1.7, no XMP', res.before.version === '1.7' && res.before.xmpFound === false, 'v' + res.before.version);
    record('/Type /XRef inject → reads xref-stream trailer, verdict pass', res.after.verdict === 'pass' && res.after.reservation === '1' && res.after.policyValid === true, res.after.verdict);
    {
      const raw = Buffer.from(res.after_b64, 'base64').toString('latin1');
      record('/Type /XRef output → incremental /Type /XRef stream with /Prev', raw.lastIndexOf('/Type /XRef') >= 0 && raw.lastIndexOf('/Prev') > raw.lastIndexOf('/Type /XRef'), '');
    }
    fs.writeFileSync(path.join(tmpDir, 'xrefstream-patched.pdf'), Buffer.from(res.after_b64, 'base64'));

    if (fs.existsSync(REAL_PDF)) {
      const realPdfB64 = fs.readFileSync(REAL_PDF).toString('base64');
      res = await evaluate(cdp, `(async () => {
        const b64 = '${realPdfB64}';
        const before = await window.__tdmrep.auditPdf(b64);
        const after_b64 = await window.__tdmrep.injectPdf(b64, { reservation: '1', policyUrl: '${POLICY_URL}', includePdfaExt: false, pdfaPart: null, pdfaConformance: null });
        const after = await window.__tdmrep.auditPdf(after_b64);
        return { before, after, after_b64 };
      })()`);
      record('real PDF (1.1MB, 86pp) → audit completes, version read', res.before.version != null && res.before.size > 1000000, 'v' + res.before.version + ' ' + res.before.size + 'B');
      record('real PDF → inject yields verdict pass, reservation=1', res.after.verdict === 'pass' && res.after.reservation === '1' && res.after.policyValid === true, res.after.verdict);
      {
        const struct = validatePdfIncremental(Buffer.from(res.after_b64, 'base64'));
        record('real PDF → output passes independent incremental-update validator', struct.length === 0, struct.join(' | '));
      }
      fs.writeFileSync(path.join(tmpDir, 'real-patched.pdf'), Buffer.from(res.after_b64, 'base64'));
    } else {
      record('real PDF fixture present', false, REAL_PDF + ' missing');
    }

    // --- 4. EPUB round-trip
    console.log('[4] EPUB 3 round-trip');
    res = await evaluate(cdp, `(async () => {
      const b64 = await window.__tdmrep.synthesizeEpubDemo();
      const before = await window.__tdmrep.auditEpub(b64);
      const namesBefore = await window.__tdmrep.readZipNames(b64);
      const after_b64 = await window.__tdmrep.injectEpub(b64, { reservation: '1', policyUrl: '${POLICY_URL}' });
      const after = await window.__tdmrep.auditEpub(after_b64);
      const namesAfter = await window.__tdmrep.readZipNames(after_b64);
      const opfAfter = await window.__tdmrep.readZipEntry(after_b64, 'OEBPS/content.opf');
      return { before, after, namesBefore, namesAfter, opfAfter };
    })()`);
    record('EPUB demo → mimetype first + uncompressed', res.namesBefore[0].name === 'mimetype' && res.namesBefore[0].method === 0, JSON.stringify(res.namesBefore[0]));
    record('EPUB before → no tdm metas, verdict fail', res.before.reservation === null && res.before.verdict === 'fail', '');
    record('EPUB after → reservation=1, policy valid, verdict pass', res.after.reservation === '1' && res.after.policyValid === true && res.after.verdict === 'pass' && res.after.passCount === 6, res.after.passCount + '/6');
    record('EPUB after → mimetype still entry #0, uncompressed', res.namesAfter[0].name === 'mimetype' && res.namesAfter[0].method === 0, '');
    {
      const opf = Buffer.from(res.opfAfter, 'base64').toString('utf8');
      record('EPUB after → OPF has tdm metas + prefix', opf.indexOf('<meta property="tdm:reservation">1</meta>') >= 0 && opf.indexOf('<meta property="tdm:policy">' + POLICY_URL + '</meta>') >= 0 && opf.indexOf('tdm: http://www.w3.org/ns/tdmrep#') >= 0, '');
    }

    // --- 4b. Real DEFLATE EPUB 3 round-trip + double-injection
    console.log('[4b] Real DEFLATE EPUB 3 round-trip + double-injection');
    if (fs.existsSync(REAL_EPUB)) {
      const realEpubB64 = fs.readFileSync(REAL_EPUB).toString('base64');
      res = await evaluate(cdp, `(async () => {
        const b64 = '${realEpubB64}';
        const before = await window.__tdmrep.auditEpub(b64);
        const once = await window.__tdmrep.injectEpub(b64, { reservation: '1', policyUrl: '${POLICY_URL}' });
        const twice = await window.__tdmrep.injectEpub(once, { reservation: '1', policyUrl: '${POLICY_URL}' });
        const namesOnce = await window.__tdmrep.readZipNames(once);
        const opfOnce = await window.__tdmrep.readZipEntry(once, 'OEBPS/content.opf');
        const opfTwice = await window.__tdmrep.readZipEntry(twice, 'OEBPS/content.opf');
        return { before, once, twice, namesOnce, opfOnce, opfTwice };
      })()`);
      record('real EPUB → before has no tdm reservation, valid EPUB 3', res.before.reservation === null && res.before.mimetypeOk === true && res.before.opfFound === true, '');
      record('real EPUB → after is DEFLATE round-trip (mimetype still #0 STORE)', res.namesOnce[0].name === 'mimetype' && res.namesOnce[0].method === 0, '');
      {
        const opfOnce = Buffer.from(res.opfOnce, 'base64').toString('utf8');
        const opfTwice = Buffer.from(res.opfTwice, 'base64').toString('utf8');
        const cnt1 = (opfOnce.match(/<meta property="tdm:reservation">/g) || []).length;
        const cnt2 = (opfTwice.match(/<meta property="tdm:reservation">/g) || []).length;
        record('real EPUB → single injection adds exactly 1 reservation meta', cnt1 === 1, 'cnt=' + cnt1);
        record('real EPUB → double injection has NO duplicate tdm metas', cnt2 === 1 && (opfTwice.match(/<meta property="tdm:policy">/g) || []).length === 1, 'res=' + cnt2);
      }
      fs.writeFileSync(path.join(tmpDir, 'real-patched.epub'), Buffer.from(res.once, 'base64'));
      fs.writeFileSync(path.join(tmpDir, 'real-double-patched.epub'), Buffer.from(res.twice, 'base64'));
    } else {
      record('real EPUB fixture present', false, REAL_EPUB + ' missing');
    }

    // --- 4c. Corrupt / hostile archive resilience
    console.log('[4c] Corrupt / hostile archive resilience');
    res = await evaluate(cdp, `(async () => {
      const good = await window.__tdmrep.synthesizeEpubDemo();
      const bytes = window.__tdmrep.b64decode(good);
      const enc = function (s) { return window.__tdmrep.b64encode(new TextEncoder().encode(s)); };
      const out = { renamed: false, truncated: false, missingContainer: false, traversal: false };
      try { await window.__tdmrep.injectEpub(enc('this is not a zip file at all'), { reservation: '1', policyUrl: '${POLICY_URL}' }); }
      catch (e) { out.renamed = true; out.renamedMsg = String(e.message); }
      try { await window.__tdmrep.injectEpub(window.__tdmrep.b64encode(bytes.slice(0, bytes.length - 40)), { reservation: '1', policyUrl: '${POLICY_URL}' }); }
      catch (e) { out.truncated = true; out.truncatedMsg = String(e.message); }
      try {
        const zipNoContainer = window.__tdmrep._writeZip([
          { name: 'mimetype', method: 0, data: enc('application/epub+zip') },
          { name: 'OEBPS/content.opf', method: 0, data: enc('<package><metadata/></package>') },
        ]);
        await window.__tdmrep.injectEpub(zipNoContainer, { reservation: '1', policyUrl: '${POLICY_URL}' });
      } catch (e) { out.missingContainer = true; out.missingContainerMsg = String(e.message); }
      try {
        const zipTrav = window.__tdmrep._writeZip([
          { name: 'mimetype', method: 0, data: enc('application/epub+zip') },
          { name: '../../evil.opf', method: 0, data: enc('<package/>') },
        ]);
        await window.__tdmrep.injectEpub(zipTrav, { reservation: '1', policyUrl: '${POLICY_URL}' });
      } catch (e) { out.traversal = true; out.traversalMsg = String(e.message); }
      return out;
    })()`);
    record('hostile → renamed non-ZIP rejected cleanly (0 uncaught)', res.renamed === true, res.renamedMsg || '');
    record('hostile → truncated ZIP rejected cleanly', res.truncated === true, res.truncatedMsg || '');
    record('hostile → missing container.xml rejected cleanly', res.missingContainer === true, res.missingContainerMsg || '');
    record('hostile → path-traversal filename rejected cleanly', res.traversal === true && /unsafe entry name/i.test(res.traversalMsg || ''), res.traversalMsg || '');

    // hostile EPUB via the real UI → localized inline error, 0 exceptions
    const exBefore = cdp.events.filter((e) => e.method === 'Runtime.exceptionThrown').length;
    await evaluate(cdp, `(async () => {
      const dt = new DataTransfer();
      dt.items.add(new File([new Uint8Array([104,105,32,109,111,109])], 'broken.epub', { type: 'application/epub+zip' }));
      const input = document.getElementById('epub-file-input');
      input.files = dt.files;
      input.dispatchEvent(new Event('change', { bubbles: true }));
      await new Promise(r => setTimeout(r, 300));
    })()`);
    await evaluate(cdp, `document.getElementById('epub-policy').value = '${POLICY_URL}'`);
    await evaluate(cdp, `document.getElementById('epub-inject').click()`);
    await sleep(400);
    const toastText = await evaluate(cdp, `document.getElementById('toast').textContent`);
    const exAfter = cdp.events.filter((e) => e.method === 'Runtime.exceptionThrown').length;
    record('hostile EPUB via UI → localized inline error toast, 0 uncaught exceptions', /corrupt|invalid|unsafe|damaged|dañado|danneggiato|uszkodzone|beschädigt|corrompue/i.test(toastText) && exAfter === exBefore, toastText);

    // --- 5. XSS resistance
    console.log('[5] XSS resistance');
    res = await evaluate(cdp, `(async () => {
      const pub = document.getElementById('web-publisher');
      pub.value = '<script>window.__xss=1<\\/script><img src=x onerror=window.__xss=2>';
      pub.dispatchEvent(new Event('input', { bubbles: true }));
      const out = document.getElementById('web-policy-output').textContent;
      const lic = document.getElementById('license-input');
      lic.value = '<img src=x onerror=window.__xss=3>';
      document.getElementById('license-activate').click();
      await new Promise(r => setTimeout(r, 300));
      return {
        xss: (typeof window.__xss !== 'undefined') ? window.__xss : null,
        escaped: out.indexOf('&lt;script&gt;') >= 0,
        scriptCount: Array.from(document.getElementsByTagName('script')).filter(function(s){ return s.type !== 'application/ld+json'; }).length,
      };
    })()`);
    record('XSS in publisher field → no execution', res.xss === null && res.scriptCount === 1, 'xss=' + res.xss + ' scripts=' + res.scriptCount);
    record('XSS in publisher field → output HTML-escaped', res.escaped === true, '');

    // --- 5b. CRLF header injection guard (Tab 3)
    console.log('[5b] CRLF header injection guard');
    res = await evaluate(cdp, `(() => {
      const dom = document.getElementById('web-domain');
      dom.value = 'https://example.com\\r\\nX-Evil: injected';
      dom.dispatchEvent(new Event('input', { bubbles: true }));
      const kit = window.__tdmrep.buildWebKit();
      return { headers: kit.headers, policyUrl: kit.policyUrl };
    })()`);
    record('CRLF → policyUrl stripped of \\r/\\n', res.policyUrl.indexOf('\r') === -1 && res.policyUrl.indexOf('\n') === -1, JSON.stringify(res.policyUrl));
    record('CRLF → generated headers have no bare \\r', res.headers.indexOf('\r') === -1, '');
    record('CRLF → no injected X-Evil header line', !(/\n\s*X-Evil\s*:/).test(res.headers), '');

    // --- 5c. Expanded XSS suite (lang, policy URL, filename, hostile XMP)
    console.log('[5c] Expanded XSS suite');
    await reloadFresh(baseUrl + '?lang=<script>window.__xss=1<\\/script>');
    res = await evaluate(cdp, `(() => {
      return { xss: (typeof window.__xss !== 'undefined') ? window.__xss : null, lang: document.documentElement.getAttribute('lang') };
    })()`);
    record('XSS via ?lang param → no execution, lang falls back to en', res.xss === null && res.lang === 'en', 'lang=' + res.lang);

    res = await evaluate(cdp, `(() => {
      return {
        javascript: window.__tdmrep.isValidPolicyUrl('javascript:alert(1)'),
        data: window.__tdmrep.isValidPolicyUrl('data:text/html,<script>1</script>'),
        vbscript: window.__tdmrep.isValidPolicyUrl('vbscript:msgbox(1)'),
        file: window.__tdmrep.isValidPolicyUrl('file:///etc/passwd'),
        empty: window.__tdmrep.isValidPolicyUrl(''),
        good: window.__tdmrep.isValidPolicyUrl('${POLICY_URL}'),
      };
    })()`);
    record('policy URL → rejects javascript:/data:/vbscript:/file:/empty', res.javascript === false && res.data === false && res.vbscript === false && res.file === false && res.empty === false, '');
    record('policy URL → accepts only http(s)', res.good === true, '');

    // malicious filename loaded via UI (uses textContent, never executes)
    await evaluate(cdp, `(async () => {
      const dt = new DataTransfer();
      const b64 = window.__tdmrep.synthesizePdfDemo('missing');
      const bytes = window.__tdmrep.b64decode(b64);
      dt.items.add(new File([bytes], '"><img src=x onerror=window.__xss=1>.pdf', { type: 'application/pdf' }));
      const input = document.getElementById('pdf-file-input');
      input.files = dt.files;
      input.dispatchEvent(new Event('change', { bubbles: true }));
      await new Promise(r => setTimeout(r, 300));
    })()`);
    res = await evaluate(cdp, `(() => {
      return { xss: (typeof window.__xss !== 'undefined') ? window.__xss : null, name: document.getElementById('pdf-file-name').textContent };
    })()`);
    record('XSS via malicious filename → no execution', res.xss === null, 'name=' + res.name);

    // malicious existing XMP payload inside a PDF (hostile tdm + <script>)
    res = await evaluate(cdp, `(async () => {
      const b64 = window.__tdmrep.synthesizeHostileXmpDemo();
      const after_b64 = await window.__tdmrep.injectPdf(b64, { reservation: '1', policyUrl: '${POLICY_URL}', includePdfaExt: false, pdfaPart: null, pdfaConformance: null });
      const after = await window.__tdmrep.auditPdf(after_b64);
      return { after, after_b64, xss: (typeof window.__xss !== 'undefined') ? window.__xss : null };
    })()`);
    {
      const xmp = res.after.xmpPreview || '';
      record('hostile XMP → old tdm:reservation replaced (exactly one =1)', (xmp.match(/<tdm:reservation>/g) || []).length === 1 && res.after.reservation === '1', '');
      record('hostile XMP → javascript: policy replaced with safe URL', xmp.indexOf('javascript:') === -1 && res.after.policy === POLICY_URL, '');
    }
    record('hostile XMP → <script> never executes in DOM', res.xss === null && res.after.xmpFound === true, '');

    // --- 5d. License key hardening
    console.log('[5d] License key hardening');
    const goodKey = makeLicenseKey('1A2B');
    res = await evaluate(cdp, `(async () => {
      const out = {};
      out.good = await window.__tdmrep.validateLicenseKey('${goodKey}');
      out.lower = await window.__tdmrep.validateLicenseKey('${goodKey.toLowerCase()}');
      out.padded = await window.__tdmrep.validateLicenseKey('   ${goodKey}   ');
      out.tampered = await window.__tdmrep.validateLicenseKey('${goodKey.slice(0, -1)}0000');
      out.wrongChecksum = await window.__tdmrep.validateLicenseKey('TDM-PRO-1A2B-0001-FFFF');
      out.badPrefix = await window.__tdmrep.validateLicenseKey('XXX-PRO-1A2B-0001-' + '${goodKey.slice(-4)}');
      out.wrongEdition = await window.__tdmrep.validateLicenseKey('TDM-PRO-1A2B-9999-' + '${goodKey.slice(-4)}');
      out.garbage = await window.__tdmrep.validateLicenseKey('not-a-key');
      return out;
    })()`);
    record('license → valid key accepted', res.good === true, '');
    record('license → lowercase + whitespace normalized & accepted', res.lower === true && res.padded === true, '');
    record('license → tampered / wrong checksum rejected', res.tampered === false && res.wrongChecksum === false, '');
    record('license → invalid prefix / edition / garbage rejected', res.badPrefix === false && res.wrongEdition === false && res.garbage === false, '');
    const genIgnored = /generate_license_key\.mjs/.test(fs.readFileSync(path.join(APP_DIR, '.gitignore'), 'utf8'));
    record('license → generate_license_key.mjs stays gitignored', genIgnored === true, '');

    // --- 6. i18n key parity + 6 locales at 375x812
    console.log('[6] i18n & responsive (375x812)');
    res = await evaluate(cdp, `(() => {
      const langs = ['en','de','fr','es','it','pl'];
      const en = Object.keys(window.__tdmrep.I18N.en);
      const problems = [];
      for (const l of langs) {
        const keys = Object.keys(window.__tdmrep.I18N[l]);
        const missing = en.filter(k => !keys.includes(k));
        const extra = keys.filter(k => !en.includes(k));
        if (missing.length) problems.push(l + ':missing=' + missing.join(','));
        if (extra.length) problems.push(l + ':extra=' + extra.join(','));
      }
      return problems;
    })()`);
    record('all 6 locales have identical i18n key sets', res.length === 0, res.join(' | '));

    await cdp.send('Emulation.setDeviceMetricsOverride', { width: 375, height: 812, deviceScaleFactor: 1, mobile: false });
    for (const lang of ['en', 'de', 'fr', 'es', 'it', 'pl']) {
      await reloadFresh(baseUrl + '?lang=' + lang);
      const r = await evaluate(cdp, `(() => {
        const htmlLang = document.documentElement.getAttribute('lang');
        const title = document.title;
        const body = document.body.innerText;
        const htmlScroll = document.documentElement.scrollWidth;
        const client = document.documentElement.clientWidth;
        const hasUndefined = /\\bundefined\\b/.test(body);
        const rawKey = /\\b(app|pdf|epub|web|common|tab|pro|limit|msg|footer|a11y)\\.[a-z]/.test(body);
        return { htmlLang, title, hasUndefined, rawKey, htmlScroll, client };
      })()`);
      const problems = [];
      if (r.htmlLang !== lang) problems.push('html lang=' + r.htmlLang + ' (want ' + lang + ')');
      if (!r.title || r.title.indexOf('TDMRep') < 0) problems.push('bad title: ' + r.title);
      if (r.hasUndefined) problems.push('rendered "undefined"');
      if (r.rawKey) problems.push('raw i18n key leaked');
      if (r.htmlScroll > r.client) problems.push('horizontal overflow ' + r.htmlScroll + '>' + r.client);
      record('locale ' + lang + ' @375x812 — lang/title/no-overflow', problems.length === 0, problems.join(' | '));
    }
    await cdp.send('Emulation.clearDeviceMetricsOverride');

    // --- 7. Freemium gate + Pro unlock + batch
    console.log('[7] Freemium gate + Pro unlock + batch');
    await reloadFresh(baseUrl);
    let st = await evaluate(cdp, 'window.__tdmrep.getState()');
    record('fresh load → freeLeft=2, pro=false', st.freeLeft === 2 && st.pro === false, JSON.stringify(st));

    // load demo, set policy, inject via UI (consume 1)
    await evaluate(cdp, `(async () => {
      document.getElementById('demo-missing').click();
      await new Promise(r => setTimeout(r, 150));
      const pol = document.getElementById('pdf-policy');
      pol.value = '${POLICY_URL}';
      pol.dispatchEvent(new Event('input', { bubbles: true }));
    })()`);
    await evaluate(cdp, `document.getElementById('pdf-inject').click()`);
    await sleep(500);
    st = await evaluate(cdp, 'window.__tdmrep.getState()');
    record('first injection → freeLeft=1', st.freeLeft === 1, JSON.stringify(st));

    await evaluate(cdp, `document.getElementById('pdf-inject').click()`);
    await sleep(500);
    st = await evaluate(cdp, 'window.__tdmrep.getState()');
    record('second injection → freeLeft=0', st.freeLeft === 0, JSON.stringify(st));

    await evaluate(cdp, `document.getElementById('pdf-inject').click()`);
    await sleep(300);
    const limitOpen = await evaluate(cdp, `document.getElementById('limit-modal').open`);
    st = await evaluate(cdp, 'window.__tdmrep.getState()');
    record('third injection → limit modal, freeLeft still 0', limitOpen === true && st.freeLeft === 0, 'open=' + limitOpen + ' freeLeft=' + st.freeLeft);

    // unlock via limit modal → pro modal → license
    const key = makeLicenseKey('1A2B');
    await evaluate(cdp, `document.getElementById('limit-unlock').click()`);
    await sleep(200);
    await evaluate(cdp, `(() => {
      document.getElementById('license-input').value = '${key}';
    })()`);
    const valid = await evaluate(cdp, `window.__tdmrep.validateLicenseKey('${key}')`);
    record('license key validates deterministically', valid === true, key);
    await evaluate(cdp, `document.getElementById('license-activate').click()`);
    await sleep(400);
    st = await evaluate(cdp, 'window.__tdmrep.getState()');
    record('Pro activated → pro=true', st.pro === true, JSON.stringify(st));

    // pro bypasses limit
    await evaluate(cdp, `document.getElementById('pdf-inject').click()`);
    await sleep(500);
    st = await evaluate(cdp, 'window.__tdmrep.getState()');
    record('Pro injection bypasses free limit (freeLeft stays 0)', st.freeLeft === 0 && st.pro === true, JSON.stringify(st));

    // download check — a .pdf should have been downloaded
    const downloaded = fs.existsSync(downloadDir) ? fs.readdirSync(downloadDir).filter((f) => f.endsWith('.pdf')) : [];
    record('UI injection produced a real .pdf download', downloaded.length >= 1, downloaded.join(', ') || 'none');

    // batch via hook
    res = await evaluate(cdp, `(async () => {
      const a = window.__tdmrep.synthesizePdfDemo('missing');
      const b = window.__tdmrep.synthesizePdfDemo('missing');
      const c = window.__tdmrep.synthesizePdfDemo('encrypted');
      const zip = await window.__tdmrep.buildBatchZip([
        { name: 'one.pdf', b64: a },
        { name: 'two.pdf', b64: b },
        { name: 'three.pdf', b64: c },
      ], 'pdf', '1', '${POLICY_URL}');
      const names = await window.__tdmrep.readZipNames(zip);
      return { zip, names };
    })()`);
    const batchNames = res.names.map((n) => n.name);
    record('batch ZIP contains 2 patched PDFs + 3 reports', batchNames.includes('one-tdmrep.pdf') && batchNames.includes('two-tdmrep.pdf') && batchNames.includes('audit-report.csv') && batchNames.includes('audit-report.json') && batchNames.includes('audit-report.md'), batchNames.join(', '));
    record('batch ZIP excludes encrypted PDF', !batchNames.some((n) => n.indexOf('three') >= 0), '');

    const csv = Buffer.from(await evaluate(cdp, `window.__tdmrep.readZipEntry('${res.zip}', 'audit-report.csv')`), 'base64').toString('utf8');
    record('batch audit-report.csv records skipped-encrypted', csv.indexOf('skipped-encrypted') >= 0 && csv.indexOf('three.pdf') >= 0, '');

    // --- 8. Independent Python pymupdf + zipfile/XML validation
    console.log('[8] Independent Python pymupdf + zipfile/XML validation');
    const pyFiles = [
      { kind: 'pdf', path: path.join(tmpDir, 'utf8xmp-patched.pdf'), pages: 1, policy: POLICY_URL, preserve: ['München — Łódź — Éditions', 'Véronique Müller'], expect: { '<pdfaid:part>2</pdfaid:part>': true }, text: 'TDMRep Opt-Out Test Document' },
      { kind: 'pdf', path: path.join(tmpDir, 'xrefstream-patched.pdf'), pages: 1, policy: POLICY_URL, text: 'TDMRep Opt-Out Test Document' },
      { kind: 'pdf', path: path.join(tmpDir, 'real-patched.pdf'), pages: 86, policy: POLICY_URL },
      { kind: 'epub', path: path.join(tmpDir, 'real-patched.epub'), policy: POLICY_URL },
      { kind: 'epub', path: path.join(tmpDir, 'real-double-patched.epub'), policy: POLICY_URL },
    ].filter(function (f) { return fs.existsSync(f.path); });
    const py = runPythonChecks(pyFiles, tmpDir);
    if (py.error) {
      record('Python validation ran (pymupdf + zipfile)', false, py.error);
    } else {
      record('Python validation ran (pymupdf + zipfile)', true, py.results.length + ' files');
      const byPath = {};
      for (const r of py.results) byPath[r.path] = r;
      for (const f of pyFiles) {
        const item = byPath[f.path];
        if (!item) { record('Python result for ' + path.basename(f.path), false, 'missing result'); continue; }
        const c = item.checks;
        const base = path.basename(f.path);
        if (f.kind === 'pdf') {
          record('pymupdf opens ' + base + ' with 0 errors', c.opens === true, c.error || '');
          record('pymupdf ' + base + ' page count intact', c.pages_ok === true, 'pages=' + c.pages);
          record('pymupdf ' + base + ' has tdm:reservation=1 XMP', c.xmp_res === true, '');
          record('pymupdf ' + base + ' has tdm:policy XMP', c.xmp_pol === true, '');
          for (const p of (f.preserve || [])) record('pymupdf ' + base + ' preserves "' + p + '"', c['preserve:' + p] === true, '');
          for (const k of Object.keys(f.expect || {})) record('pymupdf ' + base + ' has ' + k, c[k] === true, '');
          if (f.text) record('pymupdf ' + base + ' text intact', c.text === true, '');
        } else {
          record('zipfile ' + base + ' mimetype entry #0 uncompressed', c.mimetype_first === true && c.mimetype_store === true && c.mimetype_bytes === true, '');
          record('zipfile ' + base + ' content.opf parses with 0 XML errors', c.opf_xml_valid === true && c.opf_present === true, c.error || '');
          record('zipfile ' + base + ' no duplicate tdm metas', c.no_dup_reservation === true && c.no_dup_policy === true, 'res=' + c.reservation + ' pol=' + c.policy);
          record('zipfile ' + base + ' prefix preserved/merged', c.prefix_ok === true, '');
        }
      }
    }

  } finally {
    try { cdp && cdp.close(); } catch (e) {}
    try { chromeProc.kill(); } catch (e) {}
    try { server.close(); } catch (e) {}
    try { fs.rmSync(tmpDir, { recursive: true, force: true }); } catch (e) {}
  }

  return summary();
}

function findChrome() {
  if (process.env.CHROME_PATH && fs.existsSync(process.env.CHROME_PATH)) return process.env.CHROME_PATH;
  const candidates = [
    path.join(process.env['PROGRAMFILES'] || 'C:\\Program Files', 'Google\\Chrome\\Application\\chrome.exe'),
    path.join(process.env['PROGRAMFILES(X86)'] || 'C:\\Program Files (x86)', 'Google\\Chrome\\Application\\chrome.exe'),
    path.join(process.env['LOCALAPPDATA'] || '', 'Google\\Chrome\\Application\\chrome.exe'),
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium-browser',
    '/usr/bin/chromium',
  ];
  for (const c of candidates) { if (c && fs.existsSync(c)) return c; }
  return null;
}

main().then((code) => process.exit(code)).catch((e) => {
  console.error('\nFATAL: ' + (e && e.stack ? e.stack : e));
  process.exit(2);
});
