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
    ],
    examples:[
{ title:'Light-controlled switch (potential divider)', marks:7, source:'In the style of Eduqas Component 2 (2023 Q1)',
        q:`<p>A $6.0\\text{ V}$ battery (negligible internal resistance) is connected in series with a light-dependent resistor (LDR) and a $4.7\\text{ kΩ}$ fixed resistor. A high-resistance switching circuit (which behaves like a voltmeter) is connected across the fixed resistor; it switches on a garden light when this p.d. falls to a set value. The LDR has a resistance of $100\\text{ kΩ}$ in the dark and $150\\text{ Ω}$ in bright light.</p>
        <ol type="a"><li>Explain what happens to the p.d. across the fixed resistor as it gets darker. [3]</li>
        <li>Calculate this p.d. in the dark and in bright light. [2]</li>
        <li>The circuit triggers when this p.d. is $1.5\\text{ V}$. Calculate the LDR resistance at this point. [2]</li></ol>`,
        a:`<p><b>(a)</b> As it gets darker, the LDR’s resistance <b>increases</b>. The total resistance rises, so the current falls. The p.d. across the fixed resistor ($IR$) <b>decreases</b> (the LDR takes a bigger share of the 6.0 V).</p>
        <p><b>(b)</b> $V_{\\text{out}} = \\dfrac{R_{\\text{fixed}}}{R_{\\text{fixed}} + R_{\\text{LDR}}}\\times6.0$. Dark: $\\dfrac{4.7}{104.7}\\times6.0 = 0.27\\text{ V}$. Bright: $\\dfrac{4.7}{4.85}\\times6.0 = 5.8\\text{ V}$.</p>
        <p><b>(c)</b> Current $= \\dfrac{1.5}{4700} = 3.19\\times10^{-4}\\text{ A}$. The LDR has $6.0 - 1.5 = 4.5\\text{ V}$ across it: $R = \\dfrac{4.5}{3.19\\times10^{-4}} = 14\\text{ kΩ}$.</p>`,
        tip:'For “explain” in circuits, write a chain: resistance → current → p.d. across each part. Ratio method: the p.d.s split in the same ratio as the resistances.' },
      { title:'Internal resistance of cells', marks:4, source:'In the style of Eduqas Component 2 (2024 Q1)',
        q:`<p>Four identical cells, each of e.m.f. $1.5\\text{ V}$, are connected in series to a lamp. The p.d. across the lamp is $5.2\\text{ V}$ and the current is $0.40\\text{ A}$.</p>
        <ol type="a"><li>Show that the internal resistance of each cell is about $0.5\\text{ Ω}$. [3]</li><li>State what happens to the energy “lost” in the cells. [1]</li></ol>`,
        a:`<p><b>(a)</b> Total e.m.f. $= 4\\times1.5 = 6.0\\text{ V}$. Lost volts $= 6.0 - 5.2 = 0.8\\text{ V}$.</p>
        <p>Total internal resistance $r = \\dfrac{0.8}{0.40} = 2.0\\text{ Ω}$, so each cell has $\\dfrac{2.0}{4} = 0.5\\text{ Ω}$ ✓</p>
        <p><b>(b)</b> It heats the cells (dissipated as thermal energy inside them).</p>`,
        tip:'$E = V + Ir$: the “lost volts” $Ir$ are the gap between e.m.f. and terminal p.d. In series, e.m.f.s and internal resistances both add.' },
      { title:'How many resistors in parallel?', marks:5, source:'In the style of Eduqas Component 2 (2024 Q2)',
        q:`<p>A $12\\text{ V}$ supply of negligible internal resistance is connected to a $4.0\\text{ Ω}$ resistor in series with a group of identical $24\\text{ Ω}$ resistors in parallel. The current from the supply is $2.0\\text{ A}$.</p>
        <ol type="a"><li>Calculate the number of $24\\text{ Ω}$ resistors in the parallel group. [3]</li>
        <li>A student says that however many resistors are added in parallel, the current can never exceed $3.0\\text{ A}$. Discuss whether this is correct. [2]</li></ol>`,
        a:`<p><b>(a)</b> Total resistance $= \\dfrac{12}{2.0} = 6.0\\text{ Ω}$, so the parallel group is $6.0 - 4.0 = 2.0\\text{ Ω}$. $N$ identical resistors in parallel: $\\dfrac{24}{N} = 2.0 \\Rightarrow N = 12$.</p>
        <p><b>(b)</b> Correct. Adding more parallel resistors makes the group’s resistance tend to zero, but the $4.0\\text{ Ω}$ series resistor is always there. The current tends to $\\dfrac{12}{4.0} = 3.0\\text{ A}$ but never quite reaches it.</p>`,
        tip:'$N$ identical resistors $R$ in parallel give $R/N$ — quicker than adding reciprocals.' },
{ title:'A voltmeter that changes the reading', marks:4, source:'In the style of Eduqas Component 2',
        q:`<p>Two $10\\text{ kΩ}$ resistors are in series across a $12\\text{ V}$ supply of negligible internal resistance. A voltmeter of resistance $10\\text{ kΩ}$ is connected across one of them. (a) Calculate the voltmeter reading. [3] (b) Explain why a good voltmeter should have a very high resistance. [1]</p>`,
        a:`<p>(a) The voltmeter and the resistor it is across are in parallel: $\\left(\\dfrac1{10} + \\dfrac1{10}\\right)^{-1} = 5.0\\text{ kΩ}$.</p>
        <p>The circuit is now 10 kΩ in series with 5.0 kΩ, so the reading is $12 \\times \\dfrac{5.0}{10 + 5.0} = 4.0\\text{ V}$ (not the 6.0 V there was before the meter was connected).</p>
        <p>(b) A very high resistance draws almost no current, so the parallel combination is almost unchanged and the meter barely disturbs the p.d. it is measuring.</p>`,
        tip:'Any meter becomes part of the circuit. Redraw the circuit with the meter as a resistor and work it out from there.' }
    ], // end examples
  });
})();
