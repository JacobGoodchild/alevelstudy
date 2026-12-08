/* Maths · Pure · Vectors */
(function(){
  const box = (x0,x1,y0, extra) => { const w=320,h=280,m={l:24,r:20,t:20,b:24}; const y1=y0+(x1-x0)*(h-m.t-m.b)/(w-m.l-m.r);
    return Object.assign({ w,h,x:[x0,x1],y:[y0,y1],margin:m,origin:'$O$' }, extra||{}); };
  Atlas.register('maths/vectors', {
    intro:'A vector has <b>size</b> and <b>direction</b>. Write it as components ($\\mathbf i$, $\\mathbf j$, $\\mathbf k$ or a column), add by adding components, and find its length with Pythagoras. A <b>position vector</b> is the vector from the origin to a point, so the vector from $A$ to $B$ is $\\mathbf b - \\mathbf a$.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'v', col:2, row:1, cls:'core', t:'Vector', x:'magnitude and direction' },
        { id:'comp', col:1, row:2, cls:'soft', t:'Components', x:'$a\\mathbf i + b\\mathbf j + c\\mathbf k$ = column vector' },
        { id:'mag', col:2, row:2, cls:'soft', t:'Magnitude and direction', x:'Pythagoras · angle with an axis' },
        { id:'pos', col:3, row:2, cls:'soft', t:'Position vectors', x:'$\\overrightarrow{AB} = \\mathbf b - \\mathbf a$' },
        { id:'geo', col:2, row:3, t:'Geometry', x:'parallel ⇔ multiples · midpoints · ratios' },
        { id:'mech', col:1, row:3, t:'In mechanics', x:'forces, velocities, displacements' },
      ],
      links:[ { from:'v', to:'comp', label:'' }, { from:'v', to:'mag', label:'' }, { from:'v', to:'pos', label:'' }, { from:'pos', to:'geo', label:'', strong:true }, { from:'comp', to:'mech', label:'' } ]
    },
    formulas:{ cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'Size', items:[
          { id:'m2', tex:'|a\\mathbf i+b\\mathbf j|=\\sqrt{a^2+b^2}', label:'direction: $\\tan\\theta = \\frac ba$ (sketch it)', src:'memorise' },
          { id:'m3', tex:'|a\\mathbf i+b\\mathbf j+c\\mathbf k|=\\sqrt{a^2+b^2+c^2}', label:'', src:'memorise' },
          { id:'u', tex:'\\hat{\\mathbf a}=\\frac{\\mathbf a}{|\\mathbf a|}', label:'unit vector', src:'memorise' } ]},
        { id:'g2', col:2, row:1, title:'Between points', items:[
          { id:'ab', tex:'\\overrightarrow{AB}=\\mathbf b-\\mathbf a', label:'', src:'memorise' },
          { id:'d', tex:'AB=|\\mathbf b-\\mathbf a|', label:'distance between points', src:'derived' },
          { id:'mid', tex:'\\tfrac12(\\mathbf a+\\mathbf b)', label:'position vector of the midpoint', src:'derived' } ]},
        { id:'g3', col:3, row:1, title:'Parallel', items:[
          { id:'par', tex:'\\mathbf a \\parallel \\mathbf b \\Leftrightarrow \\mathbf a=k\\mathbf b', label:'', src:'memorise' } ]},
      ],
      links:[ { from:'m2', to:'m3', label:'3-D' }, { from:'ab', to:'d', label:'' }, { from:'ab', to:'mid', label:'' } ],
      note:'Scalar product and vector equations of lines aren’t in A level Maths — they’re in Further Maths Core Pure.'
    },
    graphs:[
      { title:'$\\overrightarrow{AB} = \\mathbf b - \\mathbf a$', plot: box(-0.5,6,-0.5,{ xLabel:'$x$', yLabel:'$y$',
          segs:[ {x1:0,y1:0,x2:1,y2:3,arrow:true,color:'neg',width:2,label:'$\\mathbf a$',cls:'small'}, {x1:0,y1:0,x2:5,y2:1,arrow:true,color:'pos',width:2,label:'$\\mathbf b$',cls:'small'}, {x1:1,y1:3,x2:5,y2:1,arrow:true,color:'acc',width:2.4,label:'$\\mathbf b - \\mathbf a$',cls:'small box'} ],
          points:[{x:1,y:3,label:'$A(1, 3)$',dx:-0.3,dy:0.4},{x:5,y:1,label:'$B(5, 1)$',dx:0.3,dy:0.4}] }),
        cap:'$\\overrightarrow{AB} = \\binom{5}{1} - \\binom{1}{3} = \\binom{4}{-2}$, length $\\sqrt{20} = 2\\sqrt5$.' },
    ],
    examples:[
{ title:'Exact length of a vector', marks:3, source:'In the style of OCR MEI H640 Paper 2 (2023 Q5)',
        q:`<p>$\\overrightarrow{OA} = \\begin{pmatrix}3\\\\-1\\end{pmatrix}$ and $\\overrightarrow{OB} = \\begin{pmatrix}6\\\\5\\end{pmatrix}$. Find the exact length of $AB$.</p>`,
        a:`<p>$\\overrightarrow{AB} = \\overrightarrow{OB} - \\overrightarrow{OA} = \\begin{pmatrix}3\\\\6\\end{pmatrix}$. $|AB| = \\sqrt{9 + 36} = \\sqrt{45} = 3\\sqrt5$.</p>`,
        tip:'“Exact” → simplified surd.' },
      { title:'3D: dividing a line in a ratio', marks:4, source:'In the style of OCR MEI H640',
        q:`<p>$A$ is $(1, 2, -1)$ and $B$ is $(4, -1, 5)$. (a) Find $|\\overrightarrow{AB}|$ exactly. [2] (b) $P$ lies on $AB$ with $AP : PB = 1 : 2$. Find the coordinates of $P$. [2]</p>`,
        a:`<p><b>(a)</b> $\\overrightarrow{AB} = (3, -3, 6)$; $|\\overrightarrow{AB}| = \\sqrt{9+9+36} = \\sqrt{54} = 3\\sqrt6$.</p>
        <p><b>(b)</b> $\\overrightarrow{OP} = \\overrightarrow{OA} + \\tfrac13\\overrightarrow{AB} = (1,2,-1) + (1,-1,2) = (2, 1, 1)$.</p>`,
        tip:'Ratio 1 : 2 means $P$ is $\\tfrac13$ of the way from $A$.' },
{ title:'Completing a parallelogram', marks:4, source:'In the style of OCR MEI H640 Paper 1',
        q:`<p>$A$, $B$ and $C$ have position vectors $\\begin{pmatrix}1\\\\2\\\\3\\end{pmatrix}$, $\\begin{pmatrix}4\\\\0\\\\5\\end{pmatrix}$ and $\\begin{pmatrix}6\\\\-1\\\\2\\end{pmatrix}$.</p>
        <p>(a) Find the position vector of $D$ such that $ABCD$ is a parallelogram. [2]</p>
        <p>(b) Show that $ABCD$ is not a rhombus. [2]</p>`,
        a:`<p><b>(a)</b> In parallelogram $ABCD$, $\\overrightarrow{AD} = \\overrightarrow{BC} = \\begin{pmatrix}2\\\\-1\\\\-3\\end{pmatrix}$, so $\\mathbf{d} = \\begin{pmatrix}1\\\\2\\\\3\\end{pmatrix} + \\begin{pmatrix}2\\\\-1\\\\-3\\end{pmatrix} = \\begin{pmatrix}3\\\\1\\\\0\\end{pmatrix}$.</p>
        <p><b>(b)</b> $|\\overrightarrow{AB}| = \\left|\\begin{pmatrix}3\\\\-2\\\\2\\end{pmatrix}\\right| = \\sqrt{17}$ and $|\\overrightarrow{BC}| = \\sqrt{4 + 1 + 9} = \\sqrt{14}$. Adjacent sides are different lengths, so it is not a rhombus.</p>`,
        tip:'Go round the shape in letter order: in $ABCD$, $\\overrightarrow{AD}$ is parallel and equal to $\\overrightarrow{BC}$, not $\\overrightarrow{CB}$.' },
{ title:'Showing three points are collinear', marks:3, source:'In the style of OCR MEI H640',
        q:`<p>$A$, $B$ and $C$ are the points $(1, 2)$, $(3, 5)$ and $(7, 11)$. Show that $A$, $B$ and $C$ lie on a straight line.</p>`,
        a:`<p>$\\overrightarrow{AB} = \\begin{pmatrix}3-1\\\\5-2\\end{pmatrix} = \\begin{pmatrix}2\\\\3\\end{pmatrix}$ and $\\overrightarrow{AC} = \\begin{pmatrix}6\\\\9\\end{pmatrix} = 3\\begin{pmatrix}2\\\\3\\end{pmatrix} = 3\\overrightarrow{AB}$.</p>
        <p>So $\\overrightarrow{AB}$ and $\\overrightarrow{AC}$ are parallel. They also share the point $A$, so $A$, $B$ and $C$ lie on one straight line.</p>`,
        tip:'Parallel is not enough on its own: two parallel vectors could be on different lines. Say that they share a point.' }
    ], // end examples
  });
})();
