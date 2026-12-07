/* Maths · Mechanics · Kinematics */
(function(){
  Atlas.register('maths/models-kinematics', {
    intro:'Kinematics describes motion without asking why. Three quantities — <b>displacement</b>, <b>velocity</b>, <b>acceleration</b> — are linked by gradients and areas. If acceleration is constant, use the <b>suvat</b> equations. If it varies, use <b>calculus</b>: differentiate to go down the chain, integrate to come back up.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'s', col:1, row:1, cls:'core', t:'Displacement $s$ (or $r$)', x:'position relative to a fixed point · vector' },
        { id:'v', col:2, row:1, cls:'core', t:'Velocity $v$', x:'rate of change of displacement' },
        { id:'a', col:3, row:1, cls:'core', t:'Acceleration $a$', x:'rate of change of velocity' },
        { id:'gr', col:2, row:2, cls:'soft', t:'Graphs', x:'gradient of $s$–$t$ = $v$ · gradient of $v$–$t$ = $a$ · area under $v$–$t$ = $s$' },
        { id:'suvat', col:1, row:3, t:'Constant $a$: suvat', x:'five equations, five quantities' },
        { id:'calc', col:3, row:3, t:'Variable $a$: calculus', x:'differentiate down · integrate up (+ constants)' },
        { id:'vec', col:2, row:3, t:'2-D', x:'vectors in $\\mathbf i$, $\\mathbf j$ · same equations' },
      ],
      links:[ { from:'s', to:'v', label:'$\\frac{\\text{d}}{\\text{d}t}$' }, { from:'v', to:'a', label:'$\\frac{\\text{d}}{\\text{d}t}$' }, { from:'v', to:'gr', label:'' }, { from:'gr', to:'suvat', label:'' }, { from:'gr', to:'calc', label:'' }, { from:'suvat', to:'vec', label:'' } ]
    },
    formulas:{ cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'Constant acceleration', items:[
          { id:'s1', tex:'v=u+at', label:'', src:'booklet' },
          { id:'s2', tex:'s=ut+\\tfrac12at^2', label:'', src:'booklet' },
          { id:'s3', tex:'s=\\tfrac12(u+v)t', label:'', src:'booklet' },
          { id:'s4', tex:'v^2=u^2+2as', label:'1-D only', src:'booklet' },
          { id:'s5', tex:'s=vt-\\tfrac12at^2', label:'', src:'booklet' } ]},
        { id:'g2', col:2, row:1, title:'Calculus', items:[
          { id:'c1', tex:'v=\\frac{\\text{d}s}{\\text{d}t},\\ \\ a=\\frac{\\text{d}v}{\\text{d}t}=\\frac{\\text{d}^2s}{\\text{d}t^2}', label:'', src:'memorise' },
          { id:'c2', tex:'v=\\int a\\,\\text{d}t,\\ \\ s=\\int v\\,\\text{d}t', label:'find constants from initial conditions', src:'memorise' } ]},
        { id:'g3', col:3, row:1, title:'2-D', items:[
          { id:'v2', tex:'\\mathbf v=\\mathbf u+\\mathbf at,\\ \\ \\mathbf s=\\mathbf ut+\\tfrac12\\mathbf at^2', label:'vector forms (no $v^2$ equation in 2-D)', src:'booklet' },
          { id:'sp', tex:'\\text{speed}=|\\mathbf v|', label:'speed is the magnitude of velocity', src:'memorise' } ]},
      ],
      links:[ { from:'s1', to:'c1', label:'special case of' }, { from:'s2', to:'v2', label:'' } ],
      note:'Pick the suvat equation that leaves out the quantity you don’t know and don’t want. Take $g = 9.8$ m s⁻² unless told otherwise.'
    },
    graphs:[
      { title:'Velocity–time graph', plot:{ w:340, h:240, x:[0,12], y:[-4,10], xLabel:'$t$ / s', yLabel:'$v$ / m s⁻¹',
          shades:[{ f:t=> t<3?3*t : t<7?9 : 9-3*(t-7), from:0, to:10, color:'acc', opacity:0.18, label:'+63 m', labelAt:[5,4.5] },{ f:t=>9-3*(t-7), from:10, to:11, color:'neg', opacity:0.25 }],
          curves:[{ f:t=> t<3?3*t : t<7?9 : 9-3*(t-7), from:0, to:11, color:'acc', width:2.4 }],
          ticks:{ x:[3,7,10].map(v=>({v,label:String(v)})), y:[{v:9,label:'9'}] } },
        cap:'Gradients: $a = 3$, 0, then −3 m s⁻². Area above the axis (0–10 s) = 13.5 + 36 + 13.5 = 63 m forward; below the axis it moves back. Displacement = signed area; distance = total area.' },
      { title:'$s$, $v$, $a$ from $s = t^3 - 6t^2 + 9t$', plot:{ w:340, h:240, x:[0,4.2], y:[-12,12], xLabel:'$t$', yLabel:'',
          curves:[ { f:t=>t*t*t-6*t*t+9*t, color:'acc', width:2.4, label:'$s$', labelAt:0.6, labelY:5 }, { f:t=>3*t*t-12*t+9, color:'pos', label:'$v$', labelAt:3.9, labelY:10.5 }, { f:t=>6*t-12, color:'neg', dash:true, label:'$a$', labelAt:3.8, labelY:7.5 } ] },
        cap:'$v = 3(t-1)(t-3)$: at rest at $t = 1$ and $t = 3$, where $s$ has turning points. $a = 0$ at $t = 2$, where $v$ is least.' },
    ],
    examples:[
{ title:'Catching the bus', marks:11, source:'In the style of OCR MEI H640 Paper 1 (2023 Q8)',
        q:`<p>A bus moves along a straight road at a constant $6.0\\text{ m s}^{-1}$. At $t = 0$ it passes a girl, who starts running after it from rest. She accelerates at $1.5\\text{ m s}^{-2}$ for 6 s, then runs at constant speed until she catches the bus.</p>
        <ol type="a"><li>Sketch velocity–time graphs for the bus and the girl on the same axes. [3]</li><li>Find when they have the same speed. [2]</li>
        <li>Find the greatest distance between them before she catches up. [3]</li><li>Find how far she has run when she catches the bus. [3]</li></ol>`,
        a:`<p><b>(a)</b> Bus: horizontal line at 6. Girl: straight line from (0, 0) to (6, 9), then horizontal at 9.</p>
        <p><b>(b)</b> $1.5t = 6 \\Rightarrow t = 4\\text{ s}$.</p>
        <p><b>(c)</b> The gap grows while the bus is faster, so it is greatest at $t = 4$: bus $= 24\\text{ m}$, girl $= \\tfrac12(1.5)(4)^2 = 12\\text{ m}$. Gap $= 12\\text{ m}$.</p>
        <p><b>(d)</b> At $t = 6$ she has run $\\tfrac12(1.5)(36) = 27\\text{ m}$ at speed $9\\text{ m s}^{-1}$. Then $27 + 9(t - 6) = 6t \\Rightarrow 3t = 27 \\Rightarrow t = 9\\text{ s}$. Distance $= 6\\times9 = 54\\text{ m}$.</p>`,
        tip:'Maximum gap ⇔ equal speeds. Areas under the $v$–$t$ graphs give the distances.' },
      { title:'Variable acceleration', marks:6, source:'In the style of OCR MEI H640',
        q:`<p>A particle moves in a straight line with velocity $v = 3t^2 - 12t + 9\\ \\text{m s}^{-1}$. (a) Find when it is at rest. [2] (b) Find its displacement and the total distance travelled from $t = 0$ to $t = 3$. [4]</p>`,
        a:`<p><b>(a)</b> $3(t-1)(t-3) = 0 \\Rightarrow t = 1, 3\\text{ s}$.</p>
        <p><b>(b)</b> $s = \\int v\\,dt = t^3 - 6t^2 + 9t$ (taking $s = 0$ at $t = 0$). $s(1) = 4$, $s(3) = 0$.</p>
        <p>Displacement after 3 s $= 0$. It goes 4 m forward (to $t = 1$) then 4 m back: total distance $= 8\\text{ m}$.</p>`,
        tip:'Distance ≠ displacement when the particle turns round — find where $v = 0$ and split the interval there.' },
{ title:'Train journey from a speed–time graph', marks:4, source:'In the style of OCR MEI H640 Paper 1',
        q:`<p>A train starts from rest and accelerates uniformly to 20 m s$^{-1}$ in 40 s. It travels at 20 m s$^{-1}$ for $T$ seconds, then decelerates uniformly to rest in 30 s. The whole journey is 3 km. Sketch the speed–time graph and find $T$.</p>`,
        a:`<p>The graph is a trapezium: a rising line from $(0, 0)$ to $(40, 20)$, flat to $(40 + T, 20)$, then down to $(70 + T, 0)$.</p>
        <p>Distance = area: $\\tfrac12(40)(20) + 20T + \\tfrac12(30)(20) = 3000$.</p>
        <p>$400 + 20T + 300 = 3000 \\Rightarrow T = 115\\text{ s}$.</p>`,
        tip:'Convert 3 km to 3000 m first. Splitting the trapezium into two triangles and a rectangle makes the working easy to follow.' }
    ], // end examples
  });
})();
