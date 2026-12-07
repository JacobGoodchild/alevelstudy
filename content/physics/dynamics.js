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
    ]
  });
})();
