/* Physics · Component 1 · 1.8 Thermal physics */
(function(){
  Atlas.register('physics/thermal-physics', {
    intro:'A system holds <b>internal energy</b>. Energy can cross its boundary in only two ways: as <b>heat</b> (because of a temperature difference) or as <b>work</b> (e.g. a gas pushing a piston). The first law is bookkeeping: change in internal energy = heat in − work done by the system.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'U', col:2, row:1, cls:'core', t:'Internal energy $U$', x:'sum of molecular KE + PE' },
        { id:'Q', col:1, row:2, cls:'soft', t:'Heat $Q$', x:'energy in transit due to a temperature difference' },
        { id:'W', col:3, row:2, cls:'soft', t:'Work $W$', x:'energy in transit by a force; gas: $p\\Delta V$' },
        { id:'first', col:2, row:2, cls:'core', t:'First law', x:'$\\Delta U = Q - W$' },
        { id:'gas', col:2, row:3, t:'Ideal monatomic gas', x:'all kinetic: $U = \\tfrac32nRT$' },
        { id:'solid', col:1, row:3, t:'Solids and liquids', x:'$W\\approx0$ so $Q = \\Delta U = mc\\Delta\\theta$' },
        { id:'pv', col:3, row:3, t:'$p$–$V$ graph', x:'work = area under it' },
        { id:'eq', col:1, row:1, t:'Thermal equilibrium', x:'no net heat flow ⇒ same temperature' },
      ],
      links:[
        { from:'Q', to:'first', label:'in' }, { from:'W', to:'first', label:'out' }, { from:'first', to:'U', label:'changes' },
        { from:'first', to:'gas', label:'' }, { from:'first', to:'solid', label:'' }, { from:'W', to:'pv', label:'' }, { from:'eq', to:'Q', label:'' },
      ]
    },
    formulas:{ cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'Heating solids and liquids', items:[
          { id:'mc', tex:'Q=mc\\Delta\\theta', label:'defines specific heat capacity $c$', src:'booklet' } ]},
        { id:'g2', col:2, row:1, title:'Bookkeeping', items:[
          { id:'fl', tex:'\\Delta U=Q-W', label:'$Q$ = heat <b>into</b> the system, $W$ = work done <b>by</b> the system', src:'booklet' } ]},
        { id:'g3', col:3, row:1, title:'Work done by a gas', items:[
          { id:'pv', tex:'W=p\\Delta V', label:'constant pressure; otherwise area under $p$–$V$', src:'booklet' } ]},
        { id:'g4', col:2, row:2, title:'Ideal monatomic gas', items:[
          { id:'U', tex:'U=\\tfrac32nRT=\\tfrac32NkT', label:'so $\\Delta U = \\tfrac32nR\\Delta T$', src:'booklet' } ]},
      ],
      links:[
        { from:'mc', to:'fl', label:'$W\\approx0$', arrow:'both' }, { from:'pv', to:'fl', label:'' }, { from:'U', to:'fl', label:'' },
      ],
      note:'<b>Signs:</b> heat lost ⇒ $Q$ negative; gas compressed (work done <em>on</em> it) ⇒ $W$ negative; cooling ⇒ $\\Delta U$ negative. Example: 100 J of heat lost means $Q=-100$ J.'
    },
    graphs:[
      { title:'Work done = area under $p$–$V$', plot:{ w:300, h:240, x:[0,5], y:[0,3], xLabel:'$V$', yLabel:'$p$',
          shades:[{ f:V=>2.4/V, from:1, to:4, color:'acc', label:'area = $W$', labelAt:[2.3,0.45] }],
          curves:[{ f:V=>2.4/V, from:0.85, to:4.5, color:'acc' }],
          points:[{x:1,y:2.4,label:'A',dx:0.12,dy:0.12},{x:4,y:0.6,label:'B',dx:0.12,dy:0.15}] },
        cap:'Expanding from A to B, the gas does work equal to the shaded area, even though $p$ changes. At constant $p$ the area is a rectangle, $p\\Delta V$.' },
    ],
    defs:[
      { term:'Internal energy, $U$', ref:'1.8 (a)', def:'The sum of the kinetic and potential energies of the particles of a system.' },
      { term:'Heat, $Q$', ref:'1.8 (d)', def:'Energy flow from a region at higher temperature to a region at lower temperature, due to the temperature difference. It makes no sense to speak of heat <em>in</em> a system.' },
      { term:'Work, $W$ (gas)', ref:'1.8 (f)', def:'A gas exerting pressure $p$ that pushes a piston out a little, increasing its volume by $\\Delta V$, does work $p\\Delta V$. Work, like heat, is energy in transit.' },
      { term:'First law of thermodynamics', ref:'1.8 (i)', def:'$\\Delta U = Q - W$: the increase in internal energy equals the heat entering the system minus the work done by the system. Any term can be negative.' },
      { term:'Specific heat capacity, $c$', ref:'1.8 (k)', def:'The heat required, per kilogram, per degree celsius or kelvin, to raise the temperature of a substance.', unit:'J kg⁻¹ K⁻¹' },
      { term:'Absolute zero', ref:'1.8 (b)', def:'The temperature of a system when it has minimum internal energy.' },
    ],
    extras:[
      { title:'Specified practicals', html:`<div class="cards2">
        <div class="mini"><h3>Specific heat capacity of a solid</h3><p>Electric heater in a metal block: energy $=VIt$; measure the temperature rise; $c = \\frac{VIt}{m\\Delta\\theta}$. Insulate to cut heat losses.</p></div>
        <div class="mini"><h3>Absolute zero from the gas laws</h3><p>Fixed volume of air heated in a water bath; plot $p$ against $\\theta$; extrapolate to $p = 0$.</p></div>
      </div>` }
    ],
    examples:[
{ title:'Specific heat capacity of water', marks:5, source:'In the style of Eduqas Component 1 (2023 Q2)',
        q:`<p>A $20\\text{ W}$ heater warms $0.25\\text{ kg}$ of water for $5.0\\text{ minutes}$, and the temperature rises by $5.7\\text{ K}$.</p>
        <ol type="a"><li>Calculate the specific heat capacity of water from these results. [2]</li>
        <li>Before starting, the student cooled the apparatus below room temperature by the same amount it would end above it. Explain why this is good practice. [2]</li></ol>`,
        a:`<p><b>(a)</b> $Q = Pt = 20\\times300 = 6000\\text{ J}$. $c = \\dfrac{Q}{m\\Delta\\theta} = \\dfrac{6000}{0.25\\times5.7} = 4.2\\times10^{3}\\text{ J kg}^{-1}\\text{ K}^{-1}$.</p>
        <p><b>(b)</b> While the water is colder than the room it <b>gains</b> heat from the surroundings; while warmer it <b>loses</b> heat. Starting the same amount below as it finishes above roughly cancels these, so the result is more accurate.</p>`,
        tip:'Convert minutes to seconds. Heat losses mean the measured $c$ is usually too <b>high</b> (some energy didn’t warm the water).' },
      { title:'A p–V cycle and the first law', marks:6, source:'In the style of Eduqas Component 1 (2023 Q4)',
        q:`<p>An ideal gas is taken round a cycle. A → B is isothermal: the gas expands from $1.0\\times10^{-3}\\text{ m}^3$ at $2.0\\times10^{5}\\text{ Pa}$ to $3.0\\times10^{-3}\\text{ m}^3$.</p>
        <ol type="a"><li>Calculate the pressure at B. [1]</li><li>The work done by the gas from A → B is $220\\text{ J}$. State the heat flow into the gas during A → B, with a reason. [2]</li>
        <li>Over the whole cycle the net work done <b>by</b> the gas is $90\\text{ J}$. Find the net heat flow over the cycle. [3]</li></ol>`,
        a:`<p><b>(a)</b> Isothermal: $pV$ constant. $p_B = \\dfrac{2.0\\times10^5\\times1.0\\times10^{-3}}{3.0\\times10^{-3}} = 6.7\\times10^{4}\\text{ Pa}$.</p>
        <p><b>(b)</b> Same temperature → no change in internal energy, $\\Delta U = 0$. First law $\\Delta U = Q - W$, so $Q = W = 220\\text{ J}$ <b>into</b> the gas.</p>
        <p><b>(c)</b> Back to the start → $\\Delta U = 0$ for the whole cycle. $Q = W = +90\\text{ J}$: a net $90\\text{ J}$ of heat flows <b>into</b> the gas (the area enclosed by the loop).</p>`,
        tip:'Eduqas uses $\\Delta U = Q - W$ with $W$ = work done <b>by</b> the gas. Round a full cycle, $\\Delta U = 0$ always.' },
{ title:'First law with negative values', marks:4, source:'In the style of Eduqas Component 1',
        q:`<p>A gas is compressed. 250 J of work is done on the gas, and at the same time it loses 400 J of heat to its surroundings.</p>
        <p>(a) Use $\\Delta U = Q - W$ to find the change in internal energy of the gas. [3]</p>
        <p>(b) State what happens to the temperature of the gas. [1]</p>`,
        a:`<p><b>(a)</b> In $\\Delta U = Q - W$: $Q$ is heat <b>supplied to</b> the gas, and $W$ is work done <b>by</b> the gas.</p>
        <p>Heat is lost, so $Q = -400\\text{ J}$. Work is done <i>on</i> the gas, so $W = -250\\text{ J}$.</p>
        <p>$\\Delta U = -400 - (-250) = -150\\text{ J}$. The internal energy falls by 150 J.</p>
        <p><b>(b)</b> For an ideal gas, internal energy is proportional to temperature, so the temperature <b>falls</b>.</p>`,
        tip:'Write down the sign of $Q$ and $W$ in words before substituting. Most errors come from forgetting that work done on the gas makes $W$ negative.' }
    ], // end examples
  });
})();
