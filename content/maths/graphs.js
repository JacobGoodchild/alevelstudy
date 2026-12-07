/* Maths · Pure · Graphs and transformations */
(function(){
  const f = x => Math.sin(x);
  Atlas.register('maths/graphs', {
    intro:'Know the shapes of the standard graphs, then move them. Changes <b>outside</b> the function act on $y$ and do what you’d expect. Changes <b>inside</b> act on $x$ and do the <b>opposite</b>: $f(x + 2)$ moves left, $f(2x)$ squashes by a half.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'std', col:2, row:1, cls:'core', t:'Standard graphs', x:'polynomials · $1/x$, $1/x^2$ · $e^x$, $\\ln x$ · trig · modulus' },
        { id:'out', col:1, row:2, cls:'soft', t:'Outside: acts on $y$', x:'$f(x) + a$ up · $af(x)$ stretch ↕ · $-f(x)$ reflect in $x$-axis' },
        { id:'in', col:3, row:2, cls:'soft', t:'Inside: acts on $x$ (opposite)', x:'$f(x + a)$ left · $f(ax)$ stretch ↔ by $\\tfrac1a$ · $f(-x)$ reflect in $y$-axis' },
        { id:'comb', col:2, row:3, t:'Combinations', x:'order can matter: e.g. $2f(x) + 1$ — stretch then shift' },
        { id:'feat', col:1, row:3, t:'Features', x:'roots, intercepts, asymptotes, turning points' },
        { id:'prop', col:3, row:3, t:'Proportion', x:'$y \\propto x$ straight line through $O$ · $y \\propto 1/x$' },
      ],
      links:[ { from:'std', to:'out', label:'' }, { from:'std', to:'in', label:'' }, { from:'out', to:'comb', label:'' }, { from:'in', to:'comb', label:'' }, { from:'std', to:'feat', label:'' }, { from:'std', to:'prop', label:'' } ]
    },
    formulas:{ cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'Translations', items:[
          { id:'t1', tex:'y=f(x)+a:\\ \\begin{pmatrix}0\\\\a\\end{pmatrix}', label:'', src:'memorise' },
          { id:'t2', tex:'y=f(x-a):\\ \\begin{pmatrix}a\\\\0\\end{pmatrix}', label:'note the minus', src:'memorise' } ]},
        { id:'g2', col:2, row:1, title:'Stretches', items:[
          { id:'s1', tex:'y=af(x):\\ \\text{s.f. } a \\text{ parallel to the } y\\text{-axis}', label:'', src:'memorise' },
          { id:'s2', tex:'y=f(ax):\\ \\text{s.f. } \\tfrac1a \\text{ parallel to the } x\\text{-axis}', label:'', src:'memorise' } ]},
        { id:'g3', col:3, row:1, title:'Reflections', items:[
          { id:'r1', tex:'y=-f(x):\\ \\text{in the } x\\text{-axis}', label:'', src:'memorise' },
          { id:'r2', tex:'y=f(-x):\\ \\text{in the } y\\text{-axis}', label:'', src:'memorise' } ]},
      ],
      links:[],
      note:'Exam wording: “translation by vector $\\binom{a}{b}$”, “stretch, scale factor $k$, parallel to the $x$-axis”, “reflection in the $y$-axis”. Use these exact phrases.'
    },
    graphs:[
      { title:'$y = \\sin x$ moved', wide:true, plot:{ w:640, h:240, x:[-1,7], y:[-2.3,2.6], xLabel:'$x$', yLabel:'$y$',
          curves:[ { f, color:'ink', width:2.6, label:'$\\sin x$', labelAt:1.57, labelY:1.2 },
                   { f:x=>f(x)+1, color:'pos', label:'$\\sin x + 1$', labelAt:1.0, labelY:2.25 },
                   { f:x=>f(x-1), color:'neg', label:'$\\sin(x - 1)$', labelAt:3.8, labelY:0.9 },
                   { f:x=>2*f(x), color:'purple', dash:true, label:'$2\\sin x$', labelAt:4.7, labelY:-2.15 },
                   { f:x=>f(2*x), color:'warn', label:'$\\sin 2x$', labelAt:5.5, labelY:1.15 } ] },
        cap:'$+1$ outside: up 1. $-1$ inside: <b>right</b> 1. $\\times2$ outside: twice as tall. $\\times2$ inside: half as wide (period $\\pi$).' },
      { title:'Reciprocal graphs', plot:{ w:320, h:240, x:[-4,4], y:[-4,4], xLabel:'$x$', yLabel:'$y$',
          curves:[ { f:x=>1/x, from:0.25, to:4, color:'acc', label:'$\\tfrac1x$', labelAt:0.8, labelY:2.6 }, { f:x=>1/x, from:-4, to:-0.25, color:'acc' },
                   { f:x=>1/(x*x), from:0.5, to:4, color:'pos', label:'$\\tfrac1{x^2}$', labelAt:2.3, labelY:0.9 }, { f:x=>1/(x*x), from:-4, to:-0.5, color:'pos' } ] },
        cap:'Both have asymptotes $x = 0$ and $y = 0$. $1/x^2$ is always positive.' },
      { title:'Proportion', plot:{ w:320, h:240, x:[0,4], y:[0,4], xLabel:'$x$', yLabel:'$y$',
          curves:[ { f:x=>0.8*x, color:'acc', label:'$y = kx$', labelAt:3.3, labelY:2.3 }, { f:x=>1.5/x, from:0.38, to:4, color:'pos', label:'$y = \\tfrac kx$', labelAt:0.9, labelY:3.0 } ] },
        cap:'Direct proportion: straight line through the origin. Inverse proportion: $xy$ = constant.' },
    ],
    examples:[
{ title:'Describing transformations', marks:4, source:'In the style of OCR MEI H640 SAM Q2',
        q:`<p>Describe a sequence of two transformations that maps the curve $y = x^3$ onto $y = 2(x - 1)^3$.</p>`,
        a:`<p>A <b>translation</b> by vector $\\begin{pmatrix}1\\\\0\\end{pmatrix}$ (gives $y = (x-1)^3$), then a <b>stretch</b> parallel to the $y$-axis, scale factor 2.</p>`,
        tip:'Full marks need the exact name (translation / stretch), the vector, and the direction and scale factor of the stretch.' },
      { title:'Modulus equation', marks:4, source:'In the style of OCR MEI H640',
        q:`<p>Solve $|2x - 3| = x + 1$.</p>`,
        a:`<p>Either $2x - 3 = x + 1 \\Rightarrow x = 4$, or $2x - 3 = -(x + 1) \\Rightarrow 3x = 2 \\Rightarrow x = \\tfrac23$.</p>
        <p>Check both make $x + 1 \\ge 0$: yes. So $x = 4$ or $x = \\tfrac23$.</p>`,
        tip:'Sketch $y = |2x - 3|$ (a V with vertex at $x = 1.5$) and the line — you can see there are two crossings, and spot any false roots.' },
{ title:'Sketching a cubic and its transformations', marks:5, source:'In the style of OCR MEI H640 Paper 1',
        q:`<p>$f(x) = (x + 1)(x - 2)^2$.</p>
        <p>(a) Sketch $y = f(x)$, showing where it meets the axes. [3]</p>
        <p>(b) Write down the roots of $f(x - 3) = 0$ and of $f(2x) = 0$. [2]</p>`,
        a:`<p><b>(a)</b> Positive $x^3$ coefficient, so it rises from bottom left to top right. It <b>crosses</b> the $x$-axis at $x = -1$ and <b>touches</b> it at $x = 2$ (repeated root). $y$-intercept: $f(0) = (1)(4) = 4$, so $(0, 4)$.</p>
        <p><b>(b)</b> $f(x - 3)$ is a translation 3 to the right: roots $x = 2$ and $x = 5$.</p>
        <p>$f(2x)$ is a stretch with scale factor $\\tfrac12$ parallel to the $x$-axis: roots $x = -\\tfrac12$ and $x = 1$.</p>`,
        tip:'A squared factor means the curve touches the axis there instead of crossing it. Mark the $y$-intercept: it is an easy mark.' }
    ], // end examples
  });
})();
