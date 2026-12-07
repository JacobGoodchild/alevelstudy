/* Physics · Component 2 · 2.6 Gravitational fields — mirrors the electric fields page */
(function(){
  // Radial components (outward = positive). Gravity is always attractive, so F and g point inwards: negative.
  const R = 0.8;                        // planet surface (field outside a sphere = point mass at centre)
  const F2 = r => -1/(r*r), F1 = r => -1/r;
  const X = [0, 5], Y = [-1.75, 0.55];
  const base = (yl) => ({ w:300, h:230, x:X, y:Y, xLabel:'$r$', xLabelUp:true, yLabel:yl, margin:{l:14,r:22,t:16,b:14},
    vlines:[{x:R, label:'$R$', labelY:0.2, from:-1.75, to:0.3},{x:1.3,label:'$r_1$',labelY:0.2,from:-1/1.69,to:0,solid:false},{x:2.3,label:'$r_2$',labelY:0.2,from:-1/5.29,to:0}] });
  const curve = (f,lbl) => ({ f, from:R, color:'neg', label:lbl, labelAt:3.3, labelY:f(3.3)-0.2 });
  const r1 = 1.3, r2 = 2.3;

  Atlas.register('physics/gravitational-fields', {
    intro: 'Exactly the same four-quantity grid as <a href="#/physics/electric-fields">electric fields</a>, with <b>mass instead of charge</b> and <b>$G$ instead of $\\frac{1}{4\\pi\\varepsilon_0}$</b>. The one big difference: gravity only ever attracts, so the potential and potential energy are <b>always negative</b> and every curve sits below the axis.',

    big: {
      cols: 3, rowGap: 40,
      nodes: [
        { id:'src', col:2, row:1, cls:'core', t:'Point mass $M$', x:'(or a sphere — acts as if all its mass is at the centre)' },
        { id:'F',  col:1, row:2, t:'Force $F$', x:'vector · on $m$ · always attractive' },
        { id:'Ep', col:3, row:2, t:'Potential energy $E_p$', x:'scalar · always negative' },
        { id:'g',  col:1, row:3, cls:'soft', t:'Field strength $g$', x:'vector · force per unit mass' },
        { id:'V',  col:3, row:3, cls:'soft', t:'Potential $V_g$', x:'scalar · always negative' },
        { id:'lines', col:1, row:4, t:'Field lines', x:'point inwards, towards the mass' },
        { id:'equi',  col:3, row:4, t:'Equipotentials', x:'spheres; cross field lines at 90°' },
        { id:'near', col:2, row:4, cls:'dashed', t:'Near the surface', x:'$g$ ≈ constant: $\\Delta E_p = mg\\Delta h$ (only here)' },
        { id:'many', col:1, row:5, colSpan:3, cls:'dashed', t:'Several masses', x:'add the $g$s as <b>vectors</b> · add the $V$s as <b>numbers</b> (all negative)' },
      ],
      links: [
        { from:'src', to:'F', label:'$1/r^2$' },
        { from:'src', to:'Ep', label:'$1/r$' },
        { from:'F', to:'Ep', label:'area ⇄ −gradient', arrow:'both' },
        { from:'F', to:'g', label:'$\\div m$', strong:true },
        { from:'Ep', to:'V', label:'$\\div m$', strong:true },
        { from:'g', to:'V', label:'area ⇄ −gradient', arrow:'both' },
        { from:'g', to:'lines', label:'drawn as' },
        { from:'V', to:'equi', label:'drawn as' },
      ],
      note: '<strong>Same grid as electric fields.</strong> Swap $\\frac{1}{4\\pi\\varepsilon_0} \\to G$ and charge $\\to$ mass, and put a minus sign on the two energy-type formulas. Moving down the grid now means dividing by the test <b>mass</b> $m$.'
    },

    formulas: {
      cols: 3,
      groups: [
        { id:'g1', col:1, row:1, title:'Force between two masses', items:[
          { id:'newt', tex:'F=G\\frac{M_1M_2}{r^2}', label:'Newton’s law of gravitation. Gives the <b>size</b>; always attractive.', src:'booklet' } ]},
        { id:'g3', col:3, row:1, title:'Energy of the pair', items:[
          { id:'Ep', tex:'E_p=-\\frac{GM_1M_2}{r}', label:'zero at infinity, negative everywhere else', src:'booklet' } ]},
        { id:'g2', col:2, row:1, title:'Force ⇄ energy', items:[
          { id:'FEp', tex:'F=-\\frac{\\Delta E_p}{\\Delta r}', label:'radial component (outward +). $E_p$ rises with $r$, so $F$ comes out negative: inwards.', src:'derived' } ]},
        { id:'g4', col:1, row:2, title:'Field strength (per unit mass)', items:[
          { id:'gdef', tex:'g=\\frac{F}{m}', label:'definition: force per unit mass', src:'memorise' },
          { id:'gpm', tex:'g=\\frac{GM}{r^2}', label:'size, for a point mass / outside a sphere', src:'booklet' } ]},
        { id:'g6', col:3, row:2, title:'Potential (per unit mass)', items:[
          { id:'Vdef', tex:'V_g=\\frac{E_p}{m}', label:'potential energy per unit mass', src:'memorise' },
          { id:'Vpm', tex:'V_g=-\\frac{GM}{r}', label:'for a point mass — note the minus sign', src:'booklet' } ]},
        { id:'g5', col:2, row:2, title:'Field ⇄ potential', items:[
          { id:'gV', tex:'g=-\\frac{\\Delta V_g}{\\Delta r}', label:'$g$ = − gradient of the $V_g$–$r$ graph', src:'memorise' } ]},
        { id:'g7', col:1, row:3, title:'Near a surface (uniform $g$ only)', items:[
          { id:'mgh', tex:'\\Delta E_p=mg\\,\\Delta h', label:'<b>Only</b> when $\\Delta h$ is small enough that $g$ barely changes', src:'booklet', only:true } ]},
        { id:'g8', col:3, row:3, title:'Moving a mass', items:[
          { id:'W', tex:'W=m\\,\\Delta V_g', label:'work done (= change in $E_p$) moving $m$ in <b>any</b> gravitational field', src:'booklet' } ]},
        { id:'g9', col:2, row:3, title:'Constant', items:[
          { id:'G', tex:'G=6.67\\times10^{-11}\\ \\text{N m}^2\\,\\text{kg}^{-2}', label:'in the data booklet', src:'booklet', display:false } ]},
      ],
      links: [
        { from:'newt', to:'gdef', label:'$\\div m$', strong:true },
        { from:'Ep', to:'Vdef', label:'$\\div m$', strong:true },
        { from:'Ep', to:'FEp', label:'gradient' },
        { from:'FEp', to:'newt', label:'gives' },
        { from:'Vpm', to:'gV', label:'gradient' },
        { from:'gV', to:'gpm', label:'gives' },
        { from:'gpm', to:'mgh', label:'small $\\Delta h$', dash:true },
        { from:'Vpm', to:'W', label:'$\\times m$' },
      ],
      note:'Compare with electric fields: the <b>force-type</b> formulas ($F$, $g$) are given as sizes, with no sign. The <b>energy-type</b> formulas ($E_p$, $V_g$) carry a minus sign, because you have to do work to pull masses <em>apart</em> to infinity, where the energy is zero.'
    },

    graphs: [
      { kind:'grid',
        title:'The four linked graphs (outside a planet of radius $R$)',
        lede:'Drawn as <b>radial components</b> (outwards counts as positive). Gravity pulls inwards, so all four curves are below the axis. They start at the surface $r = R$: outside a sphere, it behaves like a point mass at its centre.',
        colHeads:[ {t:'Force on a mass', s:'involves both masses'}, {t:'Per unit mass', s:'÷ the test mass m'} ],
        rowHeads:[ {t:'Vectors', s:'have direction'}, {t:'Scalars', s:'just a size'} ],
        across:['$\\div m$','$\\div m$'],
        down:[
          '<span><b>↓ area</b> between $F$–$r$ and the axis<br>= change in $E_p$</span><span><b>↑ −gradient</b> of $E_p$–$r$<br>= $F$</span>',
          '<span><b>↓ area</b> between $g$–$r$ and the axis<br>= change in $V_g$</span><span><b>↑ −gradient</b> of $V_g$–$r$<br>= $g$</span>'
        ],
        cells:[
          [ { title:'$F$ against $r$', src:'booklet', tex:'|F|=G\\frac{M_1M_2}{r^2}',
              plot: Object.assign(base('$F$'), {
                shades:[{ f:F2, from:r1, to:r2, color:'neg', label:'area = rise in $E_p$', labelAt:[2.6,-0.95] }],
                curves:[ curve(F2,'attract') ] }) },
            { title:'$g$ against $r$', src:'booklet', tex:'|g|=\\frac{GM}{r^2}=\\frac{|F|}{m}',
              plot: Object.assign(base('$g$'), {
                shades:[{ f:F2, from:r1, to:r2, color:'neg', label:'area = rise in $V_g$', labelAt:[2.6,-0.95] }],
                curves:[ curve(F2,'') ] }) } ],
          [ { title:'$E_p$ against $r$', src:'booklet', tex:'E_p=-\\frac{GM_1M_2}{r}',
              plot: Object.assign(base('$E_p$'), {
                tangents:[{ f:F1, at:1.6, len:1.6, color:'ink', label:'gradient $=-F$', labelAt:[3.1,-0.2] }],
                curves:[ curve(F1,'') ] }) },
            { title:'$V_g$ against $r$', src:'booklet', tex:'V_g=-\\frac{GM}{r}',
              plot: Object.assign(base('$V_g$'), {
                tangents:[{ f:F1, at:1.6, len:1.6, color:'ink', label:'gradient $=-g$', labelAt:[3.1,-0.2] }],
                curves:[ curve(F1,'') ] }) } ]
        ],
        note:'<strong>Signs, checked.</strong> $V_g = -GM/r$ <em>rises</em> towards zero as $r$ increases, so its gradient is <b>positive</b> ($+GM/r^2$). Then $g = -\\text{gradient} = -GM/r^2$: negative, i.e. pointing inwards. ✓ The booklet’s $g = GM/r^2$ is just the size. The area between the $g$–$r$ curve and the axis from $r_1$ to $r_2$ equals how much $V_g$ rises — the energy per kg needed to lift a mass from $r_1$ to $r_2$.'
      },
      { kind:'html', html:`<h3 style="margin:0 0 8px">Electric vs gravitational: side by side</h3><div class="tablewrap"><table class="t">
        <tr><th></th><th>Electric (point charge)</th><th>Gravitational (point mass)</th></tr>
        <tr><td>Force</td><td>$F=\\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{Q_1Q_2}{r^2}$</td><td>$F=G\\dfrac{M_1M_2}{r^2}$</td></tr>
        <tr><td>Field strength</td><td>$E=\\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{Q}{r^2}$ (force per unit <b>positive charge</b>)</td><td>$g=\\dfrac{GM}{r^2}$ (force per unit <b>mass</b>)</td></tr>
        <tr><td>Potential energy</td><td>$E_p=\\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{Q_1Q_2}{r}$ (+ or −)</td><td>$E_p=-\\dfrac{GM_1M_2}{r}$ (always −)</td></tr>
        <tr><td>Potential</td><td>$V=\\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{Q}{r}$ (+ or −)</td><td>$V_g=-\\dfrac{GM}{r}$ (always −)</td></tr>
        <tr><td>Force can be</td><td>attractive <b>or</b> repulsive</td><td>attractive <b>only</b></td></tr>
        <tr><td>Field from potential</td><td>$E=-$ slope of $V$–$r$</td><td>$g=-$ slope of $V_g$–$r$</td></tr>
        <tr><td>Work moving through a p.d.</td><td>$W=q\\Delta V_E$</td><td>$W=m\\Delta V_g$</td></tr>
        <tr><td>Special uniform case</td><td>between plates: $E=V/d$</td><td>near the surface: $\\Delta E_p=mg\\Delta h$</td></tr>
        <tr><td>Constant</td><td>$\\frac{1}{4\\pi\\varepsilon_0}\\approx9.0\\times10^9\\ \\text{F}^{-1}\\text{m}$</td><td>$G=6.67\\times10^{-11}\\ \\text{N m}^2\\text{kg}^{-2}$</td></tr>
      </table></div>` },
      { title:'Field lines and equipotentials around a planet',
        plot:{ w:300, h:260, x:[-3,3], y:[-2.6,2.6], noAxes:true,
          params:[1.0,1.333,2.0].map(r=>({ fx:t=>r*Math.cos(t), fy:t=>r*Math.sin(t), t:[0,2*Math.PI], color:'soft', dash:true, width:1.3 }))
            .concat([{ fx:t=>0.75*Math.cos(t), fy:t=>0.75*Math.sin(t), t:[0,2*Math.PI], color:'neg', fill:'neg', fillOpacity:0.25, width:1.5 }]),
          segs: Array.from({length:8},(_,k)=>{const a=k*Math.PI/4+Math.PI/8; return {x2:0.85*Math.cos(a),y2:0.85*Math.sin(a),x1:2.45*Math.cos(a),y1:2.45*Math.sin(a),arrow:true,color:'neg',width:1.6};}),
          labels:[{x:0,y:0,html:'$M$'},{x:1.55,y:2.35,html:'equipotential (dashed)',cls:'small'},{x:-1.9,y:-2.45,html:'field line (arrow, inwards)',cls:'small'}] },
        cap:'Field lines point <b>inwards</b> — towards the mass. Equipotentials are spheres. Drawn at equal steps of potential, they get further apart as you go out because the field weakens ($V \\propto -1/r$).' },
    ],

    defs: [
      { term:'Newton’s law of gravitation', ref:'2.6 (a)', def:'The gravitational force between two particles is proportional to the product of their masses and inversely proportional to the square of their separation: $F=\\dfrac{Gm_1m_2}{r^2}$.' },
      { term:'Gravitational field strength, $g$', ref:'2.6 (a)', def:'The force experienced per unit mass by a mass placed in the field.', unit:'m s⁻² or N kg⁻¹' },
      { term:'Gravitational potential, $V_g$', ref:'2.6 (a)', def:'The work done per unit mass in bringing a mass from infinity to that point.', unit:'J kg⁻¹' },
      { term:'Equipotential surface', ref:'2.6 (d)', def:'A surface joining points of equal potential — spheres around a point mass.' },
    ],
    defsHint:'From the Eduqas definitions list',

    extras: [
      { title:'How to use it', hint:'Common question types', html:`<div class="cards2">
        <div class="mini"><h3>Where is the field zero?</h3><p>Between two masses (e.g. Earth and Moon) the two $g$s point opposite ways. Set $\\dfrac{GM_1}{x^2}=\\dfrac{GM_2}{(d-x)^2}$ and solve for $x$.</p></div>
        <div class="mini"><h3>Potential from several masses</h3><p>Add the $V_g$ values as numbers. They’re all negative, so the total is negative too. No zero-potential point exists between two masses (unlike $g$).</p></div>
        <div class="mini"><h3>Energy to move a satellite</h3><p>Use $W=m\\Delta V_g$ with $V_g=-GM/r$ at each radius. Use $mg\\Delta h$ only for small heights near the surface.</p></div>
        <div class="mini"><h3>Why sphere = point</h3><p>Outside a spherical body, the field is the same as if all the mass were at its centre — so use $r$ measured from the <b>centre</b>, not the surface.</p></div>
      </div>` }
    ],
    examples:[
{ title:'Launching from the Moon', marks:7, source:'In the style of Eduqas Component 2 (the 2023 paper used a Mars sample-return rocket)',
        q:`<p>A small rocket is launched vertically from the surface of the Moon to meet a spacecraft orbiting $100\\text{ km}$ above the surface. Mass of Moon $= 7.35\\times10^{22}\\text{ kg}$; radius of Moon $= 1.74\\times10^{6}\\text{ m}$. There is no atmosphere.</p>
        <ol type="a"><li>Calculate the minimum launch speed needed to reach a height of $100\\text{ km}$. [4]</li>
        <li>Show that the speed of the orbiting spacecraft is about $1.6\\text{ km s}^{-1}$. [2]</li>
        <li>A student says the rocket would need about $2.4\\text{ km s}^{-1}$ to reach the spacecraft. Explain why the student is wrong, and what the $2.4\\text{ km s}^{-1}$ is. [2]</li></ol>`,
        a:`<p><b>(a)</b> Energy: the kinetic energy lost equals the gain in potential energy. Per kilogram:</p>
        <p>$\\tfrac12 v^2 = GM\\left(\\dfrac1R - \\dfrac1{R+h}\\right) = (6.67\\times10^{-11})(7.35\\times10^{22})\\left(\\dfrac1{1.74\\times10^6} - \\dfrac1{1.84\\times10^6}\\right)$</p>
        <p>$\\tfrac12 v^2 = 1.53\\times10^5\\text{ J kg}^{-1} \\Rightarrow v = 5.5\\times10^2\\text{ m s}^{-1}$.</p>
        <p><b>(b)</b> Gravity provides the centripetal force: $\\dfrac{GMm}{r^2} = \\dfrac{mv^2}{r}$, so $v = \\sqrt{\\dfrac{GM}{r}} = \\sqrt{\\dfrac{(6.67\\times10^{-11})(7.35\\times10^{22})}{1.84\\times10^6}} = 1.63\\times10^3\\text{ m s}^{-1}$ ✓</p>
        <p><b>(c)</b> $2.4\\text{ km s}^{-1}$ is the <b>escape velocity</b>, $\\sqrt{2GM/R}$ — enough to reach infinity. To climb only $100\\text{ km}$ needs far less ($0.55\\text{ km s}^{-1}$), although the rocket then needs a sideways push to reach orbital speed.</p>`,
        tip:'Never use $mgh$ over big heights — $g$ changes. Use the change in $-GM/r$. And keep the radius of the orbit ($R + h$) separate from the height ($h$).' },
      { title:'Where gravity cancels', marks:3, source:'In the style of Eduqas Component 2',
        q:`<p>The Earth (mass $5.97\\times10^{24}\\text{ kg}$) and the Moon (mass $7.35\\times10^{22}\\text{ kg}$) are $3.84\\times10^{8}\\text{ m}$ apart. Find how far from the centre of the Earth the resultant gravitational field strength is zero.</p>`,
        a:`<p>At distance $x$ from the Earth the two fields are equal and opposite: $\\dfrac{GM_E}{x^2} = \\dfrac{GM_M}{(d-x)^2}$.</p>
        <p>Square-root both sides: $\\dfrac{d-x}{x} = \\sqrt{\\dfrac{M_M}{M_E}}$, or $\\dfrac{x}{d-x} = \\sqrt{\\dfrac{5.97\\times10^{24}}{7.35\\times10^{22}}} = 9.01$.</p>
        <p>$x = \\dfrac{9.01}{10.01}d = 0.900 \\times 3.84\\times10^8 = 3.46\\times10^{8}\\text{ m}$.</p>`,
        tip:'The potential is <b>not</b> zero here — gravitational potentials are all negative and simply add. Zero field means a maximum on the combined potential curve (zero gradient).' },
      { title:'Comparing gravitational and electric fields', marks:6, source:'QER style — Eduqas set this as a 6-mark extended response (2024)',
        q:`<p>Describe the similarities and differences between gravitational fields and electric fields. Consider the force between particles, the field strength, and the potential.</p>`,
        a:`<p>A full answer covers all three areas, with both similarities and differences.</p><div class="tablewrap"><table class="t">
        <tr><th></th><th>Similar</th><th>Different</th></tr>
        <tr><td>Force</td><td>Both inverse-square laws: $F \\propto \\dfrac{1}{r^2}$ for point masses/charges. Both act at a distance, along the line joining the centres.</td><td>Gravity is <b>always attractive</b>; electric forces attract <b>or repel</b>. Gravity is far weaker ($G$ is tiny compared with $1/4\\pi\\varepsilon_0$).</td></tr>
        <tr><td>Field strength</td><td>Force per unit (mass/charge); a vector; radial field $\\propto 1/r^2$; field lines radial for a point source.</td><td>$g$ points <b>towards</b> every mass; $E$ points away from $+$ and towards $-$.</td></tr>
        <tr><td>Potential</td><td>Work done per unit (mass/charge) bringing it from infinity; a scalar; $\\propto 1/r$; zero at infinity; field $= -$gradient of potential.</td><td>Gravitational potential is <b>always negative</b>; electric potential is positive near $+Q$ and negative near $-Q$.</td></tr></table></div>`,
        tip:'QER marks go for a balanced, organised answer: hit all three bullet areas with at least one similarity and one difference each, using the right words (vector, scalar, inverse square).' }
    ], // end examples
  });
})();
