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
  const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');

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
      <p class="lede">One page per topic, showing the whole thing at once: how the ideas connect, how the formulas lead into each other, the key graphs, and the definitions that get examined.</p>
      <div class="subject-tiles">${SUBJECTS.map(s=>{
        const ts = allTopics(s), done = ts.filter(t=>isReady(s,t)).length;
        return `<a class="tile" href="#/${s.id}" style="--c:${s.color}"><span class="bar"></span>
          <h2>${s.name}</h2><div class="code">${s.code}</div>
          <p style="margin:10px 0 0;font-size:14px;color:var(--ink2)">${s.blurb}</p>
          <div class="meta"><span>${ts.length} topics</span><span>·</span><span>${done} ready</span></div>
          <div class="progress"><span style="width:${(done/ts.length*100).toFixed(0)}%"></span></div></a>`;
      }).join('')}</div>`;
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
      <div class="legend-row"><span class="badge as">AS</span> AS content <span class="badge">Part AS</span> some AS content <span class="badge soon">soon</span> page not written yet</div>
      ${s.groups.map(g=>`
        <section class="paper">
          <div class="paper-head"><h2>${g.name}</h2><span class="sub">${g.sub||''}</span></div>
          <div class="topic-cards">${g.topics.map((t,i)=>{
            const r = isReady(s,t);
            return `<a class="tcard ${r?'':'todo'}" href="#/${s.id}/${t.id}">
              <span class="num">${t.ref||''}</span>
              <span class="t">${esc(t.title)}</span>
              <span class="s">${esc(t.short||'')}</span>
              <span class="badges">${t.as===true?'<span class="badge as">AS</span>':t.as==='part'?'<span class="badge">Part AS</span>':''}${r?'':'<span class="badge soon">soon</span>'}</span>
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
    Atlas._nav = { prev: prev<0?null:'#/'+s.id+'/'+ts[prev].id, next: next<0?null:'#/'+s.id+'/'+ts[next].id };
    return `<nav class="dots">${html}</nav>`;
  }

  function topic(s, t){
    document.body.dataset.subject = s.id;
    setCrumbs([{t:s.name, href:'#/'+s.id},{t:t.title}]);
    document.title = t.title+' · '+s.name;
    const head = `${dots(s,t)}<div class="topic-head"><div class="kicker">${s.name} · ${t.group.name} · ${t.ref||''}</div><h1>${esc(t.title)}</h1></div>`;
    if (!isReady(s,t)){
      app.innerHTML = head + `<div class="section"><p style="margin:0">This page hasn’t been written yet. It’s on the list — check back soon.</p></div>`;
      return;
    }
    app.innerHTML = head + `<p class="loading">Loading…</p>`;
    load(s.id+'/'+t.id).then(d=>{ renderTopic(s,t,d,head); }).catch((e)=>{ console.error(e);
      app.innerHTML = head + `<div class="section">Couldn’t load this page.</div>`;
    });
  }

  function renderTopic(s,t,d,head){
    let n = 0;
    const sec = (title, hint, body, cls) => `<section class="section ${cls||''}"><div class="section-head"><h2><span class="sec-num">${++n}</span>${title}</h2>${hint?`<span class="hint">${hint}</span>`:''}</div>${body}</section>`;
    let html = head;
    if (d.intro) html += `<p class="lede">${d.intro}</p>`;
    const mounts = [];
    if (d.big){
      html += sec('Big picture', d.big.hint||'How the ideas in this topic connect', `<div id="m-big"></div>${d.big.note?`<div class="note">${d.big.note}</div>`:''}`);
      mounts.push(()=> renderBig(document.getElementById('m-big'), d.big));
    }
    if (d.formulas){
      const hasBooklet = d.formulas.groups.some(g=>g.items.some(it=>it.src==='booklet'));
      html += sec(d.formulas.title||'Formula map', d.formulas.hint||'Grouped by what they’re for · arrows show how one leads to the next',
        `<div id="m-form"></div><div class="key">${hasBooklet?'<span class="src booklet">booklet</span> given in the exam booklet ':''}<span class="src memorise">memorise</span> not given — learn it <span class="src derived">derived</span> follows from others ${d.formulas.note?'':''}</div>${d.formulas.note?`<div class="note">${d.formulas.note}</div>`:''}`);
      mounts.push(()=> renderFormulas(document.getElementById('m-form'), d.formulas));
    }
    if (d.graphs && d.graphs.length){
      html += sec(d.graphsTitle||'Graphs and visuals', (d.graphsHint!=null?d.graphsHint:'Drawn from the real equations'), `<div id="m-graphs"></div>`);
      mounts.push(()=> renderGraphs(document.getElementById('m-graphs'), d.graphs));
    }
    if (d.defs && d.defs.length){
      html += sec(d.defsTitle||'Definitions', d.defsHint||'Learn these word for word-ish', `<div class="defs">${d.defs.map(x=>`
        <div class="def"><div class="dt"><span>${x.term}</span>${x.ref?`<span class="ref">${x.ref}</span>`:''}</div><div class="dd">${x.def}</div>${x.unit?`<div class="unit">Unit: ${x.unit}</div>`:''}</div>`).join('')}</div>`);
    }
    (d.extras||[]).forEach(x=>{
      html += sec(x.title, x.hint||'', x.html);
    });
    app.innerHTML = html;
    mounts.forEach(f=>f());
    Atlas.math(app);
    window.scrollTo(0,0);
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

  // ---------- router ----------
  function route(){
    const parts = location.hash.replace(/^#\/?/,'').split('/').filter(Boolean);
    Atlas._nav = null;
    if (!parts.length) return home();
    const s = subj(parts[0]);
    if (!s) return home();
    if (parts.length===1) return subject(s);
    const t = allTopics(s).find(x=>x.id===parts[1]);
    if (!t) return subject(s);
    topic(s,t);
  }
  window.addEventListener('hashchange', route);
  document.addEventListener('keydown', e=>{
    if (!Atlas._nav || e.altKey || e.ctrlKey || e.metaKey) return;
    if (/input|textarea|select/i.test((e.target.tagName||''))) return;
    if (e.key==='ArrowLeft' && Atlas._nav.prev) location.hash = Atlas._nav.prev;
    if (e.key==='ArrowRight' && Atlas._nav.next) location.hash = Atlas._nav.next;
  });
  route();
})();
