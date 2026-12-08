/* CS · Paper 1 · 4.4.4 Classification of algorithms */
(function(){
  const C = Atlas.code;
  Atlas.register('cs/complexity', {
    intro:'To compare algorithms, ask how the work grows as the problem gets bigger — that’s <b>Big-O</b>. What matters is the <b>size of the problem</b>, $n$, not the speed of the computer. Problems with a polynomial-time solution are <b>tractable</b>; those without are <b>intractable</b> (use heuristics). Some problems can’t be solved by any algorithm at all — the <b>Halting problem</b> is the famous one.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'cmp', col:1, row:1, cls:'soft', t:'Comparing algorithms', x:'time-wise and space-wise · size of problem is key' },
        { id:'fn', col:2, row:1, t:'Functions', x:'mapping domain → co-domain, e.g. ℕ → ℕ · linear, polynomial, exponential, log · $n!$' },
        { id:'bigo', col:3, row:1, cls:'core', t:'Big-O', x:'O(1) · O(log n) · O(n) · O(n²) · O(2ⁿ)' },
        { id:'tr', col:1, row:2, cls:'core', t:'Tractable', x:'polynomial (or less) time solution' },
        { id:'intr', col:2, row:2, cls:'core', t:'Intractable', x:'no polynomial time solution · heuristics' },
        { id:'lim', col:3, row:2, t:'Limits of computation', x:'complexity and hardware limit what can be computed' },
        { id:'nc', col:2, row:3, t:'Non-computable', x:'no algorithm exists' },
        { id:'halt', col:3, row:3, cls:'soft', t:'Halting problem', x:'can’t decide if any program halts on given input' },
      ],
      links:[ { from:'cmp', to:'fn', label:'' }, { from:'fn', to:'bigo', label:'' }, { from:'bigo', to:'tr', label:'', bend:20 }, { from:'bigo', to:'intr', label:'' }, { from:'intr', to:'lim', label:'' }, { from:'intr', to:'nc', label:'worse still' }, { from:'nc', to:'halt', label:'example', strong:true } ]
    },
    formulas:{ title:'Orders of complexity', hint:'Slowest-growing first', cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'Tractable', items:[
          { id:'o1', tex:'O(1)', label:'constant — e.g. access an array element by index', src:'memorise' },
          { id:'olog', tex:'O(\\log n)', label:'logarithmic — binary search', src:'memorise' },
          { id:'on', tex:'O(n)', label:'linear — linear search, one loop over the data', src:'memorise' },
          { id:'onl', tex:'O(n\\log n)', label:'merge sort', src:'memorise' },
          { id:'on2', tex:'O(n^2)', label:'polynomial — bubble sort, two nested loops', src:'memorise' } ]},
        { id:'g2', col:2, row:1, title:'Intractable', items:[
          { id:'o2n', tex:'O(2^n)', label:'exponential — e.g. checking every subset', src:'memorise' },
          { id:'ofac', tex:'O(n!)', label:'factorial — brute-force travelling salesman (every permutation)', src:'memorise' } ]},
        { id:'g3', col:3, row:1, title:'Deriving it', items:[
          { id:'d1', tex:'3n^2+5n+7 \\to O(n^2)', label:'keep the fastest-growing term, drop constants', src:'memorise' },
          { id:'d2', tex:'n! = n\\times(n-1)\\times\\dots\\times1', label:'number of permutations of $n$ distinct objects', src:'memorise' } ]},
      ],
      links:[ { from:'o1', to:'olog', label:'' }, { from:'olog', to:'on', label:'' }, { from:'on', to:'onl', label:'' }, { from:'onl', to:'on2', label:'' }, { from:'o2n', to:'ofac', label:'' } ]
    },
    graphsTitle:'Growth rates', graphsHint:'Plotted from the real functions',
    graphs:[
      { title:'How the work grows with $n$', wide:true, plot:{ w:640, h:280, x:[0,12], y:[0,80], xLabel:'$n$', yLabel:'steps',
          curves:[ { f:n=>3, color:'soft', label:'$O(1)$', labelAt:11.3, labelY:6 },
                   { f:n=>4*Math.log2(n), from:1, color:'acc', label:'$O(\\log n)$', labelAt:11.3, labelY:19 },
                   { f:n=>4*n, color:'neg', label:'$O(n)$', labelAt:11.3, labelY:50 },
                   { f:n=>n*n, color:'purple', label:'$O(n^2)$', labelAt:7.6, labelY:72 },
                   { f:n=>Math.pow(2,n), color:'pos', label:'$O(2^n)$', labelAt:5.4, labelY:68 } ],
          ticks:{ x:[2,4,6,8,10,12].map(v=>({v,label:String(v)})), y:[20,40,60,80].map(v=>({v,label:String(v)})) } },
        cap:'Constants are just there to separate the curves. Exponential overtakes every polynomial eventually: at $n = 30$, $n^2 = 900$ but $2^n \\approx 10^9$.' },
      { kind:'html', html:`<div class="cols2">
        ${C(`
          // O(n): one loop
          for (int i = 0; i < n; i++) sum += a[i];

          // O(n^2): nested loops
          for (int i = 0; i < n; i++)
              for (int j = 0; j < n; j++)
                  count++;

          // O(log n): halve each time
          while (n > 1) n = n / 2;

          // O(2^n): two recursive calls each time
          static int F(int n) { return n < 2 ? n : F(n - 1) + F(n - 2); }`, 'Spotting the complexity')}
        <div class="mini"><h3>Steps for $n = 10, 100, 1000$</h3><div class="tablewrap"><table class="t">
          <tr><th>Order</th><th>10</th><th>100</th><th>1000</th></tr>
          <tr><td>$\\log_2 n$</td><td>3.3</td><td>6.6</td><td>10</td></tr>
          <tr><td>$n$</td><td>10</td><td>100</td><td>1000</td></tr>
          <tr><td>$n^2$</td><td>100</td><td>10 000</td><td>1 000 000</td></tr>
          <tr><td>$2^n$</td><td>1024</td><td>$1.3\\times10^{30}$</td><td>$1.1\\times10^{301}$</td></tr></table></div>
          <p class="note">This is why the size of the problem is the key issue.</p></div>
      </div>` },
      { kind:'html', html:`<div class="mini"><h3>The Halting problem (describe, don’t prove)</h3><p>Is there a program that can look at <b>any</b> program plus its input and say whether it will eventually stop? No — it has been proved that no such program can exist. So there are well-defined problems that <b>no computer can ever solve</b>, however fast it is. You may sketch the idea: if a halting-checker H existed, build a program that does the opposite of whatever H predicts about itself — a contradiction.</p></div>` },
    ],
    defs:[
      { term:'Tractable problem', def:'A problem that has a polynomial (or less) time solution.', ref:'4.4.4.5' },
      { term:'Intractable problem', def:'A problem that has no polynomial (or less) time solution. Heuristic methods are often used to find a good-enough answer.', ref:'4.4.4.5' },
      { term:'Heuristic', def:'An approach that finds an approximate, good-enough solution in a reasonable time, without guaranteeing the best one.' },
      { term:'Halting problem', def:'The unsolvable problem of determining whether any program will eventually stop if given particular input. It shows that some problems cannot be solved by a computer.', ref:'4.4.4.7' },
      { term:'Non-computable problem', def:'A problem that cannot be solved algorithmically.', ref:'4.4.4.6' },
      { term:'Function', def:'A mapping from one set of values, the domain, to another set of values drawn from the co-domain, e.g. ℕ → ℕ.', ref:'4.4.4.2' },
      { term:'Big-O notation', def:'Expresses how an algorithm’s time (or space) requirement grows with the size of the input, in the worst case, ignoring constants and lower-order terms.' },
    ],
    examples:[
{ title:'Order of growth', marks:3, source:'In the style of AQA 7517/1',
        q:`<p>Put these in order from most to least efficient for large $n$: $O(n^2)$, $O(\\log n)$, $O(2^n)$, $O(n)$, $O(n\\log n)$, $O(1)$. Which are intractable?</p>`,
        a:`<p>$O(1)$, $O(\\log n)$, $O(n)$, $O(n\\log n)$, $O(n^2)$, $O(2^n)$.</p>
        <p>$O(2^n)$ (exponential) is intractable — no polynomial-time solution; only feasible for small $n$. The others are polynomial (or better), so tractable.</p>`,
        tip:'Intractable = solvable in theory, but not in polynomial time. Heuristics give “good enough” answers.' },
      { title:'The Halting problem', marks:2, source:'In the style of AQA 7517/1',
        q:`<p>Describe the Halting problem and explain its significance.</p>`,
        a:`<p>The problem of deciding, for <b>any</b> program and its input, whether the program will eventually halt — without running it. It has been proved that no algorithm can solve it, showing that some problems are <b>non-computable</b>: there are limits to what computers can do.</p>`,
        tip:'“Without running it” and “any program/input” are the key words.' },
{ title:'Binary search vs linear search', marks:4, source:'In the style of AQA 7517/1',
        q:`<p>A sorted list holds 1 000 000 items.</p>
        <p>(a) What is the greatest number of comparisons needed by a linear search, and by a binary search? [2]</p>
        <p>(b) State the time complexity of each, and explain why binary search needs a sorted list. [2]</p>`,
        a:`<p><b>(a)</b> Linear search: up to 1 000 000 comparisons. Binary search halves the list each time: $2^{20} = 1\\,048\\,576 \\ge 1\\,000\\,000$, so at most 20 comparisons.</p>
        <p><b>(b)</b> Linear $O(n)$; binary $O(\\log n)$. Binary search decides which half to throw away by comparing with the middle item, which only works if items are in order.</p>`,
        tip:'For binary search, find the smallest power of 2 that is at least $n$: that power is the worst-case number of comparisons.' },
{ title:'Intractable problems and heuristics', marks:4, source:'In the style of AQA 7517/1',
        q:`<p>A delivery firm wants the shortest route that visits each of its 40 shops once and returns to the depot (a travelling salesman problem). (a) Explain why this problem is described as intractable. [2] (b) Explain how a heuristic approach could still be useful. [2]</p>`,
        a:`<p>(a) No algorithm is known that solves it in polynomial time. Checking every route takes time that grows faster than any polynomial (factorially), so for 40 shops it would take far too long, even though it is solvable in principle.</p>
        <p>(b) A heuristic uses a rule of thumb, such as always driving to the nearest unvisited shop. It finds a good route quickly, but it is not guaranteed to be the shortest. For a delivery firm, a good-enough route found in seconds is more use than a perfect one found in centuries.</p>`,
        tip:'Intractable means solvable but not in reasonable (polynomial) time. Unsolvable, like the Halting problem, is a different idea: do not mix them up.' }
    ], // end examples
  });
})();
