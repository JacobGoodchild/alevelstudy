/* Maths · Statistics · The Normal distribution */
(function(){
  const phi = z => Math.exp(-z*z/2)/Math.sqrt(2*Math.PI);
  Atlas.register('maths/normal', {
    intro:'The Normal distribution is the symmetrical bell curve that fits lots of measured quantities. It’s <b>continuous</b>: probability is <b>area</b> under the curve, so $\\text{P}(X = a) = 0$. Any Normal can be turned into the standard one $Z \\sim \\text{N}(0, 1)$ by subtracting the mean and dividing by the standard deviation. It can also approximate a binomial — with a continuity correction.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'N', col:2, row:1, cls:'core', t:'$X \\sim \\text{N}(\\mu, \\sigma^2)$', x:'symmetrical about $\\mu$ · spread by $\\sigma$' },
        { id:'area', col:1, row:2, cls:'soft', t:'Probability = area', x:'calculator: normal cdf' },
        { id:'z', col:2, row:2, cls:'soft', t:'Standardise', x:'$Z = \\dfrac{X - \\mu}{\\sigma}$' },
        { id:'inv', col:3, row:2, t:'Inverse Normal', x:'given a probability, find the value' },
        { id:'pts', col:1, row:3, t:'Shape facts', x:'points of inflection at $\\mu \\pm \\sigma$ · ~95% within 2σ' },
        { id:'approx', col:3, row:3, t:'Approximating a binomial', x:'mean $np$ · Normal parameters given in the question · continuity correction' },
        { id:'mean', col:2, row:3, t:'Sample mean', x:'$\\bar X \\sim \\text{N}(\\mu, \\sigma^2/n)$' },
      ],
      links:[ { from:'N', to:'area', label:'' }, { from:'N', to:'z', label:'', strong:true }, { from:'z', to:'inv', label:'' }, { from:'area', to:'pts', label:'' }, { from:'z', to:'mean', label:'' }, { from:'inv', to:'approx', label:'' } ]
    },
    formulas:{ cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'Standardising', items:[
          { id:'z', tex:'Z=\\frac{X-\\mu}{\\sigma}\\sim\\text{N}(0,1)', label:'', src:'memorise' },
          { id:'lin', tex:'Y=a+bX\\Rightarrow Y\\sim\\text{N}(a+b\\mu,\\ b^2\\sigma^2)', label:'', src:'memorise' } ]},
        { id:'g2', col:2, row:1, title:'Sample mean', items:[
          { id:'xb', tex:'\\bar X\\sim\\text{N}\\left(\\mu,\\frac{\\sigma^2}{n}\\right),\\ \\ \\frac{\\bar X-\\mu}{\\sigma/\\sqrt n}\\sim\\text{N}(0,1)', label:'', src:'booklet' } ]},
        { id:'g3', col:3, row:1, title:'Percentage points', items:[
          { id:'pp', tex:'z=1.645,\\ 1.960,\\ 2.326,\\ 2.576', label:'for 10%, 5%, 2%, 1% two-tailed ($\\tfrac12p\\%$ in each tail)', src:'booklet' } ]},
      ],
      links:[ { from:'z', to:'xb', label:'' }, { from:'z', to:'pp', label:'' } ],
      note:'<b>Continuity correction</b> (binomial → Normal): $\\text{P}(X \\le 7)$ becomes $\\text{P}(Y \\lt 7.5)$; $\\text{P}(X \\ge 7)$ becomes $\\text{P}(Y > 6.5)$. Use the Normal approximation when the binomial looks roughly symmetrical (not too skewed).'
    },
    graphs:[
      { title:'Standard Normal: areas within 1, 2, 3 s.d.', wide:true, plot:{ w:640, h:250, x:[-3.8,3.8], y:[0,0.45], xLabel:'$z$', yLabel:'',
          shades:[ { f:phi, from:-3, to:3, color:'acc', opacity:0.1 }, { f:phi, from:-2, to:2, color:'acc', opacity:0.14 }, { f:phi, from:-1, to:1, color:'acc', opacity:0.2 } ],
          curves:[{ f:phi, color:'acc', width:2.4 }],
          labels:[{x:0,y:0.17,html:'68.3%',cls:'box'},{x:1.5,y:0.05,html:'95.4%',cls:'small'},{x:-1.5,y:0.05,html:'95.4%',cls:'small'},{x:2.65,y:0.045,html:'99.7%',cls:'small'}],
          points:[{x:-1,y:phi(1),r:3,color:'pos'},{x:1,y:phi(1),r:3,color:'pos',label:'inflection',dx:0.45,dy:0.01}],
          ticks:{ x:[-3,-2,-1,1,2,3].map(v=>({v,label:String(v)})) } },
        cap:'About 68% within 1 s.d. of the mean, 95% within 2, 99.7% within 3. The curve changes from concave to convex at $\\mu \\pm \\sigma$.' },
      { title:'$X \\sim \\text{N}(50, 16)$: $\\text{P}(X \\lt 56)$', plot:{ w:340, h:220, x:[34,66], y:[0,0.11], xLabel:'$x$', yLabel:'',
          shades:[{ f:x=>phi((x-50)/4)/4, from:34, to:56, color:'pos', opacity:0.22 }],
          curves:[{ f:x=>phi((x-50)/4)/4, color:'acc' }],
          ticks:{ x:[42,46,50,54,58].map(v=>({v,label:String(v)})) }, vlines:[{x:56,to:phi(1.5)/4}] },
        cap:'$\\sigma = 4$ (not 16!). $z = \\frac{56 - 50}{4} = 1.5$; area $= 0.9332$.' },
    ],
    examples:[
{ title:'Normal probabilities and inverse Normal', marks:6, source:'In the style of OCR MEI H640',
        q:`<p>Masses of apples are $X \\sim \\text{N}(50, 4^2)$ grams. (a) Find $\\text{P}(X > 56)$. [2] (b) Find the mass exceeded by only 10% of apples. [2] (c) For another variety, $\\mu = 50$ and 5% weigh over 60 g. Find $\\sigma$. [2]</p>`,
        a:`<p><b>(a)</b> $z = \\dfrac{56 - 50}{4} = 1.5$; $\\text{P}(X > 56) = 1 - \\Phi(1.5) = 0.0668$.</p>
        <p><b>(b)</b> $\\text{P}(X < a) = 0.9 \\Rightarrow a = 50 + 1.2816\\times4 = 55.1\\text{ g}$.</p>
        <p><b>(c)</b> $\\dfrac{60 - 50}{\\sigma} = 1.645 \\Rightarrow \\sigma = 6.08\\text{ g}$.</p>`,
        tip:'Use the calculator’s Normal functions, but write down the distribution and the probability you’re finding for the method marks.' },
{ title:'Finding μ and σ from two facts', marks:5, source:'In the style of OCR MEI H640 Paper 2',
        q:`<p>The time, $T$ minutes, a bus journey takes is Normally distributed. 10% of journeys take less than 20 minutes and 20% take more than 40 minutes. Find the mean and standard deviation of $T$.</p>`,
        a:`<p>$\\text{P}(T \\lt 20) = 0.1 \\Rightarrow \\dfrac{20 - \\mu}{\\sigma} = -1.2816$, so $\\mu - 1.2816\\sigma = 20$.</p>
        <p>$\\text{P}(T \\gt 40) = 0.2 \\Rightarrow \\text{P}(T \\lt 40) = 0.8 \\Rightarrow \\dfrac{40 - \\mu}{\\sigma} = 0.8416$, so $\\mu + 0.8416\\sigma = 40$.</p>
        <p>Subtract: $2.1232\\sigma = 20 \\Rightarrow \\sigma = 9.42$. Then $\\mu = 20 + 1.2816 \\times 9.42 = 32.1$ minutes.</p>`,
        tip:'Sketch the bell curve with both shaded tails first. The value below the mean must give a negative $z$; if it doesn’t, your signs are wrong.' },
      { title:'Within one standard deviation', marks:3, source:'In the style of OCR MEI H640 Paper 2',
        q:`<p>$X \\sim \\text{N}(50, 16)$. Find $\\text{P}(46 \\lt X \\lt 54)$ and explain what this tells you about the distribution.</p>`,
        a:`<p>Careful: $16$ is the <b>variance</b>, so $\\sigma = 4$. The interval is $\\mu \\pm \\sigma$.</p>
        <p>$\\text{P}(46 \\lt X \\lt 54) = 0.6827$.</p>
        <p>About two-thirds of values lie within one standard deviation of the mean (about 95% within two).</p>`,
        tip:'$\\text{N}(\\mu, \\sigma^2)$: the second number is the variance. Square-root it before you standardise.' },
{ title:'Is a Normal model sensible?', marks:3, source:'In the style of OCR MEI H640',
        q:`<p>The times, in minutes, that customers wait on a phone line have mean 8 and standard deviation 6. Someone suggests modelling the wait as $\\text{N}(8, 6^2)$. Use this model to find the probability of a negative wait, and comment on whether the model is suitable.</p>`,
        a:`<p>$\\text{P}(T \\lt 0) = \\text{P}\\left(Z \\lt \\dfrac{0 - 8}{6}\\right) = \\text{P}(Z \\lt -1.333) = 0.0912$.</p>
        <p>The model says about 9% of waits are negative, which is impossible. So the Normal model is not suitable: the times cannot go below 0 and are probably skewed.</p>`,
        tip:'A quick test: if the mean is less than about 2 standard deviations above 0, a Normal model gives noticeable impossible negative values.' }
    ], // end examples
  });
})();
