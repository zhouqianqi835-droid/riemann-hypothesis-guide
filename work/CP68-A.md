## Lib/SiegelWeil/OneVector/FinitePlaceDensity.lean | 1–743

- 1–25. Introduces local content moments under a zeta bound and an explicit Eichler isometry moving an equal-norm vector with unit last coordinate to the frame.
- 26–50. Character orthogonality cuts out a slab. Disintegration and absolute convergence recover a quadric integral, with an unconditional norm bound for nonnegative data.
- 51–78. IntegralPlace extends a semilocal place with adelic integers, integral trace-one and skew data, kernel bound one and normalized integral skew measure.
- 79–103. Assumes character self-duality of O and inverse generalized index for the modulus. Bundles the five normalization identities.
- 104–131. Push multiplication through Haar measure for the inverse fractional ideal. A unit of A in O generates an ideal of nonzero index equal to inverse modulus.
- 132–161. For self-adjoint u the skew part of τub is ub. Push skew Haar through this map for inverse square-root scaling, then use products for the compact open unit-volume lattice.
- 162–188. Inclusion of uO bounds volume below. Integral units have modulus at most one. Openness passes to all levels and closed unitary restriction gives compactness at one. Integral GL determinants have modulus one.
- 189–214. Hermite reduction expresses the vector as an integral invertible column times a scalar read by an inverse row. A unit coordinate forces that scalar to be a unit and detects integrality after scaling.
- 215–234. The content index is the measure of admissible scalars at a unit coordinate and infinity elsewhere. Measurability follows from measurable units and fiber volumes.
- 235–257. With block size s+k and μ ≤ k, estimate the s-th moment via ideal zeta at μ bounded by two. The adjoint integral change preserves volume and pulls back ideal boxes.
- 258–275. Almost everywhere a block entry is a unit. Its content t gives the ideal tβO, the index of the content is inverse modulus of t and product measure evaluates the box.
- 276–292. Raise the ideal exponent to k using positive index. Rearrangement cancels t by the extended-real inverse inequality and leaves inverse modulus of β to dimension |n|+k.
- 293–305. Defines the Eichler correction by two rank-one matrices scaled by the inverse last coordinate. The trace-one term adjusts the norm difference.
- 306–335. Duality of u reads the last entry and Hermitian symmetry reads its star. Expand the corrected pairing, including zero inverse for nonunits, then test on basis vectors to establish Gram preservation.
- 336–357. Bundle the matrix as a unitary element. Vanishing of lower coordinates of e makes both correcting terms vanish on lower frame vectors.
- 358–377. Equal norms remove the τ term. Acting on e cancels the u component and the unit last coordinate cancels its inverse, giving z and hence the stated orbit point.
- 378–399. At z the correction vanishes. Matrix coercion proves measurability and reduces pointwise continuity to continuity of inversion at the last entry.
- 400–419. Defines integral units and proves measurability of levels and their translated subgroup saturations by arbitrary unions of opens.
- 420–444. Unfold the convolution against an s-finite measure into a fiber integral. When a unipotent translate hits the level, right invariance reduces the fiber mass to the level mass.
- 445–467. Otherwise almost-everywhere unipotent support gives zero. States skew character duality for self-adjoint u and y under trace triviality.
- 468–491. Test with u⁻¹δ times the trace of an integral r. The exponent differs from r times u⁻¹δy by a trace. Conversely factor out that integral dual element and apply self-duality.
- 492–516. States the cut Fourier integral as subgroup volume times slab mass. Constructs the skew subgroup by pullback and verifies openness, finite measure and slab measurability.
- 517–538. Compact support gives product integrability by domination. For fixed x the Hermitian difference is self-adjoint, so additive character orthogonality and skew duality produce the slab indicator.
- 539–562. Swap integrals, integrate the indicator and convert the nonnegative mass to a real value. For disintegration define a scalar window centered at δ⁻¹t.
- 563–578. Replace both restrictions by indicators. Disintegrate along the form and translate skew Haar by t to recover the cut cb integral.
- 579–597. For y approaching zero through units, the cuts for yȳ and its inverse have reciprocal skew measures. Thus the scaled average preserves constants.
- 598–616. Compactness of O makes continuity uniform in the auxiliary integral r at y zero. A skew projection represents every point of the shrinking ball in that parametrization.
- 617–634. Compare the mean above and below with intermediate constants to get order convergence. Introduces inversion assuming outer integrability.
- 635–656. Disintegration supplies continuous finite quadric masses. Density of units gives a nontrivial limiting filter and openness of O ensures eventual coverage by the frequency cuts.
- 657–673. Combine slab identities to identify each cut integral as a mean. Uniqueness of limits compares the full integral with the real value of the limiting finite mass.
- 674–692. The norm bound needs no outer integrability hypothesis. Apply inversion and the real conversion inequality when integrable, and Lean’s zero convention otherwise.
- 693–717. For an equivariant section and unit-measure window, factor an integral assuming factorization on translates. Construct the measurable product equivalence and its inverse from the section identity.
- 718–743. Three shears and swaps preserve product measure by translation and negation invariance. Insert the window indicator, pull back and split the product integral.

## Lib/SiegelWeil/OneVector/ResidueClasses.lean | 1–92

- 1–28. For arbitrary index type define gL by taking the product of additive inverse images of the integers under multiplication by g⁻¹.
- 29–59. Membership tests each divided entry. Compactness passes through the scalar homeomorphism, arbitrary products and translation to x₀+gL.
- 60–76. For finite κ the product is open. Product volume and the inverse modulus formula give modulus of g to the power |κ|.
- 77–92. Continuous subtraction gives open residue classes and translation invariance gives them the lattice volume.

## Lib/SiegelWeil/OneVector/ClassGaussSums.lean | 1–256

- 1–29. Outlines Weyl differencing on a lattice class and Fourier inversion of the disintegrated mass with an unconditional absolute integral bound.
- 30–57. Integrate the quadratic character over the translated lattice. Trace triviality and skew b replace τb times a trace by bs inside the character.
- 58–76. Expand the Hermitian norm of x+d. The conjugate phase cancels the original quadratic term, leaving the d phase and a linear character in x.
- 77–101. Unimodularity reduces integrality of bḡd to its image under J. Test each coordinate with g times a conjugate integral scalar and use self-duality.
- 102–121. Apply the denominator hypothesis on w to each entry of g⁻¹d. Triviality of the linear character then forces d into gwL.
- 122–147. For the squared norm estimate set M=gL and N=gwL. Form the autocorrelation of the continuous phase and check additivity of its linear factor.
- 148–162. Split off constant phases. Orthogonality bounds the correlation on M by its volume times the indicator of N.
- 163–181. Compactness permits swapping the correlation integrals. Translation inside M gives the norm square, and integrating the majorant over all space gives the product of volumes.
- 182–199. Joint continuity yields strong measurability after integration in the lattice variable. A finite integral of norms therefore implies integrability.
- 200–218. For disintegration along Hermitian J and trace-trivial character, take the compact clopen class indicator as the continuous inversion test.
- 219–232. Translate the indicator integral by x₀ to recover the Gauss sum and evaluate the fiber indicator integral as the class mass. Apply inversion under integrability.
- 233–256. An infinite absolute integral gives the inequality immediately. Otherwise compactness ensures finite fiber mass, so inversion and the integral norm inequality give the bound.

## Lib/SiegelWeil/OneVector/SemilocalDensityBounds.lean | 1–237

- 1–31. Describes uniform bounds over a product of completions via ideals. With zeta at μ at most two and rank at least 2μ+1, the integral lattice mass on integral quadrics stays within zeta minus one of unity.
- 32–60. For any unit u, the measure-preserving skew splitting sends the square of the skew cut into u⁻¹R. Its squared measure is at most inverse modulus.
- 61–77. A valuation-pair idempotent selects ν on one component and one elsewhere. The resulting η divides one and ν over R, so is a unit in A.
- 78–94. Idempotence makes η−ν integral. Multiplying by the two integral quotients and reversing by addition proves ηc integral exactly when c and νc are.
- 95–116. Sort skew frequencies by denominator ideals for gḡb. Ideal zeta reduces the integral to a pointwise estimate weighted by index to μ and frequency set measure.
- 117–143. Take w as the inverse generator for ν=gḡb. The principal ideal wR controls Weyl differencing, and testing its generator bounds squared frequency measure by inverse modulus of g squared times index.
- 144–158. Square the weighted estimate and write rank as 2μ+1+k. Pair inverse modulus factors for w and bound the extra k powers by integrality.
- 159–174. Apply the absolute Gauss integral bound to the disintegrated mass and substitute the residue volume, obtaining the zeta times inverse modulus factor.
- 175–190. At integral level and frequency, the integral matrix and conjugation keep the quadratic expression integral. Self-duality makes the phase one throughout the volume-one lattice.
- 191–214. For integral t the frequency integral is absolutely convergent by the zeta bound. The Gauss sum equals one on the measurable integral skew subset.
- 215–237. Those frequencies contribute one. Inversion identifies the mass deviation with the complementary integral, so the two norms together are bounded by the full absolute integral.

## Lib/SiegelWeil/OneVector/StandardQuadrics.lean | 1–181

- 1–27. Introduces disintegration for the standard form from rank two and an s-finite kernel with uniform coordinate box bounds for rank at least 2μ+2.
- 28–54. For an equal-size basis matrix with Gram a hyperbolic plane plus Hermitian involution S, assume determinant modulus one for the target form. The block Gram squares to identity.
- 55–74. Reindex to a square matrix M. Its Gram square provides a left inverse and the determinant calculation gives fourth power one for the modulus of det M.
- 75–95. Combine volume preservation under reindexing and M. The block Gram supplies a left inverse of B, allowing transport of the quadric disintegration.
- 96–118. An element c of norm minus one and trace-one τ give a two-column hyperbolic basis by explicit multiplication. Extend by identity and reindex.
- 119–134. Specialize transported disintegration to the standard form and identity residual block, checking cardinality and determinant hypotheses.
- 135–156. Given trace triviality, zeta ≤ two and rank r+1 with r ≥ 2μ+1, map the parameter product measure through the flat chart followed by B to define a kernel.
- 157–181. Identify the kernel by composed pushforward. The box is the zero class modulo u⁻¹L. Apply the unimodular bound and cancel one inverse modulus factor to leave exponent r.

## Lib/SiegelWeil/OneVector/SiegelClassSum.lean | 1–890

- 1–28. Specializes Siegel–Weil to rank at least three, isolates one norm, and separates the finite Fourier density from archimedean factors. Norm-one representation counts connect consecutive masses.
- 29–56. Recalls mixed values and automorphism weights. The cited setting uses CM data and self-duality, with an explicit large-rank error for the mass ratio.
- 57–88. Construct a sheared hyperbolic splitting with first frame l+j⁻¹ak for real a, second k and empty complement. Check all Gram identities by block multiplication.
- 89–113. A vector with nonzero first coordinate determines a real parameter by isotropy. Its line is a shear, so a Lagrangian outside the range must be the k line.
- 114–137. For the opposite shear compute the modified k coordinate. Its first frame agrees with the standard one, identifying its source zero term with the standard zero slice.
- 138–160. Integrate opposite source slices, commuting theta with the integral and reindexing the singleton product. The translation law yields Ψ(x) times the quadratic character with coefficient β/2.
- 161–182. In rank at least three invoke the general Siegel–Weil formula for the standard splitting to obtain norm summability and the quotient integral identity.
- 183–206. Frame coordinates give injective slopes distinct from the k line. Bound evaluations by operator norms and reindex the sum after removing that line, whose contribution is the mixed value at zero.
- 207–228. Seek a bounded real window whose product with the finite self-adjoint codifferent meets every real-subfield orbit once. Take J to be the real subfield’s inverse different.
- 229–251. Use extension of the different and ideal generators to identify the intersection with J. Approximate the trace-one multiple of z by a rational element and add its conjugate to establish coverage.
- 252–267. Apply the product fundamental domain lemma in real embedding coordinates. The different norm and discriminant square give inverse fourth-root volume. Define realAdele from the two components.
- 268–284. States character orthogonality over the product domain for self-adjoint β after multiplying by the fourth root of the absolute discriminant.
- 285–308. Project self-adjoint adeles onto real and finite components. The diagonal map is injective with countable range, unique translates give the fundamental domain and its volume treats β zero.
- 309–333. Rational periodicity permits translation by t+star t of the integration domain. A nonzero integral would force ψ(βt)=1 for every t, hence β zero by duality.
- 334–357. Evaluate the standard form at a moved point to prove norm preservation. States unfolding over a countable translation domain with norm-summable linear functionals.
- 358–370. Unfold the absolute integral first and use operator bounds for finiteness. Then unfold the complex integral and commute each functional through integration.
- 371–397. For nonzero self-adjoint α and rank ≥ three, states integrability of the Fourier integral, summability and rational invariance of selected vectors, and their quotient mean.
- 398–421. Choose the domain and twist f by a radical element with inverse scalar phase. The mixed value picks up exactly the character of z times the norm difference divided by two.
- 422–446. Rational phases identify translated integrands with sheared zero terms. Compact closure gives integrability on the domain, the zero shear gives measurability and unfolding yields the full integral.
- 447–467. Average twists with the discriminant factor. Norm preservation and orthogonality select precisely vectors of norm α, whose sum equals the theta value by reindexing columns.
- 468–487. Nonzero α kills the origin. Rational theta invariance and one-vector Siegel–Weil give the mean. Define finite norm density using weighted volume and self-adjoint frequencies.
- 488–511. Realizable Gaussian times finite functions form a submodule obtained by pulling back the mixed-value range. Schwartz–Bruhat generation reduces existence to coset indicators.
- 512–534. Choose a scaling unit normalizing the infinite Gaussian and the finite box. An adapted splitting evaluates the transformed vacuum up to a nonzero scalar, removed after translation.
- 535–545. Expand the squared vacuum norm and split on integral-box membership to recover the Gaussian times coset indicator.
- 546–567. Laplace integration gives the Fourier transform of the normalized positive-part power times exponential for k ≥ one. Its nonzero value at zero implies integrability of the density.
- 568–594. Dominate the transform by the integrable inverse quadratic and invert at x ≥ zero. The complex Gaussian integral then supplies πⁿ times the degree n−1 density for n ≥ two.
- 595–611. States separation of the twisted adelic Gaussian into one character and Gaussian power per infinite place times the finite weighted character integral.
- 612–632. Merge finite products of Gaussian integrals, absorb the finite density and rearrange vectors of pairs by a measure-preserving equivalence. Compare the complex exponents placewise.
- 633–651. Rational left invariance descends to finite points and the level lies in the right stabilizer. Class integration converts the class sum into quotient integral times level index.
- 652–680. States summability and the weighted class formula for rank ≥ three, a nonnegative compactly supported locally constant level-invariant test and totally positive self-adjoint α.
- 681–704. Promote the finite function to Schwartz–Bruhat data, realize its Gaussian extension and apply the Fourier coefficient theorem with the separated product. Positivity ensures α is nonzero.
- 705–719. On norm α the Gaussian is a fixed nonzero scalar by adelic isometry. Projecting to finite coordinates and cancelling it transfers summability to the desired weights.
- 720–733. Laplace evaluation gives each infinite integral. Separate frequencies and cancel the common exponential from the quotient mean, retaining π powers, factorials and embedded α powers.
- 734–752. Transfer rational invariance by coercion and cancellation, and use inverse level invariance on the right. Rewrite both class sums as quotient integrals to conclude.
- 753–779. For j ≥ two choose the standard lattice indicator in rank j+1. Compact openness and integral GL invariance allow the formula at norm one.
- 780–802. Express vector counts as indicator sums to identify the lower mass. The constant class sum gives the higher mass. Introduces a density error estimate under explicit rank and degree bounds.
- 803–820. Rewrite the density with restricted volume. A nonzero normalized density implies integrability, while zeta at 2u+5 controls the absolute Gauss integral.
- 821–846. The trace-one adele makes the phase trivial over the codifferent on lattice vectors. Split off their exact volume contribution and divide the complementary bound by the positive volume.
- 847–869. With j ≥ 4u+12 and 8f ≤ 2ᵘ, normalize density by lattice volume. The mass identity and positivity exclude zero, enabling the deviation estimate.
- 870–890. Expand logarithms of norms and the volume formula to reduce the error to minus log ‖x‖. The half-radius complex logarithm estimate gives the stated 2/2ᵘ bound.

## Lib/SiegelWeil/SingularForms/CentreCoefficients.lean | 1–841

- 1–28. Introduces central coefficients and partial means along opposite line shifts. For invertible frequency a proportionality between shifted means propagates to coefficients and opposite means.
- 29–53. Describes the shear-invariance criterion for radical invariance, recalling pointed Hermitian spaces, central matrices, tame characters and nested splittings.
- 54–77. Automorphic functions here require continuity and rational left invariance. Pullback along radical centre translates gives a continuous rationally periodic function.
- 78–98. Periodic integrands are integrable on the quotient. Linearity gives the coefficient of a right translate minus a multiple and hence additivity.
- 99–117. Lift joint continuity through the quotient using periodicity, then integrate continuously over the compact quotient to obtain coefficient continuity.
- 118–143. Translation of the mean gives inverse central character covariance. For a rational frame action by c, construct the surjective rationality-preserving substitution M ↦ cMcᴴ.
- 144–163. Move the rational action across the centre, absorb it by invariance and cycle the trace. The frequency becomes cᴴTc and is unchanged for the frame stabilizer.
- 164–188. Define components at tame ramification by finite projection and evaluation. The corresponding homomorphism from the finite unitary group takes values in local GL.
- 189–215. An equivariant lift requires Schwartz–Bruhat data on left-invertible matrices, automorphic images, stability and determinant-character covariance under supported translations, and level invariance off ramification.
- 216–239. Representability asks for a signed Gram realization at every infinite place. Entrywise evaluation commutes with the standard adelic Gram product by expanding matrix entries.
- 240–259. Sets up successive splittings A of one line and B of a p-frame in its complement, with composite frame ordered by those two pieces.
- 260–284. Opposite splitting swaps frame coordinates and leaves the complement unchanged. Conjugate transposition of the composite frame yields stacked coordinate rows through A’s projection.
- 285–303. Introduces the two shifts of dual isotropic vectors along the embedded B frame. Passing to the opposite splitting exchanges their roles.
- 304–329. Define the subgroup fixing e times the frame, checking products and inverses. Frame actions multiply and an identity action fixes every scaled frame.
- 330–352. Define n₊ by an off-diagonal central block for the opposite composite splitting. It sends addition to multiplication, preserves rationality and depends continuously on the row.
- 353–375. Compute the triangular action on the composite frame by columns. Average D’s coefficient over n₋ modulo rational rows and evaluate this partial mean after n₊.
- 376–400. Zero shift recovers the partial mean, whose nonvanishing forces a nonzero coefficient somewhere. The embedded-frame hypothesis factors D’s projection and shows n₊ fixes its frame.
- 401–426. Expand the square-zero corrections to exchange shifts with central factor z(−aᴴb). Its character gives the phase relating coefficients in the two orders.
- 427–450. Rational shifts fix the coefficient and give periodicity. Joint continuity descends to the compact row quotient, giving a continuous partial mean.
- 451–468. Additivity follows by integrability on that quotient. Translation invariance of the mean makes all negative shifts act trivially.
- 469–485. Frame fixation makes negative shifts commute with D’s centre, so the mean has the same central character. Positive shifts translate its row argument.
- 486–500. For the opposite mean move the positive shift left by the commutator, where it acts trivially. The remaining factor is the negative trace character.
- 501–520. Move a rational positive shift past the negative shift and remove it by rational invariance. The translated mean equals a Fourier coefficient at −Ta₀ᴴ.
- 521–538. For det T nonzero every rational frequency is of that form. Apply Fourier uniqueness to the periodic difference of coefficients at g′ and g scaled by c.
- 539–549. Split the difference integral using periodic integrability. Replacing both means by their rational shift values makes the difference vanish by proportionality.
- 550–566. Exchange the shifts using the common point-independent character. The resulting proportionality holds pointwise and survives averaging for the opposite mean.
- 567–590. Set the scalar to zero to transfer vanishing to the coefficient and opposite mean. Introduces the strong approximation argument for radical invariance.
- 591–616. Shear invariance fixes the partial mean at g under matrices of the prescribed shape with row annihilating u. The bordered coefficient uses composite frequency 0 ⊕ T.
- 617–633. Expand the composite centre in four blocks. It factors into D’s central element, the negative shift by b−cᴴ and A’s central element.
- 634–656. Express the bordered coefficient as a periodic matrix mean. The character reads only the lower-right block and the group argument factors by the preceding identity.
- 657–676. Define continuous additive maps replacing the two diagonal blocks and projecting onto the off-diagonal difference. Block replacements preserve rational matrices.
- 677–698. Insert a second mean using surjectivity, producing D’s coefficient first. The off-diagonal projection gives the partial mean and the remaining diagonal mean averages over A’s centre.
- 699–723. A’s centre fixes D’s frame. For a nonempty finite-place set, continuity and additive strong approximation reduce central invariance to rational plus locally supported parameters.
- 724–743. Rational central elements commute with negative shifts and preserve the coefficient. The remaining supported central element has the required shear shape.
- 744–768. The central average now equals its constant partial mean. For radical invariance of the bordered coefficient, assume shear invariance at every central translate.
- 769–791. Approximate the radical column by a moved rational column plus a supported one. The rational frame action preserves the bordered frequency and the central pairing is trivial.
- 792–806. Express the supported radical element as a shear and commute it through central translations. The assumed invariance applies inside the mean.
- 807–817. Correct the central parameter for the cross term, convert the correction to a central group element and combine the three invariances.
- 818–841. If g and its radical translate both fix the scaled frame, identify their partial means with bordered coefficients. Central translates stay in the stabilizer, so radical invariance applies.

## Lib/Adelic/Adeles/SemilocalProducts.lean | 1–437

- 1–29. Introduces projection and zero extension for products of finite completions, comparing Haar measure, ideal zeta and generalized index with adelic data.
- 30–58. States approximation of an adele by a principal one with integral finite error and archimedean error bounded by (2f)² times each embedded norm of a nonzero different element.
- 59–77. First match finite components modulo integral adeles. Apply the rank-one lattice covering estimate after dividing by d, add twice an integer, then use minimum ≥ one and coordinate bounds.
- 78–100. Describes projection as evaluation on the finite set P, with zero extension as a section whose reverse composite multiplies by the characteristic idempotent.
- 101–122. Define the nonunital ring map by restricted-product inclusion and check multiplication, zero and addition componentwise according to membership in P.
- 123–148. Continuity follows through the principal-filter product and coordinate evaluations. Compute both composites by splitting on the place.
- 149–175. Introduces integral adeles outside S by intersecting inverse images of local integer rings, the rational projection and the corresponding S-integers.
- 176–199. Characterize integrality outside S by valuations. Containment of integral adeles gives openness. Zero extension belongs to this subring and is linear over projected scalars.
- 200–227. Separate local and outside integrality. Zero extension proves surjectivity on integer rings and subtracting the supported part tests integrality off S. Units embed openly.
- 228–252. Pull ideals back under the surjective projection of integers. Injectivity and preservation of quotient index compare the two nonnegative zeta sums.
- 253–278. Zero extension supplies translation-stable lifts for the restricted Haar pushforward. Compare the unit-volume local integers with their integral adelic preimage. Compact openness also gives finite denominator index.
- 279–305. For a positive threshold choose a rescaling in a norm shell. The square-root superlevel set scales into local integers, bounding its volume by ‖a‖/(1+t²).
- 306–323. Layer cake and the integrable inverse quadratic show the square-root term is integrable. Adding the constant leaves local integrability.
- 324–347. For units evaluate the volume of the inversely scaled product of local integer rings coordinatewise. A nonunit has a zero coordinate, giving zero on both sides.
- 348–375. For nonzero S-integers omit finite factors at most one from the product formula. Invert and use the totally complex norm square to bound the square root of generalized index.
- 376–399. Conjugation-stable S permits componentwise conjugation from the opposite place. Lift through surjective evaluation to verify involutivity and compatibility with adelic star.
- 400–413. The characteristic idempotent is star-fixed, giving conjugation compatibility of zero extension. Coordinate continuity gives continuous star.
- 414–437. Under the primitive 5040th-root assumption project adelic witnesses for star stability, skew unit, trace one and norm minus one to complete IsAdelic.

## Lib/Adelic/TraceFormula/Stretch.lean | 1–111

- 1–25. A nonzero pairing of short lattice vectors under a rational unitary element forces a lower bound on the product of conjugated archimedean norms when finite components remain compact.
- 26–43. Moving the basis conjugates the rational action by x. Expand both coordinate maps and cancel x against its inverse.
- 44–59. Project the adelic identity to each infinite place, identify the Euclidean matrix action and use its L² operator norm.
- 60–89. Compactness supplies a common denominator c. Use the supremum of the infinite norms for the lattice bound, making c times the nonzero pairing integral.
- 90–111. Cauchy–Schwarz and the shortness hypothesis bound each embedding by cδ times the local operator norm. Multiply and apply the nonzero algebraic integer lower bound.

## Lib/General/LinearAlgebra/PartnerAlgebra.lean | 1–372

- 1–26. Sets up two complementary blocks from an invertible matrix and its inverse. Partners have prescribed supports and values related by a determinant character.
- 27–51. Recalls integral primitivity and the valuation-pair condition. A local homomorphism detects matrix invertibility by reflecting units of determinants.
- 52–70. Extract the last rows of k⁻¹ and first columns of k as submatrices for the chosen index splitting.
- 71–91. AreMatched imposes both support conditions using integral GL and equality up to χ(det k). Define the corresponding first inverse rows.
- 92–111. First inverse rows invert first columns on the left. Inverse transpose and interchange of blocks supply a left inverse for the transposed last rows.
- 112–136. For primitive y recover x by an integral left inverse of y and compose left inverses in the reverse implication. Square units are primitive precisely in integral GL, whose first columns are primitive.
- 137–153. Inverse transpose preserves integral GL and exchanges the two support descriptions. Last inverse rows annihilate first columns.
- 154–172. Complete the inverse rows above by s and multiply by k. Reindexing yields an upper triangular block matrix, reducing the determinant to that of s times the first columns.
- 173–185. Decompose kk⁻¹ into complementary block products. Any y killed by the last inverse rows is recovered from the first columns with coefficients given by the first inverse rows.
- 186–200. Multiply k by the reindexed diagonal blocks g and f⁻¹. This changes columns on the right and inverse rows on the left with det j det f = det k det g.
- 201–222. Apply this construction to each block separately, including inverse changes, to prove stability of both admissible support sets.
- 223–241. In a valuation pair Hermite reduction isolates a primitive square factor. It lies in integral GL and can be absorbed into the chosen basis, proving completion of primitive columns.
- 242–262. A lifted function evaluates after reduction on integral matrices. Nonvanishing forces integral entries, giving a preimage with nonzero reduced value.
- 263–283. For a surjective local homomorphism retain prescribed first columns and lift all remaining entries by a right inverse. Reduction reflects invertibility of the completion.
- 284–309. With characters agreeing on integral units, lift support witnesses for matched functions by column completion, transposing for the inverse rows.
- 310–326. Map an integral GL matrix to both ambient and residue rings. Determinant compatibility and the reduced partner identity give the lifted equality.
- 327–346. For left multiplication change inverse rows while keeping columns fixed. Matching and the determinant relation yield the covariance law, with both values zero outside support.
- 347–372. For right multiplication keep inverse rows fixed and cancel the nonzero character on the original determinant. Stability again handles matrices outside the prescribed column set.

## Lib/General/Topology.lean | 1–178

- 1–25. Introduces the compact tube lemma and generation modulo an ℓ-adic character kernel. Defines openness for a subgroup by openness of its carrier.
- 26–54. Compactness makes a pointwise neighborhood condition uniform. Quotient equality reduces to divisibility, and comparing totient with the order of five gives index two modulo 2^(k+2).
- 55–81. Odd-prime unit reductions are cyclic. At two square the character to land in the powers of five, with congruence modulo four excluding minus one in the original image.
- 82–102. For compact Γ choose lifts of generators at all finite reductions. A cluster point is the proposed generator against open subgroups containing the kernel.
- 103–123. Closedness of the character map traps fibers near one inside the subgroup. A sufficiently deep reduction has kernel inside it and a lifted generator there, giving every element.
- 124–146. Define generation using closed subgroups and check inversion. In a compact group the closed kernel times the closure of powers is closed, hence all of Γ.
- 147–162. Divisibility by κ(γ)^a−1 cuts out the kernel after reduction modulo the generated ideal. Closedness and containment of γ and the original kernel force the whole group.
- 163–178. For a profinite group write a closed subgroup as the intersection of its open overgroups. Apply the compact generator result to each.

## Lib/LocalGL/SphericalChainLemma.lean | 1–627

- 1–27. Introduces q-chains of spherical Hecke roots and cancellation of lower roots when pairing against pro-Iwahori fixed vectors. Recalls the polynomial normalization and partial Hecke sums.
- 28–51. The direct proof uses two hyperplane counts and reciprocal conjugate symmetry. HasRootChain factors the rescaled polynomial into prescribed linear terms and a divisor of e.
- 52–77. Horner induction transfers adjointness to conjugated polynomials on a stable set. Inverse-transpose duality at block zero recovers x from the top partial sum by diagonal translation.
- 78–93. For N nonzero the block-one top sum likewise recovers x using an inverse uniformizer except in position zero. Apply duality with complementary degree zero.
- 94–119. State the dual compact-mean recursion and express complementary partial sums for blocks zero and one via two diagonal matrices whose quotient singles out the first coordinate.
- 120–139. The compact mean after diagonal translation is admissible for the dual hyperplane count. Row restrictions yield the valuations needed to conjugate inverse transpose into pro-Iwahori.
- 140–155. Apply the count at coordinate zero and substitute both dual recursions. The block-one partial sum already lies at pro-Iwahori level and is unchanged by averaging.
- 156–180. Compare both top translations of x to transfer the top sum between blocks via the inverse single-coordinate diagonal. Vanishing of the block-zero top sum forces x zero.
- 181–204. Package the compact-mean recurrence, endpoint relation and nonvanishing implication together as the dual count.
- 205–220. Given annihilation by P and by cofactors for consecutive nonzero roots, induct on the length of the cancellable chain. The base case retains P.
- 221–235. The shorter induction makes R(U)y an eigenvector of eigenvalue qᵏ/d. Consecutive-root cancellation kills it by Q, which evaluates nontrivially there because q exceeds one.
- 236–256. Horner induction and the adjoint recurrence keep all required vectors in the annihilated span. Adjointness gives self-orthogonality of the conjugate evaluation, so positivity forces zero.
- 257–285. Check the Hecke polynomial successor relation coefficientwise. Induct on m using the U recurrence to obtain the signed q-binomial-exponent multiple of T m.
- 286–309. Introduces a divided difference D with an adjoint formula involving evaluation at qc. Induction starts at zero and updates D to cD plus the current polynomial.
- 310–320. Expand the successor polynomial and apply the prior divided difference identity. Separate the endpoint m=n from the interior recurrence when evaluating the adjoint.
- 321–336. States a norm bound from the eigenvector and two pairing identities. Positivity and nonzero a exclude z zero and give positive diagonal pairings.
- 337–350. Pair the adjoint formula with z and eliminate B x z. The squared-norm gap becomes a quotient with positive denominator and nonnegative numerator.
- 351–375. The abstract chain lemma assumes mutual adjoints, positive pairing, both recursions and endpoint data. It gives the terminal root bound and conjugate cofactor annihilation.
- 376–399. The endpoint forces T(n+1)=0, so P(U)x vanishes. Choose divided differences and obtain the U eigenvalue and adjoint formulas for the resulting z(c).
- 400–413. Pair with U′x, using UU′x=q^(2n)x, to compute B x z. When qc is not a root the preceding gap estimate applies.
- 414–434. For consecutive roots z is an adjoint eigenvector orthogonal to x and all its polynomial translates, hence zero. Cancel the chain, commute with truncated polynomials and transfer to the adjoint.
- 435–457. Specialize to a nonzero spherical eigenvector in a smooth unitary representation. The scaled chain and divisibility allow an orthogonality test retaining the top linear factor.
- 458–476. Define u(g) by sandwiching a diagonal action between compact means with factor qⁿ. Partial sums are fixed by averaging, inverse parameters give adjoints and the hyperplane count gives the forward recurrence.
- 477–495. Dual counting gives a nonzero last eigenvalue, the inverse recurrence and both endpoints. Apply the abstract chain lemma to block-one partial sums.
- 496–519. Undo the polynomial scaling and identify the coset operator on fixed vectors. Factor off the extra divisor multiplier and use conjugate cofactor annihilation through adjointness.
- 520–541. Extract the terminal inequality with a uniformizer. The norm-chain theorem assumes ‖c‖²qᵏ=qᴺ and seeks all roots cqⁱ for i<k.
- 542–558. The adjoint double coset and complementary-degree Hecke identity relate conjugated eigenvalues to opposite coefficients times the central translate pairing.
- 559–585. Reverse the polynomial sum and match complementary degrees by a binomial exponent identity and sign cancellation. Positive B x x yields reciprocal conjugate root symmetry.
- 586–613. Strong induction reflects the upper half of the chain. A missing lower successor would make its predecessor terminal, contradicting the exponent comparison from the norm hypothesis.
- 614–627. Extract the pro-Iwahori orthogonality conclusion for a rescaled chain and any allowed multiple of its remaining factor.

## New/Reduction/Lattices/Colength.lean | 1–264

- 1–27. Introduces determinant divisibility as a colength bound without inclusion, its behavior under maps and composition, and comparison to lengths over a DVR.
- 28–44. For every finite family in M require a square combination matrix landing in N with determinant dividing z. Inclusion uses identity, and divisibility enlarges the bound.
- 45–68. Compose witness matrices and interchange finite sums for transitivity. Pull back a witness when f maps M′ into M and detects N′ membership there.
- 69–86. Push forward by writing each target vector as f(x) plus a vector in N′. Both terms of each resulting combination land in N′.
- 87–105. If f preserves M, it preserves aM. Push forward the second bound and chain to control f(N)+aM. Define bounded surjectivity modulo pⁿ with exponent l ≤ c.
- 106–124. Induct on a list of endomorphisms, composing the head with the tail product. Module preservation composes and powers multiply, adding their exponent bounds.
- 125–152. Over a valuation domain choose a family entry whose functional value divides every other. A single updated column clears those values and scales the pivot by a, giving determinant a.
- 153–174. Smith form reduces an image bound to divisibility conditions on transformed coordinates. Finite-set induction accumulates one diagonal factor per coordinate.
- 175–193. Solve all coordinate conditions and undo the right basis change to reach the image. The diagonal product divides z. A scalar identity matrix gives the free-module power bound.
- 194–209. Push the free-module bound through the linear combination map for s, yielding exponent |s| for N plus the span modulo N plus zV.
- 210–233. For finitely generated M over a DVR apply the witness to generators, then Smith reduction. Each transformed generator modulo N is killed by its corresponding diagonal factor.
- 234–250. Map the product of cyclic quotients into V/N. The inverse basis change recovers every generator, so the relative length is bounded by the valuation of the diagonal product and hence of z.
- 251–264. Apply this to the witnessed p-power for bounded surjectivity. The relative length is at most l times the length of O/(p) with l ≤ c.

## Lib/General/Algebra/ResidueSums.lean | 1–113

- 1–25. Introduces real simple-pole residue sums and derivative signs for the monic nodal polynomial via Lagrange interpolation.
- 26–54. At each node the derivative is the product of other differences. For distinct nodes and monic lower-degree F, residues sum to the degree |ι|−1 coefficient, one precisely in that degree.
- 55–71. Barycentric interpolation at a non-node c and cancellation of the nonzero nodal value give the sum with extra denominator xᵢ−c as −F(c)/p(c).
- 72–93. Split the erased product into indices above and below i. For descending roots reverse the i negative differences to prove the derivative has sign (−1)ⁱ.
- 94–113. Ascending roots instead give M−1−i negative factors. Negate the upper-index product and apply strict monotonicity.

## Lib/General/LinearAlgebra/MatricesNearIdentity.lean | 1–405

- 1–26. Introduces Jacobi’s formula at identity, Frobenius estimates, logarithms of nearby sign-unitary matrices and accretivity inside the open unit ball about identity.
- 27–45. Differentiate the determinant as a continuous multilinear map of rows. Each replaced identity row contributes its diagonal entry by Cramer’s formula, summing to trace.
- 46–69. Sets Hilbert–Schmidt notation and integer diagonal matrices. Squaring the Frobenius norm gives the sum of squared entry norms.
- 70–96. View the product trace as an entrywise inner product with the adjoint for Cauchy–Schwarz. The Gram trace equals squared norm, proving invariance under unitary left factors.
- 97–122. Norm below one gives invertibility of 1+X. For norm at most half, the inverse deviation V satisfies V=−X−VX and hence ‖V‖ ≤ 2‖X‖.
- 123–151. Define the logarithm by integrating the inverse times X along the straight path. Nonvanishing determinant gives continuity and the fundamental theorem differentiates the partial integral.
- 152–180. Commutation passes through inverse powers and continuous interval integrals. The trace functional after multiplication by D commutes with the logarithm integral.
- 181–207. Split the exponential curve at s and apply Jacobi’s formula at identity. Multiplying its determinant by the opposite scalar exponential gives zero derivative and proves det exp = exp trace.
- 208–229. For a commuting path factor exp(−L(t)) around s and differentiate at zero. Commuting X past its resolvent gives the cancellation for the logarithm integrand.
- 230–247. Partial integrals commute with every matrix commuting with X, hence with one another. Apply the commuting-path exponential derivative.
- 248–266. The derivative of exp(−L(t))(1+tX) vanishes by cancellation. Compare endpoints and inverses to recover exp(logOneAdd X) and then the determinant.
- 267–293. Form preservation gives XᴴJ(1+X)=−JX. Relate the line matrices at s and 1−s and cancel inverses to obtain the reflected adjoint integrand.
- 294–321. Integrate the reflection identity for sign-unitary g within half of identity. Real-linear adjoint and multiplication commute with integration, giving the Lie algebra equation.
- 322–346. Compare exponential series tails with the real series for norm ≤ one. Bound the logarithm integrand using inverse deviation for norm ≤ half, obtaining twice the input norm in both estimates.
- 347–373. Average identity with the unitary reflection 2P−1 to prove projection contraction. Coordinate projections are star projections and entry masking decreases the Frobenius norm termwise.
- 374–405. If a nonpositive real spectral value existed, its resolvent expression would factor as a nonzero scalar times 1−W with ‖W‖<1. Positive spectrum of X+Xᴴ proves accretivity.

## New/Appendix/DiscreteSeries/SteepParameters.lean | 1–128

- 1–30. Frames Laplace localization for a group mapping into two sign-unitary groups. The intended phase is the difference of traces weighted by the lowest K-types.
- 31–56. Use the positive absolute value z of an invertible matrix a. Its square is aᴴa and invertible, so az⁻¹ is unitary and gives a polar decomposition.
- 57–84. Define the weighted trace difference. Steepness requires positive signs and zero weights on X, then alternating signs beginning positive and strictly decreasing weights in [−3B,−B].
- 85–109. The integrand multiplies the first coefficient, conjugate second and exp(−φ). Laplace data require the phase on the deviations to be additive and imaginary and the two unweighted traces equal.
- 110–128. The second weights are nonnegative and bounded by 3B where an opposite sign exists. Their designated positive coordinates have weight zero and every diagonal U(X) element must lift.

## New/Appendix/DiscreteSeries/MinorSecondOrder.lean | 1–585

- 1–25. Plans a dimension-independent second-order expansion of a projected minor for three exponentials. A cubic estimate and Schwarz’s lemma on scaled crossing blocks yield a commutator-sensitive remainder.
- 26–54. For ‖A‖ ≤ half factor A out of the exponential tail after degree two. Use factorial and norm-power estimates to dominate the remaining terms by a geometric series.
- 55–79. Sum the tail with norm bound ‖A‖² and identify it by series uniqueness. For V=(1+sM)⁻¹ expand VM using the inverse identity.
- 80–98. The bound on V−1 yields ‖VM‖ ≤ 2‖M‖. Trace Cauchy–Schwarz gives a cubic error and the trace integral computes the matrix logarithm trace.
- 99–123. Integrate the affine approximation explicitly and bound the error uniformly. IsExpansion records first-order norm, second-order deviation and cubic remainder measured only after projected trace.
- 124–153. At radius ≤ one third the deviation has total norm ≤ 4ρ/3. For an exponential use the factored tail and projection contraction to verify the three expansion bounds.
- 154–180. Multiply two expansions, adding linear terms and adding the ordered cross product to the quadratic term. Bound mixed errors by trace and product inequalities at the summed radius.
- 181–201. Expand the determinant through trace logarithm of QY. Separate the logarithm remainder, the projected trace remainder and the discrepancy between quadratic traces.
- 202–228. Bound those terms together by 8ρ³. Define crossing trace using 1−Q and sum over ordered pairs with diagonal terms halved.
- 229–251. Define the exponential minor, its linear and quadratic trace terms, and the principal logarithm after their removal. State the 216ρ³ bound for radius ≤ one tenth.
- 252–272. Multiply three expansions at total radius 3ρ. Cyclicity combines paired mixed traces in the square, leaving exactly the crossing trace expression.
- 273–300. The normalized minor equals exp r, so exponentiating its principal logarithm recovers it. The cubic estimate bounds |Im r| below π, identifying the principal remainder with r.
- 301–328. The small exponential lies within one of unity and hence in the slit plane. For commuting idempotent Q, semiconjugation on range and kernel gives the projected exponential identity.
- 329–349. If all three matrices commute with Q, the projected product factors. Determinants reduce to exponential traces and all crossing terms vanish, so the remainder is zero.
- 350–377. Conjugation by an involution commuting with Q respects products and exponentials. Determinant invariance and cyclic traces, including both crossing factors, preserve the remainder.
- 378–402. Scale only the off-diagonal blocks relative to Q. At one recover A and at zero retain the two diagonal blocks commuting with Q.
- 403–427. Conjugation by 2Q−1 subtracts twice the crossing part from A and negates the crossing part. This realizes reversal of the scale parameter.
- 428–452. For an orthogonal projection the reflection is unitary and converts the commutator to the crossing part. Averaging with the reflected matrix proves contraction after removing crossings.
- 453–479. If ‖τ‖ζ ≤ δ, the scaled norm is at most 2δ. The Leibniz formula and analytic matrix exponential give entire dependence of the minor on τ.
- 480–505. The quadratic trace expression is entire too. For an even holomorphic function vanishing at zero, the derivative vanishes there and Schwarz’s lemma yields quadratic decay.
- 506–530. Reflection invariance gives evenness. For 0<ζ<δ≤1/20 consider the scaled remainder inside the disk of radius δ/ζ.
- 531–550. Scaled norms stay within 2δ, giving slit-plane holomorphy and uniform cubic control. Commutation at zero and evenness give the Schwarz improvement at τ=1.
- 551–565. Take the principal remainder in the exponential formula for the minor. The target is a dimension-independent bound of 10⁴δζ².
- 566–585. If ζ ≥ δ use the cubic bound. At zero commutator bound all matrices commute, and in the remaining regime the improved estimate simplifies to 1728δζ².

## New/Appendix/DiscreteSeries/OneMinor.lean | 1–628

- 1–31. Describes unitary minor decay and the projected expansion for an ordered cut of a conjugated reduced exponential. Triangular factors preserve the small-argument Flensted-Jensen coefficient.
- 32–58. Apply x ≤ exp(x−1) to the nonnegative eigenvalues of YᴴY. Their product is the determinant norm squared and their shifted sum is the real Gram deviation trace.
- 59–74. Express a principal minor by the coordinate projection P. For unitary k expand the Gram matrix of (1−P)kP using self-adjoint idempotence.
- 75–98. Expand the Gram matrix of the commutator and cycle traces. Its squared norm equals twice the squared norm of the one crossing block.
- 99–127. Complete the compression PkP by identity on the complement. The Gram deviation is minus the crossing Gram, giving squared minor decay exp(−‖[P,k]‖²/2).
- 128–155. Strict lower triangularity persists for every positive power by splitting the intermediate index order. Evaluating the exponential series entrywise leaves identity on the complementary positions.
- 156–178. Apply this to negative equal-sign lower masks. Commutation with the sign matrix survives exponentiation, and the nonzero determinant gives the required Borel membership.
- 179–201. All diagonal characters of these unipotents are one. Define reducedExp by sandwiching exp Z between opposite masked exponentials, whose zero traces leave determinant exp(tr Z).
- 202–224. Bound a product’s deviation by the two individual bounds and their product. State coefficient invariance under reduction for a gapped parameter and ‖Z‖ ≤ 1/20.
- 225–250. Each factor is within one tenth of identity and the product within half, ensuring accretivity. Apply triangular covariance with block membership and trivial diagonal characters.
- 251–270. Bound an entry by the Frobenius norm. The coordinate commutator retains crossing entry norms and commutes with any entry mask.
- 271–292. Factor the unitary conjugation displacement through the adjoint commutator to identify its norm. Changing P to Q increases commutator norm by at most 2δ‖Q−P‖.
- 293–310. Write the displacement as minus the commutator times kᴴ. Each diagonal summand has modulus a squared commutator entry, bounding the absolute diagonal sum.
- 311–332. With injective order, opposite masks remove all equal-sign off-diagonal entries of Z. The conjugated projection stays block diagonal, so off-diagonal trace terms vanish.
- 333–354. Reduce the linear trace change to diagonal differences and apply the absolute diagonal sum bound to get δ‖[P,k]‖². Adjoint symmetry gives right projection contraction.
- 355–379. Write PA(1−P) as a projected commutator. Expand its change when P moves to Q and use both projection contractions to bound it by 2δ‖Q−P‖.
- 380–398. Factor the crossing trace through complementary crossing blocks. The complementary commutator changes sign, giving the same norm bound and displacement estimate.
- 399–419. Telescope the two block factors under the trace. Cauchy–Schwarz bounds the change by 4δ‖Q−P‖ζ. State the corresponding three-matrix estimate.
- 420–437. Sum three half-weight diagonal and three full mixed changes. Their total multiplier 9/2 gives constant 18.
- 438–457. Expand the coordinate crossing trace over inside-outside pairs. Masking equal-sign triangular entries contracts the coordinate commutator.
- 458–472. Read the signed Lie algebra equation entrywise. Equal signs give negative conjugate symmetry, opposite signs give conjugate symmetry.
- 473–489. Both cases give equal norms upon transposition, so swapping summation indices identifies the commutator square with twice the one-direction crossing sum.
- 490–517. For an ordered cut classify crossing terms into equal-sign and opposite-sign squared masses. Build a common entrywise evaluation rule for the six trace terms.
- 518–543. Mask self-pairings vanish. The Z self-pairing is opposite minus equal mass and the three mixed terms give equal mass with signs +,+,−. Combining leaves a quarter commutator square.
- 544–563. Move the unitary conjugation from the matrix to the projection by determinant cyclicity. Bound the combined error polynomial by 10⁵δ(x²+κ²) when ζ ≤ x+κ.
- 564–590. State the reduced minor expansion for a Lie algebra element within δ ≤ 1/20 and block diagonal unitary k. Take Q=kPkᴴ and ζ=x+2δκ from the two commutator norms.
- 591–610. Mask contractions and projection displacement control all Q commutators by ζ. Apply the three-exponential determinant estimate with remainder 10⁴δζ².
- 611–628. Replace linear and crossing traces at Q by tr(PZ) and x²/4, adding both displacement errors to the remainder. The scalar inequality yields the final bound.

## New/Appendix/DiscreteSeries/GaussianShape.lean | 1–392

- 1–30. The Flensted-Jensen quotient is expected near identity to yield a lowest-weight phase times a Gaussian in log g. Principal minors correspond to integer weight thresholds.
- 31–60. The compact group lies in the operator unit ball. Apply the large-gap ball measure estimate and identify coefficients on K to bound the inverse squared K-type norm.
- 61–84. With T dominating one, n² and n² log(n+L+1), take logarithms and use crude numerical bounds to obtain the lower bound exp(−5000T).
- 85–109. Define the nonnegative gap-weighted entry norm square Q. Count the integer thresholds separating each pair to identify Q with the sum of projection commutator squares.
- 110–126. Counting thresholds containing each index gives the weighted trace minus the lower endpoint times trace. Compact group elements are ordinary unitaries.
- 127–143. Over the symmetric range bounded by the sum of absolute weights, determinant powers have modulus one. Multiply single-minor estimates for decay exp(−Q/2) of squared modulus.
- 144–169. For weights ordered opposite to an injective parameter, every threshold satisfies the required cut condition. Apply the reduced minor expansion at each and compute the conjugated determinant.
- 170–186. Sum the chosen remainders, traces and squared commutators. The determinant exponent cancels the lower endpoint contribution, giving the weighted exponential and its error.
- 187–199. The compact root correction has entries bounded by n. Diagonal entry estimates bound the difference of the two weighted traces by n²‖Z‖.
- 200–220. For k in K the Frobenius square equals n. Each weight gap grows by at most 2n on replacing lowest weight by negative shifted parameter, costing at most 2n² overall.
- 221–244. Gap ordering makes the negative shifted parameter satisfy the reverse-order condition. Choose the denominator error as the trace correction minus the previous remainder.
- 245–261. Negate the shifted trace and write the gap norm as 4q. Combine both weight comparisons into a bound of 5·10⁵δ(q+Qμ(k)+n²).
- 262–287. For invertible y and an exponential denominator, identify the phase-normalized pointwise deviation as a squared weight factor times exp(−q)(exp r−1). Compact continuity supplies integrability.
- 288–300. Integrate the two terms separately and divide by the positive K-type norm square to obtain the normalized error identity.
- 301–326. Split at q+Q+N=50000T. With δT ≤ 10⁻¹² the small case gives a tenth relative error, while Gaussian suppression in the large case leaves exp(−5100T).
- 327–349. Under large gap, parameter and scale bounds, log g lies in the signed Lie algebra with norm ≤ 2δ. Choose ϱ=exp(−q) in [0,1] for its weighted quarter-square q.
- 350–367. Accretivity and unipotent invariance express the coefficient through the reduced exponential. Choose the denominator errors and rewrite the phase-normalized deviation as their weighted mean.
- 368–392. Apply the pointwise estimate and integrate over probability Haar. The K-type norm lower bound absorbs exp(−5000T), leaving error at most ϱ/10+exp(−100T).

## New/Appendix/DiscreteSeries/Localization.lean | 1–720

- 1–31. For Laplace data localization has two parts. Large gaps force decay away from compact blocks, and small noncompact parts allow replacement by arguments near identity with unchanged integrand.
- 32–59. Set up Frobenius norms for both sign-unitary components and define the noncompact part by removing all same-sign blocks.
- 60–86. Expand the signed inverse relation rowwise and account for subtracting identity on the diagonal. Twice the real diagonal deviation is twice the opposite-sign row square minus the full deviation row square.
- 87–109. Weight this row relation by w and express the squared norm after row scaling by v as a weighted sum of row norms.
- 110–136. Use w ≥ av² everywhere and w ≤ C on rows with opposite signs for the weighted estimate. Unweighted summation gives the exact norm and trace identity.
- 137–157. Multiplying by the sign matrix and taking adjoints preserve Frobenius norm. The inverse’s noncompact part is the signed adjoint of the original one.
- 158–175. For positive semidefinite z the difference between squared deviations of z² and z is the trace of a positive semidefinite sandwich, hence nonnegative.
- 176–188. Define the off-X indicator and X principal block. Reindex the Frobenius sum to bound the block norm by the full norm.
- 189–205. Off-X rows, off-X columns and the X block together dominate the squared norm because entries outside both designated index sets are counted twice.
- 206–233. With signs positive on X, split the signed Gram identity into the X block Gram plus the restricted signed Gram of the remaining rows. Its deviation is bounded by their norm squared.
- 234–261. Extend a unitary on positive coordinates by identity. The inclusion matrix Q satisfies QᴴQ=1 and is fixed by the sign matrix, so expanding the signed Gram cancels the correction.
- 262–284. For matrices within half of zero multiply the inverse geometric series on both sides and trace continuously. The paired weighted phase respects subtraction.
- 285–309. Insert j(t) after the deviation power and induct using the difference between st and t. Additivity leaves φ(s) at first order and zero at higher orders.
- 310–333. For both deviations within half, expand the weighted inverse integrands by geometric series. Their difference at index i is (−r)ⁱ times the phase of the next power.
- 334–351. Only term zero survives. Series uniqueness identifies the integrand difference as φ(s), and integrating the traces shows the logarithmic phase equals φ(s).
- 352–382. If deviations vanish on nonzero-weight rows, threshold minors equal det x or one according to the threshold sign. Weight-block preservation gives multiplicativity and normalized determinant cancellation.
- 383–403. A matrix placed through an inclusion vanishes outside its image in either variable. Thus a perturbation of identity there respects every block partition constant on the image.
- 404–432. Apply the support rule to positive signs and zero weights. The inserted perturbation preserves sign blocks and is annihilated by the weight diagonal.
- 433–456. A positive zero-weight block translation preserves the coefficient. It preserves the numerator minors and cancels from the quotient of the group element by its compact part.
- 457–480. A block diagonal signed unitary is ordinary unitary and acts by left multiplication on the noncompact part, preserving its norm. Prove the elementary product bound for nonnegative terms.
- 481–501. Apply that bound to Gram eigenvalues. Trace computes the Frobenius square and the characteristic polynomial at minus one computes the shifted determinant norm.
- 502–516. Decompose g and its sign conjugate by half-sum and half-difference. Their mixed Gram products equal identity, giving compact Gram equal to one plus noncompact Gram.
- 517–535. Combine the resulting determinant lower bound with the large-gap coefficient estimate and square it to bound the fourth power by (1+‖y‖²)^(−h).
- 536–559. For B ≥ one, steepness bounds the negative first weight below by B times the off-X indicator squared and above by 3B.
- 560–576. Apply the row inequality to each component with opposite weight signs. Imaginarity of φ cancels the real traces and division by B gives a sixfold bound on off-X rows.
- 577–600. Apply the row bound to the inverse element and use the signed adjoint identity to obtain the same bound for off-X columns.
- 601–625. Lift u in U(X) diagonally to s₀. The deviations lie in positive zero-weight blocks, so the phase vanishes at s₀.
- 626–644. Both coefficients are invariant and phase additivity preserves the integrand. Multiplication by s₀ changes the X block by u and preserves both noncompact norms.
- 645–670. Equal traces relate the two squared deviations to the difference of noncompact squares. State localization within 4r assuming combined noncompact square ≤ r² and 0<r≤1/6.
- 671–693. The X block Gram differs from identity by at most 6r² ≤ r, proving invertibility. Polar decomposition and positivity put its positive factor within r of identity.
- 694–720. Translate by the adjoint unitary factor to retain the positive block. Row, column and block estimates yield first square ≤ 13r² and the trace identity gives second ≤ 15r². Both norms are within 4r.

## New/Appendix/DiscreteSeries/Periods.lean | 1–548

- 1–28. Laplace’s method compares a large ball volume with the norm of the period. It combines a cone estimate, coefficient decay and compact subgroup normalization.
- 29–56. Recalls gaps, steepness, signs and weights, trace and phase restrictions and diagonal lifts. The intended loss in restriction periods is polynomial in the weights.
- 57–85. Multiply two approximations to a,c in [0,1], bounding the error by 0.21ac+4t. Real-part and norm inequalities then give the cone bound with additive error 12t.
- 86–102. For Tρ=10⁻¹³ and h ≥ 10³⁰T³, a logarithm lower bound gives h log(1+ρ²) ≥ 400T and hence the fourth-power decay estimate.
- 103–127. With β ≥ 16 and N positive, compare powers of β to absorb the main factor and show the error multiplier after covering is at most half.
- 128–155. Combine the small-ball integral inequality with the covering bound to get V ≤ β^(20N)I. A cubic gap implies h ≥ 18N. Imaginary phase leaves only the coefficient norm product.
- 156–181. Far from the compact locus the product of one plus both noncompact squares dominates 1+ρ². Combine fourth-power coefficient bounds and take roots for exp(−100T) decay.
- 182–208. The block sum has the given block diagonal matrix. Its operator norm and distance from identity are maxima of the respective component quantities.
- 209–228. Continuity follows blockwise. Projecting back to the first block recovers a proper map via the closed unitary embedding, proving properness of the sum.
- 229–254. If β bounds combined dimension plus parameter size, block distance ≤ (200β⁵)⁻¹ puts both coefficients above one half in modulus. The integrand norm is at least one quarter.
- 255–277. For nonempty components set T to combined dimension squared times log β. State the near-identity cone estimate under δT ≤ 10⁻¹² and large gaps.
- 278–292. Both dimensions and corresponding logarithmic bounds fit within T using the other dimension’s positivity. This also forces δ ≤ half.
- 293–312. Normalize the first coefficient and the coefficient for the negated second parameter by their logarithmic phases. The phases cancel by additivity, and the two Gaussian approximations give the cone inequality.
- 313–332. Under the cubic gap and B ≥ one, choose ρ with Tρ=10⁻¹³ and split according to the combined noncompact square.
- 333–350. In the near regime localization moves both arguments within 4ρ without changing the integrand. In the far regime the exponential norm bound controls any negative real part.
- 351–371. Apply coefficient decay to the larger block in operator norm and bound the other coefficient by one. This gives decay to any power c ≤ h.
- 372–397. Take the geometric mean of two bounds for ‖z‖−2 Re z to replace the constant cone error by 6EG. The intended factors use β and block norm decay.
- 398–416. For N the combined dimension squared, the cubic gap permits exponent 18N. Express the constant exponential error as the square of β^(−50N) and halve the decay exponent.
- 417–439. For β ≥ three the logarithm is at least one. Package the direct 9N decay bound and the cone bound with decaying error together.
- 440–458. Use the one-quarter superlevel set to control measure by the norm integral. Integrate the cone inequality and bound the real part of the integral by its norm.
- 459–481. Distance at most one implies membership in the large ball. For β ≥ 10¹² verify the radii in the right-invariant covering estimate, giving loss β^(16N).
- 482–502. States integrability and the β^(20N) period comparison assuming the Laplace data, proper first projection, continuous second, right-invariant measure finite on compacts and the quantitative gap.
- 503–525. Form the proper block sum and take G with exponent 9N. Its integral is controlled by unit ball volume, and continuity of the phase expression plus domination gives integrability.
- 526–548. Properness and covering give finite small and large measures. Integrate the cone using the small-ball lower bound, enlarge the unit ball in the error and absorb it by the scalar estimate.

## New/Appendix/DiscreteSeries/Positions.lean | 1–484

- 1–29. Introduces positions of the smaller unitary group and the trace and weighted phase identities under flag lowering. The diagonal weights come from the lowest K-types.
- 30–57. Define the adjoint for signed forms and remove the last column to form the initial flag. Positions require rank difference 2d+1, independence, sole nonzero Gram entry ±1 at the end, and an orthogonal isometry.
- 58–85. Strict lowering records the first superdiagonal sum. The induced action is defined modulo the initial columns. Stationarity adds the weight shift, compression equality and identity on shared coordinates.
- 86–112. Cancel paired sign matrices to prove product reversal and involutivity. Subtraction is respected, traces conjugate by cycling, and integral diagonals are self-adjoint.
- 113–143. The adjoint fixes one and inverts unitary elements, hence sends g−1 to g⁻¹−1. Recover isometry from a left inverse and check positive coordinate inclusions entrywise.
- 144–171. Derive the adjoint left inverse and orthogonality in both orders for a position. The Gram condition kills either pairing of the initial columns with all flag vectors.
- 172–195. Compose a left inverse from independence with projection off the isometric image. Restrict its rows to obtain coordinates along the initial columns which still kill that image.
- 196–220. Stack the adjoint and flag coordinates for a joint left inverse. To span the orthogonal complement of the initial columns, set up the injective combination map and the pairing map.
- 221–244. A signed conjugate transpose supplies a right inverse to the pairing. Orthogonality and rank-nullity identify its kernel with the combination range, so each column has coordinates.
- 245–264. Suppose M kills the initial span and lands in its orthogonal complement. Factor M through the joint columns and apply their left inverse to transfer vanishing to the coordinate matrix.
- 265–278. The adjoint selects the upper rows. Applying the induced and flag actions removes all terms in the initial span, so cycling the trace leaves only the compressed block.
- 279–301. For a self-adjoint μ sending initial columns to columns indexed by t, state the trace splitting with two coefficient sums. Define μ₁ via initial coordinates to match μ there and vanish on the isometric image.
- 302–322. The adjoint of μ₁ kills both spaces by orthogonality. Subtract both operators to obtain a self-adjoint remainder killing the initial span, then apply the compressed trace formula.
- 323–339. Restrict the Y₀ action to t and cycle the trace to read off the selected coefficients. Apply this also to Y†, conjugate, and recombine the three traces.
- 340–355. Two lowering matrices coincide after applying initial coordinates to their common image. This proves uniqueness of the first superdiagonal sum.
- 356–382. Expand the product minus identity. In the cross term one of the triangular factors vanishes at or below the first superdiagonal, so the lowering sums add.
- 383–405. Induct on the finite index to generate all columns by powers of the weight from the first. State the resulting pairing law through total degree 2d.
- 406–425. Self-adjointness makes the pairing depend only on total degree. Split it into two exponents at most d, then use the Gram condition with both indices last precisely at degree 2d.
- 426–447. Split the identity using the unchanged column indices. Both triangular diagonals vanish, and the adjoint left inverse reduces the remaining trace to that of the induced matrix.
- 448–467. For the weight, use successor indices in the split. Compression cancels the second weighted trace, leaving the lowering sum plus the conjugate adjoint sum.
- 468–484. Package both traces for stationary positions under lowering by Y and its adjoint and the induced action of Y′.

## New/Appendix/DiscreteSeries/StationaryPosition.lean | 1–751

- 1–31. Outlines a polynomial model for opposite weights with alternating signs. The nodal polynomials encode the two spectra, and residue sums will realize the signed form.
- 32–59. Opposite nodes require the first list decreasing below the increasing second list. Evaluate a polynomial at the first nodes and divide by the square root of the absolute derivative product |p′q|.
- 60–81. Set the normalization for erased factors and the alternating real form. Coordinate powers act as multiplication by monomials. Evaluate q after separating one linear factor.
- 82–108. The erased vector obeys μ[qⱼ]=μ′ⱼ[qⱼ]+[q]. Opposite ordering gives sign (−1)^L′ for q at the first nodes, while p is positive at the second.
- 109–128. Nonzero derivative and q make every coordinate of [q] nonzero. Expand the alternating pairing to compare each term with a residue at a first node.
- 129–146. Combine the signs of p′ and q, square the common radical in the product, and remove the absolute value. This leaves the global factor (−1)^L′.
- 147–161. When one polynomial is Xᵃq, cancel its nonvanishing q values against the residue denominators, leaving XᵃF over p′ at each node.
- 162–182. With L=L′+2d+1 and a+b ≤ 2d the combined monic numerator has degree below L. The residue sum extracts the leading term precisely at a+b=2d.
- 183–205. Pairing [qⱼ] with [Xᵃq] vanishes through a=2d since erasing a root puts the numerator strictly below degree L−1.
- 206–234. For two erased vectors cancel one erased product and sum the remaining simple fractions. At μ′ⱼ′ the numerator vanishes off diagonal and equals q′ on diagonal, giving the signed derivative ratio.
- 235–251. Multiply by both normalizing scales. Off diagonal zero persists, and on diagonal reduce the expression to p and q′ evaluated at the chosen second node.
- 252–268. Positivity of p and the derivative sign for increasing nodes evaluate the squared scale. A parity identity cancels the global sign to recover (−1)^j.
- 269–290. Separation assumes unit gaps within and across lists, D ≥ one bounding cross distances and first-node moduli. At a node the derivative product then has modulus at least one.
- 291–301. Bound a nodal product over any subset by D to its cardinality and increase that exponent to the full list size.
- 302–324. When |G| ≤ |q| at a first node, the squared coordinate of [FG] factors as F²|G| times a ratio at most one by the derivative bound.
- 325–345. For [Xᵃq] compare squares using the nodal product estimate and |μᵢ| ≤ D. The dimension relation and a ≤ 2d give the coordinate bound D^L.
- 346–363. The squared scale is at most |p| by separation of the second nodes. The missing factor has modulus at least one, so the squared erased coordinate is bounded by |qⱼ|.
- 364–385. Bound both nodal evaluations by D^L, multiply the square bounds and take the absolute value estimate for the normalized erased vector. Switch to complex matrices.
- 386–405. Embed the monomial vectors as columns zero on X. Reindex the block isometry with identity on X and normalized erased vectors in the opposite block.
- 406–430. Compute both kinds of flag entries, identify each shared isometry column with its standard basis vector and show the other columns vanish on X.
- 431–448. Evaluate the remaining isometry block. Distribute constants out of either slot of the alternating sum to handle the scales.
- 449–474. Split coordinates through the two equivalences. Transfer the real D^L estimates to complex entries of both matrices, using D ≥ one on the identity block.
- 475–499. Reindex a signed matrix product into the ordinary shared sum and alternating remaining sum. If the first column vanishes on X and both tails are real, this is the real alternating form.
- 500–516. For d < L evaluate a column dependence at d+1 distinct nodes. Cancel the nonzero [q] entries, then use uniqueness of the power coefficients.
- 517–532. Reduce the Gram matrix to the real polynomial pairing. Its only possible nonzero value is (−1)^L′ at total exponent 2d.
- 533–551. Express the tail Gram entries as a real pairing, pull out both scales and apply normalized orthogonality to obtain the alternating diagonal.
- 552–577. Assemble a position from steepness, opposite nodes, the dimension relation and the second sign pattern. Count through the equivalences and check independence, vanishing and the last sign.
- 578–603. Verify the isometry by splitting its two indices, using the tail Gram formula for the final block. Orthogonality follows on X by support and elsewhere by the erased polynomial pairing.
- 604–618. Given the first weight values, multiply the initial columns by the diagonal matrix. The zero block stays zero and multiplication by X advances every other entry.
- 619–639. For exponents through 2d, expand the diagonal power on the first column. Cast to real coordinates off X and invoke the D^L estimate for the monomial vector.
- 640–659. When both weights vanish on X, state the intertwining identity modulo the full flag. Only the first row of the coefficient matrix is needed, with entries given by the scales.
- 660–677. Compute that correction entrywise. The shared and mixed blocks simplify by vanishing, and the remaining identity is the erased polynomial shift times its scale, cast to complex numbers.
- 678–690. Left multiplication by the form adjoint turns intertwining modulo the flag into exact compression by isometry and orthogonality.
- 691–712. State existence with B ≥ one, L=L′+2d+1 and increasing second weights in [0,B′] off X. Give the final Gram sign and uniform (3B+B′)^L bounds including powers through 2d.
- 713–730. Cast the two integral weight lists to ordered real nodes. Distinct integers give unit gaps, and the weight intervals bound cross distances and first-node moduli by 3B+B′.
- 731–751. Choose the explicit matrices and combine the position, shift, compressed intertwining and shared coordinates. Supply all three entry bounds and evaluate the last Gram entry.

## New/Appendix/DiscreteSeries/PositionGroup.lean | 1–743

- 1–31. Introduces the closed flag subgroup R, its smaller unitary action and additive sum. The planned Laplace estimate descends to a one-vector pairing and extends to proper surjections onto R.
- 32–55. Left multiplication commutes with selecting initial columns. Restricting the lowering identity shows g preserves their span with matrix one plus the initial lowering block.
- 56–77. For invertible g, that block action T is upper triangular with unit diagonal. Its unit determinant allows inversion and gives T⁻¹ as the action of g⁻¹ on the initial columns.
- 78–98. Expand g⁻¹−1 to obtain lowering matrix −T⁻¹N and check triangular vanishing term by term. This completes inverse closure in the definition of the subgroup.
- 99–124. Choose the coefficient sum from subgroup membership and extract a matrix for the lowering action. In a position uniqueness and multiplication prove additivity.
- 125–143. Recover the lowering matrix continuously from initial coordinates Z as Z(g−1)v. Membership becomes an intersection of closed equalities for triangular vanishing and the matrix action.
- 144–159. Move g−1 across the signed pairing. Its adjoint g⁻¹−1 sends the flag into the initial span, so (g−1)i₀ is orthogonal to all flag columns.
- 160–179. Decompose this orthogonal image in joint coordinates. Applying the form adjoint of i₀ identifies the upper block with compression of g minus identity.
- 180–193. The Gram relation isolates the last row of the lower block with coefficient ±1, forcing that row to vanish. The remaining rows witness the induced action.
- 194–218. Expand g₂ on the isometric image modulo the initial span. Since g₁ preserves this span and the adjoint kills it, the compression of the product is multiplicative.
- 219–240. The compressed adjoint equals compression of the inverse. Multiplicativity gives the isometry identity and hence a homomorphism into the smaller unitary group.
- 241–263. Applying the adjoint proves uniqueness of the induced group element. Define the period integrand by multiplying the two coefficients, conjugating the second, and twisting by exp(conj σ−σ).
- 264–280. Extend a smaller unitary y by identity on the orthogonal complement via i₀(y−1)i₀† added to one. Its adjoint is the extension of y⁻¹.
- 281–296. Expand the two extensions and cancel the left inverse to prove unitarity. The extension fixes the flag and compresses to y, proving surjectivity.
- 297–317. State the Laplace data for the graph of the induced homomorphism with phase σ−conj σ, assuming steepness, the shared sign and zero weight, and nonnegative second weights bounded for opposite signs.
- 318–335. Additivity sends the inverse sum to its negative. Use this for adjoint lowering in the two trace formulas and check phase additivity, zero real part and the required weight conditions.
- 336–354. Lift a unitary on X first to the smaller group and then to the position group. Identity on X and positivity of the shared signs identify the inclusions and their adjoints, giving the diagonal lift.
- 355–378. Introduce the period estimate under large gaps and the cubic logarithmic threshold. The volume where both operator norms are ≤ β+1 is compared with the absolute period for right-invariant measures.
- 379–403. Identify the integrand with the Laplace expression for the graph. Closedness gives proper inclusion and the compression formula gives continuity of the second component, so the Laplace theorem applies.
- 404–425. Describe transfer to a group S whose first map is proper onto R, whose lowering data supply σ and whose second component gives the action modulo the initial span.
- 426–447. Formalize the volume estimate for a right-invariant measure finite on compacts on a Borel group with measurable multiplication, retaining both gap hypotheses and β bounds.
- 448–462. Restrict the first projection to R and push forward the measure. Lift right translates by surjectivity, use properness for compact preimages and apply the subgroup estimate.
- 463–477. Uniqueness identifies both the induced action and the sum on S. Rewrite the integral under pushforward and compare the measure of the preimage with the image measure.
- 478–505. For a single flag vector of signed norm one, form w from the isometry and that column. Check all four Gram blocks, using Hermitian symmetry for the reverse mixed block.
- 506–533. Conjugating the inclusion minus identity leaves only g−1 in the original block before conjugation. For distance at most one use submultiplicativity and equality of inverse norms to obtain 1+‖w‖².
- 534–563. Multiply the conjugation identity on the right by w. Its last column shows the flag vector fixed, with zero coefficient sum since d=0.
- 564–582. The first block gives the exact intertwining on the isometric image. Taking zero correction proves the induced action.
- 583–609. Conversely use the induced element y for any stabilizer member. Both correction matrices have empty row type, so the actions on the two column blocks agree with conjugation of y. Cancel w.
- 610–633. Under steepness and the gap, the negated lowest weight lies in [0,3B]. A uniform entry bound R for both blocks bounds the squared operator norm by the fourth power of size times R².
- 634–652. State the one-vector stationary construction for −l′ and −l with even M, steep l and −l′, B ≥ one and a gap for l. Both blocks have entry bound (6B)^(M+1).
- 653–677. Negation makes the second weights increasing, so apply existence at d=0 and use evenness for the positive norm. Introduce the resulting restriction pairing with normalized Haar volume.
- 678–692. State the precise size, gap and parameter bounds ensuring some y of squared norm ≤ β gives the unit-ball volume estimate with loss β^(20(2n+1)²).
- 693–708. Obtain the stationary position, assemble its isometry and positive last vector into w, and deduce the squared norm bound from the entry estimates and β hypothesis.
- 709–728. Pair the conjugated inclusion with identity. Properness follows by composing inclusion with a homeomorphism. Use stabilizer surjectivity, zero lowering sum and the exact induced action in the transferred period bound.
- 729–743. Negating the parameters conjugates coefficients and the zero phase removes the twist. Both graph norms meet the cutoff on the unit ball. Take y=w⁻¹ and pass the measure comparison to reals.
