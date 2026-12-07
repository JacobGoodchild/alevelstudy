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
    ],
    examples:[
{ title:'Moons of Jupiter and Kepler’s third law', marks:5, source:'In the style of Eduqas Component 2 (2024 used Io and Ganymede)',
        q:`<p>Data for two moons of Jupiter:</p><div class="tablewrap"><table class="t"><tr><th>Moon</th><th>Period $T$ / s</th><th>Orbit radius $r$ / m</th></tr>
        <tr><td>Europa</td><td>$3.068\\times10^{5}$</td><td>$6.711\\times10^{8}$</td></tr><tr><td>Callisto</td><td>$1.442\\times10^{6}$</td><td>$1.883\\times10^{9}$</td></tr></table></div>
        <ol type="a"><li>Show that the data are consistent with Kepler’s third law. [2]</li><li>Determine the mass of Jupiter. [3]</li></ol>`,
        a:`<p><b>(a)</b> Kepler 3: $T^2 \\propto r^3$, so $T^2/r^3$ should be the same for both.</p>
        <p>Europa: $\\dfrac{(3.068\\times10^5)^2}{(6.711\\times10^8)^3} = 3.114\\times10^{-16}\\text{ s}^2\\text{ m}^{-3}$. Callisto: $\\dfrac{(1.442\\times10^6)^2}{(1.883\\times10^9)^3} = 3.114\\times10^{-16}$. Equal ✓</p>
        <p><b>(b)</b> $T^2 = \\dfrac{4\\pi^2}{GM}r^3 \\Rightarrow M = \\dfrac{4\\pi^2}{G}\\cdot\\dfrac{r^3}{T^2} = \\dfrac{4\\pi^2}{(6.67\\times10^{-11})(3.114\\times10^{-16})} = 1.90\\times10^{27}\\text{ kg}$.</p>`,
        tip:'“Show consistent” needs a number for <b>both</b> moons and a sentence saying they agree. Kepler’s third law in the booklet form $T^2 = \\frac{4\\pi^2}{GM}r^3$ gives the central mass straight away.' },
      { title:'Geostationary orbit', marks:4, source:'In the style of Eduqas Component 2',
        q:`<p>A geostationary satellite orbits once every 24 hours. Mass of Earth $= 5.97\\times10^{24}\\text{ kg}$; radius $= 6.37\\times10^{6}\\text{ m}$.</p>
        <ol type="a"><li>Calculate its height above the surface. [3]</li><li>State one other condition for an orbit to be geostationary. [1]</li></ol>`,
        a:`<p><b>(a)</b> $r^3 = \\dfrac{GMT^2}{4\\pi^2} = \\dfrac{(6.67\\times10^{-11})(5.97\\times10^{24})(86\\,400)^2}{4\\pi^2}$, so $r = 4.22\\times10^{7}\\text{ m}$.</p>
        <p>Height $= r - R = 4.22\\times10^7 - 0.637\\times10^7 = 3.59\\times10^{7}\\text{ m}$ (about 36 000 km).</p>
        <p><b>(b)</b> It must orbit above the <b>equator</b>, moving in the <b>same direction</b> as the Earth rotates (west to east).</p>`,
        tip:'Convert 24 h to 86 400 s. The question asks for height, so subtract the Earth’s radius at the end — a classic lost mark.' },
      { title:'Finding an exoplanet by the wobble of its star', marks:6, source:'In the style of Eduqas Component 2 (2024 Q8)',
        q:`<p>A planet of mass $1.9\\times10^{27}\\text{ kg}$ orbits a star of mass $1.6\\times10^{30}\\text{ kg}$. Their centres are $7.5\\times10^{10}\\text{ m}$ apart.</p>
        <ol type="a"><li>Show that the centre of mass of the system is about $9\\times10^{7}\\text{ m}$ from the centre of the star. [2]</li>
        <li>Calculate the orbital period of the system. [2]</li>
        <li>Hence find the largest Doppler shift seen in the $656\\text{ nm}$ hydrogen line from the star, assuming the orbit is seen edge-on. [2]</li></ol>`,
        a:`<p><b>(a)</b> $r_{\\text{star}} = \\dfrac{m_{\\text{planet}}}{M + m}d = \\dfrac{1.9\\times10^{27}}{1.6019\\times10^{30}}\\times7.5\\times10^{10} = 8.9\\times10^{7}\\text{ m}$ ✓</p>
        <p><b>(b)</b> $T = 2\\pi\\sqrt{\\dfrac{d^3}{G(M+m)}} = 2\\pi\\sqrt{\\dfrac{(7.5\\times10^{10})^3}{(6.67\\times10^{-11})(1.6019\\times10^{30})}} = 1.25\\times10^{7}\\text{ s}$ (about 145 days).</p>
        <p><b>(c)</b> Star’s speed $v = \\dfrac{2\\pi r_{\\text{star}}}{T} = \\dfrac{2\\pi(8.9\\times10^7)}{1.25\\times10^7} = 45\\text{ m s}^{-1}$.</p>
        <p>$\\Delta\\lambda = \\dfrac{v}{c}\\lambda = \\dfrac{45}{3.00\\times10^8}\\times656\\times10^{-9} = 9.8\\times10^{-14}\\text{ m} \\approx 0.10\\text{ pm}$.</p>`,
        tip:'Both bodies orbit the centre of mass with the same period. Use the <b>separation</b> $d$ in the period formula, but the star’s own orbit radius for its speed.' },
      { title:'Galaxy rotation and dark matter', marks:4, source:'In the style of Eduqas Component 2',
        q:`<p>The visible mass of a galaxy is $3\\times10^{41}\\text{ kg}$, mostly near its centre.</p>
        <ol type="a"><li>Calculate the expected orbital speed of a star $5\\times10^{20}\\text{ m}$ from the centre. [2]</li>
        <li>Measured speeds stay roughly constant at large distances instead of falling. Explain what this suggests. [2]</li></ol>`,
        a:`<p><b>(a)</b> $v = \\sqrt{\\dfrac{GM}{r}} = \\sqrt{\\dfrac{(6.67\\times10^{-11})(3\\times10^{41})}{5\\times10^{20}}} = 2\\times10^{5}\\text{ m s}^{-1}$ (200 km s⁻¹).</p>
        <p><b>(b)</b> If almost all the mass were near the centre, $v \\propto 1/\\sqrt r$ and should drop off. Flat rotation curves mean the mass inside radius $r$ keeps growing with $r$: there is a lot of unseen mass spread through and around the galaxy — <b>dark matter</b>.</p>`,
        tip:'Link the evidence to the equation: $v = \\sqrt{GM/r}$ with constant $v$ needs $M \\propto r$.' },
      { title:'Hubble’s law and the critical density', marks:7, source:'In the style of Eduqas Component 2 (2023 Q8)',
        q:`<p>Use $H_0 = 2.20\\times10^{-18}\\text{ s}^{-1}$ and $1\\text{ light year} = 9.46\\times10^{15}\\text{ m}$.</p>
        <ol type="a"><li>A galaxy is $1.5\\times10^{9}$ light years away. Calculate its recession speed. [2]</li>
        <li>The hydrogen line at $656.3\\text{ nm}$ in the lab is seen in this galaxy’s spectrum. Calculate the wavelength observed. [2]</li>
        <li>Calculate the critical density of the universe and show it is equivalent to about 5 hydrogen atoms per cubic metre. [3]</li></ol>`,
        a:`<p><b>(a)</b> $D = 1.5\\times10^9\\times9.46\\times10^{15} = 1.42\\times10^{25}\\text{ m}$. $v = H_0D = (2.20\\times10^{-18})(1.42\\times10^{25}) = 3.1\\times10^{7}\\text{ m s}^{-1}$.</p>
        <p><b>(b)</b> $\\dfrac{\\Delta\\lambda}{\\lambda} = \\dfrac{v}{c} = \\dfrac{3.12\\times10^7}{3.00\\times10^8} = 0.104$. $\\Delta\\lambda = 68.3\\text{ nm}$, so $\\lambda = 725\\text{ nm}$ (redshifted).</p>
        <p><b>(c)</b> $\\rho_c = \\dfrac{3H_0^2}{8\\pi G} = \\dfrac{3(2.20\\times10^{-18})^2}{8\\pi(6.67\\times10^{-11})} = 8.7\\times10^{-27}\\text{ kg m}^{-3}$. Divide by the mass of a hydrogen atom ($1.67\\times10^{-27}\\text{ kg}$): $5.2$ atoms per m³ ✓</p>`,
        tip:'$v \\ll c$ here so $\\Delta\\lambda/\\lambda = v/c$ is fine. Redshift means the wavelength gets <b>longer</b> — add the shift.' }
    ], // end examples
  });
})();
