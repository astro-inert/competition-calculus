import { studyGuides as originalStudyGuides, type StudyGuide } from './curriculum';

/** Expanded internal study materials for the ten-module competition calculus course.
 * No external resource-link changes; retains existing foundational content.
 * Added sheets use the website's existing Markdown + KaTeX renderer.
 */
const prereqSections: StudyGuide["sections"] = [
  {
    "title": "Algebraic substitutions and structured identities",
    "body": "**Baseline.** Be able to factor $a^n-b^n$, rationalize nested radicals, perform polynomial long division, complete squares, handle repeated factors in partial fractions, and track the domain of an inverse substitution. Recognize invariants under $x\\leftrightarrow1/x$ and $x\\leftrightarrow a-x$.\n\n**Key transformations.** For $x>0$, $x+x^{-1}\\ge2$; $x^2+x^{-2}=(x+x^{-1})^2-2$. For $u=x+1/x$, solve $x=(u\\pm\\sqrt{u^2-4})/2$ and explicitly choose a branch. If $p(x)$ is a polynomial, $p(x)-p(a)$ is divisible by $x-a$. If $p(a)=p'(a)=0$, then $(x-a)^2$ divides $p(x)$.\n\n**Worked example.** Minimize $x^2+x^{-2}$ for $x>0$: it equals $(x-x^{-1})^2+2\\ge2$, equality at $x=1$. This is sharper and shorter than differentiating.\n\n**Readiness tests.** Can you derive $\\tan(x/2)$ substitution identities? Can you decompose $1/(x^2-1)^2$ into partial fractions? Can you show $\\sqrt{a+h}-\\sqrt a=h/(\\sqrt{a+h}+\\sqrt a)$ before invoking Taylor?"
  },
  {
    "title": "Advanced trigonometry, complex numbers and rotations",
    "body": "**Memorize.** Addition, double-angle, half-angle, product-to-sum and sum-to-product identities; $e^{i\\theta}=\\cos\\theta+i\\sin\\theta$; roots of unity; $\\sin^2\\theta+\\cos^2\\theta=1$. For polar geometry, $x=r\\cos\\theta$, $y=r\\sin\\theta$; angles are in radians.\n\n**Rotations.** With $\\begin{pmatrix}x\\\\y\\end{pmatrix}=\\begin{pmatrix}\\cos\\phi&-\\sin\\phi\\\\\\sin\\phi&\\cos\\phi\\end{pmatrix}\\begin{pmatrix}u\\\\v\\end{pmatrix}$, the determinant is $1$, so rotation preserves planar area. A rotated positive definite quadratic form can be diagonalized by an orthogonal change of coordinates.\n\n**Geometry.** A chord subtending central angle $\\theta$ in a circle of radius $R$ has length $2R\\sin(\\theta/2)$; sector area is $R^2\\theta/2$. The law of cosines is $c^2=a^2+b^2-2ab\\cos C$. Use perpendicular projections to turn tangency conditions into algebra.\n\n**Check yourself.** Derive $\\int_0^{2\\pi}\\cos^2(n\\theta)\\,d\\theta=\\pi$ for nonzero integer $n$ and identify why the $n=0$ case differs."
  },
  {
    "title": "Polynomials, multiplicity, discriminants and tangency",
    "body": "**Core.** A polynomial $P$ has a root of multiplicity at least $m$ at $a$ iff $P^{(j)}(a)=0$ for $0\\le j<m$. A quadratic has a repeated real root iff its discriminant vanishes. To enforce tangency between smooth curves $y=f(x)$ and $y=g(x)$, require $f(a)=g(a)$ and $f'(a)=g'(a)$.\n\n**Common trap.** Equal function values and slopes establish first-order contact but may not suffice to classify higher-order contact or global intersection counts. For an implicit curve $F(x,y)=0$, the tangent slope $-F_x/F_y$ requires $F_y\\ne0$; vertical tangent and singular points need separate investigation.\n\n**Worked example.** A line $y=mx+b$ tangent to $y=x^2$ gives $x^2-mx-b=0$ with discriminant $m^2+4b=0$. Therefore $b=-m^2/4$, equivalently the line at $a=m/2$ is $y=2ax-a^2$."
  },
  {
    "title": "Sequences, sums, combinatorics and generating-function algebra",
    "body": "**Sums.** Know finite geometric sums, $\\sum_{k=1}^n k$, $\\sum k^2$, binomial coefficients, factorial identities, and telescoping. Know the coefficient convention $[x^n]F(x)$ and Cauchy products: $[x^n](AB)=\\sum_{k=0}^na_kb_{n-k}$.\n\n**Generating tools.** For $|x|<1$, $\\sum_{n\\ge0}x^n=1/(1-x)$; $\\sum nx^n=x/(1-x)^2$; and $\\sum_{n\\ge0}\\binom{n+r-1}{r-1}x^n=(1-x)^{-r}$ for positive integer $r$. Exponential generating functions use $\\sum a_nx^n/n!$ and behave differently under products. Distinguish formal power-series identities from analytic convergence claims.\n\n**Counting.** Combinations $\\binom nk$ select subsets; multinomial coefficients count arrangements with repeated symbols; inclusion-exclusion counts unions. Indicator variables turn combinatorial counts into expectation: $E[\\sum I_i]=\\sum P(I_i=1)$ without independence.\n\n**Mini-problem.** Find $[x^5](1-x)^{-3}$: $\\binom72=21$. Explain why this is a combinations problem, not a differentiation problem."
  },
  {
    "title": "Coordinate and analytic geometry",
    "body": "**Lines and circles.** Point-line distance is $|Ax_0+By_0+C|/\\sqrt{A^2+B^2}$. A circle has equation $(x-h)^2+(y-k)^2=R^2$. An ellipse $x^2/a^2+y^2/b^2=1$ has area $\\pi ab$. Intersections of disks may be solved with chord geometry and/or integration.\n\n**Parametric curves.** If $\\mathbf r(t)=(x(t),y(t))$, speed is $\\sqrt{x'^2+y'^2}$ and area under a suitable oriented curve can be $\\int y\\,dx$; signed area in a closed curve can be computed by $\\frac12\\oint(x\\,dy-y\\,dx)$. Track orientation, retracing and self-intersection.\n\n**Vectors and determinants.** $u\\cdot v=|u||v|\\cos\\theta$. In two dimensions, $\\det(u,v)=u_1v_2-u_2v_1$ is signed parallelogram area. In change of variables, absolute Jacobian determines the area scale.\n\n**Mini-problem.** The image of $u^2+v^2\\le1$ under $x=2u+v$, $y=u+3v$ has area $5\\pi$ because the linear map's determinant is $5$."
  },
  {
    "title": "Probability foundations before calculus",
    "body": "**Discrete probability.** Count equally likely outcomes before using $P(A)=|A|/|\\Omega|$. Distinguish independence $P(A\\cap B)=P(A)P(B)$ from mutual exclusivity $P(A\\cap B)=0$. Conditional probability $P(A\\mid B)=P(A\\cap B)/P(B)$ requires $P(B)>0$.\n\n**Continuous probability.** A density $f$ is nonnegative and integrates to one; $P(a\\le X\\le b)=\\int_a^bf(x)\\,dx$. For a uniform point in a measurable region $R$, the probability of a subregion $A$ is $\\operatorname{area}(A\\cap R)/\\operatorname{area}(R)$, not generally a ratio of boundary lengths.\n\n**Expectation.** $E[X]=\\sum xp(x)$ (discrete) or $\\int xf(x)\\,dx$ (continuous). For nonnegative $X$, $E[X]=\\int_0^\\infty P(X>t)\\,dt$ when well-defined. To compute expected waiting time, define states and use first-step conditioning.\n\n**Mini-problem.** Toss a fair coin until the first heads; $E[T]=1+\\frac12E[T]$, hence $E[T]=2$. Explain why the state resets after tails."
  },
  {
    "title": "Inequalities, convexity and equality conditions",
    "body": "**Core inequalities.** AM–GM for nonnegative terms; Cauchy–Schwarz for sums and integrals; Hölder and Young as optional extensions. Jensen: $f(\\sum w_ix_i)\\le\\sum w_if(x_i)$ for convex $f$, $w_i\\ge0$, $\\sum w_i=1$. For concave $f$, reverse the inequality.\n\n**Sharpness.** To prove a bound $F(x)\\le C$ is optimal, establish both the inequality and an admissible equality case (or extremizing sequence). State whether the domain is closed and whether extrema are achieved; a supremum need not be a maximum.\n\n**Worked example.** $\\log$ is concave; for $x_i>0$, $\\frac1n\\sum\\log x_i\\le\\log(\\frac1n\\sum x_i)$, which exponentiates to geometric mean $\\le$ arithmetic mean. Equality occurs when all $x_i$ coincide.\n\n**Pitfalls.** Jensen requires a probability-weighted average. Cauchy equality requires proportional vectors/functions almost everywhere. Tangent-line bounds for convex functions are lower bounds; chord bounds are upper bounds."
  },
  {
    "title": "Proof habits, convergence and error control",
    "body": "**Before any calculation.** Specify the domain, relevant regularity (continuity, differentiability, integrability), and whether the expression is finite. Avoid silently interchanging a limit with a sum/integral, or dividing by a quantity that might vanish.\n\n**Core theorem toolkit.** Intermediate Value Theorem, Mean Value Theorem, Extreme Value Theorem on compact sets, monotone convergence of bounded real sequences, comparison and Cauchy criteria for series, dominated/uniform convergence where appropriate.\n\n**Asymptotics.** $f=O(g)$ means $|f|\\le C|g|$ locally; $f=o(g)$ means $f/g\\to0$ where meaningful; $f\\sim g$ means $f/g\\to1$. Leading terms can cancel, so $f\\sim g$ and $h\\sim k$ do not imply $f-h\\sim g-k$.\n\n**Proof structure.** First show existence or convergence; then identify candidates; then prove uniqueness or global optimality; finally check endpoints, exceptional cases and equality. For recurrences, an equation $L=f(L)$ determines candidate limits but does not establish that the sequence converges."
  }
];

const sheetsSections: StudyGuide["sections"] = [
  {
    "title": "Module 1 — Limits, Taylor series and asymptotics",
    "body": "| Recognition | Formula / first move |\n|---|---|\n| Radical difference | Multiply by conjugate |\n| $0/0$ with smooth functions | Taylor to first noncanceling term; L'Hôpital if hypotheses hold |\n| Large powers $(1+a_n)^{b_n}$ | Take logs: $b_n\\log(1+a_n)$ |\n| High derivative at zero | $f^{(n)}(0)=n![x^n]f(x)$ for analytic $f$ |\n| Factorial ratios | $n!\\sim\\sqrt{2\\pi n}(n/e)^n$ |\n| $e^{n\\phi(x)}$ integral | Localize near maximum of $\\phi$; check endpoint/interior cases |\n\n**Standard local series.** $e^x=1+x+x^2/2+x^3/6+O(x^4)$, $\\log(1+x)=x-x^2/2+x^3/3+O(x^4)$, $\\sin x=x-x^3/6+O(x^5)$, $\\cos x=1-x^2/2+O(x^4)$. Generalized binomial: $(1+x)^\\alpha=\\sum_{n\\ge0}\\binom\\alpha n x^n$ for $|x|<1$.\n\n**Critical check.** State the asymptotic variable, expansion point, and remainder order. For $f^{(n)}(0)=n![x^n]f$, analyticity is essential; smoothness alone is not enough."
  },
  {
    "title": "Module 2 — Advanced differentiation and functional identities",
    "body": "| Recognition | Formula / first move |\n|---|---|\n| $F(x,y)=0$ | $y'=-F_x/F_y$ when $F_y\\ne0$ |\n| $y=f^{-1}(x)$ | $g'(f(a))=1/f'(a)$ |\n| Product $n$th derivative | $(fg)^{(n)}=\\sum_{k=0}^n\\binom nk f^{(k)}g^{(n-k)}$ |\n| Parametric $x(t),y(t)$ | $dy/dx=y'/x'$ if $x'\\ne0$ |\n| $f(x+y)$ functional relation | Differentiate in one variable; substitute a convenient value |\n| Tangent parameter | Solve equality of values and first derivatives |\n\n**Inverse derivatives.** $g''(f(a))=-f''(a)/(f'(a))^3$; $g'''(f(a))=(3(f''(a))^2-f'(a)f'''(a))/(f'(a))^5$.\n\n**Higher parametric derivative.** $d^2y/dx^2=(x'y''-y'x'')/(x')^3$. **Iterates:** $(f^{\\circ n})'(x)=\\prod_{j=0}^{n-1}f'(f^{\\circ j}(x))$. Verify differentiability and nonzero denominators."
  },
  {
    "title": "Module 3 — Advanced integration",
    "body": "| Recognition | Formula / first move |\n|---|---|\n| $\\int f(x)\\,dx$ with product | Integration by parts: $\\int u\\,dv=uv-\\int v\\,du$ |\n| $\\int_a^b f(x)\\,dx$ with symmetry | Test $x\\mapsto a+b-x$ |\n| Positive $x$, reciprocal pattern | Test $x\\mapsto1/t$ with reversed limits |\n| $I(\\lambda)=\\int f(x,\\lambda)dx$ | Differentiate under integral with justification |\n| Moving endpoints | Leibniz rule with boundary terms |\n| Trig rational function | $t=\\tan(x/2)$, $\\sin x=2t/(1+t^2)$ |\n\n**Leibniz.** $\\frac d{dt}\\int_{a(t)}^{b(t)}f(x,t)\\,dx=f(b(t),t)b'(t)-f(a(t),t)a'(t)+\\int_{a(t)}^{b(t)}\\partial_tf(x,t)\\,dx$ when permitted.\n\n**Improper convergence.** Near zero, $\\int_0^1x^{-p}dx$ converges iff $p<1$; at infinity, $\\int_1^\\infty x^{-p}dx$ converges iff $p>1$. Check singularities separately; principal values are not ordinary improper integrals.\n\n**Useful anchors.** $\\int_0^{\\pi/2}\\log\\sin x\\,dx=-\\frac\\pi2\\log2$. $\\int_0^\\infty e^{-ax^2}dx=\\frac12\\sqrt{\\pi/a}$ for $a>0$."
  },
  {
    "title": "Module 4 — Sequences, series and infinite products",
    "body": "| Recognition | Formula / first move |\n|---|---|\n| Recurrence $a_{n+1}=f(a_n)$ | Find invariant interval and convergence before solving $L=f(L)$ |\n| $\\sum a_n$ | Check term limit, positivity, absolute convergence, suitable tests |\n| Power series | Ratio/root test; examine boundary points separately |\n| $\\sum n^kr^n$ | Apply $D=x\\,d/dx$ to $1/(1-x)$ |\n| $\\sum a_nx^n/n!$ | Exponential generating function |\n| $\\prod(1+a_n)$ | Take logarithms only when factors positive; test $\\sum\\log(1+a_n)$ |\n\n**Core identities.** $\\sum_{n\\ge0}x^n=1/(1-x)$, $\\sum_{n\\ge1}nx^n=x/(1-x)^2$, $\\sum_{n\\ge1}n^2x^n=x(1+x)/(1-x)^3$ for $|x|<1$.\n\n**Rearrangement.** Absolute convergence permits arbitrary rearrangements. A conditionally convergent real series may change sum when rearranged. Tonelli for nonnegative summands; absolute integrability/summability or suitable domination for Fubini-type swaps. Uniform convergence is sufficient for exchanging limits and integrals on a compact interval under standard hypotheses."
  },
  {
    "title": "Module 5 — Differential and integral equations",
    "body": "| Equation | Method |\n|---|---|\n| $y'=g(x)h(y)$ | Separate variables; check constant solutions lost in division |\n| $y'+P(x)y=Q(x)$ | $\\mu=e^{\\int P}$; $(\\mu y)'=\\mu Q$ |\n| $y'+Py=Qy^n$, $n\\ne0,1$ | $v=y^{1-n}$, plus special zero solutions |\n| $ay''+by'+cy=0$ | Characteristic polynomial $ar^2+br+c$ |\n| Repeated root $r$ | $e^{rx},xe^{rx}$ |\n| Complex roots $\\alpha\\pm i\\beta$ | $e^{\\alpha x}\\cos\\beta x$, $e^{\\alpha x}\\sin\\beta x$ |\n| $y(x)=g(x)+\\int_0^x(x-t)^m y(t)\\,dt$ | Differentiate $m+1$ times, track initial conditions |\n\n**Convolution.** $(f*g)(x)=\\int_0^x f(x-t)g(t)\\,dt$ for causal functions. Its Laplace transform is $\\mathcal L\\{f*g\\}=\\mathcal L\\{f\\}\\mathcal L\\{g\\}$ when transforms exist.\n\n**Guardrail.** Differentiate an integral equation only if justified, and verify any solution of the resulting ODE in the original equation. ODEs can have extra solutions when initial/integral constraints were dropped."
  },
  {
    "title": "Module 6 — Nonlinear recurrences and fixed-point iteration",
    "body": "| Recognition | Method |\n|---|---|\n| $x_{n+1}=f(x_n)$ | Find domain, invariant interval, candidates $f(L)=L$ |\n| $|f'(L)|<1$ | Locally attracting fixed point |\n| $|f'(L)|>1$ | Locally repelling fixed point |\n| $|f'(L)|=1$ | First-order test inconclusive; expand further |\n| Decreasing $f$ | Investigate even/odd subsequences and $f\\circ f$ |\n| Two-cycle $(a,b)$ | $(f\\circ f)'(a)=f'(a)f'(b)$ |\n| Neutral convergence | Analyze $e_{n+1}=e_n-ce_n^p+o(e_n^p)$ |\n\n**Neutral rate.** If $e_n>0\\to0$, $c>0$, $p>1$, and $e_{n+1}=e_n-ce_n^p+o(e_n^p)$, then $e_n\\sim[c(p-1)n]^{-1/(p-1)}$.\n\n**Iterated exponentials.** For $x_{n+1}=a^{x_n}$ with the usual real positive tower starting at $x_0=1$, convergence occurs for $e^{-e}\\le a\\le e^{1/e}$; boundary behavior needs separate analysis. Do not conclude convergence solely from existence of a fixed point."
  },
  {
    "title": "Module 7 — Multivariable calculus and changes of variables",
    "body": "| Recognition | Formula / first move |\n|---|---|\n| Integrate over $D$ | Draw $D$, choose order, write correct bounds |\n| Radial/circular region | $x=r\\cos\\theta$, $y=r\\sin\\theta$; $dA=r\\,dr\\,d\\theta$ |\n| $x=x(u,v),y=y(u,v)$ | $dA=|\\det \\partial(x,y)/\\partial(u,v)|\\,du\\,dv$ |\n| Ellipse $x^2/a^2+y^2/b^2\\le1$ | Set $x=au$, $y=bv$; Jacobian $ab$ |\n| Optimize $f$ subject to $g=c$ | $\\nabla f=\\lambda\\nabla g$ at regular interior constraint points |\n| Stationary point | Hessian test for local type; separately prove global claim |\n\n**Volume under surface.** $V=\\iint_D f(x,y)\\,dA$ when $f\\ge0$ and the volume is bounded above by $z=f(x,y)$ over $D$.\n\n**Pitfalls.** Jacobian is absolute, not signed, for area integrals; map should be one-to-one (or account for multiplicity). Boundary and singular constrained points may defeat a naive Lagrange-only approach."
  },
  {
    "title": "Module 8 — Geometric calculus",
    "body": "| Recognition | Formula / first move |\n|---|---|\n| Related rates | Express one variable in terms of others before differentiating in time |\n| Tangent to $F(x,y)=0$ | $dy/dx=-F_x/F_y$ where $F_y\\ne0$ |\n| Polar area | $A=\\frac12\\int_\\alpha^\\beta r(\\theta)^2\\,d\\theta$ for singly traced region |\n| Arc length $x(t),y(t)$ | $L=\\int\\sqrt{x'^2+y'^2}\\,dt$ |\n| Polar arc length | $L=\\int\\sqrt{r^2+(dr/d\\theta)^2}\\,d\\theta$ |\n| Disk/washer | $V=\\pi\\int(R^2-r^2)\\,dx$ |\n| Cylindrical shells | $V=2\\pi\\int(\\text{radius})(\\text{height})\\,dx$ |\n| Envelope of $F(x,y,t)=0$ | Solve $F=0$ and $\\partial_tF=0$, then verify genuine envelope |\n\n**Curvature.** $\\kappa=|x'y''-y'x''|/(x'^2+y'^2)^{3/2}$ for a regular plane curve; for $y=f(x)$, $\\kappa=|f''|/(1+(f')^2)^{3/2}$.\n\n**Pitfalls.** Check self-intersections and orientation in polar area, correct rotation axis in volume, and endpoints or singularities in geometric optimization."
  },
  {
    "title": "Module 9 — Probability and expected value",
    "body": "| Recognition | Formula / first move |\n|---|---|\n| Discrete expectation | $E[X]=\\sum_x xp(x)$ |\n| Density $f$ | $F(x)=\\int_{-\\infty}^xf(t)dt$; $E[g(X)]=\\int g(x)f(x)dx$ |\n| Variance | $\\operatorname{Var}(X)=E[X^2]-(E[X])^2$ |\n| Joint density | $f_X(x)=\\int f_{X,Y}(x,y)dy$ |\n| Condition on event/state | $E[X]=\\sum_iP(A_i)E[X\\mid A_i]$ for a partition |\n| Random point in region | Favorable area / total area |\n| Waiting time | Write first-step expectation equations using correct state memory |\n\n**Transforms.** If $Y=g(X)$ is monotone differentiable with inverse $h$, $f_Y(y)=f_X(h(y))|h'(y)|$. If branches are multiple, sum contributions from each inverse branch.\n\n**Indicator trick.** For count $N=\\sum I_i$, $E[N]=\\sum P(I_i=1)$ even without independence. **Tail sum:** for nonnegative integer-valued $N$, $E[N]=\\sum_{k\\ge1}P(N\\ge k)$.\n\n**Pitfalls.** A density is not itself a probability; do not integrate outside support; check independence before multiplying probabilities."
  },
  {
    "title": "Module 10 — Optimization, convexity and inequalities",
    "body": "| Recognition | Formula / first move |\n|---|---|\n| $f$ on compact interval | Check critical points and endpoints |\n| $f$ under $g=c$ | Lagrange multipliers plus boundaries/singularities |\n| $f''\\ge0$ | Convex; tangents below graph, chords above graph |\n| $|f'|\\le M$ | $|f(x)-f(y)|\\le M|x-y|$ via MVT |\n| Weighted sums of $f(x_i)$ | Jensen, with convexity direction checked |\n| Integral of product | Integral Cauchy–Schwarz |\n| Pointwise bounded functional | Optimize integrand independently only if choices really independent |\n\n**Jensen.** $f(\\sum_iw_ix_i)\\le\\sum_iw_if(x_i)$ for convex $f$, $w_i\\ge0$, $\\sum_iw_i=1$. **Hermite–Hadamard.** For convex $f$ on $[a,b]$, $f((a+b)/2)\\le\\frac1{b-a}\\int_a^bf(x)dx\\le(f(a)+f(b))/2$.\n\n**Cauchy–Schwarz.** $(\\int_a^bfg)^2\\le(\\int_a^bf^2)(\\int_a^bg^2)$ when square-integrable. **Sharpness.** Always show equality (or an extremizing sequence) and verify constraints, endpoints and unattained limits."
  },
  {
    "title": "Cross-module technique selector",
    "body": "| You see | Try first | Related module |\n|---|---|---|\n| High derivative / coefficient | Power series | M1, M2, M4 |\n| Non-elementary parameter integral | Differentiate under integral sign | M3 |\n| Factorial-weighted sum | EGF or $x\\,d/dx$ | M4 |\n| Convolution integral equation | Differentiate / Laplace transform | M5 |\n| Dynamical iteration limit | Invariant interval + stability | M6 |\n| Rotated ellipse region | Linear transform + Jacobian | M7 |\n| Moving tangent / envelope | Implicit equations + parameter derivative | M8 |\n| Random geometry | Uniform area ratio or joint density | M9 |\n| Best constant / inequality | Convexity + equality analysis | M10 |\n| Geometric expectation | M8 area together with M9 probability | M8–M9 |\n| Integral inequality | M3 techniques with M10 bounds | M3–M10 |\n\n**Decision rule.** Use the least machinery that exposes the structure, then state precisely why the step is legitimate. The hardest problems often combine two or three rows."
  },
  {
    "title": "Master rigor and error-prevention checklist",
    "body": "1. Write the domain and all exceptional values before algebraic cancellation or division.\n2. Track branches and monotonicity for substitutions, inverses and transformations.\n3. State differentiability and regularity before using MVT, Taylor, Leibniz or implicit differentiation.\n4. Distinguish ordinary improper integrals from principal values and ensure every singular endpoint converges.\n5. Do not exchange infinite sums, limits, derivatives and integrals without justification.\n6. Prove iterative convergence; solving $f(L)=L$ provides candidate limits only.\n7. Put the factor $r$ in polar integrals and the absolute Jacobian in general changes of variables.\n8. For continuous distributions, verify nonnegative density and total mass one; check support and branches.\n9. For optimization, check boundaries and constrained singularities, then prove global optimality.\n10. For a sharp inequality, prove the inequality and identify exact equality or a limiting extremizer.\n11. For geometric curves, verify orientation, tracing multiplicity, endpoints and self-intersection.\n12. For an ODE derived from an integral equation, substitute the result back into the original equation.\n13. For contest solutions, show a complete argument, not only a numeric expression."
  }
];

const workflowSections: StudyGuide["sections"] = [
  {
    "title": "Study workflow and spaced review for all ten modules",
    "body": "**Step 1: Prerequisite diagnostic.** Before starting each module, test the corresponding algebra, geometry, series or probability prerequisites. If a technique is rusty, use the focused prerequisite section rather than rereading all of precalculus.\n\n**Step 2: Technique recognition.** For each lesson, summarize the trigger pattern, method, hypotheses and one counterexample to misusing the method. Work an example with the solution hidden.\n\n**Step 3: Practice ladder.** Attempt easier original questions, then unfamiliar mixed-module questions, and only then official SMT/BMT questions. Write down the first observation that unlocked each solution.\n\n**Step 4: Timed review.** Reattempt missed problems after a short delay and then at a longer interval. Maintain an error log: recognition, setup/domain, algebra, theorem validity, proof, or time management.\n\n**Step 5: Tournament simulation.** Use original official PDFs, the organizer's time limits and a separate answer-checking phase. Note that an official answer key can contain errors; independently validate doubtful conclusions.\n\n**Step 6: Update your sheets.** Only add facts you repeatedly need or keep forgetting. Formula sheets are recognition guides, not substitutes for proof and problem solving."
  }
];

export const studyGuides: StudyGuide[] = originalStudyGuides
  .filter(guide => guide.id !== 'prerequisites-7-10')
  .map(guide => {
    if (guide.id === 'prerequisites') return {
      ...guide,
      title: 'Necessary Sub-Calculus Mathematics — Complete Prerequisites',
      intro: 'A complete prerequisite guide for **Modules 1–10**. Begin with the diagnostic sections relevant to your current module; do not treat this as a memorization checklist.',
      sections: [...guide.sections, ...prereqSections],
    };
    if (guide.id === 'sheets') return {
      ...guide,
      title: 'Competition Calculus — Formula & Decision Sheets (Modules 1–10)',
      intro: 'Module-specific formulas, technique-recognition tables, necessary hypotheses and error checks. These expand the original compact reference sheets.',
      sections: [...sheetsSections, ...guide.sections.filter(s => s.title !== 'Recommended study sequence')],
    };
    if (guide.id === 'method') return {
      ...guide,
      sections: [...guide.sections, ...workflowSections],
    };
    return guide;
  });
