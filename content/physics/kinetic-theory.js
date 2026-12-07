/* Physics · Component 1 · 1.7 Kinetic theory */
(function(){
  Atlas.register('physics/kinetic-theory', {
    intro:'Two views of the same gas. From <b>outside</b>: pressure, volume and temperature obey $pV=nRT$. From <b>inside</b>: billions of molecules bouncing off the walls give $pV=\\tfrac13Nm\\overline{c^2}$. Put the two side by side and temperature turns out to <b>be</b> the average kinetic energy of the molecules.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'macro', col:1, row:1, cls:'soft', t:'Ideal gas equation', x:'$pV = nRT = NkT$ (measurable quantities)' },
        { id:'micro', col:3, row:1, cls:'soft', t:'Molecular model', x:'$pV = \\tfrac13Nm\\overline{c^2}$ (collisions with walls)' },
        { id:'ass', col:3, row:2, t:'Assumptions', x:'tiny molecules, elastic collisions, no forces between, random motion' },
        { id:'mole', col:1, row:2, t:'Moles', x:'$n$ = mass ÷ molar mass · $N = nN_A$' },
        { id:'T', col:2, row:2, cls:'core', t:'Temperature', x:'$\\tfrac12m\\overline{c^2} = \\tfrac32kT$ — mean KE ∝ $T$' },
        { id:'U', col:2, row:3, t:'Internal energy', x:'monatomic ideal gas: $U = \\tfrac32nRT$ (see Thermal physics)' },
      ],
      links:[
        { from:'macro', to:'T', label:'equate', strong:true }, { from:'micro', to:'T', label:'equate', strong:true },
        { from:'ass', to:'micro', label:'leads to' }, { from:'mole', to:'macro', label:'' }, { from:'T', to:'U', label:'× number of molecules' },
      ]
    },
    formulas:{ cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'Counting the gas', items:[
          { id:'n', tex:'n=\\frac{\\text{total mass}}{\\text{molar mass}}', label:'number of moles', src:'booklet' },
          { id:'M', tex:'M/\\text{kg}=\\frac{M_r}{1000}', label:'molar mass in kg from relative molecular mass', src:'booklet' },
          { id:'k', tex:'k=\\frac{R}{N_A}', label:'Boltzmann constant; and $N = nN_A$', src:'booklet' } ]},
        { id:'g2', col:2, row:1, title:'Outside view', items:[
          { id:'ig', tex:'pV=nRT\\ \\text{ and }\\ pV=NkT', label:'$T$ in kelvin', src:'booklet' } ]},
        { id:'g3', col:3, row:1, title:'Inside view', items:[
          { id:'kt', tex:'p=\\tfrac13\\rho\\overline{c^2}=\\tfrac13\\frac{N}{V}m\\overline{c^2}', label:'$\\overline{c^2}$ = mean square speed', src:'booklet' } ]},
        { id:'g4', col:2, row:2, title:'Temperature = molecular KE', items:[
          { id:'ke', tex:'\\tfrac12m\\overline{c^2}=\\tfrac32kT', label:'mean KE of one molecule', src:'derived' },
          { id:'U', tex:'U=\\tfrac32nRT=\\tfrac32NkT', label:'total translational KE (monatomic)', src:'booklet' } ]},
      ],
      links:[
        { from:'ig', to:'ke', label:'equate $pV$', strong:true }, { from:'kt', to:'ke', label:'equate $pV$', strong:true },
        { from:'k', to:'ig', label:'' }, { from:'ke', to:'U', label:'$\\times N$' },
      ],
      note:'<b>The derivation (spec 1.7(f)):</b> $\\tfrac13Nm\\overline{c^2}=NkT$ ⇒ $\\tfrac12m\\overline{c^2}=\\tfrac32kT$. Multiply by $N$: total KE $=\\tfrac32NkT=\\tfrac32nRT$. For one mole that’s $\\tfrac32RT$.'
    },
    graphs:[
      { title:'Pressure against volume (fixed $T$)', plot:{ w:300, h:240, x:[0,5], y:[0,3], xLabel:'$V$', yLabel:'$p$',
          curves:[{ f:V=>1.6/V, from:0.4, color:'neg', label:'$T_1$', labelAt:4.5, labelY:0.6 }, { f:V=>3/V, from:0.6, color:'pos', label:'$T_2 > T_1$', labelAt:4.0, labelY:1.05 }] },
        cap:'Each curve has $pV$ = constant (Boyle’s law). Hotter gas: bigger $pV$, so the curve sits further out.' },
      { title:'Pressure against temperature (fixed $V$)', plot:{ w:300, h:240, x:[-300,120], y:[0,1.5], xLabel:'$\\theta$ / °C', yLabel:'$p$', origin:false,
          curves:[{ f:t=>(t+273.15)/300, from:0, to:110, color:'acc' }, { f:t=>(t+273.15)/300, from:-273.15, to:0, color:'acc', dash:true }],
          points:[{x:-273.15,y:0,label:'$-273^\\circ$C',dx:0,dy:0.12,cls:'small'}] },
        cap:'Extrapolating the straight line back to $p=0$ gives absolute zero, about −273 °C — the specified practical for estimating absolute zero.' },
    ],
    defs:[
      { term:'Ideal gas', ref:'1.7 (a)', def:'A gas that strictly obeys $pV=nRT$ ($n$ = number of moles, $T$ = kelvin temperature, $R$ = molar gas constant, 8.31 J mol⁻¹ K⁻¹). Except at very high densities, real gases approximate well to ideal.' },
      { term:'The mole', ref:'1.7 (d)', def:'The SI unit of ‘amount of substance’: the amount containing as many particles as there are atoms in 12 g of carbon-12.' },
      { term:'Avogadro constant, $N_A$', ref:'1.7 (d)', def:'The number of particles per mole ($6.02\\times10^{23}$ mol⁻¹).' },
    ],
    extras:[
      { title:'Kinetic theory assumptions', html:`<div class="cards2"><div class="mini"><ul>
        <li>A gas is a very large number of molecules in random motion, with a random distribution of energies.</li>
        <li>The volume of the molecules is negligible compared with the volume of the gas.</li>
        <li>Collisions (with each other and the walls) are elastic.</li>
        <li>No forces between molecules except during collisions; collisions take negligible time.</li></ul></div>
        <div class="mini"><h3>Why there’s pressure</h3><p>Each molecule bouncing off a wall changes momentum by $2mc$. Lots of these per second is a force on the wall; force per area is pressure.</p></div></div>` }
    ]
  });
})();
