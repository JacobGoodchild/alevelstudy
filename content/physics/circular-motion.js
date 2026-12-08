/* Physics · Component 1 · 1.5 Circular motion */
(function(){
  Atlas.register('physics/circular-motion', {
    intro:'Moving in a circle at steady speed is still <b>accelerating</b>, because the direction keeps changing. The acceleration points to the <b>centre</b>, so there must be a resultant force towards the centre — the centripetal force. It isn’t a new kind of force: it’s whatever force (tension, gravity, friction) is doing the job.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'ang', col:1, row:1, cls:'soft', t:'Angles in radians', x:'arc length ÷ radius' },
        { id:'w', col:2, row:1, cls:'soft', t:'Angular velocity $\\omega$', x:'angle per second · $\\omega = 2\\pi/T = 2\\pi f$' },
        { id:'v', col:3, row:1, cls:'soft', t:'Speed $v = \\omega r$', x:'along the circle (tangent)' },
        { id:'a', col:2, row:2, cls:'core', t:'Centripetal acceleration', x:'$a = v^2/r = \\omega^2r$, towards the centre' },
        { id:'F', col:2, row:3, cls:'core', t:'Centripetal force', x:'$F = mv^2/r$ — the <b>resultant</b> force, towards the centre' },
        { id:'src', col:3, row:3, t:'Provided by…', x:'tension, gravity, friction, normal force…' },
        { id:'shm', col:1, row:3, cls:'dashed', t:'Links to SHM and orbits', x:'same $\\omega$; gravity as centripetal force' },
      ],
      links:[
        { from:'ang', to:'w', label:'per second' }, { from:'w', to:'v', label:'$\\times r$' },
        { from:'v', to:'a', label:'direction changes' }, { from:'a', to:'F', label:'$\\times m$', strong:true }, { from:'F', to:'src', label:'' },
        { from:'w', to:'shm', label:'', dash:true, bend:-30 },
      ]
    },
    formulas:{ cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'How fast it turns', items:[
          { id:'w', tex:'\\omega=\\frac{\\theta}{t}', label:'rad s⁻¹', src:'booklet' },
          { id:'wT', tex:'\\omega=\\frac{2\\pi}{T}=2\\pi f', label:'one circuit = $2\\pi$ rad', src:'derived' },
          { id:'v', tex:'v=\\omega r', label:'', src:'booklet' } ]},
        { id:'g2', col:2, row:1, title:'Acceleration (towards centre)', items:[
          { id:'a1', tex:'a=\\frac{v^2}{r}', label:'', src:'booklet' },
          { id:'a2', tex:'a=\\omega^2r', label:'', src:'booklet' } ]},
        { id:'g3', col:3, row:1, title:'Force needed (towards centre)', items:[
          { id:'F1', tex:'F=\\frac{mv^2}{r}', label:'', src:'booklet' },
          { id:'F2', tex:'F=m\\omega^2r', label:'', src:'booklet' } ]},
      ],
      links:[
        { from:'v', to:'a1', label:'' }, { from:'a1', to:'F1', label:'$\\times m$', strong:true }, { from:'a2', to:'F2', label:'$\\times m$', strong:true },
      ]
    },
    graphs:[
      { title:'Velocity and acceleration in circular motion',
        plot:{ w:300, h:280, x:[-2.3,2.3], y:[-2.1,2.3], noAxes:true,
          params:[{ fx:t=>1.5*Math.cos(t), fy:t=>1.5*Math.sin(t), t:[0,2*Math.PI], color:'soft', dash:true, width:1.3 }],
          segs:[ {x1:1.5*Math.cos(0.8),y1:1.5*Math.sin(0.8),x2:1.5*Math.cos(0.8)-1.1*Math.sin(0.8),y2:1.5*Math.sin(0.8)+1.1*Math.cos(0.8),arrow:true,color:'neg',width:2},
                 {x1:1.5*Math.cos(0.8),y1:1.5*Math.sin(0.8),x2:0.55*Math.cos(0.8),y2:0.55*Math.sin(0.8),arrow:true,color:'pos',width:2},
                 {x1:0,y1:0,x2:1.5*Math.cos(0.8),y2:1.5*Math.sin(0.8),color:'soft',width:1} ],
          points:[{x:0,y:0,r:2.5,color:'ink'},{x:1.5*Math.cos(0.8),y:1.5*Math.sin(0.8),r:5,color:'ink'}],
          labels:[{x:0.15,y:2.0,html:'$v$ (tangent)',cls:'small'},{x:0.55,y:0.15,html:'$a$, $F$ to centre',cls:'small'},{x:0.75,y:-0.15,html:'$r$',cls:'small'}] },
        cap:'Velocity is along the tangent; acceleration and resultant force point to the centre, at right angles to the velocity — so the speed doesn’t change, only the direction.' },
    ],
    defs:[
      { term:'Period, $T$ (circular motion)', ref:'1.5 (a)', def:'Time taken for one complete circuit.' },
      { term:'Frequency, $f$', ref:'1.5 (a)', def:'The number of circuits or cycles per second.' },
      { term:'Radian', ref:'1.5 (b)', def:'A unit of angle equal to about 57.3°: the angle subtended at the centre of a circle by an arc equal in length to the radius.', unit:'rad' },
      { term:'Angular velocity, $\\omega$', ref:'1.5 (d)', def:'For an object describing a circle at uniform speed, the angle swept out by the radius in time $\\Delta t$ divided by $\\Delta t$: $\\omega = \\dfrac{\\Delta\\theta}{\\Delta t}$.', unit:'rad s⁻¹' },
    ],
    examples:[
{ title:'Whirling a sphere on a rod', marks:6, source:'In the style of Eduqas Component 1 (2022 Q4)',
        q:`<p>A $0.20\\text{ kg}$ sphere is whirled in a horizontal circle of radius $0.50\\text{ m}$ on a light steel rod. The steel breaks at a stress of $450\\text{ MPa}$ and the rod’s diameter is $1.2\\text{ mm}$.</p>
        <ol type="a"><li>Show that the largest tension the rod can take is about $500\\text{ N}$. [2]</li>
        <li>Calculate the largest number of revolutions per second before the rod breaks. [3]</li><li>State one assumption you made. [1]</li></ol>`,
        a:`<p><b>(a)</b> $A = \\pi(0.60\\times10^{-3})^2 = 1.13\\times10^{-6}\\text{ m}^2$. $F = \\sigma A = 450\\times10^6\\times1.13\\times10^{-6} = 509\\text{ N} \\approx 500\\text{ N}$ ✓</p>
        <p><b>(b)</b> $F = m\\omega^2r \\Rightarrow \\omega = \\sqrt{\\dfrac{F}{mr}} = \\sqrt{\\dfrac{500}{0.20\\times0.50}} = 70.7\\text{ rad s}^{-1}$. $f = \\dfrac{\\omega}{2\\pi} = 11\\text{ rev s}^{-1}$.</p>
        <p><b>(c)</b> E.g. the rod is horizontal and its own mass is negligible; the weight of the sphere is ignored (it actually needs a small vertical force too).</p>`,
        tip:'Convert revolutions per second with $\\omega = 2\\pi f$. The centripetal force isn’t a new force — here it <i>is</i> the tension.' },
      { title:'Car over a hump-backed bridge', marks:4, source:'In the style of Eduqas Component 1',
        q:`<p>A car drives over a hump-backed bridge whose top is part of a circle of radius $20\\text{ m}$. (a) Explain why the car feels lighter at the top. (b) Calculate the speed at which its wheels would just lose contact with the road.</p>`,
        a:`<p><b>(a)</b> At the top, the resultant force must point down, towards the centre: $mg - R = \\dfrac{mv^2}{r}$. So the reaction $R = mg - \\dfrac{mv^2}{r}$ is less than the weight.</p>
        <p><b>(b)</b> Contact is lost when $R = 0$: $mg = \\dfrac{mv^2}{r} \\Rightarrow v = \\sqrt{gr} = \\sqrt{9.81\\times20} = 14\\text{ m s}^{-1}$.</p>`,
        tip:'Always ask “which way is the centre?” — the resultant force points that way.' },
{ title:'Conical pendulum', marks:6, source:'In the style of Eduqas Component 1',
        q:`<p>A ball of mass 0.15 kg on a string of length 0.80 m moves in a horizontal circle. The string makes an angle of $30^\\circ$ with the vertical.</p>
        <p>(a) By considering vertical forces, calculate the tension in the string. [2]</p>
        <p>(b) Calculate the angular velocity of the ball, and the time for one revolution. [4]</p>`,
        a:`<p><b>(a)</b> No vertical acceleration: $T\\cos30^\\circ = mg \\Rightarrow T = \\dfrac{0.15 \\times 9.81}{\\cos30^\\circ} = 1.70\\text{ N}$.</p>
        <p><b>(b)</b> Radius $r = 0.80\\sin30^\\circ = 0.40\\text{ m}$. The horizontal part of the tension provides the centripetal force:</p>
        <p>$T\\sin30^\\circ = m\\omega^2 r \\Rightarrow \\omega^2 = \\dfrac{1.70 \\times 0.5}{0.15 \\times 0.40} = 14.2 \\Rightarrow \\omega = 3.76\\text{ rad s}^{-1}$.</p>
        <p>Period $= \\dfrac{2\\pi}{\\omega} = 1.67\\text{ s}$.</p>`,
        tip:'The radius of the circle is $L\\sin\\theta$, not the string length. Using $L$ as the radius is the most common slip.' },
{ title:'Swinging a bucket over your head', marks:3, source:'In the style of Eduqas Component 1',
        q:`<p>A bucket of water is swung in a vertical circle of radius $0.90\\text{ m}$. Explain why the water stays in at the top if the bucket moves fast enough, and calculate the minimum speed at the top.</p>`,
        a:`<p>At the top, the resultant force must point down, towards the centre, and equal $\\dfrac{mv^2}{r}$. Weight provides some or all of it; the bucket pushes down on the water for the rest.</p>
        <p>At the minimum speed the bucket pushes with zero force, so weight alone is enough: $mg = \\dfrac{mv^2}{r}$.</p>
        <p>$v = \\sqrt{gr} = \\sqrt{9.81 \\times 0.90} = 3.0\\text{ m s}^{-1}$. Any slower and gravity pulls the water into a tighter curve than the bucket follows, so it falls out.</p>`,
        tip:'The mass cancels, so the answer is the same for a full or half-full bucket.' }
    ], // end examples
  });
})();
