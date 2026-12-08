/* Further Maths · Y431 Mechanics Minor · Momentum and impulse */
(function(){
  Atlas.register('further-maths/momentum-impulse', {
    intro:'In a collision the forces are huge but brief, and they come in equal and opposite pairs — so the total <b>momentum</b> doesn’t change. That gives one equation. <b>Newton’s experimental law</b> gives the second: how fast they separate compared with how fast they approached. Two equations, two unknown velocities.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'p', col:2, row:1, cls:'core', t:'Momentum $m\\mathbf v$', x:'a vector · direction matters' },
        { id:'I', col:1, row:2, cls:'soft', t:'Impulse', x:'$\\mathbf F t$ = change in momentum' },
        { id:'clm', col:2, row:2, cls:'core', t:'Conservation of momentum', x:'no external impulse ⇒ total momentum constant' },
        { id:'nel', col:3, row:2, cls:'core', t:'Newton’s experimental law', x:'separation speed = $e$ × approach speed' },
        { id:'solve', col:2, row:3, t:'Two equations, two unknowns', x:'velocities after a direct impact' },
        { id:'wall', col:3, row:3, t:'Impact with a wall', x:'rebound speed = $e$ × approach speed' },
        { id:'ke', col:1, row:3, t:'Energy lost', x:'KE before − KE after (zero only if $e = 1$)' },
      ],
      links:[
        { from:'p', to:'I', label:'' }, { from:'p', to:'clm', label:'' }, { from:'clm', to:'solve', label:'', strong:true }, { from:'nel', to:'solve', label:'' },
        { from:'nel', to:'wall', label:'' }, { from:'solve', to:'ke', label:'' },
      ]
    },
    formulas:{ cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'Impulse', items:[
          { id:'I', tex:'\\mathbf I=\\mathbf Ft=m\\mathbf v-m\\mathbf u', label:'impulse–momentum equation (constant force)', src:'memorise' } ]},
        { id:'g2', col:2, row:1, title:'Collisions', items:[
          { id:'clm', tex:'m_1u_1+m_2u_2=m_1v_1+m_2v_2', label:'pick a positive direction; velocities can be negative', src:'memorise' },
          { id:'nel', tex:'v_2-v_1=-e(u_2-u_1)', label:'i.e. speed of separation $= e \\times$ speed of approach, $0 \\le e \\le 1$', src:'memorise' } ]},
        { id:'g3', col:3, row:1, title:'Special cases', items:[
          { id:'e0', tex:'e=0', label:'coalesce — inelastic; biggest KE loss', src:'memorise', display:false },
          { id:'e1', tex:'e=1', label:'perfectly elastic — KE conserved', src:'memorise', display:false },
          { id:'w', tex:'v=eu', label:'perpendicular impact with a fixed wall: rebound speed', src:'derived' } ]},
      ],
      links:[ { from:'I', to:'clm', label:'equal & opposite impulses' }, { from:'clm', to:'nel', label:'+' } ],
      note:'<b>Worked:</b> 2 kg at 5 m s⁻¹ hits 3 kg at rest, $e = 0.5$. Momentum: $10 = 2v_1 + 3v_2$. NEL: $v_2 - v_1 = 2.5$. So $v_1 = 0.5$, $v_2 = 3$ m s⁻¹. KE lost $= 25 - (0.25 + 13.5) = 11.25$ J.'
    },
    graphs:[
      { title:'Equal masses, one at rest: KE lost', plot:{ w:340, h:230, x:[0,1.05], y:[0,0.6], xLabel:'$e$', yLabel:'fraction of KE lost',
          curves:[{ f:e=>(1-e*e)/2, from:0, to:1, color:'acc', label:'$\\tfrac12(1-e^2)$', labelAt:0.55, labelY:0.45 }],
          points:[{x:0,y:0.5,label:'coalesce: half lost',dx:0.22,dy:0.05},{x:1,y:0,label:'elastic',dx:0,dy:0.05}],
          ticks:{ x:[0.5,1].map(v=>({v,label:String(v)})), y:[0.25,0.5].map(v=>({v,label:String(v)})) } },
        cap:'Ball A ($u$) hits identical ball B at rest. After: $v_A = \\tfrac12(1-e)u$, $v_B = \\tfrac12(1+e)u$. With $e = 1$ they simply swap velocities.' },
    ],
    defs:[
      { term:'Impulse', def:'Force × time over which it acts (for a constant force). The total impulse of all external forces on a body equals its change in momentum.', unit:'N s' },
      { term:'Newton’s experimental law', def:'The speed of separation is $e$ × the speed of approach, where $e$ is the coefficient of restitution.' },
      { term:'Direct impact', def:'A collision in which the motion and the impulse are along the same straight line (e.g. spheres moving along their line of centres, or a puck moving perpendicular to a barrier).' },
      { term:'Coefficient of restitution, $e$', def:'$e = 0$: the bodies coalesce (inelastic). $e = 1$: perfectly elastic, kinetic energy conserved. $e \\lt 1$: kinetic energy is lost.' },
    ],
    defsHint:'From the spec.',
    extras:[
      { title:'Modelling assumptions for direct impact', html:`<div class="cards2">
        <div class="mini"><h3>Spheres / particles</h3><p>Uniform, with spherical (or circular) symmetry; the impulse acts along the line of centres; no rotation before or after.</p></div>
        <div class="mini"><h3>Walls and floors</h3><p>The impulse is perpendicular to the surface; the object moves perpendicular to it.</p></div>
        <div class="mini"><h3>Short collision time</h3><p>A finite external force (like friction) acting for a very short time gives negligible impulse, so momentum is still conserved.</p></div>
      </div>` }
    ],
    examples:[
{ title:'Collision with restitution', marks:7, source:'In the style of OCR MEI Further Maths Y431 Mechanics Minor',
        q:`<p>Sphere A (2 kg) moving at 6 m s⁻¹ hits stationary sphere B (3 kg) directly. The coefficient of restitution is 0.5. Find (a) the velocities after impact, (b) the impulse on B, (c) the kinetic energy lost.</p>`,
        a:`<p><b>(a)</b> Momentum: $2(6) = 2v_A + 3v_B$. Restitution: $v_B - v_A = 0.5(6 - 0) = 3$.</p>
        <p>Substitute $v_B = v_A + 3$: $12 = 5v_A + 9 \\Rightarrow v_A = 0.6$, $v_B = 3.6\\text{ m s}^{-1}$ (both forwards).</p>
        <p><b>(b)</b> Impulse on B $= 3(3.6 - 0) = 10.8\\text{ N s}$ in A’s original direction.</p>
        <p><b>(c)</b> Before: $\\tfrac12(2)(36) = 36\\text{ J}$. After: $\\tfrac12(2)(0.36) + \\tfrac12(3)(12.96) = 19.8\\text{ J}$. Lost: $16.2\\text{ J}$.</p>`,
        tip:'Newton’s experimental law: speed of separation = $e$ × speed of approach. Draw before/after diagrams with all velocities in the same positive direction.' },
      { title:'Bouncing off a wall', marks:4, source:'In the style of OCR MEI Further Maths Y431 Mechanics Minor',
        q:`<p>A ball of mass 0.20 kg hits a fixed vertical wall directly at 8.0 m s⁻¹. The coefficient of restitution is 0.75. Find the rebound speed, the impulse on the ball and the kinetic energy lost.</p>`,
        a:`<p>Rebound speed $= 0.75\\times8.0 = 6.0\\text{ m s}^{-1}$.</p>
        <p>Impulse = change in momentum $= 0.20(6.0) - 0.20(-8.0) = 2.8\\text{ N s}$, away from the wall.</p>
        <p>KE lost $= \\tfrac12(0.20)(64) - \\tfrac12(0.20)(36) = 6.4 - 3.6 = 2.8\\text{ J}$.</p>`,
        tip:'Take one direction as positive — the velocity changes sign, so the change in momentum is a sum, not a difference. $e = 0$ means the bodies coalesce.' },
{ title:'Impulse from a bat; particles that coalesce', marks:6, source:'In the style of OCR MEI Further Maths Y431 Mechanics Minor',
        q:`<p>(a) A ball of mass 0.2 kg moving at 15 m s$^{-1}$ is hit straight back along its path at 25 m s$^{-1}$. Find the impulse on the ball, and the mean force if contact lasts 0.01 s. [3]</p>
        <p>(b) A particle of mass 3 kg moving at 4 m s$^{-1}$ hits a particle of mass 2 kg at rest, and they coalesce. Find their common speed and the kinetic energy lost. [3]</p>`,
        a:`<p><b>(a)</b> Take the final direction as positive: $I = mv - mu = 0.2(25) - 0.2(-15) = 8\\text{ N s}$. Mean force $= \\dfrac{8}{0.01} = 800\\text{ N}$.</p>
        <p><b>(b)</b> Momentum: $3(4) = 5v \\Rightarrow v = 2.4\\text{ m s}^{-1}$.</p>
        <p>KE before $= \\tfrac12(3)(16) = 24\\text{ J}$; after $= \\tfrac12(5)(2.4)^2 = 14.4\\text{ J}$; lost $= 9.6\\text{ J}$.</p>`,
        tip:'Choose a positive direction and stick to it: the ball’s velocity changes sign, which is why the impulse is so large.' },
{ title:'An explosion', marks:4, source:'In the style of OCR MEI Further Maths Y431 Mechanics Minor',
        q:`<p>A shell of mass 3 kg at rest explodes into two pieces. The 1 kg piece moves off at 12 m s⁻¹. Find (a) the velocity of the 2 kg piece [2] (b) the kinetic energy released by the explosion. [2]</p>`,
        a:`<p>(a) Momentum before is 0, so momentum after is 0: $1 \\times 12 + 2v = 0$, so $v = -6$. The 2 kg piece moves at 6 m s⁻¹ in the opposite direction.</p>
        <p>(b) KE after $= \\tfrac12(1)(12^2) + \\tfrac12(2)(6^2) = 72 + 36 = 108\\text{ J}$. KE before was 0, so 108 J was released (from chemical energy).</p>`,
        tip:'Momentum is conserved in an explosion, but kinetic energy is not: it goes up. The lighter piece always gets more of the energy.' },
    ], // end examples
  });
})();
