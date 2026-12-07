/* CS · Paper 2 · 4.12 Functional programming */
(function(){
  const C = Atlas.code;
  Atlas.register('cs/functional', {
    intro:'In functional programming, a program is built from <b>functions</b> in the maths sense: the same input always gives the same output, with no side effects and no changing variables. Functions are <b>first-class</b>: they can be passed around like any other value. That makes <b>higher-order functions</b> such as <b>map</b>, <b>filter</b> and <b>fold</b> possible. Lists are processed as a <b>head</b> and a <b>tail</b>. Examples here are in Haskell, with C# equivalents.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'type', col:1, row:1, cls:'soft', t:'Function type', x:'$f: A \\to B$ · domain A, co-domain B' },
        { id:'fc', col:2, row:1, cls:'core', t:'First-class object', x:'argument, result, variable, in expressions' },
        { id:'app', col:3, row:1, t:'Function application', x:'add(3, 4): one argument, a pair in integer × integer' },
        { id:'part', col:3, row:2, t:'Partial application', x:'add 4 returns a function · int → int → int' },
        { id:'comp', col:1, row:2, t:'Composition', x:'$g \\circ f$: apply f first, then g' },
        { id:'hof', col:2, row:2, cls:'core', t:'Higher-order functions', x:'map · filter · reduce/fold' },
        { id:'list', col:2, row:3, cls:'core', t:'Lists', x:'head : tail · [] is empty' },
      ],
      links:[ { from:'type', to:'fc', label:'' }, { from:'fc', to:'app', label:'' }, { from:'app', to:'part', label:'' }, { from:'type', to:'comp', label:'' }, { from:'fc', to:'hof', label:'makes possible', strong:true }, { from:'hof', to:'list', label:'work on' } ]
    },
    formulas:{ title:'Notation', hint:'From the spec', cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'Types', items:[
          { id:'t1', tex:'f: A \\to B', label:'A: argument type (domain), B: result type (co-domain). Not every member of B has to be an output.', src:'memorise' },
          { id:'t2', tex:'\\text{add}: \\text{integer}\\times\\text{integer}\\to\\text{integer}', label:'takes one argument: a pair such as (3, 4)', src:'memorise' } ]},
        { id:'g2', col:2, row:1, title:'Partial application', items:[
          { id:'p1', tex:'\\text{add}: \\text{integer}\\to(\\text{integer}\\to\\text{integer})', label:'add 4 is a function that adds 4', src:'memorise' },
          { id:'p2', tex:'\\text{add}: \\text{integer}\\to\\text{integer}\\to\\text{integer}', label:'brackets dropped: one argument after another', src:'memorise' } ]},
        { id:'g3', col:3, row:1, title:'Composition', items:[
          { id:'c1', tex:'f: A\\to B,\\ g: B\\to C \\Rightarrow g\\circ f: A\\to C', label:'', src:'memorise' },
          { id:'c2', tex:'f(x)=x+2,\\ g(y)=y^3 \\Rightarrow (g\\circ f)(x)=(x+2)^3', label:'f is applied first', src:'memorise' } ]},
      ],
      links:[ { from:'t1', to:'t2', label:'' }, { from:'t2', to:'p1', label:'' }, { from:'p1', to:'p2', label:'' }, { from:'c1', to:'c2', label:'' } ]
    },
    graphsTitle:'Code', graphsHint:'Haskell (left) and C# (right)',
    graphs:[
      { kind:'html', html:`<div class="cols2">
        ${C(`
          add :: Int -> Int -> Int
          add x y = x + y

          add4 = add 4            -- partial application
          add4 10                 -- 14

          double x = 2 * x
          (double . add4) 1       -- composition: double (add4 1) = 10

          map double [1,2,3]      -- [2,4,6]
          filter even [1..10]     -- [2,4,6,8,10]
          foldr (+) 0 [1,2,3,4]   -- 10  (1+(2+(3+(4+0))))
          foldl (-) 10 [1,2]      -- 7   ((10-1)-2)`, 'Haskell', 'plain')}
        ${C(`
          Func<int, int, int> add = (x, y) => x + y;
          Func<int, Func<int, int>> addC = x => y => x + y;
          var add4 = addC(4);                         // partial application
          Console.WriteLine(add4(10));                // 14

          int[] xs = { 1, 2, 3, 4 };
          var doubled = xs.Select(x => 2 * x);        // map
          var evens   = xs.Where(x => x % 2 == 0);    // filter
          int total   = xs.Aggregate(0, (a, x) => a + x);   // fold: 10`, 'C# (LINQ: Select, Where, Aggregate)')}
      </div>` },
      { kind:'html', html:`<div class="cols2">
        <div class="mini"><h3>List operations (Haskell)</h3><div class="tablewrap"><table class="t">
          <tr><th>Operation</th><th>Code</th><th>Result</th></tr>
          <tr><td>head</td><td><code>head [4,3,5]</code></td><td>4 (an element)</td></tr>
          <tr><td>tail</td><td><code>tail [4,3,5]</code></td><td>[3,5] (a list)</td></tr>
          <tr><td>empty?</td><td><code>null []</code></td><td>True</td></tr>
          <tr><td>length</td><td><code>length [4,3,5]</code></td><td>3</td></tr>
          <tr><td>empty list</td><td><code>[]</code></td><td>[]</td></tr>
          <tr><td>prepend</td><td><code>7 : [4,3,5]</code></td><td>[7,4,3,5]</td></tr>
          <tr><td>append</td><td><code>[4,3,5] ++ [7]</code></td><td>[4,3,5,7]</td></tr></table></div>
          <p class="note">[4, 3, 5] is 4 : [3, 5] — head 4, tail [3, 5].</p></div>
        ${C(`
          -- recursive list functions: base case is the empty list
          len :: [a] -> Int
          len []     = 0
          len (x:xs) = 1 + len xs

          total :: [Int] -> Int
          total []     = 0
          total (x:xs) = x + total xs`, 'Recursion on head and tail', 'plain')}
      </div>` },
    ],
    defs:[
      { term:'Function type', def:'A function f has a function type f: A → B, where A is the argument type and B is the result type. A is the domain and B is the co-domain; both are always subsets of objects in some data type.', ref:'4.12.1.1' },
      { term:'Domain / co-domain', def:'The domain is the set from which the function’s input values are chosen. The co-domain is the set from which its output values are chosen; not all of its members need to be outputs.', ref:'4.12.1.1' },
      { term:'First-class object', def:'An object that may appear in expressions, be assigned to a variable, be assigned as an argument and be returned in a function call. In functional languages, functions are first-class objects.', ref:'4.12.1.2' },
      { term:'Function application', def:'The process of giving particular inputs to a function, e.g. add(3, 4).', ref:'4.12.1.3' },
      { term:'Partial function application', def:'Applying a function to fewer arguments than it takes, giving a new function that takes the rest — e.g. add 4 returns a function that adds 4.', ref:'4.12.1.4' },
      { term:'Composition of functions', def:'Combining two functions to get a new function: g ∘ f applies f first and then g to the result.', ref:'4.12.1.5' },
      { term:'Higher-order function', def:'A function that takes a function as an argument or returns a function as a result, or does both.', ref:'4.12.2' },
      { term:'map', def:'A higher-order function that applies a given function to each element of a list, returning a list of results.', ref:'4.12.2' },
      { term:'filter', def:'A higher-order function that processes a data structure, typically a list, to produce a new data structure containing exactly those elements of the original that match a given condition.', ref:'4.12.2' },
      { term:'reduce / fold', def:'A higher-order function that reduces a list of values to a single value by repeatedly applying a combining function to the list values.', ref:'4.12.2' },
      { term:'Head / tail', def:'The head is the first element of a list; the tail is the list of the remaining elements. A list can be empty: [].', ref:'4.12.3' },
    ],
    defsHint:'Spec wording.',
    examples:[
{ title:'Map, filter, fold', marks:3, source:'In the style of AQA 7517/2 (2023 Q13)',
        q:`<p>Given <code>xs = [1, 2, 3, 4, 5]</code>, evaluate (a) <code>map (\\x -> x * x) xs</code>, (b) <code>filter even xs</code>, (c) <code>foldl (+) 0 (map (\\x -> x * x) xs)</code>.</p>`,
        a:`<p><b>(a)</b> [1, 4, 9, 16, 25]. <b>(b)</b> [2, 4]. <b>(c)</b> 55 (adds the squares, starting from 0).</p>`,
        tip:'map transforms every element, filter keeps those that pass a test, fold (reduce) combines them into one value.' },
      { title:'Head, tail and recursion', marks:3, source:'In the style of AQA 7517/2 (2023: trace calls of a recursive function on a list)',
        q:`<p><code>f [] = 0</code> and <code>f (x:xs) = x + 2 * f xs</code>. Show each call when <code>f [3, 1, 2]</code> is evaluated, and its result.</p>`,
        a:`<p>f [3,1,2] = 3 + 2·f [1,2]; f [1,2] = 1 + 2·f [2]; f [2] = 2 + 2·f [] ; f [] = 0.</p>
        <p>Back up: f [2] = 2; f [1,2] = 1 + 4 = 5; f [3,1,2] = 3 + 10 = <b>13</b>.</p>`,
        tip:'head = first element, tail = the rest of the list. Functions have no side effects, which makes them easy to run in parallel.' },
{ title:'Composition and partial application', marks:4, source:'In the style of AQA 7517/1',
        q:`<p><code>f x = x + 1</code>, <code>g x = 2 * x</code>, and <code>add :: Integer -&gt; Integer -&gt; Integer</code> with <code>add a b = a + b</code>.</p>
        <p>(a) Evaluate <code>(f . g) 5</code> and <code>(g . f) 5</code>. [2]</p>
        <p>(b) State the type of <code>add 3</code>, and what it does. [2]</p>`,
        a:`<p><b>(a)</b> <code>(f . g) 5 = f (g 5) = f 10 = 11</code>. <code>(g . f) 5 = g (f 5) = g 6 = 12</code>. The order matters: the right-hand function is applied first.</p>
        <p><b>(b)</b> <code>add 3 :: Integer -&gt; Integer</code>. This is <b>partial application</b>: fixing the first argument gives a new function that adds 3 to whatever it is given.</p>`,
        tip:'Read <code>f . g</code> as "f after g". Every function really takes one argument, so <code>a -&gt; b -&gt; c</code> means <code>a -&gt; (b -&gt; c)</code>.' }
    ], // end examples
  });
})();
