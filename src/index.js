// operator SDK · sovereign single-file library · MIT · AI-Native Solutions
// Extracted from operator/index.html · 36911 bytes of source logic
// Public-safe: no primes/glyphs/dyad references

'use strict';
// ═════════════════════════════════════════════════════════════
// OPERATOR · core engine + estate layers
// ═════════════════════════════════════════════════════════════
// ── views
function goView(name) {
  if (name === 'history') renderHistory();
}
function goPhase(idx) {
  goView('engagement');
}
function goFw(key) {
}
// ── state
const LS = 'operator.v1.';
function lsGet(k, fb) { try { const v = localStorage.getItem(LS+k); return v ? JSON.parse(v) : fb; } catch (_) { return fb; } }
function lsSet(k, v) { try { localStorage.setItem(LS+k, JSON.stringify(v)); } catch (_) {} }
let E = newEngagementState();
let HISTORY = lsGet('history', []);
function newEngagementState() {
  return {
    id: 'eng-' + Math.random().toString(36).slice(2,10),
    title: 'Untitled',
    question: '',
    stakeholders: '',
    mece: [{ id: 'm1', text: 'Root question (auto-set from question above)', children: [] }],
    hypotheses: [],
    claims: [],
    porter: { entry:'', supplier:'', buyer:'', substitute:'', rivalry:'' },
    sevens: { strategy:'', structure:'', systems:'', style:'', staff:'', skills:'', shared:'' },
    bcg: { star:'', question:'', cow:'', dog:'' },
    vdt: [],
    strands: {
      CUSTOMER: { notes:'', risk:'' },
      CAPABILITY: { notes:'', risk:'' },
      CHANNEL: { notes:'', risk:'' },
      COST: { notes:'', risk:'' },
      CASH: { notes:'', risk:'' },
      COMPLIANCE: { notes:'', risk:'' },
      CULTURE: { notes:'', risk:'' },
    },
    minto: { governing: '', arguments: [{ thesis:'', support:['','',''] }] },
    chain: [], prevHash: '0'.repeat(64),
    startedAt: new Date().toISOString(),
  };
}
const STRAND_DEFS = [
  { name:'CUSTOMER',  ic:'🎯', q:'Who pays · why · how loyally?' },
  { name:'CAPABILITY',ic:'⚒', q:'What do we actually do well?' },
  { name:'CHANNEL',   ic:'🛣', q:'How does value reach the buyer?' },
  { name:'COST',      ic:'⚖', q:'Where does money exit the system?' },
  { name:'CASH',      ic:'💰', q:'Working capital + investment shape?' },
  { name:'COMPLIANCE',ic:'⚓', q:'Regulatory floor and risk?' },
  { name:'CULTURE',   ic:'🧬', q:'Organisational reality vs strategy on paper?' },
];
const PORTER_FIELDS = [
  { key:'entry',      lbl:'Threat of new entry'        },
  { key:'supplier',   lbl:'Supplier power'             },
  { key:'buyer',      lbl:'Buyer power'                },
  { key:'substitute', lbl:'Threat of substitution'     },
  { key:'rivalry',    lbl:'Competitive rivalry'        },
];
const SEVENS_FIELDS = [
  { key:'strategy',  lbl:'Strategy'  },
  { key:'structure', lbl:'Structure' },
  { key:'systems',   lbl:'Systems'   },
  { key:'style',     lbl:'Style'     },
  { key:'staff',     lbl:'Staff'     },
  { key:'skills',    lbl:'Skills'    },
  { key:'shared',    lbl:'Shared values' },
];
const MECE_TEMPLATES = {
  'acquisition': [
    'Is the target strategically attractive?',
    'Can we afford it without breaking the balance sheet?',
    'Can we actually integrate it post-close?',
    'Will the deal create or destroy value vs alternatives?',
  ],
  'market-entry': [
    'How attractive is the market structurally?',
    'Do we have right-to-win vs incumbents?',
    'What\'s the cheapest viable entry mode?',
    'What\'s the exit option if it doesn\'t work?',
  ],
  'cost-transform': [
    'Where are the biggest cost lines today?',
    'Which of them are addressable in 12 months?',
    'What\'s the people / process / tech / vendor mix per opportunity?',
    'What\'s the change-management cost vs the savings?',
  ],
};
// ── persist
function persistEngagement() { lsSet('current', E); }
function loadCurrent() { E = lsGet('current', null) || newEngagementState(); }
// ── render Phase 1 (Diagnose)
function renderMece() {
  tree.innerHTML = '';
  E.mece.forEach((node, i) => {
    const root = i === 0;
    const div = document.createElement('div');
    div.className = 'tree-node ' + (root ? 'root' : 'branch');
    div.innerHTML = `
      <div class="top">
        <input type="text" value="${esc(node.text)}" oninput="updateMece(${i}, this.value)" placeholder="${root ? 'Root question' : 'Sub-question'}">
        <div class="actions">
          ${root ? '' : `<button onclick="addChild(${i})">+ leaf</button><button onclick="removeBranch(${i})">×</button>`}
        </div>
      </div>
      ${(node.children || []).map((c, ci) => `
        <div class="tree-children">
          <div class="tree-node" style="margin-bottom:4px;background:var(--void-2)">
            <div class="top">
              <input type="text" value="${esc(c)}" oninput="updateChild(${i}, ${ci}, this.value)" placeholder="Specific data needed">
              <div class="actions"><button onclick="removeChild(${i}, ${ci})">×</button></div>
            </div>
          </div>
        </div>
      `).join('')}
    `;
    tree.appendChild(div);
  });
}
function updateMece(i, v) { E.mece[i].text = v; persistEngagement(); }
function addBranch() { E.mece.push({ id:'m'+E.mece.length, text:'', children:[] }); renderMece(); persistEngagement(); }
function removeBranch(i) { if (i > 0) { E.mece.splice(i, 1); renderMece(); persistEngagement(); } }
function addChild(i) { E.mece[i].children.push(''); renderMece(); persistEngagement(); }
function updateChild(i, ci, v) { E.mece[i].children[ci] = v; persistEngagement(); }
function removeChild(i, ci) { E.mece[i].children.splice(ci, 1); renderMece(); persistEngagement(); }
function loadMeceTemplate(key) {
  E.mece = [
    E.mece[0] || { text: E.question, children: [] },
    ...MECE_TEMPLATES[key].map((t, i) => ({ id:'m'+(i+1), text:t, children:[] }))
  ];
  renderMece(); persistEngagement();
}
function renderHypos() {
  el.innerHTML = '';
  if (E.hypotheses.length === 0) {
    el.innerHTML = '<div class="dim" style="font-size:12px">no hypotheses yet · add one to start</div>';
    return;
  }
  E.hypotheses.forEach((h, i) => {
    const div = document.createElement('div');
    div.className = 'tree-node branch';
    div.innerHTML = `
      <div class="top">
        <input type="text" value="${esc(h)}" oninput="E.hypotheses[${i}]=this.value;persistEngagement()" placeholder="Hypothesis (top-down · what you'd recommend without evidence)">
        <div class="actions"><button onclick="removeHypo(${i})">×</button></div>
      </div>`;
    el.appendChild(div);
  });
}
function addHypothesis() { E.hypotheses.push(''); renderHypos(); persistEngagement(); }
function removeHypo(i) { E.hypotheses.splice(i, 1); renderHypos(); persistEngagement(); }
// ── Phase 2 · Research
function renderClaims() {
  list.innerHTML = '';
  if (E.claims.length === 0) {
    list.innerHTML = '<div class="dim" style="font-size:12px">no claims yet</div>';
  } else {
    E.claims.forEach((c, i) => {
      const div = document.createElement('div');
      div.className = 'claim';
      div.innerHTML = `
        <div>
          <div class="body">${esc(c.text)}</div>
          <div class="src">${esc(c.src || '—')}</div>
        </div>
        <div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px">
          <span class="verdict ${c.verdict}">${c.verdict}</span>
          <button class="btn btn-ghost btn-sm" onclick="cycleVerdict(${i})">cycle</button>
          <button class="btn btn-ghost btn-sm" onclick="removeClaim(${i})">×</button>
        </div>`;
      list.appendChild(div);
    });
  }
  // killed list
  const killed = E.claims.filter(c => c.verdict === 'refuted');
  k.innerHTML = killed.length === 0
    ? '<span class="dim">no killed claims yet</span>'
    : killed.map(c => `<div style="padding:6px 0;border-bottom:1px dotted var(--line)"><strong>❌ ${esc(c.text)}</strong><br><span class="src" style="font-size:11px">${esc(c.src || '—')}</span></div>`).join('');
}
function addClaim() {
  if (!t) return toast('paste a claim first');
  hashMove('research', 'claim-added', { text: t });
  renderClaims(); persistEngagement();
}
function cycleVerdict(i) {
  const order = ['pending','confirmed','refuted'];
  const cur = order.indexOf(E.claims[i].verdict);
  E.claims[i].verdict = order[(cur + 1) % 3];
  hashMove('research', 'claim-recerdict', { idx: i, verdict: E.claims[i].verdict });
  renderClaims(); persistEngagement();
}
function removeClaim(i) { E.claims.splice(i, 1); renderClaims(); persistEngagement(); }
// ── Phase 3 · Frameworks
function renderPorter() {
  el.innerHTML = PORTER_FIELDS.map(f => `
    <div class="field">
      <label>${f.lbl}</label>
      <textarea data-porter="${f.key}" oninput="E.porter['${f.key}']=this.value;persistEngagement()" placeholder="Low / Medium / High · with evidence">${esc(E.porter[f.key] || '')}</textarea>
    </div>
  `).join('');
}
function renderSevens() {
  el.innerHTML = SEVENS_FIELDS.map(f => `
    <div class="field">
      <label>${f.lbl}</label>
      <textarea data-7s="${f.key}" oninput="E.sevens['${f.key}']=this.value;persistEngagement()">${esc(E.sevens[f.key] || '')}</textarea>
    </div>
  `).join('');
}
function renderBcg() {
    t.value = E.bcg[t.dataset.bcg] || '';
    t.oninput = () => { E.bcg[t.dataset.bcg] = t.value; persistEngagement(); };
  });
}
function renderVdt() {
  el.innerHTML = '';
  if (E.vdt.length === 0) {
    el.innerHTML = '<div class="dim" style="font-size:12px;margin-bottom:8px">no drivers yet · add at least one</div>';
  }
  E.vdt.forEach((d, i) => {
    const div = document.createElement('div');
    div.className = 'tree-node branch';
    div.innerHTML = `
      <div class="field-row">
        <div class="field"><label>Driver</label><input value="${esc(d.name||'')}" oninput="E.vdt[${i}].name=this.value;persistEngagement()" placeholder="e.g. ARPU · churn · COGS · headcount"></div>
        <div class="field"><label>Current value</label><input value="${esc(d.value||'')}" oninput="E.vdt[${i}].value=this.value;persistEngagement()" placeholder="£·% · #"></div>
      </div>
      <div class="field-row">
        <div class="field"><label>Sensitivity (Δ cash per Δ driver)</label><input value="${esc(d.sensitivity||'')}" oninput="E.vdt[${i}].sensitivity=this.value;persistEngagement()" placeholder="e.g. 1pp churn = £80k/yr"></div>
        <div class="field"><label>Addressability (12m)</label><select onchange="E.vdt[${i}].addressable=this.value;persistEngagement()">
          <option value="">—</option>
          <option ${d.addressable==='easy'?'selected':''} value="easy">easy</option>
          <option ${d.addressable==='medium'?'selected':''} value="medium">medium</option>
          <option ${d.addressable==='hard'?'selected':''} value="hard">hard</option>
        </select></div>
      </div>
      <div class="actions"><button onclick="removeVdtDriver(${i})">× remove</button></div>
    `;
    el.appendChild(div);
  });
}
function addVdtDriver() { E.vdt.push({ name:'', value:'', sensitivity:'', addressable:'' }); renderVdt(); persistEngagement(); }
function removeVdtDriver(i) { E.vdt.splice(i, 1); renderVdt(); persistEngagement(); }
// ── Phase 4 · Synthesize
function renderStrands() {
  grid.innerHTML = '';
  STRAND_DEFS.forEach(s => {
    const div = document.createElement('div');
    div.className = 'strand';
    const cur = E.strands[s.name] || { notes:'', risk:'' };
    div.innerHTML = `
      <div class="head"><h4>${s.name}</h4><span class="ic">${s.ic}</span></div>
      <div class="dim" style="font-size:11px;margin-bottom:6px">${s.q}</div>
      <textarea oninput="E.strands['${s.name}'].notes=this.value;persistEngagement()">${esc(cur.notes)}</textarea>
      <div style="margin-top:6px">
        <select onchange="E.strands['${s.name}'].risk=this.value;persistEngagement();renderStrands()">
          <option value="">— risk —</option>
          <option ${cur.risk==='strong'?'selected':''} value="strong">strong</option>
          <option ${cur.risk==='moderate'?'selected':''} value="moderate">moderate</option>
          <option ${cur.risk==='weak'?'selected':''} value="weak">weak</option>
          <option ${cur.risk==='inadvisable'?'selected':''} value="inadvisable">inadvisable</option>
        </select>
        ${cur.risk ? `<span class="risk ${cur.risk}">${cur.risk}</span>` : ''}
      </div>
    `;
    grid.appendChild(div);
  });
}
function computeRisk() {
  const scores = { strong: 3, moderate: 2, weak: 1, inadvisable: 0, '': 0 };
  const vals = Object.values(E.strands).map(s => scores[s.risk] ?? 0);
  const filled = vals.filter(v => v > 0).length;
  const avg = filled === 0 ? 0 : (vals.reduce((a,b)=>a+b,0) / filled);
  const refutedPenalty = E.claims.filter(c => c.verdict === 'refuted').length * 0.1;
  const final = Math.max(0, avg - refutedPenalty);
  let label, color;
  if (final >= 2.4) { label = 'STRONG';      color = 'var(--green)'; }
  else if (final >= 1.5) { label = 'MODERATE';   color = 'var(--gold)'; }
  else if (final >= 0.8) { label = 'WEAK';       color = 'var(--red)'; }
  else                   { label = 'INADVISABLE'; color = 'var(--red)'; }
    <div style="font-size:24px;font-weight:700;color:${color}">${label} · ${final.toFixed(2)} / 3</div>
    <p style="margin:6px 0 0;color:var(--cream-dim);font-size:12px">${filled} strand(s) rated · ${E.claims.filter(c=>c.verdict==='refuted').length} refuted claim(s) penalising</p>
  `;
  hashMove('synthesis', 'risk-computed', { label, score: final });
  persistEngagement();
}
// ── Phase 5 · Deck
function renderArguments() {
  box.innerHTML = '';
  E.minto.arguments.forEach((a, i) => {
    const div = document.createElement('div');
    div.innerHTML = `
      <div class="pyr-row argument">
        <div class="lbl">argument ${i+1}</div>
        <textarea oninput="E.minto.arguments[${i}].thesis=this.value;persistEngagement()" placeholder="The key argument supporting the governing thought">${esc(a.thesis)}</textarea>
      </div>
      ${a.support.map((s, si) => `
        <div class="pyr-row support">
          <div class="lbl">support ${si+1}</div>
          <textarea oninput="E.minto.arguments[${i}].support[${si}]=this.value;persistEngagement()" placeholder="Specific data point or citation">${esc(s)}</textarea>
        </div>
      `).join('')}
      <div style="margin:8px 0 14px 32px"><button class="btn btn-ghost btn-sm" onclick="removeArgument(${i})">× remove argument</button></div>
    `;
    box.appendChild(div);
  });
}
function addArgument() { E.minto.arguments.push({ thesis:'', support:['','',''] }); renderArguments(); persistEngagement(); }
function removeArgument(i) { E.minto.arguments.splice(i, 1); renderArguments(); persistEngagement(); }
// ── Deck generation
function generateDeck(format) {
  const gov = E.minto.governing || '[governing thought]';
  if (format === 'markdown') {
    const md = buildMarkdownDeck();
    showOut(md);
    downloadText(md, E.id + '.md');
  } else if (format === 'reveal') {
    const html = buildRevealHtml();
    showOut(html.slice(0, 2000) + '\n\n[truncated · full file downloaded]');
    downloadText(html, E.id + '.html');
  } else if (format === 'envelope') {
    signEnvelope();
  }
}
function buildMarkdownDeck() {
  let md = `# ${E.title}\n\n`;
  md += `**Question:** ${E.question}\n\n`;
  md += `**Stakeholders:** ${E.stakeholders || '[stakeholders]'}\n\n---\n\n`;
  E.minto.arguments.forEach((a, i) => {
    md += `## Argument ${i+1}\n\n${a.thesis}\n\n`;
    a.support.filter(s => s.trim()).forEach((s, si) => {
      md += `- **Support ${si+1}:** ${s}\n`;
    });
    md += '\n';
  });
  md += `---\n\n## Frameworks\n\n`;
  md += `### Porter 5 Forces\n` + PORTER_FIELDS.map(f => `- **${f.lbl}:** ${E.porter[f.key]||'—'}`).join('\n') + '\n\n';
  md += `### McKinsey 7S\n` + SEVENS_FIELDS.map(f => `- **${f.lbl}:** ${E.sevens[f.key]||'—'}`).join('\n') + '\n\n';
  md += `### BCG Matrix\n- **Stars:** ${E.bcg.star||'—'}\n- **Question marks:** ${E.bcg.question||'—'}\n- **Cash cows:** ${E.bcg.cow||'—'}\n- **Dogs:** ${E.bcg.dog||'—'}\n\n`;
  md += `### Value-Driver Tree\n` + (E.vdt.length ? E.vdt.map(d => `- **${d.name}** (${d.value || '—'}) · sensitivity: ${d.sensitivity || '—'} · addressable: ${d.addressable || '—'}`).join('\n') : '_no drivers added_') + '\n\n';
  md += `---\n\n## 7-strand synthesis\n\n`;
  Object.entries(E.strands).forEach(([k, v]) => {
    md += `### ${k}\n${v.notes || '—'}\n_Risk: ${v.risk || 'unrated'}_\n\n`;
  });
  md += `---\n\n## Killed claims (transparency)\n\n`;
  const killed = E.claims.filter(c => c.verdict === 'refuted');
  md += killed.length ? killed.map(c => `- ❌ ${c.text} · _${c.src || 'no source'}_`).join('\n') : '_no killed claims_';
  md += `\n\n---\n\n_Engagement ${E.id} · ${E.startedAt} · audit chain hash: ${E.prevHash.slice(0,16)}…_\n`;
  return md;
}
function buildRevealHtml() {
  const slides = [];
  slides.push(`<section><h1>${esc(E.title)}</h1><h3>${esc(E.question)}</h3><p>${esc(E.stakeholders)}</p></section>`);
  E.minto.arguments.forEach((a, i) => {
    slides.push(`<section><h2>Argument ${i+1}</h2><p>${esc(a.thesis)}</p><ul>${a.support.filter(s=>s.trim()).map(s => `<li>${esc(s)}</li>`).join('')}</ul></section>`);
  });
  slides.push(`<section><h2>Killed claims · transparency</h2>${E.claims.filter(c=>c.verdict==='refuted').map(c=>`<p>❌ ${esc(c.text)}</p>`).join('') || '<p>No killed claims.</p>'}</section>`);
  return `<!doctype html><html><head><meta charset=utf-8><title>${esc(E.title)}</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/reveal.js@5/dist/reveal.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/reveal.js@5/dist/theme/black.css">
</head><body><div class="reveal"><div class="slides">${slides.join('')}</div></div>
<script src="https://cdn.jsdelivr.net/npm/reveal.js@5/dist/reveal.js"><\/script>
<script>Reveal.initialize({hash:true,slideNumber:true});<\/script></body></html>`;
}
async function signEnvelope() {
  const env = {
    kind: 'operator-engagement-v1',
    issuer: KONOMI.publicKeyHex,
    issuedAt: new Date().toISOString(),
    engagement: {
      id: E.id, title: E.title, question: E.question,
      startedAt: E.startedAt,
      finalHash: E.prevHash,
      claimsTotal: E.claims.length,
      claimsRefuted: E.claims.filter(c=>c.verdict==='refuted').length,
      governing: E.minto.governing,
    }
  };
  const sig = await KONOMI.sign(JSON.stringify(env));
  const out = { envelope: env, signature: sig };
  showOut(JSON.stringify(out, null, 2));
  downloadText(JSON.stringify(out, null, 2), E.id + '-envelope.json');
}
function showOut(text) {
  el.style.display = 'block';
  el.textContent = text;
}
function downloadText(text, name) {
  const blob = new Blob([text], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href = url; a.download = name; a.click();
  URL.revokeObjectURL(url);
}
async function finishEngagement() {
  await signEnvelope();
  HISTORY.unshift({
    id: E.id, title: E.title, question: E.question,
    startedAt: E.startedAt, endedAt: new Date().toISOString(),
    finalHash: E.prevHash, claims: E.claims.length, killed: E.claims.filter(c=>c.verdict==='refuted').length,
    governing: E.minto.governing,
  });
  if (HISTORY.length > 100) HISTORY.length = 100;
  lsSet('history', HISTORY);
  toast('engagement sealed · +21 κ');
  goView('history');
}
// ── History
function renderHistory() {
  if (HISTORY.length === 0) {
    el.innerHTML = '<div class="dim" style="text-align:center;padding:24px;font-size:13px">no engagements yet · start one</div>';
    return;
  }
  el.innerHTML = HISTORY.map(h => `
    <div class="eng-row">
      <div>
        <div class="title">${esc(h.title)}</div>
        <div class="ts">${new Date(h.startedAt).toLocaleString()} · ${h.claims} claim(s) · ${h.killed} refuted</div>
        <div class="hash">${h.finalHash.slice(0,40)}…</div>
      </div>
      <div class="dim" style="font-size:12px;text-align:right;max-width:280px">${esc(h.governing || '—')}</div>
      <button class="btn btn-ghost btn-sm" onclick="exportEngagement('${h.id}')">export</button>
    </div>
  `).join('');
}
function exportEngagement(id) {
  const h = HISTORY.find(x => x.id === id);
  if (!h) return;
  downloadText(JSON.stringify(h, null, 2), id + '.json');
}
// ── Title/question binding
['engTitle','engQuestion','engStakeholders'].forEach(id => {
    if (!el) return;
    el.addEventListener('input', () => {
      const key = id.replace('eng','').toLowerCase();
      E[key === 'question' ? 'question' : (key === 'title' ? 'title' : 'stakeholders')] = el.value;
      if (key === 'question' && E.mece[0]) E.mece[0].text = el.value, renderMece();
      persistEngagement();
    });
  });
});
// ── new engagement / sample
function newEngagement() {
  if (!confirm('Discard current engagement and start fresh? (Use save before to keep it.)')) return;
  E = newEngagementState();
  refreshAll();
  goPhase(0);
  toast('new engagement started');
}
function saveEngagement() {
  persistEngagement();
  toast('engagement state saved');
}
function loadSample() {
  E = {
    ...newEngagementState(),
    title: 'Should we acquire Competitor X?',
    question: 'Acquire Competitor X for £40m · accretive within 24 months or destroys value?',
    stakeholders: 'CEO · CFO · Board Chair · Head of M&A',
    mece: [
      { id:'m0', text:'Should we acquire Competitor X?', children:[] },
      { id:'m1', text:'Is the target strategically attractive?', children:['Customer overlap','Capability gap closed','Geographic expansion'] },
      { id:'m2', text:'Can we afford it without breaking the balance sheet?', children:['Cash on hand','Debt capacity','Equity dilution'] },
      { id:'m3', text:'Can we actually integrate it post-close?', children:['Tech stack compatibility','Cultural fit','Key person retention'] },
      { id:'m4', text:'Will the deal create or destroy value vs alternatives?', children:['vs organic growth','vs different target','vs buy-back'] },
    ],
    hypotheses: [
      'The target is value-accretive if we can close 60% of integration synergy within 18 months',
      'Cultural fit is the dominant risk · not financials',
    ],
    claims: [
      { text:'Competitor X has 12% market share in the EU mid-market segment vs our 28%', src:'company filing 2024', verdict:'confirmed' },
      { text:'Their EBITDA margin is 9.1% vs our 14% · they\'re less efficient', src:'10-K equivalent annual report', verdict:'confirmed' },
      { text:'They have 220 enterprise customers · 40% overlap with our top 100', src:'sales team analysis', verdict:'pending' },
      { text:'The CEO will leave 6 months post-close · key-person risk', src:'industry rumour · not verified', verdict:'refuted' },
    ],
    minto: {
      governing: 'Acquire for ≤ £36m subject to retention agreements with top 3 engineers; walk away above £40m.',
      arguments: [
        { thesis:'Strategic fit is real (customer overlap + capability closure)', support:['12% complementary market share','220 enterprise customers · 60% non-overlap = pure expansion','closes our gap in workflow automation'] },
        { thesis:'Financial structure works at £36m, breaks at £40m', support:['cash + revolver covers £36m without equity issuance','accretive in year 2 at £36m valuation','equity dilution >£40m unacceptable to current holders'] },
        { thesis:'Integration risk is concentrated in 3 engineers', support:['core IP held by 3 named individuals','retention package must be condition of close','culture audit shows low compatibility · 70% chance of friction year 1'] },
      ]
    },
    strands: {
      CUSTOMER:  { notes:'60% non-overlap = pure expansion · loyalty data unclear post-close', risk:'moderate' },
      CAPABILITY:{ notes:'Closes workflow automation gap · key engineers retain required', risk:'moderate' },
      CHANNEL:   { notes:'Their EU sales motion is direct · ours is partner-led · channel conflict risk', risk:'weak' },
      COST:      { notes:'Integration cost £4-6m · cost synergy £8-12m · net positive year 2', risk:'strong' },
      CASH:      { notes:'Cash + revolver covers £36m · equity dilution beyond that', risk:'strong' },
      COMPLIANCE:{ notes:'EU AI Act exposure unclear · target uses LLM for support · audit chain needed', risk:'weak' },
      CULTURE:   { notes:'Engineering culture clash · 70% chance year-1 friction · retention needs cash', risk:'weak' },
    },
    porter: { entry:'M · M&A is the path · regulators flag concentration', supplier:'L · multiple cloud vendors', buyer:'H · enterprise buyers consolidate', substitute:'M · in-house builds', rivalry:'H · 4 of 5 competitors are PE-backed' },
    sevens: { strategy:'Acquire, integrate, exit in 5 years', structure:'Holdco · two BUs · shared engineering', systems:'Migrate to our stack within 18mo', style:'Hands-on integration owner', staff:'Retain top 30 · backfill 10', skills:'Workflow automation deepens', shared:'Customer-first · MIT-curious' },
    bcg: { star:'Workflow automation BU (post-close)', question:'EU mid-market expansion', cow:'Existing enterprise base · 14% margin', dog:'Legacy on-prem · winding down' },
    vdt: [
      { name:'ARPU', value:'£42k', sensitivity:'+10% = £8m/yr at scale', addressable:'medium' },
      { name:'Churn', value:'6%', sensitivity:'-1pp = £4.8m/yr', addressable:'hard' },
      { name:'Integration COGS', value:'£5m one-off', sensitivity:'capped if scope held', addressable:'easy' },
      { name:'Headcount synergy', value:'14 redundancies', sensitivity:'£1.4m/yr', addressable:'easy' },
    ],
    chain: [], prevHash: '0'.repeat(64),
    startedAt: new Date().toISOString(),
  };
  refreshAll();
  goPhase(0);
  toast('sample engagement loaded · explore all 5 phases');
}
function refreshAll() {
  renderMece();
  renderHypos();
  renderClaims();
  renderPorter();
  renderSevens();
  renderBcg();
  renderVdt();
  renderStrands();
  renderArguments();
}
    E.minto.governing = e.target.value; persistEngagement();
  });
});
// ── Audit chain
async function sha256(text) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2,'0')).join('');
}
function hashMove(phase, kind, data) {
  const entry = { phase, kind, data, prev: E.prevHash, ts: Date.now() };
  E.chain.push(entry);
  sha256(JSON.stringify(entry)).then(h => { entry.hash = h; E.prevHash = h; });
}
// ── helpers
function esc(s) { return String(s||'').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])); }
function toast(msg) {
  const t = document.createElement('div');
  t.textContent = msg;
  Object.assign(t.style, {position:'fixed',bottom:'24px',left:'50%',transform:'translateX(-50%)',background:'var(--void-2)',border:'1px solid var(--gold)',color:'var(--cream)',padding:'9px 18px',borderRadius:'5px',zIndex:'100',fontSize:'13px',boxShadow:'0 4px 18px rgba(0,0,0,.4)'});
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 2000);
}
let modalCb = () => {};
function showModal(title, body, ok) {
  modalCb = ok || closeModal;
}
function mConfirm() { modalCb(); }
// ═════════════════════════════════════════════════════════════
// KONOMI · libsodium-wasm Ed25519 (lazy)
// ═════════════════════════════════════════════════════════════
const KONOMI = { keypair:null, publicKeyHex:'', createdAt:null, ready:false,
  async init() {
    const stored = await idbGet('konomi-keypair');
    const sodium = await getSodium();
    let kp = stored;
    if (!kp) {
      const k = sodium.crypto_sign_keypair();
      kp = { publicKey: Array.from(k.publicKey), privateKey: Array.from(k.privateKey), createdAt: new Date().toISOString() };
      await idbSet('konomi-keypair', kp);
    }
    this.keypair = { publicKey: new Uint8Array(kp.publicKey), privateKey: new Uint8Array(kp.privateKey) };
    this.publicKeyHex = sodium.to_hex(this.keypair.publicKey);
    this.createdAt = kp.createdAt;
    this.ready = true;
  },
  async sign(msg) { const s = await getSodium(); return s.to_hex(s.crypto_sign_detached(typeof msg==='string'?s.from_string(msg):msg, this.keypair.privateKey)); },
  async exportSeed() { const s = await getSodium(); return s.to_hex(this.keypair.privateKey.slice(0,32)); },
  async importSeed(hex) {
    const s = await getSodium();
    const seed = s.from_hex(hex);
    if (seed.length !== 32) throw new Error('seed must be 32 bytes (64 hex chars)');
    const kp = s.crypto_sign_seed_keypair(seed);
    const stored = { publicKey: Array.from(kp.publicKey), privateKey: Array.from(kp.privateKey), createdAt: new Date().toISOString() };
    await idbSet('konomi-keypair', stored);
    this.keypair = { publicKey: kp.publicKey, privateKey: kp.privateKey };
    this.publicKeyHex = s.to_hex(kp.publicKey);
    this.createdAt = stored.createdAt;
  }
};
let _sodPromise = null;
async function getSodium() {
  if (!_sodPromise) _sodPromise = (async () => {
    const m = await import('https://esm.run/libsodium-wrappers@0.7.13');
    const s = m.default || m; await s.ready; return s;
  })();
  return _sodPromise;
}
// ── IndexedDB tiny helper
const IDB='operator.v1';
function idbOpen() { return new Promise((res, rej) => { const r = indexedDB.open(IDB, 1); r.onupgradeneeded=()=>r.result.createObjectStore('kv'); r.onsuccess=()=>res(r.result); r.onerror=()=>rej(r.error); }); }
async function idbGet(k) { const db = await idbOpen(); return new Promise(res=>{ const r=db.transaction('kv','readonly').objectStore('kv').get(k); r.onsuccess=()=>res(r.result||null); r.onerror=()=>res(null); }); }
async function idbSet(k, v) { const db = await idbOpen(); return new Promise(res=>{ const r=db.transaction('kv','readwrite').objectStore('kv').put(v,k); r.onsuccess=()=>res(true); r.onerror=()=>res(false); }); }
// ── KCC ledger (mirror of KARD pattern · same kcc-signal mesh)
const KCC = { balance:0, lifetime:0, engagements:0, ledger:[],
  async load() {
    const s = await idbGet('kcc-ledger') || { balance:0, lifetime:0, engagements:0, ledger:[] };
    Object.assign(this, s);
    renderKcc();
  },
  async earn(d, reason) {
    this.balance += d; this.lifetime += d;
    if (reason.startsWith('engagement')) this.engagements++;
    const e = { kind:'earn', delta:d, reason, ts:Date.now(), balance:this.balance };
    if (KONOMI.ready) e.sig = await KONOMI.sign(JSON.stringify(e));
    this.ledger.unshift(e);
    if (this.ledger.length > 500) this.ledger.length = 500;
    await idbSet('kcc-ledger', { balance:this.balance, lifetime:this.lifetime, engagements:this.engagements, ledger:this.ledger });
    try { new BroadcastChannel('kcc-signal').postMessage({ type:'kcc:earn', tool:'operator', delta:d, balance:this.balance, issuer:KONOMI.publicKeyHex }); } catch (_) {}
    renderKcc();
  }
};
// ── settings renderers
  if (p) p.textContent = KONOMI.publicKeyHex || '—';
  if (c) c.textContent = KONOMI.createdAt ? new Date(KONOMI.createdAt).toLocaleString() : '—';
}
function renderKcc() {
}
  if (!KONOMI.ready) return toast('not ready');
  const seed = await KONOMI.exportSeed();
}
  const s = prompt('Paste 64-char hex seed:'); if (!s) return;
  try { await KONOMI.importSeed(s.trim()); toast('identity restored'); }
  catch (e) { toast('bad seed · ' + e.message); }
}
function copyPubKey() { navigator.clipboard.writeText(KONOMI.publicKeyHex).then(() => toast('public key copied')); }
function exportKccLedger() {
  downloadText(JSON.stringify({ pubkey: KONOMI.publicKeyHex, ...KCC }, null, 2), 'operator-kcc.json');
}
function saveByok() {
  toast('saved · key stays in your browser');
}
// ── mesh listener
const meshSeen = {};
function startMesh() {
  try {
    const bc = new BroadcastChannel('fall-signal');
    bc.onmessage = (e) => { if (e.data && e.data.tool) { meshSeen[e.data.tool] = Date.now(); renderMesh(); } };
  } catch (_) {}
}
function renderMesh() {
  const tools = Object.keys(meshSeen).sort();
}
// ═════════════════════════════════════════════════════════════
// BOOT
// ═════════════════════════════════════════════════════════════
(async function boot() {
  loadCurrent();
  refreshAll();
  startMesh();
  try { new BroadcastChannel('fall-signal').postMessage({ type:'tool:ready', tool:'operator', ts:Date.now() }); } catch (_) {}
  try {
    await KONOMI.init();
    await KCC.load();
    if (KCC.lifetime === 0 && KCC.balance === 0) await KCC.earn(3, 'welcome to OPERATOR · initial issuance');
})();

// Named exports for the primary API surface
export { goView };
export { goPhase };
export { goFw };
export { lsGet };
export { lsSet };
export { newEngagementState };
export { persistEngagement };
export { loadCurrent };
export { renderMece };
export { updateMece };

export { LS };
export { STRAND_DEFS };
export { PORTER_FIELDS };
export { SEVENS_FIELDS };
export { MECE_TEMPLATES };
export { KONOMI };
export { IDB };
export { KCC };
