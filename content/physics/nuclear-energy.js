/* Physics · Component 3 · 3.8 Nuclear energy */
(function(){
  // Semi-empirical mass formula (MeV) along the line of stability — gives the real shape of the BE/A curve.
  const BEA = A => { const Z = A/(1.98+0.0155*Math.pow(A,2/3));
    return (15.8*A - 18.3*Math.pow(A,2/3) - 0.714*Z*Z/Math.pow(A,1/3) - 23.2*Math.pow(A-2*Z,2)/A)/A; };
  const data = [[2,1.11,'$^2$H'],[4,7.07,'$^4$He'],[12,7.68,'$^{12}$C'],[16,7.98,''],[56,8.79,'$^{56}$Fe'],[84,8.72,''],[120,8.50,''],[208,7.87,''],[235,7.59,'$^{235}$U']];
  Atlas.register('physics/nuclear-energy', {
    intro:'Mass and energy are the same thing: $E = mc^2$. A nucleus weighs <b>less</b> than its separate nucleons; that missing mass, times $c^2$, is the <b>binding energy</b>. Nuclei near iron are the most tightly bound, so splitting heavy nuclei (fission) or joining light ones (fusion) both move towards iron and release energy.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'emc', col:2, row:1, cls:'core', t:'$E = mc^2$', x:'mass is a form of energy' },
        { id:'def', col:1, row:2, cls:'soft', t:'Mass defect', x:'nucleons separately − nucleus' },
        { id:'be', col:2, row:2, cls:'soft', t:'Binding energy', x:'energy needed to pull a nucleus apart' },
        { id:'bea', col:3, row:2, cls:'soft', t:'BE per nucleon', x:'how tightly bound; peak near iron-56' },
        { id:'fis', col:2, row:3, t:'Fission', x:'heavy → two medium: BE/A rises → energy out' },
        { id:'fus', col:3, row:3, t:'Fusion', x:'light → heavier: BE/A rises → energy out' },
      ],
      links:[
        { from:'emc', to:'be', label:'' }, { from:'def', to:'be', label:'$\\times c^2$', strong:true }, { from:'be', to:'bea', label:'$\\div A$' },
        { from:'bea', to:'fis', label:'' }, { from:'bea', to:'fus', label:'' },
      ]
    },
    formulas:{ cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'Mass ⇄ energy', items:[
          { id:'E', tex:'E=mc^2', label:'', src:'booklet' },
          { id:'u', tex:'1\\,\\text{u}=1.66\\times10^{-27}\\ \\text{kg}', label:'unified atomic mass unit (≈ 931 MeV)', src:'booklet', display:false } ]},
        { id:'g2', col:2, row:1, title:'Binding energy', items:[
          { id:'dm', tex:'\\Delta m=Zm_p+(A-Z)m_n-m_\\text{nucleus}', label:'mass defect', src:'memorise' },
          { id:'BE', tex:'\\text{BE}=\\Delta m\\,c^2', label:'', src:'derived' } ]},
        { id:'g3', col:3, row:1, title:'Energy released in a reaction', items:[
          { id:'Q', tex:'Q=(m_\\text{before}-m_\\text{after})c^2', label:'= increase in total binding energy', src:'derived' } ]},
      ],
      links:[ { from:'E', to:'BE', label:'' }, { from:'dm', to:'BE', label:'$\\times c^2$', strong:true }, { from:'BE', to:'Q', label:'' } ],
      note:'Unit check: 1 u × $c^2$ = $1.66\\times10^{-27}\\times(3.00\\times10^8)^2$ = $1.49\\times10^{-10}$ J = 934 MeV with the booklet values (931.5 MeV with more precise constants).'
    },
    graphs:[
      { title:'Binding energy per nucleon against nucleon number', wide:true,
        plot:{ w:640, h:280, x:[0,250], y:[0,10], xLabel:'nucleon number $A$', yLabel:'BE per nucleon / MeV', origin:'$0$',
          curves:[{ f:BEA, from:11, to:245, color:'acc' }],
          points: data.map(([A,b,l])=>({x:A,y:b,r:3,color:'pos',label:l,dx:l==='$^2$H'?8:0,dy:l?0.55:0,cls:'small'})),
          ticks:{ x:[50,100,150,200].map(v=>({v})), y:[2,4,6,8].map(v=>({v})) },
          segs:[ {x1:30,y1:4.0,x2:48,y2:7.4,arrow:true,color:'pos',width:1.5,label:'fusion',cls:'small box'}, {x1:225,y1:6.6,x2:140,y2:7.6,arrow:true,color:'neg',width:1.5,label:'fission',cls:'small box'} ] },
        cap:'Curve from the semi-empirical mass formula; dots are measured values. The peak (~8.8 MeV) is around iron/nickel. Anything that moves nuclei <b>up</b> the curve releases energy: fusion from the left, fission from the right.' },
    ],
    defs:[
      { term:'Unified atomic mass unit, u', ref:'3.8 (b)', def:'Exactly one twelfth of the mass of one atom of carbon-12 (so a carbon-12 atom has mass exactly 12 u). 1 u = $1.66\\times10^{-27}$ kg.' },
      { term:'Binding energy of a nucleus', ref:'3.8 (b)', def:'The energy that has to be supplied to dissociate a nucleus into its constituent nucleons. (It is not energy the nucleus possesses.)', unit:'J or MeV' },
      { term:'Conservation of mass–energy', ref:'3.8 (d)', def:'Energy cannot be lost or gained, only transferred from one form to another. The energy in a body can be measured by multiplying its mass by $c^2$.' },
    ],
    examples:[
{ title:'Energy from fusion', marks:4, source:'In the style of Eduqas Component 3',
        q:`<p>Deuterium and tritium fuse: $^2_1\\text{H} + {}^3_1\\text{H} \\to {}^4_2\\text{He} + {}^1_0\\text{n}$. Masses: $^2\\text{H}$ $2.014102\\text{ u}$, $^3\\text{H}$ $3.016049\\text{ u}$, $^4\\text{He}$ $4.002603\\text{ u}$, n $1.008665\\text{ u}$. Calculate the energy released in MeV.</p>`,
        a:`<p>Mass before $= 5.030151\\text{ u}$; after $= 5.011268\\text{ u}$. Mass defect $= 0.018883\\text{ u}$.</p>
        <p>$1\\text{ u} \\equiv 931\\text{ MeV}$, so energy $= 0.018883\\times931 = 17.6\\text{ MeV}$.</p>`,
        tip:'Use at least 6 significant figures in the masses — the difference is tiny, so rounding early wipes it out.' },
      { title:'Binding energy of iron-56', marks:4, source:'In the style of Eduqas Component 3',
        q:`<p>The mass of an iron-56 nucleus ($Z = 26$) is $55.920\\,663\\text{ u}$. Proton mass $1.007\\,276\\text{ u}$; neutron mass $1.008\\,665\\text{ u}$. Calculate the binding energy per nucleon, and explain why neither fission nor fusion of iron releases energy.</p>`,
        a:`<p>Mass of separate nucleons $= 26(1.007276) + 30(1.008665) = 56.449126\\text{ u}$. Mass defect $= 56.449126 - 55.920663 = 0.528463\\text{ u}$.</p>
        <p>Binding energy $= 0.528463\\times931 = 492\\text{ MeV}$; per nucleon $= 492/56 = 8.79\\text{ MeV}$.</p>
        <p>Iron is at (very near) the peak of the binding energy per nucleon curve. Energy is released only when the products are <b>more</b> tightly bound per nucleon; splitting iron or fusing it both move <b>down</b> the curve, so they need energy instead.</p>`,
        tip:'Binding energy is the energy needed to pull the nucleus apart — it is not energy stored “in” the nucleus.' },
{ title:'Energy released in fission', marks:4, source:'In the style of Eduqas Component 3',
        q:`<p>One possible fission of uranium-235 is \${}^{235}_{92}\\text{U} + {}^1_0\\text{n} \\to {}^{141}_{56}\\text{Ba} + {}^{92}_{36}\\text{Kr} + 3\\,{}^1_0\\text{n}$.</p>
        <p>Masses: U-235 235.043930 u; Ba-141 140.914411 u; Kr-92 91.926156 u; neutron 1.008665 u.</p>
        <p>Calculate the energy released, in MeV. [4]</p>`,
        a:`<p>Mass before $= 235.043930 + 1.008665 = 236.052595\\text{ u}$.</p>
        <p>Mass after $= 140.914411 + 91.926156 + 3(1.008665) = 235.866562\\text{ u}$.</p>
        <p>Mass defect $= 0.186033\\text{ u} = 0.186033 \\times 1.66 \\times 10^{-27} = 3.088 \\times 10^{-28}\\text{ kg}$.</p>
        <p>$E = mc^2 = 3.088 \\times 10^{-28} \\times (3.00 \\times 10^8)^2 = 2.78 \\times 10^{-11}\\text{ J} = \\dfrac{2.78 \\times 10^{-11}}{1.60 \\times 10^{-13}} = 174\\text{ MeV}$.</p>`,
        tip:'Keep every decimal place while you subtract the masses: the difference is tiny compared with the masses themselves. Count the neutrons on both sides.' }
    ], // end examples
  });
})();
