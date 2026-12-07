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
    ]
  });
})();
