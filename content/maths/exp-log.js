/* Maths · Pure · Exponentials and logarithms */
(function(){
  Atlas.register('maths/exp-log', {
    intro:'An exponential grows (or decays) by the same <b>factor</b> in each equal time step. $e^x$ is the special one whose gradient equals its own value. A logarithm is the <b>inverse</b>: it asks “what power?”. Logs also turn curved data into straight lines, so you can find the constants in a model from a graph.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'exp', col:1, row:1, cls:'core', t:'Exponentials', x:'$y = a^x$, $y = e^{kx}$' },
        { id:'e', col:1, row:2, cls:'soft', t:'Why $e$?', x:'gradient of $e^{kx}$ is $ke^{kx}$' },
        { id:'log', col:2, row:1, cls:'core', t:'Logarithms', x:'$\\log_a y = x \\Leftrightarrow a^x = y$' },
        { id:'laws', col:2, row:2, cls:'soft', t:'Log laws', x:'products add, quotients subtract, powers come down' },
        { id:'solve', col:3, row:1, t:'Solve $a^x = b$', x:'take logs of both sides' },
        { id:'lin', col:2, row:3, cls:'core', t:'Linearising data', x:'$y = ax^n$ → log–log · $y = kb^x$ → log $y$ vs $x$' },
        { id:'mod', col:1, row:3, t:'Modelling', x:'growth and decay · limits of the model' },
      ],
      links:[ { from:'exp', to:'log', label:'inverses', arrow:'both', strong:true }, { from:'exp', to:'e', label:'' }, { from:'log', to:'laws', label:'' }, { from:'log', to:'solve', label:'' }, { from:'laws', to:'lin', label:'' }, { from:'e', to:'mod', label:'' } ]
    },
    formulas:{ cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'Definitions', items:[
          { id:'def', tex:'y=a^x\\Leftrightarrow x=\\log_a y', label:'', src:'memorise' },
          { id:'ln', tex:'\\ln x=\\log_e x,\\ \\ e^{\\ln x}=x,\\ \\ \\ln(e^x)=x', label:'', src:'memorise' } ]},
        { id:'g2', col:2, row:1, title:'Laws', items:[
          { id:'l1', tex:'\\log ab=\\log a+\\log b', label:'', src:'memorise' },
          { id:'l2', tex:'\\log\\frac ab=\\log a-\\log b', label:'', src:'memorise' },
          { id:'l3', tex:'\\log a^n=n\\log a', label:'', src:'memorise' } ]},
        { id:'g3', col:3, row:1, title:'Straight-line forms', items:[
          { id:'pw', tex:'y=ax^n\\Rightarrow \\log y=n\\log x+\\log a', label:'gradient $n$, intercept $\\log a$', src:'derived' },
          { id:'ex', tex:'y=kb^x\\Rightarrow \\log y=x\\log b+\\log k', label:'gradient $\\log b$, intercept $\\log k$', src:'derived' } ]},
      ],
      links:[ { from:'def', to:'l1', label:'' }, { from:'l1', to:'pw', label:'', strong:true }, { from:'l3', to:'pw', label:'' } ],
      note:'None of these are in the formulae list. For $y = kb^x$, $\\log y$ against $x$ is straight; for $y = ax^n$ you need <b>both</b> axes logged.'
    },
    graphs:[
      { title:'$e^x$ and $\\ln x$', plot:{ w:320, h:280, x:[-3,4], y:[-3,4], xLabel:'$x$', yLabel:'$y$',
          curves:[ { f:Math.exp, from:-3, to:1.38, color:'acc', label:'$e^x$', labelAt:0.9, labelY:3.4 }, { f:Math.log, from:0.05, to:4, color:'pos', label:'$\\ln x$', labelAt:3.4, labelY:0.75 }, { f:x=>x, color:'soft', dash:true } ],
          points:[{x:0,y:1,label:'$(0,1)$',dx:-0.55,dy:0.25},{x:1,y:0,label:'$(1,0)$',dx:0.3,dy:-0.35}] },
        cap:'Mirror images in $y = x$. $e^x > 0$ always; $\\ln x$ only exists for $x > 0$.' },
      { title:'Growth and decay', plot:{ w:320, h:280, x:[0,5], y:[0,6], xLabel:'$t$', yLabel:'$y$',
          curves:[ { f:t=>Math.exp(0.35*t), color:'pos', label:'$e^{0.35t}$', labelAt:4.2, labelY:5.0 }, { f:t=>5*Math.exp(-0.6*t), color:'neg', label:'$5e^{-0.6t}$', labelAt:1.4, labelY:2.7 }, { f:t=>5-4*Math.exp(-0.8*t), color:'acc', label:'$5 - 4e^{-0.8t}$', labelAt:3.5, labelY:5.4 } ],
          hlines:[{y:5,color:'soft'}] },
        cap:'Growth, decay, and “approaches a limit” (e.g. a cooling or charging model levelling off at 5).' },
    ]
  });
})();
