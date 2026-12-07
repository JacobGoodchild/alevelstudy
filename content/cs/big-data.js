/* CS · Paper 2 · 4.11 Big Data */
(function(){
  const net = (nodes, edges) => ({
    segs: edges.map(([a,b,lab])=>{ const [x1,y1]=nodes[a],[x2,y2]=nodes[b]; const d=Math.hypot(x2-x1,y2-y1), r=0.55;
      return { x1:x1+(x2-x1)*r/d, y1:y1+(y2-y1)*r/d, x2:x2-(x2-x1)*r/d, y2:y2-(y2-y1)*r/d, color:'ink', width:1.5, arrow:true, label:lab, cls:'box' }; }),
    points: Object.values(nodes).map(([x,y])=>({x,y,r:18,color:'acc',hollow:true})),
    labels: Object.entries(nodes).map(([k,[x,y]])=>({x,y,html:'<b>'+k+'</b>',cls:'small'})) });
  const G = net({ Ann:[1.3,3.4], Raj:[6.7,3.4], Post:[4,1.1] }, [['Ann','Raj','follows'],['Raj','Post','wrote'],['Ann','Post','likes']]);
  Atlas.register('cs/big-data', {
    intro:'“Big Data” is data that won’t fit the usual containers. It is described by the three Vs: <b>volume</b> (too big for one server), <b>velocity</b> (streaming in fast, needing a response in milliseconds to seconds) and <b>variety</b> (structured, unstructured, text, video…). The hardest part is the <b>lack of structure</b>: relational databases don’t fit, so we use <b>distributed processing</b>, <b>functional programming</b> and <b>machine learning</b> to find patterns.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'vol', col:1, row:1, cls:'core', t:'Volume', x:'too big to fit on a single server' },
        { id:'vel', col:2, row:1, cls:'core', t:'Velocity', x:'streaming data · respond in ms to s' },
        { id:'var', col:3, row:1, cls:'core', t:'Variety', x:'structured, unstructured, text, multimedia' },
        { id:'dist', col:1, row:2, t:'Distributed processing', x:'spread across many machines' },
        { id:'fp', col:2, row:2, t:'Functional programming', x:'immutable data · statelessness · higher-order functions' },
        { id:'ml', col:3, row:2, t:'Machine learning', x:'discern patterns, extract useful information' },
        { id:'fact', col:1, row:3, cls:'soft', t:'Fact-based model', x:'each fact = one piece of information, timestamped, never changed' },
        { id:'gs', col:2, row:3, cls:'soft', t:'Graph schema', x:'nodes · edges · properties' },
      ],
      links:[ { from:'vol', to:'dist', label:'' }, { from:'dist', to:'fp', label:'easier to get right', strong:true }, { from:'var', to:'ml', label:'' }, { from:'vel', to:'fp', label:'' }, { from:'dist', to:'fact', label:'' }, { from:'fact', to:'gs', label:'' } ]
    },
    graphsTitle:'Modelling Big Data', graphsHint:'',
    graphs:[
      { title:'Graph schema', plot:{ w:340, h:220, x:[0,8], y:[0,4.6], noAxes:true, margin:{l:6,r:6,t:6,b:6}, segs:G.segs, points:G.points, labels:G.labels.concat([
          {x:1.3,y:4.35,html:'age: 17',cls:'small'},{x:6.7,y:4.35,html:'age: 18',cls:'small'},{x:4,y:0.2,html:'text, time',cls:'small'}]) },
        cap:'<b>Nodes</b> are entities (people, posts), <b>edges</b> are relationships (follows, likes), and <b>properties</b> are the data attached to them. It is flexible: new kinds of node and edge can be added without redesigning tables.' },
      { kind:'html', html:`<div class="mini"><h3>Fact-based model</h3><div class="tablewrap"><table class="t">
        <tr><th>Fact</th><th>Timestamp</th></tr>
        <tr><td>Ann lives in Leeds</td><td>2025-09-01 10:02</td></tr>
        <tr><td>Ann follows Raj</td><td>2026-01-14 18:40</td></tr>
        <tr><td>Ann lives in York</td><td>2026-06-30 09:15</td></tr></table></div>
        <p class="note">Facts are never updated or deleted — new facts are just added (immutable). So nothing is lost, you can see the whole history, and mistakes can be undone by working from the raw facts. Data can be spread across many machines without them having to keep a shared copy in step.</p></div>` },
      { kind:'html', html:`<div class="mini"><h3>Why functional programming helps with distributed processing</h3><ul>
        <li><b>Immutable data</b>: values never change once created, so many machines can work on copies with no risk of one changing what another is reading.</li>
        <li><b>Statelessness / no side effects</b>: a function’s result depends only on its inputs, so it gives the same answer wherever and whenever it runs. That makes work easy to split, run in parallel and re-run if a machine fails.</li>
        <li><b>Higher-order functions</b> such as map, filter and reduce describe the whole job neatly (e.g. MapReduce): map runs on each chunk in parallel, then reduce combines the results.</li>
        <li>Easier to reason about and test, so it’s easier to write <b>correct</b> code.</li></ul></div>` },
    ],
    defs:[
      { term:'Big Data', def:'A catch-all term for data that won’t fit the usual containers, described in terms of volume, velocity and variety.', ref:'4.11' },
      { term:'Volume', def:'Too big to fit into a single server.', ref:'4.11' },
      { term:'Velocity', def:'Streaming data, with milliseconds to seconds to respond.', ref:'4.11' },
      { term:'Variety', def:'Data in many forms such as structured, unstructured, text, multimedia.', ref:'4.11' },
      { term:'Fact-based model', def:'A way of representing data in which each fact captures a single piece of information; facts are timestamped and never changed.', ref:'4.11' },
      { term:'Graph schema', def:'Captures the structure of a dataset using nodes (entities), edges (relationships between them) and properties (information about nodes or edges).', ref:'4.11' },
    ],
    defsHint:'Spec wording for the three Vs.',
    examples:[
{ title:'Characteristics of Big Data', marks:3, source:'In the style of AQA 7517/2 (2023 Q8)',
        q:`<p>Describe the three characteristics of Big Data and why it often can’t be stored in a relational database on one server.</p>`,
        a:`<p><b>Volume</b>: too much to fit on one server. <b>Velocity</b>: data arrives (and must be processed) very quickly, often in real time. <b>Variety</b>: many forms, often unstructured (text, images, video), so it doesn’t fit neatly into rows and columns.</p>`,
        tip:'Functional programming helps: no side effects and immutable data make it easy to spread processing across many machines.' },
      { title:'Fact-based model', marks:2, source:'In the style of AQA 7517/2 (2023 Q8)',
        q:`<p>Represent this as a graph schema: “Delicious Snacks makes chocolate biscuits and cake bars, and has 75 employees.”</p>`,
        a:`<p>Nodes: <i>Company</i> {name: Delicious Snacks, employees: 75}; <i>Product</i> {name: chocolate biscuits}; <i>Product</i> {name: cake bars}. Edges labelled <b>MAKES</b> from the company to each product.</p>`,
        tip:'Nodes = entities (with properties), edges = relationships (labelled).' },
{ title:'Why functional programming suits Big Data', marks:3, source:'In the style of AQA 7517/2',
        q:`<p>Explain why functional programming is often used to process Big Data across many machines.</p>`,
        a:`<ul><li>Big Data is too large for one machine, so processing is split across many processors working in parallel (distributed processing).</li>
        <li>Functional programs have no side effects: functions don’t change shared state, and data is immutable.</li>
        <li>So pieces of work can run in any order, or at the same time on different machines, and still give the same result. This makes it easier to write correct parallel code (e.g. using map and reduce, fold).</li></ul>`,
        tip:'The key words are immutable data, no side effects, and higher-order functions. Link each one to running in parallel.' }
    ], // end examples
  });
})();
