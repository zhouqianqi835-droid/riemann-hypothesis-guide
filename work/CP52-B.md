## Lib/Adelic/QuotientMeasure/Basic.lean | 1–873

- 1–36. Weil integration is implemented on X via orbit weights. Only invariant observables have canonical laws. Finite covolume and periodic sums are applications.
- 37–72. Cocompactness asks for a compact set meeting every left orbit. FixesLeft is pointwise. IsCutoff requires measurable extended weights normalized at every x.
- 73–109. Epsilon gives a weight unconditionally. HasCutoff supplies measurability and normalization. Weighting μ still gives a measure upstairs.
- 110–145. Subgroup quotMeasure uses counting measure. The distribution comparison begins with arbitrary measurable target and separate normed Bochner target.
- 146–181. Test pushforwards by lower integrals. Unfold μ along σ and T, use invariance to remove σ from F and integrate β along the remaining variable to one.
- 182–218. Translate slices by h to expose the inverse in the density. Interchange integrals. Inversion invariance turns normalization into measure preservation.
- 219–254. Compare with identity maps. Orbitwise finiteness almost everywhere transfers through unfolding to μ, licensing toReal in the weighted integral.
- 255–291. Stability transports a full quotient property into its measurable closure upstairs. Open positivity gives density. Tonelli unfolds nonnegative integrals.
- 292–327. Counting measure reindexes via Dirac sums. Complex integrals equal tsum with the same zero convention for divergence. Begin normalization of weighted constants.
- 328–363. Total one excludes infinite terms, allowing casts. A countable compact cover supplies an orbit slice of positive mass since ν is nonzero.
- 364–400. Properness bounds slice mass, right invariance fixes it on orbits and measurable least choice selects the first positive slice. Normalize its indicator. Discrete compacts are finite.
- 401–436. Invert the coset representative to parametrize right cosets. Recover the subgroup element by multiplication. Discreteness descends to intersections and second countability gives countability.
- 437–472. Closed subspaces inherit local compactness. For the trivial subgroup compare identity laws with weight one. Fubini gives integrability of periodization.
- 473–509. Fubini evaluates the integrated tsum under ambient integrability. Package both conclusions. Transport compares distributions because weighted measures depend on choice.
- 510–545. Equivariance factors target unfolding through source unfolding followed by T. Specialize to commuting right translation under right invariance.
- 546–582. Zero quotient would unfold to zero Haar measure. Right translation scales Haar by the modular character and commutes with left subgroup action.
- 583–618. Compare constant laws and cancel finite nonzero covolume. The trivial lattice treats compact groups. Uniqueness on a symmetric compact gives inversion invariance for bi-invariant Haar.
- 619–654. Count hits of a compact orbit cover to bound quotient mass. Compare inverted right invariant measure against Haar normalized on a finite positive set.
- 655–691. Right invariance cancels the comparison weight, giving an extended scalar multiple. Introduce continuous periodic functions and quotient Borel structure.
- 692–727. Normalize Haar on the compact quotient. Integrate chosen representatives, bound by a uniform bound and extract constants. Periodicity removes representative ambiguity.
- 728–763. Test continuity after projection. Compactness gives integrability and Haar translation preserves means. Product pullback requires subgroup compatibility and surjectivity.
- 764–800. Descend the product map, verify continuity and surjectivity and push Haar probabilities forward. Fubini evaluates nested means. A trivial first factor gives single pullback.
- 801–836. Assume discrete periods, compact quotient and finite cutoff mass in a locally compact Polish group. Push the weighted measure to actual cosets.
- 837–873. Equivariant translations give Haar uniqueness up to mass. Cancel that mass for averages. Integrability upstairs and everywhere HasSum with continuous periodic result give the inverse-covolume formula.

## Lib/Adelic/QuotientMeasure/MovingTheQuotient.lean | 1–97

- 1–32. Diagonal invariance allows either variable to carry the cutoff. The preliminary integrability criterion uses inversion invariance and s-finiteness.
- 33–64. Identical laws and almost everywhere finite density shift weight onto the integrand. Give countable Λ the full measurable structure and act diagonally by left translations.
- 65–97. Both coordinate weights normalize. Transfer product integrability before applying two Fubini orders. A separate skew translation preserves the product and transports integrability of separated factors.

## Lib/Adelic/QuotientMeasure/UnfoldingInStages.lean | 1–395

- 1–35. Surjective pullback gives proportionality. Injective stages give an iterated formula. Two vanishing tests compare translation averages with Haar scaling.
- 36–71. Sum a nonnegative test along Γ after π. Right reindexing by πδ makes the sum Λ-invariant. Surjectivity supplies every right translation downstairs.
- 72–107. Right invariance gives d times Haar. The scalar d.toReal need not be nonzero. For stages use injectivity and exact image to identify the discrete groups and unfold after reassociation.
- 108–143. Transport integrability by identical laws before Fubini. Closed embedding gives proper action and discrete image. Right invariant subgroup Haar permits ordinary coset unfolding.
- 144–179. Zero integral of an integrable nonnegative invariant function forces a dense zero set and continuity upgrades this to equality. For complex values apply only to real parts.
- 180–215. For product translations remove the H component using invariant laws on Λ orbits, then remove the L component by right invariance.
- 216–251. Reassociate the product coset unfolding into base G × L and fibre H. Stage along the second embedding and integrate out L using transferred integrability.
- 252–287. Choose R before F and c, defaulting to one for a zero profile integral. Remove k by translation. Only for c nonzero divide to recover profile integrability and invariance.
- 288–323. Dense real zeros contradict local nonvanishing. The mean criterion compares the complex eigenvalue with a common nonnegative right scaling on a closed subgroup.
- 324–359. Contraposition gives integrability and a nonzero fibre. Inverse Haar cutoff avoids unimodularity. Scaled laws control slice norms uniformly for Fubini and cancellation.
- 360–395. The closed stabilizer of twist defect contains Γ and u since c has unit modulus. Defect vanishes there. A nontrivial unit differs from every nonnegative scaling, so Dirac averaging applies.

## Lib/Adelic/QuotientMeasure/IwasawaUnfolding.lean | 1–661

- 1–36. Orbit unfolding changes discrete subgroup. Iwasawa integration then moves N past i(M), with a conjugation weight for the quotient formula.
- 37–73. Right reindex by one element sending y into C. Injectivity and support in S convert the sum into cutoff normalization. Countable sections ensure product measurability.
- 74–110. Fubini gives integrable tsum from finite integrated absolute sum. Bounding norms of integrals separately proves actual HasSum. Introduce translated union D.
- 111–146. Outside D every indicator vanishes. Inside use normalization. Reindex C by the action permutation and equivariance to place the whole translate dependence in the weight.
- 147–183. Interchange extended sums and recover the D indicator. Unfold over Γ and read the weighted ambient integral as the S quotient. Specialize to norms.
- 184–220. Apply nonnegative unfolding to all tests on complex values. Equal laws transfer product integrability from C to D, allowing Fubini on each side.
- 221–257. Norm unfolding equates the two possible finiteness conditions. Use HasSum to move the integral through the translated series and package both formulas.
- 258–293. Equivariance gives stabilizer invariance. Singleton C satisfies the return condition by injectivity. Orbit symmetry supplies D and singleton norm control is ordinary integrability.
- 294–330. Identify the given D by symmetric orbit membership and bound its norm sum by the full sum through the subtype injection.
- 331–367. Package unconditional invariance with conditional integration. For a measurable scaling weight either all tests are constant or choose one distinguishing a point from the base.
- 368–403. The distinguishing test is finite positive everywhere, making its ratio a measurable scale. Integrability under infinite scaling forces zero norm integral. Separate this case before division.
- 404–440. Finite scaling uses the volume ratio. Uniqueness of δ follows by quotienting by N and trivial intersection. Apply coverage to the inverse to recover the second factor.
- 441–477. Absorb n by right translation and use conjugation scaling to shift i m past u. Absorb m and k on the right in the remaining variables.
- 478–514. For inverse coordinates conjugation exposes n for left translation. Absorb m and k on the left. The ambient coordinate scalar is allowed to be infinite.
- 515–550. Construct J from product Haar, using inverted compact coordinate. Scale to the identity via any decomposition, obtain a measurable weight and show its translated integral constant.
- 551–587. Translate the ambient variable on both sides and swap lower integrals. For discrete unfolding reindex Γ by D and its intersection with N, unfold that intersection and apply conjugation.
- 588–624. The quotient formula assumes α unfolds along δ. Cocompact intersection yields finite volume and unimodular N. Testing one rules out zero ambient factor.
- 625–661. Weight α × κ by w and unfold to scaled Haar. Γ-invariance transfers laws, N-invariance removes the fibre at its mass. Apply the division lemma after converting density integrability.

## Lib/Adelic/Unitary/GramMatrix.lean | 1–140

- 1–35. The frame x identifies rational Gram data with adelic diagonal signs and identity finite part. Isometries will enter the adelic group.
- 36–70. Signs square to one, giving a unit standard matrix. CM conjugation fixes the diagonal and is compatible with adelic embedding.
- 71–105. Undo the frame congruence to reflect invertibility and Hermitian symmetry to E. A right inverse from the frame agrees with the mapped rational inverse.
- 106–140. Reverse the pairing via adjoints. Over a CM field U.of packages a preserving matrix, and the inverse equivalence recovers its adelic matrix definitionally.

## Lib/Adelic/Unitary/WeakApproximation.lean | 1–408

- 1–34. Separate the closed matrix model, definite finite discreteness and approximation with a finite set of prescribed places. Cayley convergence requires both conjugate error terms killed.
- 35–68. Compose the closed embedding of the unitary locus with the equivalence whose inverse is continuous by projection at infinity and finite matrix mapping.
- 69–102. Matrix criteria give equality and continuity. The discrete rational embedding escapes compacts along cofinite, and compact infinity permits projection only under the definite hypothesis.
- 103–136. Ratios from natural translates of a non-real element inject into unitary scalars. Define Cayley using total inversion and require nonsingularity and characteristic away from two for involution.
- 137–170. Half of 1+A inverts 1+C. Treat singular commutation separately. A paired Gram identity forces partner regularity by determinants and skewness by cross multiplication.
- 171–204. Adjugate and determinant give field functoriality and continuity on the regular locus. Subtract the J-adjoint and halve for a rational skew projection.
- 205–238. Equal Gram matrices of 1±u imply the inverse-scaled transform is isometric. Embed that rational point when regular and default to identity otherwise.
- 239–272. Avoid the finite spectrum by varying inverse scalar. Deduce determinant regularity. Track images of A and its adjoint independently because f may fail to commute with star.
- 273–306. Mapped Gram identities identify the skew projection limit with C. Both vanishing errors give convergence. Involution and inverse frame conjugation recover the target, with regularity open.
- 307–340. Reflect determinant regularity back to E to select the intended branch. Expand truncated finite adeles into single-place sums and formulate convergence on conjugate closure.
- 341–374. Combine entrywise convergence at infinity with finite sums and constant identity outside the chosen places. Weak approximation allows a correction trivial on S.
- 375–408. Density of perturbed rational matrices gives a nontrivial filter. Choose one good scalar simultaneously, truncate convergence and correct complementary components on the right to reach g.

## Lib/Adelic/Unitary/RationalPoints.lean | 1–241

- 1–34. Fix conventions x⁻¹γx and x⁻¹y for points and vectors. The standard signed space has an additional primitive root hypothesis.
- 35–68. Fixing the second columns gives a lower block triangular isometry. Invertibility of J′ kills C via J′C=0, and invertibility of the whole lifts A.
- 69–103. For fixed first columns use JB=0 instead, requiring J invertible. Package both complementary column tests with their separate assumptions.
- 104–137. Diagonal block extraction is a continuous left inverse, giving closed embedding after passing to matrices. Reindexing and sign reversal are continuous there.
- 138–172. Frame equality determines J by adelic injectivity. Entrywise rationality after conjugation lifts to a rational unitary via U.mem_range_map.
- 173–206. Invoke Witt with left inverses and equal Gram matrices. Coordinate vectors intertwine rational action, preserve the form after embedding and determine the vector.
- 207–241. Block multiplication transports embeddings, vectors and rationality componentwise. Signed space reindexing uses frame equality under the root assumption. Moving by a tests rationality of aga⁻¹.

## Lib/Adelic/Unitary/ComponentsAndBlockSums.lean | 1–581

- 1–36. Unitarity couples conjugate finite places. The file cuts components, reconstructs split data and constructs block and sign operations on framed spaces.
- 37–72. Idempotent cutting keeps prescribed GL components and sets others to identity. Test integrality of matrix and inverse locally. Local integral GL is open and compact.
- 73–108. Conjugate closure preserves finiteness and disjointness excludes self-conjugates. Evaluation is continuous and jointly detects equality. The conjugate component is conjugate inverse transpose.
- 109–145. Finite adelic entries for g and inverse imply almost everywhere integrality in the cofinite sense. Both integrality and triviality are equivalent across conjugate places.
- 146–181. Complementary supports commute by componentwise triviality. Equality on S determines supported elements since conjugate coordinates follow and all remaining coordinates are identity.
- 182–217. A star-fixed idempotent cuts within the unitary group. Multiply by the inverse cut for the complementary factor. Both preserve standard level membership.
- 218–254. Induct on finitely many nonintegral places, removing one conjugate pair at each step. A split lift is identity outside its pair.
- 255–290. The supported subgroup is the range of the split lift by component uniqueness. Local integrality detects global level there. Continuity uses singleton embedding and starred inverse.
- 291–326. Conjugate-disjoint places give commuting factors. Extract one from the noncommutative product and show the others lie in its evaluation kernel. Bound support by the generated range.
- 327–363. Test simultaneous integrality on the chosen representatives. The space constructions flag the root assumption for negative norms and start the block GL homomorphism.
- 364–399. Block multiplication gives functoriality, concatenated signs give block matrices and the Gram equation restricts GL sums to U. Reindex via a ring equivalence.
- 400–435. Compose identity-form block sum with unitary reindexing. Adelic sum uses signed forms at infinity and identity forms on finite points.
- 436–472. The matrix of a sum is block diagonal. Negation preserves unitary groups. Verify the combined adelic frame equation by separately mapping to infinite and finite components.
- 473–508. Sign reversal preserves matrices and reindexing permutes both indices. Under the primitive root assumption choose an integral finite unit of norm minus one with inverse negative conjugate.
- 509–544. Extend the unit by one at infinity to cancel negative signs only at finite places. The signed space uses this diagonal frame. Space sum combines both Gram data and frames.
- 545–581. Reindex simultaneously. Negating the rational Gram matrix requires scaling the frame by the chosen idele. Moving leaves the matrix fixed and right multiplies the frame.

## Lib/Adelic/Unitary/CongruenceLevels.lean | 1–574

- 1–35. Distinguish principal congruence from reduction preimages. Exact residue indices require independent split places. Principal indices have a norm bound.
- 36–71. Pull back the small-sets filter along MÔ. Nonzero M occur frequently by the finite adele neighborhood basis. Intersect with eventual congruence containment.
- 72–107. A surjective local ring map lifts GL matrices because determinants reflect units. Apply to local residue reduction and package the integral representative.
- 108–143. Nonzero global integers are units in finite adeles. Divisibility means integrality plus valuation bounds at divisors. Entrywise reduction equals identity exactly when differences vanish.
- 144–179. Copy the GL congruence subgroup inside U with explicit divisibility carrier. A map killing a kills each difference. Begin openness via multiplication by a.
- 180–215. Pull back openness for nonzero a. Divisibility reverses level inclusion. Trace a GL neighborhood to obtain a natural principal level and nonarchimedean structure.
- 216–251. Equal integral components give equal reductions, in particular for identity. IsConjApart includes injectivity and exclusion of conjugates even at the same index.
- 252–287. Form the reduction preimage inside standard level, then map into Gf. Restrict reduction to H. Trivial components and common vanishing moduli force membership.
- 288–322. The norm of the ideal intersection provides an open principal subgroup for any finite family. Compact standard level gives finite index. Independent split lifts reduce in one coordinate.
- 323–358. Lift single residue coordinates from local GL with controlled support. Generate the finite product for surjectivity and apply the index formula for a surjective preimage.
- 359–394. A subgroup in the preimage of a short circle arc has trivial character by taking powers. Count GL by injecting into matrices.
- 395–430. Residue vanishing detects divisibility for order-one factors. Distinct place ideals multiply to their intersection. Integrality of b/a descends divisibility for nonzero a.
- 431–466. Approximation by integers modulo a proves quotient surjectivity and generation from contraction. The principal quotient cardinal is the ideal norm. Principal level is a kernel.
- 467–502. Bound the kernel index by the cardinal of all matrices over that quotient. For character vectors any lift reducing into H acts through its character.
- 503–538. Choose supported lifts with prescribed reductions. Differences of lifts act trivially on the eigenspace. To preserve it use conjugation fixing the character.
- 539–574. Compute the conjugate reduction and move the lift through the action. Identity and product laws follow from equal reductions on vectors without assuming multiplicative lifts.

## Lib/Adelic/Reduction/MinkowskiTheorems.lean | 1–737

- 1–36. The frame lattice uses finite integrality and a combined Euclidean metric at infinity. Targets are a multiplicity bound, upper successive-minimum bound and dyadic counts.
- 37–73. Compose additive orbit unfolding with inverse frame action, which pushes volume to determinant modulus times volume. Product sections count shifted lattice points.
- 74–110. Identify rational vectors with diagonal image by injectivity. Product of complex disk areas and finite volume supplies the discriminant factor. Choose a half-radius box.
- 111–147. Subtract a chosen point in each nonempty translate to inject into the unit box. Average using covolume one and bound the π factor below. Strict determinant excess forces a nonzero vector.
- 148–184. Define two only at infinity. Adjoint cancellation preserves squared Euclidean sums. Adelic determinant modulus uses squared complex determinants and one finite factor.
- 185–221. Profile bases satisfy y⁻¹YD⁻¹ in a prescribed set. Closed integral boxes are compact. Dyadic determinant depends on the exponent sum with multiplicity twice the complex place count.
- 222–257. Natural exponents put inverse entries in the unit box. Rational determinant modulus is one. Minimize over one finite sublevel to attain the global minimum.
- 258–294. Below dimension the span is proper. Append a shortest vector outside it by Fin.snoc and track earlier spans under castSucc. Frame lattice constrains finite coordinates only.
- 295–331. The L² length controls each coordinate. Clearing denominators proves spanning. The frame image of a compact box meets rational vectors finitely, giving finite sublevels.
- 332–368. Vanishing at one infinite place recovers the zero vector after undoing the frame. Inverse triangularity kills higher weights, so orthonormal coordinates satisfy a strict square sum bound.
- 369–405. Expand length squared by component evaluation. Sum strict triangular estimates over complex places using nonempty index sets.
- 406–442. Unitary change preserves determinant magnitude. Compare frame determinant with a replacement bD at every infinite place, keeping the finite component fixed.
- 443–479. Factor the common determinant of D. Under monotone positive lower bounds by last support weight, treat empty rank then orthonormalize in weight order and divide radii by √(fn).
- 480–515. A nonzero vector in this box remains in the finite lattice but violates the last-weight length lower bound. Apply first Minkowski contrapositively and compute the diagonal determinant.
- 516–552. The resulting upper bound applies to successive minima. Independence gives monotonicity. Change to the rational basis matrix of columns, preserving determinant modulus.
- 553–589. Isolate the last nonzero coefficient to show Yc escapes earlier span. Minimality supplies the required bound. The rounded version will use rows instead.
- 590–626. Ceiling binary logs increase positive lengths by at most a factor two. Across 2f powers and n rows this costs 4^(fn), changing the constant from 2 to 8.
- 627–663. Enlarge finite tuple sets to products of projections. Truncating exponents below zero leaves nonpositive correction powers in a compact unit box, including for added translates.
- 664–700. Choose a compact rational cover for shifts. Translate the injective family into an enlarged compact box scaled by positive powers, then average. The constant is independent of exponents.
- 701–737. Pick a natural N outside the finite ratio set of rational points of box times B. Sufficient scaling puts both a and Na there, contradicting exclusion unless a vanishes.

## Lib/Adelic/Reduction/FirstMinimumShortBases.lean | 1–957

- 1–36. A dual length gap gives weak transference and covering. The adelic application caps the minimum at one and defines height by reciprocation after movement.
- 37–73. The Euclidean subgroup may be nondiscrete. The covering constant is quadratic in dimension. Start from a determinant bound for an actual basis lattice.
- 74–110. An empty open sup cube follows from Euclidean lower bounds. Minkowski volume and fundamental domain determinant give the bound. The orthogonal complement lies in the dual.
- 111–147. Connected discreteness kills that complement. Absence of short primal vectors would force discreteness and a full lattice. Primal and dual coordinate matrices multiply with transpose to identity.
- 148–184. Multiplying determinant bounds contradicts 2^m>1. For covering project along a short vector. The projected dual inherits the gap, so apply induction and round the remaining coefficient.
- 185–220. Rounding costs half the short length and fits the quadratic radius. A vector orthogonal to all vectors of size ≤3r contradicts approximation of its rescaling to length 2r.
- 221–257. Dilations scale the designated columns and preserve pairings against perpendicular tests. Check division by cancellation of the second scalar and prepare inverse orthogonality.
- 258–294. Gram invariance keeps inverse images perpendicular, closing the subgroup. Define archimedean coordinates, balls, capped infimum, moved reciprocal and existential polynomial growth.
- 295–331. Rapid decay quantifies over every natural exponent. The orthogonality argument will combine finite integrality with signed form estimates at infinity.
- 332–368. One infinite component detects zero by multiplying back by x. Moving applies the inverse matrix. Simultaneously translating by a rational isometry and acting on y cancels it.
- 369–404. Use the rational inverse to identify translated lattices as images. Coordinate equality preserves norms. A common natural multiplier clears finite denominators.
- 405–441. The inserted one and lower bound zero justify the infimum test. Finite sums of products show Nk transports lattice membership when integral entrywise.
- 442–478. Apply operator norm at each infinite place, square and sum to obtain Nc times the source length. Keep finite integrality conditional in the combined lemma.
- 479–515. One denominator clears a compact finite family. The matrix g⁻¹γg′ then transports vectors with controlled length. The form at finite places becomes a sum of integral products.
- 516–552. Star stability finishes integrality. Each local length is bounded by total length. Remove signs by absolute values before applying Cauchy–Schwarz.
- 553–588. Strict product below one makes all conjugates of an algebraic integer small, forcing zero. Equal signs turn isotropy into zero squared norm at one place.
- 589–625. A short definite vector would be isotropic, so every moved capped minimum is one. Compact adelic boxes give finite lattice balls.
- 626–662. Nonzero vectors have positive length. Minimize over finitely many positive lengths through one with one inserted. Introduce transference for the different-scaled lattice.
- 663–699. Trace integrality should force d times the vector into the lattice. Density after inverse finite frame and a closed implication reduce integral adelic tests to rational ones.
- 700–736. Trivial finite character follows by trace. Test one coordinate for inverse different membership. Real pairing with 2/d introduces division by the conjugate embedding.
- 737–772. Clear denominators on single coordinates to get rational trace pairings. Recover a rational vector Ja at infinity and apply the frame adjoint to compare absolute values.
- 773–809. The dual vector has the norm of da, which is nonzero and lies in the lattice by trace integrality. Apply covering in real dimension 2fn.
- 810–846. Extend a hypothetical annihilating E-linear form to real coordinates by undoing the frame at one place. Real spanning forces it zero. Define the constant 6N(fn)².
- 847–883. For natural nonzero N in the different, short scaled coordinates span by covering. Undo 2/N and extract independent columns, treating empty rank separately.
- 884–920. At standard point moved by (1,g), column membership is integrality of g⁻¹Y. Definiteness and coordinate bounds control all embeddings of each entry.
- 921–957. A block vector splits into lattice components with additive squared lengths. A nonzero component proves the lower bound by the smaller capped minimum.

## Lib/Adelic/Reduction/FiniteVolume.lean | 1–777

- 1–37. Dyadic column scaling produces compactly controlled frames. Separate the varying-form compactness criterion from finite volume via integrated matrix counts.
- 38–74. Record the restricted rank range of the convergence result. Rank-one Minkowski starts with a scalar frame enlarged by a power of two at infinity.
- 75–111. A uniform positive determinant bound allows one enlargement for all matrices. Rational witnesses in a compact set have finitely many values, controlling inverse determinants.
- 112–148. The adjugate formula bounds the inverse in the units embedding. Entries of AᴴCA over compact sets bound rational Gram entries scaled by both profile indices.
- 149–185. Take C at least one and use determinant threshold C⁻¹. Transpose Minkowski’s row basis into columns. Finite integrality and length bounds put scaled entries in the closed box.
- 186–222. Product formula gives reciprocal determinant bound. A log bounds total profile if frame determinant modulus is at least one. Define finite projection and rational dual.
- 223–259. Delete selected dual columns by a diagonal projection. The certificate keeps isotropy on original columns, bounded remaining dual Gram and frame data and finite control of the full dual.
- 260–296. The real dyadic diagonal survives star. A compact scaled entry set gives a uniform vanishing threshold. Construct compact products to bound dual coordinates.
- 297–333. Take short indices below half the threshold so their Gram entries vanish. Multiplying truncated dual coordinates by B leaves a bounded diagonal. Rational Gram possibilities are finite.
- 334–370. Dyadic scaling is trivial at finite places, giving full finite control. Product Haar on the adelic group is s-finite with measurable operations.
- 371–407. Define the arithmetic quotient by counting cutoff. Encode two Hermitian matrices by S+θT and recover T by subtracting the adjoint using invertible θ−θ̄.
- 408–444. Apply the dyadic vector count to the encoded pair in a compact sum and take square roots. The standard Gram equation squares to identity.
- 445–481. Rational product formula makes frame determinant modulus one. Count many bases from one by applying first Minkowski to all positive profile differences.
- 482–518. Forbidden coefficients are small algebraic integers, hence zero. The remaining unitriangular changes preserve determinant and belong to the compact unit box after conjugation. Specialize Gram control.
- 519–555. A nonzero determinant summand gives a permutation pairing indices with sums bounded below. Bounded total then bounds each above. State the exponent inequality with explicit error.
- 556–592. Use paired inequalities, permutation reindexing and strict rank surplus. Prepare to overcount reduced bases by translated indicators with representatives indexed by Gram matrices.
- 593–629. Matching Gram matrices give the rational isometry r(T)Z⁻¹. Its image and T recover Z. The compact product condition places the translate in the indicator set.
- 630–666. Choose representatives only for occurring data. Closed matrix embedding supplies compact B. Dominate by a measurable sum over all profiles and Gram matrices, then unfold Γ.
- 667–703. Left invariance bounds each contribution by weighted compact volume. For matrix counts inject ξ via vectorized Y⁻¹ξ and apply dyadic counting with negative profile.
- 704–740. Choose q²=2^f and divide product geometric weights by the Gram-count factor. The weighted series converges. Frame modulus one supplies the pairing permutation.
- 741–777. The exponent inequality pays for both counts using basis multiplicity while retaining geometric decay. Divide by positive finite factors. Empty column type gives constant one and finite volume.

## Lib/Adelic/Reduction/DefiniteClassSums.lean | 1–390

- 1–35. Bounded heights give compact representatives. With all signs positive use finite double cosets and reciprocal stabilizer weights. Only the infinite average must be right K-fixed.
- 36–70. Prepare a uniform rational column basis estimate proportional to reciprocal minimum for the moved frame.
- 71–106. Use the norm of the different. For frames from H in a compact set only finitely many rational Gram matrices occur. Select a representative in H per attained Gram.
- 107–141. The representative times r⁻¹ gives an isometry and bounds the translated inverse. Apply this with full H and the compact coordinate box from short columns at bounded height.
- 142–177. Definiteness fixes height at one, hence cocompactness. Project the compact cover at (1,g) for finite points in the positive case.
- 178–212. Compact representatives meet finitely many open K cosets, surjecting onto double classes. A closed discrete subgroup intersects compact conjugates in finite stabilizers.
- 213–248. A standard lattice gives finite-part unimodularity. Level volume is positive reciprocal index. Rank-one finite matrices commute. Product invariance covers the full group.
- 249–283. Unfold integrable orbit sums. Fubini and finite translation evaluate an integrable coset indicator times F using the average’s stabilizer.
- 284–319. Projection identifies Γ bijectively with Γf. Transporter cardinal is either the stabilizer size or zero by class. Compactness controls each cut piece.
- 320–354. Left invariance makes every contributing orbit value F g. Reciprocal stabilizer weighting leaves exactly the matching class. Integrable unfolding justifies integrating the finite sum.
- 355–390. Convert real weights to rational class weights. For a smooth finite function refine K by its open stabilizer, use local constancy and multiply indices to recover classIntegral.

## Lib/Adelic/Hecke/Basic.lean | 1–420

- 1–35. Abstract Hecke action sums over gK representatives. Representative independence needs right invariance of coefficients and fixed input. Class weights and convolution are separate.
- 36–70. Infinite support gives zero finsum and infinite stabilizer gives zero weight. Right regular action evaluates at xg. Character equations are closed under module operations.
- 71–105. Define endomorphism sums, double-coset indicators and conjugate-intersection stabilizers. A commuting linear map preserves character vectors.
- 106–140. Factor through any double-coset section. A transporter between representatives forces equal classes and under freeness trivial group element. Define rational inverse-cardinality class weights.
- 141–175. Conjugation identifies stabilizers when representatives change. Both function invariances then give equal weighted sums. Uniform right invariance near identity gives local constancy.
- 176–210. An open subgroup has discrete quotient, so compact images are finite. Pull measure back to compact K, use its finite-index decomposition and push intersection volume back.
- 211–245. Mass one gives inverse relative index. Finite coset support is tested at chosen representatives. Hecke functions additionally require both invariances.
- 246–280. Restrict finsum to coefficient support and transport along intertwiners at v. Fixed spaces reverse level containment. Compact-open double cosets yield Hecke indicators.
- 281–315. Distinct cosets covering support give alternate finite sums by canceling right K on f and v. Prepare pullback via a map reflecting the coset equivalence.
- 316–350. Right invariance forces a covering pullback coset into the finite support list. Surjection with exact preimage subgroup identifies the two operator values.
- 351–385. Translate support via quotient permutation. Representatives xq.out convert left translation to πx on the image of fixed v. Begin convolution with a second finite coefficient family.
- 386–420. Exchange sums using finite translated supports. Twisted left invariance becomes scalar action by χ′ under inverse translation. Bi-invariance specializes to preservation of fixed vectors.

## Lib/Adelic/Hecke/ClassSums.lean | 1–823

- 1–35. Finite weighted class integration needs rational scalar operations. Level change, orbit unfolding and compact projection are proved without choosing Haar measure.
- 36–71. Right stabilizer is closed under products and inverse by the defining function identities. The class integral accommodates functions fixed only at a smaller level.
- 72–107. Divide the refined sum by relative index. Finite type requires compact openness, finite classes and finite stabilizers. Pair coarse classes with cosets in K for refinement.
- 108–143. Use the inverse K factor to obtain surjectivity. Smooth invariants require open right stabilizer. Transporters pull back a translated stabilizer under an injection or are empty.
- 144–178. Conjugate stabilizers at chosen representatives. A nonzero scalar leaves stabilizer unchanged, while zero simplifies separately. K-fixed functions need no refinement.
- 179–214. Two invariances recover values at representatives. Open sublevels retain compactness, finite classes and finite stabilizers. With trivial stabilizers mass counts classes.
- 215–250. In the free case obtain a sum of values in A. Positive rational weights give strict positivity from one positive class. Additive maps and finite sums commute with class sums.
- 251–286. A membership filter selects exactly one relative coset. For L=a⁻¹K′a inside K split coarse transporters by this coset to compare levels.
- 287–322. Exchange finite counts and cancel each stabilizer with its reciprocal. Switching class sums leaves one copy of f per relative coset.
- 323–357. Factor the index and specialize to constant mass. Compare K′ with S=Stab f∩K via L. Computing positive mass twice yields index multiplicativity across conjugation.
- 358–393. Cancel the nonzero intermediate index and specialize a=1. For finite translated sums intersect K with conjugated fixing levels, giving a common open subgroup.
- 394–429. Conjugation makes this subgroup fix the combined function. Compute all integrals there, applying rational linearity. Two summands give additivity.
- 430–465. One summand yields additive transport and right translation invariance. Open stabilizers survive combinations and translates by intersections and conjugation.
- 466–500. For an injective stabilizer parametrization the transporter fibre over a•e is the image δ↦aιδ of a subgroup transporter. This computes its size by class.
- 501–536. A stabilizer-sized delta has class sum one. Membership in both orbits gives a⁻¹gk in the stabilizer image, selecting the contributing subgroup class.
- 537–572. Cancel matching fibre weights. Outside the intersection all terms vanish. Summing the indicator over points expresses cardinality as weighted transporter counts.
- 573–608. Point masses sum by HasSum. Exchange class and transporter sums to recover subgroup mass. Introduce compact averaging by finite classes and an invariant sesquilinear form.
- 609–644. Invariance puts inverse action in the adjoint slot. Smoothness fixes each vector near identity. Restrict complex scalars to rationals and identify the unique trivial/full class.
- 645–679. Continuity of the relative increment and compactness give one open stabilizer on H×H for ρ(a⁻¹b)x. Class integration yields a complex-linear mean.
- 680–715. Translate the two coordinates separately to prove invariance on output and input. A semilinear orbit-constant map evaluates the mean via the unique class.
- 716–751. Factor gk through K and a fixer of x. Mean projects onto H-fixed vectors. Against a fixed vector the invariant pairing is constant on orbits, giving self-adjointness.
- 752–787. Permute quotient cosets by left translation and discard the right correction. Commuting rational weights allow exchanging finite class sums.
- 788–823. Move algebra factors through the sum on either side. A common multiple of stabilizer orders clears weights into natural multiples. Bound real sums by class count times a nonnegative bound or squared root estimate.

## Lib/Adelic/AutomorphicForms/Basic.lean | 1–465

- 1–35. Automorphy requires continuity, rational invariance and open level. Forms add boundedness and a conditional convolution identity. Rapid decay is separate and automatic on cocompact quotients.
- 36–71. Moderate and rapid bounds have different exponent quantifiers. The product kernel multiplies local discrete series kernels for doubled parameters.
- 72–107. Right convolution uses g(x,1), finite action uses g(1,a). Theta data include joint continuity and rational invariance of the composed functional.
- 108–143. Constant functions have full level. Petersson conjugates the first argument. A nonintegrable kernel leaves the form convolution requirement vacuous. Begin continuous two-variable closure.
- 144–178. Intersect levels for combinations and conjugate the level for translation. Zero L² pairing gives almost everywhere vanishing, then density and continuity give actual equality.
- 179–214. Bounded continuous forms lie in L² by finite volume. Finite translations commute with real convolution. For combinations establish integrability using bounded factors and integrable kernel.
- 215–250. Split the convolution and use both fixing equations. Bundle the submodule as functions and define a linear map into L² classes.
- 251–286. Almost everywhere representatives match Petersson with the L² pairing. Pull back inner product laws and use pointwise definiteness. Restrict finite right translation to forms.
- 287–321. Capping ensures positive height at least one. For g⁻¹γk in a compact set choose common finite denominators and archimedean norm bound.
- 322–357. Transferred nonzero lattice vectors compare minima with max(1,cR). Invert to compare heights. Translate into a compact set to bound height powers. Exponent zero gives boundedness.
- 358–393. Absorb moderate growth by increasing the rapid exponent. Use compact singleton x⁻¹ to control right translates. Continuity and boundedness yield integrability.
- 394–429. Apply triangle inequality at each exponent. Combine with automorphy to obtain a finite right subrepresentation, also stable under conjugation by norm preservation.
- 430–465. Bound the function on compact representatives and height powers on their rational translates. This gives rapid decay under cocompactness, hence for definite automorphic functions.

## Lib/Adelic/AutomorphicForms/RealConvolution.lean | 1–608

- 1–35. Integrable real convolution smooths bounded measurable functions with level. Minimal idempotence controls translated projections. The series application assumes global absolute bounds.
- 36–71. The local coefficient includes formal degree and conjugation. Multiply inverted local bumps, with support inside a finite product of inverse compact supports.
- 72–107. Nonempty rank ensures every operator norm is at least one. A cusp kernel adds integrable B+1 moment, compact reproducer and bounded B weight. Conjugation preserves idempotence.
- 108–143. Conjugate the bump and bound. Under local HasLargeGap and nonempty rank, finite product integrals give minimal idempotence including nonzero value at one.
- 144–178. Take norms of integrable weighted local products. Tensor local bumps for reproduction. Multiply local coefficient bounds with formal degrees to obtain uniform decay.
- 179–214. Identify fixed forms with level and commute finite translation through convolution. Move real translation onto the kernel using left invariance.
- 215–250. Subtract integrals under integrability. Control F only where translated kernels differ. The continuous L¹ action gives convergence of the translated norm difference.
- 251–286. An open level discards the finite part on a neighborhood independent of F, C and g. Product integrability with a bounded factor permits swapping convolution with weighted integration.
- 287–321. Combined averages have kernel involving p((xa)⁻¹y). At a=1 a reproducing bump fixes the range. Prepare the translated minimal-idempotent identity.
- 322–357. Convolution identity and inversion give scalar conjugate α(x)/α(1), with conjugation on the numerator. Fubini expands the right Petersson argument. Uniform oscillation yields continuity.
- 358–393. Bound the convolution by the L¹ kernel norm times a global bound. Rational invariance passes inside. Idempotence yields a genuine form fixed at the same open level.
- 394–429. These pairing results use the idempotent part of cusp hypotheses. Identical quotient laws preserve integral and integrability of invariant functions under right translation.
- 430–464. Translation adjointness gives finite isometries. Move real translations between slots, conjugate and invert Haar variables to prove convolution self-adjointness.
- 465–500. Pairing against a fixed form permits inserting convolution. Conjugating changes the kernel to its star. Sandwich a real translate between projections to obtain the scalar formula.
- 501–536. Insert projection in the translated right argument. For two translates only x⁻¹y enters. Boundedness of the β convolution supports the iterated pairing expansion.
- 537–572. Conjugate symmetry extracts conjugate α on the left. For projected series require countably many measurable terms, invariant level-fixed sum and a finite uniform extended absolute bound.
- 573–608. Dominate summed integral norms by M times the kernel norm for termwise projection. For a periodization reindex Γ by right multiplication and inherit level from c.

## Lib/Adelic/AutomorphicForms/UnipotentRadical.lean | 1–483

- 1–34. Aim to annihilate finite-volume radical means of bounded cusp-kernel-fixed functions. The second part develops algebra for moving points by rational radical elements.
- 35–69. Define the radical by pulling back dilation with scalar one. Its pointwise quotient interpretation uses isotropy and double perpendicular equality.
- 70–103. Evaluation transports standard pairing to signed complex pairing. Radical membership is a family of closed matrix equations. Start assembling local real solutions.
- 104–138. Check fixing and pairing at every place, trivial on finite coordinates. Invertibility keeps x⁻¹A nonzero for logarithmic norm estimates.
- 139–172. Submultiplicativity bounds logarithmic ratios both ways using equality of inverse norms. Left dilation subtracts log of the scalar norm.
- 173–207. Intersect local dilation conditions with a shared scalar. One infinite place supplies height, the product moment controls increments, and local isotropy provides uniformly small conjugated dilations.
- 208–241. The abstract annihilation lemma applies. For the radical average assume finite covolume and translated rational invariance. Derive unimodularity and bounded continuity by domination.
- 242–276. Fubini passes the fixing equation through averaging. Real radical invariance follows from right translation of lattice-invariant observables. Compact orbit coverage suffices for finite measure.
- 277–310. Move every value into a closed ball via coverage. Convexity puts its zero average there. Apply this to the translated function to bound its value by oscillation.
- 311–345. Finish with finite covolume. Introduce the ring polynomial radicalElem with quadratic correction −TᴴJT inside the factor doubled against J.
- 346–379. Adjoint symmetry propagates orthogonality through right products. Expand the polynomial to prove Gram preservation, fixing and perpendicular pairing. Product parameters include −awᴴJz.
- 380–414. Using the splitting and its adjoint plus preservation derive a sandwich identity for a candidate parameter from u. The error factors through the perpendicular pairing.
- 415–448. Trivial pairing and invertibility cancel the error. With arbitrary rounding r choose c from the splitting and d from the cross term so the reduced product involves only rounding errors.
- 449–483. Package the correcting isometry and apply the product law. IsIntBounded tracks finite integrality together with local operator bounds through adjoint, natural scaling, multiplication and subtraction.

## Lib/Adelic/AutomorphicForms/Cuspidality.lean | 1–946

- 1–36. Introduces the path from short vectors to a rational isotropic cusp, from zero constant term to control by real oscillation, then uniform decay and finite dimension at fixed level.
- 37–72. Specifies convolution on the right, reciprocal truncated minimum and the radical formula. The kernel has an integrable reproducing action and a compactly supported reproducer, supplying regularity without a differential equation.
- 73–109. Defines κ with discriminant and different contributions, proves κ ≥ 1, enlarges integral bounds monotonically and defines the radical using the point’s inverse frame on rational columns.
- 110–145. Coverage translates each radical element on the left by a rational radical point. A frame records nonzero isotropic X, orthogonal Y, a splitting identity certifying spanning, and ordered length bounds with small product.
- 146–181. Conjugating the form transfers Gram identities. Frame injectivity and nonvanishing at each infinite place survive, lattice columns give operator bound n²l, and motion conjugates the rational embedding.
- 182–218. The adelic radical conditions descend via injectivity to the rational dilation group at multiplier one. Multiplying reversed pairs and using the reversal bijection finds an ordered pair below threshold.
- 219–254. Repeated final rows preserve the span of the independent prefix. Minkowski’s theorem and determinant absolute value one yield the ordered product estimate by enlarging the base and exponent with κ ≥ 1.
- 255–291. A vector too short against a spanning family annihilates its span, contradicting invertibility of J. The strict minimum test produces a nonzero witness, permitting dimension k+1 and a longest basis vector.
- 292–327. Removing the last length via the witness gives a small reversed pair. Repeating prefix columns gives orthogonality since products are strictly below one, and star independence controls the rank of XᴴJ.
- 328–363. Complementary ranks prove the orthogonal spanning identity and finish the frame. Writing x−1=MZ in the radical formula bounds the linear and quadratic errors by δ using δ ≤ 1 and M nonzero.
- 364–400. The factorization gives finite congruence and real distance. Rounding entries using a nonzero integer in the different costs n²(2f)²N. Conjugating the rational splitting identity transfers its 2M factor.
- 401–436. The radical polynomial transfers by change of frame, certifying rational membership. The abstract reduction lemma gives two residual parameters, with the correcting point rational through (X r(d)−Y r(c))M.
- 437–473. A generalized inverse divided by two produces Y spanning the perpendicular. At M=1 the adelic matrix lattice admits compact representatives, yielding one rounding map for both parameters.
- 474–509. The continuous radical parametrization sends a product of two compact sets to a compact covering after restriction to the radical. Quantitative coverage instead starts with a frame of size δ/(Mκ).
- 510–545. Dividing the rational coefficient by 2M enables congruence reduction. Multiplication of three integral bounds costs 4n⁶f²N(y+x)x, absorbed by κxy/6 since x ≤ y, leaving δ/(6M).
- 546–582. Choose θ=δ/(Mκ²) then enlarge the frame’s product bound after coverage. For general levels the compact ball times level and conjugated rational invariance allow the radical oscillation estimate at real y.
- 583–618. Level invariance removes the finite coordinate. Cuspidality requires continuity, rational invariance and vanishing moved-frame integrals for every nonzero isotropic X. Moving a left-invariant function preserves rational invariance in that frame.
- 619–654. Cocompactness makes the quotient measure finite, so the imported zero-mean theorem applies at 1. Conversely a cuspidal function at principal level uses the short frame and oscillation bound directly.
- 655–691. Forms inherit the principal-level short-minimum estimate. To control displaced evaluations, conjugation expands distance by at most the squared product of operator norms, using equal inverse norms at each place.
- 692–727. Proves product submultiplicativity. A compact reproducer α bounds growth on the unit ball times its support, and L¹ translation continuity supplies a radius uniform over functions for each growth exponent j.
- 728–764. Where translated α differs from α, growth costs at most Ccʲ. Convolution cancels this factor against the translation tolerance giving C/2. Sets up weighted control for any nonnegative coverage radius.
- 765–800. Halves bounds for |f(gz)|/size(z)²ʲ when conjugation stays in the oscillation radius. Otherwise the weight itself gives (δ/δ₀)ʲT. At z=1 the weighted estimate recovers the target.
- 801–836. Passes to a principal subgroup, taking N as the norm of the different. The factor two in δⁿ height=2cⁿ makes the minimum test strict. Empty dimension gives height one separately.
- 837–873. For δ ≤ 1 use the covered frame at exponent nA, otherwise the global bound. Replacing δ₀ by its minimum with one unifies both cases. Each form supplies its own level and bound for rapid decay.
- 874–909. Mahler compactness at height 2R and a finite translate cover give finitely many evaluation points. Vanishing there forces every bound to halve by decay and convolution continuity, so evaluation injects into finite dimension.
- 910–946. Truncations need only bounded measurability and invariance for their convolutions to lie in one level space. Assumed integrability at each g gives pointwise convergence, and finite-dimensional closedness yields a form.

## Lib/Adelic/AutomorphicForms/AutomorphicAsAlgebraic.lean | 1–417

- 1–34. For a standard definite space and matching parameter, proposes inverse coefficient and vector-integral maps. The inverse carries dimension d, which must reappear in class sums and Petersson normalization.
- 35–69. Distinguishes the standard-level relative index from volume-one class normalization. The signed space is standard under the stated primitive-root and sign hypotheses. Matrix continuity reduces to individual entries.
- 70–104. Apply the representation to coordinate vectors to get continuous entries. Right translation commutes with coefficients. Open stabilizer gives local constancy of φ and rational weight equivariance cancels the inverse archimedean action.
- 105–139. The dimension-weighted integral yields an algebraic form for any standard automorphic y. Its stabilizer contains the old level, and translating Haar measure moves the rational action outside the integral as a linear map.
- 140–173. Matching Harish-Chandra parameters identify the type kernel with d times a highest-vector coefficient. Translate by x inside the compact integral so the inverse x cancels. Starts the reverse identity coordinatewise.
- 174–208. Schur orthogonality cancels d using the unit highest vector and nonzero dimension. Definite-space boundedness and the convolution formula promote the coefficient to a form of the prescribed type.
- 209–243. Builds the equivalence as the inverse of the bijective coefficient map. Surjectivity uses convolution fixedness, and the inverse identities recover the explicit integral on the standard space.
- 244–278. Applying the injective inverse proves finite-adelic equivariance. Restriction to fixed spaces works for any subgroup. The Hecke polynomial assertion assumes Weil data and a place distinct from its conjugate.
- 279–312. The underlying vector-function embedding is injective and intertwines Hecke operators. In quotient integration the archimedean average may lack the requested level, so refine to its stabilizer intersected with K.
- 313–347. Factor the refined index to recover classIntegral. For an automorphic partner represented by L(g) on the highest-vector orbit, integrate over infinity first, moving the linear functional outside the integral.
- 348–382. Inserting an algebraic coefficient and canceling dimension gives the reciprocal d times index normalization. Unitarity at sign one rewrites the conjugate coefficient with the algebraic vector in the first Gram slot.
- 383–417. Equal finite-order characters give factor |χ|²=1 on paired translates. Thus the class integral is a class sum, and nonzero dimension and index permit clearing both denominators in the Petersson identity.

## Lib/Adelic/AutomorphicForms/BlockPeriods.lean | 1–206

- 1–34. On the standard definite block subgroup, the archimedean period becomes an intertwiner. Reducing the resulting class integral to a designated matrix depends on an explicit branching span hypothesis.
- 35–68. Splitting row and column indices through σ identifies the real block with reindexed diag(y,1). Finite block points have real identity. The conjugate Weyl matrix evaluates the ordinary representation on entrywise conjugates.
- 69–103. Conjugation preserves the unitary relation. Restricting an algebraic coefficient at a fixed rank-one finite point preserves rational invariance via diag(γ,1), and the finite block homomorphism pulls back an open level.
- 104–137. Feed the intertwining identity the conjugate of each unitary input. Double conjugation recovers the ordinary Weyl action on the reindexed block, so SpansBranchingMaps implies B=C A. Neither uniqueness nor C ≠ 0 follows here.
- 138–171. The scalar is quantified before ψ, Φ, u, L and K. Standardness permits the compact block representation R. The matrix M encodes v ↦ t(v)c and the target period uses C divided by the level index.
- 172–206. Average ρ₀(x) M R(x⁻¹), apply the span hypothesis, and pass the automorphic product to a class integral. At each finite g the linear evaluation N ↦ L(g)(Nv) identifies the mean with the inner integral.

