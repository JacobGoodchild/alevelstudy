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
    ],
    examples:[
{ title:'Speed of sound by echo', marks:4, source:'In the style of Eduqas Component 3 (2023 Q1)',
        q:`<p>A student claps in front of a wall $90.0\\text{ m}$ away and times the echo as $0.51\\text{ s}$. (a) Calculate the speed of sound. [2] (b) A loudspeaker produces a $440\\text{ Hz}$ note. Calculate the wavelength. [2]</p>`,
        a:`<p><b>(a)</b> The sound goes there <b>and back</b>: distance $= 180\\text{ m}$. $v = \\dfrac{180}{0.51} = 353\\text{ m s}^{-1} \\approx 350\\text{ m s}^{-1}$.</p>
        <p><b>(b)</b> $\\lambda = \\dfrac{v}{f} = \\dfrac{353}{440} = 0.80\\text{ m}$.</p>`,
        tip:'Echo = twice the distance. Reaction time makes a single clap timing very uncertain — timing many claps in rhythm with the echo is better.' },
      { title:'Polarisation', marks:3, source:'In the style of Eduqas Component 3',
        q:`<p>Explain what is meant by a polarised wave, and describe how you could show that light is a transverse wave.</p>`,
        a:`<p>A polarised wave oscillates in <b>one plane only</b> (containing the direction of travel). Look at a light source through two Polaroid filters. Rotate one: the light seen gets dimmer, reaching a minimum (nearly dark) when the filters are at $90^\\circ$ and maximum again at $180^\\circ$. Only transverse waves can be polarised, since longitudinal waves oscillate along the direction of travel.</p>`,
        tip:'The key phrase is “oscillations in one plane”. Sound can’t be polarised.' },
      { title:'Phase difference', marks:2, source:'In the style of Eduqas Component 3',
        q:`<p>Two points on a progressive wave of wavelength $1.2\\text{ m}$ are $0.30\\text{ m}$ apart along the direction of travel. Calculate their phase difference in radians.</p>`,
        a:`<p>Phase difference $= \\dfrac{x}{\\lambda}\\times2\\pi = \\dfrac{0.30}{1.2}\\times2\\pi = \\dfrac{\\pi}{2}\\text{ rad}$ (a quarter of a cycle, $90^\\circ$).</p>`,
        tip:'One whole wavelength = $2\\pi$ rad = $360^\\circ$.' }
    ], // end examples
  });
})();
