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
    ],
    examples:[
{ title:'Symmetric functions of roots', marks:6, source:'In the style of OCR MEI Further Maths Y420 Core Pure',
        q:`<p>The cubic $2x^3 - 3x^2 + 5x - 1 = 0$ has roots $\\alpha, \\beta, \\gamma$. (a) Find $\\alpha^2 + \\beta^2 + \\gamma^2$ and explain what it tells you about the roots. [3] (b) Find a cubic with integer coefficients whose roots are $2\\alpha, 2\\beta, 2\\gamma$. [3]</p>`,
        a:`<p><b>(a)</b> $\\sum\\alpha = \\tfrac32$, $\\sum\\alpha\\beta = \\tfrac52$. $\\sum\\alpha^2 = (\\sum\\alpha)^2 - 2\\sum\\alpha\\beta = \\tfrac94 - 5 = -\\tfrac{11}4$.</p>
        <p>A sum of squares of real numbers can’t be negative, so the roots are <b>not all real</b> (one real root and a complex-conjugate pair).</p>
        <p><b>(b)</b> Substitute $x = \\tfrac u2$: $2\\cdot\\tfrac{u^3}8 - 3\\cdot\\tfrac{u^2}4 + \\tfrac{5u}2 - 1 = 0$. Multiply by 4: $u^3 - 3u^2 + 10u - 4 = 0$.</p>`,
        tip:'Substitution ($x = u/2$) is quicker and safer than finding all three new symmetric functions.' },
      { title:'Roots in a given pattern', marks:6, source:'In the style of OCR MEI Further Maths Y420 (2023 Q10)',
        q:`<p>The equation $x^3 - 9x^2 + 23x + c = 0$ has roots $\\alpha - d,\\ \\alpha,\\ \\alpha + d$ (an arithmetic progression). Find the roots and $c$.</p>`,
        a:`<p>Sum: $3\\alpha = 9 \\Rightarrow \\alpha = 3$.</p>
        <p>Pairs: $(3-d)3 + (3-d)(3+d) + 3(3+d) = 23 \\Rightarrow 9 - 3d + 9 - d^2 + 9 + 3d = 23 \\Rightarrow d^2 = 4$, $d = 2$.</p>
        <p>Roots 1, 3, 5. Product $= 15 = -c \\Rightarrow c = -15$.</p>`,
        tip:'For $ax^3 + bx^2 + cx + d$: $\\sum\\alpha = -b/a$, $\\sum\\alpha\\beta = c/a$, $\\alpha\\beta\\gamma = -d/a$. Watch the alternating signs.' },
{ title:'Transforming the roots', marks:4, source:'In the style of OCR MEI Further Maths Y420',
        q:`<p>The cubic $x^3 - 2x^2 + 3x - 5 = 0$ has roots $\\alpha$, $\\beta$, $\\gamma$. Find a cubic equation with integer coefficients whose roots are $2\\alpha + 1$, $2\\beta + 1$, $2\\gamma + 1$.</p>`,
        a:`<p>Let $y = 2x + 1$, so $x = \\dfrac{y - 1}{2}$. Substitute:</p>
        <p>$\\left(\\dfrac{y-1}{2}\\right)^3 - 2\\left(\\dfrac{y-1}{2}\\right)^2 + 3\\left(\\dfrac{y-1}{2}\\right) - 5 = 0$.</p>
        <p>Multiply by 8: $(y - 1)^3 - 4(y - 1)^2 + 12(y - 1) - 40 = 0$.</p>
        <p>Expand: $y^3 - 3y^2 + 3y - 1 - 4y^2 + 8y - 4 + 12y - 12 - 40 = 0$, so $y^3 - 7y^2 + 23y - 57 = 0$.</p>
        <p>Check: sum of new roots $= 2(\\alpha + \\beta + \\gamma) + 3 = 2(2) + 3 = 7$ ✓.</p>`,
        tip:'Substitution is quicker than working out all three symmetric functions. Use the sum of the roots as a quick check.' }
    ], // end examples
  });
})();
