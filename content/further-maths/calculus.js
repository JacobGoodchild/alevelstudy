/* Further Maths · Y420 Core Pure · Calculus */
(function(){
  Atlas.register('further-maths/calculus', {
    intro:'More integration tools. <b>Volumes of revolution</b> stack up thin discs ($\\pi y^2\\,\\text{d}x$). <b>Improper integrals</b> go to infinity (or through a blow-up) and you take a limit. The <b>mean value</b> is the height of the rectangle with the same area. And the <b>inverse trig</b> functions turn up as the integrals of $1/\\sqrt{a^2-x^2}$ and $1/(a^2+x^2)$.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'int', col:2, row:1, cls:'core', t:'Integration', x:'area under a curve' },
        { id:'vol', col:1, row:2, cls:'soft', t:'Volume of revolution', x:'sum of discs: $\\pi\\int y^2\\,\\text{d}x$' },
        { id:'mean', col:2, row:2, cls:'soft', t:'Mean value', x:'$\\frac{1}{b-a}\\int_a^b f(x)\\,\\text{d}x$' },
        { id:'imp', col:3, row:2, cls:'soft', t:'Improper integrals', x:'infinite limit, or integrand undefined → take a limit' },
        { id:'pf', col:1, row:3, t:'Partial fractions', x:'including $\\frac{A x+B}{x^2+c}$ terms' },
        { id:'inv', col:2, row:3, t:'Inverse trig', x:'$\\arcsin$, $\\arccos$, $\\arctan$: derivatives and integrals' },
        { id:'hyp', col:3, row:3, t:'Hyperbolic integrals', x:'see the hyperbolic page' },
      ],
      links:[
        { from:'int', to:'vol', label:'' }, { from:'int', to:'mean', label:'' }, { from:'int', to:'imp', label:'' },
        { from:'int', to:'pf', label:'', bend:-25 }, { from:'pf', to:'inv', label:'$\\frac{1}{x^2+a^2}$ term', strong:true }, { from:'inv', to:'hyp', label:'similar forms' },
      ]
    },
    formulas:{ cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'Volumes', items:[
          { id:'vx', tex:'V=\\pi\\int_a^b y^2\\,\\text{d}x', label:'about the $x$-axis', src:'memorise' },
          { id:'vy', tex:'V=\\pi\\int_c^d x^2\\,\\text{d}y', label:'about the $y$-axis', src:'memorise' } ]},
        { id:'g2', col:2, row:1, title:'Mean value', items:[
          { id:'mv', tex:'\\bar f=\\frac{1}{b-a}\\int_a^b f(x)\\,\\text{d}x', label:'', src:'booklet' } ]},
        { id:'g3', col:3, row:1, title:'Improper', items:[
          { id:'im', tex:'\\int_a^\\infty f(x)\\,\\text{d}x=\\lim_{t\\to\\infty}\\int_a^t f(x)\\,\\text{d}x', label:'exists only if the limit is finite', src:'memorise' } ]},
        { id:'g4', col:1, row:2, title:'Inverse trig derivatives', items:[
          { id:'das', tex:'\\frac{\\text{d}}{\\text{d}x}\\arcsin x=\\frac{1}{\\sqrt{1-x^2}}', label:'', src:'booklet' },
          { id:'dac', tex:'\\frac{\\text{d}}{\\text{d}x}\\arccos x=-\\frac{1}{\\sqrt{1-x^2}}', label:'', src:'booklet' },
          { id:'dat', tex:'\\frac{\\text{d}}{\\text{d}x}\\arctan x=\\frac{1}{1+x^2}', label:'', src:'booklet' } ]},
        { id:'g5', col:2, row:2, title:'Standard integrals', items:[
          { id:'ias', tex:'\\int\\frac{1}{\\sqrt{a^2-x^2}}\\,\\text{d}x=\\arcsin\\frac xa+c', label:'$|x| \\lt a$', src:'booklet' },
          { id:'iat', tex:'\\int\\frac{1}{a^2+x^2}\\,\\text{d}x=\\frac1a\\arctan\\frac xa+c', label:'', src:'booklet' } ]},
      ],
      links:[ { from:'das', to:'ias', label:'reverse', strong:true }, { from:'dat', to:'iat', label:'reverse' } ],
      note:'<b>Example improper integral:</b> $\\int_1^\\infty x^{-2}\\,\\text{d}x = \\lim_{t\\to\\infty}\\left[1 - \\tfrac1t\\right] = 1$ (converges). But $\\int_1^\\infty x^{-1}\\,\\text{d}x = \\lim \\ln t$ — no limit, so it diverges.'
    },
    graphs:[
      { title:'Inverse trig functions', plot:{ w:340, h:260, x:[-3,3], y:[-1.8,3.4], xLabel:'$x$', yLabel:'$y$',
          curves:[ { f:Math.asin, from:-1, to:1, color:'pos', label:'$\\arcsin$', labelAt:0.9, labelY:1.85 },
                   { f:Math.acos, from:-1, to:1, color:'neg', label:'$\\arccos$', labelAt:-1.8, labelY:2.5 },
                   { f:Math.atan, color:'acc', label:'$\\arctan$', labelAt:2.3, labelY:0.75 } ],
          hlines:[{y:Math.PI/2,label:'$\\tfrac\\pi2$',labelX:-2.7,cls:'small'},{y:-Math.PI/2,label:'$-\\tfrac\\pi2$',labelX:-2.7,cls:'small'},{y:Math.PI,label:'$\\pi$',labelX:-2.7,cls:'small'}] },
        cap:'Ranges: $\\arcsin x \\in [-\\tfrac\\pi2, \\tfrac\\pi2]$, $\\arccos x \\in [0, \\pi]$, $\\arctan x \\in (-\\tfrac\\pi2, \\tfrac\\pi2)$. Domains: $[-1, 1]$ for the first two, all reals for arctan.' },
      { title:'Mean value of $\\sin x$ on $[0, \\pi]$', plot:{ w:340, h:260, x:[-0.3,3.6], y:[-0.2,1.25], xLabel:'$x$', yLabel:'$y$',
          shades:[{ f:Math.sin, from:0, to:Math.PI, color:'acc', opacity:0.18 }],
          curves:[{ f:Math.sin, from:0, to:Math.PI, color:'acc' }],
          hlines:[{y:2/Math.PI, from:0, to:Math.PI, color:'pos', solid:true, label:'$\\tfrac{2}{\\pi}\\approx 0.637$', labelX:3.3, cls:'small'}],
          ticks:{ x:[{v:Math.PI,label:'$\\pi$'}] } },
        cap:'Area $= \\int_0^\\pi \\sin x\\,\\text{d}x = 2$. Mean value $= 2/\\pi$: a rectangle that high over $[0, \\pi]$ has the same area.' },
    ],
    extras:[
      { title:'Partial fractions for integration', html:`<div class="cards2">
        <div class="mini"><h3>Irreducible quadratic factor</h3><p>$$\\frac{f(x)}{(x+a)(x^2+b)} = \\frac{A}{x+a} + \\frac{Bx + C}{x^2+b}$$ ($b > 0$). Then $\\dfrac{Bx}{x^2+b}$ integrates to a log and $\\dfrac{C}{x^2+b}$ to an arctan.</p></div>
        <div class="mini"><h3>Volume about the $y$-axis</h3><p>Rearrange to get $x^2$ in terms of $y$, and use $y$-limits.</p></div>
      </div>` }
    ],
    examples:[
{ title:'Volume of revolution', marks:4, source:'In the style of OCR MEI Further Maths Y420',
        q:`<p>The region between $y = \\sqrt x$, the $x$-axis and $x = 4$ is rotated through $2\\pi$ about the $x$-axis. Find the exact volume.</p>`,
        a:`<p>$V = \\pi\\displaystyle\\int_0^4 y^2\\,dx = \\pi\\int_0^4 x\\,dx = \\pi\\left[\\tfrac{x^2}{2}\\right]_0^4 = 8\\pi$.</p>`,
        tip:'Rotate about the $y$-axis → $\\pi\\int x^2\\,dy$ instead.' },
      { title:'Inverse trig integrals', marks:5, source:'In the style of OCR MEI Further Maths Y420 (2023 Q15)',
        q:`<p><b>In this question you must show detailed reasoning.</b> Find the exact values of (a) $\\displaystyle\\int_0^{3/2}\\frac{dx}{\\sqrt{9 - x^2}}$ (b) $\\displaystyle\\int_0^2\\frac{dx}{x^2+4}$.</p>`,
        a:`<p><b>(a)</b> $\\left[\\arcsin\\tfrac x3\\right]_0^{3/2} = \\arcsin\\tfrac12 = \\dfrac\\pi6$.</p>
        <p><b>(b)</b> $\\left[\\tfrac12\\arctan\\tfrac x2\\right]_0^2 = \\tfrac12\\cdot\\tfrac\\pi4 = \\dfrac\\pi8$.</p>`,
        tip:'Both standard forms are in the formula book: $\\int\\frac{1}{\\sqrt{a^2 - x^2}} = \\arcsin\\frac xa$, $\\int\\frac1{a^2 + x^2} = \\frac1a\\arctan\\frac xa$.' },
      { title:'Maclaurin series', marks:4, source:'In the style of OCR MEI Further Maths Y420 (2023 Q4)',
        q:`<p>Using standard series, find the series for $e^x\\ln(1 + x)$ up to the term in $x^3$.</p>`,
        a:`<p>$\\left(1 + x + \\tfrac{x^2}2 + \\dots\\right)\\left(x - \\tfrac{x^2}2 + \\tfrac{x^3}3 - \\dots\\right)$</p>
        <p>$= x + \\left(-\\tfrac12 + 1\\right)x^2 + \\left(\\tfrac13 - \\tfrac12 + \\tfrac12\\right)x^3 + \\dots = x + \\tfrac12x^2 + \\tfrac13x^3 + \\dots$</p>`,
        tip:'Collect each power carefully — list every pair of terms whose powers add to 3.' }
    ], // end examples
  });
})();
