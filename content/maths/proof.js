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
    defsHint:'Use the language precisely.'
  });
})();
