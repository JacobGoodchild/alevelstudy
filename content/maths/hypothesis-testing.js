/* Maths · Statistics · Hypothesis testing */
(function(){
  const C = (n,r) => { let c=1; for(let i=1;i<=r;i++) c = c*(n-r+i)/i; return c; };
  const B = (n,p,r) => C(n,r)*Math.pow(p,r)*Math.pow(1-p,n-r);
  const phi = z => Math.exp(-z*z/2)/Math.sqrt(2*Math.PI);
  Atlas.register('maths/hypothesis-testing', {
    intro:'A hypothesis test asks: if nothing unusual were going on ($\\text{H}_0$), how surprising is my result? If it’s <b>too surprising</b> — probability below the significance level — reject $\\text{H}_0$. Same logic for a binomial proportion, a Normal mean, and correlation. Conclusions are always <b>non-assertive and in context</b>.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'h', col:2, row:1, cls:'core', t:'Hypotheses', x:'$\\text{H}_0$: no change · $\\text{H}_1$: the change you suspect (one- or two-tailed)' },
        { id:'stat', col:1, row:2, cls:'soft', t:'Test statistic', x:'what you observed: a count, a mean, a correlation' },
        { id:'p', col:2, row:2, cls:'core', t:'$p$-value or critical region', x:'compare with the significance level' },
        { id:'conc', col:3, row:2, cls:'soft', t:'Conclusion', x:'reject or don’t · non-assertive, in context' },
        { id:'bin', col:1, row:3, t:'Binomial', x:'$X \\sim \\text{B}(n, p)$ under $\\text{H}_0$' },
        { id:'norm', col:2, row:3, t:'Normal mean', x:'$\\bar X \\sim \\text{N}(\\mu, \\sigma^2/n)$' },
        { id:'corr', col:3, row:3, t:'Correlation / association', x:'compare $r$ with a given critical value' },
      ],
      links:[ { from:'h', to:'stat', label:'' }, { from:'stat', to:'p', label:'' }, { from:'p', to:'conc', label:'', strong:true }, { from:'stat', to:'bin', label:'' }, { from:'p', to:'norm', label:'' }, { from:'conc', to:'corr', label:'' } ]
    },
    formulas:{ cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'Binomial test', items:[
          { id:'b0', tex:'\\text{H}_0: p=p_0,\\ \\ \\text{H}_1: p>p_0 \\ (\\text{or } \\lt, \\ne)', label:'$p$ is the population proportion', src:'memorise' },
          { id:'bp', tex:'\\text{P}(X\\ge x_\\text{obs})\\ \\text{vs}\\ \\alpha', label:'two-tailed: compare each tail with $\\tfrac12\\alpha$', src:'memorise' } ]},
        { id:'g2', col:2, row:1, title:'Normal mean', items:[
          { id:'n0', tex:'\\text{H}_0: \\mu=\\mu_0', label:'$\\mu$ is the population mean', src:'memorise' },
          { id:'nz', tex:'z=\\frac{\\bar x-\\mu_0}{\\sigma/\\sqrt n}', label:'compare with 1.645, 1.960, …', src:'booklet' } ]},
        { id:'g3', col:3, row:1, title:'Correlation', items:[
          { id:'c0', tex:'\\text{H}_0: \\rho=0,\\ \\ \\text{H}_1: \\rho>0 \\ (\\text{or } \\lt, \\ne)', label:'$\\rho$ = population correlation coefficient', src:'memorise' },
          { id:'cr', tex:'|r|\\ \\text{vs critical value (given)}', label:'or use a given $p$-value', src:'memorise' } ]},
      ],
      links:[ { from:'b0', to:'bp', label:'' }, { from:'n0', to:'nz', label:'' }, { from:'c0', to:'cr', label:'' } ],
      note:'<b>Example wording:</b> “There is sufficient evidence at the 5% level to suggest that the probability of … has increased.” Never “this proves”.'
    },
    graphs:[
      { title:'Critical region: $X \\sim \\text{B}(20, 0.5)$, $\\text{H}_1: p > 0.5$, 5%', wide:true, plot:{ w:640, h:240, x:[-0.8,20.8], y:[0,0.2], xLabel:'$r$', yLabel:'P',
          segs: Array.from({length:21},(_,r)=>({x1:r,y1:0,x2:r,y2:B(20,0.5,r),color:r>=15?'pos':'soft',width:14})),
          labels:[{x:17.2,y:0.06,html:'critical region $X \\ge 15$',cls:'box'}],
          ticks:{ x:[5,10,15,20].map(v=>({v,label:String(v)})) } },
        cap:'$\\text{P}(X \\ge 15) = 0.0207 \\lt 0.05$ but $\\text{P}(X \\ge 14) = 0.0577 > 0.05$. So the critical region is $X \\ge 15$; the actual significance level is 2.07%.' },
      { title:'Normal mean test, $\\text{H}_1: \\mu \\lt 50$', plot:{ w:340, h:230, x:[-3.5,3.5], y:[0,0.43], xLabel:'$z$', yLabel:'',
          shades:[{ f:phi, from:-3.5, to:-1.645, color:'pos', opacity:0.3, label:'5%', labelAt:[-2.3,0.05] }],
          curves:[{ f:phi, color:'acc' }],
          vlines:[{x:-1.5,to:phi(1.5)}], points:[{x:-1.5,y:phi(1.5),r:3.5,color:'ink',label:'$z = -1.5$',dx:-1.25,dy:0.03}], ticks:{ x:[{v:-1.645,label:'$-1.645$'},{v:1,label:'1'},{v:2,label:'2'}] } },
        cap:'$\\sigma = 4$, $n = 25$, $\\bar x = 48.8$: $z = \\frac{48.8 - 50}{4/5} = -1.5 > -1.645$ ($p = 0.0668$). Not in the critical region: insufficient evidence at 5% that the mean has decreased.' },
    ],
    defs:[
      { term:'Significance level', def:'The probability of rejecting $\\text{H}_0$ when it is in fact true — the threshold for “too surprising”.' },
      { term:'$p$-value', def:'The probability, assuming $\\text{H}_0$ is true, of getting a result at least as extreme as the one observed.' },
      { term:'Critical region', def:'The set of values of the test statistic that would lead to rejecting $\\text{H}_0$. The boundary value is the critical value.' },
      { term:'Acceptance region', def:'The values of the test statistic for which $\\text{H}_0$ is not rejected.' },
    ],
    defsHint:'Standard terms; use them precisely.'
  });
})();
