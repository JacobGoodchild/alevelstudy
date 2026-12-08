/* CS · Paper 1 · 4.3 Fundamentals of algorithms */
(function(){
  const C = Atlas.code;
  const net = (nodes, edges, opts) => {
    opts = opts || {};
    const segs = edges.map(([a,b,w,hl])=>{
      const [x1,y1]=nodes[a],[x2,y2]=nodes[b]; const d=Math.hypot(x2-x1,y2-y1), r=0.42;
      return { x1:x1+(x2-x1)*r/d, y1:y1+(y2-y1)*r/d, x2:x2-(x2-x1)*r/d, y2:y2-(y2-y1)*r/d, color:hl?'pos':'ink', width:hl?3:1.5, label:w!=null?String(w):undefined, cls:'box' };
    });
    const points = Object.entries(nodes).map(([k,[x,y]])=>({x,y,r:12,color:'acc',hollow:true}));
    const labels = Object.entries(nodes).map(([k,[x,y]])=>({x,y,html:'<b>'+k+'</b>'}));
    return { segs, points, labels };
  };
  const G = net({A:[1,4],B:[4,4.6],C:[7,4],D:[2.5,1.2],E:[6,1.2]}, [['A','B',4,1],['A','D',2],['B','C',3,1],['B','D',5],['C','E',1,1],['D','E',7]]);
  const lg = Math.log2;
  Atlas.register('cs/algorithms', {
    intro:'The standard algorithms you must be able to <b>trace</b> by hand: graph traversals (breadth-first, depth-first), tree traversals (pre-, in-, post-order), Reverse Polish evaluation, searching (linear, binary, binary tree) and sorting (bubble, merge), plus Dijkstra’s shortest path. Know each one’s time complexity and a typical use.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'gt', col:1, row:1, cls:'core', t:'Graph traversal', x:'BFS uses a queue · DFS uses a stack (or recursion)' },
        { id:'tt', col:2, row:1, cls:'core', t:'Tree traversal', x:'pre-order · in-order · post-order' },
        { id:'rpn', col:3, row:1, t:'Reverse Polish', x:'postfix: no brackets · evaluate with a stack' },
        { id:'srch', col:1, row:2, cls:'soft', t:'Searching', x:'linear O(n) · binary O(log n) · binary tree O(log n)' },
        { id:'sort', col:2, row:2, cls:'soft', t:'Sorting', x:'bubble O(n²) · merge O(n log n)' },
        { id:'dij', col:3, row:2, cls:'core', t:'Dijkstra', x:'shortest path from one start vertex, weighted graph' },
        { id:'dc', col:2, row:3, t:'Divide and conquer', x:'binary search, merge sort: halve the problem each time' },
      ],
      links:[ { from:'gt', to:'dij', label:'', bend:-20 }, { from:'tt', to:'rpn', label:'post-order gives RPN', strong:true }, { from:'srch', to:'dc', label:'' }, { from:'sort', to:'dc', label:'' }, { from:'tt', to:'srch', label:'' } ]
    },
    formulas:{ title:'Time complexities', hint:'Stated in the AQA spec', cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'Searching', items:[
          { id:'ls', tex:'\\text{linear search: } O(n)', label:'works on unsorted data', src:'memorise', display:false },
          { id:'bs', tex:'\\text{binary search: } O(\\log n)', label:'data must be sorted', src:'memorise', display:false },
          { id:'bt', tex:'\\text{binary tree search: } O(\\log n)', label:'if the tree is balanced', src:'memorise', display:false } ]},
        { id:'g2', col:2, row:1, title:'Sorting', items:[
          { id:'bu', tex:'\\text{bubble sort: } O(n^2)', label:'an example of an inefficient sort', src:'memorise', display:false },
          { id:'me', tex:'\\text{merge sort: } O(n\\log n)', label:'divide and conquer', src:'memorise', display:false } ]},
        { id:'g3', col:3, row:1, title:'Traversals', items:[
          { id:'bf', tex:'\\text{BFS / DFS: visit each vertex once}', label:'O(V + E) with an adjacency list (not required, but handy)', src:'derived', display:false } ]},
      ]
    },
    graphsTitle:'Traces and graphs', graphsHint:'Worked examples you can check by hand',
    graphs:[
      { title:'Comparisons needed: search', plot:{ w:320, h:230, x:[0,100], y:[0,100], xLabel:'$n$', yLabel:'steps',
          curves:[ { f:n=>n, color:'pos', label:'linear $n$', labelAt:70 }, { f:n=>n<1?0:Math.floor(lg(n))+1, from:1, n:400, color:'acc', label:'binary $\\lfloor\\log_2 n\\rfloor+1$', labelAt:60, labelY:16 } ],
          ticks:{ x:[25,50,75,100].map(v=>({v,label:String(v)})), y:[25,50,75,100].map(v=>({v,label:String(v)})) } },
        cap:'Worst case. Doubling $n$ doubles the linear search, but adds only <b>one</b> step to binary search.' },
      { title:'Comparisons needed: sort', plot:{ w:320, h:230, x:[0,64], y:[0,2000], xLabel:'$n$', yLabel:'steps',
          curves:[ { f:n=>n*(n-1)/2, color:'pos', label:'bubble $\\tfrac{n(n-1)}{2}$', labelAt:52 }, { f:n=>n<1?0:n*lg(n), from:1, color:'acc', label:'merge $\\approx n\\log_2 n$', labelAt:50, labelY:480 } ],
          ticks:{ x:[16,32,48,64].map(v=>({v,label:String(v)})), y:[500,1000,1500,2000].map(v=>({v,label:String(v)})) } },
        cap:'Worst-case comparisons. At $n = 64$: bubble 2016, merge about 384.' },
      { title:'Dijkstra from A (shortest path to E highlighted)', plot:Object.assign({ w:340, h:230, x:[0,8], y:[0,5.4], noAxes:true, margin:{l:8,r:8,t:8,b:8} }, G),
        cap:'Shortest A → E is A–B–C–E = 8, not A–D–E = 9.' },
      { kind:'html', html:`<div class="mini"><h3>Dijkstra trace (from A)</h3><div class="tablewrap"><table class="t">
        <tr><th>Visit (smallest unvisited)</th><th>A</th><th>B</th><th>C</th><th>D</th><th>E</th></tr>
        <tr><td>start</td><td><b>0</b></td><td>∞</td><td>∞</td><td>∞</td><td>∞</td></tr>
        <tr><td>A (0)</td><td>✓</td><td>4 (A)</td><td>∞</td><td>2 (A)</td><td>∞</td></tr>
        <tr><td>D (2)</td><td>✓</td><td>4 (A) — 2+5=7 is worse</td><td>∞</td><td>✓</td><td>9 (D)</td></tr>
        <tr><td>B (4)</td><td>✓</td><td>✓</td><td>7 (B)</td><td>✓</td><td>9 (D)</td></tr>
        <tr><td>C (7)</td><td>✓</td><td>✓</td><td>✓</td><td>✓</td><td><b>8 (C)</b> — 7+1 beats 9</td></tr>
        <tr><td>E (8)</td><td>✓</td><td>✓</td><td>✓</td><td>✓</td><td>✓</td></tr></table></div>
        <p class="note">Brackets show the previous vertex. Backtrack from E: E ← C ← B ← A. You won’t be asked to recall the steps, only to trace them. Uses: satnav routes, network routing (e.g. OSPF).</p></div>` },
      { kind:'html', html:`<div class="cols2">
        <div class="mini"><h3>BFS and DFS on the graph above</h3><ul>
          <li><b>Breadth-first</b> from A (queue, neighbours alphabetical): <b>A, B, D, C, E</b>. Visits all neighbours first, then their neighbours. Gives the shortest path in an <b>unweighted</b> graph.</li>
          <li><b>Depth-first</b> from A (stack/recursion): <b>A, B, C, E, D</b>. Goes as deep as it can, then backtracks. Use: navigating a maze.</li></ul></div>
        <div class="mini"><h3>Tree traversals on the BST 50, 30, 70, 20, 40, 80</h3><ul>
          <li><b>Pre-order</b> (node, left, right): 50 30 20 40 70 80 — use: copying a tree.</li>
          <li><b>In-order</b> (left, node, right): 20 30 40 50 70 80 — use: outputs a BST in ascending order.</li>
          <li><b>Post-order</b> (left, right, node): 20 40 30 80 70 50 — use: infix → RPN, emptying (deleting) a tree.</li></ul></div>
      </div>` },
      { kind:'html', html:`<div class="cols2">
        <div class="mini"><h3>Reverse Polish</h3><p>Infix $(3 + 4) \\times 2$ → RPN <code>3 4 + 2 ×</code>. Infix $a + b \\times c$ → <code>a b c × +</code>.</p>
          <div class="tablewrap" style="margin-top:8px"><table class="t"><tr><th>Read</th><th>Action</th><th>Stack</th></tr>
          <tr><td>3</td><td>push</td><td>3</td></tr><tr><td>4</td><td>push</td><td>3 4</td></tr><tr><td>+</td><td>pop 4, 3; push 7</td><td>7</td></tr>
          <tr><td>2</td><td>push</td><td>7 2</td></tr><tr><td>×</td><td>pop 2, 7; push 14</td><td>14</td></tr></table></div>
          <p class="note">No brackets needed, and it evaluates with a simple stack — used by stack-based interpreters such as PostScript and bytecode.</p></div>
        <div class="mini"><h3>Binary search for 23</h3><p>List (index 0–9): 2 5 8 12 16 23 38 56 72 91</p>
          <div class="tablewrap" style="margin-top:8px"><table class="t"><tr><th>low</th><th>high</th><th>mid</th><th>item</th><th>action</th></tr>
          <tr><td>0</td><td>9</td><td>4</td><td>16</td><td>16 &lt; 23 → low = 5</td></tr>
          <tr><td>5</td><td>9</td><td>7</td><td>56</td><td>56 &gt; 23 → high = 6</td></tr>
          <tr><td>5</td><td>6</td><td>5</td><td>23</td><td>found</td></tr></table></div>
          <p class="note">mid = (low + high) DIV 2. Three comparisons instead of six for linear search.</p></div>
      </div>` },
      { kind:'html', html:`<div class="cols2">
        <div class="mini"><h3>Bubble sort: 5 1 4 2 8</h3><ul><li>Pass 1: 1 4 2 5 8 (5 moves right until it meets the larger 8; after each pass the largest unsorted item is in its final place)</li><li>Pass 2: 1 2 4 5 8</li><li>Pass 3: no swaps → stop (with the swap flag improvement)</li></ul></div>
        <div class="mini"><h3>Merge sort: 38 27 43 3 9 82 10</h3><ul><li>Split down to single items: [38] [27] [43] [3] [9] [82] [10]</li><li>Merge pairs: [27 38] [3 43] [9 82] [10]</li><li>Merge: [3 27 38 43] [9 10 82]</li><li>Merge: [3 9 10 27 38 43 82]</li></ul></div>
      </div>` },
      { kind:'html', html:`<div class="cols2">
        ${C(`
          static int BinarySearch(int[] a, int target)
          {
              int low = 0, high = a.Length - 1;
              while (low <= high)
              {
                  int mid = (low + high) / 2;
                  if (a[mid] == target) return mid;
                  if (a[mid] < target) low = mid + 1;
                  else high = mid - 1;
              }
              return -1;   // not found
          }`, 'Binary search')}
        ${C(`
          static void BubbleSort(int[] a)
          {
              bool swapped = true;
              int n = a.Length;
              while (swapped)
              {
                  swapped = false;
                  for (int i = 0; i < n - 1; i++)
                      if (a[i] > a[i + 1])
                      {
                          int t = a[i]; a[i] = a[i + 1]; a[i + 1] = t;
                          swapped = true;
                      }
                  n--;   // the largest is now in place
              }
          }`, 'Bubble sort with a swap flag')}
      </div>` },
    ],
    defs:[
      { term:'Breadth-first search', def:'Visits all of a vertex’s neighbours before moving further away, using a queue. Finds the shortest path in an unweighted graph.' },
      { term:'Depth-first search', def:'Follows one branch as far as possible before backtracking, using a stack (or recursion). E.g. navigating a maze.' },
      { term:'Reverse Polish notation', def:'Postfix notation: operators come after their operands. Eliminates the need for brackets and is suitable for evaluation using a stack.', ref:'4.3.3' },
      { term:'Divide and conquer', def:'Repeatedly split a problem into smaller sub-problems, solve them, then combine the results — e.g. merge sort, binary search.' },
      { term:'Dijkstra’s algorithm', def:'Finds the shortest path from a start vertex to every other vertex in a weighted graph (with no negative weights), by repeatedly fixing the unvisited vertex with the smallest known distance.' },
    ],
    examples:[
{ title:'Binary search trace', marks:4, source:'In the style of AQA 7517/1',
        q:`<p>Trace a binary search for 41 in the sorted list [3, 8, 15, 22, 29, 36, 41, 50, 57] (indexes 0–8), using mid = (low + high) DIV 2.</p>`,
        a:`<div class="tablewrap"><table class="t"><tr><th>low</th><th>high</th><th>mid</th><th>list[mid]</th><th>action</th></tr>
        <tr><td>0</td><td>8</td><td>4</td><td>29</td><td>41 > 29 → low = 5</td></tr>
        <tr><td>5</td><td>8</td><td>6</td><td>41</td><td>found at index 6</td></tr></table></div>`,
        tip:'Binary search is $O(\\log n)$ but needs the list sorted first.' },
      { title:'Dijkstra’s algorithm', marks:5, source:'In the style of AQA 7517/1',
        q:`<p>Edges: A–B 4, A–C 1, C–B 2, B–D 5, C–D 8, D–E 3. Use Dijkstra’s algorithm from A to find the shortest distance to each vertex and the route to E.</p>`,
        a:`<p>Visit A (0): C = 1, B = 4. Visit C (1): B = min(4, 1 + 2) = 3, D = 9. Visit B (3): D = min(9, 3 + 5) = 8. Visit D (8): E = 11. Visit E.</p>
        <p>Distances: A 0, C 1, B 3, D 8, E 11. Route A → C → B → D → E.</p>`,
        tip:'Always visit the unvisited vertex with the smallest current distance next; record each vertex’s previous vertex to rebuild the route.' },
      { title:'Merge sort', marks:3, source:'In the style of AQA 7517/1',
        q:`<p>State the time complexity of merge sort and bubble sort, and explain why merge sort is better for large lists.</p>`,
        a:`<p>Merge sort $O(n\\log n)$; bubble sort $O(n^2)$. The list is halved $\\log n$ times and each level does about $n$ work merging, so time grows much more slowly than $n^2$ as $n$ grows. (Merge sort needs extra memory for the merged lists.)</p>`,
        tip:'Give the complexity <i>and</i> the reason in terms of how the work grows.' },
{ title:'Bubble sort with a swapped flag', marks:4, source:'In the style of AQA 7517/1',
        q:`<p>A bubble sort that stops when a pass makes no swaps is used on [5, 1, 4, 2, 8]. Give the list after each pass, and say how many passes are made in total.</p>`,
        a:`<p>Pass 1: 5↔1, 5↔4, 5↔2, (5, 8 fine) → [1, 4, 2, 5, 8]. 3 swaps.</p>
        <p>Pass 2: (1, 4 fine), 4↔2, rest fine → [1, 2, 4, 5, 8]. 1 swap.</p>
        <p>Pass 3: no swaps, so the flag stays false and the sort stops.</p>
        <p>3 passes in total. The list was sorted after pass 2, but the computer only knows that once a pass makes no swaps.</p>`,
        tip:'After each pass the largest remaining item has bubbled to the end, so the sorted part grows from the right.' }
    ], // end examples
  });
})();
