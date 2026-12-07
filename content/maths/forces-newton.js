/* Maths · Mechanics · Forces and Newton's laws */
(function(){
  Atlas.register('maths/forces-newton', {
    intro:'Draw a <b>force diagram</b>, resolve in sensible directions, and apply $F = ma$ to each object. If the object isn’t accelerating, the forces balance. Friction pushes against sliding, up to a limit $\\mu R$. For <b>connected particles</b> (a string, a tow bar, a pulley) write an equation for each part, or treat the whole system as one if you don’t need the internal force.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'fd', col:2, row:1, cls:'core', t:'Force diagram', x:'weight $mg$ · normal reaction · tension · thrust · friction · resistance' },
        { id:'n1', col:1, row:2, cls:'soft', t:'Newton’s 1st law', x:'no resultant force ⇔ constant velocity' },
        { id:'n2', col:2, row:2, cls:'core', t:'Newton’s 2nd law', x:'$F = ma$ (resultant force)' },
        { id:'n3', col:3, row:2, cls:'soft', t:'Newton’s 3rd law', x:'equal and opposite forces on two different bodies' },
        { id:'res', col:1, row:3, t:'Resolving', x:'along and perpendicular to a slope' },
        { id:'fr', col:2, row:3, t:'Friction', x:'$F \\le \\mu R$' },
        { id:'con', col:3, row:3, t:'Connected particles', x:'pulleys, towing · same acceleration · tension' },
      ],
      links:[ { from:'fd', to:'n1', label:'' }, { from:'fd', to:'n2', label:'' }, { from:'fd', to:'n3', label:'' }, { from:'n2', to:'res', label:'' }, { from:'n2', to:'fr', label:'' }, { from:'n3', to:'con', label:'', strong:true } ]
    },
    formulas:{ cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'Newton’s second law', items:[
          { id:'F', tex:'\\mathbf F=m\\mathbf a', label:'$\\mathbf F$ is the <b>resultant</b> force', src:'memorise' },
          { id:'W', tex:'W=mg', label:'weight', src:'memorise' } ]},
        { id:'g2', col:2, row:1, title:'On a slope at angle $\\alpha$', items:[
          { id:'along', tex:'mg\\sin\\alpha', label:'component of weight down the slope', src:'derived' },
          { id:'perp', tex:'R=mg\\cos\\alpha', label:'normal reaction, if no other forces perpendicular', src:'derived' } ]},
        { id:'g3', col:3, row:1, title:'Friction', items:[
          { id:'fr', tex:'F\\le\\mu R', label:'$F = \\mu R$ when sliding or about to slide (limiting)', src:'memorise' } ]},
      ],
      links:[ { from:'W', to:'along', label:'resolve', strong:true }, { from:'perp', to:'fr', label:'' } ],
      note:'<b>Pulley example:</b> 3 kg and 2 kg hanging either side of a smooth pulley. Whole system: $(3 - 2)g = 5a$, $a = 1.96$ m s⁻². For 2 kg: $T - 2g = 2a$, $T = 23.52$ N.'
    },
    graphs:[
      { title:'Block on a rough slope', plot:{ w:340, h:260, x:[-0.5,6.5], y:[-0.5,4.63], margin:{l:20,r:20,t:20,b:20}, noAxes:true,
          segs:[ {x1:0,y1:0,x2:6,y2:0,color:'ink',width:1.6},{x1:0,y1:0,x2:6,y2:3.46,color:'ink',width:1.6},{x1:6,y1:0,x2:6,y2:3.46,color:'ink',width:1.6},
                 {x1:3.2,y1:1.85,x2:3.2,y2:0.1,arrow:true,color:'pos',width:2.2,label:'$mg$',cls:'small'},
                 {x1:3.2,y1:1.85,x2:2.2,y2:3.58,arrow:true,color:'neg',width:2.2,label:'$R$',cls:'small'},
                 {x1:3.2,y1:1.85,x2:4.93,y2:2.85,arrow:true,color:'acc',width:2.2,label:'$F$',cls:'small'} ],
          points:[{x:3.2,y:1.85,r:5,color:'ink'}],
          labels:[{x:1.2,y:0.25,html:'$\\alpha = 30°$',cls:'small'},{x:2.2,y:1.75,html:'sliding ↓',cls:'small'}] },
        cap:'Sliding down: friction acts up the slope. Along: $mg\\sin\\alpha - \\mu R = ma$. Perpendicular: $R = mg\\cos\\alpha$. So $a = g(\\sin\\alpha - \\mu\\cos\\alpha)$.' },
    ],
    defs:[
      { term:'Newton’s first law', def:'A body stays at rest or moves with constant velocity unless acted on by a resultant force.' },
      { term:'Newton’s third law', def:'When one body exerts a force on another, the second exerts an equal and opposite force on the first.' },
      { term:'Smooth / light / inextensible', def:'No friction / mass ignored / doesn’t stretch — modelling assumptions.' },
    ],
    defsHint:'Modelling vocabulary.',
    examples:[
{ title:'Connected particles over a pulley', marks:5, source:'In the style of OCR MEI H640',
        q:`<p>A 3 kg block on a smooth horizontal table is joined by a light inextensible string over a smooth pulley at the edge to a 2 kg mass hanging freely. Find the acceleration and the tension. Use $g = 9.8\\text{ m s}^{-2}$.</p>`,
        a:`<p>Hanging mass: $2g - T = 2a$. Block: $T = 3a$.</p>
        <p>Add: $2g = 5a \\Rightarrow a = 3.92\\text{ m s}^{-2}$. $T = 3a = 11.8\\text{ N}$.</p>`,
        tip:'Write $F = ma$ for each object separately, in its own direction of motion. “Light, inextensible, smooth” mean: same tension throughout and same acceleration for both.' },
      { title:'Sliding down a rough slope', marks:5, source:'In the style of OCR MEI H640',
        q:`<p>A box slides down a rough slope inclined at $25^\\circ$; the coefficient of friction is 0.3. Find its acceleration. Use $g = 9.8\\text{ m s}^{-2}$.</p>`,
        a:`<p>Perpendicular to slope: $R = mg\\cos25^\\circ$. Friction $= \\mu R = 0.3mg\\cos25^\\circ$ (up the slope).</p>
        <p>Down the slope: $mg\\sin25^\\circ - 0.3mg\\cos25^\\circ = ma \\Rightarrow a = 9.8(\\sin25^\\circ - 0.3\\cos25^\\circ) = 1.48\\text{ m s}^{-2}$.</p>`,
        tip:'The mass cancels. Draw the force diagram first: weight, normal reaction, friction opposing motion.' },
{ title:'Person in a lift', marks:5, source:'In the style of OCR MEI H640 Paper 1',
        q:`<p>A lift of mass 500 kg carries a person of mass 70 kg. The lift is pulled up by a cable and accelerates upwards at 0.8 m s$^{-2}$. Take $g = 9.8$ m s$^{-2}$.</p>
        <p>(a) Find the tension in the cable. [2]</p>
        <p>(b) Find the force the floor of the lift exerts on the person. [2]</p>
        <p>(c) State the force the person exerts on the floor, and which of Newton’s laws you used. [1]</p>`,
        a:`<p><b>(a)</b> Whole system (570 kg), up positive: $T - 570g = 570 \\times 0.8 \\Rightarrow T = 570 \\times 10.6 = 6042 \\approx 6040\\text{ N}$.</p>
        <p><b>(b)</b> Person alone: $R - 70g = 70 \\times 0.8 \\Rightarrow R = 70 \\times 10.6 = 742\\text{ N}$.</p>
        <p><b>(c)</b> 742 N downwards, by Newton’s third law.</p>`,
        tip:'Choose your system on purpose: the whole lift for the cable tension, the person alone for the reaction. Draw a force diagram for each.' }
    ], // end examples
  });
})();
