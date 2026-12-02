export type ResourceLevel = 'Foundation' | 'Core' | 'Advanced' | 'Practice' | 'Tournament';
export type StudyResource = { id:string; title:string; url:string; level:ResourceLevel; description:string; howToUse:string };
export type ResourceTopic = { title:string; refs:string[] };
export type ResourceModule = { id:string; title:string; topics:ResourceTopic[] };
export const studyResources:StudyResource[] = [
  {
    "id": "smt",
    "title": "SMT official past tests",
    "url": "https://www.stanfordmathtournament.org/past-tests/problems",
    "level": "Tournament",
    "description": "Original SMT Calculus papers and solutions",
    "howToUse": "Attempt after learning the technique; check the original wording and diagram."
  },
  {
    "id": "bmt",
    "title": "BMT official individual rounds",
    "url": "https://berkeley.mt/archives/bmt/individual-round/",
    "level": "Tournament",
    "description": "Original BMT Calculus focus papers and solutions",
    "howToUse": "Attempt on a timer, then compare with the official solution."
  },
  {
    "id": "paul",
    "title": "Paul’s Online Math Notes",
    "url": "https://tutorial.math.lamar.edu/",
    "level": "Foundation",
    "description": "Detailed examples in single-variable calculus, multivariable calculus and ODEs",
    "howToUse": "Best for refreshing a specific standard technique before contest variations."
  },
  {
    "id": "clp",
    "title": "UBC CLP Calculus Textbooks",
    "url": "https://personal.math.ubc.ca/~CLP/index.html",
    "level": "Core",
    "description": "Free calculus texts with exercises, rigorous explanations and solutions",
    "howToUse": "Use for deeper calculus proofs and challenging practice."
  },
  {
    "id": "mit1",
    "title": "MIT OCW 18.01SC — Single Variable Calculus",
    "url": "https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/",
    "level": "Foundation",
    "description": "Complete independent-study course with lectures, problems and solutions",
    "howToUse": "Select specific sessions to close gaps in derivatives, integration, Taylor or optimization."
  },
  {
    "id": "mit2",
    "title": "MIT OCW 18.02SC — Multivariable Calculus",
    "url": "https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/",
    "level": "Core",
    "description": "Multivariable derivatives, integrals, coordinate changes and geometry",
    "howToUse": "Prefer sessions and recitation problems corresponding to the target topic."
  },
  {
    "id": "mit3",
    "title": "MIT OCW 18.03SC — Differential Equations",
    "url": "https://ocw.mit.edu/courses/18-03sc-differential-equations-fall-2011/",
    "level": "Core",
    "description": "First-order and linear ODEs, Laplace transforms, convolution and stability",
    "howToUse": "Use as main course for Module 5 and selected Module 6 concepts."
  },
  {
    "id": "analysis",
    "title": "MIT OCW 18.100B (2025) — Real Analysis",
    "url": "https://ocw.mit.edu/courses/18-100b-real-analysis-spring-2025/",
    "level": "Advanced",
    "description": "Rigorous sequences, power series, uniform convergence and differentiation",
    "howToUse": "Only when a problem needs hypotheses, limiting interchanges or sharp proofs."
  },
  {
    "id": "numerical",
    "title": "MIT OCW 18.330 — Numerical Analysis",
    "url": "https://ocw.mit.edu/courses/18-330-introduction-to-numerical-analysis-spring-2012/",
    "level": "Advanced",
    "description": "Fixed-point iterations, local convergence and numerical methods",
    "howToUse": "For multiplier and convergence-rate ideas, not required for every recurrence."
  },
  {
    "id": "open2",
    "title": "OpenStax Calculus Volume 2",
    "url": "https://openstax.org/details/books/calculus-volume-2",
    "level": "Foundation",
    "description": "Integration methods, improper integrals and series",
    "howToUse": "Use worked examples and section exercises to drill standard prerequisites."
  },
  {
    "id": "open3",
    "title": "OpenStax Calculus Volume 3",
    "url": "https://openstax.org/details/books/calculus-volume-3",
    "level": "Foundation",
    "description": "Polar curves, multiple integrals, partial derivatives and constrained extrema",
    "howToUse": "Use relevant sections as targeted background rather than reading every chapter."
  },
  {
    "id": "open3jac",
    "title": "OpenStax — Change of Variables in Multiple Integrals",
    "url": "https://openstax.org/books/calculus-volume-3/pages/5-7-change-of-variables-in-multiple-integrals",
    "level": "Core",
    "description": "Specific change-of-variable and Jacobian tutorial with practice",
    "howToUse": "Focus on transformed region, integrand and absolute Jacobian."
  },
  {
    "id": "open3lag",
    "title": "OpenStax — Lagrange Multipliers",
    "url": "https://openstax.org/books/calculus-volume-3/pages/4-8-lagrange-multipliers",
    "level": "Core",
    "description": "Constrained-extremum method with geometric examples",
    "howToUse": "Check boundary and singular constraint cases separately."
  },
  {
    "id": "open3polar",
    "title": "OpenStax — Polar Coordinates",
    "url": "https://openstax.org/books/calculus-volume-3/pages/1-3-polar-coordinates",
    "level": "Foundation",
    "description": "Polar parametrization, conversion and curves",
    "howToUse": "Use for curve geometry before polar area and arc length."
  },
  {
    "id": "open2series",
    "title": "OpenStax — Power Series and Functions",
    "url": "https://openstax.org/books/calculus-volume-2/pages/6-1-power-series-and-functions",
    "level": "Foundation",
    "description": "Power-series representation and radius of convergence",
    "howToUse": "Use for baseline series skills, then tackle coefficient-based contest problems."
  },
  {
    "id": "open2trig",
    "title": "OpenStax — Trigonometric Substitution",
    "url": "https://openstax.org/books/calculus-volume-2/pages/3-3-trigonometric-substitution",
    "level": "Foundation",
    "description": "Standard trigonometric substitutions and radicals",
    "howToUse": "Build substitution fluency before reciprocal or parameter tricks."
  },
  {
    "id": "libordinary",
    "title": "LibreTexts — Generating Functions",
    "url": "https://math.libretexts.org/Bookshelves/Combinatorics_and_Discrete_Mathematics/Applied_Discrete_Structures_%28Doerr_and_Levasseur%29/08%3A_Recursion_and_Recurrence_Relations/8.05%3A_Generating_Functions",
    "level": "Core",
    "description": "Ordinary generating functions and recurrence equations",
    "howToUse": "Practice turning coefficient identities into rational functions."
  },
  {
    "id": "libexp",
    "title": "LibreTexts — Exponential Generating Functions",
    "url": "https://math.libretexts.org/Bookshelves/Combinatorics_and_Discrete_Mathematics/Combinatorics_and_Graph_Theory_%28Guichard%29/03%3A_Generating_Functions/3.03%3A_Exponential_Generating_Functions",
    "level": "Core",
    "description": "Exponential generating functions and factorial normalization",
    "howToUse": "Use for n!, factorial-weighted sums and counting recurrences."
  },
  {
    "id": "wolframleib",
    "title": "MathWorld — Leibniz Integral Rule",
    "url": "https://mathworld.wolfram.com/LeibnizIntegralRule.html",
    "level": "Advanced",
    "description": "Differentiation under the integral sign including varying bounds",
    "howToUse": "Read for a compact formula reference; validate boundary and regularity conditions."
  },
  {
    "id": "mitconv",
    "title": "MIT 18.03SC — Convolution",
    "url": "https://ocw.mit.edu/courses/18-03sc-differential-equations-fall-2011/pages/unit-iii-fourier-series-and-laplace-transform/convolution/",
    "level": "Core",
    "description": "Convolution and Green’s formula",
    "howToUse": "Connect polynomial-kernel integral equations with differential equations."
  },
  {
    "id": "stat110",
    "title": "Harvard Stat 110 — Probability",
    "url": "https://stat110.hsites.harvard.edu/",
    "level": "Core",
    "description": "Conditioning, expectation, discrete and continuous random variables",
    "howToUse": "Use for probability setup, indicators, waiting times and recursion."
  },
  {
    "id": "mitprob",
    "title": "MIT 6.041SC — Probabilistic Systems",
    "url": "https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/",
    "level": "Advanced",
    "description": "Joint distributions, conditional expectation and probabilistic models",
    "howToUse": "Strengthen multistep probability problems beyond textbook integration."
  },
  {
    "id": "evan",
    "title": "Evan Chen — Recommended Olympiad Readings",
    "url": "https://web.evanchen.cc/recommend.html",
    "level": "Advanced",
    "description": "References on mathematical problem-solving and inequalities",
    "howToUse": "Use as a book-discovery guide rather than a stand-alone calculus tutorial."
  },
  {
    "id": "aops",
    "title": "Art of Problem Solving — Free Resources",
    "url": "https://artofproblemsolving.com/resources/index.php",
    "level": "Foundation",
    "description": "Algebraic transformations, combinatorics and contest problem-solving habits",
    "howToUse": "Helpful when the obstacle is algebra, geometry or clever counting rather than calculus."
  },
  {
    "id": "knill",
    "title": "Oliver Knill — Mathematics Lecture Notes",
    "url": "https://people.math.harvard.edu/~knill/teach/index.html",
    "level": "Advanced",
    "description": "Collections of notes in dynamical systems, multivariable geometry and probability",
    "howToUse": "Optional deep dives into recurrent iteration and geometric methods."
  },
  {
    "id": "mit1problems",
    "title": "MIT 18.01SC — Problem Sets",
    "url": "https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/resources/problem-sets/",
    "level": "Practice",
    "description": "University exercises on differentiation, integration and elementary optimization",
    "howToUse": "Choose a problem set to strengthen a weak prerequisite."
  },
  {
    "id": "mit2problems",
    "title": "MIT 18.02SC — Problem Sets",
    "url": "https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/resources/problem-sets/",
    "level": "Practice",
    "description": "Multivariable problems and selected exam-style exercises",
    "howToUse": "Work after reading M7 or related M8 lessons."
  },
  {
    "id": "realnotes",
    "title": "MIT 18.100B — Lecture Notes",
    "url": "https://ocw.mit.edu/courses/18-100b-real-analysis-spring-2025/pages/lecture-notes/",
    "level": "Advanced",
    "description": "Proofs of sequence, series and uniform convergence theorems",
    "howToUse": "Consult precise hypotheses before exchanging limits and integrals."
  },
  {
    "id": "trigint",
    "title": "OpenStax Calculus 2 — Integration Techniques",
    "url": "https://openstax.org/books/calculus-volume-2/pages/3-introduction",
    "level": "Foundation",
    "description": "Overview of trigonometric integrals, substitutions and partial fractions",
    "howToUse": "Build method recognition and fluency."
  }
];
export const resourceModules:ResourceModule[] = [
  {
    "id": "limits",
    "title": "Limits, Taylor Series & Asymptotics",
    "topics": [
      {
        "title": "Algebraic and trigonometric limit methods",
        "refs": [
          "paul",
          "mit1",
          "clp"
        ]
      },
      {
        "title": "L’Hôpital’s rule and indeterminate forms",
        "refs": [
          "mit1",
          "open2"
        ]
      },
      {
        "title": "Taylor theorem, remainder and asymptotics",
        "refs": [
          "clp",
          "analysis",
          "open2series"
        ]
      },
      {
        "title": "Series multiplication, composition and coefficient extraction",
        "refs": [
          "open2series",
          "clp"
        ]
      },
      {
        "title": "High-order derivatives and coefficient recurrences",
        "refs": [
          "open2series",
          "libordinary"
        ]
      },
      {
        "title": "Big-O, little-o and leading cancellation",
        "refs": [
          "analysis",
          "realnotes"
        ]
      },
      {
        "title": "Stirling, factorial growth and logarithmic asymptotics",
        "refs": [
          "analysis",
          "clp"
        ]
      },
      {
        "title": "Laplace method, Gamma and asymptotic integrals",
        "refs": [
          "analysis",
          "clp"
        ]
      },
      {
        "title": "Uniform estimates and parameter-dependent limits",
        "refs": [
          "realnotes",
          "analysis"
        ]
      },
      {
        "title": "Generalized binomial expansions",
        "refs": [
          "open2series",
          "libordinary"
        ]
      },
      {
        "title": "Competition synthesis and proofs",
        "refs": [
          "smt",
          "bmt",
          "aops"
        ]
      }
    ]
  },
  {
    "id": "differentiation",
    "title": "Advanced Differentiation & Functional Identities",
    "topics": [
      {
        "title": "Implicit and logarithmic differentiation",
        "refs": [
          "mit1",
          "paul"
        ]
      },
      {
        "title": "Parametric differentiation and curve geometry",
        "refs": [
          "mit1",
          "open3"
        ]
      },
      {
        "title": "Higher derivatives and generalized Leibniz rule",
        "refs": [
          "clp",
          "mit1"
        ]
      },
      {
        "title": "Inverse function derivatives and higher-order inverses",
        "refs": [
          "clp",
          "analysis"
        ]
      },
      {
        "title": "Differentiating functional equations",
        "refs": [
          "analysis",
          "clp"
        ]
      },
      {
        "title": "Derivative recurrences and coefficient identities",
        "refs": [
          "open2series",
          "libordinary"
        ]
      },
      {
        "title": "Tangency, multiple roots and discriminants",
        "refs": [
          "open3",
          "aops"
        ]
      },
      {
        "title": "Functional iteration and derivative chains",
        "refs": [
          "numerical",
          "knill"
        ]
      },
      {
        "title": "Faà di Bruno and repeated-composition structure",
        "refs": [
          "analysis",
          "libexp"
        ]
      },
      {
        "title": "Competition synthesis and proofs",
        "refs": [
          "smt",
          "bmt",
          "evan"
        ]
      }
    ]
  },
  {
    "id": "integration",
    "title": "Advanced Integration",
    "topics": [
      {
        "title": "Strategic substitutions and algebraic decomposition",
        "refs": [
          "paul",
          "clp"
        ]
      },
      {
        "title": "Integration by parts and reduction formulas",
        "refs": [
          "open2",
          "mit1"
        ]
      },
      {
        "title": "Partial fractions",
        "refs": [
          "trigint",
          "paul"
        ]
      },
      {
        "title": "Trigonometric and rationalizing substitutions",
        "refs": [
          "open2trig",
          "clp"
        ]
      },
      {
        "title": "Improper integrals and convergence",
        "refs": [
          "open2",
          "analysis"
        ]
      },
      {
        "title": "Definite-integral reflection and symmetry",
        "refs": [
          "clp",
          "aops"
        ]
      },
      {
        "title": "Reciprocal substitutions",
        "refs": [
          "clp",
          "aops"
        ]
      },
      {
        "title": "Parameter-dependent integrals and the Feynman trick",
        "refs": [
          "wolframleib",
          "clp"
        ]
      },
      {
        "title": "Leibniz rule for moving bounds",
        "refs": [
          "wolframleib",
          "mit1"
        ]
      },
      {
        "title": "Floor and ceiling integrands",
        "refs": [
          "analysis",
          "aops"
        ]
      },
      {
        "title": "Logarithmic trigonometric and Beta–Gamma integrals",
        "refs": [
          "clp",
          "analysis"
        ]
      },
      {
        "title": "Polar substitutions beyond single-variable integration",
        "refs": [
          "mit2",
          "open3jac"
        ]
      },
      {
        "title": "Competition synthesis and proofs",
        "refs": [
          "smt",
          "bmt",
          "clp"
        ]
      }
    ]
  },
  {
    "id": "series",
    "title": "Sequences, Series & Infinite Products",
    "topics": [
      {
        "title": "Sequence convergence and Cauchy criterion",
        "refs": [
          "analysis",
          "realnotes"
        ]
      },
      {
        "title": "Monotone bounded sequences",
        "refs": [
          "analysis",
          "realnotes"
        ]
      },
      {
        "title": "Telescoping and summation by parts",
        "refs": [
          "paul",
          "libordinary"
        ]
      },
      {
        "title": "Series convergence tests",
        "refs": [
          "open2",
          "analysis"
        ]
      },
      {
        "title": "Conditional convergence and rearrangement",
        "refs": [
          "analysis",
          "realnotes"
        ]
      },
      {
        "title": "Power series and interval of convergence",
        "refs": [
          "open2series",
          "clp"
        ]
      },
      {
        "title": "Ordinary generating functions",
        "refs": [
          "libordinary",
          "aops"
        ]
      },
      {
        "title": "Exponential generating functions",
        "refs": [
          "libexp"
        ]
      },
      {
        "title": "Factorial-weighted sums and differential operators",
        "refs": [
          "libexp",
          "libordinary"
        ]
      },
      {
        "title": "Infinite products and logarithmic transforms",
        "refs": [
          "analysis",
          "realnotes"
        ]
      },
      {
        "title": "Double sums and Fubini–Tonelli issues",
        "refs": [
          "analysis",
          "mitprob"
        ]
      },
      {
        "title": "Interchanging infinite sums and integrals",
        "refs": [
          "realnotes",
          "analysis"
        ]
      },
      {
        "title": "Uniform versus pointwise convergence",
        "refs": [
          "realnotes"
        ]
      },
      {
        "title": "Euler–Maclaurin and harmonic-number asymptotics",
        "refs": [
          "analysis",
          "clp"
        ]
      },
      {
        "title": "Competition synthesis and proofs",
        "refs": [
          "smt",
          "bmt"
        ]
      }
    ]
  },
  {
    "id": "equations",
    "title": "Differential Equations & Integral Equations",
    "topics": [
      {
        "title": "Separable ODEs",
        "refs": [
          "mit3",
          "paul"
        ]
      },
      {
        "title": "First-order linear ODEs and integrating factors",
        "refs": [
          "mit3",
          "paul"
        ]
      },
      {
        "title": "Exact equations and Bernoulli ODEs",
        "refs": [
          "mit3",
          "paul"
        ]
      },
      {
        "title": "Second- and higher-order linear ODEs",
        "refs": [
          "mit3"
        ]
      },
      {
        "title": "Characteristic roots: repeated, complex",
        "refs": [
          "mit3"
        ]
      },
      {
        "title": "Initial-value problems and uniqueness",
        "refs": [
          "mit3",
          "analysis"
        ]
      },
      {
        "title": "Derivative functional equations",
        "refs": [
          "mit3",
          "clp"
        ]
      },
      {
        "title": "Integral equations reducible to ODEs",
        "refs": [
          "mit3",
          "mitconv"
        ]
      },
      {
        "title": "Convolution-style integrals",
        "refs": [
          "mitconv"
        ]
      },
      {
        "title": "Laplace transforms, annihilators and Green’s functions",
        "refs": [
          "mit3",
          "mitconv"
        ]
      },
      {
        "title": "Volterra equations and power-series methods",
        "refs": [
          "mitconv",
          "open2series"
        ]
      },
      {
        "title": "Competition synthesis and proofs",
        "refs": [
          "smt",
          "bmt"
        ]
      }
    ]
  },
  {
    "id": "recurrences",
    "title": "Nonlinear Recurrences & Fixed-Point Iteration",
    "topics": [
      {
        "title": "Recursive sequences and fixed-point candidates",
        "refs": [
          "analysis",
          "numerical"
        ]
      },
      {
        "title": "Local stability and attracting/repelling fixed points",
        "refs": [
          "numerical",
          "knill"
        ]
      },
      {
        "title": "Invariant intervals and boundedness",
        "refs": [
          "analysis",
          "numerical"
        ]
      },
      {
        "title": "Monotone iterative sequences",
        "refs": [
          "analysis",
          "realnotes"
        ]
      },
      {
        "title": "Oscillations and two-cycles",
        "refs": [
          "numerical",
          "knill"
        ]
      },
      {
        "title": "Iterated exponentials and infinite towers",
        "refs": [
          "analysis",
          "numerical"
        ]
      },
      {
        "title": "Functional iteration and asymptotic rates",
        "refs": [
          "numerical",
          "analysis"
        ]
      },
      {
        "title": "Conjugacy and exact linearization",
        "refs": [
          "numerical",
          "knill"
        ]
      },
      {
        "title": "Neutral fixed points and higher-order expansion",
        "refs": [
          "analysis",
          "numerical"
        ]
      },
      {
        "title": "Competition synthesis and proofs",
        "refs": [
          "smt",
          "bmt"
        ]
      }
    ]
  },
  {
    "id": "m7-multivariable",
    "title": "Multivariable Calculus",
    "topics": [
      {
        "title": "Double integrals and iterated order",
        "refs": [
          "mit2",
          "open3"
        ]
      },
      {
        "title": "Nonrectangular regions and bounds",
        "refs": [
          "mit2",
          "open3"
        ]
      },
      {
        "title": "Polar-coordinate integration",
        "refs": [
          "open3",
          "mit2"
        ]
      },
      {
        "title": "Jacobians and transformation determinants",
        "refs": [
          "open3jac",
          "mit2"
        ]
      },
      {
        "title": "General change-of-variables theorem",
        "refs": [
          "open3jac",
          "mit2"
        ]
      },
      {
        "title": "Elliptical coordinate substitutions",
        "refs": [
          "open3jac",
          "mit2"
        ]
      },
      {
        "title": "Volumes under surfaces",
        "refs": [
          "open3",
          "mit2"
        ]
      },
      {
        "title": "Partial derivatives and unconstrained optimization",
        "refs": [
          "mit2",
          "open3"
        ]
      },
      {
        "title": "Lagrange multipliers and constrained extrema",
        "refs": [
          "open3lag",
          "mit2"
        ]
      },
      {
        "title": "Competition synthesis and proofs",
        "refs": [
          "smt",
          "bmt",
          "mit2problems"
        ]
      }
    ]
  },
  {
    "id": "m8-geometric",
    "title": "Geometric Calculus",
    "topics": [
      {
        "title": "Related rates",
        "refs": [
          "mit1",
          "open3"
        ]
      },
      {
        "title": "Tangency of curves and contact",
        "refs": [
          "clp",
          "mit1"
        ]
      },
      {
        "title": "Repeated-root and discriminant methods",
        "refs": [
          "aops",
          "clp"
        ]
      },
      {
        "title": "Polar curves and polar area",
        "refs": [
          "open3polar",
          "open3"
        ]
      },
      {
        "title": "Swept regions and geometric envelopes",
        "refs": [
          "mit2",
          "knill"
        ]
      },
      {
        "title": "Volumes of revolution",
        "refs": [
          "mit1",
          "clp"
        ]
      },
      {
        "title": "Geometric optimization",
        "refs": [
          "mit1",
          "open3lag"
        ]
      },
      {
        "title": "Rotated coordinate systems",
        "refs": [
          "mit2",
          "open3jac"
        ]
      },
      {
        "title": "Areas of unions and intersections",
        "refs": [
          "clp",
          "mit2"
        ]
      },
      {
        "title": "Symmetry-based geometric integration",
        "refs": [
          "clp",
          "open3"
        ]
      },
      {
        "title": "Arc length and curvature",
        "refs": [
          "open3",
          "mit2"
        ]
      },
      {
        "title": "Competition synthesis and proofs",
        "refs": [
          "smt",
          "bmt",
          "mit1problems"
        ]
      }
    ]
  },
  {
    "id": "m9-probability",
    "title": "Probability, Geometric Probability & Expected Value",
    "topics": [
      {
        "title": "Discrete probability and expectation",
        "refs": [
          "stat110",
          "aops"
        ]
      },
      {
        "title": "Continuous random variables and PDFs",
        "refs": [
          "stat110",
          "mitprob"
        ]
      },
      {
        "title": "CDFs and transformations",
        "refs": [
          "stat110",
          "mitprob"
        ]
      },
      {
        "title": "Continuous expectation and variance",
        "refs": [
          "stat110",
          "mitprob"
        ]
      },
      {
        "title": "Joint probability distributions",
        "refs": [
          "mitprob",
          "stat110"
        ]
      },
      {
        "title": "Geometric probability using areas",
        "refs": [
          "stat110",
          "open3"
        ]
      },
      {
        "title": "Change of variables for random variables",
        "refs": [
          "mitprob",
          "open3jac"
        ]
      },
      {
        "title": "Conditional expectation",
        "refs": [
          "stat110",
          "mitprob"
        ]
      },
      {
        "title": "Law of total expectation",
        "refs": [
          "stat110"
        ]
      },
      {
        "title": "Recursive expectation",
        "refs": [
          "stat110",
          "libordinary"
        ]
      },
      {
        "title": "Stopping times and expected waiting times",
        "refs": [
          "stat110",
          "mitprob"
        ]
      },
      {
        "title": "Optimization of expected values",
        "refs": [
          "stat110",
          "open3lag"
        ]
      },
      {
        "title": "Competition synthesis and proofs",
        "refs": [
          "smt",
          "bmt"
        ]
      }
    ]
  },
  {
    "id": "m10-optimization",
    "title": "Optimization, Convexity & Inequalities",
    "topics": [
      {
        "title": "Local and global extrema",
        "refs": [
          "mit1",
          "open3"
        ]
      },
      {
        "title": "Optimization with implicit constraints",
        "refs": [
          "open3lag",
          "mit2"
        ]
      },
      {
        "title": "Mean Value Theorem applications",
        "refs": [
          "mit1",
          "analysis"
        ]
      },
      {
        "title": "Convexity and concavity",
        "refs": [
          "clp",
          "analysis"
        ]
      },
      {
        "title": "Derivative bounds and Lipschitz estimates",
        "refs": [
          "analysis",
          "realnotes"
        ]
      },
      {
        "title": "Integral inequalities",
        "refs": [
          "analysis",
          "clp"
        ]
      },
      {
        "title": "Sharp bounds and equality conditions",
        "refs": [
          "evan",
          "analysis"
        ]
      },
      {
        "title": "Pointwise functional optimization",
        "refs": [
          "analysis",
          "clp"
        ]
      },
      {
        "title": "Optimization over families of functions",
        "refs": [
          "analysis",
          "mit2"
        ]
      },
      {
        "title": "Jensen’s inequality",
        "refs": [
          "stat110",
          "evan"
        ]
      },
      {
        "title": "Cauchy–Schwarz and AM–GM applications",
        "refs": [
          "evan",
          "aops"
        ]
      },
      {
        "title": "Competition synthesis and proofs",
        "refs": [
          "smt",
          "bmt"
        ]
      }
    ]
  }
];
