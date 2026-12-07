/* Further Maths · Y435 Extra Pure · Recurrence relations */
(function(){
  const seq = (u0, step, n) => { const out=[[0,u0]]; let u=u0; for(let i=1;i<=n;i++){ u=step(u,i,out); out.push([i,u]); } return out; };
  const conv = seq(0, u=>0.5*u+3, 12);
  const osc = seq(10, u=>-0.8*u+3, 12);   // limit 3/1.8 = 5/3
  const s2 = (()=>{ const a=[4,4]; for(let n=2;n<=14;n++) a.push(a[n-1]-0.5*a[n-2]); return a.map((v,i)=>[i,v]); })();
  Atlas.register('further-maths/recurrence', {
    intro:'A recurrence relation builds each term from the ones before. Linear ones with constant coefficients can be solved exactly, and the method is the same idea as for differential equations: solve the <b>homogeneous</b> part (an auxiliary equation), then add a <b>particular solution</b> for whatever is driving it. The size and sign of the roots tell you the long-run behaviour.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'rr', col:2, row:1, cls:'core', t:'Recurrence relation', x:'$u_{n+1}$ from $u_n$ (1st order) · $u_{n+2}$ from $u_{n+1}, u_n$ (2nd)' },
        { id:'beh', col:1, row:2, cls:'soft', t:'Behaviour', x:'convergent · divergent · periodic · oscillating' },
        { id:'h1', col:2, row:2, cls:'soft', t:'1st order homogeneous', x:'$u_{n+1} = au_n \\Rightarrow u_n = Aa^n$' },
        { id:'aux', col:3, row:2, cls:'soft', t:'2nd order: auxiliary equation', x:'$\\lambda^2 = a\\lambda + b$' },
        { id:'ps', col:2, row:3, t:'Particular solution', x:'trial of the same form as $f(n)$' },
        { id:'gs', col:2, row:4, cls:'core', t:'General → particular', x:'add, then fit initial conditions' },
        { id:'lim', col:1, row:3, t:'Limits', x:'$|a| \\lt 1$: homogeneous part dies away' },
      ],
      links:[
        { from:'rr', to:'beh', label:'' }, { from:'rr', to:'h1', label:'' }, { from:'rr', to:'aux', label:'' },
        { from:'h1', to:'ps', label:'' }, { from:'aux', to:'ps', label:'' }, { from:'ps', to:'gs', label:'', strong:true }, { from:'beh', to:'lim', label:'' },
      ]
    },
    formulas:{ cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'First order', items:[
          { id:'f1', tex:'u_{n+1}=au_n \\Rightarrow u_n=Aa^n', label:'', src:'memorise' },
          { id:'f2', tex:'u_{n+1}=au_n+c \\Rightarrow u_n=Aa^n+\\frac{c}{1-a}', label:'$a\\ne1$; limit $\\frac{c}{1-a}$ if $|a| \\lt 1$', src:'derived' } ]},
        { id:'g2', col:2, row:1, title:'Second order homogeneous', items:[
          { id:'d', tex:'\\lambda_1\\ne\\lambda_2:\\ u_n=A\\lambda_1^n+B\\lambda_2^n', label:'', src:'memorise' },
          { id:'r', tex:'\\lambda \\text{ repeated}:\\ u_n=(A+Bn)\\lambda^n', label:'', src:'memorise' },
          { id:'c', tex:'\\lambda=re^{\\pm\\text{i}\\theta}:\\ u_n=r^n(A\\cos n\\theta+B\\sin n\\theta)', label:'complex roots → oscillation, growing if $r > 1$, decaying if $r \\lt 1$', src:'memorise' } ]},
        { id:'g3', col:3, row:1, title:'Trial particular solutions', items:[
          { id:'pc', tex:'f(n)=\\text{const}\\Rightarrow p', label:'', src:'memorise', display:false },
          { id:'pl', tex:'f(n)=\\text{linear/quadratic}\\Rightarrow pn+q\\ /\\ pn^2+qn+r', label:'', src:'memorise', display:false },
          { id:'pk', tex:'f(n)=dk^n\\Rightarrow pk^n', label:'if $k$ is a root of the auxiliary equation, try $pnk^n$', src:'memorise' } ]},
      ],
      links:[ { from:'f1', to:'f2', label:'+ const' }, { from:'d', to:'r', label:'' }, { from:'r', to:'c', label:'' } ],
      note:'<b>Example:</b> Fibonacci $u_{n+2} = u_{n+1} + u_n$: $\\lambda^2 = \\lambda + 1$, $\\lambda = \\frac{1\\pm\\sqrt5}{2}$. With $u_1 = u_2 = 1$: $u_n = \\frac{1}{\\sqrt5}\\left[\\left(\\frac{1+\\sqrt5}{2}\\right)^n - \\left(\\frac{1-\\sqrt5}{2}\\right)^n\\right]$, and $u_{n+1}/u_n \\to \\frac{1+\\sqrt5}{2}$.'
    },
    graphs:[
      { title:'$u_{n+1} = 0.5u_n + 3$, $u_0 = 0$', plot:{ w:320, h:220, x:[-0.5,12.5], y:[-0.5,7.5], xLabel:'$n$', yLabel:'$u_n$',
          points: conv.map(([x,y])=>({x,y,r:3,color:'acc'})), hlines:[{y:6,label:'limit 6',labelX:11.3,cls:'small'}] },
        cap:'$u_n = 6 - 6(0.5)^n$. Converges monotonically because $0 \\lt a \\lt 1$.' },
      { title:'$u_{n+1} = -0.8u_n + 3$, $u_0 = 10$', plot:{ w:320, h:220, x:[-0.5,12.5], y:[-7,11], xLabel:'$n$', yLabel:'$u_n$',
          points: osc.map(([x,y])=>({x,y,r:3,color:'neg'})), hlines:[{y:5/3,label:'limit $\\tfrac53$',labelX:11.3,cls:'small'}] },
        cap:'$a$ negative: terms jump either side of the limit. $|a| \\lt 1$, so the oscillation dies away.' },
      { title:'$u_{n+2} = u_{n+1} - 0.5u_n$', plot:{ w:320, h:220, x:[-0.5,14.5], y:[-6,6.2], xLabel:'$n$', yLabel:'$u_n$',
          points: s2.map(([x,y])=>({x,y,r:3,color:'pos'})),
          curves:[{ f:n=>4*Math.SQRT2*Math.pow(Math.SQRT1_2,n), from:0, to:14, color:'soft', dash:true },{ f:n=>-4*Math.SQRT2*Math.pow(Math.SQRT1_2,n), from:0, to:14, color:'soft', dash:true }] },
        cap:'$\\lambda^2 - \\lambda + \\tfrac12 = 0$: $\\lambda = \\tfrac12 \\pm \\tfrac12\\text{i} = \\tfrac{1}{\\sqrt2}e^{\\pm\\text{i}\\pi/4}$. Modulus $\\tfrac1{\\sqrt2} \\lt 1$: decaying oscillation with period 8. With $u_0 = u_1 = 4$: $u_n = 4\\sqrt2\\,(\\tfrac{1}{\\sqrt2})^n\\cos(\\tfrac{n\\pi}{4} - \\tfrac\\pi4)$ (envelope dashed).' },
    ],
    defs:[
      { term:'Convergent / divergent', def:'Convergent: $u_n$ tends to a finite limit as $n\\to\\infty$. Divergent: it doesn’t.' },
      { term:'Periodic', def:'The terms repeat: $u_{n+p} = u_n$ for all $n$; the smallest such $p$ is the period.' },
      { term:'Homogeneous', def:'A linear recurrence with no extra $f(n)$ term (every term involves $u$).' },
      { term:'General / particular solution', def:'General: contains arbitrary constants. Particular: the constants fixed by initial conditions, e.g. $u_n = 5\\times2^{n-1}$ for $u_{n+1} = 2u_n$, $u_1 = 5$.' },
    ],
    defsHint:'Language from the spec.',
    examples:[
{ title:'First-order recurrence', marks:5, source:'In the style of OCR MEI Further Maths Y435 (2023 Q2)',
        q:`<p>Solve $t_{n+1} = 3t_n - 4$ with $t_0 = 5$, and describe the long-term behaviour.</p>`,
        a:`<p>Complementary function: $A\\cdot3^n$. Particular solution: constant $t = 3t - 4 \\Rightarrow t = 2$.</p>
        <p>$t_n = A\\cdot3^n + 2$; $t_0 = 5 \\Rightarrow A = 3$. So $t_n = 3^{n+1} + 2$. It grows without limit (diverges).</p>`,
        tip:'The fixed point (2) is unstable here because $|3| > 1$.' },
      { title:'Second-order recurrence', marks:5, source:'In the style of OCR MEI Further Maths Y435',
        q:`<p>Solve $u_{n+2} = u_{n+1} + 6u_n$, with $u_0 = 1$, $u_1 = 8$.</p>`,
        a:`<p>Auxiliary: $r^2 - r - 6 = 0 \\Rightarrow r = 3, -2$. $u_n = A\\cdot3^n + B(-2)^n$.</p>
        <p>$A + B = 1$, $3A - 2B = 8 \\Rightarrow A = 2$, $B = -1$. $u_n = 2\\cdot3^n - (-2)^n$.</p>`,
        tip:'Check: $u_2 = 8 + 6 = 14$, and $2(9) - 4 = 14$ ✓.' },
{ title:'Repeated root in a second-order recurrence', marks:5, source:'In the style of OCR MEI Further Maths Y435',
        q:`<p>Solve $u_{n+2} = 6u_{n+1} - 9u_n$ with $u_0 = 1$ and $u_1 = 6$.</p>`,
        a:`<p>Auxiliary equation: $r^2 - 6r + 9 = 0 \\Rightarrow (r - 3)^2 = 0$, a repeated root $r = 3$.</p>
        <p>General solution: $u_n = (A + Bn)3^n$.</p>
        <p>$u_0 = 1 \\Rightarrow A = 1$. $u_1 = 6 \\Rightarrow 3(1 + B) = 6 \\Rightarrow B = 1$.</p>
        <p>$u_n = (n + 1)3^n$. Check: $u_2 = 6(6) - 9(1) = 27 = 3 \\times 9$ ✓.</p>`,
        tip:'Repeated root: the general solution is $(A + Bn)r^n$, not $Ar^n + Br^n$ (that has only one real constant).' }
    ], // end examples
  });
})();
