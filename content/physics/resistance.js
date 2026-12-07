/* Physics · Component 2 · 2.2 Resistance */
(function(){
  Atlas.register('physics/resistance', {
    intro:'Potential difference is the <b>energy per coulomb</b> handed over in a component. Resistance compares the p.d. with the current it produces. Three ideas build on that: <b>power</b> (energy per second), <b>resistivity</b> (resistance that belongs to the material, not the wire), and <b>temperature</b> (hotter ions get in the way more — until, in a superconductor, resistance vanishes).',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'V', col:1, row:1, cls:'soft', t:'p.d. $V$', x:'energy per coulomb · 1 V = 1 J C⁻¹' },
        { id:'R', col:2, row:1, cls:'core', t:'Resistance $R = V/I$', x:'1 Ω = 1 V A⁻¹' },
        { id:'I', col:3, row:1, cls:'soft', t:'Current $I$', x:'charge per second' },
        { id:'P', col:1, row:2, t:'Power $P = IV$', x:'energy per second, = $I^2R = V^2/R$' },
        { id:'ohm', col:2, row:2, t:'Ohm’s law', x:'metal at constant temperature: $I \\propto V$' },
        { id:'rho', col:3, row:2, t:'Resistivity $\\rho$', x:'$R = \\rho l / A$ — a property of the material' },
        { id:'coll', col:2, row:3, t:'Electron–ion collisions', x:'cause resistance; transfer energy to ions → heating' },
        { id:'T', col:1, row:4, t:'Hotter metal', x:'ions vibrate more → $R$ rises (almost linearly)' },
        { id:'sc', col:3, row:4, cls:'dashed', t:'Superconductors', x:'below $T_c$: zero resistance' },
      ],
      links:[
        { from:'V', to:'R', label:'$\\div I$', strong:true }, { from:'I', to:'R', label:'' },
        { from:'R', to:'ohm', label:'constant if' }, { from:'R', to:'rho', label:'depends on shape' },
        { from:'V', to:'P', label:'$\\times I$' },
        { from:'ohm', to:'coll', label:'why $R$ exists' },
        { from:'coll', to:'T', label:'heating' }, { from:'coll', to:'sc', label:'switch off' },
      ]
    },
    formulas:{ cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'Resistance', items:[
          { id:'R', tex:'R=\\frac{V}{I}', label:'definition. Ohm’s law is the special case where $R$ stays constant.', src:'booklet' } ]},
        { id:'g2', col:2, row:1, title:'Power', items:[
          { id:'P', tex:'P=IV=I^2R=\\frac{V^2}{R}', label:'use whichever has the two things you know', src:'booklet' } ]},
        { id:'g3', col:3, row:1, title:'Resistivity', items:[
          { id:'rho', tex:'R=\\frac{\\rho l}{A}', label:'longer → more $R$; thicker → less. $\\rho$ in Ω m.', src:'booklet' } ]},
        { id:'g4', col:2, row:2, title:'Energy', items:[
          { id:'W', tex:'W=VQ=VIt', label:'energy transferred = p.d. × charge (from the definition of p.d.)', src:'memorise' } ]},
      ],
      links:[
        { from:'R', to:'P', label:'substitute $V=IR$', strong:true },
        { from:'R', to:'rho', label:'for a wire' },
        { from:'P', to:'W', label:'$\\times t$' },
      ],
      note:'For a wire of diameter $d$: $A=\\frac{\\pi d^2}{4}$ (in the data booklet). Doubling the diameter quarters the resistance.'
    },
    graphs:[
      { title:'$I$–$V$: metal wire at constant temperature',
        plot:{ w:300, h:240, x:[-3,3], y:[-2.4,2.4], xLabel:'$V$', yLabel:'$I$',
          curves:[{ f:v=>0.7*v, color:'acc', label:'straight line through origin', labelAt:0.6, labelY:1.9 }] },
        cap:'Straight line through the origin: $I\\propto V$, so $R$ is constant. That’s Ohm’s law.' },
      { title:'$I$–$V$: filament lamp',
        plot:{ w:300, h:240, x:[-3,3], y:[-2.4,2.4], xLabel:'$V$', yLabel:'$I$',
          curves:[{ f:v=>Math.sign(v)*1.3*Math.pow(Math.abs(v),0.5), color:'pos' }, { f:v=>0.75*v, color:'soft', dash:true, width:1.3, from:-2.6, to:2.6 }],
          labels:[{x:1.85,y:0.95,html:'curve flattens:<br>$V/I$ getting bigger',cls:'small'}] },
        cap:'As current rises the filament heats up, so its resistance increases and the graph bends over. Same shape in both directions.' },
      { title:'Resistance against temperature',
        plot:{ w:300, h:240, x:[0,5], y:[0,2.2], xLabel:'$T$', yLabel:'$R$',
          curves:[
            { f:T=>0.55+0.3*T, from:1.2, color:'acc', label:'normal metal: ≈ straight line', labelAt:2.2, labelY:1.75 },
            { f:T=>0.7+0.28*T, from:1.0, color:'pos', label:'superconductor', labelAt:3.6, labelY:1.45 },
            { f:T=>0, from:0, to:1.0, color:'pos' } ],
          segs:[{x1:1.0,y1:0,x2:1.0,y2:0.98,color:'pos',width:2.2}],
          ticks:{ x:[{v:1.0,label:'$T_c$'}] } },
        cap:'Resistance of a metal rises almost linearly with temperature over a wide range. A superconductor’s resistance drops suddenly to <b>zero</b> at its transition temperature $T_c$ (just a few K for most metals; above 77 K, the boiling point of nitrogen, for “high-temperature” superconductors). Shapes schematic.' },
    ],
    defs:[
      { term:'Potential difference (pd), $V$', ref:'2.2 (a)', def:'The energy converted from electrical potential energy to some other form per coulomb of charge flowing from one point to the other.', unit:'V [= J C⁻¹]' },
      { term:'Ohm’s law', ref:'2.2 (d)', def:'The current in a metal wire at constant temperature is proportional to the pd across it.' },
      { term:'Electrical resistance, $R$', ref:'2.2 (e)', def:'The pd placed across a conductor divided by the resulting current through it: $R=\\dfrac{V}{I}$.', unit:'Ω [= V A⁻¹]' },
      { term:'Resistivity, $\\rho$', ref:'2.2 (h)', def:'The resistance $R$ of a metal wire of length $L$ and cross-sectional area $A$ is $R=\\dfrac{\\rho L}{A}$, where $\\rho$, the resistivity, is a constant (at constant temperature) for the material of the wire.', unit:'Ω m' },
      { term:'Superconducting transition temperature, $T_c$', ref:'2.2 (k)', def:'The temperature at which a material, when cooled, loses all its electrical resistance and becomes superconducting. Some materials (e.g. copper) never become superconducting however low the temperature.' },
    ],
    extras:[
      { title:'Specified practicals', html:`<div class="cards2">
        <div class="mini"><h3>I–V characteristics</h3><p>Vary the p.d. across a lamp filament and a metal wire (constant temperature), record $I$ and $V$, plot $I$ against $V$, both directions.</p></div>
        <div class="mini"><h3>Resistivity of a metal</h3><p>Measure $R$ for several lengths $l$; plot $R$ against $l$. Gradient $=\\rho/A$, so $\\rho = $ gradient × $A$. Measure the diameter with a micrometer in several places.</p></div>
        <div class="mini"><h3>R against temperature</h3><p>Coil of wire in a water bath; measure $R$ at several temperatures. Expect an almost straight line.</p></div>
        <div class="mini"><h3>Superconductor uses</h3><p>MRI scanners and particle accelerators: huge currents in coils with no heating, giving very strong magnetic fields.</p></div>
      </div>` }
    ]
  });
})();
