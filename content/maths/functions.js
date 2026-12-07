/* Maths · Pure · Functions */
(function(){
  Atlas.register('maths/functions', {
    intro:'A function is a rule that gives <b>exactly one output</b> for each input. The <b>domain</b> is the inputs allowed; the <b>range</b> is the outputs you get. Functions can be chained (<b>composite</b>), undone (<b>inverse</b>, only if one-to-one), and wrapped in a <b>modulus</b>, which flips anything below the axis back up.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'fn', col:2, row:1, cls:'core', t:'Function', x:'one output per input · mapping' },
        { id:'dr', col:1, row:2, cls:'soft', t:'Domain and range', x:'inputs allowed · outputs produced' },
        { id:'comp', col:2, row:2, cls:'soft', t:'Composite $\\text{fg}(x)$', x:'do g first, then f' },
        { id:'inv', col:3, row:2, cls:'soft', t:'Inverse $\\text{f}^{-1}$', x:'only for one-to-one · reflect in $y = x$' },
        { id:'mod', col:1, row:3, t:'Modulus', x:'$|f(x)|$ and $f(|x|)$' },
        { id:'swap', col:3, row:3, t:'Domain ⇄ range swap', x:'domain of $\\text{f}^{-1}$ = range of f' },
      ],
      links:[ { from:'fn', to:'dr', label:'' }, { from:'fn', to:'comp', label:'' }, { from:'fn', to:'inv', label:'' }, { from:'dr', to:'mod', label:'' }, { from:'inv', to:'swap', label:'', strong:true } ]
    },
    formulas:{ cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'Composite', items:[
          { id:'fg', tex:'\\text{fg}(x)=\\text{f}(\\text{g}(x))', label:'right-hand function first; range of g must fit the domain of f', src:'memorise' } ]},
        { id:'g2', col:2, row:1, title:'Inverse', items:[
          { id:'ff', tex:'\\text{ff}^{-1}(x)=\\text{f}^{-1}\\text{f}(x)=x', label:'', src:'memorise' },
          { id:'how', tex:'y=\\text{f}(x) \\to \\text{make } x \\text{ the subject} \\to \\text{swap}', label:'method', src:'memorise', display:false } ]},
        { id:'g3', col:3, row:1, title:'Modulus', items:[
          { id:'m', tex:'|x|=\\begin{cases}x & x\\ge0\\\\-x & x\\lt 0\\end{cases}', label:'', src:'memorise' },
          { id:'meq', tex:'|a|=|b| \\Leftrightarrow a^2=b^2', label:'square both sides (or sketch) to solve', src:'derived' } ]},
      ],
      links:[ { from:'fg', to:'ff', label:'' } ],
      note:'<b>Example:</b> f$(x) = 2x + 3$, g$(x) = x^2$. fg$(x) = 2x^2 + 3$ but gf$(x) = (2x + 3)^2$ — order matters. f$^{-1}(x) = \\dfrac{x - 3}{2}$.'
    },
    graphs:[
      { title:'Inverse: reflect in $y = x$', plot:{ w:320, h:300, x:[-2.5,4.5], y:[-2.5,4.5], xLabel:'$x$', yLabel:'$y$',
          curves:[ { f:x=>Math.exp(x), from:-2.5, to:1.5, color:'acc', label:'$e^x$', labelAt:1.0, labelY:3.6 }, { f:x=>Math.log(x), from:0.08, to:4.5, color:'pos', label:'$\\ln x$', labelAt:3.6, labelY:0.75 },
                   { f:x=>x, color:'soft', dash:true, label:'$y = x$', labelAt:3.6, labelY:4.1 } ] },
        cap:'$e^x$ has domain ℝ, range $y > 0$; so $\\ln x$ has domain $x > 0$, range ℝ.' },
      { title:'$y = |x^2 - 4|$', plot:{ w:320, h:300, x:[-3.5,3.5], y:[-4.5,5.5], xLabel:'$x$', yLabel:'$y$',
          curves:[ { f:x=>x*x-4, color:'soft', dash:true, label:'$x^2 - 4$', labelAt:2.4, labelY:-2.2 }, { f:x=>Math.abs(x*x-4), color:'acc', width:2.4, label:'$|x^2 - 4|$', labelAt:-2.6, labelY:4.6 } ] },
        cap:'The part below the $x$-axis is reflected up. (For $y = \\text{f}(|x|)$ instead: keep the right half and reflect it in the $y$-axis.)' },
    ],
    defs:[
      { term:'One-to-one', def:'Each output comes from exactly one input. Only one-to-one functions have inverses (restrict the domain if needed).' },
      { term:'Many-to-one', def:'Some outputs come from more than one input, e.g. $x^2$ on ℝ. Still a function.' },
    ],
    defsHint:'Key vocabulary.',
    examples:[
{ title:'Inverse function: domain and range', marks:5, source:'In the style of OCR MEI H640 SAM Q4',
        q:`<p>$\\text{f}(x) = x^2 - 4$ for $x \\ge 0$. (a) State the range of $\\text{f}$. [1] (b) Find $\\text{f}^{-1}(x)$ and state its domain and range. [3] (c) Explain why $\\text{f}$ would have no inverse if the domain were all real numbers. [1]</p>`,
        a:`<p><b>(a)</b> $\\text{f}(x) \\ge -4$.</p>
        <p><b>(b)</b> $y = x^2 - 4 \\Rightarrow x = \\sqrt{y + 4}$ (positive root, since $x \\ge 0$). So $\\text{f}^{-1}(x) = \\sqrt{x + 4}$, with domain $x \\ge -4$ and range $\\text{f}^{-1}(x) \\ge 0$.</p>
        <p><b>(c)</b> It would be many-to-one (e.g. $\\text{f}(2) = \\text{f}(-2) = 0$), and only one-to-one functions have inverses.</p>`,
        tip:'Domain and range swap between $\\text{f}$ and $\\text{f}^{-1}$. The graph of $\\text{f}^{-1}$ is the reflection of $\\text{f}$ in $y = x$.' },
      { title:'Composite functions', marks:3, source:'In the style of OCR MEI H640',
        q:`<p>$\\text{f}(x) = x^2 - 4$ and $\\text{g}(x) = 2x + 1$. Find $\\text{fg}(x)$ and solve $\\text{fg}(x) = 5$.</p>`,
        a:`<p>$\\text{fg}(x) = \\text{f}(2x+1) = (2x+1)^2 - 4$.</p>
        <p>$(2x+1)^2 - 4 = 5 \\Rightarrow (2x+1)^2 = 9 \\Rightarrow 2x + 1 = \\pm3 \\Rightarrow x = 1$ or $x = -2$.</p>`,
        tip:'$\\text{fg}(x)$ means “do g first, then f”.' },
{ title:'Where a graph meets its inverse', marks:5, source:'In the style of OCR MEI H640 Paper 1',
        q:`<p>$f(x) = x^2 - 2$ for $x \\ge 0$.</p>
        <p>(a) Find $f^{-1}(x)$ and state its domain. [2]</p>
        <p>(b) Find the coordinates of the point where $y = f(x)$ and $y = f^{-1}(x)$ meet. [3]</p>`,
        a:`<p><b>(a)</b> $y = x^2 - 2 \\Rightarrow x = \\sqrt{y + 2}$ (positive root, since $x \\ge 0$). So $f^{-1}(x) = \\sqrt{x + 2}$, domain $x \\ge -2$ (the range of $f$).</p>
        <p><b>(b)</b> $f$ is increasing, so the graphs meet on the line $y = x$: $x^2 - 2 = x \\Rightarrow x^2 - x - 2 = 0 \\Rightarrow (x - 2)(x + 1) = 0$.</p>
        <p>$x = -1$ is outside the domain $x \\ge 0$, so the point is $(2, 2)$.</p>`,
        tip:'The domain of $f^{-1}$ is the range of $f$. Always check your solutions against the domain you were given.' }
    ], // end examples
  });
})();
