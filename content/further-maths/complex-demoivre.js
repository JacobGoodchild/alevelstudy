/* Further Maths · Y420 Core Pure · Complex numbers (b): exponential form, de Moivre, roots, series */
(function(){
  function argand(x0, x1, y0, extra){
    const w=320, h=300, m={l:20,r:28,t:20,b:20};
    const y1 = y0 + (x1-x0)*(h-m.t-m.b)/(w-m.l-m.r);
    return Object.assign({ w, h, x:[x0,x1], y:[y0,y1], margin:m, xLabel:'$\\text{Re}$', yLabel:'$\\text{Im}$', origin:false }, extra||{});
  }
  const P = Math.PI;
  const circle = (r, color) => ({ fx:t=>r*Math.cos(t), fy:t=>r*Math.sin(t), t:[0,2*P], color:color||'soft', dash:true, width:1.2 });
  const polygon = (pts, color) => pts.map((p,i)=>{ const q=pts[(i+1)%pts.length]; return {x1:p[0],y1:p[1],x2:q[0],y2:q[1],color:color||'acc',width:1.6}; });
  const unity = n => Array.from({length:n},(_,k)=>[Math.cos(2*P*k/n), Math.sin(2*P*k/n)]);
  const cube8i = Array.from({length:3},(_,k)=>[2*Math.cos(P/6+2*P*k/3), 2*Math.sin(P/6+2*P*k/3)]);

  Atlas.register('further-maths/complex-demoivre', {
    intro:'Everything here grows from one line: $e^{\\text{i}\\theta}=\\cos\\theta+\\text{i}\\sin\\theta$. It turns “multiply moduli, add arguments” into the ordinary rule for powers, so raising to a power is easy (de Moivre). Run de Moivre <b>forwards</b> to get multiple-angle formulas and to sum series; run it <b>backwards</b> to find $n$th roots — which sit on a regular polygon.',

    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'e', col:2, row:1, cls:'core', t:'$e^{\\text{i}\\theta}=\\cos\\theta+\\text{i}\\sin\\theta$', x:'so $z = re^{\\text{i}\\theta}$' },
        { id:'mult', col:1, row:2, t:'Multiplying', x:'$re^{\\text{i}\\theta}$ = enlarge by $r$, rotate by $\\theta$' },
        { id:'dm', col:2, row:2, cls:'soft', t:'de Moivre', x:'$(re^{\\text{i}\\theta})^n = r^n e^{\\text{i}n\\theta}$' },
        { id:'roots', col:3, row:2, cls:'soft', t:'$n$th roots', x:'de Moivre backwards, with $+2k\\pi$' },
        { id:'multi', col:1, row:3, t:'Multiple angles', x:'expand $(\\cos\\theta+\\text{i}\\sin\\theta)^n$, compare Re and Im' },
        { id:'pow', col:2, row:3, t:'Powers of cos / sin', x:'$z^n+z^{-n}=2\\cos n\\theta$' },
        { id:'unity', col:3, row:3, t:'Roots of unity', x:'regular $n$-gon on the unit circle; they sum to 0' },
        { id:'series', col:1, row:4, t:'Summing series', x:'$C + \\text{i}S$, then a geometric or binomial sum' },
        { id:'geo', col:3, row:4, t:'Geometry', x:'rotate a vertex by $e^{2\\pi\\text{i}/n}$ to get the next' },
      ],
      links:[
        { from:'e', to:'dm', label:'powers', strong:true },
        { from:'e', to:'mult', label:'' },
        { from:'dm', to:'multi', label:'expand' }, { from:'dm', to:'pow', label:'$z=e^{\\text{i}\\theta}$' },
        { from:'dm', to:'roots', label:'backwards', strong:true },
        { from:'roots', to:'unity', label:'$z^n=1$' },
        { from:'unity', to:'geo', label:'' },
        { from:'multi', to:'series', label:'same trick' },
      ],
      note:'<strong>Forwards:</strong> known $\\theta$ → $n\\theta$ (multiple angles, series). <strong>Backwards:</strong> known $z^n$ → $z$ (roots). The $+2k\\pi$ is the only new idea going backwards: angles that differ by $2\\pi$ are the same point, but dividing by $n$ splits them into $n$ different points.'
    },

    formulas:{ cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'Exponential form', items:[
          { id:'eul', tex:'e^{\\text{i}\\theta}=\\cos\\theta+\\text{i}\\sin\\theta', label:'definition (Euler)', src:'memorise' },
          { id:'exp', tex:'z=re^{\\text{i}\\theta}', label:'$r=|z|$, $\\theta=\\arg z$', src:'derived' } ]},
        { id:'g2', col:2, row:1, title:'Powers', items:[
          { id:'dm', tex:'\\{r(\\cos\\theta+\\text{i}\\sin\\theta)\\}^n=r^n(\\cos n\\theta+\\text{i}\\sin n\\theta)', label:'de Moivre’s theorem', src:'booklet' } ]},
        { id:'g3', col:3, row:1, title:'Roots', items:[
          { id:'nth', tex:'\\sqrt[n]{re^{\\text{i}\\theta}}=r^{\\frac1n}e^{\\text{i}\\left(\\frac{\\theta+2k\\pi}{n}\\right)}', label:'$k=0,1,\\dots,n-1$: $n$ distinct roots, a regular $n$-gon of radius $r^{1/n}$', src:'memorise' },
          { id:'uni', tex:'z^n=1\\ \\Rightarrow\\ z=\\exp\\!\\left(\\frac{2\\pi k}{n}\\text{i}\\right)', label:'roots of unity, $k=0,1,\\dots,n-1$', src:'booklet' },
          { id:'sum0', tex:'1+\\omega+\\omega^2+\\dots+\\omega^{n-1}=0', label:'$\\omega=e^{2\\pi\\text{i}/n}$; it’s a geometric series with $\\omega^n=1$, $\\omega\\ne1$', src:'derived' } ]},
        { id:'g4', col:1, row:2, title:'Multiple angles (forwards)', items:[
          { id:'expand', tex:'\\cos n\\theta+\\text{i}\\sin n\\theta=(c+\\text{i}s)^n', label:'$c=\\cos\\theta$, $s=\\sin\\theta$. Expand with the binomial theorem; Re gives $\\cos n\\theta$, Im gives $\\sin n\\theta$.', src:'derived' },
          { id:'c3', tex:'\\cos3\\theta=4c^3-3c,\\quad \\sin3\\theta=3s-4s^3', label:'example ($n=3$)', src:'derived' },
          { id:'t4', tex:'\\tan4\\theta=\\frac{4t-4t^3}{1-6t^2+t^4}', label:'$t=\\tan\\theta$: divide Im by Re, then top and bottom by $c^4$', src:'derived' } ]},
        { id:'g5', col:2, row:2, title:'Powers of cos and sin', items:[
          { id:'zn', tex:'z^n+\\frac1{z^n}=2\\cos n\\theta,\\quad z^n-\\frac1{z^n}=2\\text{i}\\sin n\\theta', label:'with $z=e^{\\text{i}\\theta}$', src:'derived' },
          { id:'c3b', tex:'\\cos^3\\theta=\\tfrac14(\\cos3\\theta+3\\cos\\theta)', label:'from $(z+z^{-1})^3=8\\cos^3\\theta$ — handy for integrating', src:'derived' } ]},
        { id:'g6', col:3, row:2, title:'Summing series', items:[
          { id:'CS', tex:'C+\\text{i}S=\\sum e^{\\text{i}r\\theta}\\ \\text{(or }\\textstyle\\sum\\binom{n}{r}e^{\\text{i}r\\theta})', label:'pair the cos series $C$ with the matching sin series $S$', src:'derived' },
          { id:'bin', tex:'\\sum_{r=0}^{n}\\binom{n}{r}\\cos r\\theta=2^n\\cos^n\\tfrac{\\theta}{2}\\cos\\tfrac{n\\theta}{2}', label:'from $(1+e^{\\text{i}\\theta})^n=\\left(2\\cos\\tfrac\\theta2\\right)^n e^{\\text{i}n\\theta/2}$', src:'derived' } ]},
      ],
      links:[
        { from:'exp', to:'dm', label:'raise to power $n$', strong:true },
        { from:'dm', to:'nth', label:'backwards', strong:true },
        { from:'nth', to:'uni', label:'$r=1,\\ \\theta=0$' },
        { from:'dm', to:'expand', label:'compare with binomial' },
        { from:'dm', to:'zn', label:'$z^{-n}=e^{-\\text{i}n\\theta}$' },
      ],
      note:'Only de Moivre and the roots of unity are in the booklet. The rest are methods — know how to produce them rather than memorising every result.'
    },

    graphs:[
      { title:'Fifth roots of unity: $z^5 = 1$',
        plot: argand(-1.5, 1.6, -1.45, {
          params:[ circle(1) ],
          segs: polygon(unity(5)).concat(unity(5).map(p=>({x1:0,y1:0,x2:p[0],y2:p[1],color:'soft',width:1}))),
          points: unity(5).map((p,k)=>({x:p[0],y:p[1],color:'pos',label: k===0?'$1$':`$\\omega^{${k}}$`, dx:p[0]*0.22, dy:p[1]*0.22, cls:'small'})),
          labels:[{x:0.38,y:0.13,html:'$\\tfrac{2\\pi}{5}$',cls:'small'}] }),
        cap:'Equally spaced by $\\frac{2\\pi}{5}$ round the unit circle, starting at $1$. Real coefficients, so non-real roots come in conjugate pairs ($\\omega^4=\\omega^*$). By symmetry they balance out: their sum is 0.' },
      { title:'Cube roots of $8\\text{i}$',
        plot: argand(-2.7, 2.7, -2.5, {
          params:[ circle(2) ],
          segs: polygon(cube8i).concat(cube8i.map(p=>({x1:0,y1:0,x2:p[0],y2:p[1],color:'soft',width:1}))),
          points: cube8i.map((p,k)=>({x:p[0],y:p[1],color:'pos',label:['$2e^{\\text{i}\\pi/6}$','$2e^{5\\text{i}\\pi/6}$','$2e^{-\\text{i}\\pi/2}$'][k], dx:p[0]*0.2, dy:p[1]*0.18+(k===2?-0.1:0.12), cls:'small'})) }),
        cap:'$8\\text{i}=8e^{\\text{i}\\pi/2}$. Modulus $8^{1/3}=2$; arguments $\\frac{\\pi/2+2k\\pi}{3}=\\frac{\\pi}{6},\\frac{5\\pi}{6},\\frac{3\\pi}{2}$, and $\\frac{3\\pi}{2}$ becomes $-\\frac{\\pi}{2}$ in the principal range. An equilateral triangle on a circle of radius 2.' },
      { title:'Multiplying by $re^{\\text{i}\\theta}$ = enlarge and rotate',
        plot: argand(-1.6, 2.6, -0.5, {
          segs:[
            ...polygon([[1,0.2],[1.8,0.2],[1.4,0.8]],'neg'),
            ...polygon([[1,0.2],[1.8,0.2],[1.4,0.8]].map(([x,y])=>{ const c=1.2*Math.cos(P/2), s=1.2*Math.sin(P/2); return [x*c-y*s, x*s+y*c]; }),'pos') ],
          labels:[ {x:1.4,y:0.1,html:'shape $z$',cls:'small b'}, {x:-0.75,y:2.05,html:'$1.2\\text{i}\\,z$',cls:'small'} ] }),
        cap:'Multiplying every point by $1.2\\text{i} = 1.2e^{\\text{i}\\pi/2}$ enlarges by 1.2 and rotates a quarter-turn anticlockwise about $O$.' },
    ],

    extras:[
      { title:'Step-by-step recipes', html:`<div class="cards2">
        <div class="mini"><h3>Find all $n$th roots of $w$</h3><ul><li>Write $w=re^{\\text{i}\\theta}$.</li><li>Modulus of each root: $r^{1/n}$.</li><li>Arguments: $\\frac{\\theta}{n}$, then keep adding $\\frac{2\\pi}{n}$ until you have $n$ of them.</li><li>Shift any outside $(-\\pi,\\pi]$ by $2\\pi$.</li></ul></div>
        <div class="mini"><h3>Express $\\cos n\\theta$ in powers of $\\cos\\theta$</h3><ul><li>$\\cos n\\theta = \\text{Re}(c+\\text{i}s)^n$.</li><li>Expand binomially; $\\text{i}^2=-1$, $\\text{i}^3=-\\text{i}$, $\\text{i}^4=1$.</li><li>Take the real terms; swap $s^2$ for $1-c^2$.</li></ul></div>
        <div class="mini"><h3>Express $\\cos^n\\theta$ in multiple angles</h3><ul><li>$2\\cos\\theta = z+z^{-1}$.</li><li>Expand $(z+z^{-1})^n$; pair terms $z^k+z^{-k}=2\\cos k\\theta$.</li><li>Divide by $2^n$.</li></ul></div>
        <div class="mini"><h3>Sum a series like $\\sum\\cos r\\theta$</h3><ul><li>Write $C+\\text{i}S$ as a sum of $e^{\\text{i}r\\theta}$.</li><li>Use the geometric series or binomial formula.</li><li>Make it real: factor out a half-angle, e.g. $1+e^{\\text{i}\\theta}=e^{\\text{i}\\theta/2}\\cdot2\\cos\\frac\\theta2$.</li><li>Take the real part.</li></ul></div>
        <div class="mini"><h3>Why the $n$th roots sum to 0</h3><p>They’re the roots of $z^n - 1 = 0$, which has no $z^{n-1}$ term, so the sum of roots $= 0$. Or: they’re a geometric series $\\frac{1-\\omega^n}{1-\\omega}=0$ since $\\omega^n=1$.</p></div>
      </div>` }
    ],
    examples:[
{ title:'Roots of a complex number', marks:6, source:'In the style of OCR MEI Further Maths Y420 (2023 Q5)',
        q:`<p><b>In this question you must show detailed reasoning.</b> Solve $z^3 = 8i$, giving the roots in the form $re^{i\\theta}$ with $-\\pi < \\theta \\le \\pi$, and show them on an Argand diagram.</p>`,
        a:`<p>$8i = 8e^{i(\\pi/2 + 2k\\pi)}$. So $z = 2e^{i(\\pi/6 + 2k\\pi/3)}$.</p>
        <p>$k = 0$: $2e^{i\\pi/6}$; $k = 1$: $2e^{i5\\pi/6}$; $k = -1$: $2e^{-i\\pi/2}$ ($= -2i$).</p>
        <p>Diagram: three points on a circle of radius 2, equally spaced at $\\tfrac{2\\pi}{3}$ — the vertices of an equilateral triangle.</p>`,
        tip:'Add $2k\\pi$ before dividing. $n$th roots are always equally spaced by $2\\pi/n$.' },
      { title:'Multiple-angle identity', marks:6, source:'In the style of OCR MEI Further Maths Y420 (2023 Q12)',
        q:`<p>Use de Moivre’s theorem to show that $\\cos3\\theta = 4\\cos^3\\theta - 3\\cos\\theta$.</p>`,
        a:`<p>$\\cos3\\theta + i\\sin3\\theta = (\\cos\\theta + i\\sin\\theta)^3$. Write $c = \\cos\\theta$, $s = \\sin\\theta$:</p>
        <p>$(c + is)^3 = c^3 + 3ic^2s - 3cs^2 - is^3$. Real parts: $\\cos3\\theta = c^3 - 3cs^2 = c^3 - 3c(1 - c^2) = 4c^3 - 3c$ ✓</p>`,
        tip:'Equate real parts for $\\cos$, imaginary parts for $\\sin$. Use $s^2 = 1 - c^2$ to get everything in cosines.' },
{ title:'Cube roots of unity', marks:4, source:'In the style of OCR MEI Further Maths Y420',
        q:`<p>$\\omega = \\text{e}^{2\\pi\\text{i}/3}$.</p>
        <p>(a) Show that $1 + \\omega + \\omega^2 = 0$. [2]</p>
        <p>(b) Hence simplify $(1 + \\omega)(1 + \\omega^2)$. [2]</p>`,
        a:`<p><b>(a)</b> $\\omega^3 = \\text{e}^{2\\pi\\text{i}} = 1$, so $\\omega^3 - 1 = 0 \\Rightarrow (\\omega - 1)(1 + \\omega + \\omega^2) = 0$. Since $\\omega \\ne 1$, $1 + \\omega + \\omega^2 = 0$.</p>
        <p>(Geometrically: the three cube roots of unity are equally spaced round a circle, so they add to zero.)</p>
        <p><b>(b)</b> $(1 + \\omega)(1 + \\omega^2) = 1 + \\omega + \\omega^2 + \\omega^3 = 0 + 1 = 1$.</p>`,
        tip:'Use $\\omega^3 = 1$ to cut down any higher power, and $1 + \\omega + \\omega^2 = 0$ to tidy up sums.' }
    ], // end examples
  });
})();
