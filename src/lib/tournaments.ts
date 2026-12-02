export type OfficialProblem={id:string;moduleId:string;topicId:string;competition:'SMT'|'BMT';year:number;number:number;theme:string;skill:string;hint:string;problemUrl:string;solutionUrl:string;level:'Intro'|'Intermediate'|'Challenge'};
const links={
 smt25:['https://www.stanfordmathtournament.org/pdfs/smt2025/calculus-problems.pdf','https://www.stanfordmathtournament.org/pdfs/smt2025/calculus-solutions.pdf'],
 bmt25:['https://berkeley.mt/archives/bmt-2025/calculus-problems.pdf','https://berkeley.mt/archives/bmt-2025/calculus-solutions.pdf'],
 bmt24:['https://berkeley.mt/archives/bmt-2024/calculus-problems.pdf','https://berkeley.mt/archives/bmt-2024/calculus-solutions.pdf'],
 bmt23:['https://berkeley.mt/archives/bmt-2023/calculus-problems.pdf','https://berkeley.mt/archives/bmt-2023/calculus-solutions.pdf']
} as const;
function O(id:string,moduleId:string,topicId:string,source:keyof typeof links,number:number,theme:string,skill:string,hint:string,level:OfficialProblem['level']='Challenge'):OfficialProblem{
 const [problemUrl,solutionUrl]=links[source];const competition=source.startsWith('smt')?'SMT':'BMT';const year=Number(source.slice(-2))+2000;
 return {id,moduleId,topicId,competition,year,number,theme,skill,hint,problemUrl:problemUrl+'#page='+(source==='bmt23'?1:source==='smt25'?(number>=8?2:1):2),solutionUrl,level};
}
/** Tournament questions are catalogued by source and number; full statements and official solutions remain at the organizers' PDFs. */
export const officialProblems:OfficialProblem[]=[
 O('b24-1','limits','limits','bmt24',1,'Difference-of-cubes limit','Factor and cancel a removable singularity.','Try an algebraic identity before L’Hôpital.','Intro'),
 O('b25-3','limits','asymptotic','bmt25',3,'Large-input derivative limit','Differentiate a radical and compare leading terms.','Factor the dominant power of x.','Intro'),
 O('b25-4','limits','cancellation','bmt25',4,'Arctangent power limit','Translate a base approaching one into an exponential limit.','Take a logarithm before taking n→∞.','Intermediate'),
 O('s25-9','limits','coefficients','smt25',9,'Asymptotic Taylor coefficient','Analyze high derivative coefficients of a rational-logarithmic function.','Look at singularities and local expansions of the denominator.'),
 O('b24-2','differentiation','functional','bmt24',2,'Chain-rule identity','Differentiate a relation between two functions.','Apply the chain rule to the reflected argument.','Intro'),
 O('b24-3','differentiation','higher','bmt24',3,'Third derivative of a rational function','Partial fractions simplify high-order derivatives.','Decompose before differentiating.','Intermediate'),
 O('b24-4','differentiation','multiplicity','bmt24',4,'Single-contact exponential and radical','Use tangency to characterize a unique solution.','At an interior tangency, both value and derivative match.'),
 O('b25-1','differentiation','multiplicity','bmt25',1,'Polynomial equals its derivative','Solve a polynomial relation from its derivative.','Convert the condition into a factorizable quadratic.','Intro'),
 O('s25-3','differentiation','functional','smt25',3,'Coupled extrema of three cubics','Differentiate linked polynomial constraints.','At every local extremum the derivative vanishes.'),
 O('b23-1','differentiation','higher','bmt23',1,'Trigonometric derivative at an angle','Apply sine and cosine derivatives efficiently.','Differentiate first, simplify the angle second.','Intro'),
 O('b23-2','integration','symmetry','bmt23',2,'Symmetric polynomial integral','Parity eliminates odd powers after centering the interval.','Use u=x−2 to recognize odd terms.','Intro'),
 O('b23-9','integration','logtrig','bmt23',9,'Full-period trigonometric power integral','Use parity and trig identities to reduce a sixth power.','Check whether a full-period average is easier than expanding directly.','Intermediate'),
 O('b23-6','series','factorial','bmt23',6,'Series of reciprocals of high derivatives','Differentiate a reciprocal and find the factorial structure.','The nth derivative of 1/x is proportional to n!.'),
 O('b23-7','series','ogf','bmt23',7,'Linear recurrence with factorial weights','Solve a recurrence and convert to an exponential-type series.','Try the characteristic polynomial before summing.'),
 O('b23-10','series','integrals','bmt23',10,'Improper integral with a factorial-weighted trigonometric series','Swap an exponential generating series and an integral carefully.','Recognize the sine series as the imaginary part of an exponential.'),
 O('s25-1','integration','parts','smt25',1,'Optimizing accumulated rate','Choose a break point to minimize two integral contributions.','Relate the total to a convex function of the uninterrupted durations.'),
 O('s25-2','integration','logtrig','smt25',2,'Product of two exponential derivatives','Use trig identities after differentiating.','Try combining exponential factors with sin²x+cos²x.','Intermediate'),
 O('s25-4','integration','substitution','smt25',4,'Integral of an implicitly defined function','Change variables through a polynomial defining the function.','Substitute the polynomial that appears in the functional identity.'),
 O('b24-5','integration','floors','bmt24',5,'Integral with a floor and a limiting scale','Partition integer intervals and analyze dominant order.','On each unit interval, floor(x) is constant.'),
 O('b24-6','integration','substitution','bmt24',6,'Nested-radical definite integral','Use a sequence of substitutions to rationalize nested radicals.','Work from the innermost square root out.'),
 O('b24-7','integration','trigsub','bmt24',7,'Algebraic radical integral','Find a substitution that simplifies both radical factors.','Look for a fractional-linear substitution.'),
 O('b25-5','integration','floors','bmt25',5,'Improper floor-ceiling integral','Convert a floor/ceiling integrand into an alternating series.','Partition into consecutive unit intervals.'),
 O('b25-10','integration','logtrig','bmt25',10,'Logarithm of fourth powers of sine and cosine','Use identities and a classical log-trig integral.','First use sin⁴x+cos⁴x=1−(sin²2x)/2.'),
 O('s25-7','series','products','smt25',7,'Limit of an infinite product near a parameter','Take logarithms and telescope the resulting series.','After logs, investigate Σ1/[n(n+1)].'),
 O('b24-8','series','telescoping','bmt24',8,'Alternating rational series','Use partial fractions and alternating sums.','Try decomposing the cubic denominator.'),
 O('b24-9','series','monotone','bmt24',9,'Nonlinear recursive sequence','Study possible fixed points and iteration basins.','Find the three fixed points, then investigate stability.'),
 O('b24-10','series','sequences','bmt24',10,'Recursive arithmetic function and limiting mean','Unpack a parity-based recurrence before estimating a sum.','Check the behavior on powers of two and interpolate.'),
 O('b25-6','series','egf','bmt25',6,'Expected combinatorial count as parameter grows','Connect a distribution to a binomial generating function.','Write the expected value as a weighted binomial sum.'),
 O('b25-9','series','double','bmt25',9,'Partition sums and an optimization bound','Relate sums over arbitrary partitions to integral bounds.','Compare each increment with the integral of its derivative-like term.'),
];
