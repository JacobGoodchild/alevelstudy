/* Maths · Pure · Sequences and series */
(function(){
  Atlas.register('maths/sequences-series', {
    intro:'An <b>arithmetic</b> sequence adds the same amount each time; a <b>geometric</b> one multiplies by the same amount. Each has a formula for the $n$th term and for the sum. Geometric series with $|r| \\lt 1$ have a finite sum to infinity. The <b>binomial expansion</b> multiplies out $(a + b)^n$ — exactly for whole-number $n$, as an infinite series otherwise.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'seq', col:2, row:1, cls:'core', t:'Sequences', x:'$n$th term $u_n$ · recurrence $u_{n+1} = f(u_n)$' },
        { id:'ap', col:1, row:2, cls:'soft', t:'Arithmetic', x:'add $d$ · $u_n = a + (n-1)d$' },
        { id:'gp', col:2, row:2, cls:'soft', t:'Geometric', x:'multiply by $r$ · $u_n = ar^{n-1}$' },
        { id:'inf', col:2, row:3, t:'Sum to infinity', x:'only if $|r| \\lt 1$' },
        { id:'beh', col:3, row:2, t:'Behaviour', x:'increasing · decreasing · periodic' },
        { id:'bin', col:1, row:3, cls:'core', t:'Binomial expansion', x:'$(a + b)^n$ · $(1 + x)^n$ for any $n$' },
        { id:'sig', col:3, row:3, t:'Sigma notation', x:'$\\sum_{r=1}^n u_r$' },
      ],
      links:[ { from:'seq', to:'ap', label:'' }, { from:'seq', to:'gp', label:'' }, { from:'gp', to:'inf', label:'', strong:true }, { from:'seq', to:'beh', label:'' }, { from:'gp', to:'sig', label:'' } ]
    },
    formulas:{ cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'Arithmetic', items:[
          { id:'an', tex:'u_n=a+(n-1)d', label:'', src:'memorise' },
          { id:'as', tex:'S_n=\\tfrac12n(a+l)=\\tfrac12n\\{2a+(n-1)d\\}', label:'', src:'booklet' } ]},
        { id:'g2', col:2, row:1, title:'Geometric', items:[
          { id:'gn', tex:'u_n=ar^{n-1}', label:'', src:'memorise' },
          { id:'gs', tex:'S_n=\\frac{a(1-r^n)}{1-r}', label:'', src:'booklet' },
          { id:'gi', tex:'S_\\infty=\\frac{a}{1-r},\\ |r|\\lt1', label:'', src:'booklet' } ]},
        { id:'g3', col:3, row:1, title:'Binomial', items:[
          { id:'bn', tex:'(a+b)^n=\\sum_{r=0}^n {}^n C_r\\,a^{n-r}b^r', label:'$n$ a positive integer · ${}^nC_r = \\frac{n!}{r!(n-r)!}$', src:'booklet' },
          { id:'bx', tex:'(1+x)^n=1+nx+\\frac{n(n-1)}{2!}x^2+\\cdots', label:'any rational $n$, valid for $|x| \\lt 1$', src:'booklet' } ]},
      ],
      links:[ { from:'an', to:'as', label:'' }, { from:'gn', to:'gs', label:'' }, { from:'gs', to:'gi', label:'$r^n\\to0$', strong:true } ],
      note:'<b>Validity:</b> $(2 + 3x)^{-1} = \\tfrac12(1 + \\tfrac32x)^{-1}$ is valid for $|\\tfrac32x| \\lt 1$, i.e. $|x| \\lt \\tfrac23$. Always take out the factor so the bracket starts with 1.'
    },
    graphs:[
      { title:'Partial sums of $1 + \\tfrac12 + \\tfrac14 + \\cdots$', plot:{ w:320, h:230, x:[0,10.5], y:[0,2.3], xLabel:'$n$', yLabel:'$S_n$',
          points: Array.from({length:10},(_,i)=>({x:i+1,y:2*(1-Math.pow(0.5,i+1)),r:3.5,color:'acc'})),
          hlines:[{y:2,label:'$S_\\infty = 2$',labelX:9.3,cls:'small'}] },
        cap:'$a = 1$, $r = \\tfrac12$: $S_n = 2(1 - \\tfrac1{2^n}) \\to 2$.' },
      { title:'$(1 + x)^{-1}$ and its expansion', plot:{ w:320, h:230, x:[-1.5,1.5], y:[-1,5], xLabel:'$x$', yLabel:'$y$',
          curves:[ { f:x=>1/(1+x), from:-0.83, to:1.5, color:'ink', width:2.4, label:'$\\frac1{1+x}$', labelAt:-0.6, labelY:4.3 },
                   { f:x=>1-x+x*x-x*x*x, color:'acc', label:'$1 - x + x^2 - x^3$', labelAt:0.8, labelY:-0.6 } ],
          vlines:[{x:-1},{x:1}] },
        cap:'Close for $|x| \\lt 1$ (between the dashed lines); useless outside.' },
    ],
    examples:[
{ title:'Arithmetic series', marks:4, source:'In the style of OCR MEI H640',
        q:`<p>The 3rd term of an arithmetic sequence is 11 and the 8th term is 31. Find the first term, the common difference, and the sum of the first 20 terms.</p>`,
        a:`<p>$a + 2d = 11$, $a + 7d = 31$. Subtract: $5d = 20 \\Rightarrow d = 4$, $a = 3$.</p>
        <p>$S_{20} = \\tfrac{20}{2}\\{2(3) + 19(4)\\} = 10\\times82 = 820$.</p>`,
        tip:'Two terms → two simultaneous equations in $a$ and $d$.' },
      { title:'Geometric series and its sum to infinity', marks:5, source:'In the style of OCR MEI H640 Paper 2 (2023 Q1)',
        q:`<p>A geometric series has first term 24 and sum to infinity 32. (a) Find the common ratio. [2] (b) Find the smallest $n$ for which $S_n$ is within 0.01 of the sum to infinity. [3]</p>`,
        a:`<p><b>(a)</b> $\\dfrac{24}{1 - r} = 32 \\Rightarrow 1 - r = 0.75 \\Rightarrow r = 0.25$.</p>
        <p><b>(b)</b> $S_\\infty - S_n = \\dfrac{ar^n}{1-r} = 32(0.25)^n < 0.01 \\Rightarrow 0.25^n < 0.0003125$.</p>
        <p>$n > \\dfrac{\\ln 0.0003125}{\\ln 0.25} = 5.82$ (the inequality flips because $\\ln 0.25 < 0$). So $n = 6$.</p>`,
        tip:'Dividing by the log of a number less than 1 reverses the inequality — a classic trap.' },
{ title:'Binomial expansion with a negative power', marks:5, source:'In the style of OCR MEI H640 Paper 1',
        q:`<p>(a) Find the first four terms of the expansion of $(1 + 2x)^{-\\frac12}$ in ascending powers of $x$, and state the values of $x$ for which it is valid. [4]</p>
        <p>(b) Use $x = 0.1$ to estimate $\\dfrac{1}{\\sqrt{1.2}}$. [1]</p>`,
        a:`<p><b>(a)</b> With $n = -\\tfrac12$ and $2x$ in place of $x$:</p>
        <p>$1 + \\left(-\\tfrac12\\right)(2x) + \\dfrac{\\left(-\\tfrac12\\right)\\left(-\\tfrac32\\right)}{2!}(2x)^2 + \\dfrac{\\left(-\\tfrac12\\right)\\left(-\\tfrac32\\right)\\left(-\\tfrac52\\right)}{3!}(2x)^3$</p>
        <p>$= 1 - x + \\tfrac32x^2 - \\tfrac52x^3$. Valid for $|2x| \\lt 1$, i.e. $|x| \\lt \\tfrac12$.</p>
        <p><b>(b)</b> $1 - 0.1 + 0.015 - 0.0025 = 0.9125$ (the true value is 0.91287...).</p>`,
        tip:'Put brackets round $(2x)$ every time: forgetting to raise the 2 to the power is the classic slip.' },
{ title:'A periodic sequence', marks:4, source:'In the style of OCR MEI H640',
        q:`<p>A sequence is defined by $u_1 = 2$ and $u_{n+1} = \\dfrac{1}{1 - u_n}$. (a) Find $u_2$, $u_3$ and $u_4$, and describe the sequence. [2] (b) Find $\\displaystyle\\sum_{n=1}^{100} u_n$. [2]</p>`,
        a:`<p>(a) $u_2 = \\dfrac{1}{1 - 2} = -1$, $u_3 = \\dfrac{1}{1 - (-1)} = \\tfrac12$, $u_4 = \\dfrac{1}{1 - \\frac12} = 2$.</p>
        <p>$u_4 = u_1$, so the terms repeat: the sequence is periodic with period 3.</p>
        <p>(b) Each block of three adds to $2 - 1 + \\tfrac12 = 1.5$. 100 terms make 33 full blocks (99 terms) plus $u_{100}$, which equals $u_1 = 2$.</p>
        <p>Sum $= 33 \\times 1.5 + 2 = 51.5$.</p>`,
        tip:'Find which term in the cycle the last one is: here 100 = 3 × 33 + 1, so $u_{100}$ is the first term of a cycle.' }
    ], // end examples
  });
})();
