/* Physics · Component 1 · 1.2 Kinematics */
(function(){
  Atlas.register('physics/kinematics', {
    intro:'Three quantities — <b>displacement, velocity, acceleration</b> — each the rate of change of the one before. On graphs that means <b>gradients</b> go down the chain and <b>areas</b> go back up. When acceleration is constant, the four <b>suvat</b> equations do the same job without graphs.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'x', col:1, row:1, cls:'soft', t:'Displacement $x$', x:'distance with direction' },
        { id:'v', col:2, row:1, cls:'soft', t:'Velocity $v$', x:'rate of change of displacement' },
        { id:'a', col:3, row:1, cls:'soft', t:'Acceleration $a$', x:'rate of change of velocity' },
        { id:'suvat', col:2, row:2, cls:'core', t:'suvat equations', x:'only when $a$ is constant' },
        { id:'fall', col:1, row:3, t:'Free fall', x:'$a = g$ downwards (no air resistance)' },
        { id:'term', col:2, row:3, t:'Terminal velocity', x:'drag grows until it balances weight' },
        { id:'proj', col:3, row:3, t:'Projectiles', x:'horizontal and vertical motion are independent' },
      ],
      links:[
        { from:'x', to:'v', label:'gradient', strong:true }, { from:'v', to:'a', label:'gradient', strong:true },
        { from:'a', to:'v', label:'area', bend:30 }, { from:'v', to:'x', label:'area', bend:30 },
        { from:'v', to:'suvat', label:'constant $a$' },
        { from:'suvat', to:'fall', label:'' }, { from:'suvat', to:'proj', label:'vertical: $a=g$' }, { from:'fall', to:'term', label:'add air resistance' },
      ]
    },
    formulas:{ cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'Definitions', items:[
          { id:'vbar', tex:'\\bar v=\\frac{\\Delta x}{\\Delta t},\\ \\ \\bar a=\\frac{\\Delta v}{\\Delta t}', label:'mean values; instantaneous = gradient of the graph at a point', src:'memorise' } ]},
        { id:'g2', col:2, row:1, title:'suvat (constant acceleration)', items:[
          { id:'s1', tex:'v=u+at', label:'no $x$', src:'booklet' },
          { id:'s2', tex:'x=\\tfrac12(u+v)t', label:'no $a$: average velocity × time', src:'booklet' },
          { id:'s3', tex:'x=ut+\\tfrac12at^2', label:'no $v$', src:'booklet' },
          { id:'s4', tex:'v^2=u^2+2ax', label:'no $t$', src:'booklet' } ]},
        { id:'g3', col:3, row:1, title:'Projectiles', items:[
          { id:'ph', tex:'x_\\text{horiz}=u_x t', label:'horizontal: no acceleration (no air resistance)', src:'derived' },
          { id:'pv', tex:'y=u_yt-\\tfrac12gt^2', label:'vertical: $a = -g$ (up positive)', src:'derived' } ]},
      ],
      links:[
        { from:'vbar', to:'s1', label:'rearrange $\\bar a$' },
        { from:'s4', to:'pv', label:'vertical part' },
      ],
      note:'Pick the suvat equation that leaves out the quantity you neither know nor want. Choose a positive direction first and stick to it — signs on $u$, $v$, $a$, $x$ matter. The $t$ links horizontal and vertical motion in a projectile.'
    },
    graphs:[
      { title:'Constant acceleration: $x$–$t$', plot:{ w:300, h:220, x:[0,4], y:[0,4], xLabel:'$t$', yLabel:'$x$',
          curves:[{ f:t=>0.3*t+0.2*t*t, color:'acc' }], tangents:[{ f:t=>0.3*t+0.2*t*t, at:2.5, len:1.8, label:'gradient = $v$', labelAt:[1.4,2.6] }] },
        cap:'A curve getting steeper: the velocity (gradient) is increasing.' },
      { title:'Constant acceleration: $v$–$t$', plot:{ w:300, h:220, x:[0,4], y:[0,2.4], xLabel:'$t$', yLabel:'$v$',
          shades:[{ f:t=>0.3+0.4*t, from:0, to:3.5, color:'acc', label:'area = displacement', labelAt:[1.9,0.55] }],
          curves:[{ f:t=>0.3+0.4*t, color:'acc', label:'gradient = $a$', labelAt:2.2, labelY:1.55 }],
          ticks:{ y:[{v:0.3,label:'$u$'}] } },
        cap:'Straight line: gradient = acceleration, area = displacement. The trapezium area is exactly $x=\\tfrac12(u+v)t$.' },
      { title:'Falling with air resistance', plot:{ w:300, h:220, x:[0,5], y:[0,2.2], xLabel:'$t$', yLabel:'$v$',
          curves:[{ f:t=>1.8*Math.tanh(t/1.2), color:'pos', label:'with drag', labelAt:3.3, labelY:1.95 }, { f:t=>1.5*t, to:1.45, color:'soft', dash:true, label:'no drag: gradient $g$', labelAt:0.75, labelY:2.0 }],
          hlines:[{ y:1.8, label:'terminal velocity', labelX:4.2, cls:'small' }] },
        cap:'Starts with gradient $g$. As speed grows, drag grows, so the resultant force (and the gradient) shrinks to zero: terminal velocity, where drag = weight.' },
      { title:'Projectile path', plot:{ w:300, h:220, x:[0,5], y:[0,2.4], xLabel:'horizontal', yLabel:'vertical',
          curves:[{ f:x=>1.6*x-0.4*x*x, from:0, to:4, color:'acc' }],
          segs:[0.5,1.5,2.5,3.5].map(x=>({x1:x,y1:1.6*x-0.4*x*x,x2:x+0.45,y2:1.6*x-0.4*x*x,arrow:true,color:'pos',width:1.4})) },
        cap:'A parabola. The horizontal velocity (red arrows) stays the same the whole way; only the vertical velocity changes.' },
    ],
    defs:[
      { term:'Displacement', ref:'1.2 (a)', def:'The displacement of a point B from a point A is the shortest distance from A to B, together with the direction.', unit:'m' },
      { term:'Mean speed', ref:'1.2 (a)', def:'Total distance travelled ÷ total time taken.', unit:'m s⁻¹' },
      { term:'Instantaneous speed', ref:'1.2 (a)', def:'Rate of change of distance.', unit:'m s⁻¹' },
      { term:'Mean velocity', ref:'1.2 (a)', def:'Total displacement ÷ total time taken.', unit:'m s⁻¹' },
      { term:'Instantaneous velocity', ref:'1.2 (a)', def:'The rate of change of displacement.', unit:'m s⁻¹' },
      { term:'Mean acceleration', ref:'1.2 (a)', def:'Change in velocity ÷ time taken.', unit:'m s⁻²' },
      { term:'Instantaneous acceleration', ref:'1.2 (a)', def:'The rate of change of velocity.', unit:'m s⁻²' },
      { term:'Terminal velocity', ref:'1.2 (e)', def:'The constant, maximum velocity of an object when the resistive forces on it are equal and opposite to the ‘accelerating’ force (e.g. pull of gravity).' },
    ],
    extras:[
      { title:'Specified practical', html:`<div class="cards2"><div class="mini"><h3>Measuring $g$ by free fall</h3><p>Drop a ball through several heights $h$ (light gates or electromagnet + timer). From $h=\\tfrac12gt^2$, plot $h$ against $t^2$: gradient $=\\tfrac12g$.</p></div></div>` }
    ],
    examples:[
{ title:'Projectile from a height', marks:6, source:'In the style of Eduqas Component 1 / 3',
        q:`<p>A ball is thrown at $18\\text{ m s}^{-1}$ at $20^\\circ$ above the horizontal from $1.5\\text{ m}$ above level ground. Ignore air resistance.</p>
        <ol type="a"><li>Calculate the maximum height above the ground. [2]</li><li>Calculate the time of flight and the horizontal distance travelled. [4]</li></ol>`,
        a:`<p>$u_x = 18\\cos20^\\circ = 16.9\\text{ m s}^{-1}$, $u_y = 18\\sin20^\\circ = 6.16\\text{ m s}^{-1}$.</p>
        <p><b>(a)</b> At the top $v_y = 0$: $0 = u_y^2 - 2gs \\Rightarrow s = \\dfrac{6.16^2}{2(9.81)} = 1.93\\text{ m}$. Max height $= 1.5 + 1.93 = 3.4\\text{ m}$.</p>
        <p><b>(b)</b> Vertically, taking up as positive, it ends $1.5\\text{ m}$ below its start: $-1.5 = 6.16t - 4.905t^2$. So $4.905t^2 - 6.16t - 1.5 = 0$, giving $t = 1.46\\text{ s}$ (take the positive root).</p>
        <p>Horizontal distance $= u_xt = 16.9\\times1.46 = 25\\text{ m}$.</p>`,
        tip:'Horizontal and vertical motion are independent; time is the only thing they share. Pick a sign convention and stick to it — the displacement here is −1.5 m.' },
      { title:'Reading a velocity–time graph', marks:4, source:'In the style of Eduqas Component 1',
        q:`<p>A cyclist accelerates uniformly from rest to $8.0\\text{ m s}^{-1}$ in $5.0\\text{ s}$, rides at this speed for $10\\text{ s}$, then brakes uniformly to rest in $4.0\\text{ s}$. Sketch the $v$–$t$ graph and use it to find the total distance and the braking deceleration.</p>`,
        a:`<p>Graph: straight line up from (0, 0) to (5, 8), flat to (15, 8), straight down to (19, 0).</p>
        <p>Distance = area under the graph $= \\tfrac12(5)(8) + (10)(8) + \\tfrac12(4)(8) = 20 + 80 + 16 = 116\\text{ m}$.</p>
        <p>Deceleration = gradient of the last section $= \\dfrac{8.0}{4.0} = 2.0\\text{ m s}^{-2}$.</p>`,
        tip:'Gradient = acceleration; area = displacement. These two facts answer most graph questions.' },
{ title:'Stopping distance', marks:4, source:'In the style of Eduqas Component 1',
        q:`<p>A driver travelling at 20 m/s sees a hazard. Their reaction time is 0.70 s, and the car then decelerates uniformly at 6.5 m s$^{-2}$. Calculate the total stopping distance.</p>`,
        a:`<p><b>Thinking distance</b> (constant speed): $20 \\times 0.70 = 14\\text{ m}$.</p>
        <p><b>Braking distance</b>: $v^2 = u^2 + 2ax \\Rightarrow 0 = 20^2 - 2(6.5)x \\Rightarrow x = \\dfrac{400}{13} = 30.8\\text{ m}$.</p>
        <p>Total $= 14 + 30.8 = 45\\text{ m}$.</p>`,
        tip:'Split the motion into stages. suvat only works while the acceleration is constant, and it is zero during the reaction time.' },
{ title:'Catching up', marks:4, source:'In the style of Eduqas Component 1',
        q:`<p>Car A passes a parked car B at a steady $15\\text{ m s}^{-1}$. At that instant B sets off from rest with a uniform acceleration of $2.5\\text{ m s}^{-2}$. Calculate (a) the time B takes to catch A [3] (b) B’s speed when it does. [1]</p>`,
        a:`<p>(a) When B catches A they have gone the same distance in the same time $t$.</p>
        <p>A: $s = 15t$. B: $s = \\tfrac12(2.5)t^2 = 1.25t^2$.</p>
        <p>$15t = 1.25t^2 \\Rightarrow t = \\dfrac{15}{1.25} = 12\\text{ s}$ (the other root, $t = 0$, is the start). They meet $15 \\times 12 = 180\\text{ m}$ on.</p>
        <p>(b) $v = u + at = 0 + 2.5 \\times 12 = 30\\text{ m s}^{-1}$.</p>`,
        tip:'Write one distance equation for each object, using the same $t$, and set them equal. B is going twice as fast as A when it catches up: worth remembering as a check.' }
    ], // end examples
  });
})();
