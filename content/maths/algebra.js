/* Maths · Pure · Algebra */
(function(){
  Atlas.register('maths/algebra', {
    intro:'The toolkit everything else uses: rules for <b>indices</b> and <b>surds</b>, solving and sketching <b>quadratics</b> (the discriminant says how many roots), <b>inequalities</b>, the <b>factor theorem</b> for higher polynomials, and <b>partial fractions</b> to split up fractions before integrating or expanding.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'ind', col:1, row:1, cls:'soft', t:'Indices & surds', x:'$a^m a^n = a^{m+n}$ · rationalise denominators' },
        { id:'quad', col:2, row:1, cls:'core', t:'Quadratics', x:'factorise · complete the square · formula' },
        { id:'disc', col:3, row:1, cls:'soft', t:'Discriminant', x:'$b^2 - 4ac$: 2, 1 or 0 real roots' },
        { id:'ineq', col:2, row:2, t:'Inequalities', x:'sketch first, then read off · set notation' },
        { id:'sim', col:1, row:2, t:'Simultaneous', x:'linear + quadratic: substitute' },
        { id:'poly', col:3, row:2, cls:'soft', t:'Polynomials', x:'factor theorem · division' },
        { id:'pf', col:3, row:3, cls:'core', t:'Partial fractions', x:'split into simpler fractions' },
      ],
      links:[ { from:'quad', to:'disc', label:'' }, { from:'quad', to:'ineq', label:'' }, { from:'quad', to:'sim', label:'' }, { from:'disc', to:'poly', label:'' }, { from:'poly', to:'pf', label:'factorise the bottom', strong:true } ]
    },
    formulas:{ cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'Indices and surds', items:[
          { id:'i1', tex:'a^ma^n=a^{m+n},\\ \\ \\frac{a^m}{a^n}=a^{m-n},\\ \\ (a^m)^n=a^{mn}', label:'', src:'memorise' },
          { id:'i2', tex:'a^{-n}=\\frac1{a^n},\\ \\ a^{\\frac mn}=\\sqrt[n]{a^m},\\ \\ a^0=1', label:'', src:'memorise' },
          { id:'s', tex:'\\frac{1}{a+\\sqrt b}=\\frac{a-\\sqrt b}{a^2-b}', label:'rationalise by the conjugate', src:'memorise' } ]},
        { id:'g2', col:2, row:1, title:'Quadratics', items:[
          { id:'qf', tex:'x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}', label:'', src:'memorise' },
          { id:'cs', tex:'ax^2+bx+c=a\\left(x+\\frac{b}{2a}\\right)^2+c-\\frac{b^2}{4a}', label:'vertex at $\\left(-\\frac{b}{2a},\\ c - \\frac{b^2}{4a}\\right)$', src:'derived' },
          { id:'d', tex:'b^2-4ac\\ \\gt 0,\\ =0,\\ \\lt 0', label:'two distinct / one repeated / no real roots', src:'memorise' } ]},
        { id:'g3', col:3, row:1, title:'Polynomials and fractions', items:[
          { id:'ft', tex:'f(a)=0\\Leftrightarrow (x-a) \\text{ is a factor}', label:'factor theorem', src:'memorise' },
          { id:'pf1', tex:'\\frac{px+q}{(x-a)(x-b)}=\\frac{A}{x-a}+\\frac{B}{x-b}', label:'', src:'memorise' },
          { id:'pf2', tex:'\\frac{\\ldots}{(x-a)(x-b)^2}=\\frac{A}{x-a}+\\frac{B}{x-b}+\\frac{C}{(x-b)^2}', label:'repeated factor', src:'memorise' } ]},
      ],
      links:[ { from:'qf', to:'d', label:'under the root' }, { from:'cs', to:'qf', label:'' }, { from:'ft', to:'pf1', label:'' }, { from:'pf1', to:'pf2', label:'' } ],
      note:'None of these are in the formulae list. Partial fractions: multiply up, then substitute $x$ values that make brackets zero (and compare coefficients for the rest).'
    },
    graphs:[
      { title:'Discriminant and roots', plot:{ w:340, h:240, x:[-1,5], y:[-3,5], xLabel:'$x$', yLabel:'$y$',
          curves:[ { f:x=>(x-2)*(x-2)-2, color:'pos', label:'$b^2-4ac > 0$', labelAt:4.1, labelY:3.6 }, { f:x=>(x-2)*(x-2), color:'acc', label:'$= 0$', labelAt:3.2, labelY:2.2 }, { f:x=>(x-2)*(x-2)+1.5, color:'neg', label:'$\\lt 0$', labelAt:1.0, labelY:3.6 } ] },
        cap:'Same shape shifted up: crosses the axis twice, touches it once, misses it.' },
      { title:'Solving $x^2 - x - 6 \\gt 0$', plot:{ w:340, h:240, x:[-4,5], y:[-7,7], xLabel:'$x$', yLabel:'$y$',
          shades:[{ f:x=>x*x-x-6, from:-4, to:-2, color:'pos', opacity:0.18 },{ f:x=>x*x-x-6, from:3, to:5, color:'pos', opacity:0.18 }],
          curves:[{ f:x=>x*x-x-6, color:'acc' }],
          points:[{x:-2,y:0,label:'$-2$',dx:-0.3,dy:-0.8},{x:3,y:0,label:'$3$',dx:0.3,dy:-0.8}] },
        cap:'$(x-3)(x+2) > 0$ where the curve is above the axis: $x \\lt -2$ or $x > 3$, i.e. $\\{x: x \\lt -2\\} \\cup \\{x: x > 3\\}$.' },
    ]
  });
})();
