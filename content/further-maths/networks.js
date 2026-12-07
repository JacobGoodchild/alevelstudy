/* Further Maths · Y433 Modelling with Algorithms · Networks */
(function(){
  // A small network: positions and weighted edges
  const V = { A:[0,2], B:[2,3.2], C:[2,0.8], D:[4,2.6], E:[4,0.4], F:[6,1.6] };
  const E = [['A','B',4],['A','C',3],['B','C',2],['B','D',5],['C','D',6],['C','E',7],['D','E',3],['D','F',4],['E','F',5]];
  const mst = new Set(['B-C','A-C','D-E','D-F','B-D']); // Kruskal: 2,3,3,4, then 4 (A-B) makes a cycle → 5 (B-D)
  const segs = E.map(([a,b,w])=>({ x1:V[a][0],y1:V[a][1],x2:V[b][0],y2:V[b][1], color: mst.has(a+'-'+b)?'acc':'soft', width: mst.has(a+'-'+b)?3:1.4,
    dash: !mst.has(a+'-'+b) }));
  const wl = E.map(([a,b,w])=>({ x:(V[a][0]+V[b][0])/2, y:(V[a][1]+V[b][1])/2, html:String(w), cls:'small box' }));
  const pts = Object.entries(V).map(([k,[x,y]])=>({ x,y,r:9,color:'ink',label:`<b style="color:#fff">${k}</b>`,dx:0,dy:0 }));
  // Gantt / cascade chart for a small project
  const acts = [['A',0,4,true],['B',0,3,false],['C',4,6,false],['D',4,9,true],['E',3,5,false],['F',9,11,true]];
  Atlas.register('further-maths/networks', {
    intro:'Lots of real problems are “dots joined by lines”: cables between towns, roads, tasks that must follow other tasks, pipes carrying flow. Once drawn as a network, a standard algorithm does the work: <b>Kruskal/Prim</b> for the cheapest connection, <b>Dijkstra</b> for the shortest route, <b>critical path analysis</b> for project timing, and <b>max flow–min cut</b> for capacity.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'g', col:2, row:1, cls:'core', t:'Graphs and networks', x:'vertices, edges, weights · digraphs' },
        { id:'mst', col:1, row:2, cls:'soft', t:'Minimum spanning tree', x:'Kruskal (graph) · Prim (graph or table)' },
        { id:'sp', col:2, row:2, cls:'soft', t:'Shortest path', x:'Dijkstra · permanent labels' },
        { id:'cpa', col:3, row:2, cls:'soft', t:'Critical path analysis', x:'activity-on-arc · forward/backward passes · float' },
        { id:'flow', col:2, row:3, cls:'soft', t:'Network flows', x:'source S, sink T · cuts · max flow = min cut' },
        { id:'lp', col:3, row:3, t:'Formulate as an LP', x:'for problems too big to do by hand' },
        { id:'cx', col:1, row:3, t:'Complexity', x:'all three algorithms are quadratic' },
      ],
      links:[
        { from:'g', to:'mst', label:'' }, { from:'g', to:'sp', label:'' }, { from:'g', to:'cpa', label:'' }, { from:'g', to:'flow', label:'' },
        { from:'mst', to:'cx', label:'' }, { from:'flow', to:'lp', label:'' }, { from:'cpa', to:'lp', label:'longest path' },
      ]
    },
    formulas:{ cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'Trees and complexity', items:[
          { id:'tree', tex:'\\text{spanning tree on } n \\text{ vertices has } n-1 \\text{ edges}', label:'', src:'memorise', display:false },
          { id:'cx', tex:'\\text{Kruskal, Prim}: O(e^2);\\ \\ \\text{Dijkstra}: O(n^2)', label:'$e$ = edges, $n$ = vertices', src:'memorise' } ]},
        { id:'g2', col:2, row:1, title:'Critical path', items:[
          { id:'tf', tex:'\\text{total float}=\\text{LFT}_j-\\text{EST}_i-\\text{duration}', label:'for activity $(i,j)$: latest finish − earliest start − duration', src:'memorise' },
          { id:'if', tex:'\\text{independent float}=\\max(0,\\ \\text{EST}_j-\\text{LFT}_i-\\text{duration})', label:'float available whatever happens elsewhere', src:'memorise' },
          { id:'inf', tex:'\\text{interfering float}=\\text{total float}-(\\text{EST}_j-\\text{EST}_i-\\text{duration})', label:'= LFT$_j$ − EST$_j$ (the bit shared with later activities)', src:'memorise' } ]},
        { id:'g3', col:3, row:1, title:'Flows', items:[
          { id:'cons', tex:'\\text{flow in}=\\text{flow out}', label:'at every vertex except S and T', src:'memorise', display:false },
          { id:'cut', tex:'\\text{capacity of cut}=\\sum\\text{capacities of arcs from S-side to T-side}', label:'arcs from T-side back to S-side count 0', src:'memorise', display:false },
          { id:'mfmc', tex:'\\text{flow}=\\text{cut capacity}\\Rightarrow \\text{both optimal}', label:'maximum flow / minimum cut theorem', src:'memorise' } ]},
      ],
      links:[ { from:'tf', to:'if', label:'' }, { from:'if', to:'inf', label:'' }, { from:'cut', to:'mfmc', label:'', strong:true } ],
      note:'Critical activities have zero total float; the critical path is the <b>longest</b> path through the network, and its length is the minimum project time.'
    },
    graphs:[
      { title:'Kruskal’s algorithm', plot:{ w:340, h:220, x:[-0.5,6.5], y:[-0.2,3.8], noAxes:true, segs, labels: wl, points: pts },
        cap:'Pick edges shortest first, skipping any that make a cycle: BC 2, AC 3, DE 3, DF 4, (AB 4 skipped — cycle), BD 5. Total weight 17. Solid = tree.' },
      { title:'Cascade (Gantt) chart', plot:{ w:340, h:220, x:[0,12], y:[0,6.8], xLabel:'time', yLabel:'',
          segs: acts.map(([n,s,f,c],i)=>({x1:s,y1:6-i,x2:f,y2:6-i,color:c?'pos':'soft',width:12})),
          labels: acts.map(([n,s,f,c],i)=>({x:s-0.4,y:6-i,html:`<b>${n}</b>`,cls:'small'})),
          ticks:{ x:[2,4,6,8,10].map(v=>({v,label:String(v)})) } },
        cap:'Each activity drawn from its earliest start. Red = critical; grey = non-critical (A → D → F, 11 units). Non-critical activities can slide right within their float without delaying the project.' },
    ],
    defs:[
      { term:'Tree', def:'A connected graph with no cycles.' },
      { term:'Spanning tree', def:'A tree that includes every vertex of the graph.' },
      { term:'Order (degree) of a vertex', def:'The number of edges meeting at the vertex.' },
      { term:'Bipartite graph', def:'A graph whose vertices split into two sets with every edge joining a vertex in one set to a vertex in the other.' },
      { term:'Cut', def:'A partition of the vertices into two sets, one containing S and the other T (or equivalently the set of arcs joining them).' },
      { term:'Critical activity', def:'An activity with zero total float: any delay to it delays the whole project.' },
    ],
    defsHint:'Language you need to use correctly.',
    examples:[
{ title:'Shortest path and minimum spanning tree', marks:8, source:'In the style of OCR MEI Further Maths Y433 Modelling with Algorithms',
        q:`<p>A network has arcs: AB 4, AC 2, BC 1, BD 5, CD 8, CE 10, DE 2, DF 6, EF 3. (a) Use Dijkstra’s algorithm to find the shortest route from A to F. [4] (b) Use Kruskal’s algorithm to find a minimum spanning tree and its weight. [4]</p>`,
        a:`<p><b>(a)</b> Permanent labels in order: A 0, C 2, B 3 (via C), D 8 (via B), E 10 (via D), F 13 (via E; via D would be 14).</p>
        <p>Shortest route A–C–B–D–E–F, length 13.</p>
        <p><b>(b)</b> Arcs in order: BC 1 ✓, AC 2 ✓, DE 2 ✓, EF 3 ✓, AB 4 ✗ (cycle), BD 5 ✓ — 5 arcs for 6 vertices, done. Weight $= 1 + 2 + 2 + 3 + 5 = 13$.</p>`,
        tip:'Show working values and the order of labelling, not just the answer. A spanning tree on $n$ vertices has $n - 1$ arcs.' },
      { title:'Critical path analysis', marks:6, source:'In the style of OCR MEI Further Maths Y433',
        q:`<p>Activities (duration in days, prerequisites): A 3 (—), B 4 (—), C 2 (A), D 5 (A, B), E 3 (C, D). Find the early and late start times, the critical path and the minimum completion time, and the total float of A and C.</p>`,
        a:`<p>Early starts: A 0, B 0, C 3, D 4, E 9. Project takes $9 + 3 = 12$ days.</p>
        <p>Late starts (backwards from 12): E 9, D 4, C 7, B 0, A $\\min(7, 4) - 3 = 1$.</p>
        <p>Critical activities (zero float): B, D, E. Critical path B–D–E, 12 days. Total float: A $= 1$ day, C $= 4$ days.</p>`,
        tip:'Forward pass: take the maximum. Backward pass: take the minimum.' },
{ title:'Prim’s algorithm on a table', marks:4, source:'In the style of OCR MEI Further Maths Y433',
        q:`<p>The table shows distances (km) between five villages.</p>
        <div class="tablewrap"><table class="t"><tr><th></th><th>A</th><th>B</th><th>C</th><th>D</th><th>E</th></tr>
        <tr><th>A</th><td>–</td><td>8</td><td>5</td><td>9</td><td>12</td></tr>
        <tr><th>B</th><td>8</td><td>–</td><td>4</td><td>7</td><td>6</td></tr>
        <tr><th>C</th><td>5</td><td>4</td><td>–</td><td>10</td><td>11</td></tr>
        <tr><th>D</th><td>9</td><td>7</td><td>10</td><td>–</td><td>3</td></tr>
        <tr><th>E</th><td>12</td><td>6</td><td>11</td><td>3</td><td>–</td></tr></table></div>
        <p>Use Prim’s algorithm, starting at A, to find a minimum connector. Show the order in which you choose the arcs and give its total length.</p>`,
        a:`<p>Start with A. Each step adds the shortest arc from any chosen vertex to any unchosen one:</p>
        <ol><li>AC (5)</li><li>CB (4)</li><li>BE (6), the shortest from {A, B, C}, beating BD (7)</li><li>ED (3)</li></ol>
        <p>Total length $= 5 + 4 + 6 + 3 = 18$ km.</p>`,
        tip:'In table form: cross out the row of each new vertex, label its column, then look down all the labelled columns for the smallest number left.' }
    ], // end examples
  });
})();
