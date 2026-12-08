/* Further Maths · Y420 Core Pure · Matrices and transformations */
(function(){
  // Equal-scale plot box
  const box = (x0,x1,y0, extra) => { const w=320,h=300,m={l:24,r:24,t:20,b:24}; const y1=y0+(x1-x0)*(h-m.t-m.b)/(w-m.l-m.r);
    return Object.assign({ w,h,x:[x0,x1],y:[y0,y1],margin:m,origin:'$O$' }, extra||{}); };
  const quad = (P, color, dash) => P.map((p,i)=>{ const q=P[(i+1)%P.length]; return {x1:p[0],y1:p[1],x2:q[0],y2:q[1],color,width:2,dash}; });
  const M = [[2,1],[1,1]]; const T = ([x,y]) => [M[0][0]*x+M[0][1]*y, M[1][0]*x+M[1][1]*y];
  const sq = [[0,0],[1,0],[1,1],[0,1]];
  Atlas.register('further-maths/matrices', {
    intro:'A matrix is a <b>machine that moves points</b>. Its columns tell you where the unit vectors $\\mathbf i$ and $\\mathbf j$ land — that’s all you need to build or read any transformation. The <b>determinant</b> is the area (or volume) scale factor, and a negative one means the shape has been flipped. The inverse undoes the move.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'mat', col:2, row:1, cls:'core', t:'Matrix', x:'rows × columns · multiply row by column' },
        { id:'tr', col:1, row:2, cls:'soft', t:'Transformation', x:'columns = images of $\\mathbf i$, $\\mathbf j$ ($\\mathbf k$)' },
        { id:'comp', col:1, row:3, t:'Combining', x:'$BA$ = do $A$ first, then $B$' },
        { id:'det', col:2, row:2, cls:'soft', t:'Determinant', x:'area/volume factor · sign = orientation' },
        { id:'inv', col:3, row:2, cls:'soft', t:'Inverse', x:'undoes it · exists only if $\\det \\ne 0$' },
        { id:'solve', col:3, row:3, t:'Solve equations', x:'$M\\mathbf x = \\mathbf b \\Rightarrow \\mathbf x = M^{-1}\\mathbf b$' },
        { id:'invar', col:2, row:3, t:'Invariant points & lines', x:'$M\\mathbf x = \\mathbf x$ · lines mapped to themselves' },
      ],
      links:[
        { from:'mat', to:'tr', label:'acts as' }, { from:'mat', to:'det', label:'' }, { from:'det', to:'inv', label:'$\\ne 0$', strong:true },
        { from:'tr', to:'comp', label:'' }, { from:'inv', to:'solve', label:'' }, { from:'tr', to:'invar', label:'' },
      ]
    },
    formulas:{ cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'2 × 2', items:[
          { id:'d2', tex:'\\det\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}=ad-bc', label:'', src:'memorise' },
          { id:'i2', tex:'\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}^{-1}=\\frac{1}{ad-bc}\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix}', label:'swap the diagonal, negate the others', src:'memorise' } ]},
        { id:'g2', col:2, row:1, title:'Rules', items:[
          { id:'ab', tex:'(AB)^{-1}=B^{-1}A^{-1}', label:'undo in reverse order (shoes and socks)', src:'memorise' },
          { id:'dab', tex:'\\det(AB)=\\det A\\,\\det B', label:'scale factors multiply', src:'memorise' },
          { id:'nc', tex:'AB\\ne BA\\ \\text{in general}', label:'multiplication is associative but not commutative', src:'memorise', display:false } ]},
        { id:'g3', col:3, row:1, title:'3 × 3 (by hand)', items:[
          { id:'d3', tex:'\\det=a\\begin{vmatrix}e&f\\\\h&i\\end{vmatrix}-b\\begin{vmatrix}d&f\\\\g&i\\end{vmatrix}+c\\begin{vmatrix}d&e\\\\g&h\\end{vmatrix}', label:'for $\\begin{pmatrix}a&b&c\\\\d&e&f\\\\g&h&i\\end{pmatrix}$', src:'memorise' },
          { id:'i3', tex:'M^{-1}=\\frac{1}{\\det M}\\,\\text{adj}\\,M', label:'matrix of cofactors, then transpose', src:'memorise' } ]},
        { id:'g4', col:1, row:2, title:'Standard 2-D transformations', items:[
          { id:'rot', tex:'\\begin{pmatrix}\\cos\\theta&-\\sin\\theta\\\\\\sin\\theta&\\cos\\theta\\end{pmatrix}', label:'rotation $\\theta$ anticlockwise about $O$ (det 1)', src:'memorise' },
          { id:'ref', tex:'\\begin{pmatrix}\\cos2\\theta&\\sin2\\theta\\\\\\sin2\\theta&-\\cos2\\theta\\end{pmatrix}', label:'reflection in $y = x\\tan\\theta$ (det −1)', src:'memorise' } ]},
        { id:'g5', col:2, row:2, title:'Invariance', items:[
          { id:'ip', tex:'M\\begin{pmatrix}x\\\\y\\end{pmatrix}=\\begin{pmatrix}x\\\\y\\end{pmatrix}', label:'line of invariant <b>points</b>: every point stays put', src:'memorise' },
          { id:'il', tex:'M\\begin{pmatrix}x\\\\mx+c\\end{pmatrix}=\\begin{pmatrix}x\'\\\\mx\'+c\\end{pmatrix}', label:'invariant <b>line</b>: points move but stay on the line', src:'memorise' } ]},
      ],
      links:[ { from:'d2', to:'i2', label:'divide by' }, { from:'d3', to:'i3', label:'' }, { from:'ab', to:'dab', label:'' } ],
      note:'None of these are in the formulae booklet. The spec lets you find 3 × 3 inverses on a calculator in some work, but you must also be able to find a 3 × 3 determinant and inverse <b>by hand</b>.'
    },
    graphs:[
      { title:'Unit square under $\\begin{pmatrix}2&1\\\\1&1\\end{pmatrix}$', plot: box(-0.5,3.5,-0.5,{
          segs:[ ...quad(sq,'soft',true), ...quad(sq.map(T),'acc'),
                 {x1:0,y1:0,x2:2,y2:1,arrow:true,color:'pos',width:2.2}, {x1:0,y1:0,x2:1,y2:1,arrow:true,color:'neg',width:2.2} ],
          labels:[{x:2.25,y:0.85,html:'$\\begin{pmatrix}2\\\\1\\end{pmatrix}$'},{x:0.55,y:1.25,html:'$\\begin{pmatrix}1\\\\1\\end{pmatrix}$'},{x:1.95,y:1.27,html:'area 1',cls:'small'}] }),
        cap:'$\\mathbf i$ goes to column 1, $\\mathbf j$ to column 2. $\\det = 2\\cdot1 - 1\\cdot1 = 1$, so the parallelogram has the same area as the square.' },
      { title:'Shear $\\begin{pmatrix}1&2\\\\0&1\\end{pmatrix}$: invariant line', plot: box(-0.5,3.8,-0.5,{
          segs:[ ...quad(sq,'soft',true), ...quad(sq.map(([x,y])=>[x+2*y,y]),'acc') ],
          hlines:[{y:0,from:-0.5,to:3.8,color:'pos',solid:true,width:2.4}],
          labels:[{x:3.0,y:-0.28,html:'$y=0$: invariant points',cls:'small'}] }),
        cap:'Every point on the $x$-axis stays where it is (a line of invariant points). Lines $y = c$ are invariant lines: points slide along them.' },
    ],
    defs:[
      { term:'Singular matrix', def:'A square matrix with determinant zero. It has no inverse; the transformation squashes area (or volume) to zero.' },
      { term:'Invariant point', def:'A point that is mapped to itself by the transformation.' },
      { term:'Invariant line', def:'A line where every point on it maps to a point on the same line (the points themselves may move).' },
      { term:'Line of invariant points', def:'A line in which every point is itself an invariant point.' },
    ],
    defsHint:'Not formal spec definitions — but you need to use these terms precisely.',
    examples:[
{ title:'Do these transformations commute?', marks:6, source:'In the style of OCR MEI Further Maths Y420 (2023 Q6)',
        q:`<p>$\\mathbf{M} = \\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}$, $\\mathbf{N} = \\begin{pmatrix}3&0\\\\0&1\\end{pmatrix}$. (a) Describe each transformation. [2] (b) Determine whether $\\mathbf{MN} = \\mathbf{NM}$, and say what this means geometrically. [4]</p>`,
        a:`<p><b>(a)</b> $\\mathbf M$: reflection in $y = x$. $\\mathbf N$: stretch parallel to the $x$-axis, scale factor 3.</p>
        <p><b>(b)</b> $\\mathbf{MN} = \\begin{pmatrix}0&1\\\\3&0\\end{pmatrix}$, $\\mathbf{NM} = \\begin{pmatrix}0&3\\\\1&0\\end{pmatrix}$. Not equal, so they don’t commute: doing the stretch then the reflection gives a different result from the reflection then the stretch.</p>`,
        tip:'$\\mathbf{MN}$ means “do $\\mathbf N$ first, then $\\mathbf M$”.' },
      { title:'Three planes', marks:6, source:'In the style of OCR MEI Further Maths Y420 (2023 Q14)',
        q:`<p>Three planes: $x + 2y - z = 1$, $2x - y + 3z = 2$, $3x + y + 2z = k$. (a) Show that they do not meet at a unique point. (b) Find $k$ for which they form a sheaf, and describe the arrangement for other $k$.</p>`,
        a:`<p><b>(a)</b> $\\det\\begin{pmatrix}1&2&-1\\\\2&-1&3\\\\3&1&2\\end{pmatrix} = 1(-2-3) - 2(4-9) + (-1)(2+3) = -5 + 10 - 5 = 0$. Singular, so no unique point.</p>
        <p><b>(b)</b> Row 3 = row 1 + row 2 on the left-hand side. Consistent only if $k = 1 + 2 = 3$: then the planes meet in a common line (a <b>sheaf</b>). For $k \\ne 3$: no common point, and no two planes are parallel, so they form a <b>triangular prism</b>.</p>`,
        tip:'Zero determinant → look for a relationship between the rows, then check whether the right-hand sides obey it.' },
{ title:'Determinant and area', marks:4, source:'In the style of OCR MEI Further Maths Y420',
        q:`<p>$\\mathbf{M} = \\begin{pmatrix}k & 2\\\\3 & k - 1\\end{pmatrix}$.</p>
        <p>(a) Find the values of $k$ for which $\\mathbf{M}$ is singular. [2]</p>
        <p>(b) When $k = 4$, a triangle of area 5 is transformed by $\\mathbf{M}$. Find the area of its image. [2]</p>`,
        a:`<p><b>(a)</b> $\\det\\mathbf{M} = k(k - 1) - 6 = k^2 - k - 6 = (k - 3)(k + 2) = 0 \\Rightarrow k = 3$ or $k = -2$.</p>
        <p><b>(b)</b> $\\det\\mathbf{M} = 16 - 4 - 6 = 6$. The determinant is the area scale factor, so the image has area $5 \\times 6 = 30$.</p>`,
        tip:'Singular means determinant 0 (no inverse). A negative determinant means the orientation is reversed; the area factor is its size.' },
{ title:'Invariant points and invariant lines', marks:6, source:'In the style of OCR MEI Further Maths Y420',
        q:`<p>$\\mathbf{M} = \\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}$. (a) Find the line of invariant points of the transformation given by $\\mathbf M$. [2] (b) Find the invariant lines through the origin, and say which is not a line of invariant points. [4]</p>`,
        a:`<p>(a) Need $\\mathbf M\\begin{pmatrix}x\\\\y\\end{pmatrix} = \\begin{pmatrix}x\\\\y\\end{pmatrix}$: $2x + y = x$ and $x + 2y = y$. Both give $x + y = 0$, so every point on $y = -x$ stays where it is.</p>
        <p>(b) Take a point $(x, mx)$ on $y = mx$. Its image is $(2x + mx,\\ x + 2mx)$. For the image to be on the same line: $x + 2mx = m(2x + mx)$.</p>
        <p>Divide by $x$: $1 + 2m = 2m + m^2$, so $m^2 = 1$ and $m = \\pm1$.</p>
        <p>The invariant lines are $y = x$ and $y = -x$. On $y = x$, $(1, 1) \\mapsto (3, 3)$: points move along the line, so it is invariant but not a line of invariant points.</p>`,
        tip:'Invariant <i>points</i> do not move at all. An invariant <i>line</i> only has to map onto itself: points may slide along it.' }
    ], // end examples
  });
})();
