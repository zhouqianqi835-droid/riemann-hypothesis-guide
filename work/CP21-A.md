## Lib/Weil/DualPair/Defs.lean | 1–722

- 1–62. Introduce the pointed spaces, Weil data, characters and integrated vector used for pair kernels.
- 63–113. Flatten with row first. The product of signs gives the standard Kronecker form and the unitary realization supplies onHom and determinant.
- 114–132. Both Gram and point use target times inverse transpose of source. Reverse products under transpose and apply the two point identities.
- 133–171. Restrict υ, form base change times υ⁻ᵏ and separately rankTwist. Negative counts add on sums and complement under negation.
- 172–190. Multiply the restricted Weil representation by a(det h)b(det g)⁻¹. Both factors multiply, and applying θ gives pairTheta.
- 191–239. A nonzero ideal avoiding conjugate prime pairs has finite quotient and finite support. Choose reduction from the imported existence theorem.
- 240–285. Read reduced entries only after testing integrality on those places, extending by zero. Apply the Schrödinger operator to the vacuum and integrate v. Polynomial v and standard twists specialize the kernel.
- 286–340. Package the chosen integral idele with kernel, order, denominator and off-support laws. The modulus condition gives conjugate disjointness.
- 341–361. Lift classes by global representatives. Reduce a patching idempotent and two divisibilities to descend the valuation-pair property.
- 362–409. Extract the generator properties. When components agree on the support, their difference equals t times its complementary projection. Thus reduction ignores discarded coordinates.
- 410–441. One lifts to the box. Within the box the point indicator tests whether t⁻¹(x−x₀) is integral there.
- 442–473. Outside the box recover x from that difference to exclude membership. Integral translation preserves the test and adds the reduced shift.
- 474–497. Approximate x modulo a nonzero global d in the ideal, killed by both maps. Agreement on integers then gives equality and compatibility under factoring.
- 498–521. Decompose into coset functions for local constancy and bound support using the box. Idempotence ensures dependence only on selected components.
- 522–548. Rewrite the local pairing as the lift of the conjugate product. Lift each residue translation into the complementary integration box and use Haar invariance and Schwartz integrability.
- 549–561. Summing translated functions gives the box times a constant. Fourier evaluation at zero and the finite integral sum give the average over all residue vectors.
- 562–595. Surjectivity, the kernel test and imported self-duality give a primitive character evaluating at t⁻¹x.
- 596–617. The conjugate projection lies in the conjugate closure. The local action on the box converts translation of projOn to a character multiplier.
- 618–647. Bring dot products under reduction on integral inputs and vanish outside. This realizes a residue character by translating with the conjugated projection of t⁻¹u.
- 648–670. Fourier-expand a point mass with coefficient ψ′(−a·b) divided by the full vector count. Orthogonality uses primitivity.
- 671–685. Disjoint supports force zero norm so finite Heisenberg and ϱ agree on each translation. Distribute the linear maps.
- 686–722. Reading a rational Kronecker product through the inverse point multiplies A on the left by x_T⁻¹ and B on the right by x_V before transposition. Register invertibility of J.

## Lib/Weil/DualPair/Kronecker.lean | 1–53

- 1–31. Tensor both inverses and apply the product identity in both orders to obtain a GL element.
- 32–47. Given SK=1 and J=T⊗Kᵀ, tensor target isometry with source inverse transpose. Inversion and transposition each reverse products so together preserve order.
- 48–53. Entrywise ring maps commute with tensoring by multiplicativity.

## Lib/Weil/DualPair/WeilAction.lean | 1–818

- 1–80. State point, datum and kernel actions and the scope of the real, finite and lift laws.
- 81–111. Flattening and unflattening cancel definitionally. Reindex the double sum to obtain tr(xᴴy).
- 112–125. Mathlib vec uses the opposite order. Apply it to the transpose, reversing the product to recover AXB for A⊗Bᵀ.
- 126–171. Read onHom as hxg⁻¹. Entrywise continuity, real pair blocks and the finite tensor formula give trivial real action at finite inputs.
- 172–204. Project determinants through ring maps. The determinant on Hom is (det h)^n(det g)^(−n′).
- 205–234. Rational coordinates become x_T⁻¹xx_S. Products of rational entries keep onHom rational. Determinant survives conjugation so automorphic characters are trivial there.
- 235–262. Circle values give nonzero denominators for continuity and cancel against conjugates in the inner product.
- 263–293. Rational action pulls functions back along h⁻¹xg by omega_ratEmbed_apply. The product law transfers a right translate to the datum. Composition with θ is jointly continuous.
- 294–356. Assemble real pair maps by place and twist realWeil with determinant powers γ on y and −γ′ on x. Invertibility handles negative exponents.
- 357–390. For sign-block matrices use triangularity for determinant factorization and the inverse product for the reciprocal negative minor.
- 391–422. Ordinary unitarity preserves the Gaussian. Integrality of both finite k and its inverse preserves lattice membership, giving vacuum function invariance under substitution.
- 423–462. Block zeros enable minor multiplication on both sides with compact factors. Finite integral factors have trivial multiplier. Coefficients acquire the multiplier under inverse substitution.
- 463–504. Conjugating the positive holomorphic coordinates changes the inverse to a transpose. Negative coordinates use the inverse. Evaluate the polynomial with the Gaussian fixed and retain the inverse negative minor.
- 505–549. Mismatched product signs force at least one factor entry to vanish. Thus the tensor and the assembled real point respect signs.
- 550–576. Split off y⊗1 using its nonzero minor. Group negative tensor indices by the signs to compute the ratio of x and y minors and multiply over places.
- 577–605. Combine twists with opposite-sign multiplicities. Substitution stays at one place and depends on equality of signs. P=1 leaves just the character.
- 606–624. Package pairThetaKer using continuity and rational substitution for left invariance.
- 625–661. Both weight instances identify the real action on integrated vectors. Finite factors pass to f without weights. Target alone needs only the weight of a.
- 662–676. Factor each adelic input into real and finite pieces and compose to obtain pairWeil_integrated_all.
- 677–710. Embed the two finite groups. Near identity the circle character is trivial and finitePart membership supplies a local stabilizer for ω.
- 711–725. Take open subgroups whose product lies in both neighborhoods. Remove trivial real components to recover the twisted stabilizer.
- 726–770. Define the additive change to point coordinates, its bicharacter and twists indexed by the two basis types.
- 771–794. Cycle the trace and use the Gram formulas to get the character at (ȷ/2)tr(y* x) with form adjoint. Finite coordinates include α⁻¹. Define the transported Heisenberg operator.
- 795–818. IsThetaLift is a predicate for standard positive spaces. Each polynomial and source functional requires one target functional uniform in o, finite datum, form and target point.

## Lib/Weil/DualPair/MixedModel.lean | 1–435

- 1–54. Fix a split space and residual space. Distinguish rational matrix sums, adelic integration and averaging along a frame.
- 55–74. Dual frame is (x_T⁻¹)ᴴε′. Move a Heisenberg operator across pairWeil by h⁻¹xg using covariance.
- 75–106. Source frames use transposed form pairings and a target inverse Gram on k. Expand tensor products, use adjoint injectivity and scale the dimension identity.
- 107–132. Target frames instead use k⊗J_Tᵀ and identity factors for l,i. Orthogonal source k frames and equal i give equal zero terms.
- 133–152. Compare inducing after composition with composing induced splittings. Block isotropy and equal middle frames allow zeroTerm_comp.
- 153–181. Pass through the points. Source k involves inverse dual frame and lCoordᵀ, source l inverse point and kCoordᵀ. Target k uses dualFrameᵀ.
- 182–206. Translate by x kCoord before taking the zero term. At x_T⁻¹x this matches slice. Reindex the imported HasSum by currying to sum rational matrices.
- 207–231. Swapping before induction gives the same zero term as swapping after by l-isotropy. Apply the slice expansion to translated data to obtain periodization pointwise.
- 232–244. Integrability of slices and continuity of evaluation permit unfolding the quotient mean and commuting evaluation with the integral.
- 245–269. Matrix mixed law shifts x by yk, acts by ϱ(yi), and inserts the trace phase pairing yl with 2x+yk. On norm-one ideles χAdelic equals υ.
- 270–290. The two inverse frame matrices triangularize g with diagonal m,g₀,(m⁻¹)ᴴ. Hence det g=divStar(det m)det g₀.
- 291–321. For source descent transport k via h and mᴴ, checking the induced middle action. Its frame determinant uses det h to p and conjugated det m to n′.
- 322–333. Apply zeroTerm_omega and cancel the extra υ twist on the source character. The scalar is inverse b.spaceChar at det m times √|det m| to n′.
- 334–370. Target descent uses m and h⁻¹ on the frame. With b twisted by υ^p, cancellation yields direct a.spaceChar and the same absolute power.
- 371–387. Commute the Levi past ϱ then use source descent to replace x by h⁻¹xm with that source scalar.
- 388–411. Radical action fixes the frame and middle, so dividing out the added twist gives unchanged zero term. Express the slice as a translated slice at zero.
- 412–435. Symmetrize additive character arguments. The ȷ-weighted self-conjugate c term drops out and z terms pair. The residual action is ϱ(xcᴴε₀) at unchanged x with phase ψ(tr(zxᴴε′x)/2).

## Lib/Weil/DualPair/Flip.lean | 1–611

- 1–71. Distinguish adjoint transport to (W,V⁻) from conjugate exchange to (W,V). Fix c of norm −1 and opposite signs t′.
- 72–114. Conjugate and swap indices. The finite idele cα/ᾱ cancels the scaling in adelicSum. Opposite signs repair the real bicharacter, c repairs the finite one, and the lattice is preserved.
- 115–149. Express φ as scaled ε_s xᴴ ε_t on points. Unitarity intertwines onHom with the swapped sign-changed action, leaving a multiplier ratio.
- 150–171. Reindex the transposed inverse with signs changed. Finite multiplier and negative minors survive. Use conjugation under inversion and det_onHom for the ratio.
- 172–201. flipSpace negates J with a scaled point maintaining finite normalization. Absorb the multiplier ratio by swapping and inverting twists and adding υ powers by rank.
- 202–227. For the required point relation, V.J⁻¹ ξᴴ W.J witnesses rationality. Theta uniqueness gives a common phase, inverted to match the stated direction.
- 228–251. Conjugation transports idempotents for both support and closure. Schrödinger data on the vacuum move to conjugate places by Ψ(c yᴴ).
- 252–287. First move V′ by l to satisfy the point relation. Return with pairTheta_move, absorbing the new character at det l into a phase uniform in a′, f and points.
- 288–312. flipPoly transposes with multiplier −s_i t′_j in the actual real transport. Equality follows by comparing holomorphic coordinates and the unchanged Gaussian.
- 313–360. Define flipScalar using the conjugate ratio of generator times α. The projected negative generator-inverse translate of the vacuum is a translated box by local covariance.
- 361–376. The generated ideal is the reduction kernel, so the lattice index is the quotient size N and the generator module is 1/N.
- 377–414. Use the generator alone for the intermediate unitary scalar u. Its restricted determinant has module N^m. Hence the action constant has squared norm N^(mn).
- 415–429. Invoke the supported finite action. Above the modulus u equals the inverse generator and the moved box is the indicated residue class.
- 430–458. Transport a vacuum translate by the flip for −c. Reexpress the vector as a conjugate projection and the dot product as a trace, giving ψ′(−c̄ tr(ρv)).
- 459–499. For V.x=(1,c)T.x use l=ᾱ/α in the finite part to meet the point condition. Invert the phase times the action constant, obtaining squared modulus N^(−mn).
- 500–532. Lift each class, transfer the action into the group argument and combine l with u into flipScalar. Flip both factors and linearly extend the indicator identity by modKernelBilin.
- 533–569. Apply the earlier conjugation law then the flip. Reindex Fourier summation by normNegOne⁻¹ to remove the character shift. Twists simplify to b,a and both inputs receive conjugation.
- 570–611. For lines check both signs using normNegOne^ε. At fixed k absorb any replacement character ratio into a nonzero scalar, still of squared modulus N^(−n).

## Lib/Weil/DualPair/KernelLaws.lean | 1–560

- 1–56. Introduce laws for the reduced matrix function and real polynomial with explicit pair twists.
- 57–85. ReductionGL on the lattice stabilizer commutes with quotient maps. Package standard target kernels, finite vacuum data and polynomial renaming.
- 86–131. Linearity gives a bilinear kernel at fixed points. Extra twists give μ(det h)/μ′(det g) first on operators then on kernels.
- 132–162. Integral pairs scale the vacuum by their pair character. liftIntegralFn_mul transfers inverse target and forward source action to residue entries under the Schrödinger operator.
- 163–200. Use pairTheta_mul one factor at a time. Right translation in the source gives b(det k)⁻¹Ψ(xk), in the target a(det k)Ψ(k⁻¹x), with reduced matrices.
- 201–239. Box membership is blockwise. Thus the lift of a product separates and compatible signs let integrated, real and finite product rules combine the data.
- 240–270. With target point and group element both block diagonal and signs matching, apply the row product identity to data, pair action and θ. Use b b′ for the target.
- 271–309. Identity splitting yields the target sum rule. For source sums use column blocks, a a′ and the source versions of the action and θ identities.
- 310–331. Multiplicativity of standard characters specializes both sum formulas.
- 332–360. negSource commutes with place projections and conjugates the real polynomial coefficients because opposite signs conjugate the coordinates.
- 361–381. Scaling by the inverse norm-negative unit preserves integrality and reduces multiplicatively. Transport yields conjugated function values at the rescaled argument.
- 382–403. Imported theta and action identities give a phase independent of twists, modulus, data and points. Each twist becomes its inverse times υ to the corresponding rank.
- 404–434. For standard characters remove the remaining target twist by modKernel_twist. This leaves υ(det g) to minus the signature of T.
- 435–460. For a contained ideal, separate extra places and prove integrality is the old condition plus their box.
- 461–486. Compare reductions at old primes and check both failure cases. The additional box fixes the vacuum, so pullback preserves datum and kernel.
- 487–518. Model reindexing by adding an empty block with trivial θ. Check signs, points and actions along the resulting equivalence.
- 519–532. Product with the empty datum performs the relabelling. Determinants remain unchanged and the extra theta factor is one.
- 533–560. For standard positive target and finite block embedding verify signs and both block equalities to use modKernel_block_right.

## Lib/Weil/DualPair/HolomorphicData.lean | 1–334

- 1–70. Introduce holomorphy and level conventions. The derivative hypothesis is termwise vanishing, stronger than vanishing after summation.
- 71–113. Define residue trace character and polynomial coefficient. holomorphicData tests all continuous linear functionals. Adelic holomorphy tests every right real orbit. Intersect rapid functions with level invariants.
- 114–151. With positive target and positive-first order, disjoint variable embeddings preserve nonzero products. Order compatibility handles equal signs. Termwise harmonicity kills the mixed roots in the swapped action.
- 152–170. Identify local determinant-twisted column representations and factor the global orbit as piTensor. Imported coefficient holomorphy applies to the composed multilinear form.
- 171–198. Expand star ξ by highest translates using injective parameters. Conjugate coefficients, intertwine and commute the two factors. Finite sums preserve holomorphy.
- 199–220. With both character weights, right real translation passes to the real vector. Compose integration at f with the fixed action and θ to obtain a bounded functional.
- 221–243. Define maximum norm and express level invariance pointwise. Conjugation preserves automorphy, decay and invariance.
- 244–266. Distribute a multiplier over finite combinations. Rapid decay and continuity of each product justify integration term by term.
- 267–295. If b has tame part trivial off the modulus, reducing k to one kills both its determinant character and the action on Ψ.
- 296–316. This open stabilizer, rational invariance and continuity give automorphy. Kernel moderate growth preserves rapid decay of the other factor.
- 317–334. For 𝔪=(N), principal level N elements satisfy the reduction test. Combine invariance with decay to preserve rapidOfLevel.

## Lib/Weil/DualPair/TwoEdges.lean | 1–311

- 1–63. Set up consecutive Hom spaces joined along the middle group and state the intended finite tensor result.
- 64–105. Flip the first edge then box-multiply. tripleWeil uses the middle and the signed outer sum with two rank twists and the flip correction. Lift the product through tensor inclusions.
- 106–123. Project stacked rows by the two inclusions. The opposite point scalar cancels in rational group coordinates.
- 124–144. Evaluate the flip law at identity and use target multiplicativity. The resulting constant is asserted nonzero, obtained from a phase.
- 145–160. Stacking the first form adjoint and the second matrix transports both Heisenberg actions since flipping undoes the adjoint in point coordinates.
- 161–192. On finite translations the scaled conjugate transpose reverses the first norm. A squared semicharacter compensates. The two vacua join to the vacuum.
- 193–207. Intertwine the first action by flipCoords_map_omega then use the block diagonal action and combine the three character factors.
- 208–240. Translated θ evaluates at points, separating finite data. Express t as a finite sum, choose a flip preimage for each first point and contract against evaluations. Cancel the common nonzero factor to deduce injectivity and a left inverse.
- 241–271. Compare spans of translated vacua. Each joined translation factors, and surjectivity of conjugation times a unit supplies the reverse witness up to a nonzero scalar.
- 272–282. Tensor induction lifts equivariance on pure products to every tensor of finite data.
- 283–311. Rationality survives flipping and adding the identity block. Apply pairThetaKer with trivial twists, then remove character values on rational determinants for invariance in the first two groups.

## Lib/Weil/DualPair/GaloisLaw.lean | 1–411

- 1–58. The action law assumes a semilinear translation-scaling map. Define its correction as σ(Δ)/Δ at finite points.
- 59–87. σ fixes Δ times its conjugate because this is a natural lattice index. Substitute conjugate Δ=υ(det g)Δ and divide by nonzero factors for the squared ratio.
- 88–125. The vacuum expansion coefficient changes by the ratio. Self-duality and σ injective show a character scale preserves integrality both ways. Testing one and inverse uniformizers gives valuation one.
- 126–154. Given b b̄ locally a unit, obtain an integral unit of matching norm. Cut by disjoint idempotents to make it one on R and its norm on conjugates, preserving norm and multiplication.
- 155–174. Cut the inverse as well. Dividing b by the resulting unit gives a unitary scalar, acting by ordinary scaling.
- 175–209. Multiplication by an integral unit preserves Λ and Λ∩g⁻¹Λ in both directions. Permute cosets and use representative independence to preserve the translated vacuum sum.
- 210–241. Assume character scaling by b b̄, finitePart preservation and covariance for finite ϱ. The phase law upgrades covariance to normalized Heisenberg operators.
- 242–260. Compose with the inverse unitary scalar Weil action. Covariance and unit norm remove u from the scale ua.
- 261–275. With integral unit scale the image vacuum is fixed by every lattice translation, hence proportional by the imported fixed-vector result. The scalar may vanish.
- 276–300. Compactness and openness give finite index. Permutation of the vacuum sum and semilinearity on its prefactor yield the corrected action on the vacuum.
- 301–310. Covariance agrees on its translates. Span induction extends the law on finitePart.
- 311–333. For a equal to one on R the translated box test is unchanged and the scaled additive character gives exactly the phase at ay.
- 334–355. Expand Schwartz–Bruhat Ψ into finitely many translated boxes at conjugate-disjoint R. Apply covariance and the assumed vacuum scalar termwise.
- 356–386. Recover the unit decomposition and invertibility of b. With R empty apply the unit case then cancel the central scalar action to prove map_omega.
- 387–411. For each allowed R choose the decomposition adapted to R. Reapply the scalar action to obtain common c,u for the vacuum and all such named functions.

## Lib/Weil/Lift.lean | 1–977

- 1–69. Import cusp, block, local and convergence results. Outline nested minors, real edges and global arrows.
- 70–101. Staircase column weight subtracts signed layer counts from vacuum weight. Define selected variable blocks and count layers above a position using a singleton filter and Ioo.
- 102–135. Injective parameters order each sign and reverse row positions under sign reversal. Two layers of opposite signs sharing a row would exceed the size bound.
- 136–169. Require signed column capacities, opposite-layer fit and prescribed row weights. Expand powers into layers indexed by sign, size below the row count and copy.
- 170–181. A copy witnesses positive multiplicity, hence enough columns. Choose the row and same-sign column at each layer position by inverse equivalences.
- 182–201. Row positions give injectivity and fit forces sign agreement. Counting predecessors proves closure under earlier positions. The filter lemma gives row weights.
- 202–226. Repeat with the swapped pair and −l. Only matching signs contribute to a column, each with opposite weight. Apply the imported layering criterion after collapsing each entry to its selected variable.
- 227–278. Define conditional negation and placewise block correspondence. jointHarmonicAt uses classical choice without an unconditional existence guarantee. Multiply after place renaming.
- 279–318. Use the block rule to deduce matching, symmetry and transformed parameters for source negation. Matching supplies existence for epsilon_spec.
- 319–336. Local harmonicity and weight uniqueness give local multiples. Renaming and multiplication collect them into a global scalar.
- 337–368. HasRealPart quantifies over integrated data. Half edges require source cusp, nonzero normalized coefficient integral, type transfer given level and one compact convolution per polynomial vector.
- 369–408. Combine the two lift properties. An edge adds the reverse half with conjugate types under swapped real action. Begin with nonempty source.
- 409–443. Local growth moments make each weighted orbit integrable. Bound piTensor by a product of norms. Continuous evaluation separates the product integral and permits composition with T.
- 444–477. Joint harmonics supply large gaps and thus the required moments for typeKernel. Negating parameters gives a source cusp kernel.
- 478–508. For a source form of type −l, inversion converts type l into its projector. Rapid decay supplies both continuous linear evaluation of lifts and the uniform integrand estimate.
- 509–535. Bound the double integral by a height constant at fixed g times the integrable inverse orbit norm. Invert the real variable, transfer to y, apply Fubini and use convolution invariance to justify local projections.
- 536–566. Assume nonempty target and target kernels with continuous weighted moments sending projected Φ to projected v at each place. State the resulting integral translation identity.
- 567–589. Integrate the target orbit of projected Φ through a continuous lift functional. Right translation acts on that orbit. Remove projections on both sides by the previous law.
- 590–619. Conjugate the negative type, integrate against the tensor coefficient and split into local pairings. Positive real parts and nonzero cusp normalization ensure a nonzero integral.
- 620–658. Construct the half edge. Swapped gaps give target moments. Local idempotent action fixes projected Φ, yielding convolution invariance. With supplied level, continuity and rational invariance finish the form test.
- 659–689. Choose local bumps for each monomial. Integrate their products by the target law, then sum using polynomial coefficients and finite integrability to obtain one compact convolution.
- 690–729. Factor realPairWeil on pure tensors into determinant twists −γ′ on source and γ on target. Use swapped oscillator data forward, and conjugation of type kernels for the reverse half.
- 730–743. Corresponding parameters and nonempty indices give the chosen harmonic edge via local matching.
- 744–789. formLift uses chosen linear left inverses into rapid functions and target forms. IsArrow requires rapidity of every source form and target type for its actual integral. Restrict conjugation to conjugate types.
- 790–822. Both character weights give HasRealPart. A finitePart f has a product stabilizer giving levels for both lifts. The two half edges supply rapidity and type transfer with the same integrated datum.
- 823–843. Apply the swapped arrow to a conjugated target form and conjugate again for descent.
- 844–881. Choose a convolution for each monomial from the half edge. Integrate against the normalized conjugate target type and extend the scalars linearly to κ.
- 882–908. Arrow and cusp laws give the form and rapidity hypotheses. Move the convolution inside the Petersson product, extend by the monomial basis, then invoke the rapid transpose integral to reuse κ.
- 909–929. Any arrow provides source rapidity. If a second datum already produces a target form, both chosen inverses undo inclusions. In particular formLift agrees with the arrow integral.
- 930–946. Use lift_equivariant for finite translations and the agreement lemma for the transformed input. Pull out a scalar by bilinearity.
- 947–956. Two arrows justify replacing formLift on both sides and supply both rapid functions for the bilinear integral swap.
- 957–977. With conjugate reverse types, rewrite the descended form by the swapped integral and apply the Petersson descent law. The adjoint conjugates both input and output of the transposed lift.
