/* CS · Paper 2 · 4.5.4 Binary number system */
(function(){
  // tiny float: 4-bit two's complement mantissa 0.1ab (normalised, positive), 3-bit two's complement exponent -4..3
  const fl = []; [-4,-3,-2,-1,0,1,2,3].forEach(e=>[0.5,0.625,0.75,0.875].forEach(m=>fl.push(m*Math.pow(2,e))));
  const fx = []; for (let k=1;k<128;k++) fx.push(k/16);   // unsigned 3.4 fixed point
  const tick = (xs, y, color) => xs.filter(v=>v<=7.2).map(v=>({x1:v,y1:y-0.18,x2:v,y2:y+0.18,color,width:1.2}));
  Atlas.register('cs/binary', {
    intro:'Binary can store far more than whole positive numbers. <b>Two’s complement</b> handles negatives (the left bit is worth a negative amount). <b>Fixed point</b> puts the binary point in a set place; <b>floating point</b> stores a <b>mantissa</b> and an <b>exponent</b>, like standard form, giving a much bigger range. Because most fractions can’t be stored exactly, there are <b>rounding errors</b> — measure them as absolute or relative errors.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'u', col:1, row:1, cls:'soft', t:'Unsigned binary', x:'0 to $2^n - 1$ · add and multiply' },
        { id:'tc', col:2, row:1, cls:'core', t:'Two’s complement', x:'MSB is $-2^{n-1}$ · subtract by adding the negative' },
        { id:'fix', col:1, row:2, cls:'core', t:'Fixed point', x:'binary point in a fixed place' },
        { id:'fl', col:2, row:2, cls:'core', t:'Floating point', x:'mantissa × 2^exponent, both two’s complement' },
        { id:'norm', col:3, row:2, t:'Normalisation', x:'+ starts 0.1 · − starts 1.0 · maximum precision' },
        { id:'err', col:3, row:1, t:'Rounding errors', x:'0.1₁₀ can’t be stored exactly · absolute and relative error' },
        { id:'rp', col:1, row:3, t:'Range vs precision', x:'fixed: precise, small range, fast · float: big range' },
        { id:'uo', col:2, row:3, t:'Overflow / underflow', x:'too big to store / too close to zero to store' },
      ],
      links:[ { from:'u', to:'tc', label:'' }, { from:'u', to:'fix', label:'' }, { from:'tc', to:'fl', label:'used for both parts', strong:true }, { from:'fl', to:'norm', label:'' }, { from:'fix', to:'rp', label:'' }, { from:'fl', to:'rp', label:'' }, { from:'fl', to:'uo', label:'' }, { from:'tc', to:'err', label:'', bend:20 } ]
    },
    formulas:{ title:'Key rules', hint:'Ranges and errors', cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'Ranges with $n$ bits', items:[
          { id:'r1', tex:'0 \\ \\text{to}\\ 2^n-1', label:'unsigned', src:'memorise' },
          { id:'r2', tex:'-2^{n-1}\\ \\text{to}\\ 2^{n-1}-1', label:'two’s complement (8 bits: −128 to 127)', src:'memorise' } ]},
        { id:'g2', col:2, row:1, title:'Negating in two’s complement', items:[
          { id:'n1', tex:'-x = \\overline{x} + 1', label:'flip every bit, then add 1 (or: copy up to and including the first 1 from the right, flip the rest)', src:'memorise' },
          { id:'n2', tex:'a - b = a + (-b)', label:'subtraction by addition; ignore any carry out of the left', src:'memorise' } ]},
        { id:'g3', col:3, row:1, title:'Errors', items:[
          { id:'e1', tex:'\\text{absolute error} = |\\text{true} - \\text{stored}|', label:'', src:'memorise' },
          { id:'e2', tex:'\\text{relative error} = \\frac{\\text{absolute error}}{|\\text{true}|}', label:'often as a %; fairer for very big or very small numbers', src:'memorise' } ]},
      ],
      links:[ { from:'r1', to:'r2', label:'' }, { from:'n1', to:'n2', label:'' }, { from:'e1', to:'e2', label:'' } ]
    },
    graphsTitle:'Worked examples', graphsHint:'8-bit unless stated',
    graphs:[
      { title:'Where can each format store a value? (0 to 7)', wide:true, plot:{ w:640, h:170, x:[-0.2,7.4], y:[0,3], xLabel:'value', yLabel:'',
          segs:[].concat(tick(fx,2.2,'neg'), tick(fl,0.9,'pos')),
          labels:[ {x:0.15,y:2.75,html:'fixed point (3 integer bits . 4 fraction bits): evenly spaced, every 1/16',cls:'small l'},
                   {x:0.15,y:1.45,html:'floating point (4-bit mantissa, 3-bit exponent): dense near 0, sparse further out',cls:'small l'} ],
          ticks:{ x:[1,2,3,4,5,6,7].map(v=>({v,label:String(v)})) } },
        cap:'Same number of bits, different trade-off. Fixed point: constant precision, small range. Floating point: much bigger range (and tiny values), but precision drops as numbers grow.' },
      { kind:'html', html:`<div class="cols2">
        <div class="mini"><h3>Unsigned addition (with carries)</h3><pre class="code"><code>  0110 1011   (107)
+ 0011 0110   ( 54)
  1 1111 11    carries
= 1010 0001   (161)</code></pre><p class="note">Rules: 0+0 = 0, 0+1 = 1, 1+1 = 0 carry 1, 1+1+1 = 1 carry 1. If a carry comes out of the left bit, the answer doesn’t fit: <b>overflow</b>.</p></div>
        <div class="mini"><h3>Unsigned multiplication (shift and add)</h3><pre class="code"><code>      1011   (11)
    ×  101   ( 5)
      1011   (1011 × 1)
     0000    (1011 × 0, shifted 1)
+   1011     (1011 × 1, shifted 2)
=   110111   (55)</code></pre><p class="note">For each 1 in the multiplier, write the other number shifted left that many places, then add. Shifting left one place multiplies by 2.</p></div>
      </div>` },
      { kind:'html', html:`<div class="cols2">
        <div class="mini"><h3>Two’s complement</h3><div class="tablewrap"><table class="t">
          <tr><th>Place value</th><td>−128</td><td>64</td><td>32</td><td>16</td><td>8</td><td>4</td><td>2</td><td>1</td></tr>
          <tr><th>+45</th><td>0</td><td>0</td><td>1</td><td>0</td><td>1</td><td>1</td><td>0</td><td>1</td></tr>
          <tr><th>flip</th><td>1</td><td>1</td><td>0</td><td>1</td><td>0</td><td>0</td><td>1</td><td>0</td></tr>
          <tr><th>+1 = −45</th><td>1</td><td>1</td><td>0</td><td>1</td><td>0</td><td>0</td><td>1</td><td>1</td></tr></table></div>
          <p class="note">Check: −128 + 64 + 16 + 2 + 1 = −45. Then 23 − 45: 00010111 + 11010011 = 11101010 = −128 + 64 + 32 + 8 + 2 = −22 ✓</p></div>
        <div class="mini"><h3>Fixed point (4 integer bits . 4 fraction bits)</h3><div class="tablewrap"><table class="t">
          <tr><th>Place</th><td>8</td><td>4</td><td>2</td><td>1</td><td>.</td><td>½</td><td>¼</td><td>⅛</td><td>1/16</td></tr>
          <tr><th>0101.1010</th><td>0</td><td>1</td><td>0</td><td>1</td><td>.</td><td>1</td><td>0</td><td>1</td><td>0</td></tr></table></div>
          <p class="note">= 4 + 1 + 0.5 + 0.125 = 5.625. Storing 6.7: nearest is 0110.1011 = 6.6875. Absolute error 0.0125; relative error 0.0125 / 6.7 ≈ 0.19%.</p></div>
      </div>` },
      { kind:'html', html:`<div class="mini"><h3>Floating point: 8-bit mantissa, 4-bit exponent (both two’s complement)</h3><div class="tablewrap"><table class="t">
        <tr><th>Mantissa</th><th>Exponent</th><th>Working</th><th>Value</th></tr>
        <tr><td>0.1101000</td><td>0011 (= 3)</td><td>move the point 3 right: 0110.1</td><td>6.5</td></tr>
        <tr><td>1.0110000</td><td>0010 (= 2)</td><td>mantissa = −1 + ¼ + ⅛ = −0.625; × 2² </td><td>−2.5</td></tr>
        <tr><td>0.1000000</td><td>1101 (= −3)</td><td>0.5 × 2⁻³</td><td>0.0625</td></tr></table></div>
        <p class="note"><b>Normalising.</b> Un-normalised 0.0011010 × 2⁵: shift the mantissa 2 places left to 0.1101000 and subtract 2 from the exponent → × 2³ (still 6.5). Negative: 1.1101000 × 2³ (= −1.5) → shift left 2 → 1.0100000 × 2¹ (still −1.5). Normalised means positive mantissas start <b>0.1</b> and negative ones start <b>1.0</b>. Why: makes the most of the mantissa bits (maximum precision) and gives each number one unique representation.</p></div>` },
    ],
    defs:[
      { term:'Unsigned binary', def:'Represents only non-negative integers; with $n$ bits the minimum is 0 and the maximum is $2^n - 1$.', ref:'4.5.4.1' },
      { term:'Two’s complement', def:'A signed binary scheme where the most significant bit has a negative place value ($-2^{n-1}$), so negative and positive integers can be stored and subtraction done by addition.' },
      { term:'Overflow', def:'The result of a calculation is too large (in magnitude) to be represented in the available bits.' },
      { term:'Underflow', def:'A number is too close to zero (too small in magnitude) to be represented with the available bits, so it is stored as zero.' },
      { term:'Normalised floating point', def:'The mantissa is shifted so the first two bits differ (0.1… for positive, 1.0… for negative), giving maximum precision for the number of bits and a unique representation.' },
      { term:'Absolute / relative error', def:'Absolute error is the difference between the true value and the stored value. Relative error is the absolute error divided by the true value.' },
    ],
    extras:[
      { title:'Fixed vs floating point', html:`<div class="tablewrap"><table class="t">
        <tr><th></th><th>Fixed point</th><th>Floating point</th></tr>
        <tr><td>Range</td><td>Small for the bits used</td><td>Much larger, including very small values</td></tr>
        <tr><td>Precision</td><td>Same absolute precision everywhere</td><td>High near zero, lower for big numbers; depends on mantissa length</td></tr>
        <tr><td>Speed</td><td>Faster — simple integer arithmetic</td><td>Slower — must handle exponents (needs normalising)</td></tr>
        <tr><td>Trade-off</td><td colspan="2">For a fixed total, more mantissa bits = more precision; more exponent bits = more range.</td></tr></table></div>
        <p class="note">Why errors happen: a value is stored exactly only if it’s a binary fraction that fits in the bits available. 0.1₁₀ = 0.000110011…₂ recurs forever, so it can never be stored exactly.</p>` }
    ],
    examples:[
{ title:'Normalised floating point', marks:5, source:'In the style of AQA 7517/2 (2023 Q6)',
        q:`<p>Numbers use an 8-bit two’s complement mantissa and a 4-bit two’s complement exponent. (a) Find the denary value of mantissa <code>0.1011000</code>, exponent <code>0011</code>. [2] (b) Write −23.25 in normalised form. [3]</p>`,
        a:`<p><b>(a)</b> Mantissa $= \\tfrac12 + \\tfrac18 + \\tfrac1{16} = 0.6875$; exponent 3; $0.6875\\times2^3 = 5.5$.</p>
        <p><b>(b)</b> +23.25 = 10111.01₂ = 0.1011101 × 2⁵. Negate the mantissa (flip and add 1): 0.1011101 → 1.0100011. Exponent 5 = 0101.</p>
        <p>Mantissa <code>1.0100011</code>, exponent <code>0101</code>. Check: $(-1 + \\tfrac14 + \\tfrac1{64} + \\tfrac1{128})\\times32 = -0.7265625\\times32 = -23.25$ ✓</p>`,
        tip:'Normalised negatives start <code>1.0</code>, positives <code>0.1</code>. Convert the positive value first, then take the two’s complement of the mantissa.' },
      { title:'Two’s complement subtraction', marks:3, source:'In the style of AQA 7517/2',
        q:`<p>Using 8-bit two’s complement, calculate 35 − 77 by addition, showing your working.</p>`,
        a:`<p>35 = 0010 0011. 77 = 0100 1101 → flip 1011 0010, add 1 → −77 = 1011 0011.</p>
        <p>0010 0011 + 1011 0011 = 1101 0110 = −128 + 64 + 16 + 4 + 2 = −42 ✓</p>`,
        tip:'Ignore any carry out of the 8th bit.' },
{ title:'Fixed point and rounding errors', marks:5, source:'In the style of AQA 7517/2',
        q:`<p>An unsigned 8-bit fixed point format has 4 bits before the binary point and 4 after.</p>
        <p>(a) Convert <code>0110.1010</code> to denary. [1]</p>
        <p>(b) Represent 0.1 as closely as possible in this format, and calculate the absolute and relative errors. [3]</p>
        <p>(c) State the largest number this format can represent. [1]</p>`,
        a:`<p><b>(a)</b> $4 + 2 + \\tfrac12 + \\tfrac18 = 6.625$.</p>
        <p><b>(b)</b> The fraction bits are worth $\\tfrac12, \\tfrac14, \\tfrac18, \\tfrac1{16}$. The nearest value to 0.1 is <code>0000.0010</code> = 0.125 (0.0625 is further away).</p>
        <p>Absolute error $= 0.125 - 0.1 = 0.025$. Relative error $= \\dfrac{0.025}{0.1} = 0.25$ (25%).</p>
        <p><b>(c)</b> <code>1111.1111</code> $= 15.9375$.</p>`,
        tip:'Relative error = absolute error ÷ the value you meant to store. Small numbers suffer the biggest relative errors in fixed point.' },
{ title:'One byte, three meanings', marks:3, source:'In the style of AQA 7517/2',
        q:`<p>A byte holds 1011 0110. Give its value (a) in hexadecimal [1] (b) as an unsigned binary integer [1] (c) as a two’s complement integer. [1]</p>`,
        a:`<p>(a) 1011 = B, 0110 = 6, so B6.</p>
        <p>(b) 128 + 32 + 16 + 4 + 2 = 182.</p>
        <p>(c) The top bit is worth −128: −128 + 32 + 16 + 4 + 2 = −74. (Check: 182 − 256 = −74.)</p>`,
        tip:'Same bits, different answers: the meaning depends on the data type, not the bits.' }
    ], // end examples
  });
})();
