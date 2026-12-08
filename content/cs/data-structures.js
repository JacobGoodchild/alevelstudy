/* CS · Paper 1 · 4.2.1–4.2.3 Data structures, queues, stacks */
(function(){
  const C = Atlas.code;
  // draw an array of cells as boxes; vals: array of strings ('' = empty); marks: {index: label}
  const cells = (y, vals, marks, hi) => {
    const segs = [], labels = [];
    vals.forEach((v,i)=>{
      const x = i*1.0 + 0.5;
      segs.push({x1:x,y1:y,x2:x+1,y2:y,color:'ink',width:1.2},{x1:x,y1:y+1,x2:x+1,y2:y+1,color:'ink',width:1.2},{x1:x,y1:y,x2:x,y2:y+1,color:'ink',width:1.2});
      if (i===vals.length-1) segs.push({x1:x+1,y1:y,x2:x+1,y2:y+1,color:'ink',width:1.2});
      if (v!=='') labels.push({x:x+0.5,y:y+0.5,html:v});
      labels.push({x:x+0.5,y:y-0.3,html:String(i),cls:'small'});
    });
    return {segs, labels};
  };
  const q1 = cells(3.6, ['','','C','D','E','F','G'], {});
  const q2 = cells(0.6, ['H','I','C','D','E','F','G'], {});
  Atlas.register('cs/data-structures', {
    intro:'A <b>data structure</b> is a way of organising data so it can be used efficiently. An <b>abstract data type</b> (ADT) says what operations you can do (push, pop, enqueue…) without saying how they’re built — usually an array plus pointers. <b>Static</b> structures have a fixed size; <b>dynamic</b> ones grow and shrink while the program runs.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'arr', col:1, row:1, cls:'soft', t:'Arrays', x:'1-D (a vector) · 2-D (a matrix) · indexed by a tuple of integers' },
        { id:'files', col:1, row:2, t:'Fields, records, files', x:'text files · binary files' },
        { id:'adt', col:2, row:1, cls:'core', t:'Abstract data types', x:'defined by operations, not implementation' },
        { id:'sd', col:3, row:1, cls:'soft', t:'Static vs dynamic', x:'fixed size vs grows at run time (heap)' },
        { id:'stack', col:2, row:2, cls:'core', t:'Stack (LIFO)', x:'push · pop · peek · isEmpty · isFull' },
        { id:'queue', col:3, row:2, cls:'core', t:'Queue (FIFO)', x:'enqueue · dequeue · isEmpty · isFull' },
        { id:'qt', col:3, row:3, t:'Queue types', x:'linear · circular · priority' },
        { id:'uses', col:2, row:3, t:'Uses', x:'stack: calls, undo, RPN · queue: buffers, print jobs, BFS' },
      ],
      links:[ { from:'arr', to:'adt', label:'build on' }, { from:'arr', to:'files', label:'' }, { from:'adt', to:'sd', label:'' }, { from:'adt', to:'stack', label:'' }, { from:'adt', to:'queue', label:'' }, { from:'queue', to:'qt', label:'', strong:true }, { from:'stack', to:'uses', label:'' } ]
    },
    formulas:{ title:'Key rules', hint:'Pointer arithmetic for array-based structures', cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'Stack (array, top pointer)', items:[
          { id:'s0', tex:'\\text{top} = -1', label:'empty stack', src:'memorise', display:false },
          { id:'s1', tex:'\\text{top} = \\text{max} - 1', label:'full stack', src:'memorise', display:false } ]},
        { id:'g2', col:2, row:1, title:'Circular queue', items:[
          { id:'c1', tex:'\\text{rear} \\leftarrow (\\text{rear}+1) \\bmod \\text{max}', label:'enqueue: move rear, wrapping round', src:'memorise', display:false },
          { id:'c2', tex:'\\text{front} \\leftarrow (\\text{front}+1) \\bmod \\text{max}', label:'dequeue: move front', src:'memorise', display:false },
          { id:'c3', tex:'\\text{size} = 0 \\ /\\ \\text{size} = \\text{max}', label:'empty / full — easiest with a size counter', src:'memorise', display:false } ]},
        { id:'g3', col:3, row:1, title:'Linear queue', items:[
          { id:'l1', tex:'\\text{rear} = \\text{max} - 1', label:'full — even if there are empty spaces at the front (wasted space)', src:'memorise', display:false } ]},
      ],
      links:[ { from:'c1', to:'c2', label:'' }, { from:'c2', to:'c3', label:'' } ]
    },
    graphsTitle:'Diagrams and code', graphsHint:'Array-based implementations',
    graphs:[
      { title:'Circular queue (size 7) wrapping round', plot:{ w:340, h:250, x:[0,8], y:[-0.6,5.4], noAxes:true, margin:{l:6,r:6,t:6,b:6},
          segs:[].concat(q1.segs, q2.segs),
          labels:[].concat(q1.labels, q2.labels, [
            {x:4,y:5.05,html:'A, B dequeued: front = 2, rear = 6',cls:'small'},
            {x:4,y:2.05,html:'enqueue H, I: rear = (6+1) mod 7 = 0, then 1',cls:'small'} ]) },
        cap:'A and B were in slots 0 and 1 and have been removed. A linear queue would now say “full” because rear = 6. A circular queue wraps the rear round to 0 and reuses the freed slots. Now size = 7 = max, so it really is full.' },
      { kind:'html', html:`<div class="cols2">
        ${C(`
          const int Max = 5;
          int[] items = new int[Max];
          int top = -1;                     // empty

          void Push(int x)
          {
              if (top == Max - 1) throw new Exception("Stack full");   // overflow
              top++;
              items[top] = x;
          }
          int Pop()
          {
              if (top == -1) throw new Exception("Stack empty");       // underflow
              int x = items[top];
              top--;
              return x;
          }
          int Peek() { return items[top]; }   // look, don't remove`, 'Stack using an array')}
        ${C(`
          const int Max = 7;
          string[] q = new string[Max];
          int front = 0, rear = -1, size = 0;

          void Enqueue(string x)
          {
              if (size == Max) throw new Exception("Queue full");
              rear = (rear + 1) % Max;          // wrap round
              q[rear] = x;
              size++;
          }
          string Dequeue()
          {
              if (size == 0) throw new Exception("Queue empty");
              string x = q[front];
              front = (front + 1) % Max;
              size--;
              return x;
          }`, 'Circular queue using an array')}
      </div>` },
      { kind:'html', html:`<div class="cols2">
        ${C(`
          // text file: write then read line by line
          using (StreamWriter w = new StreamWriter("scores.txt"))
          {
              w.WriteLine("Ann,17");
              w.WriteLine("Raj,22");
          }
          using (StreamReader r = new StreamReader("scores.txt"))
          {
              while (!r.EndOfStream)
              {
                  string[] parts = r.ReadLine().Split(',');
                  Console.WriteLine(parts[0] + " scored " + parts[1]);
              }
          }`, 'Text files (System.IO)')}
        ${C(`
          // binary file: values stored as raw bytes, not text
          using (BinaryWriter bw = new BinaryWriter(File.Open("data.bin", FileMode.Create)))
          {
              bw.Write("Ann");   // string
              bw.Write(17);      // int (4 bytes)
              bw.Write(3.5);     // double (8 bytes)
          }
          using (BinaryReader br = new BinaryReader(File.Open("data.bin", FileMode.Open)))
          {
              string name = br.ReadString();   // must read back
              int age = br.ReadInt32();        // in the same order
              double h = br.ReadDouble();
          }`, 'Binary files')}
      </div>` },
      { kind:'html', html:`<div class="mini"><h3>Priority queue</h3><p>Each item has a priority. Items are removed highest priority first; items with equal priority leave in FIFO order. In an array, either insert each new item in its correct place (enqueue is slow, dequeue fast), or add at the rear and search for the highest priority when removing.</p></div>` },
    ],
    defs:[
      { term:'Abstract data type', def:'A logical description of how data is viewed and the operations that can be performed on it, with no detail of how it is implemented.' },
      { term:'Static data structure', def:'Has a fixed size, set when it is created (e.g. an array). Memory may be wasted, but access is fast and no pointers are needed.' },
      { term:'Dynamic data structure', def:'Can change size while the program runs, using memory from the heap as needed. Efficient on memory but needs pointers and may hit the heap limit.' },
      { term:'Stack', def:'A last in, first out (LIFO) structure. Items are pushed onto and popped off the top. Peek (top) returns the value of the top element without removing it.', ref:'4.2.3' },
      { term:'Queue', def:'A first in, first out (FIFO) structure. Items are added at the rear and removed from the front.', ref:'4.2.2' },
      { term:'Circular queue', def:'A queue in an array where the front and rear pointers wrap round to the start, so space freed at the front is reused.' },
      { term:'Priority queue', def:'A queue where each item has a priority; the highest-priority item is removed first, and items of equal priority are FIFO.' },
      { term:'Array', def:'A set of elements of the same data type, indexed by integers. An n-dimensional array is indexed by a tuple of n integers.', ref:'4.2.1.2' },
    ],
    extras:[
      { title:'Static vs dynamic', html:`<div class="tablewrap"><table class="t">
        <tr><th></th><th>Static</th><th>Dynamic</th></tr>
        <tr><td>Size</td><td>Fixed when created</td><td>Grows and shrinks at run time</td></tr>
        <tr><td>Memory</td><td>May waste space or run out</td><td>Uses only what it needs (from the heap)</td></tr>
        <tr><td>Access</td><td>Direct by index — fast</td><td>Often by following pointers — slower</td></tr>
        <tr><td>Extra storage</td><td>None</td><td>Pointers to the next item</td></tr>
        <tr><td>Overflow</td><td>Possible when full</td><td>Only when the heap runs out</td></tr></table></div>` }
    ],
    examples:[
{ title:'Circular queue', marks:4, source:'In the style of AQA 7517/1',
        q:`<p>A circular queue is stored in an array of size 5 (indexes 0–4) with front and rear pointers. Initially it is empty with front = 0, rear = −1, size = 0. Show the contents and pointers after: Enqueue A, B, C, D; Dequeue; Dequeue; Enqueue E, F, G.</p>`,
        a:`<p>After A, B, C, D: [A, B, C, D, _], front 0, rear 3, size 4.</p>
        <p>After two dequeues (A then B removed): front 2, rear 3, size 2.</p>
        <p>Enqueue E → index 4 (rear 4). F → rear wraps to $(4 + 1) \\bmod 5 = 0$. G → rear 1. Array: [F, G, C, D, E], front 2, rear 1, size 5 (full).</p>`,
        tip:'Rear moves with <code>rear = (rear + 1) MOD maxSize</code> (here maxSize = 5, the array length — not the number of items). Dequeued items usually stay in the array — they’re just no longer between front and rear.' },
      { title:'Hash table with collisions', marks:3, source:'In the style of AQA 7517/1',
        q:`<p>Keys 27, 18, 29, 38 are inserted into a hash table of size 9 using hash = key MOD 9, with collisions handled by linear probing (try the next slot). Where does each key go? Why can’t a deleted slot simply be emptied?</p>`,
        a:`<p>27 MOD 9 = 0 → slot 0. 18 MOD 9 = 0 → collision → slot 1. 29 MOD 9 = 2 → slot 2. 38 MOD 9 = 2 → collision → slot 3.</p>
        <p>If 27 were deleted and slot 0 simply emptied, a search for 18 (hash 0) would stop at the empty slot 0 and wrongly report “not found”, even though 18 is in slot 1. Use a “deleted” marker instead.</p>`,
        tip:'Clustering makes linear probing slow when the table is nearly full — keep the load factor low or rehash into a bigger table.' },
      { title:'Evaluate Reverse Polish', marks:2, source:'In the style of AQA 7517/1',
        q:`<p>Use a stack to evaluate <code>3 4 + 2 * 5 -</code>, showing the stack after each step.</p>`,
        a:`<p>3 → [3]; 4 → [3, 4]; + → [7]; 2 → [7, 2]; * → [14]; 5 → [14, 5]; − → [9]. Result 9 (infix: $(3 + 4)\\times2 - 5$).</p>`,
        tip:'For − and ÷ the order matters: pop the right operand first.' },
{ title:'Stack with a top pointer', marks:4, source:'In the style of AQA 7517/1',
        q:`<p>A stack is stored in an array of size 5 (indexes 0–4), with top = −1 when empty. These operations run in order: Push(7), Push(3), Pop, Push(9), Push(4). (a) Give the value of top and the contents of the stack. [2] (b) What must Push check first, and what happens if the check fails? [2]</p>`,
        a:`<p>(a) Push 7 → top 0. Push 3 → top 1. Pop returns 3 → top 0. Push 9 → top 1 (9 overwrites 3 at index 1). Push 4 → top 2.</p>
        <p>top = 2; index 0 = 7, index 1 = 9, index 2 = 4 (4 is at the top).</p>
        <p>(b) Check whether the stack is full: top = 4 (max − 1). If it is, report stack overflow and do not add the item.</p>`,
        tip:'Pop does not wipe the array cell; it just moves top down. The old value is overwritten by the next push.' }
    ], // end examples
  });
})();
