/* CS · Paper 2 · 4.6.1–4.6.3 Hardware, software, languages and translators */
(function(){
  const C = Atlas.code;
  Atlas.register('cs/hardware-software', {
    intro:'<b>Hardware</b> is the physical parts; <b>software</b> is the programs that run on it. <b>System software</b> runs the computer (OS, utilities, libraries, translators); <b>application software</b> does the user’s tasks. Programmers mostly write in <b>high-level</b> languages; <b>translators</b> turn that into the <b>machine code</b> the processor actually runs.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'hw', col:1, row:1, cls:'soft', t:'Hardware', x:'physical components' },
        { id:'sw', col:2, row:1, cls:'soft', t:'Software', x:'sequences of instructions (programs)' },
        { id:'sys', col:1, row:2, cls:'core', t:'System software', x:'OS · utilities · libraries · translators' },
        { id:'app', col:3, row:1, t:'Application software', x:'word processor, browser, games…' },
        { id:'os', col:1, row:3, t:'Operating system', x:'hides hardware complexity · manages processors, memory, I/O' },
        { id:'lang', col:2, row:2, cls:'core', t:'Language levels', x:'machine code → assembly → imperative high-level' },
        { id:'tr', col:3, row:2, cls:'core', t:'Translators', x:'assembler · compiler · interpreter' },
        { id:'bc', col:3, row:3, t:'Bytecode', x:'intermediate code run by a virtual machine' },
        { id:'src', col:2, row:3, t:'Source vs object code', x:'what you write vs what runs' },
      ],
      links:[ { from:'hw', to:'sw', label:'runs' }, { from:'sw', to:'sys', label:'' }, { from:'sw', to:'app', label:'' }, { from:'sys', to:'os', label:'' }, { from:'lang', to:'tr', label:'need', strong:true }, { from:'tr', to:'bc', label:'' }, { from:'tr', to:'src', label:'' } ]
    },
    graphsTitle:'The same task at three levels', graphsHint:'Add two numbers in memory',
    graphs:[
      { kind:'html', html:`<div class="cols2">
        ${C(`
          int total = a + b;      // C#: one readable line`, 'Imperative high-level (C#)')}
        ${C(`
          LDR R0, 100    ; load the value at address 100 into R0
          LDR R1, 101    ; load the value at address 101 into R1
          ADD R2, R0, R1 ; R2 = R0 + R1
          STR R2, 102    ; store R2 at address 102`, 'Assembly language (AQA style)', 'plain')}
      </div>
      ${C(`
          0001 0000 0110 0100
          0001 0001 0110 0101
          0010 0010 0000 0001
          0011 0010 0110 0110`, 'Machine code (made-up encoding: opcode then operands, in binary)', 'plain')}` },
      { kind:'html', html:`<div class="tablewrap"><table class="t">
        <tr><th></th><th>Assembler</th><th>Compiler</th><th>Interpreter</th></tr>
        <tr><td>Translates</td><td>Assembly → machine code (one-to-one)</td><td>Whole high-level program → object code, in one go</td><td>High-level program, one statement at a time, executing as it goes</td></tr>
        <tr><td>Output</td><td>Object code</td><td>Object (executable) code, or bytecode</td><td>No object code</td></tr>
        <tr><td>Running it again</td><td>Run the object code</td><td>Run the executable — fast, no translator needed, source stays private</td><td>Must re-translate each time — slower; needs the interpreter</td></tr>
        <tr><td>Errors</td><td>—</td><td>Reported after the whole program is compiled</td><td>Stops at the first error — handy while developing</td></tr>
        <tr><td>Good for</td><td>Low-level code for specific hardware</td><td>Distributing finished software</td><td>Development, testing, running on different platforms</td></tr></table></div>
        <p class="note"><b>Bytecode:</b> some compilers (Java, C#) output an intermediate language instead of machine code. A virtual machine on each computer then interprets or just-in-time compiles it. Why: the same compiled file runs on any platform that has the VM (portability), and the source code isn’t shared.</p>` },
    ],
    defs:[
      { term:'Hardware', def:'The physical components of a computer system.', ref:'4.6.1.1' },
      { term:'Software', def:'The programs (sequences of instructions) that run on the hardware, plus their data.', ref:'4.6.1.1' },
      { term:'System software', def:'Software needed to run and manage the computer’s hardware and to provide a platform for other software: operating systems, utility programs, libraries and translators.', ref:'4.6.1.2' },
      { term:'Application software', def:'Software that lets the user do a specific task, e.g. a word processor or web browser.', ref:'4.6.1.2' },
      { term:'Utility program', def:'System software that performs a specific maintenance task, e.g. backup, compression, defragmentation, virus scanning.' },
      { term:'Library', def:'A collection of pre-written, pre-tested routines that programs can call.' },
      { term:'Operating system', def:'System software that hides the complexities of the hardware from users and programs, and handles resource management: allocating processors, memories and I/O devices among competing processes.', ref:'4.6.1.4' },
      { term:'Machine code', def:'Binary instructions that the processor can execute directly; processor specific.' },
      { term:'Assembly language', def:'A low-level language that uses mnemonics (e.g. ADD, LDR) for machine-code instructions — typically one assembly instruction per machine-code instruction.' },
      { term:'Imperative high-level language', def:'A language whose statements are commands that say how to change the program’s state, step by step. Each statement typically translates to several machine-code instructions, and it is independent of the processor.' },
      { term:'Source code / object code', def:'Source code is the program as written by the programmer. Object (executable) code is the translated version the processor can run.' },
    ],
    extras:[
      { title:'Low-level vs high-level', html:`<div class="tablewrap"><table class="t">
        <tr><th></th><th>Machine code / assembly</th><th>High-level</th></tr>
        <tr><td>Control</td><td>Direct control of hardware and registers</td><td>Hardware details hidden</td></tr>
        <tr><td>Speed and size</td><td>Can be very fast and compact</td><td>Usually fast enough; translator does the work</td></tr>
        <tr><td>Portability</td><td>Processor specific — won’t run on a different CPU</td><td>Portable: recompile for a new platform</td></tr>
        <tr><td>Ease</td><td>Hard to write, read and debug</td><td>Easier to write, read and maintain; built-in structures</td></tr>
        <tr><td>Used for</td><td>Device drivers, embedded systems, time-critical code</td><td>Almost everything else</td></tr></table></div>` }
    ],
    examples:[
{ title:'Compiler vs interpreter', marks:4, source:'In the style of AQA 7517/2',
        q:`<p>Compare compilers and interpreters, and say why some languages compile to bytecode.</p>`,
        a:`<p>A <b>compiler</b> translates the whole source into object code once; the program then runs fast without the compiler, and the source can be kept private. An <b>interpreter</b> translates and runs line by line each time; it’s slower but errors are found as you go and the code runs on any platform with the interpreter.</p>
        <p><b>Bytecode</b> (e.g. Java, C#) is compiled to an intermediate code run by a virtual machine: portable across platforms and faster than pure interpretation.</p>`,
        tip:'Give both sides of each comparison.' },
      { title:'Role of the operating system', marks:3, source:'In the style of AQA 7517/2',
        q:`<p>Describe three ways an operating system hides the complexity of the hardware.</p>`,
        a:`<ul><li><b>Processor scheduling</b>: shares CPU time between processes.</li><li><b>Memory management</b>: allocates and protects memory for each program (e.g. virtual memory).</li>
        <li><b>I/O device management</b>: drivers give programs one simple interface to many devices.</li></ul>`,
        tip:'The spec’s key phrase: the OS “hides the complexities of the hardware”.' },
{ title:'Why write in assembly language?', marks:4, source:'In the style of AQA 7517/2',
        q:`<p>Give two reasons why a programmer might write part of a program in assembly language rather than a high-level language, and two disadvantages of doing so.</p>`,
        a:`<p><b>Reasons</b> (any two):</p>
        <ul><li>Direct control of the hardware, e.g. specific registers or memory addresses (device drivers, embedded systems).</li>
        <li>The code can be made faster or smaller, which matters where memory is limited.</li>
        <li>No high-level compiler may exist for that processor.</li></ul>
        <p><b>Disadvantages</b> (any two):</p>
        <ul><li>Harder and slower to write, read, debug and maintain.</li>
        <li>Machine-specific: it only runs on that processor family (not portable).</li>
        <li>No high-level structures such as loops, functions and data types to help.</li></ul>`,
        tip:'"Faster" alone is weak. Say why: no translation overhead, and the programmer controls exactly which instructions run.' }
    ], // end examples
  });
})();
