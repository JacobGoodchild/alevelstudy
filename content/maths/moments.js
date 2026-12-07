/* Maths · Mechanics · Rigid bodies and moments */
(function(){
  Atlas.register('maths/moments', {
    intro:'A force can make an object turn. Its turning effect — the <b>moment</b> — is the force times the <b>perpendicular distance</b> from the pivot to its line of action. A rigid body is in equilibrium when the forces balance <b>and</b> the moments balance. Classic problems: beams on supports, ladders against walls, and when something is about to tip.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'m', col:2, row:1, cls:'core', t:'Moment', x:'force × perpendicular distance' },
        { id:'cw', col:1, row:2, cls:'soft', t:'Clockwise = anticlockwise', x:'about any point, in equilibrium' },
        { id:'res', col:3, row:2, cls:'soft', t:'Resultant force zero', x:'resolve up = down, left = right' },
        { id:'beam', col:1, row:3, t:'Beams', x:'uniform: weight at the centre · “about to tip”: one reaction = 0' },
        { id:'lad', col:2, row:3, t:'Ladders', x:'friction at the ground · smooth wall' },
        { id:'comp', col:3, row:3, t:'Components', x:'force at an angle: use $F\\sin\\theta$ or perpendicular distance' },
      ],
      links:[ { from:'m', to:'cw', label:'' }, { from:'m', to:'res', label:'+' }, { from:'cw', to:'beam', label:'' }, { from:'res', to:'lad', label:'' }, { from:'cw', to:'lad', label:'', strong:true }, { from:'m', to:'comp', label:'' } ]
    },
    formulas:{ cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'Moment', items:[
          { id:'M', tex:'M=Fd', label:'$d$ perpendicular to the line of action; N m', src:'memorise' },
          { id:'Ma', tex:'M=Fl\\sin\\theta', label:'force at angle $\\theta$ to a rod of length $l$', src:'derived' } ]},
        { id:'g2', col:2, row:1, title:'Equilibrium', items:[
          { id:'e1', tex:'\\sum F=0', label:'in two perpendicular directions', src:'memorise' },
          { id:'e2', tex:'\\sum M=0', label:'about any point', src:'memorise' } ]},
      ],
      links:[ { from:'M', to:'Ma', label:'' }, { from:'e1', to:'e2', label:'and' } ],
      note:'<b>Beam example:</b> uniform 4 m beam, weight 200 N, on supports at A (0 m) and B (3 m). Moments about A: $R_B \\times 3 = 200 \\times 2$, $R_B = 133\\tfrac13$ N, then $R_A = 66\\tfrac23$ N.'
    },
    graphs:[
      { title:'Beam on two supports', plot:{ w:340, h:200, x:[-0.5,4.5], y:[-1.6,2.2], noAxes:true,
          segs:[ {x1:0,y1:0,x2:4,y2:0,color:'ink',width:8},
                 {x1:2,y1:0,x2:2,y2:-1.3,arrow:true,color:'pos',width:2.2},
                 {x1:0,y1:-0.4,x2:0,y2:1.2,arrow:true,color:'neg',width:2.2},
                 {x1:3,y1:-0.4,x2:3,y2:1.6,arrow:true,color:'neg',width:2.2} ],
          labels:[{x:2.35,y:-1.15,html:'200 N'},{x:0.4,y:1.2,html:'$R_A$'},{x:3.4,y:1.6,html:'$R_B$'},{x:0,y:-0.75,html:'A',cls:'small'},{x:3,y:-0.75,html:'B',cls:'small'}] },
        cap:'Take moments about A so $R_A$ disappears. If a load were added at the right-hand end, the beam would be “about to tip” about B when $R_A = 0$.' },
    ],
    defs:[
      { term:'Moment', def:'The turning effect of a force about a point: force × perpendicular distance from the point to the line of action.', unit:'N m' },
      { term:'Uniform rod / beam', def:'Mass evenly spread, so its weight acts at its midpoint.' },
      { term:'Rigid body', def:'An object whose size matters (so it can turn) but which doesn’t bend or stretch.' },
    ],
    defsHint:'Modelling vocabulary.',
    examples:[
{ title:'Plank on two supports', marks:6, source:'In the style of OCR MEI H640 Paper 1 (2023 Q4)',
        q:`<p>A uniform plank AB is 4.0 m long and weighs 60 N. It rests on supports at C, 0.5 m from A, and D, 1.0 m from B. A man of weight 700 N stands 2.0 m from A.</p>
        <ol type="a"><li>Find the reaction forces at C and D. [4]</li><li>The man walks towards B. How far from A can he stand before the plank tips? [2]</li></ol>`,
        a:`<p><b>(a)</b> Moments about C (C is 0.5 m from A; the weight and the man are both 1.5 m from C; D is 2.5 m from C):</p>
        <p>$2.5R_D = 60(1.5) + 700(1.5) \\Rightarrow R_D = 456\\text{ N}$. Vertically: $R_C = 760 - 456 = 304\\text{ N}$.</p>
        <p><b>(b)</b> On the point of tipping about D, $R_C = 0$. The plank’s weight is 1.0 m to the left of D. Moments about D: $700y = 60(1.0) \\Rightarrow y = 0.086\\text{ m}$ beyond D. So up to $3.09\\text{ m}$ from A.</p>`,
        tip:'“About to tip” → the reaction at the other support becomes zero.' },
      { title:'Ladder against a smooth wall', marks:5, source:'In the style of OCR MEI H640',
        q:`<p>A uniform ladder of length 5 m and weight $W$ rests on rough ground against a smooth wall, at $60^\\circ$ to the ground. Find the least coefficient of friction for equilibrium.</p>`,
        a:`<p>Wall reaction $S$ (horizontal); ground: normal $R = W$, friction $F = S$.</p>
        <p>Moments about the foot: $S(5\\sin60^\\circ) = W(2.5\\cos60^\\circ) \\Rightarrow S = \\dfrac{W}{2\\tan60^\\circ} = 0.289W$.</p>
        <p>Need $F \\le \\mu R$: $0.289W \\le \\mu W \\Rightarrow \\mu \\ge 0.289$.</p>`,
        tip:'Least $\\mu$ ⇔ limiting equilibrium, $F = \\mu R$.' },
{ title:'On the point of tipping', marks:5, source:'In the style of OCR MEI H640 Paper 1',
        q:`<p>A non-uniform rod $AB$ is 3 m long with mass 12 kg. It rests horizontally on two supports: $C$ is 0.5 m from $A$, and $D$ is 1 m from $B$. When a particle of mass 5 kg is placed at $B$, the rod is on the point of tipping about $D$. Find the distance of the rod’s centre of mass from $A$.</p>`,
        a:`<p>On the point of tipping about $D$, the rod is about to lift off $C$, so the reaction at $C$ is <b>zero</b>.</p>
        <p>$D$ is 2 m from $A$. Let the centre of mass be $x$ m from $A$ (between $C$ and $D$).</p>
        <p>Moments about $D$: $12g(2 - x) = 5g \\times 1 \\Rightarrow 2 - x = \\tfrac{5}{12} \\Rightarrow x = \\tfrac{19}{12} \\approx 1.58\\text{ m}$.</p>`,
        tip:'"On the point of tipping" always means one reaction is zero. Decide which support it lifts off, then take moments about the other.' }
    ], // end examples
  });
})();
