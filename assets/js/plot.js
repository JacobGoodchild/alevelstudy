/* Tiny SVG plotter. Every curve is sampled from a real function, so shapes are exact.
   Text labels are HTML overlays (so KaTeX can render them). */
(function(){
  const NS = 'http://www.w3.org/2000/svg';
  const COLORS = { pos:'var(--pos)', neg:'var(--neg)', ink:'var(--ink)', soft:'var(--ink3)', acc:'var(--accent)', good:'var(--good)', warn:'var(--warn)', purple:'var(--purple,#6a4c93)' };
  const col = c => COLORS[c] || c || COLORS.ink;
  let uid = 0;

  function render(el, s){
    const W = s.w || 360, H = s.h || 250;
    const m = Object.assign({l:22,r:26,t:22,b:22}, s.margin||{});
    const [x0,x1] = s.x, [y0,y1] = s.y;
    const X = x => m.l + (x-x0)/(x1-x0)*(W-m.l-m.r);
    const Y = y => H-m.b - (y-y0)/(y1-y0)*(H-m.t-m.b);
    const id = 'clip'+(++uid);
    const parts = [];
    const labels = [];
    const L = (x,y,html,cls) => labels.push({px:X(x),py:Y(y),html,cls});
    const LP = (px,py,html,cls) => labels.push({px,py,html,cls});

    parts.push(`<defs><clipPath id="${id}"><rect x="${m.l-1}" y="${m.t-6}" width="${W-m.l-m.r+2}" height="${H-m.t-m.b+12}"/></clipPath>
      <marker id="ah${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="var(--ink)"/></marker>
      <marker id="am${id}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="var(--ink3)"/></marker></defs>`);

    // grid lines (optional)
    if (s.gridlines){
      const g = s.gridlines;
      for (let x=Math.ceil(x0/g.x)*g.x; x<=x1+1e-9; x+=g.x) parts.push(`<line x1="${X(x)}" y1="${Y(y0)}" x2="${X(x)}" y2="${Y(y1)}" stroke="var(--grid)" stroke-width="1"/>`);
      for (let y=Math.ceil(y0/g.y)*g.y; y<=y1+1e-9; y+=g.y) parts.push(`<line x1="${X(x0)}" y1="${Y(y)}" x2="${X(x1)}" y2="${Y(y)}" stroke="var(--grid)" stroke-width="1"/>`);
    }

    // shaded areas
    (s.shades||[]).forEach(sh=>{
      const n=120, pts=[]; const lo = sh.g || (()=>0);
      for(let i=0;i<=n;i++){const x=sh.from+(sh.to-sh.from)*i/n; pts.push([X(x),Y(clamp(sh.f(x),y0,y1))]);}
      for(let i=n;i>=0;i--){const x=sh.from+(sh.to-sh.from)*i/n; pts.push([X(x),Y(clamp(lo(x),y0,y1))]);}
      parts.push(`<path clip-path="url(#${id})" d="M${pts.map(p=>p.join(',')).join('L')}Z" fill="${col(sh.color||'acc')}" fill-opacity="${sh.opacity||0.16}" stroke="none"/>`);
      if (sh.label){ const [lx,ly] = sh.labelAt || [(sh.from+sh.to)/2, sh.f((sh.from+sh.to)/2)/2]; L(lx,ly,sh.label,'box'); }
    });

    // axes
    const ax = (y0<=0 && y1>=0) ? 0 : y0;   // where x-axis sits
    const ay = (x0<=0 && x1>=0) ? 0 : x0;   // where y-axis sits
    if (!s.noAxes){
      parts.push(`<line x1="${X(x0)}" y1="${Y(ax)}" x2="${X(x1)+8}" y2="${Y(ax)}" stroke="var(--ink)" stroke-width="1.3" marker-end="url(#ah${id})"/>`);
      parts.push(`<line x1="${X(ay)}" y1="${Y(y0)}" x2="${X(ay)}" y2="${Y(y1)-8}" stroke="var(--ink)" stroke-width="1.3" marker-end="url(#ah${id})"/>`);
      if (s.xLabel) LP(X(x1)+10, Y(ax)+ (s.xLabelUp? -12: 13), s.xLabel, 'r');
      if (s.yLabel) LP(X(ay)+8, Y(y1)-8, s.yLabel, 'l');
      if (s.origin!==false && ax===0 && ay===0) LP(X(0)-8, Y(0)+10, s.origin||'$0$', 'small');
    }
    (s.ticks&&s.ticks.x||[]).forEach(t=>{ parts.push(`<line x1="${X(t.v)}" y1="${Y(ax)-3}" x2="${X(t.v)}" y2="${Y(ax)+3}" stroke="var(--ink)"/>`); LP(X(t.v), Y(ax)+(t.up?-12:13), t.label!=null?t.label:`$${t.v}$`, 'small'); });
    (s.ticks&&s.ticks.y||[]).forEach(t=>{ parts.push(`<line x1="${X(ay)-3}" y1="${Y(t.v)}" x2="${X(ay)+3}" y2="${Y(t.v)}" stroke="var(--ink)"/>`); LP(X(ay)-6, Y(t.v), t.label!=null?t.label:`$${t.v}$`, 'small r'); });

    // reference lines
    (s.vlines||[]).forEach(v=>{
      const ya = v.from!=null?v.from:y0, yb = v.to!=null?v.to:y1;
      parts.push(`<line x1="${X(v.x)}" y1="${Y(ya)}" x2="${X(v.x)}" y2="${Y(yb)}" stroke="${col(v.color||'soft')}" stroke-width="1.2" stroke-dasharray="${v.solid?'':'4 4'}"/>`);
      if (v.label) LP(X(v.x), v.labelY!=null?Y(v.labelY):Y(ax)+13, v.label, 'small'+(v.cls?' '+v.cls:''));
    });
    (s.hlines||[]).forEach(h=>{
      const xa = h.from!=null?h.from:x0, xb = h.to!=null?h.to:x1;
      parts.push(`<line x1="${X(xa)}" y1="${Y(h.y)}" x2="${X(xb)}" y2="${Y(h.y)}" stroke="${col(h.color||'soft')}" stroke-width="1.2" stroke-dasharray="${h.solid?'':'4 4'}"/>`);
      if (h.label) LP(h.labelX!=null?X(h.labelX):X(xb)+4, Y(h.y)-(h.below?-10:10), h.label, 'small '+(h.cls||'r'));
    });

    // curves y = f(x)
    (s.curves||[]).forEach(c=>{
      const a = c.from!=null?c.from:x0, b = c.to!=null?c.to:x1, n = c.n||500;
      let d='', pen=false;
      const big = (y1-y0)*4;
      for(let i=0;i<=n;i++){
        const x=a+(b-a)*i/n; let y=c.f(x);
        if (!isFinite(y) || Math.abs(y-(y0+y1)/2)>big){ pen=false; continue; }
        d += (pen?'L':'M') + X(x).toFixed(2)+','+Y(y).toFixed(2); pen=true;
      }
      parts.push(`<path clip-path="url(#${id})" d="${d}" fill="none" stroke="${col(c.color)}" stroke-width="${c.width||2.2}" stroke-dasharray="${c.dash?'6 4':''}" stroke-linecap="round" stroke-linejoin="round"/>`);
      if (c.label){ const lx = c.labelAt!=null?c.labelAt:b; const ly = c.labelY!=null?c.labelY:c.f(lx); L(lx, ly, `<span style="color:${col(c.color)}">${c.label}</span>`, c.labelCls||'l'); }
    });
    // parametric curves
    (s.params||[]).forEach(c=>{
      const [a,b] = c.t, n=c.n||400; let d='';
      for(let i=0;i<=n;i++){ const t=a+(b-a)*i/n; d+=(i?'L':'M')+X(c.fx(t)).toFixed(2)+','+Y(c.fy(t)).toFixed(2); }
      parts.push(`<path clip-path="url(#${id})" d="${d}" fill="${c.fill?col(c.fill):'none'}" fill-opacity="${c.fillOpacity||0.12}" stroke="${col(c.color)}" stroke-width="${c.width||2.2}" stroke-dasharray="${c.dash?'6 4':''}"/>`);
      if (c.label){ const t=c.labelT!=null?c.labelT:b; L(c.fx(t), c.fy(t), `<span style="color:${col(c.color)}">${c.label}</span>`, c.labelCls||'l'); }
    });
    // straight segments / arrows
    (s.segs||[]).forEach(g=>{
      parts.push(`<line x1="${X(g.x1)}" y1="${Y(g.y1)}" x2="${X(g.x2)}" y2="${Y(g.y2)}" stroke="${col(g.color||'ink')}" stroke-width="${g.width||1.5}" stroke-dasharray="${g.dash?'5 4':''}" ${g.arrow?`marker-end="url(#ah${id})"`:''} ${g.both?`marker-start="url(#ah${id})"`:''}/>`);
      if (g.label) L((g.x1+g.x2)/2, (g.y1+g.y2)/2, g.label, g.cls||'box');
    });
    // tangents
    (s.tangents||[]).forEach(t=>{
      const h=1e-5*(x1-x0), m_=(t.f(t.at+h)-t.f(t.at-h))/(2*h), yv=t.f(t.at), len=t.len||(x1-x0)*0.25;
      const xa=t.at-len/2, xb=t.at+len/2;
      parts.push(`<line clip-path="url(#${id})" x1="${X(xa)}" y1="${Y(yv+m_*(xa-t.at))}" x2="${X(xb)}" y2="${Y(yv+m_*(xb-t.at))}" stroke="${col(t.color||'ink')}" stroke-width="1.4" stroke-dasharray="5 3"/>`);
      parts.push(`<circle cx="${X(t.at)}" cy="${Y(yv)}" r="3.2" fill="${col(t.color||'ink')}"/>`);
      if (t.label){ const [lx,ly] = t.labelAt || [xb, yv+m_*(xb-t.at)]; L(lx,ly,t.label,t.cls||'box'); }
    });
    // points
    (s.points||[]).forEach(p=>{
      parts.push(`<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="${p.r||3.4}" fill="${p.hollow?'var(--card)':col(p.color)}" stroke="${col(p.color)}" stroke-width="1.5"/>`);
      if (p.label) L(p.x + (p.dx||0), p.y + (p.dy||0), p.label, p.cls||'small l');
    });
    (s.labels||[]).forEach(l=> L(l.x, l.y, l.html, l.cls||''));

    el.classList.add('plot');
    el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${(s.alt||'graph').replace(/"/g,'')}">${parts.join('')}</svg>` +
      labels.map(l=>`<div class="pl ${l.cls||''}" style="left:${(l.px/W*100).toFixed(2)}%;top:${(l.py/H*100).toFixed(2)}%">${l.html}</div>`).join('');
  }
  function clamp(v,a,b){ return Math.max(Math.min(v, Math.max(a,b)), Math.min(a,b)); }
  window.Plot = { render };
})();
