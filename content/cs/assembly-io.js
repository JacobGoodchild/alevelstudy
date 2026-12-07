/* CS · Paper 2 · 4.7.3–4.7.5 Assembly language, interrupts, performance, devices */
(function(){
  const C = Atlas.code;
  Atlas.register('cs/assembly-io', {
    intro:'Assembly language is machine code written with <b>mnemonics</b> instead of binary. The exam uses AQA’s small instruction set with registers R0–R12. An operand is either <b>immediate</b> (the value itself, written <code>#5</code>) or <b>direct</b> (the address of the value). <b>Interrupts</b> let devices get the processor’s attention. Several things decide how fast the processor runs. Finally, the devices around it: barcode readers, cameras, laser printers, RFID, and storage.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'ins', col:1, row:1, cls:'core', t:'Instructions', x:'opcode + operand(s)' },
        { id:'mode', col:2, row:1, cls:'soft', t:'Addressing modes', x:'immediate: operand is the datum · direct: operand is its address' },
        { id:'ops', col:3, row:1, cls:'core', t:'Operations', x:'load, store, add, subtract, compare, branch, AND/OR/XOR/NOT, shifts, halt' },
        { id:'int', col:1, row:2, cls:'core', t:'Interrupts', x:'signal → ISR · save the volatile environment' },
        { id:'perf', col:2, row:2, t:'Performance', x:'cores · cache · clock speed · word length · bus widths' },
        { id:'io', col:3, row:2, t:'I/O devices', x:'barcode reader · digital camera · laser printer · RFID' },
        { id:'sto', col:2, row:3, cls:'soft', t:'Secondary storage', x:'hard disk · optical · SSD' },
      ],
      links:[ { from:'ins', to:'mode', label:'' }, { from:'mode', to:'ops', label:'' }, { from:'ins', to:'int', label:'' }, { from:'int', to:'perf', label:'' }, { from:'perf', to:'sto', label:'' }, { from:'io', to:'sto', label:'' } ]
    },
    graphsTitle:'Assembly and interrupts', graphsHint:'The exam paper gives you the instruction table',
    graphs:[
      { kind:'html', html:`<div class="tablewrap"><table class="t">
        <tr><th>Instruction</th><th>Meaning</th></tr>
        <tr><td><code>LDR Rd, &lt;memory ref&gt;</code></td><td>Load the value at the memory location into register d</td></tr>
        <tr><td><code>STR Rd, &lt;memory ref&gt;</code></td><td>Store the value in register d at the memory location</td></tr>
        <tr><td><code>ADD Rd, Rn, &lt;operand2&gt;</code> · <code>SUB …</code></td><td>Rd = Rn + operand2 · Rd = Rn − operand2</td></tr>
        <tr><td><code>MOV Rd, &lt;operand2&gt;</code></td><td>Copy operand2 into Rd</td></tr>
        <tr><td><code>CMP Rn, &lt;operand2&gt;</code></td><td>Compare (sets flags for the next conditional branch)</td></tr>
        <tr><td><code>B &lt;label&gt;</code> · <code>BEQ / BNE / BGT / BLT &lt;label&gt;</code></td><td>Always branch · branch if equal / not equal / greater / less than (after CMP)</td></tr>
        <tr><td><code>AND · ORR · EOR Rd, Rn, &lt;operand2&gt;</code> · <code>MVN Rd, &lt;operand2&gt;</code></td><td>Bitwise AND, OR, XOR · bitwise NOT</td></tr>
        <tr><td><code>LSL · LSR Rd, Rn, &lt;operand2&gt;</code></td><td>Logical shift left / right by operand2 places</td></tr>
        <tr><td><code>HALT</code></td><td>Stop</td></tr></table></div>
        <p class="note">&lt;operand2&gt; is <code>#n</code> (immediate: the number n) or <code>Rm</code> (a register). &lt;memory ref&gt; is a memory address (direct). Shifting left one place doubles an unsigned number; right halves it. A label is an identifier followed by a colon (<code>loop:</code>). General-purpose registers are R0–R12. Checked against the table printed in AQA 7517/2, June 2023; the exam always prints this table for you.</p>` },
      { kind:'html', html:`<div class="cols2">
        ${C(`
              LDR R0, 100     ; R0 = value at address 100
              LDR R1, 101     ; R1 = value at address 101
              CMP R0, R1
              BGT first       ; if R0 > R1 jump to 'first'
              STR R1, 102     ; otherwise R1 is larger
              B done
          first:
              STR R0, 102
          done:
              HALT`, 'Store the larger of two numbers', 'plain')}
        ${C(`
              MOV R0, #0      ; total = 0   (immediate)
              MOV R1, #1      ; i = 1
          loop:
              ADD R0, R0, R1  ; total = total + i
              ADD R1, R1, #1  ; i = i + 1
              CMP R1, #11
              BNE loop        ; repeat until i = 11
              STR R0, 200     ; store 55 at address 200 (direct)
              HALT`, 'Add 1 to 10', 'plain')}
      </div>` },
      { kind:'html', html:`<div class="mini"><h3>What happens on an interrupt</h3><ol style="margin:0;padding-left:20px;font-size:14.5px;color:var(--ink2)">
        <li>A device or program sends an interrupt signal (e.g. key pressed, printer out of paper, timer, error).</li>
        <li>At the end of the current fetch–execute cycle the processor checks for interrupts.</li>
        <li>If one has a higher priority than the current task, the <b>volatile environment</b> (PC, status register and other registers) is saved on the stack.</li>
        <li>The PC is loaded with the address of the right <b>interrupt service routine</b> (ISR), which runs.</li>
        <li>The saved values are restored, and the original program carries on exactly where it left off.</li></ol></div>` },
    ],
    defs:[
      { term:'Opcode / operand', def:'The opcode is the part of an instruction that says which operation to do (in the exam it also encodes the addressing mode). The operand is the data the operation uses: a value, a memory address or a register.' },
      { term:'Immediate addressing', def:'The operand is the datum.', ref:'4.7.3.4' },
      { term:'Direct addressing', def:'The operand is the address of the datum (in main memory or a register).', ref:'4.7.3.4' },
      { term:'Interrupt', def:'A signal to the processor from a device or program that something needs attention, causing the current program to be suspended.' },
      { term:'Interrupt service routine', def:'The code that is run to deal with a particular interrupt.' },
      { term:'Volatile environment', def:'The contents of the PC, status register and other registers of the interrupted program. It must be saved (on the stack) so the program can resume exactly where it stopped.' },
      { term:'Secondary storage', def:'Non-volatile storage that keeps programs and data when the power is off, with far larger capacity than main memory.' },
    ],
    extras:[
      { title:'Processor performance', html:`<div class="tablewrap"><table class="t">
        <tr><th>Factor</th><th>Effect</th></tr>
        <tr><td>Multiple cores</td><td>Can run several instructions/processes at once — but only if the software can be split up (parallelised); some tasks are sequential.</td></tr>
        <tr><td>Cache memory</td><td>Small, very fast memory on the processor holding recently/frequently used instructions and data, so fewer slow trips to main memory. Bigger is better but costlier.</td></tr>
        <tr><td>Clock speed</td><td>More cycles per second → more instructions per second (limited by heat).</td></tr>
        <tr><td>Word length</td><td>More bits processed in one go.</td></tr>
        <tr><td>Address bus width</td><td>More memory can be addressed.</td></tr>
        <tr><td>Data bus width</td><td>More bits transferred per memory access → fewer accesses.</td></tr></table></div>` },
      { title:'Devices', html:`<div class="cols2">
        <div class="mini"><h3>Input and output</h3><ul>
          <li><b>Barcode reader</b>: shines light (laser or LED) on the bars; light reflects off white, is absorbed by black. A sensor turns the reflection pattern into a number.</li>
          <li><b>Digital camera</b>: light through the lens hits a sensor (CCD/CMOS) made of millions of light-sensitive cells; each gives a voltage that an ADC turns into a pixel value (with a colour filter for red/green/blue).</li>
          <li><b>Laser printer</b>: a laser draws the page as an electrostatic charge pattern on a rotating drum; toner sticks to the charged areas, is transferred to the paper and fused by heat.</li>
          <li><b>RFID</b>: a reader sends radio waves; a tag’s antenna picks them up (passive tags are powered by them) and the tag sends back its data. No line of sight needed.</li></ul></div>
        <div class="mini"><h3>Secondary storage</h3><div class="tablewrap"><table class="t">
          <tr><th></th><th>Hard disk</th><th>Optical</th><th>SSD</th></tr>
          <tr><td>How</td><td>Magnetic platters spin; heads on an arm read/write magnetised regions</td><td>Laser reads pits and lands (reflection) on a spinning disc</td><td>NAND flash: floating-gate transistors trap charge; a controller manages pages and blocks</td></tr>
          <tr><td>Speed</td><td>Moderate (moving parts)</td><td>Slow</td><td>Fastest: lower latency, faster transfer</td></tr>
          <tr><td>Capacity / cost</td><td>Large, cheap per GB</td><td>Small, very cheap</td><td>Large, dearer per GB</td></tr>
          <tr><td>Other</td><td>Can be damaged by knocks</td><td>Portable, for distribution</td><td>No moving parts, robust; a page must be erased before rewriting, and erasing works on whole blocks</td></tr></table></div></div></div>` }
    ],
    examples:[
{ title:'Bitwise instructions', marks:2, source:'In the style of AQA 7517/2 (2023 Q7)',
        q:`<p>Using the AQA instruction set, show in binary the result of (a) <code>AND R0, R1, #15</code> when R1 holds 92, (b) <code>ORR R0, R1, #48</code> when R1 holds 5.</p>`,
        a:`<p><b>(a)</b> 0101 1100 AND 0000 1111 = <b>0000 1100</b> (12) — keeps only the low 4 bits (a mask).</p>
        <p><b>(b)</b> 0000 0101 OR 0011 0000 = <b>0011 0101</b> (53) — sets bits 4 and 5. (Adding 48 to a digit 0–9 like this gives its ASCII code.)</p>`,
        tip:'AND clears bits (mask), OR sets bits, EOR toggles bits.' },
      { title:'Write a short program', marks:4, source:'In the style of AQA 7517/2',
        q:`<p>Write AQA assembly to compare the values in memory locations 100 and 101 and store the larger in location 102.</p>`,
        a:`<pre class="code"><code>    LDR R0, 100
    LDR R1, 101
    CMP R0, R1
    BGT first
    STR R1, 102
    B end
first:
    STR R0, 102
end:
    HALT</code></pre>`,
        tip:'CMP sets flags; the branch reads them. Don’t forget the unconditional B to skip the other branch.' },
{ title:'Trace an assembly loop', marks:5, source:'In the style of AQA 7517/2 (assembly language)',
        q:`<p>Memory address 100 holds the value 13. Trace the program, and state what it calculates.</p>
        <pre class="code"><code>      LDR R0, 100
      MOV R1, #0
loop: CMP R0, #3
      BLT done
      SUB R0, R0, #3
      ADD R1, R1, #1
      B loop
done: STR R1, 101
      STR R0, 102
      HALT</code></pre>`,
        a:`<div class="tablewrap"><table class="t"><tr><th>R0</th><th>R1</th><th>R0 &lt; 3?</th></tr>
        <tr><td>13</td><td>0</td><td>no</td></tr>
        <tr><td>10</td><td>1</td><td>no</td></tr>
        <tr><td>7</td><td>2</td><td>no</td></tr>
        <tr><td>4</td><td>3</td><td>no</td></tr>
        <tr><td>1</td><td>4</td><td>yes → done</td></tr></table></div>
        <p>Address 101 gets 4 and address 102 gets 1.</p>
        <p>It divides the number at address 100 by 3 using repeated subtraction: the <b>quotient</b> goes to 101 and the <b>remainder</b> to 102 (13 = 4 × 3 + 1).</p>`,
        tip:'CMP only sets the flags; the branch on the next line decides whether to jump. Write a new row in your trace table every time a register changes.' }
    ], // end examples
  });
})();
