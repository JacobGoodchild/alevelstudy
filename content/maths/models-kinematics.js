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
    ]
  });
})();
