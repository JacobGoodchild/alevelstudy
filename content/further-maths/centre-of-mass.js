/* Further Maths · Y431 Mechanics Minor · Centre of mass */
(function(){
  const box = (x0,x1,y0, extra) => { const w=320,h=280,m={l:24,r:20,t:20,b:24}; const y1=y0+(x1-x0)*(h-m.t-m.b)/(w-m.l-m.r);
    return Object.assign({ w,h,x:[x0,x1],y:[y0,y1],margin:m,origin:'$O$' }, extra||{}); };
  const poly = (P, color) => P.map((p,i)=>{ const q=P[(i+1)%P.length]; return {x1:p[0],y1:p[1],x2:q[0],y2:q[1],color,width:2}; });
  // L-shape: 6x2 base + 2x4 upright on the left. Areas 12 and 8.
  const gx = (12*3 + 8*1)/20, gy = (12*1 + 8*4)/20;
  Atlas.register('further-maths/centre-of-mass', {
    intro:'The centre of mass is the <b>balance point</b>: for moments, you can pretend all the weight acts there. Find it for a group of particles by taking a weighted average of positions. For a composite shape, treat each simple piece as a particle at its own centre — and treat a hole as <b>negative</b> mass.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'g', col:2, row:1, cls:'core', t:'Centre of mass $G$', x:'weight acts here for taking moments' },
        { id:'pts', col:1, row:2, cls:'soft', t:'System of particles', x:'weighted average of positions' },
        { id:'sym', col:2, row:2, cls:'soft', t:'By symmetry', x:'rod, rectangle, circle, sphere, cuboid' },
        { id:'tri', col:3, row:2, cls:'soft', t:'Triangle lamina', x:'⅔ of the way down each median' },
        { id:'comp', col:2, row:3, cls:'core', t:'Composite bodies', x:'each part as a particle · holes subtract' },
        { id:'hang', col:1, row:4, t:'Suspended', x:'hangs with $G$ directly below the pivot' },
        { id:'top', col:3, row:4, t:'Toppling', x:'topples when the vertical through $G$ leaves the base' },
      ],
      links:[
        { from:'g', to:'pts', label:'' }, { from:'g', to:'sym', label:'' }, { from:'g', to:'tri', label:'' },
        { from:'pts', to:'comp', label:'', strong:true }, { from:'sym', to:'comp', label:'' }, { from:'tri', to:'comp', label:'' },
        { from:'comp', to:'hang', label:'' }, { from:'comp', to:'top', label:'' },
      ]
    },
    formulas:{ cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'Particles', items:[
          { id:'x', tex:'\\left(\\sum m_i\\right)\\bar x=\\sum m_ix_i', label:'same for $\\bar y$, $\\bar z$', src:'memorise' },
          { id:'v', tex:'\\left(\\sum m_i\\right)\\bar{\\mathbf r}=\\sum m_i\\mathbf r_i', label:'vector form', src:'memorise' } ]},
        { id:'g2', col:2, row:1, title:'Standard shapes', items:[
          { id:'rod', tex:'\\text{rod, rectangle: centre}', label:'by symmetry', src:'memorise', display:false },
          { id:'tri', tex:'\\left(\\frac{x_1+x_2+x_3}{3},\\ \\frac{y_1+y_2+y_3}{3}\\right)', label:'triangular lamina: average of the vertices', src:'memorise' } ]},
        { id:'g3', col:3, row:1, title:'Hanging and toppling', items:[
          { id:'hang', tex:'\\tan\\theta=\\frac{\\text{horizontal offset of }G}{\\text{distance below pivot}}', label:'angle a suspended lamina hangs at', src:'derived', display:false },
          { id:'top', tex:'\\tan\\alpha>\\frac{w}{h}\\Rightarrow\\text{topples}', label:'cuboid, base width $w$, $G$ at height $h/2$ — on a slope (if it doesn’t slide first)', src:'derived' } ]},
      ],
      links:[ { from:'x', to:'tri', label:'' }, { from:'x', to:'hang', label:'' } ],
      note:'Composite body as a table: one row per part (mass or area, $\\bar x$, $\\bar y$), a row for the whole, then $\\sum m\\bar x$ for both. A hole is a row with negative mass.'
    },
    graphs:[
      { title:'L-shaped lamina', plot: box(-0.6,7,-0.6,{ xLabel:'$x$', yLabel:'$y$',
          segs: poly([[0,0],[6,0],[6,2],[2,2],[2,6],[0,6]],'acc').concat([{x1:2,y1:0,x2:2,y2:2,color:'soft',dash:true,width:1}]),
          points:[{x:3,y:1,r:3,color:'soft',label:'$(3,1)$',dx:0.9,dy:0},{x:1,y:4,r:3,color:'soft',label:'$(1,4)$',dx:0.9,dy:0},{x:gx,y:gy,r:5,color:'pos',label:'$G$',dx:0.4,dy:0.3}],
          ticks:{ x:[2,4,6].map(v=>({v})), y:[2,4,6].map(v=>({v})) } }),
        cap:`Split into a 6 × 2 rectangle (area 12, centre (3, 1)) and a 2 × 4 rectangle (area 8, centre (1, 4)). $\\bar x = \\dfrac{12\\cdot3 + 8\\cdot1}{20} = 2.2$, $\\bar y = \\dfrac{12\\cdot1 + 8\\cdot4}{20} = 2.2$. Note $G$ is outside the shape.` },
    ],
    defs:[
      { term:'Centre of mass', def:'The point at which the whole weight of a body may be taken to act, for the purpose of calculating its moment.' },
      { term:'Uniform', def:'Mass is spread evenly, so the centre of mass can be found by symmetry.' },
      { term:'Lamina', def:'A flat object whose thickness can be ignored.' },
    ],
    defsHint:'Terms you need to use correctly.',
    examples:[
{ title:'Lamina with a piece removed', marks:7, source:'In the style of OCR MEI Further Maths Y431',
        q:`<p>A uniform rectangle OABC has O at the origin, A at $(6, 0)$ and C at $(0, 4)$. The square with corners $(4, 2)$, $(6, 2)$, $(6, 4)$, $(4, 4)$ is removed. (a) Find the centre of mass of the remaining lamina. [4] (b) The lamina is hung freely from O. Find the angle between OA and the vertical. [3]</p>`,
        a:`<p><b>(a)</b> Rectangle: area 24, centre $(3, 2)$. Square: area 4, centre $(5, 3)$. Remainder: area 20.</p>
        <p>$20\\bar x = 24(3) - 4(5) = 52 \\Rightarrow \\bar x = 2.6$; $20\\bar y = 24(2) - 4(3) = 36 \\Rightarrow \\bar y = 1.8$. G = $(2.6, 1.8)$.</p>
        <p><b>(b)</b> Hanging from O, G is directly below O. Angle between OA and OG $= \\arctan\\dfrac{1.8}{2.6} = 34.7^\\circ$ — this is the angle between OA and the vertical.</p>`,
        tip:'Removed parts count as negative mass. In a hanging question, draw the line from the pivot to G — it is vertical.' },
      { title:'Centre of mass by integration', marks:5, source:'In the style of OCR MEI Further Maths Y431',
        q:`<p>Find the centre of mass of the uniform lamina bounded by $y = x^2$, the $x$-axis and $x = 2$.</p>`,
        a:`<p>Area $= \\int_0^2x^2dx = \\tfrac83$. $\\bar x = \\dfrac{\\int_0^2x\\cdot x^2dx}{8/3} = \\dfrac{4}{8/3} = 1.5$.</p>
        <p>$\\bar y = \\dfrac{\\int_0^2\\tfrac12y^2dx}{8/3} = \\dfrac{\\tfrac12\\int_0^2x^4dx}{8/3} = \\dfrac{3.2}{8/3} = 1.2$. G = $(1.5, 1.2)$.</p>`,
        tip:'For $\\bar y$, each vertical strip has its centre at height $y/2$ — hence the $\\tfrac12y^2$.' }
    ], // end examples
  });
})();
