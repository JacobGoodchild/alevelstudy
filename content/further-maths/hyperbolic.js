/* Further Maths · Y420 Core Pure · Hyperbolic functions */
(function(){
  Atlas.register('further-maths/hyperbolic', {
    intro:'$\\cosh$ and $\\sinh$ are the even and odd halves of $e^x$: $e^x = \\cosh x + \\sinh x$. They behave a lot like $\\cos$ and $\\sin$ (the identities look similar, with some signs flipped), but they’re built from exponentials, so their inverses come out as <b>logarithms</b>. Their real use here: integrating $1/\\sqrt{x^2 + a^2}$ and $1/\\sqrt{x^2 - a^2}$.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'def', col:2, row:1, cls:'core', t:'Definitions from $e^x$', x:'$\\cosh x = \\tfrac12(e^x+e^{-x})$, $\\sinh x = \\tfrac12(e^x-e^{-x})$' },
        { id:'id', col:1, row:2, cls:'soft', t:'Key identity', x:'$\\cosh^2x - \\sinh^2x = 1$' },
        { id:'calc', col:2, row:2, cls:'soft', t:'Calculus', x:'$\\sinh \\to \\cosh \\to \\sinh$ (no minus signs)' },
        { id:'inv', col:3, row:2, cls:'soft', t:'Inverses', x:'arsinh, arcosh, artanh as logs' },
        { id:'int', col:2, row:3, cls:'core', t:'Integrals', x:'$\\frac{1}{\\sqrt{x^2+a^2}}$, $\\frac{1}{\\sqrt{x^2-a^2}}$' },
        { id:'sub', col:1, row:3, t:'Substitutions', x:'$x = a\\sinh u$ or $x = a\\cosh u$' },
      ],
      links:[
        { from:'def', to:'id', label:'' }, { from:'def', to:'calc', label:'' }, { from:'def', to:'inv', label:'solve for $x$' },
        { from:'calc', to:'int', label:'', strong:true }, { from:'inv', to:'int', label:'answers' }, { from:'id', to:'sub', label:'makes work' }, { from:'sub', to:'int', label:'' },
      ]
    },
    formulas:{ cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'Definitions', items:[
          { id:'ch', tex:'\\cosh x=\\tfrac12(e^x+e^{-x})', label:'', src:'memorise' },
          { id:'sh', tex:'\\sinh x=\\tfrac12(e^x-e^{-x})', label:'', src:'memorise' },
          { id:'th', tex:'\\tanh x=\\frac{\\sinh x}{\\cosh x}=\\frac{e^x-e^{-x}}{e^x+e^{-x}}', label:'', src:'memorise' } ]},
        { id:'g2', col:2, row:1, title:'Identity and calculus', items:[
          { id:'id', tex:'\\cosh^2x-\\sinh^2x=1', label:'other identities are not required', src:'booklet' },
          { id:'d', tex:'\\tfrac{\\text{d}}{\\text{d}x}\\sinh x=\\cosh x,\\ \\ \\tfrac{\\text{d}}{\\text{d}x}\\cosh x=\\sinh x', label:'', src:'memorise' },
          { id:'dt', tex:'\\tfrac{\\text{d}}{\\text{d}x}\\tanh x=\\frac{1}{\\cosh^2x}', label:'quotient rule + the identity', src:'derived' } ]},
        { id:'g3', col:3, row:1, title:'Inverses as logs', items:[
          { id:'as', tex:'\\text{arsinh}\\,x=\\ln\\left[x+\\sqrt{x^2+1}\\right]', label:'', src:'booklet' },
          { id:'ac', tex:'\\text{arcosh}\\,x=\\ln\\left[x+\\sqrt{x^2-1}\\right],\\ x\\ge1', label:'', src:'booklet' },
          { id:'at', tex:'\\text{artanh}\\,x=\\frac12\\ln\\frac{1+x}{1-x},\\ |x|\\lt1', label:'', src:'booklet' } ]},
        { id:'g4', col:2, row:2, title:'Integrals', items:[
          { id:'i1', tex:'\\int\\frac{\\text{d}x}{\\sqrt{x^2+a^2}}=\\text{arsinh}\\frac xa \\text{ or } \\ln\\left(x+\\sqrt{x^2+a^2}\\right)', label:'+ c', src:'booklet' },
          { id:'i2', tex:'\\int\\frac{\\text{d}x}{\\sqrt{x^2-a^2}}=\\text{arcosh}\\frac xa \\text{ or } \\ln\\left(x+\\sqrt{x^2-a^2}\\right)', label:'$x > a$; + c', src:'booklet' } ]},
      ],
      links:[ { from:'ch', to:'id', label:'' }, { from:'as', to:'i1', label:'', strong:true }, { from:'ac', to:'i2', label:'' }, { from:'d', to:'i1', label:'via $x = a\\sinh u$' } ],
      note:'<b>Deriving arsinh:</b> $y = \\text{arsinh}\\,x \\Rightarrow x = \\tfrac12(e^y - e^{-y}) \\Rightarrow e^{2y} - 2xe^y - 1 = 0 \\Rightarrow e^y = x + \\sqrt{x^2+1}$ (taking the + root since $e^y > 0$). You need to be able to derive all three.'
    },
    graphs:[
      { title:'$\\cosh$, $\\sinh$, $\\tanh$', plot:{ w:340, h:280, x:[-3,3], y:[-3.2,3.6], xLabel:'$x$', yLabel:'$y$',
          curves:[ { f:Math.cosh, color:'pos', label:'$\\cosh x$', labelAt:-1.35, labelY:3.1 },
                   { f:Math.sinh, color:'neg', label:'$\\sinh x$', labelAt:2.25, labelY:2.2 },
                   { f:Math.tanh, color:'acc', width:2.4, label:'$\\tanh x$', labelAt:2.5, labelY:0.65 },
                   { f:x=>0.5*Math.exp(x), color:'soft', dash:true, from:-3, to:1.95, label:'$\\tfrac12e^x$', labelAt:1.0, labelY:2.75 } ],
          hlines:[{y:1,from:-3,to:3,color:'soft'},{y:-1,from:-3,to:3,color:'soft'}],
          points:[{x:0,y:1,label:'$1$',dx:0.25,dy:0.3}] },
        cap:'$\\cosh x \\ge 1$ (even, U-shaped like a hanging chain). $\\sinh$ is odd with range all reals. $\\tanh x$ lies strictly between −1 and 1. For large $x$ both $\\cosh$ and $\\sinh$ approach $\\tfrac12e^x$.' },
      { title:'Inverse functions', plot:{ w:340, h:280, x:[-3.5,3.5], y:[-2.6,2.6], xLabel:'$x$', yLabel:'$y$',
          curves:[ { f:Math.asinh, color:'neg', label:'arsinh', labelAt:2.6, labelY:2.15 },
                   { f:Math.acosh, from:1, to:3.5, color:'pos', label:'arcosh', labelAt:2.9, labelY:1.25 },
                   { f:Math.atanh, from:-0.995, to:0.995, color:'acc', label:'artanh', labelAt:-1.3, labelY:-2.2 } ],
          vlines:[{x:1,color:'soft'},{x:-1,color:'soft'}] },
        cap:'arcosh is defined for $x \\ge 1$ with $y \\ge 0$ (the principal value). artanh only for $-1 \\lt x \\lt 1$, with asymptotes at $x = \\pm1$.' },
    ],
    extras:[
      { title:'Compare with trig', html:`<div class="tablewrap"><table class="t">
        <tr><th></th><th>Trig</th><th>Hyperbolic</th></tr>
        <tr><td>Pythagorean identity</td><td>$\\cos^2x + \\sin^2x = 1$</td><td>$\\cosh^2x - \\sinh^2x = 1$</td></tr>
        <tr><td>Derivative of cos / cosh</td><td>$-\\sin x$</td><td>$+\\sinh x$</td></tr>
        <tr><td>Substitution for</td><td>$\\sqrt{a^2 - x^2}$: $x = a\\sin u$</td><td>$\\sqrt{x^2 + a^2}$: $x = a\\sinh u$; $\\sqrt{x^2 - a^2}$: $x = a\\cosh u$</td></tr>
        <tr><td>Periodic?</td><td>yes</td><td>no</td></tr></table></div>` }
    ],
    examples:[
{ title:'Hyperbolic equation', marks:5, source:'In the style of OCR MEI Further Maths Y420',
        q:`<p><b>In this question you must show detailed reasoning.</b> Solve $2\\cosh x + \\sinh x = 3$, giving answers as exact logarithms.</p>`,
        a:`<p>$2\\cdot\\tfrac{e^x + e^{-x}}2 + \\tfrac{e^x - e^{-x}}2 = 3 \\Rightarrow \\tfrac32e^x + \\tfrac12e^{-x} = 3 \\Rightarrow 3e^{2x} - 6e^x + 1 = 0$.</p>
        <p>$e^x = \\dfrac{6 \\pm \\sqrt{24}}{6} = 1 \\pm \\dfrac{\\sqrt6}{3}$. Both are positive, so $x = \\ln\\left(1 + \\tfrac{\\sqrt6}3\\right)$ or $x = \\ln\\left(1 - \\tfrac{\\sqrt6}3\\right)$.</p>`,
        tip:'Swap to exponentials and you get a quadratic in $e^x$. Reject any negative value of $e^x$.' },
      { title:'Inverse hyperbolic as a logarithm', marks:4, source:'In the style of OCR MEI Further Maths Y420',
        q:`<p>Show that $\\text{arsinh}\\,x = \\ln\\left(x + \\sqrt{x^2+1}\\right)$.</p>`,
        a:`<p>Let $y = \\text{arsinh}\\,x$, so $x = \\sinh y = \\tfrac12(e^y - e^{-y})$. Then $e^{2y} - 2xe^y - 1 = 0$.</p>
        <p>$e^y = x \\pm \\sqrt{x^2 + 1}$. Since $e^y > 0$ and $x - \\sqrt{x^2+1} < 0$, take the plus sign: $y = \\ln\\left(x + \\sqrt{x^2+1}\\right)$ ✓</p>`,
        tip:'Justify rejecting the negative root — it’s a mark.' },
{ title:'An integral giving a logarithm', marks:4, source:'In the style of OCR MEI Further Maths Y420',
        q:`<p>Show that $\\displaystyle\\int_0^4 \\frac{1}{\\sqrt{x^2 + 9}}\\,dx = \\ln 3$.</p>`,
        a:`<p>From the formula booklet, $\\displaystyle\\int \\frac{1}{\\sqrt{x^2 + a^2}}\\,dx = \\text{arsinh}\\frac{x}{a} + c$, with $a = 3$.</p>
        <p>$\\left[\\text{arsinh}\\dfrac x3\\right]_0^4 = \\text{arsinh}\\dfrac43 - 0$.</p>
        <p>$\\text{arsinh}\\,x = \\ln\\left(x + \\sqrt{x^2 + 1}\\right)$, so $\\text{arsinh}\\dfrac43 = \\ln\\left(\\dfrac43 + \\sqrt{\\dfrac{16}9 + 1}\\right) = \\ln\\left(\\dfrac43 + \\dfrac53\\right) = \\ln 3$.</p>`,
        tip:'"Show that" questions need every step written out: the arsinh form, the limits, and the log conversion.' },
{ title:'Proving a hyperbolic identity', marks:3, source:'In the style of OCR MEI Further Maths Y420',
        q:`<p>Using the definitions in terms of exponentials, prove that $\\cosh^2 x - \\sinh^2 x \\equiv 1$.</p>`,
        a:`<p>$\\cosh^2 x = \\tfrac14(\\text{e}^x + \\text{e}^{-x})^2 = \\tfrac14(\\text{e}^{2x} + 2 + \\text{e}^{-2x})$.</p>
        <p>$\\sinh^2 x = \\tfrac14(\\text{e}^x - \\text{e}^{-x})^2 = \\tfrac14(\\text{e}^{2x} - 2 + \\text{e}^{-2x})$.</p>
        <p>Subtract: $\\cosh^2 x - \\sinh^2 x = \\tfrac14(2 - (-2)) = \\tfrac14 \\times 4 = 1$, as required.</p>`,
        tip:'The middle term is $2\\text{e}^x\\text{e}^{-x} = 2$, because the powers add to zero.' }
    ], // end examples
  });
})();
