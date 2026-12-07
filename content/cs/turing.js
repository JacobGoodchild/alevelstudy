/* CS · Paper 1 · 4.4.5 Turing machines */
(function(){
  const R = 0.55;
  const circ = (x, y, r, color, w) => ({ fx:t=>x+r*Math.cos(t), fy:t=>y+r*Math.sin(t), t:[0,2*Math.PI], color, width:w||2 });
  const loopAt = (x, y, label, below) => ({ p:{ fx:t=>x+0.4*Math.cos(t), fy:t=>y+(below?-1:1)*(R+0.34+0.4*Math.sin(t)), t:[-0.25*Math.PI,1.25*Math.PI], color:'ink', width:1.5 },
    l:{ x, y:y+(below?-1:1)*(R+1.05), html:label, cls:'small' } });
  const L1 = loopAt(2,2.2,'0/0,R &nbsp; 1/1,R'), L2 = loopAt(5.5,2.2,'1/0,L',true);
  // tape cells
  const tape = (y, syms, head) => {
    const segs = [], labels = [];
    syms.forEach((s,i)=>{ const x=0.4+i*0.9;
      segs.push({x1:x,y1:y,x2:x+0.9,y2:y,color:'ink',width:1},{x1:x,y1:y+0.8,x2:x+0.9,y2:y+0.8,color:'ink',width:1},{x1:x,y1:y,x2:x,y2:y+0.8,color:'ink',width:1});
      labels.push({x:x+0.45,y:y+0.4,html:s});
      if (i===head) segs.push({x1:x+0.45,y1:y+1.35,x2:x+0.45,y2:y+0.85,arrow:true,color:'pos',width:2}); });
    return { segs, labels };
  };
  const t0 = tape(0.3, ['□','1','0','1','1','□','…'], 1);
  Atlas.register('cs/turing', {
    intro:'A <b>Turing machine</b> is the simplest possible “computer”: an infinite tape of squares, a head that reads and writes one square at a time and moves left or right, and a finite set of states with rules. Despite being so simple, it can compute anything any computer can. That’s why it’s used as the <b>definition</b> of what is computable. A <b>Universal Turing machine</b> can simulate any other Turing machine — the idea behind the stored-program computer.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'tape', col:1, row:1, cls:'soft', t:'Infinite tape', x:'marked-off squares · infinite in one direction (exam)' },
        { id:'head', col:2, row:1, cls:'soft', t:'Read-write head', x:'senses, writes, moves one square L or R' },
        { id:'alpha', col:3, row:1, cls:'soft', t:'Finite alphabet', x:'e.g. {0, 1, □}' },
        { id:'states', col:2, row:2, cls:'core', t:'Finite set of states', x:'start state · halting states (no outgoing transitions)' },
        { id:'rules', col:1, row:3, t:'Transition function', x:'δ(state, read) = (new state, write, move)' },
        { id:'std', col:2, row:3, t:'State transition diagram', x:'equivalent to the function' },
        { id:'utm', col:3, row:3, cls:'core', t:'Universal Turing machine', x:'reads another machine’s description from the tape and runs it' },
      ],
      links:[ { from:'tape', to:'head', label:'' }, { from:'alpha', to:'head', label:'' }, { from:'head', to:'states', label:'' }, { from:'states', to:'rules', label:'' }, { from:'rules', to:'std', label:'equivalent', strong:true }, { from:'states', to:'utm', label:'' } ]
    },
    formulas:{ title:'Transition function', hint:'Binary increment, head starts on the leftmost digit', cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'S0: move right to the end', items:[
          { id:'a', tex:'\\delta(S_0,0)=(S_0,0,R)', label:'', src:'derived' },
          { id:'b', tex:'\\delta(S_0,1)=(S_0,1,R)', label:'', src:'derived' },
          { id:'c', tex:'\\delta(S_0,\\square)=(S_1,\\square,L)', label:'past the end: turn back', src:'derived' } ]},
        { id:'g2', col:2, row:1, title:'S1: add 1 with carry', items:[
          { id:'d', tex:'\\delta(S_1,1)=(S_1,0,L)', label:'1 + carry = 0, carry on left', src:'derived' },
          { id:'e', tex:'\\delta(S_1,0)=(S_2,1,R)', label:'0 + carry = 1, done', src:'derived' },
          { id:'f', tex:'\\delta(S_1,\\square)=(S_2,1,R)', label:'carry into a new digit (moving R keeps the head on the tape)', src:'derived' } ]},
        { id:'g3', col:3, row:1, title:'Format', items:[
          { id:'g', tex:'\\delta(\\text{state},\\text{read})=(\\text{next},\\text{write},\\text{move})', label:'S2 has no outgoing transitions → halting state', src:'memorise' } ]},
      ]
    },
    graphsTitle:'Diagram and trace', graphsHint:'Hand-trace one step at a time',
    graphs:[
      { title:'State transition diagram', plot:{ w:340, h:240, x:[0,9.5], y:[-0.3,5.2], noAxes:true, margin:{l:6,r:6,t:6,b:6},
          params:[ circ(2,2.2,R,'acc'), circ(5.5,2.2,R,'acc'), circ(8.6,2.2,R,'acc'), circ(8.6,2.2,0.8*R,'acc',1.5), L1.p, L2.p ],
          segs:[ {x1:0.4,y1:2.2,x2:2-R,y2:2.2,arrow:true,color:'ink',width:1.5},
                 {x1:2+R,y1:2.2,x2:5.5-R,y2:2.2,arrow:true,color:'ink',width:1.5},
                 {x1:5.5+R,y1:2.2,x2:8.6-R,y2:2.2,arrow:true,color:'ink',width:1.5} ],
          labels:[ {x:3.75,y:2.75,html:'□/□,L',cls:'small'},{x:7.05,y:2.95,html:'0/1,R',cls:'small'},{x:7.05,y:2.55,html:'□/1,R',cls:'small'},{x:2,y:2.2,html:'<b>S0</b>'},{x:5.5,y:2.2,html:'<b>S1</b>'},{x:8.6,y:2.2,html:'<b>S2</b>'}, L1.l, L2.l ] },
        cap:'Label “read/write,move”. S2 (double circle) is the halting state.' },
      { title:'Tape at the start: 1011 (eleven)', plot:Object.assign({ w:340, h:120, x:[0,7],y:[0,2], noAxes:true, margin:{l:6,r:6,t:6,b:6} }, t0),
        cap:'The red arrow is the head, on the first 1.' },
      { kind:'html', html:`<div class="mini"><h3>Trace</h3><div class="tablewrap"><table class="t">
        <tr><th>Step</th><th>State</th><th>Tape (head in brackets)</th><th>Rule used</th></tr>
        <tr><td>0</td><td>S0</td><td>□ [1] 0 1 1 □</td><td>(S0,1) → (S0,1,R)</td></tr>
        <tr><td>1–3</td><td>S0</td><td>□ 1 0 1 1 [□]</td><td>move right over 0, 1, 1</td></tr>
        <tr><td>4</td><td>S1</td><td>□ 1 0 1 [1] □</td><td>(S0,□) → (S1,□,L)</td></tr>
        <tr><td>5</td><td>S1</td><td>□ 1 0 [1] 0 □</td><td>(S1,1) → (S1,0,L)</td></tr>
        <tr><td>6</td><td>S1</td><td>□ 1 [0] 0 0 □</td><td>(S1,1) → (S1,0,L)</td></tr>
        <tr><td>7</td><td>S2</td><td>□ 1 1 [0] 0 □</td><td>(S1,0) → (S2,1,R) — halt</td></tr></table></div>
        <p class="note">Result 1100 = twelve. 1011 + 1 = 1100 ✓</p></div>` },
    ],
    defs:[
      { term:'Turing machine', def:'A computer with a single fixed program, expressed using a finite set of states in a state transition diagram, a finite alphabet of symbols, an infinite tape with marked-off squares, and a sensing read-write head that can travel along the tape one square at a time.', ref:'4.4.5' },
      { term:'Start state / halting state', def:'One of the states is called the start state; states that have no outgoing transitions are called halting states.', ref:'4.4.5' },
      { term:'Universal Turing machine', def:'A Turing machine that can simulate any other Turing machine, by reading a description of that machine (and its input) from its tape. It is the basis of the stored-program idea: programs are data.' },
      { term:'Importance of Turing machines', def:'They provide a general/formal model of computation and provide a definition of what is computable.', ref:'4.4.5' },
    ],
    examples:[
{ title:'Trace a Turing machine', marks:4, source:'In the style of AQA 7517/1',
        q:`<p>A Turing machine starts in state S0 on the leftmost symbol of <code>1011□</code>. Rules: (S0, 0) → (S0, write 1, R); (S0, 1) → (S0, write 0, R); (S0, □) → (S1, write □, R). S1 is the halting state. Give the final tape and say what the machine does.</p>`,
        a:`<p>It moves right flipping each bit: 1→0, 0→1, 1→0, 1→0, then on the blank moves to S1 and halts. Final tape: <code>0100□</code>.</p>
        <p>It computes the <b>one’s complement</b> (bitwise NOT) of the binary number.</p>`,
        tip:'A Turing machine = finite set of states + transition function + infinite tape + read/write head. A Universal Turing Machine can simulate any other — the idea of a stored-program computer.' }
    ], // end examples
  });
})();
