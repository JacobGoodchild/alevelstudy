/* Physics · Component 2 · 2.4 Capacitance */
(function(){
  const E1 = Math.exp(-1);
  Atlas.register('physics/capacitance', {
    intro:'A capacitor stores <b>separated charge</b>: $+Q$ on one plate, $-Q$ on the other. Capacitance says how much charge you get per volt. Stored energy is the area under the $Q$–$V$ graph. Charging or discharging through a resistor is <b>exponential</b>, controlled by one number: the time constant $RC$.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'cap', col:2, row:1, cls:'core', t:'Capacitor', x:'two plates, insulator between · $+Q$ and $-Q$ (net charge zero)' },
        { id:'C', col:1, row:2, cls:'soft', t:'Capacitance $C = Q/V$', x:'charge per volt · unit F' },
        { id:'geo', col:1, row:3, t:'Parallel plates', x:'$C = \\varepsilon_0 A/d$ · dielectric increases $C$' },
        { id:'U', col:2, row:2, cls:'soft', t:'Energy $U = \\frac12 QV$', x:'area under $Q$–$V$ graph' },
        { id:'field', col:2, row:3, t:'Uniform field', x:'$E = V/d$ between the plates' },
        { id:'comb', col:2, row:4, t:'Combining', x:'parallel: add · series: add reciprocals' },
        { id:'RC', col:3, row:2, cls:'soft', t:'Time constant $RC$', x:'charging and discharging through a resistor' },
        { id:'exp', col:3, row:3, t:'Exponential change', x:'$Q = Q_0e^{-t/RC}$ (discharge)' },
      ],
      links:[
        { from:'cap', to:'C', label:'' }, { from:'cap', to:'U', label:'stores' }, { from:'cap', to:'RC', label:'with a resistor' },
        { from:'C', to:'geo', label:'depends on' }, { from:'C', to:'U', label:'$Q = CV$' },
        { from:'geo', to:'field', label:'' }, { from:'RC', to:'exp', label:'' },
      ],
      note:'Link to <a href="#/physics/electric-fields">electric fields</a>: the field between the plates is uniform, so $E = V/d$ really does apply here.'
    },
    formulas:{ cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'How much charge', items:[
          { id:'C', tex:'C=\\frac{Q}{V}', label:'definition', src:'booklet' },
          { id:'pp', tex:'C=\\frac{\\varepsilon_0A}{d}', label:'parallel plates, no dielectric', src:'booklet' } ]},
        { id:'g2', col:2, row:1, title:'Energy stored', items:[
          { id:'U', tex:'U=\\tfrac12QV', label:'area of the triangle under $Q$–$V$', src:'booklet' },
          { id:'U2', tex:'U=\\tfrac12CV^2=\\frac{Q^2}{2C}', label:'substitute $Q = CV$', src:'derived' } ]},
        { id:'g3', col:3, row:1, title:'Combining capacitors', items:[
          { id:'cp', tex:'C=C_1+C_2+\\dots', label:'parallel (the opposite way round to resistors)', src:'memorise' },
          { id:'cs', tex:'\\frac1C=\\frac1{C_1}+\\frac1{C_2}+\\dots', label:'series', src:'memorise' } ]},
        { id:'g4', col:1, row:2, title:'Field between the plates', items:[
          { id:'E', tex:'E=\\frac{V}{d}', label:'uniform field', src:'booklet' } ]},
        { id:'g5', col:2, row:2, title:'Discharging through $R$', items:[
          { id:'dis', tex:'Q=Q_0e^{-t/RC}', label:'$V$ and $I$ decay the same way', src:'booklet' },
          { id:'ln', tex:'\\ln Q=\\ln Q_0-\\frac{t}{RC}', label:'take logs: straight line, gradient $-\\frac1{RC}$', src:'derived' } ]},
        { id:'g6', col:3, row:2, title:'Charging through $R$', items:[
          { id:'ch', tex:'Q=Q_0\\left(1-e^{-t/RC}\\right)', label:'$Q_0$ = final charge; current still decays', src:'booklet' } ]},
      ],
      links:[
        { from:'C', to:'U2', label:'$Q=CV$' },
        { from:'pp', to:'E', label:'same plates' },
        { from:'dis', to:'ln', label:'' },
      ],
      note:'<b>Time constant numbers:</b> after $t = RC$ a discharging capacitor has $e^{-1} \\approx 0.37$ (37%) of its charge left; a charging one has reached $1-e^{-1}\\approx 0.63$ (63%). Half-life: $t_{1/2} = RC\\ln2 \\approx 0.69RC$.'
    },
    graphs:[
      { title:'$Q$ against $V$',
        plot:{ w:300, h:230, x:[0,4], y:[0,3], xLabel:'$V$', yLabel:'$Q$',
          shades:[{ f:v=>0.65*v, from:0, to:3.2, color:'acc', label:'area $=U=\\tfrac12QV$', labelAt:[2.3,0.75] }],
          curves:[{ f:v=>0.65*v, color:'acc', label:'gradient $=C$', labelAt:2.2, labelY:2.1 }] },
        cap:'A straight line through the origin (gradient $C$). The energy stored is the area underneath — a triangle, hence the ½.' },
      { title:'Discharging',
        plot:{ w:300, h:230, x:[0,5], y:[0,1.2], xLabel:'$t$', yLabel:'$Q$ (or $V$, $I$)',
          curves:[{ f:t=>Math.exp(-t), color:'neg' }],
          hlines:[{ y:E1, to:1, label:'$0.37Q_0$', labelX:1.06, cls:'l' }], vlines:[{ x:1, to:E1 }],
          ticks:{ x:[{v:1,label:'$RC$'},{v:2,label:'$2RC$'},{v:3,label:'$3RC$'}], y:[{v:1,label:'$Q_0$'}] } },
        cap:'Exponential decay. Each $RC$ the charge falls to 37% of what it was. $V = Q/C$ and $I = V/R$ follow the same curve.' },
      { title:'Charging',
        plot:{ w:300, h:230, x:[0,5], y:[0,1.2], xLabel:'$t$', yLabel:'$Q$ (or $V$)',
          curves:[{ f:t=>1-Math.exp(-t), color:'pos' }, { f:t=>Math.exp(-t), color:'soft', dash:true, label:'current $I$', labelAt:2.1, labelY:0.24 }],
          hlines:[{ y:1-E1, to:1, label:'$0.63Q_0$', labelX:1.06, cls:'l', below:true }, { y:1, label:'', color:'soft' }], vlines:[{ x:1, to:1-E1 }],
          ticks:{ x:[{v:1,label:'$RC$'},{v:2,label:'$2RC$'},{v:3,label:'$3RC$'}], y:[{v:1,label:'$Q_0$'}] } },
        cap:'Charge rises towards $Q_0$, reaching 63% after one time constant. The current is biggest at the start and decays to zero as the capacitor fills.' },
      { title:'Getting $RC$ from data: $\\ln Q$ against $t$',
        plot:{ w:300, h:230, x:[0,5], y:[-0.5,3], xLabel:'$t$', yLabel:'$\\ln Q$',
          curves:[{ f:t=>2.6-0.5*t, color:'acc' }],
          points:[{x:0,y:2.6,label:'intercept $=\\ln Q_0$',dx:0.25,dy:0.15}],
          labels:[{x:3.3,y:1.5,html:'gradient $=-\\dfrac{1}{RC}$',cls:'box'}] },
        cap:'Logs turn the exponential into a straight line — the usual way to find the time constant in the specified practical.' },
    ],
    defs:[
      { term:'Capacitor', ref:'2.4 (a)', def:'A pair of conducting plates separated by an insulator. If a potential difference is placed across the plates, they acquire equal and opposite charges.' },
      { term:'Capacitance, $C$', ref:'2.4 (c)', def:'$C = \\dfrac{\\text{charge on either plate}}{\\text{pd between plates}}$', unit:'F [= C V⁻¹]' },
      { term:'Dielectric', ref:'2.4 (e)', def:'Insulator between the plates of a capacitor, also serving to make the capacitance larger than if there were just empty space.' },
      { term:'Time constant', ref:'2.4 (j)', def:'$RC$: the time for the charge on a discharging capacitor to fall to $1/e$ (about 37%) of its starting value.' },
    ],
    extras:[
      { title:'Specified practicals', html:`<div class="cards2">
        <div class="mini"><h3>Charging and discharging</h3><p>Record $V$ (or $I$) at regular times. Plot $\\ln V$ against $t$; gradient $=-1/RC$. Or read off the time to fall to 37%.</p></div>
        <div class="mini"><h3>Energy stored</h3><p>Charge the capacitor to a measured p.d. $V$, then discharge it through something that measures the energy released (commonly a joulemeter), waiting until it has fully discharged. Repeat for several p.d.s. Plot $U$ against $V^2$: a straight line through the origin with gradient $\\frac12 C$, so you can also find $C$. Eduqas’s own teacher guidance uses exactly this method: a digital joulemeter, an electrolytic capacitor of about $1000$ to $2200\\text{ μF}$ (connect it the right way round), and a two-way switch to charge it, then discharge it through the meter.</p></div>
      </div>` }
    ],
    examples:[
{ title:'Discharging a capacitor', marks:8, source:'In the style of Eduqas Component 2',
        q:`<p>A $470\\text{ μF}$ capacitor is charged to $12.0\\text{ V}$ and then discharged through a $22\\text{ kΩ}$ resistor.</p>
        <ol type="a"><li>Calculate the time constant. [1]</li><li>Calculate the p.d. across the capacitor after $15\\text{ s}$. [2]</li>
        <li>Calculate how long it takes for the p.d. to fall to $3.0\\text{ V}$. [3]</li><li>Calculate the fraction of the original energy left at that moment. [2]</li></ol>`,
        a:`<p><b>(a)</b> $\\tau = CR = (470\\times10^{-6})(22\\times10^{3}) = 10.3\\text{ s}$.</p>
        <p><b>(b)</b> $V = V_0e^{-t/CR} = 12.0\\,e^{-15/10.34} = 2.8\\text{ V}$.</p>
        <p><b>(c)</b> $3.0 = 12.0\\,e^{-t/10.34} \\Rightarrow \\ln\\tfrac14 = -\\dfrac{t}{10.34} \\Rightarrow t = 10.34\\ln4 = 14.3\\text{ s}$.</p>
        <p><b>(d)</b> $U = \\tfrac12CV^2 \\propto V^2$. The p.d. is a quarter of the start, so the energy is $\\left(\\tfrac14\\right)^2 = \\tfrac1{16}$ of the original (2.1 mJ out of 34 mJ).</p>`,
        tip:'Take logs to get the time out of the exponent. For energy, use the ratio trick: $U \\propto V^2$ saves a lot of calculator work.' },
      { title:'Pulling the plates apart', marks:6, source:'In the style of Eduqas Component 2 — “determine whether the student is correct”',
        q:`<p>An air-filled parallel-plate capacitor has square plates of side $20\\text{ cm}$, $0.50\\text{ mm}$ apart. It is charged to $200\\text{ V}$ and then disconnected from the supply.</p>
        <ol type="a"><li>Calculate its capacitance and the charge stored. [3]</li>
        <li>The plates are then pulled apart to $1.0\\text{ mm}$. A student says the stored energy stays the same because the charge has nowhere to go. Determine whether the student is correct. [3]</li></ol>`,
        a:`<p><b>(a)</b> $C = \\dfrac{\\varepsilon_0A}{d} = \\dfrac{(8.85\\times10^{-12})(0.20)^2}{0.50\\times10^{-3}} = 7.1\\times10^{-10}\\text{ F}$ (710 pF).</p>
        <p>$Q = CV = (7.08\\times10^{-10})(200) = 1.4\\times10^{-7}\\text{ C}$.</p>
        <p><b>(b)</b> The charge stays the same (it is isolated) — that part is right. But doubling $d$ <b>halves</b> $C$. Using $U = \\dfrac{Q^2}{2C}$ with $Q$ fixed, halving $C$ <b>doubles</b> $U$ (from $1.4\\times10^{-5}\\text{ J}$ to $2.8\\times10^{-5}\\text{ J}$; the p.d. doubles to 400 V). The student is wrong: the extra energy comes from the work done pulling the oppositely charged plates apart.</p>`,
        tip:'Decide first what stays constant: isolated → $Q$ fixed; still connected → $V$ fixed. Then pick the energy formula that uses the constant quantity.' },
      { title:'Capacitors in series', marks:4, source:'In the style of Eduqas Component 2',
        q:`<p>A $4.0\\text{ μF}$ and a $6.0\\text{ μF}$ capacitor are connected in series to a $12\\text{ V}$ supply. Calculate the total capacitance, the charge on each capacitor and the p.d. across each.</p>`,
        a:`<p>$\\dfrac1C = \\dfrac14 + \\dfrac16 = \\dfrac5{12} \\Rightarrow C = 2.4\\text{ μF}$.</p>
        <p>In series every capacitor has the <b>same</b> charge: $Q = CV = 2.4\\times10^{-6}\\times12 = 28.8\\text{ μC} \\approx 29\\text{ μC}$.</p>
        <p>$V_4 = \\dfrac{28.8}{4.0} = 7.2\\text{ V}$, $V_6 = \\dfrac{28.8}{6.0} = 4.8\\text{ V}$ (they add to 12 V ✓).</p>`,
        tip:'Capacitors combine the opposite way to resistors. The smaller capacitor gets the bigger p.d.' },
{ title:'Finding C from a discharge', marks:5, source:'In the style of Eduqas Component 2',
        q:`<p>A capacitor discharges through a $100\\text{ kΩ}$ resistor. The p.d. across it falls from $9.0\\text{ V}$ to $3.0\\text{ V}$ in $20\\text{ s}$. Calculate (a) the capacitance [3] (b) the energy the capacitor loses in this time. [2]</p>`,
        a:`<p>(a) $V = V_0e^{-t/RC}$, so $\\ln\\dfrac{V_0}{V} = \\dfrac{t}{RC}$.</p>
        <p>$RC = \\dfrac{20}{\\ln(9.0/3.0)} = \\dfrac{20}{1.099} = 18.2\\text{ s}$, so $C = \\dfrac{18.2}{1.00\\times10^{5}} = 1.8\\times10^{-4}\\text{ F}$ ($180\\text{ μF}$).</p>
        <p>(b) $\\Delta U = \\tfrac12C(V_0^2 - V^2) = \\tfrac12(1.82\\times10^{-4})(81 - 9) = 6.6\\times10^{-3}\\text{ J}$.</p>`,
        tip:'Energy goes with $V^2$: the p.d. fell to a third, so the energy left is only a ninth of what it started with.' }
    ], // end examples
  });
})();
