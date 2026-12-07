/* Physics · Component 3 · 3.7 Particles and nuclear structure */
(function(){
  Atlas.register('physics/particles', {
    intro:'Rutherford’s scattering showed the atom has a tiny, dense, positive <b>nucleus</b>. Zoom further and everything is built from two families: <b>leptons</b> (electron, neutrino) and <b>quarks</b> (up, down). Quarks only appear in groups — <b>hadrons</b>. Four interactions act between them, and in every reaction charge, lepton number and baryon number are conserved.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'ruth', col:1, row:1, cls:'soft', t:'Rutherford scattering', x:'most α straight through; a few bounce back → tiny massive nucleus' },
        { id:'lep', col:2, row:1, cls:'soft', t:'Leptons', x:'electron $e^-$ (−1) · electron neutrino $\\nu_e$ (0)' },
        { id:'qk', col:3, row:1, cls:'soft', t:'Quarks', x:'up $u$ ($+\\tfrac23$) · down $d$ ($-\\tfrac13$)' },
        { id:'anti', col:2, row:2, t:'Antiparticles', x:'same properties, opposite charge · annihilate with particles' },
        { id:'had', col:3, row:2, cls:'core', t:'Hadrons', x:'baryons $qqq$ · antibaryons $\\bar q\\bar q\\bar q$ · mesons $q\\bar q$' },
        { id:'pn', col:3, row:3, t:'Proton $uud$, neutron $udd$', x:'pions: $\\pi^+ = u\\bar d$, $\\pi^- = \\bar u d$' },
        { id:'forces', col:1, row:3, t:'Four interactions', x:'gravitational, weak, electromagnetic, strong' },
        { id:'cons', col:2, row:3, cls:'core', t:'Conservation laws', x:'charge · lepton number · baryon number' },
      ],
      links:[
        { from:'lep', to:'anti', label:'' }, { from:'qk', to:'had', label:'never alone', strong:true }, { from:'had', to:'pn', label:'' },
        { from:'anti', to:'cons', label:'' }, { from:'forces', to:'cons', label:'weak: flavour change, neutrinos' },
      ]
    },
    formulas:{ cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'Charges (in units of $e$)', items:[
          { id:'q', tex:'u=+\\tfrac23,\\ \\ d=-\\tfrac13,\\ \\ e^-=-1,\\ \\ \\nu_e=0', label:'table given in the data booklet', src:'booklet', display:false } ]},
        { id:'g2', col:2, row:1, title:'Numbers to conserve', items:[
          { id:'L', tex:'L:\\ e^-,\\nu_e=+1;\\ \\ e^+,\\bar\\nu_e=-1', label:'lepton number', src:'booklet', display:false },
          { id:'B', tex:'B:\\ \\text{baryon}=+1,\\ \\text{quark}=+\\tfrac13', label:'baryon number; antiparticles negative; mesons 0', src:'memorise', display:false } ]},
        { id:'g3', col:3, row:1, title:'Closest approach (Rutherford)', items:[
          { id:'F', tex:'F=\\frac{1}{4\\pi\\varepsilon_0}\\frac{Q_1Q_2}{r^2}', label:'max force between α ($2e$) and gold nucleus ($79e$) at closest approach', src:'booklet' } ]},
      ],
      links:[ { from:'q', to:'L', label:'' }, { from:'L', to:'B', label:'' } ],
      note:'<b>β⁻ decay as quarks:</b> $d \\to u + e^- + \\bar\\nu_e$, i.e. $n \\to p + e^- + \\bar\\nu_e$. Check: charge $0 = +1 - 1 + 0$ ✓; lepton number $0 = 0 + 1 - 1$ ✓; baryon number $1 = 1$ ✓. A quark changed flavour and a neutrino appeared ⇒ <b>weak</b> interaction.'
    },
    graphs:[
      { kind:'html', html:`<div class="tablewrap"><table class="t">
        <tr><th>Interaction</th><th>Experienced by</th><th>Range</th><th>Comments</th></tr>
        <tr><td>Gravitational</td><td>all matter</td><td>infinite</td><td>very weak — negligible except between large objects such as planets</td></tr>
        <tr><td>Weak</td><td>all leptons, all quarks (so all hadrons)</td><td>very short</td><td>only significant when e-m and strong interactions don’t operate; the only one that changes quark flavour or involves neutrinos</td></tr>
        <tr><td>Electromagnetic</td><td>all charged particles</td><td>infinite</td><td>also felt by neutral hadrons, as they are made of charged quarks</td></tr>
        <tr><td>Strong</td><td>all quarks (so all hadrons)</td><td>short</td><td>holds quarks together in hadrons and nucleons in nuclei</td></tr></table></div>` },
      { kind:'html', html:`<div class="cards2">
        <div class="mini"><h3>Plum pudding vs nuclear model</h3><p>Plum pudding: positive charge spread through the whole atom, so the force on an α is small everywhere — no big deflections. Rutherford: all the positive charge in a tiny nucleus, so near it the Coulomb force is enormous — a few α bounce back.</p></div>
        <div class="mini"><h3>Working out quark content</h3><p>Baryon with charge +2: $uuu$ ($\\Delta^{++}$). Charge 0 baryon: $udd$. Charge −1 baryon: $ddd$. Meson with charge +1: $u\\bar d$.</p></div>
        <div class="mini"><h3>Antiparticle symbols</h3><p>Positron $e^+$, antineutrino $\\bar\\nu_e$, antiquarks $\\bar u$ ($-\\tfrac23$), $\\bar d$ ($+\\tfrac13$), antiproton $\\bar p = \\bar u\\bar u\\bar d$.</p></div>
      </div>` }
    ],
    graphsTitle:'Tables and examples',
    defs:[
      { term:'Lepton', ref:'3.7 (c)', def:'Leptons are electrons and electron-neutrinos (and analogous pairs of the second and third generations).' },
      { term:'Hadron', ref:'3.7 (f)', def:'Particles consisting of quarks or antiquarks bound together. Only hadrons (and quarks/antiquarks themselves) can ‘feel’ the strong force.' },
      { term:'Baryon', ref:'3.7 (f)', def:'A hadron consisting of 3 quarks or 3 antiquarks. The best known baryons are the nucleons (protons and neutrons).' },
      { term:'Meson', ref:'3.7 (f)', def:'A hadron consisting of a quark–antiquark pair.' },
    ],
    examples:[
{ title:'Using conservation laws', marks:4, source:'In the style of Eduqas Component 3 (2023 Q8)',
        q:`<p>In beta-minus decay, $\\text{n} \\to \\text{p} + \\text{e}^- + X$. Use conservation of charge, baryon number and lepton number to identify $X$, and state which interaction is responsible.</p>`,
        a:`<div class="tablewrap"><table class="t"><tr><th></th><th>n</th><th>→ p</th><th>+ e⁻</th><th>+ X</th></tr>
        <tr><td>Charge</td><td>0</td><td>+1</td><td>−1</td><td>0</td></tr><tr><td>Baryon number</td><td>1</td><td>1</td><td>0</td><td>0</td></tr>
        <tr><td>Lepton number</td><td>0</td><td>0</td><td>+1</td><td>−1</td></tr></table></div>
        <p>$X$ has no charge, no baryon number, and lepton number $-1$: it is an <b>electron antineutrino</b>, $\\bar\\nu_e$. The <b>weak</b> interaction is responsible — a quark changes flavour (d → u, so udd → uud).</p>`,
        tip:'Lay it out as a table: it’s quick, clear and shows every conservation law for the method marks.' },
      { title:'A particle that decays into two photons', marks:3, source:'In the style of Eduqas Component 3 (2023 Q8)',
        q:`<p>A stationary neutral particle $X$ decays into two gamma photons, each of energy $67.5\\text{ MeV}$. Calculate its mass in kg, and explain why two photons are produced, not one.</p>`,
        a:`<p>Total energy $= 135\\text{ MeV} = 135\\times10^6\\times1.60\\times10^{-19} = 2.16\\times10^{-11}\\text{ J}$. $m = \\dfrac{E}{c^2} = \\dfrac{2.16\\times10^{-11}}{(3.00\\times10^8)^2} = 2.4\\times10^{-28}\\text{ kg}$ (it’s a neutral pion, $\\pi^0$).</p>
        <p>It starts at rest with zero momentum. A single photon always carries momentum, so momentum is only conserved if two photons go off in opposite directions.</p>`,
        tip:'MeV → J: multiply by $1.60\\times10^{-13}$.' },
{ title:'Beta-minus decay', marks:5, source:'In the style of Eduqas Component 3',
        q:`<p>In $\\beta^-$ decay, a neutron changes into a proton: $\\text{n} \\to \\text{p} + \\text{e}^- + \\bar\\nu_e$.</p>
        <p>(a) Show that charge, baryon number and lepton number are all conserved. [3]</p>
        <p>(b) Describe the change at quark level, and name the interaction responsible. [2]</p>`,
        a:`<p><b>(a)</b></p>
        <div class="tablewrap"><table class="t"><tr><th></th><th>n</th><th>→</th><th>p</th><th>e⁻</th><th>$\\bar\\nu_e$</th></tr>
        <tr><td>Charge</td><td>0</td><td></td><td>+1</td><td>−1</td><td>0</td></tr>
        <tr><td>Baryon number</td><td>1</td><td></td><td>1</td><td>0</td><td>0</td></tr>
        <tr><td>Lepton number</td><td>0</td><td></td><td>0</td><td>+1</td><td>−1</td></tr></table></div>
        <p>Each row totals the same on both sides (0, 1 and 0), so all three are conserved.</p>
        <p><b>(b)</b> udd → uud: a <b>down quark changes into an up quark</b>. Only the <b>weak interaction</b> can change quark flavour (and it is the only one that involves neutrinos).</p>`,
        tip:'An antineutrino has lepton number −1. That is exactly why it has to be there: it balances the electron’s +1.' }
    ], // end examples
  });
})();
