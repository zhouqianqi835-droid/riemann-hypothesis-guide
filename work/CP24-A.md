## Lib/General/LinearAlgebra/HermitianMatrices.lean | 1–396

- 1–36. Import Gaussian integration and congruence subgroups. Work in Loewner order with complex matrices and the L² operator norm.
- 37–46. Apply the imported Ostrowski–Taussky inequality to 2P below Q+Qᴴ. The factors 2^n cancel and give determinant monotonicity on the semidefinite cone.
- 47–60. For a positive semidefinite block matrix and singular Q, a kernel vector in the second summand has zero quadratic form. The whole matrix kills it, forcing det A=0.
- 61–70. Otherwise Q is positive definite. The Schur complement bounds AQ⁻¹Aᴴ by P and the determinant inequality gives |det A|² ≤ |det P||det Q|.
- 71–90. Reverse the indices before LDL decomposition. Conjugating by the invertible lower factor gives a positive diagonal, normalized by reciprocal real square roots.
- 91–101. Reverse back after taking the adjoint and rescaling. This yields lower triangular Γ with ΓᴴGΓ=1.
- 102–129. Define a principal minor as the determinant on the predicate subtype. The sign group and sign matrix are already available from imports.
- 130–152. Compress xᴴx≤‖x‖²I and discard the positive cross block to bound AᴴA. Determinant monotonicity and a square root give the norm power with exponent the block size.
- 153–172. Fill the omitted rows with identity rows using the diagonal projection D. Block triangularity gives the minor as det(1−D(1−x)).
- 173–196. Apply the full determinant formula to two diagonal blocks and to an indexed family, swapping the product indices for the latter.
- 197–216. Multiply the filled matrix of x⁻¹ by x to get that of x on the complement. Jacobi division needs det x≠0. Continuity of each minor needs no such restriction.
- 217–235. Record full and empty selections, identity, transpose and conjugate transpose.
- 236–250. Multiplication of minors requires vanishing of cross contributions through omitted indices. Simultaneous reindexing preserves the determinant on the selected subtype.
- 251–271. For sign J the two diagonal factors in g⁻¹=JgᴴJ each split off and their minors multiply to one. Inverse minors thus equal conjugate minors.
- 272–287. Combine with Jacobi to express the complement as det g times the conjugate. The full selection gives the determinant norm bound.
- 288–321. Package Jᴴ=J and J²=1 as a class, with sign and identity instances. Self-inversion forces nonzero determinant.
- 322–348. Define real-linear coordinates for skew matrices using imaginary diagonal entries and off-diagonal sums and differences scaled by √2. Inverse laws are deferred.
- 349–374. J itself is ordinary unitary. The imported group determinant into unit scalars gives |det g|=1 even in indefinite signature.
- 375–396. Multiplication by J and adjunction preserve the norm, so ‖g⁻¹‖=‖g‖. In positive dimension apply submultiplicativity to g⁻¹g to get ‖g‖≥1.

## Lib/General/Measure/HaarNormalisation.lean | 1–227

- 1–30. Import Hecke basics and separate additive Haar uniqueness, subgroup integrals and Gaussian volume conventions.
- 31–43. Imported uniqueness gives μ=cν for additive Haar measures under the topology hypotheses. Integrating one common real test with value one fixes c=1.
- 44–70. Translation by a member of M preserves both M and the ambient left-invariant measure. Apply the preimage integral formula.
- 71–86. An open subgroup integrates a trivial character to real mass, with infinite mass read as zero. A nontrivial multiplier forces the translated integral to vanish.
- 87–106. Compact M and open L give finite index inside M. Expand a coset-constant function by translated indicators of L with chosen representatives.
- 107–121. Finite mass on compact sets licenses summation of the integrals. Each coset contributes its value times the mass of L∩M.
- 122–149. A nonzero Bochner value entails integrability. For almost everywhere nonnegative functions convert to a lower integral, then apply this to the positive Gamma integral.
- 150–166. HasGaussianIntegral records ∫exp(−tq)=(π/t)^a for t>0. The inverse-power formula separately needs measurable nonnegative q, c,s>0 and a<s.
- 167–176. Insert the Gamma kernel with rate c+q(x) and cancel Γ(s).
- 177–194. At fixed positive t integrate out x, losing a from the power of t. Tonelli and the second Gamma integral give π^a c^(a−s) Γ(s−a)/Γ(s).
- 195–215. Imported Gaussian integrals give exponents 1/2 and 1 on real and complex scalars. Splitting the exponential adds exponents on products under the stated measure hypotheses.
- 216–227. For a finite power and σ-finite volume, integrate the product of coordinate Gaussians. The exponent multiplies by the index count.

## Lib/DiscreteSeries/Haar/CayleyChart.lean | 1–797

- 1–55. Import the preceding two files. Plan a chart pushforward with invariance proved through real logarithmic Jacobians.
- 56–71. For X↦PXQ on complex m×n matrices take the determinant of P⊗Qᵀ, then restrict scalars to square its modulus. The exponents are 2n and 2m respectively.
- 72–90. Invertibility of J makes the matrix form equation sufficient for membership. The closed embedding detects continuity.
- 91–111. Compute the coordinate round trip and skew symmetry separately on and off the diagonal.
- 112–130. Reverse the round trip only on skew matrices. Opposite entries have opposite real and equal imaginary parts.
- 131–154. Differentiate a group-valued map through its matrix entries over ℝ. The logarithmic form here is ΦᴴJdΦ=JΦ⁻¹dΦ.
- 155–171. Differentiate ΦᴴJΦ=J by the product rule. The form and its adjoint sum to zero.
- 172–195. Split the full complex matrix space into skew matrices plus i times skew matrices. Taking adjoints proves injectivity and equal real dimensions give an equivalence.
- 196–210. Congruence by C acts by two copies of the same map. Take the square root of the full determinant to obtain the absolute factor |det C|^(2n) on skew coordinates.
- 211–225. In a product basis a linear map whose first component ignores the second input is block lower triangular. Its determinant multiplies the two diagonal determinants.
- 226–249. Supply product Haar and matrix Gaussian instances by iterating the scalar volume rules. Define the scalar unitary e^(it).
- 250–274. At t=π the Gaussian has mass one. A linear equivalence matching quadratic functions pushes one additive Haar measure to another with that same test integral.
- 275–292. Matching sums of squares forces a zero kernel. Equal dimension supplies the inverse equivalence, which preserves measure by the Gaussian argument.
- 293–324. Set D=1−J⁻¹S(y)/2. The proof of form preservation for 2D⁻¹−1 splits on invertibility.
- 325–343. JD+DᴴJ=2J gives the needed identity by inverse congruence. A singular denominator gives −1 by the total inverse convention.
- 344–366. Define the chart, density (|det J||det D|²)^(−n), sphere factor and positive product volU of unit sphere factors.
- 367–391. Push the density divided by volU forward only from det D≠0. For J=1 accretivity gives this everywhere. Compact mass one is deferred.
- 392–413. Rational matrix inversion gives a measurable total chart. Continuity of D makes its nonsingular domain open.
- 414–435. Differentiate inversion at a unit. For M=D⁻¹ the chart derivative in direction v is MJ⁻¹S(v)M.
- 436–459. Using M=(g+1)/2 yields gᴴJM=MᴴJ and the form MᴴS(v)M. Recover D as 2(g+1)⁻¹ to prove injectivity on the chart domain.
- 460–484. For g+1 invertible, N=(g+1)⁻¹ satisfies gN=1−N. Gram invariance gives JN+NᴴJ=J so the proposed inverse reads a skew matrix and recovers g.
- 485–510. Standard Borel injectivity gives a measurable embedding. Unpack the pushforward and finite density to obtain exact lower integrals even without measurable test functions.
- 511–538. Compare a local expression Φ=a·chart(y)·b with bᴴ(εJ)b=J′. Taking determinant norms yields |det b|² |ε|^n |det J|=1.
- 539–562. Differentiate the local expression. In J′Φ⁻¹dΦ the factor a cancels, leaving congruence by C=D⁻¹b on S(εLv), L the derivative of y.
- 563–579. The scalar contributes |ε|^(n²). Combine with |det C|^(2n) via the form relation to leave precisely the Cayley density times the absolute coordinate determinant.
- 580–602. Specialize to identity factors and coordinates for the differentiability and Jacobian pair used in FlagDensities 402.
- 603–626. Differentiate inverse coordinates where cΦ+1 is a unit. For fixed x only countably many real angles fail invertibility of e^(it)x+1, by finite spectrum.
- 627–656. For an injective differentiable parametrization on measurable A, swap almost-everywhere statements against its matrix image measure. The good rotations are independent of the test function.
- 657–678. On a measurable conull subset of A use Ψ=chartInv(cΦ). Openness of units supplies the local identity needed to express w as coordinate Jacobian times chart density.
- 679–701. Change variables injectively by e⁻¹Ψ. Enlarge its image to the chart domain and use volume preservation of e for a one-sided bound, as used at FlagDensities 411.
- 702–726. Apply this bound to a bijection g↦agb composed with the source chart, whose density the Jacobian comparison already computed.
- 727–745. Choose t good there and −t good for the target chart. Cancelling the rotations gives the unrotated inequality before assuming Haar invariance.
- 746–765. Repeat with inverse factors and reciprocal scalar to reverse the inequality. Equality on measurable tests gives measure preservation, including left and right translations.
- 766–797. Embedding and density give σ-finiteness. Positivity on the domain containing zero yields a finite positive subset and rules out zero and infinite multiples in Haar uniqueness.

## Lib/DiscreteSeries/Haar/GramCoordinates.lean | 1–446

- 1–35. Introduce coordinates for Gram matrices and column operations, with independent real diagonal and complex upper entries as the Hermitian volume convention.
- 36–62. Joining columns by an index equivalence is linear and continuous, with inverse extraction. Preservation of sums of squared norms gives volume preservation.
- 63–86. Stack rows by a product equivalence. Left multiplication respects column joins. A vector is a single column by a volume-preserving homeomorphism.
- 87–117. Package a complex column and a real scalar corner. Joining one new vector to existing columns is continuous and preserves product volume.
- 118–138. Compute left multiplication and corner extraction. Empty column spaces carry unit point mass by the empty product.
- 139–170. Conjugate transpose preserves Gaussian sums and hence volume. Product, determinant and total inverse are measurable.
- 171–196. Rewrite linear substitution for measurable lower integrals by cancelling the inverse determinant. For Y↦PYQ, the determinant powers are twice the column and row counts respectively.
- 197–224. Set T(t)=−iS(t) and read the coordinates of iYᴴJY by skewCoords. Hermitian J guarantees exact reconstruction of the Gram matrix.
- 225–250. Prove continuity and transfer the skew congruence determinant to Hermitian coordinates. Invertible C gives the substitution factor |det C|^(2n).
- 251–269. Apply the product rule to Gram coordinates along a differentiable square family and register continuous differentiability of the Gram map.
- 270–301. For Z=S+T/2, the inverse reads T=Z+Zᴴ and S=(Z−Zᴴ)/2. Check both round trips using skew reconstruction.
- 302–329. Diagonal scaling in the entry basis has determinant the product of scale factors. Expand the squared norm after scaling t by 2/d and s by 1/d, d=1 on the diagonal and √2 elsewhere.
- 330–349. The two scalings contribute 2 on each diagonal position and 1 elsewhere, giving 2^n.
- 350–373. Pair opposite entries and sum, cancelling double counts. Gaussian preservation of the scaled map then leaves Jacobian 2^(−n) for the unscaled map.
- 374–395. Expand by Tonelli with t outermost. Specify the split of Hermitian coordinates into two diagonal blocks and a complex upper block.
- 396–419. One off-diagonal complex entry carries the sum of the two real squares. Summation and the dimension identity give a linear isometry for the coordinate quadratic forms.
- 420–446. Invoke Gaussian equivalence to obtain a volume-preserving homeomorphism. A singleton second block specializes this to a column and one real entry.

## Lib/DiscreteSeries/Haar/GramPolar.lean | 1–427

- 1–42. State the local polar formula on square bases with Gram matrix in a section domain. Its constant will depend only on size.
- 43–64. Obtain right invariance by the two-sided Cayley comparison. Determinant norm one yields preservation of ambient Lebesgue measure under left unitary action, which also fixes Gram coordinates.
- 65–89. The chart pushforward avoids eigenvalue −1 almost everywhere. A section is globally measurable and differentiable with invertible values satisfying the Gram identity on an open V.
- 90–122. Restrict the Gram map to β(x)=1+JT(x)/2. At zero the two derivative terms each give T(v)/2, so the coordinate derivative is identity.
- 123–151. The inverse function theorem gives a section through 1. Shrink to retain units and differentiability, then extend by 1 outside V for measurability.
- 152–173. Differentiate the local section identity and allow restriction to smaller open sets.
- 174–190. In skewAddHerm inverse coordinates, multiplying the output by P still contributes |det P|^(2r), by conjugacy of determinants.
- 191–215. For Y=γσ consider YᴴJdY. The angular derivative is skew, so adding the adjoint recovers exactly the first coordinate variation dt.
- 216–227. At dt=0 the remaining diagonal block is the Cayley logarithmic derivative followed by congruence by σ. Block triangularity gives |det σ|^(2r) times chart density.
- 228–251. Differentiate the product chart using projections to section and group coordinates.
- 252–266. Left multiplication by YᴴJ contributes the same |det σ|^(2r). Invertibility of σ permits cancellation, leaving the density in the chosen coordinates.
- 267–283. Equal Gram matrices imply Yσ⁻¹ preserves J, giving an orbit expression for each Y over V.
- 284–309. Right invariance transfers the almost sure exclusion of eigenvalue −1 to gγ for fixed Y=γσ. Thus gY+σ is invertible almost surely.
- 310–329. Swap the null-set quantifiers and use one Lebesgue-preserving g. Separately recover t by Gram coordinates and y by chart injectivity after cancelling σ.
- 330–347. Use invertibility of Y+σ to put γ in the chart. Its product image equals the entire Gram preimage up to a Lebesgue null set.
- 348–373. For measurable nonnegative K choose derivatives of the injective parametrization over V times the nonsingular chart domain.
- 374–392. Substitute on the measurable image via skewAddHerm, paying 2^(−r), then use the injective Jacobian theorem to insert the chart density.
- 393–427. Tonelli and the exact chart formula replace the angular integral by normalized Haar. The outside constant is volU(r)/2^r and no determinant of the section remains.

## Lib/DiscreteSeries/Haar/TotalMass.lean | 1–482

- 1–55. Import Witt, GramPolar and PackingAndSobolev. Separate the compact mass calculation from right-invariant covering and integral estimates.
- 56–69. Treat zero vectors directly and apply imported Witt to one-column matrices for transitivity at a common positive squared norm.
- 70–89. Compute the squared norm distribution on half-lines by the complex ball volume. Integrate sphereDensity(k,r)/2 to match it for k>0.
- 90–110. The generating family of lower half-lines, with a finite-mass exhaustion, identifies the pushforward supported on r>0.
- 111–125. Define coordinates of wwᴴ and encode constant Gram density by testing measurable nonnegative functions supported inside W.
- 126–146. Fix the last vector v with squared length r>0. Rotate the last basis vector scaled by √r to v and assemble the other columns from square X and row wᴴ without changing measure.
- 147–165. The Gram block becomes XᴴX+wwᴴ and the cross column √r w. Subtracting the rank-one term makes the translated test eligible for the smaller density.
- 166–180. Scaling k complex coordinates by √r has real determinant r^k. Linear substitution and Tonelli give the conditional factor c/r^k.
- 181–212. In block coordinates assume r>0 and the corrected Gram block lies in W on the support. Evaluate the fixed-column integral there for each nonzero v.
- 213–236. The radial factor r^k cancels r^(−k). Ignore v=0 as null, unfold the product coordinates, and retain the unit sphere factor divided by two.
- 237–256. Verify the corner map on joined columns entrywise, with final real entry ‖v‖².
- 257–282. Induct on size from empty point mass. Isolate one index and match the successive density constants with volU(n)/2^n.
- 283–294. The corrected block condition is open where r>0 and holds at identity coordinates. This proves local density.
- 295–312. For J=1 intersect the section and density domains with a finite-volume open neighborhood. The intersection and density constant both have positive finite mass or value, enabling cancellation.
- 313–330. Compute the same Gram preimage by the local polar formula and by density on its indicator. The remaining group mass is one, also for the all-positive sign matrix.
- 331–366. Use the closed embedding for compact norm balls and properness of the metric. A strict inequality at 1 gives a positive sublevel for open-positive measures.
- 367–383. In the shifted norm ball choose a maximal family with images separated by 1/(DR). The covering step assumes right invariance and measurable multiplication.
- 384–393. Imported packing in the ambient real dimension 2n² gives a finite count bounded by K^(2n²), since 1+2DR²≤3DR²≤K.
- 394–413. An uncovered g would be separated from all centers k by factoring j(gk⁻¹)−1 through the image difference and using ‖(j(k)y)⁻¹‖≤R. Maximality forbids it. Sum right translates of the small ball.
- 414–422. Properness of j and finiteness on compact sets now ensure finite mass of the small ball by compact preimage.
- 423–448. With D=1 the volume bound grows as R^(4n²). For nonempty n, N≥1 and c>8n² imply c>4n² and c≤3(c−4n²), sufficient for the imported layer estimate.
- 449–462. Multiply by 2^c. Bound the factor 3^(2n²+1) by 3^c and then 6^c by 16^c uniformly in y. SquareIntegrability 511 uses just integrability with j=id and y=1.
- 463–482. Convert to a lower integral by nonnegativity and integrability, recovering the original measure of the ball from its real value by finiteness.

## Lib/DiscreteSeries/Haar/GramFibre.lean | 1–377

- 1–54. Import TotalMass and FibreMeasure. LeGramFibre means the orbit pushforward is bounded above by the Gram fibre in the imported test sense.
- 55–68. On a section domain, continuity and invertibility give continuity of Y↦Yσ(Gram Y)⁻¹.
- 69–92. For an open group set O thicken to a matrix open set W by that coordinate. Its indicator integrates on every section slice to the corresponding measure of O.
- 93–106. Apply the lower semicontinuous fibre test on small open subsets of V using GramPolar. Outer regularity extends m(O)≤c·volume(O) to measure domination, c=volU(r)/2^r.
- 107–130. Conversely the local section and constant c satisfy the imported coordinate criterion. At the identity tuple c times Haar thus attains the largest allowed measure.
- 131–159. Read entry squares from trace. For complementary orthonormal D,R, adjoints recover the inputs to DM+Rx and its quadratic form splits. Equal dimensions and Gaussian normalization give preservation.
- 160–174. Translate between coordinate and matrix Gram equalities. For D=JE the orthogonality and isometry checks reduce to J²=1 and the assumed products.
- 175–191. EᴴJy projects JEM+Rx to M. The measure-preserving parametrization supplies an admissible measure along this fibre.
- 192–211. Adjoin Lebesgue columns before or after moving the first columns. The two laws agree since fixed g preserves ambient volume.
- 212–232. If the second measure almost surely fixes E₁, moving only E₂ then moving the joined tuple has the law of convolution in order m∗m′.
- 233–261. Split the Gram constraints into the first Gram block and the remaining two blocks. Extend the first fibre bound by additional free columns using the product rule for fibre measures.
- 262–287. Unitary invariance transfers the conditional bound for the second pair. Compose via fibre transitivity, then undo the volume-preserving Hermitian block split.
- 288–314. For one added vector, identify its cross products and real self-product with corner coordinates. Hermitian J forces the imaginary part to vanish.
- 315–336. Transport the hypothesis through the column and corner equivalences to apply append. For no columns the two ambient volumes are point masses, giving the initial Dirac law.
- 337–359. Reindex a subtype enlarged by one new index. Require the second law to fix the old basis vectors almost surely and bound the new column products.
- 360–377. Joining the new unit column yields the enlarged inclusion matrix and the old adjoint selects coordinates. Apply append_vector. RealPlaceGauge 391 and 450 call insert. Bessel/FrameFibre 138 and 150 use append and le_haar. SquareIntegrability 511 calls TotalMass separately.

## Lib/General/LinearAlgebra/MinorProducts.lean | 1–471

- 1–43. Import the Flensted–Jensen definitions and holomorphic integral tools. Organize threshold minors, triangularity, semidefinite estimates and expansions.
- 44–56. Bound all weights by the sum of absolute entries. Transpose preserves the product and conjugation turns it into the product for the adjoint.
- 57–72. Reindex by t↦1−t. The selected sets become complements and Jacobi with the determinant corrections gives m_{−w}(x)=m_w(x⁻¹) on invertible x.
- 73–91. Given a≤w≤b, levels below or at a are full and levels above b empty. Enclose all nontrivial normalized factors in a finite interval.
- 92–104. Separate determinant contributions on (0,a] and (a,0]. Their signed count is a, leaving det(x)^a times the minors over (a,b].
- 105–124. A neighborhood of an invertible matrix keeps det nonzero. The finite expression with polynomial minors gives analyticity. Constant weights give determinant powers.
- 125–148. Raising a top set p by c≥0 inserts c copies of its minor above its least weight. Handle empty p first.
- 149–168. Bijections shift all higher levels back down, giving the multiplication rule used for full p at SquareIntegrability 237. Starting with zero yields the indicator-weight formula.
- 169–192. A nonzero diagonal scales each minor by its selected entries. Counting appearances from −S and adding the base determinant exponent gives exactly ∏dᵢ^wᵢ.
- 193–217. Evaluate on identity and diagonal. Injective order turns block triangular determinant into the diagonal product. Borel matrices are closed under multiplication and inverse.
- 218–235. Injectivity forces nonzero diagonal entries and kills all off-diagonal contributions to diagonal products. Inverse diagonal entries are reciprocals as used at FlagDensities 393.
- 236–258. For semidefinite z use a block triangular matrix with doubled upper block and the same diagonal blocks. Its Hermitian sum is 2z, so Ostrowski–Taussky yields Fischer.
- 259–273. Reindex the union of two disjoint predicate sets as a sum to bound the union minor by their product in norm.
- 274–295. Split off a final singleton and iterate Fischer from dimension zero for Hadamard’s diagonal product bound.
- 296–324. For a commutative ring and ordered row set, encode a column alternating form as a linear map on the exterior power.
- 325–337. The wedge coordinates are minors with increasing row order. Evaluating the linear map on the basis expansion gives the minor sum.
- 338–352. Compose the determinant with multiplication by A. Evaluating on standard columns yields the corresponding minors of A in Cauchy–Binet.
- 353–378. Fix the Z columns in a joined determinant by currying an alternating form. Transposition reconciles row and column indexing.
- 379–399. Compose with the selected unit columns and expand in minors of X. Each complementary sign remains in a full determinant with basis columns.
- 400–420. Permute rows to a triangular block form when selected and remaining rows enumerate the whole set. Absolute value removes the permutation sign.
- 421–449. With an embedding of row indices, the chosen subsets give distinct complements. Exhibit the bijection listing both parts.
- 450–471. Enlarge the nonnegative square sum to all complements. Cauchy–Binet identifies the Gram determinant and Hadamard bounds it by the product of squared column lengths.

## Lib/DiscreteSeries/Holomorphic/MaximalCompactMinors.lean | 1–312

- 1–41. Import RightDerivatives and MinorProducts. K is the ordinary unitary subgroup within the sign group and the block algebra centralizes J.
- 42–60. Diagonals commute with J. The sign product on each entry makes (x+JxJ)/2 the projection onto equal-sign blocks.
- 61–81. Commutation means unequal-sign entries vanish. Constant positive signs impose no restriction. In the full sign group the inverse is JgᴴJ.
- 82–109. In K the inverse is the adjoint. For a form-preserving matrix ordinary unitarity is equivalent to commuting with the involution, giving the block membership test.
- 110–131. For a block Lie direction the exponential stays in K by commutation. Apply the real chain rule at zero to identify the complex derivative on that direction.
- 132–154. The two Lie parts of a block matrix stay block diagonal, so complex linearity determines the whole restriction. Register diagonal torus continuity and the separate probability Haar measure haarK.
- 155–182. Projection fixes block matrices. Commuting a block factor past J lets it pass through projection on either side.
- 183–198. Bundle both multiplication rules and deduce inverse closure by commutation with integer powers.
- 199–232. Explain optional block restrictions on the extension. For the default IsHolOfWeight, sum the analytic extensions with fixed complex coefficients at common weight.
- 233–254. Multiply extensions to add weights. Injectivity gives nonzero triangular diagonals for integer power addition.
- 255–273. With block dominance for o and upper b, entries bᵢⱼ vanish if wᵢ<wⱼ. Use block vanishing across signs and trichotomy of the injective order within signs.
- 274–290. Thus every threshold minor of xb splits and equals the corresponding minor of diag(bᵢᵢ)x. The full determinant also agrees, giving right equivariance by diagChar.
- 291–312. Transpose for the left rule with b triangular for −o, keeping dominance for o. CasimirEigenfunction 276–285 uses both rules on numerator and denominator before cancelling characters.

## Lib/General/LinearAlgebra/PolarDecomposition.lean | 1–241

- 1–39. Import compact minor rules and Weil data. Separate weighted Gram–Schmidt, CM tight frames, sign-group polar factors and a Hermitian rescaling fact.
- 40–59. A left inverse makes X injective, so the Euclidean inner product pulls back. Refine column weights to a total order by breaking ties.
- 60–76. Gram–Schmidt in this inner product gives G with XG orthonormal. The refined order forces the required triangular zeros and (XG)ᴴX is a left inverse to G.
- 77–103. Define the finite image via α⁻¹ and impose lattice membership plus the weighted CM frame identity with scalar M.
- 104–112. Replace multiplicities by a family of repeated vectors indexed by a dependent sum. This preserves the frame bound.
- 113–138. Put P=gᴴg and L=log P by continuous functional calculus. The sign-group inverse formula fixes P under conjugated adjoint followed by inversion.
- 139–157. Logarithm of the exponential on self-adjoint matrices yields the Lie condition for L. Then z=exp(L/2) is positive definite with z²=P and k=gz⁻¹ lies in K. SquareIntegrability 263 and KernelFixes 387 use this split.
- 158–172. Upper hemicontinuity of the real spectrum keeps z+zᴴ strictly positive nearby. PsiKTypes 335–340 uses openness together with compactness.
- 173–191. Principal submatrices of accretive matrices have nonzero determinant. All normalized threshold factors survive and invertible congruences preserve accretivity.
- 192–203. Accretivity of k⁻¹z forces both determinants nonzero. Congruence by its inverse gives the adjoint of that inverse, which shares its Hermitian part.
- 204–220. With B the block projection, g⁻¹B=(1+g⁻¹g⁻ᴴ)/2 is positive definite. Invert to obtain det B≠0 and accretivity of B⁻¹g.
- 221–241. Failure of negative semidefiniteness on a subspace supplies a positive real value. Rescale its vector by the reciprocal square root to represent one.

## Lib/DiscreteSeries/Holomorphic/HighestVectorExtension.lean | 1–777

- 1–59. Import mean value and polar results. Distinguish the sign group ε from the optional block restriction ε′ on the extension.
- 60–85. For k in K use functional calculus with i arg on its finite unit-circle spectrum. The logarithm is skew, commutes with J, and exponentiates back to k.
- 86–109. Combine with the positive exponential in polar decomposition for two exponentials in the full group. Introduce the local chart problem.
- 110–134. Mask the strictly lower within-block entries. For N that mask plus a scaled diagonal, N−JNᴴJ satisfies the sign Lie equation by cancellation.
- 135–159. Require E(0)=1 with strict identity derivative and L reproducing the lower mask. The map E(Lx)(1+(1−L)x) has strict derivative L+(1−L)=id.
- 160–181. Take a real local inverse ψ. Nearby invertibility makes both factors units. For block inputs pull out the first block inverse, then use the mask identity inside blocks for triangularity of the second factor.
- 182–200. Integrate the continuous family of complex-linear ray derivatives along segments. The fundamental theorem and derivative of the segment integral give a complex Fréchet derivative at zero.
- 201–221. Continuity of weighted minors on invertible families makes the compact square integral finite. Value one at identity and positivity on open sets give strict positivity.
- 222–250. The circle diagonal is triangular and invertible. For ε′=1 use a product of exponential paths, and for ε′=ε exponentiate a single block logarithm.
- 251–278. Without block restriction, taking b=1 gives continuity everywhere. Computing the extension twice on right torus translates extracts the product character.
- 279–298. For invertible a, use the same minor formula on matrices for the extension of translated minors. Block dominance gives right equivariance. PsiKTypes 268 applies this at a=k.
- 299–319. A triangular sign-unitary has triangular inverse equal to its signed adjoint. Thus off-diagonal entries vanish and the diagonal has modulus one, hence admits real angles.
- 320–338. For highest vectors with parameter −o, each off-diagonal term of a block upper triangular action vanishes by the mask, triangularity or the raising condition. Only the diagonal weight remains.
- 339–367. Write a triangular group element as a diagonal exponential. Multiply the coefficient along its real path by a compensating exponential to get zero derivative. Endpoint comparison gives the character law.
- 368–383. Two factorizations differ by a triangular group element. Its coefficient law combines with diagonal multiplicativity, making the proposed extension value independent of the choice.
- 384–410. For zero diagonal correction the exponential stays block diagonal. The signed adjoint term is strictly upper triangular within blocks and kills the highest vector.
- 411–443. The lower mask is recovered exactly. Coefficient continuity gives a continuous complex-linear derivative family using that mask, and the real ray rule now proves complex differentiability at zero.
- 444–468. For each place choose a value consistent with every triangular factorization of the projected matrix. The extension only needs analytic control at admissible products.
- 469–492. Use E=exp and the real Lie part in the chart. At 1 the real identity derivative of ψ is also complex linear. Shift any factored point to 1 to obtain nearby factorizations.
- 493–516. Zero diagonal of the Lie part lets the triangular character use diag(1+Z). The local expression is differentiable at the centered point. Repeat nearby and combine by the continuous multilinear form for analyticity, used at KernelFixes 111.
- 517–537. Circle factorization records an entire curve starting at 1, a fixed block triangular b with character equal to the minor product, and a boundary identity.
- 538–565. Conjugation by diag(s^o) gives positive integer powers on retained entries. The unit lower factor is triangular for −o and has determinant one.
- 566–591. Use the chart again with E(Z)=1+Z and L the lower mask. Compactness of the closed disc gives uniform containment of the polynomial curve in any prescribed neighborhood of 1 for nearby inputs.
- 592–620. Apply both triangular minor rules to remove the lower unipotent factor and evaluate b. Assemble the circle identity. PsiKTypes 340 uses this local result with order −o for accretivity.
- 621–644. For an already factored tuple assume analyticity of the extension along the closed disc and of q nearby. The product β of the triangular characters is nonzero.
- 645–663. On the circle write A=(dg)(db)⁻¹. The inverse diagonal formula turns extension equivariance into the inverse circle character times β⁻¹.
- 664–675. Apply the imported mean value identity to qβF′(A). At the center A=1, so the result is q(0) times the product of minors times F(1).
- 676–707. For arbitrary admissible g with ε′=1 or ε, connect each component to 1 by an analytic path and set up the two functions of the path parameter.
- 708–722. The imported analytic-family integral handles the circle parameter, while minors are analytic along each path. The identity theorem reduces equality to a neighborhood of zero.
- 723–740. Keep all local factor curves in a product neighborhood of analyticity for F′. Apply the local mean there. The continued identity, used at PsiKTypes 274, needs no global triangular chart.
- 741–767. For one copy and a separately assumed continuous F, left circle translation supplies the inverse character through the conjugate minor. Take q constant at that conjugate value.
- 768–777. Compact integrability and left Haar invariance replace the K integral by its circle average. This gives kTypeNormSq times F(1) at KernelFixes 114 and feeds the two compact averages at 361–370.
