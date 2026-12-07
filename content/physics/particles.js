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
    ]
  });
})();
