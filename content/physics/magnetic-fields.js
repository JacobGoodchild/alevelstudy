/* Physics · Component 3 · 3.9 Magnetic fields */
(function(){
  Atlas.register('physics/magnetic-fields', {
    intro:'A magnetic field pushes on <b>moving charge</b> — a current in a wire, or a single charged particle — at right angles to both the field and the motion. That sideways push gives the motor effect, the Hall voltage and circular paths of charged particles. Currents also <b>make</b> magnetic fields, so two currents push or pull on each other.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'B', col:2, row:1, cls:'core', t:'Magnetic field $B$', x:'defined by $B = F/Il$ (wire ⟂ field) · unit T' },
        { id:'wire', col:1, row:2, cls:'soft', t:'Force on a wire', x:'$F = BIl\\sin\\theta$ · Fleming’s left hand rule' },
        { id:'q', col:2, row:2, cls:'soft', t:'Force on a charge', x:'$F = Bqv\\sin\\theta$ · always ⟂ velocity' },
        { id:'make', col:3, row:2, cls:'soft', t:'Currents make fields', x:'wire $B = \\mu_0I/2\\pi a$ · solenoid $B = \\mu_0nI$' },
        { id:'hall', col:1, row:3, t:'Hall voltage', x:'charges pushed to one side: $V_H \\propto B$' },
        { id:'circ', col:2, row:3, t:'Circular paths', x:'$Bqv = mv^2/r$ → $r = mv/Bq$' },
        { id:'acc', col:2, row:4, t:'Accelerators', x:'linac · cyclotron · synchrotron' },
        { id:'pair', col:3, row:3, t:'Force between wires', x:'same direction attract; opposite repel' },
        { id:'beam', col:1, row:4, t:'Crossed fields', x:'$E$ and $B$ balance when $v = E/B$' },
      ],
      links:[
        { from:'B', to:'wire', label:'' }, { from:'B', to:'q', label:'' }, { from:'B', to:'make', label:'' },
        { from:'wire', to:'q', label:'$I = nAve$', arrow:'both' }, { from:'q', to:'hall', label:'' }, { from:'q', to:'circ', label:'' },
        { from:'circ', to:'acc', label:'' }, { from:'make', to:'pair', label:'+ force on wire' }, { from:'q', to:'beam', label:'', bend:20 },
      ]
    },
    formulas:{ cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'Forces in a field', items:[
          { id:'Fw', tex:'F=BIl\\sin\\theta', label:'$\\theta$ = angle between wire and field', src:'booklet' },
          { id:'Fq', tex:'F=Bqv\\sin\\theta', label:'$\\theta$ = angle between velocity and field', src:'booklet' } ]},
        { id:'g2', col:2, row:1, title:'Fields made by currents', items:[
          { id:'Bw', tex:'B=\\frac{\\mu_0I}{2\\pi a}', label:'long straight wire, distance $a$', src:'booklet' },
          { id:'Bs', tex:'B=\\mu_0nI', label:'inside a long solenoid, $n$ = turns per metre', src:'booklet' } ]},
        { id:'g3', col:3, row:1, title:'Charged particles', items:[
          { id:'r', tex:'r=\\frac{mv}{Bq}', label:'from $Bqv = mv^2/r$', src:'derived' },
          { id:'T', tex:'T=\\frac{2\\pi m}{Bq}', label:'period doesn’t depend on speed — why a cyclotron works', src:'derived' },
          { id:'vs', tex:'v=\\frac{E}{B}', label:'velocity selector: $Eq = Bqv$', src:'derived' } ]},
        { id:'g4', col:1, row:2, title:'Hall effect', items:[
          { id:'I', tex:'I=nAve', label:'', src:'booklet' },
          { id:'VH', tex:'V_H=\\frac{BI}{nte}', label:'$t$ = thickness in the $B$ direction · not required: just know $V_H\\propto B$', src:'derived' } ]},
      ],
      links:[
        { from:'Fq', to:'r', label:'$=mv^2/r$', strong:true }, { from:'Fq', to:'VH', label:'$Bev = eV_H/d$' },
        { from:'Bw', to:'Fw', label:'field of one wire on the other' },
      ],
      note:'Directions: for a <b>negative</b> charge, reverse the current direction before using the left-hand rule. The force on a moving charge is always at right angles to its velocity, so it does no work: speed stays the same, only direction changes.'
    },
    graphs:[
      { title:'Field round a long straight wire', plot:{ w:320, h:240, x:[0,5], y:[0,1.2], xLabel:'$a$', yLabel:'$B$',
          curves:[{ f:a=>0.25/a, from:0.22, to:5, color:'acc', label:'$B\\propto 1/a$', labelAt:1.2, labelY:0.45 }] },
        cap:'Field falls as $1/a$ — not inverse square. Field lines are circles round the wire (right-hand grip rule).' },
      { title:'Charged particle in a field', plot:{ w:320, h:240, x:[-1.6,1.6], y:[-1.2,1.2], noAxes:true,
          params:[{ fx:t=>Math.cos(t), fy:t=>Math.sin(t), t:[0,2*Math.PI], color:'acc' }],
          segs:[ {x1:0,y1:-1,x2:0.95,y2:-1,arrow:true,color:'pos',width:1.8}, {x1:0,y1:-1,x2:0,y2:-0.35,arrow:true,color:'neg',width:1.8} ],
          labels:[{x:1.15,y:-1.0,html:'$v$'},{x:0.15,y:-0.5,html:'$F$'},{x:-1.3,y:1.0,html:'$\\otimes\\ B$ into page'},{x:0,y:0.1,html:'$r = \\dfrac{mv}{Bq}$'}] },
        cap:'Force always towards the centre, so the path is a circle. Faster or heavier → bigger circle; stronger field or more charge → smaller circle.' },
    ],
    defs:[
      { term:'Magnetic field, $B$ (magnetic flux density)', ref:'3.9 (b)', def:'A vector quantity. Its direction is that in which the North pole of a freely-pivoted magnet points. Its magnitude is defined by $B = \\dfrac{F}{Il}$, in which $F$ is the force on a length $l$ of wire carrying a current $I$, placed perpendicular to the direction of the field.', unit:'T (= N A⁻¹ m⁻¹)' },
      { term:'Hall voltage', ref:'3.9 (d)', def:'When a magnetic field, $B$, is applied to a conductor carrying a current $I$, at right angles to the field direction, a so-called Hall voltage appears across the specimen, at right angles to the $B$ and $I$ directions.' },
    ],
    extras:[
      { title:'Accelerators', html:`<div class="cards2">
        <div class="mini"><h3>Linear accelerator</h3><p>Tubes connected to alternating p.d. Particles accelerate across each gap; inside the tubes there’s no field. Tubes get longer as particles speed up so each gap crossing matches the a.c. timing.</p></div>
        <div class="mini"><h3>Cyclotron</h3><p>Two D-shaped halves in a uniform $B$; an alternating p.d. across the gap. Period $T = 2\\pi m/Bq$ doesn’t depend on speed, so a <b>fixed</b> frequency keeps in step as the spiral grows.</p></div>
        <div class="mini"><h3>Synchrotron</h3><p>Fixed-radius ring. As the particles speed up, $B$ is increased so that $r = mv/Bq$ stays the same (and the accelerating frequency is adjusted). Used for very high energies, e.g. the LHC.</p></div>
        <div class="mini"><h3>Specified practicals</h3><p>Force on a current: wire over a magnet on a top-pan balance; plot $F$ against $I$, gradient $= Bl$. Hall probe: measure $B$ e.g. against distance from a wire or along a solenoid.</p></div>
      </div>` }
    ]
  });
})();
