/* Further Maths · Y433 Modelling with Algorithms · Algorithms (sorting, packing, complexity) */
(function(){
  Atlas.register('further-maths/algorithms', {
    intro:'An algorithm is a <b>finite list of exact steps</b> that always finishes. You need to follow one by hand, fix or adapt one, count how much work it does (its <b>complexity</b>), and know when a quick-but-not-perfect method — a <b>heuristic</b> — is the sensible choice.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'alg', col:2, row:1, cls:'core', t:'Algorithm', x:'finite sequence of operations · input → output' },
        { id:'fmt', col:1, row:2, cls:'soft', t:'Formats', x:'flowchart · written English · pseudocode' },
        { id:'cx', col:2, row:2, cls:'soft', t:'Complexity', x:'worst-case work as a function of size $n$' },
        { id:'proof', col:3, row:2, cls:'soft', t:'Correctness', x:'prove by exhaustion · disprove by counter-example' },
        { id:'sort', col:1, row:3, t:'Sorting', x:'quick sort (pivots) · others as given' },
        { id:'pack', col:2, row:3, t:'Bin packing', x:'first fit · first fit decreasing · full bins' },
        { id:'heur', col:3, row:3, t:'Heuristics', x:'fast, good, but no guarantee of optimal' },
      ],
      links:[
        { from:'alg', to:'fmt', label:'' }, { from:'alg', to:'cx', label:'' }, { from:'alg', to:'proof', label:'' },
        { from:'cx', to:'sort', label:'$O(n^2)$' }, { from:'cx', to:'pack', label:'$O(n^2)$' }, { from:'pack', to:'heur', label:'are', strong:true },
      ]
    },
    formulas:{ cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'Complexity orders', items:[
          { id:'n2', tex:'O(n^2):\\ \\ n\\to kn \\Rightarrow \\text{time}\\times k^2', label:'quadratic', src:'memorise' },
          { id:'n3', tex:'O(n^3):\\ \\ n\\to kn \\Rightarrow \\text{time}\\times k^3', label:'cubic', src:'memorise' },
          { id:'ex', tex:'t_2=t_1\\left(\\frac{n_2}{n_1}\\right)^2', label:'scaling a quadratic algorithm’s time', src:'derived' } ]},
        { id:'g2', col:2, row:1, title:'Worst cases to know', items:[
          { id:'qs', tex:'\\text{quick sort}: O(n^2)', label:'worst case: e.g. already sorted, pivot = first item', src:'memorise' },
          { id:'ff', tex:'\\text{first fit (decreasing)}: O(n^2)', label:'', src:'memorise' } ]},
        { id:'g3', col:3, row:1, title:'Bin packing lower bound', items:[
          { id:'lb', tex:'\\text{bins}\\ge\\left\\lceil\\frac{\\text{total size}}{\\text{bin capacity}}\\right\\rceil', label:'if a packing achieves this, it’s optimal', src:'derived' } ]},
      ],
      links:[ { from:'n2', to:'ex', label:'' }, { from:'n2', to:'qs', label:'' } ],
      note:'<b>Example:</b> a quadratic algorithm takes 3 s for $n = 500$. For $n = 2000$ (×4), expect about $3 \\times 4^2 = 48$ s.'
    },
    graphs:[
      { title:'How work grows with size', plot:{ w:340, h:240, x:[0,10], y:[0,100], xLabel:'$n$', yLabel:'work',
          curves:[ { f:n=>10*n, color:'pos', label:'$O(n)$', labelAt:8.6, labelY:76 }, { f:n=>n*n, color:'acc', label:'$O(n^2)$', labelAt:8.2, labelY:95 }, { f:n=>n*n*n/10, color:'neg', label:'$O(n^3)$', labelAt:6.3, labelY:96 } ] },
        cap:'For small $n$ the constants matter; for large $n$ the order always wins.' },
      { kind:'html', html:`<div class="mini"><h3>Quick sort example (pivot = first item of each sublist)</h3>
        <div class="tablewrap"><table class="t">
        <tr><th>Pass</th><th>List</th><th>Comment</th></tr>
        <tr><td>start</td><td>8 3 11 5 9 2 7</td><td>pivot 8</td></tr>
        <tr><td>1</td><td>3 5 2 7 <b>8</b> 11 9</td><td>smaller to the left (order kept), bigger to the right · pivots 3 and 11</td></tr>
        <tr><td>2</td><td>2 <b>3</b> 5 7 <b>8</b> 9 <b>11</b></td><td>pivot 5 for {5, 7}; 9 alone</td></tr>
        <tr><td>3</td><td>2 3 <b>5</b> 7 8 9 11</td><td>every item is now a pivot or in a list of one: sorted</td></tr></table></div>
        <p class="note">Each pass compares every non-pivot item with its sublist’s pivot.</p></div>` }
    ],
    defs:[
      { term:'Algorithm', def:'A finite sequence of operations for carrying out a procedure or solving a problem. ‘Finite’ means that the procedure terminates.' },
      { term:'Heuristic', def:'A method which finds a solution efficiently, with no guarantee that it is optimal. Important when classic methods are inefficient or fail.' },
      { term:'Complexity', def:'How the (worst-case) amount of work an algorithm does grows with the size of the problem, written in order notation, e.g. $O(n^2)$.' },
    ],
    defsHint:'From the spec’s notes.',
    extras:[
      { title:'Packing strategies', html:`<div class="cards2">
        <div class="mini"><h3>First fit</h3><p>Take items in the given order; put each in the first bin it fits in.</p></div>
        <div class="mini"><h3>First fit decreasing</h3><p>Sort largest first (a sort itself costs comparisons), then first fit. Usually better, still not guaranteed optimal.</p></div>
        <div class="mini"><h3>Full bins</h3><p>Look for combinations that fill bins exactly, then pack the rest. Good by hand; hard to make systematic.</p></div>
      </div>` }
    ],
    examples:[
{ title:'Order of an algorithm', marks:3, source:'In the style of OCR MEI Further Maths Y433',
        q:`<p>An algorithm of quadratic order takes 2 seconds for a problem of size 1000. Estimate the time for size 5000, and explain why this is only an estimate.</p>`,
        a:`<p>Time $\\propto n^2$: $2\\times\\left(\\dfrac{5000}{1000}\\right)^2 = 2\\times25 = 50$ seconds.</p>
        <p>Order describes how the time grows for large $n$; lower-order terms and overheads are ignored, so the real time may differ.</p>`,
        tip:'Scale factor of $n$, raised to the order’s power.' },
      { title:'Bin packing', marks:4, source:'In the style of OCR MEI Further Maths Y433',
        q:`<p>Items of size 4, 8, 1, 4, 2, 1, 6, 3 are packed into bins of capacity 10. (a) Use first-fit decreasing. (b) Find a lower bound for the number of bins and say whether the packing is optimal.</p>`,
        a:`<p><b>(a)</b> Sorted: 8, 6, 4, 4, 3, 2, 1, 1. Bin 1: 8, 2. Bin 2: 6, 4. Bin 3: 4, 3, 1, 1. Three bins.</p>
        <p><b>(b)</b> Total $= 29$, so at least $\\lceil 29/10 \\rceil = 3$ bins. FFD used 3, so it’s optimal.</p>`,
        tip:'First-fit decreasing is a heuristic: it’s quick but not guaranteed to be optimal in general.' },
{ title:'Quick sort, counting comparisons', marks:5, source:'In the style of OCR MEI Further Maths Y433',
        q:`<p>(a) Use quick sort to arrange $5, 8, 2, 9, 1, 7, 3$ in ascending order, using the first item of each sub-list as the pivot. Show the list after each pass. [3]</p>
        <p>(b) Count the comparisons made, and state the greatest number of comparisons quick sort could need for a list of 7 items. [2]</p>`,
        a:`<p><b>(a)</b> Pass 1 (pivot 5): $2, 1, 3, \\boxed{5}, 8, 9, 7$.</p>
        <p>Pass 2 (pivots 2 and 8): $1, \\boxed{2}, 3, \\boxed{5}, 7, \\boxed{8}, 9$.</p>
        <p>All the sub-lists now have one item, so the list is sorted: $1, 2, 3, 5, 7, 8, 9$.</p>
        <p><b>(b)</b> Pass 1: 6 comparisons (5 with each other item). Pass 2: 2 + 2 = 4. Total 10.</p>
        <p>Worst case (e.g. a list already in order, so each pivot only removes itself): $6 + 5 + 4 + 3 + 2 + 1 = 21$ comparisons, which is $\\tfrac12n(n - 1)$: quadratic order.</p>`,
        tip:'Keep the items that go into each sub-list in their original order, and mark every pivot once it is fixed in place.' }
    ], // end examples
  });
})();
