/* Maths · Statistics · Sampling and data presentation */
(function(){
  // Histogram: class boundaries and frequencies
  const cls = [[0,10,8],[10,15,15],[15,20,22],[20,30,18],[30,50,8]];
  Atlas.register('maths/sampling-data', {
    intro:'Statistics starts with getting good data: choose a <b>sample</b> that fairly represents the population. Then summarise it — a <b>centre</b> (mean, median, mode) and a <b>spread</b> (standard deviation, IQR, range) — and draw it so the shape shows: histograms, box plots, cumulative frequency, scatter diagrams. Watch out for outliers and know how to clean data.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'pop', col:1, row:1, cls:'soft', t:'Population and sample', x:'census vs sample · sampling frame' },
        { id:'meth', col:1, row:2, t:'Sampling methods', x:'random · systematic · stratified · cluster · quota · opportunity · self-selected' },
        { id:'cen', col:2, row:1, cls:'core', t:'Central tendency', x:'mean · median · mode · mid-range' },
        { id:'spr', col:3, row:1, cls:'core', t:'Spread', x:'standard deviation · variance · IQR · range' },
        { id:'pres', col:2, row:2, cls:'soft', t:'Diagrams', x:'histogram (frequency density) · box plot · cumulative frequency · stem-and-leaf' },
        { id:'out', col:3, row:2, t:'Outliers and cleaning', x:'2 s.d. rule or 1.5 × IQR rule · errors, missing data' },
        { id:'biv', col:2, row:3, t:'Bivariate data', x:'scatter diagrams · correlation vs association' },
        { id:'lds', col:1, row:3, t:'Large data set', x:'know its context and quirks' },
      ],
      links:[ { from:'pop', to:'meth', label:'' }, { from:'cen', to:'pres', label:'' }, { from:'spr', to:'pres', label:'' }, { from:'spr', to:'out', label:'', strong:true }, { from:'pres', to:'biv', label:'' }, { from:'meth', to:'lds', label:'' } ]
    },
    formulas:{ cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'Mean', items:[
          { id:'m', tex:'\\bar x=\\frac{\\sum x}{n}=\\frac{\\sum fx}{\\sum f}', label:'grouped: use midpoints (an estimate)', src:'memorise' } ]},
        { id:'g2', col:2, row:1, title:'Spread', items:[
          { id:'sxx', tex:'S_{xx}=\\sum(x_i-\\bar x)^2=\\sum x_i^2-n\\bar x^2', label:'', src:'booklet' },
          { id:'s2', tex:'s^2=\\frac{1}{n-1}S_{xx}', label:'sample variance; $s = \\sqrt{s^2}$', src:'booklet' },
          { id:'rmsd', tex:'\\text{rmsd}=\\sqrt{\\frac{S_{xx}}{n}}', label:'root mean square deviation', src:'memorise' } ]},
        { id:'g3', col:3, row:1, title:'Outliers and histograms', items:[
          { id:'o1', tex:'|x-\\bar x|\\ge2s', label:'at least 2 standard deviations from the mean, <b>or</b>', src:'memorise' },
          { id:'o2', tex:'x\\le Q_1-1.5\\,\\text{IQR}\\ \\text{or}\\ x\\ge Q_3+1.5\\,\\text{IQR}', label:'at least 1.5 × IQR beyond the nearer quartile', src:'memorise' },
          { id:'fd', tex:'\\text{frequency density}=\\frac{\\text{frequency}}{\\text{class width}}', label:'histogram: <b>area</b> ∝ frequency', src:'memorise' } ]},
      ],
      links:[ { from:'m', to:'sxx', label:'' }, { from:'sxx', to:'s2', label:'$\\div(n-1)$', strong:true }, { from:'s2', to:'o1', label:'' } ],
      note:'<b>Coding:</b> if $y = a + bx$ then $\\bar y = a + b\\bar x$ and $s_y = |b|s_x$ — adding shifts the centre but not the spread.'
    },
    graphs:[
      { title:'Histogram with unequal class widths', plot:{ w:340, h:240, x:[0,60], y:[0,5.2], xLabel:'time / min', yLabel:'freq. density',
          segs: cls.flatMap(([a,b,f])=>{ const h=f/(b-a); return [{x1:a,y1:0,x2:a,y2:h,color:'acc',width:1.6},{x1:a,y1:h,x2:b,y2:h,color:'acc',width:1.6},{x1:b,y1:h,x2:b,y2:0,color:'acc',width:1.6}]; }),
          shades: cls.map(([a,b,f])=>({ f:()=>f/(b-a), from:a, to:b, color:'acc', opacity:0.15 })),
          labels: cls.map(([a,b,f])=>({ x:(a+b)/2, y:f/(b-a)+0.3, html:String(f), cls:'small' })),
          ticks:{ x:[10,20,30,40,50].map(v=>({v,label:String(v)})), y:[1,2,3,4].map(v=>({v,label:String(v)})) } },
        cap:'Numbers on the bars are frequencies. Height = frequency ÷ width, so the wide 30–50 class (8 people) is low, and the 15–20 class (22 people) is tall.' },
      { title:'Box plot with an outlier', plot:{ w:340, h:160, x:[0,60], y:[0,3], xLabel:'value', yLabel:'', noAxes:false,
          segs:[ {x1:12,y1:1.5,x2:20,y2:1.5,color:'ink',width:1.5},{x1:32,y1:1.5,x2:44,y2:1.5,color:'ink',width:1.5},
                 {x1:20,y1:0.9,x2:32,y2:0.9,color:'ink',width:1.5},{x1:20,y1:2.1,x2:32,y2:2.1,color:'ink',width:1.5},{x1:20,y1:0.9,x2:20,y2:2.1,color:'ink',width:1.5},{x1:32,y1:0.9,x2:32,y2:2.1,color:'ink',width:1.5},{x1:25,y1:0.9,x2:25,y2:2.1,color:'acc',width:2.4},
                 {x1:12,y1:1.2,x2:12,y2:1.8,color:'ink',width:1.5},{x1:44,y1:1.2,x2:44,y2:1.8,color:'ink',width:1.5} ],
          points:[{x:56,y:1.5,r:4,color:'pos',label:'56',dx:0,dy:0.55}],
          labels:[{x:17,y:2.5,html:'$Q_1 = 20$',cls:'small'},{x:25,y:0.45,html:'median',cls:'small'},{x:36,y:2.5,html:'$Q_3 = 32$',cls:'small'}] },
        cap:'IQR = 12, so $Q_3 + 1.5 \\times 12 = 50$. 56 is beyond that: an outlier, plotted separately. The whisker stops at the largest non-outlier (44).' },
    ],
    defs:[
      { term:'Outlier', def:'An item which is inconsistent with the rest of the data. Can be identified as at least 2 standard deviations from the mean, or at least 1.5 × IQR beyond the nearer quartile.' },
      { term:'Stratified sampling', def:'The population is split into groups (strata) and a random sample is taken from each, in proportion to the group sizes.' },
      { term:'Systematic sampling', def:'Every $k$th member of the sampling frame is chosen, from a random starting point.' },
      { term:'Opportunity sampling', def:'Using whoever is available at the time — quick, but likely biased.' },
    ],
    defsHint:'Outlier definition is from the spec; sampling descriptions are standard.',
    examples:[
{ title:'Is it a random sample?', marks:3, source:'In the style of OCR MEI H640 Paper 2 (2023 Q8)',
        q:`<p>A garden centre displays plants in 10 rows of 120. An employee measures every plant in the front row. (a) Is this a simple random sample? (b) Suggest how to take a simple random sample of 50 plants.</p>`,
        a:`<p><b>(a)</b> No — plants not in the front row have no chance of selection, so not every sample of that size is equally likely (and front-row plants may differ, e.g. more light).</p>
        <p><b>(b)</b> Number the plants 1–1200 and use a random number generator to pick 50 different numbers.</p>`,
        tip:'Simple random sample: every possible sample of that size is equally likely to be chosen.' },
      { title:'Mean, standard deviation, outliers', marks:5, source:'In the style of OCR MEI H640',
        q:`<p>For 20 observations, $\\sum x = 356$ and $\\sum x^2 = 6620$. (a) Find the mean and the sample standard deviation. (b) Is a value of 27 an outlier, using the “2 standard deviations from the mean” rule?</p>`,
        a:`<p><b>(a)</b> $\\bar x = 17.8$. $S_{xx} = 6620 - \\dfrac{356^2}{20} = 283.2$. $s = \\sqrt{\\dfrac{283.2}{19}} = 3.86$.</p>
        <p><b>(b)</b> $\\bar x + 2s = 17.8 + 7.72 = 25.5$. $27 > 25.5$, so yes, it is an outlier.</p>`,
        tip:'MEI uses $s$ with divisor $n - 1$. Don’t automatically remove an outlier — decide if it’s an error or genuine.' },
{ title:'Reading a histogram', marks:5, source:'In the style of OCR MEI H640 Paper 2',
        q:`<p>A histogram shows the times, $t$ minutes, taken by some students to finish a puzzle. The frequency densities are: $0 \\le t \\lt 10$: 1.2; $10 \\le t \\lt 15$: 3.6; $15 \\le t \\lt 20$: 4.0; $20 \\le t \\lt 30$: 1.5.</p>
        <p>(a) Find the number of students. [2]</p>
        <p>(b) Estimate how many took between 12 and 25 minutes. [2]</p>
        <p>(c) Estimate the mean time. [1]</p>`,
        a:`<p><b>(a)</b> Frequency = frequency density × class width: $12 + 18 + 20 + 15 = 65$ students.</p>
        <p><b>(b)</b> $3.6 \\times 3 + 20 + 1.5 \\times 5 = 10.8 + 20 + 7.5 = 38.3 \\approx 38$ students (assuming times are spread evenly within each class).</p>
        <p><b>(c)</b> Using midpoints: $\\dfrac{5(12) + 12.5(18) + 17.5(20) + 25(15)}{65} = \\dfrac{1010}{65} = 15.5$ minutes.</p>`,
        tip:'In a histogram, area (not height) shows frequency. For part of a class, take the matching fraction of its area.' }
    ], // end examples
  });
})();
