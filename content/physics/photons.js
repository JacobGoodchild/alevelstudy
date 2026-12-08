/* Physics · Component 3 · 3.4 Photons */
(function(){
  const lv = n => -13.6/(n*n);   // hydrogen energy levels in eV
  Atlas.register('physics/photons', {
    intro:'Light comes in lumps — <b>photons</b>, each with energy $hf$. That one idea explains the photoelectric effect (one photon frees one electron) and line spectra (one photon per jump between energy levels). And it works both ways: particles like electrons also behave as waves, with $p = h/\\lambda$.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'ph', col:2, row:1, cls:'core', t:'Photon: $E = hf$', x:'a packet of light energy' },
        { id:'pe', col:1, row:2, cls:'soft', t:'Photoelectric effect', x:'one photon → one electron; needs $hf \\ge \\phi$' },
        { id:'lev', col:2, row:2, cls:'soft', t:'Energy levels', x:'electron jumps emit/absorb one photon: $hf = \\Delta E$' },
        { id:'mom', col:3, row:2, cls:'soft', t:'Momentum $p = h/\\lambda$', x:'photons have momentum' },
        { id:'ein', col:1, row:3, t:'Einstein’s equation', x:'$E_{k\\,max} = hf - \\phi$' },
        { id:'spec', col:2, row:3, t:'Line spectra', x:'emission (bright lines) · absorption (dark lines)' },
        { id:'ion', col:2, row:4, t:'Ionisation energy', x:'ground state up to 0 eV' },
        { id:'press', col:3, row:3, t:'Radiation pressure', x:'photons hitting a surface push it' },
        { id:'wave', col:3, row:4, t:'Electron diffraction', x:'particles have a wave-like aspect' },
      ],
      links:[
        { from:'ph', to:'pe', label:'' }, { from:'ph', to:'lev', label:'' }, { from:'ph', to:'mom', label:'' },
        { from:'pe', to:'ein', label:'energy bookkeeping' }, { from:'lev', to:'spec', label:'' }, { from:'spec', to:'ion', label:'' },
        { from:'mom', to:'press', label:'Δp per second' }, { from:'mom', to:'wave', label:'reverse: particles' },
      ]
    },
    formulas:{ cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'Photon energy', items:[
          { id:'E', tex:'E=hf=\\frac{hc}{\\lambda}', label:'', src:'memorise' },
          { id:'eV', tex:'1\\ \\text{eV}=1.60\\times10^{-19}\\ \\text{J}', label:'energy gained by an electron through 1 V', src:'booklet', display:false } ]},
        { id:'g2', col:2, row:1, title:'Photoelectric effect', items:[
          { id:'ein', tex:'E_{k\\,\\max}=hf-\\phi', label:'photon energy = work function + max KE of electron', src:'booklet' },
          { id:'f0', tex:'f_0=\\frac{\\phi}{h}', label:'threshold frequency (when $E_{k\\,max}=0$)', src:'derived' },
          { id:'stop', tex:'E_{k\\,\\max}=eV_\\text{stop}', label:'measure with a vacuum photocell: p.d. that just stops the current', src:'derived' } ]},
        { id:'g3', col:3, row:1, title:'Energy levels', items:[
          { id:'lev', tex:'hf=E_\\text{upper}-E_\\text{lower}', label:'one photon per jump', src:'memorise' } ]},
        { id:'g4', col:2, row:2, title:'Momentum', items:[
          { id:'p', tex:'p=\\frac{h}{\\lambda}', label:'photons <b>and</b> particles of matter (de Broglie)', src:'booklet' },
          { id:'rp', tex:'F=\\frac{P}{c}\\ \\text{(absorbed)},\\quad F=\\frac{2P}{c}\\ \\text{(reflected)}', label:'force from a beam of power $P$; pressure $=F/A$', src:'derived' } ]},
      ],
      links:[
        { from:'E', to:'ein', label:'' }, { from:'ein', to:'f0', label:'' }, { from:'ein', to:'stop', label:'' },
        { from:'E', to:'lev', label:'', bend:-30 }, { from:'p', to:'rp', label:'' },
      ],
      note:'<b>Radiation pressure:</b> each photon has $p = E/c$. A beam of power $P$ delivers momentum $P/c$ per second, so absorbed gives force $P/c$; reflected reverses each photon’s momentum, doubling it to $2P/c$.'
    },
    graphs:[
      { title:'$E_{k\\,max}$ against frequency', plot:{ w:320, h:240, x:[-0.5,5], y:[-1.6,2.6], xLabel:'$f$', yLabel:'$E_{k\\,max}$',
          curves:[{ f:f=>0.8*f-1.4, from:1.75, to:4.9, color:'acc', label:'gradient $=h$', labelAt:3.2, labelY:1.55 }, { f:f=>0.8*f-1.4, from:0, to:1.75, color:'acc', dash:true }],
          points:[{x:1.75,y:0,label:'$f_0$',dx:0.05,dy:-0.3},{x:0,y:-1.4,label:'$-\\phi$',dx:-0.35,dy:0}] },
        cap:'Straight line, same gradient $h$ for every metal. Below the threshold frequency $f_0$ no electrons are emitted however bright the light. The intercept on the energy axis is $-\\phi$.' },
      { title:'Hydrogen energy levels', plot:{ w:320, h:260, x:[0,5], y:[-14.5,1.5], noAxes:true,
          hlines:[1,2,3,4,5].map(n=>({ y:lv(n), from:0.8, to:3.6, solid:true, color:'ink', label:`$${lv(n).toFixed(2)}$ eV`, labelX:4.6, cls:'small' })).concat([{y:0,from:0.8,to:3.6,color:'soft',label:'$0$ (ionised)',labelX:4.6,cls:'small'}]),
          segs:[ {x1:1.4,y1:lv(3),x2:1.4,y2:lv(2),arrow:true,color:'pos',width:1.8}, {x1:2.0,y1:lv(2),x2:2.0,y2:lv(1),arrow:true,color:'neg',width:1.8}, {x1:2.9,y1:lv(1),x2:2.9,y2:0,arrow:true,color:'acc',width:1.4,dash:true} ],
          labels:[{x:0.5,y:lv(1),html:'$n=1$',cls:'small'},{x:0.5,y:lv(2),html:'$n=2$',cls:'small'},{x:1.4,y:-2.6,html:'red',cls:'small'},{x:2.0,y:-7.5,html:'UV',cls:'small'},{x:3.25,y:-7,html:'ionise:<br>13.6 eV',cls:'small'}] },
        cap:'Levels at $-13.6/n^2$ eV. The 3→2 jump gives a 1.89 eV photon ($\\lambda \\approx 660$ nm, red). Ionisation energy from the ground state = 13.6 eV.' },
    ],
    defs:[
      { term:'Photoelectric effect', ref:'3.4 (b)', def:'When light or ultraviolet radiation of short enough wavelength falls on a surface, electrons are emitted from the surface.' },
      { term:'Work function, $\\phi$', ref:'3.4 (e)', def:'The minimum energy needed to remove an electron from the surface.', unit:'J or eV' },
      { term:'Electron volt (eV)', ref:'3.4 (j)', def:'The energy transferred when an electron moves between two points with a potential difference of 1 V between them. 1 eV = $1.60\\times10^{-19}$ J.' },
      { term:'Ionisation', ref:'3.4 (k)', def:'The removal of one or more electrons from an atom.' },
      { term:'Ionisation energy', ref:'3.4 (k)', def:'The minimum energy needed to remove an electron from the atom in its ground state.', unit:'J' },
    ],
    extras:[
      { title:'The electromagnetic spectrum', html:`<div class="tablewrap"><table class="t">
        <tr><th>Region</th><th>Typical wavelength</th><th>Typical photon energy</th></tr>
        <tr><td>Radio</td><td>1 m and longer</td><td>below $10^{-6}$ eV</td></tr>
        <tr><td>Microwave</td><td>1 mm – 1 m</td><td>$\\sim10^{-4}$ eV</td></tr>
        <tr><td>Infrared</td><td>700 nm – 1 mm</td><td>$\\sim0.01$–1 eV</td></tr>
        <tr><td>Visible</td><td>700 nm (red) – 400 nm (violet)</td><td>1.8 – 3.1 eV</td></tr>
        <tr><td>Ultraviolet</td><td>10 – 400 nm</td><td>3 – 100 eV</td></tr>
        <tr><td>X-ray / gamma</td><td>below 10 nm</td><td>keV to MeV</td></tr></table></div>
        <p class="note">Boundaries are rough and overlap. The spec (3.4 f) asks for the visible range exactly (about 700 nm at the red end to 400 nm at the violet end) and only the <b>order of magnitude</b> of the other regions’ wavelengths, so learn the powers of ten, not exact edges. Photon energies come from $E = hc/\\lambda$.</p>
        <div class="cards2" style="margin-top:10px">
        <div class="mini"><h3>Line spectra</h3><p>Emission: hot low-pressure gas gives bright lines. Absorption: white light through cool gas gives dark lines at the same wavelengths. Seen through a diffraction grating as separate coloured lines.</p></div>
        <div class="mini"><h3>Specified practical: $h$ from LEDs</h3><p>Find the p.d. $V$ at which each LED just lights; $eV \\approx hc/\\lambda$. Plot $V$ against $1/\\lambda$: gradient $=hc/e$.</p></div>
        </div>` }
    ],
    examples:[
{ title:'Photoelectric effect from gold', marks:6, source:'In the style of Eduqas Component 3 (2023 Q4)',
        q:`<p>Gold has a work function of $5.1\\text{ eV}$.</p><ol type="a"><li>Define work function. [1]</li>
        <li>Calculate the maximum speed of electrons emitted when gold is lit with $200\\text{ nm}$ ultraviolet. [4]</li>
        <li>Explain why visible light, however bright, emits no electrons. [1]</li></ol>`,
        a:`<p><b>(a)</b> The minimum energy needed to remove an electron from the surface of the metal.</p>
        <p><b>(b)</b> Photon energy $E = \\dfrac{hc}{\\lambda} = \\dfrac{(6.63\\times10^{-34})(3.00\\times10^8)}{200\\times10^{-9}} = 9.95\\times10^{-19}\\text{ J}$ (6.2 eV).</p>
        <p>$E_{k\\max} = E - \\phi = 9.95\\times10^{-19} - 5.1\\times1.60\\times10^{-19} = 1.79\\times10^{-19}\\text{ J}$.</p>
        <p>$v = \\sqrt{\\dfrac{2E_k}{m}} = \\sqrt{\\dfrac{2(1.79\\times10^{-19})}{9.11\\times10^{-31}}} = 6.3\\times10^{5}\\text{ m s}^{-1}$.</p>
        <p><b>(c)</b> Each visible photon has at most about 3.1 eV (violet, 400 nm), which is less than 5.1 eV, and one electron absorbs one photon. Brighter light only means more photons, each still too weak.</p>`,
        tip:'Work in joules or in eV, but don’t mix them. “Maximum” because electrons deeper in the metal lose some energy on the way out.' },
      { title:'Measuring the Planck constant with LEDs', marks:6, source:'QER style — Eduqas set this as a 6-mark extended response (2023 C3)',
        q:`<p>Explain how you would use LEDs of different colours to find the Planck constant, including how you would get $h$ from a graph.</p>`,
        a:`<p><b>Method.</b> Connect each LED in series with a protective resistor and a variable supply, with a voltmeter across the LED. Increase the p.d. slowly until the LED just lights (view through a tube to block other light). Record this striking voltage $V$. Repeat for each colour; find each LED’s wavelength $\\lambda$ from the manufacturer or with a diffraction grating.</p>
        <p><b>Theory.</b> At switch-on, the energy given to one electron equals one photon’s energy: $eV = \\dfrac{hc}{\\lambda}$.</p>
        <p><b>Graph.</b> Plot $V$ against $1/\\lambda$: a straight line through the origin, gradient $= \\dfrac{hc}{e}$. So $h = \\dfrac{e\\times\\text{gradient}}{c}$.</p>`,
        tip:'The QER marks reward a complete chain: circuit → what to measure and how → the equation → what to plot → how to get $h$ from the gradient.' },
{ title:'Energy levels and a spectral line', marks:4, source:'In the style of Eduqas Component 3',
        q:`<p>Three energy levels of hydrogen are −13.6 eV, −3.40 eV and −1.51 eV.</p>
        <p>(a) Calculate the wavelength of the photon emitted when an electron drops from −1.51 eV to −3.40 eV. [3]</p>
        <p>(b) State the ionisation energy of hydrogen in its ground state. [1]</p>`,
        a:`<p><b>(a)</b> $\\Delta E = -1.51 - (-3.40) = 1.89\\text{ eV} = 1.89 \\times 1.60 \\times 10^{-19} = 3.02 \\times 10^{-19}\\text{ J}$.</p>
        <p>$\\lambda = \\dfrac{hc}{\\Delta E} = \\dfrac{6.63 \\times 10^{-34} \\times 3.00 \\times 10^8}{3.02 \\times 10^{-19}} = 6.6 \\times 10^{-7}\\text{ m}$ (red light).</p>
        <p><b>(b)</b> 13.6 eV: the energy needed to lift an electron from the ground state (−13.6 eV) to 0.</p>`,
        tip:'Convert eV to J (× $1.60 \\times 10^{-19}$) before using $E = hc/\\lambda$. Energy levels are negative because 0 is the free (ionised) electron.' },
{ title:'Electrons as waves', marks:4, source:'In the style of Eduqas Component 3',
        q:`<p>Electrons are accelerated from rest through a p.d. of $150\\text{ V}$. (a) Calculate their de Broglie wavelength. [3] (b) Explain why a beam of these electrons is diffracted by a thin layer of graphite, where atoms are about $10^{-10}\\text{ m}$ apart. [1]</p>`,
        a:`<p>(a) Kinetic energy gained $= eV$, and $E_k = \\dfrac{p^2}{2m}$, so $p = \\sqrt{2meV}$.</p>
        <p>$p = \\sqrt{2 \\times 9.11\\times10^{-31} \\times 1.60\\times10^{-19} \\times 150} = 6.61\\times10^{-24}\\text{ kg m s}^{-1}$.</p>
        <p>$\\lambda = \\dfrac{h}{p} = \\dfrac{6.63\\times10^{-34}}{6.61\\times10^{-24}} = 1.0\\times10^{-10}\\text{ m}$.</p>
        <p>(b) The wavelength is about the same as the gap between the atoms, and diffraction is strongest when the gap is similar to the wavelength.</p>`,
        tip:'Raising the p.d. speeds the electrons up, which shortens the wavelength, so the diffraction rings get smaller.' }
    ], // end examples
  });
})();
