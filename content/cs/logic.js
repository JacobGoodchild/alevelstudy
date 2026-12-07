/* CS · Paper 2 · 4.6.4–4.6.5 Logic gates and Boolean algebra */
(function(){
  // ANSI distinctive-shape gate outlines, centred on (cx, cy), about 2 wide and 1.6 tall
  const bez = (p0, c, p1) => t => [(1-t)*(1-t)*p0[0]+2*(1-t)*t*c[0]+t*t*p1[0], (1-t)*(1-t)*p0[1]+2*(1-t)*t*c[1]+t*t*p1[1]];
  const curve = (f, col) => ({ fx:t=>f(t)[0], fy:t=>f(t)[1], t:[0,1], color:col||'ink', width:1.8 });
  const arc = (cx, cy, r, a0, a1, col, fill) => ({ fx:t=>cx+r*Math.cos(t), fy:t=>cy+r*Math.sin(t), t:[a0,a1], color:col||'ink', width:1.8, fill, fillOpacity:fill?1:undefined });
  const L = (x1,y1,x2,y2) => ({x1,y1,x2,y2,color:'ink',width:1.8});
  const gate = (type, cx, cy) => {
    const x0 = cx-1, h = 0.8, P = [], S = [];
    let tip = cx+0.8, inX = x0;
    if (type==='AND' || type==='NAND'){
      S.push(L(x0,cy-h,x0,cy+h), L(x0,cy+h,cx-0.2,cy+h), L(x0,cy-h,cx-0.2,cy-h)); P.push(arc(cx-0.2,cy,h,-Math.PI/2,Math.PI/2)); tip = cx+0.6;
    } else if (type==='OR' || type==='NOR' || type==='XOR'){
      P.push(curve(bez([x0,cy+h],[x0+0.45,cy],[x0,cy-h])), curve(bez([x0,cy+h],[cx+0.3,cy+h],[cx+0.9,cy])), curve(bez([x0,cy-h],[cx+0.3,cy-h],[cx+0.9,cy])));
      tip = cx+0.9; inX = x0+0.2;
      if (type==='XOR'){ P.push(curve(bez([x0-0.25,cy+h],[x0+0.2,cy],[x0-0.25,cy-h]))); }
    } else if (type==='NOT'){
      S.push(L(x0+0.2,cy-0.6,x0+0.2,cy+0.6), L(x0+0.2,cy+0.6,cx+0.5,cy), L(x0+0.2,cy-0.6,cx+0.5,cy)); tip = cx+0.5; inX = x0+0.2;
    }
    if (type==='NAND' || type==='NOR' || type==='NOT'){ P.push(arc(tip+0.14,cy,0.14,0,2*Math.PI)); tip += 0.28; }
    if (type==='NOT') S.push(L(x0-0.5,cy,inX,cy)); else S.push(L(x0-0.5,cy+0.4,inX,cy+0.4), L(x0-0.5,cy-0.4,inX,cy-0.4));
    S.push(L(tip,cy,tip+0.5,cy));
    return { params:P, segs:S, out:[tip+0.5,cy], inA:[x0-0.5,cy+0.4], inB:[x0-0.5,cy-0.4] };
  };
  const merge = (...gs) => ({ params:gs.flatMap(g=>g.params||[]), segs:gs.flatMap(g=>g.segs||[]) });
  const names = [['NOT',2.3,5.2],['AND',6.3,5.2],['OR',10.3,5.2],['NAND',2.3,1.6],['NOR',6.3,1.6],['XOR',10.3,1.6]];
  const gallery = merge(...names.map(([t,x,y])=>gate(t,x,y)));
  const gx = gate('XOR',6,4.3), ga = gate('AND',6,1.5);
  const ha = merge(gx, ga, { segs:[ L(1,4.7,gx.inA[0],4.7), L(1,3.9,gx.inB[0],3.9), L(2.2,4.7,2.2,1.9), L(2.2,1.9,ga.inA[0],1.9), L(3.0,3.9,3.0,1.1), L(3.0,1.1,ga.inB[0],1.1) ] });
  const tt = (rows) => `<table class="t">${rows.map((r,i)=>`<tr>${r.map(c=>i?`<td>${c}</td>`:`<th>${c}</th>`).join('')}</tr>`).join('')}</table>`;
  Atlas.register('cs/logic', {
    intro:'Logic gates are the building blocks of every processor: each takes 0/1 inputs and gives a 0/1 output. Join them into <b>circuits</b>, describe circuits with <b>Boolean expressions</b>, and simplify the expressions with <b>Boolean identities</b> and <b>De Morgan’s laws</b> — fewer gates means cheaper, faster hardware. Two useful circuits: the <b>adder</b> (does arithmetic) and the <b>D-type flip-flop</b> (stores one bit).',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'g', col:1, row:1, cls:'core', t:'Gates', x:'NOT · AND · OR · XOR · NAND · NOR' },
        { id:'tt', col:2, row:1, cls:'soft', t:'Truth tables', x:'every input combination: $2^n$ rows' },
        { id:'ex', col:3, row:1, cls:'soft', t:'Boolean expressions', x:'$\\overline{A}$ · $A\\cdot B$ · $A + B$ · $A\\oplus B$' },
        { id:'circ', col:1, row:2, t:'Circuits', x:'expression ⇔ circuit ⇔ truth table' },
        { id:'alg', col:3, row:2, cls:'core', t:'Boolean algebra', x:'identities · De Morgan · simplify' },
        { id:'add', col:1, row:3, t:'Adders', x:'half adder: XOR + AND · full adder: two half adders + OR' },
        { id:'ff', col:2, row:3, t:'D-type flip-flop', x:'edge-triggered · stores 1 bit' },
      ],
      links:[ { from:'g', to:'tt', label:'' }, { from:'tt', to:'ex', label:'' }, { from:'g', to:'circ', label:'' }, { from:'ex', to:'alg', label:'' }, { from:'circ', to:'add', label:'' }, { from:'circ', to:'ff', label:'' }, { from:'alg', to:'circ', label:'fewer gates', strong:true } ]
    },
    formulas:{ title:'Boolean identities', hint:'· is AND, + is OR, bar is NOT', cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'With 0 and 1', items:[
          { id:'i1', tex:'A\\cdot0=0,\\ \\ A\\cdot1=A', label:'', src:'memorise' },
          { id:'i2', tex:'A+0=A,\\ \\ A+1=1', label:'', src:'memorise' },
          { id:'i3', tex:'A\\cdot A=A,\\ \\ A+A=A', label:'', src:'memorise' },
          { id:'i4', tex:'A\\cdot\\overline{A}=0,\\ \\ A+\\overline{A}=1,\\ \\ \\overline{\\overline{A}}=A', label:'', src:'memorise' } ]},
        { id:'g2', col:2, row:1, title:'Rearranging', items:[
          { id:'c1', tex:'A\\cdot B=B\\cdot A,\\ \\ A+B=B+A', label:'commutative', src:'memorise' },
          { id:'c2', tex:'A\\cdot(B+C)=A\\cdot B+A\\cdot C', label:'distributive', src:'memorise' },
          { id:'c3', tex:'A+B\\cdot C=(A+B)\\cdot(A+C)', label:'distributive (OR over AND)', src:'memorise' },
          { id:'c4', tex:'A+A\\cdot B=A,\\ \\ A\\cdot(A+B)=A', label:'absorption', src:'memorise' } ]},
        { id:'g3', col:3, row:1, title:'De Morgan’s laws', items:[
          { id:'d1', tex:'\\overline{A\\cdot B}=\\overline{A}+\\overline{B}', label:'break the bar, change the sign', src:'memorise' },
          { id:'d2', tex:'\\overline{A+B}=\\overline{A}\\cdot\\overline{B}', label:'', src:'memorise' },
          { id:'x', tex:'A\\oplus B=A\\cdot\\overline{B}+\\overline{A}\\cdot B', label:'XOR in AND/OR/NOT', src:'memorise' } ]},
      ],
      note:'<b>Simplify</b> $\\overline{A}\\cdot B + A\\cdot B + A\\cdot\\overline{B}$: $= B(\\overline{A} + A) + A\\cdot\\overline{B} = B + A\\cdot\\overline{B} = (B + A)\\cdot(B + \\overline{B}) = A + B$. So it’s just an OR gate.'
    },
    graphsTitle:'Gates and circuits', graphsHint:'ANSI/IEEE distinctive-shape symbols',
    graphs:[
      { title:'The six gates', wide:true, plot:{ w:640, h:300, x:[0,12.5], y:[0,6.8], noAxes:true, margin:{l:6,r:6,t:6,b:6}, params:gallery.params, segs:gallery.segs,
          labels: names.map(([t,x,y])=>({x:x+0.1,y:y-1.2,html:'<b>'+t+'</b>',cls:'small'})) },
        cap:'A small circle (bubble) on the output means NOT. NAND = NOT AND, NOR = NOT OR. XOR has the extra curved line at the back.' },
      { kind:'html', html:`<div class="cols2"><div class="mini"><h3>Truth tables</h3><div class="tablewrap">${tt([['A','B','AND','OR','XOR','NAND','NOR'],[0,0,0,0,0,1,1],[0,1,0,1,1,1,0],[1,0,0,1,1,1,0],[1,1,1,1,0,0,0]])}</div><p class="note">NOT: 0 → 1, 1 → 0.</p></div>
        <div class="mini"><h3>Half adder truth table</h3><div class="tablewrap">${tt([['A','B','Carry C = A·B','Sum S = A⊕B'],[0,0,0,0],[0,1,0,1],[1,0,0,1],[1,1,1,0]])}</div><p class="note">1 + 1 = 10 in binary: sum 0, carry 1. A <b>full adder</b> also takes a carry-in: two half adders, with their carries ORed together. Chain full adders to add whole binary numbers.</p></div></div>` },
      { title:'Half adder circuit', plot:{ w:340, h:230, x:[0,9.5], y:[0.2,6], noAxes:true, margin:{l:6,r:6,t:6,b:6}, params:ha.params, segs:ha.segs,
          points:[{x:2.2,y:4.7,r:3,color:'ink'},{x:3.0,y:3.9,r:3,color:'ink'}],
          labels:[{x:0.6,y:4.7,html:'<b>A</b>'},{x:0.6,y:3.9,html:'<b>B</b>'},{x:gx.out[0]+0.4,y:4.3,html:'<b>S</b>'},{x:ga.out[0]+0.4,y:1.5,html:'<b>C</b>'}] },
        cap:'Inputs A and B go to both gates (dots show joins). XOR gives the sum bit, AND gives the carry.' },
      { kind:'html', html:`<div class="mini"><h3>Edge-triggered D-type flip-flop</h3><p>Has a data input D and a clock input. On the rising edge of the clock, whatever is on D is copied to the output Q, and Q then <b>stays</b> the same until the next rising edge, whatever D does. So it stores one bit — a memory unit. Registers are made of flip-flops side by side. (You don’t need its internal circuit.)</p></div>` },
    ],
    defs:[
      { term:'Logic gate', def:'An electronic component that performs a Boolean operation on one or more binary inputs to produce a single binary output.' },
      { term:'Half adder', def:'A circuit that adds two bits, giving a sum (A XOR B) and a carry (A AND B).' },
      { term:'Full adder', def:'A circuit that adds two bits plus a carry-in, giving a sum and a carry-out; made from two half adders and an OR gate.' },
      { term:'D-type flip-flop', def:'An edge-triggered memory unit: on the clock’s rising edge the output Q takes the value of input D and holds it until the next edge. Stores one bit.' },
    ],
    examples:[
{ title:'Simplify a Boolean expression', marks:4, source:'In the style of AQA 7517/2 (2023 Q9)',
        q:`<p>Simplify $\\overline{\\overline{A}\\cdot B} + A\\cdot\\overline{B} + \\overline{A}$, showing your working.</p>`,
        a:`<p>De Morgan: $\\overline{\\overline A\\cdot B} = A + \\overline B$. Expression $= A + \\overline B + A\\cdot\\overline B + \\overline A$.</p>
        <p>$A + \\overline A = 1$, and $1 + \\text{anything} = 1$. So the whole expression $= 1$ (always true).</p>`,
        tip:'Write the law you use at each step. Useful ones: $X + \\overline X = 1$, $X\\cdot\\overline X = 0$, $X + XY = X$, De Morgan.' },
      { title:'Half adder', marks:3, source:'In the style of AQA 7517/2',
        q:`<p>Draw the truth table for a half adder and state the gates used for each output.</p>`,
        a:`<div class="tablewrap"><table class="t"><tr><th>A</th><th>B</th><th>Sum</th><th>Carry</th></tr><tr><td>0</td><td>0</td><td>0</td><td>0</td></tr><tr><td>0</td><td>1</td><td>1</td><td>0</td></tr><tr><td>1</td><td>0</td><td>1</td><td>0</td></tr><tr><td>1</td><td>1</td><td>0</td><td>1</td></tr></table></div>
        <p>Sum = A XOR B; Carry = A AND B. A full adder adds a carry-in too (two half adders + an OR gate).</p>`,
        tip:'A D-type flip-flop stores one bit, changing only on the clock edge.' },
{ title:'Full adder and D-type flip-flop', marks:4, source:'In the style of AQA 7517/2',
        q:`<p>(a) A full adder has inputs A, B and carry in $C_{in}$. Give the outputs S and $C_{out}$ when A = 1, B = 1, $C_{in}$ = 1, and explain why a full adder is needed instead of a half adder. [2]</p>
        <p>(b) Describe what an edge-triggered D-type flip-flop does. [2]</p>`,
        a:`<p><b>(a)</b> $1 + 1 + 1 = 3 = 11_2$, so S = 1 and $C_{out}$ = 1. A full adder adds the carry from the previous column, so full adders can be chained to add multi-bit numbers.</p>
        <p><b>(b)</b> It stores one bit (it is a memory unit). On the rising edge of the clock pulse, the output Q takes the value of the D input; at all other times Q stays the same, however D changes.</p>`,
        tip:'Flip-flops are what registers and memory are built from. Mention "stores one bit" and "changes only on the clock edge".' }
    ], // end examples
  });
})();
