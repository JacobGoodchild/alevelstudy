/* Further Maths · Y435 Extra Pure · Multivariable calculus */
(function(){
  const box = (x0,x1,y0, extra) => { const w=320,h=300,m={l:24,r:20,t:20,b:24}; const y1=y0+(x1-x0)*(h-m.t-m.b)/(w-m.l-m.r);
    return Object.assign({ w,h,x:[x0,x1],y:[y0,y1],margin:m,origin:'' }, extra||{}); };
  // contours of z = x^2 - y^2
  const hyp = (c, col) => c>0
    ? [{ fx:t=>Math.sqrt(c)*Math.cosh(t), fy:t=>Math.sqrt(c)*Math.sinh(t), t:[-1.6,1.6], color:col },{ fx:t=>-Math.sqrt(c)*Math.cosh(t), fy:t=>Math.sqrt(c)*Math.sinh(t), t:[-1.6,1.6], color:col }]
    : [{ fx:t=>Math.sqrt(-c)*Math.sinh(t), fy:t=>Math.sqrt(-c)*Math.cosh(t), t:[-1.6,1.6], color:col },{ fx:t=>Math.sqrt(-c)*Math.sinh(t), fy:t=>-Math.sqrt(-c)*Math.cosh(t), t:[-1.6,1.6], color:col }];
  Atlas.register('further-maths/multivariable', {
    intro:'$z = f(x, y)$ is a <b>surface</b> — a landscape where $z$ is the height above the point $(x, y)$. Slice it horizontally to get <b>contours</b>; slice it vertically to get <b>sections</b>. Partial derivatives are the slopes along the $x$ and $y$ directions. Where both are zero you have a stationary point; and grad gives the normal, which leads to the normal line and tangent plane.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'surf', col:2, row:1, cls:'core', t:'Surface', x:'$z = f(x, y)$ or $g(x, y, z) = c$' },
        { id:'cont', col:1, row:2, cls:'soft', t:'Contours', x:'$f(x, y) = k$: level curves' },
        { id:'sec', col:3, row:2, cls:'soft', t:'Sections', x:'$z = f(a, y)$ or $z = f(x, b)$' },
        { id:'pd', col:2, row:2, cls:'core', t:'Partial derivatives', x:'$\\partial f/\\partial x$: treat $y$ as constant' },
        { id:'sp', col:1, row:3, t:'Stationary points', x:'$f_x = 0$ and $f_y = 0$ · max, min or saddle' },
        { id:'grad', col:3, row:3, cls:'soft', t:'grad $g$', x:'normal vector to the surface' },
        { id:'tp', col:3, row:4, t:'Tangent plane & normal line', x:'through the point, using the normal' },
      ],
      links:[
        { from:'surf', to:'cont', label:'slice across' }, { from:'surf', to:'sec', label:'slice down' }, { from:'surf', to:'pd', label:'' },
        { from:'pd', to:'sp', label:'both zero', strong:true }, { from:'pd', to:'grad', label:'' }, { from:'grad', to:'tp', label:'' },
      ]
    },
    formulas:{ cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'Partial derivatives', items:[
          { id:'fx', tex:'\\frac{\\partial z}{\\partial x},\\ \\frac{\\partial z}{\\partial y}', label:'differentiate with the other variable held constant', src:'memorise' },
          { id:'sp', tex:'\\frac{\\partial z}{\\partial x}=0 \\text{ and } \\frac{\\partial z}{\\partial y}=0', label:'stationary point (nature: method will be given)', src:'memorise' } ]},
        { id:'g2', col:2, row:1, title:'Grad', items:[
          { id:'g', tex:'\\nabla g=\\begin{pmatrix}\\partial g/\\partial x\\\\\\partial g/\\partial y\\\\\\partial g/\\partial z\\end{pmatrix}', label:'', src:'booklet' },
          { id:'gz', tex:'z=f(x,y):\\ \\nabla g=\\begin{pmatrix}\\partial f/\\partial x\\\\\\partial f/\\partial y\\\\-1\\end{pmatrix}', label:'taking $g = f(x, y) - z$', src:'booklet' } ]},
        { id:'g3', col:3, row:1, title:'At a point $\\mathbf a$ on the surface', items:[
          { id:'nl', tex:'\\mathbf r=\\mathbf a+\\mu\\,\\nabla g(\\mathbf a)', label:'normal line', src:'derived' },
          { id:'tpl', tex:'(\\mathbf r-\\mathbf a)\\cdot\\nabla g(\\mathbf a)=0', label:'tangent plane', src:'derived' } ]},
      ],
      links:[ { from:'fx', to:'g', label:'components', strong:true }, { from:'g', to:'gz', label:'' }, { from:'g', to:'nl', label:'' }, { from:'nl', to:'tpl', label:'' } ],
      note:'<b>Example:</b> $z = x^2 - y^2$. $\\partial z/\\partial x = 2x$, $\\partial z/\\partial y = -2y$: both zero only at $(0, 0, 0)$. Along the $x$-section it’s a minimum, along the $y$-section a maximum — so it’s a <b>saddle point</b>.'
    },
    graphs:[
      { title:'Contours of $z = x^2 - y^2$', plot: box(-3,3,-2.8,{ noAxes:false, xLabel:'$x$', yLabel:'$y$',
          params:[ ...hyp(1,'pos'), ...hyp(4,'pos'), ...hyp(-1,'neg'), ...hyp(-4,'neg') ],
          segs:[{x1:-2.8,y1:-2.8,x2:2.8,y2:2.8,color:'soft',dash:true,width:1.2},{x1:-2.8,y1:2.8,x2:2.8,y2:-2.8,color:'soft',dash:true,width:1.2}],
          labels:[{x:2.55,y:0.25,html:'$z=4$',cls:'small'},{x:1.25,y:0.25,html:'$z=1$',cls:'small'},{x:0.42,y:2.25,html:'$z=-4$',cls:'small'},{x:0.42,y:1.1,html:'$z=-1$',cls:'small'}] }),
        cap:'Red: $z > 0$ (hills to east and west). Blue: $z \\lt 0$ (valleys north and south). Dashed: $z = 0$. Contours crossing at the origin is the sign of a saddle.' },
      { title:'Sections $z = x^2 - b^2$ and $z = a^2 - y^2$', plot:{ w:320, h:280, x:[-3,3], y:[-6,6], xLabel:'$x$ or $y$', yLabel:'$z$',
          curves:[ { f:x=>x*x, color:'pos', label:'$y = 0$: $z = x^2$', labelAt:-2.0, labelY:5.2 }, { f:x=>x*x-4, color:'pos', dash:true, label:'$y = 2$', labelAt:2.6, labelY:1.0 },
                   { f:y=>-y*y, color:'neg', label:'$x = 0$: $z = -y^2$', labelAt:-1.9, labelY:-5.2 }, { f:y=>4-y*y, color:'neg', dash:true, label:'$x = 2$', labelAt:1.0, labelY:4.1 } ] },
        cap:'Sections through the saddle: up-facing parabolas one way, down-facing the other.' },
    ],
    defs:[
      { term:'Saddle point', def:'Any stationary point which is neither a maximum nor a minimum.' },
      { term:'Contour', def:'A curve $f(x, y) = k$ joining points on the surface at the same height $k$.' },
      { term:'Section', def:'The curve where the surface meets a vertical plane, e.g. $z = f(a, y)$ for the plane $x = a$.' },
    ],
    defsHint:'From the spec.',
    examples:[
{ title:'Stationary point on a surface', marks:7, source:'In the style of OCR MEI Further Maths Y435 (2023 Q1)',
        q:`<p>A surface is $z = x^2 + xy + y^2 - 3x$. Find the coordinates of its stationary point and the equation of the tangent plane at $(1, 1, 0)$.</p>`,
        a:`<p>$\\dfrac{\\partial z}{\\partial x} = 2x + y - 3$, $\\dfrac{\\partial z}{\\partial y} = x + 2y$. Both zero: $x = -2y$, $-4y + y = 3 \\Rightarrow y = -1$, $x = 2$. $z = 4 - 2 + 1 - 6 = -3$. Stationary point $(2, -1, -3)$.</p>
        <p>At $(1, 1)$: $z_x = 0$, $z_y = 3$. Tangent plane: $z - 0 = 0(x - 1) + 3(y - 1)$, i.e. $z = 3y - 3$.</p>`,
        tip:'Check the point lies on the surface first: $1 + 1 + 1 - 3 = 0$ ✓.' },
{ title:'Normal line and tangent plane to g(x, y, z) = c', marks:6, source:'In the style of OCR MEI Further Maths Y435',
        q:`<p>The surface $S$ has equation $x^2 + 2y^2 + z^2 = 7$.</p>
        <p>(a) Show that $P(1, 1, 2)$ lies on $S$ and find $\\nabla g$ at $P$, where $g = x^2 + 2y^2 + z^2$. [2]</p>
        <p>(b) Find the equation of the tangent plane to $S$ at $P$. [2]</p>
        <p>(c) The normal line to $S$ at $P$ meets the plane $z = 0$ at $Q$. Find $Q$. [2]</p>`,
        a:`<p><b>(a)</b> $1 + 2 + 4 = 7$ ✓. $\\nabla g = \\begin{pmatrix}2x\\\\4y\\\\2z\\end{pmatrix} = \\begin{pmatrix}2\\\\4\\\\4\\end{pmatrix}$ at $P$. A simpler normal is $\\begin{pmatrix}1\\\\2\\\\2\\end{pmatrix}$.</p>
        <p><b>(b)</b> $x + 2y + 2z = d$, and through $P$: $d = 1 + 2 + 4 = 7$. Tangent plane: $x + 2y + 2z = 7$.</p>
        <p><b>(c)</b> Normal line: $\\mathbf{r} = \\begin{pmatrix}1\\\\1\\\\2\\end{pmatrix} + t\\begin{pmatrix}1\\\\2\\\\2\\end{pmatrix}$. $z = 2 + 2t = 0 \\Rightarrow t = -1$, so $Q = (0, -1, 0)$.</p>`,
        tip:'grad $g$ at a point is a normal vector to the surface there. The tangent plane uses it as its normal; the normal line uses it as its direction.' },
      { title:'Sections and contours', marks:5, source:'In the style of OCR MEI Further Maths Y435',
        q:`<p>A surface has equation $z = x^2y - y^2$.</p>
        <p>(a) Find the equation of the section $x = 2$ and sketch it, stating the greatest value of $z$ on it. [3]</p>
        <p>(b) Describe the contour $z = 0$. [2]</p>`,
        a:`<p><b>(a)</b> $x = 2$: $z = 4y - y^2 = 4 - (y - 2)^2$. An upside-down parabola in the $y$–$z$ plane through $y = 0$ and $y = 4$, with greatest value $z = 4$ at $y = 2$.</p>
        <p><b>(b)</b> $x^2y - y^2 = 0 \\Rightarrow y(x^2 - y) = 0$. The contour is the line $y = 0$ (the $x$-axis) together with the parabola $y = x^2$, both in the plane $z = 0$.</p>`,
        tip:'A section fixes $x$ or $y$; a contour fixes $z$. Either way you get an ordinary 2-D curve, so sketch it with labelled axes.' }
    ], // end examples
  });
})();
