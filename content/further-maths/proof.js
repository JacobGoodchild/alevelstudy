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
    ]
  });
})();
