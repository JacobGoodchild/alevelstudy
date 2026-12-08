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
    ],
    examples:[
{ title:'Force on a current-carrying wire', marks:3, source:'In the style of Eduqas Component 3',
        q:`<p>A $5.0\\text{ cm}$ length of wire carrying $3.0\\text{ A}$ sits in a uniform field of $0.15\\text{ T}$. Calculate the force when the wire is (a) at right angles to the field and (b) at $30^\\circ$ to the field. State the rule that gives the direction.</p>`,
        a:`<p><b>(a)</b> $F = BIl\\sin\\theta = 0.15\\times3.0\\times0.050\\times1 = 0.0225\\text{ N} \\approx 0.023\\text{ N}$.</p>
        <p><b>(b)</b> $\\sin30^\\circ = 0.5$, so $F = 0.011\\text{ N}$. Direction: Fleming’s <b>left-hand</b> rule (the force is perpendicular to both the wire and the field).</p>`,
        tip:'$\\theta$ is the angle between the <b>wire</b> and the <b>field</b>. Parallel to the field → no force.' },
      { title:'Protons in a magnetic field (cyclotron/synchrotron)', marks:6, source:'In the style of Eduqas Component 3 (synchrotron questions)',
        q:`<p>Protons moving at $2.0\\times10^{6}\\text{ m s}^{-1}$ enter a uniform magnetic field of $0.40\\text{ T}$ at right angles.</p>
        <ol type="a"><li>Calculate the radius of their circular path. [3]</li>
        <li>Show that the time for one orbit does not depend on the speed, and calculate the orbit frequency. [3]</li></ol>`,
        a:`<p><b>(a)</b> The magnetic force provides the centripetal force: $Bqv = \\dfrac{mv^2}{r} \\Rightarrow r = \\dfrac{mv}{Bq} = \\dfrac{(1.67\\times10^{-27})(2.0\\times10^6)}{(0.40)(1.60\\times10^{-19})} = 0.052\\text{ m}$.</p>
        <p><b>(b)</b> $T = \\dfrac{2\\pi r}{v} = \\dfrac{2\\pi m}{Bq}$ — the $v$ cancels. $f = \\dfrac{Bq}{2\\pi m} = \\dfrac{(0.40)(1.60\\times10^{-19})}{2\\pi(1.67\\times10^{-27})} = 6.1\\times10^{6}\\text{ Hz}$.</p>
        <p>This is why a cyclotron can use a fixed-frequency alternating p.d. In a synchrotron, $r$ is kept fixed, so $B$ must be increased as the particles speed up.</p>`,
        tip:'A magnetic force is always at right angles to the motion: it changes direction, never speed, so it does no work.' },
      { title:'Hall probe', marks:4, source:'In the style of Eduqas Component 3',
        q:`<p>(a) Explain how a Hall voltage is set up across a thin slice of semiconductor carrying a current in a magnetic field. [3] (b) Explain why the Hall voltage is proportional to $B$ if the current is kept constant. [1]</p>`,
        a:`<p><b>(a)</b> The charge carriers move along the slice. The magnetic field exerts a force $Bqv$ on them at right angles to their motion (Fleming’s left-hand rule), pushing them to one side. Charge builds up on that side (and the opposite charge on the other side), creating a p.d. and an electric field across the slice. This builds up until the electric force $qE$ balances the magnetic force: a steady Hall voltage.</p>
        <p><b>(b)</b> At balance $qV_H/d = Bqv$, so $V_H = Bvd$. With constant current the drift velocity $v$ is constant, so $V_H \\propto B$.</p>`,
        tip:'Semiconductors are used because they have far fewer charge carriers (small $n$), so $v$ and $V_H$ are much bigger than in a metal.' },
{ title:'Force between two parallel wires', marks:4, source:'In the style of Eduqas Component 3',
        q:`<p>Two long, straight, parallel wires are $5.0\\text{ cm}$ apart in air. One carries $4.0\\text{ A}$ and the other $6.0\\text{ A}$, in the same direction. ($\\mu_0 = 4\\pi\\times10^{-7}\\text{ H m}^{-1}$) Calculate the force on each metre of the second wire, and state whether the wires attract or repel.</p>`,
        a:`<p>Field of the first wire at the second: $B = \\dfrac{\\mu_0 I}{2\\pi a} = \\dfrac{4\\pi\\times10^{-7} \\times 4.0}{2\\pi \\times 0.050} = 1.6\\times10^{-5}\\text{ T}$.</p>
        <p>Force per metre on the second wire: $\\dfrac{F}{l} = BI = 1.6\\times10^{-5} \\times 6.0 = 9.6\\times10^{-5}\\text{ N m}^{-1}$.</p>
        <p>Currents in the same direction attract.</p>`,
        tip:'By Newton’s third law the first wire feels exactly the same size of force, even though the currents are different.' }
    ], // end examples
  });
})();
