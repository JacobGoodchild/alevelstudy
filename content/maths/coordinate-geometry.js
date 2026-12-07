/* Maths · Pure · Coordinate geometry */
(function(){
  const box = (x0,x1,y0, extra) => { const w=320,h=300,m={l:24,r:20,t:20,b:24}; const y1=y0+(x1-x0)*(h-m.t-m.b)/(w-m.l-m.r);
    return Object.assign({ w,h,x:[x0,x1],y:[y0,y1],margin:m }, extra||{}); };
  Atlas.register('maths/coordinate-geometry', {
    intro:'Straight lines need a <b>gradient</b> and a point. Circles need a <b>centre</b> and a <b>radius</b> — complete the square to find them. Circle facts (a tangent is perpendicular to the radius; the perpendicular bisector of a chord passes through the centre) turn into gradient calculations. Parametric equations describe a curve by giving $x$ and $y$ separately in terms of $t$.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'line', col:1, row:1, cls:'core', t:'Straight lines', x:'$y - y_1 = m(x - x_1)$' },
        { id:'grad', col:1, row:2, cls:'soft', t:'Gradients', x:'parallel: equal · perpendicular: $m_1m_2 = -1$' },
        { id:'circ', col:2, row:1, cls:'core', t:'Circles', x:'$(x-a)^2 + (y-b)^2 = r^2$' },
        { id:'facts', col:2, row:2, cls:'soft', t:'Circle facts', x:'tangent ⟂ radius · angle in semicircle 90° · ⟂ bisector of chord through centre' },
        { id:'int', col:3, row:2, t:'Intersections', x:'substitute → quadratic → discriminant' },
        { id:'par', col:3, row:1, cls:'soft', t:'Parametric equations', x:'$x = f(t)$, $y = g(t)$ · eliminate $t$ for Cartesian' },
      ],
      links:[ { from:'line', to:'grad', label:'' }, { from:'circ', to:'facts', label:'' }, { from:'grad', to:'facts', label:'', strong:true }, { from:'circ', to:'int', label:'' }, { from:'par', to:'int', label:'' } ]
    },
    formulas:{ cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'Lines', items:[
          { id:'m', tex:'m=\\frac{y_2-y_1}{x_2-x_1}', label:'', src:'memorise' },
          { id:'eq', tex:'y-y_1=m(x-x_1)', label:'also $ax + by + c = 0$', src:'memorise' },
          { id:'perp', tex:'m_1m_2=-1', label:'perpendicular', src:'memorise' } ]},
        { id:'g2', col:2, row:1, title:'Distance and midpoint', items:[
          { id:'d', tex:'d=\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}', label:'', src:'memorise' },
          { id:'mid', tex:'\\left(\\tfrac{x_1+x_2}2,\\ \\tfrac{y_1+y_2}2\\right)', label:'midpoint', src:'memorise' } ]},
        { id:'g3', col:3, row:1, title:'Circles', items:[
          { id:'c', tex:'(x-a)^2+(y-b)^2=r^2', label:'centre $(a, b)$, radius $r$', src:'memorise' },
          { id:'cg', tex:'x^2+y^2+2gx+2fy+c=0', label:'complete the square: centre $(-g, -f)$, $r = \\sqrt{g^2+f^2-c}$', src:'derived' } ]},
      ],
      links:[ { from:'m', to:'eq', label:'' }, { from:'eq', to:'perp', label:'' }, { from:'d', to:'c', label:'Pythagoras', strong:true }, { from:'c', to:'cg', label:'expand' } ],
      note:'None of these are in the formulae list.'
    },
    graphs:[
      { title:'Tangent to a circle', plot: box(-1,7,-1,{ xLabel:'$x$', yLabel:'$y$',
          params:[{ fx:t=>3+2.5*Math.cos(t), fy:t=>2+2.5*Math.sin(t), t:[0,2*Math.PI], color:'acc' }],
          segs:[ {x1:3,y1:2,x2:4.5,y2:4,color:'pos',width:2}, {x1:4.5-2.4,y1:4+1.8,x2:4.5+2.4,y2:4-1.8,color:'neg',width:2} ],
          points:[{x:3,y:2,label:'$C(3, 2)$',dx:-0.4,dy:-0.45},{x:4.5,y:4,label:'$P(4.5, 4)$',dx:0.9,dy:0.35}] }),
        cap:'Radius $CP$ has gradient $\\tfrac{2}{1.5} = \\tfrac43$, so the tangent at $P$ has gradient $-\\tfrac34$: $y - 4 = -\\tfrac34(x - 4.5)$.' },
      { title:'Parametric: $x = t^2$, $y = 2t$', plot:{ w:320, h:300, x:[-0.5,5], y:[-4.5,4.5], xLabel:'$x$', yLabel:'$y$',
          params:[{ fx:t=>t*t, fy:t=>2*t, t:[-2.2,2.2], color:'acc' }],
          points:[-2,-1,0,1,2].map(t=>({x:t*t,y:2*t,label:`$t=${t}$`,dx:0.55,dy:0})) },
        cap:'Eliminate $t$: $t = y/2$, so $x = y^2/4$, i.e. $y^2 = 4x$ — a parabola on its side.' },
    ],
    examples:[
{ title:'Circle: centre, radius, tangent', marks:6, source:'In the style of OCR MEI H640 Paper 2 (2023 Q2)',
        q:`<p>A circle has equation $x^2 + y^2 - 6x + 10y + 9 = 0$. (a) Find the centre and radius. [3] (b) Show that $(6, -1)$ lies on the circle and find the equation of the tangent there, in the form $ax + by = c$. [3]</p>`,
        a:`<p><b>(a)</b> Complete the square: $(x-3)^2 - 9 + (y+5)^2 - 25 + 9 = 0 \\Rightarrow (x-3)^2 + (y+5)^2 = 25$. Centre $(3, -5)$, radius $5$.</p>
        <p><b>(b)</b> $(6-3)^2 + (-1+5)^2 = 9 + 16 = 25$ ✓. Gradient of radius $= \\dfrac{-1-(-5)}{6-3} = \\dfrac43$, so tangent gradient $= -\\dfrac34$.</p>
        <p>$y + 1 = -\\tfrac34(x - 6) \\Rightarrow 4y + 4 = -3x + 18 \\Rightarrow 3x + 4y = 14$.</p>`,
        tip:'Tangent ⟂ radius: multiply gradients to get −1.' },
      { title:'Line meets curve (detailed reasoning)', marks:5, source:'In the style of OCR MEI H640 (“In this question you must show detailed reasoning”)',
        q:`<p><b>In this question you must show detailed reasoning.</b> Find the coordinates of the points where the line $y = 2x - 4$ meets the curve $y = x^2 - 3x + 2$.</p>`,
        a:`<p>$x^2 - 3x + 2 = 2x - 4 \\Rightarrow x^2 - 5x + 6 = 0 \\Rightarrow (x-2)(x-3) = 0$.</p>
        <p>$x = 2$: $y = 0$. $x = 3$: $y = 2$. Points $(2, 0)$ and $(3, 2)$.</p>`,
        tip:'“Detailed reasoning” means a calculator answer alone scores nothing — show the equation, its factorisation (or formula), and both $y$ values.' },
{ title:'Perpendicular bisector and an area', marks:6, source:'In the style of OCR MEI H640 Paper 1',
        q:`<p>$A$ is $(1, 2)$ and $B$ is $(7, 6)$.</p>
        <p>(a) Find the equation of the perpendicular bisector of $AB$. [3]</p>
        <p>(b) The perpendicular bisector meets the $x$-axis at $C$. Find the exact area of triangle $ABC$. [3]</p>`,
        a:`<p><b>(a)</b> Midpoint $M = (4, 4)$. Gradient of $AB = \\dfrac{6 - 2}{7 - 1} = \\dfrac23$, so the perpendicular gradient is $-\\dfrac32$.</p>
        <p>$y - 4 = -\\tfrac32(x - 4) \\Rightarrow y = -\\tfrac32x + 10$ (or $3x + 2y = 20$).</p>
        <p><b>(b)</b> $y = 0 \\Rightarrow x = \\tfrac{20}{3}$, so $C = \\left(\\tfrac{20}3, 0\\right)$. $CM$ is perpendicular to $AB$, so it is the height of the triangle.</p>
        <p>$AB = \\sqrt{6^2 + 4^2} = \\sqrt{52}$, $CM = \\sqrt{\\left(\\tfrac83\\right)^2 + 4^2} = \\dfrac{\\sqrt{208}}{3}$.</p>
        <p>Area $= \\tfrac12 \\times \\sqrt{52} \\times \\dfrac{\\sqrt{208}}{3} = \\tfrac12 \\times \\dfrac{104}{3} = \\dfrac{52}{3}$.</p>`,
        tip:'The perpendicular bisector passes through the midpoint at right angles, so $CM$ is the height of the triangle for free.' }
    ], // end examples
  });
})();
