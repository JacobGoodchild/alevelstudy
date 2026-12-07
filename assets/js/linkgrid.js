/* Linked grid: boxes placed on a CSS grid, with labelled arrows drawn between them.
   Used for the big-picture diagrams and the formula maps. */
(function(){
  const NS='http://www.w3.org/2000/svg';
  let uid=0;
  function render(el, spec){
    const id='lg'+(++uid);
    el.classList.add('lg');
    el.style.setProperty('--cols', spec.cols||3);
    if (spec.colGap) el.style.setProperty('--cg', spec.colGap+'px');
    if (spec.rowGap) el.style.setProperty('--rg', spec.rowGap+'px');
    el.innerHTML = spec.items.map(it=>{
      const st = `grid-column:${it.col||1} / span ${it.colSpan||1};grid-row:${it.row||1} / span ${it.rowSpan||1};${it.style||''}`;
      return `<div class="${it.cls||''}" data-lid="${it.id}" style="${st}">${it.html}</div>`;
    }).join('') + `<svg class="lg-svg" xmlns="${NS}"><defs>
      <marker id="${id}a" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="var(--ink3)"/></marker>
      <marker id="${id}s" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker>
      </defs><g></g></svg>`;
    const svg = el.querySelector(':scope > svg.lg-svg'), g = svg.querySelector(':scope > g');
    const strongCol = getComputedStyle(document.body).getPropertyValue('--accent').trim() || '#2f5d62';
    svg.querySelector(`#${id}s path`).setAttribute('fill', strongCol);

    function draw(){
      const narrow = spec.narrowAt && el.clientWidth < spec.narrowAt;
      el.classList.toggle('narrow', !!narrow);
      el.querySelectorAll('.lg-label').forEach(n=>n.remove());
      g.innerHTML='';
      if (narrow) return;
      const R = el.getBoundingClientRect();
      (spec.links||[]).forEach(lk=>{
        const a = el.querySelector(`[data-lid="${lk.from}"]`), b = el.querySelector(`[data-lid="${lk.to}"]`);
        if(!a||!b) return;
        const ra=rel(a.getBoundingClientRect(),R), rb=rel(b.getBoundingClientRect(),R);
        let ca=center(ra), cb=center(rb);
        if (lk.fromSide) ca = side(ra, lk.fromSide);
        if (lk.toSide) cb = side(rb, lk.toSide);
        const dx=cb.x-ca.x, dy=cb.y-ca.y;
        if (Math.hypot(dx,dy)<2 || !ra.w || !rb.w) return;
        // control point for a bend (pixels, perpendicular)
        const len=Math.hypot(dx,dy)||1, bend=lk.bend||0;
        const c={x:(ca.x+cb.x)/2 - dy/len*bend, y:(ca.y+cb.y)/2 + dx/len*bend};
        const p0 = lk.fromSide ? ca : clip(ra, ca, c, 5);
        const p2 = lk.toSide ? cb : clip(rb, cb, c, 7);
        const path=document.createElementNS(NS,'path');
        path.setAttribute('d', bend? `M${p0.x},${p0.y} Q${c.x},${c.y} ${p2.x},${p2.y}` : `M${p0.x},${p0.y} L${p2.x},${p2.y}`);
        if (lk.strong) path.setAttribute('class','strong');
        if (lk.dash) path.setAttribute('stroke-dasharray','5 4');
        const mk = `url(#${id}${lk.strong?'s':'a'})`;
        if (lk.arrow!=='none') path.setAttribute('marker-end', mk);
        if (lk.arrow==='both') path.setAttribute('marker-start', mk);
        g.appendChild(path);
        if (lk.label){
          const t=lk.labelT!=null?lk.labelT:0.5;
          const mx = bend? (1-t)*(1-t)*p0.x+2*(1-t)*t*c.x+t*t*p2.x : p0.x+(p2.x-p0.x)*t;
          const my = bend? (1-t)*(1-t)*p0.y+2*(1-t)*t*c.y+t*t*p2.y : p0.y+(p2.y-p0.y)*t;
          const d=document.createElement('div');
          d.className='lg-label'+(lk.strong?' strong':'');
          d.style.left=mx+'px'; d.style.top=my+'px';
          d.innerHTML=lk.label;
          el.appendChild(d);
          if (window.Atlas && Atlas.math) Atlas.math(d);
        }
      });
    }
    function rel(r,R){ return {x:r.left-R.left, y:r.top-R.top, w:r.width, h:r.height}; }
    function center(r){ return {x:r.x+r.w/2, y:r.y+r.h/2}; }
    function side(r,s){ return s==='top'?{x:r.x+r.w/2,y:r.y}:s==='bottom'?{x:r.x+r.w/2,y:r.y+r.h}:s==='left'?{x:r.x,y:r.y+r.h/2}:{x:r.x+r.w,y:r.y+r.h/2}; }
    // point where the ray from centre c0 towards p leaves rectangle r (plus gap)
    function clip(r, c0, p, gap){
      const dx=p.x-c0.x, dy=p.y-c0.y;
      const tx = dx? (r.w/2)/Math.abs(dx) : Infinity, ty = dy? (r.h/2)/Math.abs(dy) : Infinity;
      const t=Math.min(tx,ty), L=Math.hypot(dx,dy)||1;
      return {x:c0.x+dx*t+dx/L*gap, y:c0.y+dy*t+dy/L*gap};
    }
    let raf=0; const sched=()=>{cancelAnimationFrame(raf); raf=requestAnimationFrame(draw);};
    new ResizeObserver(sched).observe(el);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(sched);
    setTimeout(sched, 400);
    sched();
    return { redraw: sched };
  }
  window.LinkGrid = { render };
})();
