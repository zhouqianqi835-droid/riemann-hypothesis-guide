## Lib/Speed.lean | 1–77
- 1–10. Imports Mathlib. The preamble claims downstream compilation survives removing the speed settings. This is a performance claim, not a theorem checked here.
- 11–48. Retags a wide range of instances, including algebraic forgetful maps and product actions, at priority 20. Ordinary candidates should run first, with these still available if needed.
- 49–70. Applies opposing simp registrations in one command to remove common conditional rules for importers. The warning suppression is command-local. Statements such as Nat.sub_self remain available by name.
- 71–77. A priority 1001 reflexive equivalence redirects IsEmpty goals to a synonym with no simp support, limiting repeated side-condition search without assuming emptiness.

## Lib/Base.lean | 1–17
- 1–9. Imports Speed and documents how the shared settings enter dependent modules.
- 10–17. For arbitrary finite index types and a semiring with StarRing, push star through matrix-vector multiplication, then associate the dot product. This moves the conjugate transpose to the other input and needs no invertibility or positivity.

## Lib/General/NumberTheory/ImaginaryQuadraticField.lean | 1–588
- 1–49. Imports EmbeddingsAndDifferent, outlines the distinction between a field defined by d and a character requiring primality, opens noncomputable field notation and turns Nat.Primes membership into a Fact.
- 50–76. Identifies the integer quadratic character with the Legendre symbol on naturals. Both characters are raised to level Nd for multiplication, without claiming primitivity. entireL regularizes the principal case and the constant subtracts the real logarithmic derivative at one of the level-one twist from Euler’s constant.
- 77–98. For coprime nonzero orders use the lcm cyclotomic degree bound and totient multiplicativity. PrimeSevenModEight packages primality and residue 7, while QuadField itself is a simple intermediate field for any d.
- 99–121. Squaring the generator gives −d and hence integrality over the rationals and finite degree. The stronger class supplies residue 3 modulo 4, which suffices for d nonzero.
- 122–145. Negativity rules out rational squares and real embeddings. The monic irreducible quadratic gives degree two and total complexity makes the visible infinite place unique.
- 146–168. Lift any root in characteristic zero by the power basis. With d prime, the quadratic character takes −1 to −1, so a primitive additive character from the chosen root of unity gives a Gauss sum squaring to −d.
- 169–203. Record exact divisibility of d+1 by four, instantiate quadratic and CM structures, identify star with conjugation and use the single complex place to compute absolute norms. Inject into ℂ to identify a principal ideal’s norm with y times its conjugate.
- 204–236. Exhibit β=(1+√−d)/2 as a root of a monic integer quadratic. Its conjugate is 1−β and their product is the exact natural quotient (d+1)/4. The integral element 2β−1 squares to −d.
- 237–268. Under PrimeSevenModEight, β generates the rational algebra because a rational value contradicts its imaginary part in degree two. The derivative at β is 2β−1. Its squared ideal contains prime d, supplying the different divisibility criterion that gives both the different and integral generation.
- 269–308. In any number field take a prime over (p) and exclude zero by contraction. At each such place the residue field has characteristic p, natural membership is divisibility by p, and lying over gives norm p to the inertia degree.
- 309–337. Compare residue cardinalities to identify the exponent with the degree over ZMod p. Frobenius has this order and quotient surjectivity lets one test all integral representatives. One f works simultaneously for all n.
- 338–353. Translate membership into ideal divisibility. A prime dividing a prime is equal to it, so a principal ideal factored into one or two primes has exactly that support, allowing repetition.
- 354–390. For d prime 7 modulo 8, transport the square identity along a ring map and handle (2/d) by the supplementary law. For odd prime p use reciprocity with odd floor(d/2) and Euler’s criterion in characteristic p to obtain x^(p−1) for x²=−d.
- 391–418. Induct on the iterate of Frobenius, which fixes the integer character coefficient and multiplies the root by it on each step. Recover β by cancellation of two, requiring odd p.
- 419–434. Define primeNorm by the negative-symbol case and distinguish p=d, with value zero, from the two possible unit values for different primes.
- 435–462. For a positive exponent giving one modulo 2^(s+1), q must be odd. Choose its sign representative modulo four and double the exponent to remove the sign. The lifting formula on extended multiplicities permits cancelling one extra factor of two, yielding a divisibility disjunction.
- 463–484. The further condition |q|>1 excludes zero products for both signs, so divisibility bounds 2^s by (|q|+1)o for every such o, including a positive order.
- 485–518. Return to the quadratic residue field for d prime 7 modulo 8. Norm p is equivalent to trivial Frobenius. Adjoin induction reduces that universal test to the integral generator β.
- 519–545. At two the norm product of β is even, making its reduction idempotent. At odd p the generator is fixed exactly when the multiplier is one or the square root vanishes. The latter is p=d, so norm p includes the zero-symbol case.
- 546–568. Under just d congruent to 3 modulo 4 and p prime, factor (p) by the given place. Its norm p² forces either a unit complement or two factors of norm p. Irreducible norm makes the complement prime in the latter case.
- 569–588. Choose the original place again in the inert branch, otherwise the complementary place. The support lemmas list all places over p. Equality of the two names alone cannot distinguish inertia from ramification.

## Lib/Analytic/PolyaVinogradov.lean | 1–205
- 1–26. Imports ZeroSymmetry and specifies nonzero modulus and initial intervals. The bound does not quantify over arbitrary shifted intervals.
- 27–40. For primitive χ, evaluate the double discrete transform at −1 and use the explicit transformed character to get the Gauss sum times its conjugate equal to q. Take norms and the nonnegative square root.
- 41–59. On 0≤x≤1 lower-bound sine and cosine at πx/2 by x and 1−x respectively. The double-angle formula turns this into a chord lower bound of 4x(1−x).
- 60–84. For nonzero frequency the representative ratio is strictly interior and the geometric denominator is nonzero. Two endpoint phases cost at most two, giving q/2 times the reciprocal distances to both endpoints, independent of X.
- 85–106. Invert the Fourier expansion for primitive modulus q≠1. Bound every nonzero mode by the geometric estimate times √q and prepare a harmonic majorant on representatives through q.
- 107–119. Drop the vanishing zero term, enlarge the nonnegative sum and reverse one copy of the reciprocals. The normalization cancels q and the two copies cancel the half, giving √q(1+log q).
- 120–133. Pair each divisor with its complementary divisor. One is at most the integer square root, giving at most 2√r divisors even with duplicates.
- 134–153. For an induced character with q=Mr, Möbius inversion on gcd(v,r) detects the extra coprimality requirement. Check both the unit case and the two reasons for vanishing. No coprimality of M and r is needed.
- 154–179. Enumerate positive multiples of d by injective multiplication up to floor(X/d). Swapping finite sums and using multiplicativity yields a combination of primitive-level sums weighted by μ(d)ψ(d) when ψ induces χ.
- 180–205. Nonprincipality rules out conductor one. Apply the primitive bound at every shortened cutoff, replace log M by log q and pay at most 2√r for divisors. The final constant two works for all nonzero q and every natural X.

## Lib/Analytic/DirichletTheta.lean | 1–527
- 1–47. Imports PolyaVinogradov. Defines the two real Gaussian weights, raw positive-index series, its √u normalization and weight Mellin transform. Both series are measurable without yet asserting convergence.
- 48–66. For measurable f bounded by D exp(−t) on positive arguments, local boundedness supplies local integrability. Exponential decay at infinity and boundedness at zero give absolute Mellin convergence and differentiability for Re s>0.
- 67–92. Split integrand estimates at t=1, using real powers for endpoint real parts 1/2 and 2. Their integrable sum bounds the full vertical strip for that f, independently of imaginary part.
- 93–107. Both monomials are at most exp(t) for t≥0. Completing a quadratic with π>3 and bounding e by three gives 3 exp(−2t).
- 108–133. With unit-bounded coefficients and t positive compare the positive-index sum to the geometric series of ratio exp(−2t). Its denominator is at least t exp(−t), giving convergence and raw bound 3 exp(−t)/t.
- 134–160. Multiplication by √t changes the denominator to √t. Replacing denominators by a fixed positive lower endpoint r proves integrability of the normalized norm against du/u above r, leaving zero untreated.
- 161–183. Absorb √t into the complex power on positive inputs and shift the Mellin argument by one half. A separate square substitution shifts by the monomial degree, then halves both argument and result.
- 184–194. Apply the Gaussian transform to a singleton and the square substitution to identify the weight transform with Gammaℝ(s+j)/2 in Re s>0.
- 195–227. Factor out t^j and move n^j into coefficients. Convergence at √u handles the Gaussian series and a p-series handles the weighted coefficient norms for Re s>1. Termwise Mellin transformation cancels n^j and restores the zero LSeries term.
- 228–251. Reintroduce the half shift. Multiplying coefficients by Möbius preserves the unit bound, and Dirichlet inversion gives the reciprocal L formula only in Re s>1 here.
- 252–264. A parity-matched coefficient vanishing at zero makes the bilateral series twice the positive one provided the bilateral sum exists.
- 265–290. For any real shift and positive scale, split parity and use the even/cosine or odd/sine kernel equations at t². Keep the i/t correction for the odd dual series to obtain the common factor i^j t.
- 291–310. Exponential domination gives holomorphy and the height-independent strip upper bound for the weight transform. Gamma nonvanishing and compactness give a positive lower bound only after fixing a compact subset of the open right half-plane.
- 311–332. Reindex each residue class by the injective map m ↦ a+qm. Extend by zero and sum over classes to obtain the full integer sum with arbitrary periodic multiplier.
- 333–356. Identify the exponential phase with the standard additive character. Finite linear combination of the dual series and division by q produce the inverse transform with scale factor i^j t.
- 357–394. Apply Poisson at shift a/q and scale qt. Matching parity transfers to the inverse transform and nonprincipality removes both zero terms. Halving the bilateral sums and taking norms works even for imprimitive χ.
- 395–416. Primitivity now identifies inverse coefficients with conjugate values times the Gauss sum divided by q. Real weights and Gauss norm √q give equality of normalized norms at t and 1/(qt), without a complex phase identity.
- 417–441. Use the direct bound above one and Poisson below one. The inverse coefficients are averages bounded by one, so all nonprincipal characters of matching parity satisfy a raw bound 3qe exp(−t), with explicit modulus dependence.
- 442–461. Both transforms are holomorphic on the connected positive half-plane. Agreement near two by the absolutely convergent series identifies the raw transform with the weight transform times L throughout that half-plane.
- 462–475. Exponential domination supplies absolute convergence separately. Transfer it and the identity through the half shift to give HasMellin for nonprincipal χ and Re s>0.
- 476–487. The positive reciprocal map with fixed point r reverses order and is its own inverse, carrying (0,r) onto (r,∞).
- 488–527. For primitive nonprincipal χ, convergence at s=1/2 integrates the norm against du/u. Compute the Jacobian of 1/(qu), use norm symmetry, ignore the null boundary and combine equal halves. The full integral is twice the tail above 1/√q.

## Lib/Analytic/QuadraticTwist.lean | 1–837
- 1–58. Imports DirichletTheta and EntireLFunction. The roadmap seeks one prime good for every character of a fixed modulus and all points of a prescribed box by comparing an exceptional count with divergence in a progression.
- 59–84. Define J as the joint tail for ordinary and Möbius coefficients and the mollifier as the latter’s truncated transform. Positive T and bounded coefficients permit splitting J into two nonnegative integrals.
- 85–107. Interpret the mollifier as a Mellin transform of an indicator times the raw series. Cutting away zero gives the majorant 3T exp(−u), so strip boundedness here can depend on the cutoff.
- 108–124. At real part one half the norm of the power is exactly 1/u. Integral comparison bounds the mollifier by its own tail and hence by J.
- 125–162. At real part two the power has norm √u and cancels the trivial denominator. Absolute integrability permits subtracting the cutoff transform from the reciprocal formula, leaving a head of length 1/T bounded by 3/T.
- 163–176. The ordinary transform has norm at most three on that line. L is nonzero there, so factoring the difference gives 9/T for the product error uniformly in character and height.
- 177–197. At real part one half use the folded norm for primitive nonprincipal χ of matching parity. Since q≤T², the interval above 1/T contains the folded tail and the product is bounded by 2J.
- 198–235. Choose C=9+G² by parity before δ,T,q,χ,s. The conductor condition implies T≥1. If J≤T^(2δ), the two left factors cost T^(4δ) together and the right error costs T⁻¹.
- 236–253. Holomorphy and global strip boundedness follow from the raw transforms and nonprincipality. Auxiliary interior bounds may depend on χ and T because they only justify applying three lines.
- 254–269. At a zero the error has norm |Γ_j|². The right boundary receives weight at least 6δ for Re s≥1/2+9δ, so interpolation gives exponent at most −2δ for zeros up to Re s=1.
- 270–299. Fix δ>0, height H and parity first. On the compact rectangle the weight transform stays away from zero and nonprincipal L has no zeros at or right of one. Eventually every qualifying zero for any primitive conductor ≤T² forces J>T^(2δ). This threshold can depend on H.
- 300–321. Bound Jacobi symbols by trichotomy and build a character by prime induction using quadratic twists. Agreement for every integer is conditional on nonzero denominator.
- 322–355. For odd nonsquare m extract a prime p of the nontrivial squarefree part, coprime to its remaining factor b. A principal character would give value one on units, allowing removal of the squared symbol and forcing the twist at bp principal after descent, a contradiction.
- 356–386. Pull out the sign character for negative numerators and apply Pólya–Vinogradov. On the nonsquare odd part of n>0 absorb log n into n^(δ/2) at cost 2(1+2/δ) including the original factor two.
- 387–417. Bound each Gaussian by 3A^A x^(−A) for any A>0, then multiply two bounds with the theta normalization to get u^(1−2A)(nm)^(−A) times a fixed constant.
- 418–449. Seal finite sums locally. When knm=r², extracting gcd(kn,r) and cancelling coprime factors gives kn=ab² and m=ac². Sum the triple weights over fibers to majorize each such pair. Three convergent power sums suffice for σ>1/2.
- 450–476. If the odd part is square, either nm or 2nm is square according to the two-adic exponent. Combine the two majorants with factor 2^σ for the second.
- 477–511. Construct one summable pair majorant before choosing T and u≥1/T. Square odd parts use the trivial count ≤T² with Gaussian exponent 1/2+δ and the special summability just proved.
- 512–527. For nonsquares use exponent 3/2+δ and the character sum saving to leave (nm)^(−1−δ/2). The cutoff is essential to replace u⁻² by T².
- 528–572. Expand the square using absolute summability of products, then sum over all positive integers v≤T². Multiplicativity combines the real symbols and √u factors give u. The majorant yields C T² u^(−2δ) uniformly over unit-bounded coefficients for fixed parity and δ.
- 573–611. Cauchy–Schwarz costs the square root of at most T² terms. Interchange the finite sum with the integrals and integrate u^(−δ−1) from 1/T to obtain √C T^(2+δ)/δ.
- 612–625. Apply this to α and αμ and add to cover J with twice the constant.
- 626–641. For primes d congruent to 7 modulo 8, remove all powers of two from positive n and account for the reciprocity sign by negating d in the Jacobi numerator.
- 642–665. The odd prime character has conductor d by nonprincipality. Divide the product by each factor and compare conductors. Coprimality forces both M and d to divide the product conductor and hence gives primitivity at Md.
- 666–705. Define a prime with a twist zero by existence of a point in the box. Fix primitive ψ, height and δ, use parity opposite to ψ for every eligible d and convert coefficients by reciprocity. Each such zero with Md≤T² eventually forces a large nonnegative tail.
- 706–721. Extend the exceptional sum to all v≤T² by nonnegativity. Dividing T^(2+δ) by T^(2δ) bounds the exceptional count by C T^(2−δ).
- 722–764. Badness permits a different ξ and zero for each prime in the class. For fixed N choose primitive inducers and synchronize their finitely many thresholds at T=√(NX). A union bound costs the sum of constants times N^(1−δ/2), giving the X exponent 1−δ/2.
- 765–788. Verify inclusion using conductor divisibility and class hypotheses. Changing level introduces Euler factors nonzero at positive real part, so a zero descends at the same point to a primitive twist.
- 789–816. For a unit class satisfying the prime restrictions and β>1/2, shrink β to 3/4 if β≥1. Write β=1/2+9δ. If every candidate fails, nonprincipality makes each failed entireL test a genuine twist zero.
- 817–837. The indicator count would give absolute convergence at 1−δ/4 and hence convergence with log weights at one. This contradicts divergence of the prime progression series. One prime works for all ξ and points after fixing the box and class, with no upper bound on that prime.

## Lib/Analytic/PrimeNumberTheorem/LFunctionGrowth.lean | 1–388
- 1–33. Imports EntireLFunction and states two growth regimes. Noncomputable, classical setup begins with transforms of a real-variable complex remainder.
- 34–60. For t>1 the absolute complex power is t^(−Re s−1). A bounded measurable remainder then has integrable product for positive real part and its integral norm is at most C/Re s.
- 61–89. Extend the remainder by zero below the cutoff. Local integrability, boundedness at infinity and vanishing near zero give Mellin differentiability at −s, followed by the chain rule.
- 90–117. Define the character mean on all residues, bounded by one and zero for nonprincipal χ. Translation permutes residues and their canonical representatives show that every complete block has sum N times that mean.
- 118–148. Subtracting the mean makes the partial sums periodic. At most N−1 centered terms of norm ≤2 plus the fractional endpoint error ≤1 give discrepancy ≤2N for all real x≥0.
- 149–174. Dominate the character series by the real zeta series, handling index zero separately. Positivity of the zeta remainder gives ≤1+A for Re s≥1+1/A and A>0, independent of modulus.
- 175–210. Divide entireL by s only in the principal case. The quotient is holomorphic on Re s>0 and agrees on Re s>1 with the series times (s−δ)/s for principal indicator δ. Squaring shows this multiplier costs at most one from Re s=1/2 onward.
- 211–247. Form a measurable centered remainder and its transform Φ. Unit coefficients yield linear growth of summed norms. Partial summation and separate integration of the mean κ give LSeries(z)=z(Φ(z)+κ/(z−1)) on Re z>1.
- 248–276. Remove the main pole or use the vanishing mean. The identity theorem extends regularL=κ+Φ(z)(z−δ) from a neighborhood of two to Re z>0. The discrepancy and power integral yield 1+4N|s| on Re s≥1/2.
- 277–293. Recover the ordinary series to the right of one at cost 2l for l≥1 if principal characters stay at distance at least 1/l from the pole.
- 294–323. Assume l≥10¹⁰, N≤exp(l), Re s≥1−1/l and |s|≤3exp(l). Divide by z−s+2 in a strip of width 1/3. Its norm ≥1 absorbs linear growth to give a global exp(3l) bound for this quotient.
- 324–352. The right edge at Re s+2/l admits the sharper 1+l series bound. Check holomorphy through the closure and apply three lines with left weight 6/l.
- 353–363. The exponential factor costs at most 3^18, the other factor at most 1+l and restoring the denominator costs two. The specified lower threshold on l absorbs these into l².
- 364–388. For Re s≥1−1/(2l) and |s|≤2exp(l) the radius 1/(2l) disk fits the previous region. Cauchy’s estimate yields derivative bound 2l³ uniformly with the same modulus restriction.

## Lib/Analytic/PrimeNumberTheorem/ZeroFreeRegion.lean | 1–205
- 1–38. Imports LFunctionGrowth. Nonvanishing of entireL at one and continuity give |regularL|≥r throughout the closed r-ball for sufficiently small r after fixing χ. The neighborhood can depend on χ.
- 39–67. For l≥10¹⁰, N≤exp(l), 0<η≤1, Re s≥1+η and |s|≤3exp(l)/2 double the imaginary part. This preserves the real part, fits the growth region and increases distance from one. Apply the 3-4-1 product inequality.
- 68–82. Use 2/η for the principal value on the real axis and cost 2l for each conversion from regularL. Separation by 1/l if χ² is principal covers both possible poles. The square-character growth bound gives η³≤256l⁷|regularL(s)|⁴.
- 83–107. Take η=l⁻²⁵ and absorb 256·12⁴ in l⁶ to obtain 12/l²² as a lower bound. The complementary near-one case explicitly assumes the stronger 1/l lower bound for characters squaring to one.
- 108–137. For Re s≥1−η and |s|≤exp(l), the closed 2η-ball lies in the derivative region. Move horizontally by 2η so that the preceding lower bound applies.
- 138–156. Integrate the derivative estimate along the segment to lose at most 4/l²². The remaining 8/l²² proves nonvanishing and bounds the logarithmic derivative of regularL by l²⁵.
- 157–192. Undo the principal normalization via the quotient rule for logarithmic derivatives. The extra term has norm ≤2 because |s|≥1/2. Thus entireL is nonzero with logarithmic derivative bounded by 2l²⁵.
- 193–205. For fixed χ eventually l exceeds the numerical and modulus thresholds and 1/l enters its continuity neighborhood. All s in the specified region then work together. This last conclusion supplies no common threshold for varying moduli.

## Lib/Analytic/PrimeNumberTheorem/Tauberian.lean | 1–378
- 1–28. Imports EntireLFunction. The intended Tauberian estimate compares one distant Taylor coefficient with a concentrated Gamma average, given a transform identity and a growing holomorphy region.
- 29–58. For measurable R bounded by C exp(v) on v≥0, induct on derivative order in Re s>2. Choose ε inside the real-part margin. The additional factor v is dominated by shifting to 2+ε and paying 1/ε.
- 59–78. Check the parameter derivative and obtain local measurability and integrability from induction. Dominated differentiation plus eventual equality gives the next derivative with one further factor −v.
- 79–111. Laplace moments are j!/H^(j+1) for H>0 and their nonzero values certify integrability. Expand a centered quadratic against three consecutive moments to extract variance (k+1)/H².
- 112–149. With H>1 evaluate at 1+H. Cancelling signs and normalizing by H^(k+1)/k! expresses the scaled derivative minus c as a real Gamma-weighted average of R−c.
- 150–161. Apply the pointwise quadratic envelope under that integral, obtaining a+b(k+1)/H².
- 162–187. The disk of radius H+η around 1+H contains one internally. The extended slope is differentiable there, and its boundary norm is ≤2M/η by distance from one. Apply Cauchy at order k.
- 188–216. For 0<η≤H, bound H/(H+η) by exp(−η/(2H)). Normalizing cancels the factorial and gives prefactor 4MH/η with exponential gain over k+1 powers.
- 217–239. Order two nonnegative arguments, divide their separation into equal steps of length ≤1 and sum distances. The same local Lipschitz constant works globally.
- 240–264. Global Lipschitz control yields the exponential envelope from R(0). Choose H=(k+1)/u and majorize distance by δ plus distance squared over δ to approximate R(u) within L(δ+u²/((k+1)δ)).
- 265–287. For fixed powers, log growth loses to u and polynomials lose to exp(√u/2). The disk reaches no farther left than 1−η and has norm cutoff 2H+η+1.
- 288–314. Set M=l^A and η=1/M. If l^(2A)≤u then the exponential exponent has magnitude at least √u/2. The constraints on 4H and u^(3B+7) leave at most u^(−B−1) after paying the prefactor.
- 315–337. Assume measurability, unit-step Lipschitz control, the slope identity in Re s>2 and eventually uniform bounds on all s in each l-region. Fix any natural B before taking u large and evaluate the analytic hypothesis at l=(2B+5)log u.
- 338–363. Take k=floor(u^(2B+4)) and H=(k+1)/u. The floor bounds place H above one and control the variance. With δ=u^(−B−1) the approximation error is ≤2L/u^(B+1).
- 364–378. The disk fits since exp(l)=u^(2B+5), so the coefficient itself costs at most u^(−B−1). The triangle inequality and u≥2L+8 yield |R(u)|≤1/u^B, with threshold allowed to depend on B and the input data.

## Lib/Analytic/Primes.lean | 1–453
- 1–33. Imports ZeroFreeRegion and states a window result for powers of a fixed nonzero multiple of four. This proof uses a circle estimate directly, independently of Tauberian.
- 34–54. Induct by removing the minimum b of a finite set of integers above a. The remaining product has lower bound b/(b+#rest), and the first factor converts b to b−1 in the numerator.
- 55–75. The product of j distinct prime factors divides n>0 and is at least 2^j. Apply the product inequality with a=1 in Euler’s formula, then j≤2 log n gives n≤φ(n)(2 log n+1).
- 76–109. For k≥2 and 4∣M, units in the kernel of reduction modulo M² are squares modulo M^k. Write M=4m and solve a polynomial at zero with nilpotent constant term and unit derivative. Thus χ²=1 implies descent through M².
- 110–132. Both levels have the same prime factors, so no extra Euler factors arise. Principality is preserved and the special value at one is checked separately, giving equality of the whole regularL functions.
- 133–158. Fix M,A before X. With l=(A+1)log X, eventually 2l²⁵≤X and exp(l)=X^(A+1). Synchronize continuity neighborhoods over the finite character set modulo M² only.
- 159–173. All |s−1|≤1/X fit the zero-free region and M^k≤X^A handles the level bound. Pull the near-one hypothesis back for χ²=1. The resulting nonvanishing and logarithmic derivative bound X hold simultaneously in eligible k,χ,s.
- 174–197. Comparing complex and real Dirichlet terms costs exp(E) for the stated logarithmic displacement. Separately, ψ−θ=O(√x) gives absolute convergence at 3/4 for the nonprime von Mangoldt terms.
- 198–217. Orthogonality selects class one modulo q. At 1+z with Re z>0 the weighted series is F(z)/z, with numerator F=(1−z∑logDeriv entireL)/φ(q) from exactly one principal pole.
- 218–230. If all z-scaled derivatives cost at most one then the φ(q) terms and the constant one give |F|≤2.
- 231–248. On |z|=1/X the imaginary square is determined by the real coordinate. The quadratic exponent’s real part equals 2−(U+t)Re z for t=X²(1+X Re z)/2 in [0,X²].
- 249–290. For X≥200 and U≥X², nonnegative coefficients turn the real-point absolute sum into U F(1/U), bounded by 2U. Add a second absolute sum C≤X and extend the selected terms by zero to bound the partial sum by 3U exp(E).
- 291–319. Truncate at the ceiling of exp(U), precisely retaining n<exp(U). Introduce the circle shift and use t/U≤1 to set up a comparison against both majorants under the window hypothesis.
- 320–338. With Re z≤1/U, E≥0. Bound the finite polynomial from log n≤U and the analytic part separately. The factor |z|≤1/200 leaves room for the additive two.
- 339–368. With Re z≥1/U, absolute convergence identifies the residual with z times the tail. Compare terms in the window to b at 3/4. Beyond it log n≥U+t and the exponent difference is nonpositive, permitting comparison to the ordinary real-point series.
- 369–385. EntireL nonvanishing across the disk permits analytic logarithmic derivatives, and the finite Dirichlet polynomial is analytic term by term.
- 386–421. For fixed M,A set W=X² and take X large enough for the uniform disk bound with exponent 2A, absolute nonprime sum and exponential dominance. For every eligible k and U, both q=M^k and U are ≤X^(2A). Thus |F|≤2 throughout the disk.
- 422–442. Assuming the prime absent, divide the residual by the exponential weight. A boundary bound 3U would hold at zero by Cauchy of order zero, contradicting the value exp(X/4−2)/φ(q) since φ(q)≤q.
- 443–453. The missing prime makes the class weight vanish on primes in the closed window. On nonprimes it is bounded by von Mangoldt. This supplies the boundary estimate and yields a prime depending on W,k,U for every W≤U≤W^A and k>1 with M^k≤W^A.

## New/Reduction/Data/Existence.lean | 1–925
- 1–56. Imports Primes and New.Reduction.Data.AdmissibleData. Fixing Parameters supplies q₀,d and the tower framework. The construction still uses imported statements about the fields, place classes, modulus divisibility and logLevelMin. Their proofs are outside these eleven modules.
- 57–76. A positive weighted mean of equal-length integer vectors on the same sphere forces the weighted sum of squared endpoint differences to vanish. Nonnegativity gives coordinate equality and the mean then agrees too.
- 77–114. Encode a large sphere in n digits of base LH. For positive weights summing to at most L both combinations are carry-free and below o by (LH)^n≤o. Congruence gives digitwise equality and hence coincidence by convexity. One set of size ≥H^n/(nH²) handles all such weights.
- 115–137. Write q₀=2^v u with u odd and v≥2. The place of g=1+3l₀q₀ has order exactly 2^s after reduction modulo 2^(s+v) by the order formula with odd multiplier.
- 138–162. Project a signed prime-power class to any divisor coprime to that prime and square away the sign. Clear denominators of a group power equality and cancel the common exponent to obtain a weighted congruence modulo the generator order.
- 163–201. Apply the sphere construction modulo 2^s with weight cap 2l₀. Sending e to −g^e is injective on those exponents by reduction to the known order. The images have class −1 modulo q₀ and other common divisors of q₁ and 3l₀q₀.
- 202–212. For ℓ=2 the first forbidden ratio reduces to one modulo 3l₀. Squaring forces 4^i=1 there, contradicting order l₀ and 0<i<l₀.
- 213–238. For odd ℓ square the two ratios modulo the two-power and cross their exponents. The resulting weights 2(j−i),2i force coincident exponents. Then ℓ^(2i)=1 modulo 2^(s+1) contradicts the lifting bound because 2l₀(L+1)<2^s.
- 239–271. Choose a dyadic side H with H^n≤2^s/W<(2H)^n. The hypotheses give H≤W and space for the digits. The count loss 3l₀n2^n times W H² fits W⁶, yielding towerDeg≤#T W⁶.
- 272–286. Among h+1 principal ideal pairs for class number h, two first factors have the same ideal class. Replace one by the other to get a principal cross product at distinct indices.
- 287–305. Each principal-level prime must be one modulo q₂² and between exp(L)^10 and exp(L)^11. Two such primes give the product interval with exponents 20 and 22.
- 306–335. Assuming (2h+2)W≤L and a prime for every eligible start, choose one in each of h+1 closed log windows beginning at 10L+2iW. The width W>0 leaves gaps, ensuring injectivity, and all endpoints lie below or at 11L.
- 336–353. Congruence descends to q₁d, making χ_K equal one. A place above each prime has norm p, excluding inertia. Cross the resulting pairs by the class group lemma and take a generator α with α times its conjugate equal to the product of two distinct rational primes.
- 354–365. For prime N congruent to one modulo four, sum of two squares and the integral square root of −1 from HasPrimitiveRoot5040 give y times its conjugate equal to N in the tower field.
- 366–400. Find the first power above a threshold using Nat.find, allowing equality at the threshold. At y=log x≥2 the ranks m,r are within factors two and three of exp(y/2),exp(5y), respectively. The predecessor gives s=22 log₂ m≤32y.
- 401–422. Bound (r+1−m)5r+1 by 46 exp(10y). With l₀≤2592y the extra factor 2l₀ fits strictly within 10⁶y≤exp(y), giving the required strict bound below m²²=2^s.
- 423–441. Expand q₂² as a power of q₀d. The logarithmic budget n log W≥99q₀dy covers it for s≤32y. Separately floor(exp W) loses at most one logarithmic unit for W≥0.
- 442–464. The first strict multiple above exp U uses floor(exp U/q)+1 even at an exact multiple. If the step q≤exp U the log overshoot is ≤1. For n+1≤W and W≥1, W^n exp W fits below exp(W⁶).
- 465–481. Apply strict rounding with step q floor(exp W) for q≤W^n. This yields log b in [W⁶,W⁶+1] and log log b in [6 log W,6 log W+1].
- 482–507. Combine rank and scale constraints to get W≤2^s, s nonzero and l₀≤81s≤2592y. The 5184 and 7776 bounds cover the digit space and cardinality cost, giving sparsity up to (r+1−m)5r.
- 508–530. For m≥2, L≥7, W²≤L, bounded weights, product level and conductor, imported P.logLevelMin_mem_Icc locates the start within [mL,24mL]. Choose a prime there, enlarge the tolerance to √L, and descend the congruence to four to obtain its norm witness.
- 531–546. Both possible weights are between one and b for 1≤x≤x₁≤b, including natural division. Record the exponential rank identity and (x^(ε/6))⁶=x^ε.
- 547–589. IsAdmissibleData fixes ranks and least multiple, records the sparse place set, two distinct principal-level primes and α, then constrains N using the resulting weights and product and asks for β. The definition does not demand a separate avoidance test for N.
- 590–617. HasFields records the exact underlying choices in Data, using heterogeneous equality for the set and β since their types depend on the tower exponent.
- 618–641. IsLargeScale bundles the upper logarithmic constraint, large constants, class number and exponent requirements, modulus budget and sphere losses for one n,y,W.
- 642–675. Fix P and 0<ε<1/100, then choose n with nε/6>99q₀d before x. Every fixed power of log x is eventually dominated by W=x^(ε/6), while 1−100ε>0 absorbs the additive 100 in the log ceiling.
- 676–710. Extract W≥1 and y≥100. For s≤32y, divisibility gives 2^s≤q₁d≤q₂²≤W^n. The exponential comparison then gives q₁d≤exp L whenever W⁶≤L.
- 711–728. Apply the least-multiple lemma specifically with q₁ and obtain positivity of b and both log intervals.
- 729–765. Starting with arbitrary admissible choices at a large scale, identify m,r,b by uniqueness of minima and s by injectivity of powers. Floor and rounding bounds give W−1≤log x₁≤W and log b≥2·10⁸ W.
- 766–795. Populate Data with those same choices. Supply the log hierarchy, divisibility, weight definition, rank and norm conditions and inherited fields. The witnesses for HasFields are reflexive and the two requested log bounds survive.
- 796–811. Eventually for every admissible tuple at W=x^(ε/6), a matching Data exists with log x₁≥W−1 and log b in [x^ε,x^ε+1]. This conversion by itself does not construct a tuple.
- 812–844. Given IsLargeScale and a window theorem for every eligible power of q₀d through W^(n+7), first construct ranks, deduce W≤m≤2^s≤W^n and choose the sparse set.
- 845–856. Choose b, let L=log b and use W²≤L plus the large scale to get 2·10⁸ W≤L. Since x≤floor(exp W)≤b, the two weight choices meet the required bounds.
- 857–869. Since 24L≤W⁷ and m≤W^n, every start between L and 24mL is eligible. The modulus q₂²=(q₀d)^((s+6)·2) also fits. The class number bound gives (2h+2)W≤W²≤L.
- 870–889. Select the pair and α first. With its product and the chosen weights, use the same universal window guarantee at the dependent level start to obtain N and β. Assemble the tuple, weakening the set size estimate from W⁶ to log b.
- 890–913. For fixed P and allowed ε, fix n, verify four divides q₀d and send W to infinity with x. Combine the scale, prime-window and conversion events before choosing any data at that x.
- 914–925. Construct the tuple and convert it, transferring the equalities back to the packaged ranks and least b. The final result gives Data for every sufficiently large integer x with explicit scale bounds. It presupposes Parameters and imported AdmissibleData infrastructure and supplies no explicit threshold.
