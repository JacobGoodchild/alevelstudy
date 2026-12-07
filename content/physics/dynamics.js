/* Physics · Component 1 · 1.3 Dynamics */
(function(){
  Atlas.register('physics/dynamics', {
    intro:'Forces change motion. Newton’s second law says <b>resultant force = rate of change of momentum</b>; with constant mass that’s $F=ma$. Newton’s third law says forces come in equal and opposite pairs — so inside a closed system the momentum changes cancel, and <b>total momentum is conserved</b>.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'F', col:1, row:1, cls:'soft', t:'Forces', x:'pushes or pulls from other bodies · free-body diagrams' },
        { id:'n3', col:3, row:1, cls:'soft', t:'Newton’s 3rd law', x:'A on B = − (B on A)' },
        { id:'n2', col:1, row:2, cls:'core', t:'Newton’s 2nd law', x:'$\\Sigma F = \\Delta p/\\Delta t$ · constant mass: $\\Sigma F = ma$' },
        { id:'p', col:2, row:2, cls:'soft', t:'Momentum $p = mv$', x:'vector · kg m s⁻¹ = N s' },
        { id:'cons', col:3, row:2, cls:'core', t:'Conservation of momentum', x:'no external resultant force ⇒ total $p$ constant' },
        { id:'el', col:2, row:3, t:'Elastic', x:'kinetic energy kept' },
        { id:'inel', col:3, row:3, t:'Inelastic', x:'kinetic energy lost' },
      ],
      links:[
        { from:'F', to:'n2', label:'resultant' }, { from:'n2', to:'p', label:'changes' },
        { from:'n3', to:'cons', label:'equal & opposite Δp', strong:true }, { from:'p', to:'cons', label:'' },
        { from:'cons', to:'el', label:'collisions' }, { from:'cons', to:'inel', label:'' },
      ]
    },
    formulas:{ cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'Force and motion', items:[
          { id:'Fma', tex:'\\Sigma F=ma', label:'resultant force; constant mass', src:'booklet' },
          { id:'Fp', tex:'\\Sigma F=\\frac{\\Delta p}{\\Delta t}', label:'Newton’s 2nd law in full', src:'memorise' } ]},
        { id:'g2', col:2, row:1, title:'Momentum', items:[
          { id:'p', tex:'p=mv', label:'vector: direction matters', src:'booklet' },
          { id:'imp', tex:'F\\Delta t=\\Delta p', label:'impulse = change of momentum = area under $F$–$t$', src:'derived' } ]},
        { id:'g3', col:3, row:1, title:'Collisions', items:[
          { id:'cons', tex:'m_1u_1+m_2u_2=m_1v_1+m_2v_2', label:'momentum before = after (choose a positive direction!)', src:'memorise' },
          { id:'ke', tex:'E_k=\\tfrac12mv^2', label:'compare total $E_k$ before and after: same = elastic', src:'booklet' } ]},
      ],
      links:[
        { from:'Fp', to:'imp', label:'$\\times\\Delta t$' },
        { from:'Fma', to:'Fp', label:'$a=\\Delta v/\\Delta t$' },
        { from:'p', to:'cons', label:'add up', strong:true },
      ],
      note:'$\\Sigma F = \\frac{\\Delta p}{\\Delta t} = \\frac{m\\,\\Delta v}{\\Delta t} = ma$ when $m$ is constant. Momentum is <b>always</b> conserved in collisions (if no external force); kinetic energy only in elastic ones.'
    },
    graphs:[
      { title:'Force–time in a collision', plot:{ w:300, h:220, x:[0,4], y:[0,2.2], xLabel:'$t$', yLabel:'$F$',
          shades:[{ f:t=>1.9*Math.exp(-Math.pow((t-2)/0.6,2)), from:0.3, to:3.7, color:'acc', label:'area $=\\Delta p$', labelAt:[2,0.55] }],
          curves:[{ f:t=>1.9*Math.exp(-Math.pow((t-2)/0.6,2)), color:'acc' }] },
        cap:'The area under a force–time graph is the change of momentum. Spreading a collision over a longer time (crumple zones, airbags) lowers the peak force for the same $\\Delta p$.' },
    ],
    defs:[
      { term:'Force', ref:'1.3 (a)', def:'A push or a pull acting on a body from some external body.', unit:'N' },
      { term:'Newton’s 3rd law', ref:'1.3 (a)', def:'If a body A exerts a force on a body B, then B exerts an equal and opposite force on A.' },
      { term:'$\\Sigma F = ma$', ref:'1.3 (c)', def:'The mass of a body × its acceleration is equal to the vector sum of the forces acting on the body. This vector sum is called the resultant force.' },
      { term:'Momentum', ref:'1.3 (d)', def:'The momentum of an object is its mass multiplied by its velocity ($p = mv$). It is a vector.', unit:'kg m s⁻¹ or N s' },
      { term:'Newton’s 2nd law', ref:'1.3 (e)', def:'The rate of change of momentum of an object is proportional to the resultant force acting on it, and takes place in the direction of that force.' },
      { term:'Conservation of momentum', ref:'1.3 (f)', def:'The vector sum of the momenta of bodies in a system stays constant even if forces act between the bodies, provided there is no external resultant force.' },
      { term:'Elastic collision', ref:'1.3 (f)', def:'A collision in which there is no change in total kinetic energy.' },
      { term:'Inelastic collision', ref:'1.3 (f)', def:'A collision in which kinetic energy is lost.' },
    ],
    extras:[
      { title:'Watch out for', html:`<div class="cards2">
        <div class="mini"><h3>Third-law pairs</h3><p>Act on <b>different</b> bodies and are the <b>same type</b> of force. Weight and the normal contact force on a book are <b>not</b> a pair (both act on the book).</p></div>
        <div class="mini"><h3>Explosions</h3><p>Start with zero momentum, so afterwards $m_1v_1 = -m_2v_2$: the pieces fly apart with equal and opposite momentum.</p></div>
        <div class="mini"><h3>Specified practical</h3><p>Newton’s 2nd law: vary the force on a trolley (keeping the total mass constant by moving masses from trolley to hanger), measure $a$ with light gates; plot $a$ against $F$.</p></div>
      </div>` }
    ],
    examples:[
{ title:'Collision between two pucks', marks:7, source:'In the style of Eduqas Component 1 (2022 Q3)',
        q:`<p>On a frictionless air table, a $0.300\\text{ kg}$ puck moving at $2.0\\text{ m s}^{-1}$ to the right hits a stationary $0.150\\text{ kg}$ puck. Afterwards the $0.300\\text{ kg}$ puck moves at $1.0\\text{ m s}^{-1}$ to the right.</p>
        <ol type="a"><li>State the principle of conservation of momentum. [2]</li><li>Find the velocity of the $0.150\\text{ kg}$ puck after the collision. [2]</li>
        <li>Calculate the kinetic energy lost, and say whether the collision is elastic. [2]</li><li>Where has the “lost” energy gone? [1]</li></ol>`,
        a:`<p><b>(a)</b> The total momentum of a system stays constant, as long as no resultant external force acts on it.</p>
        <p><b>(b)</b> $0.300(2.0) + 0 = 0.300(1.0) + 0.150v \\Rightarrow v = \\dfrac{0.60 - 0.30}{0.150} = 2.0\\text{ m s}^{-1}$ to the right.</p>
        <p><b>(c)</b> Before: $\\tfrac12(0.300)(2.0)^2 = 0.60\\text{ J}$. After: $\\tfrac12(0.300)(1.0)^2 + \\tfrac12(0.150)(2.0)^2 = 0.15 + 0.30 = 0.45\\text{ J}$. Lost $0.15\\text{ J}$: <b>inelastic</b>.</p>
        <p><b>(d)</b> Energy is still conserved overall: the $0.15\\text{ J}$ becomes thermal energy (pucks warm slightly) and sound.</p>`,
        tip:'Momentum is always conserved (no external force); kinetic energy is conserved only in elastic collisions. The definition needs the “no external force” condition for both marks.' },
      { title:'Skydiver', marks:5, source:'In the style of Eduqas Component 1 (2023 Q3)',
        q:`<p>A $70\\text{ kg}$ skydiver’s acceleration $7\\text{ s}$ after jumping is found from a velocity–time graph to be $3.2\\text{ m s}^{-2}$.</p>
        <ol type="a"><li>Calculate the air resistance at this time. [2]</li><li>Explain, in terms of air molecules, why she reaches a terminal velocity. [3]</li></ol>`,
        a:`<p><b>(a)</b> $mg - F = ma \\Rightarrow F = 70(9.81) - 70(3.2) = 687 - 224 = 4.6\\times10^{2}\\text{ N}$.</p>
        <p><b>(b)</b> As she speeds up she hits more air molecules per second, and each collision transfers more momentum (she meets them faster). So the rate of change of momentum of the air — the drag force — increases. Eventually drag equals her weight: resultant force zero, acceleration zero, constant (terminal) velocity.</p>`,
        tip:'Get the acceleration from the <b>gradient</b> of the $v$–$t$ graph (draw a tangent). Newton’s 2nd law: resultant force $=$ weight $-$ drag.' },
      { title:'Trolley and hanging mass', marks:3, source:'In the style of Eduqas Component 1 (2022 Q2)',
        q:`<p>A trolley on a level, friction-compensated runway is pulled by a string over a pulley by a hanging mass $m$. The total mass of trolley plus all the masses is kept constant at $M$ by moving masses from the trolley to the hanger. Explain why $a = \\dfrac{g}{M}m$, and calculate $a$ when $M = 0.80\\text{ kg}$ and $m = 0.050\\text{ kg}$.</p>`,
        a:`<p>The only unbalanced force on the whole system is the weight of the hanging mass, $mg$. It accelerates the <b>whole</b> mass $M$: $mg = Ma$, so $a = \\dfrac{g}{M}m$. Keeping $M$ constant makes $a \\propto m$ (a straight line through the origin, gradient $g/M$).</p>
        <p>$a = \\dfrac{9.81\\times0.050}{0.80} = 0.61\\text{ m s}^{-2}$.</p>`,
        tip:'Treat everything that moves together as one system — then the string tension is an internal force and cancels out.' }
    ], // end examples
  });
})();
