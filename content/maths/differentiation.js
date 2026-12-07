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
    ]
  });
})();
