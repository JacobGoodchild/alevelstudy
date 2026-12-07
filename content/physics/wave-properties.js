/* Physics · Component 3 · 3.2 Wave properties */
(function(){
  Atlas.register('physics/wave-properties', {
    intro:'One rule — <b>superposition</b> (displacements add) — explains interference, diffraction gratings and stationary waves. What decides the result is the <b>path difference</b>: whole wavelengths give bright/loud, half-wavelengths give dark/quiet.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'sup', col:2, row:1, cls:'core', t:'Superposition', x:'total displacement = sum of individual displacements' },
        { id:'diff', col:1, row:1, cls:'soft', t:'Diffraction', x:'spreading at gaps and edges; most when $\\lambda$ ≈ gap' },
        { id:'coh', col:3, row:1, cls:'soft', t:'Coherent sources', x:'constant phase difference, same frequency' },
        { id:'pd', col:2, row:2, cls:'soft', t:'Path difference', x:'$n\\lambda$ → constructive · $(n+\\tfrac12)\\lambda$ → destructive' },
        { id:'young', col:1, row:3, t:'Young’s double slit', x:'$\\lambda = a\\Delta y/D$' },
        { id:'grat', col:2, row:3, t:'Diffraction grating', x:'$d\\sin\\theta = n\\lambda$ · sharp, widely spaced orders' },
        { id:'stat', col:3, row:3, t:'Stationary waves', x:'two waves travelling opposite ways · nodes $\\lambda/2$ apart' },
      ],
      links:[
        { from:'diff', to:'sup', label:'waves overlap' }, { from:'coh', to:'sup', label:'needed for steady pattern' },
        { from:'sup', to:'pd', label:'depends on' },
        { from:'pd', to:'young', label:'2 slits' }, { from:'pd', to:'grat', label:'many slits' }, { from:'sup', to:'stat', label:'opposite directions', bend:30 },
      ]
    },
    formulas:{ cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'Two sources in phase', items:[
          { id:'con', tex:'\\text{path diff}=n\\lambda', label:'constructive (maximum)', src:'memorise' },
          { id:'des', tex:'\\text{path diff}=(n+\\tfrac12)\\lambda', label:'destructive (minimum)', src:'memorise' } ]},
        { id:'g2', col:2, row:1, title:'Young’s fringes', items:[
          { id:'y', tex:'\\lambda=\\frac{a\\Delta y}{D}', label:'$a$ = slit separation, $\\Delta y$ = fringe spacing, $D$ = slits to screen (needs $D \\gg a$)', src:'booklet' } ]},
        { id:'g3', col:3, row:1, title:'Diffraction grating', items:[
          { id:'g', tex:'d\\sin\\theta=n\\lambda', label:'$d$ = slit spacing (= 1/lines per metre), $n$ = order', src:'booklet' },
          { id:'nmax', tex:'n_\\text{max}\\le\\frac{d}{\\lambda}', label:'since $\\sin\\theta \\le 1$; round down', src:'derived' } ]},
        { id:'g4', col:2, row:2, title:'Stationary waves', items:[
          { id:'node', tex:'\\text{node to node}=\\frac{\\lambda}{2}', label:'antinodes midway between nodes', src:'memorise' },
          { id:'c', tex:'c=f\\lambda', label:'find $\\lambda$ from node spacing, then the speed', src:'booklet' } ]},
      ],
      links:[
        { from:'con', to:'y', label:'small angles', strong:true }, { from:'con', to:'g', label:'path diff $=d\\sin\\theta$', strong:true },
        { from:'node', to:'c', label:'' },
      ],
      note:'<b>Deriving $d\\sin\\theta=n\\lambda$:</b> light from neighbouring slits a distance $d$ apart, travelling at angle $\\theta$, has path difference $d\\sin\\theta$. Bright beam when that’s a whole number of wavelengths. Tiny $d$ ⇒ orders far apart; many slits ⇒ orders very sharp.'
    },
    graphs:[
      { title:'Superposition of two waves', plot:{ w:320, h:220, x:[0,5], y:[-2.2,2.2], xLabel:'$x$', yLabel:'$y$',
          curves:[{ f:x=>Math.sin(Math.PI*x), color:'soft', dash:true, width:1.4 }, { f:x=>0.7*Math.sin(Math.PI*x+0.9), color:'soft', dash:true, width:1.4 },
                  { f:x=>Math.sin(Math.PI*x)+0.7*Math.sin(Math.PI*x+0.9), color:'acc', label:'sum', labelAt:4.55, labelY:1.95 }] },
        cap:'At every point, add the two displacements (dashed) to get the resultant (solid).' },
      { title:'Stationary wave: snapshots', plot:{ w:320, h:220, x:[0,4.2], y:[-1.4,1.4], xLabel:'$x$', yLabel:'$y$',
          curves:[1,0.6,0.2,-0.2,-0.6,-1].map((a,i)=>({ f:x=>a*Math.sin(Math.PI*x), from:0, to:4, color: i<3?'pos':'neg', width:1.4, dash:i>=3 })),
          points:[0,1,2,3,4].map(x=>({x,y:0,r:3.5,color:'ink'})),
          labels:[{x:1,y:-0.25,html:'N',cls:'small'},{x:1.5,y:1.25,html:'A',cls:'small'},{x:2.5,y:1.25,html:'A',cls:'small'}],
          segs:[{x1:1,y1:-0.75,x2:2,y2:-0.75,both:true,width:1,label:'$\\lambda/2$',cls:'small t'}] },
        cap:'Nodes (N) never move; antinodes (A) have the biggest amplitude. All points between neighbouring nodes move in phase; across a node they are in antiphase. No energy is carried along.' },
      { title:'Grating orders', plot:{ w:320, h:220, x:[-1.2,1.2], y:[-0.1,1.3], noAxes:true,
          segs:[ {x1:0,y1:0,x2:0,y2:1.15,arrow:true,color:'acc',width:2}, ...[1,2].flatMap(n=>{ const s=n*0.38, th=Math.asin(s); return [{x1:0,y1:0,x2:1.15*Math.sin(th),y2:1.15*Math.cos(th),arrow:true,color:'pos',width:1.6},{x1:0,y1:0,x2:-1.15*Math.sin(th),y2:1.15*Math.cos(th),arrow:true,color:'pos',width:1.6}]; }),
                 {x1:-1.1,y1:0,x2:1.1,y2:0,width:3,color:'#9a8f78'} ],
          labels:[{x:0,y:1.24,html:'$n=0$',cls:'small'},{x:0.47,y:1.15,html:'$n=1$',cls:'small'},{x:0.93,y:0.8,html:'$n=2$',cls:'small'},{x:0.3,y:-0.06,html:'grating',cls:'small t'}] },
        cap:'Drawn for $\\lambda/d = 0.38$: $\\sin\\theta = 0.38$ and $0.76$, so only orders 0, 1, 2 exist on each side.' },
    ],
    defs:[
      { term:'Diffraction', ref:'3.2 (a)', def:'The spreading out of waves when they meet obstacles, such as the edges of a slit. Some of the wave’s energy travels into the geometrical shadows of the obstacles.' },
      { term:'Principle of superposition', ref:'3.2 (f)', def:'If waves from two sources (or travelling by different routes from the same source) occupy the same region, the total displacement at any point is the vector sum of their individual displacements at that point.' },
      { term:'Phase difference', ref:'3.2 (m)', def:'The difference in position of 2 points within a cycle of oscillation, given as a fraction of the cycle or as an angle (one cycle = 2π or 360°), with a statement of which point is ahead.' },
      { term:'Coherence', ref:'3.2 (m)', def:'Waves or sources which have a constant phase difference between them (and therefore the same frequency) are coherent.' },
      { term:'Stationary (standing) wave', ref:'3.2 (o)', def:'A pattern of disturbances in a medium in which energy is not propagated. The amplitude is zero at equally spaced nodes, rising to maxima at antinodes, midway between the nodes.' },
    ],
    extras:[
      { title:'Good to know', html:`<div class="cards2">
        <div class="mini"><h3>Diffraction and gap size</h3><p>Little diffraction when $\\lambda \\ll$ gap. If $\\lambda \\ge$ gap, waves spread as roughly semicircular wavefronts; if $\\lambda$ is smaller, the main beam spreads through less than 180°.</p></div>
        <div class="mini"><h3>Why Young mattered</h3><p>His double-slit interference pattern was strong evidence that light is a wave.</p></div>
        <div class="mini"><h3>Coherent vs not</h3><p>Lasers: coherent. Filament lamps, LEDs, two separate lamps: not coherent. For visible interference the sources also need oscillations in the same direction.</p></div>
        <div class="mini"><h3>Progressive vs stationary</h3><p>Progressive: carries energy, same amplitude everywhere, phase changes steadily along it. Stationary: no energy transfer, amplitude varies (nodes/antinodes), points between nodes in phase.</p></div>
        <div class="mini"><h3>Specified practicals</h3><p>Wavelength with Young’s slits and with a grating; speed of sound with stationary waves (e.g. resonance tube: successive resonances $\\lambda/2$ apart).</p></div>
      </div>` }
    ],
    examples:[
{ title:'Diffraction grating', marks:6, source:'In the style of Eduqas Component 3 (2023 Q2)',
        q:`<p>Light of wavelength $633\\text{ nm}$ passes through a diffraction grating. The second-order maxima are at $39.3^\\circ$ to the straight-through direction.</p>
        <ol type="a"><li>Calculate the number of lines per cm on the grating. [3]</li><li>Find the highest order that can be seen. [2]</li>
        <li>Explain why measuring a higher order gives a more precise wavelength. [1]</li></ol>`,
        a:`<p><b>(a)</b> $d\\sin\\theta = n\\lambda \\Rightarrow d = \\dfrac{2\\times633\\times10^{-9}}{\\sin39.3^\\circ} = 2.00\\times10^{-6}\\text{ m}$. Lines per metre $= 1/d = 5.00\\times10^{5}$, so $5.00\\times10^{3}$ lines per cm.</p>
        <p><b>(b)</b> $\\sin\\theta \\le 1 \\Rightarrow n \\le \\dfrac{d}{\\lambda} = \\dfrac{2.00\\times10^{-6}}{633\\times10^{-9}} = 3.16$. Highest order $= 3$.</p>
        <p><b>(c)</b> Bigger angles/distances are measured with the same absolute uncertainty, so the <b>percentage</b> uncertainty is smaller.</p>`,
        tip:'Always round the maximum order <b>down</b>. Lines per cm, not per m — read the question.' },
      { title:'Young’s double slits', marks:4, source:'In the style of Eduqas Component 3',
        q:`<p>A laser shines on two slits $0.50\\text{ mm}$ apart. Bright fringes on a screen $2.40\\text{ m}$ away are $3.0\\text{ mm}$ apart. Calculate the wavelength, and explain why the slits must be coherent sources.</p>`,
        a:`<p>$\\lambda = \\dfrac{a\\Delta y}{D} = \\dfrac{(0.50\\times10^{-3})(3.0\\times10^{-3})}{2.40} = 6.3\\times10^{-7}\\text{ m}$ (630 nm).</p>
        <p>Coherent means a constant phase difference. Then the phase difference at each point on the screen stays fixed, so bright (path difference $n\\lambda$) and dark (path difference $(n+\\tfrac12)\\lambda$) fringes stay in place. Without it, the pattern would shift randomly too fast to see.</p>`,
        tip:'Measure across several fringes and divide, to reduce the uncertainty in $\\Delta y$.' },
      { title:'Stationary wave on a string', marks:4, source:'In the style of Eduqas Component 3',
        q:`<p>A string fixed at both ends $0.80\\text{ m}$ apart vibrates at $240\\text{ Hz}$ with three loops. Calculate the wave speed and state the phase relationship between points in adjacent loops.</p>`,
        a:`<p>Three loops = three half-wavelengths: $\\tfrac32\\lambda = 0.80 \\Rightarrow \\lambda = 0.533\\text{ m}$. $v = f\\lambda = 240\\times0.533 = 128\\text{ m s}^{-1}$.</p>
        <p>Points in the same loop are in phase; points in adjacent loops are in <b>antiphase</b> (π rad apart).</p>`,
        tip:'Node to node = $\\lambda/2$. Unlike progressive waves, amplitude varies from point to point and phase jumps by π across each node.' }
    ], // end examples
  });
})();
