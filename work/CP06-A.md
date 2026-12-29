## Lib/General/Algebra/SeriesCongruences.lean | 1–395

- 1–30. Introduce the sparse series, coefficientwise topology and divisibility of limits used to move from small characteristic back to integral series.
- 31–55. Mark degrees p^i with coefficient one whenever i belongs to a chosen set. Mapping rings preserves this indicator.
- 56–75. Frobenius fixes zero and one and multiplies degrees by p. Dividing the shifted degree by p identifies the even indices exactly with odd successors.
- 76–99. A nonzero convolution coefficient requires a contributing pair. Factoring the smaller power p^j leaves p^e+1 with gap e of the parity of the index sum.
- 100–126. For odd primes p^e+1 is prime to p even at gap zero. The valuation recovers j and cancellation recovers e, leaving only two possible orderings.
- 127–148. Inject both ordered candidates into the antidiagonal by exponentiation. All other contributions vanish and the finite set counts a repeated pair once.
- 149–166. Odd gap gives one odd-even orientation. In the unrestricted square the diagonal contributes once and positive gaps twice.
- 167–190. Reindex the coefficientwise monomial sum along the injective degree map on the permitted gaps. The support hypothesis kills every omitted degree.
- 191–203. For odd times even only odd gaps occur and their common scalar coefficient follows from the unique orientation.
- 204–235. In the full square subtract half X² before scaling. Only the pair (0,0) changes, leaving half there, one on later diagonal terms and two elsewhere before scaling.
- 236–261. Passing to the quotient by π dividing p makes finite sums additive under p^j powers, with the trivial quotient immediate. Constant divisibility amounts to independent coefficient witnesses.
- 262–290. Substituting zero-constant series preserves the lower bound by total degree on monomial order. Each output coefficient uses finitely many input coefficients for finite source variables, giving continuity.
- 291–308. Each partial derivative coefficient reads one input coefficient times a constant. Finitely many terms of bounded order suffice for summability by finite support in each coefficient.
- 309–325. The order bound p^j(p^e+1) survives scalar multiplication and bounds both indices by the degree cutoff when p exceeds one.
- 326–345. In the valuation ring divisibility equals reverse norm comparison, treating zero separately. Multiples form a closed ball containing every finite partial sum of multiples and hence its limit.
- 346–371. Apply the closedness result coefficientwise and identify the single-variable multi-index with its value at the unique variable.
- 372–395. Combine congruences by scaling the second error. When t is small, 1−t has unit norm so a bound on (1−t)x−a transfers to x−a by adding ta for integral a.

## Lib/General/Algebra/SeriesBounds.lean | 1–426

- 1–25. Fix additive valuation v(p)=1. Distinguish integral coefficients in X from integral coefficients in a chosen generator T.
- 26–55. The estimates combine an integral point avoiding finitely many zero loci with formal coefficient bounds for exp, log and prime-to-p roots.
- 56–87. Scale a polynomial by a coefficient dominating its support. Set the corresponding quotient coefficient to one and use divisibility for all others. This also works for zero by using scale zero.
- 88–108. The residue field is algebraically closed and infinite. Lift a point avoiding the product of all normalized reductions so every evaluation is a unit. Restore each scalar to bound all coefficients simultaneously.
- 109–137. Differentiate a substituted exponential by the chain rule and check constants for the exponential and a scaled difference.
- 138–157. Verify (1+X)log′=1 coefficientwise. Substitute f−1 and use the chain rule. Comparing derivatives after cancelling exp g and comparing constants proves log(exp g)=g.
- 158–173. The derivative of exp(−log f)f vanishes and the constant is one. Uniqueness of inverses gives exp(log f)=f.
- 174–188. Induct on j for the norm bound r^j on coefficients of g^j through a fixed degree. Both parts of each convolution split stay in range.
- 189–205. For zero constant g, bound f(g) through that degree by any common bound for ‖f_j‖r^j. Ultrametricity keeps the bound under addition.
- 206–224. Apply the estimate with r=p^(−1/(p−1)). Legendre gives r^j ≤ ‖j!‖, allowing equality at the exponential threshold.
- 225–242. Transfer the inclusive multivariable bounds to strict cutoffs in one variable by choosing the requested degree as the inclusive bound.
- 243–268. For x=X²u with u(0)=1, the coefficient of R(x) at degree 2i is R_i plus contributions from j below i. Higher powers cannot contribute.
- 269–277. Inductively bound those lower terms using integrality of x below the cutoff. Subtraction preserves the bound on R_i whenever 2i lies below it.
- 278–301. Strict Legendre at j+1 saves one numerator power, giving ‖c‖^j ≤ ‖(j+1)!‖ ≤ ‖j+1‖ when c meets the exponential threshold.
- 302–320. Substitute g in exp−1. The constant vanishes and each positive term retains a factor c in the norm bound below the requested cutoff.
- 321–334. For log(1+cX)/c use the successor estimate to bound every coefficient. The inequality even allows the field convention for inverse zero.
- 335–353. With p coprime to m, choose its inverse in the p-adic integers. The binomial addition law gives a normalized integral m-th root of 1+X after mapping into Cp.
- 354–362. Uniqueness only requires m nonzero. The geometric factor of the difference of powers has constant m and can be cancelled in characteristic zero.
- 363–382. In B=𝒪[[T]] test membership after substituting the inverse coordinate. The norm estimate with radius one permits substitution of a zero-constant member in an integral series.
- 383–400. From exp(cg)=1+cH, nonzero small c and H in B, infer H(0)=0. Substitute H into the normalized integral logarithm to recover g in B.
- 401–426. Substitute (exp g)^m−1 into the integral binomial root. Equality of powers and constant one identify exp g, so membership descends through a prime-to-p power.

## Lib/CM/FormalGroup/PrimeNotation.lean | 1–406

- 1–24. Attach χ, residue size q, π and valuations to p and d. Reading χ as splitting assumes the specified quadratic field and d prime congruent to seven modulo eight.
- 25–47. Introduce the two sets of partner indices and the separate split-prime generator needed when there are no partners.
- 48–69. Choose π=√−d at p=d and p otherwise. The residue size is a positive power of p, so q−1 is nonzero and prime to p.
- 70–96. The assigned valuation of π is half at d and one elsewhere. The character vanishes at d, hence nonzero character excludes this case.
- 97–125. Divide by q−1 to get ρ. The split, inert and ramified values are 1/(p−1), 1/(p²−1) and 1/(2p−2). Bound ρ between zero and the first value.
- 126–156. Subtract ρ from 1/(p−1) to obtain γ. In the same order the values are zero, p/(p²−1) and 1/(2p−2), all between zero and one.
- 157–182. Permit every exponent for p=d and only odd exponents for χ=−1, with none otherwise. Define positive membership separately and provide decisions.
- 183–199. Membership excludes split primes. Conversely every non-split case admits exponent one. Simplify inert and split sets.
- 200–214. The expression (1−χ^e)/2 weights positive allowed exponents by v(π). At ramification e=0 gives zero because the zeroth power is one.
- 215–236. Divide by p^e and express the weighted terms as half the difference of two geometric sequences, both with absolute ratio below one.
- 237–257. By splitting type the difference of the two sums divided by two equals γ. Scale and divide by positive v(π) for general constant weights.
- 258–281. Now impose d prime congruent to seven modulo eight. The nonzero quadratic integer π has product with its conjugate equal to q under non-splitting.
- 282–302. At d square the embedded norm and use π²=−p. Otherwise π=p. Both yield p^(−v(π)) strictly below one.
- 303–328. Convert q−1 to a real exponent to identify the norm with (p^(−ρ))^(q−1). Package the embedded π in the valuation ring.
- 329–354. Exhibit the quotient of p by π as −π or one. Begin the distinctness argument for split conjugate primes.
- 355–374. In the residue field of size p, β=(1+√−d)/2 reduces to an integer. A conjugation-stable prime would contain β−β̄, forcing p to divide d, contrary to splitting.
- 375–393. At a split prime use imported principalization of a positive power of the prime selected by the embedding. Taking ideal norms gives αᾱ=p^h.
- 394–406. If ᾱ belonged to that prime the conjugate prime would contain its h-th power, hence equal it by primality and maximality. Exclusion gives unit norm for ᾱ.

## Lib/CM/FormalGroup/FormalParameter.lean | 1–318

- 1–26. Project the translated coordinate to degrees one modulo q−1 and seek a scaling that makes its expansion a sum over q powers modulo π.
- 27–49. The root ζ of unity of order dividing q−1 has unit norm and ζ^q=ζ. Imported approximation puts (ζ,ζ^(p+1)) in the closure of quadratic integer and norm pairs.
- 50–67. The embedded π is a nonunit. A (q−1)-st root of π times a unit has the required norm p^(−ρ) by taking powers of norms.
- 68–95. Norm-pair closure allows y(ζz) in B=𝒪[[y]]. Apply the exponential comparison for ζ⁻¹ then rescale by ζ to place exp(ζ^(−p−1)g(ζz)−g(z)) in B for g=−log θ.
- 96–120. Form T by averaging ζ⁻¹y(ζz) over all roots. Division by q−1 preserves membership as it is prime to p. Constant zero and linear coefficient one make T another generator.
- 121–141. Rewrite membership as integral substitution at T. Its degree support makes projection to any residue class commute with this substitution.
- 142–163. Suppose T(πz)=G(T) with prescribed support and linear π. T has reduced order one, so the order of reduced G coincides with the inseparable degree at π.
- 164–178. Without a unit at q, no unit coefficient occurs through q. Degree one has π and later allowed degrees exceed q. This contradicts the inseparable degree bound.
- 179–199. CM stability supplies an integral G. Injectivity of substitution at T transfers the projection identity to G itself.
- 200–215. Read constant and linear coefficients directly. Nonzero degrees are positive and congruent to one, giving 1+i(q−1) even when q=2. Invoke the unit result.
- 216–243. Choose ϖ with ϖ^(q−1)=−π/b₁ using the unit b₁ at q and algebraic closure. Its exact norm implies nonvanishing.
- 244–263. Normalize G(ϖX) by ϖπ to obtain X−X^q+πE with E divisible by X². Commuting rescalings gives the functional equation for Y=T(ϖX)/ϖ, yielding integrality and Y−Y^q≡X.
- 264–270. Use q a positive p-power, π a nonunit dividing p and Y(0)=0 to identify each coefficient modulo π with the indicator of q powers.
- 271–296. At this scale T becomes ϖY with integral coefficients. Every member of B then becomes integral by substitution and any smaller norm suffices by coefficient comparison.
- 297–318. Even without scaling T agrees with X below degree q by its support. Substitution gives integrality there for all members of B.

## Lib/CM/FormalGroup/IntegralParameter.lean | 1–659

- 1–24. Introduce integral series in a normalized parameter and the translated CM curve with integral a₁. The coordinate ring is to be stable under differentiation.
- 25–49. Outline degree projections, the functional equation and sparse reduction. Imported lattice data include the scaled second derivative and a distinguished point of order two.
- 50–82. Coefficient inclusion into Cp commutes with differentiation. A generator has constant zero, linear one and gives exactly the ring by integral substitution.
- 83–106. Record rescaling and substitution rules. Only the first power of a zero-constant series contributes in degree one.
- 107–121. Move rescaling inside substitution by composition and transport composition of integral series through the coefficient inclusion.
- 122–143. For each degree the all-ones series detects the finite support of contributing powers. Thus substitution is continuous in the series being substituted.
- 144–167. Invert T compositionally over Cp. Substituting the inverse tests membership by ordinary integrality in X. T itself belongs by using the integral series X.
- 168–197. Use the inverse test for closure under integral scalars. The first two coefficients of f(T) agree with those of f and inherit their norm bounds.
- 198–216. If F(T) begins with X then so does integral F. Its compositional inverse over the valuation ring makes substitution surjective there, proving generator replacement.
- 217–241. Unit constant gives a multiplicative inverse over the valuation ring and hence in B. Writing T(aX)=u(T) with u integral and zero-constant gives stability under that rescaling.
- 242–268. Define the translated ring by the range of integral substitution at y and verify its generator properties.
- 269–286. Hensel lift zero modulo X for the monic cubic U³+(1−aX)U−X². Its derivative at zero reduces to one.
- 287–308. Use the bound on a₁ and substitute y in the integral root. The resulting root still has constant zero.
- 309–326. After mapping the polynomial the curve equation supplies another root x. The difference is a nonunit and the derivative at the lifted root is a unit, forcing equality.
- 327–350. Differentiate g(y) as g′(y)y′. Integral g′ and the formula y′=1+3x²−a₁y give derivative stability.
- 351–388. Coefficient inclusion is injective. Selecting degrees r modulo m is idempotent, commutes with rescaling and transforms by ζ^r under m-th roots of unity.
- 389–411. For m positive compute the projection as a weighted average over powers of a primitive root. The geometric sum kills every degree outside the class.
- 412–437. Under degree-one support modulo m, T(ζX)=ζT(X) moves substitution through each weighted term. A left inverse proves injectivity for generator substitution.
- 438–457. Integrality below n defines a subring by convolution. Multiplication by X raises the cutoff by one.
- 458–476. Substituting a zero-constant member in an integral series preserves the bound, which weakens at smaller cutoffs. For small π every positive power minus one has unit norm.
- 477–496. In Y(πX)=πG(Y), split G=X+X²H and Y=XY₁. The nonlinear remainder is X²Y₁²H(Y), permitting induction on the cutoff.
- 497–517. Start with degrees zero and one. The remainder through degree n+2 uses previously integral coefficients. Cancel nonzero π and divide by the unit π^(n+1)−1 to recover the next coefficient.
- 518–539. For support 1+im choose ϖ^m=−π/b₁. After factoring out ϖπ, encode terms i≥2 in πE with coefficients of E equal to bᵢ(−b₁⁻¹)^iπ^(i−2).
- 540–556. Check missing terms separately. For i zero obtain X, for one cancel the unit to get −X^(1+m), and for larger indices the displayed integral formula applies.
- 557–579. In a domain cancel π coefficientwise in Y(πX)=πW. Then W−X is divisible by π, giving S−S^q≡X when the explicit error πE(S) is removed.
- 580–608. For q>1 and X² dividing E, the nonlinear part meets the induction hypothesis. After establishing integrality descend the equation via injectivity and apply the congruence.
- 609–625. In characteristic p telescope q-power iterates of s−s^q=x for q=p^e. For e nonzero the powers strictly increase.
- 626–636. With S(0)=0 the tail after n steps has order at least q^n>n. In degree n only a single matching q power can contribute.
- 637–659. A nonunit divisor π of p gives a nontrivial quotient of characteristic p. Map the equation there and translate the indicator coefficients back into divisibility.

## Lib/CM/FormalGroup/InseparableDegree.lean | 1–389

- 1–33. Bound the reduced order of y(αz) in the coordinate y by the norm of a nonzero quadratic integer using translated x, sigma and theta.
- 34–55. Over a field composition with zero-constant g multiplies orders. Handle zero outer series separately, otherwise factor it into a monomial times a unit that stays a unit.
- 56–90. Define reduced order by choosing the expansion in y and reducing modulo the maximal ideal. Only ring members have that interpretation, justified by injective coefficient inclusion and substitution.
- 91–109. Products add reduced orders by reducing the two integral expansions. For substitution, seek multiplication by the reduced order of the inner series.
- 110–123. Write T=u(y), infer u(0)=0, compose integrally and pass through the residue map to apply the field order formula.
- 124–145. A unit constant implies reduced order zero. With zero constant and unit linear term the reduced order is one since y begins with X.
- 146–168. Rewrite the cubic as x(1+x²−a₁y)=y². The parenthesis belongs to the ring and has reduced order zero, so x has reduced order two.
- 169–191. Define o(α) by y(αz). Imported isogeny integrality puts this series in the ring for CM integers, so rescaling a member multiplies its reduced order by o(α).
- 192–211. Composing rescalings proves multiplicativity. A p-adic unit keeps the linear coefficient a unit and gives o=1. Induct for powers.
- 212–233. At t the theta torsion value vanishes. The imported maximum norm result forces the sigma value and its square to be units. The point t/α is torsion since 2ν times it is ᾱ·2t.
- 234–259. The even section σ(αz)² of degree 2ν has integral torsion values by isogeny. Imported expansion yields θ^(2ν)R(x) with integral coefficients.
- 260–284. Evaluate at t/α to get a unit sum over i≤ν. Each monomial section has integral torsion value so ultrametricity forces at least one unit coefficient among those indices.
- 285–306. Transfer σ²=xθ² to Taylor series. Imported isogeny comparison gives θ(αz)=θ^νv with v integral in y, and evaluation at zero gives v(0)=1.
- 307–326. View R as an integral series. A unit coefficient in degree i bounds its reduced order by i. Substitution at x multiplies this bound by two.
- 327–349. Cancel θ^(2ν) over Cp to get x(αz)v²=R(x). Only v² needs the reduced order zero calculation inside the integral ring.
- 350–362. Stability places x(αz) in the ring. Compare orders to get 2o(α)≤2i≤2ν and cancel the finite positive factor.
- 363–389. Non-split π has norm q. In the split case use p^h=αᾱ with conjugate unit so o(p)^h=o(α)≤p^h. Positive h recovers the sharper bound p=q.

## Lib/CM/Integrality/LogTheta.lean | 1–705

- 1–26. Set g=−log θ formally after transporting Taylor coefficients. Integral ring claims assume the specified CM lattice, d prime congruent to seven modulo eight and a p-adic place.
- 27–56. Plan to control g′′ and differences using addition and isogenies, then prove integrality of the two-variable group law.
- 57–81. Rescaling is continuous coefficientwise. Rescale exp before substituting a fixed zero-constant g. The inverse parameter test expresses the integral ring as an intersection of closed coefficient conditions.
- 82–109. Only T and T² contribute to degree two. For normalized T a member with zero linear term therefore has integral quadratic coefficient even if T₂ is large.
- 110–129. Formal exponential addition gives multiplicative inverses for opposite exponents, and rescaling gives the natural power rule. Evenness forces θ′(0)=0.
- 130–147. Differentiate θ(z+w)θ(z−w) twice at w=0 and compare with the addition formula using σ′(0)=1. This gives a relation among θ′², θθ′′ and x.
- 148–177. Define g after transport, read the constants of θ, x and g, then derive θ=exp(−g) and θ′=−θg′. Hence the linear term of g vanishes.
- 178–191. Transfer the squared derivative relation to formal series by local Taylor equality and coefficient mapping.
- 192–220. Differentiate θ′ again and substitute both identities. Cancel nonzero θ² and evaluate at zero to identify g′′=2g₂+x.
- 221–244. Split exp(sg−g(δX)) as exp(sg)θ(δX). When θ(δX)=θ^n u and s=n the θ powers cancel and leave u.
- 245–267. Compare the first two coefficients of x′=2y+a₁x. Since x and y vanish at zero and y begins with X, x starts with X².
- 268–283. For CM integer a use the imported isogeny identity for θ. Positive period area allows cancellation to identify its degree as aā, giving the exponential comparison in B.
- 284–311. Map the closure of integer and norm pairs continuously into the closed integral ring if membership holds on actual pairs. Apply this to y(δX) via isogeny integrality.
- 312–326. The product expression gives continuity in δ and s separately through its two factors and jointly by multiplication, extending exponential membership to every limit pair.
- 327–348. The exponent aāg−g(aX) starts at degree two, so its quadratic coefficient survives exponentiation unchanged. The integral ring bound gives a(ā−a)g₂ integral.
- 349–377. Subtract the results at the conjugate quadratic generators to get √−d times g₂ integral. Multiplication by two yields the bound on √−d g′′(0).
- 378–402. Identify constant coefficients under the one-variable convention and introduce the Euler expression for adding the translated points.
- 403–430. Linear forms have zero constant. Their partial derivatives are constant components, giving the multivariable chain rule for substitution.
- 431–453. Variable rescaling multiplies form entries componentwise. Write Euler addition as a polynomial using the inverse u of 1−x₀x₁, arranged to return y₁ when the first point is zero.
- 454–478. The polynomial preserves subring membership. Differentiate it along opposite invariant vector fields, including the inverse rule, and reduce to a polynomial identity using both cubics and the inverse relation.
- 479–506. Substituting each linear form into y produces a zero-constant family. Define the multivariable ring as the image of integral series under this simultaneous substitution.
- 507–538. Unpack membership and lift integral constants to obtain scalar closure. Subtracting the constant before substitution proves constants are preserved.
- 539–555. Hence constants of members have norm at most one. Norm one permits inversion of an integral preimage and substitution of its inverse.
- 556–577. Substitution preserves the cubic. Each partial derivative of x at a linear form equals the corresponding component times 2y+a₁x there.
- 578–590. The parallel calculation for y gives the component times 1+3x²−a₁y.
- 591–616. Given an integral expansion g(y), use g in just variable i to represent evaluation at the i-th form in the joint ring. Mapping and composing substitutions proves equality.
- 617–636. Two bivariate series agreeing at z₀=0 and under ∂₀−∂₁ coincide. Induction on the first exponent determines the next coefficient by cancelling a positive integer over Cp.
- 637–659. Apply this criterion to y(z₀+z₁) and the Euler expression. For the identity matrix of forms both points have coordinates in the joint ring.
- 660–677. Invert 1−x₀x₁ there via its constant one. Equality with Euler addition now suffices, using the cubic and both partial derivative formulas.
- 678–689. The difference derivation moves the two points oppositely and fixes a₁, so it kills Euler addition. It also kills any series in their variable sum.
- 690–705. Setting the first variable to zero kills both first coordinates and leaves the same second form on both sides. Uniqueness proves integral addition.

## New/Derivatives/FormalGroup/FrobeniusCongruence.lean | 1–431

- 1–24. The goal for non-split p is a theta quotient congruent to one inside B=𝒪[[y]] and its logarithm divisible there. A separate inert recursion will prove a coefficient is a unit.
- 25–50. Use a finite polynomial in x for the quotient so low degrees suffice. Bounds in X will be used only below q.
- 51–81. Two splits so non-split p and q are odd. Inert gives p<q. In both non-split cases ‖q‖=‖π‖², with a sign change in q versus π² at ramification.
- 82–104. Since p≥3 and v(π)≥1/2, π meets the exponential threshold. Also ‖π‖≤‖√−d‖ by equality at d and the unit norm of the square root elsewhere.
- 105–125. Positive n below q has valuation at most one when inert and zero otherwise, giving ‖π‖≤‖n‖.
- 126–142. At least one of two consecutive positive integers is prime to p. Thus their product retains this lower norm bound when both are below q.
- 143–167. θ(πz) is an even isogeny pullback with integral torsion values. Its imported expansion is θ^q R(x), with 2 deg R strictly below q by oddness.
- 168–195. For g=−log θ bound πg below q. Degrees zero and one vanish, two uses the square-root bound with 2 a unit, higher degrees use g′′ and integrality of x divided by the consecutive factors with π restoring the bound.
- 196–220. For 2≤n<q, q−π^n has norm at most ‖π‖². Thus (q−π^n)g_n retains one π, also true in the vanishing degrees.
- 221–244. Exponentiate the low-degree congruence to bound R(x)−1 there. Since x begins with X² and is integral below q, triangular recovery bounds each coefficient of R−1 having 2i<q.
- 245–254. All relevant coefficients fit by the strict degree bound. Divide each by π to obtain integral scalars multiplying powers of x, yielding H in B with R(x)=1+πH.
- 255–280. Divide qg−g(πX) by π over Cp. Its constant vanishes and exponentiating after restoring π gives 1+πH. The normalized logarithm criterion puts the quotient in B.
- 281–306. For the independent inert unit argument set h_n=[X^(p−1)]x^n. The cubic and x′ equation give (x′)²=4x³+a₁²x²+4x.
- 307–338. Differentiate again to get x′′=6x²+a₁²x+2. Leibniz gives (x^n x′)′ with three coefficients 4n+6, (n+1)a₁² and 4n+2 on descending powers starting at n+2.
- 339–364. The corresponding combination of h values equals p times the degree-p coefficient of x^n x′. Derivative stability and p<q ensure that coefficient is integral, giving norm strictly below one.
- 365–387. Writing x=X²u with u(0)=1 gives h_m=1 for p=2m+1. Start a two-step induction from h₀=0 and hypothetical small h₁.
- 388–412. For n+2≤m the leading multiplier 2(2n+3) is a unit and remaining multipliers are integral. Ultrametric subtraction propagates smallness to h_(n+2).
- 413–431. Since h₁ is integral and strict smallness contradicts h_m=1, the degree p−1 coefficient of x has norm one.

## New/Derivatives/FormalGroup/Exponent.lean | 1–749

- 1–25. Split scaled θ as an integral factor times exp(cΞ) with c=ϖ^(p+1)/p. Outline projection, Frobenius equation, solution in terms of Y and an inert unit test.
- 26–56. Recall the CM data and common integral ring in y or T. The first permitted projected degree i is two at d and p+1 otherwise for non-split p.
- 57–79. In an integral series projected to class i<m, isolate its coefficient at i and shift the rest down by i+m. Below that cutoff no other degree belongs.
- 80–100. A prescribed prime-power norm implies nonvanishing. A series within ‖π‖ coefficientwise of an integral series is integral and differs by a multiple of π.
- 101–125. Split non-split primes into ramified with q=p and inert with q=p². In both i<q−1 using d≡7 modulo eight or inert p≥3.
- 126–158. The index p+1 is congruent to i modulo q−1. For the prescribed norm, πϖ^i/(qc) is a unit, equal to π/ϖ^(p−1) at ramification and one when inert.
- 159–182. Ramified π²=−p. For n>2, dividing π^n by q leaves norm ‖π‖^(n−2)≤‖π‖ in either case.
- 183–202. Define g♭ as the class p+1 part of g=−log θ and Ξ₁=−g♭(ϖX)/c. The projection retains constant zero.
- 203–229. Sum the weighted root comparisons to get (q−1)(g♭−g). Exponentiation makes a product in B. Membership descends along the prime-to-p power q−1.
- 230–253. For nonzero ϖ multiply Ξ₁ by c to recover the negative projected term. Rescaling exp(g♭−g) within the allowed norm supplies integral W in θ(ϖX)=W exp(cΞ₁).
- 254–274. In B project the outer integral expansion first, then substitute T. The result is lT^i+T^(i+q−1)H with H in B.
- 275–308. Apply this decomposition to the quotient (qg−g(πX))/π. Comparing coefficients in the two equivalent residue classes gives the same Frobenius identity for g♭.
- 309–332. Rescale by ϖ with T(ϖX)=ϖY. The remaining H becomes integral in X by the scale bound.
- 333–343. Commute rescalings and collect πϖ^i. Inside remain lY^i plus ϖ^(q−1) times the integral product Y^(i+q−1)H(ϖX).
- 344–371. With exact scale divide by −qc. Absorb the unit u=−πϖ^i/(qc) into l to obtain a single λ independent of degree.
- 372–386. Read coefficients to get (1−π^n/q)Ξ₁,n≡λ[Y^i]_n modulo π. The error is bounded by ‖ϖ‖^(q−1)=‖π‖ times an integral norm.
- 387–415. Below i projection forces Ξ₁,n=0, avoiding division by the multiplier. Above two the multiplier differs from one by a multiple of π, removable using integrality of the target.
- 416–440. Inert i=p+1>2 covers every n by these two tests. In particular the vanishing multiplier at two is harmless. Obtain integral Ξ congruent to λY^(p+1).
- 441–467. At ramification i=2 aim for λ(Y²−X²/2), assuming the quadratic coefficient of Y² is congruent to one and an integral half exists.
- 468–489. At two the multiplier is two. Half the sum of the known error and λ(1−[Y²]₂) gives the corrected error. Every other degree uses the previous tests.
- 490–518. Form the quotient by π, nontrivial of characteristic p since π is a nonunit divisor of p. Equality after reduction means coefficientwise divisibility of the difference.
- 519–545. Identify reduced Y with its q-power indicator. For q=p² these are even p-power indices, and Frobenius shifts them to odd indices in Y^p, giving the odd-even product.
- 546–562. At q=p every index occurs so Y² reduces to the unrestricted square. Introduce the independent inert unit calculation.
- 563–589. For any nonzero scale the degree p+1 coefficient of Ξ₁ is −p g_(p+1). Multiplying by −(p+1), a unit, gives the known unit [X^(p−1)]x via g′′.
- 590–616. The surjective local quotient reflects units, transferring unit status through congruence. Any weighted family of the displayed monomials is summable by its order bound.
- 617–645. Combine inert congruences to replace Y^(p+1) by the odd-even product. Reindex the latter as the sum over odd gaps e and smaller indices j.
- 646–655. At gap one and j zero the product has coefficient one. Hence λ is congruent to the unit coefficient at p+1 and is a unit.
- 656–684. For ramification use the full square reduction. Its coefficient at degree two equals one, verifying the needed congruence for Y².
- 685–692. Replace Y² by that square while preserving the half correction and invoke the explicit reindexed sum.
- 693–719. Choose the scale and Y from the formal parameter once. Split off integral W and verify constant zero for any integral representative Ξ of Ξ₁.
- 720–737. At d invert two in the valuation ring and use all gaps. Assign λ/2 at (0,0), λ for later zero gaps and 2λ for positive gaps, with no unit promise.
- 738–749. Inert uses one unit λ throughout. The exported theorem requires unit status only for odd e at j=0.

## New/Derivatives/FormalGroup/Resolution.lean | 1–255

- 1–24. Connect complex vectors and their conjugate linear forms with theta products and the integral ring in translated parameters.
- 25–49. The resolution is a Parseval frame with multiplicities. Record the roles of all places above p, simultaneous scaling and derivative closure.
- 50–63. Dagger uses conjugation after the CM-type embedding of each coordinate. The sum of weighted outer products must equal the identity entry by entry across places and coordinates.
- 64–80. Expand the two linear forms in the Parseval identity, distribute conjugation, swap sums and collapse the result along the diagonal by resolution.
- 81–104. Integrality above p means the valuation bound at every finite place containing p. Clear denominators and split the resulting natural denominator into p^k times N prime to p.
- 105–126. Ny is integral above p by assumption and elsewhere since p is a unit there. Global integrality follows from all finite valuations. Every Cp embedding and transported conjugate satisfies the bound.
- 127–148. Map the conjugate forms to Cp. Given integral lifts ν of one ordinary coordinate and μ of all dagger forms, transport the entrywise identity and sum to recover X_x=∑m_jν_j L_j.
- 149–173. Define the theta product as the product over finite indices of θ evaluated at each linear form and raised to its multiplicity.
- 174–201. Uniform variable rescaling scales the forms and commutes with coefficient maps. In a jet series the product of coordinate scaling powers is the scale to total degree, giving multiplication of jet scales.
- 202–221. Scaling all variables scales every form in the theta product. The same transformation carries an integral expansion in the translated parameters into the corresponding new ring.
- 222–231. Keep the same outer integral series and compose the two substitutions. Each inner y evaluation moves to the scaled form.
- 232–255. For integral forms differentiate the outer integral series in each argument and multiply by the corresponding component times y′ at that form. One-variable derivative stability and scalar closure place every summand in the joint ring.

## New/Derivatives/FormalGroup/ThetaProducts.lean | 1–479

- 1–25. A resolution by vectors integral above p links a family of theta factors to couplings between places. The key congruence compares powering with conjugation at a partner.
- 26–49. Recall the tower, partner indices, scaled normal form and roles of θ and y. Prepare to substitute linear forms in one-variable series.
- 50–69. Apply the imported jet chain rule to the monomial differential operator of multi-index D. Its linear substitution gives the product of coefficient powers times a single monomial of degree |D|. Divide by the nonzero product of factorials.
- 70–92. The coefficient formula makes uniform variable scaling equivalent to rescaling the one-variable series. Next compare ring maps modulo π.
- 93–109. Divisibility by π is a norm bound. Define the partner by multiplying the place by the class of −p^e, with the default identity for nonunits.
- 110–131. Compute (p+1)ρ−1+v(π)=1/(p−1) in both non-split cases. Thus cϖπ, with cϖ=ϖ^(p+1)/p, meets the exponential threshold exactly.
- 132–151. Restrict the embedded ring of integers to the valuation ring and compose with reduction modulo π. Vanishing is the required norm bound.
- 152–175. On √−d ramification kills the image, while inert odd e cancels the conjugation sign. Since divisors of the tower modulus split, p does not divide it. The imported generator criterion and root-of-unity action identify the powered embedding with conjugation at the partner.
- 176–205. Clear a prime-to-p denominator N and apply the integer result to the conjugate numerator. Subtract the error from N^(p^e)≡N and cancel the powered unit to obtain the reversed conjugation comparison.
- 206–229. Frobenius additivity modulo π expands the power of a dagger form. Replace each powered coefficient by the ordinary partner coordinate while retaining the original powered variable.
- 230–253. Integrality at every place above p bounds all dagger coefficients. For a resolution the weighted sum of powered forms times unpowered forms should give Γ_e modulo π.
- 254–279. Resolution at the partner recovers that variable from ordinary partner coordinates times the original forms. Exchange sums and bound the difference by the individual powered-form congruences.
- 280–308. Generalize to any zero-constant integral L_i satisfying the coupling comparison, assuming one series Ξ congruent to a common weighted sparse sum.
- 309–326. Substitution preserves the multiple of π discarded from Ξ. Continuity and summability identify the substituted sparse sum term by term.
- 327–347. Repeat index i exactly m_i times for Frobenius additivity. Compare with Γ_e^(p^j), pull out common λ_(e,j) and use closedness under coefficientwise limits. Restore the discarded errors.
- 348–372. Repeated exponential multiplication encodes natural multiplicity. Scaling commutes with evaluating at an integral linear form, and coefficient inclusion commutes with zero-constant substitution.
- 373–399. After scaling, y itself becomes an ordinary integral zero-constant series. Evaluate it at each integral form and compose with the outer integral expansion to prove H(ϖz) integral.
- 400–424. Apply θ(ϖX)=W exp(κΞ) at each form. Substitution into exp moves into its exponent by the zero constants.
- 425–434. Distribute multiplicities over factors and combine exponentials using zero constants. The product has integral prefactor and exponent κ times the weighted sum of Ξ evaluations.
- 435–455. Choose ϖ and the entire λ table from the one-curve theorem before quantifying over dimensions, resolutions, multiplicities or H. Retain the unit guarantee at odd e and j zero for inert p.
- 456–467. Lift dagger entries integrally, scale H and incorporate it into the product prefactor. Keep the exact exponential with the weighted sum as exponent before multiplying by cϖ.
- 468–479. The sum has constant zero and agrees modulo π with the coupling sum. The imported normal form lemma absorbs the discrepancy into the integral factor by the exact threshold for cϖπ.
