/* Maths · Pure · Trigonometry */
(function(){
  const P = Math.PI;
  Atlas.register('maths/trigonometry', {
    intro:'Trig in three layers. <b>Triangles</b>: sine rule, cosine rule, area. <b>Graphs and equations</b>: sin, cos, tan are periodic, so equations have many solutions — use the graph (or CAST) to find them all in the range. <b>Identities</b>: rewrite expressions into something you can solve or integrate; the $R\\cos(\\theta - \\alpha)$ form turns a sum of sin and cos into one wave.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'tri', col:1, row:1, cls:'soft', t:'Triangles', x:'sine rule · cosine rule · $\\tfrac12ab\\sin C$' },
        { id:'rad', col:2, row:1, cls:'soft', t:'Radians', x:'$\\pi$ rad = 180° · arc $r\\theta$ · sector $\\tfrac12r^2\\theta$' },
        { id:'gr', col:3, row:1, cls:'soft', t:'Graphs', x:'sin, cos, tan, sec, cosec, cot, and inverses' },
        { id:'eq', col:3, row:2, t:'Equations', x:'principal value, then use symmetry' },
        { id:'id', col:2, row:2, cls:'core', t:'Identities', x:'$\\sin^2 + \\cos^2 = 1$ · compound and double angles' },
        { id:'R', col:2, row:3, t:'$R\\cos(\\theta \\pm \\alpha)$', x:'one wave from two · max/min' },
        { id:'small', col:1, row:2, t:'Small angles', x:'$\\sin\\theta \\approx \\theta$ etc. (radians)' },
      ],
      links:[ { from:'rad', to:'small', label:'' }, { from:'rad', to:'gr', label:'' }, { from:'gr', to:'eq', label:'' }, { from:'id', to:'eq', label:'' }, { from:'id', to:'R', label:'', strong:true } ]
    },
    formulas:{ cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'Triangles', items:[
          { id:'sr', tex:'\\frac{a}{\\sin A}=\\frac{b}{\\sin B}=\\frac{c}{\\sin C}', label:'watch for the ambiguous case', src:'memorise' },
          { id:'cr', tex:'a^2=b^2+c^2-2bc\\cos A', label:'', src:'memorise' },
          { id:'ar', tex:'\\text{area}=\\tfrac12ab\\sin C', label:'', src:'memorise' } ]},
        { id:'g2', col:2, row:1, title:'Identities', items:[
          { id:'p', tex:'\\sin^2\\theta+\\cos^2\\theta=1,\\ \\ \\tan\\theta=\\frac{\\sin\\theta}{\\cos\\theta}', label:'', src:'memorise' },
          { id:'p2', tex:'1+\\tan^2\\theta=\\sec^2\\theta,\\ \\ 1+\\cot^2\\theta=\\text{cosec}^2\\theta', label:'divide the first by $\\cos^2$ or $\\sin^2$', src:'derived' },
          { id:'cmp', tex:'\\sin(A\\pm B),\\ \\cos(A\\pm B),\\ \\tan(A\\pm B)', label:'compound angles', src:'booklet', display:false },
          { id:'dbl', tex:'\\sin2A=2\\sin A\\cos A,\\ \\cos2A=\\cos^2A-\\sin^2A=2\\cos^2A-1=1-2\\sin^2A', label:'put $B = A$', src:'derived' } ]},
        { id:'g3', col:3, row:1, title:'Radians and small angles', items:[
          { id:'arc', tex:'s=r\\theta,\\ \\ A=\\tfrac12r^2\\theta', label:'', src:'memorise' },
          { id:'sm', tex:'\\sin\\theta\\approx\\theta,\\ \\cos\\theta\\approx1-\\tfrac12\\theta^2,\\ \\tan\\theta\\approx\\theta', label:'', src:'booklet' } ]},
        { id:'g4', col:3, row:2, title:'Harmonic form', items:[
          { id:'R', tex:'a\\cos\\theta+b\\sin\\theta=R\\cos(\\theta-\\alpha)', label:'$R = \\sqrt{a^2+b^2}$, $\\tan\\alpha = \\frac ba$', src:'derived' } ]},
      ],
      links:[ { from:'p', to:'p2', label:'' }, { from:'cmp', to:'dbl', label:'', strong:true }, { from:'cmp', to:'R', label:'expand $R\\cos(\\theta - \\alpha)$' } ],
      note:'Exact values to know: $\\sin30° = \\tfrac12$, $\\sin45° = \\tfrac{\\sqrt2}2$, $\\sin60° = \\tfrac{\\sqrt3}2$, $\\tan45° = 1$, $\\tan60° = \\sqrt3$, $\\tan30° = \\tfrac{1}{\\sqrt3}$.'
    },
    graphs:[
      { title:'$\\sin x$, $\\cos x$, $\\tan x$ on $[0, 2\\pi]$', wide:true, plot:{ w:640, h:260, x:[-0.2,6.6], y:[-2.6,2.6], xLabel:'$x$', yLabel:'$y$',
          curves:[ { f:Math.sin, color:'pos', label:'$\\sin x$', labelAt:1.57, labelY:1.25 }, { f:Math.cos, color:'neg', label:'$\\cos x$', labelAt:0.35, labelY:1.25 },
                   { f:Math.tan, from:0, to:1.4, color:'acc', label:'$\\tan x$', labelAt:1.2, labelY:2.4 }, { f:Math.tan, from:1.74, to:4.54, color:'acc' }, { f:Math.tan, from:4.88, to:2*P, color:'acc' } ],
          vlines:[{x:P/2},{x:3*P/2}],
          ticks:{ x:[{v:P/2,label:'$\\pi/2$'},{v:P,label:'$\\pi$'},{v:3*P/2,label:'$3\\pi/2$'},{v:2*P,label:'$2\\pi$'}] } },
        cap:'sin and cos have period $2\\pi$; tan has period $\\pi$ with asymptotes at $\\tfrac\\pi2 + k\\pi$. If $\\sin x = k$, the other solution in $[0, 2\\pi]$ is $\\pi - x$; for cos it’s $2\\pi - x$; for tan it’s $x + \\pi$.' },
      { title:'$3\\cos\\theta + 4\\sin\\theta = 5\\cos(\\theta - 0.927)$', wide:true, plot:{ w:640, h:220, x:[-0.2,6.6], y:[-5.6,5.6], xLabel:'$\\theta$', yLabel:'',
          curves:[ { f:t=>3*Math.cos(t), color:'soft', dash:true, label:'$3\\cos\\theta$', labelAt:6.0, labelY:3.6 }, { f:t=>4*Math.sin(t), color:'soft', dash:true, label:'$4\\sin\\theta$', labelAt:1.6, labelY:4.4 },
                   { f:t=>3*Math.cos(t)+4*Math.sin(t), color:'acc', width:2.4 } ],
          points:[{x:0.927,y:5,label:'max 5 at $\\theta = \\alpha$',dx:1.3,dy:0.3}] },
        cap:'$R = \\sqrt{3^2 + 4^2} = 5$, $\\tan\\alpha = \\tfrac43$, $\\alpha \\approx 0.927$. Max 5 when $\\theta = \\alpha$, min −5 when $\\theta = \\alpha + \\pi$.' },
    ],
    examples:[
{ title:'Trig equation using an identity', marks:5, source:'In the style of OCR MEI H640',
        q:`<p><b>In this question you must show detailed reasoning.</b> Solve $2\\cos^2x + 3\\sin x = 3$ for $0^\\circ \\le x \\le 360^\\circ$.</p>`,
        a:`<p>Use $\\cos^2x = 1 - \\sin^2x$: $2 - 2\\sin^2x + 3\\sin x = 3 \\Rightarrow 2\\sin^2x - 3\\sin x + 1 = 0$.</p>
        <p>$(2\\sin x - 1)(\\sin x - 1) = 0 \\Rightarrow \\sin x = \\tfrac12$ or $\\sin x = 1$.</p>
        <p>$\\sin x = \\tfrac12$: $x = 30^\\circ, 150^\\circ$. $\\sin x = 1$: $x = 90^\\circ$.</p>`,
        tip:'Get everything in one trig function, then it’s a quadratic. Use the sine graph to find every solution in the range.' },
      { title:'The R form', marks:5, source:'In the style of OCR MEI H640',
        q:`<p>(a) Express $3\\sin x + 4\\cos x$ in the form $R\\sin(x + \\alpha)$, with $R > 0$ and $0 < \\alpha < 90^\\circ$. [3] (b) Hence state the maximum value and the smallest positive $x$ at which it occurs. [2]</p>`,
        a:`<p><b>(a)</b> $R\\sin(x+\\alpha) = R\\sin x\\cos\\alpha + R\\cos x\\sin\\alpha$. So $R\\cos\\alpha = 3$, $R\\sin\\alpha = 4$.</p>
        <p>$R = \\sqrt{3^2 + 4^2} = 5$; $\\tan\\alpha = \\tfrac43 \\Rightarrow \\alpha = 53.1^\\circ$. So $5\\sin(x + 53.1^\\circ)$.</p>
        <p><b>(b)</b> Max $= 5$ when $x + 53.1^\\circ = 90^\\circ$, i.e. $x = 36.9^\\circ$.</p>`,
        tip:'Expand with the compound-angle formula and match coefficients — don’t try to remember which way round $\\tan\\alpha$ goes.' },
      { title:'Small-angle approximation', marks:3, source:'In the style of OCR MEI H640',
        q:`<p>Show that, for small $\\theta$ (in radians), $\\dfrac{1 - \\cos 2\\theta}{\\theta\\tan\\theta} \\approx 2$.</p>`,
        a:`<p>$\\cos 2\\theta \\approx 1 - \\tfrac12(2\\theta)^2 = 1 - 2\\theta^2$, so $1 - \\cos2\\theta \\approx 2\\theta^2$. And $\\theta\\tan\\theta \\approx \\theta^2$.</p>
        <p>So the expression $\\approx \\dfrac{2\\theta^2}{\\theta^2} = 2$ ✓</p>`,
        tip:'Replace the whole angle: $\\cos 2\\theta \\approx 1 - \\tfrac12(2\\theta)^2$, not $1 - 2\\cdot\\tfrac12\\theta^2$.' },
{ title:'Proving an identity with double angles', marks:4, source:'In the style of OCR MEI H640',
        q:`<p>Prove that $\\dfrac{\\sin 2x}{1 + \\cos 2x} \\equiv \\tan x$.</p>`,
        a:`<p>Start from the left-hand side. Use $\\sin 2x = 2\\sin x\\cos x$ and $\\cos 2x = 2\\cos^2 x - 1$, so $1 + \\cos 2x = 2\\cos^2 x$.</p>
        <p>$\\dfrac{\\sin 2x}{1 + \\cos 2x} = \\dfrac{2\\sin x\\cos x}{2\\cos^2 x} = \\dfrac{\\sin x}{\\cos x} = \\tan x$, as required.</p>`,
        tip:'Choose the version of $\\cos 2x$ that cancels the 1. Work on one side only, and finish by writing the other side.' }
    ], // end examples
  });
})();
