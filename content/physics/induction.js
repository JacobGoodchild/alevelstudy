/* Physics · Component 3 · 3.10 Electromagnetic induction */
(function(){
  Atlas.register('physics/induction', {
    intro:'Change the magnetic flux through a circuit and you get an emf. How big? Equal to the <b>rate of change of flux linkage</b> (Faraday). Which way? So as to <b>oppose</b> the change (Lenz) — otherwise you’d get energy for nothing. A wire cutting field lines and a rotating coil are both the same idea.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'phi', col:1, row:1, cls:'soft', t:'Flux $\\Phi = AB\\cos\\theta$', x:'how much field passes through the coil' },
        { id:'link', col:2, row:1, cls:'soft', t:'Flux linkage $N\\Phi$', x:'flux × number of turns' },
        { id:'far', col:2, row:2, cls:'core', t:'Faraday’s law', x:'emf = rate of change of flux linkage' },
        { id:'lenz', col:3, row:2, cls:'core', t:'Lenz’s law', x:'induced current opposes the change · the minus sign' },
        { id:'rod', col:1, row:3, t:'Moving wire', x:'sweeps area $lv$ per second → emf $= Blv$' },
        { id:'coil', col:2, row:3, t:'Rotating coil', x:'emf varies sinusoidally: biggest when coil is parallel to $B$' },
        { id:'en', col:3, row:3, t:'Energy conservation', x:'you have to push against the opposing force' },
      ],
      links:[
        { from:'phi', to:'link', label:'$\\times N$' }, { from:'link', to:'far', label:'changing', strong:true },
        { from:'far', to:'lenz', label:'direction' }, { from:'far', to:'rod', label:'' }, { from:'far', to:'coil', label:'' }, { from:'lenz', to:'en', label:'because of' },
      ]
    },
    formulas:{ cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'Flux', items:[
          { id:'phi', tex:'\\Phi=AB\\cos\\theta', label:'$\\theta$ = angle between $B$ and the <b>normal</b> to the coil · Wb = T m²', src:'booklet' },
          { id:'NP', tex:'\\text{flux linkage}=N\\Phi', label:'Wb (or Wb turn)', src:'booklet' } ]},
        { id:'g2', col:2, row:1, title:'Faraday + Lenz', items:[
          { id:'far', tex:'\\mathcal{E}=-\\frac{\\Delta(N\\Phi)}{\\Delta t}', label:'minus sign is Lenz’s law', src:'memorise' } ]},
        { id:'g3', col:3, row:1, title:'Special cases', items:[
          { id:'rod', tex:'\\mathcal{E}=Blv', label:'straight wire moving at right angles to $B$', src:'derived' },
          { id:'rot', tex:'\\mathcal{E}=BAN\\omega\\sin\\omega t', label:'coil rotating at $\\omega$; only needed qualitatively in this topic', src:'derived' } ]},
      ],
      links:[
        { from:'phi', to:'NP', label:'' }, { from:'NP', to:'far', label:'rate of change', strong:true },
        { from:'far', to:'rod', label:'$\\Delta\\Phi/\\Delta t = Blv$' }, { from:'far', to:'rot', label:'$\\Phi = AB\\cos\\omega t$' },
      ],
      note:'Faraday’s law is <b>not</b> in the data booklet as an equation — learn it and its wording. Rotating coil: flux is biggest when the coil faces the field ($\\theta = 0$) but changing slowest there, so the emf is <b>zero</b>; emf is biggest when the coil plane is parallel to $B$.'
    },
    graphs:[
      { title:'Rotating coil: flux and emf', wide:true, plot:{ w:640, h:240, x:[0,4.3*Math.PI], y:[-1.3,1.3], xLabel:'$t$',
          curves:[ { f:t=>Math.cos(t), color:'soft', dash:true, label:'$N\\Phi$', labelAt:0.5, labelY:1.15 },
                   { f:t=>Math.sin(t), color:'acc', width:2.2, label:'$\\mathcal{E}$', labelAt:2.1, labelY:1.15 } ],
          ticks:{ x:[{v:Math.PI/2,label:'$T/4$'},{v:Math.PI,label:'$T/2$'},{v:2*Math.PI,label:'$T$'}] } },
        cap:'emf = −gradient of the flux-linkage graph. Where flux linkage is at a peak (flat), emf is zero; where flux linkage crosses zero (steepest), emf is biggest. Doubling the rotation speed doubles both the frequency and the peak emf.' },
    ],
    defs:[
      { term:'Magnetic flux, $\\Phi$', ref:'3.10 (a)', def:'If a single-turn coil of wire encloses an area $A$, and a magnetic field $B$ makes an angle $\\theta$ with the normal to the plane of the coil, the magnetic flux through the coil is given by $\\Phi = AB\\cos\\theta$.', unit:'Wb = T m²' },
      { term:'Flux linkage, $N\\Phi$', ref:'3.10 (a)', def:'If the above coil consists of $N$ turns, the flux linkage is given by $N\\Phi$.', unit:'Wb or Wb turn' },
      { term:'Faraday’s law', ref:'3.10 (b)', def:'When the flux linking an electrical circuit is changing, an emf is induced in the circuit of magnitude equal to the rate of change of flux linkage. $\\mathcal{E} = -\\dfrac{\\Delta(N\\Phi)}{\\Delta t}$ (the − sign is from Lenz’s law).' },
      { term:'Lenz’s law', ref:'3.10 (b)', def:'The direction of any current resulting from an induced emf is such as to oppose the change in flux linkage that is causing the current.' },
    ],
    extras:[
      { title:'Using Lenz’s law', html:`<div class="cards2">
        <div class="mini"><h3>Magnet into a coil</h3><p>N pole approaching: the coil makes its own N pole at that end to push back. Pulling away: S pole at that end to pull back. Either way you do work, which becomes electrical energy.</p></div>
        <div class="mini"><h3>Moving rod on rails</h3><p>Induced current in the rod feels $F = BIl$ backwards, opposing the motion. Keep it moving at steady speed: your force $= BIl$, power $= Fv = \\mathcal{E}I$.</p></div>
        <div class="mini"><h3>Falling magnet in a tube</h3><p>Through a copper tube it falls slowly: eddy currents in the tube oppose its motion. Through a plastic tube it falls freely.</p></div>
      </div>` }
    ]
  });
})();
