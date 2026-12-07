/* CS · Paper 2 · 4.5.1–4.5.3 Number systems, bases, units */
(function(){
  const box = (x0,x1,y0, extra) => { const w=340,h=250,m={l:6,r:6,t:6,b:6}; const y1=y0+(x1-x0)*(h-m.t-m.b)/(w-m.l-m.r); return Object.assign({w,h,x:[x0,x1],y:[y0,y1],margin:m,noAxes:true}, extra||{}); };
  const ell = (cx, cy, a, b, color) => ({ fx:t=>cx+a*Math.cos(t), fy:t=>cy+b*Math.sin(t), t:[0,2*Math.PI], color, width:1.8 });
  Atlas.register('cs/number-systems', {
    intro:'Numbers come in nested families: the natural numbers sit inside the integers, inside the rationals, inside the reals. Computers store everything in <b>binary</b>; <b>hexadecimal</b> is a human-friendly shorthand for binary. A <b>bit</b> is the basic unit; $n$ bits give $2^n$ different values. Be careful with prefixes: <b>kibi</b> (1024) is not <b>kilo</b> (1000).',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'N', col:1, row:1, cls:'soft', t:'ℕ natural', x:'{0, 1, 2, …} · counting' },
        { id:'Z', col:2, row:1, cls:'soft', t:'ℤ integers', x:'{…, −2, −1, 0, 1, 2, …}' },
        { id:'Q', col:3, row:1, cls:'soft', t:'ℚ rationals', x:'fractions of integers (includes ℤ)' },
        { id:'R', col:3, row:2, cls:'core', t:'ℝ reals', x:'all “possible real-world quantities” · measurement' },
        { id:'irr', col:2, row:2, t:'Irrational', x:'can’t be a fraction: √2, π' },
        { id:'ord', col:1, row:2, t:'Ordinal', x:'position: 1st, 2nd, 3rd…' },
        { id:'base', col:1, row:3, cls:'core', t:'Bases', x:'decimal 10 · binary 2 · hex 16' },
        { id:'bits', col:2, row:3, cls:'core', t:'Bits and bytes', x:'byte = 8 bits · $n$ bits → $2^n$ values' },
        { id:'units', col:3, row:3, t:'Prefixes', x:'Ki Mi Gi Ti (2¹⁰…) vs k M G T (10³…)' },
      ],
      links:[ { from:'N', to:'Z', label:'⊂' }, { from:'Z', to:'Q', label:'⊂' }, { from:'Q', to:'R', label:'⊂' }, { from:'irr', to:'R', label:'⊂' }, { from:'base', to:'bits', label:'' }, { from:'bits', to:'units', label:'' } ]
    },
    formulas:{ title:'Key facts', hint:'Learn the prefixes both ways', cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'Bits', items:[
          { id:'b1', tex:'n \\text{ bits} \\to 2^n \\text{ values}', label:'3 bits: 000 … 111, 8 values', src:'memorise' },
          { id:'b2', tex:'1 \\text{ byte} = 8 \\text{ bits}', label:'1 hex digit = 4 bits (a nibble)', src:'memorise' } ]},
        { id:'g2', col:2, row:1, title:'Binary prefixes', items:[
          { id:'p1', tex:'1\\,\\text{KiB}=2^{10}\\,\\text{B}=1024\\,\\text{B}', label:'kibi Ki $2^{10}$ · mebi Mi $2^{20}$ · gibi Gi $2^{30}$ · tebi Ti $2^{40}$', src:'memorise' } ]},
        { id:'g3', col:3, row:1, title:'Decimal prefixes', items:[
          { id:'p2', tex:'1\\,\\text{kB}=10^{3}\\,\\text{B}=1000\\,\\text{B}', label:'kilo k $10^3$ · mega M $10^6$ · giga G $10^9$ · tera T $10^{12}$', src:'memorise' } ]},
      ],
      links:[ { from:'b1', to:'b2', label:'' } ],
      note:'Historically “kilobyte” was often used when kibibyte was meant. In the exam, use the symbol you’re given.'
    },
    graphsTitle:'Pictures and conversions', graphsHint:'',
    graphs:[
      { title:'Number sets', plot:box(0,10,0,{
          params:[ ell(5,3.5,4.7,3.4,'ink'), ell(4.2,3.5,3.6,2.8,'purple'), ell(3.6,3.5,2.7,2.1,'neg'), ell(3.1,3.5,1.7,1.3,'acc') ],
          segs:[ {x1:7.9,y1:0.7,x2:7.9,y2:6.3,color:'soft',width:1.2,dash:true} ],
          labels:[ {x:3.1,y:3.5,html:'ℕ'},{x:5.4,y:3.5,html:'ℤ'},{x:7.0,y:3.5,html:'ℚ'},{x:8.85,y:3.5,html:'ℝ \\ ℚ'},{x:8.85,y:2.8,html:'√2, π',cls:'small'},{x:9.2,y:6.6,html:'ℝ',cls:'small'} ] }),
        cap:'Each set contains the one inside it. The irrationals are the reals that aren’t rational.' },
      { kind:'html', html:`<div class="mini"><h3>Converting between bases</h3><div class="tablewrap"><table class="t">
        <tr><th>Decimal</th><th>Binary</th><th>Hex</th><th>How</th></tr>
        <tr><td>174</td><td>1010 1110</td><td>AE</td><td>174 = 128 + 32 + 8 + 4 + 2. Split the binary into nibbles: 1010 = A, 1110 = E</td></tr>
        <tr><td>67</td><td>0100 0011</td><td>43</td><td>67 = 64 + 2 + 1</td></tr>
        <tr><td>255</td><td>1111 1111</td><td>FF</td><td>biggest value in one byte ($2^8 - 1$)</td></tr></table></div>
        <p class="note">Write the base as a subscript: $67_{10}$, $10011011_2$, $\\text{AE}_{16}$. Hex is used because it’s shorter and easier to read than binary, with fewer copying errors, and converts to binary easily (each digit is exactly 4 bits) — e.g. colour codes, MAC addresses, memory dumps.</p></div>` },
    ],
    defs:[
      { term:'Natural number', def:'ℕ = {0, 1, 2, 3, …} — the set of natural numbers includes zero. Used for counting.', ref:'4.5.1.1' },
      { term:'Integer', def:'ℤ = {…, −3, −2, −1, 0, 1, 2, 3, …}.', ref:'4.5.1.2' },
      { term:'Rational number', def:'ℚ is the set of numbers that can be written as fractions (ratios of integers). All integers are rational, e.g. 7 = 7/1.', ref:'4.5.1.3' },
      { term:'Irrational number', def:'A number that cannot be written as a fraction, e.g. √2.', ref:'4.5.1.4' },
      { term:'Real number', def:'ℝ is the set of all ‘possible real world quantities’; it includes the natural numbers, the rational numbers and the irrational numbers. Used for measurement.', ref:'4.5.1.5' },
      { term:'Ordinal number', def:'Tells the position of an object when objects are placed in order: in S = {‘a’, ‘b’, ‘c’, ‘d’}, ‘a’ is the 1st object.', ref:'4.5.1.6' },
      { term:'Bit', def:'The fundamental unit of information: either 0 or 1.', ref:'4.5.3.1' },
      { term:'Byte', def:'A group of 8 bits.', ref:'4.5.3.1' },
    ],
    defsHint:'Spec wording.',
    examples:[
{ title:'Number bases', marks:3, source:'In the style of AQA 7517/2',
        q:`<p>Convert 181 (denary) to binary and hexadecimal. Why is hex used by programmers?</p>`,
        a:`<p>181 = 128 + 32 + 16 + 4 + 1 = 1011 0101₂. Split into nibbles: 1011 = B, 0101 = 5 → B5₁₆.</p>
        <p>Hex is shorter and easier to read than binary, and converts to and from binary easily (one hex digit = 4 bits), so it reduces errors.</p>`,
        tip:'Hex is <b>not</b> stored by the computer — it’s only a human-friendly way to write binary.' },
      { title:'Sets of numbers', marks:2, source:'In the style of AQA 7517/2',
        q:`<p>State the smallest set ($\\mathbb N$, $\\mathbb Z$, $\\mathbb Q$, $\\mathbb R$) each belongs to: −7, 0.75, $\\sqrt2$, 12.</p>`,
        a:`<p>−7 ∈ $\\mathbb Z$; 0.75 ∈ $\\mathbb Q$ (= 3/4); $\\sqrt2$ ∈ $\\mathbb R$ (irrational); 12 ∈ $\\mathbb N$.</p>`,
        tip:'Natural numbers start at 0 in the AQA spec. Ordinal numbers describe position; real numbers are used for measurement.' },
{ title:'Hex, binary and binary prefixes', marks:4, source:'In the style of AQA 7517/2',
        q:`<p>(a) Convert <code>3C</code> (hexadecimal) to binary and to denary. [2]</p>
        <p>(b) How many bytes are in 2 KiB, and in 2 kB? [2]</p>`,
        a:`<p><b>(a)</b> 3 = <code>0011</code>, C = <code>1100</code>, so <code>00111100</code>. Denary $3 \\times 16 + 12 = 60$.</p>
        <p><b>(b)</b> 2 KiB (kibibytes) $= 2 \\times 2^{10} = 2048$ bytes. 2 kB (kilobytes) $= 2 \\times 10^3 = 2000$ bytes.</p>`,
        tip:'Each hex digit is exactly four bits. Binary prefixes (Ki, Mi, Gi) are powers of $2^{10}$; decimal prefixes (k, M, G) are powers of $10^3$.' }
    ], // end examples
  });
})();
