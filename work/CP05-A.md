## New/Derivatives/Divisibility/Count.lean | 1–829

- 1–25. A change of directions makes the required couplings divisible. Legendre gains per box while the determinant and row multipliers cost valuation. Unmarked is the unit multiplier case.
- 26–57. A jet evaluates a differential polynomial at zero. Record the twisted partner and distinction between the allowed exponents and their positive subset, essential at ramification. The literature cited concerns smaller cases.
- 58–90. Bound each factorial digit loss by floor log of the full degree plus one. Summing across variables and expressing the norm through padicValNat yields the product estimate, including degree zero.
- 91–124. Expand an integral homogeneous operator by support. Only matching degrees of the series need integrality by ultrametricity. The minor product uses filled rows and initial columns of zy below the output rank.
- 125–159. Each new variable records height, direction within height, place and row. Their number is at most fN³ regardless of diagram multiplicities. A substitution column represents the row factor times a directional form.
- 160–199. The auxiliary product of determinants commutes with coefficient change. Every permutation contributes h linear factors per column, giving homogeneity in total box degree even if the polynomial vanishes.
- 200–229. Under the dual substitution the column matrix becomes diagonal row scales times the original directional matrix times g transposed. The entry calculation only exchanges finite sums.
- 230–259. Taking determinants and applying the linear chain rule separates one determinant per column and one scale per box. For couplings it suffices to test all ordered pairs of substituted coordinates modulo π dividing p.
- 260–277. Frobenius expansion modulo π removes mixed terms in the powered linear form. Regroup the remaining sums by variable pair and use coefficient divisibility before adding the discarded multiples back.
- 278–306. The sparse substitution forces equal rows and partner places. In the surviving coefficient pull out the powered source and ordinary target row factors, leaving a twisted pairing.
- 307–333. An exemption starts from height one and depends on marking and target height. Charge exponents must cover each exempt pair row by row. Filling cost ignores heights with zero multiplicity.
- 334–359. For an exempt pair the positive exponent gives a factor p on one side, preserved under powering. For every other pair use divisibility of the pairing itself.
- 360–393. Extend the integral direction data to Cp and absorb ϖ into the row factors. Multiplicativity gives exactly ‖ϖ‖^B p^(−m) times the weighted determinant product and old jet norm, m the filling cost.
- 394–432. Count singles a, other columns r and their boxes L below N. Height zero would count in r. The positive exponent contribution uses two separate positive parts and subtracts r/p^e. At p=d subtract half the full zero exponent loss.
- 433–465. The unmarked deduction is min(a/q,a′+r′)+r/q+min(L/q,L′) with q=p^e and primes for the partner. Marking equals deleting only marked singles in this expression.
- 466–500. Total boxes sum a+L. Bounding both minima by their left terms dominates the nonnegative deductions by a constant times p^(−e), independent of partner behavior.
- 501–529. Rewrite each positive part as the source minus its minimum. The contribution equals B/q less the deduction at eligible positive e. Insert a compensating term at zero when ramified.
- 530–561. Sum using the imported geometric identity and separate the zero term. The full valuation loss equals γB minus prediction. Restricting to a finite initial set only decreases loss, applied to the erased diagram.
- 562–597. The first charged bound assumes non-split p, prescribed norm of ϖ, normal form and charge coverage for every allowed exponent. Its determinant cost stops at floor log_p B.
- 598–622. A single family g handles all eligible exponents through that cutoff. Combine the chain factor, charged coupling test and normal form integrality through degree B.
- 623–644. Legendre in at most fN³ variables bounds the new jet. The determinant lower bound makes cancellation legitimate. Subtracting the ϖ cost from 1/(p−1) leaves γ.
- 645–676. The usable charged estimate needs pair coverage only when both heights occur. It keeps the full diagram in the operator and logarithmic error while predicting on the erased one plus γ per removed box.
- 677–706. Assign exponent one at absent heights without changing cost, enlarge the floor logarithm using max(B,1) and use the full deduction inequality. The ordinary count keeps the ramified correction.
- 707–739. Take empty marking and zero exponents. For conversion from Schur entries start with an arbitrary family independent after reduction and choose a coefficient of maximal norm, handling the all-zero case separately.
- 740–764. Divide by that coefficient to retain a residue coefficient one. Over the infinite algebraically closed residue field the reduced polynomial has a nonzero value. Lift the point to obtain a unit evaluation after normalization.
- 765–793. Under FitsRanks evaluate the defining row substitution of a tableau polynomial. Schur coefficients multiply input tableau evaluations with a determinant power for any full input-height columns below the output rank.
- 794–829. Residual independence of this determinant-adjusted family and jet linearity supply an integral y whose minor jet dominates the chosen Schur entry. The existential choice can depend on F and the entry.

## New/Derivatives/Divisibility/NormalForm.lean | 1–419

- 1–28. The normal form separates an integral series and an exponential of a weighted sum of coupling powers. The derivative congruence toward sharpness is separate from the lower bound.
- 29–58. For arbitrary partners keep the same coordinate index on both factors. Sum over pairs (e,j) with e in S and j natural. The prefactor W need only be integral.
- 59–87. Exponential substitution follows by composition at zero constant term. Couplings rescale by α^(p^e+1) and order is at least p^e+1 by checking low coefficients.
- 88–113. Growth of orders yields summability. Continuous constant coefficient and substitution maps identify the zero constant and justify substituting an integral family vanishing at zero termwise.
- 114–139. Rescaling multiplies each coefficient by α^((p^e+1)p^j). Divisibility of G through B and ‖aπ‖≤p^(−1/(p−1)) give the imported exponential estimate in those degrees.
- 140–165. If the exponent series agrees with the desired sum modulo π, the exponential of the scaled difference is integral in all degrees. Both constant terms vanish so the exponential splits, absorbing the correction into W.
- 166–185. Rewrite F(ϖZ) as substitution after uniform rescaling. Base change commutes with admissible substitution, leaving W(Z) integral and the coupling sum evaluated at Z inside the exponential.
- 186–201. Specialize Z to α times the variables. The same ϖ works after integral rescaling of F by modifying λ with the homogeneous degree.
- 202–224. For equal nonzero norms both scalar ratios are integral. Use one ratio on the variables and the inverse to power p+1 on the coefficients to compensate the outside exponential factor.
- 225–257. Substitution without constants and raising to p^j preserve the lower order bound. For e above floor log_p B no terms survive through B. Below or at the cutoff all j inherit one coupling divisibility test.
- 258–285. Apply that coefficient test to the substituted exponent. In the convolution with W(Z) every exponential coefficient involved has degree at most the target degree, giving integrality through B.
- 286–315. For e positive the derivative on the powered factor vanishes modulo p. The other factor gives a sum over the full partner fiber, with no assumption of a bijective partner map.
- 316–340. Each matching pure power occurs with coefficient one by uniqueness of its nonzero single index. Conversely a nonzero coefficient must come from such a summand. Order is at least p^e.
- 341–374. Order growth gives summability of the j=0 partner sums. Differentiate continuously and insert zeros for positive j. Leibniz removes these powers modulo p while excluding e=0 handles the inner power.
- 375–390. Pass to each coefficient of the congruence. Reduction in characteristic p kills the difference, after commuting extraction with the convergent main sum.
- 391–419. Distinct p^e degrees isolate the coefficient λ(e,0) modulo the maximal ideal for a matching pure power. No other monomial can survive reduction under the same exclusion of zero.

## New/Derivatives/Divisibility/NullFrames.lean | 1–447

- 1–37. The construction imposes finitely many congruences on changes of directions over the valuation ring. It bounds determinant valuations by the cost of a chosen cover of nonexempt pairs.
- 38–64. For one form pick a maximal norm value dividing all values. Replace a column of the identity to clear the other rows and multiply the pivot by α. Cramer gives determinant α, with identity used for empty rank.
- 65–86. Iterate on a finite set of forms. Each left multiplication preserves previous divisibilities by integral linear combination. Determinant divisibility multiplies, charging once per form.
- 87–109. A source congruence uses p^e-th roots of the partner coordinates and π. Raising and using additivity modulo π dividing p gives the twisted pairing. Dot products commute with the sums defining directions.
- 110–138. The deduction counts unmarked singles, other columns and their boxes. Exemption requires a height-one source. Allow either entry tests or one pairing test on each side.
- 139–171. Both sides stay indexed separately even for equal places. The source modulus uses root exponent e and the partner uses zero, explaining the asymmetric valuation weights.
- 172–194. A pairing test costs one while testing every entry costs h. Weight by column multiplicities and discount the source by p^e. A pairing alone covers only opposite height one.
- 195–216. Encode tests by optional coordinates. Summing over none and the h actual entries recovers each side's count, allowing simultaneous enumeration.
- 217–245. Pay unconditionally for source pairings at other heights. Compare unmarked source singles to eligible partner columns and independently compare non-single box counts with the source discount. Ties choose source.
- 246–273. Sum the chosen counts by height, split both minima and check equality of costs. Coverage follows by separating source single, partner single and neither, using marking exclusions only in the first case.
- 274–306. Index moduli by exponent, source, side and test with inactive entries set to one. The norm of each root is ‖π‖^(1/p^e), so costs add in the exponent.
- 307–329. Compute the product of moduli on each side by counting active tests. Add contributions conditional on the actual place, retaining both when source and partner coincide.
- 330–346. Reorder sums by exponent and source after multiplying by κ at each height. This yields the exact product of modulus norms corresponding to the total cost.
- 347–372. New directions use rows of g acting on the first h directions. One family g must work for all exponents in finite S and all heights. Only heights below N enter the determinant bound.
- 373–392. Choose integral roots and covers. Pairing forms involve original y only, so all incoming and outgoing tests on a matrix are fixed before elimination. Use coordinate forms for entry tests.
- 393–419. Extract both row congruences from the common family. A partner pairing works since a height-one source is a scalar multiple of direction zero. Partner entry tests force the entire target vector divisible.
- 420–447. For a source pairing use the root argument then pull out the target scalar. For source entries raise the common divisor to p^e. Finally determinant divisibility gives a lower norm bound by the product of moduli.

## New/Derivatives/Vacuum/Divisibility.lean | 1–275

- 1–32. The file combines theta product decompositions with two different estimates. Standard data are local integral spans of allowed translates. The special non-split gain is stated at level one.
- 33–62. For a standard space at arbitrary p, δ nonzero and standard data of level δ, the jet at scale conjugate(δ)·d·jetScale is integral for every polynomial with p-integral coefficients.
- 63–90. Area cancellation identifies the multiplication degree with δ times its conjugate. In the resolution factorization rescale by d·periodFactor. This makes all forms d times integral ones and transports H to the corresponding parameter ring, so the differential ring estimate applies.
- 91–117. Homogeneity of degree l moves the ratio c/(conjugate(δ)·d) outside the jet to power l. This permits arbitrary c with precisely that norm cost and needs no splitting restriction.
- 118–155. Away from q₁ the idele α is integral above p by cancellation of the local unit q₁. Hence integrality of α⁻¹y implies that of y at every such place.
- 156–175. Non-split p, level one and integral c give a normal form with partner −p^e and prescribed ϖ valuation. It is 1/(p²−1) inert and 1/(2p−2) ramified.
- 176–197. Non-splitting excludes divisors of q₁. Use the level-one resolution and the imported normal form for theta products on integral resolutions. Rescale by c·periodFactor, integral since the period factor is a unit here.
- 198–227. On the standard matrix space apply the ordinary count for every integral y and output filling. The logarithmic error uses all boxes below output rank and the ramified zero-exponent deduction remains.
- 228–245. The Schur statement requires ranks to fit. Charge coverage is imposed for each allowed exponent, height and row. Removed singles affect the prediction while the filling and error use the original shape.
- 246–275. Map the complex entry jet to Cp using compatibility of Schur and jet. Choose a dominating minor product and apply the charged bound. Its weaker occurrence-restricted charge hypothesis follows by ignoring those occurrence assumptions.

## New/Derivatives/Vacuum/JetIntegrality.lean | 1–326

- 1–33. The objectives are closure under partial derivatives after d scaling and stability of the adelic input module. The translated Y parameter and finite-place integrality describe different rings.
- 34–66. In any derivative-stable subring with integral constants, polynomial induction bounds jets. Multiplication of Q by X transfers a partial to F and addition uses the ultrametric bound.
- 67–99. For g=−log θ write dg″ as constant plus d times translated X. The lattice endomorphism √−d and the imported second-coefficient bound make the constant integral. Both terms belong to the Y parameter ring.
- 100–125. Define jetRing by algebraic subring closure of the multivariate parameter ring, θ and g′ along the given forms. Each class of generators enters by subset closure.
- 126–155. Integral constants already lie in the parameter ring, hence scalar stability. Products of θ powers belong. Test the constant-coefficient map on generators, using θ(0)=1 and g′(0)=0.
- 156–181. Set μ=dν with ν integral. Closure induction uses derivative stability of parameter series and the substituted identity θ′=−θg′ with integral chain factor.
- 182–215. Differentiating g′ retains d on g″, leaving integral ν outside. Leibniz handles products. Apply the abstract jet estimate to arbitrary powers of the theta product times a parameter series.
- 216–241. Integral vectors remain integral after multiplying by δ. As a submodule over embValRing, standard data absorb any complex scalar of embedded norm at most one.
- 242–269. Allowed Heisenberg translates of the integral vacuum generate the module. Composition adds points in the allowed lattice and contributes a unit character. Span induction extends stability.
- 270–287. Evaluate δgx at each place above p as the local integral matrix applied to δx. This gives preservation of the same level condition.
- 288–304. Express the finite Weil transform of a translated integral vacuum by the quotient lattice sum translated by gx and multiplied by the inverse multiplier of g⁻¹. Vacuum scaling commutes.
- 305–326. The inverse is also integral above p so the scalar is a unit. Each transformed representative is allowed, giving stability for the sum, its translate and finally the whole span.

## New/Derivatives/Vacuum/Scale.lean | 1–154

- 1–33. Distinguish jetScale from the later period scale with its norm-M factor. Dagger coefficients use conjugate embeddings. The complex modulus ultimately uses Chowla–Selberg.
- 34–52. A homogeneous operator sees only coefficients of degree l, whose uniform rescaling factor is a^l. This works over any commutative ring.
- 53–80. Reduce scaled Taylor jets to scale one, obtaining a^l times theta of the integrated Fock polynomial. Separately identify p-adic integrality of adelic evaluation by equivalence of valuations at the induced place.
- 81–103. Equal a₁ gives mutual lattice maps via the identity isogeny. Each area is an integer multiple of the other. Positivity forces both factors one.
- 104–133. Apply the place criterion to α⁻¹y at the weight embedding. Its global coordinate maps to the dagger coefficient and the inverse idele norm equals that of periodFactor. Their product is integral.
- 134–154. Identity conjugation preserves a₁, hence area. Compute the area as ‖cmPeriod‖²√d/2 and use the period formula to obtain ‖jetScale‖²=1/bigOmega.

## New/Derivatives/Vacuum/IntegralVacuum.lean | 1–656

- 1–44. Normalize the rank-one vacuum first and take powers in higher rank. The finite-value assertions concern standard spaces. The theta product also gives a generator for computing conjugate jets.
- 45–75. A uniform bound for torsion translates on conjugate CM lattices transfers to conjugates over K via complex multiplication. Density supplies a rational point in the required neighborhood for comparing constants.
- 76–101. For a theta vector of value one and specified periods, Fourier inversion excludes all coefficients vanishing since N is nonzero. Average for one nonzero coefficient to express a vacuum multiple by N^(fn) translates.
- 102–129. Frame coordinates are negative traces against conjugate ζ powers divided by q₁ and are K-linear. They give torsion shifts. Each linear series is supported on one coordinate across places.
- 130–162. IsThetaProduct packages finite membership, value and full series formulas on rational translates, integrality for all finite evaluations and the q₁e period condition. At zero its theta value is one.
- 163–194. Invoke the tight-frame resolution with repeated ζ powers, degree-one θ and δ=q₁e. Trace and scaling give the required coordinates and repetitions produce q₁ powers. The CM curve realizes level one.
- 195–224. Use the Fourier average at N=q₁². In rank one the summand count is at most exp(2q₁²) by the totient bound on the number of places.
- 225–249. Fix M for the torsion values before choosing the field index. A nonzero scalar depending on s gives a finite character-weighted sum of theta-product values at every finite point.
- 250–277. Replace finite evaluations by rational translates to bound q₁² factors. P-adically use integrality of each term. Complex conjugate norms incur the summand count, giving constant ceil(M)+2.
- 278–318. Choose the uniform natural bound then a nonzero vacuumScale per s satisfying all p and K-automorphism inequalities simultaneously. No uniqueness is asserted.
- 319–342. Scale by rank power. Placewise conditions on δx form an additive subgroup by the ultrametric inequality. The standard module at p spans its allowed translates over embValRing.
- 343–374. For the standard point and positive signs the finite vacuum value factors coordinatewise into scaled rank-one evaluations. Their product is integral at every chosen p-adic embedding.
- 375–404. Multiply rank-one conjugate bounds, giving exp(Cq₁²n). Every complex field automorphism either fixes K or does so after composition with conjugation, which preserves the modulus.
- 405–425. Bound the quotient mean by a pointwise estimate. On a dense set translate rational archimedean components to zero at unit norm cost and extend by continuity.
- 426–452. Vanishing everywhere on finite points would force the unscaled vacuum squared norm to vanish despite normalization to one. Begin the conjugacy argument with positivity of bigOmega.
- 453–486. Norm identities imply both numerator and denominator of periodFactor are nonzero. For the conjugate period with the stated area, combine the root discriminant and Chowla–Selberg formulas to get squared scale 1/bigOmega.
- 487–506. Divide by the nonzero scalar in a translate expansion over ℂ. Translating each summand remains in the span by Heisenberg composition, so all of finitePart lies there.
- 507–531. The period and area in each linear form cancel against jetScale. Applying σ carries periodFactor/q₁ to its conjugate and permutes the embeddings, realized by inverse renaming.
- 532–555. Local constancy and finitely many neighborhood constraints hold together near β. Density gives one a in K matching the finite translate and every required frame coordinate.
- 556–585. Assume conjugacy of each translated one-variable Taylor series. It passes to products by substituting zero-constant linear forms and composing with the place permutation.
- 586–616. Complex multiplication chooses periods and finite adeles indexed by σ before specifying the space. Its neighborhood formulation gives conjugacy of torsion Taylor series with rational shifts near each prescribed adelic shift.
- 617–638. Use the level-one generator, Fourier expansion and conjugate theta product with a suitable period multiple. Fix the new scale and reduce the pair of translates to rational inputs by local constancy.
- 639–656. Approximate β simultaneously on all coordinates by x₀. K-linearity of frame coordinates permits factorwise complex multiplication, proving conjugacy for every finite translate with one multiplier B(σ).

## New/Derivatives/Vacuum/StandardDataProducts.lean | 1–552

- 1–24. The expansion uses Fourier inversion with p-unit denominator, conversion to rational translates and the one-curve integrality theorem. The target is a common theta power times a parameter series.
- 25–51. Keep finiteImage=α⁻¹x distinct from the actual finite translation by α times its input. The conversion from Fock coordinates uses areaScale/cmPeriod. Frame length refers to the matrix identity.
- 52–89. Place wᵢ/(bk) in one coordinate. Dagger gives conjugate coefficients there. Cross-coordinates vanish and multiplicity k² cancels the extra denominator, leaving the b² tight-frame identity normalized to one.
- 90–118. Repeated ζ powers give one resolution. For the CM curve a nonzero quadratic integer δ of norm N defines the conjugate multiplication isogeny used to handle division points.
- 119–141. Factor each translated theta at the conjugate-scaled argument by θ^N using the one-curve result. Substitute the forms and multiply the integral remainders inside multiSeriesRing.
- 142–169. Multiplication by a number coprime to p is locally invertible above p. Hence lattice membership after multiplication suffices for the level condition, giving integrality for finite images of resolution vectors.
- 170–186. Clear all adelic denominators, then strip the maximal p-power. Above p use the existing integrality and elsewhere use that p is a unit.
- 187–212. Approximate x by finiteImage γ differing by a lattice vector with identical action on F. The level condition persists, so some p-coprime m brings mδγ into the ideal lattice.
- 213–230. Use powers of ζ when p avoids q₁ and the special coprime frame otherwise. Repeat each vector b times to reach length b² with unit multiplicities.
- 231–254. Lattice self-duality makes the trace pairing of mδγ with w integral over K. Thus kδ sends the signed shift to a period whenever mb divides k.
- 255–283. A nonzero scalar evaluation sum recovers the integral vacuum with coefficients involving its own finite values divided by that sum. Combining a finite operator and a translate gives a unit character times translation by their sum.
- 284–314. IsVacuumExpansion fixes a p-coprime b, frame, finite vector and integral combination with b-cleared shifts. Its series formula holds for every rational translate and scale.
- 315–339. Apply Fourier inversion at the b period lattice. Applying θ and using θ(F)=1 yields the exact weighted evaluation sum M=(b²)^(fn).
- 340–360. M is a unit under the chosen embedding. Insert the averaged translates with integral coefficients and combine the two translations. The resulting period minus point has denominator dividing b.
- 361–389. Construct F from the chosen length b² frame using θ as every monomial section. The CM area and norm b² agree, giving the period condition and value one.
- 390–409. Supply the integral Fourier expansion and match resolution coefficients with c times the dagger forms coordinatewise, cancelling area and period in the prefactor.
- 410–444. At fixed scale and forms, vectors divisible by a common series with parameter-ring quotient form a submodule. Redistribute k between the denominator of a frame vector and conjugate scalar.
- 445–477. For kδ taking all shifts to periods the norm is k²N. Regroup θ^(k²N) as the Nth power of the product with multiplicity k², and map the Taylor substitutions into Cp.
- 478–505. For level δ and given f choose a p-adapted vacuum expansion. Set up submodules M(k) for resolutions w/(bk) and the desired common theta factor at scale conjugate(δ)·areaScale/cmPeriod.
- 506–519. Each allowed translate of F lies in M(k) for every nonzero multiple of a p-coprime mb. This uses rational replacement, self-duality of the lattice and the exact shift formula.
- 520–537. For a generator, add its translation to every shift in the vacuum expansion. Their denominators are p-units. Multiply the finitely many witnesses so all terms land in the same M(k).
- 538–552. Span induction uses products of witnesses for sums and reuses witnesses under integral scalars. Choose k equal to the final witness. The resolution may depend on f and p, and its finite images are integral above p.

## New/Derivatives/Vacuum/ShortVectors.lean | 1–809

- 1–40. Seek a second integral frame of length coprime to q₁. Modified trace-dual vectors and a cross term change the residue of the length. Data-specific estimates will allow large multiplicities at a prescribed level.
- 41–68. The finite-image lattice is closed under addition and multiplication by integers of E. A diagonal hermitian sum can be read as a real sum of squared norms.
- 69–87. Disjoint union adds frame lengths by splitting sums. A product index likewise concatenates a finite family of unit-multiplicity frames.
- 88–113. For disjoint indexed pairs replace each pair by its sum. Expand the new matrix, recombine the original diagonal contributions with the untouched complement and retain both mixed sums.
- 114–129. The scalar correction t can have either sign. A diagonal entry shows M+t is nonnegative so lifts to a natural length. Lattice closure handles the new vectors.
- 130–162. The maximal real subfield of K excludes √−d and has no intermediate possibility by prime degree. Thus a real quadratic integer is rational and integrally closedness of ℤ makes it an integer.
- 163–187. Lattice membership means the different generator clears denominators above β and no factor is needed elsewhere. Transfer valuations through a Galois element by the induced local map.
- 188–211. The Galois element fixes β and preserves the different valuation, transporting the lattice test. All chosen embeddings send β to the same quadratic generator.
- 212–239. Lattice self-pairing is a real quadratic integer and nonnegative, defining ν. Multiply all Galois conjugates of y by all q₁ powers of ζ to form an orbit family.
- 240–259. Integrality uses both lattice stability results. Orthogonality over ζ leaves only diagonal terms, and permutation of the Galois index makes each equal q₁ν.
- 260–289. Define eᵢ from the coefficient of the cyclotomic quotient times conjugate(β)^j divided by the different generator, j=ceil log₂ q₁. Monic division gives degree φ(q₁)−1 and leading coefficient one.
- 290–317. Identify the minimal polynomial of ζ over K by irreducibility. Transport its quotient and derivative into E. The power-basis trace-dual formula gives the Kronecker pairing with ζ^k.
- 318–346. The embedding matrices multiply to identity by the trace formula. Equal cardinalities via Galois degree allow reversing the factors. Reinsert the common multiplier to obtain the scalar mixed sum with inverse powers.
- 347–368. Conjugate transpose gives the opposite mixed sum. Every prime power p^k dividing q₁ has k≤j, and its base divides (d+1)/4. Thus q₁ divides the jth power of that norm.
- 369–398. At primes over β the different factor directly clears eᵢ. Elsewhere β is a unit and β^j eᵢ is integral since the different divides q₁ and hence (β·conjugate(β))^j.
- 399–428. Reduce the trace t=β^j+(1−β)^j modulo a prime over each p dividing q₁. One base is zero, the other one. For positive j the residue is one, excluding any common prime.
- 429–459. Reality and integrality supply t. The base frame combines inverse powers with the orbits of all eᵢ and has length q₁(1+Σνᵢ). The desired dualResolutionFactor adds t.
- 460–490. Embed the pair indices into the disjoint union, matching ζ^(−i) with the unrotated eᵢ. Both mixed sums together contribute t times identity, enabling pair replacement.
- 491–513. The copy ζe_(φ−1) survives because its power index is one instead of zero. This distinguished vector is retained in the coprime-length conclusion.
- 514–544. Choose natural squared lengths and integral t. Since q₁>1, j is positive and coprimality follows modulo q₁. At β primes monicity and the unit numerator give distinguished-vector norm inverse to the different norm.
- 545–565. A unit linear form requires unit scaled coefficients for every CM place at one p-adic embedding. The β-prime test via weightEmbedding depends only on the image of conjugate(β).
- 566–580. Where periodFactor is a unit take y=1. In the other case its norm equals that of the different and cancels the distinguished vector denominator at all places.
- 581–602. For m≥q₁h+R(q₁+h) reserve R copies of each frame then express the remainder by nonnegative multiples of the coprime lengths. Combining frames gives the minimum multiplicity.
- 603–622. Expansion from order q₀ preserves the nonzero cyclotomic coefficients. Unit roots bound them by binomial coefficients, hence 2^q₀ uniformly in the tower.
- 623–644. Division by X−ζ gives a coefficient sum of at most q₁ terms with unit weights at every complex embedding. Its norm is at most q₁·2^q₀.
- 645–671. Bound ‖β‖ by d via real and imaginary parts. Assuming the different generator has modulus at least one gives ‖τ(eᵢ)‖≤d^j q₁·2^q₀.
- 672–704. The tower formula bounds j by q₀+3s+10. For admissible Data compare the absolute different scale deltaE with √d and cancel to justify the previous denominator bound.
- 705–730. Use d≤exp d and the admissibility logarithmic bounds to control d^j by exp(logB/100). Register this estimate for comparing the frame length with b.
- 731–747. Bound the squared norms over at most q₁ dual indices and f embeddings. Add twice d^j for the trace correction and invoke the logarithmic comparison to obtain h≤b.
- 748–779. Since h is coprime to q₁>1 it is positive. The two frames are fixed before choosing p and the embedding. Either ζ⁰ or the distinguished unpaired vector gives the required unit form.
- 780–809. With R=ceil(6fb) admissibility ensures M exceeds the representation threshold. The combined length-M frame has every multiplicity at least 6fb and still offers a possibly prime-dependent unit-form index.

## New/Derivatives/Vacuum/TightFrames.lean | 1–933

- 1–30. The frame identity with multiplicities is the mechanism for pulling one-variable sections back to a standard multi-coordinate theta function. The line restriction result identifies jets of that product.
- 31–67. The conventions distinguish finite translation scaling from the Gaussian correction defining entireTheta. Twisted shifts carry a multiplier determined by the CM hermitian form. Fourier inversion and torsion integrality are imported.
- 68–97. Choose a CM lattice associated with the unit ideal and a nonzero scaling period. The paired choices certify that the lattice module equals cmPeriod times the quadratic integers.
- 98–131. The selected Chowla–Selberg unit has norm one at every p-adic embedding and a specified area formula for conjugates. Define periodFactor=vacuumRoot/unit and jetScale=periodFactor·areaScale/cmPeriod.
- 132–154. The idele lattice and its conjugate multiply to the inverse different. Multiplying all multiplicities by k preserves membership and scales the frame bound by k.
- 155–185. Density finds y with αy−1 in p times the integral adeles. Thus αy is integral everywhere and unit at the given p-adic embedding by the strict ultrametric estimate.
- 186–218. Sum over CM embeddings by applying the identity embedding to the Galois trace. If multiplication by the relative different generator makes z integral, z lies in the inverse different and has integral trace.
- 219–245. Factor x·conjugate(y) times the different generator through α·conjugate(α) and both integral finite images. The resulting trace is the hermitian product, hence a quadratic integer.
- 246–274. At a place dividing β the image of α is inverse to the different generator, elsewhere one. Transport valuations to show the conjugates of the generator have equal norms under the weight embeddings.
- 275–290. The β test is constant across embeddings, hence so is the idele norm. Compare fth powers using chiFin and vacuumRoot, then cancel the positive integer exponent to get inverse norms.
- 291–320. Conjugate images of inverse-ideal elements divided by vacuumRoot have norm at most one. A y with αy unit gives an invertible ratio and therefore equality of the two local spans.
- 321–338. Dividing vacuumRoot by the Chowla–Selberg unit preserves its local norms. Multiplying conjugate frame coordinates by periodFactor then gives the norm of the integral finite image.
- 339–369. The span is integral since α⁻¹ is integral and contains q₁ by integrality of q₁α. When p avoids q₁ these opposite bounds force periodFactor to have norm one.
- 370–402. All integers have integral finite image. The primitive root generates E over K, separating distinct chosen embeddings. Geometric sums vanish off diagonal and equal q₁ on it, giving the power frame.
- 403–433. Repeat the frame k times for length kq₁. The line argument concerns positive signs and later uses finite-part membership to identify a Gaussian integral.
- 434–455. Set up the exponential generating integral for iterated derivatives with conjugate-linear L. Dominate each term by powers of the operator norm times the Gaussian and a uniform evaluation bound.
- 456–468. The dominating sum is integrable by the Gaussian exponential estimate. Dominated convergence gives the series, and extracting its kth derivative cancels the factorial.
- 469–495. For f in the finite part the real projection fixes f. Along a scaled line the integral represents entireTheta with L(w)=aΣvᵢ conjugate(wᵢ).
- 496–524. The same moments equal jets of the restricted series by the linear chain rule and integrated theta identity. Thus zero jet series implies zero on every line, recovering f at parameter a⁻¹ for nonzero a.
- 525–556. Taylor series respect products and linear scaling. At each degree a line coefficient evaluates a finite homogeneous polynomial. Agreement on all complex vectors forces equality of the truncations and hence all coefficients.
- 557–580. Evaluating at zero identifies theta values of products. For positive signs and finite-part vectors, compare the multivariate jet series of an entire product with its proposed factorization on each line.
- 581–604. Realize line restriction by rescaling and renaming. Associativity of zero-constant substitutions sends each factor to its Taylor series evaluated at (μᵢ·v)X. The one-variable product calculation identifies both restrictions.
- 605–643. Package the product identities for every scale and the value at zero. Establish cmPeriod membership and norm one for multiplicative images of finite additive characters of finite order.
- 644–667. Define the negative translated shift, coordinate-supported coefficients and continuous linear form. Expanding projections verifies equality with the coefficient dot product.
- 668–691. At a real image the areaScale cancels the denominator, leaving b times the hermitian pairing. For two lattice vectors this pairing is a quadratic integer, preserving curve periods.
- 692–718. IsResolutionProduct requires a finite-part vector, entire factors and the twisted product identity at every rational translate. Evaluation at zero gives the corresponding theta value.
- 719–744. For standard V move c into the linear forms and use positive signs. The rational translate remains in finitePart so its jet series is the product of substituted Taylor series.
- 745–769. For monomial sections of degree r+2t+3u matching multiplicities, replace any finite point by a rational translate acting identically on F. It suffices to prove each translated factor integral at zero.
- 770–785. Clear rational-vector denominators by L. Since b·conjugate(δ) is a period and δ has norm N, multiplying each shift by NL gives a period. Apply monomial torsion integrality.
- 786–817. Area positivity permits division by M. The specified area forces the pullback scale factor 1/M. Reorder sums and apply the weighted frame identity to recover the standard hermitian form.
- 818–845. When each form takes a vector into the period lattice, its section translates with the degree multiplier. The product is the canonical multiplier for the sum of pullbacks and cancels in normalized translation.
- 846–869. Existence assumes standard V, a frame of length M, degree-compatible monomials and a period a with area ‖a‖²M√d/(2N), N=δ·conjugate(δ) nonzero. The output gives finite integrality at all primes simultaneously.
- 870–897. Put b=a/conjugate(δ) and apply the area isometry. The product of monomial sections composed with the forms is entire, with section shift behavior by the prescribed degrees.
- 898–917. The conjugate-δ lattice maps to periods. Identify the normalized shift with the signed shift via the trace-one element. Apply Fourier inversion to realize the resulting theta function by a finite-part vector.
- 918–933. Rational finite translation shifts every factor by the negative of its real-image form. This proves the resolution-product condition, giving the all-prime torsion bound. The period condition transfers by equality of entire functions.
