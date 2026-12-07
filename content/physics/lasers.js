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
    ]
  });
})();
