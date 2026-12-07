/* Physics · Component 3 · 3.1 The nature of waves */
(function(){
  const k = 2*Math.PI/2;   // wavelength 2 units
  Atlas.register('physics/nature-of-waves', {
    intro:'A progressive wave carries <b>energy</b>, not stuff: each particle just wobbles about where it was. Two kinds of wobble (across = transverse, along = longitudinal), one key equation ($c = f\\lambda$), and two graphs that look the same but mean different things — displacement against <b>position</b> (a snapshot) and against <b>time</b> (one particle’s motion).',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'prog', col:2, row:1, cls:'core', t:'Progressive wave', x:'transfers energy, no transfer of matter' },
        { id:'tr', col:1, row:2, t:'Transverse', x:'oscillations ⟂ travel · can be polarised' },
        { id:'lo', col:3, row:2, t:'Longitudinal', x:'oscillations ∥ travel · compressions and rarefactions' },
        { id:'pol', col:1, row:3, t:'Polarisation', x:'oscillations in only one direction ⟂ travel' },
        { id:'q', col:2, row:2, cls:'soft', t:'Describing it', x:'amplitude, wavelength, frequency, period, speed' },
        { id:'c', col:2, row:3, cls:'soft', t:'$c = f\\lambda$', x:'speed = frequency × wavelength' },
        { id:'phase', col:3, row:3, t:'Phase', x:'in phase / antiphase · wavefronts ⟂ rays' },
      ],
      links:[
        { from:'prog', to:'tr', label:'' }, { from:'prog', to:'lo', label:'' }, { from:'prog', to:'q', label:'' },
        { from:'tr', to:'pol', label:'only transverse' }, { from:'q', to:'c', label:'' }, { from:'q', to:'phase', label:'' },
      ]
    },
    formulas:{ cols:2,
      groups:[
        { id:'g1', col:1, row:1, title:'Wave equation', items:[
          { id:'c', tex:'c=f\\lambda', label:'one wavelength passes in one period', src:'booklet' } ]},
        { id:'g2', col:2, row:1, title:'Period', items:[
          { id:'T', tex:'T=\\frac1f', label:'', src:'booklet' } ]},
      ],
      links:[ { from:'T', to:'c', label:'$c=\\lambda/T$' } ]
    },
    graphs:[
      { title:'Displacement against position (a snapshot)', plot:{ w:320, h:220, x:[0,5], y:[-1.5,1.5], xLabel:'$x$', yLabel:'$y$',
          curves:[{ f:x=>Math.sin(k*x), color:'acc' }],
          segs:[{x1:0.5,y1:1.25,x2:2.5,y2:1.25,both:true,width:1.1,label:'$\\lambda$',cls:'small b'},{x1:4.5,y1:0,x2:4.5,y2:1,both:true,width:1.1}],
          labels:[{x:4.75,y:0.5,html:'$A$',cls:'small'}] },
        cap:'Shows the whole wave at one instant. The repeat <b>distance</b> is the wavelength $\\lambda$.' },
      { title:'Displacement against time (one point)', plot:{ w:320, h:220, x:[0,5], y:[-1.5,1.5], xLabel:'$t$', yLabel:'$y$',
          curves:[{ f:t=>Math.sin(k*t), color:'pos' }],
          segs:[{x1:0.5,y1:1.25,x2:2.5,y2:1.25,both:true,width:1.1,label:'$T$',cls:'small b'}] },
        cap:'Same shape, different axis: the repeat <b>time</b> is the period $T = 1/f$. Always read the $x$-axis label first.' },
      { title:'In phase and in antiphase', plot:{ w:320, h:220, x:[0,5], y:[-1.5,1.5], xLabel:'$t$', yLabel:'$y$',
          curves:[{ f:t=>Math.sin(k*t), color:'acc', label:'A', labelAt:4.65, labelY:1.1 }, { f:t=>-Math.sin(k*t), color:'neg', dash:true, label:'B (antiphase)', labelAt:3.95, labelY:-1.3 }] },
        cap:'In phase: same point in the cycle at the same time. Antiphase: half a cycle ($\\pi$ rad, 180°) apart.' },
    ],
    defs:[
      { term:'Progressive wave', ref:'3.1 (a)', def:'A pattern of disturbances travelling through a medium and carrying energy with it, involving the particles of the medium oscillating about their equilibrium positions.' },
      { term:'Transverse wave', ref:'3.1 (b)', def:'One where the particle oscillations are at right angles to the direction of travel (propagation) of the wave.' },
      { term:'Longitudinal wave', ref:'3.1 (b)', def:'One where the particle oscillations are in line with (parallel to) the direction of travel (propagation) of the wave.' },
      { term:'Polarised wave', ref:'3.1 (c)', def:'A transverse wave in which particle oscillations occur in only one of the directions at right angles to the direction of wave propagation.' },
      { term:'In phase', ref:'3.1 (d)', def:'Waves arriving at a point are in phase if they have the same frequency and are at the same point in their cycles at the same time.' },
      { term:'Wavelength', ref:'3.1 (e)', def:'The minimum distance (measured along the direction of propagation) between two points on the wave oscillating in phase.' },
      { term:'Frequency of a wave', ref:'3.1 (e)', def:'The number of cycles of a wave that pass a given point in one second (equivalently, the number of oscillations per second of any particle in the medium).' },
      { term:'Speed of a wave', ref:'3.1 (e)', def:'The distance that the wave profile moves per unit time.' },
    ],
    extras:[
      { title:'Also in the spec', html:`<div class="cards2">
        <div class="mini"><h3>Wavefronts and rays</h3><p>All points on a wavefront oscillate in phase. Rays (directions of travel) are at right angles to wavefronts.</p></div>
        <div class="mini"><h3>Specified practical: polarisation</h3><p>Rotate a polarising filter (analyser) in a beam of polarised light and record the intensity: it varies from a maximum to (nearly) zero every 90°.</p></div>
      </div>` }
    ]
  });
})();
