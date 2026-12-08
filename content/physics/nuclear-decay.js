/* Physics · Component 3 · 3.6 Nuclear decay */
(function(){
  const L2 = Math.LN2;
  Atlas.register('physics/nuclear-decay', {
    intro:'Each unstable nucleus decays at random, but a huge number of them together follow a smooth <b>exponential</b>: in every half-life, half of what’s left goes. Activity is proportional to the number left ($A=\\lambda N$), so it decays the same way. The decay constant $\\lambda$ and the half-life are two ways of saying the same thing.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'rand', col:2, row:1, cls:'core', t:'Random, spontaneous decay', x:'can’t predict which nucleus, or when' },
        { id:'types', col:1, row:1, cls:'soft', t:'α, β, γ', x:'helium nuclei · fast electrons · high-energy photons' },
        { id:'eq', col:1, row:2, t:'Decay equations', x:'$^A_ZX$: balance $A$ and $Z$' },
        { id:'lam', col:2, row:2, cls:'soft', t:'Decay constant $\\lambda$', x:'$A = \\lambda N$: activity ∝ nuclei left' },
        { id:'exp', col:2, row:3, cls:'core', t:'Exponential decay', x:'$N = N_0e^{-\\lambda t}$, $A = A_0e^{-\\lambda t}$' },
        { id:'half', col:3, row:3, cls:'soft', t:'Half-life', x:'$T_{1/2} = \\ln2/\\lambda$ · $N = N_0/2^x$' },
        { id:'bg', col:3, row:1, t:'Background radiation', x:'measure it, then subtract it' },
      ],
      links:[
        { from:'types', to:'eq', label:'' }, { from:'rand', to:'lam', label:'each nucleus has the same chance' },
        { from:'lam', to:'exp', label:'gives', strong:true }, { from:'exp', to:'half', label:'$N = N_0/2$', arrow:'both' },
      ]
    },
    formulas:{ cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'Activity', items:[
          { id:'A', tex:'A=\\lambda N', label:'activity in Bq (= s⁻¹)', src:'booklet' } ]},
        { id:'g2', col:2, row:1, title:'Exponential law', items:[
          { id:'N', tex:'N=N_0e^{-\\lambda t}', label:'', src:'booklet' },
          { id:'Ae', tex:'A=A_0e^{-\\lambda t}', label:'', src:'booklet' } ]},
        { id:'g3', col:3, row:1, title:'Counting half-lives', items:[
          { id:'Nx', tex:'N=\\frac{N_0}{2^x},\\ \\ A=\\frac{A_0}{2^x}', label:'$x$ = number of half-lives (needn’t be a whole number)', src:'booklet' } ]},
        { id:'g4', col:2, row:2, title:'Linking them', items:[
          { id:'lam', tex:'\\lambda=\\frac{\\ln2}{T_{1/2}}', label:'put $N = N_0/2$ at $t = T_{1/2}$ and take logs', src:'booklet' },
          { id:'ln', tex:'\\ln N=\\ln N_0-\\lambda t', label:'straight line, gradient $-\\lambda$', src:'derived' } ]},
      ],
      links:[
        { from:'A', to:'Ae', label:'$\\times\\lambda$' }, { from:'N', to:'lam', label:'$N=\\tfrac12N_0$', strong:true },
        { from:'Nx', to:'lam', label:'$x = t/T_{1/2}$' }, { from:'lam', to:'ln', label:'' },
      ],
      note:'Units: if $T_{1/2}$ is in years, $\\lambda$ comes out per year. For $A = \\lambda N$ in Bq, $\\lambda$ must be in s⁻¹.'
    },
    graphs:[
      { title:'Exponential decay', plot:{ w:320, h:240, x:[0,4.3], y:[0,1.15], xLabel:'$t$', yLabel:'$N$ (or $A$)',
          curves:[{ f:t=>Math.pow(2,-t), color:'acc' }],
          hlines:[{y:0.5,to:1,label:'$N_0/2$',labelX:1.05,cls:'l'},{y:0.25,to:2,label:'$N_0/4$',labelX:2.05,cls:'l'},{y:0.125,to:3,label:'$N_0/8$',labelX:3.05,cls:'l'}],
          vlines:[{x:1,to:0.5},{x:2,to:0.25},{x:3,to:0.125}],
          ticks:{ x:[{v:1,label:'$T_{1/2}$'},{v:2,label:'$2T_{1/2}$'},{v:3,label:'$3T_{1/2}$'}], y:[{v:1,label:'$N_0$'}] } },
        cap:'Halves every half-life, however much you start with. Never quite reaches zero.' },
      { title:'Log plot', plot:{ w:320, h:240, x:[0,4.3], y:[0,3.2], xLabel:'$t$', yLabel:'$\\ln N$',
          curves:[{ f:t=>2.7-0.55*t, color:'acc' }],
          labels:[{x:2.9,y:1.75,html:'gradient $=-\\lambda$',cls:'box'}], points:[{x:0,y:2.7,label:'$\\ln N_0$',dx:0.4,dy:0.15}] },
        cap:'Taking logs gives a straight line — the best way to find $\\lambda$ (and so $T_{1/2}$) from data.' },
    ],
    defs:[
      { term:'Alpha (α) radiation', ref:'3.6 (a)', def:'Fast moving particles, helium nuclei, ejected from certain radioactive nuclei.' },
      { term:'Beta (β) radiation', ref:'3.6 (a)', def:'Electrons with speeds just less than the speed of light, ejected from certain radioactive nuclei.' },
      { term:'Gamma (γ) radiation', ref:'3.6 (a)', def:'Photons of high energy (high frequency, short wavelength) ejected from radioactive nuclei.' },
      { term:'$^A_Z X$ notation', ref:'3.6 (a)', def:'X is the chemical symbol, $A$ the mass number (protons + neutrons) and $Z$ the atomic number (protons).' },
      { term:'Half-life, $T_{1/2}$', ref:'3.6 (d)', def:'The time taken for the number of radioactive nuclei $N$ (or the activity $A$) to reduce to one half of the initial value.' },
      { term:'Activity, $A$', ref:'3.6 (e)', def:'The rate of decay (number of disintegrations per second) of a sample of radioactive nuclei.', unit:'becquerel (Bq) = s⁻¹' },
      { term:'Decay constant, $\\lambda$', ref:'3.6 (f)', def:'The constant in the exponential decay law $N = N_0e^{-\\lambda t}$, which determines the rate of decay (greater $\\lambda$, faster decay). $\\lambda = \\dfrac{\\ln 2}{T_{1/2}}$.', unit:'s⁻¹' },
    ],
    extras:[
      { title:'α, β, γ compared', html:`<div class="tablewrap"><table class="t">
        <tr><th></th><th>α</th><th>β⁻</th><th>γ</th></tr>
        <tr><td>What it is</td><td>helium nucleus $^4_2\\text{He}$</td><td>fast electron $^{\\ \\,0}_{-1}\\text{e}$</td><td>high-energy photon</td></tr>
        <tr><td>Ionising</td><td>strongly</td><td>moderately</td><td>weakly</td></tr>
        <tr><td>Stopped by</td><td>paper / a few cm of air</td><td>a few mm of aluminium</td><td>reduced by thick lead / concrete</td></tr>
        <tr><td>Change to nucleus</td><td>$A-4$, $Z-2$</td><td>$A$ same, $Z+1$ (n → p, plus an antineutrino)</td><td>no change in $A$ or $Z$</td></tr>
        <tr><td>Deflected by fields?</td><td>yes</td><td>yes, opposite way, more</td><td>no</td></tr></table></div>
        <div class="cards2" style="margin-top:12px">
        <div class="mini"><h3>Telling them apart</h3><p>Put absorbers between source and detector: paper stops α, a few mm of aluminium stops β, γ gets through. Or use deflection in fields.</p></div>
        <div class="mini"><h3>Background</h3><p>Measure the count rate with no source present, then subtract it from every reading.</p></div>
        <div class="mini"><h3>Specified practicals</h3><p>Dice analogy: each roll, remove dice showing a six ($\\lambda = 1/6$ per roll) — the numbers left fall exponentially. Gamma intensity with distance: corrected count rate ∝ $1/d^2$.</p></div>
        </div>` }
    ],
    examples:[
{ title:'Dating a rock', marks:4, source:'In the style of Eduqas Component 3 (2023 Q7)',
        q:`<p>Uranium-235 has a half-life of $704$ million years. A rock contains $80.0\\%$ of its original uranium-235. Determine the age of the rock.</p>`,
        a:`<p>$N = N_0e^{-\\lambda t}$ with $\\lambda = \\dfrac{\\ln2}{T_{1/2}}$.</p>
        <p>$0.800 = e^{-\\lambda t} \\Rightarrow t = \\dfrac{\\ln(1/0.800)}{\\ln2}\\times704 = \\dfrac{0.2231}{0.6931}\\times704 = 227$ million years.</p>`,
        tip:'Keep the time in millions of years throughout — no need to convert to seconds when the half-life and answer share units.' },
      { title:'Activity of a source', marks:5, source:'In the style of Eduqas Component 3',
        q:`<p>A cobalt-60 source (half-life $5.27$ years) has an activity of $4.0\\times10^{6}\\text{ Bq}$. ($1\\text{ year} = 3.16\\times10^{7}\\text{ s}$.)</p>
        <ol type="a"><li>Calculate the decay constant in s⁻¹. [2]</li><li>Calculate the number of undecayed nuclei. [1]</li><li>Calculate the activity after 10 years. [2]</li></ol>`,
        a:`<p><b>(a)</b> $\\lambda = \\dfrac{\\ln2}{5.27\\times3.16\\times10^7} = 4.2\\times10^{-9}\\text{ s}^{-1}$.</p>
        <p><b>(b)</b> $A = \\lambda N \\Rightarrow N = \\dfrac{4.0\\times10^6}{4.16\\times10^{-9}} = 9.6\\times10^{14}$.</p>
        <p><b>(c)</b> $A = A_0e^{-\\lambda t} = 4.0\\times10^6\\,e^{-(\\ln 2)(10/5.27)} = 1.1\\times10^{6}\\text{ Bq}$.</p>`,
        tip:'$A = \\lambda N$ needs $\\lambda$ in s⁻¹ to give becquerels. For “after $t$”, you can use the half-life directly: $(1/2)^{t/T_{1/2}}$.' },
      { title:'Radon in homes', marks:3, source:'In the style of Eduqas Component 3 (evaluate/risk)',
        q:`<p>Radon gas is an alpha emitter that seeps into some houses. Explain why radon is more dangerous when breathed in than an alpha source outside the body.</p>`,
        a:`<p>Alpha particles are strongly ionising but have a very short range (a few cm of air) and are stopped by the dead outer layer of skin — so outside the body they do little harm. Breathed in, the radon decays <b>inside</b> the lungs, right next to living cells; all the ionising energy is deposited there, damaging DNA and raising the risk of cancer.</p>`,
        tip:'Ionising power and penetration are opposite: alpha is the most dangerous inside, the least dangerous outside.' },
{ title:'Activity from a mass', marks:4, source:'In the style of Eduqas Component 3',
        q:`<p>A hospital sample contains $1.0\\text{ μg}$ of iodine-131 (half-life $8.02$ days). Calculate its activity. ($1\\text{ u} = 1.66\\times10^{-27}\\text{ kg}$)</p>`,
        a:`<p>Number of nuclei: $N = \\dfrac{1.0\\times10^{-9}\\text{ kg}}{131 \\times 1.66\\times10^{-27}\\text{ kg}} = 4.6\\times10^{15}$.</p>
        <p>Decay constant: $\\lambda = \\dfrac{\\ln 2}{T_{1/2}} = \\dfrac{0.693}{8.02 \\times 86\\,400\\text{ s}} = 1.0\\times10^{-6}\\text{ s}^{-1}$.</p>
        <p>$A = \\lambda N = 1.0\\times10^{-6} \\times 4.6\\times10^{15} = 4.6\\times10^{9}\\text{ Bq}$.</p>`,
        tip:'Put the half-life in seconds before working out $\\lambda$, or the activity comes out per day, not in becquerels.' }
    ], // end examples
  });
})();
