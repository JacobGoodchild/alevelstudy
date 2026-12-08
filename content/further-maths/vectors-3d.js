/* Further Maths · Y420 Core Pure · Vectors and 3-D space */
(function(){
  Atlas.register('further-maths/vectors-3d', {
    intro:'Two tools do almost everything. The <b>scalar product</b> tests angles (zero means perpendicular). The <b>vector product</b> gives a vector perpendicular to two others — exactly what you need for a plane’s normal. Lines are “a point plus a direction”; planes are “all points whose position dotted with the normal gives the same number”.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'dot', col:1, row:1, cls:'core', t:'Scalar product', x:'$\\mathbf a\\cdot\\mathbf b = |\\mathbf a||\\mathbf b|\\cos\\theta$ · zero ⇔ perpendicular' },
        { id:'cross', col:3, row:1, cls:'core', t:'Vector product', x:'$\\mathbf a\\times\\mathbf b$ is ⟂ to both · size $|\\mathbf a||\\mathbf b|\\sin\\theta$' },
        { id:'line', col:1, row:2, cls:'soft', t:'Lines', x:'$\\mathbf r = \\mathbf a + \\lambda\\mathbf d$' },
        { id:'plane', col:2, row:2, cls:'soft', t:'Planes', x:'$\\mathbf r\\cdot\\mathbf n = \\mathbf a\\cdot\\mathbf n$ · $n_1x + n_2y + n_3z + d = 0$' },
        { id:'ang', col:1, row:3, t:'Angles', x:'line–line, line–plane, plane–plane' },
        { id:'int', col:2, row:3, t:'Intersections', x:'line meets plane · 3 planes via matrices' },
        { id:'dist', col:3, row:3, t:'Distances', x:'point–plane · point–line · skew lines' },
      ],
      links:[
        { from:'dot', to:'line', label:'' }, { from:'dot', to:'plane', label:'normal', strong:true }, { from:'cross', to:'plane', label:'gives $\\mathbf n$' },
        { from:'line', to:'ang', label:'' }, { from:'plane', to:'int', label:'' }, { from:'cross', to:'dist', label:'' },
      ]
    },
    formulas:{ cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'Products', items:[
          { id:'dot', tex:'\\mathbf a\\cdot\\mathbf b=a_1b_1+a_2b_2+a_3b_3=|\\mathbf a||\\mathbf b|\\cos\\theta', label:'', src:'memorise' },
          { id:'cr', tex:'\\mathbf a\\times\\mathbf b=\\begin{pmatrix}a_2b_3-a_3b_2\\\\a_3b_1-a_1b_3\\\\a_1b_2-a_2b_1\\end{pmatrix}', label:'$= |\\mathbf a||\\mathbf b|\\sin\\theta\\,\\hat{\\mathbf n}$', src:'booklet' } ]},
        { id:'g2', col:2, row:1, title:'Equations', items:[
          { id:'ln', tex:'\\frac{x-a_1}{d_1}=\\frac{y-a_2}{d_2}=\\frac{z-a_3}{d_3}', label:'Cartesian line (= $\\lambda$)', src:'booklet' },
          { id:'pl', tex:'n_1x+n_2y+n_3z+d=0', label:'Cartesian plane, normal $(n_1, n_2, n_3)$', src:'booklet' },
          { id:'pv', tex:'(\\mathbf r-\\mathbf a)\\cdot\\mathbf n=0', label:'vector form of a plane', src:'memorise' } ]},
        { id:'g3', col:3, row:1, title:'Distances', items:[
          { id:'pp', tex:'\\frac{|n_1x_1+n_2y_1+n_3z_1+d|}{\\sqrt{n_1^2+n_2^2+n_3^2}}', label:'point $(x_1,y_1,z_1)$ to plane', src:'booklet' },
          { id:'sk', tex:'\\left|\\frac{\\mathbf d_1\\times\\mathbf d_2}{|\\mathbf d_1\\times\\mathbf d_2|}\\cdot(\\mathbf a_1-\\mathbf a_2)\\right|', label:'between skew lines', src:'booklet' },
          { id:'p2', tex:'\\frac{|ax_1+by_1+c|}{\\sqrt{a^2+b^2}}', label:'point to line in 2-D', src:'booklet' } ]},
        { id:'g4', col:2, row:2, title:'Angles', items:[
          { id:'ll', tex:'\\cos\\theta=\\frac{|\\mathbf d_1\\cdot\\mathbf d_2|}{|\\mathbf d_1||\\mathbf d_2|}', label:'between lines (acute)', src:'derived' },
          { id:'lp', tex:'\\sin\\theta=\\frac{|\\mathbf d\\cdot\\mathbf n|}{|\\mathbf d||\\mathbf n|}', label:'line and plane: $\\sin$, because $\\mathbf n$ is at 90° to the plane', src:'derived' } ]},
      ],
      links:[ { from:'cr', to:'pl', label:'normal' }, { from:'cr', to:'sk', label:'common perpendicular', strong:true }, { from:'dot', to:'ll', label:'' }, { from:'pl', to:'pp', label:'' } ],
      note:'<b>Line meets plane:</b> substitute $\\mathbf r = \\mathbf a + \\lambda\\mathbf d$ into the plane’s equation, solve for $\\lambda$. <b>Shortest distance point to line:</b> find $\\lambda$ so that $(\\mathbf p - \\mathbf r)\\cdot\\mathbf d = 0$.'
    },
    graphs:[
      { kind:'html', html:`<div class="tablewrap"><table class="t">
        <tr><th>Three planes $M\\mathbf x = \\mathbf b$</th><th>$\\det M$</th><th>What it looks like</th></tr>
        <tr><td>Unique solution</td><td>$\\ne 0$</td><td>meet at a single point: $\\mathbf x = M^{-1}\\mathbf b$</td></tr>
        <tr><td>Sheaf</td><td>$0$, consistent</td><td>all three share a common line (like pages of a book)</td></tr>
        <tr><td>Prism</td><td>$0$, inconsistent</td><td>each pair meets in a line; the three lines are parallel — no common point</td></tr>
        <tr><td>Two (or three) parallel planes</td><td>$0$, inconsistent</td><td>normals parallel; no common point</td></tr>
        <tr><td>Coincident planes</td><td>$0$, consistent</td><td>infinitely many solutions on a plane</td></tr></table></div>
        <p class="note">When $\\det M = 0$, eliminate a variable to see whether the equations are consistent (infinitely many solutions) or inconsistent (none).</p>` }
    ],
    graphsTitle:'Intersections of planes',
    defs:[
      { term:'Skew lines', def:'Lines in 3-D that are not parallel and do not intersect.' },
      { term:'Normal to a plane', def:'A vector perpendicular to every line in the plane.' },
    ],
    defsHint:'Terms to use accurately.',
    examples:[
{ title:'Angle between a line and a plane', marks:5, source:'In the style of OCR MEI Further Maths Y420 (2023 Q2)',
        q:`<p><b>In this question you must show detailed reasoning.</b> Find the angle between the line with direction $\\mathbf i + 2\\mathbf j + 2\\mathbf k$ and the plane $2x - y + 2z = 7$.</p>`,
        a:`<p>Normal $\\mathbf n = (2, -1, 2)$. $\\mathbf d\\cdot\\mathbf n = 2 - 2 + 4 = 4$; $|\\mathbf d| = 3$, $|\\mathbf n| = 3$.</p>
        <p>Angle between line and normal: $\\cos\\phi = \\tfrac49 \\Rightarrow \\phi = 63.6^\\circ$. Angle with the plane $= 90^\\circ - 63.6^\\circ = 26.4^\\circ$ (equivalently $\\sin\\theta = \\tfrac49$).</p>`,
        tip:'The dot product with the normal gives the angle to the <b>normal</b> — subtract from 90°.' },
      { title:'Distance from a point to a plane', marks:3, source:'In the style of OCR MEI Further Maths Y420',
        q:`<p>Find the distance from $(1, 2, 3)$ to the plane $2x - y + 2z = 10$.</p>`,
        a:`<p>$\\dfrac{|2(1) - 2 + 2(3) - 10|}{\\sqrt{4 + 1 + 4}} = \\dfrac{|-4|}{3} = \\dfrac43$.</p>`,
        tip:'This formula is in the MEI formula book — but make sure the plane is written as $ax + by + cz = d$ first.' },
{ title:'Line meets plane; a normal by vector product', marks:5, source:'In the style of OCR MEI Further Maths Y420',
        q:`<p>(a) Find where the line $\\mathbf{r} = \\begin{pmatrix}1\\\\0\\\\2\\end{pmatrix} + t\\begin{pmatrix}2\\\\1\\\\-1\\end{pmatrix}$ meets the plane $x + 2y + z = 9$. [3]</p>
        <p>(b) Find a vector perpendicular to both $\\begin{pmatrix}2\\\\1\\\\-1\\end{pmatrix}$ and $\\begin{pmatrix}1\\\\2\\\\1\\end{pmatrix}$. [2]</p>`,
        a:`<p><b>(a)</b> A general point is $(1 + 2t, t, 2 - t)$. Substitute: $(1 + 2t) + 2t + (2 - t) = 9 \\Rightarrow 3 + 3t = 9 \\Rightarrow t = 2$. Point $(5, 2, 0)$.</p>
        <p><b>(b)</b> $\\begin{pmatrix}2\\\\1\\\\-1\\end{pmatrix} \\times \\begin{pmatrix}1\\\\2\\\\1\\end{pmatrix} = \\begin{pmatrix}1(1) - (-1)(2)\\\\(-1)(1) - 2(1)\\\\2(2) - 1(1)\\end{pmatrix} = \\begin{pmatrix}3\\\\-3\\\\3\\end{pmatrix}$, or $\\begin{pmatrix}1\\\\-1\\\\1\\end{pmatrix}$.</p>
        <p>Check with dot products: $2 - 1 - 1 = 0$ ✓ and $1 - 2 + 1 = 0$ ✓.</p>`,
        tip:'Always check a vector product by dotting it with both original vectors: each answer should be 0.' },
{ title:'Do the lines meet? (skew lines)', marks:4, source:'In the style of OCR MEI Further Maths Y420',
        q:`<p>Show that the lines $\\mathbf r = \\begin{pmatrix}1\\\\2\\\\3\\end{pmatrix} + s\\begin{pmatrix}1\\\\0\\\\1\\end{pmatrix}$ and $\\mathbf r = \\begin{pmatrix}2\\\\1\\\\0\\end{pmatrix} + t\\begin{pmatrix}0\\\\1\\\\2\\end{pmatrix}$ are skew.</p>`,
        a:`<p><b>Not parallel:</b> $\\begin{pmatrix}1\\\\0\\\\1\\end{pmatrix}$ is not a multiple of $\\begin{pmatrix}0\\\\1\\\\2\\end{pmatrix}$ (the first has $y$-part 0 but the second does not).</p>
        <p><b>Do not meet:</b> set the lines equal. $x$: $1 + s = 2$, so $s = 1$. $y$: $2 = 1 + t$, so $t = 1$.</p>
        <p>Check $z$: $3 + s = 4$ but $2t = 2$. $4 \\ne 2$, so there is no point on both lines.</p>
        <p>The lines are not parallel and do not intersect, so they are skew.</p>`,
        tip:'Use two equations to find $s$ and $t$, then test them in the third. Skew needs both facts: not parallel <i>and</i> no meeting point.' }
    ], // end examples
  });
})();
