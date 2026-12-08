/* Further Maths · Y431 Mechanics Minor · Work, energy and power */
(function(){
  Atlas.register('further-maths/work-energy-power', {
    intro:'Instead of tracking forces and accelerations moment by moment, track <b>energy</b>. Work is how forces put energy in or take it out. If only gravity does work, mechanical energy is conserved. If friction or resistance acts, the work–energy principle tells you how much is lost. Power is how fast work is done — and it sets a vehicle’s top speed.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'W', col:2, row:1, cls:'core', t:'Work done by a force', x:'$Fs\\cos\\theta$ · zero if ⟂ to motion' },
        { id:'ke', col:1, row:2, cls:'soft', t:'Kinetic energy', x:'$\\tfrac12mv^2$' },
        { id:'pe', col:3, row:2, cls:'soft', t:'Gravitational PE', x:'$mgh$ above a chosen zero level' },
        { id:'wep', col:1, row:3, cls:'core', t:'Work–energy principle', x:'total work by all external forces = gain in KE' },
        { id:'coe', col:3, row:3, cls:'core', t:'Conservation of energy', x:'only conservative forces (gravity) do work' },
        { id:'P', col:2, row:3, cls:'soft', t:'Power', x:'rate of doing work: $P = Fv$' },
        { id:'vmax', col:2, row:4, t:'Maximum speed', x:'driving force = resistance' },
      ],
      links:[
        { from:'W', to:'ke', label:'' }, { from:'W', to:'pe', label:'' }, { from:'ke', to:'wep', label:'' }, { from:'pe', to:'coe', label:'' },
        { from:'W', to:'P', label:'per second', strong:true }, { from:'P', to:'vmax', label:'' },
      ]
    },
    formulas:{ cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'Work and energy', items:[
          { id:'W', tex:'W=Fs\\cos\\theta', label:'$\\theta$ = angle between force and displacement', src:'memorise' },
          { id:'KE', tex:'\\text{KE}=\\tfrac12mv^2', label:'', src:'memorise' },
          { id:'GPE', tex:'\\text{GPE}=mgh', label:'', src:'memorise' } ]},
        { id:'g2', col:2, row:1, title:'Principles', items:[
          { id:'wep', tex:'\\sum W_\\text{ext}=\\tfrac12mv^2-\\tfrac12mu^2', label:'include weight’s work, or use GPE instead — not both', src:'memorise' },
          { id:'coe', tex:'\\text{KE}+\\text{GPE}=\\text{constant}', label:'when no dissipative forces do work', src:'memorise' } ]},
        { id:'g3', col:3, row:1, title:'Power', items:[
          { id:'Pd', tex:'P=\\frac{W}{t}', label:'average power', src:'memorise' },
          { id:'Fv', tex:'P=Fv', label:'power of a force = force × velocity component along it', src:'memorise' },
          { id:'vm', tex:'v_\\text{max}:\\ \\frac Pv=R', label:'driving force $D = P/v$ balances resistance', src:'derived' } ]},
      ],
      links:[ { from:'KE', to:'wep', label:'' }, { from:'GPE', to:'coe', label:'' }, { from:'Pd', to:'Fv', label:'$W = Fs$, $s/t = v$' }, { from:'Fv', to:'vm', label:'' } ],
      note:'“Power developed by a car” in an exam means the power of the <b>driving force</b> — the useful power — not the engine’s total output.'
    },
    graphs:[
      { title:'Top speed: driving force against resistance', plot:{ w:340, h:240, x:[0,50], y:[0,3000], xLabel:'$v$ / m s⁻¹', yLabel:'force / N',
          curves:[ { f:v=>30000/v, from:9, to:50, color:'acc', label:'$D = \\dfrac{30\\,000}{v}$', labelAt:15, labelY:2550 },
                   { f:v=>400+0.6*v*v, from:0, to:50, color:'neg', label:'resistance $400 + 0.6v^2$', labelAt:30, labelY:1900 } ],
          points:[{x:30.9,y:30000/30.9,label:'$v_\\text{max}\\approx 31$',dx:4,dy:-480}],
          ticks:{ x:[10,20,30,40].map(v=>({v,label:String(v)})), y:[1000,2000].map(v=>({v,label:String(v)})) } },
        cap:'A car with 30 kW driving power. Below the crossing $D$ > resistance so it speeds up; at the crossing it can go no faster. Solve $30000/v = 400 + 0.6v^2$: $v \\approx 30.9$ m s⁻¹.' },
    ],
    defs:[
      { term:'Work–energy principle', def:'The total work done by all the external forces acting on a body is equal to the increase in the kinetic energy of the body.' },
      { term:'Conservative force', def:'A force (such as gravity) for which the work done depends only on the start and end positions, so the energy can be recovered as potential energy.' },
      { term:'Dissipative force', def:'A force (such as friction or air resistance) whose work turns mechanical energy into other forms (heat, sound) that can’t be recovered.' },
      { term:'Power', def:'The rate at which a force does work. Power = (force) × (component of velocity in the direction of the force).', unit:'W' },
    ],
    defsHint:'From the spec’s notes.',
    examples:[
{ title:'Car at full power', marks:6, source:'In the style of OCR MEI Further Maths Y431 Mechanics Minor',
        q:`<p>A car of mass 1200 kg has a maximum power of 30 kW. Resistance to motion is a constant 600 N on a level road. (a) Find the acceleration at 15 m s⁻¹ when working at full power. [3] (b) Find the car’s maximum speed. [2] (c) Suggest one way to improve the model. [1]</p>`,
        a:`<p><b>(a)</b> Driving force $D = \\dfrac{P}{v} = \\dfrac{30\\,000}{15} = 2000\\text{ N}$. $2000 - 600 = 1200a \\Rightarrow a = 1.17\\text{ m s}^{-2}$.</p>
        <p><b>(b)</b> At max speed $a = 0$, so $D = 600$: $v = \\dfrac{30\\,000}{600} = 50\\text{ m s}^{-1}$.</p>
        <p><b>(c)</b> Let resistance increase with speed (e.g. proportional to $v^2$).</p>`,
        tip:'$P = Fv$ links power to the driving force — the key step in nearly every power question.' },
      { title:'Work–energy with friction', marks:5, source:'In the style of OCR MEI Further Maths Y431 Mechanics Minor',
        q:`<p>A 4 kg box is projected at 6 m s⁻¹ up a rough slope at $20^\\circ$ to the horizontal ($\\mu = 0.25$). Use the work–energy principle to find how far up the slope it travels. Take $g = 9.8$.</p>`,
        a:`<p>Friction $= 0.25\\times4g\\cos20^\\circ = 9.21\\text{ N}$. Over distance $d$: KE lost = GPE gained + work against friction.</p>
        <p>$\\tfrac12(4)(36) = 4g\\,d\\sin20^\\circ + 9.21d \\Rightarrow 72 = (13.41 + 9.21)d \\Rightarrow d = 3.18\\text{ m}$.</p>`,
        tip:'Write the energy equation in words first, then substitute. Friction work = friction × distance.' },
{ title:'Power up a hill', marks:5, source:'In the style of OCR MEI Further Maths Y431 Mechanics Minor',
        q:`<p>A car of mass 1200 kg drives up a slope inclined at $\\alpha$ to the horizontal, where $\\sin\\alpha = \\tfrac1{20}$, at a constant 15 m s$^{-1}$. Resistance to motion is a constant 400 N. ($g = 9.8$)</p>
        <p>(a) Find the power of the engine. [3]</p>
        <p>(b) With the same power and resistance, find the greatest constant speed on level ground. [2]</p>`,
        a:`<p><b>(a)</b> Constant speed, so driving force = resistance + weight component down the slope:</p>
        <p>$D = 400 + 1200(9.8)\\left(\\tfrac1{20}\\right) = 400 + 588 = 988\\text{ N}$.</p>
        <p>$P = Dv = 988 \\times 15 = 14\\,820\\text{ W} \\approx 14.8\\text{ kW}$.</p>
        <p><b>(b)</b> On level ground, at top speed $D = 400$ N: $v = \\dfrac{14\\,820}{400} = 37.1\\text{ m s}^{-1}$.</p>`,
        tip:'Power = driving force × speed. "Greatest constant speed" means no acceleration, so the driving force just balances the resistance.' },
{ title:'Power of a pump', marks:4, source:'In the style of OCR MEI Further Maths Y431 Mechanics Minor',
        q:`<p>A pump lifts 50 kg of water each minute from a well 12 m deep and delivers it at the surface with speed 4 m s⁻¹. Take $g = 9.8$. Find the useful power of the pump.</p>`,
        a:`<p>Energy given to each minute’s water:</p>
        <p>GPE gained $= mgh = 50 \\times 9.8 \\times 12 = 5880\\text{ J}$.</p>
        <p>KE gained $= \\tfrac12mv^2 = \\tfrac12 \\times 50 \\times 4^2 = 400\\text{ J}$.</p>
        <p>Power $= \\dfrac{5880 + 400}{60} = 105\\text{ W}$ (3 s.f.).</p>`,
        tip:'Power is energy per second: find the total energy for the stated time, then divide by that time in seconds. Do not forget the kinetic energy.' }
    ], // end examples
  });
})();
