/* CS · Paper 1 · 4.2.4–4.2.8 Graphs, trees, hash tables, dictionaries, vectors */
(function(){
  // node-link drawing helper: nodes {id:[x,y]}, edges [[a,b,label]], directed?
  const net = (nodes, edges, opts) => {
    opts = opts || {};
    const segs = edges.map(([a,b,w])=>{
      const [x1,y1]=nodes[a],[x2,y2]=nodes[b]; const d=Math.hypot(x2-x1,y2-y1), r=0.42;
      return { x1:x1+(x2-x1)*r/d, y1:y1+(y2-y1)*r/d, x2:x2-(x2-x1)*r/d, y2:y2-(y2-y1)*r/d, color:'ink', width:1.5, arrow:!!opts.directed, label:w!=null?String(w):undefined, cls:'box' };
    });
    const points = Object.entries(nodes).map(([k,[x,y]])=>({x,y,r:12,color:opts.color||'acc',hollow:true}));
    const labels = Object.entries(nodes).map(([k,[x,y]])=>({x,y,html:'<b>'+k+'</b>'}));
    return { segs, points, labels };
  };
  const G = net({A:[1,4],B:[4,4.6],C:[7,4],D:[2.5,1.2],E:[6,1.2]}, [['A','B',4],['A','D',2],['B','C',3],['B','D',5],['C','E',1],['D','E',6]]);
  const T = net({50:[5,5.3],30:[2.6,3.6],70:[7.4,3.6],20:[1.3,1.8],40:[3.9,1.8],80:[8.7,1.8]}, [['50','30'],['50','70'],['30','20'],['30','40'],['70','80']]);
  const box = (x0,x1,y0, extra) => { const w=320,h=300,m={l:24,r:20,t:20,b:24}; const y1=y0+(x1-x0)*(h-m.t-m.b)/(w-m.l-m.r); return Object.assign({w,h,x:[x0,x1],y:[y0,y1],margin:m}, extra||{}); };
  Atlas.register('cs/graphs-trees', {
    intro:'Some data is about <b>relationships</b>: who’s connected to whom, which road joins which town. A <b>graph</b> stores that. A <b>tree</b> is a graph with no cycles — great for hierarchies and fast searching. A <b>hash table</b> jumps straight to where a key’s value is stored, and a <b>dictionary</b> is the key → value idea in general. A <b>vector</b> is a list of numbers you can add, scale and dot together.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'g', col:1, row:1, cls:'core', t:'Graph', x:'vertices + edges · weighted? directed?' },
        { id:'rep', col:1, row:2, t:'Representation', x:'adjacency matrix · adjacency list' },
        { id:'tree', col:2, row:1, cls:'core', t:'Tree', x:'connected, undirected, no cycles' },
        { id:'rt', col:2, row:2, t:'Rooted / binary tree', x:'root, parent, child · at most two children' },
        { id:'bst', col:2, row:3, cls:'soft', t:'Binary search tree', x:'left < node < right · search O(log n)' },
        { id:'hash', col:3, row:1, cls:'core', t:'Hash table', x:'hash(key) → index · collisions → rehash' },
        { id:'dict', col:3, row:2, t:'Dictionary', x:'key–value pairs, look up by key' },
        { id:'vec', col:3, row:3, cls:'soft', t:'Vector', x:'list / array / dictionary / function · add, scale, dot' },
      ],
      links:[ { from:'g', to:'rep', label:'' }, { from:'g', to:'tree', label:'special case', strong:true }, { from:'tree', to:'rt', label:'' }, { from:'rt', to:'bst', label:'' }, { from:'hash', to:'dict', label:'implements' }, { from:'dict', to:'vec', label:'can represent' } ]
    },
    formulas:{ title:'Key rules', hint:'Hashing and vectors', cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'Hashing', items:[
          { id:'h1', tex:'\\text{index} = \\text{key} \\bmod \\text{table size}', label:'a simple hash function (often a prime table size)', src:'memorise', display:false },
          { id:'h2', tex:'\\text{next} = (\\text{index}+1) \\bmod \\text{size}', label:'rehash by linear probing: try the next slot', src:'memorise', display:false } ]},
        { id:'g2', col:2, row:1, title:'Vector operations', items:[
          { id:'v1', tex:'\\mathbf{u}+\\mathbf{v},\\ \\ k\\mathbf{u}', label:'addition = translation; scalar multiplication = scaling', src:'memorise' },
          { id:'v2', tex:'\\mathbf{u}\\cdot\\mathbf{v}=u_1v_1+u_2v_2+\\dots+u_nv_n', label:'dot (scalar) product', src:'memorise' },
          { id:'v3', tex:'\\cos\\theta=\\frac{\\mathbf{u}\\cdot\\mathbf{v}}{|\\mathbf{u}||\\mathbf{v}|}', label:'application: angle between vectors', src:'derived' } ]},
        { id:'g3', col:3, row:1, title:'Convex combination', items:[
          { id:'cc', tex:'\\alpha\\mathbf{u}+\\beta\\mathbf{v},\\ \\ \\alpha,\\beta\\ge0,\\ \\alpha+\\beta=1', label:'a point on the line segment between u and v', src:'memorise' } ]},
      ],
      links:[ { from:'h1', to:'h2', label:'collision?' }, { from:'v2', to:'v3', label:'' } ]
    },
    graphsTitle:'Diagrams', graphsHint:'Same graph, two representations',
    graphs:[
      { title:'Weighted, undirected graph', plot:Object.assign({ w:340, h:230, x:[0,8], y:[0,5.4], noAxes:true, margin:{l:8,r:8,t:8,b:8} }, G) ,
        cap:'5 vertices, 6 edges. Typical uses: road maps, networks, social links, web pages and hyperlinks.' },
      { kind:'html', html:`<div class="cols2"><div class="mini"><h3>Adjacency matrix</h3><div class="tablewrap"><table class="t">
          <tr><th></th><th>A</th><th>B</th><th>C</th><th>D</th><th>E</th></tr>
          <tr><th>A</th><td>–</td><td>4</td><td>–</td><td>2</td><td>–</td></tr>
          <tr><th>B</th><td>4</td><td>–</td><td>3</td><td>5</td><td>–</td></tr>
          <tr><th>C</th><td>–</td><td>3</td><td>–</td><td>–</td><td>1</td></tr>
          <tr><th>D</th><td>2</td><td>5</td><td>–</td><td>–</td><td>6</td></tr>
          <tr><th>E</th><td>–</td><td>–</td><td>1</td><td>6</td><td>–</td></tr></table></div>
          <p class="note">Undirected → symmetric about the diagonal. Unweighted graphs use 1/0.</p></div>
        <div class="mini"><h3>Adjacency list</h3><div class="tablewrap"><table class="t">
          <tr><th>Vertex</th><th>Adjacent (weight)</th></tr>
          <tr><td>A</td><td>B(4), D(2)</td></tr><tr><td>B</td><td>A(4), C(3), D(5)</td></tr><tr><td>C</td><td>B(3), E(1)</td></tr><tr><td>D</td><td>A(2), B(5), E(6)</td></tr><tr><td>E</td><td>C(1), D(6)</td></tr></table></div>
          <p class="note">Only stores edges that exist.</p></div></div>` },
      { title:'Binary search tree', plot:Object.assign({ w:340, h:220, x:[0,10], y:[0.8,6.2], noAxes:true, margin:{l:8,r:8,t:8,b:8} }, T),
        cap:'Inserted in the order 50, 30, 70, 20, 40, 80. Each node: smaller values to the left, larger to the right. 50 is the root; 20, 40, 80 are leaves.' },
      { title:'Vectors as arrows', plot:box(-0.5,5.5,-0.5,{ xLabel:'', yLabel:'',
          segs:[ {x1:0,y1:0,x2:2,y2:3,arrow:true,color:'pos',width:2.2},
                 {x1:0,y1:0,x2:3,y2:1,arrow:true,color:'neg',width:2.2},
                 {x1:2,y1:3,x2:5,y2:4,arrow:true,color:'neg',width:1.5,dash:true},
                 {x1:0,y1:0,x2:5,y2:4,arrow:true,color:'acc',width:2.2} ],
          labels:[{x:0.55,y:2.3,html:'$\\mathbf{u} = [2, 3]$',cls:'small'},{x:2.2,y:0.4,html:'$\\mathbf{v} = [3, 1]$',cls:'small'},{x:4.1,y:2.55,html:'$\\mathbf{u}+\\mathbf{v}=[5,4]$',cls:'small'}],
          ticks:{ x:[1,2,3,4,5].map(v=>({v,label:String(v)})), y:[1,2,3,4,5].map(v=>({v,label:String(v)})) } }),
        cap:'Adding is “follow one arrow then the other” (translation). $\\mathbf{u}\\cdot\\mathbf{v} = 2\\times3 + 3\\times1 = 9$.' },
      { kind:'html', html:`<div class="cols2"><div class="mini"><h3>Hash table: key mod 7, linear probing</h3><div class="tablewrap"><table class="t">
          <tr><th>Insert</th><th>key mod 7</th><th>Stored at</th></tr>
          <tr><td>15</td><td>1</td><td>1</td></tr><tr><td>23</td><td>2</td><td>2</td></tr><tr><td>8</td><td>1 — collision with 15</td><td>try 2 — taken, try <b>3</b></td></tr><tr><td>20</td><td>6</td><td>6</td></tr></table></div>
          <p class="note">To find 8: hash to 1, not there, keep probing until found or an empty slot. Other fixes: a bigger table, a better hash function, or chaining (a list at each slot).</p></div>
        <div class="mini"><h3>Dictionary for information retrieval</h3><p>“The green, green grass grows”, ignoring case, becomes</p><p style="margin-top:6px"><code>{'grass': 1, 'green': 2, 'grows': 1, 'the': 1}</code></p>
          <p style="margin-top:8px">In C#: <code>var d = new Dictionary&lt;string,int&gt;(); d["green"] = 2;</code>. A vector can be stored as a dictionary too: <code>{0: 2.0, 1: 3.14159, 2: -1.0, 3: 2.718281828}</code>.</p></div></div>` },
    ],
    defs:[
      { term:'Graph', def:'A set of vertices (nodes) connected by edges (arcs), used to represent complex relationships.', ref:'4.2.4' },
      { term:'Weighted graph', def:'A graph where each edge has a value (weight), e.g. a distance or cost.' },
      { term:'Directed / undirected graph', def:'In a directed graph edges have a direction (one-way); in an undirected graph each edge can be travelled both ways.' },
      { term:'Tree', def:'A connected, undirected graph with no cycles. (It does not have to have a root.)', ref:'4.2.5' },
      { term:'Rooted tree', def:'A tree in which one vertex has been designated as the root. It has parent–child relationships; the root is the only node with no parent and all other nodes are descendants of the root.', ref:'4.2.5' },
      { term:'Binary tree', def:'A rooted tree in which each node has at most two children.', ref:'4.2.5' },
      { term:'Hash table', def:'A data structure that creates a mapping between keys and values, using a hash function to calculate where each key’s value is stored.', ref:'4.2.6' },
      { term:'Collision', def:'When two key values compute the same hash. Handled by rehashing (e.g. trying the next free slot).', ref:'4.2.6' },
      { term:'Dictionary', def:'A collection of key–value pairs in which the value is accessed via the associated key.', ref:'4.2.7' },
      { term:'Vector', def:'An ordered list of numbers all drawn from the same field (e.g. ℝ). A 4-vector over ℝ is written ℝ⁴; it can be seen as a function from {0, 1, 2, 3} to ℝ.', ref:'4.2.8' },
    ],
    extras:[
      { title:'Matrix or list?', html:`<div class="tablewrap"><table class="t">
        <tr><th></th><th>Adjacency matrix</th><th>Adjacency list</th></tr>
        <tr><td>Memory</td><td>Always $n^2$ cells — wasteful for sparse graphs</td><td>Only the edges that exist — good for sparse graphs</td></tr>
        <tr><td>Is there an edge A–B?</td><td>Instant: look up one cell</td><td>Must search A’s list</td></tr>
        <tr><td>Best for</td><td>Dense graphs, lots of edge queries</td><td>Sparse graphs, few edges</td></tr></table></div>
        <div class="cols2" style="margin-top:12px"><div class="mini"><h3>Uses of rooted trees</h3><ul><li>File systems (folders)</li><li>Binary search trees for fast lookup</li><li>Expression (syntax) trees in compilers</li><li>Decision trees</li></ul></div>
        <div class="mini"><h3>Uses of hash tables</h3><ul><li>Database indexing</li><li>Caches</li><li>Symbol tables in compilers</li><li>Implementing dictionaries</li></ul></div></div>` }
    ],
    examples:[
{ title:'Binary search tree and traversals', marks:5, source:'In the style of AQA 7517/1',
        q:`<p>Insert 50, 30, 70, 20, 40, 60, 80 in that order into an empty binary search tree. Give the pre-order, in-order and post-order traversals.</p>`,
        a:`<p>Root 50; left 30 (children 20, 40); right 70 (children 60, 80).</p>
        <p>Pre-order (root, left, right): 50, 30, 20, 40, 70, 60, 80.</p>
        <p>In-order (left, root, right): 20, 30, 40, 50, 60, 70, 80 — sorted order.</p>
        <p>Post-order (left, right, root): 20, 40, 30, 60, 80, 70, 50.</p>`,
        tip:'Uses: in-order outputs a BST in order; post-order deletes a tree / evaluates expression trees; pre-order copies a tree.' },
      { title:'Graph representations', marks:3, source:'In the style of AQA 7517/1',
        q:`<p>Explain when an adjacency list is a better choice than an adjacency matrix.</p>`,
        a:`<p>When the graph is <b>sparse</b> (few edges): a list stores only the edges that exist, saving memory, whereas a matrix always stores $n^2$ entries. A matrix is better when the graph is dense, or when you often need to test quickly whether a particular edge exists.</p>`,
        tip:'Always link the choice to how many edges there are and what operations you need.' },
{ title:'Breadth-first and depth-first traversal', marks:4, source:'In the style of AQA 7517/1',
        q:`<p>A graph is stored as an adjacency list: A: B, C &nbsp;·&nbsp; B: A, D &nbsp;·&nbsp; C: A, D, E &nbsp;·&nbsp; D: B, C &nbsp;·&nbsp; E: C. Starting at A and visiting neighbours in the order listed, give the order nodes are visited in (a) a breadth-first traversal [2] (b) a depth-first traversal. [2]</p>`,
        a:`<p><b>(a)</b> Breadth-first (uses a <b>queue</b>): visit all of A’s neighbours first, then theirs. <b>A, B, C, D, E</b>.</p>
        <p><b>(b)</b> Depth-first (uses a <b>stack</b> or recursion): go as deep as possible before backtracking. A → B → D → C → E: <b>A, B, D, C, E</b>.</p>`,
        tip:'Breadth-first finds the shortest path in an unweighted graph. Depth-first is used for things like navigating a maze.' },
{ title:'Expression trees and Reverse Polish', marks:4, source:'In the style of AQA 7517/1',
        q:`<p>Describe the expression tree for (3 + 4) × (5 − 1). Give its post-order and in-order traversals, and explain why the in-order output is a problem.</p>`,
        a:`<p>Root ×; left child + (with leaves 3 and 4); right child − (with leaves 5 and 1).</p>
        <p>Post-order: 3 4 + 5 1 − × — this is Reverse Polish, and it evaluates to 7 × 4 = 28.</p>
        <p>In-order: 3 + 4 × 5 − 1. The brackets are lost, so read with normal precedence it gives 3 + 20 − 1 = 22, not 28.</p>`,
        tip:'Post-order gives Reverse Polish, which never needs brackets. In-order only works if you add a bracket round every operator.' }
    ], // end examples
  });
})();
