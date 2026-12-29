## Lib/Adelic/QuotientMeasure/Basic.lean | 1–873

- 1–37. Integrate on X with an orbit-normalized density. Independence concerns distributions of invariant functions. The introductory formulas for lattice sums and periodic means require later integrability hypotheses.
- 38–70. Cocompactness asks for one compact set meeting every left orbit. FixesLeft is pointwise. A cutoff has measurable extended nonnegative values and integral one for every base point.
- 71–104. Epsilon selects an arbitrary weight absent existence. HasCutoff supplies the witness making its density measurable and normalized, with additive versions generated alongside.
- 105–139. Specialize the action to subgroup multiplication and orbitMeasure to counting on the subgroup. The quotient measure remains on G. Prepare measurable targets and Borel normed spaces.
- 140–174. Given a measure-preserving parametrization of the acting measure and an unfolding of μ, test both laws by nonnegative functions. Invariance removes the parameter from F and Tonelli integrates β to one.
- 175–203. Under s-finiteness and invariant μ substitute by each action map in the weighted preimage. Swapping integrals leaves the orbit average against the inverted measure.
- 204–237. Inversion invariance therefore yields μ for a cutoff. The identity parametrization compares two cutoffs. Finiteness on almost every point of each orbit passes to μ by unfolding.
- 238–261. Use this almost everywhere finiteness for conversion to real scalar multiplication in Bochner integrals of invariant functions. Apply the general unfolding result to the chosen cutoff.
- 262–294. For a stable property of quotient-full measure pull its measurable closure through unfolding. Positivity on opens gives density. Tonelli supplies the nonnegative orbit integral formula.
- 295–322. Reindex sums of Dirac measures to push counting along equivalences. For countable measurable-singleton domains the complex counting integral agrees with tsum including their common nonsummable default.
- 323–350. Unit total weight excludes any infinite summand and allows real conversion before summing scalar multiples. Proper actions require a nonzero right invariant measure finite on compact sets.
- 351–384. Compact exhaustion ensures some positive orbit slice, properness gives finiteness and right invariance makes the first such index orbit-constant. Measurable search and the reciprocal slice mass normalize its indicator.
- 385–414. Counting is Haar on a discrete group. Parametrize γ by the class of γ⁻¹ and the subgroup element multiplying the inverse representative on the left. Normality is unnecessary.
- 415–448. Identify the subgroup coordinate as γ times that representative. Discreteness passes to intersections and pullbacks. Second countability gives countable Γ and properness supplies its counting cutoff.
- 449–481. For the trivial subgroup the identity function is invariant so the constant cutoff identifies the measures. Fubini applied to an integrable function gives separately integrability and the integral of its periodization.
- 482–513. Package both conclusions together. The transport section retains cutoff existence, inversion invariance of the acting measure and invariance of the base measure on the source.
- 514–544. Equivariance lets T follow source unfolding. Apply the general distribution comparison in reverse. Right translation specializes it under right invariance and compatibility of the action with multiplication.
- 545–575. A zero quotient would unfold to zero Haar measure. Nonvanishing will permit cancellation under the additional finite covolume hypothesis in the locally compact second countable Hausdorff setting.
- 576–603. Translate Haar to its modular multiple and compare quotient integrals of one. The fixed density scales with the measure so finite positive mass forces modular factor one. Use the trivial subgroup for compact groups.
- 604–637. Normalize Haar on a symmetric positive compact to compare it with its inverse. For cocompact Γ each orbit meets C at least once so unfolding bounds quotient mass by μ C.
- 638–666. Compare an s-finite right invariant measure after inversion with Haar normalized on a measurable set of finite positive mass. Right invariance removes the weight. The proportionality constant may be infinite.
- 667–698. Continuous periodic functions are defined upstairs on an abelian group. Equip compact quotients with Borel structure and Haar probability normalized on the whole space.
- 699–726. Evaluate F at chosen representatives to define quotMean. Probability bounds its norm and gives constants. Periodicity removes the representative ambiguity by adding a subgroup element.
- 727–754. Descend continuity through the quotient projection even without continuity of the chosen section. Compactness gives integrability. Translation invariance follows from Haar invariance downstairs.
- 755–784. A continuous surjection respecting both subgroups induces a surjection from the product of compact quotients. It preserves normalized Haar. Use representatives and Fubini with second countability on the first factor.
- 785–813. Use Unit as first factor to deduce invariance of the mean under a single surjective pullback. Prepare comparison with averages on the original space.
- 814–842. Assume discrete subgroup, compact quotient and finite quotient measure explicitly. Push it through mk and transport the invariant projection by translations to show the resulting law is translation invariant.
- 843–873. Haar uniqueness supplies the covolume factor which cancels in the average. For integrable F with everywhere HasSum to continuous periodic G, counting Fubini gives the integral divided by covolume.

## Lib/Adelic/QuotientMeasure/MovingTheQuotient.lean | 1–97

- 1–38. Transfer integrability for a measurable invariant complex function through equality of laws, then use almost everywhere finiteness of the cutoff to convert the weighted measure to scalar multiplication.
- 39–67. Move a common normalized weight between R and G under diagonal invariance. Equip countable Λ with the full measurable structure. Left translations preserve each factor and inversion preserves counting.
- 68–97. Both coordinate weights normalize the diagonal action. Transfer the assumed first-weight integrability before Fubini in opposite orders. Separately a fiberwise left translation preserves products and transports integrability of a separated product.

## Lib/Adelic/QuotientMeasure/UnfoldingInStages.lean | 1–395

- 1–34. Compare quotient integrals by surjections and by staged unfolding. Later vanishing tests distinguish the averaging eigenvalue from the Haar scaling factor, including a nontrivial unit twist.
- 35–65. Under unimodularity and a continuous surjection taking Λ into Γ, push the product of the source quotient and Γ-counting to G via γπr. Seek a common scalar for all invariant integrands.
- 66–95. Reindex Γ by πδ to make its orbit sum Λ-invariant. Surjectivity and right translation upstairs give Haar proportionality. The real factor d.toReal need not be positive. Stages instead assumes injectivity and exact image.
- 96–125. The induced subgroup bijection preserves counting. Reassociate products and unfold Λ before applying the assumed parametrization. Equality of laws transfers integrability for Fubini. Define cosetMeasure through the pulled-back action.
- 126–155. A closed embedding gives proper action, cutoff and discrete image. Right invariant subgroup Haar permits unfolding with identity outer parameter. For nonnegative invariant integrable ρ of zero integral obtain dense zeros.
- 156–185. Continuity upgrades dense vanishing to global vanishing. With only nonnegative real part take real parts under the integral to obtain dense real-part zeros. Begin translating a double integral.
- 186–215. The inner function is Λ-invariant via the second inclusion. Translate that quotient on the right then translate L by right invariance. Set up the product version for a closed embedding.
- 216–244. Closed embedding supplies properness of the product action and discreteness on the second inclusion. Reassociate the unfolding measure to leave H last. The staged result gives integrability before splitting L off.
- 245–275. Assume Re ρ nonnegative and locally nonzero near g₀. Choose R equal to its complex quotient integral when nonzero and one otherwise. Translation removes the existential k in each inner identity.
- 276–306. Stages gives the desired formula immediately for c zero. Otherwise divide out c to get integrability and invariance of ρ. Dense real-part zeros would contradict the neighborhood hypothesis.
- 307–336. The averaging criterion uses measurable translators in a closed H containing Γ. Assume nonzero quotient integral. A cutoff for inverse Haar unfolds with ordinary Haar even without unimodularity of H.
- 337–366. Choose a nonzero inner integral after stages. Quotient transport under each translator yields identical scaled norm integrals and thus product integrability. Fubini forces a=d by cancellation.
- 367–395. Define S preserving every left translate of the twist defect. Continuity gives closedness, Γ-invariance and unit modulus put Γ and u in S. The defect vanishes there. Its Haar scale cannot equal c so apply the Dirac average.

## Lib/Adelic/QuotientMeasure/IwasawaUnfolding.lean | 1–661

- 1–32. Orbit sums unfold to a subgroup preserving a block. The Iwasawa formula distinguishes coordinates i(m)nk with plain Haar factors from ni(m)k with a conjugation weight.
- 33–63. Translate the indexing group by one γ₀ taking y into C. The block condition restricts the new index to S via i. Injectivity and support allow reindexing to recover unit cutoff mass.
- 64–100. Finite integral of the norm sum gives counting-product integrability and hence integrability of the sum. With almost everywhere strong measurability Tonelli and the norm bound supply HasSum of integrals.
- 101–133. The cutoff sum is the indicator of the saturated set D since off D no translate qualifies. Set up nonnegative unfolding under joint equivariance of index and argument.
- 134–164. S inherits discreteness. Express C by an indicator, permute Y and exchange nonnegative sums. The cutoff indicator reduces this to D. Unfold Γ and absorb β into the S quotient measure.
- 165–197. Specialize to extended norms then to arbitrary measurable nonnegative tests of k. Require finite integrated absolute sum on C to proceed to complex integrals.
- 198–228. Equality of product laws transfers integrability from C to D. Counting Fubini gives integral equality. The extended norm formula then permits moving the D sum outside its integral.
- 229–263. Normalize either absolute finiteness assumption to the C version and collect all three conclusions. Joint equivariance alone gives left invariance of a term under its stabilizer image.
- 264–292. Take C singleton. Injectivity identifies the block condition with stabilizer membership and orbit symmetry identifies D. Integrability on the stabilizer quotient suffices for the singleton norm bound.
- 293–317. Replace named subgroups and orbit by their defining equalities. A bound over all Y dominates the orbit subseries by injection so the same alternative hypotheses suffice.
- 318–345. Combine unconditional stabilizer invariance with conditional orbit integration. Begin the Iwasawa setup with N closed and K compact.
- 346–376. Absorb pointwise positive finite scaling into a measurable weight. If all tests are constant keep β. Otherwise one distinguishing test stays finite and nonzero everywhere and its ratio computes the common factor.
- 377–406. Integrability for infinite scalar times q forces zero q-almost everywhere. This gives multiplier one in the infinite case. Otherwise divide finite positive real masses for a common nonzero multiplier.
- 407–437. Parametrize Γ by D times Γ inside N. Equality modulo N, trivial intersection and injective δ force equal indices. Apply the covering hypothesis to the inverse to get surjectivity.
- 438–468. In a translated triple integral absorb n on the right in N and apply the conjugation law with factor w(m). Right translation then absorbs m and k in their own variables.
- 469–495. For the inverse-coordinate integral conjugate to put the inverse N variable next to n. Left invariance removes n, m and k successively without any residual weight.
- 496–527. Assume a decomposition for every g and a positive scaling law. The proportionality constant may be infinite. Normalize β on G and define J using product Haar and inverse K coordinate.
- 528–556. The decomposition gives the scaling witness for J. Build the measurable compensating weight and prove its inverse-coordinate integral constant. Invert K, apply Tonelli and translate on both sides in G.
- 557–588. Split Γ using the product bijection and exchange the D sum with integration. Unfold Γ inside N and conjugate past i(m) to combine δd with m.
- 589–620. Quotient integration assumes α unfolds to ν and Γ inside N is cocompact. This supplies finite fiber volume and unimodularity of N. The input integrability includes w.
- 621–645. Testing one excludes zero Iwasawa scale. Unfold the weighted product with the N quotient by counting Γ then apply α unfolding. Prepare division by the potentially infinite scale.
- 646–661. N-invariance removes the fiber and Γ-invariance compares laws. The finite fiber mass and positive density transfer weighted integrability. Divide using the earlier lemma to get a common nonzero real multiplier.

## Lib/Adelic/Unitary/GramMatrix.lean | 1–140

- 1–35. A space carries a rational Gram matrix and an adelic frame taking it to diagonal signs at infinity and identity at finite places. This frame will descend identities to the field.
- 36–71. Squaring signs gives S²=1 and hence invertibility. With CM type S is Hermitian and the diagonal embedding respects conjugate transpose.
- 72–103. Solve the Gram equation for mapped J to descend invertibility. Compare left and right inverses for the inverse formula x S xᴴ. Injectivity also descends Hermitian symmetry.
- 104–140. Conjugate transpose swaps the two rectangular factors around J. Under the CM field hypothesis construct a group element from an adelic isometry via the standard unitary equivalence. Its matrix reduces definitionally.

## Lib/Adelic/Unitary/WeakApproximation.lean | 1–408

- 1–34. Fix the convention x⁻¹γx for embedding rational isometries. The goal is approximation at infinity and finitely many finite places, with a separate discreteness result for definite signatures.
- 35–69. Compose the standard unitary closed embedding with the equivalence from product coordinates. The inverse is continuous by entrywise projections. This yields extensionality.
- 70–103. Test continuity on matrices. For all positive signs compact infinity lets the cofinite escape property of rational points descend to finite projection, giving discreteness. Outline rational skew approximation.
- 104–134. From z differing from its conjugate construct infinitely many distinct norm-one scalars using translates by naturals. Cayley uses the total matrix inverse with zero for a singular denominator.
- 135–170. When two and det(1+A) are nonzero the inverse of 1+C is (1+A)/2. Establish commutation even in the singular case. BJA=J gives invertibility for 1+B and the skew cross identity.
- 171–203. The adjugate formula transports inverses and Cayley through field maps and gives continuity at invertible denominators. Project rational matrices to their J-skew part using half the adjoint difference.
- 204–231. Skewness equates the Gram matrices of 1±u. Cancel the invertible denominator and scalar norm to get a rational isometry. cayleyMap uses identity when the second denominator fails.
- 232–263. For continuous place map f killing e and its conjugate, exclude parameters whose negative reciprocal lies in the finite spectrum. Norm one and the field embedding give the requisite nonvanishings.
- 264–295. Rewrite the denominator as a scaled resolvent. Use separate variables for images of matrices and adjoints since f may not preserve star. The Gram identity makes the limiting skew projection exactly Cayley.
- 296–326. Both error terms vanish under f. Local determinant nonvanishing descends to rational matrices and bypasses the identity fallback. Conjugate the inverse transform back by the frame. Expand finite idempotent products entrywise.
- 327–360. Project to infinity and a finite conjugation-closed set. Recombine finite components by continuous single-place injections and add the constant identity on the complement. Closed embedding detects convergence.
- 361–385. Approximate rational coordinates by rational matrices plus arbitrary errors off the selected places. Imported density makes the pulled-back neighborhood filter nontrivial. Seek simultaneous good parameters at infinity.
- 386–408. Finite intersection gives one parameter good also on the finite conjugation closure. Multiply projected approximants by the target complement. Each is a rational point times a finite correction trivial on S.

## Lib/Adelic/Unitary/RationalPoints.lean | 1–241

- 1–32. The frame reads rational vectors by x⁻¹ and rational group elements by conjugation. The file specializes imported Witt extension and also treats relabeling the signed space under a root-of-unity hypothesis.
- 33–66. For the left block image prescribed second columns give B=0,D=1. Cancel invertible J′ in J′C=0 and lift the remaining invertible A with its Gram equation.
- 67–103. Reverse the argument for right block membership. Prescribed first columns and invertibility of J kill B. The combined criterion conditions each direction on the opposite form being invertible.
- 104–133. Extracting diagonal blocks continuously splits the matrix embedding, proving closedness on adelic groups. Matrix criteria give continuity for sign-compatible relabeling and sign negation.
- 134–168. The frame determines J by injectivity. Rationality means all entries of xgx⁻¹ descend. Choose entries and use the unitary map range lemma to descend the isometry itself.
- 169–199. Apply Witt to left-invertible frames with equal Gram. The rational action intertwines with vecAtPoint. Using mapped J transports pairings and invertibility of the frame gives injectivity.
- 200–222. Block multiplication proves compatibility of ratEmbed with sums. Concatenated vectors split into frame coordinates and the entry criterion checks rationality separately in both blocks.
- 223–241. Under the primitive root hypothesis frame equality identifies the relabeled standard space. Moving the frame by a tests rationality of g by conjugating it to aga⁻¹.

## Lib/Adelic/Unitary/ComponentsAndBlockSums.lean | 1–581

- 1–33. Finite unitary components are linked at conjugate places. The file constructs support projections and split-place realizations before introducing sums and changes of frame.
- 34–66. supportedOn uses the conjugation closure while trivialOn tests S itself. Cutting a linear group element by an idempotent replaces omitted components by identity. Global integrality checks both matrix and inverse locally.
- 67–96. Local integral groups are open and compact. Define conjugation closure and disjointness. All place evaluations are continuous and jointly injective.
- 97–129. From unitarity recover the conjugate component by conjugating and transposing the inverse. Matrix and inverse entries are almost everywhere integral in the cofinite sense. Integrality is conjugation-stable.
- 130–160. Identity at a place also forces identity at its partner. Support increases with S. A supported element and a trivial one have at most one active factor per place. Complementary support equals trivialOn.
- 161–188. Consequently such elements commute. Supported elements are determined on S and integrality need only be tested there. The conjugation-closed idempotent is star-fixed.
- 189–215. Cutting defines an endomorphism retaining selected pairs. It preserves standard level. Factor g as this cut times its inverse applied on the left of g, preserving integrality on both parts.
- 216–246. Induct on the finite exceptional set for integrality. Remove one conjugate pair and use local agreement of the remainder wherever nontrivial. Together the standard level and all pair subgroups generate.
- 247–276. For a non-self-conjugate w the split image is supported on its pair. Recovery at w gives the converse inclusion and tests integrality. Begin continuity of this embedding.
- 277–306. Add the single-place difference to identity for continuity. For conjugation-disjoint finite sets commuting factors define a product homomorphism. At w all other factors lie in the evaluation kernel.
- 307–342. Erase the selected factor and evaluate the remaining product as one. The range lies in the join of pair supports, giving global support and the criterion for standard level.
- 343–375. The block GL homomorphism uses blockwise inverse. Sign matrices respect concatenation and negation. Negating a space will require a finite adelic norm minus one unit.
- 376–403. Transport GL by reindexing both axes. Restrict block sums to unitary groups by the block Gram identity and reindex isometries along the corresponding form equality.
- 404–439. Reindex identity-form sums for a specified bijection of the union. Define adelic sums separately at infinity and on finite adeles. Their matrices are block diagonal by entry cases.
- 440–470. Sign negation leaves the unitary group matrices unchanged. Standard adelic forms concatenate. Verify an assembled adelic frame by the signed equations at infinity and identity equation at finite places.
- 471–504. Reindex adelic groups through the unitary equivalence. With a primitive 5040th root choose a finite integral norm minus one element and equip it with inverse minus its conjugate.
- 505–530. Attach infinite components one. The signed space uses this idele precisely at negative diagonal entries so its finite norm cancels those signs while preserving the infinite signature.
- 531–555. Form sums by block diagonal J and frame, and reindex both matrices together. The defining Gram relation follows from block multiplication or submatrix compatibility.
- 556–581. Negating J requires scaling the frame by the chosen idele to restore the finite form. Moving the point by a unitary element instead leaves J fixed and preserves its Gram equation.

## Lib/Adelic/Unitary/CongruenceLevels.lean | 1–574

- 1–35. Distinguish global principal levels from preimages under residue reduction. Openness uses a finite family while surjectivity and the exact index also need distinct places with no conjugate pair.
- 36–69. Pull the small-set filter at zero back along M ↦ MÔ. Nonzero natural M occur frequently by the finite adele neighborhood description. Intersect with eventual containment of congruence groups.
- 70–100. Surjectivity on entries lifts to GL under a surjective local homomorphism because determinants reflect units. Define local integral matrix reduction by the residue map.
- 101–130. Use the GL lift for surjectivity of reduceGL. Nonzero integers become units in finite adeles. Membership in aÔ means integrality plus sharper valuation bounds at divisors of a.
- 131–160. Entrywise mapping equals identity exactly when entries of g−1 vanish under the map. Express the principal level as a subgroup restriction with the explicit divisible-entry carrier.
- 161–191. Any map killing a kills those differences. For nonzero a multiplication by its adelic unit takes open Ô to open aÔ. Pull congruence openness to the unitary subgroup.
- 192–225. Divisibility reverses level inclusion. Trace GL neighborhoods on the subgroup to find a principal level, hence nonarchimedeanness. Equal local integral components yield equal reductions.
- 226–255. Identity components reduce to identity. IsConjApart requires injectivity and excludes conjugacy even at the same index. Form the product reduction without imposing those hypotheses.
- 256–289. Define levelOf via preimage inside standard level and restrict its reduction to H. Integral elements trivial on the family and principal levels divisible at every selected place reduce to identity.
- 290–325. Finite intersection of place ideals has nonzero absolute norm giving an open principal subgroup. Compactness makes level indices finite. Under separation a single split lift reduces in one coordinate only.
- 326–354. Lift each residue matrix locally and insert at its split place. Product generation gives a supported simultaneous lift. Surjective preimage preserves subgroup index exactly.
- 355–385. Prepare the norm bound. A continuous circle character on a nonarchimedean group kills an open subgroup since every positive power stays in the small centered arc.
- 386–416. Bound GL cardinality by all matrices. Under valuation order one, strict local integrality at dividing places characterizes divisibility by a. Pairwise coprime distinct place ideals multiply to their intersection.
- 417–445. Descend divisibility of b by nonzero a via integrality of b/a. Approximation modulo a gives a quotient bijection for a contracted ideal containing a and shows its extension recovers the ideal.
- 446–476. Compute the quotient cardinality as the ideal norm. Principal level inside standard level is the reduction kernel. Bound the index by GL size and thus norm to the squared rank without assuming surjectivity.
- 477–503. Prepare the action on the character subspace. A standard level element reducing to x in H acts there by χ(x), directly by the preimage membership criterion.
- 504–527. Choose supported lifts under finite separated places. Any other lift acts identically on these vectors since the quotient of the two reduces to identity and fixes them.
- 528–549. Conjugate the level element by the lift. Reduction gives s⁻¹xs in H with unchanged character so the lifted action preserves the subspace.
- 550–574. Restrict the ambient representation to that subspace along chosen lifts of the given homomorphism. Lift independence proves the unit and product laws without any homomorphic choice of lifts.

## Lib/Adelic/Reduction/MinkowskiTheorems.lean | 1–737

- 1–32. Count rational points in adelic boxes. Finite integrality defines the frame lattice and complex Euclidean length controls successive minima. The second theorem is an upper bound for a basis over E.
- 33–63. Prepare the mean count for translates of a measurable vector set. Rational vectors have normalized covolume one. Acting by y⁻¹ on the shifted points introduces |det y|.
- 64–94. Compose additive unfolding with matrix scaling and reindex counting via the rational embedding. The box volume combines πr² at each infinite place with the integral finite volume involving the root discriminant.
- 95–120. In each occupied translate subtract a chosen rational point of the half box. This injects the fiber into the centered unit box. Average the resulting count inequality over the quotient.
- 121–150. Multiplying the half-box volume by the proposed constant gives π to the power fn, at least one. Strict excess of determinant over the constant gives more than one point and hence a nonzero vector.
- 151–182. Set the dyadic idele equal to two at infinity only. Orthonormal columns preserve the Hermitian norm square. The adelic determinant factors with squared complex absolute values.
- 183–217. Define profile bases by testing y⁻¹YD⁻¹ in a set. Closed boxes are compact. The determinant factor of D equals 2 raised to 2f times the exponent sum, with a square version for natural exponents.
- 218–250. Natural exponents put inverse D entries in the unit box. Its action scales coordinates independently. Rational basis changes have determinant norm one. Finite sublevels yield an attained minimum.
- 251–286. Construct independent successive minima by adjoining a shortest vector outside the prior span, which misses part of the spanning set by dimension. Identify earlier initial segments after Fin.snoc.
- 287–315. Define lattice membership via finite coordinates and length via all infinite entries in L². Each coordinate is bounded by length. Clearing common denominators proves the lattice spans over E.
- 316–342. Bounded lattice vectors embed into the frame image of a compact box so there are finitely many. Vanishing length kills every coordinate at one embedding, and applying the frame recovers the rational vector.
- 343–369. Inverse triangularity annihilates coordinates above the last occupied weight. Under the orthonormalization hypothesis bound the norm square strictly by nρ² using nonempty rank.
- 370–406. Expand length squared into local matrix norms by applying each embedding. Sum the triangular estimate over the nonempty infinite places to obtain the strict fnρ² bound.
- 407–439. A unitary quotient of matrices has determinant norm one. Compare local determinant squares after orthonormalization. Reassemble g from its local matrices and finite part.
- 440–469. Multiplying every infinite component by D contributes its squared determinant once per place. Use this identity for increasing positive lower length thresholds at final occupied weights. Handle empty rank first.
- 470–498. Orthogonalize in weight order and choose box radii αₗ/√(fn) with unchanged finite frame. Membership yields strict coordinate bounds and finite integrality. Select a maximal occupied weight for any nonzero point.
- 499–532. Monotonicity would force this point shorter than its threshold. Apply the first theorem contrapositively and calculate the scaled determinant to obtain (2fn rd)^(fn). State the upper second theorem.
- 533–559. Successive minima give monotone lengths by independence. Place the vectors into columns Y and change frame to Y⁻¹z. This preserves determinant norm and identifies the transformed lattice coordinates.
- 560–589. Separate the last nonzero coefficient from the earlier span. Independence enables the minimality bound and finishes the product estimate. The dyadic version records the chosen vectors as rows.
- 590–618. Ceiling logarithms give integral exponents whose powers bound positive lengths within a factor of two. Row independence gives nonzero determinant and the extra factor 4^(fn) changes the base to 8fn rd.
- 619–649. Enlarge finite tuple sums to products of projections for the nonnegative sum inequality. For shifted dyadic boxes truncate negative exponents to zero and put nonpositive powers into a compact unit box.
- 650–678. Split the scaled sum into two contributions controlled by the unit box times B and times F. Begin a uniform count of distinct rational vectors using a compact cover modulo rational translates.
- 679–704. Take the volume of the compact enlarged set as constant. For each shift translate all points by a common rational vector. Average the lower count and substitute the dyadic determinant of the positive exponents.
- 705–737. Rational points in the unit box times B form a finite set. Pick a natural N outside its ratio set. For e below −N both a and Na belong to that set, contradicting the choice unless a vanishes.

## Lib/Adelic/Reduction/FirstMinimumShortBases.lean | 1–957

- 1–38. Dual lower bounds yield weak Euclidean transference. A hermitian frame splits lattice integrality from archimedean length. The capped minimum controls heights and the length of a basis over E.
- 39–69. The quadratic dimension constant for covering is weaker than sharp versions. A dual gap forces spanning, and discreteness of the original subgroup will only be inferred in a contradiction argument.
- 70–100. In orthonormal coordinates the lower length bound excludes nonzero integer-span points from an open cube of radius ρ/√m. Apply convex-body Minkowski and cancel 2^m against the volume formula.
- 101–128. The real orthogonal complement lies in the dual and is both discrete and connected, hence trivial. If no nonzero vector is shorter than 2m/ρ, the subgroup itself becomes a spanning discrete lattice.
- 129–153. Write primal and dual bases in common orthonormal coordinates. Their matrices multiply after transposition to identity. Reciprocal absolute determinants contradict the two lower bounds whose product is 2^m for m positive.
- 154–181. Induct on dimension, projecting along a short vector b. The projected dual embeds in the original dual. Lift the lower-dimensional approximation and express its omitted component by a real multiple of b.
- 182–211. Round that multiple with loss at most half the length of b to get m²/ρ. A covering of radius r yields spanning by vectors of length ≤3r by testing orthogonality against a vector of length 2r.
- 212–244. Define dilations by scalar action on the columns of A and preservation of pairings with test matrices orthogonal to A. The second requirement allows ambiguity in the radical.
- 245–276. For a quotient of two dilations cancel the denominator scalar. Gram invariance keeps inverse images in the complement, allowing two pairing identities to compose. Define additive archimedean coordinates.
- 277–306. latticeBall imposes both integrality and bounded length. Insert one before the infimum and invert after moving to define height. Moderate growth uses one polynomial exponent and rapid decay all natural exponents.
- 307–337. Short-vector orthogonality will use integrality and smallness at every embedding. Evaluating the standard form at infinity gives the signed diagonal pairing.
- 338–366. Vanishing at one infinite place suffices by multiplying back by the frame. Moving by g multiplies coordinates by g⁻¹. Simultaneous rational action on vector and moved point cancels.
- 367–400. Identify the translated lattice as the rational isometry image using its inverse for surjectivity. The action also preserves corresponding lengths. Clear finite denominators by one nonzero natural multiple.
- 401–430. The infimum set is nonempty and bounded below. A lower bound must hold at one and all nonzero lattice lengths. Start comparing coordinates related by a scaled rectangular matrix.
- 431–465. Entrywise integrality of Nk transports lattice membership. At infinity the L² operator bound on k gives each local squared inequality. Sum over all infinite places to obtain length growth at most Nc.
- 466–495. Package both comparisons. For g⁻¹γg′ with finite component in a compact set choose a single natural denominator clearing all its entries independently of the archimedean bound.
- 496–526. Use moved-coordinate equivariance to transport cγy into the claimed lattice ball. Finite coordinates express the form as a sum of integral products preserved by star. Define local Euclidean coordinates.
- 527–559. Each local norm is bounded by the global norm. Expand the signed pairing at w, drop signs by absolute values and use real Cauchy–Schwarz to bound its modulus by the global length product.
- 560–592. If this product is below one the algebraic integer pairing must vanish. For constant signs an isotropic vector has zero positive coordinate norm at one infinite place and hence vanishes.
- 593–626. A definite space has no nonzero lattice vector shorter than one, also after moving. Compact boxes plus discreteness of rational vectors give finiteness of every lattice ball.
- 627–659. Positive length follows from detection at one place. Minimize over the finite nonzero lengths up to one with one adjoined to prove strict positivity. Prepare transference with a different-ideal element.
- 660–690. Assume integer traces of all lattice pairings against a. To show d a integral in frame coordinates, factor the finite coordinate map as diagonal embedding followed by the inverse finite frame.
- 691–725. Density extends triviality of the finite character to integral adelic tests since integrality is open. Single coordinates detect the inverse different. Expand the real inner product moving 1/d by conjugation.
- 726–759. For a dual vector x introduce t using the inverse frame adjoint. Clear denominators of one-coordinate tests to get rational trace sums. Recover a rational vector from embeddings and solve t=Ja at infinity.
- 760–785. Apply the frame adjoint to compare x with coordinates of da up to signs and conjugation of d, hence equal norms. The inner products equal traces, giving lattice membership and the first minimum bound.
- 786–815. Form the integer submodule of scaled archimedean lattice vectors. Its nonzero dual lengths are bounded below by the minimum. Transference gives covering radius (2fn)²/λ. Begin descent of real spanning.
- 816–846. Extend a separating E-linear functional to a real-linear map at a chosen embedding using the frame. Real spanning forces vanishing and a contradiction. Define the short basis constant 6N(fn)².
- 847–876. For nonzero natural N in the different reduce existence of the column basis to spanning. Handle empty rank separately. Scale coordinates by 2/N and apply the three-radius spanning estimate.
- 877–906. Undo the scaling to obtain the stated constant divided by λ. For the standard space move by (1,g) and read finite entries of g⁻¹Y as coordinates of the short columns.
- 907–932. Definiteness removes the denominator. Each embedding gives a coordinate modulus bounded by its column length. Prepare comparison for orthogonal sums of moved spaces.
- 933–957. Block coordinates split lattice membership and squared lengths add. At least one component is nonzero, so the smaller capped minimum bounds the sum minimum below.

## Lib/Adelic/Reduction/FiniteVolume.lean | 1–777

- 1–36. Compact reduction rescales rational basis columns by dyadic powers. A dual-basis criterion handles varying forms. For the unitary quotient, rational matrix counts will imply finite volume via zero columns.
- 37–69. The convergence criterion is restricted by rank. Start compactness in GL by applying the first theorem to a rank-one idele enlarged by a power of two at infinity.
- 70–99. This gives a nonzero rational scalar with bounded ratio to the enlarged determinant. A uniform positive determinant bound allows a single enlargement and compact entries give only finitely many scalar candidates.
- 100–129. Express the inverse via the adjugate and that scalar ratio. Compact containment of matrix/inverse pairs plus closedness yields compactness in GL. Seek a uniform box for rescaled Gram entries.
- 130–158. Take all entries of AᴴCA over two compact sets. Cancelling y leaves inverse dyadic factors on both sides giving exponent −xᵢ−xⱼ. State uniform compact reduction with a conditional profile sum bound.
- 159–193. Transpose the short rows into columns. Length and finite integrality place scaled entries in the unit box. Product formula bounds the determinant below by 1/C. Under determinant module ≥1 take a logarithm for the profile sum.
- 194–226. Prepare varying forms. The dual W is (YᴴJ)⁻¹. Define finite projection on GL and a diagonal projection zeroing selected columns.
- 227–255. IsBoundedDualBasis separates isotropy of selected original columns, finite Gram and compact frame bounds for remaining dual columns, and finite-place control of full W⁻¹y. Factor it through the adjoint reduced frame.
- 256–290. The projected inverse dyadic matrix vanishes on removed columns. For compact Gram data use compact scaled entry bounds and the rational vanishing threshold to choose which indices to remove.
- 291–319. Build compact sets from B=mᴴS and products B⁻¹Δ, with finitely many rational Gram values by discreteness. Indices below integer c/2 have pairwise sums below c, forcing isotropy.
- 320–352. BA is the projected reciprocal diagonal and remains uniformly bounded. Cancel frame factors in its Gram expression. Finite projection loses the dyadic factor and retains the entire dual basis bound.
- 353–384. The adelic group has measurable operations and s-finite Haar by product construction. Space.quotMeasure weights this Haar measure by a counting cutoff for rational points.
- 385–415. Separate Hermitian S,T from S+θT by subtracting the adjoint and cancelling θ−θ̄. This sets up a square-count bound for Hermitian matrices with scaled entries in a compact set.
- 416–446. Vectorize pairs inside the enlarged compact set and take the square root of the unrestricted count bound. The frame Gram square equals identity, forcing determinant module one by rationality of J.
- 447–481. Define compact unitBoxGL. Apply multiplicity Minkowski to pairwise positive profile differences. It suffices to realize each short rational array as the difference from identity in basis coordinates.
- 482–515. Unscaled integral entries with all conjugates strictly below one vanish. Thus the transposed perturbation is unitriangular. Dyadic conjugation puts it inside unitBoxGL. Specialize the Gram bound to the fixed standard form.
- 516–540. A nonzero determinant term pairs indices by a permutation. Each paired sum is bounded below by the vanishing threshold. The total sum bound now controls each above too.
- 541–565. Compare positive parts termwise using near symmetry. Permutation invariance of the sums and 2m+1≤n when inhabited leave an extra sum of absolute exponents for convergence.
- 566–599. Choose a representative basis r(T) and point A(T) for each occurring Gram matrix. Equality of Gram matrices turns r(T) Z⁻¹ into a rational isometry.
- 600–628. The pair of Gram matrix and rational isometry determines Z. Its translate lies in the prescribed compact enlargement, so the weighted basis count is bounded by a counting integral of indicators.
- 629–659. Bound possible Gram matrices using Hermitian counts. Choose representatives only subject to occurrence. The matrix embedding gives compact B and measurable weighted indicators. Enlarge each fixed-profile sum to all profiles.
- 660–688. Dominate pointwise and unfold the measurable majorant. Haar translation and the assumed weighted series bound give finite integral. Introduce a separate estimate for rational matrices in compact Ω.
- 689–719. Vectorize Y⁻¹ξ injectively and apply dyadic counting with exponents −xᵢ repeated per column. For the final integral require twice the column count below nonempty rank. Choose q>1 with q²=2^f.
- 720–749. Divide the profile weight by the Gram count factor, leaving a product of summable two-sided geometric series. Obtain a profile and near-symmetry permutation at the moved frame, and compare powers of q.
- 750–777. The rank inequality absorbs both rational matrix and Gram growth into basis multiplicity with geometric decay left over. The zero-column case counts exactly one, giving finite quotient measure even at empty rank.

## Lib/Adelic/Reduction/DefiniteClassSums.lean | 1–390

- 1–29. The definite quotient admits a class sum with automorphism denominators. Only the infinite average must be right invariant under K. Standard level volume normalizes the index factor.
- 30–61. Fix rational embedding and moved-space conventions. Height is reciprocal capped minimum. A bounded rational frame will yield compactness modulo rational isometries.
- 62–89. Choose the absolute norm of the different as denominator for short bases at every point. For bounded frames from H group the rational matrices by their Gram values.
- 90–113. Compactness and discreteness give finitely many Gram values. The representative times inverse frame is a rational isometry in H. Its translated inverse lies in a compact preimage under the closed embedding.
- 114–142. Bounded height places the moved-frame coordinates of short columns in one compact box. Multiply by x and use the bounded-frame criterion with the full rational linear group. This proves one direction of Mahler.
- 143–172. Equal signs give height one everywhere so the full rational subgroup is cocompact. With signs one project the compact covering set onto the finite factor using lifts of (1,g).
- 173–201. The compact cover meets finitely many cosets of open K, surjecting onto double classes. Closed discrete rational points meet each compact conjugate in a finite stabilizer.
- 202–231. The standard space gives finite covolume and thus right invariance of finite Haar. A level has positive real volume equal to the reciprocal standard-level index by normalization.
- 232–259. Rank-one finite matrices commute. Product Haar gives right invariance on the full group. For signs one recover integrability and equality of counting periodizations by quotient Fubini.
- 260–283. Slice the integrable indicator of infinity times uK. Left translation and the right K invariance of the average make the result f(u) times the level volume.
- 284–313. For continuous left-invariant F identify rational points bijectively with their finite parts. The transporter between two finite arguments has automorphism cardinality when the classes coincide and zero otherwise.
- 314–342. Compact coset pieces are integrable. Their counting integrals equal transporter size times F by invariance. Reciprocal automorphism weights cancel the multiplicity on the unique contributing class.
- 343–368. Reconstruct F as the finite weighted sum. Unfold each term and substitute its coset volume. Convert real weights to rational ones, yielding the class sum divided by the standard-level index.
- 369–390. For finite-part functions intersect K with the open right stabilizer. Local constancy supplies continuity. Index multiplicativity cancels the extra factor so classIntegral equals the quotient integral times the original index.

## Lib/Adelic/Hecke/Basic.lean | 1–420

- 1–30. The operator sums weighted representation maps on representatives of gK. Independence will require fixed vectors and right invariance. Class sums instead use double cosets and reciprocal stabilizer orders.
- 31–57. Infinite support makes finsum zero and infinite stabilizers have Nat.card zero, hence zero weight. Define right regular action by x ↦ xg, with multiplication in representation order.
- 58–89. Character eigenspaces are submodules over a commutative semiring. Define operator, double-coset indicator operator, class stabilizer and double quotient. Fixed vectors use the default trivial character.
- 90–116. A commuting endomorphism preserves character equations. Stabilizers test g⁻¹γg in K. Representatives for the image double quotient express each group element as image times representative times level element.
- 117–145. Equality up to such translation first forces equal classes, then freeness forces trivial translating element. Define rationally weighted classSum. Conjugation by γ⁻¹ identifies stabilizers of γgk and g.
- 146–174. With both invariances the value and stabilizer size agree at any representative. Right invariance near one yields local constancy by translating neighborhoods.
- 175–209. Compact sets map to finite sets modulo open H. On compact K the restricted subgroup has finite index. Pull back left invariant measure to K, apply the index formula and identify its image as the intersection.
- 210–241. For unit mass K obtain reciprocal relative index. Set up coset transport over a semiring. HasFiniteCosets tests nonzero values only at chosen representatives.
- 242–270. IsHeckeFunction adds both invariances. Restrict the operator to the finite function support and pass an intertwiner through the sum. Fixed subspaces reverse subgroup containment.
- 271–301. Compactness and openness make double-coset indicators Hecke functions. For distinct finite representatives covering support, absorb right K in both f and π acting on v, then reindex the finite sum.
- 302–325. A map reflecting and preserving coset equality gives representative injectivity. Coverage plus vanishing off the chosen finite source ensures every nonzero target coset is represented.
- 326–356. Apply pullback to a surjection with exact level preimage and compatible actions on v. Left translation of a right invariant function retains finite coset support via an injective permutation.
- 357–390. Representatives xq.out realize left translation as applying πx. Expand the outer operator and exchange finite sums to obtain convolution. Only the inner kernel needs right invariance here.
- 391–420. Twisted left invariance makes the translated kernel χ′(k) times the original. The resulting operator maps fixed vectors into the specified eigenspace. Bi-invariance gives preservation of fixed vectors.

## Lib/Adelic/Hecke/ClassSums.lean | 1–823

- 1–33. Define an algebraic integral for smooth invariant functions with vol K normalized to one. It agrees with averaging for trivial left group and whole compact right group. Compact means project smooth representations.
- 34–66. Rational vector spaces suffice for the weights. Build the subgroup fixing every value under right translation using associativity and cancellation for inverses.
- 67–96. Divide the class sum at the stabilizer intersection by its index. Finite type packages finite classes, finite automorphism groups and openness and compactness of the level.
- 97–125. Pair a coarse representative with a K coset representative of the inverse correction to cover every finer class. Smooth invariants are left invariant with open right stabilizer. Set up transporter counting with injective labels.
- 126–157. Same-class transporters are preimages of a translated stabilizer with the same cardinality. Different classes admit none. Conjugation identifies the stabilizer order at a chosen representative.
- 158–188. Multiplication by a nonzero complex constant preserves the stabilizer and zero is immediate. If K fixes f the index is one. Both invariances permit reading f on double classes.
- 189–221. Open sublevels retain finite type by finite index and stabilizer inclusion. For trivial automorphisms the sum of one counts classes and a K-fixed function gives a sum of that many values.
- 222–249. Every finite stabilizer weight is strictly positive, so one positive representative suffices given nonnegativity elsewhere. Additive maps preserve rational multiples and finite sums commute.
- 250–280. For L=a⁻¹K′a contained in K each k determines one K/L coset. Compactness gives finite index. Prepare to compare translated weighted class sums using transporters at both levels.
- 281–308. Partition the coarse transporter by that unique coset and interchange counts to identify fine transporters. Recover F by a single surviving weighted class. The same cancellation at K′ recovers f(y).
- 309–339. Exchange the finite weighted sums. Each coset contributes f(y), producing the relative index. Specialize to constant one. Begin comparing the normalized integral with a translated class sum.
- 340–367. Compare masses directly and via S=Stab(f)∩K. Positivity gives [K:K′]=[S:L][K:S]. Cancel the nonzero index to normalize the translated formula. Take a=1 for fixed sublevels.
- 368–397. For finitely many translated smooth invariants intersect K with conjugated stabilizer intersections. The common subgroup is open and fixes the output sum. Left invariance passes through translation and additive maps.
- 398–427. Evaluate all integrals at that subgroup. Rational scalars commute through additive maps. The two-term case gives additivity of classIntegral.
- 428–456. One term yields translation invariance with an additive map. Open right stabilizers define a subrepresentation via intersections for linear combinations and conjugation for translated functions.
- 457–486. To unfold orbit counts embed H as the stabilizer of e and pull both subgroups back. A point in the orbit intersection supplies h with ιh=a⁻¹gk. Count its fiber using the H transporter.
- 487–511. Translate images of the transporter by a. The stabilizer equality proves this injective parametrization covers the fiber. Separately, weighting the stabilizer size on just one class gives sum one.
- 512–542. For an intersection point identify the unique H class contributing. The fiber count exactly cancels the reciprocal automorphism order, proving the pointwise indicator expansion there.
- 543–575. Outside the intersection every transporter contribution vanishes. Sum the expansion over points using HasSum for finitely many point masses to obtain intersection cardinality as weighted transporter sizes.
- 576–605. Exchange class sums with these finite weights. Each ambient transporter size integrates to one, leaving the stabilizer class sum of one. Prepare compact averaging by classIntegral on orbit maps.
- 606–637. IsUnitary requests positivity off zero and simultaneous invariance of a sesquilinear form. Inversion supplies adjoints. Smoothness gives local fixation of each vector. Restrict scalars to rationals for averaging.
- 638–665. Trivial left subgroup and whole compact right subgroup give finite type. For the two-variable orbit map use continuity near each pair then compactness for one neighborhood fixing all values.
- 666–694. Average ρ(a⁻¹b)x on H×H. Class integral identities give complex linearity and translation in both coordinates even after additive maps. Translate the first coordinate to show the mean is H-fixed.
- 695–723. Translate the second coordinate for orbit invariance. Semilinear maps constant on an orbit retain that value at its mean. Factor gk using a left invariance and a right vector stabilizer to apply this result.
- 724–754. The mean lands in the fixed subspace and fixes its vectors. For an invariant scalar product insert the other mean in either slot using orbit constancy to prove self-adjointness.
- 755–785. Left translation permutes finite cosets and changes representatives only by a right factor fixing the summand. Two finite-type class sums commute by exchanging the finite sums with commuting rational weights.
- 786–823. Pull left or right ring multiplication inside sums. A common multiple of stabilizer orders clears denominators into any additive submonoid containing the values. Weights ≤1 bound real sums by class count times a nonnegative bound, also via square roots.

## Lib/Adelic/AutomorphicForms/Basic.lean | 1–465

- 1–37. Automorphy means continuity, rational left invariance and an open finite level. Forms further require boundedness and convolution fixation conditional on integrability of the kernel. Height controls rapid decay.
- 38–69. Distinguish the general kernel parameter e from the product typeKernel for doubled parameters, assembled from local discrete series kernels at every infinite place.
- 70–98. realConv integrates k(x)F(g(x,1)) and finite translation restricts the right regular action. ThetaKernel packages a jointly continuous product action, continuous functional and rational invariance of its values.
- 99–130. Constants satisfy automorphy. Petersson conjugates the first argument. IsForm does not impose any convolution restriction when e fails to be integrable.
- 131–161. Continuous binary operations on automorphic functions preserve invariance at the intersection of levels. This includes conjugation. A right translate uses the finite level conjugated by the translating component.
- 162–193. L² membership makes the squared norm integrable. Zero self-pairing yields almost everywhere vanishing, then dense invariant zeros and global vanishing. Bounded forms are L². Finite translates commute with real convolution.
- 194–221. Zero and linear combinations are forms. For integrable e bound each product with the translated bounded function to justify integral addition and scalar extraction.
- 222–257. Package forms as a submodule with function coercion and a linear map to quotient L². Almost everywhere agreement of representatives identifies Petersson with the L² inner product.
- 258–290. Pull back symmetry, positivity and sesquilinearity, using the prior vanishing argument for definiteness. Build the norm and inner product then restrict finite translations to formRep.
- 291–320. Height is at least one by the capped positive minimum. Seek a uniform comparison when g⁻¹γk lies in compact K using a common denominator on the finite projection.
- 321–352. Bound all infinite operator norms simultaneously. Nonzero vectors stay nonzero after rational isometry and denominator multiplication. Compare minima with factor max(1,cR), then compare heights to the identity on rational translates of compact sets.
- 353–387. Exponent zero gives boundedness. Combine moderate exponent b with rapid exponent b+B for products. Comparing heights via the singleton inverse translate proves rapid decay under arbitrary right translation.
- 388–419. Continuity and boundedness imply quotient integrability by finite measure. Weighted triangle inequalities give closure of rapid decay under linear combinations. Intersect with automorphy to build the finite translation subrepresentation.
- 420–443. Conjugation preserves norms and automorphy. In the cocompact case choose one compact set meeting every rational orbit to bound the function and the height powers separately.
- 444–465. Continuity bounds the compact restriction and left invariance extends that bound. Combine with the uniform height estimate for every exponent. Equal signs supply cocompactness and hence membership in rapidFunctions.

## Lib/Adelic/AutomorphicForms/RealConvolution.lean | 1–608

- 1–32. Integrable convolutions smooth bounded data with an open finite level. Minimal idempotents project to forms. A gap condition gives cusp kernels, and uniform absolute bounds permit termwise projection.
- 33–65. Separate the idempotent identities including e(1)≠0 and the translated convolution formula from additional decay and reproduction properties. Introduce products of local bumps evaluated on inverses.
- 66–96. Compact inverse supports bound the support of the product. With nonempty rank all operator norms are ≥1. Cusp kernels require an integrable B+1 moment, compact reproducer and bounded B-weighted kernel.
- 97–130. Conjugate the kernel and bump through the integral identities. Under local HasLargeGap B and nonempty rank finite products transfer idempotence, including integrability and nonvanishing at identity.
- 131–163. Multiply local moment estimates and take norms. Choose local reproducing bumps and factor the product integral over all infinite places to reproduce typeKernel.
- 164–190. Bound each weighted coefficient by 2^B using positivity of operator norm. Multiply with formal degrees for global decay. The finite action evaluates by right translation so its fixed-vector test equals HasLevel.
- 191–219. Real and finite points commute, preserving level. Move a real translation onto the kernel by Haar invariance. Bounded measurability ensures integrability of both terms for subtracting convolutions.
- 220–243. The norm estimate needs the bound on F only where the kernels differ. Use continuity of the domain action on L¹ to show the translated difference tends to zero in integral norm.
- 244–268. Near identity the finite component belongs to K and disappears. The real component moves α by less than ε in L¹. This neighborhood works uniformly over F and g satisfying the bound.
- 269–296. Fubini against an auxiliary integrable weight uses a product majorant. Combining two convolutions separated by a real translation a gives kernel integral α(x)p((xa)⁻¹y).
- 297–325. The bump reproduces the projected function by the two-convolution identity at one. For a minimal idempotent inserting x between two projections multiplies the projection by conjugate α(x) divided by α(1).
- 326–349. Bounded functions on the quotient are integrable, so move convolution outside Petersson in the second slot. Uniform oscillation control gives continuity at every point by translating neighborhoods.
- 350–381. Rational invariance passes through the integral and the L¹ norm gives boundedness. For idempotent α applying convolution twice gives the same function. Package it as a form at the original level.
- 382–410. The later translated-form identities assume cusp kernels but use just their idempotent part. Set up quotient translation of continuous rationally invariant functions.
- 411–440. Right translation preserves their laws, hence integrals and integrability. Move translation across Petersson as inverse translation. Simultaneously translating forms at finite places preserves the inner product.
- 441–466. Conjugate symmetry follows from the integral. For bounded automorphic functions move the translate across, use e(y⁻¹)=conj e(y), invert Haar variables and recover self-adjointness.
- 467–499. Against a fixed form the projection on the other slot can be removed. Conjugate forms change kernel to its conjugate. Insert the fixed convolution to obtain the translated rank-one formula.
- 500–529. Project a real translate inside the pairing to extract the scalar conjugate e(x)/e(1). For two further integrable convolutions first show the second output bounded and measurable.
- 530–558. Relative translation x⁻¹y controls the two translated factors. Unfold β on the right and move α using conjugate symmetry. The double integral involves conjugate α and multiplies the original pairing.
- 559–589. Given countably many measurable terms with uniformly bounded absolute sum, use integrable kernel norm times that constant for termwise projection. Only their sum must have rational invariance and level.
- 590–608. If that sum equals a rational periodization, reindex by right multiplication in Γ for left invariance. Level passes from the seed through every translate, giving the projected Poincaré series.

## Lib/Adelic/AutomorphicForms/UnipotentRadical.lean | 1–483

- 1–36. Mean vanishing is conditional on a cusp-kernel fixed function and finite radical covolume. Isotropy and nonvanishing at infinity will matter. The reduction calculation later constructs explicit small radical corrections.
- 37–63. Set the dilation scalar to one and pull back to adelic points. This fixes A and preserves pairings on its orthogonal complement. The quotient-space interpretation additionally uses double orthogonal recovery.
- 64–96. Evaluation at infinity carries the adelic pairing to the signed complex one. Write the radical conditions as matrix equalities, giving closedness by intersections of continuous equalizers.
- 97–122. For a real tuple satisfying the local dilation-one conditions, check both matrix equations at every infinite place. The finite component is identity, so (r,1) belongs to the adelic radical.
- 123–147. Multiplying a nonzero A by an isometry preserves nonvanishing. Compare logarithms via norm ratios and submultiplicativity. Reverse translation and the inverse norm identity give an absolute bound.
- 148–179. A dilation on the left scales x⁻¹A by c⁻¹ and shifts log norm by −log‖c‖. State kernel annihilation for bounded continuous functions invariant under all local dilation-one elements.
- 180–208. Use a common dilation subgroup and height at one place. Product norm to B+1 bounds height increments. Local isotropy gives conjugated dilations near identity with common factor 1+δ, enabling the imported vanishing theorem.
- 209–242. Assume finite covolume and infer radical unimodularity. Average the translated F over its quotient. Boundedness on finite measure gives a bounded continuous real-argument function by domination.
- 243–272. Fubini shows this average is fixed by convolution. Radical translation preserves the law on lattice-invariant integrands so kernel annihilation makes it zero. A compact cover suffices for finite covolume.
- 273–299. Move each radical point into the compact set by an invariance. The resulting closed ball bound gives integrability and contains the average by convexity. Zero integral therefore bounds the center.
- 300–329. Apply this argument to x ↦ F(gxy) with center F(gy) using radical vanishing. Switch to abstract matrix algebra for the rational reduction step.
- 330–361. Define radicalElem from T−Tᴴ−TᴴJT with factor two. Hermitian symmetry propagates zero pairings to both orders. Expand the Gram expression at T=waᴴ and cancel using isotropy and orthogonality.
- 362–389. These identities also establish the dilation-one condition. Multiplication of parameters w,z produces the correction −awᴴJz. Begin the converse parametrization under a splitting equation.
- 390–419. Rewrite ye and its adjoint by the splitting. Gram preservation and fixation of a simplify a J-sandwiched difference to a pairing of y with (u−1)y. It vanishes, and J is cancellable.
- 420–452. Apply the parametrization with bs and choose d to absorb the quadratic cross term. For any rounding map r, the correction uses r(c),r(d) and the product depends only on the two residuals.
- 453–483. IsIntBounded joins finite integrality with uniform local operator norm bounds. Adjoint preserves the bound. Natural multiples scale it, products multiply bounds and differences add them.

## Lib/Adelic/AutomorphicForms/Cuspidality.lean | 1–946

- 1–32. The roadmap joins a strict bound on the first minimum to an explicit radical cover, vanishing unipotent means and uniform decay. Finite dimension is asserted for a fixed kernel and finite level.
- 33–67. Coordinates at xg move the rational group. Height uses the reciprocal truncated minimum. The literature discussion singles out bounded fixed points of convolution and a compact reproducer, without a differential equation.
- 68–95. κ includes the discriminant term 8fn·rd, rounding allowance 48n⁶f²N and 1. Its lower bound permits weakening the archimedean operator estimate while preserving finite integrality.
- 96–124. Adelic coordinates use x⁻¹ on the left. RadicalCovered asks that each u can be left multiplied by a rational radical element into the closed real δ-ball times J. CuspFrame starts with rational column matrices.
- 125–152. Besides isotropy and nonzero X, the identity Ye+bXᴴJ=1 forces Y to span the orthogonal complement. Column bounds satisfy x≤y and xy≤δ. Transporting the Gram matrix uses the given form identity.
- 153–178. Injectivity follows by cancelling x⁻¹ and the diagonal embedding. Nonzero X survives each infinite evaluation. Column lengths bound operator norm by n²ℓ, and moving g conjugates the rational embedding by g⁻¹ on the left.
- 179–210. Descent of radical membership tests fixed columns and the induced pairing on orthogonal vectors by injectivity. If every opposite product were ≥c≥0 then reversal would force the squared full product ≥cᵏ.
- 211–240. Reverse the pair if necessary to put the shorter first. Capping row indices at j repeats the last row and gives rank j+1 by independence on the initial interval. Invoke Minkowski for a sorted lattice family.
- 241–265. The adelic determinant has module one, so the product bound reduces to κᵏ after comparing positive powers. A nonzero lattice vector pairing trivially with a spanning family contradicts surjectivity of J, forcing its length times the spanning radius ≥1.
- 266–293. For θκ in [0,1] the strict shortness hypothesis yields a nonzero ξ despite truncation. Thus n=k+1 and the sorted independent family spans, so its last length multiplied by the length of ξ is ≥1.
- 294–318. Remove that last factor to bound the earlier product strictly by (θκ)^(k+1). Squaring and reversing yields paired initial segments with product below θκ≤1. Every corresponding column pairing vanishes.
- 319–348. The complementary ranks i+1 and k−i force equality of the second column range and the first orthogonal kernel. This gives the spanning identity and completes the frame. The next estimate requires M≠0 and δ≤1.
- 349–383. Write the radical increment as MZ, absorbing the quadratic term into δ/M by the smallness of T. This gives both the real distance and finite divisibility. A nonzero integer in the different supplies entrywise rounding with operator error n²(2f)²N.
- 384–412. Map the rational splitting to the adelic frame by conjugation, tracking the scalar 2M. Transport of radicalElem with rational parameters P and X witnesses membership in Γ via the rational matrix criterion.
- 413–438. Apply the two-parameter radical factorization for any rounding map r. The correcting parameter (X r(d)−Y r(c))M is rational. Its left product with u now depends only on the two rounding errors.
- 439–470. Half a generalized inverse of XᴴJ gives b with Y=1−2bXᴴJ orthogonal to X. For cocompactness take M=1 and use a compact additive cover by rational matrices.
- 471–499. Negating a translating rational matrix converts sums to remainders in C. The Gram identities make the parametrization on C×C unitary and continuous. Its compact image restricted to the radical contains a translated representative of every orbit.
- 500–533. For the quantitative cover, factor the splitting coefficient by 2M over E. Rounding and column bounds give 4n⁶f²N(y+x)x ≤ κxy/6 ≤ δ/(6M), exactly the smallness needed for the principal level.
- 534–563. Choosing θ=δ/(Mκ²) first gives a frame of size δ/(Mκ). Retain its stronger cover while relaxing the size to δ. Oscillation will be measured at a real translate y using the moved frame.
- 564–590. The compact ball times J lets the radical mean estimate apply. Conjugation transfers rational invariance through the dilation condition, and right level invariance removes k from g(z,k)(y,1). This yields the pointwise bound by D.
- 591–627. Cuspidality means continuity, rational left invariance and vanishing quotient integrals for every g and nonzero rational isotropic X. Moved invariance and cocompactness give the finite-measure hypotheses for the kernel theorem evaluated at real identity.
- 628–654. A short minimum supplies the covered radical. With M nonzero, the principal subgroup is a level. The zero constant term bounds F(g) by oscillation on the cover after stripping the finite factor.
- 655–679. The form version first proves cuspidality from the cusp kernel, preserving strict shortness and the same constant C. The finite-dimension section begins by tracking how real conjugation changes the radius.
- 680–708. At each place expand z⁻¹(x−1)z, using equality of inverse and direct norms. The global size product dominates each local factor for nonempty n, giving quadratic distortion. Submultiplicativity follows placewise.
- 709–740. For exponent j take a compact reproducer α and bound size by c on the unit ball times its support. Translation continuity in L¹ gives tolerance c⁻ʲ/2. Only that compact region contributes to the convolution difference, giving C/2 uniformly.
- 741–770. For any covered radical and j, replace absolute values at gz by values divided by size(z)^(2j). A uniform bound for these weighted values yields the desired result at z=1. The oscillation radius uses exponent 2j.
- 771–794. Halve the weighted bound when size(z)²δ≤δ₀ by conjugating x past z and applying submultiplicative growth. Otherwise the weight itself reduces the global bound T to (δ/δ₀)ʲT. Both cases feed the halving lemma.
- 795–819. Choose a principal level inside J and N the norm of the different. With c=Mκ², set δⁿheight=2cⁿ. The factor two makes the minimum inequality strict, so δ≤1 gives a frame and enlarging the level preserves its cover.
- 820–854. Empty rank gives height one. Otherwise intersect K with the standard level and take exponent nA. For δ≤1 use radical decay, elsewhere the original bound. Replacing δ₀ by min(δ₀,1) allows one constant after multiplication by height^A.
- 855–884. Every form has some level and global bound, giving rapid decay for every exponent. For fixed K use exponent one and Mahler compactness at 2R, then cover the compact region by finitely many translates controlling convolution oscillation.
- 885–909. A value exceeding half a bound forces height ≤2R. Translation into the compact region and vanishing at the selected inverse points contradict that excess. Iterated halving proves evaluation into a finite product injective.
- 910–946. For possibly unbounded automorphic F assume pointwise integrability of e(x)F(gx). Truncations by norm retain invariance and yield convolved forms of a single level. The exhausting measurable sets give pointwise convergence and finite-dimensional closedness puts the limit in that form space.

## Lib/Adelic/AutomorphicForms/AutomorphicAsAlgebraic.lean | 1–417

- 1–31. On the standard definite space compare the highest coefficient with dimension times the vector-valued archimedean average. Matching Harish-Chandra parameters enter the inverse assertion. The program also tracks translation, Hecke action and the Petersson scale.
- 32–61. ClassIntegral normalizes K to volume one, whereas the original quotient uses the standard level. Automorphy includes an open right stabilizer. For the signed-space standardness lemma, signs one and the primitive-root instance are assumed.
- 62–91. Testing the representation on basis vectors proves entrywise continuity. Translating the algebraic form changes only its finite argument, hence gives right translation of every coefficient for any linear functional.
- 92–119. The open stabilizer makes φ locally constant. Its rational transformation law cancels the inverse real action inside the coefficient. Define the reverse map by integrating d·y(x,g)ρ(x)v⁺ with d the Weyl dimension.
- 120–149. An open subgroup fixing y also fixes the average. Left translation under the compact integral transfers rational action to the vector. IsHCParam identifies the type kernel with d times the highest matrix coefficient.
- 150–180. Pull a linear functional through the integral and substitute xz for z, yielding real convolution. To recover ψ, evaluate its averaged coefficient coordinatewise, with integrability supplied by compactness.
- 181–211. Schur orthogonality and unit highest vector cancel d against d⁻¹. On a standard space the coefficient is bounded by definite-space rapidity, and the previous inverse computation gives convolution fixedness. Restrict the linear coefficient map accordingly.
- 212–240. Applying the average proves injectivity. For a fixed y its average is algebraic and the coefficient recovers y by convolution, proving surjectivity. The resulting abstract inverse agrees with the integral on the standard space.
- 241–267. Apply the injective inverse to verify G_f-equivariance by translating the coefficient. Restrict to fixed spaces in the reverse direction for any subgroup K, without needing openness.
- 268–296. With Weil data and w distinct from its conjugate, the injective map to vector-valued functions commutes with the Hecke polynomial operator. This reflects both eigenrelations and local fixedness. The next normalization uses a genuine level.
- 297–325. Average F over the real group and refine K to S=Stab(f)∩K. An existing open right stabilizer ensures S is open. Factor [std:S] as [K:S][std:K] and absorb the first reciprocal into classIntegral, avoiding a K-invariance assumption on F.
- 326–354. For y′(x,g)=L_g(ρ(x)v⁺), pull L_g through the archimedean integral of the scaled product d·y′y. Apply the quotient formula to that automorphic product to get the class integral of L_g(y♭g).
- 355–384. Specializing y to the coefficient of φ recovers φ by orthogonality and leaves the reciprocal of d times the level index. Unitarity for positive signs turns the conjugate coefficient into a Gram functional with φ(g) first.
- 385–417. The common finite-order character has norm one, so the paired function is K-fixed even if the factors transform nontrivially. Replace classIntegral by classSum and clear the nonzero dimension and index, obtaining index times dimension times Petersson.

## Lib/Adelic/AutomorphicForms/BlockPeriods.lean | 1–206

- 1–31. For a rank m block inside rank m+1 the goal is a class integral after testing the restricted coefficient against Φ. The proportionality to a prescribed matrix A requires the branching span hypothesis.
- 32–60. Split both indices along σ to compute the real component of the block as reindexed diag(y,1). Taking y=1 verifies a purely finite input stays finite.
- 61–91. The conjugate Weyl representation acts through entrywise conjugation, which preserves the unitary condition. To restrict at fixed rank-one u, build the continuous finite homomorphism k↦diag(k,1).
- 92–121. Pull the open stabilizer back along that homomorphism and embed rational γ as diag(γ,1), giving automorphy. To use SpansBranchingMaps on B, substitute the conjugate of an arbitrary unitary g in its commutation relation.
- 122–151. Checking all block entries identifies the double conjugate with diag(g,1), yielding the Weyl intertwining condition. A and B have smaller-weight row indices and larger-weight column indices. The period scalar is quantified before ψ, Φ and u.
- 152–178. Reduce standardness and restrict the larger representation to R on the block. Average ρ₀(x)MR(x⁻¹) for M(v)=t(v)c. Continuity supports the intertwining mean. The span hypothesis gives B=CA, without ensuring C is nonzero.
- 179–206. Apply the quotient formula to the automorphic product and move C into classIntegral. For v=ψ(diag(g,u)), evaluate the mean with N↦L_g(Nv). Expansion of the rank-one map reproduces the integrand, leaving C divided by the level index.
