/* Further Maths · Y420 Core Pure · Differential equations */
(function(){
  Atlas.register('further-maths/differential-equations', {
    intro:'A differential equation links a quantity to its rate of change. First-order linear ones fall to the <b>integrating factor</b>. Second-order ones with constant coefficients come down to a <b>quadratic</b> — the auxiliary equation — whose roots tell you whether the motion grows, decays, or oscillates. Add a <b>particular integral</b> to handle what’s driving it. SHM and damping are the headline applications.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'first', col:1, row:1, cls:'core', t:'1st order linear', x:'$y\' + P(x)y = Q(x)$' },
        { id:'if', col:1, row:2, cls:'soft', t:'Integrating factor', x:'$I = e^{\\int P\\,\\text{d}x}$ · then $(Iy)\' = IQ$' },
        { id:'second', col:2, row:1, cls:'core', t:'2nd order, constant coefficients', x:'$y\'\' + ay\' + by = f(x)$' },
        { id:'aux', col:2, row:2, cls:'soft', t:'Auxiliary equation', x:'$\\lambda^2 + a\\lambda + b = 0$ → complementary function' },
        { id:'pi', col:3, row:2, cls:'soft', t:'Particular integral', x:'trial function like $f(x)$' },
        { id:'gs', col:2, row:3, t:'General solution', x:'CF + PI · then conditions → particular solution' },
        { id:'shm', col:1, row:3, t:'SHM', x:'$\\ddot x = -\\omega^2x$' },
        { id:'damp', col:1, row:4, t:'Damping', x:'over · critical · under' },
        { id:'sim', col:3, row:3, t:'Simultaneous 1st order', x:'eliminate one variable → 2nd order' },
      ],
      links:[
        { from:'first', to:'if', label:'' }, { from:'second', to:'aux', label:'try $e^{\\lambda x}$', strong:true }, { from:'second', to:'pi', label:'' },
        { from:'aux', to:'gs', label:'' }, { from:'pi', to:'gs', label:'' }, { from:'aux', to:'shm', label:'roots $\\pm\\omega\\text{i}$' }, { from:'shm', to:'damp', label:'add a $\\dot x$ term' }, { from:'sim', to:'second', label:'becomes' },
      ]
    },
    formulas:{ cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'Integrating factor', items:[
          { id:'IF', tex:'I(x)=e^{\\int P(x)\\,\\text{d}x}', label:'for $\\frac{\\text{d}y}{\\text{d}x} + P(x)y = Q(x)$ — make the coefficient of $y\'$ equal 1 first', src:'memorise' },
          { id:'sol', tex:'I y=\\int I\\,Q\\,\\text{d}x', label:'don’t forget $+c$ before dividing by $I$', src:'derived' } ]},
        { id:'g2', col:2, row:1, title:'Complementary function', items:[
          { id:'r2', tex:'\\lambda_1\\ne\\lambda_2 \\text{ real}:\\ y=Ae^{\\lambda_1x}+Be^{\\lambda_2x}', label:'discriminant > 0', src:'memorise' },
          { id:'r1', tex:'\\lambda \\text{ repeated}:\\ y=(A+Bx)e^{\\lambda x}', label:'discriminant = 0', src:'memorise' },
          { id:'rc', tex:'\\lambda=p\\pm q\\text{i}:\\ y=e^{px}(A\\cos qx+B\\sin qx)', label:'discriminant < 0', src:'memorise' } ]},
        { id:'g3', col:3, row:1, title:'Trial particular integrals', items:[
          { id:'pp', tex:'f(x)=\\text{polynomial degree } n \\Rightarrow \\text{general poly degree } n', label:'', src:'memorise', display:false },
          { id:'pe', tex:'f(x)=ke^{cx} \\Rightarrow ae^{cx}', label:'if $e^{cx}$ is already in the CF, try $axe^{cx}$ (or $ax^2e^{cx}$ if repeated)', src:'memorise' },
          { id:'pt', tex:'f(x)=k\\cos\\omega x \\Rightarrow a\\cos\\omega x+b\\sin\\omega x', label:'if already in CF, multiply by $x$', src:'memorise' } ]},
        { id:'g4', col:2, row:2, title:'SHM', items:[
          { id:'shm', tex:'\\ddot x=-\\omega^2x \\Rightarrow x=p\\cos\\omega t+q\\sin\\omega t', label:'$=A\\cos(\\omega t - \\varepsilon)$, amplitude $A = \\sqrt{p^2+q^2}$, period $\\frac{2\\pi}{\\omega}$', src:'memorise' } ]},
      ],
      links:[ { from:'IF', to:'sol', label:'' }, { from:'rc', to:'shm', label:'$p=0$', strong:true } ],
      note:'You may <b>quote</b> the SHM solution once you’ve said you recognise the equation, unless the question asks you to solve it.'
    },
    graphs:[
      { title:'Damping: $\\ddot x + 2k\\dot x + x = 0$, $x(0) = 1$, $\\dot x(0) = 0$', wide:true, plot:{ w:640, h:260, x:[0,14], y:[-0.85,1.15], xLabel:'$t$', yLabel:'$x$',
          curves:[
            { f:t=>{ const k=0.15, w=Math.sqrt(1-k*k); return Math.exp(-k*t)*(Math.cos(w*t)+k/w*Math.sin(w*t)); }, n:400, color:'acc', label:'under-damped ($k = 0.15$)', labelAt:8.8, labelY:0.45 },
            { f:t=>Math.exp(-t)*(1+t), color:'pos', label:'critical ($k = 1$)', labelAt:3.6, labelY:0.32 },
            { f:t=>{ const k=2.5, s=Math.sqrt(k*k-1), l1=-k+s, l2=-k-s, A=-l2/(l1-l2), B=l1/(l1-l2); return A*Math.exp(l1*t)+B*Math.exp(l2*t); }, color:'neg', label:'over-damped ($k = 2.5$)', labelAt:4.6, labelY:0.75 },
            { f:t=>Math.exp(-0.15*t), color:'soft', dash:true }, { f:t=>-Math.exp(-0.15*t), color:'soft', dash:true } ] },
        cap:'Auxiliary equation $\\lambda^2 + 2k\\lambda + 1 = 0$. Complex roots ($k \\lt 1$): oscillates inside a decaying envelope (dashed). Repeated root ($k = 1$): fastest return without overshooting. Real distinct roots ($k > 1$): slow creep back.' },
    ],
    defs:[
      { term:'General solution', def:'A solution containing arbitrary constants (as many as the order of the equation) — a whole family of curves.' },
      { term:'Particular solution', def:'The single solution fixed by given conditions (e.g. a point it passes through).' },
      { term:'Complementary function', def:'The general solution of the homogeneous equation (with $f(x)$ replaced by 0).' },
      { term:'Particular integral', def:'Any one solution of the full equation including $f(x)$.' },
      { term:'Over/critical/under damping', def:'Roots of the auxiliary equation real and distinct / equal / complex.' },
    ],
    defsHint:'Spec terms you must use correctly.',
    extras:[
      { title:'Simultaneous equations example', html:`<div class="cards2">
        <div class="mini"><h3>Predator–prey style</h3><p>$\\dot x = 2x - y$, $\\dot y = x$. Differentiate the first: $\\ddot x = 2\\dot x - \\dot y = 2\\dot x - x$. So $\\ddot x - 2\\dot x + x = 0$: $\\lambda = 1$ repeated, $x = (A+Bt)e^t$. Then $y = 2x - \\dot x$.</p></div>
        <div class="mini"><h3>Modelling language</h3><p>“Rate of change of $P$ is proportional to $P$”: $\\frac{\\text{d}P}{\\text{d}t} = kP$. Velocity $v = \\dot x$, acceleration $a = \\dot v = \\ddot x = v\\frac{\\text{d}v}{\\text{d}x}$.</p></div>
      </div>` }
    ],
    examples:[
{ title:'Integrating factor', marks:6, source:'In the style of OCR MEI Further Maths Y420 (2023 Q11)',
        q:`<p>Solve $\\dfrac{dy}{dx} + \\dfrac{2y}{x} = x$ for $x > 0$, given $y = 1$ when $x = 1$.</p>`,
        a:`<p>Integrating factor $= e^{\\int 2/x\\,dx} = e^{2\\ln x} = x^2$.</p>
        <p>$\\dfrac{d}{dx}(x^2y) = x^3 \\Rightarrow x^2y = \\tfrac14x^4 + c$. At $(1, 1)$: $c = \\tfrac34$.</p>
        <p>$y = \\dfrac{x^2}{4} + \\dfrac{3}{4x^2}$.</p>`,
        tip:'Check the left side really is $\\frac{d}{dx}(\\text{IF}\\times y)$ before integrating.' },
      { title:'Second order with a particular integral', marks:7, source:'In the style of OCR MEI Further Maths Y420',
        q:`<p>Find the general solution of $\\dfrac{d^2y}{dx^2} - 3\\dfrac{dy}{dx} + 2y = 4x$.</p>`,
        a:`<p>Auxiliary: $m^2 - 3m + 2 = 0 \\Rightarrow m = 1, 2$. CF: $Ae^x + Be^{2x}$.</p>
        <p>PI: try $y = px + q$: $0 - 3p + 2(px + q) = 4x \\Rightarrow 2p = 4$, $2q - 3p = 0 \\Rightarrow p = 2$, $q = 3$.</p>
        <p>$y = Ae^x + Be^{2x} + 2x + 3$.</p>`,
        tip:'GS = CF + PI. Complex auxiliary roots $p \\pm qi$ give $e^{px}(A\\cos qx + B\\sin qx)$ — e.g. $\\frac{d^2y}{dx^2} + 4\\frac{dy}{dx} + 13y = 0$ gives $e^{-2x}(A\\cos3x + B\\sin3x)$.' },
{ title:'Damped oscillations', marks:6, source:'In the style of OCR MEI Further Maths Y420',
        q:`<p>A particle’s displacement $x$ satisfies $\\dfrac{d^2x}{dt^2} + 4\\dfrac{dx}{dt} + 13x = 0$, with $x = 0$ and $\\dfrac{dx}{dt} = 6$ when $t = 0$.</p>
        <p>(a) Find $x$ in terms of $t$. [5]</p>
        <p>(b) State the type of damping. [1]</p>`,
        a:`<p><b>(a)</b> Auxiliary equation: $m^2 + 4m + 13 = 0 \\Rightarrow m = \\dfrac{-4 \\pm \\sqrt{16 - 52}}{2} = -2 \\pm 3\\text{i}$.</p>
        <p>General solution: $x = \\text{e}^{-2t}(A\\cos3t + B\\sin3t)$.</p>
        <p>$x(0) = 0 \\Rightarrow A = 0$. Then $\\dfrac{dx}{dt} = \\text{e}^{-2t}(-2B\\sin3t + 3B\\cos3t)$, and at $t = 0$: $3B = 6 \\Rightarrow B = 2$.</p>
        <p>$x = 2\\text{e}^{-2t}\\sin3t$.</p>
        <p><b>(b)</b> Complex roots, so <b>under-damped</b>: it oscillates with an amplitude that decays.</p>`,
        tip:'Discriminant < 0: under-damped (oscillates). = 0: critically damped. > 0: over-damped (no oscillation).' }
    ], // end examples
  });
})();
