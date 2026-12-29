## Lib/Weil/MixedModel/AdaptedSplitting.lean | 1–337

- 1–29. Adaptation requires orthonormal columns at infinity and finite integrality of the joint adelic frame. The goals include transferring these properties to Hom spaces and staged removal.
- 30–55. Recall coordinates dual to the two isotropic frames and embedding. Selecting columns before taking a Gram matrix agrees definitionally with restricting both indices afterwards.
- 56–78. Split the hyperbolic space over the empty space. The two identity inclusions satisfy the pairings by block multiplication and the empty Gram identity by uniqueness.
- 79–99. Bundle the condition on the concatenated l, k and i frames in IsBaseAdapted for a fixed splitting.
- 100–123. Removing all planes uses the three identity inclusions. Its adelic frame is the inverse hyperbolic base point beside the identity, giving adaptation by block diagonality.
- 124–150. Change basis by the inverse adjoint of the target frame tensored with identity. Kronecker multiplication leaves transposed source coordinates and a target sign form on the middle block.
- 151–179. Vectorization identifies homSlice with the transformed slice. For a tensor with an entrywise conjugated factor, check Gram products placewise and use conjugation stability of finite integers.
- 180–199. Reorder the columns of the tensor with the conjugated source frame by distributing products over sums. Prepare row signs from W′ and column signs from T and W.
- 200–223. Check all three column blocks entrywise via Kronecker deltas. Injectivity of the permutation and adaptation of sign matrices give adaptation at the identity.
- 224–242. Swapping l and k permutes just the first two groups of columns and preserves adaptation.
- 243–259. Extract finite integrality of k from its frame columns. Taking adjoints and multiplying by signs then gives integrality of lCoord.
- 260–278. For a single plane reindex both isotropic families along Unit ≃ p. Rebuild from the restricted Gram identity and dimension, preserving the embedding and adaptation.
- 279–305. Split the plane indices into two groups. Permuting both Gram indices realizes the nested hyperbolic sum, and cardinal arithmetic supplies the intermediate splitting.
- 306–319. Correct the reordered adelic frame by the hyperbolic point on the retained planes. Composing with their removal recovers k up to reindexing and i exactly.
- 320–337. For two adapted splittings multiply the first frame by identity beside the second frame. Reordering the resulting columns gives the composite frame.

## Lib/Weil/Periods/Grading.lean | 1–940

- 1–28. Present V by a definite summand X and a graded antidiagonal string. The Bessel projection should retain the X block, while the string map kills X.
- 29–58. Outline the two adjoint products and framed kernel normalization. Recall the adelic frame, rational subgroup and large gap condition controlling the formal degree.
- 59–81. Work in rational coordinates. Reindex rectangular block diagonal matrices along independent source and target basis identifications.
- 82–109. Define the Gram matrix with middle pairing −N and conjugate the adelic group by its point. A grading records that Gram identity and nonzero conjugation-fixed N and generic constant.
- 110–135. Give X weight zero and position a weight s−1−2a. Pull back unitriangular matrices for the negated weights to obtain the raising subgroup.
- 136–159. Embed the definite group by adjoining identity on the string. Prescribe identity entries in nonnegative string columns at rows of no greater grade for the Bessel subgroup.
- 160–184. For each intermediate index either the corresponding entry in the given column is prescribed or its higher grade forces a positive string index. Intersect with Γ for rational points.
- 185–211. Define degree ≥ d by vanishing whenever output weight is below input weight plus d.
- 212–242. In a forbidden product entry each summand has a vanishing factor. Rational coordinates embed topologically by conjugation, detect Γ entrywise and reduce to adelic matrices on standard space.
- 243–267. Unipotent membership means degree ≥ 1 after subtracting identity. Odd string length makes every grade even, strengthening this bound to two.
- 268–290. Encode the Bessel column restriction by a threshold that excludes X. The embedded definite group fixes the string and strict raising implies every required vanishing.
- 291–304. Entry continuity preserves prescribed values under closure. The block formula and embedding in rational coordinates give continuity of inclX.
- 305–334. Embedded rational points stay rational since the added entries are zero or one. Set up two gradings sharing N.
- 335–355. Reverse the string and fix X. The same-index map T uses parity, grade sign and a middle factor −N. Partial agreement tests only lowering entries from positive inputs.
- 356–380. Measure degrees by weight differences and collect nonnegative rational maps additively. The shift advances one place with exceptional factors −Nc and −Nc² at weights zero and one.
- 381–408. For source and target Gram matrices define the form adjoint by J⁻¹yᴴJ′. Hermitian symmetry and inverse cancellation prove involutivity.
- 409–431. A unitary left multiplier becomes an inverse right multiplier on the adjoint. Reversal negates grade and selects the sole possible contributing column in each Gram row.
- 432–449. Right multiplication of vectors likewise selects the dual coordinate. Replacing N by N⁻¹ in the Gram matrix supplies its inverse by the nonzero middle pairing.
- 450–470. Express adjoint entries via conjugate reversed indices and two Gram factors. Seek identity entries throughout the nonraising region involving a string index.
- 471–493. The adjoint of g⁻¹−1 is g−1. Combine the original column restrictions for g with reversed restrictions for its inverse to cover the full region.
- 494–512. Strict weight decrease excludes two X indices, hence forces a zero off-diagonal entry. Restriction of the Gram form to X gives the definite standard form.
- 513–534. In the X block of gᴴJg every paired string contribution vanishes because one reversed weight is nonpositive. Unitarity thus descends to the X block.
- 535–553. A product through a string index from X back to X would require both positive and negative weight. Split on the sign to deduce multiplicativity.
- 554–579. Package the X block as a unitary group homomorphism. Its explicit matrix proves continuity and that projection cancels inclusion.
- 580–603. Off X the Bessel and unipotent tests coincide, identifying the kernel. Remove the embedded projection on the right to enter it. Restricting rational entries preserves rationality.
- 604–629. Collect projection, section, kernel and rationality in an existence statement. Restore the embedded factor to decompose each Bessel element as n times inclX a.
- 630–655. Define rational coordinates on finite points by conjugating by the finite frame, in parallel with the full adelic formula.
- 656–681. Projection commutes with conjugation and the Gram identity. For a purely finite input the infinite matrix is identity by frame cancellation.
- 682–708. Pull the Bessel condition back along finite inclusion. The finite X embedding retains its block form and introducing the identity infinite component commutes with embedding.
- 709–735. Project prescribed entries to see that finite components remain Bessel. Closedness follows by continuous preimage. Introduce the complex frame for carrying coefficients to U(J).
- 736–765. An invertible sign frame conjugates U(J) to the sign group. Pull back the discrete series coefficient, obtaining continuity by composition.
- 766–794. The frame preserves Haar measure with scale one. Under nonempty rank and large gap transport the kernel of −l, including convolution via change of variables, to obtain formal degree times the framed coefficient.
- 795–813. When the target string is one shorter, coincident string positions differ by one weight. Hence T has degree at least −1.
- 814–843. Every nonzero T entry joins strings, so either adjacent Bessel difference compensates its weight loss. Expand δTg−T into two terms and use degree zero for g.
- 844–868. Compute T† on reversed indices. Conjugation fixes N and c, leaving only outputs a = b+1 with an extra −N when 2a = s.
- 869–897. For T†T collapse the block sum at b when b survives truncation. The parity factors multiply to the shift coefficient, and both sides kill the last vector.
- 898–922. With equal generic constants isolate b+1 in the reverse product TT†. Check the exceptional factors using length s−1 on the target.
- 923–940. State the two shift identities together, keeping equality of generic constants as an implication only for the target.

## Lib/Weil/Periods/PointLattice.lean | 1–467

- 1–27. The point frame spans a self-dual lattice. String intersection and projection are dual, with equal intersections intended to classify lattices up to the finite definite group under a root hypothesis.
- 28–51. Relate the setup to unimodular Witt theory. Scalar inclusion of lattices reduces to checking each source vector via map and comap.
- 52–75. For left-invertible P detecting integral coordinates, choose b making Pb primitive. Testing columns gives integral P and b, so multiplying the integral left inverse by b works for P.
- 76–102. Define the lattice by inverse frame coordinates. Transporting integral vectors by the frame characterizes membership and orthonormality expresses J as the inverse frame Gram matrix.
- 103–128. Write the form as a standard pairing in frame coordinates, giving symmetry and conjugate scalar transfer. Integral products with frame columns recover every coordinate for self-duality.
- 129–151. Rational coordinate action transports point lattices. Testing containment on frame columns detects the standard level change of basis, whose integral entries also imply containment.
- 152–178. Inverse closure turns containment into equality. Transport by g and its inverse characterizes the conjugated level stabilizer, and the two frame Gram identities give isometry.
- 179–206. Diagonal projectors select one grade or the whole string. Graded lattices are stable under all grade projections. Define minus by intersection with the string and plus by projection.
- 207–226. Bound the two intersections using q̄ᵏ from the identity and qᵏ back. A bounded orbit needs a graded Bessel translate meeting these bounds. Extract finite T.
- 227–251. The string projector erases X and preserves string entries. Idempotence identifies membership in minus with lattice membership and fixedness, while plus requires a lift.
- 252–275. Projected vectors and their multiples are fixed. Minus lies inside plus. Orthogonality of the two blocks makes the string projection self-adjoint.
- 276–295. Test a string vector against plus using full self-duality to recognize minus. Equal pairings against the string imply equal projections by testing projected basis vectors and cancelling J.
- 296–323. The string inclusion S satisfies SᵀS = 1 and SSᵀ projects. Change its columns by an invertible matrix making frame coordinates primitive without changing the span.
- 324–348. For reverse duality choose primitive B and integral left inverse L of its frame coordinates. Pairing z with each column in minus gives integral t = BᴴJz.
- 349–369. In frame g the lift gLᴴt has exactly those products by the adjointed left inverse identity, hence projects to z. Transfer a scalar inclusion to conjugated integral pairings.
- 370–391. Dualization reverses scaled minus inclusions on plus and conjugates the scalar in a plus-to-minus inclusion. Consider isometries fixing all string vectors.
- 392–412. Pair against fixed string vectors to deduce invariance of string projection. Apply to basis vectors for identity string rows and use pointwise fixation for identity columns.
- 413–434. The X block is unitary by restricting the Gram identity. Cancel frame conjugation for membership in the embedded group. Under the primitive 5040th root assumption start the common-intersection argument.
- 435–450. Transport a primitive string basis between frames. Identical intersections give identical tests for integrality of its coefficients, hence primitivity for the second frame and equal Gram matrices.
- 451–467. Integral Witt extension gives k carrying the first coordinates to the second. Then x′kx⁻¹ fixes the string and comes from X, while k preserves the lattice.

## Lib/Weil/Periods/GradedLattice.lean | 1–331

- 1–31. The grade flag version of Iwasawa decomposition seeks a graded lattice after unipotent translation. The proposed steps use Hermite form and integral Witt correction under a primitive 5040th root assumption.
- 32–59. Keep entries between equal weights for degree zero. Removing them from a nonlowering matrix gives a strictly raising remainder.
- 60–82. Taking degree zero preserves identity and integral entries. Multiplicativity for nonlowering factors follows because any contributing intermediate weight between equal endpoints equals them.
- 83–111. Conjugate transpose swaps and negates the two weight functions, preserving the degree bound. Distinct columns of an integral invertible matrix admit the corresponding inverse rows as integral left inverse.
- 112–137. Compare left inverses of J to get ggᴴ = J⁻¹ for a point frame g. Formulate integral reduction of a Gram matrix whose inverse obeys the opposite degree restriction.
- 138–163. The degree-zero Gram part is Hermitian with integral inverse by multiplicativity. Orthonormalize it and use Witt extension on the primitive nonnegative-weight columns where the two forms agree.
- 164–185. The resulting change n fixes nonnegative-weight columns. For a negative column expand n−1 via G⁻¹(Gn−G). Either the inverse entry vanishes or the fixed columns give the needed row agreement.
- 186–208. Subtract grades from a finite upper bound for natural block indices. Valuation-pair triangular reduction produces a lattice basis, and parabolic inverse closure makes its inverse nonlowering too.
- 209–229. String reversal forces the finite Gram matrix to pair only opposite grades. Equal-grade entries commute with every diagonal grade projection.
- 230–256. For a nonlowering lattice basis with nonlowering inverse, seek an integral raising correction to match its degree-zero Gram. Both J and J⁻¹ have opposite-grade support.
- 257–275. In orthonormal coordinates express the basis Gram and inverse via J and J⁻¹. Apply degree bounds to both products, then distribute degree-zero extraction through the Gram factors.
- 276–297. Choose the corrected basis bn. Degree-zero parts d and d′ of the original basis and inverse satisfy dd′ = 1, so v = bnd′ preserves J.
- 298–315. Split v−1 into terms containing b−d or n−1 to prove strict raising. Conjugate v back by the base point and include the identity at infinity to obtain a unipotent element.
- 316–331. Translating by its inverse makes membership equivalent to integrality after d′. Since d′ commutes with grade projections, this lattice is graded.

## Lib/Weil/Periods/LatticeBounds.lean | 1–225

- 1–30. Bound intersections with the string between conjugate and inverse powers of q. The aim is a finite cover of bounded double cosets supported on Q and its conjugate.
- 31–55. Recall the local determination of lattices. Inverse frame coordinates exhibit the point lattice as an open preimage of integral vectors.
- 56–76. Forward frame coordinates identify the lattice as a compact image. Multiplying by the idempotent of T tests integrality only at places in T.
- 77–104. Evaluating the frame and its inverse locally proves agreement on T for matching points. Local units preserve this test and complementary place sets together detect membership.
- 105–129. For invertible q reduce the compact upper bound modulo the open scaled base lattice U. The quotient is discrete and cancellation of q̄ᵏ controls U intersected with the string.
- 130–145. The modular law and lower bound recover each intersection by pulling back its image and restricting to the string. The upper bound injects these images into a finite power set.
- 146–171. Truncate x to the conjugation closure T of Q. For string vectors the on-T membership test agrees with x, and the complementary test agrees with the identity point.
- 172–185. On the complement both qᵏ and q̄ᵏ are local units. Apply the two bounds and cancel them locally, proving equality of intersections after truncation.
- 186–206. For a unit q and the primitive root hypothesis seek supported double coset representatives. Select finitely many bounded points realizing every bounded intersection.
- 207–225. Truncate the chosen points. Match a bounded translate by intersection and use a finite X element to match lattices. This enlarges the Bessel multiplier and leaves a standard level right factor.

## Lib/Weil/Periods/StringPowers.lean | 1–304

- 1–32. Normalize string vectors as powers in a truncated polynomial model. The shift should multiply by the variable and T should truncate at the shorter length.
- 33–54. Define powerCoeff by integer powers of c, with a factor −N and adjusted exponent in negative grade. Support the power at its own string position.
- 55–85. Separate the two exponent formulas. Nonvanishing of N and c gives nonzero coefficients, so in range these are single-coordinate vectors and beyond the string they vanish.
- 86–115. Verify the shift recursion by splitting grades into zero, one, at least two and negative. Crossing from weight one needs an exponent jump of two and the factor −N.
- 116–140. Apply the shift to a single-coordinate vector and use the recursion at i+1. Reduce the pairing of two powers to their two coefficients and the matching Gram entry.
- 141–162. Reversed positions give opposite exponents and exactly one factor −N, supplied by the Gram entry at the middle. All other pairings vanish.
- 163–187. Define the middle power at floor half length. For odd strings its coefficient is one and its only possible nonzero entry has grade zero.
- 188–211. The pairing formula gives middle norm −N. For neighboring strings with the same c encode the c factor of T by exponent zero or one.
- 212–229. Compare exponents on each side of the middle. At weight zero the map supplies the new −N, while in negative grade both powers already include it.
- 230–255. T preserves power number by the coefficient identity, including truncation to zero at the end. Finite adelic sums of powers are fixed by string projection.
- 256–273. Evaluate each string coordinate as its nonzero rational scaling times the coefficient. Multiplying by the embedded reciprocal constructs a spanning expansion of any fixed vector.
- 274–304. Take finite components of the adelic identity, then distribute finite T over the sum. The extra source term vanishes because its index is outside the target range.

## Lib/Weil/Periods/BesselIntegral.lean | 1–825

- 1–26. The Bessel quotient integral reduces to a definite group integral after averaging a unipotent row. The second goal classifies surviving maps up to rational target translation.
- 27–56. Recall Eichler maps, the Hom phase, grading conventions and cutoff quotient measures. The averaging uses continuous functions periodic under rational translations.
- 57–81. For a strictly level-lowering difference n−1 recursively solve for rational entries above the block diagonal. The required higher rows precede the current row in a well-founded finite order.
- 82–106. Terms outside the recursive range vanish by triangularity. Choose each entry to shift the corresponding product entry into a bounded adelic set.
- 107–129. The resulting Z is invertible with determinant one. In nZ = Z+(n−1)Z the correction vanishes on and below diagonal blocks, while rational shifts bound the remaining entries.
- 130–150. Use compact covers for rational adeles and the definite group. Choose shifts and a rational reduction of the projected point, with level equal to negative grade.
- 151–176. Apply bounded frame reduction to the inverse unipotent remainder after moving the projection. This replaces the rational triangular matrix by a rational triangular isometry.
- 177–199. Triangularity ensures the isometry is Bessel. Combining the two rational multipliers places the point in a compact product of the frame bound and embedded definite cover.
- 200–225. For x supported strictly above max(0,k), reversed coordinates below threshold force isotropy. The same pairing calculation tests vectors supported in grade −k.
- 226–254. Orthogonality and the trace of half the norm yield a unitary Eichler map. Both rank-one corrections vanish in every nonraising entry by the dual grade restrictions.
- 255–276. Cocompactness gives finite Bessel quotient measure and finite covolume gives right invariance of Haar. Extract the c-scaled row from X to grade one.
- 277–297. Expand the difference of a unipotent product from identity. The cross term raises by at least two so the selected row adds.
- 298–328. Grade one has at most one index. For its indicator and the conjugated row scaled by c⁻¹ on X, the Eichler correction recovers exactly the desired row independently of its last parameter.
- 329–354. Check supports at k = 0 and choose a unipotent Eichler map for each row with the half-norm parameter.
- 355–383. Rational matrix coordinates prove continuity and row additivity gives translation. The closed preimage of rational definite points inherits a compact rational cover, hence right invariant Haar.
- 384–397. A rational-periodic continuous function translated by c retains its quotient mean. Subtracting that mean gives zero integral on the vector quotient.
- 398–422. State the common scalar for integrals of continuous rational-invariant φ factoring through a periodic row function on each definite fiber, with continuous rational-invariant mean M.
- 423–449. Use the split projection, continuous row translations and unimodular preimage of definite rational points. Quotient pushforward produces a real multiplier independent of the test function.
- 450–471. Cocompactness permits subtracting the pulled-back mean inside the integral. Compose each row translation with the inverse unipotent remainder of r to get an element of the projection kernel.
- 472–496. Right translation scales Haar by one, so it suffices to show zero average. Factor out the rational embedded projection of g, reducing the value to a shifted row function.
- 497–515. The projected mean is unchanged by that translation. The translated periodic function minus its mean integrates to zero. Next restrict attention to surviving rational maps.
- 516–539. Survival at target weights D requires equal Hom phases for T and w whenever u−1 raises by two and w(u−1) raises by one.
- 540–557. State the coordinate comparison of T†T and w†w on v with support restrictions on v, wv and the w column dual to the tested index k.
- 558–582. Vary an adelic scalar on the dual basis vector, normalized by j⁻¹ and J⁻¹. Use it with v in an Eichler twist and compare character arguments after adding conjugates.
- 583–609. Hermitian trace and norm terms cancel, leaving the mixed pairing. The support tests ensure admissible degrees, so survival and character nondegeneracy force coordinate equality.
- 610–640. For a nonnegative target string index choose the corresponding source index one grade higher. Its T entry is a unit and isolates one coordinate against rows vanishing above the target grade.
- 641–670. Bessel actions preserve partial agreement by degree bounds. Conversely downward induction removes higher columns from a row of δ−1 and the isolated unit forces the next entry to vanish.
- 671–696. With survival at actual target grades, induct on target weight to exclude a lowering discrepancy. Its source weight must be nonpositive, making the dual target weight positive.
- 697–718. Apply coordinate comparison to the corresponding source basis vector at the reversed input. Induction allows unit cancellation to identify adjoint entries, and involutivity recovers the desired entry.
- 719–739. At zero target weights seek a left inverse on positive source columns. Extend a putative kernel vector by zero and isolate its last nonvanishing string coordinate.
- 740–764. The support hypotheses hold at the next position. There x†x kills the vector but T†T shifts its nonzero coordinate with nonzero multiplier, a contradiction.
- 765–790. Lift a rational survivor and T to field matrices. To apply Witt on positive columns compare their Gram entries after diagonal embedding using J times the adjoint product.
- 791–810. Test coordinate comparison on a positive basis vector at the reversal of another positive index. Multiplying by the unique Gram row factor gives equality, which descends to E.
- 811–825. T survives tautologically, so both restrictions have left inverses. Rational Witt extension identifies the entire positive columns and its adelic embedding yields partial agreement.

## Lib/Weil/Periods/ConstantTerm.lean | 1–913

- 1–29. Define a positive-degree constant term of a Heisenberg translate. The program uses mixed-model zero terms to prove covariance and a bounded Fourier expansion.
- 30–53. The unfolded integral should be continuous, rational Bessel invariant and equivariant for matching constants. Recall the Weil space, T and agreement on lowering entries from positive inputs.
- 54–84. Kronecker vectorization turns the inverse Hom frame into w ↦ x′⁻¹wx. Set up a splitting with positive-weight basis as isotropic frame for the zero term.
- 85–111. In rational coordinates the pair acts through the Kronecker product of the target and inverse-transposed source. Weil covariance conjugates the Heisenberg parameter to g₀wg⁻¹.
- 112–130. Determinants survive frame conjugation. Strict raising after subtracting identity forces determinant one by triangularity and adjoining identity on the string preserves the definite determinant.
- 131–154. Reconstruct matrices supported on positive rows by inclusion of their restricted rows. Applying the inverse frame gives kAdelic times those rows, including the one-column vector case.
- 155–174. If positive columns stay in the positive span, the corresponding square block acts on k. Formulate zero-term covariance from this block and an induced action on the complement.
- 175–203. A comparison matrix C agrees on positive columns and has a unitriangular nonpositive block. Its triangular determinant gives the positive block determinant u.
- 204–224. Express the discrepancy of the embedding actions through kAdelic so iCoord annihilates it. The frame action and determinant now give zero-term covariance with inverse splitting character.
- 225–249. Specify general target weights, later odd under reversal. Entrywise rationality puts rational group matrices in ratMatrices.
- 250–267. Lift both group factors and the map to field matrices for rationality of δwγ. Intersect Γ with the nonlowering parabolic in rational coordinates.
- 268–293. Take the quotient mean with all but positive degrees zeroed. Specialize at T after the twisted pair action, integrate against W on Bessel and record countability of the rational quotient.
- 294–319. Factor Hom Gram entries into target Gram and source inverse Gram entries. Reversal-odd weights make simultaneous nonvanishing require opposite map degrees.
- 320–345. Positive coordinates are isotropic and their inclusion has transpose left inverse, giving a splitting. Seek the negative-coordinate projector from the Gram conjugate of the positive projector.
- 346–367. Multiplying the proposed projector by J retains its positive rows and kills all others by opposite-degree support. Reassemble with the inclusion and cancel J.
- 368–395. Restriction to positive coordinates is continuous, surjective and preserves rational vectors. Pull back the zero-term mean along it to obtain the constant term as theta evaluated on the complement.
- 396–416. Bundle the existence of a splitting with coordinate k, negative-degree projector identity and the theta formula valid for every map and function.
- 417–446. Commute the rational translation past the positive vector and use theta invariance. Only reversed negative entries contribute to the squared phase, so equal quotient classes give equal constant terms.
- 447–464. Replace chosen representatives freely. Under d ≤ max(target grade,0), entries testing partial agreement are among those fixed by the class.
- 465–484. A positive-degree adelic difference lies in the k frame, whose translation preserves the zero term. The Heisenberg product leaves the indicated bicharacter multiplier.
- 485–511. Parametrize classes by the dual frame l. Equality modulo nonnegative maps is exactly equality after the negative-degree projector P.
- 512–535. Duality gives Pl = J⁻¹k with a left inverse, and kᴴJ supplies preimages on classes. In standard coordinates the resulting rational translations are precisely the mixed slices.
- 536–562. Reindex the slice expansion to sum the constant terms to f(0). The theta operator norm times the uniform slice bound controls their absolute sum.
- 563–584. Combine convergence and the norm estimate. Define agreeing classes via the chosen representative, independent of that choice under the weight inequality.
- 585–604. Seek a weight-independent mean for the agreeing subsum. Keep the reverse map entries corresponding to tested positions and divide the adjoint translation value by the trace character at T.
- 605–631. Select rational differences from T and mask them to build frequencies ξ with zero set the agreeing classes. Apply dual-family averaging. Reversal and the weight bound give positive degree for the truncated adjoint.
- 632–653. Commute the adjoint translation past w to get the full trace character from two halves. Expand at zero and use cyclic trace to identify the quotient of characters with frequency ξ.
- 654–678. Assuming zero-term evaluation is invariant under the pair, move the Heisenberg translate through the Weil action. Substituting δ⁻¹wγ gives the required constant-term transformation.
- 679–701. For rational Bessel and parabolic elements the inverse Hom substitution is rational. A forbidden positive-column entry vanishes by target triangularity or the source degree bound.
- 702–724. Its positive block acts invertibly on the frame and preserves rational vectors, so changing variables leaves the mean unchanged. Begin the corresponding degree argument for unipotent pairs.
- 725–742. In each nonraising Hom entry both Kronecker factors agree with identity or one is off-diagonal and zero. Hence the difference from identity strictly raises map degree.
- 743–765. For the unipotent substitution apply zero-term invariance via the positive frame. The negative projector kills the complement embedding by orthogonality.
- 766–794. The Hom action therefore fixes the complement modulo positive degree. All three determinants are one, removing character twists. Combine rational and unipotent substitution laws.
- 795–824. For degree-two twists the W multiplier is β(Tu,T) by T†T. When w(u−1) is positive, returning from wu to w introduces the reciprocal β(wu,w).
- 825–845. The target rational Bessel subgroup lies in the parabolic. Substitution takes T into the same rational class by degree zero of δ⁻¹Tγ−T, proving invariance on both sides.
- 846–872. Realize unfolding as a strong integral of linear functionals applied to the continuously translated datum. Cocompactness and rational invariance give integrability on every input.
- 873–893. The unfolded function inherits rational target Bessel invariance directly. For equivariant W and matching c, continuity and this invariance settle two conditions of target equivariance.
- 894–913. A degree-two target difference times T has positive degree. Replace T by uT and undo the substitution. Cyclic trace and TT† equal to the target shift give its generic character.

## Lib/Weil/Periods/Unfolding.lean | 1–582

- 1–25. Expand the period over rational map classes. Discard stable sets without survivors, then aim to sum the unfolded function over rational target translates and integrate against a rapidly decreasing form.
- 26–48. Recall the constant term, agreeing classes and Bessel quotient. The transfer treats Bessel and Fourier–Jacobi cases together for unitary hooks with definite complement.
- 49–75. If returns to C are precisely S, chosen coset representatives acting on C parametrize its saturation. Compare representatives for injectivity and use the inverse returning element for surjectivity.
- 76–106. Define additive rational substitution by δwγ⁻¹. Both outside factors are nonlowering in the relevant weights, preserving nonnegative maps.
- 107–130. Descend the action to the quotient. Chosen outputs differ from substituted representatives by a nonnegative map and hence give the same agreement test under the upper weight bound.
- 131–149. Multiply each constant term by W to define the class contribution. For reversal-odd weights the theta and zero-term description yields joint continuity.
- 150–172. Moving the class and both arguments by a rational pair cancels by substitution and W invariance. Seek a bound uniform in the source and valid for any rational parabolic target translate.
- 173–202. Move r into a compact cover and bound the weighted datum there. Injectively reindex a subset into all classes, then apply the constant-term sum bound and target Weil operator norm.
- 203–224. Taking the identity target multiplier bounds the sum of norms on the finite Bessel quotient. Joint continuity and the finite integral allow termwise integration.
- 225–243. Failure of survival supplies an admissible unipotent whose two phases differ. Their ratio is a unit-modulus multiplier distinct from one for the class term.
- 244–265. Restrict a source-stable set of killed classes to the rational Bessel action. Pair covariance specializes to equivariance under the inclusion into Bessel.
- 266–289. Unfold each orbit to the quotient by the embedded discrete stabilizer. Its representative has a nontrivial twist, forcing zero integral. Group the absolutely integrable series by orbit.
- 290–316. For nested sets split the larger sum into the smaller and its disjoint complement within the larger. Stability and nonsurvival on the difference identify the two integrated totals.
- 317–342. At zero weights define the target saturation of agreeing classes. Under the weight bound a rational pair returns an agreeing class exactly for a Bessel target. The full zero-weight sum recovers W times theta.
- 343–367. A zero-weight survivor can be moved to agreement by rational Witt extension. Outside that saturation, inverse source action shows stability, so the entire complementary contribution drops.
- 368–384. At actual target weights the class of T agrees and is fixed by rational source Bessel elements. Switch the agreeing sum from zero to actual weights using the common Fourier coefficient.
- 385–399. Survival with agreement now forces equality to T modulo nonnegative maps. The other agreeing classes are stable by injectivity, leaving the singleton integral defining unfoldStep.
- 400–419. The zero-weight parabolic contains all rational target points. Their action returns an agreeing class precisely for elements of the rational target Bessel subgroup.
- 420–431. Identify the saturation with the union for this action. The coset-product bijection and term covariance evaluate each block at the inverse chosen representative times h.
- 432–455. Start with summability on the saturation and sum over each agreeing fiber. The product reindexing yields a HasSum of translated unfoldStep values equal to the theta period.
- 456–479. Reduce h by a rational target element so the Weil operator norm grows at most polynomially in height. Rapid decay at that exponent bounds the absolute weighted class sum uniformly.
- 480–495. Prepare the analogous estimate for translated unfolded values using the agreeing-block bijection, continuity and uniform bound for arbitrary class sets.
- 496–511. Bound norms of sums by sums of norms and recombine the blocks. Move norms inside integrals and exchange the nonnegative series to obtain the bound times Bessel mass.
- 512–535. For rapidly decreasing automorphic y define measurable coset terms by multiplying translated unfoldStep by y. Their sum is the theta period times y.
- 536–556. Rational Bessel invariance removes representative dependence and automorphy gives equivariance. The identity coset stabilizer maps to rational Bessel. The mass bound gives finite integrated norm sum.
- 557–582. Unfold the transitive coset action to obtain integrability on the target Bessel quotient. Bound the joint theta integrand by the weighted class estimate and use Fubini to finish.

## New/UpperBound/Seesaw/LevelIdeles.lean | 1–154

- 1–26. The chosen idele generates the level ideal, and a is the Weil idele divided by the conjugate of the chosen idele. Relate the grading constant and lattice basis to these data.
- 27–55. Compute ideal norm Mᶠ from the chosen places. Prime multiplicity identifies the chosen idele valuation with that of the embedded integer piM.
- 56–76. Factor α as a times the conjugated chosen idele. Since piM times its conjugate equals M, αᾱ has the valuation of aāM.
- 77–101. For k ≤ 2ϱ+1 the generic constant is −(jMδ_E)⁻¹. Multiplicity of the different gives the valuation of δ_E, cancelling that of jαᾱ.
- 102–115. Substitute the norm relation into the unit product and invert to identify valuations of the generic constant and aā at each finite place.
- 116–133. Odd strings couple the last definite vector to the middle and even strings scale the two halves separately. The existing frame factorization differs from this basis by an integral invertible matrix.
- 134–154. Keep integrality from the chosen level. Reduction is identity there by hypothesis and at the tame places by actual component triviality, giving the combined trivial reduction level.

## New/UpperBound/Seesaw/Frequency.lean | 1–346

- 1–31. A nonzero constant term with finite Heisenberg periods bÔ should force a lattice map equal to b̄T/α modulo nonnegative degree. Gradedness then extracts the exact shift on projections.
- 32–49. Set up neighboring graded spaces, integer weights and finite point lattices for the support calculation.
- 50–66. Write the finite isotropic basis in inverse frame coordinates. Orthonormality turns the adjoint inverse frame into J times the frame, giving the dual basis matrix.
- 67–89. Sum over distinct source grades d, projecting the input to d and the output to d+e. Both graded lattices are projection-stable, so the homogeneous component preserves the inclusion.
- 90–114. Same-position string entries force degree exactly −1. Since all X columns vanish, finite T is unchanged by prior projection to the string.
- 115–131. The image is fixed by target string projection. Taking finite components of the full Bessel degree bound gives the finite nonlowering statement.
- 132–157. Write the transformed error as the conjugated old error plus the scalar times the error for T. Degree addition and finite projection of Bessel invariance give degree zero or higher.
- 158–181. For a positive-frame splitting realizing constant terms as theta values, formulate nonvanishing of the finite zero term after the finite pair action and the T translation.
- 182–201. Separate the Weil action on an integrated tensor into real and finite factors. A zero finite factor after translation and taking the zero term would force zero theta value even with character twists.
- 202–221. Undo the Hom frame by Kronecker vectorization. The finite coordinate contributes α⁻¹M while the translated vector becomes its matrix between the two point frames.
- 222–249. With a nonzero translated constant term and invariance under b times integral vectors choose the splitting carrying the negative-degree projector and theta formula.
- 250–270. Transport Heisenberg periods by the finite action g. The dual matrix b̄⁻¹g and finite support lemma yield an integral vector modulo the isotropic orthogonal. Form W using the point frames.
- 271–288. Apply the negative projector to the orthogonality identity. Integrality in frame coordinates gives lattice containment and cancelling b̄⁻¹ identifies W with b̄T/α in lowering positions.
- 289–315. State the inclusion from projected source to intersected target for Bessel translates having graded lattices. Nonvanishing is required at the original pair.
- 316–331. Move W to the graded lattices by r′Wr⁻¹ in rational coordinates. Bessel stability preserves its class, so the scaled T is its degree −1 part.
- 332–346. Extract that component on a lattice lift by gradedness. T ignores source projection and is fixed by target projection, giving the plus-to-minus inclusion.

## New/UpperBound/Seesaw/StandardLines.lean | 1–569

- 1–29. Resolve the standard intersection and projection into string lines. The difference occurs only at a middle coordinate, with local generation above N under the split squarefree hypothesis.
- 30–60. Recall the odd-string modification of the last definite vector, the separated places of π and its conjugate, and the normalized string powers used to compare adjacent spaces.
- 61–86. Define the parity-dependent line idele and power generator a^(s−i)ā^(−1−i). Lowering s by one removes a factor a, and multiplying by a norm power changes both exponents equally.
- 87–108. At the prescribed unitary scale compare exponents for odd s and for each half of even s. The line idele differs from the power generator by the computed norm power.
- 109–137. A reversal fixed point is unique and forces odd length. Split squarefreeness makes N a uniformizer on P and its conjugates and a unit elsewhere, hence integral.
- 138–162. Assume c and aā have equal valuations. Evaluate a string sum coordinate and compare its power coefficient with the corresponding norm power, with an extra N in negative grade.
- 163–184. Cancel the nonzero norm power locally to equate integrality tests even with an extra scalar r. Among definite coordinates only the last is rescaled for odd s.
- 185–198. A string coordinate is its line idele times the coefficient, with the last definite coefficient contributing u/(π̄π) only at a reversal fixed point.
- 199–216. The integral change of basis from the finite frame and its integral inverse identify lattice membership with integrality of the standard basis coefficients.
- 217–239. Recover X coordinates unchanged and the last coefficient by multiplying by π̄ in the odd case. Set up the remaining tests by subtracting the middle coupling.
- 240–258. Divide each string entry by its line generator. At the unique middle subtract π⁻¹ times the last entry by cancelling u and π̄, giving the complete coordinate criterion.
- 259–283. Grade projection preserves these tests because the two coupled entries both have grade zero. Every other coordinate independently remains unchanged or becomes zero.
- 284–305. For the intersection, vanishing definite coordinates removes the coupling. For projection the proposed criterion relaxes the middle line by N⁻¹ under split squarefreeness.
- 306–325. From a lattice lift multiply the middle test by integral N and add the last-coordinate test, using Nπ⁻¹ = π̄. Conversely prepare to adjust just the last coordinate.
- 326–348. Sum normalized entries over reversal fixed points to get η. Set the last definite coordinate to πη. The middle condition cancels and the modified lattice vector projects to the input.
- 349–377. For odd strings with zero string component the middle condition requires the last coordinate in πÔ. Multiplying by integral N recovers the other last-coordinate condition.
- 378–396. At the specified scale with matching valuations, intersection in power coordinates requires the power ideal in nonnegative grade and its N⁻¹ multiple in negative grade.
- 397–421. For projection combine the middle and negative-grade factors into one test. The N⁻¹ enlargement now applies at grade zero as well.
- 422–449. With matching constants and consecutive lengths, compare surviving line conditions using the factor a between power generators. The positive source grades correspond to nonnegative target grades.
- 450–470. Expand projected vectors as power sums and divide surviving coefficients by a for forward containment. For surjectivity multiply by a and extend the shorter sequence by zero.
- 471–497. Failure of intersection for a projected vector gives a nonintegral normalized coordinate. Only the middle test can clear this pole, and N must be a nonunit at that place.
- 498–526. A middle index forces odd s. Fix one pole of y and seek an integral coefficient representing every projected z modulo the intersection at that place.
- 527–552. Squarefreeness bounds z by a simple pole and discreteness gives divisibility by the normalized y coordinate there. Subtract the integral multiple and localize with the idempotent, cancelling the unique middle entry.
- 553–569. Combine odd length and generation at some place above N. The place depends on y, with the integral multiplier allowed to vary with z.

## New/UpperBound/Seesaw/Sandwich.lean | 1–267

- 1–31. The induction propagates upper bounds into lower bounds at the next space. An exceptional failure of the reverse bound leads to splitting at a prime over N and integral local scalings.
- 32–59. Define splitting at w by requiring the w component of every projected vector to lie in the string intersection.
- 60–81. Duality conjugates the local idempotent, so splitting holds at the conjugate place too. An embedded scalar adds z−1 times the definite part of a vector.
- 82–106. Subtract the localized string part to show the localized definite part stays in the lattice. At any place with z = 1 the rational matrix of the scaling is identity.
- 107–132. For distinct conjugate places write z−1 using both supported idempotents. Integrality and splitting at both places give lattice preservation, hence standard level after conjugation.
- 133–154. Off the pair the conjugate is trivial, giving maxCompactAt. For the induction lift a times each target base intersection vector through the shift of the base projection.
- 155–177. Dualize the source upper bound, then apply the scaled shift inclusion and cancel a for the next lower bound with exponent k+1. Formulate the local generator test for splitting.
- 178–200. Apply generation to qᵏz for a projected z. The localized inverse of (q̄q)ᵏ is integral by the two unit assumptions. Combine the lower-bound contribution with a local multiple of y.
- 201–220. With split squarefree N and q a unit above it, dualize the lower bound to control projections. If the pair of bounds fails, a vector must violate the upper inclusion.
- 221–247. Its scaled vector generates the local projection quotient, forcing odd length and splitting, conjugating into P if necessary. The root assumption supplies a graded orbit point when all graded translates are bounded.
- 248–267. A Bessel translate at standard level has exactly the identity lattice. Its standard basis ensures gradedness and equality of intersections gives both exponent-zero bounds.

## New/UpperBound/Seesaw/IntegralAsCosetSum.lean | 1–426

- 1–30. Count covering translates modulo S intersected with A. The intended finite set has controlled divisibility and yields a reciprocal multiplicity formula for quotient integration.
- 31–59. Define multiplicity as ncard of the qualifying image in the coset quotient, zero for an infinite image. Left translation by p⁻¹ shows constancy on S-orbits.
- 60–80. For a finite-index subgroup containing all qⁿ powers, the same holds for its normal core by conjugation. Quotient cardinal divisibility descends to the subgroup index.
- 81–102. Saturate a partial orbit transversal by S ∩ A. At a chosen point uniqueness identifies counted classes with the stabilizer orbit of the identity class. Orbit-stabilizer gives the relative index.
- 103–122. Nonzero ncard ensures a finite coset family. Each fiber is a measurable left translate of J with equal measure, so add their masses.
- 123–147. Conjugate each stabilizer element into J. Its inclusion in a compact conjugate of A and openness of A give finite relative index, then the assumed powers yield divisibility.
- 148–178. For levels J ≤ A and compact D meeting the required orbits, choose one representative per orbit meeting its quotient image. Saturating by S ∩ A stays finite inside the image of compact AD.
- 179–203. Reindex to prove stability and use J ≤ A ≤ B with D inside B for containment. Both membership in T and property W yield a representative from D, transferring index divisibility by orbit invariance.
- 204–226. Normalize the left invariant measure to assign mass one to S ∩ A. Discreteness makes the inverse-translate test measurable, and orbit invariance reduces integration to reciprocal multiplicity times its passing mass.
- 227–238. Stability makes the passing set a union of entire classes. Nonzero multiplicity gives exactly that many unit masses and hence integral one. At zero multiplicity the reciprocal is defined as zero.
- 239–260. Standard level volume one gives J the reciprocal index mass. Push forward to the discrete quotient and prove integrability on T by its finite decomposition into singletons.
- 261–277. Transfer the indicator integral to the quotient and sum the singleton integrals. This gives the weighted sum divided by the standard level index.
- 278–297. For a full Bessel cutoff β averaging to one, integrate β over the finite Bessel group to build an infinite-place weight. Exchange nonnegative integrals against the finite test.
- 298–313. Translate r by the inverse finite element, then translate the finite variable by the finite part of r. This leaves only β depending on r and its orbit integral is one.
- 314–343. For a weight of orbit integral equal to the indicator of U, multiplication pushes weighted volume times Haar to restricted volume. Restrict by support and unfold in stages using quotient integrability.
- 344–366. Product densities separate the infinite integral and weighted finite integral. The final formula requires rational invariance, integrability, stable T, nonzero multiplicity on support and a factored period on T.
- 367–391. Choose finite Bessel Haar normalized at A and a cutoff from properness. Its finite average defines α and fixes κ as the α-weighted integral of a before J or T is chosen.
- 392–410. Multiply α by the reciprocal multiplicity indicator. Its orbit integral detects nonzero multiplicity and the finite integral gives the weighted sum divided by the nonzero level index.
- 411–426. Apply staged integration using the support hypothesis. The density vanishes outside T so the assumed period formula holds almost everywhere. Factor the integral and cancel the level index.
