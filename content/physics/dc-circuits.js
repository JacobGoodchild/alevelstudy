/* Physics · Component 2 · 2.3 D.C. circuits */
(function(){
  Atlas.register('physics/dc-circuits', {
    intro:'Every circuit rule comes from two conservation laws. <b>Charge</b> is conserved, so currents split and rejoin without loss. <b>Energy</b> is conserved, so the p.d.s round any loop add up to the supply. Everything else — series and parallel resistors, potential dividers, internal resistance — is those two ideas applied.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'qc', col:1, row:1, cls:'core', t:'Conservation of charge', x:'charge can’t pile up anywhere' },
        { id:'ec', col:3, row:1, cls:'core', t:'Conservation of energy', x:'energy per coulomb in = energy per coulomb out' },
        { id:'par', col:1, row:2, t:'Parallel', x:'currents add: $I = I_1 + I_2$ · same p.d. across each branch' },
        { id:'ser', col:3, row:2, t:'Series', x:'p.d.s add: $V = V_1 + V_2$ · same current through each' },
        { id:'Rp', col:1, row:3, cls:'soft', t:'$\\frac1R = \\frac1{R_1} + \\frac1{R_2}$', x:'parallel total is smaller than either' },
        { id:'Rs', col:3, row:3, cls:'soft', t:'$R = R_1 + R_2$', x:'series total is bigger' },
        { id:'pd', col:3, row:4, t:'Potential divider', x:'p.d. shared in proportion to $R$ (LDRs, thermistors)' },
        { id:'emf', col:2, row:2, t:'emf and internal resistance', x:'some energy is lost inside the source: $V = E - Ir$' },
      ],
      links:[
        { from:'qc', to:'par', label:'junctions' }, { from:'ec', to:'ser', label:'loops' },
        { from:'par', to:'Rp', label:'$I = V/R$' }, { from:'ser', to:'Rs', label:'$V = IR$' },
        { from:'Rs', to:'pd', label:'' },
        { from:'ec', to:'emf', label:'' },
      ]
    },
    formulas:{ cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'Combining resistors', items:[
          { id:'Rs', tex:'R=R_1+R_2+R_3+\\dots', label:'series', src:'memorise' },
          { id:'Rp', tex:'\\frac1R=\\frac1{R_1}+\\frac1{R_2}+\\frac1{R_3}+\\dots', label:'parallel. Two only: $R=\\frac{R_1R_2}{R_1+R_2}$', src:'memorise' } ]},
        { id:'g2', col:2, row:1, title:'Sharing p.d. (series)', items:[
          { id:'pd', tex:'\\frac{V}{V_\\text{total}}=\\frac{R}{R_\\text{total}}', label:'potential divider: $V_\\text{OUT}/V_\\text{IN}$ = $R/R_\\text{total}$', src:'booklet' } ]},
        { id:'g3', col:3, row:1, title:'Real sources', items:[
          { id:'emf', tex:'V=E-Ir', label:'terminal p.d. = emf − “lost volts” in the internal resistance $r$', src:'booklet' },
          { id:'emf2', tex:'E=I(R+r)', label:'same thing with $V = IR$ for the external resistor', src:'derived' } ]},
      ],
      links:[
        { from:'Rs', to:'pd', label:'same $I$ in each', strong:true },
        { from:'emf', to:'emf2', label:'' },
      ],
      note:'<b>Potential divider with sensors:</b> an LDR’s resistance falls in brighter light; an (NTC) thermistor’s resistance falls as it warms. Whichever resistor gets a bigger share of the total $R$ gets a bigger share of the p.d.'
    },
    graphs:[
      { title:'Finding $E$ and $r$: terminal p.d. against current',
        plot:{ w:320, h:240, x:[0,5], y:[0,3.2], xLabel:'$I$', yLabel:'$V$',
          curves:[{ f:I=>2.6-0.45*I, from:0, to:5, color:'acc' }],
          points:[ {x:0,y:2.6,label:'intercept $=E$',dx:0.25,dy:0.18}, ...[0.8,1.6,2.4,3.2,4.0].map(x=>({x,y:2.6-0.45*x+(x===1.6?0.05:x===3.2?-0.05:0),r:2.6,color:'soft'})) ],
          labels:[{x:3.4,y:1.6,html:'gradient $=-r$',cls:'box'}] },
        cap:'$V = E - Ir$ is a straight line, $y = c + mx$: the $V$-intercept is the emf, the gradient is $-r$. This is the specified practical: vary the load resistance, read $V$ and $I$.' },
    ],
    defs:[
      { term:'Conservation of charge', ref:'2.3 (a)', def:'Electric charge cannot be created or destroyed (though positive and negative charges can neutralise each other). Charge cannot pile up at a point in a circuit.' },
      { term:'Emf, $E$', ref:'2.3 (g)', def:'The energy converted from some other form (e.g. chemical) to electrical potential energy per coulomb of charge flowing through the source.', unit:'V' },
    ],
    extras:[
      { title:'Common question types', html:`<div class="cards2">
        <div class="mini"><h3>Circuit problems</h3><p>Combine resistors into one total $R$; find the supply current; then work back out, using “same current in series” and “same p.d. in parallel”.</p></div>
        <div class="mini"><h3>Cells in series</h3><p>The emfs add (watch direction) and so do the internal resistances.</p></div>
        <div class="mini"><h3>Lost volts</h3><p>$Ir$ is the p.d. across the internal resistance. More current drawn → more lost volts → lower terminal p.d.</p></div>
      </div>` }
    ]
  });
})();
