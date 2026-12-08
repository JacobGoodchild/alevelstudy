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
    ],
    examples:[
{ title:'Resistivity from a graph, with uncertainty', marks:7, source:'In the style of Eduqas Component 2 (2024 Q3)',
        q:`<p>A student measures the resistance $R$ of different lengths $l$ of a nichrome wire. The gradient of the best-fit line of $R$ against $l$ is $22.0\\text{ Ω m}^{-1}$; the steepest and shallowest acceptable lines give $23.0$ and $21.0\\text{ Ω m}^{-1}$. The cross-sectional area of the wire is $(3.1\\pm0.2)\\times10^{-7}\\text{ m}^2$.</p>
        <ol type="a"><li>The line does not pass through the origin. Suggest two causes, and explain why the resistivity can still be found accurately. [3]</li>
        <li>Determine the resistivity with its absolute uncertainty, to an appropriate number of significant figures. [4]</li></ol>`,
        a:`<p><b>(a)</b> A systematic error, e.g. the resistance of the leads/crocodile clips, a zero error on the ohmmeter, or measuring length from the wrong point on the clip. These shift every point by the same amount, which moves the line up or down but doesn’t change its <b>gradient</b> — and the resistivity comes from the gradient.</p>
        <p><b>(b)</b> $R = \\dfrac{\\rho l}{A}$, so gradient $= \\dfrac{\\rho}{A}$ and $\\rho = \\text{gradient}\\times A = 22.0\\times3.1\\times10^{-7} = 6.82\\times10^{-6}\\text{ Ω m}$.</p>
        <p>% uncertainty in gradient $= \\dfrac{1.0}{22.0} = 4.5\\%$; in area $= \\dfrac{0.2}{3.1} = 6.5\\%$. Add: $11\\%$. $11\\%$ of $6.82\\times10^{-6} = 0.75\\times10^{-6}$.</p>
        <p>$\\rho = (6.8\\pm0.8)\\times10^{-6}\\text{ Ω m}$.</p>`,
        tip:'When you multiply or divide, add <b>percentage</b> uncertainties. Give the uncertainty to 1 s.f. and round the value to the same decimal place.' },
      { title:'Filament lamp: why the resistance changes', marks:5, source:'In the style of Eduqas Component 2 (2024 Q1)',
        q:`<p>A filament lamp draws $0.20\\text{ A}$ at $2.0\\text{ V}$ and $0.32\\text{ A}$ at $6.0\\text{ V}$. Show by calculation that its resistance changes, and explain why in terms of particles.</p>`,
        a:`<p>$R = \\dfrac{V}{I}$: at 2.0 V, $R = \\dfrac{2.0}{0.20} = 10\\text{ Ω}$; at 6.0 V, $R = \\dfrac{6.0}{0.32} = 19\\text{ Ω}$. So the resistance increases.</p>
        <p>A bigger current heats the filament. The metal ions in the lattice vibrate with bigger amplitude, so the free electrons collide with them more often. This reduces the drift velocity for a given p.d., so the resistance rises. (The number of free electrons stays about the same in a metal.)</p>`,
        tip:'Use $V/I$ at each point — <b>not</b> the gradient of the $I$–$V$ graph. Ohm’s law only holds while the temperature stays constant.' },
      { title:'Superconductors', marks:3, source:'In the style of Eduqas Component 2',
        q:`<p>(a) State what is meant by a superconductor. [1] (b) Sketch a graph of resistance against temperature for a superconducting metal and label its key feature. [2]</p>`,
        a:`<p><b>(a)</b> A material whose resistance becomes <b>exactly zero</b> below a certain temperature (its critical temperature, $T_c$).</p>
        <p><b>(b)</b> Resistance falls gradually as temperature falls (like any metal), then drops <b>suddenly to zero</b> at $T_c$ and stays at zero below it. Label $T_c$ on the temperature axis.</p>`,
        tip:'The drop is vertical at $T_c$ — not a smooth curve to zero. Uses: MRI magnets, particle accelerators, lossless power cables.' },
{ title:'Designing a heater element', marks:4, source:'In the style of Eduqas Component 2',
        q:`<p>A heater must give $1000\\text{ W}$ on the $230\\text{ V}$ mains. It is made from nichrome wire of diameter $0.40\\text{ mm}$ and resistivity $1.1\\times10^{-6}\\text{ Ω m}$. Calculate the length of wire needed.</p>`,
        a:`<p>Resistance needed: $P = \\dfrac{V^2}{R} \\Rightarrow R = \\dfrac{230^2}{1000} = 52.9\\text{ Ω}$.</p>
        <p>Cross-sectional area: $A = \\pi r^2 = \\pi(0.20\\times10^{-3})^2 = 1.26\\times10^{-7}\\text{ m}^2$.</p>
        <p>$R = \\dfrac{\\rho l}{A} \\Rightarrow l = \\dfrac{RA}{\\rho} = \\dfrac{52.9 \\times 1.26\\times10^{-7}}{1.1\\times10^{-6}} = 6.0\\text{ m}$.</p>`,
        tip:'Halve the diameter to get the radius, and turn mm into m before squaring. Both slips are very common.' }
    ], // end examples
  });
})();
