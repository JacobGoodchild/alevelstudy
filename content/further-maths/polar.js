/* Further Maths · Y420 Core Pure · Polar coordinates */
(function(){
  const box = (x0,x1,y0, extra) => { const w=300,h=280,m={l:20,r:20,t:20,b:20}; const y1=y0+(x1-x0)*(h-m.t-m.b)/(w-m.l-m.r);
    return Object.assign({ w,h,x:[x0,x1],y:[y0,y1],margin:m,origin:'' }, extra||{}); };
  const pol = (r, a, b, color, dash, fill) => ({ fx:t=>r(t)*Math.cos(t), fy:t=>r(t)*Math.sin(t), t:[a,b], color, dash, fill, width:2 });
  const P = Math.PI;
  Atlas.register('further-maths/polar', {
    intro:'Instead of “across and up”, describe a point by <b>how far</b> from the pole ($r$) and <b>which direction</b> ($\\theta$, anticlockwise from the initial line). A polar equation $r = f(\\theta)$ says how far out you go as you sweep round. Area comes from adding thin <b>sectors</b>, not strips: $\\tfrac12r^2\\,\\text{d}\\theta$ each.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'pt', col:2, row:1, cls:'core', t:'Polar coordinates $(r, \\theta)$', x:'distance from pole · angle from initial line (radians)' },
        { id:'conv', col:1, row:2, cls:'soft', t:'Convert', x:'$x = r\\cos\\theta$, $y = r\\sin\\theta$, $r^2 = x^2+y^2$' },
        { id:'curve', col:2, row:2, cls:'soft', t:'Sketching $r = f(\\theta)$', x:'table of values · symmetry · where $r = 0$' },
        { id:'neg', col:3, row:2, t:'When $r \\lt 0$', x:'MEI: draw as a broken line (or not at all if told $r \\ge 0$)' },
        { id:'area', col:2, row:3, cls:'core', t:'Area', x:'$\\tfrac12\\int r^2\\,\\text{d}\\theta$' },
        { id:'tan', col:1, row:3, t:'Tangents at the pole', x:'where $r = 0$: the curve leaves the pole in that direction' },
      ],
      links:[
        { from:'pt', to:'conv', label:'' }, { from:'pt', to:'curve', label:'' }, { from:'curve', to:'neg', label:'' },
        { from:'curve', to:'area', label:'sectors', strong:true }, { from:'curve', to:'tan', label:'' },
      ]
    },
    formulas:{ cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'Converting', items:[
          { id:'xy', tex:'x=r\\cos\\theta,\\quad y=r\\sin\\theta', label:'', src:'memorise' },
          { id:'rt', tex:'r^2=x^2+y^2,\\quad \\tan\\theta=\\frac yx', label:'sketch to get the right quadrant', src:'memorise' } ]},
        { id:'g2', col:2, row:1, title:'Area', items:[
          { id:'A', tex:'A=\\frac12\\int_\\alpha^\\beta r^2\\,\\text{d}\\theta', label:'area swept as $\\theta$ goes from $\\alpha$ to $\\beta$', src:'booklet' } ]},
        { id:'g3', col:3, row:1, title:'Useful for the integral', items:[
          { id:'c2', tex:'\\cos^2\\theta=\\tfrac12(1+\\cos2\\theta)', label:'', src:'memorise' },
          { id:'s2', tex:'\\sin^2\\theta=\\tfrac12(1-\\cos2\\theta)', label:'', src:'memorise' } ]},
      ],
      links:[ { from:'xy', to:'rt', label:'' }, { from:'A', to:'c2', label:'$r^2$ often needs', strong:true } ],
      note:'<b>Cardioid area:</b> $\\tfrac12\\int_0^{2\\pi}a^2(1+\\cos\\theta)^2\\,\\text{d}\\theta = \\tfrac12a^2\\int_0^{2\\pi}\\left(1 + 2\\cos\\theta + \\tfrac12 + \\tfrac12\\cos2\\theta\\right)\\text{d}\\theta = \\tfrac32\\pi a^2$.'
    },
    graphs:[
      { title:'Cardioid $r = 1 + \\cos\\theta$', plot: box(-0.7,2.4,-1.4,{ noAxes:true,
          hlines:[{y:0,from:0,to:2.35,color:'soft'}], params:[ pol(t=>1+Math.cos(t),0,2*P,'acc',false,0.12) ],
          points:[{x:0,y:0,label:'pole',dx:-0.25,dy:-0.15},{x:2,y:0,label:'$r=2$',dx:0.25,dy:0.15}] }),
        cap:'Symmetric about the initial line. $r = 0$ only at $\\theta = \\pi$, so the curve meets the pole there with a cusp. Area $= \\tfrac32\\pi$.' },
      { title:'$r = \\cos 2\\theta$', plot: box(-1.2,1.2,-1.08,{ noAxes:true,
          hlines:[{y:0,from:-1.2,to:1.2,color:'soft'}], vlines:[{x:0,color:'soft'}],
          params:[ pol(t=>Math.cos(2*t),-P/4,P/4,'acc',false,0.14), pol(t=>Math.cos(2*t),3*P/4,5*P/4,'acc',false,0.14),
                   pol(t=>Math.cos(2*t),P/4,3*P/4,'neg',true), pol(t=>Math.cos(2*t),5*P/4,7*P/4,'neg',true) ] }),
        cap:'Solid: $r > 0$ (two loops). Dashed: where $\\cos2\\theta \\lt 0$ — MEI shows $r \\lt 0$ as a <b>broken line</b>, plotted in the opposite direction. Tangents at the pole: $\\theta = \\pm\\tfrac\\pi4$.' },
      { title:'Spiral $r = \\theta$', plot: box(-5,7,-5.6,{ noAxes:true,
          hlines:[{y:0,from:0,to:7,color:'soft'}], params:[ pol(t=>t,0,2*P,'acc') ],
          points:[{x:2*P,y:0,label:'$2\\pi$',dx:0.3,dy:-0.5},{x:0,y:P/2,label:'$\\tfrac\\pi2$',dx:-0.5,dy:0.2}] }),
        cap:'Distance grows steadily with angle. Area swept from 0 to $2\\pi$: $\\tfrac12\\int_0^{2\\pi}\\theta^2\\,\\text{d}\\theta = \\tfrac43\\pi^3$.' },
    ],
    defs:[
      { term:'Pole', def:'The fixed point $O$ from which $r$ is measured (the origin).' },
      { term:'Initial line', def:'The half-line from the pole from which $\\theta$ is measured, anticlockwise (the positive $x$-axis).' },
    ],
    defsHint:'Spec notation.',
    examples:[
{ title:'Area enclosed by a cardioid', marks:5, source:'In the style of OCR MEI Further Maths Y420 (2023 Q7)',
        q:`<p>Sketch $r = 2(1 + \\cos\\theta)$ for $0 \\le \\theta < 2\\pi$, and find the exact area it encloses.</p>`,
        a:`<p>Sketch: a cardioid, $r = 4$ at $\\theta = 0$, $r = 2$ at $\\theta = \\pm\\tfrac\\pi2$, and a cusp at the pole when $\\theta = \\pi$.</p>
        <p>$A = \\tfrac12\\displaystyle\\int_0^{2\\pi}4(1 + \\cos\\theta)^2d\\theta = 2\\int_0^{2\\pi}\\left(1 + 2\\cos\\theta + \\tfrac12 + \\tfrac12\\cos2\\theta\\right)d\\theta = 2\\left(\\tfrac32\\cdot2\\pi\\right) = 6\\pi$.</p>`,
        tip:'Use $\\cos^2\\theta = \\tfrac12(1 + \\cos2\\theta)$. Over a full turn, the $\\cos\\theta$ and $\\cos2\\theta$ terms integrate to zero.' },
{ title:'Polar to Cartesian', marks:3, source:'In the style of OCR MEI Further Maths Y420',
        q:`<p>Find the Cartesian equation of the curve $r = 4\\cos\\theta$, and describe the curve.</p>`,
        a:`<p>Multiply by $r$: $r^2 = 4r\\cos\\theta$. Use $r^2 = x^2 + y^2$ and $x = r\\cos\\theta$: $x^2 + y^2 = 4x$.</p>
        <p>Complete the square: $(x - 2)^2 + y^2 = 4$. A circle with centre $(2, 0)$ and radius 2, passing through the pole.</p>`,
        tip:'Multiplying by $r$ is the standard trick: it turns $r\\cos\\theta$ and $r\\sin\\theta$ into $x$ and $y$.' },
      { title:'Area of one loop of a rose', marks:5, source:'In the style of OCR MEI Further Maths Y420',
        q:`<p>The curve $r = 3\\sin2\\theta$ has four loops. Find the exact area enclosed by the loop for which $0 \\le \\theta \\le \\tfrac\\pi2$.</p>`,
        a:`<p>$A = \\tfrac12\\displaystyle\\int_0^{\\pi/2} 9\\sin^2 2\\theta\\,d\\theta = \\tfrac94\\int_0^{\\pi/2}(1 - \\cos4\\theta)\\,d\\theta$.</p>
        <p>$= \\tfrac94\\left[\\theta - \\tfrac14\\sin4\\theta\\right]_0^{\\pi/2} = \\tfrac94\\cdot\\tfrac\\pi2 = \\dfrac{9\\pi}{8}$.</p>`,
        tip:'Find the limits by solving $r = 0$: here $\\sin2\\theta = 0$ at $\\theta = 0$ and $\\tfrac\\pi2$. Then use the double-angle identity to integrate $\\sin^2$.' }
    ], // end examples
  });
})();
