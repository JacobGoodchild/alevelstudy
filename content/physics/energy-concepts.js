/* Physics · Component 1 · 1.4 Energy concepts */
(function(){
  Atlas.register('physics/energy-concepts', {
    intro:'<b>Work</b> is how energy gets moved from one store to another by a force. Energy is never created or destroyed, so you can always write “energy before = energy after” — and <b>power</b> is just how fast that transfer happens.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'W', col:2, row:1, cls:'core', t:'Work done $W = Fx\\cos\\theta$', x:'energy transferred by a force' },
        { id:'ke', col:1, row:2, cls:'soft', t:'Kinetic $\\tfrac12mv^2$', x:'energy of motion' },
        { id:'gpe', col:2, row:2, cls:'soft', t:'Gravitational $mg\\Delta h$', x:'energy of position' },
        { id:'el', col:3, row:2, cls:'soft', t:'Elastic $\\tfrac12kx^2$', x:'energy of a deformed object' },
        { id:'cons', col:2, row:3, cls:'core', t:'Conservation of energy', x:'total stays the same; it just moves between stores' },
        { id:'diss', col:1, row:4, t:'Dissipative forces', x:'friction and drag → heat; lower efficiency' },
        { id:'P', col:3, row:4, t:'Power', x:'energy per second, $P = W/t$' },
      ],
      links:[
        { from:'W', to:'ke', label:'work–energy' }, { from:'W', to:'gpe', label:'' }, { from:'W', to:'el', label:'' },
        { from:'ke', to:'cons', label:'' }, { from:'gpe', to:'cons', label:'' }, { from:'el', to:'cons', label:'' },
        { from:'cons', to:'diss', label:'some wasted' }, { from:'cons', to:'P', label:'per second' },
      ]
    },
    formulas:{ cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'Work', items:[
          { id:'W', tex:'W=Fx\\cos\\theta', label:'$\\theta$ = angle between force and motion', src:'booklet' },
          { id:'we', tex:'Fx=\\tfrac12mv^2-\\tfrac12mu^2', label:'work–energy relationship (resultant force)', src:'booklet' } ]},
        { id:'g2', col:2, row:1, title:'Energy stores', items:[
          { id:'ke', tex:'E=\\tfrac12mv^2', label:'kinetic', src:'booklet' },
          { id:'gp', tex:'\\Delta E=mg\\Delta h', label:'gravitational, near the surface', src:'booklet' },
          { id:'ep', tex:'E=\\tfrac12kx^2', label:'elastic (Hooke’s law region)', src:'booklet' } ]},
        { id:'g3', col:3, row:1, title:'Rate and usefulness', items:[
          { id:'P', tex:'P=\\frac{W}{t}=\\frac{\\Delta E}{t}', label:'watts = J s⁻¹', src:'booklet' },
          { id:'Pv', tex:'P=Fv', label:'force × velocity, e.g. a car at steady speed', src:'derived' },
          { id:'eff', tex:'\\text{efficiency}=\\frac{\\text{useful energy transfer}}{\\text{total energy input}}\\times100\\%', label:'', src:'booklet', display:false } ]},
      ],
      links:[
        { from:'W', to:'P', label:'$\\div t$', strong:true },
        { from:'we', to:'ke', label:'' },
        { from:'P', to:'Pv', label:'$x/t=v$' },
      ],
      note:'Falling object, no air resistance: $mg\\Delta h=\\tfrac12mv^2$, so $v=\\sqrt{2g\\Delta h}$ — mass cancels.'
    },
    graphs:[
      { title:'Work done by a varying force', plot:{ w:300, h:220, x:[0,4], y:[0,2.2], xLabel:'$x$', yLabel:'$F$',
          shades:[{ f:x=>0.5+0.3*x+0.15*Math.sin(2*x), from:0.4, to:3.4, color:'acc', label:'area = work done', labelAt:[1.9,0.6] }],
          curves:[{ f:x=>0.5+0.3*x+0.15*Math.sin(2*x), color:'acc' }] },
        cap:'Work done is always the area under a force–displacement graph. For a constant force that’s just $Fx$.' },
    ],
    defs:[
      { term:'Work, $W$', ref:'1.4 (a)', def:'The product of the magnitude of the force and the distance moved in the direction of the force ($W = Fx\\cos\\theta$).', unit:'J' },
      { term:'Principle of conservation of energy', ref:'1.4 (c)', def:'Energy cannot be created or destroyed, only transferred from one form to another. Energy is a scalar.' },
      { term:'Potential energy, $E_p$', ref:'1.4 (c)', def:'Energy possessed by an object by virtue of its position ($E_p = mgh$).', unit:'J' },
      { term:'Kinetic energy, $E_k$', ref:'1.4 (c)', def:'Energy possessed by an object by virtue of its motion ($E_k = \\tfrac12 mv^2$).', unit:'J' },
      { term:'Elastic potential energy', ref:'1.4 (c)', def:'Energy possessed by an object when it has been deformed due to forces acting on it ($\\tfrac12Fx$ or $\\tfrac12kx^2$).', unit:'J' },
      { term:'Energy', ref:'1.4 (d)', def:'The energy of a body or system is the amount of work it can do.', unit:'J' },
      { term:'Power, $P$', ref:'1.4 (e)', def:'The work done per second, or energy transferred per second.', unit:'W [= J s⁻¹]' },
      { term:'Efficiency', ref:'2.1 (d)', def:'% efficiency = 100 × useful work (or energy) out ÷ work (or energy) put in.', unit:'none' },
    ],
    examples:[
{ title:'Pump efficiency', marks:6, source:'In the style of Eduqas Component 1 (2023 Q5)',
        q:`<p>An electric pump lifts water through a height of $6.0\\text{ m}$ at a rate of $0.10\\text{ kg s}^{-1}$. The water leaves the pipe at $3.0\\text{ m s}^{-1}$. The pump runs on $12\\text{ V}$ and draws $0.80\\text{ A}$.</p>
        <ol type="a"><li>Calculate the rate of gain of gravitational potential energy. [2]</li>
        <li>A student claims a large share of the power goes into the water’s kinetic energy. Evaluate this claim. [2]</li><li>Calculate the efficiency of the pump. [2]</li></ol>`,
        a:`<p><b>(a)</b> Per second: $mgh = 0.10\\times9.81\\times6.0 = 5.9\\text{ W}$.</p>
        <p><b>(b)</b> KE per second $= \\tfrac12mv^2 = \\tfrac12(0.10)(3.0)^2 = 0.45\\text{ W}$. That is only about 7% of the useful output ($0.45$ out of $6.3\\text{ W}$), so the claim is wrong: most goes into potential energy.</p>
        <p><b>(c)</b> Input $= VI = 12\\times0.80 = 9.6\\text{ W}$. Useful output $= 5.9 + 0.45 = 6.3\\text{ W}$. Efficiency $= \\dfrac{6.3}{9.6} = 66\\%$.</p>`,
        tip:'“Evaluate” needs a number and a judgement. With a mass flow rate, every energy formula becomes a power: just use the mass per second.' },
      { title:'Work done by a force at an angle', marks:3, source:'In the style of Eduqas Component 1',
        q:`<p>A box is dragged $12\\text{ m}$ across a floor by a rope at $25^\\circ$ to the horizontal, with a tension of $50\\text{ N}$, in $8.0\\text{ s}$. Calculate the work done by the tension and the average power.</p>`,
        a:`<p>$W = Fx\\cos\\theta = 50\\times12\\times\\cos25^\\circ = 544\\text{ J} \\approx 540\\text{ J}$.</p>
        <p>$P = \\dfrac{W}{t} = \\dfrac{544}{8.0} = 68\\text{ W}$.</p>`,
        tip:'Only the component of force <b>along</b> the motion does work.' },
{ title:'Skier on a slope with friction', marks:5, source:'In the style of Eduqas Component 1',
        q:`<p>A skier of mass 60 kg starts from rest at the top of a slope. The top is 25 m higher than the bottom, and the slope is 120 m long. She reaches the bottom at 18 m/s.</p>
        <p>(a) Calculate the energy transferred to the surroundings. [3]</p>
        <p>(b) Calculate the mean resistive force acting on her. [2]</p>`,
        a:`<p><b>(a)</b> Loss in GPE $= mg\\Delta h = 60 \\times 9.81 \\times 25 = 14\\,715\\text{ J}$.</p>
        <p>Gain in KE $= \\tfrac12mv^2 = \\tfrac12 \\times 60 \\times 18^2 = 9720\\text{ J}$.</p>
        <p>Energy transferred $= 14\\,715 - 9720 = 4995 \\approx 5.0 \\times 10^3\\text{ J}$.</p>
        <p><b>(b)</b> Work done against resistance = force × distance along the slope: $F = \\dfrac{4995}{120} = 42\\text{ N}$.</p>`,
        tip:'Use the distance along the slope for the work done by friction, but the vertical height for the change in GPE.' }
    ], // end examples
  });
})();
