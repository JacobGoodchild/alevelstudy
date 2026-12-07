/* Physics · Component 3 · Option D Energy and the Environment
   Kept as its own page so it can be swapped for another option. */
(function(){
  // Planck spectrum (shape only) — wavelength in micrometres
  const planck = (lum, T) => { const l = lum*1e-6; return 1/(Math.pow(l,5)*(Math.exp(1.4388e-2/(l*T))-1)); };
  const sunPk = planck(2.9e-3/5800*1e6, 5800), earthPk = planck(2.9e-3/288*1e6, 288);
  Atlas.register('physics/energy-environment', {
    intro:'Two big questions. <b>Why is the Earth warming?</b> — its temperature settles where energy in from the Sun balances energy radiated back out, and greenhouse gases shift that balance. <b>Where can our energy come from?</b> — sun, wind, water, nuclear and fuel cells, each with a power equation you can use. Plus keeping heat in: conduction and U-values.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'bal', col:1, row:1, cls:'core', t:'Thermal equilibrium', x:'power in from Sun = power radiated by Earth' },
        { id:'spec', col:1, row:2, cls:'soft', t:'Sun vs Earth spectra', x:'Sun peaks in visible; Earth in far IR (Wien)' },
        { id:'gh', col:1, row:3, t:'Greenhouse effect', x:'CO₂ etc. absorb Earth’s IR and re-radiate some back' },
        { id:'sea', col:1, row:4, t:'Sea levels', x:'land ice melting raises them; floating ice doesn’t' },
        { id:'src', col:2, row:1, cls:'core', t:'Energy sources', x:'renewable and non-renewable' },
        { id:'sol', col:2, row:2, t:'Solar', x:'$I = P/A$ · inverse square · PV efficiency' },
        { id:'wind', col:2, row:3, t:'Wind', x:'$P = \\tfrac12A\\rho v^3$' },
        { id:'hydro', col:2, row:4, t:'Tidal, hydro, pumped storage', x:'$E_p \\to E_k$: $mgh$ per second' },
        { id:'nuc', col:3, row:2, t:'Nuclear', x:'fission: enrichment, breeding · fusion: triple product' },
        { id:'fc', col:3, row:3, t:'Fuel cells', x:'H₂ + O₂ → electricity + water' },
        { id:'ins', col:3, row:1, cls:'core', t:'Keeping heat in', x:'conduction equation · U-values' },
      ],
      links:[
        { from:'bal', to:'spec', label:'Stefan + Wien' }, { from:'spec', to:'gh', label:'' }, { from:'gh', to:'sea', label:'warming' },
        { from:'src', to:'sol', label:'' }, { from:'sol', to:'wind', label:'' }, { from:'wind', to:'hydro', label:'compare' },
        { from:'src', to:'nuc', label:'' }, { from:'nuc', to:'fc', label:'' },
      ]
    },
    formulas:{ cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'Radiation balance', items:[
          { id:'st', tex:'P=A\\sigma T^4', label:'Stefan', src:'booklet' },
          { id:'wi', tex:'\\lambda_\\text{max}=\\frac{W}{T}', label:'Wien, $W = 2.90\\times10^{-3}$ m K', src:'booklet' },
          { id:'I', tex:'I=\\frac{P}{A}', label:'intensity; point source spreads over $4\\pi d^2$', src:'booklet' } ]},
        { id:'g2', col:2, row:1, title:'Power from moving fluids', items:[
          { id:'wind', tex:'P=\\tfrac12A\\rho v^3', label:'power available in the wind', src:'booklet' },
          { id:'hyd', tex:'P=\\frac{m}{t}gh=\\rho\\frac{V}{t}gh', label:'hydro / tidal / pumped storage', src:'derived' },
          { id:'eff', tex:'\\text{efficiency}=\\frac{\\text{useful output}}{\\text{input}}', label:'', src:'booklet', display:false } ]},
        { id:'g3', col:3, row:1, title:'Heat flow', items:[
          { id:'cond', tex:'\\frac{\\Delta Q}{\\Delta t}=-AK\\frac{\\Delta\\theta}{\\Delta x}', label:'$K$ = thermal conductivity (W m⁻¹ K⁻¹)', src:'booklet' },
          { id:'U', tex:'P=UA\\Delta\\theta', label:'$U$ in W m⁻² K⁻¹; low $U$ = good insulator', src:'booklet' },
          { id:'Ul', tex:'\\frac{1}{U}=\\frac{1}{U_1}+\\frac{1}{U_2}', label:'layers in contact: same heat flow through each; temperature drops add', src:'derived' } ]},
      ],
      links:[
        { from:'st', to:'I', label:'$\\div 4\\pi d^2$' }, { from:'wind', to:'hyd', label:'' },
        { from:'cond', to:'U', label:'$U = K/\\Delta x$', strong:true }, { from:'U', to:'Ul', label:'' },
      ],
      note:'<b>Where $\\tfrac12A\\rho v^3$ comes from:</b> in one second, a cylinder of air of length $v$ passes through area $A$: mass $= \\rho Av$; its kinetic energy is $\\tfrac12(\\rho Av)v^2$. So doubling wind speed gives <b>8×</b> the power. A real turbine can only extract part of this (theoretical max ≈ 59%), because the air can’t be stopped completely.'
    },
    graphs:[
      { title:'Sun’s spectrum (5800 K)', plot:{ w:320, h:230, x:[0,3], y:[0,1.15], xLabel:'$\\lambda$ / μm', yLabel:'intensity',
          shades:[{ f:l=>planck(l,5800)/sunPk, from:0.4, to:0.7, color:'warn', opacity:0.22, label:'visible', labelAt:[0.55,0.45] }],
          curves:[{ f:l=>planck(l,5800)/sunPk, from:0.08, to:3, n:300, color:'acc' }],
          ticks:{ x:[0.5,1,2].map(v=>({v,label:String(v)})) } },
        cap:'Peak near 0.5 μm (visible). Wien: $\\lambda_\\text{max} = 2.90\\times10^{-3}/5800 = 0.50$ μm.' },
      { title:'Earth’s spectrum (288 K)', plot:{ w:320, h:230, x:[0,40], y:[0,1.15], xLabel:'$\\lambda$ / μm', yLabel:'intensity',
          curves:[{ f:l=>planck(l,288)/earthPk, from:1.5, to:40, n:300, color:'neg' }],
          ticks:{ x:[10,20,30].map(v=>({v,label:String(v)})) } },
        cap:'Peak near 10 μm — far infrared. Greenhouse gases are transparent to most sunlight but absorb strongly here. Note the x-axis scale is 13× wider than the Sun’s.' },
      { title:'Wind power against speed', plot:{ w:320, h:230, x:[0,16], y:[0,1.1], xLabel:'$v$ / m s⁻¹', yLabel:'$P$',
          curves:[{ f:v=>Math.pow(v/15,3), color:'acc', label:'$P\\propto v^3$', labelAt:9, labelY:0.55 }],
          points:[{x:7.5,y:0.125,label:'$P$',dx:-0.9,dy:0.06},{x:15,y:1,label:'$8P$',dx:-1.2,dy:0}] },
        cap:'Cubic: double the speed, eight times the power. Turbines are put where the wind is fast and steady.' },
      { title:'Temperature through a two-layer wall', plot:{ w:320, h:230, x:[0,1], y:[0,22], xLabel:'distance through wall', yLabel:'$\\theta$ / °C', origin:'',
          shades:[{ f:()=>22, from:0, to:0.4, color:'soft', opacity:0.12, label:'brick', labelAt:[0.2,4] },{ f:()=>22, from:0.4, to:1, color:'warn', opacity:0.12, label:'insulation', labelAt:[0.75,17] }],
          curves:[{ f:x=>20-5*x/0.4, from:0, to:0.4, color:'acc', width:2.2 },{ f:x=>15-13*(x-0.4)/0.6, from:0.4, to:1, color:'acc', width:2.2 }],
          ticks:{ y:[{v:20,label:'20'},{v:2,label:'2'}] } },
        cap:'Same heat flow through both layers, so where $K$ is small (insulation) the temperature gradient must be steep. Most of the temperature drop is across the insulator.' },
    ],
    defs:[
      { term:'Greenhouse effect', ref:'Opt D (a)(i)', def:'The glass of a greenhouse transmits the visible radiation from the Sun (and some of the near ultraviolet and near infra-red), but does not transmit the far infra-red given out by the ‘cool’ contents of the greenhouse, instead absorbing it and re-radiating back into the greenhouse. Certain gases in the Earth’s atmosphere act much like greenhouse glass. The higher the concentration of these gases the warmer the Earth’s surface and atmosphere.' },
      { term:'Archimedes’ principle', ref:'Opt D (a)(iv)', def:'Any object, wholly or partially immersed in a fluid experiences a force equal to the weight of the fluid displaced by the object.' },
      { term:'Solar constant', ref:'Opt D (b)(i)', def:'The solar radiated energy crossing a plane perpendicular to the line joining the Earth to the Sun, just outside the Earth’s atmosphere, per second per unit area. The mean value is 1.35 kW m⁻².' },
      { term:'Nuclear fusion', ref:'Opt D (b)(iv)', def:'If light nuclei are brought together with enough kinetic energy they can join together to make a heavier nucleus. Usually a proton or neutron is produced as well. The fusion products have more kinetic energy than the original kinetic energy supplied.' },
      { term:'Nuclear fission', ref:'Opt D (b)(iv)', def:'Certain nuclei of large mass number (e.g. uranium-235) are fissile: they can absorb a (slow) neutron and will then split into (usually) two smaller, beta-radioactive, nuclei. Two or more neutrons are also released. The ‘fragments’ have large kinetic energies.' },
      { term:'Enrichment of uranium', ref:'Opt D (b)(iv)', def:'The process of increasing the proportion of the fissile uranium-235 to the non-fissile uranium-238 in a sample of uranium.' },
      { term:'Breeding (of Pu-239)', ref:'Opt D (b)(iv)', def:'If U-238 is bombarded with fast (high energy) neutrons, the resulting U-239 decays by beta emission in two steps to produce Pu-239. This will undergo fission with slow (‘thermal’) neutrons. Thus nuclear fuel can be ‘bred’ from U-238.' },
      { term:'Fuel cell', ref:'Opt D (c)', def:'A device which uses chemical energy from fuel to provide electrical energy directly. In a hydrogen fuel cell hydrogen combines with oxygen producing electrical energy — the electrolysis of water in reverse.' },
      { term:'Thermal conduction equation; thermal conductivity, $K$', ref:'Opt D (d)', def:'The rate of flow of heat $\\dfrac{\\Delta Q}{\\Delta t}$ through a slice of material of cross-sectional area $A$ is given by $\\dfrac{\\Delta Q}{\\Delta t} = -KA\\dfrac{\\Delta\\theta}{\\Delta x}$, in which $\\dfrac{\\Delta\\theta}{\\Delta x}$ is the temperature gradient (the temperature difference across the faces of the slice divided by its thickness) and $K$ is a constant for the material called its thermal conductivity.', unit:'$K$: W m⁻¹ K⁻¹' },
      { term:'U-value', ref:'Opt D (e)', def:'Describes how well a building material conducts heat: the rate of transfer of heat through one square metre of the material divided by the difference in temperature across the material. A low U-value indicates a high level of insulation.', unit:'W m⁻² K⁻¹' },
    ],
    defsHint:'From the Eduqas glossary. Two small slips in the glossary are corrected here: it prints $\\Delta Q/\\Delta x$ for the temperature gradient (it means $\\Delta\\theta/\\Delta x$) and “dispersed” for “displaced” in Archimedes’ principle.',
    extras:[
      { title:'Explain-style points', html:`<div class="cards2">
        <div class="mini"><h3>Sea levels</h3><p>A floating iceberg already displaces its own weight of water (Archimedes), so when it melts the level barely changes. Ice on <b>land</b> (Greenland, Antarctica) adds new water to the sea. Warmer water also expands.</p></div>
        <div class="mini"><h3>Sun’s energy source</h3><p>Main branch of the proton–proton chain: overall $4\\,{}^1_1\\text{H} \\to {}^4_2\\text{He} + 2e^+ + 2\\nu_e$ (+ γ). Energy travels to Earth as electromagnetic radiation; much is absorbed and re-emitted in the atmosphere as near infrared.</p></div>
        <div class="mini"><h3>Fusion is hard</h3><p>Nuclei must get close despite repulsion → very high temperature (~10⁸ K). Need high density and long confinement time too: the <b>triple product</b> $nT\\tau$ must exceed a threshold. Plasma must not touch the walls (magnetic confinement).</p></div>
        <div class="mini"><h3>Fission reactors</h3><p>Natural uranium is ~0.7% U-235: enrich it to a few %. Moderator slows neutrons so U-235 absorbs them; control rods absorb neutrons to keep exactly one per fission going on. Fast breeder reactors make Pu-239 from U-238.</p></div>
        <div class="mini"><h3>Pumped storage</h3><p>Pump water uphill when demand is low, release it through turbines at peak demand. Responds in seconds; overall efficiency roughly 70–80%.</p></div>
        <div class="mini"><h3>Fuel cell benefits</h3><p>Only product is water — no CO₂ at the point of use. Efficient (not limited like a heat engine). But hydrogen must be made, stored and transported; making it can produce CO₂.</p></div>
      </div>` }
    ],
    examples:[
{ title:'Heat loss through a window', marks:4, source:'In the style of Eduqas Component 3, Option D',
        q:`<p>A single-glazed window has area $2.0\\text{ m}^2$ and thickness $4.0\\text{ mm}$; glass has thermal conductivity $0.80\\text{ W m}^{-1}\\text{ K}^{-1}$. The inner and outer surfaces of the glass are at $15^\\circ\\text{C}$ and $5^\\circ\\text{C}$.</p>
        <ol type="a"><li>Calculate the rate of heat flow through the glass. [2]</li><li>Explain why double glazing reduces heat loss. [2]</li></ol>`,
        a:`<p><b>(a)</b> $\\dfrac{\\Delta Q}{\\Delta t} = -KA\\dfrac{\\Delta\\theta}{\\Delta x}$; in magnitude $= 0.80\\times2.0\\times\\dfrac{10}{0.0040} = 4.0\\times10^{3}\\text{ W}$.</p>
        <p><b>(b)</b> The gap holds trapped air (or argon), which has a very low thermal conductivity, and the gap is narrow so convection is small. Most of the temperature difference is now across this poorly conducting gap, so the temperature gradient in each pane is small and the overall rate of heat flow is much lower.</p>`,
        tip:'In real windows the surface temperatures are much closer together than room and outside air, because of the still air layers on each side — that is why U-values are used for whole walls/windows.' },
      { title:'U-values', marks:4, source:'In the style of Eduqas Component 3, Option D (2023 Q14)',
        q:`<p>An uninsulated wall has a U-value of $1.5\\text{ W m}^{-2}\\text{ K}^{-1}$ and an area of $12\\text{ m}^2$.</p>
        <ol type="a"><li>Explain what the U-value means. [2]</li><li>Calculate the rate of heat loss when it is $20^\\circ\\text{C}$ inside and $5^\\circ\\text{C}$ outside. [2]</li></ol>`,
        a:`<p><b>(a)</b> $1.5\\text{ W}$ of heat flows through each square metre of wall for each kelvin of temperature difference between inside and outside.</p>
        <p><b>(b)</b> $P = UA\\Delta\\theta = 1.5\\times12\\times15 = 270\\text{ W}$.</p>`,
        tip:'A lower U-value means better insulation.' },
      { title:'Wind turbine power', marks:4, source:'In the style of Eduqas Component 3, Option D',
        q:`<p>A wind turbine has blades $40\\text{ m}$ long. Air density is $1.2\\text{ kg m}^{-3}$. (a) Show that the kinetic energy of the wind passing through the blades each second is about $3\\text{ MW}$ when the wind speed is $10\\text{ m s}^{-1}$. (b) By what factor does this change if the wind speed doubles?</p>`,
        a:`<p><b>(a)</b> Swept area $A = \\pi(40)^2 = 5030\\text{ m}^2$. Mass of air per second $= \\rho Av$. KE per second $= \\tfrac12(\\rho Av)v^2 = \\tfrac12\\rho Av^3 = \\tfrac12(1.2)(5030)(10)^3 = 3.0\\times10^{6}\\text{ W}$ ✓</p>
        <p><b>(b)</b> $P \\propto v^3$, so doubling the speed multiplies it by $2^3 = 8$.</p>`,
        tip:'Not all of this can be extracted — the air must keep moving out behind the turbine. Derive $\\tfrac12\\rho Av^3$ rather than just quoting it.' }
    ], // end examples
  });
})();
