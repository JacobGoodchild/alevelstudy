/* Maths · Pure · Numerical methods */
(function(){
  const f = x => x*x*x - 2*x - 5, df = x => 3*x*x - 2;
  const x0 = 3, x1 = x0 - f(x0)/df(x0);   // Newton–Raphson first step
  const cob = (() => { const g = x => Math.cbrt(2*x+5); let x = 1, s = []; for(let i=0;i<5;i++){ const y = g(x); s.push({x1:x,y1:x,x2:x,y2:y,color:'pos',width:1.4}); s.push({x1:x,y1:y,x2:y,y2:y,color:'pos',width:1.4}); x = y; } return s; })();
  Atlas.register('maths/numerical-methods', {
    intro:'When algebra can’t solve an equation exactly, get as close as you like. First <b>locate</b> a root with a change of sign. Then home in: rearrange to $x = g(x)$ and <b>iterate</b>, or use <b>Newton–Raphson</b>, which follows tangents. Every method can fail in particular cases — know how. For integrals, the <b>trapezium rule</b> adds up trapezia under the curve.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'loc', col:1, row:1, cls:'soft', t:'Change of sign', x:'$f(a)$, $f(b)$ opposite signs ⇒ root between (if continuous)' },
        { id:'it', col:2, row:1, cls:'core', t:'Fixed-point iteration', x:'$x_{n+1} = g(x_n)$ · staircase or cobweb' },
        { id:'nr', col:3, row:1, cls:'core', t:'Newton–Raphson', x:'follow the tangent to the axis' },
        { id:'fail', col:2, row:2, t:'Failure', x:'$|g\'(x)| > 1$ diverges · $f\'(x) \\approx 0$ · discontinuities' },
        { id:'trap', col:1, row:2, cls:'soft', t:'Trapezium rule', x:'over- or under-estimate depending on curvature' },
        { id:'err', col:3, row:2, t:'Accuracy', x:'check sign change either side of the rounded value' },
      ],
      links:[ { from:'loc', to:'it', label:'start value' }, { from:'loc', to:'nr', label:'' }, { from:'it', to:'fail', label:'' }, { from:'nr', to:'fail', label:'' }, { from:'nr', to:'err', label:'' } ]
    },
    formulas:{ cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'Iteration', items:[
          { id:'it', tex:'x_{n+1}=g(x_n)', label:'converges near the root if $|g\'(x)| \\lt 1$', src:'memorise' } ]},
        { id:'g2', col:2, row:1, title:'Newton–Raphson', items:[
          { id:'nr', tex:'x_{n+1}=x_n-\\frac{f(x_n)}{f\'(x_n)}', label:'', src:'booklet' } ]},
        { id:'g3', col:3, row:1, title:'Trapezium rule', items:[
          { id:'tr', tex:'\\int_a^b y\\,\\text{d}x\\approx\\tfrac12h\\{(y_0+y_n)+2(y_1+\\cdots+y_{n-1})\\}', label:'$h = \\frac{b-a}{n}$', src:'booklet' } ]},
      ],
      links:[],
      note:'Trapezium rule: <b>overestimates</b> where the curve is convex (bends upward), <b>underestimates</b> where concave. More strips → better estimate.'
    },
    graphs:[
      { title:'Newton–Raphson on $x^3 - 2x - 5 = 0$', plot:{ w:340, h:260, x:[1.5,3.3], y:[-4,18], xLabel:'$x$', yLabel:'$y$',
          curves:[{ f, color:'acc' }, { f:x=>f(x0)+df(x0)*(x-x0), from:x1-0.1, to:3.15, color:'pos', dash:true }],
          vlines:[{x:x0,to:f(x0)}],
          points:[{x:x0,y:f(x0),label:'$x_0 = 3$',dx:-0.22,dy:1}, {x:x1,y:0,label:'$x_1 \\approx 2.36$',dx:0,dy:-1.5}, {x:2.0946,y:0,r:3,color:'neg',label:'root 2.0946',dx:-0.15,dy:1.4}] },
        cap:'$x_1 = 3 - \\frac{16}{25} = 2.36$, then $2.1272$, $2.0951$, $2.0946$… Fast when it works; fails if a tangent is nearly flat.' },
      { title:'Iteration $x_{n+1} = \\sqrt[3]{2x_n + 5}$ (staircase)', plot:{ w:340, h:260, x:[0.5,2.6], y:[0.5,2.6], xLabel:'$x$', yLabel:'$y$',
          curves:[{ f:x=>x, color:'soft', dash:true, label:'$y = x$', labelAt:2.4, labelY:2.25 },{ f:x=>Math.cbrt(2*x+5), color:'acc', label:'$y = g(x)$', labelAt:0.9, labelY:2.1 }],
          segs: cob, points:[{x:1,y:1,label:'$x_0$',dx:0.1,dy:-0.12}] },
        cap:'$g\'(x)$ is small near the root (about 0.15), so the staircase closes in on 2.0946 quickly.' },
    ]
  });
})();
