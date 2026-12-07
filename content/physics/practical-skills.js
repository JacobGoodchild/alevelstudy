/* Physics · Practical skills and uncertainties (runs through all components) */
(function(){
  // Example data with error bars: y = 2x + 1 roughly
  const pts = [[1,3.2],[2,4.8],[3,7.3],[4,8.9],[5,11.2],[6,12.8]];
  Atlas.register('physics/practical-skills', {
    intro:'Every measurement has an <b>uncertainty</b> — a range the true value probably lies in. The skills here: estimate it, carry it through a calculation, show it on a graph, and turn a curved relationship into a straight line so you can read off a gradient. These are tested in written papers as well as the practical endorsement.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'meas', col:1, row:1, cls:'core', t:'Taking a reading', x:'resolution of the instrument · repeat and average' },
        { id:'abs', col:1, row:2, cls:'soft', t:'Absolute uncertainty', x:'± half the range of repeats (or the resolution)' },
        { id:'pc', col:2, row:2, cls:'soft', t:'Percentage uncertainty', x:'$\\dfrac{\\text{abs}}{\\text{value}}\\times100\\%$' },
        { id:'comb', col:2, row:3, cls:'core', t:'Combining', x:'add/subtract: add absolutes · multiply/divide: add % · power: × %' },
        { id:'graph', col:3, row:1, cls:'core', t:'Graphs', x:'linearise → straight line $y = mx + c$' },
        { id:'bars', col:3, row:2, t:'Error bars', x:'steepest and least steep lines through all bars' },
        { id:'grad', col:3, row:3, t:'Uncertainty in gradient', x:'half the difference of max and min gradients' },
        { id:'err', col:1, row:3, t:'Errors', x:'random (scatter) vs systematic (shift, e.g. zero error)' },
      ],
      links:[
        { from:'meas', to:'abs', label:'' }, { from:'abs', to:'pc', label:'$\\div$ value' }, { from:'pc', to:'comb', label:'', strong:true },
        { from:'abs', to:'comb', label:'' }, { from:'graph', to:'bars', label:'' }, { from:'bars', to:'grad', label:'' }, { from:'meas', to:'err', label:'', bend:-30 },
      ]
    },
    formulas:{ cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'One quantity', items:[
          { id:'mean', tex:'\\Delta\\bar x=\\tfrac12(x_\\text{max}-x_\\text{min})', label:'uncertainty in a mean = half the range of the repeats', src:'memorise' },
          { id:'pc', tex:'p_x=\\frac{\\Delta x}{x}\\times100\\%', label:'percentage uncertainty', src:'memorise' } ]},
        { id:'g2', col:2, row:1, title:'Combining', items:[
          { id:'add', tex:'y=a\\pm b:\\quad \\Delta y=\\Delta a+\\Delta b', label:'add the absolute uncertainties (even when subtracting)', src:'memorise' },
          { id:'mul', tex:'y=ab\\ \\text{or}\\ \\tfrac ab:\\quad p_y=p_a+p_b', label:'add the percentage uncertainties', src:'memorise' },
          { id:'pow', tex:'y=a^n:\\quad p_y=n\\,p_a', label:'e.g. $r^2$ doubles the % uncertainty in $r$', src:'memorise' } ]},
        { id:'g3', col:3, row:1, title:'Linearising', items:[
          { id:'pw', tex:'y=kx^n\\Rightarrow \\ln y=n\\ln x+\\ln k', label:'plot $\\ln y$ vs $\\ln x$: gradient $n$', src:'derived' },
          { id:'ex', tex:'y=Ae^{-kx}\\Rightarrow \\ln y=-kx+\\ln A', label:'plot $\\ln y$ vs $x$: gradient $-k$', src:'derived' } ]},
      ],
      links:[ { from:'pc', to:'mul', label:'', bend:-20 } ],
      note:'<b>Example:</b> $g = 4\\pi^2l/T^2$ with $l$ ± 1% and $T$ ± 2%: $p_g = 1\\% + 2\\times2\\% = 5\\%$. The data booklet’s log rules ($\\log ab = \\log a + \\log b$, $\\log x^n = n\\log x$) are what make the linearising work.'
    },
    graphs:[
      { title:'Error bars and worst-acceptable lines', wide:true, plot:{ w:640, h:280, x:[0,7], y:[0,15], xLabel:'$x$', yLabel:'$y$',
          curves:[ { f:x=>1.97*x+1.15, from:0.4, to:6.6, color:'acc', width:2, label:'best fit', labelAt:2.6, labelY:3.4 },
                   { f:x=>2.18*x+0.35, from:0.4, to:6.6, color:'pos', dash:true, label:'steepest', labelAt:5.2, labelY:13.5 },
                   { f:x=>1.68*x+2.13, from:0.4, to:6.6, color:'neg', dash:true, label:'least steep', labelAt:6.4, labelY:10.4 } ],
          segs: pts.map(([x,y])=>({x1:x,y1:y-0.7,x2:x,y2:y+0.7,color:'ink',width:1.4})),
          points: pts.map(([x,y])=>({x,y,r:3,color:'ink'})),
          ticks:{ x:[1,2,3,4,5,6].map(v=>({v})), y:[5,10].map(v=>({v})) } },
        cap:'Draw the steepest and least steep lines that still pass through <b>every</b> error bar. Uncertainty in gradient $\\approx \\tfrac12(m_\\text{max}-m_\\text{min})$; here $\\tfrac12(2.18-1.68) = 0.25$, so $m = 1.97 \\pm 0.25$.' },
    ],
    defs:[
      { term:'Resolution', def:'The smallest change in the quantity being measured that gives a perceptible change in the reading of the instrument.' },
      { term:'Accurate', def:'A measurement result is accurate if it is close to the true value.' },
      { term:'Precise', def:'Measurements are precise if repeated readings are close to each other (little spread). Precise results need not be accurate.' },
      { term:'Random error', def:'An error that makes readings scatter unpredictably either side of the true value. Reduced by repeating and averaging.' },
      { term:'Systematic error', def:'An error that shifts every reading by the same amount or in the same direction (e.g. a zero error). Not reduced by repeating; spotted as a non-zero intercept where zero is expected.' },
      { term:'Uncertainty', def:'The interval within which the true value can be expected to lie, e.g. $l = 0.452 \\pm 0.002$ m.' },
    ],
    defsHint:'These aren’t in the Eduqas definitions list. The wording follows the school-science standard (the ASE guide The Language of Measurement), which UK exam boards use. ' + Atlas.CHECK('I could not open the ASE guide itself to compare word for word; the meanings match the international measurement vocabulary (VIM).'),
    extras:[
      { title:'Habits that pick up marks', html:`<div class="cards2">
        <div class="mini"><h3>Significant figures</h3><p>Give a final answer to the same number of s.f. as the least precise data (usually 2 or 3). Uncertainties: 1 s.f. (sometimes 2), and match the decimal places of the value.</p></div>
        <div class="mini"><h3>Improve accuracy</h3><p>Time many oscillations and divide; use a fiducial marker; measure large distances to cut % uncertainty; check for zero errors.</p></div>
        <div class="mini"><h3>Tables</h3><p>Column headings with quantity / unit, e.g. $l$ / m. Same number of d.p. down a column, matching the instrument’s resolution.</p></div>
        <div class="mini"><h3>Graph checklist</h3><p>Points cover at least half the grid each way; label axes with units; plot to ± half a small square; best-fit line with points scattered either side; big triangle for the gradient.</p></div>
      </div>` }
    ],
    examples:[
{ title:'g from a pendulum, with uncertainty', marks:5, source:'In the style of Eduqas practical questions',
        q:`<p>A pendulum of length $(0.800\\pm0.002)\\text{ m}$ takes $(35.8\\pm0.2)\\text{ s}$ for 20 oscillations. Calculate $g$ and its absolute uncertainty, to a suitable number of significant figures.</p>`,
        a:`<p>$T = \\dfrac{35.8}{20} = 1.79\\text{ s}$. $g = \\dfrac{4\\pi^2l}{T^2} = \\dfrac{4\\pi^2(0.800)}{1.79^2} = 9.857\\text{ m s}^{-2}$.</p>
        <p>% uncertainty in $l$: $\\dfrac{0.002}{0.800} = 0.25\\%$. In $T$: $\\dfrac{0.2}{35.8} = 0.56\\%$ (timing 20 swings divides the timing uncertainty by 20, but the <b>percentage</b> is the same as for the total). $T$ is squared, so double it: $1.12\\%$.</p>
        <p>Total $= 0.25 + 1.12 = 1.4\\%$. $1.4\\%$ of $9.857 = 0.13$. So $g = (9.9\\pm0.1)\\text{ m s}^{-2}$.</p>`,
        tip:'Powers multiply the percentage uncertainty (squared → ×2). Round the uncertainty to 1 s.f., then round the value to match.' },
      { title:'Systematic or random?', marks:3, source:'In the style of Eduqas practical questions',
        q:`<p>A student measures the diameter of a wire with a micrometer that reads $0.02\\text{ mm}$ when fully closed. (a) What type of error is this, and how should it be dealt with? (b) Why should the diameter be measured at several places along the wire?</p>`,
        a:`<p><b>(a)</b> A <b>systematic</b> (zero) error: every reading is $0.02\\text{ mm}$ too big. Subtract $0.02\\text{ mm}$ from every reading. Repeating does <b>not</b> remove it.</p>
        <p><b>(b)</b> The wire may not be perfectly uniform or circular. Taking readings at several places and directions and averaging reduces the effect of these <b>random</b> variations.</p>`,
        tip:'Repeats and averages reduce random errors; only better technique or correction removes systematic ones.' },
{ title:'Uncertainty in a density', marks:5, source:'In the style of Eduqas Component 3 (practical analysis)',
        q:`<p>A student measures a metal cylinder: diameter $d = 12.0 \\pm 0.1$ mm, height $h = 50.0 \\pm 0.5$ mm, mass $m = 48.0 \\pm 0.2$ g. Calculate the density and its absolute uncertainty.</p>`,
        a:`<p>Volume $= \\pi\\left(\\tfrac d2\\right)^2h = \\pi(0.600)^2(5.00) = 5.655\\text{ cm}^3$, so $\\rho = \\dfrac{48.0}{5.655} = 8.49\\text{ g cm}^{-3} = 8490\\text{ kg m}^{-3}$.</p>
        <p>Percentage uncertainties: $d$: $\\tfrac{0.1}{12.0} = 0.83\\%$, which is <b>doubled</b> because $d$ is squared: 1.7%. $h$: 1.0%. $m$: 0.42%.</p>
        <p>Total $= 1.7 + 1.0 + 0.4 = 3.1\\%$. Absolute uncertainty $= 0.031 \\times 8490 \\approx 260\\text{ kg m}^{-3}$.</p>
        <p>$\\rho = (8.5 \\pm 0.3) \\times 10^3\\text{ kg m}^{-3}$.</p>`,
        tip:'Multiplying or dividing: add percentage uncertainties. A power: multiply its percentage uncertainty by the power. Give the uncertainty to 1 or 2 s.f., then round the value to match.' }
    ], // end examples
  });
})();
