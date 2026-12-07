/* Physics · Component 2 · 2.8 Orbits and the wider universe */
(function(){
  Atlas.register('physics/orbits', {
    intro:'One idea runs the whole topic: <b>gravity provides the centripetal force</b>. Set $\\frac{GMm}{r^2} = \\frac{mv^2}{r}$ and you get Kepler’s third law, the mass of a planet or star, and the orbits of binary stars. Then Doppler shift lets us measure speeds of things we can’t visit — which leads to dark matter and the expanding universe.',

    big:{ cols:3, rowGap:38,
      nodes:[
        { id:'core', col:2, row:1, cls:'core', t:'Gravity = centripetal force', x:'$\\dfrac{GMm}{r^2}=\\dfrac{mv^2}{r}$' },
        { id:'kep', col:1, row:2, t:'Kepler’s laws', x:'ellipses · equal areas · $T^2\\propto r^3$' },
        { id:'mass', col:2, row:2, cls:'soft', t:'Mass of central body', x:'from $T$ and $r$, or $v$ and $r$' },
        { id:'bin', col:3, row:2, t:'Two-body orbits', x:'both orbit the common centre of mass' },
        { id:'dm', col:1, row:3, t:'Dark matter', x:'galaxy rotation curves too flat for the visible mass' },
        { id:'dop', col:2, row:3, cls:'soft', t:'Doppler shift', x:'$\\Delta\\lambda/\\lambda = v/c$ gives radial velocity' },
        { id:'exo', col:3, row:3, t:'Star + exoplanet', x:'radial velocity curves → masses' },
        { id:'hub', col:2, row:4, t:'Hubble’s law $v=H_0D$', x:'galaxies recede; $1/H_0$ ≈ age of universe' },
        { id:'rho', col:3, row:4, t:'Critical density', x:'$\\rho_c = 3H_0^2/8\\pi G$ for a flat universe' },
      ],
      links:[
        { from:'core', to:'kep', label:'derive $T^2\\propto r^3$' },
        { from:'core', to:'mass', label:'rearrange' },
        { from:'core', to:'bin', label:'both bodies' },
        { from:'mass', to:'dm', label:'predicted $v$ vs observed' },
        { from:'dop', to:'exo', label:'measure $v$' },
        { from:'dop', to:'dm', label:'measure $v$' },
        { from:'bin', to:'exo', label:'' },
        { from:'dop', to:'hub', label:'redshift of galaxies' },
        { from:'hub', to:'rho', label:'energy conservation' },
      ]
    },

    formulas:{ cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'Circular motion (from Component 1)', items:[
          { id:'v', tex:'v=\\frac{2\\pi r}{T}=\\omega r', label:'speed in a circular orbit', src:'derived' },
          { id:'a', tex:'a=\\frac{v^2}{r}=\\omega^2 r', label:'centripetal acceleration', src:'booklet' } ]},
        { id:'g2', col:2, row:1, title:'Gravity provides it', items:[
          { id:'eq', tex:'\\frac{GMm}{r^2}=\\frac{mv^2}{r}', label:'the key step — $m$ cancels', src:'memorise' },
          { id:'vorb', tex:'v=\\sqrt{\\frac{GM}{r}}', label:'orbital speed: further out = slower', src:'derived' },
          { id:'k3', tex:'T^2=\\frac{4\\pi^2}{GM}r^3', label:'Kepler 3 for a circular orbit; rearrange for $M$', src:'derived' } ]},
        { id:'g3', col:3, row:1, title:'Two bodies (binary / star + planet)', items:[
          { id:'r1', tex:'r_1=\\frac{M_2}{M_1+M_2}\\,d', label:'distance of $M_1$ from the centre of mass; $d$ = separation', src:'booklet' },
          { id:'T2', tex:'T=2\\pi\\sqrt{\\frac{d^3}{G(M_1+M_2)}}', label:'mutual orbital period', src:'booklet' } ]},
        { id:'g4', col:1, row:2, title:'Doppler shift', items:[
          { id:'dop', tex:'\\frac{\\Delta\\lambda}{\\lambda}=\\frac{v}{c}', label:'$v$ = radial velocity. Redshift ($\\Delta\\lambda>0$) = moving away.', src:'booklet' } ]},
        { id:'g5', col:2, row:2, title:'Expanding universe', items:[
          { id:'hub', tex:'v=H_0D', label:'Hubble’s law. $H_0 = 2.20\\times10^{-18}$ s⁻¹ (booklet)', src:'booklet' },
          { id:'age', tex:'t\\approx\\frac{1}{H_0}', label:'age of the universe ≈ $4.5\\times10^{17}$ s ≈ 14 billion years', src:'memorise' } ]},
        { id:'g6', col:3, row:2, title:'Flat universe', items:[
          { id:'rho', tex:'\\rho_c=\\frac{3H_0^2}{8\\pi G}', label:'critical density ≈ $8.7\\times10^{-27}$ kg m⁻³ with the booklet $H_0$', src:'booklet' } ]},
      ],
      links:[
        { from:'a', to:'eq', label:'$\\times m$ = gravity', strong:true },
        { from:'eq', to:'vorb', label:'' }, { from:'vorb', to:'k3', label:'use $v = 2\\pi r/T$' },
        { from:'k3', to:'T2', label:'$M \\to M_1+M_2$, $r\\to d$' },
        { from:'dop', to:'hub', label:'gives $v$', strong:true },
        { from:'hub', to:'age', label:'' },
        { from:'hub', to:'rho', label:'energy', labelT:0.4 },
      ],
      note:'<b>Kepler 3 derivation</b> (spec 2.8(c)): $\\frac{GMm}{r^2}=\\frac{mv^2}{r}$ and $v=\\frac{2\\pi r}{T}$ give $\\frac{GM}{r}=\\frac{4\\pi^2r^2}{T^2}$, so $T^2=\\frac{4\\pi^2}{GM}r^3$. <b>Why $1/H_0$ is the age</b>: a galaxy at distance $D$ moving at $v$ took $D/v = 1/H_0$ to get there, assuming constant speed. <b>Critical density</b>: a galaxy of mass $m$ at the edge of a sphere of radius $r$ just escapes if $\\frac12 m v^2 = \\frac{GMm}{r}$; put $v = H_0 r$ and $M = \\frac43\\pi r^3\\rho$ to get $\\rho_c$.'
    },

    graphs:[
      { title:'Galaxy rotation curve → dark matter',
        plot:{ w:320, h:240, x:[0,5], y:[0,1.5], xLabel:'$r$', yLabel:'$v$',
          vlines:[{x:1, label:'edge of visible bulge'}],
          curves:[
            { f:r=> r<1 ? r : 1/Math.sqrt(r), from:0, color:'neg', dash:true, label:'expected: $v\\propto 1/\\sqrt r$', labelAt:2.2, labelY:0.42 },
            { f:r=> r<1 ? r : 1+0.08*Math.tanh(r-1), from:0, color:'pos', label:'observed: stays flat', labelAt:2.4, labelY:1.25 } ] },
        cap:'If almost all the mass were in the visible centre, stars further out would orbit more slowly, $v=\\sqrt{GM/r}$. Observed speeds stay roughly constant, so there must be extra unseen mass spread through the galaxy: <b>dark matter</b>. (Shape is schematic.)' },
      { title:'Radial velocity: star and orbiting planet',
        plot:{ w:320, h:240, x:[0,2.2], y:[-1.4,1.4], xLabel:'$t$', yLabel:'$v_r$',
          curves:[
            { f:t=>1.1*Math.sin(2*Math.PI*t), color:'neg', label:'planet', labelAt:1.25, labelY:1.25 },
            { f:t=>-0.35*Math.sin(2*Math.PI*t), color:'pos', label:'star', labelAt:0.85, labelY:0.52 } ],
          ticks:{ x:[{v:1,label:'$T$'},{v:2,label:'$2T$'}] } },
        cap:'Opposite phase: they’re always on opposite sides of the centre of mass. Same period $T$. Speeds in inverse ratio to masses: $M_\\text{star}v_\\text{star}=M_\\text{planet}v_\\text{planet}$. With $v = 2\\pi r/T$ you can get each orbit radius, then the masses.' },
      { title:'Hubble’s law',
        plot:{ w:320, h:240, x:[0,5], y:[0,5], xLabel:'$D$', yLabel:'$v$',
          curves:[{ f:D=>0.9*D, color:'acc', label:'gradient $=H_0$', labelAt:3.4, labelY:3.6 }],
          points:[[0.6,0.7],[1.1,0.8],[1.5,1.5],[2.1,1.7],[2.6,2.5],[3.2,2.7],[3.7,3.5],[4.3,3.8]].map(([x,y])=>({x,y,r:2.6,color:'soft'})) },
        cap:'Recession velocity (from redshift) against distance is roughly a straight line through the origin. Gradient $=H_0$; $1/H_0$ gives an estimate of the age of the universe.' },
    ],

    defs:[
      { term:'Kepler’s 1st law', ref:'2.8 (a)', def:'Each planet moves in an ellipse with the Sun at one focus.' },
      { term:'Kepler’s 2nd law', ref:'2.8 (a)', def:'The line joining a planet to the centre of the Sun sweeps out equal areas in equal times.' },
      { term:'Kepler’s 3rd law', ref:'2.8 (a)', def:'$T^2$, the square of the period of the planet’s motion, is proportional to $r^3$, where $r$ is the semi-major axis of its ellipse. (For nearly circular orbits, $r$ may be taken as the mean distance from the Sun.)' },
      { term:'Dark matter', ref:'2.8 (e)', def:'Matter which we can’t see, or detect by any sort of radiation, but whose existence we infer from its gravitational effects.' },
      { term:'Radial velocity of a star', ref:'2.8 (i)', def:'The component of a star’s velocity along the line joining it and an observer on the Earth.' },
      { term:'Galactic radial velocity', ref:'2.8 (k)', def:'The mean component of a galaxy’s velocity along the line joining it and an observer on Earth.' },
    ],
    defsHint:'From the Eduqas definitions list',

    extras:[
      { title:'Good to know', html:`<div class="cards2">
        <div class="mini"><h3>The Higgs boson and dark matter</h3><p>The Higgs field gives particles their mass. Some theories suggest dark matter particles could interact with the Higgs, so studying the Higgs boson (found at the LHC in 2012) may help identify what dark matter is.</p></div>
        <div class="mini"><h3>Edge-on orbits</h3><p>The exoplanet method assumes we see the orbit edge-on, so the radial velocity we measure is the full orbital speed.</p></div>
        <div class="mini"><h3>Centre of mass</h3><p>$M_1 r_1 = M_2 r_2$ and $r_1 + r_2 = d$. The heavier body sits closer to the centre of mass and moves more slowly.</p></div>
        <div class="mini"><h3>Mass from an orbit</h3><p>Measure $T$ and $r$ of something orbiting it, then $M=\\dfrac{4\\pi^2r^3}{GT^2}$. The orbiting body’s own mass cancels out.</p></div>
      </div>` }
    ]
  });
})();
