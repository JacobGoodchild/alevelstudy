/* Physics · Component 2 · 2.5 Solids under stress */
(function(){
  Atlas.register('physics/solids-under-stress', {
    intro:'Force and extension depend on the size of the sample. Divide them out — force by area, extension by length — and you get <b>stress</b> and <b>strain</b>, which belong to the <b>material</b>. Their ratio in the straight-line part is the <b>Young modulus</b>. Then the shape of the stress–strain graph tells you what kind of solid it is: metal (ductile), glass (brittle) or rubber (polymer).',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'hooke', col:1, row:1, cls:'soft', t:'Hooke’s law $F = kx$', x:'for this spring / this wire' },
        { id:'ss', col:2, row:1, cls:'core', t:'Stress and strain', x:'$\\sigma = F/A$, $\\varepsilon = \\Delta l / l$ — the material, not the sample' },
        { id:'E', col:3, row:1, cls:'soft', t:'Young modulus $E = \\sigma/\\varepsilon$', x:'stiffness of the material' },
        { id:'W', col:1, row:2, t:'Energy stored', x:'area under $F$–$x$ · $\\frac12Fx$ while Hooke applies' },
        { id:'types', col:2, row:2, t:'Types of solid', x:'crystalline · amorphous · polymeric' },
        { id:'metal', col:1, row:3, t:'Metals (ductile)', x:'elastic then plastic · dislocations · necking' },
        { id:'glass', col:2, row:3, t:'Glass (brittle)', x:'Hooke’s law up to sudden fracture · cracks' },
        { id:'rubber', col:3, row:3, t:'Rubber (polymer)', x:'large strain, low $E$ · hysteresis' },
      ],
      links:[
        { from:'hooke', to:'ss', label:'÷ size of sample', strong:true }, { from:'ss', to:'E', label:'ratio' },
        { from:'hooke', to:'W', label:'area' },
        { from:'types', to:'metal', label:'' }, { from:'types', to:'glass', label:'' }, { from:'types', to:'rubber', label:'' },
        { from:'ss', to:'types', label:'graph shape depends on' },
      ]
    },
    formulas:{ cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'The sample', items:[
          { id:'F', tex:'F=kx', label:'$k$ = spring constant (force per unit extension)', src:'booklet' },
          { id:'W', tex:'W=\\tfrac12Fx', label:'work done stretching = area under $F$–$x$ (Hooke region)', src:'booklet' },
          { id:'W2', tex:'E=\\tfrac12kx^2', label:'elastic potential energy (Component 1 booklet)', src:'booklet' } ]},
        { id:'g2', col:2, row:1, title:'The material', items:[
          { id:'s', tex:'\\sigma=\\frac{F}{A}', label:'stress (Pa)', src:'booklet' },
          { id:'e', tex:'\\varepsilon=\\frac{\\Delta l}{l}', label:'strain (no unit)', src:'booklet' } ]},
        { id:'g3', col:3, row:1, title:'Stiffness of the material', items:[
          { id:'Y', tex:'E=\\frac{\\sigma}{\\varepsilon}', label:'Young modulus (Pa), in the Hooke’s law region', src:'booklet' },
          { id:'Y2', tex:'E=\\frac{Fl}{A\\,\\Delta l}', label:'all in one: use with a load–extension graph, gradient $=F/\\Delta l$', src:'derived' } ]},
      ],
      links:[
        { from:'F', to:'s', label:'$\\div A$' },
        { from:'e', to:'Y', label:'' },
        { from:'s', to:'Y', label:'÷ strain', strong:true },
        { from:'Y', to:'Y2', label:'substitute' },
      ],
      note:'Watch the letters: $E$ is the Young modulus here, $\\varepsilon$ is strain, and $\\sigma$ is stress — all different from their meanings in fields and stars!'
    },
    graphs:[
      { title:'Metal (e.g. copper): ductile', plot:{ w:300, h:240, x:[0,5], y:[0,2.4], xLabel:'$\\varepsilon$', yLabel:'$\\sigma$', origin:'$0$',
          curves:[{ f:x=> x<0.4 ? 3.5*x : x<4.2 ? 1.4+0.6*(1-Math.exp(-(x-0.4)*0.9)) - (x>3.4? 0.5*Math.pow(x-3.4,2):0) : NaN, from:0, to:4.25, n:800, color:'acc' }],
          points:[{x:4.2,y:1.4+0.6*(1-Math.exp(-3.8*0.9))-0.5*0.64,label:'fracture',dx:0.05,dy:0.18,cls:'small'}],
          segs:[{x1:2.6,y1:1.917,x2:2.052,y2:0,dash:true,color:'soft',label:'unload: parallel to start',cls:'small'}],
          labels:[{x:0.6,y:1.65,html:'elastic',cls:'small'},{x:2.2,y:2.15,html:'plastic flow',cls:'small'},{x:3.75,y:1.25,html:'necking',cls:'small'}] },
        cap:'Straight elastic part (gradient = Young modulus), then plastic strain as dislocations move. Unloading leaves a permanent strain. Finally a neck forms and it breaks (ductile fracture).' },
      { title:'Glass: brittle', plot:{ w:300, h:240, x:[0,5], y:[0,2.4], xLabel:'$\\varepsilon$', yLabel:'$\\sigma$', origin:'$0$',
          curves:[{ f:x=>1.9*x, from:0, to:1.05, color:'neg' }],
          points:[{x:1.05,y:1.995,label:'snaps',dx:0.15,dy:0.05,cls:'small'}] },
        cap:'Obeys Hooke’s law right up to fracture, with no plastic region. Cracks at surface flaws grow under tension. Stronger with fewer surface flaws (thin fibres) or with the surface under compression (toughened glass, pre-stressed concrete).' },
      { title:'Rubber: hysteresis', plot:{ w:300, h:240, x:[0,5], y:[0,2.4], xLabel:'$\\varepsilon$', yLabel:'$\\sigma$', origin:'$0$',
          params:[
            { fx:t=>t, fy:t=>0.75*Math.tanh(1.6*t)+0.055*Math.pow(t,2.6), t:[0,4.2], color:'pos', label:'loading', labelT:1.2, labelCls:'b small' },
            { fx:t=>t, fy:t=>0.75*Math.tanh(1.6*t)+0.055*Math.pow(t,2.6) - 0.35*Math.sin(Math.PI*t/4.2), t:[0,4.2], color:'neg', dash:true, label:'unloading', labelT:3.3, labelCls:'t small' } ] },
        cap:'Low Young modulus and huge strain: the tangled chain molecules straighten out (against thermal jiggling). Unloading curve lies below loading; the loop area is energy turned into heat per unit volume.' },
    ],
    defs:[
      { term:'Hooke’s law', ref:'2.5 (a)', def:'The tension in a spring or wire is proportional to its extension from its natural length, provided the extension is not too great.' },
      { term:'Spring constant, $k$', ref:'2.5 (a)', def:'The force per unit extension.', unit:'N m⁻¹' },
      { term:'Stress, $\\sigma$', ref:'2.5 (b)', def:'The force per unit cross-sectional area when equal opposing forces act on a body.', unit:'Pa or N m⁻²' },
      { term:'Strain, $\\varepsilon$', ref:'2.5 (b)', def:'The extension per unit length due to an applied stress.', unit:'none' },
      { term:'Young modulus, $E$', ref:'2.5 (b)', def:'$E = \\dfrac{\\text{tensile stress}}{\\text{tensile strain}}$, defined for the Hooke’s law region unless otherwise indicated.', unit:'Pa or N m⁻²' },
      { term:'Crystalline solid', ref:'2.5 (d)', def:'A solid consisting of a crystal, or of many crystals usually arranged randomly (strictly “polycrystalline”). Metals are polycrystalline. A crystal has atoms in a regular array with long-range order.' },
      { term:'Amorphous solid', ref:'2.5 (d)', def:'A solid with no long-range order in the way its atoms are arranged (though there may be ordered clusters), e.g. glass or brick.' },
      { term:'Polymeric solid', ref:'2.5 (d)', def:'A solid made up of chain-like molecules.' },
      { term:'Ductile material', ref:'2.5 (e)', def:'A material which can be drawn out into a wire — plastic strain occurs under enough stress.' },
      { term:'Elastic strain', ref:'2.5 (e)', def:'Strain that disappears when the stress is removed: the specimen returns to its original size and shape.' },
      { term:'Plastic strain', ref:'2.5 (e)', def:'Strain that decreases only slightly when the stress is removed. In a metal it arises from the movement of dislocations.' },
      { term:'Elastic limit', ref:'2.5 (e)', def:'The point at which deformation ceases to be elastic (maximum force for a specimen, maximum stress for a material).' },
      { term:'Dislocations', ref:'2.5 (e)', def:'Faults in crystals which reduce the stress needed for planes of atoms to slide. Simplest: an edge dislocation — the edge of an extra, incomplete plane of atoms.' },
      { term:'Grain boundaries', ref:'2.5 (e)', def:'The boundaries between crystals (grains) in a polycrystalline material.' },
      { term:'Ductile fracture (necking)', ref:'2.5 (e)', def:'Fracture of a ductile rod or wire, preceded by local thinning which increases the stress.' },
      { term:'Brittle material', ref:'2.5 (f)', def:'A material with no region of plastic flow, which under tension fails by brittle fracture.' },
      { term:'Brittle fracture', ref:'2.5 (f)', def:'Fracture under tension of a brittle material by crack propagation.' },
      { term:'Elastic hysteresis', ref:'2.5 (g)', def:'When a material such as rubber is stressed and then relaxed, the stress–strain graphs for increasing and decreasing stress don’t coincide, but form a loop.' },
    ],
    defsHint:'From the Eduqas definitions list — lots here, they come up often',
    extras:[
      { title:'Making metals stronger', html:`<div class="cards2">
        <div class="mini"><h3>Why metals are weak-ish</h3><p>Dislocations let planes of atoms slip one row at a time, which needs much less stress than sliding a whole plane at once.</p></div>
        <div class="mini"><h3>Pinning dislocations</h3><p>Anything that blocks dislocations makes the metal stronger: foreign atoms (alloys), other dislocations (work hardening), more grain boundaries (smaller grains).</p></div>
        <div class="mini"><h3>Specified practicals</h3><p>Young modulus of a metal wire: long wire, measure diameter with a micrometer, add loads, measure extension; gradient of $F$–$\\Delta l$ gives $E = \\text{gradient}\\times l/A$. Force–extension for rubber: load then unload to see hysteresis.</p></div>
      </div>` }
    ]
  });
})();
