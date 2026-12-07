/* Further Maths · Y420 Core Pure · Algebra: roots of polynomials */
(function(){
  Atlas.register('further-maths/algebra-roots', {
    intro:'Multiply out $a(x-\\alpha)(x-\\beta)(x-\\gamma)$ and compare with $ax^3 + bx^2 + cx + d$: the coefficients <b>are</b> sums and products of the roots. That lets you work with the roots without finding them, and build new equations whose roots are related to the old ones.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'fac', col:2, row:1, cls:'core', t:'Factor form', x:'$a(x-\\alpha)(x-\\beta)(x-\\gamma)\\ldots$' },
        { id:'coef', col:1, row:2, cls:'soft', t:'Compare coefficients', x:'sums & products of roots' },
        { id:'sym', col:2, row:2, cls:'soft', t:'Symmetric functions', x:'e.g. $\\alpha^2+\\beta^2+\\gamma^2$ from the basic sums' },
        { id:'new', col:3, row:2, cls:'soft', t:'Transformed roots', x:'roots $2\\alpha$, $\\alpha + 1$, $1/\\alpha$…' },
        { id:'sub', col:3, row:3, t:'Substitution method', x:'roots $w = f(\\alpha)$: put $x = f^{-1}(w)$ into the equation' },
        { id:'cx', col:1, row:3, t:'Complex roots', x:'real coefficients ⇒ conjugate pairs' },
      ],
      links:[
        { from:'fac', to:'coef', label:'expand' }, { from:'coef', to:'sym', label:'', strong:true }, { from:'sym', to:'new', label:'' },
        { from:'new', to:'sub', label:'quicker' }, { from:'fac', to:'cx', label:'' },
      ]
    },
    formulas:{ cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'Quadratic $ax^2+bx+c$', items:[
          { id:'q', tex:'\\alpha+\\beta=-\\frac ba,\\quad \\alpha\\beta=\\frac ca', label:'', src:'memorise' } ]},
        { id:'g2', col:2, row:1, title:'Cubic $ax^3+bx^2+cx+d$', items:[
          { id:'c', tex:'\\sum\\alpha=-\\frac ba,\\ \\ \\sum\\alpha\\beta=\\frac ca,\\ \\ \\alpha\\beta\\gamma=-\\frac da', label:'', src:'memorise' } ]},
        { id:'g3', col:3, row:1, title:'Quartic $ax^4+bx^3+cx^2+dx+e$', items:[
          { id:'qu', tex:'\\sum\\alpha=-\\frac ba,\\ \\sum\\alpha\\beta=\\frac ca,\\ \\sum\\alpha\\beta\\gamma=-\\frac da,\\ \\alpha\\beta\\gamma\\delta=\\frac ea', label:'signs alternate −, +, −, +', src:'memorise' } ]},
        { id:'g4', col:2, row:2, title:'Useful identities', items:[
          { id:'sq', tex:'\\sum\\alpha^2=\\left(\\sum\\alpha\\right)^2-2\\sum\\alpha\\beta', label:'', src:'derived' },
          { id:'rec', tex:'\\sum\\frac1\\alpha=\\frac{\\sum\\alpha\\beta}{\\alpha\\beta\\gamma}', label:'(cubic)', src:'derived' } ]},
      ],
      links:[ { from:'q', to:'c', label:'' }, { from:'c', to:'qu', label:'' }, { from:'c', to:'sq', label:'' } ],
      note:'<b>Substitution example:</b> roots of $x^3 - 2x^2 - 5x + 6 = 0$ are $\\alpha,\\beta,\\gamma$. For roots $2\\alpha, 2\\beta, 2\\gamma$, put $x = w/2$: $\\tfrac{w^3}{8} - \\tfrac{2w^2}{4} - \\tfrac{5w}{2} + 6 = 0$, i.e. $w^3 - 4w^2 - 20w + 48 = 0$.'
    },
    graphs:[
      { title:'$y = x^3 - 2x^2 - 5x + 6 = (x-1)(x+2)(x-3)$', plot:{ w:340, h:260, x:[-3,4], y:[-10,10], xLabel:'$x$', yLabel:'$y$',
          curves:[{ f:x=>x*x*x-2*x*x-5*x+6, color:'acc' }],
          points:[{x:-2,y:0,label:'$-2$',dx:-0.15,dy:-1.6},{x:1,y:0,label:'$1$',dx:0.2,dy:-1.6},{x:3,y:0,label:'$3$',dx:0.2,dy:-1.6},{x:0,y:6,label:'$6$',dx:0.3,dy:0.6}] },
        cap:'Check: $\\sum\\alpha = -2+1+3 = 2 = -\\tfrac{-2}{1}$ ✓; $\\sum\\alpha\\beta = -2 - 6 + 3 = -5$ ✓; $\\alpha\\beta\\gamma = -6 = -\\tfrac{6}{1}$ ✓.' },
    ],
    extras:[
      { title:'Watch out', html:`<div class="cards2">
        <div class="mini"><h3>Divide by $a$</h3><p>Every relation has $a$ on the bottom — easy to forget when $a \\ne 1$.</p></div>
        <div class="mini"><h3>Complex roots</h3><p>For a real cubic with root $2 + \\text{i}$, $2 - \\text{i}$ is also a root; use $\\sum\\alpha$ or the product to find the third.</p></div>
      </div>` }
    ]
  });
})();
