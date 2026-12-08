/* A-level Atlas — router and page renderers. Content lives in content/<subject>/<topic>.js */
(function(){
  const app = document.getElementById('app');
  const crumbs = document.getElementById('crumbs');
  const SUBJECTS = window.ATLAS_SUBJECTS;
  const store = {};            // loaded topic data, key "subject/topic"
  const loading = {};
  const READY = new Set(window.ATLAS_READY || []);

  const Atlas = window.Atlas = window.Atlas || {};
  Atlas.register = (key, data) => { store[key] = data; };
  Atlas.CHECK = (why) => `<span class="check-pill" title="${(why||'').replace(/"/g,'&quot;')}">check this</span>`;
  Atlas.math = (el) => {
    if (!window.renderMathInElement) return;
    renderMathInElement(el, { delimiters:[{left:'$$',right:'$$',display:true},{left:'$',right:'$',display:false},{left:'\\(',right:'\\)',display:false}], throwOnError:false });
  };
  const tex = (s, display) => { try { return katex.renderToString(s, {throwOnError:false, displayMode:!!display}); } catch(e){ return s; } };
  Atlas.tex = tex;
  // Code block with light C# highlighting. Leading indentation common to all lines is removed.
  const KW = 'abstract|as|base|bool|break|case|catch|char|class|const|continue|default|do|double|else|enum|false|finally|float|for|foreach|if|in|int|interface|internal|is|long|new|null|object|out|override|private|protected|public|readonly|ref|return|static|string|struct|switch|this|throw|true|try|using|var|virtual|void|while|DateTime|List|Dictionary|Stack|Queue|Console|Math|Convert';
  const TOK = new RegExp('(//.*$)|("(?:[^"\\\\]|\\\\.)*"|\'(?:[^\'\\\\]|\\\\.)\')|\\b('+KW+')\\b|(\\b\\d+(?:\\.\\d+)?\\b)', 'gm');
  Atlas.code = (src, title, lang) => {
    const lines = String(src).replace(/^\n+|\s+$/g,'').split('\n');
    const ind = Math.min(...lines.filter(l=>l.trim()).map(l=>l.match(/^ */)[0].length));
    const body = lines.map(l=>l.slice(ind)).join('\n');
    const e = t => t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
    let out = '', last = 0;
    if (lang === 'plain') out = e(body);
    else {
      body.replace(TOK, (m, com, str, kw, num, off) => {
        out += e(body.slice(last, off));
        const c = com ? 'c-com' : str ? 'c-str' : kw ? 'c-kw' : 'c-num';
        out += `<span class="${c}">${e(m)}</span>`;
        last = off + m.length; return m;
      });
      out += e(body.slice(last));
    }
    return `<div class="codeblock">${title?`<div class="code-title">${title}</div>`:''}<pre class="code"><code>${out}</code></pre></div>`;
  };

  // ---------- helpers ----------
  const subj = id => SUBJECTS.find(s=>s.id===id);
  const allTopics = s => s.groups.flatMap(g=>g.topics.map(t=>Object.assign({group:g}, t)));
  const isReady = (s,t) => READY.has(s.id+'/'+t.id);
  const EXN = window.ATLAS_EXAMPLES || {};
  const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');

  // Self-marking ("Got it" / "Not yet"), kept in this browser only. Ids look like "physics/kinematics#2".
  const Marks = {
    all(){ try { return JSON.parse(localStorage.getItem('atlas.marks')||'{}'); } catch(e){ return {}; } },
    set(id, v){ const m = Marks.all(); if (v) m[id] = v; else delete m[id]; try { localStorage.setItem('atlas.marks', JSON.stringify(m)); } catch(e){} },
    count(prefix){ const m = Marks.all(); let got=0, again=0; for (const k in m){ if (!prefix || k.startsWith(prefix)) { if (m[k]==='got') got++; else if (m[k]==='again') again++; } } return {got, again}; },
  };
  const markBar = id => { const v = Marks.all()[id]||'';
    return `<div class="selfmark" data-id="${id}"><span>How did you do?</span>
      <button type="button" data-v="got" aria-pressed="${v==='got'}">✓ Got it</button>
      <button type="button" data-v="again" aria-pressed="${v==='again'}">↻ Not yet</button></div>`; };
  document.addEventListener('click', e=>{
    const b = e.target.closest('.selfmark button'); if (!b) return;
    const bar = b.closest('.selfmark'), id = bar.dataset.id, v = b.dataset.v;
    const now = Marks.all()[id] === v ? '' : v;           // clicking the pressed button again clears it
    Marks.set(id, now);
    bar.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed', String(x.dataset.v===now)));
    const ex = bar.closest('.ex, .pq'); if (ex) ex.dataset.mark = now;
    if (Atlas._onMark) Atlas._onMark(id, now);
  });

  function load(key){
    if (store[key]) return Promise.resolve(store[key]);
    if (loading[key]) return loading[key];
    loading[key] = new Promise((res, rej)=>{
      const sc = document.createElement('script');
      sc.src = 'content/'+key+'.js?v='+(window.ATLAS_VERSION||'1');
      sc.onload = ()=> store[key] ? res(store[key]) : rej(new Error('no data'));
      sc.onerror = ()=> rej(new Error('missing'));
      document.head.appendChild(sc);
    });
    return loading[key];
  }

  function setCrumbs(parts){
    crumbs.innerHTML = parts.map(p=> p.href? `<span class="sep">/</span><a href="${p.href}">${esc(p.t)}</a>` : `<span class="sep">/</span><span>${esc(p.t)}</span>`).join('');
  }

  // ---------- home ----------
  function home(){
    document.body.dataset.subject = '';
    setCrumbs([]);
    document.title = 'A-level Atlas';
    app.innerHTML = `
      <h1>A-level Atlas</h1>
      <p class="lede">Every topic on your four specs, each split into short tabs: the big picture, the formulas (and which are in the booklet), graphs drawn from the real equations, the definitions examiners want, and exam-style questions with full worked solutions.</p>
      <div class="practice-cta"><div><b>Quick practice</b><span>A random exam question, a worked solution, and a quick self-mark.</span></div>
        <div class="pbtns">${SUBJECTS.map(s=>`<a class="btn" href="#/practice/${s.id}" style="--c:${s.color}">${s.name}</a>`).join('')}<a class="btn primary" href="#/practice">Mix of everything</a></div></div>
      <div class="practice-cta past-cta"><div><b>Real past papers</b><span>Real exam questions sorted by topic, each linking to the board’s own question paper and mark scheme.</span></div>
        <div class="pbtns">${SUBJECTS.map(s=>{ const set = PAST.bySubj[s.id]; return set ? `<a class="btn" href="#/${s.id}/past-papers" style="--c:${s.color}">${s.name} <small>${set.q.length}</small></a>` : ''; }).join('')}</div></div>
      <div class="search"><input id="q" type="search" placeholder="Find a topic — e.g. capacitors, binomial, Dijkstra" autocomplete="off" aria-label="Find a topic"><div id="qres" class="qres"></div></div>
      <div class="subject-tiles">${SUBJECTS.map(s=>{
        const ts = allTopics(s), nq = ts.reduce((n,t)=>n+(EXN[s.id+'/'+t.id]||0),0), c = Marks.count(s.id+'/');
        return `<a class="tile" href="#/${s.id}" style="--c:${s.color}"><span class="bar"></span>
          <h2>${s.name}</h2><div class="code">${s.code}</div>
          <p style="margin:10px 0 0;font-size:14px;color:var(--ink2)">${s.blurb}</p>
          <div class="meta"><span>${ts.length} topics · ${nq} exam questions</span></div>
          <div class="progress" title="Questions you’ve marked “got it”"><span style="width:${nq?(c.got/nq*100).toFixed(1):0}%"></span></div>
          <div class="meta mine">${c.got||c.again ? `${c.got} of ${nq} marked “got it”` : 'Not started yet: try Quick practice'}</div></a>`;
      }).join('')}</div>`;
    const q = document.getElementById('q'), out = document.getElementById('qres');
    const idx = []; SUBJECTS.forEach(s=>allTopics(s).forEach(t=>idx.push({s,t,hay:(t.title+' '+(t.short||'')+' '+s.name).toLowerCase()})));
    q.addEventListener('input', ()=>{
      const v = q.value.trim().toLowerCase();
      if (!v){ out.innerHTML=''; return; }
      const words = v.split(/\s+/);
      const hits = idx.filter(x=>words.every(w=>x.hay.includes(w))).slice(0,12);
      out.innerHTML = hits.length ? hits.map(x=>`<a href="#/${x.s.id}/${x.t.id}" style="--c:${x.s.color}"><span class="qs">${x.s.name}</span><b>${esc(x.t.title)}</b><span class="qx">${esc(x.t.short||'')}</span></a>`).join('') : '<div class="qnone">No topic matches that — try a shorter word.</div>';
    });
    q.addEventListener('keydown', e=>{ if(e.key==='Enter'){ const a=out.querySelector('a'); if(a) location.hash=a.getAttribute('href'); } });
  }

  // ---------- subject ----------
  function subject(s){
    document.body.dataset.subject = s.id;
    setCrumbs([{t:s.name}]);
    document.title = s.name+' · A-level Atlas';
    app.innerHTML = `
      <div class="kicker">${s.code}</div>
      <h1>${s.name}</h1>
      <p class="lede">${s.blurb}</p>
      ${(()=>{ const total = allTopics(s).reduce((n,t)=>n+(EXN[s.id+'/'+t.id]||0),0), c = Marks.count(s.id+'/');
        return `<div class="subj-practice"><a class="btn primary" href="#/practice/${s.id}">Practise ${s.name} questions →</a><a class="btn" href="#/${s.id}/memorise">${s.id==='cs'?'Rules to memorise':'Formulas to memorise'}</a><a class="btn" href="#/${s.id}/past-papers">Real past papers</a><a class="btn" href="#/${s.id}/command-words">Command words</a><span>${c.got||c.again ? `You’ve marked <b>${c.got}</b> of ${total} questions “got it”${c.again?` and <b>${c.again}</b> “not yet”`:''}.` : `${total} worked exam questions to work through.`}</span></div>`; })()}
      <div class="legend-row"><span class="badge as">AS</span> AS content <span class="badge">Part AS</span> some AS content ${allTopics(s).every(t=>isReady(s,t))?'':'<span class="badge soon">soon</span> page not written yet'}</div>
      ${s.groups.map(g=>`
        <section class="paper">
          <div class="paper-head"><h2>${g.name}</h2><span class="sub">${g.sub||''}</span></div>
          <div class="topic-cards">${g.topics.map((t,i)=>{
            const r = isReady(s,t);
            return `<a class="tcard ${r?'':'todo'}" href="#/${s.id}/${t.id}">
              <span class="num">${t.ref||''}</span>
              <span class="t">${esc(t.title)}</span>
              <span class="s">${esc(t.short||'')}</span>
              <span class="badges">${t.as===true?'<span class="badge as">AS</span>':t.as==='part'?'<span class="badge">Part AS</span>':''}${r?'':'<span class="badge soon">soon</span>'}${EXN[s.id+'/'+t.id]?`<span class="badge exq">${EXN[s.id+'/'+t.id]} exam Qs</span>`:''}${(()=>{ const c = Marks.count(s.id+'/'+t.id+'#'); return c.got ? `<span class="badge got" title="Marked “got it”">✓ ${c.got}/${EXN[s.id+'/'+t.id]}</span>` : ''; })()}</span>
            </a>`;}).join('')}</div>
        </section>`).join('')}`;
  }

  // ---------- topic ----------
  function dots(s, t){
    const ts = allTopics(s), i = ts.findIndex(x=>x.id===t.id);
    const ready = ts.map(x=>isReady(s,x));
    let prev=-1, next=-1;
    for (let k=i-1;k>=0;k--) if (ready[k]) { prev=k; break; }
    for (let k=i+1;k<ts.length;k++) if (ready[k]) { next=k; break; }
    let html = `<a class="arrow ${prev<0?'off':''}" href="${prev<0?'#':'#/'+s.id+'/'+ts[prev].id}" title="${prev<0?'':esc(ts[prev].title)}" aria-label="Previous topic">←</a>`;
    let lastGroup = null;
    ts.forEach((x,k)=>{
      if (lastGroup && x.group!==lastGroup) html += '<span class="gap"></span>';
      lastGroup = x.group;
      html += `<a class="dot ${k===i?'here':''} ${ready[k]?'':'todo'}" href="#/${s.id}/${x.id}" title="${esc(x.title)}"></a>`;
    });
    html += `<a class="arrow ${next<0?'off':''}" href="${next<0?'#':'#/'+s.id+'/'+ts[next].id}" title="${next<0?'':esc(ts[next].title)}" aria-label="Next topic">→</a>`;
    Atlas._nav = { prev: prev<0?null:'#/'+s.id+'/'+ts[prev].id, next: next<0?null:'#/'+s.id+'/'+ts[next].id, prevTitle: prev<0?'':ts[prev].title, nextTitle: next<0?'':ts[next].title };
    return `<nav class="dots">${html}</nav>`;
  }

  function topic(s, t, tab){
    document.body.dataset.subject = s.id;
    setCrumbs([{t:s.name, href:'#/'+s.id},{t:t.title}]);
    document.title = t.title+' · '+s.name;
    const head = `${dots(s,t)}<div class="topic-head"><div class="kicker">${s.name} · ${t.group.name} · ${t.ref||''}</div><h1>${esc(t.title)}</h1></div>`;
    if (!isReady(s,t)){
      app.innerHTML = head + `<div class="section"><p style="margin:0">This page hasn’t been written yet. It’s on the list — check back soon.</p></div>`;
      return;
    }
    if (!store[s.id+'/'+t.id]) app.innerHTML = head + `<p class="loading">Loading…</p>`;
    load(s.id+'/'+t.id).then(d=>{ renderTopic(s,t,d,head,tab); }).catch((e)=>{ console.error(e);
      app.innerHTML = head + `<div class="section">Couldn’t load this page.</div>`;
    });
  }

  // Which tabs a topic has, in order.
  function topicTabs(s, d, t){
    const tabs = [{ id:'overview', name:'Overview' }];
    if (d.formulas) tabs.push({ id:'formulas', name: d.formulas.tab || (s.id==='cs' ? 'Key rules' : 'Formulas') });
    if (d.graphs && d.graphs.length) tabs.push({ id:'graphs', name: d.graphsTab || (s.id==='cs' ? 'Diagrams & code' : 'Graphs') });
    if (d.defs && d.defs.length) tabs.push({ id:'defs', name:'Definitions' });
    if (d.examples && d.examples.length) tabs.push({ id:'examples', name:'Exam practice', count:d.examples.length });
    if (d.extras && d.extras.length) tabs.push({ id:'more', name:'More' });
    const pq = t && PAST.byTopic[s.id+'/'+t.id];
    if (pq && pq.length) tabs.push({ id:'past', name:'Real past papers', count:pq.length });
    return tabs;
  }

  function renderTopic(s,t,d,head,tab){
    const tabs = topicTabs(s, d, t);
    const all = tab==='all';
    let cur = tabs.findIndex(x=>x.id===tab); if (cur<0 && !all) cur = 0;
    const base = '#/'+s.id+'/'+t.id;
    const sec = (title, hint, body, cls) => `<section class="section ${cls||''}"><div class="section-head"><h2>${title}</h2>${hint?`<span class="hint">${hint}</span>`:''}</div>${body}</section>`;
    const mounts = [];
    const parts = {
      overview: () => (d.intro?`<p class="lede">${d.intro}</p>`:'') + (d.big ? (mounts.push(()=>renderBig(document.getElementById('m-big'), d.big)),
          sec('Big picture', d.big.hint||'How the ideas in this topic connect', `<div id="m-big"></div>${d.big.note?`<div class="note">${d.big.note}</div>`:''}`)) : '')
        + (all ? '' : `<div class="tab-guide">${tabs.slice(1).map(x=>`<a href="${base}/${x.id}"><b>${x.name}</b><span>${tabBlurb(x.id,s)}</span></a>`).join('')}</div>`),
      formulas: () => { const hasBooklet = d.formulas.groups.some(g=>g.items.some(it=>it.src==='booklet'));
        mounts.push(()=>renderFormulas(document.getElementById('m-form'), d.formulas));
        return sec(d.formulas.title||'Formula map', d.formulas.hint||'Grouped by what they’re for · arrows show how one leads to the next',
          `<div id="m-form"></div><div class="key">${hasBooklet?'<span class="src booklet">booklet</span> given in the exam booklet ':''}<span class="src memorise">memorise</span> not given — learn it <span class="src derived">derived</span> follows from others</div>${d.formulas.note?`<div class="note">${d.formulas.note}</div>`:''}`); },
      graphs: () => { mounts.push(()=>renderGraphs(document.getElementById('m-graphs'), d.graphs));
        return sec(d.graphsTitle||'Graphs and visuals', (d.graphsHint!=null?d.graphsHint:'Drawn from the real equations'), `<div id="m-graphs"></div>`); },
      defs: () => sec(d.defsTitle||'Definitions', d.defsHint||'Learn these word for word-ish', `<div class="defs">${d.defs.map(x=>`
        <div class="def"><div class="dt"><span>${x.term}</span>${x.ref?`<span class="ref">${x.ref}</span>`:''}</div><div class="dd">${x.def}</div>${x.unit?`<div class="unit">Unit: ${x.unit}</div>`:''}</div>`).join('')}</div>`),
      examples: () => sec('Exam practice', d.examplesHint||'Try it first, then open the worked solution', renderExamples(d.examples, s.id+'/'+t.id)),
      more: () => (d.extras||[]).map(x=>sec(x.title, x.hint||'', x.html)).join(''),
      past: () => sec('Real past paper questions', 'Real questions from '+((PAST.bySubj[s.id]||{}).board||'the board')+'’s past papers · each link opens the board’s own PDF at the right page', renderPast(PAST.byTopic[s.id+'/'+t.id]||[])),
    };
    const bar = `<nav class="tabs" role="tablist">${tabs.map((x,i)=>`<a role="tab" class="tab ${i===cur&&!all?'on':''}" href="${base}/${x.id}">${x.name}${x.count?` <span class="n">${x.count}</span>`:''}</a>`).join('')}<a class="tab all ${all?'on':''}" href="${base}/all" title="Everything on one long page">One page</a></nav>`;
    let body;
    if (all) body = tabs.map(x=>parts[x.id]()).join('');
    else body = parts[tabs[cur].id]();
    // bottom navigation: next section, or next topic at the end
    let foot = '';
    if (!all){
      const prev = cur>0 ? `<a class="pn prev" href="${base}/${tabs[cur-1].id}"><small>Previous</small>${tabs[cur-1].name}</a>` : (Atlas._nav&&Atlas._nav.prev ? `<a class="pn prev" href="${Atlas._nav.prev}"><small>Previous topic</small>${esc(Atlas._nav.prevTitle)}</a>` : '<span></span>');
      const next = cur<tabs.length-1 ? `<a class="pn next" href="${base}/${tabs[cur+1].id}"><small>Next</small>${tabs[cur+1].name} →</a>` : (Atlas._nav&&Atlas._nav.next ? `<a class="pn next" href="${Atlas._nav.next}"><small>Next topic</small>${esc(Atlas._nav.nextTitle)} →</a>` : '<span></span>');
      foot = `<nav class="pagenav">${prev}${next}</nav>`;
      Atlas._tabNav = { prev: cur>0 ? base+'/'+tabs[cur-1].id : (Atlas._nav&&Atlas._nav.prev), next: cur<tabs.length-1 ? base+'/'+tabs[cur+1].id : (Atlas._nav&&Atlas._nav.next) };
    } else Atlas._tabNav = null;
    app.innerHTML = head + bar + `<div class="tabbody">${body}</div>` + foot;
    mounts.forEach(f=>f());
    Atlas.math(app);
    if (Atlas._lastTopic !== base) window.scrollTo(0,0);
    else { const tb = app.querySelector('.tabs'); if (tb && tb.getBoundingClientRect().top < 0) tb.scrollIntoView(); }
    Atlas._lastTopic = base;
  }

  function tabBlurb(id, s){
    return ({ formulas: s.id==='cs' ? 'The rules and numbers to know' : 'Every formula, and which ones are in the booklet',
      graphs: s.id==='cs' ? 'Worked diagrams, traces and code' : 'Key graphs, drawn from the real equations',
      defs: 'The wording examiners look for', examples: 'Exam-style questions with full worked solutions', more: 'Comparisons, uses and extra detail', past: 'Real exam questions, with the official mark scheme' })[id] || '';
  }

  function renderExamples(list, key){
    const m = Marks.all();
    return `<div class="examples">${list.map((ex,i)=>`
      <article class="ex" data-mark="${key?(m[key+'#'+i]||''):''}">
        <div class="ex-head"><span class="ex-num">Q${i+1}</span><h3>${ex.title||''}</h3>${ex.marks?`<span class="marks">${ex.marks} marks</span>`:''}</div>
        ${ex.source?`<div class="ex-src">${ex.source}</div>`:''}
        <div class="ex-q">${ex.q}</div>
        <details class="ex-a"><summary>Show worked solution</summary><div class="ex-sol">${ex.a}</div>${ex.tip?`<div class="ex-tip"><b>Examiner tip</b> ${ex.tip}</div>`:''}${key?markBar(key+'#'+i):''}</details>
      </article>`).join('')}</div>`;
  }

  function renderBig(el, b){
    LinkGrid.render(el, {
      cols:b.cols||3, colGap:b.colGap, rowGap:b.rowGap, narrowAt:b.narrowAt||0,
      items:b.nodes.map(nd=>({ id:nd.id, col:nd.col, row:nd.row, colSpan:nd.colSpan, rowSpan:nd.rowSpan, style:nd.style,
        cls:'node '+(nd.cls||''), html:`<div class="nt">${nd.t}</div>${nd.x?`<div class="nx">${nd.x}</div>`:''}` })),
      links:b.links
    });
  }

  function renderFormulas(el, f){
    const byId = {};
    f.groups.forEach(g=>g.items.forEach(it=>byId[it.id]=it));
    const inGroup = {};
    f.groups.forEach(g=>g.items.forEach((it,k)=>inGroup[it.id]={g, k}));
    const inline = new Set(), out = {};
    (f.links||[]).forEach((lk,i)=>{
      const A=inGroup[lk.from], B=inGroup[lk.to];
      if (A && B && A.g===B.g && B.k===A.k+1 && !lk.arrowOnly){ inline.add(i); }
      (out[lk.from] = out[lk.from]||[]).push(lk);
    });
    const items = f.groups.map(g=>({
      id:g.id, col:g.col, row:g.row, colSpan:g.colSpan, rowSpan:g.rowSpan, cls:'fgroup',
      html:`<div class="gt">${g.title}</div>` + g.items.map((it,k)=>{
        const conn = (f.links||[]).map((lk,i)=>inline.has(i)&&lk.to===it.id?`<div class="flink">${lk.label||''}</div>`:'').join('');
        const chips = (out[it.id]||[]).filter(lk=>!(inGroup[lk.to] && inGroup[lk.to].g===g && inGroup[lk.to].k===k+1)).map(lk=>{
          const tgt = byId[lk.to]; return `<span class="fchip">${lk.label?lk.label+' → ':'→ '}${tgt?tex(tgt.tex):lk.to}</span>`; }).join('');
        return conn + `<div class="fitem ${it.only?'only':''}" data-lid="${it.id}">
          ${it.src?`<span class="src ${it.src}">${it.src==='booklet'?'booklet':it.src==='memorise'?'memorise':'derived'}</span>`:''}
          <div class="fx">${tex((it.display===false?'':'\\displaystyle ')+it.tex)}</div>
          ${it.label?`<div class="fl">${it.label}</div>`:''}
          ${chips?`<div class="fchips">${chips}</div>`:''}
        </div>`;
      }).join('')
    }));
    // links drawn as arrows (not the inline ones)
    const links = (f.links||[]).filter((lk,i)=>!inline.has(i));
    LinkGrid.render(el, { cols:f.cols||3, colGap:f.colGap||64, rowGap:f.rowGap||52, narrowAt:f.narrowAt||760, items, links });
  }

  function renderGraphs(el, list){
    // Keep the author's order: runs of consecutive plots share one responsive grid.
    let html = '', run = [];
    const flush = () => { if (run.length){ html += `<div class="graphs" style="margin-bottom:16px">${run.join('')}</div>`; run = []; } };
    list.forEach((g,i)=>{
      if (g.kind==='grid'){ flush(); html += `<div id="gg${i}" style="margin-bottom:18px"></div>`; }
      else if (g.kind==='html'){ flush(); html += `<div style="margin-bottom:16px">${g.html}</div>`; }
      else run.push(`<div class="gcard ${g.wide?'wide':''}" ${g.wide?'style="grid-column:1/-1"':''}>${g.title?`<h3>${g.title}</h3>`:''}<div id="gp${i}"></div>${g.cap?`<div class="cap">${g.cap}</div>`:''}</div>`);
    });
    flush();
    el.innerHTML = html;
    list.forEach((g,i)=>{
      if (g.kind==='grid') renderGraphGrid(document.getElementById('gg'+i), g);
      else if (g.kind==='plot'||!g.kind) Plot.render(document.getElementById('gp'+i), g.plot);
    });
  }

  function renderGraphGrid(el, g){
    const cell = (c, id) => `<div class="cell"><div class="ct"><span>${c.title}</span>${c.src?`<span class="src ${c.src}" style="position:static">${c.src}</span>`:''}</div><div id="${id}"></div>${c.tex?`<div class="cf">${tex('\\displaystyle '+c.tex)}</div>`:''}${c.cap?`<div class="cap" style="font-size:12.5px;color:var(--ink2)">${c.cap}</div>`:''}</div>`;
    const id = 'g'+Math.random().toString(36).slice(2,7);
    el.innerHTML = `${g.title?`<h3 style="margin:0 0 4px">${g.title}</h3>`:''}${g.lede?`<p style="margin:0 0 10px;color:var(--ink2);font-size:14px">${g.lede}</p>`:''}
      <div class="swipe-hint">Swipe sideways to see the whole grid →</div>
      <div class="ggwrap"><div class="gg">
        <div></div><div class="ch">${g.colHeads[0].t}<small>${g.colHeads[0].s||''}</small></div><div></div><div class="ch">${g.colHeads[1].t}<small>${g.colHeads[1].s||''}</small></div>
        <div class="rh">${g.rowHeads[0].t}<small>${g.rowHeads[0].s||''}</small></div>${cell(g.cells[0][0], id+'00')}
        <div class="hlink"><span>${g.across[0]}</span><span class="ar">→</span><span style="color:var(--ink3);font-weight:500">${g.acrossBack?g.acrossBack[0]:''}</span></div>${cell(g.cells[0][1], id+'01')}
        <div></div><div class="vlink">${g.down[0]}</div><div></div><div class="vlink">${g.down[1]}</div>
        <div class="rh">${g.rowHeads[1].t}<small>${g.rowHeads[1].s||''}</small></div>${cell(g.cells[1][0], id+'10')}
        <div class="hlink"><span>${g.across[1]}</span><span class="ar">→</span><span style="color:var(--ink3);font-weight:500">${g.acrossBack?g.acrossBack[1]:''}</span></div>${cell(g.cells[1][1], id+'11')}
      </div></div>${g.note?`<div class="note">${g.note}</div>`:''}`;
    [[0,0],[0,1],[1,0],[1,1]].forEach(([r,c])=> Plot.render(document.getElementById(id+r+c), g.cells[r][c].plot));
  }

  // ---------- practice: one random exam question at a time ----------
  const session = { tried:0, got:0, last:null };
  function practice(sid, gid){
    const s = sid ? subj(sid) : null;
    const g = s && gid ? s.groups.find(x=>x.id===gid) : null;
    document.body.dataset.subject = s ? s.id : '';
    setCrumbs(s ? [{t:'Practice', href:'#/practice'}, {t:s.name+(g?' · '+g.name:'')}] : [{t:'Practice'}]);
    document.title = 'Practice · A-level Atlas';
    const pool = [];
    (s ? [s] : SUBJECTS).forEach(S=> S.groups.forEach(G=>{ if (g && G!==g) return;
      G.topics.forEach(t=>{ const k = S.id+'/'+t.id; for (let i=0;i<(EXN[k]||0);i++) pool.push({S, t, k, i}); }); }));
    const chips = `<div class="chips">${[{id:'',name:'All subjects'}].concat(SUBJECTS).map(x=>`<a class="chip ${(s?s.id:'')===x.id?'on':''}" href="#/practice${x.id?'/'+x.id:''}" ${x.color?`style="--c:${x.color}"`:''}>${x.name}</a>`).join('')}</div>`
      + (s ? `<div class="chips small">${[{id:'',name:'Every paper'}].concat(s.groups).map(x=>`<a class="chip ${(g?g.id:'')===x.id?'on':''}" href="#/practice/${s.id}${x.id?'/'+x.id:''}">${x.name}</a>`).join('')}</div>` : '');
    const stats = () => { const c = Marks.count(s ? s.id+'/' : '');
      return `This session: <b>${session.tried}</b> tried, <b>${session.got}</b> got it · Overall in this browser: <b>${c.got}</b> of ${pool.length} marked “got it”${c.again?`, <b>${c.again}</b> to try again`:''}`; };
    app.innerHTML = `<div class="kicker">Practice</div><h1>Random exam questions</h1>
      <p class="lede">One question at a time from ${s?s.name:'all four subjects'}. Try it on paper, open the worked solution, then mark yourself honestly. Questions you haven’t tried, or marked “not yet”, come up more often.</p>
      ${chips}<div class="pstats" id="pstats">${stats()}</div><div id="pq"></div>`;
    const pq = document.getElementById('pq');
    if (!pool.length){ pq.innerHTML = '<p class="note">No questions here yet.</p>'; return; }
    Atlas._onMark = (id, v) => { if (v){ session.tried++; if (v==='got') session.got++; } const el = document.getElementById('pstats'); if (el) el.innerHTML = stats(); };
    const next = () => {
      const m = Marks.all();
      const w = pool.map(x=>{ const v = m[x.k+'#'+x.i]; const base = v==='got' ? 1 : v==='again' ? 5 : 4; return (x.k+'#'+x.i)===session.last ? 0 : base; });
      let r = Math.random()*w.reduce((a,b)=>a+b,0), pick = pool[0];
      for (let j=0;j<pool.length;j++){ r -= w[j]; if (r<=0){ pick = pool[j]; break; } }
      session.last = pick.k+'#'+pick.i;
      pq.innerHTML = '<p class="note">Loading…</p>';
      load(pick.k).then(d=>{
        const ex = d.examples[pick.i]; if (!ex) return next();
        pq.innerHTML = `<div class="pfrom" style="--c:${pick.S.color}"><span class="qs">${pick.S.name}</span> <a href="#/${pick.S.id}/${pick.t.id}">${esc(pick.t.title)}</a></div>`
          + renderExamples([ex], null).replace('<span class="ex-num">Q1</span>','')
             .replace('</details>', markBar(pick.k+'#'+pick.i)+'</details>')
          + `<div class="pnext"><a class="btn" href="#/${pick.S.id}/${pick.t.id}/examples">All questions on this topic</a><button type="button" class="btn primary" id="pnext">Next question →</button></div>`;
        Atlas.math(pq);
        document.getElementById('pnext').onclick = ()=>{ next(); window.scrollTo({top:0, behavior:'smooth'}); };
      }).catch(()=>{ pq.innerHTML = '<p class="note">Couldn’t load that question. <button type="button" class="btn" id="pnext">Try another</button></p>'; document.getElementById('pnext').onclick = next; });
    };
    next();
  }

  // ---------- one sheet of everything to memorise (not in the booklet) ----------
  function memorise(s){
    document.body.dataset.subject = s.id;
    setCrumbs([{t:s.name, href:'#/'+s.id}, {t:'To memorise'}]);
    document.title = 'To memorise · '+s.name+' · A-level Atlas';
    const isCS = s.id==='cs';
    app.innerHTML = `<div class="kicker">${s.code}</div><h1>${isCS?'Rules and facts to memorise':'Formulas to memorise'}</h1>
      <p class="lede">${isCS?'Every rule, number and fact from the topic pages that you need to know by heart, on one sheet.'
        :'Every formula from the topic pages that is <b>not</b> given in the exam’s formula booklet, on one sheet. Cover the right-hand side and test yourself.'} Use your browser’s print option for a paper copy.</p>
      <div class="memo-tools"><label><input type="checkbox" id="mhide"> Hide the formulas (self-test: say each one, then tap to reveal)</label></div>
      <div id="memo"><p class="note">Loading every topic…</p></div>`;
    const ts = allTopics(s).filter(t=>isReady(s,t));
    Promise.all(ts.map(t=>load(s.id+'/'+t.id).catch(()=>null))).then(ds=>{
      let n = 0;
      const html = s.groups.map(g=>{
        const rows = g.topics.map(t=>{ const d = ds[ts.findIndex(x=>x.id===t.id)]; if (!d || !d.formulas) return '';
          const items = d.formulas.groups.flatMap(G=>G.items).filter(it=>it.src==='memorise');
          if (!items.length) return ''; n += items.length;
          return `<div class="memo-topic"><h3><a href="#/${s.id}/${t.id}/formulas">${esc(t.title)}</a></h3>${items.map(it=>`
            <div class="memo-row"><div class="memo-l">${it.label||''}</div><div class="memo-x${it.label?'':' bare'}" tabindex="0">${tex(it.tex)}</div></div>`).join('')}</div>`; }).join('');
        return rows ? `<section class="paper"><div class="paper-head"><h2>${g.name}</h2><span class="sub">${g.sub||''}</span></div><div class="memo-grid">${rows}</div></section>` : '';
      }).join('');
      const m = document.getElementById('memo'); if (!m) return;
      m.innerHTML = `<p class="pstats">${n} items across ${ts.length} topics.</p>` + html;
      Atlas.math(m);
      const box = document.getElementById('mhide');
      box.onchange = ()=>{ m.classList.toggle('hide', box.checked); m.querySelectorAll('.memo-x.shown').forEach(x=>x.classList.remove('shown')); };
      m.addEventListener('click', e=>{ const x = e.target.closest('.memo-x'); if (x && m.classList.contains('hide')) x.classList.toggle('shown'); });
    });
  }

  // ---------- real past papers ----------
  // An index only: what each real question is about, with links to the board's own PDFs
  // (question paper and mark scheme open at the right page). Nothing from the papers is copied here.
  const PAST = (()=>{ const out = { papers:{}, bySubj:{}, byTopic:{} };
    (window.ATLAS_PAST||[]).forEach(set=>{
      out.bySubj[set.subject] = set; Object.assign(out.papers, set.papers);
      set.q.forEach(r=>{ const [pid,q,marks,page,ms,topics,what] = r;
        topics.split(' ').forEach(tp=>{ const k = set.subject+'/'+tp; (out.byTopic[k] = out.byTopic[k]||[]).push({pid,q,marks,page,ms,what}); }); });
    });
    return out; })();
  const pastLink = (url, page) => url + (page ? '#page='+page : '');
  function renderPast(list, redo){
    const P = PAST.papers;
    const sorted = list.slice().sort((a,b)=> P[b.pid].sort.localeCompare(P[a.pid].sort) || P[a.pid].name.localeCompare(P[b.pid].name) || a.q-b.q);
    const groups = []; sorted.forEach(x=>{ const g = groups[groups.length-1]; if (g && g.series===P[x.pid].series) g.items.push(x); else groups.push({ series:P[x.pid].series, items:[x] }); });
    const names = [...new Set(sorted.map(x=>P[x.pid].name))].sort();
    const card = x => { const p = P[x.pid], id = 'pp:'+x.pid+'/'+x.q, v = Marks.all()[id]||'';
      return `<div class="pq" data-mark="${v}" data-paper="${p.name}"><div class="pq-h"><span><b>${p.name}</b> · Question ${x.q}</span><span class="mk">${x.marks} mark${x.marks===1?'':'s'}</span></div>
        <p class="pq-what">${x.what}</p>
        <div class="pq-links"><a class="btn primary" target="_blank" rel="noopener" href="${pastLink(p.qp,x.page)}">Question · page ${x.page} ↗</a><a class="btn" target="_blank" rel="noopener" href="${p.msLabel?p.ms:pastLink(p.ms,x.ms)}">${p.msLabel||'Mark scheme'}${x.ms&&!p.msLabel?' · page '+x.ms:''} ↗</a>${p.er?`<a class="btn" target="_blank" rel="noopener" href="${p.er}">Examiners’ report ↗</a>`:''}${p.extra||''}</div>
        ${markBar(id)}</div>`; };
    const chips = names.length>1 || sorted.length>6 ? `<div class="chips pq-filter" role="group" aria-label="Filter questions"><button type="button" class="chip on" data-f="">All ${sorted.length}</button>${names.map(n=>`<button type="button" class="chip" data-f="${n}">${n}</button>`).join('')}${redo?'':`<button type="button" class="chip" data-f="todo">Not got yet</button><button type="button" class="chip" data-f="again">To redo</button>`}<button type="button" class="chip pick" data-pick="1">🎲 Pick one for me</button></div>` : '';
    return `${chips}<div class="past">${groups.map(g=>`<div class="pq-group"><h3 class="pq-yr">${g.series}</h3>${g.items.map(card).join('')}</div>`).join('')}</div>`;
  }
  document.addEventListener('click', e=>{
    const c = e.target.closest('.pq-filter .chip'); if (!c) return;
    const bar = c.parentNode, f = c.dataset.f, root = bar.nextElementSibling;
    if (c.dataset.pick){
      // Random question you haven't marked "got it" yet (any if all are done), among those the filter shows
      const all = [...root.querySelectorAll('.pq:not([hidden])')], pool = all.filter(el=>el.dataset.mark!=='got');
      const list = pool.length ? pool : all; if (!list.length) return;
      const el = list[Math.floor(Math.random()*list.length)];
      root.querySelectorAll('.pq.picked').forEach(x=>x.classList.remove('picked'));
      el.classList.add('picked'); el.scrollIntoView({behavior:'smooth', block:'center'});
      const a = el.querySelector('.pq-links a'); if (a) a.focus({preventScroll:true});
      return;
    }
    bar.querySelectorAll('.chip:not(.pick)').forEach(x=>x.classList.toggle('on', x===c));
    root.querySelectorAll('.pq').forEach(el=>{ el.hidden = f==='todo' ? el.dataset.mark==='got' : f==='again' ? el.dataset.mark!=='again' : (f && el.dataset.paper!==f); });
    root.querySelectorAll('.pq-group').forEach(g=>{ g.hidden = !g.querySelector('.pq:not([hidden])'); });
  });
  function pastPapers(s){
    const set = PAST.bySubj[s.id];
    document.body.dataset.subject = s.id;
    setCrumbs([{t:s.name, href:'#/'+s.id}, {t:'Real past papers'}]);
    document.title = 'Real past papers · '+s.name+' · A-level Atlas';
    if (!set){ app.innerHTML = `<div class="kicker">${s.code}</div><h1>Real past papers</h1><p class="note">The real past paper index for this subject is still being built. Check back soon.</p>`; return; }
    const P = set.papers, ids = Object.keys(P).sort((a,b)=>P[b].sort.localeCompare(P[a].sort)||P[a].name.localeCompare(P[b].name));
    const nq = id => set.q.filter(r=>r[0]===id).length;
    const M = Marks.all(), got = list => list.filter(x=>M['pp:'+x.pid+'/'+x.q]==='got').length;
    const ts = allTopics(s).map(t=>{ const l = PAST.byTopic[s.id+'/'+t.id]||[]; return {t, n:l.length, g:got(l)}; }).filter(x=>x.n);
    const allQ = set.q.map(r=>({pid:r[0], q:r[1]})), gAll = got(allQ);
    const gp = id => got(allQ.filter(x=>x.pid===id));
    // Every question marked "Not yet" anywhere in this subject, so they're easy to come back to
    const redo = set.q.filter(r=>M['pp:'+r[0]+'/'+r[1]]==='again').map(([pid,q,marks,page,ms,,what])=>({pid,q,marks,page,ms,what}));
    let last='';
    app.innerHTML = `<div class="kicker">${s.code}</div><h1>Real past papers</h1>
      <p class="lede">Real questions from ${set.board}’s published past papers, sorted by topic. Open a topic to see its questions, or use a whole paper as a timed mock.</p>
      <p class="pp-prog"><b>${gAll}</b> of ${allQ.length} questions marked “Got it”<span class="pp-bar"><i style="width:${allQ.length?Math.round(100*gAll/allQ.length):0}%"></i></span></p>
      <p class="note">${set.note}</p>
      ${redo.length?`<h2 class="pp-h">To redo <small class="pp-n">${redo.length}</small></h2><p class="pp-sub">Questions you marked “Not yet”. Have another go, then mark “Got it” when you can do them.</p>${renderPast(redo, true)}`:''}
      <h2 class="pp-h">By topic</h2>
      <div class="pp-topics">${ts.map(x=>`<a href="#/${s.id}/${x.t.id}/past"><span>${esc(x.t.title)}</span><b>${x.g?`<em>${x.g}/</em>`:''}${x.n}</b>${x.g?`<span class="pp-bar"><i style="width:${Math.round(100*x.g/x.n)}%"></i></span>`:''}</a>`).join('')}</div>
      <h2 class="pp-h">Whole papers</h2>
      <div class="pp-papers">${ids.map(id=>{ const p=P[id]; const yr = p.series!==last?`<h3 class="pq-yr">${p.series}</h3>`:''; last=p.series;
        return yr+`<div class="pp-row"><div><b>${p.name}</b>: ${p.title} <span class="pp-code">${p.code}</span><small>${nq(id)?`${nq(id)} questions indexed${gp(id)?` · ${gp(id)} got`:''}`:'Whole paper only: not yet split into questions'}</small></div>
        <div class="pq-links"><a class="btn primary" target="_blank" rel="noopener" href="${p.qp}">Question paper ↗</a><a class="btn" target="_blank" rel="noopener" href="${p.ms}">${p.msLabel||'Mark scheme'} ↗</a>${p.er?`<a class="btn" target="_blank" rel="noopener" href="${p.er}">Examiners’ report ↗</a>`:''}${p.extra||''}</div></div>`; }).join('')}</div>`;
  }

  // ---------- command words ----------
  function commandWords(s){
    const cw = (window.ATLAS_COMMAND_WORDS||{})[s.id];
    document.body.dataset.subject = s.id;
    setCrumbs([{t:s.name, href:'#/'+s.id}, {t:'Command words'}]);
    document.title = 'Command words · '+s.name+' · A-level Atlas';
    if (!cw){ app.innerHTML = '<p class="note">No command words for this subject yet.</p>'; return; }
    app.innerHTML = `<div class="kicker">${s.code}</div><h1>Command words</h1>
      <p class="lede">The first word of a question tells you what the examiner wants, and how much to write. Get it wrong and a right answer can still drop marks.</p>
      <p class="note">${cw.source}</p>
      <div class="cw">${cw.words.map(x=>`<div class="cw-row"><div class="cw-w">${x.w}</div>
        <div class="cw-m"><span class="cw-lab">Official meaning</span>${x.means}</div>
        <div class="cw-d"><span class="cw-lab">What to actually do</span>${x.doit}</div></div>`).join('')}</div>`;
    Atlas.math(app);
  }

  // ---------- router ----------
  function route(){
    const parts = location.hash.replace(/^#\/?/,'').split('/').filter(Boolean);
    Atlas._nav = null; Atlas._tabNav = null; Atlas._onMark = null;
    if (!parts.length) return home();
    if (parts[0]==='practice') return practice(parts[1], parts[2]);
    const s = subj(parts[0]);
    if (!s) return home();
    if (parts.length===1) return subject(s);
    if (parts[1]==='memorise') return memorise(s);
    if (parts[1]==='command-words') return commandWords(s);
    if (parts[1]==='past-papers') return pastPapers(s);
    const t = allTopics(s).find(x=>x.id===parts[1]);
    if (!t) return subject(s);
    topic(s,t,parts[2]);
  }
  window.addEventListener('hashchange', route);
  // ---------- progress backup (marks live in localStorage, so let them move between devices) ----------
  (()=>{ const say = t => { const m = document.getElementById('backupMsg'); if (m) m.textContent = t; };
    const save = document.getElementById('saveMarks'), load = document.getElementById('loadMarks');
    if (save) save.addEventListener('click', ()=>{
      const m = Marks.all(), n = Object.keys(m).length;
      if (!n){ say('Nothing to save yet: mark a question first.'); return; }
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([JSON.stringify({atlas:'marks', saved:new Date().toISOString(), marks:m}, null, 1)], {type:'application/json'}));
      a.download = 'a-level-atlas-progress-'+new Date().toISOString().slice(0,10)+'.json';
      document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(a.href), 1000);
      say('Saved '+n+' marks. Load that file on another device to carry on there.');
    });
    if (load) load.addEventListener('change', ()=>{
      const f = load.files && load.files[0]; if (!f) return;
      f.text().then(txt=>{
        const d = JSON.parse(txt), inc = d && d.marks;
        if (!inc || typeof inc!=='object') throw new Error('bad');
        const m = Marks.all(); let n = 0;
        for (const k in inc){ if (inc[k]==='got' || inc[k]==='again'){ m[k] = inc[k]; n++; } }
        localStorage.setItem('atlas.marks', JSON.stringify(m));
        say('Loaded '+n+' marks from the backup.'); route();
      }).catch(()=>say('That file isn’t an A-level Atlas backup.')).finally(()=>{ load.value=''; });
    });
  })();
  document.addEventListener('keydown', e=>{
    if (!Atlas._nav || e.altKey || e.ctrlKey || e.metaKey) return;
    if (/input|textarea|select/i.test((e.target.tagName||''))) return;
    const nav = Atlas._tabNav || Atlas._nav;
    if (e.key==='ArrowLeft' && nav.prev) location.hash = nav.prev;
    if (e.key==='ArrowRight' && nav.next) location.hash = nav.next;
  });
  const tb = document.getElementById('themeBtn');
  if (tb) tb.onclick = ()=>{ const t = document.documentElement.dataset.theme==='dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = t; try { localStorage.setItem('atlas.theme', t); } catch(e){} };
  route();
})();
