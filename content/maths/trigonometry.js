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
    ]
  });
})();
