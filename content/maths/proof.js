/* Maths · Pure · Proof */
(function(){
  Atlas.register('maths/proof', {
    intro:'A proof is a watertight argument that something is <b>always</b> true. Four methods: build it step by step from facts (<b>deduction</b>), check every case (<b>exhaustion</b>), suppose it’s false and reach nonsense (<b>contradiction</b>), or — to show something is <b>not</b> always true — find one <b>counter-example</b>.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'st', col:2, row:1, cls:'core', t:'A statement', x:'true for all cases? or not?' },
        { id:'ded', col:1, row:2, cls:'soft', t:'Deduction', x:'logical steps from known facts' },
        { id:'exh', col:2, row:2, cls:'soft', t:'Exhaustion', x:'split into all possible cases; check each' },
        { id:'con', col:3, row:2, cls:'soft', t:'Contradiction', x:'assume the opposite → impossible' },
        { id:'cex', col:2, row:3, cls:'core', t:'Counter-example', x:'one case where it fails disproves it' },
        { id:'lang', col:1, row:3, t:'Logic language', x:'$\\Rightarrow$, $\\Leftarrow$, $\\Leftrightarrow$ · necessary / sufficient' },
      ],
      links:[ { from:'st', to:'ded', label:'prove' }, { from:'st', to:'exh', label:'prove' }, { from:'st', to:'con', label:'prove' }, { from:'st', to:'cex', label:'disprove', strong:true }, { from:'ded', to:'lang', label:'' } ]
    },
    formulas:{ cols:3,
      groups:[
        { id:'g1', col:1, row:1, title:'Useful forms', items:[
          { id:'ev', tex:'\\text{even}: 2n,\\quad \\text{odd}: 2n+1', label:'$n$ an integer', src:'memorise' },
          { id:'cons', tex:'n,\\ n+1,\\ n+2', label:'consecutive integers', src:'memorise' },
          { id:'rat', tex:'\\text{rational}=\\frac ab,\\ a,b\\in\\mathbb Z,\\ b\\ne0', label:'in lowest terms for contradiction proofs', src:'memorise' } ]},
        { id:'g2', col:2, row:1, title:'Implication', items:[
          { id:'imp', tex:'P\\Rightarrow Q', label:'if $P$ then $Q$ ($P$ is sufficient for $Q$; $Q$ is necessary for $P$)', src:'memorise' },
          { id:'iff', tex:'P\\Leftrightarrow Q', label:'$P$ if and only if $Q$ — prove both directions', src:'memorise' } ]},
      ],
      links:[ { from:'imp', to:'iff', label:'both ways' } ],
      note:'<b>Classic contradiction:</b> $\\sqrt2$ is irrational. Suppose $\\sqrt2 = a/b$ in lowest terms. Then $a^2 = 2b^2$, so $a^2$ is even, so $a$ is even: $a = 2k$. Then $4k^2 = 2b^2$, $b^2 = 2k^2$, so $b$ is even too — but $a/b$ was in lowest terms. Contradiction. <b>Also:</b> infinitely many primes (suppose finitely many, multiply them all and add 1).'
    },
    graphs:[
      { kind:'html', html:`<div class="cards2">
        <div class="mini"><h3>Deduction</h3><p>Sum of two odd numbers is even: $(2m+1) + (2n+1) = 2(m+n+1)$, which is even.</p></div>
        <div class="mini"><h3>Exhaustion</h3><p>$n^2 + n$ is even: $n$ even ⇒ $n^2 + n = n(n+1)$ has even factor $n$; $n$ odd ⇒ $n+1$ even. Both cases covered.</p></div>
        <div class="mini"><h3>Counter-example</h3><p>“$2^n - 1$ is prime for all prime $n$” is false: $n = 11$ gives $2047 = 23 \\times 89$.</p></div>
      </div>` }
    ],
    graphsTitle:'Examples',
    defs:[
      { term:'Counter-example', def:'A single case for which a statement is false — enough to disprove a general statement.' },
      { term:'Proof by contradiction', def:'Assume the statement is false and show that this leads to something impossible.' },
    ],
    defsHint:'Use the language precisely.',
    examples:[
{ title:'Proof by contradiction', marks:5, source:'In the style of OCR MEI H640',
        q:`<p>Prove by contradiction that $\\sqrt2$ is irrational.</p>`,
        a:`<p>Assume $\\sqrt2$ is rational: $\\sqrt2 = \\dfrac ab$, where $a, b$ are integers with no common factor.</p>
        <p>Then $a^2 = 2b^2$, so $a^2$ is even, so $a$ is even. Write $a = 2k$: $4k^2 = 2b^2 \\Rightarrow b^2 = 2k^2$, so $b$ is even too.</p>
        <p>Then $a$ and $b$ share the factor 2 — contradicting “no common factor”. So $\\sqrt2$ is irrational.</p>`,
        tip:'State the assumption clearly at the start and the contradiction clearly at the end.' },
      { title:'Proof by exhaustion / deduction', marks:4, source:'In the style of OCR MEI H640',
        q:`<p>Prove that $n^3 - n$ is divisible by 6 for every integer $n$.</p>`,
        a:`<p>$n^3 - n = (n-1)n(n+1)$: the product of three consecutive integers.</p>
        <p>Among any three consecutive integers, at least one is even and exactly one is a multiple of 3. So the product is divisible by 2 and by 3, hence by 6.</p>`,
        tip:'Factorising first usually unlocks divisibility proofs.' },
      { title:'Disproof by counter-example', marks:2, source:'In the style of OCR MEI H640',
        q:`<p>Show that the statement “$n^2 + n + 41$ is prime for every positive integer $n$” is false.</p>`,
        a:`<p>$n = 40$: $1600 + 40 + 41 = 1681 = 41^2$, which is not prime. One counter-example disproves the statement.</p>`,
        tip:'Show the calculation <b>and</b> say why it isn’t prime.' }
    ], // end examples
  });
})();
