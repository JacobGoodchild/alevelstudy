/* Further Maths · Y420 Core Pure · Complex numbers (a) */
(function(){
  // Argand diagram with equal scales on both axes.
  function argand(x0, x1, y0, extra){
    const w=320, h=290, m={l:20,r:28,t:20,b:20};
    const y1 = y0 + (x1-x0)*(h-m.t-m.b)/(w-m.l-m.r);
    return Object.assign({ w, h, x:[x0,x1], y:[y0,y1], margin:m, xLabel:'$\\text{Re}$', yLabel:'$\\text{Im}$', origin:'$O$' }, extra||{});
  }
  const arc = (r, a, b, color) => ({ fx:t=>r*Math.cos(t), fy:t=>r*Math.sin(t), t:[a,b], color:color||'ink', width:1.3 });
  const arcAt = (cx, cy, r, a, b, color) => ({ fx:t=>cx+r*Math.cos(t), fy:t=>cy+r*Math.sin(t), t:[a,b], color:color||'ink', width:1.3 });
  const P = Math.PI;

  Atlas.register('further-maths/complex-basics', {
    intro:'A complex number is a <b>point on a plane</b> (the Argand diagram). You can name that point two ways: by going <b>across and up</b> ($x + y\\text{i}$), or by a <b>distance and an angle</b> ($r$, $\\theta$). Pick the form that suits the job: across-and-up for adding, distance-and-angle for multiplying. Loci are just “distance from a point” and “angle from a point” written in complex language.',

    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'z', col:2, row:1, cls:'core', t:'A complex number $z$', x:'a point on the Argand diagram' },
        { id:'cart', col:1, row:2, cls:'soft', t:'Cartesian $x + y\\text{i}$', x:'across $x$ = Re, up $y$ = Im' },
        { id:'polar', col:3, row:2, cls:'soft', t:'Mod–arg $r(\\cos\\theta + \\text{i}\\sin\\theta)$', x:'distance $r=|z|$, angle $\\theta=\\arg z$' },
        { id:'add', col:1, row:3, t:'Add & subtract', x:'add parts like vectors · parallelogram' },
        { id:'conj', col:2, row:3, t:'Conjugate $z^*$', x:'reflect in the real axis · $zz^*=|z|^2$ · used to divide' },
        { id:'mult', col:3, row:3, t:'Multiply & divide', x:'multiply moduli, <b>add</b> arguments' },
        { id:'poly', col:1, row:4, t:'Polynomial equations', x:'real coefficients ⇒ complex roots in conjugate pairs' },
        { id:'loci', col:3, row:4, t:'Loci', x:'$|z-a|$ = distance from $a$ · $\\arg(z-a)$ = angle from $a$' },
      ],
      links:[
        { from:'z', to:'cart', label:'name it by' }, { from:'z', to:'polar', label:'name it by' },
        { from:'cart', to:'polar', label:'$r=\\sqrt{x^2+y^2}$ ⇄ $x=r\\cos\\theta$', arrow:'both', strong:true },
        { from:'cart', to:'add', label:'best for' }, { from:'polar', to:'mult', label:'best for' },
        { from:'cart', to:'conj', label:'$y\\to -y$' },
        { from:'conj', to:'poly', label:'pairs' },
        { from:'polar', to:'loci', label:'distance & angle' },
      ],
      note:'<strong>One idea for loci:</strong> $z - a$ is the arrow <em>from $a$ to $z$</em>. So $|z-a|$ is the distance from $a$, and $\\arg(z-a)$ is the direction from $a$. Every locus on this page follows from that.'
    },

    formulas:{ cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'The basics', items:[
          { id:'i2', tex:'\\text{i}^2=-1', label:'', src:'memorise' },
          { id:'zc', tex:'z=x+y\\text{i},\\quad z^*=x-y\\text{i}', label:'Re$(z)=x$, Im$(z)=y$. $z=0$ only if both parts are 0.', src:'memorise' },
          { id:'zz', tex:'zz^*=x^2+y^2=|z|^2', label:'always real — that’s why the conjugate is used to divide', src:'memorise' } ]},
        { id:'g2', col:2, row:1, title:'Switching forms', items:[
          { id:'mod', tex:'|z|=r=\\sqrt{x^2+y^2}', label:'modulus = distance from $O$', src:'memorise' },
          { id:'arg', tex:'\\tan\\theta=\\frac{y}{x},\\ \\ -\\pi<\\arg z\\le\\pi', label:'<b>draw a sketch</b> to get the right quadrant', src:'memorise' },
          { id:'back', tex:'x=r\\cos\\theta,\\ \\ y=r\\sin\\theta', label:'so $z=r(\\cos\\theta+\\text{i}\\sin\\theta)$', src:'memorise' } ]},
        { id:'g3', col:3, row:1, title:'Multiply and divide (mod–arg)', items:[
          { id:'mul', tex:'z_1z_2=r_1r_2[\\cos(\\theta_1+\\theta_2)+\\text{i}\\sin(\\theta_1+\\theta_2)]', label:'$|z_1z_2|=|z_1||z_2|$, $\\arg(z_1z_2)=\\arg z_1+\\arg z_2$', src:'memorise' },
          { id:'div', tex:'\\frac{z_1}{z_2}=\\frac{r_1}{r_2}[\\cos(\\theta_1-\\theta_2)+\\text{i}\\sin(\\theta_1-\\theta_2)]', label:'divide moduli, subtract arguments', src:'memorise' } ]},
        { id:'g4', col:1, row:2, title:'Divide (Cartesian)', items:[
          { id:'cdiv', tex:'\\frac{a+b\\text{i}}{c+d\\text{i}}=\\frac{(a+b\\text{i})(c-d\\text{i})}{c^2+d^2}', label:'multiply top and bottom by the conjugate of the bottom', src:'memorise' } ]},
        { id:'g5', col:2, row:2, title:'Polynomials with real coefficients', items:[
          { id:'quad', tex:'z=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}', label:'if $b^2-4ac\\lt 0$: $\\sqrt{-k}=\\text{i}\\sqrt{k}$, giving a conjugate pair', src:'memorise' },
          { id:'pair', tex:'z=\\alpha \\text{ root}\\ \\Rightarrow\\ z=\\alpha^* \\text{ root}', label:'so $(z-\\alpha)(z-\\alpha^*)=z^2-2\\,\\text{Re}(\\alpha)z+|\\alpha|^2$ is a real quadratic factor', src:'derived' } ]},
        { id:'g6', col:3, row:2, title:'Loci', items:[
          { id:'circ', tex:'|z-a|=r', label:'circle, centre $a$, radius $r$', src:'memorise' },
          { id:'half', tex:'\\arg(z-a)=\\theta', label:'half-line from $a$ at angle $\\theta$ (point $a$ itself not included)', src:'memorise' },
          { id:'bis', tex:'|z-a|=|z-b|', label:'perpendicular bisector of $a$ and $b$', src:'memorise' } ]},
      ],
      links:[
        { from:'zc', to:'mod', label:'Pythagoras' },
        { from:'back', to:'mul', label:'multiply' },
        { from:'zz', to:'cdiv', label:'divide' },
        { from:'zc', to:'pair', label:'conjugate', bend:-30 },
      ],
      note:'None of these is in the formula booklet — learn them all. They’re short, and most follow from drawing the Argand diagram.'
    },

    graphs:[
      { title:'One point, two descriptions',
        plot: argand(-1, 4.3, -2.6, {
          segs:[ {x1:0,y1:0,x2:3,y2:2,color:'acc',width:2,label:'$r=|z|$',cls:'box'}, {x1:3,y1:0,x2:3,y2:2,dash:true,color:'soft'}, {x1:3,y1:0,x2:3,y2:-2,dash:true,color:'soft'} ],
          params:[ arc(0.8, 0, Math.atan2(2,3)) ],
          points:[ {x:3,y:2,color:'pos',label:'$z=3+2\\text{i}$',dx:0.15,dy:0.25}, {x:3,y:-2,color:'neg',label:'$z^*=3-2\\text{i}$',dx:0.15,dy:-0.25} ],
          labels:[ {x:1.05,y:0.25,html:'$\\theta$'}, {x:3.25,y:1,html:'$y$',cls:'small'}, {x:1.5,y:-0.25,html:'$x$',cls:'small'} ] }),
        cap:'The conjugate $z^*$ is the reflection in the real axis: same modulus, argument $-\\theta$.' },
      { title:'Adding: it’s vector addition',
        plot: argand(-0.6, 4.4, -0.8, {
          segs:[ {x1:0,y1:0,x2:1,y2:2,color:'pos',arrow:true,width:1.8}, {x1:0,y1:0,x2:2.5,y2:0.5,color:'neg',arrow:true,width:1.8},
                 {x1:1,y1:2,x2:3.5,y2:2.5,dash:true,color:'neg'}, {x1:2.5,y1:0.5,x2:3.5,y2:2.5,dash:true,color:'pos'},
                 {x1:0,y1:0,x2:3.5,y2:2.5,color:'acc',arrow:true,width:2} ],
          labels:[ {x:0.35,y:1.3,html:'$z_1$'}, {x:1.5,y:0.05,html:'$z_2$'}, {x:3.55,y:2.8,html:'$z_1+z_2$'} ] }),
        cap:'$z_1 + z_2$ is the diagonal of the parallelogram. $z_1 - z_2$ is the arrow from $z_2$ to $z_1$ — which is why $|z_1 - z_2|$ is the distance between them.' },
      { title:'Multiplying: multiply lengths, add angles',
        plot: argand(-1.6, 3.2, -0.6, {
          segs:[ {x1:0,y1:0,x2:2*Math.cos(P/6),y2:2*Math.sin(P/6),color:'pos',arrow:true,width:1.8},
                 {x1:0,y1:0,x2:1.5*Math.cos(P/4),y2:1.5*Math.sin(P/4),color:'neg',arrow:true,width:1.8},
                 {x1:0,y1:0,x2:3*Math.cos(5*P/12),y2:3*Math.sin(5*P/12),color:'acc',arrow:true,width:2} ],
          params:[ arc(0.55,0,P/6,'pos'), arc(0.9,0,P/4,'neg'), arc(1.3,0,5*P/12,'acc') ],
          labels:[ {x:2.05,y:0.75,html:'$z_1$: $r=2,\\ \\theta=\\tfrac{\\pi}{6}$',cls:'l small'}, {x:1.25,y:1.25,html:'$z_2$: $r=1.5,\\ \\theta=\\tfrac{\\pi}{4}$',cls:'l small'}, {x:0.85,y:2.95,html:'$z_1z_2$: $r=3,\\ \\theta=\\tfrac{5\\pi}{12}$',cls:'l small'} ] }),
        cap:'Multiplying by $z_2$ stretches by $|z_2|$ and turns by $\\arg z_2$. So multiplying by $\\text{i}$ (modulus 1, argument $\\frac{\\pi}{2}$) is a quarter-turn anticlockwise.' },
      { title:'Locus: circle $|z-a|=r$',
        plot: argand(-0.8, 4.2, -0.9, {
          params:[ { fx:t=>2+1.3*Math.cos(t), fy:t=>1+1.3*Math.sin(t), t:[0,2*P], color:'acc', fill:'acc', fillOpacity:0.1 } ],
          segs:[ {x1:2,y1:1,x2:2+1.3*Math.cos(0.7),y2:1+1.3*Math.sin(0.7),color:'soft',label:'$r$',cls:'small'} ],
          points:[ {x:2,y:1,label:'$a=2+\\text{i}$',dx:-0.1,dy:-0.3,cls:'small'} ] }),
        cap:'$|z-(2+\\text{i})|=1.3$: all points 1.3 from $2+\\text{i}$. $|z-a|\\lt r$ is the inside (boundary dashed if strict), $|z-a|\\ge r$ the outside. Watch the sign: $|z+1-\\text{i}| = |z-(-1+\\text{i})|$, centre $-1+\\text{i}$.' },
      { title:'Locus: half-line $\\arg(z-a)=\\theta$',
        plot: argand(-2, 3, -0.9, {
          segs:[ {x1:-1,y1:0,x2:-1+3.6*Math.cos(P/4),y2:3.6*Math.sin(P/4),color:'acc',width:2.2}, {x1:-1,y1:0,x2:0.5,y2:0,color:'soft',dash:true} ],
          params:[ arcAt(-1,0,0.55,0,P/4) ],
          points:[ {x:-1,y:0,hollow:true,color:'acc',label:'$a=-1$',dx:-0.1,dy:-0.32,cls:'small'} ],
          labels:[ {x:-0.25,y:0.25,html:'$\\tfrac{\\pi}{4}$',cls:'small'} ] }),
        cap:'$\\arg(z+1)=\\frac{\\pi}{4}$: start at $-1$, head off at $\\frac{\\pi}{4}$ to the positive real direction. It’s a <b>half</b>-line, and the start point is <b>not</b> included (its argument is undefined).' },
      { title:'Locus: perpendicular bisector $|z-a|=|z-b|$',
        plot: argand(-1.6, 3.2, -0.9, {
          curves:[ { f:x=>1+0.5*(x-0.5), color:'acc' } ],
          segs:[ {x1:1,y1:0,x2:0,y2:2,dash:true,color:'soft'} ],
          points:[ {x:1,y:0,label:'$a=1$',dx:0.15,dy:-0.3,cls:'small'}, {x:0,y:2,label:'$b=2\\text{i}$',dx:-0.55,dy:0.1,cls:'small'}, {x:0.5,y:1,r:2.5,color:'soft'} ] }),
        cap:'$|z-1|=|z-2\\text{i}|$: points the same distance from $1$ and from $2\\text{i}$ — the perpendicular bisector of the line joining them. $|z-a|\\lt|z-b|$ is the side nearer $a$.' },
    ],

    extras:[
      { title:'Methods worth knowing', html:`<div class="cards2">
        <div class="mini"><h3>Square root of a complex number</h3><p>Set $(a+b\\text{i})^2 = $ given number. Compare real parts and imaginary parts, then solve the two equations together.</p></div>
        <div class="mini"><h3>Cubic or quartic with real coefficients</h3><p>Given one complex root $\\alpha$, $\\alpha^*$ is also a root. Multiply out $(z-\\alpha)(z-\\alpha^*)$ to get a real quadratic factor, then divide or compare coefficients for the rest.</p></div>
        <div class="mini"><h3>Finding the argument</h3><p>Sketch the point first. $\\arctan\\frac{|y|}{|x|}$ gives the angle to the real axis; then adjust for the quadrant. Answers in $(-\\pi, \\pi]$, in radians.</p></div>
        <div class="mini"><h3>Regions</h3><p>Combine loci with inequalities. Say clearly which region you mean and whether its boundary is included (solid = included, dashed = not, is a fine convention).</p></div>
      </div>` }
    ],
    examples:[
{ title:'Division and modulus–argument form', marks:4, source:'In the style of OCR MEI Further Maths Y420 (2023 Q1)',
        q:`<p><b>In this question you must show detailed reasoning.</b> (a) Express $w = \\dfrac{3+4i}{1-2i}$ in the form $x + iy$. (b) Write $w$ in modulus–argument form.</p>`,
        a:`<p><b>(a)</b> Multiply by the conjugate: $\\dfrac{(3+4i)(1+2i)}{(1-2i)(1+2i)} = \\dfrac{3 + 6i + 4i - 8}{5} = \\dfrac{-5 + 10i}{5} = -1 + 2i$.</p>
        <p><b>(b)</b> $|w| = \\sqrt5$. $w$ is in the 2nd quadrant: $\\arg w = \\pi - \\arctan2 = 2.03$ rad. $w = \\sqrt5(\\cos2.03 + i\\sin2.03)$.</p>`,
        tip:'Sketch the point on an Argand diagram to get the quadrant right — the calculator’s $\\arctan$ alone gives the wrong angle here.' },
      { title:'Loci on an Argand diagram', marks:5, source:'In the style of OCR MEI Further Maths Y420 (2023 Q13)',
        q:`<p>Sketch and describe the loci (a) $|z - 2 - i| = 3$, (b) $|z - 2| = |z + 4i|$, (c) $\\arg(z - 1) = \\tfrac\\pi4$.</p>`,
        a:`<p><b>(a)</b> Circle, centre $2 + i$, radius 3.</p>
        <p><b>(b)</b> Points equidistant from $2$ and $-4i$: the <b>perpendicular bisector</b> of the line joining $(2, 0)$ and $(0, -4)$. Midpoint $(1, -2)$; gradient of join $= 2$, so bisector gradient $-\\tfrac12$: $y = -\\tfrac12x - \\tfrac32$.</p>
        <p><b>(c)</b> A <b>half-line</b> from $1$ (not including it) at $45^\\circ$ to the positive real axis.</p>`,
        tip:'$|z - a|$ = distance from $a$. Note $|z + 4i| = |z - (-4i)|$.' },
{ title:'A cubic with a complex root', marks:5, source:'In the style of OCR MEI Further Maths Y420',
        q:`<p>$1 + 2\\text{i}$ is a root of $z^3 - 4z^2 + 9z - 10 = 0$. Find the other roots.</p>`,
        a:`<p>The coefficients are real, so the complex conjugate $1 - 2\\text{i}$ is also a root.</p>
        <p>Quadratic factor: sum of roots $= 2$, product $= 1 + 4 = 5$, so $z^2 - 2z + 5$.</p>
        <p>$z^3 - 4z^2 + 9z - 10 = (z^2 - 2z + 5)(z - 2)$ (compare constant terms: $5 \\times (-2) = -10$ ✓).</p>
        <p>Roots: $1 + 2\\text{i}$, $1 - 2\\text{i}$, $2$.</p>`,
        tip:'Say why the conjugate is a root: "the polynomial has real coefficients". That reason is usually worth a mark.' },
{ title:'Square roots of a complex number', marks:5, source:'In the style of OCR MEI Further Maths Y420',
        q:`<p><b>In this question you must show detailed reasoning.</b> Find the two square roots of $5 + 12\\text{i}$, in the form $a + b\\text{i}$ where $a$ and $b$ are real.</p>`,
        a:`<p>Let $(a + b\\text{i})^2 = 5 + 12\\text{i}$. Then $a^2 - b^2 + 2ab\\,\\text{i} = 5 + 12\\text{i}$.</p>
        <p>Compare real and imaginary parts: $a^2 - b^2 = 5$ and $2ab = 12$, so $b = \\dfrac6a$.</p>
        <p>Substitute: $a^2 - \\dfrac{36}{a^2} = 5 \\Rightarrow a^4 - 5a^2 - 36 = 0 \\Rightarrow (a^2 - 9)(a^2 + 4) = 0$.</p>
        <p>$a$ is real, so $a^2 = 9$ and $a = \\pm3$, giving $b = \\pm2$ (same sign as $a$).</p>
        <p>The square roots are $3 + 2\\text{i}$ and $-3 - 2\\text{i}$.</p>`,
        tip:'Reject $a^2 = -4$ and say why: $a$ must be real. The two roots are always negatives of each other.' }
    ], // end examples
  });
})();
