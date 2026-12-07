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
    ]
  });
})();
