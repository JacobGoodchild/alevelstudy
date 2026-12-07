/* CS · Paper 2 · 4.8 Consequences of uses of computing */
(function(){
  Atlas.register('cs/consequences', {
    intro:'Computing has changed how information flows through society. It is now easy to <b>monitor behaviour</b>, <b>collect and analyse personal data</b> and <b>publish it</b> worldwide. The people who write the code have real power, and the responsibility that comes with it: software carries its makers’ values, and at global scale one decision can do great good or great harm. Exam answers are discussions: weigh both sides and use examples.',
    big:{ cols:3, rowGap:40,
      nodes:[
        { id:'cap', col:2, row:1, cls:'core', t:'New capabilities', x:'monitor behaviour · amass and analyse personal information · distribute and publish it' },
        { id:'ind', col:1, row:2, t:'Individual (moral)', x:'what should I do? privacy, honesty, consent' },
        { id:'soc', col:2, row:2, t:'Social (ethical)', x:'effects on groups: jobs, inequality, digital divide, bias' },
        { id:'leg', col:3, row:2, t:'Legal', x:'laws struggle to keep up · crosses borders' },
        { id:'cul', col:1, row:3, t:'Cultural', x:'different values in different places' },
        { id:'pow', col:2, row:3, cls:'core', t:'Power and responsibility', x:'algorithms embed moral and cultural values · scale' },
        { id:'law', col:3, row:3, cls:'soft', t:'Challenges for legislators', x:'pace of change · jurisdiction · enforcement · balance' },
      ],
      links:[ { from:'cap', to:'ind', label:'' }, { from:'cap', to:'soc', label:'' }, { from:'cap', to:'leg', label:'' }, { from:'ind', to:'cul', label:'' }, { from:'soc', to:'pow', label:'', strong:true }, { from:'leg', to:'law', label:'' } ]
    },
    graphsTitle:'Thinking tools', graphsHint:'For the long-answer question',
    graphs:[
      { kind:'html', html:`<div class="cols2">
        <div class="mini"><h3>A structure for any scenario</h3><ol style="margin:0;padding-left:20px;font-size:14.5px;color:var(--ink2)">
          <li><b>Who</b> is affected? Users, non-users, the company, society, other countries.</li>
          <li><b>Benefits</b>: convenience, safety, health, cost, access to information.</li>
          <li><b>Risks</b>: privacy, security, bias, job losses, misuse, dependence.</li>
          <li><b>Consent</b>: do people know, and did they agree (informed consent)?</li>
          <li><b>Law</b>: what applies, and which country’s law?</li>
          <li><b>Safeguards and trade-offs</b>: what would make it acceptable? Then reach a judgement.</li></ol></div>
        <div class="mini"><h3>Example issues</h3><ul>
          <li>Street-view mapping: a useful service vs privacy and consent of people photographed.</li>
          <li>Recommendation algorithms: engagement vs filter bubbles and misinformation.</li>
          <li>Facial recognition and CCTV: safety vs mass surveillance; error rates differ between groups.</li>
          <li>AI hiring/credit scoring: efficiency vs biased training data embedding unfairness.</li>
          <li>Automation: productivity vs job loss.</li>
          <li>Data breaches: one flaw can expose millions of records.</li></ul></div></div>` },
      { kind:'html', html:`<div class="mini"><h3>UK laws worth naming</h3><div class="tablewrap"><table class="t">
        <tr><th>Law</th><th>Covers</th></tr>
        <tr><td>Data Protection Act 2018 (with UK GDPR)</td><td>How personal data must be collected, stored and used; individuals’ rights over their data.</td></tr>
        <tr><td>Computer Misuse Act 1990</td><td>Unauthorised access to computers and data, and making or spreading malware.</td></tr>
        <tr><td>Copyright, Designs and Patents Act 1988</td><td>Copying software, music, films and other creative work without permission.</td></tr>
        <tr><td>Regulation of Investigatory Powers Act 2000 / Investigatory Powers Act 2016</td><td>When authorities can intercept and monitor communications.</td></tr></table></div>
        <p class="note">The AQA spec doesn’t name specific laws. It asks you to discuss the <b>challenges</b>: technology moves faster than law-making; the internet crosses borders, so whose law applies? Anonymity and encryption make enforcement hard; laws must balance privacy, security and freedom of speech; and lawmakers may not fully understand the technology.</p></div>` },
    ],
    defs:[
      { term:'Moral (individual) issue', def:'A question of right and wrong for a person’s own choices and behaviour.' },
      { term:'Ethical (social) issue', def:'A question of right and wrong at the level of society or a profession: how a technology affects groups of people.' },
      { term:'Legal issue', def:'Whether something is allowed or forbidden by law, and how the law can be applied and enforced.' },
      { term:'Cultural issue', def:'How a technology interacts with the values, traditions and expectations of different groups and societies.' },
    ],
    defsHint:'Standard meanings; the spec itself gives no definitions here.',
    examples:[
{ title:'Discuss a moral and legal issue', marks:9, source:'In the style of AQA 7517/2 extended response',
        q:`<p>A supermarket uses its loyalty card data and machine learning to predict customers’ life events (e.g. pregnancy) and target offers. Discuss the ethical, legal and cultural issues.</p>`,
        a:`<p>A strong answer is balanced and structured:</p>
        <ul><li><b>Benefits</b>: relevant offers, less waste, business efficiency.</li>
        <li><b>Privacy</b>: customers may not realise what can be inferred; sensitive data (health) revealed — e.g. to family members who see the offers.</li>
        <li><b>Legal</b>: data protection law (UK GDPR / Data Protection Act 2018) — consent, purpose limitation, special-category data, right to access/erasure; Computer Misuse Act if data is hacked.</li>
        <li><b>Bias and accountability</b>: models may be wrong or unfair; who is responsible for decisions made by algorithms?</li>
        <li><b>Scale</b>: software lets a few people affect millions at once, with little transparency.</li>
        <li><b>Conclusion</b>: with clear consent, anonymisation and limits on sensitive inferences it can be acceptable.</li></ul>`,
        tip:'9-mark questions use levels: cover several points in depth, link them to the scenario, and reach a justified conclusion.' },
{ title:'Challenges facing legislators', marks:4, source:'In the style of AQA 7517/2',
        q:`<p>Explain <b>two</b> challenges that legislators face when making laws about digital technology.</p>`,
        a:`<p>Any two, each with an explanation (2 marks each):</p>
        <ul><li><b>Pace of change</b>: technology changes faster than laws can be written and passed, so laws are often out of date (e.g. laws written before social media or AI-generated images).</li>
        <li><b>Crossing borders</b>: data and services cross national borders instantly. A company or offender may be in a country where the law does not apply, so it is hard to enforce.</li>
        <li><b>Understanding the technology</b>: lawmakers may not fully understand the technology, so laws can be badly targeted or easy to get around.</li>
        <li><b>Balancing rights</b>: laws must balance competing values, e.g. privacy against security (encryption that protects users also hides criminals), or free speech against harm.</li></ul>`,
        tip:'"Explain" means point + reason. Give a concrete example for each challenge to secure the second mark.' },
      { title:'Algorithms embed values', marks:6, source:'In the style of AQA 7517/2',
        q:`<p>A company uses a machine-learning system, trained on its past hiring decisions, to shortlist job applicants automatically. Discuss the moral and ethical issues this raises, and what software engineers should do about them.</p>`,
        a:`<p>Points a good answer could make:</p>
        <ul><li><b>Bias in, bias out</b>: if past decisions favoured some groups, the model learns that pattern and repeats it, so software embeds the values of its training data.</li>
        <li><b>Scale</b>: one biased system can affect thousands of applicants, far more than one biased person could.</li>
        <li><b>Transparency and accountability</b>: applicants may not know why they were rejected, and it is unclear who is responsible: the engineers, the company or the data.</li>
        <li><b>Benefits</b>: faster and more consistent than people, and could reduce some human bias if designed carefully.</li>
        <li><b>Responsibilities of engineers</b>: test the outputs for bias against different groups, use representative training data, explain decisions, keep a human in the loop for final decisions, and follow equality and data-protection law.</li></ul>`,
        tip:'Link every point to the hiring scenario. Mention that engineers have power and responsibility; that phrase comes straight from the spec.' }
    ], // end examples
  });
})();
