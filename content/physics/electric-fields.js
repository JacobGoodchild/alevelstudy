/* Physics · Component 2 · 2.6 Electric fields (the template page) */
(function(){
  // Shapes only (constants set to 1): F, E ∝ 1/r², Eₚ, V ∝ 1/r.  Same constant for + and − so the curves mirror exactly.
  const inv2 = r => 1/(r*r), inv1 = r => 1/r;
  const R0 = 0.55, X = [0, 5], Y = [-2.6, 2.6];
  const base = (yl) => ({ w:300, h:230, x:X, y:Y, xLabel:'$r$', yLabel:yl, margin:{l:14,r:22,t:18,b:16} });
  const pos = (f, lbl) => ({ f, from:R0, color:'pos', label:lbl, labelAt:3.5, labelY: f(3.5)+0.45 });
  const neg = (f, lbl) => ({ f: r=>-f(r), from:R0, color:'neg', dash:true, label:lbl, labelAt:3.5, labelY:-f(3.5)-0.45 });
  const r1 = 1.1, r2 = 2.1;

  Atlas.register('physics/electric-fields', {
    intro: 'Everything in this topic is one of <b>four quantities</b>. Two describe a <b>pair</b> of charges (force and potential energy); divide either by the test charge $q$ and you get the matching property of the <b>field itself</b> (field strength and potential). Two are vectors, two are scalars. Learn the 2×2 grid and the topic is done.',

    big: {
      cols: 3, rowGap: 40,
      nodes: [
        { id:'src', col:2, row:1, cls:'core', t:'Point charge $Q$', x:'creates a field; a test charge $q$ placed in it feels it' },
        { id:'F',  col:1, row:2, t:'Force $F$', x:'vector · on $q$ · $\\propto 1/r^2$' },
        { id:'Ep', col:3, row:2, t:'Potential energy $E_p$', x:'scalar · of the pair · $\\propto 1/r$' },
        { id:'E',  col:1, row:3, cls:'soft', t:'Field strength $E$', x:'vector · force per unit charge' },
        { id:'V',  col:3, row:3, cls:'soft', t:'Potential $V$', x:'scalar · energy per unit charge' },
        { id:'lines', col:1, row:4, t:'Field lines', x:'show the direction of $E$' },
        { id:'equi',  col:3, row:4, t:'Equipotentials', x:'join points of equal $V$; cross field lines at 90°' },
        { id:'plates', col:2, row:4, cls:'dashed', t:'Parallel plates', x:'uniform field: $E = V/d$ (only here)' },
        { id:'many', col:1, row:5, colSpan:3, cls:'dashed', t:'Several charges', x:'add the $E$s as <b>vectors</b> · add the $V$s as plain <b>numbers</b> (with signs)' },
      ],
      links: [
        { from:'src', to:'F', label:'$1/r^2$' },
        { from:'src', to:'Ep', label:'$1/r$' },
        { from:'F', to:'Ep', label:'area ⇄ −gradient', arrow:'both' },
        { from:'F', to:'E', label:'$\\div q$', strong:true },
        { from:'Ep', to:'V', label:'$\\div q$', strong:true },
        { from:'E', to:'V', label:'area ⇄ −gradient', arrow:'both' },
        { from:'E', to:'lines', label:'drawn as' },
        { from:'V', to:'equi', label:'drawn as' },
      ],
      note: '<strong>Read it as a grid.</strong> Left column = vectors (have direction), right column = scalars (just a number). Top row = involves both charges, bottom row = per unit (test) charge. Moving <em>across</em> uses area/gradient; moving <em>down</em> means dividing by $q$.'
    },

    formulas: {
      cols: 3,
      groups: [
        { id:'g1', col:1, row:1, title:'Force between two charges', items:[
          { id:'coul', tex:'F=\\frac{1}{4\\pi\\varepsilon_0}\\frac{Q_1Q_2}{r^2}', label:'Coulomb’s law. Positive $F$ = repulsion.', src:'booklet', short:'Coulomb' } ]},
        { id:'g3', col:3, row:1, title:'Energy of the pair', items:[
          { id:'Ep', tex:'E_p=\\frac{1}{4\\pi\\varepsilon_0}\\frac{Q_1Q_2}{r}', label:'Zero at infinity. Like charges: positive.', src:'booklet', short:'Eₚ' } ]},
        { id:'g2', col:2, row:1, title:'Force ⇄ energy', items:[
          { id:'FEp', tex:'F=-\\frac{\\Delta E_p}{\\Delta r}', label:'force = − gradient of the $E_p$–$r$ graph; work done = area under $F$–$r$', src:'derived', short:'F = −gradient' } ]},
        { id:'g4', col:1, row:2, title:'Field strength (per unit charge)', items:[
          { id:'Edef', tex:'E=\\frac{F}{q}', label:'definition: force on a small <b>positive</b> test charge', src:'memorise', short:'E = F/q' },
          { id:'Epc', tex:'E=\\frac{1}{4\\pi\\varepsilon_0}\\frac{Q}{r^2}', label:'for a point charge', src:'booklet', short:'E (point)' } ]},
        { id:'g6', col:3, row:2, title:'Potential (per unit charge)', items:[
          { id:'Vdef', tex:'V=\\frac{E_p}{q}', label:'potential energy per unit (positive) charge', src:'memorise', short:'V = Eₚ/q' },
          { id:'Vpc', tex:'V=\\frac{1}{4\\pi\\varepsilon_0}\\frac{Q}{r}', label:'for a point charge', src:'booklet', short:'V (point)' } ]},
        { id:'g5', col:2, row:2, title:'Field ⇄ potential', items:[
          { id:'EV', tex:'E=-\\frac{\\Delta V}{\\Delta r}', label:'$E$ = − gradient of the $V$–$r$ graph', src:'memorise', short:'E = −gradient of V' } ]},
        { id:'g7', col:1, row:3, title:'Uniform field (parallel plates only)', items:[
          { id:'Vd', tex:'E=\\frac{V}{d}', label:'$V$ = p.d. between plates, $d$ = gap. <b>Only</b> for a uniform field.', src:'booklet', only:true, short:'E = V/d' } ]},
        { id:'g8', col:3, row:3, title:'Moving a charge', items:[
          { id:'W', tex:'W=q\\,\\Delta V', label:'work done (= change in $E_p$) moving $q$ through p.d. $\\Delta V$, in <b>any</b> field', src:'booklet', short:'W = qΔV' } ]},
        { id:'g9', col:2, row:3, title:'Constant', items:[
          { id:'k', tex:'\\frac{1}{4\\pi\\varepsilon_0}\\approx 9.0\\times10^{9}\\ \\text{F}^{-1}\\,\\text{m}', label:'$\\varepsilon_0 = 8.85\\times10^{-12}\\ \\text{F m}^{-1}$ (both in the data booklet)', src:'booklet', display:false, short:'1/4πε₀' } ]},
      ],
      links: [
        { from:'coul', to:'Edef', label:'$\\div q$', strong:true },
        { from:'Ep', to:'Vdef', label:'$\\div q$', strong:true },
        { from:'Ep', to:'FEp', label:'gradient' },
        { from:'FEp', to:'coul', label:'gives' },
        { from:'Vpc', to:'EV', label:'gradient' },
        { from:'EV', to:'Epc', label:'gives' },
        { from:'Epc', to:'Vd', label:'plates only', dash:true },
        { from:'Vpc', to:'W', label:'$\\times q$' },
      ],
      note: 'The same constant $\\frac{1}{4\\pi\\varepsilon_0}$ appears in all four booklet formulas. The pattern: <b>force-type</b> quantities have $r^2$ underneath, <b>energy-type</b> quantities have just $r$. The “per unit charge” versions have only one charge, $Q$, on top.'
    },

    graphs: [
      { kind:'grid',
        title:'The four linked graphs',
        lede:'Solid red: positive source charge $+Q$ (curves above the axis). Dashed blue: negative source $-Q$ (below the axis). The test charge $q$ is positive.',
        colHeads:[ {t:'Force on a charge', s:'involves both charges'}, {t:'Per unit charge', s:'÷ the test charge q'} ],
        rowHeads:[ {t:'Vectors', s:'have direction'}, {t:'Scalars', s:'just a size'} ],
        across:['$\\div q$','$\\div q$'],
        down:[
          '<span><b>↓ area</b> under $F$–$r$<br>= change in $E_p$</span><span><b>↑ −gradient</b> of $E_p$–$r$<br>= $F$</span>',
          '<span><b>↓ area</b> under $E$–$r$<br>= change in $V$</span><span><b>↑ −gradient</b> of $V$–$r$<br>= $E$</span>'
        ],
        cells:[
          [ { title:'$F$ against $r$', src:'booklet', tex:'F=\\frac{1}{4\\pi\\varepsilon_0}\\frac{Q_1Q_2}{r^2}',
              plot: Object.assign(base('$F$'), {
                shades:[{ f:inv2, from:r1, to:r2, color:'pos', label:'area $=E_{p1}-E_{p2}$', labelAt:[2.75,1.35] }],
                vlines:[{x:r1,label:'$r_1$',to:inv2(r1)},{x:r2,label:'$r_2$',to:inv2(r2)}],
                curves:[ pos(inv2,'$+Q$ (repel)'), neg(inv2,'$-Q$ (attract)') ] }) },
            { title:'$E$ against $r$', src:'booklet', tex:'E=\\frac{1}{4\\pi\\varepsilon_0}\\frac{Q}{r^2}=\\frac{F}{q}',
              plot: Object.assign(base('$E$'), {
                shades:[{ f:inv2, from:r1, to:r2, color:'pos', label:'area $=V_1-V_2$', labelAt:[2.75,1.35] }],
                vlines:[{x:r1,label:'$r_1$',to:inv2(r1)},{x:r2,label:'$r_2$',to:inv2(r2)}],
                curves:[ pos(inv2,'$+Q$'), neg(inv2,'$-Q$') ] }) } ],
          [ { title:'$E_p$ against $r$', src:'booklet', tex:'E_p=\\frac{1}{4\\pi\\varepsilon_0}\\frac{Q_1Q_2}{r}',
              plot: Object.assign(base('$E_p$'), {
                tangents:[{ f:inv1, at:1.2, len:1.5, label:'gradient $=-F$', labelAt:[2.35,1.45] }],
                curves:[ pos(inv1,'$+Q$'), neg(inv1,'$-Q$') ] }) },
            { title:'$V$ against $r$', src:'booklet', tex:'V=\\frac{1}{4\\pi\\varepsilon_0}\\frac{Q}{r}=\\frac{E_p}{q}',
              plot: Object.assign(base('$V$'), {
                tangents:[{ f:inv1, at:1.2, len:1.5, label:'gradient $=-E$', labelAt:[2.35,1.45] }],
                curves:[ pos(inv1,'$+Q$'), neg(inv1,'$-Q$') ] }) } ]
        ],
        note:'<strong>Signs.</strong> Area under $E$–$r$ from $r_1$ to $r_2$ is $V_1 - V_2$, the <em>drop</em> in potential going outwards — so in symbols $\\Delta V = -(\\text{area})$, which is the same statement as $E = -\\frac{\\Delta V}{\\Delta r}$. Likewise the area under $F$–$r$ is the work done <em>by the field</em>, $E_{p1}-E_{p2}$. Check it on the red curves: $V$ falls as $r$ increases, so its gradient is negative, and $E = -(\\text{negative}) $ is positive — pointing outwards, away from $+Q$. ✓'
      },
      { title:'Field lines and equipotentials: point charge', wide:false,
        plot:{ w:300, h:260, x:[-3,3], y:[-2.6,2.6], noAxes:true,
          params:[0.5,0.667,1.0,2.0].map(r=>({ fx:t=>r*Math.cos(t), fy:t=>r*Math.sin(t), t:[0,2*Math.PI], color:'soft', dash:true, width:1.3 })),
          segs: Array.from({length:8},(_,k)=>{const a=k*Math.PI/4+Math.PI/8; return {x1:0.42*Math.cos(a),y1:0.42*Math.sin(a),x2:2.4*Math.cos(a),y2:2.4*Math.sin(a),arrow:true,color:'pos',width:1.6};}),
          points:[{x:0,y:0,r:9,color:'pos'}],
          labels:[{x:0,y:0,html:'<b style="color:#fff">+</b>'},{x:1.55,y:2.35,html:'equipotential (dashed)',cls:'small'},{x:-1.9,y:-2.45,html:'field line (arrow)',cls:'small'}] },
        cap:'Field lines point <b>away</b> from $+Q$ (towards $-Q$). Equipotentials (drawn at equal steps of $V$) are spheres, closer together where the field is stronger, and always cross field lines at right angles.' },
      { title:'Uniform field between parallel plates',
        plot:{ w:300, h:260, x:[0,6], y:[0,5], noAxes:true,
          segs:[ {x1:0.8,y1:4.4,x2:5.2,y2:4.4,width:5,color:'pos'}, {x1:0.8,y1:0.6,x2:5.2,y2:0.6,width:5,color:'neg'},
            ...[1.3,2.2,3.1,4.0,4.8].map(x=>({x1:x,y1:4.2,x2:x,y2:0.85,arrow:true,color:'pos',width:1.6})),
            ...[1.6,2.5,3.4].map(y=>({x1:0.9,y1:y,x2:5.1,y2:y,dash:true,color:'soft',width:1.2})),
            {x1:5.6,y1:4.4,x2:5.6,y2:0.6,both:true,width:1.2} ],
          labels:[{x:0.45,y:4.4,html:'$+V$'},{x:0.45,y:0.6,html:'$0$'},{x:5.85,y:2.5,html:'$d$'},{x:3,y:4.8,html:'$E=\\dfrac{V}{d}$ everywhere between the plates',cls:'small'}] },
        cap:'Field lines are parallel and evenly spaced, so $E$ is the same everywhere (ignoring the edges). Equipotentials are parallel planes, evenly spaced. This is the <b>only</b> place $E=V/d$ holds.' },
    ],

    defs: [
      { term:'Coulomb’s law', ref:'2.6 (a)', def:'The electrostatic force between two small bodies is proportional to the product of their charges and inversely proportional to the square of their separation: $F=\\dfrac{Q_1Q_2}{4\\pi\\varepsilon_0 r^2}$.' },
      { term:'Electric field strength, $E$', ref:'2.6 (a)', def:'The force experienced per unit charge by a small positive charge placed in the field.', unit:'V m⁻¹ or N C⁻¹' },
      { term:'Electric potential, $V_E$', ref:'2.6 (a)', def:'The work done per unit charge in bringing a positive charge from infinity to that point.', unit:'V or J C⁻¹' },
      { term:'Field line (line of force)', ref:'2.6 (c)', def:'A line whose direction at each point gives the direction of the field there. For a positive point charge the lines are radially outward.' },
      { term:'Equipotential surface', ref:'2.6 (d)', def:'A surface joining points of equal potential. For a point charge these are spheres centred on the charge.' },
    ],
    defsHint:'From the Eduqas definitions list',

    extras: [
      { title:'How to use it', hint:'Common question types', html:`<div class="cards2">
        <div class="mini"><h3>Field at a point from two charges</h3><p>Work out each $E$ separately, draw them as arrows, then add them <b>as vectors</b> (watch directions — $E$ points away from $+$, towards $-$).</p></div>
        <div class="mini"><h3>Potential at a point from two charges</h3><p>Work out each $V$ with its sign and just <b>add the numbers</b>. No directions needed — that’s why potential is the easier one.</p></div>
        <div class="mini"><h3>Speed of a charge after moving</h3><p>Energy conservation: $q\\,\\Delta V = \\tfrac12 mv^2$ (if it starts at rest). Works in <b>any</b> field, uniform or not.</p></div>
        <div class="mini"><h3>Reading the graphs</h3><p>From a $V$–$r$ graph, draw a tangent: $E = -$gradient. From an $E$–$r$ graph, the area between two radii is the potential difference.</p></div>
      </div>` }
    ],
    examples:[
{ title:'Four charges on a square', marks:7, source:'In the style of Eduqas Component 2 (fields)',
        q:`<p>Four point charges sit at the corners of a square of side $0.30\\text{ m}$. Three are $+3.0\\text{ nC}$ (at A, B and C) and one, at D, is $-3.0\\text{ nC}$. P is the centre.</p><svg class="exfig" viewBox="0 0 230 170" width="230" role="img" aria-label="Square ABCD with charges at the corners and P at the centre"><rect x="50" y="25" width="120" height="120" fill="none" stroke="currentColor" stroke-width="1.5"/><line x1="50" y1="25" x2="170" y2="145" stroke="currentColor" stroke-dasharray="3 3" opacity=".5"/><line x1="170" y1="25" x2="50" y2="145" stroke="currentColor" stroke-dasharray="3 3" opacity=".5"/><g font-size="13" fill="currentColor"><circle cx="50" cy="25" r="5" fill="#c0392b"/><text x="0" y="18">A +3.0</text><circle cx="170" cy="25" r="5" fill="#c0392b"/><text x="176" y="18">B +3.0</text><circle cx="170" cy="145" r="5" fill="#c0392b"/><text x="178" y="158">C +3.0</text><circle cx="50" cy="145" r="5" fill="#2c6fbb"/><text x="6" y="158">D −3.0</text><circle cx="110" cy="85" r="3"/><text x="116" y="82">P</text><text x="92" y="20">0.30 m</text></g></svg>
        <ol type="a"><li>Calculate the electric field strength at P and state its direction. [4]</li>
        <li>Calculate the electric potential at P. [2]</li>
        <li>Calculate the work needed to bring a $+1.0\\text{ nC}$ charge from infinity to P. [1]</li></ol>`,
        a:`<p><b>Distance from each corner to the centre</b> = half the diagonal: $r = \\dfrac{0.30\\sqrt2}{2} = 0.212\\text{ m}$, so $r^2 = 0.045\\text{ m}^2$.</p>
        <p><b>(a)</b> Each charge on its own gives $E_1 = \\dfrac{Q}{4\\pi\\varepsilon_0 r^2} = \\dfrac{3.0\\times10^{-9}}{4\\pi(8.85\\times10^{-12})(0.045)} = 599\\text{ V m}^{-1}$.</p>
        <p>Pair them across the diagonals. The two $+3.0\\text{ nC}$ charges on diagonal AC push in <b>opposite</b> directions at the centre, so they cancel. On diagonal BD, the $+$ charge at B pushes away from B, towards D, and the $-$ charge (D) pulls towards D. Same direction, so they <b>add</b>:</p>
        <p>$E = 2 \\times 599 = 1.2\\times10^3\\text{ V m}^{-1}$, along the diagonal <b>towards D</b> (the negative charge).</p>
        <p><b>(b)</b> Potential is a scalar: add with signs. $V = \\dfrac{1}{4\\pi\\varepsilon_0 r}(3+3+3-3)\\times10^{-9} = \\dfrac{6.0\\times10^{-9}}{4\\pi(8.85\\times10^{-12})(0.212)} = 254\\text{ V} \\approx 250\\text{ V}$.</p>
        <p><b>(c)</b> $W = qV = (1.0\\times10^{-9})(254) = 2.5\\times10^{-7}\\text{ J}$.</p>`,
        tip:'Use symmetry first — it turns four vectors into one. For potential there are no directions at all: just add the four numbers with their signs. A common slip is using the side (0.30 m) instead of half the diagonal.' },
      { title:'Where is the field zero?', marks:5, source:'In the style of Eduqas Component 2',
        q:`<p>A $+4.0\\text{ μC}$ charge is at $x = 0$ and a $+1.0\\text{ μC}$ charge is at $x = 0.30\\text{ m}$.</p>
        <ol type="a"><li>Calculate the force between them. [2]</li>
        <li>Find the point between them where the resultant electric field is zero. [3]</li></ol>`,
        a:`<p><b>(a)</b> $F = \\dfrac{Q_1Q_2}{4\\pi\\varepsilon_0 r^2} = \\dfrac{(4.0\\times10^{-6})(1.0\\times10^{-6})}{4\\pi(8.85\\times10^{-12})(0.30)^2} = 0.40\\text{ N}$ (repulsive).</p>
        <p><b>(b)</b> At distance $x$ from the bigger charge, the two fields point in opposite directions, so they cancel when they are equal in size:</p>
        <p>$\\dfrac{4.0}{x^2} = \\dfrac{1.0}{(0.30-x)^2} \\;\\Rightarrow\\; \\dfrac{2}{x} = \\dfrac{1}{0.30-x} \\;\\Rightarrow\\; 0.60 - 2x = x \\;\\Rightarrow\\; x = 0.20\\text{ m}$.</p>
        <p>So $0.20\\text{ m}$ from the $4.0\\text{ μC}$ charge (closer to the smaller charge, as you’d expect).</p>`,
        tip:'Take square roots early — it avoids a quadratic. Sense-check: the null point must be nearer the smaller charge.' },
      { title:'Electron between parallel plates', marks:5, source:'In the style of Eduqas Component 2',
        q:`<p>Two parallel plates $5.0\\text{ cm}$ apart have a p.d. of $1500\\text{ V}$ between them. An electron is released from rest at the negative plate.</p>
        <ol type="a"><li>Calculate the electric field strength between the plates. [1]</li>
        <li>Calculate the force on the electron. [1]</li>
        <li>Calculate its speed when it reaches the positive plate. [3]</li></ol>`,
        a:`<p><b>(a)</b> $E = \\dfrac{V}{d} = \\dfrac{1500}{0.050} = 3.0\\times10^{4}\\text{ V m}^{-1}$.</p>
        <p><b>(b)</b> $F = Ee = (3.0\\times10^4)(1.60\\times10^{-19}) = 4.8\\times10^{-15}\\text{ N}$.</p>
        <p><b>(c)</b> Energy gained = $eV$, all turned into kinetic energy: $\\tfrac12 mv^2 = eV$</p>
        <p>$v = \\sqrt{\\dfrac{2eV}{m}} = \\sqrt{\\dfrac{2(1.60\\times10^{-19})(1500)}{9.11\\times10^{-31}}} = 2.3\\times10^7\\text{ m s}^{-1}$.</p>`,
        tip:'Energy ($eV = \\tfrac12mv^2$) is quicker than finding the acceleration and using suvat — and it works in non-uniform fields too.' },
      { title:'Alpha particle closest approach', marks:4, source:'In the style of Eduqas Component 2 (Rutherford scattering context)',
        q:`<p>An alpha particle with kinetic energy $5.0\\text{ MeV}$ travels head-on towards a gold nucleus ($Z = 79$). Calculate its distance of closest approach. You may treat the nucleus as a point charge that does not move.</p>`,
        a:`<p>At closest approach it stops for an instant, so all its kinetic energy has become electric potential energy:</p>
        <p>$E_k = \\dfrac{Q_1Q_2}{4\\pi\\varepsilon_0 r}$ with $Q_1 = 2e$, $Q_2 = 79e$, $E_k = 5.0\\times10^6 \\times 1.60\\times10^{-19} = 8.0\\times10^{-13}\\text{ J}$.</p>
        <p>$r = \\dfrac{(2)(79)(1.60\\times10^{-19})^2}{4\\pi(8.85\\times10^{-12})(8.0\\times10^{-13})} = 4.5\\times10^{-14}\\text{ m}$.</p>`,
        tip:'Convert MeV to joules (× 1.60 × 10⁻¹³). This gives an upper limit for the radius of the nucleus.' }
    ], // end examples
  });
})();
