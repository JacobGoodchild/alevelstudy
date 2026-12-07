/* Physics · Component 1 · 1.1 Basic physics */
(function(){
  Atlas.register('physics/basic-physics', {
    intro:'The toolkit for everything else: <b>units</b> (and checking equations with them), <b>vectors</b> (adding and splitting them up), <b>density</b>, and the two conditions for <b>equilibrium</b> — no resultant force and no resultant moment.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'units', col:1, row:1, cls:'soft', t:'SI base units', x:'kg, m, s, A, mol, K' },
        { id:'homo', col:1, row:2, t:'Homogeneity', x:'both sides of a correct equation have the same base units' },
        { id:'sv', col:2, row:1, cls:'soft', t:'Scalars and vectors', x:'size only · size and direction' },
        { id:'add', col:2, row:2, t:'Adding vectors', x:'tip to tail; perpendicular → Pythagoras' },
        { id:'res', col:2, row:3, t:'Resolving', x:'split into perpendicular components $F\\cos\\theta$, $F\\sin\\theta$' },
        { id:'dens', col:1, row:3, t:'Density', x:'$\\rho = m/V$' },
        { id:'mom', col:3, row:1, cls:'soft', t:'Moments', x:'force × perpendicular distance' },
        { id:'cog', col:3, row:2, t:'Centre of gravity', x:'where the whole weight acts' },
        { id:'eq', col:3, row:3, cls:'core', t:'Equilibrium', x:'resultant force = 0 <b>and</b> resultant moment = 0' },
      ],
      links:[
        { from:'units', to:'homo', label:'check with' },
        { from:'sv', to:'add', label:'' }, { from:'add', to:'res', label:'reverse' },
        { from:'mom', to:'cog', label:'' }, { from:'cog', to:'eq', label:'' },
        { from:'res', to:'eq', label:'forces balance', strong:true },
      ]
    },
    formulas:{ cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'Density', items:[
          { id:'rho', tex:'\\rho=\\frac{m}{V}', label:'kg m⁻³ (or g cm⁻³)', src:'booklet' } ]},
        { id:'g2', col:2, row:1, title:'Vectors', items:[
          { id:'pyth', tex:'R=\\sqrt{F_1^2+F_2^2},\\ \\ \\tan\\theta=\\frac{F_2}{F_1}', label:'two perpendicular vectors', src:'memorise' },
          { id:'comp', tex:'F_x=F\\cos\\theta,\\ \\ F_y=F\\sin\\theta', label:'$\\theta$ measured from the $x$-direction', src:'memorise' } ]},
        { id:'g3', col:3, row:1, title:'Turning', items:[
          { id:'M', tex:'\\text{moment}=Fd', label:'$d$ = <b>perpendicular</b> distance from pivot to line of action. Unit N m (not J).', src:'memorise' },
          { id:'pom', tex:'\\textstyle\\sum\\text{clockwise}=\\sum\\text{anticlockwise}', label:'principle of moments (equilibrium)', src:'memorise' } ]},
      ],
      links:[ { from:'pyth', to:'comp', label:'reverse' }, { from:'M', to:'pom', label:'' } ],
      note:'<b>Prefixes</b> (data booklet): p $10^{-12}$, n $10^{-9}$, μ $10^{-6}$, m $10^{-3}$, c $10^{-2}$, k $10^3$, M $10^6$, G $10^9$, T $10^{12}$. <b>Homogeneity check:</b> e.g. $v^2=u^2+2ax$: m² s⁻² on both sides ✓. A homogeneous equation can still be wrong (a missing ½ doesn’t show up in units).'
    },
    graphs:[
      { title:'Resolving a force',
        plot:{ w:300, h:230, x:[-0.3,4.2], y:[-0.3,3], noAxes:true,
          segs:[ {x1:0,y1:0,x2:3.4,y2:2.3,arrow:true,color:'acc',width:2.4,label:'$F$',cls:'box'},
                 {x1:0,y1:0,x2:3.4,y2:0,arrow:true,color:'pos',width:1.8}, {x1:3.4,y1:0,x2:3.4,y2:2.3,arrow:true,color:'neg',width:1.8} ],
          params:[{ fx:t=>0.8*Math.cos(t), fy:t=>0.8*Math.sin(t), t:[0,Math.atan2(2.3,3.4)], color:'ink', width:1.2 }],
          labels:[{x:1.7,y:-0.2,html:'$F\\cos\\theta$'},{x:3.85,y:1.15,html:'$F\\sin\\theta$'},{x:1.0,y:0.25,html:'$\\theta$'}] },
        cap:'The two components add (tip to tail) to give back $F$. Use $\\cos$ for the side next to the angle.' },
      { title:'Moments on a beam',
        plot:{ w:300, h:230, x:[0,6], y:[0,4], noAxes:true,
          segs:[ {x1:0.4,y1:2,x2:5.6,y2:2,width:6,color:'#9a8f78'}, {x1:1,y1:3.4,x2:1,y2:2.15,arrow:true,color:'pos',width:2}, {x1:4.8,y1:3.4,x2:4.8,y2:2.15,arrow:true,color:'neg',width:2},
                 {x1:2.4,y1:1.0,x2:2.4,y2:1.85,width:1}, {x1:1,y1:1.3,x2:2.4,y2:1.3,both:true,width:1}, {x1:2.4,y1:1.3,x2:4.8,y2:1.3,both:true,width:1} ],
          points:[{x:2.4,y:1.9,r:6,color:'ink'}],
          labels:[{x:1,y:3.65,html:'$F_1$'},{x:4.8,y:3.65,html:'$F_2$'},{x:1.7,y:1.0,html:'$d_1$',cls:'small'},{x:3.6,y:1.0,html:'$d_2$',cls:'small'},{x:2.4,y:0.65,html:'pivot',cls:'small'}] },
        cap:'Balanced when $F_1d_1 = F_2d_2$. For a uniform beam, its weight acts at its midpoint (centre of gravity). Uniform cylinder, sphere, cuboid: centre of gravity at the geometric centre.' },
    ],
    defs:[
      { term:'Scalar', ref:'1.1 (d)', def:'A quantity that has magnitude only.' },
      { term:'Vector', ref:'1.1 (d)', def:'A quantity that has magnitude and direction.' },
      { term:'Resolving a vector', ref:'1.1 (f)', def:'Finding vectors (components) in particular directions which add together vectorially to make the original vector, and so together are equivalent to it.' },
      { term:'Density', ref:'1.1 (g)', def:'$\\rho = \\dfrac{\\text{mass}}{\\text{volume}}$, where mass and volume apply to any sample of the material.', unit:'kg m⁻³ or g cm⁻³' },
      { term:'Moment (torque) of a force', ref:'1.1 (h)', def:'The force × the perpendicular distance from the point to the line of action of the force.', unit:'N m (not J)' },
      { term:'Principle of moments', ref:'1.1 (i)', def:'For a system to be in equilibrium, Σ anticlockwise moments about a point = Σ clockwise moments about the same point.' },
      { term:'Centre of gravity', ref:'1.1 (j)', def:'The single point within a body at which the entire weight of the body may be considered to act.' },
    ],
    extras:[
      { title:'Specified practicals', html:`<div class="cards2">
        <div class="mini"><h3>Density of solids</h3><p>Mass on a balance; volume from measured dimensions (callipers/micrometer) or by displacement for irregular shapes.</p></div>
        <div class="mini"><h3>Unknown mass by moments</h3><p>Balance the unknown against a known mass on a metre rule; measure the distances from the pivot and use the principle of moments.</p></div>
        <div class="mini"><h3>Scalars vs vectors</h3><p>Scalars: speed, distance, time, mass, density, pressure, energy. Vectors: displacement, velocity, acceleration, force, momentum.</p></div>
      </div>` }
    ],
    examples:[
{ title:'Plank against a smooth wall', marks:7, source:'In the style of Eduqas Component 1 (2022 Q1)',
        q:`<p>A uniform plank of length $4.0\\text{ m}$ and weight $150\\text{ N}$ leans against a smooth vertical wall, making $55^\\circ$ with the rough floor. The wall exerts a horizontal force $H$ on the top of the plank.</p>
        <ol type="a"><li>By taking moments about the foot of the plank, show that $H$ is about $53\\text{ N}$. [3]</li>
        <li>Find the size and direction of the total force from the floor. [2]</li>
        <li>The floor can supply a maximum friction of $70\\text{ N}$. Show that the plank would slip at $45^\\circ$. [2]</li></ol>`,
        a:`<p><b>(a)</b> Moments about the foot. Weight acts at the middle: perpendicular distance $= 2.0\\cos55^\\circ = 1.147\\text{ m}$. $H$ acts at the top: perpendicular distance $= 4.0\\sin55^\\circ = 3.277\\text{ m}$.</p>
        <p>Clockwise = anticlockwise: $H\\times3.277 = 150\\times1.147 \\Rightarrow H = 52.5\\text{ N} \\approx 53\\text{ N}$ ✓</p>
        <p><b>(b)</b> Horizontal: friction $= H = 52.5\\text{ N}$. Vertical: normal reaction $= 150\\text{ N}$. Resultant $= \\sqrt{52.5^2 + 150^2} = 159\\text{ N}$ at $\\tan^{-1}(150/52.5) = 71^\\circ$ to the floor.</p>
        <p><b>(c)</b> At $45^\\circ$: $H\\times4.0\\sin45^\\circ = 150\\times2.0\\cos45^\\circ \\Rightarrow H = 75\\text{ N}$. Friction would need to be $75\\text{ N} > 70\\text{ N}$, so it slips.</p>`,
        tip:'Take moments about the point with the most unknown forces (the foot) — they then have zero moment. Use perpendicular distances.' },
      { title:'Resolving a force', marks:3, source:'In the style of Eduqas Component 1',
        q:`<p>A sledge is pulled along level snow by a rope at $30^\\circ$ above the horizontal with a tension of $80\\text{ N}$. It moves at constant velocity. Calculate the friction force and the horizontal and vertical components of the tension.</p>`,
        a:`<p>Horizontal component $= 80\\cos30^\\circ = 69\\text{ N}$. Vertical component $= 80\\sin30^\\circ = 40\\text{ N}$ (upwards, reducing the normal reaction).</p>
        <p>Constant velocity → resultant force zero (Newton’s 1st law), so friction $= 69\\text{ N}$.</p>`,
        tip:'“Constant velocity” or “equilibrium” in the question means: forces balance in every direction.' },
{ title:'Beam on two supports', marks:5, source:'In the style of Eduqas Component 1',
        q:`<p>A uniform plank of length 4.0 m and weight 600 N rests on two supports, one at each end, A and B. A person of weight 900 N stands 1.0 m from A.</p>
        <p>(a) Calculate the force each support exerts on the plank. [3]</p>
        <p>(b) Explain what happens to the force at A as the person walks towards B. [2]</p>`,
        a:`<p><b>(a)</b> Take moments about A (this removes the unknown force at A):</p>
        <p>clockwise = anticlockwise: $600 \\times 2.0 + 900 \\times 1.0 = R_B \\times 4.0 \\Rightarrow R_B = 525\\text{ N}$.</p>
        <p>Up = down: $R_A + 525 = 1500 \\Rightarrow R_A = 975\\text{ N}$.</p>
        <p><b>(b)</b> The person’s moment about B gets smaller as they get closer to B, so less upward force is needed at A: $R_A$ decreases (from 1200 N when they stand at A down to 300 N, half the plank’s weight, when they stand at B).</p>`,
        tip:'Take moments about the point where an unknown force acts. That force then has no moment, and you get the other one in a single line.' }
    ], // end examples
  });
})();
