/* CS · Paper 1 · 4.4.2–4.4.3 Regular and context-free languages */
(function(){
  // FSM drawing helpers (Plot units)
  const R = 0.55;
  const state = (x, y, name, accept, start) => {
    const p = [{ fx:t=>x+R*Math.cos(t), fy:t=>y+R*Math.sin(t), t:[0,2*Math.PI], color:'acc', width:2 }];
    if (accept) p.push({ fx:t=>x+0.8*R*Math.cos(t), fy:t=>y+0.8*R*Math.sin(t), t:[0,2*Math.PI], color:'acc', width:1.5 });
    const segs = start ? [{x1:x-1.6,y1:y,x2:x-R,y2:y,arrow:true,color:'ink',width:1.5}] : [];
    return { params:p, segs, labels:[{x,y,html:'<b>'+name+'</b>'}] };
  };
  const loop = (x, y, label) => ({ params:[{ fx:t=>x+0.38*Math.cos(t), fy:t=>y+R+0.32+0.38*Math.sin(t), t:[-0.25*Math.PI,1.25*Math.PI], color:'ink', width:1.5 }],
    segs:[], labels:[{x, y:y+R+0.95, html:label, cls:'small'}] });
  const arc = (x1, x2, y, up, label) => { const h = up?0.7:-0.7, xm=(x1+x2)/2, s=Math.sign(x2-x1);
    return { params:[{ fx:t=>xm+(x2-x1-2*s*R)/2*Math.cos(t), fy:t=>y+0.7*Math.sin(t), t:up?[Math.PI,0]:[Math.PI,2*Math.PI], color:'ink', width:1.5 }],
      segs:[{x1:x2-s*R-s*0.18,y1:y+(up?0.12:-0.12),x2:x2-s*R,y2:y+(up?0.02:-0.02),arrow:true,color:'ink',width:1.5}], labels:[{x:xm,y:y+h+(up?0.25:-0.25),html:label,cls:'small'}] }; };
  const merge = (...xs) => ({ params:xs.flatMap(o=>o.params||[]), segs:xs.flatMap(o=>o.segs||[]), labels:xs.flatMap(o=>o.labels||[]) });
  const even = merge(state(2.4,2,'S0',true,true), state(6.4,2,'S1'), loop(2.4,2,'0'), loop(6.4,2,'0'), arc(2.4,6.4,2,true,'1'), arc(6.4,2.4,2,false,'1'));
  const mealy = merge(state(2.4,2,'A',false,true), state(6.4,2,'B'), loop(2.4,2,'0 | 0'), loop(6.4,2,'1 | 0'), arc(2.4,6.4,2,true,'1 | 0'), arc(6.4,2.4,2,false,'0 | 1'));
  Atlas.register('cs/fsm-languages', {
    intro:'A <b>finite state machine</b> reads input one symbol at a time and moves between a fixed number of states. If it ends in an accepting state, the input is in the machine’s <b>language</b>. <b>Regular expressions</b> describe exactly the same languages as FSMs — the <b>regular</b> languages. Some languages (like properly nested brackets) need more power: <b>BNF</b> describes these <b>context-free</b> languages. Sets give the maths underneath.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'set', col:1, row:1, cls:'soft', t:'Sets', x:'{ } · comprehension · ∪ ∩ \\ · subsets · cardinality · × product' },
        { id:'fsm', col:2, row:1, cls:'core', t:'FSM', x:'states, transitions, start state, accepting states' },
        { id:'mealy', col:3, row:1, t:'Mealy machine', x:'FSM with output on each transition' },
        { id:'re', col:1, row:2, cls:'core', t:'Regular expression', x:'* + ? | ( )' },
        { id:'reg', col:2, row:2, cls:'soft', t:'Regular language', x:'described by a regex ⇔ accepted by an FSM' },
        { id:'bnf', col:3, row:2, cls:'core', t:'BNF / syntax diagrams', x:'production rules · recursion allowed' },
        { id:'cf', col:3, row:3, t:'Context-free language', x:'e.g. $0^n1^n$, nested brackets' },
      ],
      links:[ { from:'set', to:'re', label:'a regex describes a set' }, { from:'fsm', to:'mealy', label:'' }, { from:'re', to:'reg', label:'' }, { from:'fsm', to:'reg', label:'equivalent', strong:true }, { from:'reg', to:'bnf', label:'not enough for…' }, { from:'bnf', to:'cf', label:'' } ]
    },
    formulas:{ title:'Notation', hint:'Sets and regular expressions', cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'Sets', items:[
          { id:'s1', tex:'A=\\{x\\mid x\\in\\mathbb{N}\\wedge x\\ge1\\}', label:'set comprehension: “such that”, ∧ = AND, ℕ = {0, 1, 2, …}', src:'memorise' },
          { id:'s2', tex:'\\{0^n1^n\\mid n\\ge1\\}=\\{01,0011,000111,\\dots\\}', label:'compact representation', src:'memorise' },
          { id:'s3', tex:'A\\setminus B=\\{x : x\\in A \\text{ and } x\\notin B\\}', label:'difference; also ∪ union, ∩ intersection', src:'memorise' } ]},
        { id:'g2', col:2, row:1, title:'Subsets and products', items:[
          { id:'p1', tex:'\\{0,1,2\\}\\subset\\mathbb{N}', label:'proper subset: ℕ has at least one extra element', src:'memorise' },
          { id:'p2', tex:'\\{0,1,2,3\\}\\subseteq\\{0,1,2,3\\}', label:'subset (includes equal)', src:'memorise' },
          { id:'p3', tex:'X\\times Y=\\{(a,b)\\mid a\\in X, b\\in Y\\}', label:'Cartesian product; $|X\\times Y| = |X||Y|$', src:'memorise' } ]},
        { id:'g3', col:3, row:1, title:'Regex metacharacters', items:[
          { id:'r1', tex:'a^*\\ \\ a^+\\ \\ a?', label:'0 or more · 1 or more · 0 or 1 (optional)', src:'memorise' },
          { id:'r2', tex:'a\\,|\\,b\\ \\ \\ (ab)^*', label:'alternation (or) · grouping', src:'memorise' },
          { id:'r3', tex:'a(a|b)^*=\\{a,aa,ab,aaa,aab,aba,\\dots\\}', label:'strings of a’s and b’s starting with a', src:'memorise' } ]},
      ],
      links:[ { from:'r1', to:'r2', label:'' }, { from:'r2', to:'r3', label:'' } ]
    },
    graphsTitle:'Machines and rules', graphsHint:'Draw these; trace inputs through them',
    graphs:[
      { title:'FSM: even number of 1s', plot:{ w:340, h:220, x:[0,9], y:[0.3,4.3], noAxes:true, margin:{l:6,r:6,t:6,b:6}, params:even.params, segs:even.segs, labels:even.labels },
        cap:'S0 is the start and the accepting state (double circle). 1011 → S0, S1, S1, S0, S1: rejected. 1001 → accepted. Same language as the regex <code>0*(10*10*)*</code>.' },
      { title:'Mealy machine: input | output', plot:{ w:340, h:220, x:[0,9], y:[0.3,4.3], noAxes:true, margin:{l:6,r:6,t:6,b:6}, params:mealy.params, segs:mealy.segs, labels:mealy.labels },
        cap:'Outputs 1 when it sees a 1 followed by a 0 (a “falling edge”). Input 0110 → output 0001. Mealy machines have no accepting states; the output is the point.' },
      { kind:'html', html:`<div class="cols2"><div class="mini"><h3>State transition table (Mealy machine above)</h3><div class="tablewrap"><table class="t">
          <tr><th>Current state</th><th>Input</th><th>Next state</th><th>Output</th></tr>
          <tr><td>A</td><td>0</td><td>A</td><td>0</td></tr><tr><td>A</td><td>1</td><td>B</td><td>0</td></tr>
          <tr><td>B</td><td>0</td><td>A</td><td>1</td></tr><tr><td>B</td><td>1</td><td>B</td><td>0</td></tr></table></div></div>
        <div class="mini"><h3>BNF: an unsigned integer</h3>
          <p><code>&lt;digit&gt; ::= 0|1|2|3|4|5|6|7|8|9</code><br><code>&lt;integer&gt; ::= &lt;digit&gt; | &lt;digit&gt;&lt;integer&gt;</code></p>
          <p style="margin-top:8px">The second rule is <b>recursive</b>. Check “472”: 4 is a digit, “72” is an integer (7 then the integer “2”). Valid.</p>
          <p style="margin-top:8px">Nested brackets: <code>&lt;b&gt; ::= () | (&lt;b&gt;)</code> — needs to count how deep you are, which an FSM (finite memory) can’t do for any depth. That’s why BNF can describe languages regex can’t.</p></div></div>` },
    ],
    defs:[
      { term:'Set', def:'An unordered collection of values in which each value occurs at most once.', ref:'4.4.2.2' },
      { term:'Finite / infinite set', def:'A finite set’s elements can be counted off by natural numbers up to a particular number. ℕ and ℝ are infinite sets.', ref:'4.4.2.2' },
      { term:'Countably infinite set', def:'One that can be counted off by the natural numbers (ℝ is not countable).', ref:'4.4.2.2' },
      { term:'Countable set', def:'A set with the same cardinality (number of elements) as some subset of the natural numbers.', ref:'4.4.2.2' },
      { term:'Cardinality', def:'The number of elements in a finite set.', ref:'4.4.2.2' },
      { term:'Cartesian product', def:'$X \\times Y$ is the set of all ordered pairs $(a, b)$ where $a$ is a member of $X$ and $b$ is a member of $Y$.', ref:'4.4.2.2' },
      { term:'Regular expression', def:'A way of describing a set, allowing particular types of languages to be described in a convenient shorthand notation.', ref:'4.4.2.3' },
      { term:'Regular language', def:'A language that can be represented by a regular expression; equivalently, any language that an FSM will accept.', ref:'4.4.2.4' },
      { term:'Finite state machine', def:'A model of computation with a fixed number of states, a start state, transitions triggered by inputs and (without output) accepting states. A Mealy machine produces an output on each transition.' },
    ],
    defsHint:'Spec wording for the set and language terms.',
    examples:[
{ title:'Regular expressions', marks:3, source:'In the style of AQA 7517/1',
        q:`<p>Which of these strings match the regular expression <code>a(b|c)*d+</code>? <code>ad</code>, <code>abcbdd</code>, <code>abc</code>, <code>bcd</code>, <code>acccd</code>.</p>`,
        a:`<p>Matches: <code>ad</code> (zero b/c, one d), <code>abcbdd</code>, <code>acccd</code>.</p>
        <p>No: <code>abc</code> (needs at least one d at the end), <code>bcd</code> (must start with a).</p>`,
        tip:'<code>*</code> = zero or more, <code>+</code> = one or more, <code>?</code> = zero or one, <code>|</code> = or.' },
      { title:'BNF', marks:3, source:'In the style of AQA 7517/1',
        q:`<p>Given <code>&lt;digit&gt; ::= 0|1|2|3|4|5|6|7|8|9</code> and <code>&lt;integer&gt; ::= &lt;digit&gt; | &lt;digit&gt;&lt;integer&gt;</code>, write a rule for <code>&lt;signed&gt;</code> that allows an optional + or − before an integer. (b) Explain why BNF can describe a language of balanced (nested) brackets but a regular expression cannot.</p>`,
        a:`<p><b>(a)</b> <code>&lt;signed&gt; ::= &lt;integer&gt; | +&lt;integer&gt; | -&lt;integer&gt;</code></p>
        <p><b>(b)</b> BNF rules can be <b>recursive</b> in a way that needs memory (a stack) to match nested brackets; regular expressions describe only regular languages, which an FSM (with no memory beyond its state) can recognise.</p>`,
        tip:'Recursion in a BNF rule is what lets it describe things of unlimited length or nesting.' },
{ title:'Design an FSM', marks:4, source:'In the style of AQA 7517/1',
        q:`<p>Design a finite state machine that accepts binary strings containing an <b>even</b> number of 1s (including none). Give its state transition table and say which state is the accepting state.</p>`,
        a:`<div class="tablewrap"><table class="t"><tr><th>Current state</th><th>Input</th><th>Next state</th></tr>
        <tr><td>S0 (even)</td><td>0</td><td>S0</td></tr>
        <tr><td>S0 (even)</td><td>1</td><td>S1</td></tr>
        <tr><td>S1 (odd)</td><td>0</td><td>S1</td></tr>
        <tr><td>S1 (odd)</td><td>1</td><td>S0</td></tr></table></div>
        <p>S0 is both the start state and the only accepting state. E.g. 1011: S0 → S1 → S1 → S0 → S1, ends in S1, so rejected (three 1s).</p>`,
        tip:'Give each state a meaning ("even so far", "odd so far"). Then the transitions almost write themselves.' },
{ title:'An FSM with output (Mealy machine)', marks:4, source:'In the style of AQA 7517/1',
        q:`<p>A Mealy machine starts in state S0. Transitions are written input/output: S0 —0/0→ S0, S0 —1/0→ S1, S1 —0/1→ S0, S1 —1/1→ S1. (a) Give the output for the input 1101. [2] (b) Describe what the machine does. [2]</p>`,
        a:`<div class="tablewrap"><table class="t"><tr><th>state</th><th>input</th><th>output</th><th>next state</th></tr>
        <tr><td>S0</td><td>1</td><td>0</td><td>S1</td></tr>
        <tr><td>S1</td><td>1</td><td>1</td><td>S1</td></tr>
        <tr><td>S1</td><td>0</td><td>1</td><td>S0</td></tr>
        <tr><td>S0</td><td>1</td><td>0</td><td>S1</td></tr></table></div>
        <p>(a) Output 0110.</p>
        <p>(b) Each output is the <i>previous</i> input bit (the state remembers it; S0 at the start counts as a 0). So the machine delays the input by one bit, which is the same as a logical shift right by one place.</p>`,
        tip:'A Mealy machine has outputs on its transitions and no accepting states. Trace it in a table so no step is missed.' }
    ], // end examples
  });
})();
