/* Command words: official meaning (quoted or closely paraphrased from the board) + plain-English advice.
   Sources: OCR MEI H640 spec section 2d (H645 uses the same rules); AQA 7516/7517 command words page;
   Ofqual's common list as quoted on AQA's A-level Physics page (Eduqas publishes no separate list). */
window.ATLAS_COMMAND_WORDS = {
  maths: {
    source: 'From section 2d of the OCR MEI H640 specification. Further Maths (H645) uses the same rules. Words not listed (like “explain”) have their ordinary English meaning.',
    words: [
      { w:'Give, State, Write down', means:'Neither working nor justification is required.', doit:'Just write the answer. These are usually 1 mark and should take seconds.' },
      { w:'Find, Solve, Calculate', means:'Working may be necessary, but no justification is required. A calculator (graphically or numerically) is fine.', doit:'Get the right answer by any sensible method. Showing working still protects you if the final answer slips.' },
      { w:'Determine', means:'Justification should be given for any results found, including working where appropriate.', doit:'Show how you got it: a bare calculator answer is not enough, even if it is right.' },
      { w:'Show that', means:'You are given the result and must show it is true, in enough detail to cover every step.', doit:'Write every line. The answer is already printed, so the marks are all for the steps. End by restating the result.' },
      { w:'Verify', means:'A clear substitution of the given value to justify the statement.', doit:'Substitute the value in and show it works. You don’t need to derive it from scratch.' },
      { w:'Prove', means:'A formal mathematical argument: define variables, correct algebra, and a concise conclusion.', doit:'Say what your letters stand for, keep the algebra exact, and finish with a sentence saying what you have proved.' },
      { w:'Exact', means:'Not in rounded form; keep surds, e, π, ln etc. It also tells you rigorous (exact) working is expected.', doit:'Write $\\sqrt3$, $\\ln 2$ or $\\tfrac23$, never 1.732 or 0.67. Avoid decimals in the working too.' },
      { w:'In this question you must show detailed reasoning', means:'A complete analytical method with enough detail to follow the argument. A calculator may be used to check, but not as evidence of method.', doit:'Do it by hand on paper, step by step. Using the calculator’s solve or integrate function in place of a step loses the marks.' },
      { w:'Hence', means:'The next step should be based on what has gone before; start from the indicated statement.', doit:'Use your previous answer. Another method, however good, earns no credit here.' },
      { w:'Hence or otherwise', means:'There is more than one way. Starting from the given statement helps, but valid alternative methods get full credit.', doit:'Using the earlier part is usually quickest, but any correct method is fine.' },
      { w:'You may use the result', means:'A result you would not normally be expected to know, which may be useful. Using it is optional.', doit:'Use it if it helps; you don’t have to prove it.' },
      { w:'Sketch', means:'A diagram, not necessarily to scale, showing the main features: turning points, asymptotes, intercepts, behaviour for large $x$.', doit:'Label where it crosses the axes, any asymptotes and turning points. Shape matters; exact scale doesn’t.' },
      { w:'Plot', means:'Mark points accurately on the graph in the answer booklet; you may then need a curve or line of best fit.', doit:'Use a sharp pencil and small crosses, plotted exactly.' },
      { w:'Draw', means:'Draw to an accuracy appropriate to the problem.', doit:'E.g. a force diagram needs every force, labelled with its direction; a line of best fit needs a ruler.' },
      { w:'Simplify', means:'(Rule for all answers.) Final answers should be simplified even if the question doesn’t say so; lines as $y = mx + c$ or $ax + by = c$.', doit:'Tidy every final answer: collect logs, cancel fractions, rationalise where sensible.' },
    ]
  },
  cs: {
    source: 'From AQA’s official command-word list for AS and A-level Computer Science (7516/7517), which is based on Ofqual’s list.',
    words: [
      { w:'State', means:'Express in clear terms.', doit:'A short, direct answer: a word, a phrase or a value. No explanation needed.' },
      { w:'Define', means:'Specify meaning.', doit:'Give the precise meaning, ideally in the spec’s own words (the Definitions tab on each topic).' },
      { w:'Describe', means:'Set out characteristics.', doit:'Say what something is like or what happens, step by step. You don’t need to say why.' },
      { w:'Explain', means:'Set out purposes or reasons.', doit:'Say why or how. Each mark usually needs a point plus a reason: use “because” or “so that”.' },
      { w:'Compare', means:'Identify similarities and/or differences.', doit:'Mention both things in every sentence (“X is …, whereas Y is …”). Two separate descriptions don’t count as comparing.' },
      { w:'Discuss', means:'Present key points.', doit:'Cover several sides (benefits, drawbacks, issues), link each to the scenario, and reach a conclusion. Used for extended answers.' },
      { w:'Calculate', means:'Work out the value of something.', doit:'Show the working and give units where they apply (bits, bytes, seconds).' },
      { w:'Draw', means:'Produce a diagram.', doit:'Label it fully: a hierarchy chart, logic circuit, state diagram or tree drawn with the exam’s symbols.' },
      { w:'Suggest', means:'Present a possible case/solution.', doit:'There isn’t one fixed answer: give a sensible idea that fits the scenario and briefly justify it.' },
    ]
  },
  physics: {
    source: 'Eduqas doesn’t publish its own list of command words, so these are the common meanings from Ofqual’s list (as quoted by AQA for A-level Physics), plus how they show up in Eduqas papers.',
    words: [
      { w:'State', means:'Express in clear terms.', doit:'Short and precise: a fact, a law, a value. No explanation needed.' },
      { w:'Define', means:'Give the precise meaning (the same idea as “state”, for a term).', doit:'Use the Eduqas definitions word for word (the Definitions tab). These are easy marks.' },
      { w:'Calculate', means:'Work out the value of something.', doit:'Write the equation, substitute with units, then give the answer to sensible significant figures, with units.' },
      { w:'Determine', means:'Use given data or information to obtain an answer.', doit:'Take the numbers from the graph, table or earlier part, and show where they came from.' },
      { w:'Show that', means:'Provide structured evidence to reach a conclusion.', doit:'The answer is given, so the marks are for the method. Give your answer to one more significant figure than the one printed, to show you really calculated it.' },
      { w:'Estimate', means:'Assign an approximate value.', doit:'Make sensible assumptions, state them, and give a rough value (often to 1 s.f.).' },
      { w:'Explain', means:'Give reasons.', doit:'Link cause and effect with physics: “… because …, so …”. One idea per mark.' },
      { w:'Describe', means:'Give an account of.', doit:'Say what happens or what you would do, in order. For practicals: equipment, what you measure, how.' },
      { w:'Suggest', means:'Present a possible case/solution.', doit:'Apply physics to an unfamiliar situation. Any sensible, justified answer can score.' },
      { w:'Sketch', means:'Draw approximately.', doit:'Right shape, labelled axes, key points marked (intercepts, asymptotes, where it peaks). Exact scale not needed.' },
      { w:'Evaluate', means:'Judge from available evidence.', doit:'Weigh the evidence (or the student’s claim) and come to a clear verdict: “the student is correct / not correct because…”.' },
      { w:'Discuss', means:'Present key points about different ideas or strengths and weaknesses of an idea.', doit:'Used for the 6-mark extended answers (QER): cover several points in a logical order, with physics reasoning.' },
    ]
  },
};
window.ATLAS_COMMAND_WORDS['further-maths'] = window.ATLAS_COMMAND_WORDS.maths;
