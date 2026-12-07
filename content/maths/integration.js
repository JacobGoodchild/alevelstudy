/* Maths · Pure · Integration */
(function(){
  Atlas.register('maths/integration', {
    intro:'Integration undoes differentiation, and a definite integral gives the <b>area</b> between a curve and the $x$-axis (area below the axis counts as negative). When the standard results don’t apply directly, reach for <b>substitution</b>, <b>by parts</b>, <b>partial fractions</b> or a <b>trig identity</b>. Separating variables lets you solve simple differential equations.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'anti', col:2, row:1, cls:'core', t:'Reverse of differentiation', x:'$+c$ for indefinite integrals' },
        { id:'area', col:1, row:2, cls:'soft', t:'Definite integrals = area', x:'limit of a sum of thin strips' },
        { id:'std', col:2, row:2, cls:'soft', t:'Standard integrals', x:'$x^n$, $e^{kx}$, $1/x$, trig' },
        { id:'tech', col:3, row:2, cls:'core', t:'Techniques', x:'substitution · by parts · partial fractions · identities' },
        { id:'btw', col:1, row:3, t:'Area between curves', x:'$\\int (\\text{top} - \\text{bottom})\\,\\text{d}x$' },
        { id:'de', col:3, row:3, t:'Differential equations', x:'separate variables · general/particular solution' },
        { id:'par', col:2, row:3, t:'Parametric areas', x:'$\\int y\\frac{\\text{d}x}{\\text{d}t}\\,\\text{d}t$' },
      ],
      links:[ { from:'anti', to:'area', label:'' }, { from:'anti', to:'std', label:'' }, { from:'std', to:'tech', label:'when stuck', strong:true }, { from:'area', to:'btw', label:'' }, { from:'tech', to:'de', label:'' }, { from:'area', to:'par', label:'' } ]
    },
    formulas:{ cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'Standard integrals', items:[
          { id:'xn', tex:'\\int x^n\\,\\text{d}x=\\frac{x^{n+1}}{n+1}+c,\\ n\\ne-1', label:'', src:'memorise' },
          { id:'inv', tex:'\\int\\frac1x\\,\\text{d}x=\\ln|x|+c', label:'', src:'memorise' },
          { id:'ek', tex:'\\int e^{kx}\\text{d}x=\\tfrac1ke^{kx}+c,\\ \\ \\int\\cos kx\\,\\text{d}x=\\tfrac1k\\sin kx+c', label:'and $\\int\\sin kx\\,\\text{d}x = -\\tfrac1k\\cos kx + c$', src:'memorise' } ]},
        { id:'g2', col:2, row:1, title:'Recognition', items:[
          { id:'ln', tex:'\\int\\frac{f\'(x)}{f(x)}\\,\\text{d}x=\\ln|f(x)|+c', label:'', src:'booklet' },
          { id:'pw', tex:'\\int f\'(x)(f(x))^n\\,\\text{d}x=\\frac{1}{n+1}(f(x))^{n+1}+c', label:'', src:'booklet' } ]},
        { id:'g3', col:3, row:1, title:'Techniques', items:[
          { id:'bp', tex:'\\int u\\frac{\\text{d}v}{\\text{d}x}\\text{d}x=uv-\\int v\\frac{\\text{d}u}{\\text{d}x}\\text{d}x', label:'by parts: choose $u$ to get simpler when differentiated (but $u = \\ln x$ when present)', src:'booklet' },
          { id:'sub', tex:'\\int f(x)\\,\\text{d}x=\\int f(x(u))\\frac{\\text{d}x}{\\text{d}u}\\,\\text{d}u', label:'substitution: change the limits too', src:'memorise' },
          { id:'sep', tex:'\\frac{\\text{d}y}{\\text{d}x}=f(x)g(y)\\Rightarrow\\int\\frac{\\text{d}y}{g(y)}=\\int f(x)\\,\\text{d}x', label:'separating variables', src:'memorise' } ]},
      ],
      links:[ { from:'inv', to:'ln', label:'' }, { from:'xn', to:'pw', label:'' }, { from:'pw', to:'sub', label:'reverse chain rule' } ],
      note:'<b>Trig integrals</b> often need identities first: $\\int\\cos^2x\\,\\text{d}x = \\int\\tfrac12(1 + \\cos2x)\\,\\text{d}x = \\tfrac12x + \\tfrac14\\sin2x + c$.'
    },
    graphs:[
      { title:'Signed area: $\\int_0^3 (x^2 - 2x)\\,\\text{d}x$', plot:{ w:340, h:250, x:[-0.5,3.5], y:[-1.5,3.5], xLabel:'$x$', yLabel:'$y$',
          shades:[{ f:x=>x*x-2*x, from:0, to:2, color:'neg', opacity:0.22, label:'$-\\tfrac43$', labelAt:[1,-0.45] },{ f:x=>x*x-2*x, from:2, to:3, color:'pos', opacity:0.22, label:'$+\\tfrac43$', labelAt:[2.75,0.6] }],
          curves:[{ f:x=>x*x-2*x, color:'acc' }] },
        cap:'The integral is $0$ — the two pieces cancel. For the total <b>area</b>, integrate each piece separately and add the sizes: $\\tfrac83$.' },
      { title:'Area between $y = x$ and $y = x^2$', plot:{ w:340, h:250, x:[-0.3,1.4], y:[-0.3,1.4], xLabel:'$x$', yLabel:'$y$',
          shades:[{ f:x=>x, g:x=>x*x, from:0, to:1, color:'acc', opacity:0.25 }],
          curves:[{ f:x=>x, color:'pos', label:'$y = x$', labelAt:1.25, labelY:1.1 },{ f:x=>x*x, color:'neg', label:'$y = x^2$', labelAt:1.05, labelY:1.32 }] },
        cap:'$\\int_0^1 (x - x^2)\\,\\text{d}x = \\tfrac12 - \\tfrac13 = \\tfrac16$.' },
    ]
  });
})();
