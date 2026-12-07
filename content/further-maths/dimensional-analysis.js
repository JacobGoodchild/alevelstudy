/* Further Maths · Y431 Mechanics Minor · Dimensional analysis */
(function(){
  Atlas.register('further-maths/dimensional-analysis', {
    intro:'Every mechanics quantity is built from three ingredients: mass [M], length [L] and time [T]. An equation only makes sense if both sides have the same mix — so you can <b>check</b> a formula, <b>find units</b>, and even <b>predict</b> how a formula must look (up to a number) just by matching the powers.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'base', col:2, row:1, cls:'core', t:'M, L, T', x:'the three base dimensions' },
        { id:'dims', col:1, row:2, cls:'soft', t:'Dimensions of a quantity', x:'work it out from a definition, e.g. force = mass × acceleration' },
        { id:'less', col:2, row:2, cls:'soft', t:'Dimensionless', x:'angles, ratios, $\\mu$, $e$, pure numbers: [ ]' },
        { id:'check', col:3, row:2, cls:'soft', t:'Check consistency', x:'each term must have the same dimensions' },
        { id:'units', col:1, row:3, t:'Units', x:'swap M→kg, L→m, T→s · convert units' },
        { id:'pred', col:3, row:3, cls:'core', t:'Find unknown powers', x:'$T = kl^\\alpha m^\\beta g^\\gamma$: match M, L, T' },
        { id:'use', col:2, row:3, t:'Use the model', x:'find $k$ from one result · scale up or down' },
      ],
      links:[
        { from:'base', to:'dims', label:'' }, { from:'base', to:'less', label:'' }, { from:'base', to:'check', label:'' },
        { from:'dims', to:'units', label:'' }, { from:'check', to:'pred', label:'', strong:true }, { from:'pred', to:'use', label:'' },
      ]
    },
    formulas:{ cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'Rules', items:[
          { id:'mul', tex:'[AB]=[A][B],\\quad [A/B]=[A]/[B]', label:'', src:'memorise' },
          { id:'add', tex:'A+B \\text{ only if } [A]=[B]', label:'you can only add (or equate) like with like', src:'memorise' },
          { id:'fn', tex:'[\\sin x]=[e^x]=[\\ ]', label:'the input to sin, exp, ln must be dimensionless', src:'memorise' } ]},
        { id:'g2', col:2, row:1, title:'Method for unknown powers', items:[
          { id:'m1', tex:'T=k\\,l^\\alpha m^\\beta g^\\gamma', label:'write the proposed model', src:'memorise' },
          { id:'m2', tex:'\\text{T}^1=\\text{L}^\\alpha\\,\\text{M}^\\beta\\,(\\text{L}\\text{T}^{-2})^\\gamma', label:'substitute dimensions', src:'derived' },
          { id:'m3', tex:'\\text{M}: \\beta=0;\\ \\text{L}: \\alpha+\\gamma=0;\\ \\text{T}: -2\\gamma=1', label:'compare powers → $\\gamma=-\\tfrac12$, $\\alpha=\\tfrac12$', src:'derived' },
          { id:'m4', tex:'T=k\\sqrt{\\frac lg}', label:'mass doesn’t matter! ($k = 2\\pi$ from experiment/theory)', src:'derived' } ]},
      ],
      links:[ { from:'m1', to:'m2', label:'' }, { from:'m2', to:'m3', label:'' }, { from:'m3', to:'m4', label:'' } ],
      note:'Dimensional analysis can’t find dimensionless constants like $2\\pi$ — you need one experimental result for that. It also fails if two variables have the same dimensions (e.g. two lengths), because you can’t separate their powers.'
    },
    graphs:[
      { kind:'html', html:`<div class="tablewrap"><table class="t">
        <tr><th>Quantity</th><th>Defined from</th><th>Dimensions</th><th>SI unit</th></tr>
        <tr><td>velocity</td><td>length ÷ time</td><td>$\\text{L}\\text{T}^{-1}$</td><td>m s⁻¹</td></tr>
        <tr><td>acceleration</td><td>velocity ÷ time</td><td>$\\text{L}\\text{T}^{-2}$</td><td>m s⁻²</td></tr>
        <tr><td>force</td><td>mass × acceleration</td><td>$\\text{M}\\text{L}\\text{T}^{-2}$</td><td>N</td></tr>
        <tr><td>work / energy</td><td>force × distance</td><td>$\\text{M}\\text{L}^2\\text{T}^{-2}$</td><td>J</td></tr>
        <tr><td>power</td><td>work ÷ time</td><td>$\\text{M}\\text{L}^2\\text{T}^{-3}$</td><td>W</td></tr>
        <tr><td>momentum / impulse</td><td>mass × velocity</td><td>$\\text{M}\\text{L}\\text{T}^{-1}$</td><td>N s</td></tr>
        <tr><td>density</td><td>mass ÷ volume</td><td>$\\text{M}\\text{L}^{-3}$</td><td>kg m⁻³</td></tr>
        <tr><td>pressure</td><td>force ÷ area</td><td>$\\text{M}\\text{L}^{-1}\\text{T}^{-2}$</td><td>Pa</td></tr>
        <tr><td>frequency</td><td>1 ÷ time</td><td>$\\text{T}^{-1}$</td><td>Hz</td></tr>
        <tr><td>angle</td><td>arc ÷ radius</td><td>dimensionless [ ]</td><td>rad</td></tr>
        <tr><td>$G$ (gravitation)</td><td>$F = Gm_1m_2/r^2$</td><td>$\\text{M}^{-1}\\text{L}^3\\text{T}^{-2}$</td><td>N m² kg⁻²</td></tr></table></div>` },
      { title:'Pendulum: $T = 2\\pi\\sqrt{l/g}$', plot:{ w:320, h:220, x:[0,2.2], y:[0,3.2], xLabel:'$l$ / m', yLabel:'$T$ / s',
          curves:[{ f:l=>2*Math.PI*Math.sqrt(l/9.8), color:'acc' }],
          points:[{x:0.5,y:2*Math.PI*Math.sqrt(0.5/9.8),label:'1.42',dx:0.12,dy:-0.25},{x:2,y:2*Math.PI*Math.sqrt(2/9.8),label:'2.84',dx:0,dy:-0.3}],
          ticks:{ x:[0.5,1,1.5,2].map(v=>({v,label:String(v)})), y:[1,2,3].map(v=>({v,label:String(v)})) } },
        cap:'Using the model: multiply the length by 4 and the period doubles (since $T \\propto l^{1/2}$). A 10% increase in $l$ gives about a 5% increase in $T$.' },
    ],
    graphsTitle:'Tables and graphs',
    extras:[
      { title:'Changing units', html:`<div class="cards2">
        <div class="mini"><h3>Density</h3><p>$1000$ kg m⁻³ $= \\dfrac{1000 \\times 1000\\ \\text{g}}{(100\\ \\text{cm})^3} = 1$ g cm⁻³.</p></div>
        <div class="mini"><h3>Speed</h3><p>$72$ km h⁻¹ $= \\dfrac{72000}{3600}$ m s⁻¹ $= 20$ m s⁻¹.</p></div>
      </div>` }
    ],
    examples:[
{ title:'Period of a pendulum', marks:4, source:'In the style of OCR MEI Further Maths Y431 Mechanics Minor',
        q:`<p>It is suggested that the period $T$ of a pendulum is $T = km^\\alpha l^\\beta g^\\gamma$, where $k$ is dimensionless. Use dimensional analysis to find $\\alpha, \\beta, \\gamma$.</p>`,
        a:`<p>$[T] = \\text{T}$; $[m] = \\text{M}$; $[l] = \\text{L}$; $[g] = \\text{LT}^{-2}$.</p>
        <p>$\\text{T} = \\text{M}^\\alpha\\text{L}^{\\beta+\\gamma}\\text{T}^{-2\\gamma}$. M: $\\alpha = 0$. T: $-2\\gamma = 1 \\Rightarrow \\gamma = -\\tfrac12$. L: $\\beta + \\gamma = 0 \\Rightarrow \\beta = \\tfrac12$.</p>
        <p>$T = k\\sqrt{l/g}$: the mass doesn’t matter.</p>`,
        tip:'Dimensional analysis can’t find $k$ (here $2\\pi$) — that needs theory or experiment.' },
      { title:'Speed of a wave on a string', marks:4, source:'In the style of OCR MEI Further Maths Y431 Mechanics Minor',
        q:`<p>The speed $v$ of waves on a string may depend on the tension $F$ and the mass per unit length $\\mu$. Find the form of the relationship.</p>`,
        a:`<p>$v = kF^a\\mu^b$. $[F] = \\text{MLT}^{-2}$, $[\\mu] = \\text{ML}^{-1}$, $[v] = \\text{LT}^{-1}$.</p>
        <p>M: $a + b = 0$. T: $-2a = -1 \\Rightarrow a = \\tfrac12$, $b = -\\tfrac12$. Check L: $a - b = 1$ ✓. So $v = k\\sqrt{F/\\mu}$.</p>`,
        tip:'Use the third equation as a check — if it fails, the proposed variables are wrong.' },
{ title:'Finding the powers in a drag formula', marks:5, source:'In the style of OCR MEI Further Maths Y431 Mechanics Minor',
        q:`<p>The drag force $F$ on a moving car is modelled as $F = k\\rho^a v^b A^c$, where $\\rho$ is the density of air, $v$ the speed, $A$ the frontal area and $k$ a dimensionless constant. Use dimensional analysis to find $a$, $b$ and $c$.</p>`,
        a:`<p>$[F] = \\text{MLT}^{-2}$, $[\\rho] = \\text{ML}^{-3}$, $[v] = \\text{LT}^{-1}$, $[A] = \\text{L}^2$.</p>
        <p>$\\text{MLT}^{-2} = (\\text{ML}^{-3})^a(\\text{LT}^{-1})^b(\\text{L}^2)^c$.</p>
        <p>M: $a = 1$. T: $-b = -2 \\Rightarrow b = 2$. L: $-3a + b + 2c = 1 \\Rightarrow -3 + 2 + 2c = 1 \\Rightarrow c = 1$.</p>
        <p>So $F = k\\rho v^2 A$.</p>`,
        tip:'Solve M and T first: they usually give single powers straight away. Then L gives the last one.' }
    ], // end examples
  });
})();
