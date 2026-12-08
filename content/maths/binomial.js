/* Maths · Statistics · Discrete random variables and the binomial distribution */
(function(){
  const C = (n,r) => { let c=1; for(let i=1;i<=r;i++) c = c*(n-r+i)/i; return c; };
  const B = (n,p,r) => C(n,r)*Math.pow(p,r)*Math.pow(1-p,n-r);
  const bars = (n,p,color) => Array.from({length:n+1},(_,r)=>({x1:r,y1:0,x2:r,y2:B(n,p,r),color,width:14}));
  Atlas.register('maths/binomial', {
    intro:'A discrete random variable takes separate values, each with a probability; the probabilities add to 1. The <b>binomial</b> distribution counts successes in a fixed number of independent trials, each with the same chance of success. Know when it applies — and when it doesn’t.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'drv', col:1, row:1, cls:'soft', t:'Discrete random variable', x:'table or formula · $\\sum \\text{P}(X = x) = 1$' },
        { id:'e', col:1, row:2, t:'Uniform · expected frequency', x:'discrete uniform: every value equally likely · expected frequency $= n \\times$ probability' },
        { id:'bin', col:2, row:1, cls:'core', t:'Binomial $\\text{B}(n, p)$', x:'number of successes in $n$ trials' },
        { id:'cond', col:3, row:1, cls:'soft', t:'Conditions', x:'fixed $n$ · two outcomes · independent · constant $p$' },
        { id:'calc', col:2, row:2, t:'Calculating', x:'formula for one value · calculator for cumulative' },
        { id:'mean', col:3, row:2, t:'Mean', x:'$np$' },
        { id:'ht', col:2, row:3, t:'Used in hypothesis tests', x:'is $p$ really what we think?' },
      ],
      links:[ { from:'drv', to:'e', label:'' }, { from:'drv', to:'bin', label:'special case', strong:true }, { from:'bin', to:'cond', label:'when' }, { from:'bin', to:'calc', label:'' }, { from:'bin', to:'mean', label:'' }, { from:'calc', to:'ht', label:'' } ]
    },
    formulas:{ cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'Any discrete r.v.', items:[
          { id:'sum', tex:'\\sum_{\\text{all }x}\\text{P}(X=x)=1', label:'use to find unknown constants', src:'memorise' },
          { id:'E', tex:'\\text{expected frequency}=n\\times\\text{P}(X=x)', label:'in $n$ repeats. (H640 doesn’t ask you to work out E$(X)$ or Var$(X)$ for a general table.)', src:'memorise' },
          { id:'U', tex:'\\text{P}(X=x)=\\tfrac1k,\\ x=1,\\dots,k', label:'discrete uniform, e.g. a fair die ($k = 6$)', src:'memorise' } ]},
        { id:'g2', col:2, row:1, title:'Binomial', items:[
          { id:'B', tex:'\\text{P}(X=r)={}^nC_r\\,p^rq^{n-r},\\ q=1-p', label:'', src:'booklet' },
          { id:'np', tex:'\\text{mean}=np', label:'', src:'booklet' } ]},
        { id:'g3', col:3, row:1, title:'Cumulative', items:[
          { id:'ge', tex:'\\text{P}(X\\ge k)=1-\\text{P}(X\\le k-1)', label:'calculators give $\\text{P}(X \\le k)$', src:'memorise' } ]},
      ],
      links:[ { from:'E', to:'np', label:'' }, { from:'B', to:'ge', label:'' } ],
      note:'<b>Example:</b> $X \\sim \\text{B}(10, 0.3)$. $\\text{P}(X = 3) = {}^{10}C_3(0.3)^3(0.7)^7 = 0.2668$. Mean $= 3$.'
    },
    graphs:[
      { title:'$\\text{B}(10, 0.3)$', plot:{ w:320, h:230, x:[-0.8,10.8], y:[0,0.32], xLabel:'$r$', yLabel:'P',
          segs: bars(10,0.3,'acc'), ticks:{ x:[2,4,6,8,10].map(v=>({v,label:String(v)})), y:[0.1,0.2,0.3].map(v=>({v,label:String(v)})) } },
        cap:'Positive skew when $p \\lt 0.5$. Peak at 3 = $np$.' },
      { title:'$\\text{B}(20, 0.5)$', plot:{ w:320, h:230, x:[-0.8,20.8], y:[0,0.2], xLabel:'$r$', yLabel:'P',
          segs: bars(20,0.5,'pos').map(s=>Object.assign(s,{width:8})), ticks:{ x:[5,10,15,20].map(v=>({v,label:String(v)})), y:[0.05,0.1,0.15].map(v=>({v,label:String(v)})) } },
        cap:'Symmetrical when $p = 0.5$. With large $n$ the shape looks Normal.' },
    ],
    defs:[
      { term:'Conditions for B$(n, p)$', def:'A fixed number $n$ of trials; each trial has two outcomes (success/failure); trials are independent; the probability of success $p$ is the same in every trial.' },
    ],
    defsHint:'Be ready to comment on whether a binomial model is suitable in context.',
    examples:[
{ title:'A biased dice', marks:5, source:'In the style of OCR MEI H640 Paper 2 (2023 Q4)',
        q:`<p>An eight-sided dice has $\\text{P}(X = x) = p$ for $x = 1, \\dots, 7$ and $\\text{P}(X = 8) = 3p$. (a) Find $p$. [2] (b) The dice is rolled 30 times. Find the probability that 8 comes up exactly twice. [2] (c) Find the expected number of 8s. [1]</p>`,
        a:`<p><b>(a)</b> Probabilities sum to 1: $7p + 3p = 1 \\Rightarrow p = 0.1$. So $\\text{P}(8) = 0.3$.</p>
        <p><b>(b)</b> $Y \\sim \\text{B}(30, 0.3)$: $\\text{P}(Y = 2) = {}^{30}C_2(0.3)^2(0.7)^{28} = 0.0018$.</p>
        <p><b>(c)</b> $np = 30\\times0.3 = 9$.</p>`,
        tip:'Define the binomial variable clearly — $Y$ = number of 8s in 30 rolls — before using it.' },
{ title:'Germinating seeds', marks:6, source:'In the style of OCR MEI H640 Paper 2',
        q:`<p>Each seed of a certain type germinates with probability 0.85, independently of the others. Seeds are sold in packets of 12.</p>
        <p>(a) State a suitable distribution for $X$, the number of seeds in a packet that germinate. [1]</p>
        <p>(b) Find $\\text{P}(X \\ge 10)$. [2]</p>
        <p>(c) A gardener buys 5 packets. Find the probability that at least 4 of the packets have 10 or more seeds that germinate. [3]</p>`,
        a:`<p><b>(a)</b> $X \\sim \\text{B}(12, 0.85)$.</p>
        <p><b>(b)</b> $\\text{P}(X \\ge 10) = 1 - \\text{P}(X \\le 9) = 0.7358$ (to 4 d.p.).</p>
        <p><b>(c)</b> Let $Y$ = number of packets with at least 10 germinating: $Y \\sim \\text{B}(5, 0.7358)$.</p>
        <p>$\\text{P}(Y \\ge 4) = \\text{P}(Y = 4) + \\text{P}(Y = 5) = 5(0.7358)^4(0.2642) + (0.7358)^5 = 0.3872 + 0.2157 = 0.603$.</p>`,
        tip:'Part (c) is a binomial inside a binomial: the "success" for each packet is the answer to part (b). Keep 4 d.p. in that value so your final answer is accurate.' },
      { title:'Mean, variance and a range of values', marks:5, source:'In the style of OCR MEI H640 Paper 2',
        q:`<p>$X \\sim \\text{B}(20, 0.25)$.</p>
        <p>(a) Find the mean and variance of $X$. [2]</p>
        <p>(b) Find $\\text{P}(3 \\lt X \\lt 8)$. [3]</p>`,
        a:`<p><b>(a)</b> Mean $= np = 5$. Variance $= np(1 - p) = 20 \\times 0.25 \\times 0.75 = 3.75$.</p>
        <p><b>(b)</b> "Between 3 and 8, not including either" means $X = 4, 5, 6, 7$.</p>
        <p>$\\text{P}(3 \\lt X \\lt 8) = \\text{P}(X \\le 7) - \\text{P}(X \\le 3) = 0.8982 - 0.2252 = 0.673$.</p>`,
        tip:'Write out the whole numbers you want (4, 5, 6, 7) before using the cumulative function. Most lost marks here come from being out by one at an end.' },
{ title:'How many trials for at least one success?', marks:4, source:'In the style of OCR MEI H640',
        q:`<p>Each ticket in a scratchcard game wins with probability 0.1, independently. Find the least number of tickets someone must buy so that the probability of at least one win is more than 0.95.</p>`,
        a:`<p>With $n$ tickets, $\\text{P}(\\text{at least one win}) = 1 - \\text{P}(\\text{no wins}) = 1 - 0.9^n$.</p>
        <p>Need $1 - 0.9^n \\gt 0.95$, so $0.9^n \\lt 0.05$.</p>
        <p>Take logs: $n\\ln 0.9 \\lt \\ln 0.05$. Dividing by $\\ln 0.9$, which is negative, flips the inequality: $n \\gt \\dfrac{\\ln 0.05}{\\ln 0.9} = 28.4$.</p>
        <p>So $n = 29$. Check: $1 - 0.9^{28} = 0.948$ (not enough) and $1 - 0.9^{29} = 0.953$.</p>`,
        tip:'“At least one” almost always means 1 minus “none”. Watch the inequality sign when you divide by a negative log.' }
    ], // end examples
  });
})();
