/* CS · Paper 2 · 4.7.1–4.7.3 Computer organisation */
(function(){
  const rect = (x0,y0,x1,y1,color) => [ {x1:x0,y1:y0,x2:x1,y2:y0,color,width:1.6},{x1:x1,y1:y0,x2:x1,y2:y1,color,width:1.6},{x1:x1,y1:y1,x2:x0,y2:y1,color,width:1.6},{x1:x0,y1:y1,x2:x0,y2:y0,color,width:1.6} ];
  const busY = {addr:2.4, data:1.6, ctrl:0.8};
  const drop = (x, y0, y1, two, color) => two ? [{x1:x,y1:y0,x2:x,y2:y1,color,width:1.6,arrow:true},{x1:x,y1:y1,x2:x,y2:y0,color,width:1.6,arrow:true}] : [{x1:x,y1:y0,x2:x,y2:y1,color,width:1.6,arrow:true}];
  Atlas.register('cs/organisation', {
    intro:'Inside a computer, the <b>processor</b> works with <b>main memory</b> and <b>I/O controllers</b>, all joined by <b>buses</b>. Programs are stored in memory as machine-code instructions and fetched one at a time — the <b>stored program concept</b>. The processor runs the <b>fetch–decode–execute cycle</b>, using a handful of special <b>registers</b> to keep track of where it is.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'cpu', col:2, row:1, cls:'core', t:'Processor', x:'ALU · control unit · clock · registers' },
        { id:'mem', col:1, row:1, cls:'soft', t:'Main memory', x:'addressable: each location has an address' },
        { id:'io', col:3, row:1, cls:'soft', t:'I/O controllers', x:'interface between the processor and devices' },
        { id:'bus', col:2, row:2, cls:'core', t:'System bus', x:'address (one way) · data (two way) · control (two way)' },
        { id:'spc', col:1, row:2, t:'Stored program concept', x:'instructions in memory, fetched and executed serially' },
        { id:'arch', col:3, row:2, t:'Von Neumann vs Harvard', x:'shared vs separate memory for instructions and data' },
        { id:'fde', col:2, row:3, cls:'core', t:'Fetch–execute cycle', x:'PC · MAR · MBR · CIR · status register' },
      ],
      links:[ { from:'mem', to:'bus', label:'' }, { from:'cpu', to:'bus', label:'' }, { from:'io', to:'bus', label:'' }, { from:'mem', to:'spc', label:'' }, { from:'bus', to:'arch', label:'' }, { from:'spc', to:'fde', label:'', strong:true } ]
    },
    formulas:{ title:'Bus widths', hint:'What the number of lines tells you', cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'Address bus', items:[
          { id:'a', tex:'\\text{addressable locations} = 2^{\\text{width}}', label:'a 32-bit address bus can address $2^{32}$ locations', src:'memorise' } ]},
        { id:'g2', col:2, row:1, title:'Data bus', items:[
          { id:'d', tex:'\\text{bits moved per transfer} = \\text{width}', label:'usually matches the word length', src:'memorise' } ]},
        { id:'g3', col:3, row:1, title:'Instruction format', items:[
          { id:'op', tex:'\\text{opcode bits} = k \\Rightarrow 2^k \\text{ opcodes}', label:'e.g. 4-bit opcode (3 bits operation + 1 bit addressing mode): 16 opcodes', src:'memorise' } ]},
      ]
    },
    graphsTitle:'Diagrams', graphsHint:'',
    graphs:[
      { title:'Processor, memory and I/O on the system bus', wide:true, plot:{ w:640, h:260, x:[0,16], y:[0.2,6.6], noAxes:true, margin:{l:6,r:6,t:6,b:6},
          segs:[].concat(rect(0.6,3.4,4.6,6.2,'acc'), rect(6,3.4,10,6.2,'ink'), rect(11.4,3.4,15.4,6.2,'ink'),
            [{x1:0.4,y1:busY.addr,x2:15.6,y2:busY.addr,color:'pos',width:2.4},{x1:0.4,y1:busY.data,x2:15.6,y2:busY.data,color:'neg',width:2.4},{x1:0.4,y1:busY.ctrl,x2:15.6,y2:busY.ctrl,color:'purple',width:2.4}],
            drop(1.6,3.4,busY.addr+0.05,false,'pos'), drop(2.6,3.4,busY.data+0.05,true,'neg'), drop(3.6,3.4,busY.ctrl+0.05,true,'purple'),
            drop(7,busY.addr+0.05,3.4,false,'pos'), drop(8,3.4,busY.data+0.05,true,'neg'), drop(9,3.4,busY.ctrl+0.05,true,'purple'),
            drop(12.4,busY.addr+0.05,3.4,false,'pos'), drop(13.4,3.4,busY.data+0.05,true,'neg'), drop(14.4,3.4,busY.ctrl+0.05,true,'purple')),
          labels:[ {x:2.6,y:5.4,html:'<b>Processor</b>'},{x:2.6,y:4.6,html:'ALU · CU · registers',cls:'small'},
                   {x:8,y:5.4,html:'<b>Main memory</b>'},{x:8,y:4.6,html:'instructions + data',cls:'small'},
                   {x:13.4,y:5.4,html:'<b>I/O controllers</b>'},{x:13.4,y:4.6,html:'→ devices',cls:'small'},
                   {x:5.3,y:busY.addr+0.25,html:'address bus',cls:'small'},{x:5.3,y:busY.data+0.25,html:'data bus',cls:'small'},{x:5.3,y:busY.ctrl+0.25,html:'control bus',cls:'small'} ] },
        cap:'Address bus: one way, processor → memory/I/O (which location). Data bus: two way (the value itself). Control bus: two way (signals such as memory read, memory write, clock, interrupt, bus request).' },
      { kind:'html', html:`<div class="cols2"><div class="mini"><h3>Fetch–decode–execute in register transfer notation</h3><div class="tablewrap"><table class="t">
          <tr><th>Stage</th><th>Step</th></tr>
          <tr><td rowspan="4">Fetch</td><td>MAR ← [PC] (address sent on the address bus)</td></tr>
          <tr><td>MBR ← [Memory]<sub>addressed</sub> (control bus: memory read; data on the data bus)</td></tr>
          <tr><td>PC ← [PC] + 1</td></tr>
          <tr><td>CIR ← [MBR]</td></tr>
          <tr><td>Decode</td><td>Control unit splits the instruction in the CIR into opcode and operand and works out what to do</td></tr>
          <tr><td>Execute</td><td>Carry it out (e.g. load data via MAR/MBR, ALU does arithmetic, a branch changes the PC); status register flags updated</td></tr>
          <tr><td>Then</td><td>Check for interrupts; repeat</td></tr></table></div></div>
        <div class="mini"><h3>Registers</h3><ul>
          <li><b>PC</b> program counter: address of the next instruction.</li>
          <li><b>CIR</b> current instruction register: the instruction being decoded/executed.</li>
          <li><b>MAR</b> memory address register: the address about to be read from or written to.</li>
          <li><b>MBR</b> memory buffer register: data just read from memory or about to be written.</li>
          <li><b>Status register</b>: flags such as carry, zero, negative, overflow, and interrupt status.</li>
          <li><b>General-purpose registers</b>: fast temporary storage for data being worked on.</li></ul></div></div>` },
    ],
    defs:[
      { term:'Stored program concept', def:'Machine code instructions stored in main memory are fetched and executed serially by a processor that performs arithmetic and logical operations.', ref:'4.7.2' },
      { term:'Bus', def:'A set of parallel wires connecting components, used to carry data, addresses or control signals between them.' },
      { term:'Addressable memory', def:'Memory in which every location has a unique address, so the processor can read or write any location directly.' },
      { term:'Von Neumann architecture', def:'Instructions and data share one memory and one set of buses. Used extensively in general-purpose computing systems.', ref:'4.7.1' },
      { term:'Harvard architecture', def:'Instructions and data are stored in separate memories with separate buses, so both can be fetched at once. Used in embedded systems such as digital signal processing (DSP).', ref:'4.7.1' },
      { term:'Arithmetic logic unit', def:'Carries out arithmetic (add, subtract…) and logical (AND, OR, compare, shift…) operations.' },
      { term:'Control unit', def:'Decodes instructions and sends control signals to coordinate the other components, controlling the fetch–execute cycle.' },
      { term:'Clock', def:'Generates a regular signal that synchronises the processor’s operations; one instruction step per tick (or more).' },
      { term:'Processor instruction set', def:'All the instructions a processor can execute. It is processor specific. Each instruction is an opcode plus one or more operands (a value, memory address or register).', ref:'4.7.3.3' },
      { term:'I/O controller', def:'An interface between the processor’s buses and an input or output device, translating signals and buffering data.' },
    ],
    examples:[
{ title:'Fetch–execute cycle', marks:5, source:'In the style of AQA 7517/2',
        q:`<p>Describe the fetch stage of the fetch–decode–execute cycle, naming the registers and buses used.</p>`,
        a:`<ol><li>The address in the <b>PC</b> is copied to the <b>MAR</b>.</li><li>The address is sent along the <b>address bus</b>; a read signal goes on the <b>control bus</b>.</li>
        <li>The instruction at that address is sent along the <b>data bus</b> into the <b>MBR</b>.</li><li>The <b>PC</b> is incremented.</li><li>The instruction is copied from the MBR to the <b>CIR</b>, ready to decode.</li></ol>`,
        tip:'Use the register names exactly; order matters.' },
      { title:'Interrupts', marks:3, source:'In the style of AQA 7517/2 (2023 Q4)',
        q:`<p>Describe what an interrupt is and how the processor handles one.</p>`,
        a:`<p>An interrupt is a signal to the processor that a device or program needs attention (e.g. I/O finished, error, timer). At the end of the current fetch–execute cycle the processor checks for interrupts; if one has high enough priority, it saves the volatile environment (PC and other registers) on a stack, runs the interrupt service routine, then restores the registers and carries on.</p>`,
        tip:'“Saves the volatile environment” is the phrase examiners look for.' },
      { title:'Processor performance', marks:3, source:'In the style of AQA 7517/2',
        q:`<p>Explain three factors that affect processor performance.</p>`,
        a:`<ul><li><b>Multiple cores</b>: tasks can run in parallel (if the software is written to use them).</li><li><b>Cache size</b>: more frequently used data close to the CPU, fewer slow RAM accesses.</li><li><b>Clock speed</b>, <b>word length</b> and <b>bus widths</b>: more instructions per second, more bits processed/transferred at once.</li></ul>`,
        tip:'Say <i>why</i> each one helps, not just name it.' }
    ], // end examples
  });
})();
