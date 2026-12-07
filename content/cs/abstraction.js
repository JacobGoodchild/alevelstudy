/* CS · Paper 1 · 4.4.1 Abstraction and automation */
(function(){
  const C = Atlas.code;
  Atlas.register('cs/abstraction', {
    intro:'Computer science is about building clean, simple <b>models</b> of a messy real world. <b>Abstraction</b> means leaving out detail that doesn’t matter for the problem. <b>Decomposition</b> breaks a problem into smaller parts, and <b>composition</b> builds bigger things out of parts. <b>Automation</b> puts the model into action: algorithms, code, data structures, run.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'alg', col:1, row:1, cls:'soft', t:'Algorithm', x:'sequence of steps that always terminates · pseudo-code · hand-trace' },
        { id:'abs', col:2, row:1, cls:'core', t:'Abstraction', x:'remove unnecessary detail' },
        { id:'rep', col:3, row:1, t:'Representational', x:'e.g. a tube map' },
        { id:'gen', col:3, row:2, t:'Generalisation', x:'grouping by common characteristics: “is a kind of” hierarchy' },
        { id:'kinds', col:2, row:2, t:'Procedural · functional · data', x:'hide values · hide method · hide representation' },
        { id:'hide', col:1, row:2, t:'Information hiding', x:'hide everything that isn’t essential' },
        { id:'red', col:1, row:3, t:'Problem reduction', x:'reduce to a problem already solved' },
        { id:'dec', col:2, row:3, cls:'core', t:'Decomposition ↔ composition', x:'break down into sub-problems · combine procedures/data' },
        { id:'auto', col:3, row:3, cls:'soft', t:'Automation', x:'algorithms + code + data structures + execute' },
      ],
      links:[ { from:'abs', to:'rep', label:'' }, { from:'abs', to:'gen', label:'' }, { from:'abs', to:'kinds', label:'' }, { from:'abs', to:'hide', label:'' }, { from:'alg', to:'abs', label:'' },
              { from:'hide', to:'red', label:'' }, { from:'kinds', to:'dec', label:'' }, { from:'dec', to:'auto', label:'', strong:true } ]
    },
    graphsTitle:'Examples', graphsHint:'Each kind of abstraction in one line of code or one picture',
    graphs:[
      { kind:'html', html:`<div class="tablewrap"><table class="t">
        <tr><th>Kind</th><th>What is hidden / removed</th><th>Example</th></tr>
        <tr><td>Representational</td><td>Unnecessary details</td><td>A tube map keeps stations and connections, drops real distances and streets.</td></tr>
        <tr><td>Generalisation (categorisation)</td><td>Differences between members of a group</td><td>Car <i>is a kind of</i> road vehicle <i>is a kind of</i> vehicle.</td></tr>
        <tr><td>Procedural</td><td>The actual values used</td><td><code>Area(w, h)</code> instead of “5 × 3” — a computational method (a procedure).</td></tr>
        <tr><td>Functional</td><td>The method of computation</td><td>You just know <code>Math.Sqrt(x)</code> returns √x — not how it works.</td></tr>
        <tr><td>Data</td><td>How the data is represented</td><td>Use a stack through push/pop without knowing it’s an array plus a top pointer.</td></tr>
        <tr><td>Problem reduction</td><td>Details until it matches a solved problem</td><td>Route planning → “shortest path in a weighted graph” → Dijkstra.</td></tr>
        <tr><td>Information hiding</td><td>All details that don’t contribute to essential characteristics</td><td>Private fields in a class; only the interface is visible.</td></tr>
        </table></div>` },
      { kind:'html', html:`<div class="cols2">
        ${C(`
          // procedural abstraction: values abstracted away
          static double Area(double w, double h)
          {
              return w * h;
          }

          // composition: combine procedures into a compound one
          static double Cost(double w, double h, double pricePerM2)
          {
              return Area(w, h) * pricePerM2;
          }`, 'Procedural abstraction and composition')}
        <div class="mini"><h3>Decomposition (hierarchy chart)</h3><ul>
          <li><b>Run a quiz</b><ul><li>Load questions<ul><li>open file</li><li>read each line</li></ul></li><li>Ask questions<ul><li>show question</li><li>check answer</li><li>update score</li></ul></li><li>Show results</li></ul></li></ul>
          <p class="note">Each sub-problem does one identifiable task and can be split again.</p></div>
      </div>` },
      { kind:'html', html:`<div class="mini"><h3>Pseudo-code ↔ C#</h3><div class="cols2">
        ${C(`
          total ← 0
          FOR i ← 1 TO 10
            IF i MOD 2 = 0 THEN
              total ← total + i
            ENDIF
          ENDFOR
          OUTPUT total`, 'AQA-style pseudo-code', 'plain')}
        ${C(`
          int total = 0;
          for (int i = 1; i <= 10; i++)
          {
              if (i % 2 == 0)
              {
                  total = total + i;
              }
          }
          Console.WriteLine(total);   // 30`, 'C#')}
      </div></div>` },
    ],
    defs:[
      { term:'Algorithm', def:'A sequence of steps that can be followed to complete a task and that always terminates.', ref:'4.4.1.2' },
      { term:'Representational abstraction', def:'A representation arrived at by removing unnecessary details.', ref:'4.4.1.3' },
      { term:'Abstraction by generalisation', def:'A grouping by common characteristics to arrive at a hierarchical relationship of the ‘is a kind of’ type.', ref:'4.4.1.3' },
      { term:'Information hiding', def:'The process of hiding all details of an object that do not contribute to its essential characteristics.', ref:'4.4.1.4' },
      { term:'Procedural abstraction', def:'Represents a computational method: the actual values used in any particular computation are abstracted away, giving a procedure.', ref:'4.4.1.5' },
      { term:'Functional abstraction', def:'The particular computation method is hidden — a further abstraction on top of a procedure, giving a function.', ref:'4.4.1.6' },
      { term:'Data abstraction', def:'Details of how data are actually represented are hidden, allowing new kinds of data objects to be constructed from previously defined types of data objects.', ref:'4.4.1.7' },
      { term:'Problem abstraction / reduction', def:'Details are removed until the problem is represented in a way that is possible to solve, because the problem reduces to one that has already been solved.', ref:'4.4.1.8' },
      { term:'Decomposition', def:'Procedural decomposition means breaking a problem into a number of sub-problems, so that each sub-problem accomplishes an identifiable task, which might itself be further subdivided.', ref:'4.4.1.9' },
      { term:'Composition', def:'Combining procedures to form compound procedures, or combining data objects to form compound data (e.g. a tree).', ref:'4.4.1.10' },
      { term:'Automation', def:'Putting models (abstractions of real-world objects/phenomena) into action to solve problems: creating algorithms, implementing them in program code, implementing the models in data structures, and executing the code.', ref:'4.4.1.11' },
    ],
    defsHint:'Spec wording — these are asked almost word for word.',
    extras:[
      { title:'Systematic approach to problem solving (4.13)', hint:'The stages of software development', html:`<div class="tablewrap"><table class="t">
        <tr><th>Stage</th><th>What happens</th></tr>
        <tr><td><b>Analysis</b></td><td>Define the problem; establish the requirements by talking to the intended users; create a data model (abstraction of the real world). May use prototyping / an agile approach to clarify requirements.</td></tr>
        <tr><td><b>Design</b></td><td>Plan the data structures, algorithms, modular structure (with clear documented interfaces) and the user interface — before coding. Can be iterative.</td></tr>
        <tr><td><b>Implementation</b></td><td>Turn the models and algorithms into data structures and code. Often iterative (prototyping/agile), solving the critical path first.</td></tr>
        <tr><td><b>Testing</b></td><td>Test with <b>normal</b> (typical), <b>boundary</b> (at the edges of what’s allowed, just inside and just outside) and <b>erroneous</b> (invalid) data. Then <b>acceptance testing</b> with the intended users to check it meets the specification.</td></tr>
        <tr><td><b>Evaluation</b></td><td>Judge the finished system against criteria: does it meet every requirement? Is it effective, efficient, usable, maintainable, robust? What would you improve?</td></tr></table></div>
        <p class="note">Example for “enter an age from 0 to 120”: normal 35; boundary 0, 120 (accept) and −1, 121 (reject); erroneous “abc”.</p>` }
    ],
    examples:[
{ title:'Types of abstraction', marks:3, source:'In the style of AQA 7517/1',
        q:`<p>A satnav stores roads as a weighted graph with junctions as nodes and travel times as weights. Identify the type of abstraction and explain one detail that has been removed.</p>`,
        a:`<p><b>Representational abstraction</b>: unnecessary details are removed. E.g. the exact shape and scenery of each road, buildings, road surface — only the connections and travel times matter for route-finding. (It is also <b>problem reduction</b>: route planning becomes a shortest-path problem, already solved by Dijkstra.)</p>`,
        tip:'Name the abstraction using the spec’s exact term, then link it to the scenario.' },
      { title:'Test data', marks:3, source:'In the style of AQA 7517/1',
        q:`<p>A program accepts a percentage mark from 0 to 100. Give normal, boundary and erroneous test data.</p>`,
        a:`<p>Normal: 57. Boundary: 0 and 100 (accepted), −1 and 101 (rejected). Erroneous: “abc” or 12.5 if only whole numbers are allowed.</p>`,
        tip:'Boundary data sits exactly at, and just beyond, the limits.' },
{ title:'Decomposition', marks:4, source:'In the style of AQA 7517/1',
        q:`<p>A school library wants a program to manage book loans. (a) Show how the problem could be decomposed, using a hierarchy chart or indented list. [2] (b) Give two advantages of decomposing a problem like this. [2]</p>`,
        a:`<p><b>(a)</b> For example:</p>
        <ul><li><b>Library system</b><ul>
          <li>Manage books<ul><li>add book</li><li>remove book</li><li>search catalogue</li></ul></li>
          <li>Manage loans<ul><li>issue book</li><li>return book</li><li>calculate fine</li></ul></li>
          <li>Manage members<ul><li>register</li><li>update details</li></ul></li></ul></li></ul>
        <p><b>(b)</b> Any two:</p>
        <ul><li>Each sub-problem is small enough to understand, write and test on its own.</li>
        <li>Different programmers can work on different parts at the same time.</li>
        <li>Parts can be reused (e.g. "search catalogue" used by several features).</li>
        <li>Errors are easier to find, because each module has one clear job.</li></ul>`,
        tip:'Each box in the chart should be one identifiable task. That is the spec’s own definition of decomposition.' }
    ], // end examples
  });
})();
