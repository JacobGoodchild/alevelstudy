/* Physics · Component 3 · 3.5 Lasers */
(function(){
  Atlas.register('physics/lasers', {
    intro:'A laser is a <b>light amplifier</b>. One photon triggers an excited atom to release an identical photon (stimulated emission), and so on in a chain. For that to win over absorption, more atoms must be in the upper level than the lower one — a <b>population inversion</b> — which needs pumping and a 3- or 4-level system.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'stim', col:1, row:1, cls:'core', t:'Stimulated emission', x:'passing photon triggers an identical photon' },
        { id:'coh', col:1, row:2, t:'Coherent light', x:'same frequency, phase, direction, polarisation' },
        { id:'inv', col:2, row:1, cls:'soft', t:'Population inversion', x:'$N_2 > N_1$: more atoms up than down' },
        { id:'two', col:2, row:2, t:'Not with 2 levels', x:'pumping excites and de-excites equally' },
        { id:'three', col:2, row:3, t:'3- and 4-level systems', x:'pump to a high level, fast drop to a long-lived upper laser level' },
        { id:'pump', col:3, row:1, cls:'soft', t:'Pumping', x:'feeding energy in to create the inversion' },
        { id:'struct', col:3, row:2, t:'Structure', x:'amplifying medium between two mirrors, one partly transmitting' },
        { id:'semi', col:3, row:3, t:'Semiconductor lasers', x:'small, cheap, efficient · CDs, DVDs, telecoms' },
      ],
      links:[
        { from:'stim', to:'coh', label:'gives' }, { from:'stim', to:'inv', label:'needs' },
        { from:'pump', to:'inv', label:'creates' }, { from:'inv', to:'two', label:'' }, { from:'two', to:'three', label:'solution' },
        { from:'pump', to:'struct', label:'' }, { from:'struct', to:'semi', label:'e.g.' },
      ]
    },
    graphs:[
      { title:'Four-level laser system', plot:{ w:340, h:260, x:[0,6], y:[-0.3,4.4], noAxes:true,
          hlines:[ {y:0,from:0.6,to:4.4,solid:true,color:'ink',label:'ground $E_0$',labelX:5.3,cls:'small'},
                   {y:1.0,from:0.6,to:4.4,solid:true,color:'ink',label:'lower laser level $E_1$',labelX:5.3,cls:'small'},
                   {y:2.8,from:0.6,to:4.4,solid:true,color:'ink',label:'upper laser level $E_2$',labelX:5.3,cls:'small'},
                   {y:3.9,from:0.6,to:4.4,solid:true,color:'ink',label:'pump level $E_3$',labelX:5.3,cls:'small'} ],
          segs:[ {x1:1.0,y1:0,x2:1.0,y2:3.85,arrow:true,color:'acc',width:2,label:'pump',cls:'small box'},
                 {x1:1.6,y1:3.9,x2:2.4,y2:2.85,arrow:true,color:'soft',width:1.4,dash:true},
                 {x1:2.9,y1:2.8,x2:2.9,y2:1.05,arrow:true,color:'pos',width:2.4,label:'laser photon',cls:'small box'},
                 {x1:3.6,y1:1.0,x2:4.0,y2:0.05,arrow:true,color:'soft',width:1.4,dash:true} ],
          labels:[{x:2.4,y:3.55,html:'fast',cls:'small'},{x:4.2,y:0.6,html:'fast',cls:'small'}] },
        cap:'Atoms are pumped up, drop quickly to the long-lived upper laser level and pile up there. The lower laser level empties quickly, so it’s easy to keep $N_2 > N_1$. (Not to scale.)' },
    ],
    defs:[
      { term:'Stimulated emission', ref:'3.5 (a)', def:'The emission of a photon from an excited atom, triggered by a passing photon of energy equal to the energy gap between the excited state and a lower state. The emitted photon has the same frequency, phase, direction of travel and polarisation as the passing photon.' },
      { term:'Population inversion', ref:'3.5 (b)', def:'A situation in which a higher energy state in an atomic system is more heavily populated than a lower energy state (a less excited state or the ground state) of the same system.' },
      { term:'Pumping', ref:'3.5 (e)', def:'Feeding energy into the amplifying medium of a laser to produce a population inversion.' },
    ],
    extras:[
      { title:'Why each piece is needed', html:`<div class="cards2">
        <div class="mini"><h3>Why not 2 levels?</h3><p>Pumping photons are equally likely to cause absorption and stimulated emission between the same two levels, so at best you reach $N_2 = N_1$ — never more.</p></div>
        <div class="mini"><h3>Mirrors</h3><p>Send photons back and forth through the medium so each one triggers many more. One mirror lets a small fraction out as the beam.</p></div>
        <div class="mini"><h3>Semiconductor laser</h3><p>Advantages: small, cheap, far more efficient than other lasers. Uses: CD/DVD/Blu-ray players, fibre-optic telecommunications, barcode readers.</p></div>
      </div>` }
    ],
    examples:[
{ title:'How a laser works', marks:5, source:'In the style of Eduqas Component 3 (2023 Q6)',
        q:`<p>(a) State what is meant by a metastable energy level. [1] (b) Explain what population inversion is and why it is needed for a laser to work. [3] (c) Explain why a laser needs at least three energy levels. [1]</p>`,
        a:`<p><b>(a)</b> An excited level where electrons stay for a relatively long time (a long lifetime) before dropping down spontaneously.</p>
        <p><b>(b)</b> Population inversion: more electrons in the upper (metastable) level than in the lower level of the laser transition. A passing photon is more likely to cause <b>stimulated emission</b> (making a second identical photon) from an upper electron than to be <b>absorbed</b> by a lower one, so the light is amplified.</p>
        <p><b>(c)</b> With two levels, pumping excites and de-excites equally — the best you can get is equal populations, never an inversion. A third level lets electrons be pumped up, then drop quickly into the metastable level where they build up.</p>`,
        tip:'“Stimulated emission” photons have the same frequency, phase, direction and polarisation as the photon that triggered them.' },
      { title:'Photons from a laser pointer', marks:2, source:'In the style of Eduqas Component 3',
        q:`<p>A $1.0\\text{ mW}$ laser emits light of wavelength $633\\text{ nm}$. Calculate the number of photons emitted per second.</p>`,
        a:`<p>Photon energy $= \\dfrac{hc}{\\lambda} = \\dfrac{(6.63\\times10^{-34})(3.00\\times10^8)}{633\\times10^{-9}} = 3.14\\times10^{-19}\\text{ J}$.</p>
        <p>Number per second $= \\dfrac{1.0\\times10^{-3}}{3.14\\times10^{-19}} = 3.2\\times10^{15}\\text{ s}^{-1}$.</p>`,
        tip:'Power ÷ energy per photon = photons per second.' },
{ title:'Three-level and four-level lasers', marks:4, source:'In the style of Eduqas Component 3',
        q:`<p>Explain why a population inversion is easier to achieve in a four-level laser system than in a three-level system.</p>`,
        a:`<ul><li>In a <b>three-level</b> system, the lower laser level is the ground state, which starts with almost all the atoms in it. To get a population inversion ($N_2 \\gt N_1$), more than half of all the atoms must be pumped out of the ground state, which needs a lot of pumping.</li>
        <li>In a <b>four-level</b> system, the lower laser level is above the ground state and is almost empty to begin with.</li>
        <li>Electrons leave that lower level very quickly (it has a very short lifetime), so it stays nearly empty.</li>
        <li>So even a small number of atoms in the upper (metastable) level gives $N_2 \\gt N_1$: much less pumping is needed.</li></ul>`,
        tip:'Name the levels involved. Say which level is the lower laser level and why it is (or is not) easy to keep it nearly empty.' }
    ], // end examples
  });
})();
