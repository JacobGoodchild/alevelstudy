/* Further Maths · Y431 Mechanics Minor · Forces (friction, equilibrium, moments) */
(function(){
  Atlas.register('further-maths/fm-forces', {
    intro:'Something is in equilibrium when the forces <b>balance</b> (no acceleration) and, for a rigid body, the <b>turning effects balance</b> too (no spinning). Friction is the slippery one: it’s only as big as it needs to be, up to a limit $\\mu R$. When equilibrium breaks, the body either <b>slides</b> or <b>topples</b> — and you can work out which.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'fd', col:2, row:1, cls:'core', t:'Force diagram', x:'weight, normal reaction, friction, tension, thrust' },
        { id:'res', col:1, row:2, cls:'soft', t:'Resolve', x:'pick two perpendicular directions' },
        { id:'fr', col:2, row:2, cls:'soft', t:'Friction', x:'$F \\le \\mu R$ · $F = \\mu R$ when sliding or limiting' },
        { id:'mom', col:3, row:2, cls:'soft', t:'Moments', x:'force × perpendicular distance · couples' },
        { id:'pe', col:1, row:3, t:'Particle in equilibrium', x:'resultant zero · triangle of forces' },
        { id:'rb', col:3, row:3, t:'Rigid body in equilibrium', x:'resultant zero <b>and</b> total moment zero' },
        { id:'st', col:2, row:3, t:'Slide or topple?', x:'which limit is reached first' },
      ],
      links:[
        { from:'fd', to:'res', label:'' }, { from:'fd', to:'fr', label:'' }, { from:'fd', to:'mom', label:'' },
        { from:'res', to:'pe', label:'' }, { from:'mom', to:'rb', label:'', strong:true }, { from:'fr', to:'st', label:'' }, { from:'rb', to:'st', label:'' },
      ]
    },
    formulas:{ cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'Friction', items:[
          { id:'F', tex:'F\\le\\mu R', label:'$F = \\mu R$ when limiting or sliding', src:'memorise' },
          { id:'tan', tex:'\\mu=\\tan\\alpha', label:'on the point of slipping on a slope of angle $\\alpha$ (no other forces)', src:'derived' } ]},
        { id:'g2', col:2, row:1, title:'Moments', items:[
          { id:'M', tex:'\\text{moment}=Fd_\\perp', label:'$d_\\perp$ = perpendicular distance from axis to the line of action', src:'memorise' },
          { id:'cp', tex:'\\text{couple}=Fd', label:'equal, opposite, parallel forces $d$ apart: same moment about every point', src:'memorise' } ]},
        { id:'g3', col:3, row:1, title:'Equilibrium of a rigid body', items:[
          { id:'eq', tex:'\\sum F_x=0,\\ \\ \\sum F_y=0,\\ \\ \\sum M=0', label:'moments about <b>any</b> point you choose', src:'memorise' },
          { id:'3f', tex:'\\text{3 forces: concurrent or parallel}', label:'lines of action meet at one point (or are parallel)', src:'memorise', display:false } ]},
      ],
      links:[ { from:'F', to:'tan', label:'$R = mg\\cos\\alpha$, $F = mg\\sin\\alpha$' }, { from:'M', to:'eq', label:'' } ],
      note:'<b>Tip:</b> take moments about a point where an unknown force acts — that force then drops out. Normal reaction can’t be negative: if your working gives $R \\lt 0$, contact has been lost (e.g. the ladder has lifted off or the object is about to tip).'
    },
    graphs:[
      { title:'Friction as the pull increases', plot:{ w:320, h:230, x:[0,10], y:[0,6], xLabel:'applied force $P$', yLabel:'friction $F$', origin:'$0$',
          curves:[{ f:P=>Math.min(P,4), color:'acc', width:2.4 }],
          hlines:[{y:4,to:4,label:'$\\mu R$',labelX:-0.4}], vlines:[{x:4,to:4}],
          labels:[{x:1.6,y:2.4,html:'static: $F = P$',cls:'small'},{x:7.2,y:4.6,html:'sliding: $F = \\mu R$',cls:'small'}] },
        cap:'Friction matches the pull until it reaches its limit $\\mu R$. Beyond that the object slides and friction stays at $\\mu R$ (in this model).' },
      { title:'Cuboid on a slope: slide or topple?', plot:{ w:320, h:230, x:[0,90], y:[0,1.6], xLabel:'slope angle $\\alpha$ / °', yLabel:'$\\tan\\alpha$',
          curves:[{ f:a=>Math.tan(a*Math.PI/180), from:0, to:57, color:'acc' }],
          hlines:[{y:0.6,label:'$\\mu = 0.6$',labelX:80,cls:'small'},{y:1.0,label:'$w/h = 1.0$',labelX:80,cls:'small'}],
          vlines:[{x:Math.atan(0.6)*180/Math.PI,to:0.6},{x:45,to:1}],
          labels:[{x:8,y:0.5,html:'stays put',cls:'small'},{x:70,y:0.3,html:'here: slides first',cls:'small box'}] },
        cap:'Slides when $\\tan\\alpha > \\mu$; topples when $\\tan\\alpha > w/h$ (the vertical through $G$ passes outside the base). Whichever happens at the smaller angle wins. Here it slides at 31°, before toppling at 45°.' },
    ],
    defs:[
      { term:'Coefficient of friction, $\\mu$', def:'The ratio of the frictional force to the normal contact force when friction is limiting.' },
      { term:'Smooth', def:'Frictionless.' },
      { term:'Couple', def:'A pair of equal and opposite parallel forces whose lines of action are not the same. It has a turning effect but no resultant force; its moment is the same about every point.' },
      { term:'Equilibrium (rigid body)', def:'The resultant of all the applied forces is zero and the sum of their moments about any axis is zero.' },
    ],
    defsHint:'Wording based on the spec’s notes.',
    examples:[
{ title:'Slide or topple?', marks:5, source:'In the style of OCR MEI Further Maths Y431 Mechanics Minor',
        q:`<p>A uniform block 0.4 m wide and 1.0 m tall stands on a rough plank ($\\mu = 0.6$). The plank is slowly tilted. Determine whether the block slides or topples first.</p>`,
        a:`<p><b>Slides</b> when $\\tan\\theta > \\mu = 0.6$, i.e. $\\theta > 31.0^\\circ$.</p>
        <p><b>Topples</b> when the weight acts outside the lower edge: $\\tan\\theta > \\dfrac{\\text{half width}}{\\text{half height}} = \\dfrac{0.2}{0.5} = 0.4$, i.e. $\\theta > 21.8^\\circ$.</p>
        <p>$21.8^\\circ < 31.0^\\circ$, so it <b>topples</b> first.</p>`,
        tip:'Toppling: the line of action of the weight passes through the pivot edge.' },
      { title:'Forces in equilibrium', marks:4, source:'In the style of OCR MEI Further Maths Y431 Mechanics Minor',
        q:`<p>Forces $(3\\mathbf i + 4\\mathbf j)$ N, $(-5\\mathbf i + 2\\mathbf j)$ N and $\\mathbf F$ act on a particle in equilibrium. Find the magnitude of $\\mathbf F$ and its direction relative to $\\mathbf i$.</p>`,
        a:`<p>$\\mathbf F = -(3 - 5)\\mathbf i - (4 + 2)\\mathbf j = 2\\mathbf i - 6\\mathbf j$.</p>
        <p>$|\\mathbf F| = \\sqrt{40} = 6.32\\text{ N}$, at $\\arctan3 = 71.6^\\circ$ below the $\\mathbf i$ direction.</p>`,
        tip:'Equilibrium: the vector sum is zero.' },
{ title:'Horizontal force on a rough slope', marks:6, source:'In the style of OCR MEI Further Maths Y431 Mechanics Minor',
        q:`<p>A box of mass 5 kg rests on a rough plane inclined at $30^\\circ$ to the horizontal. The coefficient of friction is 0.2. A horizontal force $P$ N acts on the box, in the vertical plane containing the line of greatest slope. The box is on the point of sliding <b>down</b> the plane. Find $P$. ($g = 9.8$)</p>`,
        a:`<p>About to slide down, so friction acts <b>up</b> the slope and $F = \\mu R$.</p>
        <p>Perpendicular to the plane: $R = 5g\\cos30^\\circ + P\\sin30^\\circ = 42.44 + 0.5P$.</p>
        <p>Along the plane (up positive): $P\\cos30^\\circ + 0.2R = 5g\\sin30^\\circ = 24.5$.</p>
        <p>$0.866P + 0.2(42.44 + 0.5P) = 24.5 \\Rightarrow 0.966P = 16.01 \\Rightarrow P = 16.6\\text{ N}$.</p>`,
        tip:'A horizontal force on a slope has a component into the plane, which increases $R$ and therefore the friction. Resolve it both ways.' }
    ], // end examples
  });
})();
