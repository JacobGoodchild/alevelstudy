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
          points:[{x:U*U/g,y:0,label:'max range 40.8 m',dx:-0.5,dy:2.4,cls:'small r'}] },
        cap:'45° goes furthest. Complementary angles (30° and 60°) give the same range. Steeper launches go higher and stay up longer.' },
    ],
    examples:[
{ title:'Projectile from ground level', marks:6, source:'In the style of OCR MEI H640',
        q:`<p>A ball is kicked from level ground at $20\\text{ m s}^{-1}$ at $40^\\circ$ above the horizontal. Ignoring air resistance and taking $g = 9.8$, find (a) the time of flight, (b) the range, (c) the greatest height.</p>`,
        a:`<p>$u_x = 20\\cos40^\\circ = 15.32$, $u_y = 20\\sin40^\\circ = 12.86\\text{ m s}^{-1}$.</p>
        <p><b>(a)</b> $y = 0$: $12.86t - 4.9t^2 = 0 \\Rightarrow t = \\dfrac{12.86}{4.9} = 2.62\\text{ s}$.</p>
        <p><b>(b)</b> Range $= 15.32\\times2.62 = 40.2\\text{ m}$.</p>
        <p><b>(c)</b> $0 = 12.86^2 - 2(9.8)h \\Rightarrow h = 8.43\\text{ m}$.</p>`,
        tip:'State your modelling assumptions if asked: ball is a particle, no air resistance, $g$ constant.' },
      { title:'Equation of the trajectory', marks:4, source:'In the style of OCR MEI H640',
        q:`<p>A particle is projected from the origin with speed $U$ at angle $\\theta$. Show that its path is $y = x\\tan\\theta - \\dfrac{gx^2}{2U^2\\cos^2\\theta}$.</p>`,
        a:`<p>$x = U\\cos\\theta\\,t \\Rightarrow t = \\dfrac{x}{U\\cos\\theta}$. $y = U\\sin\\theta\\,t - \\tfrac12gt^2$.</p>
        <p>Substitute: $y = U\\sin\\theta\\cdot\\dfrac{x}{U\\cos\\theta} - \\tfrac12g\\dfrac{x^2}{U^2\\cos^2\\theta} = x\\tan\\theta - \\dfrac{gx^2}{2U^2\\cos^2\\theta}$ ✓</p>`,
        tip:'Eliminate $t$ between the horizontal and vertical equations.' },
{ title:'Clearing a wall', marks:5, source:'In the style of OCR MEI H640 Paper 1',
        q:`<p>A ball is kicked from ground level at 20 m s$^{-1}$ at $35^\\circ$ above the horizontal, towards a wall 3 m high and 25 m away. Take $g = 9.8$ m s$^{-2}$. Does the ball clear the wall? State one assumption you have made.</p>`,
        a:`<p>Horizontally (constant speed): $25 = 20\\cos35^\\circ \\, t \\Rightarrow t = \\dfrac{25}{16.38} = 1.526\\text{ s}$.</p>
        <p>Vertically: $y = 20\\sin35^\\circ \\, t - 4.9t^2 = 11.47(1.526) - 4.9(1.526)^2 = 17.51 - 11.41 = 6.1\\text{ m}$.</p>
        <p>$6.1 \\gt 3$, so the ball clears the wall (by about 3.1 m).</p>
        <p>Assumption: no air resistance (or: the ball is a particle; the ground is horizontal).</p>`,
        tip:'Use the horizontal motion to find the time, then the vertical motion to find the height at that time.' },
{ title:'Thrown horizontally from a cliff', marks:6, source:'In the style of OCR MEI H640',
        q:`<p>A stone is thrown horizontally at $12\\text{ m s}^{-1}$ from the top of a cliff 30 m above the sea. Take $g = 9.8\\text{ m s}^{-2}$ and ignore air resistance. Find (a) the time to reach the sea [2] (b) how far from the foot of the cliff it lands [1] (c) its speed and direction as it hits the water. [3]</p>`,
        a:`<p>(a) Vertically: $u = 0$, $s = 30$, $a = 9.8$. $30 = \\tfrac12(9.8)t^2 \\Rightarrow t = \\sqrt{\\dfrac{60}{9.8}} = 2.47\\text{ s}$.</p>
        <p>(b) Horizontally the speed stays at 12: $x = 12 \\times 2.474 = 29.7\\text{ m}$.</p>
        <p>(c) Vertical velocity $= 9.8 \\times 2.474 = 24.2\\text{ m s}^{-1}$. Speed $= \\sqrt{12^2 + 24.2^2} = 27.1\\text{ m s}^{-1}$, at $\\tan^{-1}\\dfrac{24.2}{12} = 63.7^\\circ$ below the horizontal.</p>`,
        tip:'“Horizontally” means the vertical part of the starting velocity is zero. Treat the two directions separately; time is the only thing they share.' }
    ], // end examples
  });
})();
