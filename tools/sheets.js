// Build the eight A4 cheat-sheet sides (content/final/sheets.md) as HTML, then screenshot each
// with headless Chrome into assets/sheets/final-sheet-N.png.
//   node tools/sheets.js            (needs Chrome or Edge installed)
// Each page shrinks its own font until the two columns fit on one A4 side.
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { marked } = require('marked');
const katex = require('katex');

const ROOT = path.join(__dirname, '..');
const SRC = path.join(ROOT, 'content', 'final', 'sheets.md');
const TMP = path.join(ROOT, '_sheets');
const OUT = path.join(ROOT, 'assets', 'sheets');
fs.mkdirSync(TMP, { recursive: true });
fs.mkdirSync(OUT, { recursive: true });

const macros = { '\\R': '\\mathbb{R}' };
const tex = (t, d) => katex.renderToString(t, { displayMode: d, throwOnError: false, strict: false, macros });
function md(src) {
  const store = [];
  const keep = h => { store.push(h); return `\uE000${store.length - 1}\uE000`; };
  // split long display maths at top-level separators so each piece fits a column
  const split = s => { const out = []; let d = 0, cur = '';
    const seps = [',\\ ', ',\\qquad', ';\\qquad', '\\qquad', ',\\quad', ';\\quad', ';\\ '];
    for (let i = 0; i < s.length; i++) {
      const ch = s[i]; if (ch === '{') d++; if (ch === '}') d--;
      if (d === 0 && ch === '\\' && s.startsWith('\\begin', i)) d += 100; if (d >= 100 && s.startsWith('\\end', i)) d -= 100;
      const sp = d === 0 && seps.find(x => s.startsWith(x, i));
      if (sp) { out.push(cur); cur = ''; i += sp.length - 1; continue; }
      cur += ch; }
    out.push(cur); return out.map(x => x.trim()).filter(Boolean); };
  src = src.replace(/\$\$([\s\S]+?)\$\$/g, (m, t) => keep(split(t.trim()).map(x => tex(x, true)).join('')));
  src = src.replace(/(^|[^\\$])\$([^\s$](?:[^$\n]*?[^\s\\$])?)\$/g, (m, pre, t) => pre + keep(tex(t, false)));
  const html = marked.parse(src);
  return html.replace(/\uE000(\d+)\uE000/g, (m, i) => store[+i]);
}

const katexCss = 'file:///' + path.join(ROOT, 'node_modules', 'katex', 'dist', 'katex.min.css').replace(/\\/g, '/');
const sides = fs.readFileSync(SRC, 'utf8').split(/^=== SIDE /m).filter(s => s.trim());
const chrome = ['C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(p => fs.existsSync(p));

sides.forEach((s, k) => { if (process.argv[2] && !s.startsWith(process.argv[2])) return;
  const nl = s.indexOf('\n');
  const [num, title] = s.slice(0, nl).split('|').map(x => x.trim());
  const body = md(s.slice(nl + 1));
  const html = `<!doctype html><html><head><meta charset="utf-8">
<link rel="stylesheet" href="${katexCss}">
<style>
html,body{margin:0;background:#fff}
.page{width:1240px;height:1754px;box-sizing:border-box;padding:26px 30px 22px;overflow:hidden;font-family:"Segoe UI",Calibri,Arial,sans-serif;color:#111;font-size:var(--fs,17px);line-height:1.28}
.hd{display:flex;justify-content:space-between;align-items:baseline;border-bottom:2.5px solid #1d4ed8;padding-bottom:4px;margin-bottom:8px;font-size:1.12em}
.hd b{color:#1d4ed8}.hd span{color:#555;font-size:.85em}
.cols{column-count:2;column-gap:26px;column-rule:1px solid #bbb;column-fill:balance;height:1660px}
h2{font-size:1.08em;margin:6px 0 3px;padding:2px 7px;background:#1d4ed8;color:#fff;border-radius:4px;break-after:avoid}
ul{margin:0 0 3px;padding-left:16px}li{margin:0 0 2px}li::marker{color:#1d4ed8}
p{margin:2px 0 4px}strong{color:#9a1b1b}
.katex{font-size:1.03em}.katex-display{margin:2px 0;overflow:hidden}.katex-display>.katex{display:inline-block;width:max-content;white-space:nowrap}
table{border-collapse:collapse;margin:3px 0;font-size:.95em}td,th{border:1px solid #bbb;padding:1px 7px}th{background:#eef2ff}
.ft{position:absolute;left:30px;bottom:8px;font-size:12px;color:#888}
</style></head><body><div class="page" id="pg"><div class="hd"><b>AI 501 Final · ${title}</b><span>Side ${num} of ${sides.length}</span></div>
<div class="cols" id="cols">${body}</div></div>
<script>
(function(){var c=document.getElementById('cols'),fs=26;
function fits(){return c.scrollWidth<=c.clientWidth+1;}
function eqs(){document.querySelectorAll('.katex-display').forEach(function(d){d.style.fontSize='';
 var w=d.firstChild.getBoundingClientRect().width;
 var avail=d.clientWidth-4;if(w>avail){d.style.fontSize=Math.floor(avail/w*100)+'%';}});}
function set(){document.documentElement.style.setProperty('--fs',fs+'px');eqs();}
set();while(!fits()&&fs>9){fs-=0.25;set();}
var cl=0;document.querySelectorAll('.katex-display').forEach(function(d){if(d.firstChild.getBoundingClientRect().width>d.clientWidth+2)cl++;});document.title='fs='+fs+(fits()?' fits':' OVERFLOW')+' clipped='+cl;})();
</script></body></html>`;
  const f = path.join(TMP, `side-${num}.html`);
  fs.writeFileSync(f, html);
  const png = path.join(OUT, `final-sheet-${num}.png`);
  if (chrome) {
    execFileSync(chrome, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files',
      '--force-device-scale-factor=1.5', '--window-size=1240,1754', '--virtual-time-budget=4000',
      `--screenshot=${png}`, 'file:///' + f.replace(/\\/g, '/')], { stdio: 'ignore' });
    const dom = execFileSync(chrome, ['--headless=new', '--disable-gpu', '--allow-file-access-from-files',
      '--virtual-time-budget=4000', '--dump-dom', 'file:///' + f.replace(/\\/g, '/')]).toString();
    console.log(`side ${num}: ${(dom.match(/<title>([^<]*)<\/title>/) || [])[1]} -> ${path.relative(ROOT, png)}`);
  }
});
