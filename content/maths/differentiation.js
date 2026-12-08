/* Maths · Pure · Differentiation */
(function(){
  const f = x => x*x*x - 3*x*x + 1, d = x => 3*x*x - 6*x, d2 = x => 6*x - 6;
  Atlas.register('maths/differentiation', {
    intro:'The derivative is the <b>gradient function</b>: the slope of the curve at every point, which is the rate of change of $y$ with $x$. Learn the standard results, then three rules — <b>chain</b>, <b>product</b>, <b>quotient</b> — let you differentiate almost anything. Uses: tangents and normals, stationary points, rates of change, curves given implicitly or parametrically.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'fp', col:1, row:1, cls:'soft', t:'First principles', x:'limit of gradient of a chord' },
        { id:'std', col:2, row:1, cls:'core', t:'Standard derivatives', x:'$x^n$, $e^{kx}$, $\\ln x$, trig' },
        { id:'rules', col:3, row:1, cls:'core', t:'Chain · product · quotient', x:'composite, multiplied, divided' },
        { id:'tn', col:1, row:2, t:'Tangents & normals', x:'gradient $m$ and $-1/m$' },
        { id:'sp', col:2, row:2, cls:'soft', t:'Stationary points', x:'$\\frac{\\text{d}y}{\\text{d}x} = 0$ · max/min/inflection' },
        { id:'conc', col:2, row:3, t:'Second derivative', x:'concave/convex · points of inflection' },
        { id:'imp', col:3, row:2, t:'Implicit & parametric', x:'differentiate both sides · $\\frac{\\text{d}y}{\\text{d}t} \\div \\frac{\\text{d}x}{\\text{d}t}$' },
        { id:'rate', col:3, row:3, t:'Connected rates', x:'chain rule links rates' },
      ],
      links:[ { from:'fp', to:'std', label:'proves' }, { from:'std', to:'rules', label:'' }, { from:'std', to:'tn', label:'' }, { from:'std', to:'sp', label:'' }, { from:'sp', to:'conc', label:'' }, { from:'rules', to:'imp', label:'', strong:true }, { from:'imp', to:'rate', label:'' } ]
    },
    formulas:{ cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'Standard results', items:[
          { id:'xn', tex:'\\frac{\\text{d}}{\\text{d}x}x^n=nx^{n-1}', label:'', src:'memorise' },
          { id:'ex', tex:'e^{kx}\\to ke^{kx},\\ \\ \\ln x\\to\\frac1x', label:'', src:'memorise' },
          { id:'tr', tex:'\\sin kx\\to k\\cos kx,\\ \\ \\cos kx\\to -k\\sin kx', label:'radians only', src:'memorise' },
          { id:'trb', tex:'\\tan kx\\to k\\sec^2kx,\\ \\sec x\\to\\sec x\\tan x,\\ \\cot x\\to-\\text{cosec}^2x,\\ \\text{cosec}\\,x\\to-\\text{cosec}\\,x\\cot x', label:'', src:'booklet' } ]},
        { id:'g2', col:2, row:1, title:'Rules', items:[
          { id:'fp', tex:'f\'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}', label:'first principles', src:'booklet' },
          { id:'ch', tex:'\\frac{\\text{d}y}{\\text{d}x}=\\frac{\\text{d}y}{\\text{d}u}\\times\\frac{\\text{d}u}{\\text{d}x}', label:'chain rule', src:'memorise' },
          { id:'pr', tex:'\\frac{\\text{d}}{\\text{d}x}(uv)=u\\frac{\\text{d}v}{\\text{d}x}+v\\frac{\\text{d}u}{\\text{d}x}', label:'product rule', src:'memorise' },
          { id:'qu', tex:'\\frac{\\text{d}}{\\text{d}x}\\left(\\frac uv\\right)=\\frac{v\\frac{\\text{d}u}{\\text{d}x}-u\\frac{\\text{d}v}{\\text{d}x}}{v^2}', label:'quotient rule', src:'booklet' } ]},
        { id:'g3', col:3, row:1, title:'Applications', items:[
          { id:'par', tex:'\\frac{\\text{d}y}{\\text{d}x}=\\frac{\\text{d}y/\\text{d}t}{\\text{d}x/\\text{d}t}', label:'parametric', src:'derived' },
          { id:'sp', tex:'\\frac{\\text{d}^2y}{\\text{d}x^2}\\gt0 \\text{ min},\\ \\lt0 \\text{ max}', label:'if zero, check the gradient either side', src:'memorise' },
          { id:'inf', tex:'\\frac{\\text{d}^2y}{\\text{d}x^2}=0 \\text{ and changes sign}', label:'point of inflection (concave ↔ convex)', src:'memorise' } ]},
      ],
      links:[ { from:'xn', to:'fp', label:'from' }, { from:'ch', to:'par', label:'', strong:true }, { from:'ch', to:'pr', label:'' }, { from:'pr', to:'qu', label:'' } ],
      note:'Increasing where $f\'(x) > 0$, decreasing where $f\'(x) \\lt 0$. Convex (curving up) where $f\'\'(x) > 0$; concave where $f\'\'(x) \\lt 0$.'
    },
    graphs:[
      { title:'$y = x^3 - 3x^2 + 1$ and its derivatives', wide:true, plot:{ w:640, h:280, x:[-1.5,3.6], y:[-5,6], xLabel:'$x$', yLabel:'',
          curves:[ { f, color:'acc', width:2.6, label:'$y$', labelAt:3.25, labelY:5.2 }, { f:d, color:'pos', label:'$y\' = 3x^2 - 6x$', labelAt:-0.9, labelY:5.3 }, { f:d2, color:'neg', dash:true, label:'$y\'\' = 6x - 6$', labelAt:2.3, labelY:3.2 } ],
          points:[{x:0,y:1,label:'max',dx:-0.2,dy:0.6},{x:2,y:-3,label:'min',dx:0,dy:-0.6},{x:1,y:-1,label:'inflection',dx:0.55,dy:0.45}],
          vlines:[{x:1},{x:2}] },
        cap:'$y\' = 0$ at $x = 0$ (max: $y\'\' = -6$) and $x = 2$ (min: $y\'\' = 6$). $y\'\' = 0$ and changes sign at $x = 1$: point of inflection, where $y\'$ is at its lowest.' },
    ],
    examples:[
{ title:'Stationary points and their nature', marks:6, source:'In the style of OCR MEI H640 Paper 1 (2023 Q5)',
        q:`<p><b>In this question you must show detailed reasoning.</b> Find the stationary points of $y = x^3 - 6x^2 + 9x + 1$ and determine their nature.</p>`,
        a:`<p>$\\dfrac{dy}{dx} = 3x^2 - 12x + 9 = 3(x-1)(x-3) = 0 \\Rightarrow x = 1$ or $3$.</p>
        <p>$x = 1$: $y = 5$. $x = 3$: $y = 1$.</p>
        <p>$\\dfrac{d^2y}{dx^2} = 6x - 12$. At $x = 1$: $-6 < 0$ → <b>maximum</b> $(1, 5)$. At $x = 3$: $6 > 0$ → <b>minimum</b> $(3, 1)$.</p>`,
        tip:'If the second derivative is 0, it tells you nothing — check the sign of $dy/dx$ either side instead.' },
      { title:'Tangent to a curve', marks:4, source:'In the style of OCR MEI H640',
        q:`<p>Find the equation of the tangent to $y = x\\ln x$ at the point where $x = e$.</p>`,
        a:`<p>Product rule: $\\dfrac{dy}{dx} = 1\\cdot\\ln x + x\\cdot\\dfrac1x = \\ln x + 1$. At $x = e$: gradient $= 2$, and $y = e\\ln e = e$.</p>
        <p>$y - e = 2(x - e) \\Rightarrow y = 2x - e$.</p>`,
        tip:'Exact answers: leave $e$ as $e$.' },
      { title:'Implicit differentiation', marks:4, source:'In the style of OCR MEI H640',
        q:`<p>Find the gradient of the curve $x^2 + xy + y^2 = 7$ at the point $(1, 2)$.</p>`,
        a:`<p>Differentiate term by term: $2x + \\left(y + x\\dfrac{dy}{dx}\\right) + 2y\\dfrac{dy}{dx} = 0$.</p>
        <p>At $(1,2)$: $2 + 2 + \\dfrac{dy}{dx}(1 + 4) = 0 \\Rightarrow \\dfrac{dy}{dx} = -\\dfrac45$.</p>`,
        tip:'$xy$ needs the product rule; every $y$ term picks up a $dy/dx$.' },
{ title:'Optimisation: the open box', marks:6, source:'In the style of OCR MEI H640',
        q:`<p>Squares of side $x$ cm are cut from each corner of a 12 cm by 12 cm sheet of card, and the sides are folded up to make an open box. (a) Show that the volume is $V = x(12 - 2x)^2$. [1] (b) <b>In this question you must show detailed reasoning.</b> Find the maximum volume, showing it is a maximum. [5]</p>`,
        a:`<p>(a) The base is $(12 - 2x)$ by $(12 - 2x)$ and the height is $x$, so $V = x(12 - 2x)^2$.</p>
        <p>(b) Expand: $V = 144x - 48x^2 + 4x^3$, so $\\dfrac{dV}{dx} = 144 - 96x + 12x^2 = 12(x - 2)(x - 6)$.</p>
        <p>$\\dfrac{dV}{dx} = 0$ gives $x = 2$ or $x = 6$. But $x = 6$ leaves no base ($12 - 2x = 0$), so $x = 2$.</p>
        <p>$\\dfrac{d^2V}{dx^2} = 24x - 96 = -48 \\lt 0$ at $x = 2$, so it is a maximum.</p>
        <p>$V = 2 \\times 8^2 = 128\\text{ cm}^3$.</p>`,
        tip:'Always say why you reject the other root. It must make sense in context: here $0 \\lt x \\lt 6$.' }
    ], // end examples
  });
})();
