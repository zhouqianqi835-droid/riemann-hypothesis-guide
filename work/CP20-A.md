## Lib/General/Combinatorics.lean | 1–416

- 1–32. Introduce three tools, the q-product identity, fibre counting and Schur extraction.
- 33–54. Define P_m(X) by factors 1−q^l X for l<m and give each d-space coefficient (−X)^d q^choose(d,2).
- 55–74. For H covered by W and U≤W escaping H, adjoining one escaping vector recovers U from U∩H. Modularity gives the equality and rank rises by one.
- 75–87. For fixed v outside H in W, adjoining its line inverts intersection on subspaces containing v. Disjointness handles the reverse composite.
- 88–107. Prove the subspace sum identity by a chain of covers from zero. The field size makes q−1 cancellable.
- 108–129. Rank d at the intersection gives q^d(q−1) escaping vectors. Split the raised coefficient equally among them using Pascal's rule.
- 130–154. Swap the pair sum. Each escaping v contributes −X/(q−1) times the H sum. Adding the contained spaces gives precisely the next factor.
- 155–176. Sum G/D by fibres on finite S. Each image point has positive fibre size, so its shares recover F. No cancellation of D is needed.
- 177–213. Take the determinant of remainder coefficients modulo the universal monic polynomial. Evaluate at coefficients from a root multiset and commute evaluation with ring maps.
- 214–245. Specialize to the nodal polynomial. At each root the remainder keeps the power's value. Vandermonde multiplication and determinants yield the bialternant identity without division.
- 246–264. Interpolate powers below a on distinct field nodes and evaluate at polynomial t.
- 265–283. For the weighted single-root scaling identity, cancel the original Vandermonde using injectivity. Map the unscaled identity into K[X].
- 284–299. Write the scaled row by interpolation. Only the matching basis coefficient survives in the determinant. Apply the bialternant identity to that modified tuple.
- 300–312. In each permutation term the changed row contributes X raised to its column exponent. Summing rows visits every column once.
- 313–339. Express doubled embeddings through an integral basis. Any polynomial relation vanishes on the entire natural coordinate grid and hence after substitution identically.
- 340–348. Expand half an arbitrary target in the complex lattice basis to undo substitution and obtain algebraic independence.
- 349–378. Given fixed multiset sizes and a vanishing linear form, expand the product by Vieta at one using signed elementary symmetric functions.
- 379–394. Algebraic independence separates monomials indexed by exponent choices. Their coefficients show the product of corresponding spans lies in the kernel.
- 395–416. Evaluate each bounded-degree polynomial using reversed coefficient indices. Pad monomials with the zeroth symmetric function to the prescribed degree and multiply the memberships.

## Lib/Weil/Unramified/HeckeGL.lean | 1–662

- 1–40. Set K=GL_n(O), volume one. Distinguish the inverse-coset operator from the ordinary T_j and state separate level applications.
- 41–88. Register compactness and use multiplicative valuation for local congruence depth m+1.
- 89–121. Identify entries of g−1 in an open closed ball of nonzero radius. Depth one means trivial reduction by discreteness.
- 122–134. Negative integer exponents eventually fall below each basic radius, so deep congruence groups fit every identity neighbourhood.
- 135–163. If q belongs to the prime, raising to q increases depth. Factor the difference of powers and reduce the geometric sum to q times identity modulo the prime.
- 164–201. Extend reduction by zero outside integers. Vanishing means valuation unequal to one. Multiplicativity for integral matrices follows inside the integer ring.
- 202–225. Rank-nullity counts kernel dimension. Identify the coordinate line stabilizer and compute its index by transitivity on projective space.
- 226–254. A diagonal uniformizer on s gives determinant order |s| and residue kernel dimension |s| by counting complementary entries.
- 255–265. Integral invertibles on both sides preserve entry bounds and have unit determinants.
- 266–283. If zg⁻¹ is integral, multiplying back gives integral z and reducing yields ker g ⊆ ker z.
- 284–304. Conversely the columns of reduced ϖg⁻¹ lie in ker g. Thus zϖg⁻¹ reduces to zero, exactly allowing division by ϖ.
- 305–322. Apply that criterion in both directions. Equality of kernels detects gg′⁻¹ in K.
- 323–341. Extend an isomorphism from U to the residue kernel to an ambient automorphism. Surjectivity of reduction supplies an integral lift.
- 342–359. Its kernel preimage is U by dimensions. Right multiplication realizes that preimage. Choose enough diagonal positions for any U.
- 360–396. Start with this diagonal, move its kernel and choose γ_U in the prescribed basic set with kernel U.
- 397–413. Compare any g with the chosen representative for its kernel. The quotient determinant is a unit so nullity equals determinant order.
- 414–443. Align kernels within xK to prove any occupied basic set equals KgK. Bound j by n, register finiteness and check transpose stability.
- 444–463. The empty set or an open compact subgroup double coset gives a Hecke indicator. Its inverse version is right invariant.
- 464–488. For K-fixed x use inverse representatives to pass from Kγ_U to γ_U⁻¹K. Equality of quotient classes detects U and ensures injectivity.
- 489–505. Kernel dimension supplies coverage on support. Apply the imported representative sum and remove unit indicators.
- 506–537. Twist by inverse transpose, preserving K and fixedness. Transpose stability identifies indicators and gives ordinary T_j as the sum of π(γ_Uᵀ).
- 538–556. For i+j=n, multiplication by scalar ϖ swaps the two entry tests relative to inversion and shifts determinant order by n.
- 557–587. Translate the indicator using the inverse scalar on T_j x. Undoing this gives T_j from the inverse i-coset operator.
- 588–604. In dimension zero of the indexing subspace only bottom occurs. Its transposed representative belongs to K, so T₀ fixes x.
- 605–629. For integral adelic points test entrywise divisibility of g−1 only where a lies in the prime.
- 630–643. If S and its conjugate avoid these primes, supported integral points are identity there and satisfy principal level.
- 644–662. Compare underlying matrices to commute adjoining an identity block and relabelling with finite adelic embedding.

## Lib/Weil/Unramified/SplitHecke.lean | 1–527

- 1–47. Set out split spherical operators, conjugate adjoints, joint eigenvectors and polynomial normalization.
- 48–86. Pull GL operators through the split embedding. Sphericity means fixed under standard level supported on the conjugate pair, independent of ordering.
- 87–104. A level trivial on S gives sphericity outside S and its conjugate. At split w identify this with local K-fixedness by the embedding range.
- 105–123. Semilinear intertwiners on supported translates pass through each indicator sum. Elements trivial at w commute by disjoint support.
- 124–150. Transport from the conjugate place by projection to w. Equal supported ranges give surjectivity and the star law identifies integral subgroups.
- 151–172. Agreement at w suffices on this support. Conjugate transpose preserves both entry tests and determinant order. Thus the conjugate operator acts by the inverse indicator on spherical v.
- 173–181. Apply GL duality to recover T_j from T at the conjugate index n−j followed by scalar uniformizer action.
- 182–203. Split off the w-component of a locally integral element. It fixes v and the Hecke image by bi-invariance, while the remaining factor commutes.
- 204–221. The imported pairing adjunction inverts the coset. Semilinearity fixes indicator values, so the adjoint on spherical inputs uses the conjugate place.
- 222–246. Preserve character levels inside standard level. Deduce the inverse indicator is Hecke by specializing the adjoint lemma to zero pairing.
- 247–273. Same place and paired places use spherical commutativity, after preserving sphericity and replacing the paired indicator. Disjoint pairs commute directly.
- 274–296. Induct on the generalized adjoint exponent. Commutation makes y=(T−conj c)x lie in ker(T′−c), hence B(y,y)=0 forces y=0.
- 297–323. For finite-dimensional stable spherical U and conjugation-closed split S, a proper span would miss part of a joint generalized eigenspace for conjugate operators by imported linear algebra.
- 324–338. Restrict operators and pairing to U. Positivity, adjunction and commutativity turn each generalized vector into a joint ordinary eigenvector, contradicting that omission.
- 339–359. Reindex eigenvalues by predicate subtype and degree.
- 360–388. Sum i through n with weights (−X)^i q^choose(i,2). HasHeckePolynomial combines spherical membership and scalar action at every argument, allowing zero.
- 389–424. Sum individual eigenvalue relations and preserve polynomial eigenrelations under scaling.
- 425–442. Semilinear equivariance changes X to σX. Pairing adjunction also changes w to its conjugate.
- 443–459. For a vector polynomial identity with scalar factor Q of constant coefficient one, test against linear forms and invert Q formally.
- 460–471. Map the inverse series, multiply through and extract degree r in the original support. Separation by linear forms restores the vector formula.
- 472–497. In the quotient by a subspace containing all polynomial evaluations, substitute −U and test by duals. Extract coefficients and cancel the nonzero q-power.
- 498–503. Above rank the basic set is empty and the operator zero.
- 504–527. Operators acting by one common scalar on all vectors with polynomial p form a subspace. Membership of all evaluations supplies a simultaneous choice of individual eigenvalues.

## Lib/Weil/DualPair/FiniteAction.lean | 1–527

- 1–51. Import canonical theta and pair action. Separate translated finite names, vacuum projection, direct sums and conjugation.
- 52–88. Unitarity gives the conjugate cut determinant as inverse star. Kronecker multiplication realizes inverse action as h⁻¹xg and preserves paired support.
- 89–108. Entry and inverse bounds pass to onHom. Norm-one finite scalars give a central homomorphism.
- 109–125. Split a supported determinant across disjoint A and conjugate A. Outside both it is one, giving divStar of the cut determinant.
- 126–148. Write the adelic scalar matrix and apply the Kronecker formula. Two scalar inputs act by target divided by source.
- 149–172. Lift a saturating element for g⁻¹ by tensoring with identity. Transpose compatibility and Kronecker determinant give the left finite multiplier raised to target rank.
- 173–193. On projected data an integral supported pair leaves only a(det h)/b(det g). Mere local integrality of onHom still preserves projection by commutation.
- 194–215. For supported pairs and conjugate-disjoint A compute the cut determinant of onHom as det(h)^n/det(g)^n′.
- 216–229. Combine conjugated adelic multiplier with pair character. The moved name Ψ(h⁻¹xg) on original f has factor χ_S(h)/χ_T(g) times √|det g|^n′/√|det h|^n, with characters on cut determinants.
- 230–247. A locally integral transformation preserves the box. Its name projects and commutes with the action, giving covariance on moving f.
- 248–265. For pairs integral at finite level, apply this to onHom and pass the scalar through the naming operator.
- 266–295. Translate rationality in Hom to rational entries after left multiplication by T's point and right multiplication by S's inverse point.
- 296–320. Distribute product indices over sums and check signs on both summands for target and source.
- 321–340. Apply imported theta factorization to compatible target point blocks and to the canonical source sum.
- 341–356. Split the block source determinant and Weil action. The source character parameter multiplies across summands.
- 357–377. For relabelled block target action take determinants of the block equality and split the target parameter similarly.
- 378–406. Build an antilinear coordinate change for source negation using inverse norm-minus-one finite unit. Verify bicharacter conjugation, real vacuum, finite pairing and integral lattice conditions.
- 407–429. Negation preserves finite matrices. Identify opposite-sign equal matrices by negation and split υ on the determinant into infinite determinants and finite value.
- 430–446. Complementary minors exchange real multiplier blocks. The imported finite identity supplies the remaining factor in conjugating the full multiplier. Determinant is unchanged.
- 447–473. Negating source flips Hom signs while keeping matrices. Absorb the multiplier ratio into inverted characters times υ raised to each rank.
- 474–492. Match rational points under the coordinate change. Imported theta comparison yields one unit-modulus phase working for every datum.
- 493–512. Moving both points moves Hom by their Kronecker action. Invoke theta movement on common data.
- 513–527. Compose actions and compensate determinant characters to evaluate the old kernel at (γg,γ′h) with prefactor b(det γ)/a(det γ′).

## Lib/Weil/Unramified/HeckeTransfer.lean | 1–729

- 1–44. Import local characters, combinatorics, finite actions and lifting machinery. Aim for a vacuum identity before any lift.
- 45–73. Define frobValue as space character at uniformizer times √q to the specified rank, including the inverse splitting twist.
- 74–98. Record q as a square and use imported unramified evaluation on a concentrated idele with order minus log valuation.
- 99–112. Regroup by dimension. Every subspace occurs in range and residue cardinality is q.
- 113–136. Combine GL sums and conjugate inversion. For spherical vectors the w polynomial uses transposes and the star w polynomial inverses, both embedded at w.
- 137–155. Uniformizer character values have norm one. A supported integral determinant has order zero, killing the unramified base change factor.
- 156–165. Split P_{k+l}(X)=P_k(X)P_l(q^k X) by shifting the product index.
- 166–195. Integrality of yγ_U⁻¹ selects integral y and U inside the residue kernel. Absorb c^dim into X and sum by q-binomial with length width minus rank. Nonintegral y gives zero.
- 196–221. Read the singleton box locally. Unramified base change and υ give the character power. The square root idele norm contributes inverse √q to the order, yielding frobValue after division.
- 222–244. For target action transpose preserves the representative's determinant order and its inverse component is γ⁻ᵀ.
- 245–260. Transpose the translated box test into xᵀγ⁻¹. Replace the vacuum by the box name and apply supported covariance with scalar α^dim, α=a.frobValue n w.
- 261–284. For source action use γ⁻¹ directly on the right of x, with the same determinant order for γ.
- 285–293. Inversion cancels the character denominator in supported covariance, yielding β^dim with β=b.frobValue m w.
- 294–318. Package the two weighted translate identities as named residue data with product lengths m−r and n−r.
- 319–347. Restate the local sum with an outside zero branch, identify residueDatum pointwise and sum through linear naming. Transpose keeps rank and integrality.
- 348–365. Extract the target identity with m-dimensional ambient space and argument Xα.
- 366–382. Extract the inverse source identity with n-dimensional ambient space and argument Xβ.
- 383–404. Restrict pairWeil separately to each finite factor and forget continuity to obtain linear representations.
- 405–427. Assume m=n+k, split w, both base changes unramified and f projected. Supported integral pair action leaves trivial determinant characters, yielding both spherical conditions.
- 428–441. Identify target at w and source at star w with the two rank-dependent residue names.
- 442–452. Since r≤n, m−r=k+(n−r). Cancel nonzero α, β and split the product pointwise to get H_T(X/α)f=P_k(X) H_S,star(q^k X/β)f.
- 453–479. A linear map equivariant on the translates of f inherits both spherical conditions.
- 480–488. Move the sums through that map and substitute αX. This gives P_k(αX) and source input q^k αX/β.
- 489–512. For a bilinear map on a datum submodule assume translated witnesses and covariance at f. Extend linearly to all data.
- 513–528. Covariance identifies the translated operator with target postaction and inverse source preaction. Apply equivariant transfer in this space of maps.
- 529–540. Evaluation on spherical v uses pairing adjunction to return the source polynomial to w. Evaluation commutes with target action.
- 541–563. For the swapped lift require rapid automorphic y spherical at w and the projection and both unramified conditions at star w. Frobenius factors also use star w.
- 564–585. Restrict to rapid functions and use imported lift equivariance with inverse right translation. Transfer at star w and identify supported groups to get sphericity.
- 586–607. Commute inclusion with the polynomial. Evaluation adjunction sends w to star w on the input action, then transfer and output evaluation give the w equation.
- 608–632. For a polynomial eigenvector substitute p in the pairing identity, keeping both the prefactor and the scaled argument.
- 633–656. Specialize to formLift on all data. IsArrow supplies the required equivariance between types.
- 657–684. For determinant character action the compact determinant is trivial under unramified base change. Each transpose representative scales by the base-change uniformizer value c to its kernel dimension.
- 685–700. Absorb c into X and sum over the whole residue space to obtain P_n(cX).
- 701–712. Specialize to trivial character for a globally fixed vector.
- 713–729. For bounded-above v the strict absolute weight inequality ensures nonnegative leading coefficient. Compare both sides at the supremum using nonnegative weights. A positive supremum is impossible, with no maximizer required.

## Lib/Weil/DualPair/ShortIsotropicVectors.lean | 1–598

- 1–36. Outline the cusp argument. A short rational isotropic direction allows differencing against an adelic mean that support may force to vanish.
- 37–66. Define moved coordinates g⁻¹x_S⁻¹c and formulate nonvanishing after finite multiplication with a left inverse over a nonzero image ring.
- 67–89. Apply the ring map. Cancel the outer invertibles and given left inverse to force c zero by field injectivity.
- 90–103. Conjugate transpose and compose the map with star to get the right-inverse variant.
- 104–124. Height above two makes twice the positive first minimum below one. Failure of that larger lower bound supplies a short nonzero vector. The imported small-pairing criterion makes its Gram zero.
- 125–145. Record rational periodicity at zero. Seek vanishing of a bounded invariant map when every supported y detects some finite shift.
- 146–165. Reduce to small coset indicators. Self-duality finds a multiple with nontrivial character at y. Cutting to the conjugate places still gives an adelic multiple in I.
- 166–181. Local constancy fixes that multiplier on small cosets. Invariance makes each image equal its nontrivial scalar multiple, forcing zero.
- 182–203. Encode XzYᴴε by a Kronecker matrix. Use the support test XᴴyY≠0 on finite parts.
- 204–216. Expand a nonzero entry as pairing with one column of the shift matrix. This column witnesses nonorthogonality to its range.
- 217–240. Define adelic span from embedded rational points and their additive subgroup within it.
- 241–254. For finite generators identify this span with all adelic combinations using inclusions both ways.
- 255–269. Reduce c/M into an imported fundamental domain. Scaling back gives a rational translate M times an adele with integral finite part and bounded infinite part.
- 270–290. The continuous additive coefficient map is onto by the span description.
- 291–315. Rational coefficients map into rational points. Choose finite generators and obtain compactness of the quotient as a continuous image of a compact coefficient quotient.
- 316–338. Define subspaceMean by Haar probability. Continuous periodic functions can be averaged in coefficient coordinates by surjective transport.
- 339–358. Two-variable span induction extends isotropy. The Heisenberg cocycle becomes trivial, making shifts additive on the span.
- 359–371. Rational invariance of Λ now gives continuous periodic translated values.
- 372–387. Integrate translated functionals strongly using integrability on each datum to realize the mean as a bounded linear functional.
- 388–402. Composing with any adelic shift in the span translates the quotient integral and leaves the mean fixed.
- 403–425. For fixed finite-part data, local constancy at zero and compactness of the rescaled lattice give a single nonzero M killing all integral finite shifts after scaling.
- 426–447. Combine this M and the fundamental domain bound R. The real shift constant also uses generator count and inverse scale idele.
- 448–462. Reduce all coefficients and move coordinates. A rational translate becomes M times an integral-finite combination u.
- 463–479. Bound each real coordinate by the sum of Rδ terms, then include scaling. The finite action fixes f₀ so only real Heisenberg translation remains.
- 480–506. Commuting shifts past ω uses inverse transport. State a δ^l estimate conditional on uniform difference bounds controlling the value.
- 507–527. Compose Λ after ω with integration at f₀. Replace each shift by a bounded real one via rational invariance and cocycle cancellation.
- 528–535. Apply the imported Fock difference estimate. Finite moment permits conversion from extended norms. Bound the composite operator norm.
- 536–561. Apply this strategy to Λ minus its mean over any short isotropic generating family.
- 562–575. Heisenberg isometries after conjugation bound the averaged operator norm by the original, hence subtraction costs at most two. Rational invariance survives.
- 576–598. Write the centered value as the mean of its differences using full shift invariance of the mean. The probability estimate verifies the conditional hypothesis and gives arbitrary powers with matching moment costs.

## Lib/Weil/DualPair/ThetaLiftConvergence.lean | 1–553

- 1–40. Distinguish translated operator estimates, kernel growth and convergence of rapid lifts on quotient measures.
- 41–70. Strong continuity bounds each orbit on compact sets. Banach–Steinhaus upgrades to operator norms.
- 71–99. Lattice vectors shorter than one are mutually orthogonal by imported reduction theory. At each infinite place dilate their span by two with norm at most two.
- 100–125. Finite coordinates stay unchanged. Inverse norm bounds prevent more than halving lengths and dilation doubles the originally short vectors.
- 126–142. Split by length to bound the new minimum below by min(2λ,1/2). Invert to reduce height to at most max(H/2,2).
- 143–165. Seek a compact representative after a rational translation and removal of k bounded real factors. Mahler's criterion handles height at most two.
- 166–180. Append the first reducing step after inductively reducing the new point. Product norms are at most 2^k. Select k with 2^k≤H<2^(k+1).
- 181–198. Fix the other variable. Compactness bounds representation norms on reduced points and individual factors by 2^a for all large a.
- 199–215. Reverse list induction bounds their product. Thus for each g some rational γ gives operator norm at (g₀,γg) at most 2^a H^a.
- 216–240. For the real pair remove unit determinant phases, split the multiplier by place and use imported minor and Hom bounds with exponent rank product.
- 241–275. Include a compact adelic prefactor using uniform boundedness. The purely infinite pair has trivial finite multiplier and character norm one.
- 276–309. Define lift as quotient integral. ModerateWeight pairs a continuous moderate function with a continuous height-controlled comparison map.
- 310–335. Right target translation moves the datum. Swap the two representation inputs to define the transposed kernel. Rational left invariance follows from kernel axioms.
- 336–345. Open finite subgroup fixedness of the datum supplies the right level needed for automorphy.
- 346–368. Choose one large exponent for both variable reductions. Rational invariance and multiplication of the two translated actions bound kernel values by C‖φ‖(H_S H_T)^A.
- 369–382. Freeze one variable for moderate growth. The lift retains target rational invariance.
- 383–407. Right-translate the integration variable using rational invariance of the product for automorphic y. Moving only source data induces inverse right translation of y.
- 408–425. Rapid decay of y absorbs the source height uniformly, leaving target polynomial growth times the datum norm.
- 426–444. Continuity and rapid times moderate imply quotient integrability. Integral additivity now gives a bilinear lift on rapid inputs.
- 445–465. Strong integration yields continuous linear evaluation in the datum. Evaluation at identity after moving the datum proves target continuity.
- 466–480. Integrate the uniform bound over finite source volume to get moderate target growth.
- 481–497. Pair with a rapid target function. Its conjugate absorbs that growth, justifying linearity of the Petersson product in the datum.
- 498–520. A second rapid function absorbs a moderate weight and the remaining height power via comparison. Continuity and boundedness ensure product integrability.
- 521–538. Use unit weight and identity comparison. Fubini interchanges the two rapid inputs for ordinary bilinear integration.
- 539–553. Conjugate the second input to identify the Petersson adjoint as conjugate of the swapped lift on conjugated input.

## Lib/Weil/DualPair/KernelDecay.lean | 1–592

- 1–49. Import short shifts and lift growth. State the support directions, source decay for injectivity and target decay for surjectivity.
- 50–76. Use a Kronecker matrix for rank-one maps from source columns paired by J to target columns.
- 77–102. IsShortPair requires lengths with product ≤t, one vanishing Gram, rational invariance and either supported nonvanishing of d′ᴴuc′ or zero mean on every datum.
- 103–134. Moved columns are coordinate columns. Multiplying back by g shows their adelic combinations parameterize the original adelic span.
- 135–156. Unitarity transfers the source pairing to the standard form. Kronecker multiplication turns moved rank-one maps into shiftMatrix.
- 157–175. Factor each shifted entry using the diagonal sign. Integral coordinates stay integral by star stability.
- 176–196. Bound the squared real length by summing placewise products of squared lengths and enlarging one factor to the all-place total.
- 197–215. Factor the Gram of the Kronecker matrix, cancelling the inverse source form. Either zero Gram annihilates the whole span pairing.
- 216–243. Invertible d gives the full span of zcᴴJ by undoing d. Even without invertibility, each generator combination has this shape, enough for rational invariance.
- 244–268. Seek uniform |t|^l decay relative to the translated functional norm and l-th moment. Apply the short-mean bound to finite data after naming.
- 269–286. Absorb pair character in Λ. The column span satisfies length, isotropy and rational invariance requirements, giving a mean Λ₀.
- 287–301. In the support branch transport shifts past ω to prove the mean kills this datum. In the other branch factor out the character. Remove the mean from the difference bound.
- 302–324. Combine polynomial growth in ρH with short pairs of size Zρ·2/H for H>2. Choose difference order N+A.
- 325–347. Bound the composed functional norm from the growth hypothesis. For large H use the short-pair gain and absorb |Z| into the constant.
- 348–363. For H≤2 the proposed gain is at least one and the moment bounds ‖v‖. Multiplying out cancels H after weighting by H^N, leaving ρ^(N+2A).
- 364–386. For right-invertible support after a ring map take H as target height and ρ as source height. Use kernel growth and a short source basis.
- 387–411. At high target height use its short isotropic column. Invertible source coordinates and the right inverse guarantee nonorthogonality. Theta rational invariance completes the pair and yields target decay.
- 412–434. For left-invertible support reverse the heights, take swapped moderate growth and a short target basis.
- 435–461. A nonzero short isotropic source column survives each supported map by the left inverse. The target basis preserves detection. Obtain source decay with moment N+A.
- 462–482. At a divisor of the modulus factor reduction through the residue ring and identify the resulting reduction of integral adeles.
- 483–505. Nonzero lift forces local integrality and a modular left inverse. Lift that inverse entrywise through the residue map.
- 506–517. The lifted product reduces to identity and hence is a unit. Correct the lift by its inverse to witness local primitivity.
- 518–534. Control orthogonal sum height by the product via first minima. Expand modular data by singleton indicators.
- 535–561. Choose a divisor using nonempty places. Local primitivity at that place and conjugate-disjoint Schwartz lift give the modular source decay estimate.
- 562–592. For right-invertible support arrange entries in transposed order, use the same local lemma and obtain modular target decay with polynomial cost in source height.

## Lib/Weil/DualPair/ThetaIntegrals.lean | 1–500

- 1–45. Import centre coefficients, finite action, kernel decay and mixed model. Distinguish integrability of absolute slice terms from growth of the total kernel.
- 46–75. Define rational-matrix terms using Hom slices on a split source. HasIntegrableTerms asks finiteness of the quotient integral of summed extended norms, with optional weight.
- 76–91. Move a rational target element through the slice by the Levi formula. Its inverse undoes the frame change, the residual rational action fixes theta and the identity Levi has trivial determinant.
- 92–117. For fixed source point use compact reduction of h and real pair bounds. A rational translate has norm bounded by height to the product of ranks times infinite-place count, up to a constant.
- 118–138. For the absolute sum choose such a translate and view multiplication of each rational matrix by the translator as an injective reindexing.
- 139–152. Bound each term by the theta norm times its slice norm. Apply imported slice summability and the translated operator bound.
- 153–173. For rational y killing the isotropic frame, the shift leaves the slice index fixed. The residual translation is rational and the trace phase trivial by rationality.
- 174–186. Maps from a scaled (k|i) frame kill k by the two Gram identities. Hence each sliced theta functional is invariant under their shifts.
- 187–204. Clear finite denominators of all columns by one nonzero integer and take the maximum real column norm at fixed g.
- 205–221. Scaling by that integer preserves nonzero finite pairing as it is a finite adelic unit. Right invertibility on the unscaled columns gives nonvanishing.
- 222–242. For support right invertible after restriction to moved (k|i) and ring map, seek a bound uniform in target k for the sum of absolute terms on integrated data.
- 243–263. Choose norm-aligning phases and clear frame denominators. Generic short-pair decay at N=0, ρ=1 and moment B supplies a constant independent of the testing functional under the two hypotheses.
- 264–283. For each finite subsum and target point build a phase-weighted functional. The absolute series gives growth for every test datum and frame invariance holds termwise.
- 284–305. Above height two use the short target column and scaled frame. The support condition verifies nonzero pairing. Phases realize the absolute subsum exactly on F, giving one bound for all finite subsums.
- 306–329. The uniform bound and finite quotient volume yield HasIntegrableTerms with unit weight.
- 330–372. Set up semilocal data. Evaluate matrices entrywise and use unitarity to read conjugate transpose as inverse at the chosen places.
- 373–388. ReadsAt provides a continuous section for compact support and idempotent compatibility for dependence on A. Pullback preserves local constancy.
- 389–406. Define thetaLarge with both inverse tame rank twists. IsTargetBounded requires one polynomial source bound uniform in target and characters.
- 407–428. Extend integration linearly from the subspace of integrable functions and compose with the kernel. The bound gives agreement on qualifying data by finite volume.
- 429–451. Nonempty ramification gives nontrivial product. Integral finite pairs transform local data by π(h⁻¹)xπ(g), with only determinant characters left on the vacuum.
- 452–464. Regard the integral as swapped lift of one. Equivariance moves the source action to right translation and target translation fixes one.
- 465–481. Uniform target bounds dominate on compact source sets. Dominated convergence and rational invariance give IsAutFunction.
- 482–500. For nontrivial F and right-invertible support, apply target decay at exponent zero with trivial characters. All moments are available and character phases do not change norms.
