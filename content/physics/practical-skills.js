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
      { term:'Resolution', def:'The smallest change in the quantity being measured that gives a change in the reading of the instrument.' },
      { term:'Accurate', def:'A measurement result is accurate if it is close to the true value.' },
      { term:'Precise', def:'Measurements are precise if repeated readings are close to each other (little spread). Precise results need not be accurate.' },
      { term:'Random error', def:'An error that makes readings scatter unpredictably either side of the true value. Reduced by repeating and averaging.' },
      { term:'Systematic error', def:'An error that shifts every reading by the same amount or in the same direction (e.g. a zero error). Not reduced by repeating; spotted as a non-zero intercept where zero is expected.' },
      { term:'Uncertainty', def:'The interval within which the true value can be expected to lie, e.g. $l = 0.452 \\pm 0.002$ m.' },
    ],
    defsHint:'These aren’t in the Eduqas glossary; wording follows the standard school-science vocabulary. ' + Atlas.CHECK('Check against the wording your teacher uses'),
    extras:[
      { title:'Habits that pick up marks', html:`<div class="cards2">
        <div class="mini"><h3>Significant figures</h3><p>Give a final answer to the same number of s.f. as the least precise data (usually 2 or 3). Uncertainties: 1 s.f. (sometimes 2), and match the decimal places of the value.</p></div>
        <div class="mini"><h3>Improve accuracy</h3><p>Time many oscillations and divide; use a fiducial marker; measure large distances to cut % uncertainty; check for zero errors.</p></div>
        <div class="mini"><h3>Tables</h3><p>Column headings with quantity / unit, e.g. $l$ / m. Same number of d.p. down a column, matching the instrument’s resolution.</p></div>
        <div class="mini"><h3>Graph checklist</h3><p>Points cover at least half the grid each way; label axes with units; plot to ± half a small square; best-fit line with points scattered either side; big triangle for the gradient.</p></div>
      </div>` }
    ]
  });
})();
