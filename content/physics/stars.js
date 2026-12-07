/* Physics · Component 2 · 2.7 Using radiation to investigate stars */
(function(){
  // Planck's law (the real black-body curve), λ in micrometres, scaled so the 6000 K peak = 1.
  const h=6.63e-34, c=3.00e8, k=1.38e-23;
  const B = (lum, T) => { const l = lum*1e-6; return (2*h*c*c/Math.pow(l,5)) / (Math.exp(h*c/(l*k*T)) - 1); };
  const W = 2.90e-3, peak = T => W/T*1e6;                       // Wien: λmax in μm
  const S = B(peak(6000), 6000);
  const bb = T => (x => x<=0.05 ? 0 : B(x,T)/S);
  const temps = [[6000,'pos'],[5000,'#c08a2e'],[4000,'neg']];

  Atlas.register('physics/stars', {
    intro:'A star is very nearly a <b>black body</b>. That means three measurements from Earth — the <b>colour</b> of its light, how <b>bright</b> it looks, and its <b>distance</b> — unlock its temperature, its power output and its size. Three laws do all the work: Wien, Stefan and the inverse square law.',

    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'star', col:2, row:1, cls:'core', t:'Star ≈ black body', x:'dense hot surface + thin cooler atmosphere' },
        { id:'cont', col:1, row:2, t:'Continuous spectrum', x:'from the dense surface' },
        { id:'abs', col:3, row:2, t:'Absorption lines', x:'atmosphere absorbs certain wavelengths → shows its elements' },
        { id:'T', col:1, row:3, cls:'soft', t:'Temperature $T$', x:'Wien: peak wavelength $\\propto 1/T$' },
        { id:'P', col:2, row:3, cls:'soft', t:'Luminosity $P$', x:'total power output' },
        { id:'d', col:3, row:3, cls:'soft', t:'Distance $d$', x:'inverse square law: $I = P/4\\pi d^2$' },
        { id:'r', col:2, row:4, t:'Size (radius $r$)', x:'Stefan: $P = 4\\pi r^2\\sigma T^4$' },
        { id:'multi', col:1, row:5, colSpan:3, cls:'dashed', t:'Multiwavelength astronomy', x:'look at the same region at different wavelengths (different photon energies) to reveal different processes' },
      ],
      links:[
        { from:'star', to:'cont', label:'emits' }, { from:'star', to:'abs', label:'light passes through atmosphere' },
        { from:'cont', to:'T', label:'find $\\lambda_{max}$' },
        { from:'d', to:'P', label:'measure $I$', arrow:'end' },
        { from:'T', to:'r', label:'$T^4$' }, { from:'P', to:'r', label:'Stefan', strong:true },
      ],
      note:'<strong>The usual chain:</strong> spectrum → $\\lambda_{max}$ → $T$ (Wien). Intensity at Earth + distance → $P$ (inverse square). Then $P$ and $T$ → surface area → radius (Stefan).'
    },

    formulas:{ cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'Temperature from colour', items:[
          { id:'wien', tex:'\\lambda_{max}=\\frac{W}{T}', label:'Wien’s law. $W = 2.90\\times10^{-3}$ m K. $T$ in <b>kelvin</b>.', src:'booklet' },
          { id:'K', tex:'T/\\text{K}=\\theta/{}^\\circ\\text{C}+273.15', label:'kelvin from celsius', src:'booklet' } ]},
        { id:'g2', col:2, row:1, title:'Power from temperature and size', items:[
          { id:'stef', tex:'P=A\\sigma T^4', label:'Stefan’s law. $P$ = luminosity, $\\sigma = 5.67\\times10^{-8}$ W m⁻² K⁻⁴', src:'booklet' },
          { id:'A', tex:'A=4\\pi r^2', label:'surface area of a sphere (star radius $r$)', src:'booklet' } ]},
        { id:'g3', col:3, row:1, title:'Power from what we receive', items:[
          { id:'inv', tex:'I=\\frac{P}{4\\pi d^2}', label:'intensity at distance $d$ (W m⁻²). Power spread over a sphere of radius $d$.', src:'memorise' } ]},
        { id:'g4', col:2, row:2, title:'Put together', items:[
          { id:'all', tex:'I=\\frac{4\\pi r^2\\sigma T^4}{4\\pi d^2}=\\frac{r^2\\sigma T^4}{d^2}', label:'handy for ratio questions comparing two stars', src:'derived' } ]},
      ],
      links:[
        { from:'wien', to:'stef', label:'gives $T$', strong:true },
        { from:'A', to:'all', label:'substitute' },
        { from:'inv', to:'stef', label:'gives $P$', strong:true },
        { from:'inv', to:'all', label:'' },
      ],
      note:'Ratio trick: if star X is twice as hot and the same size as Y, it’s $2^4 = 16$ times as luminous. If it has twice the radius at the same temperature, $2^2 = 4$ times.'
    },

    graphs:[
      { title:'Black-body spectra at three temperatures', wide:true,
        plot:{ w:640, h:300, x:[0,2.2], y:[0,1.12], xLabel:'$\\lambda\\ /\\ \\mu$m', yLabel:'intensity per unit wavelength', origin:'$0$',
          ticks:{ x:[0.5,1,1.5,2].map(v=>({v})) },
          shades:[{ f:x=>1.12, from:0.38, to:0.75, color:'#c08a2e', opacity:0.08, label:'visible', labelAt:[0.565,1.06] }],
          curves: temps.map(([T,col])=>({ f:bb(T), from:0.06, to:2.2, color:col, label:`$${T}$ K`, labelAt:peak(T)+0.12, labelY:bb(T)(peak(T))+0.04 })),
          curves2:null,
          points: temps.map(([T,col])=>({ x:peak(T), y:bb(T)(peak(T)), color:col })),
          vlines: temps.map(([T,col])=>({ x:peak(T), to:bb(T)(peak(T)), color:col })),
          labels:[{x:1.55,y:0.62,html:'hotter → <b>peak moves left</b> (Wien)<br>and <b>far more area</b> under the curve (Stefan, $\\propto T^4$)',cls:'small box'}] },
        cap:'Drawn from Planck’s black-body formula. Peaks are at $\\lambda_{max} = W/T$: 0.48 μm, 0.58 μm and 0.73 μm. The total area under each curve is the power per unit area, $\\sigma T^4$ — the 6000 K curve has $(6000/4000)^4 \\approx 5$ times the area of the 4000 K one.' },
      { title:'Inverse square law',
        plot:{ w:320, h:240, x:[0,4.2], y:[0,1.15], xLabel:'$d$', yLabel:'$I$',
          curves:[{ f:d=>0.25/(d*d), from:0.45, color:'acc' }],
          points:[{x:1,y:0.25,label:'$I$',dx:0.1,dy:0.06},{x:2,y:0.0625,label:'$I/4$',dx:0.1,dy:0.08},{x:3,y:0.25/9,label:'$I/9$',dx:0.1,dy:0.08}],
          ticks:{x:[{v:1,label:'$d$'},{v:2,label:'$2d$'},{v:3,label:'$3d$'}]} },
        cap:'Double the distance, quarter the intensity. The star’s power is spread over a sphere of area $4\\pi d^2$.' },
      { title:'What a stellar spectrum looks like',
        plot:{ w:320, h:240, x:[0.38,0.75], y:[0,1.15], xLabel:'$\\lambda$', yLabel:'$I$', origin:false,
          curves:[{ f:x=>{ let v=bb(5800)(x)/bb(5800)(0.5); [[0.4102,.012],[0.4341,.012],[0.4861,.014],[0.5890,.01],[0.6563,.016],[0.527,.008]].forEach(([c,w])=>{ v*=1-0.75*Math.exp(-Math.pow((x-c)/w*3,2)); }); return v; }, from:0.38, to:0.75, n:900, color:'acc' }],
          labels:[{x:0.56,y:0.2,html:'dips = absorption lines',cls:'small box'}] },
        cap:'Smooth continuous spectrum from the surface, with dark absorption lines where atoms in the star’s cooler atmosphere absorb particular wavelengths. (Line positions here are illustrative.)' },
    ],

    defs:[
      { term:'Black body', ref:'2.7 (b)', def:'A body (or surface) which absorbs all the electromagnetic radiation that falls upon it. No body is a better emitter of radiation at any wavelength than a black body at the same temperature.' },
      { term:'Wien’s displacement law', ref:'2.7 (d)', def:'The wavelength of peak emission from a black body is inversely proportional to the absolute (kelvin) temperature of the body: $\\lambda_{max}=\\dfrac{W}{T}$.' },
      { term:'Absolute (kelvin) temperature', ref:'2.7 (d)', def:'$T/\\text{K} = \\theta/{}^\\circ\\text{C} + 273.15$. At 0 K the energy of particles in a body is the lowest it can possibly be.' },
      { term:'Stefan’s law', ref:'2.7 (d)', def:'The total electromagnetic radiation energy emitted per unit time by a black body is $A\\sigma T^4$, where $A$ is the body’s surface area and $\\sigma$ is the Stefan constant.' },
      { term:'Luminosity of a star', ref:'2.7 (d)', def:'The total energy it emits per unit time in the form of electromagnetic radiation.', unit:'W' },
      { term:'Intensity', ref:'2.7 (d)', def:'At a distance $R$ from a source of power $P$: $I=\\dfrac{P}{4\\pi R^2}$.', unit:'W m⁻²' },
    ],
    defsHint:'From the Eduqas definitions list',

    extras:[
      { title:'Watch out for', html:`<div class="cards2">
        <div class="mini"><h3>Kelvin, always</h3><p>Wien and Stefan only work with $T$ in kelvin. Add 273 (273.15) to °C.</p></div>
        <div class="mini"><h3>Two different radii</h3><p>$r$ in $4\\pi r^2$ (Stefan) is the <b>star’s</b> radius. $d$ in $4\\pi d^2$ (intensity) is the <b>distance to us</b>. Don’t mix them.</p></div>
        <div class="mini"><h3>Spectrum questions</h3><p>Continuous part = dense hot surface. Absorption lines = thin atmosphere in front, absorbing photons of energies matching its atoms’ energy-level gaps.</p></div>
        <div class="mini"><h3>Multiwavelength astronomy</h3><p>Different wavelengths come from different processes (e.g. radio from cool gas, X-rays from very hot gas), so observing one region at many wavelengths gives the full picture.</p></div>
      </div>` }
    ],
    examples:[
{ title:'A star’s temperature, luminosity and brightness', marks:7, source:'In the style of Eduqas Component 2 (2023 Q7, 2024 Q8)',
        q:`<p>A star has a surface temperature of $5200\\text{ K}$ and a diameter of $2.0\\times10^{9}\\text{ m}$. It is 20 light years from Earth ($1\\text{ ly} = 9.46\\times10^{15}\\text{ m}$).</p>
        <ol type="a"><li>Calculate the peak wavelength and state the region of the spectrum. [2]</li><li>Calculate its luminosity. [2]</li>
        <li>Calculate the intensity of its radiation at the Earth. [3]</li></ol>`,
        a:`<p><b>(a)</b> Wien: $\\lambda_{\\max} = \\dfrac{W}{T} = \\dfrac{2.90\\times10^{-3}}{5200} = 5.6\\times10^{-7}\\text{ m}$ (560 nm): visible (green–yellow).</p>
        <p><b>(b)</b> Stefan: $L = 4\\pi r^2\\sigma T^4 = 4\\pi(1.0\\times10^9)^2(5.67\\times10^{-8})(5200)^4 = 5.2\\times10^{26}\\text{ W}$.</p>
        <p><b>(c)</b> $d = 20\\times9.46\\times10^{15} = 1.89\\times10^{17}\\text{ m}$. $I = \\dfrac{L}{4\\pi d^2} = \\dfrac{5.2\\times10^{26}}{4\\pi(1.89\\times10^{17})^2} = 1.2\\times10^{-9}\\text{ W m}^{-2}$.</p>`,
        tip:'Use the <b>radius</b> in $4\\pi r^2$ — the question gave a diameter. Keep the two $4\\pi r^2$s apart: one is the star’s surface, the other a sphere as big as the distance to Earth.' },
      { title:'The star swells', marks:3, source:'In the style of Eduqas Component 2 (2023 Q7c)',
        q:`<p>As a star evolves, its radius doubles and its luminosity increases by a factor of 3. Show that its surface temperature falls by less than 10%.</p>`,
        a:`<p>$L = 4\\pi r^2\\sigma T^4$, so $T^4 \\propto \\dfrac{L}{r^2}$.</p>
        <p>$\\dfrac{T_2^4}{T_1^4} = \\dfrac{3}{2^2} = 0.75 \\Rightarrow \\dfrac{T_2}{T_1} = 0.75^{1/4} = 0.931$.</p>
        <p>The temperature falls by about 7%, which is less than 10% ✓</p>`,
        tip:'Ratio questions: write the proportionality, cancel the constants, then take the fourth root at the very end.' },
      { title:'Spectra of a star', marks:3, source:'In the style of Eduqas Component 2',
        q:`<p>Explain how dark absorption lines form in the spectrum of a star, and how the lines tell astronomers which elements are in its atmosphere.</p>`,
        a:`<p>The hot, dense surface emits a <b>continuous</b> spectrum. As it passes through the cooler gas of the star’s outer atmosphere, atoms absorb photons whose energy exactly equals the gap between two of their energy levels ($hf = E_2 - E_1$). Those wavelengths are re-emitted in all directions, so fewer reach us along the line of sight: dark lines. Each element has its own set of energy levels, so its own pattern of lines, matched against lab spectra.</p>`,
        tip:'Key phrases: “cooler outer layers”, “photons of particular energy absorbed”, “re-emitted in random directions”, “unique to each element”.' }
    ], // end examples
  });
})();
