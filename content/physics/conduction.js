/* Physics · Component 2 · 2.1 Conduction of electricity */
(function(){
  Atlas.register('physics/conduction', {
    intro:'Current is just <b>charge on the move</b>. In a metal the charge carriers are free electrons drifting slowly along the wire. Two equations: one says what current <em>is</em> ($I=\\Delta Q/\\Delta t$), the other says what it’s <em>made of</em> ($I=nAve$).',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'q', col:1, row:1, cls:'soft', t:'Charge $Q$', x:'measured in coulombs; one electron is a tiny $1.60\\times10^{-19}$ C' },
        { id:'cond', col:2, row:1, t:'Conductors', x:'materials charge can flow through' },
        { id:'I', col:2, row:2, cls:'core', t:'Current $I$', x:'rate of flow of charge · 1 A = 1 C s⁻¹' },
        { id:'free', col:3, row:1, cls:'soft', t:'Free electrons', x:'in metals: not tied to any atom' },
        { id:'drift', col:3, row:2, t:'Drift velocity $v$', x:'slow average speed along the wire (≈ mm/s or less)' },
        { id:'nave', col:2, row:3, colSpan:2, cls:'dashed', t:'$I = nAve$', x:'number per m³ × area × drift speed × charge each' },
      ],
      links:[
        { from:'q', to:'I', label:'$\\div t$', strong:true }, { from:'cond', to:'I', label:'allow' },
        { from:'free', to:'drift', label:'move with' }, { from:'drift', to:'nave', label:'' }, { from:'I', to:'nave', label:'what it’s made of' },
      ]
    },
    formulas:{ cols:2,
      groups:[
        { id:'g1', col:1, row:1, title:'What current is', items:[
          { id:'I', tex:'I=\\frac{\\Delta Q}{\\Delta t}', label:'so the charge passed is $\\Delta Q = I\\,\\Delta t$ (area under an $I$–$t$ graph)', src:'booklet' } ]},
        { id:'g2', col:2, row:1, title:'What current is made of', items:[
          { id:'nave', tex:'I=nAve', label:'$n$ = free electrons per m³, $A$ = cross-section area, $v$ = drift velocity, $e$ = electron charge', src:'booklet' } ]},
      ],
      links:[ { from:'I', to:'nave', label:'zoom in' } ],
      note:'<b>Deriving $I=nAve$:</b> in time $t$ the electrons move $vt$, so the charge passing a point is everything in a length $vt$ of wire: $\\Delta Q = n(Avt)e$. Divide by $t$. <b>Same current, thinner wire</b> ⇒ smaller $A$ ⇒ faster drift. <b>Example:</b> copper, $n\\approx8.5\\times10^{28}$ m⁻³, 1 A in a 1 mm² wire gives $v\\approx7\\times10^{-5}$ m s⁻¹ — very slow.'
    },
    graphs:[
      { title:'Charge from an $I$–$t$ graph',
        plot:{ w:320, h:230, x:[0,5], y:[0,2], xLabel:'$t$', yLabel:'$I$',
          shades:[{ f:t=>0.4+0.25*t, from:0.5, to:4, color:'acc', label:'area $=\\Delta Q$', labelAt:[2.25,0.5] }],
          curves:[{ f:t=>0.4+0.25*t, color:'acc' }] },
        cap:'Because $\\Delta Q = I\\,\\Delta t$, the area under a current–time graph is the charge that has flowed.' },
    ],
    defs:[
      { term:'Electric current, $I$', ref:'2.1 (a)', def:'The rate of flow of electric charge: $I=\\dfrac{\\Delta Q}{\\Delta t}$.', unit:'A' },
    ],
    extras:[
      { title:'Key facts from the spec', html:`<div class="cards2">
        <div class="mini"><h3>Units</h3><p>Charge in coulombs (C). Current in ampères (A), where A = C s⁻¹. The electron charge $e$ is a very small fraction of a coulomb.</p></div>
        <div class="mini"><h3>Conduction in metals</h3><p>Free electrons drift through the lattice of metal ions. With no p.d. they move randomly with no net flow; a p.d. adds a small drift along the wire.</p></div>
      </div>` }
    ],
    examples:[
{ title:'Free electrons in copper', marks:4, source:'In the style of Eduqas Component 2 (2023 Q2)',
        q:`<p>Copper has a density of $8960\\text{ kg m}^{-3}$ and each atom has a mass of $1.06\\times10^{-25}\\text{ kg}$. Each atom gives one free electron.</p>
        <ol type="a"><li>Show that the number of free electrons per unit volume is about $8.5\\times10^{28}\\text{ m}^{-3}$. [2]</li>
        <li>Calculate the drift velocity when a current of $2.0\\text{ A}$ flows in a copper wire of diameter $1.0\\text{ mm}$. [2]</li></ol>`,
        a:`<p><b>(a)</b> Atoms per m³ $= \\dfrac{\\text{mass of 1 m}^3}{\\text{mass of one atom}} = \\dfrac{8960}{1.06\\times10^{-25}} = 8.45\\times10^{28}$. One electron each, so $n \\approx 8.5\\times10^{28}\\text{ m}^{-3}$ ✓</p>
        <p><b>(b)</b> $A = \\pi r^2 = \\pi(0.50\\times10^{-3})^2 = 7.85\\times10^{-7}\\text{ m}^2$.</p>
        <p>$v = \\dfrac{I}{nAe} = \\dfrac{2.0}{(8.45\\times10^{28})(7.85\\times10^{-7})(1.60\\times10^{-19})} = 1.9\\times10^{-4}\\text{ m s}^{-1}$ (about 0.2 mm per second!).</p>`,
        tip:'Use the radius, not the diameter, for the area. The drift speed is tiny — the lamp comes on at once because the electric field travels through the wire almost at the speed of light.' },
      { title:'Thick wire and thin wire', marks:3, source:'In the style of Eduqas Component 2',
        q:`<p>A copper wire of diameter $2.0\\text{ mm}$ is joined in series to a copper wire of diameter $1.0\\text{ mm}$. A current flows through both. Determine the ratio of the drift velocities $v_{\\text{thin}} : v_{\\text{thick}}$, explaining your reasoning.</p>`,
        a:`<p>In series the current $I$ is the same in both wires, and $n$ and $e$ are the same (same metal).</p>
        <p>$I = nAve$ so $v \\propto \\dfrac1A \\propto \\dfrac1{d^2}$. Halving the diameter quarters the area, so $v_{\\text{thin}} : v_{\\text{thick}} = 4 : 1$.</p>`,
        tip:'Say what is constant before you use a proportion — that is where the method marks are.' },
{ title:'Charge from a current–time graph', marks:4, source:'In the style of Eduqas Component 2',
        q:`<p>The current in a wire rises steadily from 0 to 3.0 A over 4.0 s, then stays at 3.0 A for a further 2.0 s.</p>
        <p>(a) Calculate the total charge that flows. [2]</p>
        <p>(b) Calculate how many electrons pass a point in the wire in this time. [2]</p>`,
        a:`<p><b>(a)</b> Charge is the area under the $I$–$t$ graph: triangle + rectangle $= \\tfrac12 \\times 4.0 \\times 3.0 + 3.0 \\times 2.0 = 6.0 + 6.0 = 12\\text{ C}$.</p>
        <p><b>(b)</b> $N = \\dfrac{Q}{e} = \\dfrac{12}{1.60 \\times 10^{-19}} = 7.5 \\times 10^{19}$ electrons.</p>`,
        tip:'$Q = It$ only works for a steady current. When the current changes, use the area under the graph.' }
    ], // end examples
  });
})();
