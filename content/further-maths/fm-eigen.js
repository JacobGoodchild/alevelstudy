/* Further Maths · Y435 Extra Pure · Matrices: eigenvalues and eigenvectors */
(function(){
  const box = (x0,x1,y0, extra) => { const w=320,h=300,m={l:20,r:20,t:20,b:20}; const y1=y0+(x1-x0)*(h-m.t-m.b)/(w-m.l-m.r);
    return Object.assign({ w,h,x:[x0,x1],y:[y0,y1],margin:m,origin:'' }, extra||{}); };
  Atlas.register('further-maths/fm-eigen', {
    intro:'Most vectors get knocked off their line by a matrix. <b>Eigenvectors</b> are the special ones that stay on their own line — they just get stretched by a factor, the <b>eigenvalue</b>. Find them and you understand the transformation, you can write the matrix in a simple diagonal form, and high powers become easy.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'def', col:2, row:1, cls:'core', t:'$M\\mathbf v = \\lambda\\mathbf v$', x:'$\\mathbf v \\ne \\mathbf 0$ keeps its direction; scaled by $\\lambda$' },
        { id:'char', col:1, row:2, cls:'soft', t:'Characteristic equation', x:'$\\det(M - \\lambda I) = 0$' },
        { id:'vec', col:2, row:2, cls:'soft', t:'Eigenvectors', x:'solve $(M - \\lambda I)\\mathbf v = \\mathbf 0$' },
        { id:'tr', col:3, row:2, cls:'soft', t:'Meaning', x:'invariant lines through $O$ · plane of reflection, axis of rotation' },
        { id:'ch', col:1, row:3, t:'Cayley–Hamilton', x:'$M$ satisfies its own characteristic equation' },
        { id:'diag', col:2, row:3, cls:'core', t:'Diagonalise', x:'$M = PDP^{-1}$' },
        { id:'pow', col:3, row:3, t:'Powers', x:'$M^n = PD^nP^{-1}$' },
      ],
      links:[
        { from:'def', to:'char', label:'' }, { from:'char', to:'vec', label:'each $\\lambda$' }, { from:'vec', to:'tr', label:'' },
        { from:'char', to:'ch', label:'' }, { from:'vec', to:'diag', label:'columns of $P$', strong:true }, { from:'diag', to:'pow', label:'' },
      ]
    },
    formulas:{ cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'Finding them', items:[
          { id:'ce', tex:'\\det(M-\\lambda I)=0', label:'2 × 2: $\\lambda^2 - (\\text{trace})\\lambda + \\det M = 0$', src:'memorise' },
          { id:'ev', tex:'(M-\\lambda I)\\mathbf v=\\mathbf 0', label:'any non-zero multiple of $\\mathbf v$ is also an eigenvector', src:'memorise' } ]},
        { id:'g2', col:2, row:1, title:'Diagonal form', items:[
          { id:'pd', tex:'M=PDP^{-1}', label:'$P$ = eigenvectors as columns; $D$ = eigenvalues on the diagonal, same order', src:'memorise' },
          { id:'mn', tex:'M^n=PD^nP^{-1}', label:'$D^n$: just raise each diagonal entry to the $n$', src:'derived' } ]},
        { id:'g3', col:3, row:1, title:'Cayley–Hamilton', items:[
          { id:'chm', tex:'\\lambda^2-t\\lambda+d=0 \\Rightarrow M^2-tM+dI=0', label:'replace $\\lambda$ with $M$ (constant term × $I$)', src:'memorise' },
          { id:'inv', tex:'M^{-1}=\\frac1d(tI-M)', label:'multiply through by $M^{-1}$', src:'derived' } ]},
      ],
      links:[ { from:'ce', to:'ev', label:'' }, { from:'ev', to:'pd', label:'' }, { from:'pd', to:'mn', label:'' }, { from:'ce', to:'chm', label:'', bend:-30 }, { from:'chm', to:'inv', label:'' } ],
      note:'Diagonalisation is only required here with <b>distinct real</b> eigenvalues. Eigenvectors are only needed for real eigenvalues.'
    },
    graphs:[
      { title:'$M = \\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}$ acting on the unit circle', plot: box(-3.3,3.3,-3.1,{ xLabel:'', yLabel:'',
          params:[ { fx:t=>Math.cos(t), fy:t=>Math.sin(t), t:[0,2*Math.PI], color:'soft', dash:true },
                   { fx:t=>2*Math.cos(t)+Math.sin(t), fy:t=>Math.cos(t)+2*Math.sin(t), t:[0,2*Math.PI], color:'acc', width:2.2 } ],
          segs:[ {x1:-3.1,y1:-3.1,x2:3.1,y2:3.1,color:'pos',dash:true,width:1},{x1:-1.3,y1:1.3,x2:1.3,y2:-1.3,color:'neg',dash:true,width:1},
                 {x1:0,y1:0,x2:2.12,y2:2.12,arrow:true,color:'pos',width:2.4},{x1:0,y1:0,x2:0.707,y2:-0.707,arrow:true,color:'neg',width:2.4} ],
          labels:[{x:2.4,y:1.6,html:'$\\lambda = 3$',cls:'small'},{x:1.3,y:-0.75,html:'$\\lambda = 1$',cls:'small'}] }),
        cap:'Characteristic equation $\\lambda^2 - 4\\lambda + 3 = 0$: $\\lambda = 3$ with $\\mathbf v = (1, 1)$, $\\lambda = 1$ with $\\mathbf v = (1, -1)$. The circle becomes an ellipse stretched ×3 along $y = x$ and unchanged along $y = -x$. Those two lines are invariant.' },
    ],
    defs:[
      { term:'Eigenvector and eigenvalue', def:'A non-zero vector $\\mathbf v$ such that $M\\mathbf v = \\lambda\\mathbf v$ for some scalar $\\lambda$, the eigenvalue.' },
      { term:'Characteristic equation', def:'$\\det(M - \\lambda I) = 0$; its roots are the eigenvalues.' },
      { term:'Cayley–Hamilton theorem', def:'Every square matrix satisfies its own characteristic equation.' },
    ],
    defsHint:'From the spec.',
    extras:[
      { title:'Eigenvalues in 3-D transformations', html:`<div class="cards2">
        <div class="mini"><h3>Reflection in a plane</h3><p>Eigenvalue −1: eigenvector is the <b>normal</b> to the plane. Eigenvalue 1 (repeated): vectors in the plane.</p></div>
        <div class="mini"><h3>Rotation about an axis</h3><p>Eigenvalue 1: eigenvector along the <b>axis</b>. The other two eigenvalues are complex (unless the angle is 0 or 180°).</p></div>
        <div class="mini"><h3>Enlargement / stretch</h3><p>Eigenvalue = scale factor in that direction.</p></div>
      </div>` }
    ],
    examples:[
{ title:'Eigenvalues and diagonalisation', marks:8, source:'In the style of OCR MEI Further Maths Y435 Extra Pure',
        q:`<p>$\\mathbf M = \\begin{pmatrix}4&1\\\\2&3\\end{pmatrix}$. (a) Find the eigenvalues and corresponding eigenvectors. [4] (b) Write $\\mathbf M = \\mathbf{PDP}^{-1}$ and hence find $\\mathbf M^n$. [4]</p>`,
        a:`<p><b>(a)</b> $\\det(\\mathbf M - \\lambda\\mathbf I) = (4-\\lambda)(3-\\lambda) - 2 = \\lambda^2 - 7\\lambda + 10 = 0 \\Rightarrow \\lambda = 2, 5$.</p>
        <p>$\\lambda = 2$: $2x + y = 0$, eigenvector $\\begin{pmatrix}1\\\\-2\\end{pmatrix}$. $\\lambda = 5$: $-x + y = 0$, eigenvector $\\begin{pmatrix}1\\\\1\\end{pmatrix}$.</p>
        <p><b>(b)</b> $\\mathbf P = \\begin{pmatrix}1&1\\\\-2&1\\end{pmatrix}$, $\\mathbf D = \\begin{pmatrix}2&0\\\\0&5\\end{pmatrix}$, $\\mathbf P^{-1} = \\tfrac13\\begin{pmatrix}1&-1\\\\2&1\\end{pmatrix}$.</p>
        <p>$\\mathbf M^n = \\mathbf{PD}^n\\mathbf P^{-1} = \\tfrac13\\begin{pmatrix}2^n + 2\\cdot5^n & -2^n + 5^n\\\\ -2^{n+1} + 2\\cdot5^n & 2^{n+1} + 5^n\\end{pmatrix}$.</p>`,
        tip:'Columns of $\\mathbf P$ must be in the same order as the eigenvalues in $\\mathbf D$. Check $n = 1$ gives back $\\mathbf M$.' },
      { title:'Cayley–Hamilton', marks:3, source:'In the style of OCR MEI Further Maths Y435',
        q:`<p>For the same $\\mathbf M$, use the Cayley–Hamilton theorem to express $\\mathbf M^3$ in the form $a\\mathbf M + b\\mathbf I$.</p>`,
        a:`<p>$\\mathbf M^2 - 7\\mathbf M + 10\\mathbf I = \\mathbf 0 \\Rightarrow \\mathbf M^2 = 7\\mathbf M - 10\\mathbf I$.</p>
        <p>$\\mathbf M^3 = 7\\mathbf M^2 - 10\\mathbf M = 7(7\\mathbf M - 10\\mathbf I) - 10\\mathbf M = 39\\mathbf M - 70\\mathbf I$.</p>`,
        tip:'Every matrix satisfies its own characteristic equation.' },
{ title:'Invariant lines from eigenvectors', marks:5, source:'In the style of OCR MEI Further Maths Y435',
        q:`<p>$\\mathbf{M} = \\begin{pmatrix}3 & 1\\\\2 & 2\\end{pmatrix}$.</p>
        <p>(a) Find the eigenvalues of $\\mathbf{M}$ and a corresponding eigenvector for each. [4]</p>
        <p>(b) Hence write down the equations of two lines through the origin that are invariant under the transformation $\\mathbf{M}$. [1]</p>`,
        a:`<p><b>(a)</b> $\\det(\\mathbf{M} - \\lambda\\mathbf{I}) = (3 - \\lambda)(2 - \\lambda) - 2 = \\lambda^2 - 5\\lambda + 4 = (\\lambda - 1)(\\lambda - 4) = 0$.</p>
        <p>$\\lambda = 4$: $-x + y = 0$, eigenvector $\\begin{pmatrix}1\\\\1\\end{pmatrix}$. $\\lambda = 1$: $2x + y = 0$, eigenvector $\\begin{pmatrix}1\\\\-2\\end{pmatrix}$.</p>
        <p><b>(b)</b> $y = x$ and $y = -2x$. Each point on $y = x$ is stretched by a factor of 4 along the line; each point on $y = -2x$ stays where it is (a line of invariant points, since $\\lambda = 1$).</p>`,
        tip:'An eigenvector gives the direction of an invariant line through the origin. If its eigenvalue is 1, every point on that line is invariant.' }
    ], // end examples
  });
})();
