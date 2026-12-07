/* Physics · Component 3 · 3.3 Refraction of light */
(function(){
  const n1=1.5, n2=1.0, C=Math.asin(n2/n1);
  Atlas.register('physics/refraction', {
    intro:'Light slows down in glass and water. The refractive index says by how much, and Snell’s law says how much the ray bends as a result. Going from slow to fast, the ray bends away from the normal — past the <b>critical angle</b> it can’t get out at all, which is how optical fibres trap light.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'n', col:1, row:1, cls:'core', t:'Refractive index $n = c/v$', x:'how much light slows in the medium' },
        { id:'snell', col:2, row:1, cls:'soft', t:'Snell’s law', x:'$n_1\\sin\\theta_1 = n_2\\sin\\theta_2$' },
        { id:'wave', col:3, row:1, t:'Wave model', x:'wavefronts slow down and swing round at the boundary' },
        { id:'tir', col:2, row:2, cls:'soft', t:'Total internal reflection', x:'slow → fast, angle > critical angle $C$' },
        { id:'fibre', col:2, row:3, t:'Optical fibres', x:'light trapped by TIR' },
        { id:'multi', col:1, row:3, t:'Multimode dispersion', x:'different paths, different times → pulses smear' },
        { id:'mono', col:3, row:3, t:'Monomode fibres', x:'very thin core, one path → faster data, further' },
      ],
      links:[
        { from:'n', to:'snell', label:'', strong:true }, { from:'wave', to:'snell', label:'explains' },
        { from:'snell', to:'tir', label:'$\\theta_2 = 90°$' }, { from:'tir', to:'fibre', label:'' },
        { from:'fibre', to:'multi', label:'problem' }, { from:'fibre', to:'mono', label:'solution' },
      ]
    },
    formulas:{ cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'Refractive index', items:[
          { id:'n', tex:'n=\\frac{c}{v}', label:'vacuum: exactly 1; air ≈ 1.000', src:'booklet' },
          { id:'nv', tex:'n_1v_1=n_2v_2', label:'', src:'booklet' } ]},
        { id:'g2', col:2, row:1, title:'Bending', items:[
          { id:'sn', tex:'n_1\\sin\\theta_1=n_2\\sin\\theta_2', label:'angles to the <b>normal</b>', src:'booklet' } ]},
        { id:'g3', col:3, row:1, title:'Critical angle', items:[
          { id:'C', tex:'n_1\\sin C=n_2', label:'put $\\theta_2 = 90°$ in Snell ($n_1 > n_2$)', src:'booklet' } ]},
      ],
      links:[ { from:'n', to:'nv', label:'' }, { from:'nv', to:'sn', label:'' }, { from:'sn', to:'C', label:'$\\theta_2=90°$', strong:true } ],
      note:'Glass ($n=1.5$) to air: $\\sin C = 1/1.5$, so $C \\approx 41.8°$.'
    },
    graphs:[
      { title:'Refraction, critical angle and TIR (glass → air)', wide:true,
        plot:{ w:640, h:260, x:[-3.2,3.2], y:[-1.17,1.17], noAxes:true,
          shades:[{ f:x=>-1.17, g:x=>0, from:-3.2, to:3.2, color:'#7fa7b5', opacity:0.15 }],
          segs:[ {x1:-3.2,y1:0,x2:3.2,y2:0,width:1.4,color:'soft'},
            ...[[-2.1,0.5],[0,C],[2.1,1.05]].flatMap(([cx,th],i)=>{ const L=1.0; const s=n1*Math.sin(th);
              const out = s<1 ? [{x1:cx,y1:0,x2:cx+L*s,y2:L*Math.sqrt(1-s*s),arrow:true,color:'pos',width:1.8}] : [];
              const refl = [{x1:cx,y1:0,x2:cx+L*Math.sin(th),y2:-L*Math.cos(th),arrow:true,color:i===2?'pos':'soft',width:i===2?1.8:1.1,dash:i!==2}];
              return [{x1:cx,y1:-1.1,x2:cx,y2:1.1,dash:true,color:'soft',width:1},{x1:cx-L*Math.sin(th),y1:-L*Math.cos(th),x2:cx,y2:0,arrow:true,color:'neg',width:1.8},...out,...refl]; }),
            {x1:0,y1:0,x2:1.0,y2:0.0,color:'pos',width:1.8,arrow:true} ],
          labels:[{x:-2.1,y:-1.1,html:'$\\theta < C$: refracts',cls:'small'},{x:0,y:-1.1,html:'$\\theta = C$: along the surface',cls:'small'},{x:2.1,y:-1.1,html:'$\\theta > C$: TIR',cls:'small'},{x:-3.05,y:-0.2,html:'glass',cls:'small l'},{x:-3.05,y:0.2,html:'air',cls:'small l'}] },
        cap:'Angles drawn exactly for $n=1.5$: incidence 28.6°, 41.8° (critical) and 60.2°. A weak reflected ray is always there; beyond $C$ all the light reflects.' },
    ],
    defs:[
      { term:'Refractive index, $n$', ref:'3.3 (a)/(b)', def:'For light, $n_1\\sin\\theta_1 = n_2\\sin\\theta_2$ where $\\theta_1$, $\\theta_2$ are angles to the normal and $n_1$, $n_2$ are the refractive indices of the media. A vacuum has $n$ exactly 1; air $n = 1.000$.' },
      { term:'Snell’s law', ref:'3.3 (b)', def:'At the boundary between two given materials, the ratio of the sine of the angle of incidence to the sine of the angle of refraction is a constant.' },
      { term:'Critical angle, $C$', ref:'3.3 (e)', def:'When light approaches the boundary from the ‘slower’ medium, the largest angle of incidence for which refraction can occur. The refracted wave then travels at 90° to the normal.' },
    ],
    extras:[
      { title:'Optical fibres', html:`<div class="cards2">
        <div class="mini"><h3>Multimode dispersion</h3><p>In a wide core, rays take different zig-zag paths of different lengths, so parts of a pulse arrive at different times. Pulses spread and overlap, limiting the data rate and the distance.</p></div>
        <div class="mini"><h3>Monomode fibres</h3><p>A very narrow core allows essentially one path, so pulses don’t spread: much higher data rates over much longer distances.</p></div>
        <div class="mini"><h3>Specified practical</h3><p>Refractive index of a glass block: trace rays, measure $\\theta_1$ and $\\theta_2$ for several angles, plot $\\sin\\theta_1$ against $\\sin\\theta_2$; gradient $= n$.</p></div>
      </div>` }
    ],
    examples:[
{ title:'Optical fibre', marks:5, source:'In the style of Eduqas Component 3',
        q:`<p>An optical fibre has a core of refractive index $1.48$ and cladding of index $1.46$.</p><ol type="a"><li>Calculate the critical angle at the core–cladding boundary. [2]</li>
        <li>Explain why a thin core and a small difference in refractive index reduce multimode dispersion. [3]</li></ol>`,
        a:`<p><b>(a)</b> $\\sin c = \\dfrac{n_2}{n_1} = \\dfrac{1.46}{1.48} \\Rightarrow c = 80.6^\\circ$.</p>
        <p><b>(b)</b> Rays that zig-zag at different angles travel different path lengths, so a short pulse spreads out (multimode dispersion) and pulses can overlap. A large critical angle means only rays nearly parallel to the axis are totally internally reflected; a very thin core allows only one path (monomode). Both make the path lengths almost equal, so pulses stay sharp and more data can be sent.</p>`,
        tip:'For the critical angle, $n_1$ is the denser medium (the core).' },
      { title:'Snell’s law', marks:3, source:'In the style of Eduqas Component 3 (2023 Q3)',
        q:`<p>Light in air hits a glass block ($n = 1.50$) at $40^\\circ$ to the normal. Calculate the angle of refraction, and the critical angle for glass to air.</p>`,
        a:`<p>$n_1\\sin\\theta_1 = n_2\\sin\\theta_2$: $1.00\\sin40^\\circ = 1.50\\sin\\theta_2 \\Rightarrow \\theta_2 = 25.4^\\circ$.</p><p>$\\sin c = \\dfrac{1}{1.50} \\Rightarrow c = 41.8^\\circ$.</p>`,
        tip:'To test Snell’s law from data, plot $\\sin i$ against $\\sin r$: a straight line through the origin, gradient $n$.' },
{ title:'Multimode dispersion', marks:5, source:'In the style of Eduqas Component 2',
        q:`<p>A multimode fibre is 2.0 km long. The core has refractive index 1.50 and the cladding 1.45.</p>
        <p>(a) Calculate the time for light travelling along the axis to pass through the fibre. [2]</p>
        <p>(b) A ray that hits the core–cladding boundary at the critical angle travels a path $\\dfrac{1}{\\sin C}$ times longer. Calculate the difference in arrival times. [2]</p>
        <p>(c) Explain why this limits the rate of data transfer. [1]</p>`,
        a:`<p><b>(a)</b> Speed in core $= \\dfrac{c}{n} = 2.00 \\times 10^8\\text{ m/s}$, so $t = \\dfrac{2000}{2.00 \\times 10^8} = 1.0 \\times 10^{-5}\\text{ s}$.</p>
        <p><b>(b)</b> $\\sin C = \\dfrac{1.45}{1.50} = 0.967$. Longest time $= \\dfrac{1.0 \\times 10^{-5}}{0.967} = 1.034 \\times 10^{-5}\\text{ s}$. Difference $= 3.4 \\times 10^{-7}\\text{ s}$ (about 0.34 μs).</p>
        <p><b>(c)</b> A short pulse spreads out by this time, so pulses sent too close together overlap and can’t be told apart. Pulses must be spaced out, which limits the data rate (and gets worse the longer the fibre). Monomode fibres avoid this.</p>`,
        tip:'A cladding with a refractive index close to the core’s gives a bigger critical angle, so rays zig-zag less and dispersion is smaller.' }
    ], // end examples
  });
})();
