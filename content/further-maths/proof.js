/* Further Maths · Y420 Core Pure · Proof by induction */
(function(){
  Atlas.register('further-maths/proof', {
    intro:'Induction is a domino argument. Show the first domino falls (<b>base case</b>). Show that <i>if</i> any domino falls, the next one does too (<b>inductive step</b>). Then they all fall. The algebra changes with the type — sums, matrix powers, divisibility, sequences — but the four-part structure and the closing sentence never do.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'base', col:1, row:1, cls:'core', t:'1 · Base case', x:'check it’s true for $n = 1$ (or the first value)' },
        { id:'ass', col:2, row:1, cls:'soft', t:'2 · Assume', x:'suppose true for $n = k$' },
        { id:'step', col:3, row:1, cls:'core', t:'3 · Inductive step', x:'use the assumption to show it’s true for $n = k+1$' },
        { id:'conc', col:2, row:2, cls:'soft', t:'4 · Conclusion', x:'true for $n=1$; if true for $k$ then true for $k+1$; so true for all $n\\ge1$' },
        { id:'sum', col:1, row:3, t:'Sums of series', x:'add the $(k+1)$th term' },
        { id:'mat', col:2, row:3, t:'Matrix powers', x:'$M^{k+1} = M^kM$' },
        { id:'div', col:3, row:3, t:'Divisibility', x:'write $f(k+1)$ in terms of $f(k)$' },
      ],
      links:[
        { from:'base', to:'ass', label:'' }, { from:'ass', to:'step', label:'', strong:true }, { from:'step', to:'conc', label:'' },
        { from:'conc', to:'sum', label:'' }, { from:'conc', to:'mat', label:'' }, { from:'conc', to:'div', label:'' },
      ]
    },
    formulas:{ cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'Sums', items:[
          { id:'s', tex:'S_{k+1}=S_k+u_{k+1}', label:'replace $S_k$ with the assumed formula, then factorise towards the target with $n=k+1$', src:'memorise' } ]},
        { id:'g2', col:2, row:1, title:'Matrix powers', items:[
          { id:'m', tex:'M^{k+1}=M^k\\,M', label:'replace $M^k$ with the assumed matrix and multiply out', src:'memorise' } ]},
        { id:'g3', col:3, row:1, title:'Divisibility', items:[
          { id:'d', tex:'f(k+1)-f(k)\\ \\text{or}\\ f(k+1)-a\\,f(k)', label:'show this is a multiple of the divisor; then $f(k+1)$ = (multiple) + (multiple)', src:'memorise' } ]},
      ],
      links:[],
      note:'<b>Worked divisibility:</b> $f(n) = 7^n - 1$ is divisible by 6. $f(k+1) = 7\\cdot7^k - 1 = 7(7^k - 1) + 6 = 7f(k) + 6$. Both terms are multiples of 6, so $f(k+1)$ is. Base: $f(1) = 6$ ✓.'
    },
    graphs:[
      { kind:'html', html:`<div class="cards2">
        <div class="mini"><h3>Sum example</h3><p>Prove $\\sum_{r=1}^n r^2 = \\tfrac16 n(n+1)(2n+1)$.<br>Step: $\\tfrac16k(k+1)(2k+1) + (k+1)^2$<br>$= \\tfrac16(k+1)[k(2k+1) + 6(k+1)]$<br>$= \\tfrac16(k+1)(2k^2+7k+6)$<br>$= \\tfrac16(k+1)(k+2)(2k+3)$ — the formula with $n = k+1$ ✓</p></div>
        <div class="mini"><h3>Matrix example</h3><p>Prove $\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}^n = \\begin{pmatrix}1&n\\\\0&1\\end{pmatrix}$.<br>Step: $\\begin{pmatrix}1&k\\\\0&1\\end{pmatrix}\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix} = \\begin{pmatrix}1&k+1\\\\0&1\\end{pmatrix}$ ✓</p></div>
        <div class="mini"><h3>Sequence example</h3><p>$u_1 = 2$, $u_{n+1} = 2u_n - 1$; prove $u_n = 2^{n-1} + 1$.<br>Step: $u_{k+1} = 2(2^{k-1}+1) - 1 = 2^k + 1$ ✓</p></div>
      </div>` }
    ],
    graphsTitle:'Worked examples',
    extras:[
      { title:'Where marks are lost', html:`<div class="cards2">
        <div class="mini"><h3>The conclusion</h3><p>Write it in full every time: “If true for $n=k$ then true for $n=k+1$. Since true for $n=1$, true for all positive integers $n$.”</p></div>
        <div class="mini"><h3>Show the target</h3><p>Write down what you’re aiming for with $n = k+1$ before you start the algebra, then show you’ve reached it.</p></div>
        <div class="mini"><h3>Say “assume”</h3><p>“Assume true for $n = k$”, not “let $n = k$” — you haven’t proved it for $k$ yet.</p></div>
      </div>` }
    ],
    examples:[
{ title:'Induction: divisibility', marks:5, source:'In the style of OCR MEI Further Maths Y420 (2023 Q8)',
        q:`<p>Prove by induction that $7^n - 2^n$ is divisible by 5 for all positive integers $n$.</p>`,
        a:`<p><b>Base:</b> $n = 1$: $7 - 2 = 5$ ✓.</p>
        <p><b>Assume</b> true for $n = k$: $7^k - 2^k = 5m$ for some integer $m$.</p>
        <p><b>Step:</b> $7^{k+1} - 2^{k+1} = 7\\cdot7^k - 2\\cdot2^k = 7(7^k - 2^k) + 5\\cdot2^k = 35m + 5\\cdot2^k = 5(7m + 2^k)$, divisible by 5.</p>
        <p><b>Conclusion:</b> true for $n = 1$, and true for $n = k$ ⇒ true for $n = k + 1$; so by induction it is true for all positive integers $n$.</p>`,
        tip:'The concluding sentence carries a mark — write it in full every time.' },
      { title:'Induction: a matrix power', marks:6, source:'In the style of OCR MEI Further Maths Y420',
        q:`<p>Prove that $\\begin{pmatrix}1&2\\\\0&1\\end{pmatrix}^n = \\begin{pmatrix}1&2n\\\\0&1\\end{pmatrix}$ for all positive integers $n$.</p>`,
        a:`<p>$n = 1$: true. Assume $\\mathbf{M}^k = \\begin{pmatrix}1&2k\\\\0&1\\end{pmatrix}$. Then $\\mathbf{M}^{k+1} = \\mathbf{M}^k\\mathbf{M} = \\begin{pmatrix}1&2k\\\\0&1\\end{pmatrix}\\begin{pmatrix}1&2\\\\0&1\\end{pmatrix} = \\begin{pmatrix}1&2k+2\\\\0&1\\end{pmatrix} = \\begin{pmatrix}1&2(k+1)\\\\0&1\\end{pmatrix}$.</p>
        <p>True for $n = 1$, and if true for $k$ then true for $k + 1$; so true for all positive integers $n$.</p>`,
        tip:'Show the target form $2(k+1)$ explicitly.' },
{ title:'Induction: the sum of a series', marks:6, source:'In the style of OCR MEI Further Maths Y420',
        q:`<p>Prove by induction that $\\displaystyle\\sum_{r=1}^n r(r + 1) = \\tfrac13n(n + 1)(n + 2)$ for all positive integers $n$.</p>`,
        a:`<p><b>Base case</b> $n = 1$: LHS $= 1 \\times 2 = 2$; RHS $= \\tfrac13(1)(2)(3) = 2$ ✓.</p>
        <p><b>Assume</b> true for $n = k$: $\\displaystyle\\sum_{r=1}^k r(r + 1) = \\tfrac13k(k + 1)(k + 2)$.</p>
        <p><b>Then for</b> $n = k + 1$: $\\displaystyle\\sum_{r=1}^{k+1} r(r + 1) = \\tfrac13k(k + 1)(k + 2) + (k + 1)(k + 2)$</p>
        <p>$= \\tfrac13(k + 1)(k + 2)(k + 3)$, which is the formula with $n = k + 1$.</p>
        <p><b>Conclusion</b>: true for $n = 1$, and if true for $n = k$ it is true for $n = k + 1$, so by induction it is true for all positive integers $n$.</p>`,
        tip:'Take out the common factor $(k + 1)(k + 2)$ rather than expanding everything. Write the full conclusion sentence: it carries a mark.' },
{ title:'Induction: a recurrence relation', marks:5, source:'In the style of OCR MEI Further Maths Y420',
        q:`<p>A sequence has $u_1 = 2$ and $u_{n+1} = 3u_n - 2$. Prove by induction that $u_n = 3^{n-1} + 1$ for all positive integers $n$.</p>`,
        a:`<p><b>Base case:</b> $n = 1$: $3^0 + 1 = 2 = u_1$, so the result is true for $n = 1$.</p>
        <p><b>Assume</b> it is true for $n = k$: $u_k = 3^{k-1} + 1$.</p>
        <p><b>Then</b> $u_{k+1} = 3u_k - 2 = 3(3^{k-1} + 1) - 2 = 3^k + 3 - 2 = 3^k + 1 = 3^{(k+1)-1} + 1$, which is the result for $n = k + 1$.</p>
        <p><b>Conclusion:</b> it is true for $n = 1$, and if it is true for $n = k$ then it is true for $n = k + 1$. So by induction it is true for all positive integers $n$.</p>`,
        tip:'The conclusion sentence earns a mark of its own. Write it out in full every time.' }
    ], // end examples
  });
})();
