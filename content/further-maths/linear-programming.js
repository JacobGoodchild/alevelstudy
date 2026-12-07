/* Further Maths · Y433 Modelling with Algorithms · Linear programming */
(function(){
  const vtx = [[0,0],[3,0],[3,1],[1.5,2.5],[0,3]];
  Atlas.register('further-maths/linear-programming', {
    intro:'An LP problem: choose some numbers to make something as big (or small) as possible, subject to straight-line limits. In 2-D you can <b>see</b> it — the best answer is always at a corner of the feasible region. The <b>simplex method</b> is the algebra version: hop from corner to corner, improving every time. For real-sized problems you set it up and let software run it.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'form', col:2, row:1, cls:'core', t:'Formulate', x:'variables · objective · constraints' },
        { id:'std', col:1, row:2, cls:'soft', t:'Standard form', x:'maximise; constraints “≤ constant”; variables ≥ 0' },
        { id:'graph', col:2, row:2, cls:'soft', t:'Graphical (2-D)', x:'feasible region · objective line · optimum at a vertex' },
        { id:'int', col:3, row:2, t:'Integer LP', x:'check lattice points near the LP optimum' },
        { id:'aug', col:1, row:3, cls:'soft', t:'Augmented form', x:'add slack variables to make equalities' },
        { id:'simp', col:2, row:3, cls:'core', t:'Simplex', x:'pivot until no negative in the objective row' },
        { id:'two', col:3, row:3, t:'Two-stage simplex', x:'for “≥” constraints' },
        { id:'sw', col:2, row:4, t:'Software', x:'set up the LP; interpret the output' },
      ],
      links:[
        { from:'form', to:'std', label:'' }, { from:'form', to:'graph', label:'' }, { from:'graph', to:'int', label:'' },
        { from:'std', to:'aug', label:'+ slacks' }, { from:'aug', to:'simp', label:'', strong:true }, { from:'simp', to:'two', label:'' }, { from:'simp', to:'sw', label:'' },
      ]
    },
    formulas:{ cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'Example LP', items:[
          { id:'obj', tex:'\\text{Maximise } P=3x+2y', label:'objective function', src:'memorise' },
          { id:'con', tex:'x+y\\le4,\\ \\ x+3y\\le9,\\ \\ x\\le3,\\ \\ x,y\\ge0', label:'constraints', src:'memorise' } ]},
        { id:'g2', col:2, row:1, title:'Augmented form', items:[
          { id:'aug', tex:'x+y+s_1=4,\\ \\ x+3y+s_2=9,\\ \\ x+s_3=3', label:'slacks $s_i \\ge 0$ = unused amount of each resource', src:'memorise' },
          { id:'prow', tex:'P-3x-2y=0', label:'objective row of the tableau', src:'derived' } ]},
        { id:'g3', col:3, row:1, title:'Simplex rules', items:[
          { id:'col', tex:'\\text{pivot column: most negative in } P \\text{ row}', label:'(any negative works)', src:'memorise', display:false },
          { id:'row', tex:'\\text{pivot row: smallest } \\frac{\\text{RHS}}{\\text{positive entry}}', label:'ratio test — keeps everything feasible', src:'memorise', display:false },
          { id:'stop', tex:'\\text{stop when no negatives in } P \\text{ row}', label:'read off basic variables', src:'memorise', display:false } ]},
      ],
      links:[ { from:'con', to:'aug', label:'+ slacks', strong:true }, { from:'prow', to:'col', label:'' } ],
      note:'<b>Reformulating:</b> minimise $C$ ⇔ maximise $-C$. An equality $x = 4$ becomes $x \\le 4$ and $x \\ge 4$. A “≥” constraint needs a surplus variable and the two-stage method.'
    },
    graphs:[
      { title:'Feasible region and objective', plot:{ w:340, h:300, x:[-0.3,5], y:[-0.3,4.3], xLabel:'$x$', yLabel:'$y$', origin:'$O$',
          shades:[{ f:x=> x<=1.5 ? (9-x)/3 : 4-x, from:0, to:3, color:'acc', opacity:0.2 }],
          curves:[ { f:x=>4-x, from:0, to:4.3, color:'ink', width:1.4, label:'$x+y=4$', labelAt:4.0, labelY:0.55 },
                   { f:x=>(9-x)/3, from:0, to:5, color:'ink', width:1.4, label:'$x+3y=9$', labelAt:4.4, labelY:1.95 },
                   { f:x=>(11-3*x)/2, from:2.1, to:3.6, color:'neg', dash:true, width:2, label:'$P = 11$', labelAt:3.7, labelY:0.05 } ],
          vlines:[{x:3,color:'ink',label:'$x=3$'}],
          points: vtx.map(([x,y])=>({x,y,r:3.5,color: (x===3&&y===1)?'neg':'ink'})).concat([{x:3,y:1,r:0,label:'$(3,1)$',dx:0.45,dy:0.12}]) },
        cap:'Vertices: $O$ → 0, (3, 0) → 9, <b>(3, 1) → 11</b>, (1.5, 2.5) → 9.5, (0, 3) → 6. Slide the objective line outwards; the last vertex it touches is optimal.' },
      { kind:'html', html:`<div class="mini"><h3>Simplex for the same LP</h3><div class="tablewrap"><table class="t">
        <tr><th></th><th>$P$</th><th>$x$</th><th>$y$</th><th>$s_1$</th><th>$s_2$</th><th>$s_3$</th><th>RHS</th></tr>
        <tr><td colspan="8"><i>Initial — pivot on $x$ column, row 3 (ratios 4, 9, <b>3</b>)</i></td></tr>
        <tr><td>P</td><td>1</td><td>−3</td><td>−2</td><td>0</td><td>0</td><td>0</td><td>0</td></tr>
        <tr><td>1</td><td>0</td><td>1</td><td>1</td><td>1</td><td>0</td><td>0</td><td>4</td></tr>
        <tr><td>2</td><td>0</td><td>1</td><td>3</td><td>0</td><td>1</td><td>0</td><td>9</td></tr>
        <tr><td>3</td><td>0</td><td><b>1</b></td><td>0</td><td>0</td><td>0</td><td>1</td><td>3</td></tr>
        <tr><td colspan="8"><i>After pivot 1 — at (3, 0), P = 9; pivot on $y$ column, row 1 (ratios <b>1</b>, 2)</i></td></tr>
        <tr><td>P</td><td>1</td><td>0</td><td>−2</td><td>0</td><td>0</td><td>3</td><td>9</td></tr>
        <tr><td>1</td><td>0</td><td>0</td><td><b>1</b></td><td>1</td><td>0</td><td>−1</td><td>1</td></tr>
        <tr><td>2</td><td>0</td><td>0</td><td>3</td><td>0</td><td>1</td><td>−1</td><td>6</td></tr>
        <tr><td>3</td><td>0</td><td>1</td><td>0</td><td>0</td><td>0</td><td>1</td><td>3</td></tr>
        <tr><td colspan="8"><i>After pivot 2 — no negatives in P row: optimal</i></td></tr>
        <tr><td>P</td><td>1</td><td>0</td><td>0</td><td>2</td><td>0</td><td>1</td><td>11</td></tr>
        <tr><td>1</td><td>0</td><td>0</td><td>1</td><td>1</td><td>0</td><td>−1</td><td>1</td></tr>
        <tr><td>2</td><td>0</td><td>0</td><td>0</td><td>−3</td><td>1</td><td>2</td><td>3</td></tr>
        <tr><td>3</td><td>0</td><td>1</td><td>0</td><td>0</td><td>0</td><td>1</td><td>3</td></tr></table></div>
        <p class="note">Read off: $x = 3$, $y = 1$, $s_2 = 3$ (3 units of the second resource unused), $s_1 = s_3 = 0$, $P = 11$. Each tableau is a vertex: $O$ → (3, 0) → (3, 1).</p></div>` }
    ],
    defs:[
      { term:'Standard form', def:'A linear function to be maximised, constraints of the form ‘… ≤ constant’, and non-negative, continuous variables.' },
      { term:'Augmented (slack) form', def:'As standard form, but using non-negative slack variables to convert the inequalities to equalities.' },
      { term:'Feasible region', def:'The set of points satisfying all the constraints.' },
      { term:'Basic / non-basic variables', def:'In a tableau, basic variables have a column with a single 1 and 0s elsewhere and take the RHS values; non-basic variables are set to zero.' },
    ],
    defsHint:'From the spec’s notes.',
    examples:[
{ title:'Graphical LP', marks:5, source:'In the style of OCR MEI Further Maths Y433',
        q:`<p>Maximise $P = 2x + 3y$ subject to $x + y \\le 4$, $x + 3y \\le 6$, $x, y \\ge 0$.</p>`,
        a:`<p>Vertices of the feasible region: $(0, 0)$, $(4, 0)$, $(0, 2)$ and the intersection of $x + y = 4$ with $x + 3y = 6$: $2y = 2 \\Rightarrow (3, 1)$.</p>
        <p>$P$: 0, 8, 6, 9. Maximum $P = 9$ at $(3, 1)$.</p>`,
        tip:'Test every vertex, or slide an objective line $2x + 3y = c$ across the region.' },
      { title:'Simplex tableau', marks:6, source:'In the style of OCR MEI Further Maths Y433',
        q:`<p>Set up the initial simplex tableau for the same problem and carry out one iteration, choosing the pivot from the $y$ column.</p>`,
        a:`<p>Slacks $s_1, s_2$: $x + y + s_1 = 4$, $x + 3y + s_2 = 6$, $P - 2x - 3y = 0$.</p>
        <div class="tablewrap"><table class="t"><tr><th>P</th><th>x</th><th>y</th><th>s₁</th><th>s₂</th><th>RHS</th></tr>
        <tr><td>1</td><td>−2</td><td>−3</td><td>0</td><td>0</td><td>0</td></tr><tr><td>0</td><td>1</td><td>1</td><td>1</td><td>0</td><td>4</td></tr><tr><td>0</td><td>1</td><td>3</td><td>0</td><td>1</td><td>6</td></tr></table></div>
        <p>Ratios: $4/1 = 4$, $6/3 = 2$ → pivot on the 3 (row 3). New row 3 $= \\tfrac13$ old: $(0, \\tfrac13, 1, 0, \\tfrac13, 2)$. Row 2 $-$ new row 3: $(0, \\tfrac23, 0, 1, -\\tfrac13, 2)$. Row 1 $+ 3\\times$new row 3: $(1, -1, 0, 0, 1, 6)$.</p>
        <p>Now $P = 6$ at $(0, 2)$. The $-1$ in the $x$ column shows $P$ can still increase — a second iteration reaches $P = 9$.</p>`,
        tip:'Pivot row = smallest non-negative ratio. Stop when the objective row has no negative entries.' },
{ title:'Formulating a linear programme', marks:5, source:'In the style of OCR MEI Further Maths Y433',
        q:`<p>A bakery makes $x$ trays of bread and $y$ trays of rolls each day. A tray of bread needs 3 kg of flour and 20 minutes of oven time; a tray of rolls needs 2 kg of flour and 30 minutes of oven time. There are 60 kg of flour and 10 hours of oven time each day. At least as many trays of bread as rolls must be made. Profit is £12 per tray of bread and £15 per tray of rolls. Formulate this as a linear programming problem.</p>`,
        a:`<p>Variables: $x$ = trays of bread, $y$ = trays of rolls, each day.</p>
        <p>Maximise $P = 12x + 15y$</p>
        <p>subject to:</p>
        <ul><li>flour: $3x + 2y \\le 60$</li>
        <li>oven time (in minutes): $20x + 30y \\le 600$, i.e. $2x + 3y \\le 60$</li>
        <li>bread at least rolls: $x \\ge y$</li>
        <li>$x \\ge 0$, $y \\ge 0$.</li></ul>`,
        tip:'Define the variables in words, make the units match (10 hours = 600 minutes), and remember the non-negativity constraints.' }
    ], // end examples
  });
})();
