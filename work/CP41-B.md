## Lib/GaloisRep/KillingPolynomials.lean | 1–492

- 1–32. The overview distinguishes annihilation on most Frobenii from identification of the polynomial. Free weights distinguish exponent vectors only within one bounded degree.
- 33–71. Rows select matrix entries and columns index powers from zero. The determinant and powers commute with scalar maps.
- 72–104. Dependence over the fraction field bounds minimal degree. Integral closure lifts the monic divisor and injectivity descends divisibility and evaluation.
- 105–136. Entries of a power of the variable diagonal times x are homogeneous by induction. The weight homomorphism specializes each variable to its Laurent monomial.
- 137–157. Leibniz products have common degree the sum of column indices. The m bound gives support injectivity so zero image implies empty support.
- 158–184. Surjectivity will make every variable necessary. Invertibility gives nonzero determinant and a monomial α in the killing factor’s constant term.
- 185–213. Combining characteristic and diagonal variables bounds total degree by card N. Additivity for nonzero factors and the complementary degree bound give |α| ≤ deg p.
- 214–248. A diagonal coefficient forces every variable into α, hence each exactly once. Multiplication by the inverse removes the quadratic contribution on a common fibre, letting cancellation recover both scalar block identities.
- 249–270. The two projections retain surjectivity and m ≤ n+1. Block restrictions concern the inverse and require distinct indices for off diagonal vanishing.
- 271–300. A nonzero coefficient gives dependence after applying the algebra map. Subtracting two monic degree n annihilators contradicts a nonzero order n minor when n is positive.
- 301–335. Freeness at degree one separates e. A zero Vandermonde determinant on one extra index and the chosen lifts forces a repeated Laurent exponent involving that extra index.
- 336–359. Testing conjugated diagonal units forces each summand in a diagonal entry of Q times its inverse to vanish, contradicting one.
- 360–384. An open refinement suffices for the Frobenius filter. Choosing weight lifts and then matching indices gives an onto map by injectivity of e.
- 385–411. Generic matrix evaluation works over both the field and an algebra. The torus condition asks for transfer of all polynomial identities near one.
- 412–435. The theorem assumes continuity, diagonal span, a most Frobenii killing relation and weight occurrence. Conjugation after scalar extension gives closed minor zero sets.
- 436–463. Right translation converts local vanishing to the required polynomial near one. Density propagates order n+1 vanishing globally and evaluation at one recovers all weights.
- 464–492. Applying the inverse block test at inverse group elements permits span induction and forces bijectivity. Order n vanishing on an open set would imply n < n, yielding the needed generic minor.

## Lib/GaloisRep/Main/AttachedRepresentations.lean | 1–433

- 1–32. The stated attachment criterion involves approximation, and the rank one avatar identification starts from an attached representation.
- 33–61. The Frobenius filter refines each nonempty open set and tests prime norms. The default source map is the identity.
- 62–87. Attachment requires openness of j and one bound for all lifts and coefficients per tolerance. Local compatibility separately imposes goodness, jumps and split Hecke killing.
- 88–115. Existence in SphericalCompat has no local sphericity premise. Every attached representation must satisfy the local clause once sphericity and a place above w are supplied.
- 116–143. The jump projection keeps rank N. The killing projection uses arithmetic Frobenius on the inverse and the local Weil condition can matter at ℓ.
- 144–167. The two accessors specialize the same form and eigenvalue system, with a representation argument only for compatibility.
- 168–191. Divisibility of a power of P by the characteristic polynomial gives root containment upon evaluating, without asserting multiplicity equality.
- 192–214. Compactness yields a maximum norm compared at a product and quotient. Multiplicativity of the Gauss norm permits cancellation of a monic polynomial in coefficient bounds.
- 215–244. Universal polynomial evaluation proves continuity. Openness supplies a nearby lift and the ultrametric ball centered at that lift absorbs both errors.
- 245–271. Equal images in the Galois group give identical coefficient limits and hence equal traces. The subsequent character construction needs a finite idele character and infinity type.
- 272–298. The scalar graph is a subgroup with second projection trivial on the first kernel by nonvanishing of f. Divisibility permits extension and invertibility rules out eigenvalue zero.
- 299–315. The norm one scalar map is continuous. At a split place the local idele divided by its conjugate has exactly the embedded scalar action.
- 316–336. Moving the principal scalar from right to left gives the global weight action and produces the conjugate over original ratio to power κ.
- 337–356. Sphericity transfers to the conjugate place. Duality converts the degree zero operator there into degree one here with eigenvalue minus the constant coefficient.
- 357–378. The character contract fixes signed exponents, arbitrary known local scalar actions and the value at every split uniformizer with a Hecke polynomial.
- 379–406. Starting from an attached rank one representation and a nonzero eigenform, extend the translation scalars. The kernel contains the open inverse image of the stabilizer.
- 407–433. Pairing embeddings verifies the principal relation. Split uniformizers match the avatar on most Frobenii and uniqueness of the negative constant coefficient limit identifies the determinant.

## Lib/GaloisRep/Main/CuspidalTypes.lean | 1–560

- 1–28. Four constructions cover a cuspidal character, controlled level, multiplicity removal and transfer of polynomial vanishing from twisted translates to a torus.
- 29–54. Local level index zero already means reduction to one. The cocharacter formulation uses period maps near one and a cyclotomic twist with negative exponent.
- 55–81. In positive dimension lift the multiplication matrix of a finite extension generator entrywise. Its reduced characteristic polynomial is the irreducible minimal polynomial.
- 82–102. If a whole cross block vanished for a nonconstant predicate the two nonempty blocks would give nonunit characteristic factors.
- 103–133. Smith form gives both zero and nonzero diagonal positions since the idempotent is neither zero nor one. Residue irreducibility supplies a unit across them after conjugation.
- 134–167. Scale a transvection so its parameter has uniformizer valuation. Normality preserves level and the vanishing reverse product gives the required radical element with trace pairing a.
- 168–189. A nonzero uniformizer class modulo the second power admits a detecting additive character. Integral b keeps every sufficiently small trace in its kernel.
- 190–211. The cross term is second order, making the exponential multiplicative. The transvection detects every proper radical and the next congruence subgroup acts trivially.
- 212–236. For an open subgroup containing the specified integral points, project its compact complement inside standard level onto the finite set B.
- 237–258. The projection misses identity because triviality transfers between conjugate components. A product neighborhood then allows separate local depths.
- 259–287. A positive principal power preserves exactly the added support and gives sufficient valuations. The transpose swaps indices and subgroup inversion recovers u.
- 288–315. The next retract compares nonzero images of chosen block units with images of trace one over an algebraically closed characteristic zero field.
- 316–343. Idempotent ranks give the retract inequality. Reindexing block diagonals realizes each diagonal vector in the image of the full product span.
- 344–367. The finite block sum satisfies the trace identities. Its trace gives a nondegenerate realization, continuous by trace continuity.
- 368–390. A missing jump in the trace one realization must also be absent in σ. Rewriting vanishing as zero period maps sets up the proof.
- 391–416. Equivariant intertwiners pull back any period map to zero. Summing their images reconstructs v using trace one and the decomposition of unity into diagonal units.
- 417–440. The existential input is per embedding with indicator jumps. The output has one continuous representation, full diagonal span and simultaneous occurrence, with rank still unspecified.
- 441–462. Wedderburn gives a spanning product. Embedding each block once gives a retract and continuity follows from the fixed projection and inclusion.
- 463–487. Intersect finitely many eventual clauses and take a constant trace limit. A zero total multiplicity would force zero in the distinguished summand.
- 488–510. Retracts preserve finite type and polynomial killing, including the inertia test. Jump occurrence uses the separate contrapositive for the trace one blocks.
- 511–539. Restrict the neighborhood to an open subgroup. On the finite monomial support compare the kernels of twisted evaluation and Laurent evaluation via Hodge–Tate stability.
- 540–560. Applying k to the relation at its inverse times g proves stability. For pure weight the Laurent sum is the identity evaluation times a single monomial.

## Lib/GaloisRep/Main/SeedRepresentation.lean | 1–862

- 1–38. The seed construction assumes odd rank, a split cuspidal type and free jumps. It plans to join embedding specific realizations into one representation.
- 39–68. Inverse transpose identifies the split action. Moving representatives calls for one local correction c valid for all rational and split translates.
- 69–89. The discrepancy is in the level. Removing its dual component leaves a commuting factor and hence the same quotient class after translation.
- 90–110. Frame extension assumes rational equivariance and level invariance. Extend prescribed values on represented cosets by zero elsewhere.
- 111–135. Equality of cosets makes the rational ratio unitary by the frame comparison. The stabilizer then identifies the two values and permits transport of representatives.
- 136–157. The extension restricts correctly and vanishes off definite frames. Evaluation after a fixed translation works on represented cosets, while inverse translation excludes the remaining cosets.
- 158–180. The central eigenform statement requires neatness, finite dimensional values and a split place avoiding the conjugate level. Its local linear map may depend on the place.
- 181–204. Setting the split translation to identity recovers rational equivariance. Central translates preserve support via similitudes and commute with level action.
- 205–225. Neatness gives finite dimensional cyclic span, nonzero by restriction. The chosen central eigenvector uses the same finite linear combination on each local map.
- 226–240. Prime residue cardinality lets nonzero d generate additively. The quadratic identity supplies Bézout coefficients for the element and its conjugate.
- 241–265. To identify degree and rank one needs diagonal span and free jumps at the chosen embedding. Its induced place supplies an open decomposition group chart.
- 266–289. Crystallinity gives a Hodge–Tate frame. At g equal to one the occurrence hypothesis puts each e in its weights, and inverse frame entries transform with negative row weights.
- 290–306. Restriction to the decomposition group preserves nearby vanishing. The chart transfers it to the twisted translates needed for the cocharacter criterion.
- 307–332. Each embedding supplies a continuous representation along a supremum of two filters. The chosen ℓ place must survive F and generic monicity is imposed away from ℓ.
- 333–354. The diagonal span construction and unit valuation yield the matrix killing hypothesis. After fixing rank, distinct required jumps and equality of cardinalities upgrade occurrence to equality.
- 355–379. An integer supported at exactly w from the level lemma witnesses failure of disjointness when G w fails. Otherwise the w component directly excludes intersection.
- 380–404. The character lemma assumes nonzero level, a nonzero central eigenform and prescribed rational scalar exponents. Nonvanishing allows scalar cancellation.
- 405–429. The level kernel is open and the principal scalar acts by ξ. Norms of local units are integral and give trivial support on the level by safety.
- 430–448. The level support adds w₁ to selected places from S and its conjugates, excluding conjugate base primes below w₀ or w′.
- 449–464. The place of ε lies above ℓ. The restriction on w′ above ℓ prevents losing both members of a conjugate pair.
- 465–483. The standard embedding of the entrywise conjugate gives the rational action via the coefficient system and has the correct inverse transpose.
- 484–504. Only two quadratic restrictions are possible. The conjugate one would put w₀ over the prohibited conjugate base prime by the norm test.
- 505–527. The PEL input requires a safe v, neatness, good reduction at safe places and nonnegative weights realized in degree ν+1. Only one embedding carries prescribed jumps.
- 528–544. Localizing away from safe primes preserves v as a nonzero proper ideal. Hence each maximal ideal contracts to a safe prime and the model theorem applies.
- 545–572. Exact level support plus the separation of w₁ yields safety at v and conditionally w′. The level distinguishes w₁ from its conjugate.
- 573–591. A split base prime away from both projected exceptional sets and N suffices for safety at u.
- 592–606. Covering each exceptional pair and avoiding the conjugate of w₀ forces divisibility at w₀. Safety excludes S in both orientations.
- 607–634. Intersect the open stabilizer with the two inverse images of first congruence and pro Iwahori. Integral points trivial at the enlarged set satisfy all three.
- 635–657. The Hecke sum eigenvalue includes a power of the inverse central character on the norm of a uniformizer, indexed by j.
- 658–674. At identity the local map sends f to ψ. Its action on translates suffices to commute the basic double coset sum and then apply the central correction.
- 675–702. Odd rank, the root of unity, local cuspidality and the placement of v and w′ support the one embedding theorem. This step has no freeness premise.
- 703–725. Obtain a coefficient system with shift μ, a second CM type singling out τ₀ and a level divisor N. Prime norm frequency supplies a distant neatness place.
- 726–745. Select a stabilizing principal level using the pair cover. Safety gives Hecke eigenvalues and avoiding the conjugate of w₀ guarantees nonzero level for the PEL data.
- 746–770. The central form provides local maps sending f to ψ. They transport the cuspidal character at w₀ and the integral fixed vector condition at w₁.
- 771–790. The shifted jump multiset is empty unless τ₀ restricts to s₀. In the matching case the coefficient system and test vector give nonnegative occurring weights for the model.
- 791–811. Twisting by the base changed character removes both central factors and shifts. Every inducing embedding at a safe place restricts to s₀, and generic safety follows from prime norm.
- 812–837. The final seed assumptions include the specified transformation of the form itself, a separate ℓ place outside both exceptional orientations and free weights occurring there.
- 838–862. Prime norm and avoidance give generic monicity away from ℓ. Joining the embedding realizations identifies rank and characteristic polynomials, with the w′ clause conditional on avoiding S twice.

## Lib/GaloisRep/WeightCongruence.lean | 1–737

- 1–29. The plan uses uniform closure of spans, first for free weight matrix coefficients and then for models with a prescribed level character.
- 30–60. The weight includes determinant powers. The polynomial convention assigns the q factor and alternating sign to the operator indexed by complementary degree.
- 61–90. Each infinite place selects the component induced by its conjugated embedding. The chosen extension to the completion gives continuity.
- 91–122. The model is semilinear after applying the inverse Weyl action then M. Rational points satisfy the required comparison by restriction of each extended embedding.
- 123–154. Adjoin all embedding images and the values on finitely many double coset representatives. Equivariance and stabilizer invariance put every coordinate in that finite extension.
- 155–182. Ultrametric localization requires agreement on fibres cut out by all multipliers, on a compact nonempty domain. Assume a positive lower obstruction to approximation.
- 183–206. Bounded multipliers preserving the module form a ring. Those permitting approximation to tolerance define a proper ideal contained in a maximal ideal m.
- 207–230. Off the common unit norm locus Z some multiplier outside m contracts at that point. Powers and compactness of a directed open cover give one global bound.
- 231–256. Normalizing the maximal oscillation on Z would split a multiplier outside m into two elements of m. Fibre agreement now contradicts the ideal construction even if Z is empty.
- 257–273. Finite rank would yield total degree n and an (n+1)st root of ℓ whose norm valuation forces n+1 to divide n.
- 274–299. At the first lexicographic difference a gain of y j plus one dominates the entire tail loss by the total degree bound. Negation reverses the order.
- 300–323. The rapid powers bound all terms of the shorter tail while κ j occurs in the longer one. Only a lower bound is required at height one.
- 324–349. Density assumes one finite coefficient field for all matrix entries and factorization of the target through z. Infinite ambient rank provides independent coordinates.
- 350–371. The triangular substitution uses those coordinates. Multiplication by a first column entry increments just the height one multiplicity, preserving the graded span.
- 372–392. Linear independence recovers every z entry from the multipliers. A nonzero leading minor product translated back and scaled interpolates each fibre.
- 393–419. Expansion into the minor basis with determinant factors gives the required Weyl coefficients. Rapid decrease supplies freeness for each generator.
- 420–445. Either orientation of the CM embedding induces the required pair of finite places by conjugation.
- 446–478. A split translate has trivial components outside its pair. Conversely triviality in an inducing component descends by injectivity and the unitary relation.
- 479–510. The scalar and contraction are fixed before the varying form, polynomial and intertwiner. The eigenvalue is the normalized transported coefficient.
- 511–538. Include one among the candidate maximal entries. Its negative reciprocal and an integral factor normalize the complementary Hecke sum, including zero outside the degree range.
- 539–553. Intertwining identifies each summand with a translated model. Sphericity gives the coset sum and the coefficient formula inserts the integer factor.
- 554–570. A positive operator bound C allows approximation to ε divided by C. The span image condition transfers approximants.
- 571–592. Splitting places and reindexing tableaux separates both Schur and determinant factors into a Kronecker product.
- 593–614. The stabilizer and character kernel give local constancy. The extension image condition places all selected components in the finite compositum.
- 615–640. Approximation needs simultaneous triviality of the character and action on f on the component kernel. Available models must admit the specified intertwining on the complementary action.
- 641–661. Transporters index the sum. R carries the complementary weight and character, while Φ carries the selected weight and compensating inverse character.
- 662–681. Equivariance makes each transporter term the original model. Only its double coset contributes, and division by the positive automorphism count restores the value.
- 682–701. The kernel condition yields factorization through the selected components. Compactness bounds R and ultrametricity controls the transporter sums independently of their length.
- 702–719. Glue the approximating and original weights. A contraction on the selected tensor factor intertwines on the complement and a delta form supplies the other vector.
- 720–737. The final equality compares transporter summands after moving rational action into the Weyl matrix and multiplying Kronecker factors.

## Lib/GaloisRep/Main/SplitCase.lean | 1–669

- 1–36. The split case treats odd rank with a primitive 5040th root and specified quadratic splitting. Eigenvalue approximation is by combinations of seed data.
- 37–73. The place certificate fixes an inducing embedding, equality below z and avoidance of y and u in either orientation, including the induced pair over u.
- 74–96. Choose x above the same base prime, hence over ℓ. Lifting the valuation to Ω produces θ and uniqueness determines its induced place.
- 97–114. The four possible pair coincidences each contradict separation from u, completing the certificate.
- 115–134. Evaluating the coset sum at one nonzero coordinate puts every eigenvalue and hence the transported predecessor coefficient in the field of values.
- 135–163. The approximation theorem requires a complete set only for the negative predecessor coefficient. It requires all signed coefficient pairs in the monoid generically.
- 164–183. The negative predecessor coefficient recovers each approximating trace. Localized filter limits and completeness give a continuous trace nondegenerate realization with paired traces.
- 184–205. Apply polynomial evaluation in the monoid to Newton expressions, choosing one tolerance index for all degrees through a. Higher coefficients vanish by monicity and degree.
- 206–234. Multiplying back by the weight recovers f and proves nonvanishing of its identity model. Equal total degrees allow cancellation of a common affine shift.
- 235–256. Counting the tail interval rewrites jump formulas as affine transformations with multiplier one or minus one according to CM orientation.
- 257–277. Define the integral level by first congruence at v and an off component condition in V. This keeps the whole placed local subgroup available.
- 278–294. Pull the character back by evaluation at v. Second congruence supplies local triviality and the level criterion on elements trivial at v reduces to V.
- 295–323. The local limit needs fixed jump multisets, split degree control and scaled coefficient pairs for any local Hecke polynomial, with scaling allowed to vary by index.
- 324–349. Evaluating at unity forces the sum of weights to tend to one. This preserves multiplicities and polynomial evaluation cancels the nonzero scaling in coefficient times trace.
- 350–373. A finite support for the off component subgroup avoids x and its conjugate. At disjoint spherical places deleting x changes nothing.
- 374–404. The type level records the local character and triviality off a finite set U. It includes v in U while excluding x in both orientations.
- 405–432. Apply the local level construction to the off x subgroup. Inserting v gives the required finite set while preserving avoidance for disjoint spherical pairs.
- 433–453. The character space lies in the off U fixed space. Finite dimension and stability under split Hecke operators give spanning by eigenforms.
- 454–482. The free weight seed keeps κ over the inducing pair of u, with freeness elsewhere. Its local assertion still requires u and its conjugate outside U.
- 483–504. Transfer the level character to v and take free jumps at x. Matching quadratic primes allows the seed theorem, and equality of weight data restores jumps over u.
- 505–529. Away from ℓ and both exceptional orientations, negative coefficient membership suffices for constructing an attached representation with the prescribed trace pairs.
- 530–556. A finite extension containing all form values is complete. Lift coefficient pairs when available and use generic Hecke data to ensure simultaneous validity and monicity.
- 557–578. The split result assumes the discriminant condition under u and every ℓ place. It targets existence and the local clause for every attached representation.
- 579–599. Choose z equal to u if above ℓ, then v and x separately above the same quadratic prime. Install the cuspidal character at v using the stabilizer.
- 600–621. Contractions test all permitted split places, restricting those over ℓ to u. The selected weight kernel forces triviality at v and x as needed for closure.
- 622–644. Decompose the level space into eigenforms, apply the seed construction and check local intertwining. Nonvanishing and uniform closure give a common monoid for the contraction eigenvalues.
- 645–669. Away from ℓ normalization is minus one, providing attachment. Sphericity excludes both orientations of u from U, so scaled coefficient membership and trace equality give the local limit for arbitrary ρ.

## Lib/GaloisRep/Main/OddRank.lean | 1–517

- 1–33. The strategy descends by weak base change and glues representations on open subgroups. Sphericity and polynomial transfer use different local conditions.
- 34–64. The odd rank result assumes a primitive 5040th root. The step field is cut out by the symmetrized character while comparison uses the additional kernel of χ.
- 65–92. The intersection of the two open kernels fixes the step field and therefore maps into its absolute Galois group.
- 93–114. Descent transfers finite type, pulled back jumps and killing on the intersection. Local Artin triviality and splitting follow from full decomposition group containment.
- 115–137. At matched places outside the conjugate closure the same polynomial transfers with equal norm. A nonzero vector permits cancellation proving uniqueness.
- 138–160. Restricting attachment uses the open embedding of Galois groups, normality for the nondegenerate trace form and openness of the subgroup inclusion.
- 161–191. Generic inertia containment and membership of the particular Frobenius imply decomposition containment. Matching lifts the prime norm datum and uniqueness identifies the polynomials in the estimate.
- 192–219. The two attachments imply equal traces on the common subgroup. Normal restriction gives a semiprime span, hence an invertible intertwiner.
- 220–240. The intertwiner works on an open neighborhood and makes a retract. CM type restriction identifies the pulled back jumps.
- 241–260. Inertia containment suffices to descend goodness. In the split clause decomposition containment sends the geometric Frobenius and matched Hecke polynomial upstairs.
- 261–295. With trivial local data the Hecke operator is identity. A subspace containing the nonzero form has nonzero restricted trace, enabling weak transfer with empty exceptional set.
- 296–318. Decomposition killed by the symmetrization excludes nontrivial stabilizers upstairs. Inertia killed by χ gives triviality on norms of local units.
- 319–342. Gluing assumes coset coverage by groups containing I, simultaneous killing of all its conjugates and prime norm Frobenius coverage. Take the normal core of common kernels.
- 343–366. Normal restriction preserves trace nondegeneracy on each intersection. Attachment gives equal traces and a conjugator that works after correction by an element of the core.
- 367–393. All conjugates killed puts I in the core. The initial representation kills its intersection with that core, making corrected multiplication well defined. Openness and the same image transfer continuity and trace nondegeneracy.
- 394–410. Chebotarev places some covered Frobenius in any nonempty open set. Refine inside that subgroup and transfer its coefficient estimate by conjugation.
- 411–437. For arbitrary w in odd rank use a factorial modulus times ℓ. It covers w, the stabilizer exceptions and all norms up to T.
- 438–459. For each modulus obtain a quadratic step, bounded inertia generators and local kernel clauses. Choose a weak base change with empty exception set for each.
- 460–480. Splitting for all ℓ places and places dividing the modulus gives the split case upstairs. Existence at one place supplies a representation for each step.
- 481–499. Step unramifiedness transports sphericity. Restrict each attachment to the step kernel and glue step zero with indices shifted by its inertia bound.
- 500–517. Bounded generating places avoid ℓ and the exceptional set so the later representations kill conjugate inertia. Prime norm Frobenii enter at the norm index and local compatibility descends from step zero.

## Lib/GaloisRep/Main/QuadraticStep.lean | 1–574

- 1–32. The auxiliary quadratic field is encoded by a symmetrized character. The hypotheses use an actual primitive 5040th root in E and a coprime conjugate pair in the base prime.
- 33–68. Conjugation commutes with passing below, so splitting lifts. Finitely many primes divide a given nonzero integer and both exceptional orientations can be avoided cofinitely.
- 69–86. If no place above u avoids both given pairs, all places over its rational prime belong to a set of at most four by conjugation.
- 87–115. Project that bound to cyclotomic subfields. For an unramified prime the order times the count equals the totient, forcing divisibility by both 80 and 63, impossible.
- 116–146. Extract the odd part b of the modulus divisible by four. The auxiliary norm C is three modulo four and coprime to the modulus.
- 147–165. Dirichlet gives a large prime in the required residue class, expressible as a sum of two squares and avoiding C, n and the different norm.
- 166–187. Multiplying the two explicit norm expressions produces D. Avoiding the different makes q a uniformizer and the C factor a unit. Galois acts by signs on a square root.
- 188–210. The sign action defines a locally constant character with values zero and one half. Nonzero b distinguishes signs and twice the character vanishes.
- 211–236. A sign swap would give equal valuations to one plus and minus cu. Squaring their sum would force four into the forbidden ideal power.
- 237–258. The real twist seeks an inverse square congruence or a nonsplit unit alternative. Chinese remaindering chooses α on one side of each split pair and one elsewhere.
- 259–281. If s vanishes the local conditions are vacuous. Otherwise its norm is real and nonzero. The two split orientations use i or conjugate α, and a fixed place avoids two.
- 282–300. Factoring (D+1)/4 gives either β or β−1 in the prime, each coprime to its conjugate. Inertia inclusion follows by projection.
- 301–319. Inertia fixes the root by the congruence test or the unit root lemma with two invertible. The latter alternative need not give decomposition control.
- 320–347. Splitting excludes the unit alternative, yielding decomposition control. Multiplication of b and its conjugate by i divided by the real twist gives a root of minus D.
- 348–363. Nonzero factors allow a sign comparison. The symmetrized character vanishes exactly when the product of the two roots times a base scalar is fixed.
- 364–386. Assume nontrivial symmetrized inertia at P away from n. The norm cutoff admitting P also admits its conjugate, so H contains both inertia elements.
- 387–406. Their two character images are the complementary coordinate vectors over the two element group. Four exponent choices therefore suffice to move g into the joint kernel.
- 407–430. Taking k the norm of the ideal generated by four excludes four from every kth prime power. Local inertia acts transitively on square roots of a uniformizer.
- 431–456. The quadratic step bundles bounded inertia generation away from n, base splitting above n and separate decomposition and inertia assertions for the two kernels.
- 457–485. The modulus 4n times (2n) to power k ensures D is three modulo four and gives deep congruences at primes above two or n.
- 486–509. Construct the twist and the two square roots. Fixing the root of minus D detects the symmetrized kernel and follows at each controlled place from the local test.
- 510–532. Inertia over P moves the nonzero root. Nontriviality and unramifiedness over two give a step, and the fixed root embeds the required quadratic field.
- 533–551. The norm cutoff is P.q, divisibility of (D+1)/4 supplies base splitting, and fixing b supplies the extra kernel conditions.
- 552–574. The final accessor exposes the generation and local clauses together, retaining the split premise for full decomposition containment in the smaller subgroup.

## Lib/GaloisRep/Main/ThetaLift.lean | 1–512

- 1–32. Theta lifting increases rank by s greater than n. The original polynomial is recovered after twisting the lift and accounting for the extra character factors.
- 33–64. At nonzero x the finite sum converts termwise to x to the rank times reciprocal evaluation at the inverse. The character normalization also involves the splitting character.
- 65–93. For integral isotropic x take z equal to the inverse level on the conjugate closure of B. Integrality of g and z times the inverse difference will imply stabilization.
- 94–119. The component cut on B lies in the principal level and cancels that of g. The remaining translation is integral and isotropy removes the phase in the Weil action.
- 120–146. A maximal valuation in each column bounds the error sum. A nonintegral maximum would force z integral there, contradicting the local level bound on the inverse.
- 147–171. The vanishing lemma assumes distinguished identity rows and integrality wherever z is integral. Translate the inner product back to a vacuum and expand its transformed partner.
- 172–192. Moving the vacuum projection onto the other factor reduces to showing every integral averaging vector fails the necessary integral box test.
- 193–217. At the identity rows that test forces D integral, then zD integral and g in standard level. The resulting support calculation is needed for sharpness.
- 218–249. The weak rank inequality gives an integral isotropic frame. Translate the vacuum and intersect its stabilizer with H, excluding already spherical places from the bad set.
- 250–268. Conjugation preserves the integrality test for z. On the chosen intersection the coefficient is constant, and outside it the vanishing and stabilizer tests combine.
- 269–296. Full degree of the lifted polynomial and μa equal to one enable comparison at every nonzero complex argument. The finite product yields roots q to power l times νa.
- 297–323. Columns below the initial rank agree and c ≤ e recovers the full determinant exponent at height n. This gives correspondence of the two parameters.
- 324–348. Expanding Frobenius values cancels the rescaling against the character indexed by s,s. The extra roots use the larger rank and the index s−l.
- 349–376. The stabilizer inclusion gives the required adelic level. Under the strict rank inequality Rallis injectivity and the algebraic form equivalence exclude a zero lift.
- 377–400. The reciprocal eigenvalue hypothesis is a product of a rescaled original evaluation and a q product. The conclusion asks for a monic polynomial after scaling roots.
- 401–421. Recover the split operator scalars and cancel the nonzero form to equate the two evaluations. Monicity gives degree and the two scalar identities supply the factorization.
- 422–450. One lift of a nonzero positive rank form works simultaneously at all spherical places. Polynomial transfer requires a split place and an original polynomial there.
- 451–479. Corresponding parameters give joint harmonics and sharp finite data give the arrow. The strict inequality supports nonvanishing after lifting the adelic representative.
- 480–512. Sphericity excludes w from the bad set, so the vacuum projection fixes the datum. The arrow transports compact invariance and split eigenvalues then give the scaled polynomial.

## Lib/GaloisRep/Main/AllRanks.lean | 1–798

- 1–33. The overview distinguishes the target spherical theorem from later statements for pro Iwahori eigencharacters and product labels. Attachment is coefficientwise approximation.
- 34–62. Local annihilators are weaker than characteristic polynomial identities. The plan uses two lifts to rank 2n+1 and also introduces isotypic spaces via eventual eigenconditions.
- 63–93. Weil data and the algebraic character normalization are fixed. At ℓ the local killing assertion uses Weil pairs along local data, while elsewhere it uses matrix evaluation.
- 94–123. The desired two tame trivial characters satisfy upper weight bounds and unequal split coefficients for every common k and arbitrary independent j and j′.
- 124–147. Negative multiples of the torsion order suffice for existence and differ at one infinite place. Dividing a hypothetical equality by absolute values makes the quotient trivial on the norm one idele.
- 148–163. Clearing finite valuations by a positive power and a rational correction makes the latter torsion by its distinguished embedding. A unit cannot cancel a positive uniformizer power at the split place.
- 164–183. Subtracting traces locally presupposes an actual continuous trace nondegenerate residual representation, good summands and the stated additive jump multiset.
- 184–203. A constant trace limit with signs one and minus one subtracts jump counts. Killing descends when a single polynomial kills every member of this signed family.
- 204–223. Local annihilation is closed under sums and polynomial multiples. Bézout recovers P from killing by Pa and Pb if a and b are coprime.
- 224–242. For positive ranks and a degree match, generic monicity and avatar agreement give a limit formula for the negative predecessor coefficient of P.
- 243–265. Additivity of the next coefficient of a monic product subtracts the character sum. The two convergences are taken along Frobenii approaching the same g.
- 266–296. Trace continuity gives representation continuity under trace nondegeneracy. Traces at all powers factor the characteristic polynomial, and the monic coefficient bound cancels the extra factor.
- 297–317. Two attachments to enlarged systems use ranks adding exactly and character families disjoint across the two indices. The conclusion includes both trace formulas for every attachment.
- 318–333. The common coefficient limit equates the differences. The imported character cancellation theorem realizes one residual trace and monic cancellation gives attachment. Limit uniqueness identifies every other trace.
- 334–356. Twisting preserves the trace condition. Generic monicity matches the exponents under root scaling and compactness gives character norm one so the approximation keeps its size.
- 357–385. The enlarged rank must be odd with increment exceeding the original rank. Local jumps add the negative infinity types, and the split polynomial gains the extra linear factors.
- 386–403. Separate the twisting character ν from the added characters θ. Theta transfer gives a nonzero eigenform and the odd rank theorem supplies σ.
- 404–426. Generic avatar equality, degree and scaling attach the twist to the product. At the fixed place use spherical compatibility upstairs and unramified character data for the local twist.
- 427–452. The original jumps occupy the initial segment. Extra jumps require reverse order outside the CM type. Substitution of the scaled variable gives divisibility for local killing.
- 453–480. For arbitrary nonempty rank with Weil data set t equal to rank plus one. Both low weight characters now produce attached representations at the same odd rank.
- 481–499. Generic split Hecke data and simultaneous avatar agreement separate every cross pair on a nonempty set. This supplies global character disjointness and the required trace formulas.
- 500–516. Turn each avatar into a continuous scalar representation. The trace subtraction lemma transfers goodness, jumps and the conditional killing statement for either lift.
- 517–531. Each extra linear factor divides its own product. Cross separation at this split place gives coprimality before mapping coefficients, hence Bézout removes both products.
- 532–562. Patching uses the ℓ adic valuation ring as a distinct type. Its algebra structure on complex numbers uses the inverse of the chosen isomorphism.
- 563–591. The preserving algebra respects a specified integral submodule. Local translations generate the local algebra and the eigencondition imposes equations only at split places.
- 592–612. Isotypic spaces are submodules defined by one system through cofinite membership, permitting the finite exceptions to depend on the form.
- 613–631. Choosing eigenvalues fixes the polynomial system. The epsilon selected representation is arbitrary unless existence is established.
- 632–658. Translations trivial at w commute with each generator, hence the adjoined algebra. Each term of an indicator Hecke sum is zero or a supported generator.
- 659–678. Unpacking the intersections recovers sphericity and eigenvalue equations at split places, giving the chosen polynomial. Cofinite membership is the chosen witness property.
- 679–696. Away from the operator’s place and its conjugate the local actions commute. This preserves both compact fixed vectors and Hecke eigenvalues, hence isotypic membership.
- 697–717. With a primitive 5040th root prime norm implies splitting, so a nonzero member is an eigenform. Conversely sphericity off a finite set gives local eigenvalue choices.
- 718–743. Eventual membership for the chosen values defines a submodule by finite intersection. To test independence choose common good places for the finite sum under consideration.
- 744–764. Joint eigenspaces over good split places are independent. Equality of restricted systems gives eventual equality of the defining spaces, hence equality of the isotypic submodules.
- 765–798. Apply independence to the finite relation. Epsilon selection yields attachment from existence, supplied for a nonzero member in positive rank on a standard space with Weil data at any chosen place.
