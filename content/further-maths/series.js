/* Further Maths · Y420 Core Pure · Series */
(function(){
  const fact = n => n<=1?1:n*fact(n-1);
  const sinT = k => x => { let s=0; for(let r=0;r<k;r++) s += Math.pow(-1,r)*Math.pow(x,2*r+1)/fact(2*r+1); return s; };
  Atlas.register('further-maths/series', {
    intro:'Three ways to add up a series. Use the <b>standard sums</b> of $r$, $r^2$, $r^3$. Or use the <b>method of differences</b>: write each term as $f(r) - f(r+1)$ so almost everything cancels (partial fractions often get you there). And <b>Maclaurin series</b> run it the other way — turning a function into an infinite polynomial that matches it near $x = 0$.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'sig', col:2, row:1, cls:'core', t:'Sigma notation', x:'$\\sum_{r=1}^n u_r$' },
        { id:'std', col:1, row:2, cls:'soft', t:'Standard sums', x:'$\\sum r$, $\\sum r^2$, $\\sum r^3$ · split up and combine' },
        { id:'diff', col:2, row:2, cls:'soft', t:'Method of differences', x:'$u_r = f(r) - f(r+1)$: telescopes' },
        { id:'pf', col:2, row:3, t:'Partial fractions', x:'e.g. $\\frac{1}{r(r+1)} = \\frac1r - \\frac1{r+1}$' },
        { id:'mac', col:3, row:2, cls:'soft', t:'Maclaurin series', x:'match $f$ and all its derivatives at 0' },
        { id:'std2', col:3, row:3, t:'Standard expansions', x:'$e^x$, $\\ln(1+x)$, $\\sin x$, $\\cos x$, $(1+x)^n$ · validity' },
        { id:'ind', col:1, row:3, t:'Proof by induction', x:'to prove a sum formula' },
      ],
      links:[
        { from:'sig', to:'std', label:'' }, { from:'sig', to:'diff', label:'' }, { from:'diff', to:'pf', label:'often via', strong:true },
        { from:'sig', to:'mac', label:'' }, { from:'mac', to:'std2', label:'' }, { from:'std', to:'ind', label:'' },
      ]
    },
    formulas:{ cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'Standard sums', items:[
          { id:'r', tex:'\\sum_{r=1}^n r=\\tfrac12n(n+1)', label:'(arithmetic series, A level Maths)', src:'memorise' },
          { id:'r2', tex:'\\sum_{r=1}^n r^2=\\tfrac16n(n+1)(2n+1)', label:'', src:'booklet' },
          { id:'r3', tex:'\\sum_{r=1}^n r^3=\\tfrac14n^2(n+1)^2', label:'$=\\left(\\sum r\\right)^2$', src:'booklet' } ]},
        { id:'g2', col:2, row:1, title:'Differences', items:[
          { id:'tel', tex:'\\sum_{r=1}^n[f(r)-f(r+1)]=f(1)-f(n+1)', label:'write out first and last few terms to see what survives', src:'derived' },
          { id:'ex', tex:'\\sum_{r=1}^n\\frac{1}{r(r+1)}=1-\\frac{1}{n+1}', label:'→ 1 as $n\\to\\infty$', src:'derived' } ]},
        { id:'g3', col:3, row:1, title:'Maclaurin', items:[
          { id:'mac', tex:'f(x)=f(0)+f\'(0)x+\\frac{f\'\'(0)}{2!}x^2+\\cdots+\\frac{f^{(r)}(0)}{r!}x^r+\\cdots', label:'', src:'booklet' },
          { id:'list', tex:'e^x,\\ \\ln(1+x),\\ \\sin x,\\ \\cos x,\\ (1+x)^n', label:'all five printed with their validity', src:'booklet', display:false } ]},
      ],
      links:[ { from:'r', to:'r3', label:'' , bend:-25}, { from:'tel', to:'ex', label:'' }, { from:'mac', to:'list', label:'' } ],
      note:'<b>Validity:</b> $e^x$, $\\sin x$, $\\cos x$ — all $x$. $\\ln(1+x)$ — $-1 \\lt x \\le 1$. $(1+x)^n$ — $|x| \\lt 1$ (for $n$ not a positive integer). Composite series: substitute, e.g. $e^{2x}$ from $e^x$ with $2x$; validity changes too ($\\ln(1+2x)$ needs $-\\tfrac12 \\lt x \\le \\tfrac12$).'
    },
    graphs:[
      { title:'Maclaurin approximations to $\\sin x$', wide:true, plot:{ w:640, h:260, x:[-6.5,6.5], y:[-2,2], xLabel:'$x$', yLabel:'$y$',
          curves:[ { f:Math.sin, color:'ink', width:2.6, label:'$\\sin x$', labelAt:-4.7, labelY:1.25 },
                   { f:sinT(1), color:'soft', dash:true, label:'$x$', labelAt:2.35, labelY:1.75 },
                   { f:sinT(2), color:'pos', label:'$x - \\tfrac{x^3}{3!}$', labelAt:2.9, labelY:-1.7 },
                   { f:sinT(3), color:'neg', label:'up to $x^5$', labelAt:3.9, labelY:1.75 },
                   { f:sinT(5), color:'acc', label:'up to $x^9$', labelAt:5.6, labelY:-1.4 } ] },
        cap:'Each extra term keeps the approximation good further from 0. Near $x = 0$ even the first term is close — that’s the small-angle approximation $\\sin x \\approx x$.' },
    ],
    extras:[
      { title:'Method of differences, step by step', html:`<div class="cards2">
        <div class="mini"><h3>1 · Split</h3><p>$\\dfrac{2}{r(r+2)} = \\dfrac1r - \\dfrac1{r+2}$</p></div>
        <div class="mini"><h3>2 · List</h3><p>$r=1$: $1 - \\tfrac13$<br>$r=2$: $\\tfrac12 - \\tfrac14$<br>$r=3$: $\\tfrac13 - \\tfrac15$<br>…<br>$r=n-1$: $\\tfrac1{n-1} - \\tfrac1{n+1}$<br>$r=n$: $\\tfrac1n - \\tfrac1{n+2}$</p></div>
        <div class="mini"><h3>3 · Survivors</h3><p>$1 + \\tfrac12 - \\tfrac1{n+1} - \\tfrac1{n+2}$. Gap of 2 in the denominators ⇒ two survive at each end.</p></div>
      </div>` }
    ],
    examples:[
{ title:'Method of differences', marks:5, source:'In the style of OCR MEI Further Maths Y420 (2023 Q3)',
        q:`<p>(a) Express $\\dfrac{1}{r(r+1)}$ in partial fractions. (b) Hence find $\\displaystyle\\sum_{r=1}^{n}\\frac1{r(r+1)}$, and deduce the sum to infinity.</p>`,
        a:`<p><b>(a)</b> $\\dfrac1{r(r+1)} = \\dfrac1r - \\dfrac1{r+1}$.</p>
        <p><b>(b)</b> Write out terms: $\\left(1 - \\tfrac12\\right) + \\left(\\tfrac12 - \\tfrac13\\right) + \\dots + \\left(\\tfrac1n - \\tfrac1{n+1}\\right)$. Everything cancels except $1 - \\dfrac1{n+1} = \\dfrac{n}{n+1}$.</p>
        <p>As $n \\to \\infty$, $\\dfrac{n}{n+1} \\to 1$: sum to infinity $= 1$.</p>`,
        tip:'Write at least the first three and last two lines so the cancelling is visible to the examiner.' },
      { title:'Using standard sums', marks:4, source:'In the style of OCR MEI Further Maths Y420',
        q:`<p>Show that $\\displaystyle\\sum_{r=1}^{n}r(r+2) = \\tfrac16n(n+1)(2n+7)$.</p>`,
        a:`<p>$\\sum r^2 + 2\\sum r = \\tfrac16n(n+1)(2n+1) + n(n+1) = \\tfrac16n(n+1)[(2n+1) + 6] = \\tfrac16n(n+1)(2n+7)$ ✓</p>`,
        tip:'Factor out $\\tfrac16n(n+1)$ early — it avoids expanding a cubic.' },
{ title:'Maclaurin series by multiplying', marks:5, source:'In the style of OCR MEI Further Maths Y420',
        q:`<p>(a) Using the standard series, find the Maclaurin series of $\\text{e}^x\\sin x$ up to the term in $x^3$. [3]</p>
        <p>(b) Hence find $\\displaystyle\\lim_{x \\to 0}\\frac{\\text{e}^x\\sin x - x}{x^2}$. [2]</p>`,
        a:`<p><b>(a)</b> $\\text{e}^x\\sin x = \\left(1 + x + \\tfrac{x^2}{2} + \\dots\\right)\\left(x - \\tfrac{x^3}{6} + \\dots\\right)$</p>
        <p>$= x + x^2 + \\tfrac{x^3}{2} - \\tfrac{x^3}{6} + \\dots = x + x^2 + \\tfrac13x^3 + \\dots$</p>
        <p><b>(b)</b> $\\dfrac{\\text{e}^x\\sin x - x}{x^2} = \\dfrac{x^2 + \\tfrac13x^3 + \\dots}{x^2} = 1 + \\tfrac13x + \\dots \\to 1$.</p>`,
        tip:'Only keep the terms you need: any product that gives a power above $x^3$ can be dropped straight away.' },
{ title:'A sum that does not start at 1', marks:3, source:'In the style of OCR MEI Further Maths Y420',
        q:`<p>Use the standard result for $\\displaystyle\\sum_{r=1}^{n} r^2$ to find $\\displaystyle\\sum_{r=11}^{20} r^2$.</p>`,
        a:`<p>Take the sum up to 20 and remove the sum up to 10 (not 11, since $r = 11$ must stay in).</p>
        <p>$\\displaystyle\\sum_{r=1}^{20} r^2 = \\tfrac16(20)(21)(41) = 2870$ and $\\displaystyle\\sum_{r=1}^{10} r^2 = \\tfrac16(10)(11)(21) = 385$.</p>
        <p>$\\displaystyle\\sum_{r=11}^{20} r^2 = 2870 - 385 = 2485$.</p>`,
        tip:'The classic slip is subtracting the sum to 11, which throws away the $11^2$ term.' }
    ], // end examples
  });
})();
