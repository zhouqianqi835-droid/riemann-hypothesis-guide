## Lib/Speed.lean | 1–77
- 1–10. Imports Mathlib and describes three elaboration optimizations. The claim about compiling with these removed is a comment, not a theorem checked here.
- 11–48. Resets many existing instance priorities to 20, delaying expensive searches involving algebraic structures, maps, topologies and other broadly matching goals. The instances remain available.
- 49–70. A single command suppresses the variable-head warning and uses opposing simp tags to remove frequently attempted conditional rewrites for importers. This changes default automation, preserving the lemmas.
- 71–77. A priority 1001 reflexive equivalence rewrites IsEmpty to a synonym, stopping recursive simp searches for empty-type side conditions.

## Lib/Base.lean | 1–17
- 1–10. Imports the shared speed settings and takes a semiring of arbitrary universe.
- 11–17. Under StarRing and finite row and column indices, star_mulVec then dotProduct_mulVec move B to the second argument as its conjugate transpose. No positivity or square shape is needed.

## Lib/General/NumberTheory/ImaginaryQuadraticField.lean | 1–588
- 1–49. Imports embeddings and the different, previews the character, norm and splitting results, and sets up a noncomputable section with prime subtype evidence.
- 50–77. For prime d defines integer chiK via the quadratic character and identifies its values with (n/d). For nonzero N, change both levels to N*d and cast to complex before multiplication. entireL removes the principal pole by a special branch. The constant uses the level-one twist at 1 and takes the real part of its logarithmic derivative.
- 78–86. Coprime nonzero orders give lcm equal to the product. Multiplicativity of φ and cyclotomic irreducibility force a number field containing both primitive roots to have degree at least φ(d)φ(n).
- 87–121. Defines PrimeSevenModEight and adjoins i√d inside ℂ. Squaring gives −d and integrality, hence finite dimension even before congruence assumptions. The stronger prime class implies d ≡ 3 modulo 4, which excludes zero.
- 122–145. Negativity precludes a rational square, making the monic quadratic minimal. Degree two and impossibility of a real embedding give exactly one infinite place.
- 146–168. The power basis lifts any square root of −d in a characteristic-zero field. For prime d ≡ 3 modulo 4, the value at −1 certifies nontriviality and makes the primitive additive character's quadratic Gauss sum square to −d.
- 169–203. Establishes exact divisibility by four, quadratic and CM instances and complex conjugation on the generator. The infinite-place product computes absolute norm as squared modulus, then injectivity in ℂ identifies the principal ideal norm with y times its conjugate.
- 204–236. The monic polynomial X²−X+(d+1)/4 gives integral β. Exact division and the generator square prove conjugate β = 1−β and the product identity. Twice β minus one supplies the integral square root.
- 237–267. Under PrimeSevenModEight, irrationality by imaginary parts forces β to generate the quadratic field. Its polynomial derivative squares to −d, so the prime-in-square criterion and the different lemma give both the different and full integral generation. Closes the field section.
- 268–301. In a general number field, lying over supplies a nonzero prime above p. Membership gives residue characteristic p and translates membership of every natural cast into divisibility.
- 302–337. Compare residue cardinalities using inertia degree and vector-space dimension. Injectivity of p-powers identifies these, and Frobenius order plus quotient surjectivity yields one f with q=p^f and a divisibility test for every n using all integral lifts.
- 338–353. Convert principal ideal membership into ideal divisibility. Prime divisors of one or two prime factors identify precisely the possible places, allowing repetitions.
- 354–390. For prime d ≡ 7 modulo 8 preserve the root equation by maps and handle 2 via the supplementary law. For odd p, reciprocity with d/2 rounded down odd and Euler's criterion give χ(p)=x^(p−1) in characteristic p whenever x²=−d.
- 391–418. Induct on n using Frobenius fixing integer casts. Its nth iterate multiplies the radical by χ(p)^n. Invertibility of 2 for odd p recovers the formula for β.
- 419–434. primeNorm chooses p² only for symbol −1. For two primes equality gives symbol zero, and unequal primes give ±1.
- 435–462. From q^o=1 modulo 2^(s+1), o positive, get odd q. Choose a matching sign modulo four and double o to eliminate that sign. Lifting the exponent and cancelling one in extended multiplicities yields the disjunction of divisibilities at cost one power of two.
- 463–484. Requiring |q|>1 ensures both candidate products are nonzero. Bound 2^s by the absolute value of whichever is divisible, then by (|q|+1)o.
- 485–518. For the 7 modulo 8 prime case translate q=p to Frobenius acting trivially. Integral generation and adjoin induction reduce this to a single test on β.
- 519–545. At 2 evenness of (d+1)/4 makes β idempotent and χ(2)=1. For odd p the root vanishes precisely at p=d. Distinguishing ±1 then shows degree one iff χ(p)≠−1, including ramification.
- 546–568. With only d ≡ 3 modulo 4, factor (p) by a chosen place and use norm p². A unit cofactor gives inertia of degree two, otherwise both norms are p and the other ideal is prime.
- 569–588. Package a second place J valid for all membership tests. Reuse w when inert. Equality J=w is also allowed for the degree-one factorization, so this enumeration does not assert two distinct places.

## Lib/Analytic/PolyaVinogradov.lean | 1–205
- 1–26. Imports zero symmetry, limits scope to initial sums, fixes a nonzero modulus and complex Dirichlet character.
- 27–40. For primitive χ, two Fourier transforms evaluated at −1 give q. Expanding the transform and using the conjugate Gauss sum gives its squared norm, hence norm √q.
- 41–59. Lower bounds for sine and cosine on the first quadrant and double angle bound the root-of-unity chord below by 4x(1−x) when x=k.val/q.
- 60–84. For nonzero frequency, 0<x<1 justifies division. Bound the geometric numerator by 2 and use the chord bound to get q/2 times the two reciprocal distances, independent of X.
- 85–119. Primitive χ and q≠1 remove frequency zero. Inverse Fourier expansion, unit character bound and Gauss norm reduce to a symmetric harmonic sum. Enlarge representatives to 0 through q using nonnegativity and zero inverse, reflect and cancel q, yielding √q(1+log q).
- 120–133. Cover positive divisors by those at most the integer square root and their complements. Counting the union costs at most 2√r, also valid for the empty divisor set at zero.
- 134–153. Without requiring q nonzero, express an induced character at v by the Möbius sum over divisors of gcd(v,r), q=M r. Coprimality with both factors and vanishing at nonunits justify the sieve.
- 154–179. Positive d indexes multiples by e≤X/d. For q nonzero exchange v and divisor sums, then multiplicativity yields coefficients μ(d)ψ(d) against shorter initial sums.
- 180–205. Nonprincipal χ rules out inducing conductor M=1. Each coefficient has norm at most one and log M≤log q. The divisor count times the primitive estimate costs 2√q(1+log q) for every natural X.

## Lib/Analytic/DirichletTheta.lean | 1–527
- 1–47. Imports the character bound and defines real parity weights, a positive-index Gaussian sum, its √u normalization and the weight's Mellin transform. Establishes measurability separately from convergence.
- 48–66. A measurable function bounded by D exp(−t) on t>0 is locally integrable, bounded at zero and exponentially small at infinity. Mellin convergence and differentiability follow for Re s>0.
- 67–92. Bound complex powers by endpoint powers on opposite sides of t=1. Their two integrable majorants give one upper bound for the entire strip 1/2≤Re s≤2 at arbitrary height for the given function.
- 93–107. Both parity powers are bounded by t+1≤exp t. Completing a quadratic with π>3 and exp 1<3 leaves 3 exp(−2t).
- 108–133. Coefficients of modulus at most one allow geometric domination with ratio exp(−2t). Bounding the denominator below by t exp(−t) gives summability and 3 exp(−t)/t for t>0.
- 134–160. Normalization replaces the denominator by √t. On any tail starting at r>0 one can freeze denominators at r to integrate the norm against du/u.
- 161–183. Absorb √t as a complex power to shift the normalized Mellin argument by −1/2. A separate square substitution turns the exponent into (s+k)/2 and costs a factor 1/2.
- 184–194. Evaluate the weight transform using a one-term Gaussian series, giving Gammaℝ(s+j)/2 in the positive half-plane.
- 195–227. For Re s>1 write the sum as t^j F(t²). Pointwise summability follows at √u and coefficient summability by the real p-series. Termwise integration cancels n^j and converts the positive-index sum into an LSeries with zero zeroth term.
- 228–251. Restore the normalized shift. The Möbius-weighted character remains bounded and its LSeries multiplies L to one in Re s>1, giving the reciprocal formula there.
- 252–264. Matched parity makes the product even. Vanishing at zero and an assumed integer HasSum reduce to twice the positive series without needing a nonzero modulus.
- 265–290. Apply even and odd kernel functional equations at t² and its inverse for each real shift. The odd case needs I/t on the sine kernel to recover the linear factor. Both convergent sums share a real value up to I^j t.
- 291–310. Exponential decay gives holomorphy and strip boundedness for the weight transform. Nonvanishing of Gammaℝ gives a positive lower bound only on each chosen compact subset of Re s>0.
- 311–332. Reindex a residue class by the injection m↦a+qm, extending by zero outside its range. Add the finitely many class identities.
- 333–356. Match exponential phases to the additive character, sum the dual formulas with weights Φ(a), then divide by q to recover inverse DFT normalization.
- 357–394. For nonprincipal χ matching j, Poisson at shift a/q and scale qt works classwise. Parity transfers to the inverse transform and character cancellation kills its constant term. Halving both series and taking norms removes the phase without requiring primitivity.
- 395–416. Primitivity identifies inverse DFT with the conjugate character times a Gauss sum divided by q. Its norm and the real weight give symmetry under t↦1/(qt) after √t normalization, only in absolute value.
- 417–441. Use the elementary bound for t≥1 and the inverse transform for t≤1, whose coefficients are averages of bounded terms. This gives 3qe exp(−t) even for imprimitive nonprincipal characters of matching parity.
- 442–475. The last bound supplies holomorphy of the transform. Equality with the L-function product near 2 extends by connectedness throughout Re s>0. Transfer absolute convergence separately to obtain HasMellin at s−1/2.
- 476–487. Positive inversion with fixed point r exchanges (0,r) and (r,∞) by strict decrease and involutivity.
- 488–527. At s=1/2 obtain integrability of the normalized norm against du/u. For primitive χ apply the injective change of variables below 1/√q. The Jacobian cancels the measure factor and symmetry identifies both pieces up to a null endpoint, giving twice the upper tail.

## Lib/Analytic/QuadraticTwist.lean | 1–837
- 1–58. Imports theta and entire L theory, outlines detection, mean square, counting and selection. The target is a fixed modulus and box, with a saving over counting all candidate primes.
- 59–84. Define J as the tail above 1/T of the two theta norms against du/u, and the mollifier as the shifted truncated transform with Möbius coefficients. Bounded coefficients and T>0 justify splitting J, and both terms are nonnegative.
- 85–107. Express the mollifier as a Mellin transform of a cut-off Gaussian sum. The bound 3T exp(−u) gives holomorphy in Re s>0 and boundedness on the full closed strip, potentially depending on T.
- 108–132. On the half line Re z=1/2 the power has norm 1/u including the measure factor, so J dominates the mollifier. At Re z=2 the √u factor cancels the trivial theta denominator.
- 133–176. On the right boundary the reciprocal formula identifies the missing integral on (0,1/T]. Bound it by 3/T and the completed product by 3, then use L nonvanishing to factor the discrepancy and get 9/T.
- 177–197. For primitive nonprincipal χ of matching parity, q≤T² puts the fold point above 1/T. The full transform norm on the left boundary costs at most 2J by enlarging the folded tail.
- 198–235. Choose C=9+G² for each parity before δ,T,q,χ,s. Under J≤T^(2δ) and T≥1 the discrepancy Γ_j L times the mollifier minus Γ_j² has boundary bounds C T^(4δ) and C/T.
- 236–253. Check differentiability on the closure and boundedness throughout the strip via the three Mellin bounds. Auxiliary bounds can depend on χ,T since they only establish applicability of interpolation.
- 254–269. At a zero with 1/2+9δ≤Re s≤1 the discrepancy has norm |Γ_j|². Right weight at least 6δ gives exponent 4δ−weight(1+4δ)≤−2δ.
- 270–299. A positive compact lower bound on |Γ_j| up to fixed height H contradicts that decay. Excluding Re s≥1, for fixed parity, δ>0 and H all sufficiently large T simultaneously force J>T^(2δ) for every qualifying conductor, character and zero.
- 300–321. Jacobi trichotomy bounds modified coefficients. Construct a character realizing the symbol by induction on prime factors, with the evaluation assertion conditional on nonzero modulus.
- 322–355. For odd nonsquare m write m=c²pb with pb squarefree. Principality on units would cancel the square contribution and force the twist of the b-symbol by the coprime odd prime p to be principal, a contradiction.
- 356–386. Factor out the sign at −1 and apply Pólya–Vinogradov. For the nonsquare odd part of n≠0 absorb the logarithm at cost 2(1+2/δ)n^(1/2+δ/2) uniformly over initial lengths.
- 387–417. Trade exponential decay for x^(−A) for any A>0 at cost 3 A^A. Two weights with normalization u cost its square times u^(1−2A)(nm)^(−A).
- 418–449. Seal finite sums locally. For σ>1/2 a summable triple product with exponent −2σ is grouped by fibers. A gcd decomposition of kn and a square root of knm supplies a triple kn=ab², m=ac² in the required fiber.
- 450–476. A square odd part makes nm or 2nm square by the parity of the 2-adic valuation. Sum both majorants with correction 2^σ for the second.
- 477–512. Construct one summable pair bound before choosing T>0 and u≥1/T. For square odd part use at most T² terms and weight exponent 1/2+δ, paying T² u^(−2δ).
- 513–527. For nonsquare odd part use weight exponent 3/2+δ and the character bound. The spare u^(−2) costs at most T², leaving a summable product with exponent −1−δ/2.
- 528–572. Expand the mean square by absolutely summable products with conjugates. Multiplicativity of odd parts and symbols isolates the v sum before taking norms. Summing the majorant gives C T² u^(−2δ) for all bounded α with C chosen using only j and δ.
- 573–611. Cauchy–Schwarz over the full range of positive v through floor(T²) gives √C T² u^(−δ). Interchange the finite sum and integrals and integrate the power to obtain √C T^(2+δ)/δ.
- 612–625. Apply the same bound to α and αμ, doubling the constant for the sum of J.
- 626–641. At prime d ≡ 7 modulo 8 remove powers of two using (2/d)=1. Reciprocity absorbs the sign into −d for every positive index.
- 642–665. Twisting a primitive ψ by a coprime odd prime character preserves primitivity at level Md. Removing each factor gives conductor divisibilities and coprimality forces both factors into the new conductor.
- 666–705. IsPrimeWithTwistZero stores primality and one witness in the box. For fixed primitive ψ choose the opposite parity once. Reciprocity and detection force a large tail for each qualifying bad d, while every other tail is nonnegative.
- 706–721. Charge T^(2δ) per such prime, enlarge to all positive v≤T², and divide the mean bound by that charge. The eventual count is at most C T^(2−δ).
- 722–764. Badness allows a different character per prime. For fixed N and class with the required prime congruence and coprimality, choose primitive inducing data for each ξ. Take T=√(NX) and combine finitely many eventual bounds, paying N^(1−δ/2) times the sum of constants.
- 765–788. Verify the union cover. Each conductor M divides N so Md≤NX, and nonvanishing Euler factors in positive real part transfer the zero to the primitive twist. The count is O(X^(1−δ/2)), with no asserted uniformity as N or H varies.
- 789–817. For invertible class and β>1/2, first reduce β≥1 to 3/4 then set δ=(β−1/2)/9. Negating simultaneous selection would make every class prime bad since no twist is principal.
- 818–837. The indicator count forces absolute convergence at 1−δ/4 and then convergence with a logarithmic weight at 1. This contradicts divergence of the class prime sum. One prime works for every ξ and point in this fixed box, without a numerical cutoff or progression PNT.

## Lib/Analytic/PrimeNumberTheorem/LFunctionGrowth.lean | 1–388
- 1–33. Imports entire L theory and sets up a bounded remainder transform. The target estimate uses the square of a logarithmic scale for the regularized function.
- 34–60. On t>1 dominate by C t^(−Re s−1), integrable for Re s>0 with integral C/Re s. Measurability is supplied to the convergence lemma separately from the norm estimate.
- 61–89. Cut the remainder off below 1 and interpret its transform at −s as a Mellin integral. Boundedness, local integrability and vanishing near zero supply the endpoint conditions for holomorphy.
- 90–117. The residue-class average has norm at most one and vanishes for nonprincipal χ. Translation and a bijection of representatives compute every complete block.
- 118–148. Center the initial sums to make them periodic. Fewer than N remaining terms of norm at most two plus the fractional-part correction cost at most 2N for real x≥0.
- 149–174. For A>0 and Re s≥1+1/A, compare termwise with the real zeta series. Its nonnegative remainder gives the bound 1+A even without a nonzero-level instance here.
- 175–199. Define regularL by dividing entireL by s only for the principal character. It is holomorphic on Re s>0, and equals LSeries times (s−δ)/s on Re s>1 for the principal indicator δ.
- 200–210. Squared distances give |s−δ|≤|s| on Re s≥1/2 for either indicator.
- 211–247. Split partial sums into κt and a measurable bounded remainder. The absolute character sum grows at most linearly, permitting partial summation for Re z>1. The main integral gives κ/(z−1) and the remainder gives Φ.
- 248–276. Principality cancels the pole or κ vanishes. Agreement near 2 and analyticity extend regularL=κ+Φ(z)(z−δ) to Re z>0. Apply the transform estimate to get 1+4N|s| when Re s≥1/2.
- 277–293. For ℓ≥1 and Re s>1, recovering LSeries costs 2ℓ provided principal characters are evaluated at least 1/ℓ from 1.
- 294–323. Under ℓ≥10^10, N≤exp ℓ, Re s≥1−1/ℓ and |s|≤3 exp ℓ, divide by z−s+2. Its norm is at least one on the chosen strip of width 1/3. Linear growth gives the global strip bound exp(3ℓ) for the quotient.
- 324–352. The right edge at Re s+2/ℓ permits the series bound 1+ℓ. Check continuity through the boundary and boundedness to interpolate with left weight 6/ℓ.
- 353–363. Left cost drops to exp(18)≤3^18, right cost stays at most 1+ℓ. Restoring the denominator at s costs two, absorbed into ℓ².
- 364–388. Shrink to Re s≥1−1/(2ℓ), |s|≤2 exp ℓ so the closed disk of radius 1/(2ℓ) fits. Cauchy's estimate costs the inverse radius, giving 2ℓ³.

## Lib/Analytic/PrimeNumberTheorem/ZeroFreeRegion.lean | 1–205
- 1–38. Imports growth bounds. For each fixed χ, regularL is nonzero at 1. Continuity bounds its norm below by r on the radius-r closed ball for all sufficiently small r. The threshold can depend on χ.
- 39–67. For ℓ≥10^10, N≤exp ℓ, Re s≥1+η, 0<η≤1 and |s|≤3 exp ℓ/2, doubling the imaginary part stays in the growth range and increases distance from 1. Apply the 3-4-1 product inequality.
- 68–82. Bound the three factors before powers by 2/η, 2ℓ|regularL| and 2ℓ³. If χ² is principal require distance at least 1/ℓ from 1. This yields η³≤256ℓ⁷|regularL|⁴.
- 83–107. Put η=ℓ^(−25) and absorb 256·12⁴ into ℓ⁶. The fourth-power comparison gives 12/ℓ²² as a lower bound. Near 1 with χ² principal this uses a separate local lower-bound hypothesis.
- 108–137. For |s|≤exp ℓ and Re s≥1−η, the closed disk of radius 2η stays in the derivative range. Move horizontally to v=s+2η.
- 138–156. A derivative bound on the convex disk limits variation to 4/ℓ²². Subtract from the lower bound at v to retain 8/ℓ²² at s, proving nonvanishing and logarithmic derivative at most ℓ²⁵.
- 157–192. Undo division by the principal factor. Nonvanishing passes to entireL and the extra logarithmic derivative is at most 2 since |s|≥1/2, yielding 2ℓ²⁵.
- 193–205. Send 1/ℓ to zero and take ℓ eventually above the numerical threshold and N. For fixed χ one threshold covers all s in the region, with no universal threshold over varying characters asserted.

## Lib/Analytic/PrimeNumberTheorem/Tauberian.lean | 1–378
- 1–41. Imports entire L theory and frames the Tauberian problem as comparing a Taylor coefficient with a Gamma average. For measurable R with exponential growth the base case uses Laplace integrability and the assumed transform identity on Re s>2.
- 42–78. Induct on derivative order locally in s. Choose ε with 2ε<Re s−2, then dominate the new factor v by an exponential, costing 1/ε times the preceding integrand norm at 2+ε. Dominated differentiation and local equality supply integrability and the next identity.
- 79–111. Laplace moments equal j!/H^(j+1) for H>0, with nonzero integral certifying integrability. Expand a centered quadratic using moments k through k+2 to recover mean (k+1)/H and variance (k+1)/H² after normalization.
- 112–161. At 1+H with H>1, cancel the signs and normalize the kth derivative to mass one. Subtract c under the integral and apply the quadratic majorant to bound the difference by a+b(k+1)/H².
- 162–187. For F differentiable and bounded by M on the closed disk centered at 1+H of radius H+η, η>0, the extended slope is differentiable even at 1. The circle stays at least η from 1, costing 2M/η before the kth Cauchy estimate.
- 188–216. For η≤H cancel the factorial, rewrite the radius ratio to power k+1 and bound it exponentially. The prefactor is at most 4MH/η and the gain is exp(−(k+1)η/(2H)).
- 217–239. Order the endpoints then subdivide into finitely many equal steps of length at most one. The triangle inequality extends a local step bound to a global Lipschitz bound with the same constant.
- 240–264. Lipschitz control gives nonnegative L and an exponential majorant from R(0). With H=(k+1)/u use |v−u|≤δ+(v−u)²/δ to bound the approximation error by L(δ+u²/((k+1)δ)).
- 265–287. Fixed powers of log u are eventually dominated by u and powers of u by exp(√u/2). The disk requires only Re s≥1−η and norm at most 2H+η+1.
- 288–314. With η=ℓ^(−A) and ℓ^(2A)≤u the exponential gain is at least √u/2 in the denominator's exponent. The explicit polynomial bounds on H and u absorb the prefactor and leave u^(−B−1).
- 315–354. Assume measurable R, unit-step control, the slope transform on Re s>2, and eventual region bounds for F with fixed natural A. For each natural B choose ℓ=(2B+5)log u, k=floor(u^(2B+4)), H=(k+1)/u at large u.
- 355–378. Choosing δ=u^(−B−1) gives error at most 2L u^(−B−1). Fit the disk into the region, apply the coefficient bound and absorb 1+2L into u. The eventual threshold for |R(u)|≤u^(−B) may depend on B and the original data.

## Lib/Analytic/Primes.lean | 1–453
- 1–33. Imports the zero-free region. Separates an elementary totient inequality from prime existence for powers of a fixed multiple of four.
- 34–54. Induct by removing the minimum b of a finite set above a. The recursive rational bound with threshold b cancels the factor b and b−1≥a gives a/(a+card).
- 55–75. For positive n with j distinct prime factors, 2^j≤n bounds j by 2 log n. The product estimate at a=1 then gives n≤φ(n)(2 log n+1).
- 76–109. For nonzero M=4m and k≥2 test the kernel of units reduction to M². Write 1−u=M²t and lift a root of c²+c+Mmt using nilpotence. Then u=(1+2c)² and characters with trivial square factor through M².
- 110–132. Both powers have the same prime factors. Change of level introduces no effective Euler factor and preserves principality. Check the principal value at 1 separately to obtain equality of regularL functions.
- 133–173. For fixed M,A take ℓ=(A+1)log X. Combine finitely many continuity thresholds at M² before k,χ,s. Since 2ℓ²⁵≤X eventually, for M^k≤X^A the whole radius-1/X disk about 1 has entireL nonzero and logarithmic derivative bounded by X.
- 174–197. Moving individual series terms costs exp E given the log-index inequality, with zero index separate. Chebyshev's prime-power remainder O(√x) gives absolute summability of nonprime Mangoldt terms at 3/4.
- 198–230. Character orthogonality at class one and the principal pole give series F(z)/z for Re z>0. Dividing by φ(q), the number of characters, bounds |F| by 2 whenever each scaled logarithmic derivative has norm at most one.
- 231–248. On |z|=1/X the quadratic exponent's real part equals 2−(U+t)Re z for t=X²(1+X Re z)/2 in [0,X²] by the circle equation.
- 249–290. For nonnegative a the absolute sum at 1+1/U is at most 2U using the disk bound. Combine the auxiliary series at 3/4 with absolute sum C≤X≤U, then extend subsets by zero for a 3U exp E majorant.
- 291–338. Suppose X≥200, U≥X² and window coefficients dominated by b. Truncate strictly below exp U via the ceiling. For Re z≤1/U the shifted exponent E is nonnegative, and moving the finite head plus |F|≤2 bounds the discrepancy.
- 339–368. For Re z≥1/U use the convergent complementary tail. Compare terms inside the window to b at 3/4 and terms beyond it to a at 1+1/U via log n≥U+t. Multiplication by z costs at most one.
- 369–385. Nonvanishing of all entireL functions on the translated disk makes the finite logarithmic derivative sum analytic there. The truncated polynomial of series terms is analytic independently.
- 386–421. With fixed nonzero M divisible by four and fixed A, take X=√W large before k>1 and U. The conditions M^k≤W^A and W≤U≤W^A permit disk control with exponent 2A and guarantee eventual exponential domination of the polynomial costs.
- 422–453. If no prime of class one occurs in the closed logarithmic window, nonprime weights dominate there. Divide the analytic discrepancy by the exponential and use the circle bound and order-zero Cauchy estimate. The center value exp(X/4−2)/φ(q) exceeds 3U, forcing existence of a prime. The prime can depend on k,U,W.

## New/Reduction/Data/Existence.lean | 1–925
- 1–56. Imports Primes and New.Reduction.Data.AdmissibleData. The latter supplies the surrounding Parameters, Data, place and level infrastructure. The overview explains why the start of the final logarithmic window needs both lower and upper estimates.
- 57–76. Expand the weighted mean identity coordinatewise on equal-radius integer vectors. Positivity makes every weighted squared difference vanish, forcing all three vectors equal.
- 77–114. Choose a large sphere of n digits below H and encode in base LH. If (LH)^n≤o and L>0, all weighted combinations with positive weights summing to at most L stay below o without carries. Digit injectivity and strict convexity give simultaneous avoidance and size at least H^n/(nH²).
- 115–137. Write q₀=2^v u with v≥2 and u odd. The class of g=1+3ℓ₀q₀ has order 2^s after reduction modulo the divisor 2^(s+v) of q₁, by the prime-power order formula.
- 138–162. Reduce a signed prime power to any coprime divisor and square away its sign. In a commutative group cross-multiply powers of ratios and cancel a common exponent to get a weighted congruence modulo the order.
- 163–201. Use the sphere construction at modulus 2^s with weight limit 2ℓ₀. Mapping exponents to −g^e preserves cardinality by the projected order and fixes class −1 modulo q₀. Unpack a putative forbidden triple.
- 202–212. For prime 2 reduce modulo 3ℓ₀. The squared ratio is one, whereas 4 has order ℓ₀, impossible at 0<i<ℓ₀.
- 213–238. For odd ℓ compare squared ratios raised to j and i modulo 2^(s+v). The weights 2(j−i),2i force equal exponents. The earlier lifting bound gives 2^s≤(ℓ+1)2i, contradicting 2ℓ₀(L+1)<2^s.
- 239–271. Pick dyadic H by bracketing 2^s/W between H^n and (2H)^n. Room and upper bounds ensure H≤W and the digits fit. Costs W³, W and W² yield towerDeg≤#T W⁶.
- 272–286. In any number field, among h+1 principal pairs of ideals two first factors have the same class. Pair one with the other's second factor to obtain a principal product at distinct indices.
- 287–305. Principal-level primes are 1 modulo q₂² and in [b^10,b^11] with b=exp L. Their product lies in [b^20,b^22].
- 306–335. Given positive width W and (2h+2)W≤L, take h+1 windows starting at 10L+2iW. They fit below 11L and the intervening gaps guarantee distinct primes.
- 336–353. Congruence descends to q₁d and forces character value one. Exclude inertia via the norm and obtain principal pairs above each prime. The class-group collision gives α with α times its conjugate equal to the product of two distinct primes.
- 354–365. A prime 1 modulo four is a sum of two squares. The integral imaginary unit from the primitive-root hypothesis in E realizes the prime as y times its conjugate.
- 366–400. Use least exponents and the previous powers to select m and r just above exp(y/2) and exp(5y), allowing equality. For y≥2 the overshoot factors are at most 2 and 3, and s=22 log₂ m≤32y.
- 401–422. Bound the rank expression (r+1−m)5r+1 by 46 exp(10y). With ℓ₀≤2592y and 10⁶y≤exp y this proves the strict sparsity inequality against m²²=2^s.
- 423–441. Taking logarithms bounds q₂² by W^n from s≤32y and 99q₀dy≤n log W for y≥2. Separately flooring exp W for W≥0 loses at most one in its logarithm.
- 442–464. The next multiple of q strictly above exp U has logarithm at most U+1 if 0<q≤exp U. For n+1≤W and W≥1, W^n exp W≤exp(W⁶).
- 465–481. Apply rounding with step q floor(exp W) for q≤W^n positive. The minimum b satisfies log b in [W⁶,W⁶+1] and log log b in [6 log W,6 log W+1].
- 482–507. For the stated rank and room hypotheses force s nonzero and ℓ₀≤81s≤2592y. Apply the large sparse set estimate with cutoff (r+1−m)5r.
- 508–530. Use imported logLevelMin_mem_Icc to place the start in [mL,24mL] under the weight, product, conductor and size hypotheses. Choose N in a width-W window, enlarge to √L and descend the congruence to four for the norm witness.
- 531–544. Natural division keeps the off-set weight xb/x₁ in [1,b] when 1≤x≤x₁≤b. Auxiliary identities translate exponentials and sixth powers to the x scales.
- 545–567. IsAdmissibleData specifies minimal ranks, tower exponent, least multiple b and the class, size and sparsity conditions on T. The latter leaves a choice of places.
- 568–589. Specify an injective pair g of primes, their congruences, sizes and norm witness, plus prime N with congruence, a logarithmic window depending on g and T, and its norm witness in E.
- 590–617. Data.HasFields relates a packaged Data object to all supplied choices, using heterogeneous equalities for the place set and level element because their types depend on the tower exponent.
- 618–641. IsLargeScale records upper and lower growth constraints including the field constant and class number, a positive exponent n, room for the modulus and the losses in the sparse construction.
- 642–675. For fixed P and 0<ε<1/100 choose n with nε/6>99q₀d before x. Then W=x^(ε/6) eventually dominates all fixed powers of log x required, and the strict upper bound on ε leaves room for 100(6 log W+1)≤log x.
- 676–710. Derive W≥1 and y≥100. For s≤32y divisibility propagates q₂²≤W^n to q₁d and 2^s. If L≥W⁶ then q₁d≤exp L.
- 711–728. Apply the rounding result with q=q₁ and use strict positivity to identify exp(log b)=b, preserving both logarithmic intervals.
- 729–764. Given admissibility and a large scale at log x, uniqueness of the least ranks and b and injectivity of powers identify them with the estimates already proved. Flooring exp W and the large scale bounds separate log x, log x₁ and log b.
- 765–795. Construct Data P with those fields, inherited admissibility proofs, explicit weights and the scale inequalities. Reflexive equalities certify HasFields including its dependent values.
- 796–811. For fixed P and ε in range, eventually every admissible tuple at x and W=x^(ε/6) packages into some D, with logX₁≥W−1 and logB in [x^ε,x^ε+1]. This implication alone would not provide a tuple.
- 812–845. Assume the large scale and window existence for all permitted powers of q₀d and starts in [W,W^(n+7)]. Construct least ranks and s with W≤m≤2^s≤W^n, then obtain the sparse set.
- 846–857. Choose b, put L=log b and show W²≤L and x≤floor(exp W)≤b. Both choices of κ lie in [1,exp L].
- 858–869. Specialize the window premise to q₂²=(q₀d)^(2(s+6)). Since 24L≤W⁷ and m≤W^n, every start in [L,24mL] fits. The class-number cost fits by (2h+2)W≤W²≤L.
- 870–889. Choose the pair and α first, then use the product and weight bounds to obtain N and β in the resulting level window. Assemble IsAdmissibleData, weakening #T W⁶ to #T log b.
- 890–925. For each P and 0<ε<1/100 fix n and use the prime theorem with base q₀d divisible by four and exponent bound n+7. Combine eventual windows, scale and packaging for every sufficiently large integer x. Substitute the field equalities to give D, the precise minima and logarithmic bounds. Parameters remain input and the imported AdmissibleData infrastructure is outside this reading.
