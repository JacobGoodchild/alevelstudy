/* Subject + topic manifest.
   Each topic: id (also its file name in content/<subject>/<id>.js), title, short (one-line),
   as: true = AS content, 'part' = partly AS, false/undefined = full A level only, ref = spec reference.
   A topic shows as "coming soon" until its content file exists and done:true is set here. */
window.ATLAS_SUBJECTS = [
{
  id:'physics', name:'Physics', code:'Eduqas A level · A420QS', color:'#2f5d62',
  blurb:'Newtonian physics, electricity and the universe, light and nuclei, plus the Energy and the Environment option.',
  groups:[
    { id:'c1', name:'Component 1', sub:'Newtonian Physics', topics:[
      {id:'basic-physics', title:'Basic physics', short:'Units, vectors, density, moments', as:true, ref:'C1 1.1'},
      {id:'kinematics', title:'Kinematics', short:'suvat and motion graphs', as:true, ref:'C1 1.2'},
      {id:'dynamics', title:'Dynamics', short:'Newton’s laws and momentum', as:true, ref:'C1 1.3'},
      {id:'energy-concepts', title:'Energy concepts', short:'Work, energy and power', as:true, ref:'C1 1.4'},
      {id:'circular-motion', title:'Circular motion', short:'ω, centripetal acceleration and force', ref:'C1 1.5'},
      {id:'vibrations', title:'Vibrations', short:'Simple harmonic motion, damping, resonance', ref:'C1 1.6'},
      {id:'kinetic-theory', title:'Kinetic theory', short:'Ideal gases from molecules up', ref:'C1 1.7'},
      {id:'thermal-physics', title:'Thermal physics', short:'Internal energy and the first law', ref:'C1 1.8'},
    ]},
    { id:'c2', name:'Component 2', sub:'Electricity and the Universe', topics:[
      {id:'conduction', title:'Conduction of electricity', short:'Charge, current, drift velocity', as:true, ref:'C2 2.1'},
      {id:'resistance', title:'Resistance', short:'p.d., Ohm’s law, resistivity, superconductors', as:true, ref:'C2 2.2'},
      {id:'dc-circuits', title:'D.C. circuits', short:'Series, parallel, potential dividers, emf', as:true, ref:'C2 2.3'},
      {id:'capacitance', title:'Capacitance', short:'Q = CV, energy, charging and discharging', ref:'C2 2.4'},
      {id:'solids-under-stress', title:'Solids under stress', short:'Stress, strain, Young modulus', as:true, ref:'C2 2.5'},
      {id:'electric-fields', title:'Electric fields', short:'F, E, Eₚ and V — the four linked graphs', ref:'C2 2.6'},
      {id:'gravitational-fields', title:'Gravitational fields', short:'The same grid, with gravity’s signs', ref:'C2 2.6'},
      {id:'stars', title:'Using radiation to investigate stars', short:'Wien, Stefan and the inverse square law', as:true, ref:'C2 2.7'},
      {id:'orbits', title:'Orbits and the wider universe', short:'Kepler, dark matter, Hubble, binary stars', ref:'C2 2.8'},
    ]},
    { id:'c3', name:'Component 3 · Section A', sub:'Light, Nuclei', topics:[
      {id:'nature-of-waves', title:'The nature of waves', short:'Progressive waves, polarisation', as:true, ref:'C3 3.1'},
      {id:'wave-properties', title:'Wave properties', short:'Diffraction, interference, stationary waves', as:true, ref:'C3 3.2'},
      {id:'refraction', title:'Refraction of light', short:'Snell’s law, TIR, optical fibres', as:true, ref:'C3 3.3'},
      {id:'photons', title:'Photons', short:'Photoelectric effect, energy levels, wave–particle', as:true, ref:'C3 3.4'},
      {id:'lasers', title:'Lasers', short:'Stimulated emission and population inversion', as:true, ref:'C3 3.5'},
      {id:'nuclear-decay', title:'Nuclear decay', short:'α, β, γ, half-life, exponential decay', ref:'C3 3.6'},
      {id:'particles', title:'Particles and nuclear structure', short:'Quarks, leptons, conservation laws', as:true, ref:'C3 3.7'},
      {id:'nuclear-energy', title:'Nuclear energy', short:'E = mc², binding energy, fission and fusion', ref:'C3 3.8'},
      {id:'magnetic-fields', title:'Magnetic fields', short:'Forces on wires and charges, B from currents', ref:'C3 3.9'},
      {id:'induction', title:'Electromagnetic induction', short:'Flux, Faraday and Lenz', ref:'C3 3.10'},
    ]},
    { id:'opt', name:'Component 3 · Section B option', sub:'Energy and the Environment (Option D)', option:true, topics:[
      {id:'energy-environment', title:'Energy and the environment', short:'Climate, renewables, nuclear, heat transfer', ref:'C3 Option D'},
    ]},
    { id:'skills', name:'Practical skills', sub:'Used across every component', topics:[
      {id:'practical-skills', title:'Uncertainties and practical skills', short:'Errors, uncertainties, graphs, specified practicals', as:'part', ref:'Practical'},
    ]},
  ]
},
{
  id:'further-maths', name:'Further Maths', code:'OCR MEI · H645', color:'#5b4a86',
  blurb:'Core Pure (Y420), Mechanics Minor (Y431), Modelling with Algorithms (Y433) and Extra Pure (Y435).',
  groups:[
    { id:'y420', name:'Y420 Core Pure', sub:'AS and Year 2 content', topics:[
      {id:'proof', title:'Proof by induction', short:'Base case, assume, show, conclude', as:true, ref:'Y420 Proof'},
      {id:'complex-basics', title:'Complex numbers I', short:'Algebra, Argand diagram, modulus–argument, loci', as:true, ref:'Y420 Complex (a)'},
      {id:'complex-demoivre', title:'Complex numbers II', short:'Exponential form, de Moivre, roots of unity, series', ref:'Y420 Complex (b)'},
      {id:'matrices', title:'Matrices and transformations', short:'Transformations, determinants, inverses', as:'part', ref:'Y420 Matrices'},
      {id:'vectors-3d', title:'Vectors and 3-D space', short:'Lines, planes, scalar and vector product', as:'part', ref:'Y420 Vectors'},
      {id:'algebra-roots', title:'Algebra: roots of polynomials', short:'Sum and product of roots, transformations', as:true, ref:'Y420 Algebra'},
      {id:'series', title:'Series', short:'Sigma, method of differences, Maclaurin', as:'part', ref:'Y420 Series'},
      {id:'calculus', title:'Further calculus', short:'Volumes, mean value, improper integrals, inverse trig', ref:'Y420 Calculus'},
      {id:'polar', title:'Polar coordinates', short:'Polar curves and areas', ref:'Y420 Polar'},
      {id:'hyperbolic', title:'Hyperbolic functions', short:'sinh, cosh, tanh and their inverses', ref:'Y420 Hyperbolic'},
      {id:'differential-equations', title:'Differential equations', short:'Integrating factor, 2nd order, SHM, coupled', ref:'Y420 Diff eqns'},
    ]},
    { id:'y431', name:'Y431 Mechanics Minor', sub:'All AS-level (a) content', topics:[
      {id:'dimensional-analysis', title:'Dimensional analysis', short:'Dimensions of quantities and models', as:true, ref:'Y431 Dimensions'},
      {id:'fm-forces', title:'Forces and equilibrium', short:'Friction, equilibrium, moments in 2D', as:true, ref:'Y431 Forces'},
      {id:'work-energy-power', title:'Work, energy and power', short:'Work–energy principle, power', as:true, ref:'Y431 WEP'},
      {id:'momentum-impulse', title:'Momentum and impulse', short:'Collisions, restitution, impulse', as:true, ref:'Y431 Momentum'},
      {id:'centre-of-mass', title:'Centre of mass', short:'Composite bodies, laminas, toppling', as:true, ref:'Y431 CoM'},
    ]},
    { id:'y433', name:'Y433 Modelling with Algorithms', sub:'Minor option', topics:[
      {id:'algorithms', title:'Algorithms', short:'Complexity, sorting, packing', ref:'Y433 Algorithms'},
      {id:'networks', title:'Networks', short:'Graphs, shortest paths, spanning trees, critical paths', ref:'Y433 Networks'},
      {id:'linear-programming', title:'Linear programming', short:'Formulation, graphical, simplex', ref:'Y433 LP'},
    ]},
    { id:'y435', name:'Y435 Extra Pure', sub:'Minor option', topics:[
      {id:'recurrence', title:'Recurrence relations', short:'First and second order linear recurrences', ref:'Y435 Recurrence'},
      {id:'groups', title:'Groups', short:'Axioms, order, subgroups, isomorphism', ref:'Y435 Groups'},
      {id:'fm-eigen', title:'Matrices: eigenvalues', short:'Eigenvectors, diagonalisation, Cayley–Hamilton', ref:'Y435 Matrices'},
      {id:'multivariable', title:'Multivariable calculus', short:'Surfaces, partial derivatives, stationary points', ref:'Y435 Multivariable'},
    ]},
  ]
},
{
  id:'maths', name:'Maths', code:'OCR MEI · H640', color:'#3f6b3f',
  blurb:'Pure maths across all three papers, with mechanics (Paper 1) and statistics (Paper 2).',
  groups:[
    { id:'pure', name:'Pure', sub:'All three papers', topics:[
      {id:'proof', title:'Proof', short:'Deduction, exhaustion, contradiction, counter-example', as:'part', ref:'Pure Proof'},
      {id:'algebra', title:'Algebra', short:'Indices, surds, quadratics, partial fractions', as:'part', ref:'Pure Algebra'},
      {id:'functions', title:'Functions', short:'Domain, range, composite and inverse', ref:'Pure Functions'},
      {id:'graphs', title:'Graphs and transformations', short:'Sketching and transforming curves', as:'part', ref:'Pure Graphs'},
      {id:'coordinate-geometry', title:'Coordinate geometry', short:'Lines, circles, parametric curves', as:'part', ref:'Pure Coord geom'},
      {id:'sequences-series', title:'Sequences and series', short:'Binomial expansion, AP, GP, sigma', as:'part', ref:'Pure Seq & series'},
      {id:'trigonometry', title:'Trigonometry', short:'Identities, radians, R form, small angles', as:'part', ref:'Pure Trig'},
      {id:'exp-log', title:'Exponentials and logarithms', short:'eˣ, ln x, log laws, modelling', as:true, ref:'Pure Exp & log'},
      {id:'differentiation', title:'Differentiation', short:'Rules, stationary points, implicit, parametric', as:'part', ref:'Pure Calculus'},
      {id:'integration', title:'Integration', short:'Areas, substitution, by parts, differential equations', as:'part', ref:'Pure Calculus'},
      {id:'numerical-methods', title:'Numerical methods', short:'Roots, iteration, Newton–Raphson, trapezium rule', ref:'Pure Numerical'},
      {id:'vectors', title:'Vectors', short:'Vectors in 2D and 3D', as:'part', ref:'Pure Vectors'},
    ]},
    { id:'mech', name:'Mechanics', sub:'Paper 1', topics:[
      {id:'models-kinematics', title:'Kinematics', short:'Motion graphs, suvat, calculus, 2D motion', as:'part', ref:'Mech Kinematics'},
      {id:'projectiles', title:'Projectiles', short:'Horizontal and vertical motion together', ref:'Mech Projectiles'},
      {id:'forces-newton', title:'Forces and Newton’s laws', short:'Resolving, friction, connected particles', as:'part', ref:'Mech Forces/Newton'},
      {id:'moments', title:'Rigid bodies and moments', short:'Moments, equilibrium, toppling', ref:'Mech Rigid bodies'},
    ]},
    { id:'stats', name:'Statistics', sub:'Paper 2', topics:[
      {id:'sampling-data', title:'Sampling and data', short:'Sampling methods, charts, averages, spread', as:true, ref:'Stats Sampling/Data'},
      {id:'probability', title:'Probability', short:'Venn diagrams, conditional probability', as:'part', ref:'Stats Probability'},
      {id:'binomial', title:'Discrete distributions and the binomial', short:'Probability distributions, B(n, p)', as:true, ref:'Stats Distributions'},
      {id:'normal', title:'The Normal distribution', short:'N(μ, σ²), standardising, approximations', ref:'Stats Distributions (2)'},
      {id:'hypothesis-testing', title:'Hypothesis testing', short:'Binomial, Normal mean, correlation', as:'part', ref:'Stats Hypothesis'},
    ]},
  ]
},
{
  id:'cs', name:'Computer Science', code:'AQA A-level · 7517', color:'#8a5a1c',
  blurb:'Paper 1 (on screen, C#): programming, data structures, algorithms, theory. Paper 2 (written): everything else.',
  groups:[
    { id:'p1', name:'Paper 1', sub:'On screen · C#', topics:[
      {id:'programming', title:'Programming fundamentals', short:'Data types, selection, iteration, subroutines', as:'part', ref:'4.1.1'},
      {id:'oop', title:'Programming paradigms and OOP', short:'Classes, inheritance, polymorphism', as:'part', ref:'4.1.2'},
      {id:'data-structures', title:'Data structures', short:'Arrays, files, stacks, queues', as:'part', ref:'4.2.1–4.2.3'},
      {id:'graphs-trees', title:'Graphs, trees, hash tables', short:'Graphs, trees, hash tables, dictionaries, vectors', ref:'4.2.4–4.2.8'},
      {id:'algorithms', title:'Algorithms', short:'Traversals, RPN, searching, sorting, Dijkstra', ref:'4.3'},
      {id:'abstraction', title:'Abstraction and automation', short:'Abstraction, decomposition, composition, software development', as:true, ref:'4.4.1 · 4.13'},
      {id:'fsm-languages', title:'Regular and context-free languages', short:'FSMs, sets, regular expressions, BNF', as:'part', ref:'4.4.2–4.4.3'},
      {id:'complexity', title:'Classification of algorithms', short:'Big-O, tractable, halting problem', ref:'4.4.4'},
      {id:'turing', title:'Turing machines', short:'A model of computation', ref:'4.4.5'},
    ]},
    { id:'p2', name:'Paper 2', sub:'Written', topics:[
      {id:'number-systems', title:'Number systems and bases', short:'Number sets, bases, units of information', as:true, ref:'4.5.1–4.5.3'},
      {id:'binary', title:'Binary numbers', short:'Two’s complement, fixed and floating point', as:'part', ref:'4.5.4'},
      {id:'coding', title:'Information coding', short:'ASCII, Unicode, parity, checksums', as:true, ref:'4.5.5'},
      {id:'representing-data', title:'Images, sound and compression', short:'Bitmaps, vectors, sampling, compression, encryption', as:'part', ref:'4.5.6'},
      {id:'hardware-software', title:'Hardware, software and translators', short:'OS, language levels, translators', as:true, ref:'4.6.1–4.6.3'},
      {id:'logic', title:'Logic gates and Boolean algebra', short:'Gates, circuits, adders, flip-flops, simplification', as:'part', ref:'4.6.4–4.6.5'},
      {id:'organisation', title:'Computer organisation', short:'Stored program, processor, FDE cycle', as:true, ref:'4.7.1–4.7.3'},
      {id:'assembly-io', title:'Assembly language and devices', short:'Instruction set, addressing, I/O and storage', as:'part', ref:'4.7.3–4.7.5'},
      {id:'consequences', title:'Consequences of computing', short:'Moral, ethical, legal and cultural issues', as:true, ref:'4.8'},
      {id:'communication', title:'Communication and networking', short:'Serial/parallel, topologies, wireless', as:true, ref:'4.9.1–4.9.2'},
      {id:'internet', title:'The Internet and TCP/IP', short:'Packets, security, TCP/IP, addressing', ref:'4.9.3–4.9.4'},
      {id:'databases', title:'Databases', short:'ER models, normalisation, SQL', ref:'4.10'},
      {id:'big-data', title:'Big Data', short:'Volume, velocity, variety, distributed processing', ref:'4.11'},
      {id:'functional', title:'Functional programming', short:'First-class functions, map, filter, fold', ref:'4.12'},
    ]},
  ]
}
];
