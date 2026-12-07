/* Maths · Mechanics · Projectiles */
(function(){
  const g = 9.8, U = 20;
  const path = (deg, color, label, la) => { const th = deg*Math.PI/180, ux = U*Math.cos(th), uy = U*Math.sin(th), T = 2*uy/g;
    return { fx:t=>ux*t, fy:t=>uy*t - 0.5*g*t*t, t:[0,T], color, width:2 }; };
  Atlas.register('maths/projectiles', {
    intro:'A projectile is two motions at once. <b>Horizontally</b>: no force (ignoring air resistance), so constant velocity. <b>Vertically</b>: constant acceleration $g$ downwards. Split the initial velocity into components, solve each direction with suvat, and link them through the <b>time</b>, which is the same for both.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'u', col:2, row:1, cls:'core', t:'Initial velocity', x:'$U$ at angle $\\theta$ → $U\\cos\\theta$ and $U\\sin\\theta$' },
        { id:'h', col:1, row:2, cls:'soft', t:'Horizontal', x:'$a = 0$: $x = U\\cos\\theta\\,t$' },
        { id:'v', col:3, row:2, cls:'soft', t:'Vertical', x:'$a = -g$: $y = U\\sin\\theta\\,t - \\tfrac12gt^2$' },
        { id:'t', col:2, row:2, cls:'core', t:'Time links them', x:'find $t$ from one direction, use it in the other' },
        { id:'res', col:2, row:3, t:'Results', x:'time of flight · max height · range · trajectory' },
        { id:'ass', col:1, row:3, t:'Model assumptions', x:'particle · no air resistance · $g$ constant' },
      ],
      links:[ { from:'u', to:'h', label:'' }, { from:'u', to:'v', label:'' }, { from:'h', to:'t', label:'' }, { from:'v', to:'t', label:'' }, { from:'t', to:'res', label:'', strong:true }, { from:'h', to:'ass', label:'' } ]
    },
    formulas:{ cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'Components', items:[
          { id:'x', tex:'x=U\\cos\\theta\\ t', label:'', src:'derived' },
          { id:'y', tex:'y=U\\sin\\theta\\ t-\\tfrac12gt^2', label:'', src:'derived' } ]},
        { id:'g2', col:2, row:1, title:'Key results (from level ground)', items:[
          { id:'T', tex:'T=\\frac{2U\\sin\\theta}{g}', label:'time of flight: $y = 0$', src:'derived' },
          { id:'H', tex:'H=\\frac{U^2\\sin^2\\theta}{2g}', label:'max height: vertical velocity 0', src:'derived' },
          { id:'R', tex:'R=\\frac{U^2\\sin2\\theta}{g}', label:'range: biggest at $\\theta = 45°$', src:'derived' } ]},
        { id:'g3', col:3, row:1, title:'Trajectory', items:[
          { id:'tr', tex:'y=x\\tan\\theta-\\frac{gx^2}{2U^2\\cos^2\\theta}', label:'eliminate $t$ — a parabola', src:'derived' } ]},
      ],
      links:[ { from:'y', to:'T', label:'$y = 0$' }, { from:'y', to:'H', label:'' }, { from:'T', to:'R', label:'$\\times U\\cos\\theta$', strong:true }, { from:'x', to:'tr', label:'$t = x/U\\cos\\theta$' } ],
      note:'You don’t need to learn these results — derive them from the components each time (and they only hold for landing at the launch height).'
    },
    graphs:[
      { title:'Launch at 20 m s⁻¹, different angles', wide:true, plot:{ w:640, h:250, x:[0,44], y:[0,21], xLabel:'$x$ / m', yLabel:'$y$ / m',
          params:[ path(30,'neg'), path(45,'acc'), path(60,'pos'), path(75,'purple') ],
          labels:[{x:20,y:4.6,html:'30°',cls:'small'},{x:20,y:10.9,html:'45°',cls:'small'},{x:17.7,y:16.2,html:'60°',cls:'small'},{x:10.3,y:20.1,html:'75°',cls:'small'}],
          points:[{x:U*U/g,y:0,label:'max range 40.8 m',dx:0,dy:1.1}] },
        cap:'45° goes furthest. Complementary angles (30° and 60°) give the same range. Steeper launches go higher and stay up longer.' },
    ]
  });
})();
