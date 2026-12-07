/* Maths · Statistics · Probability */
(function(){
  const box = (x0,x1,y0, extra) => { const w=340,h=240,m={l:10,r:10,t:10,b:10}; const y1=y0+(x1-x0)*(h-m.t-m.b)/(w-m.l-m.r);
    return Object.assign({ w,h,x:[x0,x1],y:[y0,y1],margin:m,noAxes:true }, extra||{}); };
  const circ = (cx, cy, r, color) => ({ fx:t=>cx+r*Math.cos(t), fy:t=>cy+r*Math.sin(t), t:[0,2*Math.PI], color, width:2 });
  Atlas.register('maths/probability', {
    intro:'Probability measures how likely something is, from 0 to 1. Use <b>Venn diagrams</b> or <b>two-way tables</b> to organise events and <b>tree diagrams</b> for one thing after another. “Given that” means <b>conditional</b> probability: shrink the world to the event you know happened. Events are <b>independent</b> if knowing one tells you nothing about the other.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'basic', col:2, row:1, cls:'core', t:'Probability', x:'$0 \\le \\text{P}(A) \\le 1$ · $\\text{P}(A\') = 1 - \\text{P}(A)$' },
        { id:'venn', col:1, row:2, cls:'soft', t:'Venn diagrams & tables', x:'union $\\cup$ · intersection $\\cap$' },
        { id:'tree', col:3, row:2, cls:'soft', t:'Tree diagrams', x:'multiply along branches, add between' },
        { id:'cond', col:2, row:2, cls:'core', t:'Conditional', x:'$\\text{P}(A \\mid B)$: given $B$ has happened' },
        { id:'ind', col:1, row:3, t:'Independent', x:'$\\text{P}(A \\cap B) = \\text{P}(A)\\text{P}(B)$' },
        { id:'me', col:3, row:3, t:'Mutually exclusive', x:'can’t both happen: $\\text{P}(A \\cap B) = 0$' },
      ],
      links:[ { from:'basic', to:'venn', label:'' }, { from:'basic', to:'tree', label:'' }, { from:'venn', to:'cond', label:'' }, { from:'tree', to:'cond', label:'second branches are conditional', strong:true }, { from:'cond', to:'ind', label:'$\\text{P}(A\\mid B) = \\text{P}(A)$' }, { from:'venn', to:'me', label:'', bend:25 } ]
    },
    formulas:{ cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'Addition', items:[
          { id:'u', tex:'\\text{P}(A\\cup B)=\\text{P}(A)+\\text{P}(B)-\\text{P}(A\\cap B)', label:'', src:'booklet' } ]},
        { id:'g2', col:2, row:1, title:'Multiplication', items:[
          { id:'m', tex:'\\text{P}(A\\cap B)=\\text{P}(A)\\,\\text{P}(B\\mid A)=\\text{P}(B)\\,\\text{P}(A\\mid B)', label:'', src:'booklet' },
          { id:'c', tex:'\\text{P}(A\\mid B)=\\frac{\\text{P}(A\\cap B)}{\\text{P}(B)}', label:'', src:'booklet' } ]},
        { id:'g3', col:3, row:1, title:'Special cases', items:[
          { id:'i', tex:'\\text{independent: } \\text{P}(A\\cap B)=\\text{P}(A)\\,\\text{P}(B)', label:'test this to <b>show</b> independence', src:'memorise' },
          { id:'x', tex:'\\text{mutually exclusive: } \\text{P}(A\\cup B)=\\text{P}(A)+\\text{P}(B)', label:'the addition rule with $\\text{P}(A\\cap B) = 0$', src:'memorise' } ]},
      ],
      links:[ { from:'m', to:'c', label:'' }, { from:'m', to:'i', label:'' } ]
    },
    graphs:[
      { title:'Venn diagram (probabilities)', plot: box(0,10,0,{
          params:[ circ(3.8,3.4,2.4,'pos'), circ(6.2,3.4,2.4,'neg') ],
          segs:[ {x1:0.3,y1:0.3,x2:9.7,y2:0.3,color:'ink',width:1.2},{x1:9.7,y1:0.3,x2:9.7,y2:6.75,color:'ink',width:1.2},{x1:9.7,y1:6.75,x2:0.3,y2:6.75,color:'ink',width:1.2},{x1:0.3,y1:6.75,x2:0.3,y2:0.3,color:'ink',width:1.2} ],
          labels:[ {x:2.8,y:3.4,html:'0.3'},{x:5,y:3.4,html:'0.2'},{x:7.2,y:3.4,html:'0.25'},{x:8.9,y:1.0,html:'0.25'},{x:2.0,y:5.9,html:'$A$'},{x:8.0,y:5.9,html:'$B$'} ] }),
        cap:'$\\text{P}(A) = 0.5$, $\\text{P}(B) = 0.45$, $\\text{P}(A \\cap B) = 0.2$. $\\text{P}(A \\mid B) = 0.2/0.45 = 0.444$. Not independent, since $0.5 \\times 0.45 = 0.225 \\ne 0.2$.' },
      { kind:'html', html:`<div class="mini"><h3>Tree diagram: two draws without replacement (3 red, 2 blue)</h3><div class="tablewrap"><table class="t">
        <tr><th>1st</th><th>2nd (given 1st)</th><th>Outcome</th><th>Probability</th></tr>
        <tr><td>R $\\tfrac35$</td><td>R $\\tfrac24$</td><td>RR</td><td>$\\tfrac35\\times\\tfrac24 = \\tfrac{6}{20}$</td></tr>
        <tr><td></td><td>B $\\tfrac24$</td><td>RB</td><td>$\\tfrac{6}{20}$</td></tr>
        <tr><td>B $\\tfrac25$</td><td>R $\\tfrac34$</td><td>BR</td><td>$\\tfrac{6}{20}$</td></tr>
        <tr><td></td><td>B $\\tfrac14$</td><td>BB</td><td>$\\tfrac{2}{20}$</td></tr></table></div>
        <p class="note">P(one of each) $= \\tfrac{6}{20} + \\tfrac{6}{20} = \\tfrac35$. Second-branch probabilities change because the first ball isn’t replaced.</p></div>` }
    ],
    examples:[
{ title:'Independence and conditional probability', marks:4, source:'In the style of OCR MEI H640',
        q:`<p>$\\text{P}(A) = 0.4$, $\\text{P}(B) = 0.5$, $\\text{P}(A\\cup B) = 0.7$. (a) Find $\\text{P}(A\\cap B)$. (b) Are $A$ and $B$ independent? (c) Find $\\text{P}(A \\mid B)$.</p>`,
        a:`<p><b>(a)</b> $\\text{P}(A\\cap B) = 0.4 + 0.5 - 0.7 = 0.2$.</p>
        <p><b>(b)</b> $\\text{P}(A)\\text{P}(B) = 0.2 = \\text{P}(A\\cap B)$, so yes, independent.</p>
        <p><b>(c)</b> $\\text{P}(A\\mid B) = \\dfrac{0.2}{0.5} = 0.4$ (equal to $\\text{P}(A)$, as expected for independent events).</p>`,
        tip:'Always test independence with numbers: does $\\text{P}(A\\cap B) = \\text{P}(A)\\text{P}(B)$?' },
      { title:'Without replacement', marks:4, source:'In the style of OCR MEI H640',
        q:`<p>A bag has 5 red and 3 blue counters. Two are taken without replacement. Find the probability that (a) both are red, (b) they are different colours, (c) the second is red given that they are different colours.</p>`,
        a:`<p><b>(a)</b> $\\tfrac58\\times\\tfrac47 = \\tfrac{20}{56} = \\tfrac5{14}$.</p>
        <p><b>(b)</b> RB + BR $= \\tfrac58\\cdot\\tfrac37 + \\tfrac38\\cdot\\tfrac57 = \\tfrac{30}{56} = \\tfrac{15}{28}$.</p>
        <p><b>(c)</b> $\\text{P}(\\text{BR}) \\div \\text{P}(\\text{different}) = \\tfrac{15}{56}\\div\\tfrac{30}{56} = \\tfrac12$.</p>`,
        tip:'A tree diagram keeps the second-pick probabilities right.' },
{ title:'Venn diagram and the addition rule', marks:5, source:'In the style of OCR MEI H640 Paper 2',
        q:`<p>$\\text{P}(A) = 0.4$, $\\text{P}(B) = 0.35$ and $\\text{P}(A \\cup B) = 0.6$.</p>
        <p>(a) Find $\\text{P}(A \\cap B)$ and draw a Venn diagram. [2]</p>
        <p>(b) Determine whether $A$ and $B$ are independent. [2]</p>
        <p>(c) Find $\\text{P}(A \\mid B)$. [1]</p>`,
        a:`<p><b>(a)</b> $\\text{P}(A \\cup B) = \\text{P}(A) + \\text{P}(B) - \\text{P}(A \\cap B) \\Rightarrow \\text{P}(A \\cap B) = 0.4 + 0.35 - 0.6 = 0.15$.</p>
        <p>Venn regions: $A$ only 0.25, both 0.15, $B$ only 0.2, outside 0.4 (these total 1).</p>
        <p><b>(b)</b> $\\text{P}(A)\\text{P}(B) = 0.4 \\times 0.35 = 0.14 \\ne 0.15$, so they are <b>not</b> independent.</p>
        <p><b>(c)</b> $\\text{P}(A \\mid B) = \\dfrac{0.15}{0.35} = \\dfrac37$.</p>`,
        tip:'Fill in the middle of a Venn diagram first, then work outwards. Check that the four regions add up to 1.' }
    ], // end examples
  });
})();
