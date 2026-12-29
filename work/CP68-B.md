## Lib/SiegelWeil/OneVector/FinitePlaceDensity.lean | 1–743

- 1–30. Introduce normalized finite places and preview the content estimate, explicit Eichler isometry, congruence mass and slab reduction.
- 31–60. Distinguish density equality under absolute convergence from an unconditional norm bound for nonnegative compactly supported continuous tests. Recall split coordinates and ideal zeta.
- 61–90. Require integral trace-one data and skew unit with integral inverse, unit kernel and integral skew volume, character self-duality and the generalized index formula.
- 91–120. Bundle the normalizations and push Haar measure through multiplication by a unit to evaluate the inverse lattice volume.
- 121–150. Realize an integral ambient unit’s principal ideal index as inverse modulus. Trace one and self-adjoint scaling give the inverse square root for skew volume.
- 151–180. Take finite products for compact open integral vectors of volume one. Compare sets containing a principal lattice by monotonicity and bound integral units’ modulus by one.
- 181–210. Open conditions and closed subgroup restriction give the level assertions. Determinant modulus one and column Hermite form supply a content generator from an integral inverse row.
- 211–240. Check the content criterion both ways. Define the index by fiber volume, infinite off the designated unit locus, and prove measurability via product sections.
- 241–270. Change variables by Vᴴ preserving volume. Almost surely the designated entry is a unit, so scaled content determines a finite-index ideal box for the selected coordinates.
- 271–300. Multiply the product-box volume by both index powers. Raising μ to k cancels the content factor and leaves inverse β modulus to dimension |n| + k. Introduce the Eichler matrix.
- 301–330. Encode the correction by two outer products. Duality to the last coordinate and Hermitian symmetry reduce isometry to a scalar identity, with identity map for nonunit entry.
- 331–360. Test the pairing on basis vectors to recover Gram equality. Bundle the unitary and use vanishing lower coordinates to show it fixes the lower floors.
- 361–390. Equal norms cancel the auxiliary vector and the unit entry cancels its inverse, giving the required orbit point. Check identity at the frame vector and measurability.
- 391–420. Reduce continuity to inversion at the last entry using the closed embedding. Define integral units and express the saturated level coset as a union of open translates.
- 421–450. Unfold convolution against an s-finite measure. Translate by a witnessing unipotent to recover the level mass, or use almost-everywhere support to give zero.
- 451–480. State skew character duality assuming trace triviality. For necessity test self-duality against the skew unit times a scaled trace of each integral r.
- 481–510. Split off a trace using the trace-one identity. Conversely factor through an integral multiplier. Formulate the cut integral on the resulting slab and define its frequency subgroup.
- 511–540. Finite skew measure and compact support justify product integrability. Hermitian symmetry makes the phase difference self-adjoint, so character orthogonality inserts the slab indicator.
- 541–569. Swap integrals and convert the nonnegative result to real mass. Prepare disintegration by writing the slab and translated frequency cut as measurable indicators.
- 570–598. Disintegrate against the quadratic value, then translate the skew parameter by t. Compute reciprocal skew volumes to normalize means of constants.
- 599–627. Use compactness of the integers to control translated values uniformly as y approaches zero. Squeeze the mean between constant averages in the order topology.
- 628–656. Assume integrability of the outer Fourier integrand. Obtain continuous finite quadric masses and use dense units near zero to construct a measurable exhausting family of cuts.
- 657–685. Identify every cut integral with a shrinking mean by the slab identities. Uniqueness of limits gives inversion and sets up the one-sided estimate.
- 686–714. Split on integrability, using zero by convention otherwise. For a measurable section with equivariant projection construct a product transformation exchanging the projection and second coordinate.
- 715–743. Factor the transformation into three measure-preserving shears and swaps. Insert a measure-one indicator and pull it back to separate the two integrals.

## Lib/SiegelWeil/OneVector/ResidueClasses.lean | 1–92

- 1–23. Introduce scalar multiples of the integral vector lattice and their classes. The volume formula uses the modulus raised to the finite coordinate count.
- 24–46. Define the additive subgroup by coordinate preimages of the integers under inverse multiplication. Expose the product description for compactness.
- 47–69. Scaling and subtraction homeomorphisms give compactness of the lattice and each coset. Finitely many open factors imply lattice openness.
- 70–92. Multiply the coordinate volumes and transport the resulting modulus power to every open residue class by translation invariance.

## Lib/SiegelWeil/OneVector/ClassGaussSums.lean | 1–256

- 1–29. Recall normalized trace and skew data, unimodularity and quadric disintegration. Outline Weyl differencing and the two mass conclusions from Fourier inversion.
- 30–58. Integrate the translated quadratic character over gL. For skew frequency split off a trace to remove τ from the paired linear term.
- 59–87. Expand the Hermitian form at x+d and cancel the old unit phase by conjugation. Start deriving the integrality constraint for trivial linear character.
- 88–116. Use single-coordinate tests g times conjugate r and self-duality, then invert the integral matrix. Apply this to differences in gL with denominator controlled by w.
- 117–144. Divide each coordinate by g and invoke the w condition. Define the autocorrelation on the compact open lattice for the squared Gauss sum bound.
- 145–172. Separate constant phases and apply character orthogonality to restrict correlation to gwL. Compact integrability, Fubini and lattice translation identify its integral with the square.
- 173–200. Integrate the indicator majorant to obtain the two volume factors. Joint continuity gives strong measurability in frequency, leaving only finite norm integral for integrability.
- 201–228. Use the compact clopen class indicator as the test. Translation identifies its Fourier integrand with the Gauss sum and the fiber integral with class mass.
- 229–256. Apply inversion. For the absolute bound discard the infinite case, deduce integrability in the finite case and use compactness to recover mass from its real value.

## Lib/SiegelWeil/OneVector/SemilocalDensityBounds.lean | 1–237

- 1–30. Set rank at least 2μ+1 and ideal zeta at most two. Preview the class bound and near-unit mass for the integral lattice by summing over ideals.
- 31–60. For arbitrary unit u send two copies of the skew cut into the fractional ideal by the measure-preserving splitting. Its volume bounds squared skew measure.
- 61–90. Use a valuation idempotent to combine ν and one into a unit η congruent to ν. Integral multiples recovering one and ν prove necessity of both integrality conditions.
- 91–120. Add the integral correction for sufficiency. Group skew frequencies by the ideal clearing g times conjugate g times b and seek a uniform index-weighted bound.
- 121–150. Take w equal to the inverse generator and identify its ideal index. Combine squared Weyl decay with the squared skew cut bound, writing rank as 2μ+1+k.
- 151–179. The integral generator has modulus at most one, absorbing the excess k powers. Apply the frequency estimate to class mass and introduce the integral-frequency evaluation.
- 180–208. Unimodularity ensures integral quadratic values on the lattice. Self-duality makes the phase one there for integral level and frequency. Separate these frequencies for the mass estimate.
- 209–237. Absolute convergence follows from ideal zeta. Integral frequencies contribute one, so inversion identifies the deviation with the complementary integral. Bound both parts by total absolute mass.

## Lib/SiegelWeil/OneVector/StandardQuadrics.lean | 1–181

- 1–26. Introduce hyperbolic coordinates for the standard form. Seek a disintegrating s-finite kernel with uniform coordinate-box estimates in rank at least 2μ+2.
- 27–52. Formulate transport of plane-sum quadric measures under a basis with prescribed Gram, assuming unit determinant modulus for the target and a Hermitian involutive remainder.
- 53–78. Reindex to a square matrix. Squaring its Gram gives identity, forcing invertible determinant and fourth power of determinant modulus one.
- 79–104. Recover volume preservation and the left inverse needed for mapped disintegration. Split off two coordinates and choose an element of norm minus one.
- 105–130. Compute the two-column Gram using trace one and norm minus one. Extend with the identity, reindex rows and specialize disintegration to the standard form.
- 131–156. Check determinant and involution hypotheses at identity. Construct the s-finite kernel by mapping the parameter measure through the flat chart and the chosen basis.
- 157–181. Identify each kernel value by composing pushforwards. The box is the zero class modulo u⁻¹, so the class bound cancels one of r+1 inverse modulus factors.

## Lib/SiegelWeil/OneVector/SiegelClassSum.lean | 1–890

- 1–30. Preview one-vector Siegel–Weil in rank at least three, extraction of a fixed nonzero norm, the adelic density and the consequent error bound for consecutive masses.
- 31–60. Recall slice, zero term and reciprocal automorphism weighting. The stated CM hypotheses support a single adelic integral and a large-rank ratio estimate with degree-dependent error.
- 61–90. Build the splitting with sheared first frame and zero complement. Reality of a and the imaginary j give the isotropy and cross-Gram identities.
- 91–120. If a line contains a vector with nonzero first coordinate, isotropy makes j times its slope real. Recover the line by scaling, leaving only the vertical exception.
- 121–150. Compute the opposite splitting coordinate, identify its source zero term by the shared frame and reindex the source integral from matrix entries to vectors.
- 151–180. Apply slice translation to produce the quadratic phase with factor β/2. State summability in operator norm and the quotient theta average for rank at least three.
- 181–210. Distinguish the vertical line and prove shear injectivity from slopes. Operator norms justify splitting off its zero term and reindexing the remaining sum.
- 211–240. Construct a real fundamental region paired with the finite codifferent. Use extension of the different and integral descent to identify its intersection with rational real elements.
- 241–270. Check the extended ideal on generators. Approximate the trace-one multiple and take traces for coverage. The discriminant square relation gives inverse fourth-root volume.
- 271–300. Represent self-adjoint adeles by real coordinates and finite part. Verify addition compatibility and choose an injective diagonal embedding with the preceding region.
- 301–330. Transfer unique representatives to a countable fundamental domain. At frequency zero use its volume, otherwise translate by adelic traces to invoke character nondegeneracy.
- 331–360. Conclude the translation multiplier identity. Read norm preservation from the moved standard space and start an abstract unfolding for translated continuous linear evaluations.
- 361–390. Sum operator-norm bounds against the domain integral to obtain global integrability. Commute functionals with integration and formulate extraction at self-adjoint nonzero α.
- 391–420. Specify summability, rational left invariance and the normalized quotient mean. Twist the Weil action by the inverse α character to insert the shifted quadratic phase.
- 421–450. Rational character triviality identifies translated P with shear zero terms. Compact closure gives twist integrability, and the zero slope gives measurability. Unfold and normalize the test.
- 451–480. Norm preservation and domain orthogonality select exactly the required rational vectors. Reindex theta by columns, eliminate the origin since α is nonzero and apply Siegel–Weil.
- 481–510. Define density by self-adjoint frequency integration against weighted finite volume. Express attainability of Gaussian times finite test as submodule membership and reduce to cosets.
- 511–540. Choose an adelic scale and adapted frame. Normalize the translated vacuum by its nonzero slice constant, then expand its finite indicator and archimedean Gaussian.
- 541–570. Resolve the indicator cases. Compute the Fourier transform of the positive-part gamma density by Laplace integration and deduce integrability from the nonzero value at zero.
- 571–600. An inverse quadratic majorant permits Fourier inversion for k≥1. Evaluate the complex Gaussian integral to obtain πⁿ times the gamma density in dimension n≥2.
- 601–629. Combine the place and coordinate products into an integral, absorb finite weights into the measure and use the product equivalence to compare adelic exponents.
- 630–658. Match exponents placewise. Transfer rational invariance to the finite group and use the open right stabilizer to express a class sum by level index times quotient integral.
- 659–687. State the weighted class formula for compactly supported locally constant nonnegative level-invariant data and totally positive α. Coerce the finite test to Schwartz–Bruhat form.
- 688–716. Realize the Gaussian product, factor its phase integral and invoke the nonzero Fourier coefficient. Norm preservation makes the Gaussian a fixed nonzero scalar on counted vectors.
- 717–745. Cancel that scalar for summability and the mean after evaluating the place integrals. Transfer rational invariance and use the level inverse to prove right invariance.
- 746–774. Convert both class sums to quotient integrals. For j≥2 take the compact open standard lattice indicator in dimension j+1 and check invariance under its level.
- 775–803. Rewrite counts by indicator sums and identify the two masses at norm one. State the normalized nonzero density estimate for rank at least 4u+12 and 8f≤2ᵘ.
- 804–832. Nonzero density ensures integrability of the lattice Gauss integral. Bound its absolute integral by ideal zeta at 2u+5 and evaluate the codifferent contribution using trace one.
- 833–861. Identify the complement as the scaled deviation and cancel lattice volume in the absolute bound. State the logarithmic mass ratio estimate with error 2/2ᵘ.
- 862–890. Positivity of mass forces the density multiplier x nonzero. Logarithms reduce the error to minus log ‖x‖, controlled by the complex logarithm estimate within radius one half.

## Lib/SiegelWeil/SingularForms/CentreCoefficients.lean | 1–841

- 1–29. Set up a line and complementary frame with two opposite shifts. Preview transfer of proportionality between shifted means via central Fourier coefficients.
- 30–58. Describe singularity as extending finite shear invariance to the line radical on a frame stabilizer. Recall pointed spaces, central coordinates, tame characters and composite frames.
- 59–87. Define automorphy here by continuity and rational left invariance. Pull back along the center for periodicity and expand a translated difference under the coefficient mean.
- 88–116. Periodic integrands justify subtraction and hence addition. Lift joint continuity through the quotient and integrate over its compact domain for coefficient continuity.
- 117–145. Translation of the center divides by the trace character. For rational action on the frame construct a surjective matrix substitution preserving rational matrices.
- 146–174. Move the rational point past the center, absorb it by left invariance and cycle the trace to obtain the index cᴴTc. Identity frame action preserves coefficients.
- 175–203. Define component maps at ramified places and on finite unitary matrices. Require lifted data to be Schwartz–Bruhat on left-invertible matrices with automorphic images.
- 204–232. Specify the determinant character divisor for supported translations and level invariance away from ramification. Define representability by signed Gram matrices at all infinite places.
- 233–261. Verify componentwise Gram compatibility by entries. Introduce a one-line splitting composed with a complementary p-frame splitting.
- 262–290. Record opposite frame and coordinate identities. Compute the block rows of the composite dual coordinate by projecting to the complement before applying B.
- 291–319. Define the subgroup fixing the adelically scaled frame. Matrix multiplication and inverse cancellation prove closure, with idempotents selecting the active places.
- 320–348. Compose actions on the frame and extend pointwise fixing to every scale. Define a line shift by an off-diagonal central block, proving additivity and continuity.
- 349–377. Rational rows give rational shifts. The composite frame transforms by a lower triangular block. Average over opposite shifts and evaluate that mean along forward shifts.
- 378–406. Evaluate at zero and extract a nonzero coefficient from a nonzero mean. When D carries the embedded B frame, its dual coordinate factors and shifts fix the frame.
- 407–435. Expand both shift products to isolate the central correction −aᴴb. Its character accounts for the phase between coefficient orders. Begin periodicity along shifts.
- 436–464. Use rational frame fixing for periodicity. Joint continuity on a compact quotient yields continuity of partial means, and periodic integrability yields additivity.
- 465–493. Quotient translation removes opposite shifts. Commute them through the D center to recover its character. Forward shifts translate the forward shifted mean’s argument.
- 494–522. Commute forward shifts left to obtain modulation of the opposite mean. A rational row added to the forward argument extracts frequency −Ta₀ᴴ in the opposite variable.
- 523–551. Invertible T realizes every rational frequency. Proportional shifted means annihilate every Fourier coefficient of the continuous periodic difference, hence imply pointwise proportionality.
- 552–580. Swapping the shifts introduces the same phase at both points. Average the proportional coefficients to transfer the relation to opposite means and specialize to zero scalar.
- 581–609. Introduce singularity via additive approximation. Define shear invariance at a point for matrices whose row c annihilates the isotropic vector.
- 610–638. Border T by a zero block. Expand the composite center into the D center at N, opposite shift at b−cᴴ and line center at z.
- 639–667. Write the bordered integrand in block coordinates. Define additive substitutions replacing the two diagonal blocks and extracting the off-diagonal difference.
- 668–696. Check continuity and rational compatibility. Average over N for the original coefficient, then use surjectivity of the difference projection to obtain the partial mean.
- 697–725. Finish the outer average. The line center fixes D’s frame. By continuity and nonempty U reduce center invariance to rational matrices plus U-supported terms.
- 726–754. Commute rational central elements through opposite shifts and apply frame fixing. Express the supported part as a shear, making the bordered average equal to the partial mean.
- 755–783. Assume shear invariance along the central orbit. Approximate radical coordinates by a rational component in the chosen basis plus a supported term. Compute the rational unipotent frame action.
- 784–812. The frame action preserves the bordered index and the center pairs trivially. The local shear commutes through the central mean. Adjust its central parameter for the mixed product.
- 813–841. Factor the radical element and remove all three factors. At both stabilizing endpoints replace partial means by bordered coefficients, using central frame fixing along the orbit.

## Lib/Adelic/Adeles/SemilocalProducts.lean | 1–437

- 1–30. Introduce products of completions, projection, extension by zero and generalized index. Preview the ideal zeta comparison and involution on conjugation-stable sets.
- 31–60. For a nonzero element d of the different first approximate the finite adele modulo integral adeles. Scale the residual archimedean error by d for lattice approximation.
- 61–89. Use the rank-one covering bound and first minimum at least one. Adding twice a lattice integer preserves the finite condition and gives coordinate error at most (2f)²‖Φw d‖.
- 90–118. Project by coordinate evaluation. Construct extension by zero in the restricted product and verify multiplication, zero and addition separately on and off P.
- 119–147. Use the principal-filter product topology for continuity. Projection after extension is identity and the reverse composition multiplies by the place idempotent.
- 148–176. Introduce the integral product ring and stable-set hypotheses. Define finite adeles integral outside S, the diagonal rational map and the S-integer subring.
- 177–205. Read off-place integrality by valuations and deduce openness from containment of integral adeles. Zero extension lands there and respects multiplication by projected scalars.
- 206–234. Separate on-set and off-set integrality. Lift local integers by zero extension and characterize off-set integrality by subtracting the selected components.
- 235–263. Surjectivity on integers makes ideal pullback injective and index preserving. Compare zeta sums, then lift translations by zero extension to determine projected Haar measure.
- 264–292. Compare measures on the integral product of volume one. Compactness gives finite denominator index. Choose a shell rescaling for the square-root level set.
- 293–321. Contain the level set in a scaled local integer ball and use inverse norm for its volume. Layer-cake integration reduces the singularity to an inverse quadratic majorant.
- 322–350. Conclude local integrability after adding one. Factor the generalized index via the scaled product box for units, with both sides zero when a component vanishes.
- 351–379. For a nonzero S-integer use finite multiplicative support and discard factors at most one outside S. The complex norm formula bounds the square root by the archimedean product.
- 380–408. Define conjugation through the conjugate completion. Lift to adeles to prove involutivity, then use the fixed idempotent for compatibility with zero extension.
- 409–437. Continuity follows coordinatewise. Under the primitive-root hypothesis project integral adelic witnesses for conjugation stability, a skew unit, trace one and norm minus one.

## Lib/Adelic/TraceFormula/Stretch.lean | 1–111

- 1–28. Relate nonzero pairing of two short moved-lattice vectors under a rational isometry to a lower bound on the product of conjugated archimedean operator norms.
- 29–56. Write coordinates of γb in the moved basis by the conjugate x⁻¹γx. Evaluate its matrix-vector product at an infinite place in Euclidean coordinates.
- 57–84. Apply the L² operator estimate. Compactness of the allowed finite components supplies a common denominator, using a supremum bound across infinite places.
- 85–111. Clear the denominator in the pairing and apply Cauchy–Schwarz and the length-product hypothesis placewise. Multiply bounds using the nonzero algebraic integer norm lower bound.

## Lib/General/LinearAlgebra/PartnerAlgebra.lean | 1–372

- 1–29. Introduce complementary inverse rows and columns, partner functions with determinant twist, primitive completion under a valuation pair and lifting through local reduction.
- 30–58. Recall integral left inverses and zero extension of reduced functions. A local homomorphism reflects square matrix invertibility via the determinant.
- 59–87. Select last inverse rows and first columns using the index splitting. Require support on these blocks of integral invertibles and a shared determinant-character identity.
- 88–116. First inverse rows left-invert first columns. Inverse transpose and a block exchange turn last inverse rows into transposed first columns, proving left invertibility after transpose.
- 117–145. Compose integral inverses to reflect and preserve primitivity. For invertibles this means integral GL membership, and selecting columns preserves primitivity.
- 146–174. Use inverse transpose to transfer existence of completions. Last inverse rows annihilate first columns, so multiplying completed rows by k gives a block triangular determinant formula.
- 175–203. Split kk⁻¹ along the two blocks to recover annihilated matrices. Right multiplication by reindexed diag(g,f⁻¹) realizes both prescribed block changes and their determinant relation.
- 204–232. Apply changes and their inverses to establish left stability of inverse rows and right stability of columns. Reduce primitive completion under a valuation pair to Hermite form.
- 233–260. Primitivity forces the square Hermite factor into integral GL, allowing absorption. Evaluate lifted functions on integral matrices and derive integrality from nonvanishing.
- 261–288. Retain the prescribed columns, lift all others by surjectivity and reflect invertibility by locality. Map the completed integral matrix back into the ambient ring.
- 289–316. Lift the two support conditions through reduction using transposition for inverse rows. Agreement of characters on integral units transfers the determinant factor.
- 317–344. Evaluate the matched identity after reduction. For the left multiplication law keep first columns fixed and adjust the determinant, using support stability off the admissible rows.
- 345–372. For right multiplication keep inverse rows fixed, compare matched values and cancel the nonzero determinant character. Off the admissible columns both values vanish.

## Lib/General/Topology.lean | 1–178

- 1–30. Introduce open subgroups, a compact tube lemma and procyclic images of continuous ℓ-adic characters. Set up joint continuity for a uniform neighborhood over a compact set.
- 31–60. Apply compact uniformity and identify principal quotient equality with divisibility of the difference. Compute index two for powers of five modulo 2^(k+2) by cardinality.
- 61–90. Use cyclic unit groups at odd primes and square the character at two. Squares lie in the powers of five and congruence modulo four excludes the extra kernel value −1.
- 91–120. Choose generators at every finite reduction and take a cluster point. Closedness of the compact image map places sufficiently deep congruence kernels inside the open subgroup.
- 121–149. Recover each element from a generator power modulo that kernel. Define generation via closed subgroups and use compactness and normality for a kernel times closed powers decomposition.
- 150–178. Apply generation to the closed kernel modulo the principal difference ideal to deduce power divisibility. Intersect open supergroups to pass to profinite closed-subgroup generation.

## Lib/LocalGL/SphericalChainLemma.lean | 1–627

- 1–30. Introduce chains of Hecke roots for a spherical eigenvector. State the norm condition, cancellation in pro-Iwahori pairings and the role of the chain endpoint inequality.
- 31–60. Describe the direct hyperplane counts and reciprocal symmetry. Define the scaled chain factorization with residual divisibility. Begin polynomial adjointness by Horner induction.
- 61–90. Pass to the inverse-transpose representation. Duality translates the top unrestricted and first restricted partial sums back to the same fixed vector using two diagonal matrices.
- 91–120. Form the dual hyperplane recurrence for the compact mean of inverse translates. Express the distinguished diagonal as the ratio of the two translating diagonals.
- 121–150. Verify admissibility by conjugating into pro-Iwahori and checking valuations rowwise. Apply the dual count at zero and substitute the complementary partial sums.
- 151–180. The restricted sum is pro-Iwahori fixed, so averaging leaves it unchanged. Compare top translates and deduce that vanishing of the top unrestricted sum forces x zero.
- 181–210. Bundle the dual recursion and two endpoint identities. Formulate cofactor cancellation assuming annihilation after removal of any nonzero root followed by its q-multiple.
- 211–240. Induct on chain length. The remaining vector has the next eigenvalue and is killed by the shorter product, which evaluates nontrivially there since q exceeds one.
- 241–270. Horner induction propagates annihilation through adjoint iterates of the finite sequence. Positivity kills the self-orthogonal vector. Derive the Hecke polynomial successor identity coefficientwise.
- 271–300. Induct to compute polynomial action as signed q-power times T m. Set up a divided-difference polynomial whose adjoint action involves evaluation at qc.
- 301–330. Build the next quotient as cD+pₘ. Verify polynomial and adjoint identities by induction, separating m=n for the terminal recurrence. Introduce the pairing inequality.
- 331–360. Nonzero a forces z nonzero. Pair the adjoint identity with z and eliminate the mixed pairing to express the squared-norm gap as a nonnegative quotient.
- 361–390. Assume both adjoint relations and sequence recurrences. The last recurrence forces T(n+1)=0 and hence P(U)x=0. Instantiate the divided difference for P.
- 391–420. At a root c obtain the eigenvector equation and pair the adjoint formula with U′x. A nonzero P(qc) gives the bound, while two roots simplify the adjoint action.
- 421–450. For consecutive roots the cofactor vector is orthogonal to every polynomial iterate, including itself. Positivity, chain cancellation and polynomial commutation transfer annihilation to the adjoint.
- 451–480. Take N=n+1 and sandwich the diagonal action between scaled compact means. Unitarity gives adjointness, the hyperplane count gives the forward recurrence and duality forces nonzero top eigenvalue.
- 481–510. Derive the backward recurrence and both endpoints, then invoke the abstract chain lemma. Rescale the factorization and identify the Hecke coset operator on pro-Iwahori invariants.
- 511–540. Factor off the conjugate cofactor annihilating x and move it across the pairing. Extract the endpoint inequality with a uniformizer and state the norm-based chain criterion.
- 541–569. Hecke adjointness and complementary degrees relate conjugated eigenvalues through the central translate pairing. Reverse the polynomial sum for reciprocal root symmetry.
- 570–598. Match powers and signs in complementary terms. Positivity yields reflection, so strong induction obtains upper indices from their mirrors and reduces lower indices to predecessor roots.
- 599–627. A missing successor imposes an endpoint bound contradicting the exponent comparison for q>1. Extract the orthogonality result retaining the top factor and any multiple of the residual polynomial.

## New/Reduction/Lattices/Colength.lean | 1–264

- 1–30. Introduce a finite-family determinant criterion for colength without requiring submodule inclusion. Preview functoriality, composition and the length interpretation over discrete valuation rings.
- 31–60. Choose a square matrix carrying each family into N with determinant dividing z. Inclusion uses identity, and composing witnesses multiplies bounds by determinant multiplicativity.
- 61–90. Pull back by applying the criterion to images and using the target membership test. Push forward by choosing lifts modulo the target and combining the errors inside it.
- 91–119. Chain the pushed bound after approximate surjectivity, using preservation of M to control aM. Define bounded colength modulo pⁿ and start list-product induction.
- 120–148. Add exponents under composition. For one divisibility condition over a valuation domain choose the value dividing all others and change a single column to get determinant a.
- 149–177. The new combinations satisfy the linear congruence. For a general square image use Smith form and impose the diagonal divisibilities successively in inverse coordinates.
- 178–206. Choose coordinate quotients for the image witness and bound the diagonal product by determinant divisibility. Specialize to scalar identity and set up the finite-span pushforward.
- 207–235. Push through linear combination. Over a discrete valuation ring apply the criterion to generators and Smith-reduce the witness, constructing a map from cyclic quotients using the transformed generators.
- 236–264. Recover all original generator classes by inverse basis change. Bound relative length by the product valuation and then by valuation of z. Specialize to a bounded exponent of p.

## Lib/General/Algebra/ResidueSums.lean | 1–113

- 1–29. Introduce simple real pole residues via nodal derivatives, two interpolation identities and derivative signs under ordered roots.
- 30–57. Evaluate the nodal derivative as a product excluding the index. For a monic lower-degree numerator the residue sum selects the coefficient one degree below the denominator.
- 58–85. Use barycentric interpolation at a nonnode c, cancel its nodal value and reverse the difference sign. Split the derivative product by indices above and below i.
- 86–113. Negate exactly the negative factors to get positive products. Count i such factors for descending roots and M−1−i for ascending roots.

## Lib/General/LinearAlgebra/MatricesNearIdentity.lean | 1–405

- 1–29. Set the Hilbert–Schmidt norm convention and recall signed unitaries, their Lie algebra, masks and accretivity. Preview determinant derivatives and integral logarithms.
- 30–58. Differentiate the determinant as a continuous multilinear map of rows. At identity each replacement contributes its diagonal entry, giving trace.
- 59–87. Expand squared Frobenius norm entrywise. Interpret the trace product as the inner product of the adjoint and the second matrix to obtain Cauchy–Schwarz.
- 88–116. Recover squared norm from the Gram trace, giving unitary invariance. Scaling along the segment preserves bounds, and norm less than one ensures both inverse identities.
- 117–145. Write the inverse error V as −X−VX and absorb half its norm. Define logarithm by a segment integral and use nonzero determinant for continuity.
- 146–174. Use measurability and interval continuity for the variable endpoint derivative. Extend commutation through inversion and integration and check integrability of weighted traces.
- 175–203. Move weighted trace through integration by continuous linearity. Factor the exponential path at s for Jacobi’s formula and introduce the scalar integrating factor.
- 204–232. Zero derivative gives determinant of exponential equal to exponential of trace. Factor commuting exponential differences to differentiate at zero. Verify the logarithm integrand’s cancellation.
- 233–261. Show the partial logarithm integrals commute pairwise. Differentiate exp(−L(t))(1+tX), compare endpoints of this constant product and use uniqueness of inverses.
- 262–290. Take determinants of the logarithm identity. Expand preservation of J to relate the lines at s and 1−s and insert the two inverses.
- 291–319. Derive the reflected adjoint formula for the integrand. With X=g−1 commute the real-linear adjoint and multiplication through integration to test Lie algebra membership.
- 320–348. Substitute 1−s for cancellation. Compare exponential tails with the real series for radius one, and use the inverse error estimate to bound the logarithm at radius one half.
- 349–377. Average identity with the unitary reflection 2P−1 to bound projection. Verify diagonal coordinate projections and bound entry masks directly by squared entries.
- 378–405. For nonpositive real spectral candidate x factor the difference as (x−2)(1−W) with ‖W‖<1. Invertibility excludes x and spectral positivity yields accretivity.

## New/Appendix/DiscreteSeries/SteepParameters.lean | 1–128

- 1–26. Set up two signed unitary representations of a common group and the phase from lowest K-type traces. Preview steepness and Laplace data for localization.
- 27–52. Choose the positive matrix absolute value z in polar decomposition. Its square equals aᴴa, so invertibility gives the candidate unitary a z⁻¹.
- 53–78. Cancel z in the Gram identity. Define the weighted trace difference and impose positive signs on X with alternating signs beginning positive on the ordered complement.
- 79–103. Require zero weight on X and strictly decreasing complementary weights in [−3B,−B]. Define the shifted pair and the coefficient product with conjugation and phase correction.
- 104–128. Require equal traces and additive imaginary phase. The second weights are nonnegative, bounded by 3B for mixed signs and zero on positive τ coordinates. Include diagonal U(X).

## New/Appendix/DiscreteSeries/MinorSecondOrder.lean | 1–585

- 1–30. Target a dimension-independent second-order minor expansion. The cubic bound and holomorphic scaling of crossing blocks will yield error proportional to δζ².
- 31–60. For norm at most one half factor A from the exponential tail after degree two. A geometric majorant bounds the remaining series by squared norm.
- 61–90. Identify the series tail by uniqueness. Expand the resolvent product to two terms, leaving s²M²VM, and apply trace Cauchy–Schwarz for the cubic bound.
- 91–120. Integrate the uniform trace bound to recover the quadratic coefficient −1/2 in trace log. Introduce expansion bounds for linear term and second-order difference.
- 121–150. Control the cubic remainder only after projected trace. For radius at most one third bound total size by 4ρ/3 and verify exponential expansion using the factored tail.
- 151–179. Projection contraction gives cubic trace control. Multiply two expansions retaining the ordered LL′ cross term and bound both mixed remainder products at the summed radius.
- 180–208. For det(1+QY) apply trace log at norm below one half. Decompose the error into logarithm, projected trace and square replacement terms.
- 209–237. Sum errors to at most 8ρ³. Define crossing traces, their ordered sum with half diagonal weights, the exponential minor and its quadratic logarithmic terms.
- 238–266. Define the principal logarithm of the normalized minor. Multiply three exponential expansions at radius ρ≤1/10, retaining ordered products and half squares at total radius 3ρ.
- 267–295. Cycle trace terms to match the crossing sum, obtaining error 216ρ³. The exponential quotient is nonzero, and smallness of the exponent prepares principal-branch recovery.
- 296–324. The imaginary part lies strictly inside the principal strip and the quotient stays within one of unity. Use semiconjugacy on projection range and kernel for commuting exponentials.
- 325–353. Combine range and kernel formulas. If all three matrices commute with Q, compression respects multiplication and determinant exponential identities cancel the linear trace while crossing terms vanish.
- 354–382. Show invariance under simultaneous conjugation by an involution commuting with Q. Semiconjugacy transports exponentials and cyclicity preserves determinant and crossing traces.
- 383–411. Separate off-diagonal blocks and rescale them by τ. At zero the remaining matrix commutes with Q. Introduce the reflection 2Q−1 to reverse the parameter.
- 412–440. Reflection negates the crossing blocks. Multiplying the commutator by the same unitary gives the crossing part, hence equality of Frobenius norms.
- 441–469. Average a matrix and its reflection conjugate for contraction of the diagonal part. Bound scaled matrices by 2δ when ‖τ‖ζ≤δ. Differentiate determinant via Leibniz expansion.
- 470–498. Entire matrix exponential, determinant and linear trace give entire scaled minor and quadratic terms. Set up the even Schwarz estimate on an open disk.
- 499–527. Evenness forces derivative zero and the little-o Schwarz bound gains a square. Reflection conjugacy gives evenness of the scaled remainder for an idempotent.
- 528–556. On the disk of radius δ/ζ the scaled matrices stay within 2δ≤1/10. Slit-plane control gives holomorphic logarithm. Use vanishing, evenness and the cubic bound at τ=1 via Schwarz.
- 557–585. Handle δ≤ζ by the cubic estimate and ζ=0 by commutation. For 0<ζ<δ simplify the improved bound to 1728δζ², below the stated 10⁴δζ².

## New/Appendix/DiscreteSeries/OneMinor.lean | 1–628

- 1–30. Preview decay of unitary minors and an expansion after triangular reduction. The coefficient is unchanged when accretivity permits removal of block diagonal unipotent factors.
- 31–60. Apply x≤exp(x−1) to nonnegative Gram eigenvalues. Determinant product and trace sum give the exponential upper bound for squared determinant modulus.
- 61–90. Write principal minors as projected determinants. Expand the Gram of the outgoing block and of the commutator, using unitarity and cyclic trace to compare them.
- 91–120. The squared commutator norm equals twice the outgoing squared norm. Compress k to the projection range and fill the complement by identity, obtaining a Gram defect equal to minus the outgoing Gram.
- 121–150. Apply the determinant estimate for decay exp(−‖[P,k]‖²/2). Prove strict triangularity of positive powers by ordering the intermediate index in matrix products.
- 151–180. Only the constant exponential term survives on and above the diagonal. Apply to negative lower masks and prove sign-block preservation by commutation and invertibility by determinant.
- 181–210. The exponential mask has trivial diagonal character. Define reduced exponential by opposite triangular factors, compute its determinant and bound product distance from identity.
- 211–240. Assume a parameter gap and ‖Z‖≤1/20. Mask contraction and exponential bounds put each factor within 1/10 of identity and their product within 1/2, ensuring accretivity.
- 241–270. Use triangular covariance with both characters one. Bound entries by Frobenius norm and identify the coordinate commutator as selecting crossing entries up to sign, compatibly with masks.
- 271–300. Factor unitary projection displacement through the commutator. Replacing P by Q adds at most 2δ‖Q−P‖ to the commutator norm for ‖A‖≤δ.
- 301–330. Bound diagonal displacement in absolute sum by squared crossing norm. Sign-block support of the conjugated projection reduces the linear trace estimate to analyzing the remaining triangular entries.
- 331–360. Injectivity removes off-diagonal equal-sign contributions. Bound the diagonal trace difference by δ times squared displacement. Obtain right projection contraction by taking adjoints.
- 361–390. Express a crossing block as a projected commutator and split its change under moving the projection into two terms. Rewrite crossing trace using complementary blocks.
- 391–420. Move one block at a time. Complementary commutators have equal norm, giving a total trace difference bounded by 4δ‖Q−P‖ζ.
- 421–450. Half-weight three diagonal terms and include three full mixed terms for constant 18. Expand a coordinate crossing trace over inside rows and outside columns.
- 451–480. Mask contraction controls triangular commutators. The signed Lie equation gives skew-Hermitian symmetry at equal signs and Hermitian symmetry across opposite signs.
- 481–510. Transpose symmetry of entry norms doubles the one-direction sum of squares. For an initial segment of the order split the quadratic trace calculation by sign equality.
- 511–540. Evaluate six crossing traces using triangular support and signed conjugation. The two mask self-terms vanish and the combined weights leave half the sum of both sign contributions.
- 541–570. Recover one quarter of the commutator square. Move unitary conjugation onto the projection in the determinant and combine three scalar error bounds using ζ≤x+κ.
- 571–599. Assume injective order, separated segment and small Lie matrix. Set Q=kPkᴴ and choose ζ=x+2δκ from the Z and k commutator norms, checking mask bounds.
- 600–628. Apply the three-exponential expansion at Q. Move linear and quadratic terms back to P and absorb both differences plus the remainder into 10⁵δ(x²+κ²).

## New/Appendix/DiscreteSeries/GaussianShape.lean | 1–392

- 1–28. Describe the normalized compact-group mean for the discrete-series coefficient. The target Gaussian uses one quarter of the gap-weighted logarithm square after removing the lowest-weight phase.
- 29–56. With nonempty indices, large gap and parameter bound L, cover the whole compact group by its operator unit ball to bound the lowest K-type mean below.
- 57–84. Apply the coefficient ball inequality and identify the coefficient on K. Taking logs under the three size conditions on T gives the lower bound exp(−5000T).
- 85–112. Define the nonnegative gap-weighted entry sum Q. Count separating integer thresholds for each index pair to identify Q with the sum of squared projection commutators.
- 113–140. Count thresholds containing each coordinate for the trace identity. Unitary determinant modulus one allows multiplication of the single-minor decay bounds over thresholds.
- 141–168. Sum the exponents to get exp(−Q/2). Opposite ordering of w and the injective parameter supplies the separated segments needed for each reduced exponential minor.
- 169–196. Sum remainders and combine projected traces, canceling the extra scalar trace by the determinant power. Begin comparing the two weight traces using the compact root bound.
- 197–224. The trace difference costs n²‖Z‖. Pairwise weight differences change by at most 2n and compact unitaries have squared Frobenius norm n, giving additive 2n² in Q.
- 225–252. Use the gap ordering for negative shifted weight. Rewrite the denominator exponent as q minus lowest-weight trace minus a remainder incorporating the compact root correction.
- 253–280. Combine both weight comparisons for error at most 5·10⁵δ(q+Qμ(k)+n²). Set up an exact integral expression for deviation after phase division.
- 281–308. Rewrite the pointwise quotient as the weighted exponential difference. Compact integrability permits subtraction, and positivity permits normalization. Prepare an error estimate assuming δT≤10⁻¹².
- 309–336. Split at q+Q+N=50000T. Either the remainder is at most 1/20 or exponential decay absorbs its growth. State the phase-adjusted Gaussian approximation.
- 337–364. Take the small Lie logarithm Z of g, bounded by 2δ, and choose exp(−q). Accretivity and triangular reduction identify the coefficient with the mean having the expanded denominator.
- 365–392. Apply the pointwise error bound using compact weight decay and integrate over unit Haar mass. The normalization lower bound converts exp(−5100T) into exp(−100T).

## New/Appendix/DiscreteSeries/Localization.lean | 1–720

- 1–30. Introduce localization for the phase-corrected coefficient product. Large gaps control noncompact directions, and small noncompact parts permit a representative near identity with unchanged integrand.
- 31–60. Fix Frobenius norms and signed unitary factors. Define the noncompact part by subtracting entries supported within the equal-sign blocks.
- 61–90. Read the signed inverse relation on the diagonal. Separate opposite signs and expand the shifted diagonal entry to express twice its real part by two row energies.
- 91–120. Weight the row identities by w. The lower bound av²≤w controls shifted rows, while the upper bound C is needed only where opposite-sign entries contribute.
- 121–150. Sum the row equalities to express squared distance from identity through noncompact norm and real trace. Establish Frobenius invariance under signed adjunction.
- 151–180. Identify the inverse noncompact part by signed adjunction. For positive semidefinite z compare distances of z and z² from identity by a positive Gram difference. Define the off-X indicator.
- 181–210. Extract the X block contractively. Counting entries shows the outside rows, outside columns and X block dominate total squared norm, with the complementary square counted twice.
- 211–240. Restrict the signed Gram identity to positive X. Its defect equals minus the restricted signed Gram of the outside rows, bounded by their squared norm.
- 241–270. Extend u by identity via an isometric inclusion into positive coordinates. Expand the signed Gram and reduce the correction to uᴴu−1. Introduce traced geometric series.
- 271–300. Pass trace through the converging geometric series. Use phase linearity under subtraction and insert j(t) on the right for induction on shifted powers.
- 301–330. Write higher powers as differences of two translates with identical phases. For both distances at most one half set up the logarithmic phase via the two resolvent traces.
- 331–360. Only index zero contributes to the difference of trace series. Integrate the constant phase over the unit interval and introduce minors for changes supported on zero-weight rows.
- 361–390. A threshold minor equals the whole determinant for nonpositive threshold and one otherwise. For weight-block diagonal left factors this cancels precisely the determinant normalization.
- 391–420. An included matrix vanishes outside its row and column image. Constancy of signs or weights there gives block diagonality and vanishing of shifted rows at nonzero weights.
- 421–450. The weight diagonal annihilates changes supported on the zero-weight block. For signed unitary translations use this support to preserve minors and factor the compact part.
- 451–480. Cancel the left factor from the normalized quotient for coefficient invariance. Ordinary unitarity of block factors preserves noncompact norm. Prove the elementary sum-product inequality inductively.
- 481–510. Apply that inequality to Gram eigenvalues. Trace gives squared Frobenius norm and the characteristic polynomial at −1 gives determinant magnitude. Introduce sign conjugation of g.
- 511–540. Expand the compact Gram as identity plus noncompact Gram. Combine its determinant lower bound with large-gap coefficient decay and square to bound the fourth power.
- 541–570. Apply the weighted row estimate with negative first weight and second weight. Steepness gives the B lower bound off X and both upper bounds where opposite signs occur.
- 571–600. Imaginary phase cancels real trace contributions to bound outside rows by six times total noncompact energy. Apply the same estimate to s⁻¹ for outside columns.
- 601–630. Choose the diagonal U(X) lift of u. Positive zero-weight support annihilates its phase and preserves the discrete-series coefficients under simultaneous left translation.
- 631–660. Verify translated integrand equality, multiplication of the X block and preservation of both noncompact norms. Equal traces relate the squared distances of the two factors.
- 661–690. For B≥1 and total noncompact energy at most r² with 0<r≤1/6, bound the X Gram defect by 6r²≤r. Invertibility allows polar decomposition.
- 691–720. Translate by the inverse unitary part to leave a positive block within r of identity. Outside rows and columns give 13r² overall, then trace equality gives 15r² and both norms ≤4r.

## New/Appendix/DiscreteSeries/Periods.lean | 1–548

- 1–29. Target a lower bound for the period via a cone inequality, integrability and volume comparison. Recall the block embedding, coefficient normalization and compact restriction.
- 30–58. Record the steep weights, trace matching, imaginary additive phase and diagonal unitary lift. Explain how controlled local Gaussian errors lead to polynomial losses in the weights.
- 59–87. Expand the product perturbation to get error 0.21ac+4t. Compare norm and real part with the same nonnegative reference value to obtain cone error 12t.
- 88–116. Bound log(1+ρ²) below using Tρ=10⁻¹³ and h≥10³⁰T³ for fourth-power decay. Set up absorption of the large-ball error when β≥16.
- 117–145. Compare powers to keep the error coefficient below one half and conclude V≤β^(20N)I. The cubic gap condition with t≥1 also forces h≥18N.
- 146–174. Imaginary phase factors have modulus one. Raise to the fourth power and apply individual large-gap estimates when total noncompact energy is at least ρ².
- 175–203. The product of decay denominators dominates 1+ρ², giving exp(−100T). Identify operator norm and identity distance for a block sum by taking maxima.
- 204–232. Check block equality entrywise. Continuity of the second map and properness of the first imply properness of the block sum by projecting onto the first block.
- 233–261. A block distance at most (200β⁵)⁻¹ bounds both component distances. The dimension and parameter bound supplies coefficient norms at least one half each, hence product at least one quarter.
- 262–290. For T equal to total dimension squared times log β verify both Gaussian dimension hypotheses, T≥1 and δ≤1/2 from δT≤10⁻¹². State the local cone bound.
- 291–319. Use the negative second parameter for conjugation. The logarithmic phase identity expresses the integrand as two normalized ratios. Combine both Gaussian approximations for the cone estimate.
- 320–348. Choose Tρ=10⁻¹³. Below the noncompact threshold localize to distances at most 4ρ and apply the near estimate. Above it the entire norm is exponentially small.
- 349–377. Use coefficient decay in the larger operator-norm component and bound the other by one. Introduce geometric averaging of cone error and squared decay.
- 378–406. Square a hypothetical violation to combine errors. For N the squared total dimension check h≥18N and write exp(−100T) as the square of β^(−50N).
- 407–435. Use decay at exponent 18N to make the cone error decay at 9N. For β≥3 package this with the direct 9N majorant.
- 436–464. Compare a set where the norm exceeds one quarter inclusively with the norm integral. Integrate the cone bound, commuting real part and integral. Relate the unit and large balls.
- 465–492. For right-invariant measure and β≥10¹² verify the covering radii inequality and deduce the β^(16N) volume ratio. State the period result with properness and compact finiteness.
- 493–520. Build the proper block sum, three balls and 9N decay majorant. The decay integral is at most 16^(9N) times unit-ball volume.
- 521–548. Phase continuity and domination give integrability. Compare finite ball volumes, apply the integrated cone with the small-ball lower bound and absorb the error to obtain the β^(20N) period estimate.

## New/Appendix/DiscreteSeries/Positions.lean | 1–484

- 1–29. Describe stationary positions by a weight-shifted flag, an orthogonal isometry and compressed weight. Seek ordinary and weighted trace identities when both matrix and adjoint lower the flag.
- 30–58. Define the signed adjoint and initial columns. A position has dimension difference 2d+1, independent flag columns with only final self-pairing ±1, and an orthogonal isometry.
- 59–87. Encode lowering by a strictly triangular coefficient matrix and its adjacent sum. Define induced action modulo initial columns, then impose shift, compression and shared coordinates for stationarity.
- 88–116. Sign involution proves adjoint reversal of products, subtraction compatibility and involutivity. Cyclic trace gives conjugation, and integer diagonals and identity are self-adjoint.
- 117–145. On the signed unitary group the adjoint is inverse. Recover isometry from adjoint left inversion and identify the adjoint of an inclusion supported on positive coordinates.
- 146–174. Derive i₀†i₀=1 and i₀†v=0. Take conjugate transposes and restrict the Gram identities to show initial columns pair trivially with the full flag and image.
- 175–203. Project off the isometry image before applying a left inverse of v. Restrict for initial coordinates and stack with i₀† to left-invert the combined columns.
- 204–232. The combination map is injective and pairing with initial columns is surjective by a signed adjoint right inverse. Orthogonality embeds the first range in the second kernel.
- 233–260. Rank-nullity makes the spaces equal. Choose columnwise coordinates for every orthogonal matrix and start trace compression for M killing initial columns with orthogonal image.
- 261–288. The coordinate matrix also kills initial columns. Cycle the trace so only its top row block contributes, equivalent to compression by i₀†. Prepare the more general weighted split.
- 289–316. Use initial coordinates Z to set μ₁=μ(initCols v)Z. Its adjoint kills both initial columns and the isometry image. The self-adjoint residual kills the initial space.
- 317–344. Compress the residual trace. Cycle the μ₁ term to read the specified column coefficients, and conjugate the analogous adjoint trace to recover the third term.
- 345–372. A left inverse makes the lowering matrix and adjacent sum unique. Expand the shifted product and show its mixed term lowers two steps by strict triangularity.
- 373–400. Build the product witness, whose adjacent sum adds. Stationarity and finite induction identify successive flag columns with powers of the weight applied to the first.
- 401–428. Self-adjointness makes the pairing depend only on total degree. Redistribute powers up to 2d into two indices at most d, leaving only the terminal pairing at equality.
- 429–456. Apply the trace split to identity. Both diagonal sums vanish by lowering, leaving the induced trace. State the weighted phase in terms of adjacent coefficients.
- 457–484. Apply the split to the shifting weight and substitute its compression. Bundle ordinary trace equality with the phase σ plus conjugate σ′ for the two lowering actions.

## New/Appendix/DiscreteSeries/StationaryPosition.lean | 1–751

- 1–29. Introduce the polynomial realization of a stationary flag for opposite alternating weights. Evaluation represents weight multiplication and residues compute the signed pairings.
- 30–58. Require decreasing μ below increasing μ′. Define polynomial vectors by evaluating at μ and dividing by the square root of the absolute product p′q.
- 59–87. Normalize the erased nodal vectors by the square root of |p/q′|. Multiplication by t realizes diagonal powers and sends qⱼ to μ′ⱼqⱼ+q.
- 88–116. At the lower nodes q has sign (−1)^L′, while p is positive at the upper nodes. Derivative nonvanishing ensures every coordinate of the q vector is nonzero.
- 117–145. Combine the decreasing derivative sign with the sign of q. Squaring the normalization denominator gives the alternating form as (−1)^L′ times the residue sum at the lower nodes.
- 146–174. Cancel the common q for a pairing against tᵃq. For two such power vectors and L=L′+2d+1 the remaining monic numerator has degree a+b+L′.
- 175–203. The top coefficient contributes only at a+b=2d. Replacing a q factor by qⱼ reduces the degree enough for zero pairing through degree 2d.
- 204–232. Cancel one erased factor and apply the extra-pole residue identity at μ′ⱼ′. Equal indices give the nodal derivative divided by p with the parity factor.
- 233–261. Distinct indices give zero by evaluation at a retained root. For equal indices use positivity of p and the increasing derivative sign to compute the squared normalizing factor.
- 262–290. Parity leaves exactly (−1)^j. Define separated nodes by unit minimum spacing, bounded cross distances and bounded lower nodes. Products give the derivative lower bound one.
- 291–319. Bound each nodal subproduct by D raised to the full node count. When |G|≤|q| at a lower node, the derivative bound controls the squared normalized product vector.
- 320–348. Discard the remaining quotient bounded by one. For tᵃq with a≤2d bound the square by D^(2a+L′) and hence the entry by D^L.
- 349–377. Unit spacing bounds the squared scale by |p| and the squared erased vector by |qⱼ|. Each nodal factor is at most D^L, giving the same entry bound after scaling.
- 378–406. Embed the power columns in n with zero X block. The isometry candidate acts identically on X and uses the scaled erased vectors in its other block.
- 407–435. Expand the reindexed matrices. The X columns of the isometry are coordinate vectors and the remaining columns vanish on X.
- 436–464. Extract real scalar factors from both slots of the alternating form. The real entry bounds carry over to the complex power columns by splitting coordinates.
- 465–493. Bound the identity and zero blocks using D≥1. Reindex the signed Hermitian product into the standard X sum and the alternating sum on the remaining coordinates.
- 494–522. For real entries with the first column zero on X, reduce to the alternating form. Cancel nonzero q coordinates at d+1 distinct nodes to prove independence by Vandermonde.
- 523–551. Apply the pairing formulas to the power columns and to the scaled erased columns. Their Gram entries are respectively supported on a+b=2d and on j=j′.
- 552–580. Construct a position using the matching X and alternating signs. The rank condition gives independence and forces a=b=d for the only possible nonzero power pairing.
- 581–609. Check the isometry in each block using coordinate vectors and the alternating diagonal. The mixed products vanish by disjoint supports or the erased polynomial identity.
- 610–638. Diagonal multiplication advances the first d columns by one. Its powers through 2d on the initial column satisfy the same D^L bound by polynomial evaluation.
- 639–667. Express the difference of the two diagonal actions on the isometry as vC. Only the first row of C is needed, recording the normalization factors off X.
- 668–695. Use the erased nodal identity for the remaining entries. Left multiplication by the form adjoint kills the correction by orthogonality and recovers the smaller weight.
- 696–723. State the stationary construction with last sign (−1)^L′ and bound (3B+B′)^L. The weight intervals give opposite nodes and distinct integer values force unit spacing.
- 724–751. Check separation with D=3B+B′. Combine the position, shift, adjoint identity and X action to obtain stationarity, then apply the three entry bounds and final Gram formula.

## New/Appendix/DiscreteSeries/PositionGroup.lean | 1–743

- 1–30. Describe the closed flag subgroup R, its induced action and coefficient sum. Preview the stationary period bound and its one-vector application to paired coefficients.
- 31–60. Left multiplication commutes with restricting to the first d columns. If (g−1)v has coefficient matrix N there, g acts on them by T=1+initCols N.
- 61–90. The upper triangular T has unit diagonal and determinant one. Express the inverse difference by −T⁻¹N and split the summation index to prove the required zeros.
- 91–120. Define the subgroup by existence of a lowering sum, using the product and inverse lemmas. Choose positionSum and recover a matrix for the lowering action.
- 121–150. Uniqueness gives additivity. A left inverse Z for the initial columns identifies the lowering matrix continuously as Z(g−1)v, so the defining equations cut out a closed set.
- 151–180. Move g−1 across the form and use inverse lowering to prove orthogonality. Decompose (g−1)i₀ along i₀ and v and recover the first block by i₀†.
- 181–210. The last Gram entry ±1 forces the final coefficient row to vanish. For a product, g₁ preserves the initial span containing the correction for g₂, which i₀† kills.
- 211–240. Deduce multiplicativity of i₀†gi₀. Its form adjoint is the compression of g⁻¹, so it preserves the smaller form and defines inducedHom.
- 241–270. Any quotient action agrees with inducedHom after applying i₀†. Define the period integrand using the conjugated smaller coefficient and exp(conj σ−σ).
- 271–300. Extend y by identity off the image of i₀. Its adjoint extends the inverse, its difference from identity kills v, and compression returns y, proving surjectivity.
- 301–330. Under the steepness and smaller weight assumptions use the opposite sum for inverses. Apply stationarity to identify the phase difference σ−conj σ and the two traces.
- 331–360. Check additivity and zero real part. Extend a unitary on X to the smaller group, lift it and use i₀ on inclusion matrices and their adjoints to obtain diagonal action.
- 361–390. For nonempty index sets impose both large gaps, β≥max(10¹²,N+L) and h≥10³⁰(N² log β)³. Bound the joint ball volume by β^(20N²) times the absolute period.
- 391–420. Identify the period with the Laplace integrand. The closed inclusion is proper and compression is continuous, giving integrability and the lower bound by Laplace’s method.
- 421–450. Generalize to S with a proper first component onto the position subgroup, a prescribed lowering sum and the induced second action. Restrict the first projection to the subgroup.
- 451–480. Surjectivity preserves right invariance under pushforward and properness ensures finiteness on compact sets. Identify the action and sum uniquely, then pull back the integral and bound.
- 481–510. For d=0 and a positive unit vector, adjoining it to i₀ gives a unitary w by a four-block Gram check. Introduce the difference of a conjugated block inclusion from identity.
- 511–540. Write the difference as w((g−1)⊕0)w⁻¹. Submultiplicativity and equality of inverse norms give the bound 1+‖w‖² when ‖g−1‖≤1.
- 541–569. Read the last column after multiplying the difference by w. The conjugate fixes the unique vector and the lowering sum is empty.
- 570–598. Read the first block for the induced action g. Conversely take the induced image of a stabilizer element and eliminate the correction since its row set is empty.
- 599–627. The stabilizer element fixes v, so matching both blocks and cancelling w proves surjectivity. A steep parameter with large gap has negated parameter weights in [0,3B].
- 628–656. Square the entrywise operator norm bound to get (card n+1)⁴R². For steep l and −l′ use strict increase of the weights of −l to construct a one-vector position.
- 657–685. Taking B′=3B gives entry bounds (6B)^(M+1) and even M gives positive norm. State the restriction estimate with β also bounding the squared operator norm estimate.
- 686–714. Build w from the stationary position for −l′ and −l. The size assumption yields ‖w‖²≤β. Compose the proper block inclusion with conjugation and pair it with the identity.
- 715–743. Apply the surjective bound with zero phase. Negating the parameters conjugates the coefficients. The joint ball contains the unit neighborhood, giving the real volume estimate with y=w⁻¹.
