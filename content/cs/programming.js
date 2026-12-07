/* CS · Paper 1 · 4.1.1 Programming */
(function(){
  const C = Atlas.code;
  Atlas.register('cs/programming', {
    intro:'Every imperative program is built from three ideas: <b>sequence</b> (one step after another), <b>selection</b> (choose a path) and <b>iteration</b> (repeat). On top of that you store data in <b>variables</b> of a <b>data type</b>, and package code into <b>subroutines</b> that take parameters and can return values. A subroutine that calls itself is <b>recursive</b>. Paper 1 is on screen in C#, so the code here is C#.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'types', col:1, row:1, cls:'soft', t:'Data types', x:'int · double · bool · char · string · DateTime · reference · records · arrays · user-defined' },
        { id:'stmts', col:2, row:1, cls:'core', t:'Statement types', x:'declaration · assignment · selection · iteration · subroutine call' },
        { id:'ops', col:3, row:1, cls:'soft', t:'Operations', x:'arithmetic · relational · Boolean · string handling · random numbers' },
        { id:'it', col:1, row:2, t:'Iteration', x:'definite (for) · indefinite: condition at start (while) or end (do…while)' },
        { id:'sub', col:2, row:2, cls:'core', t:'Subroutines', x:'named “out of line” block · parameters in · return value out' },
        { id:'scope', col:3, row:2, t:'Scope', x:'local: exists only while running, only visible inside · global: visible everywhere' },
        { id:'stack', col:1, row:3, t:'Stack frames', x:'each call pushes return address, parameters, local variables' },
        { id:'rec', col:2, row:3, cls:'core', t:'Recursion', x:'base case + general case' },
        { id:'exc', col:3, row:3, t:'Exception handling', x:'try · catch · finally' },
      ],
      links:[ { from:'types', to:'stmts', label:'' }, { from:'ops', to:'stmts', label:'' }, { from:'stmts', to:'it', label:'' }, { from:'stmts', to:'sub', label:'', strong:true },
              { from:'sub', to:'scope', label:'' }, { from:'sub', to:'stack', label:'each call' }, { from:'stack', to:'rec', label:'makes it work', strong:true }, { from:'sub', to:'exc', label:'' } ]
    },
    formulas:{ title:'Key rules', hint:'Things to know cold for Paper 1', cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'Integer division in C#', items:[
          { id:'d1', tex:'17\\ /\\ 5 = 3', label:'both <code>int</code> → integer division (truncates)', src:'memorise', display:false },
          { id:'d2', tex:'17\\ \\%\\ 5 = 2', label:'remainder (modulus); C# uses <code>%</code>, AQA pseudocode uses MOD and DIV', src:'memorise', display:false },
          { id:'d3', tex:'17.0\\ /\\ 5 = 3.4', label:'one <code>double</code> → real division', src:'memorise', display:false } ]},
        { id:'g2', col:2, row:1, title:'Rounding vs truncation', items:[
          { id:'r1', tex:'\\text{Math.Round}(2.7) = 3', label:'nearest. Careful: C# rounds halves to even by default, so <code>Math.Round(2.5) = 2</code>', src:'memorise', display:false },
          { id:'r2', tex:'\\text{Math.Truncate}(-2.7) = -2', label:'chop off the fraction (toward zero); <code>(int)</code> cast does the same', src:'memorise', display:false },
          { id:'r3', tex:'\\text{Math.Pow}(2, 3) = 8', label:'exponentiation (returns a <code>double</code>). Careful: <code>2 ^ 3</code> is XOR in C# and gives 1!', src:'memorise', display:false } ]},
        { id:'g3', col:3, row:1, title:'Boolean', items:[
          { id:'b1', tex:'\\texttt{!}\\ \\ \\texttt{\\&\\&}\\ \\ \\texttt{||}\\ \\ \\texttt{\\^{}}', label:'NOT, AND, OR, XOR in C# (<code>^</code> on bools is XOR)', src:'memorise', display:false },
          { id:'b2', tex:'\\texttt{==}\\ \\ \\texttt{!=}\\ \\ \\texttt{<}\\ \\ \\texttt{<=}', label:'relational: equal, not equal, less than, …', src:'memorise', display:false } ]},
      ],
      links:[ { from:'d1', to:'d2', label:'' }, { from:'d2', to:'d3', label:'' } ]
    },
    graphsTitle:'Code and diagrams', graphsHint:'C#, as used on Paper 1',
    graphs:[
      { kind:'html', html:`<div class="cols2">
        ${C(`
          // definite iteration: number of repeats known
          for (int i = 1; i <= 5; i++)
          {
              Console.WriteLine(i * i);
          }

          // indefinite, condition at the START (may run 0 times)
          int n = 100;
          while (n > 1)
          {
              n = n / 2;
          }

          // indefinite, condition at the END (runs at least once)
          string answer;
          do
          {
              Console.Write("Continue? ");
              answer = Console.ReadLine();
          } while (answer != "n");`, 'Iteration')}
        ${C(`
          // a function: takes parameters, returns a value
          static int Factorial(int n)
          {
              if (n <= 1) return 1;          // base case
              return n * Factorial(n - 1);   // general case
          }

          // exception handling
          try
          {
              int x = Convert.ToInt32(Console.ReadLine());
              Console.WriteLine(100 / x);
          }
          catch (FormatException)
          {
              Console.WriteLine("Not a whole number");
          }
          catch (DivideByZeroException)
          {
              Console.WriteLine("Can't divide by zero");
          }`, 'Recursion and exceptions')}
      </div>` },
      { kind:'html', html:`<div class="mini"><h3>Call stack for <code>Factorial(3)</code></h3><div class="tablewrap"><table class="t">
        <tr><th>Step</th><th>Stack (top on the right)</th><th>What happens</th></tr>
        <tr><td>1</td><td><code>F(3)</code></td><td>frame pushed: return address, parameter n = 3</td></tr>
        <tr><td>2</td><td><code>F(3) F(2)</code></td><td>3 × F(2) needs F(2) first → push</td></tr>
        <tr><td>3</td><td><code>F(3) F(2) F(1)</code></td><td>n = 1: base case, returns 1 → frame popped</td></tr>
        <tr><td>4</td><td><code>F(3) F(2)</code></td><td>returns 2 × 1 = 2 → popped</td></tr>
        <tr><td>5</td><td><code>F(3)</code></td><td>returns 3 × 2 = 6 → popped; control goes back to the return address</td></tr>
        </table></div><p class="note">No base case (or one that’s never reached) → frames keep being pushed until the stack runs out: a <b>stack overflow</b>.</p></div>` },
      { kind:'html', html:`<div class="mini"><h3>String handling in C#</h3><div class="tablewrap"><table class="t">
        <tr><th>Operation</th><th>C#</th><th>Result</th></tr>
        <tr><td>length</td><td><code>"Hello".Length</code></td><td>5</td></tr>
        <tr><td>position</td><td><code>"Hello".IndexOf('l')</code></td><td>2 (zero-based; −1 if missing)</td></tr>
        <tr><td>substring</td><td><code>"Hello".Substring(1, 3)</code></td><td>"ell" (start, <b>length</b>)</td></tr>
        <tr><td>concatenation</td><td><code>"Hel" + "lo"</code></td><td>"Hello"</td></tr>
        <tr><td>character → code</td><td><code>(int)'A'</code></td><td>65</td></tr>
        <tr><td>code → character</td><td><code>(char)97</code></td><td>'a'</td></tr>
        <tr><td>string ↔ integer</td><td><code>Convert.ToInt32("42")</code>, <code>42.ToString()</code></td><td>42, "42"</td></tr>
        <tr><td>string ↔ float</td><td><code>Convert.ToDouble("3.5")</code>, <code>3.5.ToString()</code></td><td>3.5, "3.5"</td></tr>
        <tr><td>string ↔ date/time</td><td><code>DateTime.Parse("01/02/2027")</code>, <code>d.ToString()</code></td><td>a DateTime, a string</td></tr>
        <tr><td>random number</td><td><code>new Random().Next(1, 7)</code></td><td>1 to 6 (upper bound excluded)</td></tr>
        </table></div></div>` },
    ],
    defs:[
      { term:'Subroutine', def:'A named ‘out of line’ block of code that may be executed (called) by simply writing its name in a program statement.', ref:'4.1.1.10' },
      { term:'Local variable', def:'A variable declared inside a subroutine. It exists only while the subroutine is executing and is accessible only within the subroutine.', ref:'4.1.1.13' },
      { term:'Global variable', def:'A variable declared outside all subroutines, accessible from anywhere in the program for its whole run.', ref:'4.1.1.14' },
      { term:'Parameter', def:'A variable in a subroutine’s interface that receives a value (an argument) passed in by the caller.', ref:'4.1.1.11' },
      { term:'Stack frame', def:'The data pushed onto the call stack when a subroutine is called: the return address, the parameters and the local variables.', ref:'4.1.1.15' },
      { term:'Recursive subroutine', def:'A subroutine that calls itself. It needs a base case (stops the recursion) and a general case that moves towards the base case.', ref:'4.1.1.16' },
      { term:'Constant', def:'A named value that cannot change while the program runs. Named constants make code easier to read and to update (change it in one place).', ref:'4.1.1.6' },
      { term:'Pointer / reference', def:'A data type whose value is the memory address of an object created at runtime (dynamically).', ref:'4.1.1.1' },
    ],
    defsHint:'AQA spec wording where it gives one (refs are spec sections).',
    extras:[
      { title:'Why use…', html:`<div class="cols2">
        <div class="mini"><h3>Subroutines</h3><ul><li>Write once, call many times — less repetition.</li><li>Easier to test and debug each part on its own.</li><li>Easier to read; a team can split the work.</li><li>Can be reused in other programs (libraries).</li></ul></div>
        <div class="mini"><h3>Local variables</h3><ul><li>No accidental side effects on the rest of the program.</li><li>Same name can be reused in different subroutines.</li><li>Memory is freed when the subroutine ends.</li><li>Makes subroutines self-contained and reusable.</li></ul></div>
        <div class="mini"><h3>Meaningful identifier names</h3><ul><li>Code explains itself; easier to maintain and debug.</li><li>Other programmers can follow it.</li></ul></div>
        <div class="mini"><h3>Recursion vs iteration</h3><ul><li>Recursion can be shorter and clearer for naturally recursive problems (trees, divide and conquer).</li><li>But each call uses stack memory and time; too deep → stack overflow.</li></ul></div>
      </div>` }
    ],
    examples:[
{ title:'Trace a recursive subroutine', marks:4, source:'In the style of AQA 7517/1 (Paper 1 tracing questions)',
        q:`<p>Complete a trace of <code>Mystery(13)</code> and state what the subroutine does.</p><pre class="code"><code>static string Mystery(int n)
{
    if (n &lt; 2) return n.ToString();
    return Mystery(n / 2) + (n % 2).ToString();
}</code></pre>`,
        a:`<div class="tablewrap"><table class="t"><tr><th>Call</th><th>n / 2</th><th>n % 2</th><th>Returns</th></tr>
        <tr><td>Mystery(13)</td><td>6</td><td>1</td><td>"110" + "1" = "1101"</td></tr>
        <tr><td>Mystery(6)</td><td>3</td><td>0</td><td>"11" + "0" = "110"</td></tr>
        <tr><td>Mystery(3)</td><td>1</td><td>1</td><td>"1" + "1" = "11"</td></tr>
        <tr><td>Mystery(1)</td><td colspan="2">base case</td><td>"1"</td></tr></table></div>
        <p>It returns the <b>binary</b> representation of <code>n</code> as a string (13 → "1101").</p>`,
        tip:'Integer division in C#: <code>13 / 2 = 6</code>. Results are built on the way back <b>out</b> of the recursion.' },
      { title:'Why use local variables and parameters?', marks:3, source:'In the style of AQA 7517/1',
        q:`<p>Explain three advantages of using subroutines with parameters and local variables rather than global variables.</p>`,
        a:`<ul><li>The subroutine is self-contained, so it can be tested on its own and reused in other programs.</li>
        <li>Local variables can’t be changed accidentally by other parts of the program (fewer side effects / bugs), and the same names can be reused elsewhere.</li>
        <li>Memory for local variables is freed when the subroutine ends.</li></ul>`,
        tip:'Each point should be a distinct reason — “easier to debug” three ways gets one mark.' },
{ title:'Exception handling', marks:4, source:'In the style of AQA 7517/1 (C#)',
        q:`<p>Write C# code that asks the user for a whole number and keeps asking until a valid integer is entered, using exception handling.</p>`,
        a:`<pre class="code"><code>int number = 0;
bool valid = false;
while (!valid)
{
    Console.Write("Enter a whole number: ");
    try
    {
        number = int.Parse(Console.ReadLine());
        valid = true;
    }
    catch (FormatException)
    {
        Console.WriteLine("That is not a whole number. Try again.");
    }
}</code></pre>
        <p>If <code>int.Parse</code> fails, it throws an exception. The program jumps to the <code>catch</code> block instead of crashing, and the loop asks again.</p>`,
        tip:'The try block holds the code that might fail; the catch block says what to do instead. <code>int.TryParse</code> also works, but the question asks for exception handling.' }
    ], // end examples
  });
})();
