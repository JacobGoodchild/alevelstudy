/* Physics · Component 1 · 1.6 Vibrations (SHM, damping, resonance) */
(function(){
  const W = 2*Math.PI/2;           // ω for a period of 2 (time units)
  const A = 1;
  // driven damped oscillator: amplitude vs driving frequency (natural ω0 = 1)
  const amp = b => w => 1/Math.sqrt(Math.pow(1-w*w,2)+Math.pow(b*w,2));
  Atlas.register('physics/vibrations', {
    intro:'Simple harmonic motion is defined by one equation: $a=-\\omega^2x$ — acceleration proportional to displacement and always pointing back to the middle. Its solution is a cosine. Differentiate to get velocity and acceleration; the energy sloshes between kinetic and potential. Real oscillators lose energy (damping) and can be driven (resonance).',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'def', col:2, row:1, cls:'core', t:'Definition: $a = -\\omega^2x$', x:'acceleration ∝ displacement, towards a fixed point' },
        { id:'x', col:1, row:2, cls:'soft', t:'$x = A\\cos(\\omega t+\\varepsilon)$', x:'the solution' },
        { id:'v', col:2, row:2, cls:'soft', t:'$v = -A\\omega\\sin(\\omega t+\\varepsilon)$', x:'max speed $A\\omega$ at the centre' },
        { id:'T', col:3, row:2, cls:'soft', t:'Period $T = 2\\pi/\\omega$', x:'spring: $2\\pi\\sqrt{m/k}$ · pendulum: $2\\pi\\sqrt{l/g}$' },
        { id:'E', col:1, row:3, t:'Energy', x:'KE ⇄ PE; total constant (undamped)' },
        { id:'damp', col:2, row:3, t:'Damping', x:'resistive forces shrink the amplitude' },
        { id:'res', col:3, row:3, t:'Forced oscillations', x:'resonance when driving $f$ = natural $f$' },
      ],
      links:[
        { from:'def', to:'x', label:'solved by' }, { from:'x', to:'v', label:'gradient', strong:true }, { from:'def', to:'T', label:'$\\omega$' },
        { from:'v', to:'E', label:'$\\tfrac12mv^2$' }, { from:'E', to:'damp', label:'energy lost' }, { from:'damp', to:'res', label:'broadens peak' },
      ],
      note:'The chain $x \\to v \\to a$ is “take the gradient” each time: cos → −sin → −cos. That’s why $a=-\\omega^2x$: the acceleration curve is the displacement curve flipped and scaled by $\\omega^2$.'
    },
    formulas:{ cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'Defining SHM', items:[
          { id:'a', tex:'a=-\\omega^2x', label:'', src:'booklet' },
          { id:'x', tex:'x=A\\cos(\\omega t+\\varepsilon)', label:'$\\varepsilon$ = phase constant', src:'booklet' } ]},
        { id:'g2', col:2, row:1, title:'Motion', items:[
          { id:'v', tex:'v=-A\\omega\\sin(\\omega t+\\varepsilon)', label:'', src:'booklet' },
          { id:'vmax', tex:'v_\\text{max}=A\\omega,\\quad a_\\text{max}=\\omega^2A', label:'at the centre / at the ends', src:'derived' } ]},
        { id:'g3', col:3, row:1, title:'Period', items:[
          { id:'T', tex:'T=\\frac{2\\pi}{\\omega}=\\frac1f', label:'', src:'booklet' },
          { id:'Ts', tex:'T=2\\pi\\sqrt{\\frac{m}{k}}', label:'mass on a spring', src:'booklet' },
          { id:'Tp', tex:'T=2\\pi\\sqrt{\\frac{l}{g}}', label:'simple pendulum (small swings)', src:'booklet' } ]},
        { id:'g4', col:2, row:2, title:'Energy (mass on spring)', items:[
          { id:'Et', tex:'E_\\text{total}=\\tfrac12kA^2=\\tfrac12m\\omega^2A^2', label:'constant if undamped', src:'derived' },
          { id:'Ep', tex:'E_p=\\tfrac12kx^2,\\quad E_k=\\tfrac12k(A^2-x^2)', label:'they always add to the total', src:'derived' } ]},
      ],
      links:[
        { from:'x', to:'v', label:'gradient', strong:true },
        { from:'v', to:'vmax', label:'' },
        { from:'a', to:'Ts', label:'$\\omega^2=k/m$' },
        { from:'vmax', to:'Et', label:'$\\tfrac12mv_\\text{max}^2$' },
      ]
    },
    graphs:[
      { title:'$x$, $v$ and $a$ against time ($\\varepsilon = 0$)', wide:true,
        plot:{ w:640, h:260, x:[0,4.2], y:[-2.6,2.6], xLabel:'$t$', yLabel:'',
          curves:[
            { f:t=>A*Math.cos(W*t), color:'acc', label:'$x=A\\cos\\omega t$', labelAt:4.05, labelY:1.25 },
            { f:t=>-A*W*Math.sin(W*t)*0.75, color:'pos', label:'$v$ (max $A\\omega$)', labelAt:1.62, labelY:2.55 },
            { f:t=>-A*W*W*Math.cos(W*t)*0.22, color:'neg', dash:true, label:'$a$ (max $\\omega^2A$)', labelAt:2.15, labelY:2.45 } ],
          ticks:{ x:[{v:1,label:'$T/2$'},{v:2,label:'$T$'},{v:3,label:'$3T/2$'},{v:4,label:'$2T$'}] } },
        cap:'Each curve is a quarter-cycle ahead of the one before. $v$ is zero at the ends ($x=\\pm A$) and biggest at the centre; $a$ is always opposite to $x$. (Vertical scales differ for each curve.)' },
      { title:'$a$ against $x$', plot:{ w:300, h:240, x:[-1.6,1.6], y:[-1.6,1.6], xLabel:'$x$', yLabel:'$a$',
          curves:[{ f:x=>-0.9*x, from:-1.2, to:1.2, color:'neg', label:'gradient $=-\\omega^2$', labelAt:0.35, labelY:0.6 }],
          ticks:{ x:[{v:-1.2,label:'$-A$'},{v:1.2,label:'$A$'}] } },
        cap:'A straight line through the origin with negative gradient, between $-A$ and $+A$ — the graphical test for SHM.' },
      { title:'Energy against displacement', plot:{ w:300, h:240, x:[-1.6,1.6], y:[0,1.35], xLabel:'$x$', yLabel:'$E$',
          curves:[{ f:x=>0.75*x*x/1.44*1.44, from:-1.2, to:1.2, color:'pos', label:'$E_p$', labelAt:1.25, labelY:1.1 },
                  { f:x=>0.75*(1.44-x*x), from:-1.2, to:1.2, color:'neg', label:'$E_k$', labelAt:0.2, labelY:1.18 },
                  { f:x=>1.08, from:-1.2, to:1.2, color:'ink', dash:true, label:'total', labelAt:-1.5, labelY:1.18 }],
          ticks:{ x:[{v:-1.2,label:'$-A$'},{v:1.2,label:'$A$'}] } },
        cap:'Two parabolas that always add up to the constant total. At the ends it’s all potential; at the centre it’s all kinetic.' },
      { title:'Damping', plot:{ w:300, h:240, x:[0,6], y:[-1.2,1.2], xLabel:'$t$', yLabel:'$x$',
          curves:[
            { f:t=>Math.exp(-0.25*t)*Math.cos(Math.PI*t), color:'acc', label:'light', labelAt:4.2, labelY:0.65 },
            { f:t=>(1+Math.PI*t)*Math.exp(-Math.PI*t), color:'pos', label:'critical', labelAt:0.62, labelY:0.62 },
            { f:t=>{ const r1=Math.PI*(-3+Math.sqrt(8)), r2=Math.PI*(-3-Math.sqrt(8)); return (r2*Math.exp(r1*t)-r1*Math.exp(r2*t))/(r2-r1); }, color:'neg', dash:true, label:'heavy', labelAt:3.2, labelY:0.38 } ] },
        cap:'Light: amplitude decays gradually, period barely changes. Critical: returns to zero in the shortest time with no overshoot (car suspension). Heavy: creeps back slowly.' },
      { title:'Resonance curves', plot:{ w:300, h:240, x:[0,2.2], y:[0,5.5], xLabel:'driving $f$', yLabel:'amplitude',
          curves:[ { f:amp(0.2), from:0.02, color:'pos', label:'light damping', labelAt:1.15, labelY:5.0 },
                   { f:amp(0.5), from:0.02, color:'acc', label:'more', labelAt:1.25, labelY:1.95 },
                   { f:amp(1.0), from:0.02, color:'neg', label:'heavy', labelAt:1.75, labelY:0.75 } ],
          vlines:[{x:1, label:'$f_0$'}] },
        cap:'Biggest amplitude when the driving frequency matches the natural frequency $f_0$. More damping → lower, broader peak (and it shifts slightly below $f_0$). Drawn from the driven damped oscillator equation.' },
    ],
    defs:[
      { term:'Simple harmonic motion', ref:'1.6 (a)', def:'Shm occurs when an object moves such that its acceleration is always directed toward a fixed point and is proportional to its distance from the fixed point ($a=-\\omega^2x$). Alternatively: motion where $x = A\\cos(\\omega t+\\varepsilon)$ with $A$, $\\omega$, $\\varepsilon$ constant.' },
      { term:'Period, $T$', ref:'1.6 (e)', def:'The time taken for one complete cycle.' },
      { term:'Amplitude, $A$', ref:'1.6 (e)', def:'The maximum value of the object’s displacement (from its equilibrium position).' },
      { term:'Phase', ref:'1.6 (e)', def:'The angle $(\\omega t+\\varepsilon)$ in $x = A\\cos(\\omega t+\\varepsilon)$. $\\varepsilon$ is the phase constant.', unit:'rad' },
      { term:'Frequency, $f$', ref:'1.6 (e)', def:'The number of oscillations per second.', unit:'Hz' },
      { term:'Free oscillations', ref:'1.6 (l)', def:'Occur when an oscillatory system (e.g. mass on a spring, pendulum) is displaced and released. Their frequency is the natural frequency.' },
      { term:'Damping', ref:'1.6 (l)', def:'The dying away, due to resistive forces, of the amplitude of free oscillations.' },
      { term:'Critical damping', ref:'1.6 (n)', def:'When the resistive forces are just large enough to prevent oscillations occurring at all when the system is displaced and released.' },
      { term:'Forced oscillations', ref:'1.6 (o)', def:'Occur when a sinusoidally varying ‘driving’ force is applied to an oscillatory system, causing it to oscillate with the frequency of the applied force.' },
      { term:'Resonance', ref:'1.6 (o)', def:'If, in forced vibrations, the frequency of the applied force equals the natural frequency of the system, the amplitude of the resulting oscillations is large.' },
    ],
    extras:[
      { title:'Resonance in practice and the practicals', html:`<div class="cards2">
        <div class="mini"><h3>Useful</h3><p>Tuning a radio circuit (an LC circuit resonates at the station’s frequency); musical instruments (the body resonates to amplify the string); MRI scanners (nuclei resonating in a magnetic field).</p></div>
        <div class="mini"><h3>Avoid</h3><p>Bridges and buildings driven by wind or footsteps — add damping.</p></div>
        <div class="mini"><h3>$g$ with a pendulum</h3><p>Time many swings, vary $l$, plot $T^2$ against $l$: gradient $=4\\pi^2/g$.</p></div>
        <div class="mini"><h3>Damping of a spring</h3><p>Mass on a spring with a card to add air resistance; record amplitude after each cycle and see how it decays.</p></div>
      </div>` }
    ],
    examples:[
{ title:'Simple pendulum energy', marks:7, source:'In the style of Eduqas Component 1 (2023 Q6)',
        q:`<p>A simple pendulum with a $0.15\\text{ kg}$ bob has a period of $1.6\\text{ s}$ and swings with an amplitude of $6.0\\text{ cm}$.</p>
        <ol type="a"><li>Show that its length is about $0.64\\text{ m}$. [2]</li><li>Calculate the bob’s maximum speed and maximum kinetic energy. [3]</li>
        <li>Explain why the tension in the string at the bottom of the swing is greater than the weight of the bob. [2]</li></ol>`,
        a:`<p><b>(a)</b> $T = 2\\pi\\sqrt{\\dfrac{l}{g}} \\Rightarrow l = \\dfrac{gT^2}{4\\pi^2} = \\dfrac{9.81(1.6)^2}{4\\pi^2} = 0.636\\text{ m}$ ✓</p>
        <p><b>(b)</b> $\\omega = \\dfrac{2\\pi}{T} = 3.93\\text{ rad s}^{-1}$. $v_{\\max} = A\\omega = 0.060\\times3.93 = 0.24\\text{ m s}^{-1}$. $E_k = \\tfrac12mv^2 = \\tfrac12(0.15)(0.236)^2 = 4.2\\times10^{-3}\\text{ J}$.</p>
        <p><b>(c)</b> At the bottom the bob is moving in a circle, so it needs a resultant force <b>upwards</b> (towards the pivot): $F_T - mg = \\dfrac{mv^2}{l}$, where $F_T$ is the tension. So $F_T$ must be bigger than $mg$.</p>`,
        tip:'Maximum speed is at the centre of the swing; use $v_{\\max} = A\\omega$ — no need for energy conservation.' },
      { title:'Investigating forced oscillations', marks:6, source:'QER style — Eduqas set this as a 6-mark extended response (2023 C1)',
        q:`<p>Describe how you would investigate forced oscillations of a mass on a spring, and describe what you would expect to find about the amplitude of the oscillations.</p>`,
        a:`<p><b>Method.</b> Hang the mass on a spring from a vibration generator driven by a signal generator. Find the natural frequency first by timing 10 free oscillations. Then set the driving frequency, wait for steady oscillations, and measure the amplitude with a ruler behind the mass (or a motion sensor). Repeat over a range of frequencies, taking smaller steps near the natural frequency. Repeat with damping (e.g. a card attached to the mass).</p>
        <p><b>Results.</b> The mass oscillates at the <b>driving</b> frequency. Amplitude is small at low and high frequency, and largest when the driving frequency equals the natural frequency — <b>resonance</b>. With more damping the peak is lower and broader, and shifts slightly to a lower frequency.</p>`,
        tip:'QER marks need both parts: a workable method (what you vary, what you measure, how) and what you expect (resonance peak, effect of damping). Sketching the amplitude–frequency curve helps.' },
      { title:'Mass on a spring', marks:3, source:'In the style of Eduqas Component 1',
        q:`<p>A $0.25\\text{ kg}$ mass hangs on a spring of stiffness $40\\text{ N m}^{-1}$. Calculate its period of oscillation. State what happens to the period if the amplitude is doubled.</p>`,
        a:`<p>$T = 2\\pi\\sqrt{\\dfrac{m}{k}} = 2\\pi\\sqrt{\\dfrac{0.25}{40}} = 0.50\\text{ s}$.</p><p>Doubling the amplitude makes no difference: SHM is <b>isochronous</b> (the period doesn’t depend on amplitude).</p>`,
        tip:'Period depends only on $m$ and $k$ (spring) or $l$ and $g$ (pendulum) — never on amplitude.' }
    ], // end examples
  });
})();
