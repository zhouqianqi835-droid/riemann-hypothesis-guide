## Lib/DiscreteSeries/FlenstedJensen/Defs.lean | 1–433

- 1–48. Introduce doubled parameters and point forward to distinct results on K-types, rigidity and holomorphic extension. These are definitions here.
- 49–86. Form the real submodule XᴴJ + JX = 0 and exponentiate the intertwining identity JX = −XᴴJ to land in U(J).
- 87–112. Multiply principal minors on upper level sets, dividing by det g at nonpositive levels. Define 500n³+A, twice rho by signed counts, integer division in λ+ρ and the Weyl product.
- 113–146. Intersect with U(1 matrix) for compact K with normalized Haar. Project to equal-sign entries. The parameter type alone imposes no conditions.
- 147–171. Set the K norm square and require distinct entries, parity n−1 and separation 2h across unlike signs for HasGap h.
- 172–188. Define Λ and κ. Normalize the K integral with numerator mΛ(gk) conjugate mΛ(k) and denominator m_{−λ−ρ}(kᴴzk) by the K norm square of mΛ.
- 189–206. Evaluate at the block part a and a⁻¹g. Formal degree inverts the group square integral and multiplies conjugate c in the kernel. Positivity needs proof.
- 207–233. Count negatives, complementary under negation and additive across a sum of index types.
- 234–252. Equal total and negative counts identify both sign fibers by cardinality, hence give a sign-preserving bijection.
- 253–280. Bound each twice-rho count difference by n and reverse its sign under negating the order.
- 281–303. Distinctness partitions indices into below, above and self. Parity now makes division by two exact.
- 304–325. Split both counts by equal and unequal signs to derive 2Λ = l + 2ρₙ − 2ρ꜀.
- 326–348. Use two bounds by n to get |Λ| ≤ L+n from |l| ≤ L. Reduce the requested gap or pass to all positive signs.
- 349–363. Negation preserves regularity, parity and distance. The doubled formula then shows Λ changes sign.
- 364–403. Specify diagonal characters, triangularity with nonzero determinant, dominance within signs, positive-first order, directed holomorphic gap and the centralizer.
- 404–433. Require one extension analytic at every allowed hb and transforming by the product character. Define shifted minor quotients, tuple products and the circle diagonal.

## Lib/DiscreteSeries/Rigidity/RepresentationsAndCasimirs.lean | 1–462

- 1–47. Separate algebraic gl actions, group representations and the signed inner product bound. The weight estimate concerns nonzero highest vectors.
- 48–80. Require a linear bracket map. The group hypotheses include orbit continuity, polynomial growth and an invariant positive definite bounded Hermitian form.
- 81–102. Restrict to invariant subspaces and relate action to the orbit derivative along a linear map at time zero.
- 103–127. Highest means diagonal weight and killed by compact raisers, allowing zero. Test the cone with all reversing integer orders. Coefficient derivatives must hold at every time.
- 128–167. Sum ordered Eab Eba on related pairs. All positive signs give full Ω. Record signed adjoints, a lower quadratic bound and compact eigenvalue formula.
- 168–190. Twist via conjugation and multiply operators in list order. Start filtration with compact closure under algebraic operations, adjoining every one-step image at each successor.
- 191–223. Expand by matrix units and derive the swap rule with two Kronecker corrections from bracket preservation.
- 224–247. In the commutator of a weighted double sum, middle D commutes and matching signs make both corrections cancel. Specialize to compact Casimir.
- 248–269. Expand twisted factors, reorder sums and contract twice against g⁻¹ to recover full Ω.
- 270–298. The filtration increases, each E advances at most one, and compact E stays in the same layer by commuting past the outer generator.
- 299–329. A stable eigenspace propagates the compact scalar on layer zero. Use constant signs to restrict the full action and propagate its scalar throughout the generated module.
- 330–352. Read highest conditions directly from the action on equal-sign pairs with l_b ≤ l_a.
- 353–387. Split a symmetric relation into diagonal and two strict orders, commute one order and swap indices. The diagonal correction is twice rho and the remaining ordered part doubles.
- 388–410. Compact raising on the right kills the remainder on highest vectors. Signed adjoints turn general Casimir pairings into signed sums of norm squares.
- 411–433. At weight Λ+ν, split Ω into compact and noncompact terms. Order the latter by −l to isolate a scalar sum plus twice a remainder.
- 434–443. Opposite signs make the remainder pairing nonpositive. Cancel the nonzero vector’s positive norm square to bound κ by the scalar sum.
- 444–462. Rewrite each scalar as ν(ν+l)+Λ(l−Λ). Use the square (l−2Λ)² and the rho bound, then sum to obtain |ν|²+l·ν ≥ −n³.

## Lib/DiscreteSeries/FlenstedJensen/RightDerivatives.lean | 1–508

- 1–54. Use restrictions of real-smooth matrix functions and smooth compactly supported bumps. Smoothing will put derivatives on the bump.
- 55–97. Form the smooth submodule. The matrix topology gives continuity of expU for a Hermitian involution and the exponential curve has velocity g exp(tY)Y.
- 98–138. Define SmoothU by restriction. Conjugate the quotient action through the range equivalence for a stable kernel and check linearity and bracket on representatives.
- 139–158. The descended action sends an image to the image of its derivative. Package existence with this rule.
- 159–178. The skew part relative to J of X, plus i times that of −iX, reconstructs X.
- 179–212. Differentiate along xY in the ambient real space. Combine two such operators and expand a complex scalar to check complex linearity in X.
- 213–236. Identify the commutator via the vector field bracket and simplify the split components. Display the resulting derivative.
- 237–267. If restriction vanishes, differentiate along every g exp(tY) at zero. The real parts both vanish, so the action descends to SmoothU.
- 268–304. Continuity comes from an extension. A curve with velocity γX has real Lie direction by the form relation, giving the chain rule and its exponential case.
- 305–321. For a complex differentiable extension at g compare real derivatives at zero then split X to obtain D(gX).
- 322–348. Differentiate a local composition with a continuous linear form at all nearby points using exponential paths and uniqueness.
- 349–377. A bump is a compactly supported SmoothU scalar. Locality with the zero functional keeps its derivative supported in the same compact set.
- 378–410. Control translated bump differences using a Lipschitz extension on (supp α)N⁻¹N. Outside ((supp α)N⁻¹)⁻¹ both terms vanish.
- 411–435. Inverted support stays compact, giving integrability against continuous F. Left invariance changes ∫α(y⁻¹)F(gy) to ∫α(y⁻¹g)F(y).
- 436–463. Choose a compact neighborhood of the curve value and bound the local difference quotient by an indicator times C L ‖F(y)‖ ‖y⁻¹‖.
- 464–485. Differentiate the translated bump pointwise. Compact domination, integrability and measurability justify passing the derivative under the integral.
- 486–508. Given a smooth representative of the smear, compare exponential derivatives then complexify to move arbitrary right derivatives onto the bump.

## Lib/DiscreteSeries/FlenstedJensen/FlagDensities.lean | 1–794

- 1–52. Aim to transfer flag densities between signatures using two inequalities. Import triangular matrix and chart machinery.
- 53–87. Define GB and covariance by the squared modulus of the twice-rho character. A triangular group element is diagonal unitary, so positive diagonal ratios force uniqueness.
- 88–102. Expand b y b⁻¹ at a chosen entry. If deeper entries vanish, triangularity leaves only diagonal multipliers.
- 103–128. Compute real skew coordinates of the projected matrix for both strict orders and the diagonal using J² = 1.
- 129–149. Recover either off-diagonal coordinate from a lower entry of skewOfReal and the diagonal from its imaginary part.
- 150–170. Split each later-to-earlier ratio into two row factors. Reindexing gives the square of the twice-rho product.
- 171–204. Order basis pairs by distance and break ties by ordered indices. A basis column and its transpose vanish farther down, giving explicit conjugation at sufficient depth.
- 205–231. Compute entries on and below the diagonal. Triangularity reduces the absolute Jacobian to the product of positive ratios, independent of signs.
- 232–244. Absorb diagonal phases into the group factor so the triangular factor has positive real diagonal.
- 245–269. Use the imported Borel chart with lower Lie projection. Accretivity near identity gives positivity on the triangular diagonal.
- 270–286. Transport the chart from identity via g⁻¹x c⁻¹ to show GB contains a neighborhood of gc.
- 287–324. Uniqueness identifies the local unitary factor by the transported exponential. Differentiate to get Φ L(Φ⁻¹ Z B⁻¹).
- 325–364. For x c = u b compose logarithmic derivatives using b-conjugation and sign matrices. Skew coordinates and determinant multiplicativity supply the modulus factor.
- 365–395. Choose positive triangular factors on the orbit. In the Cayley domain, injectivity of the unitary factor map follows by reversing the factorization and using chart injectivity.
- 396–413. Multiply Cayley density by the character norm square and use the imported chart inequality with a scalar rotation.
- 414–433. Pull the orbit indicator and density through the factorization. Left invariance removes the rotation and gives the positive-part inequality.
- 434–471. Gram-Schmidt covers all invertibles for the compact signature. Apply the inequality also with inverse translate and swapped signs to get equality.
- 472–506. Transfer the norm to an integral over part of the compact group with finite bound. Separate complex values by real functionals and compare positive and negative parts.
- 507–549. Take x = 1 for integrability and complementary set subtraction. For the compact signature the translated orbit restriction is vacuous for any invertible x.
- 550–603. Reindex a two-block matrix along the sign partition and check multiplication, determinant, identity, adjoint and entries.
- 604–641. Block matrices commute with J, preserve the form for unitary blocks, assemble triangular factors and split diagonal characters.
- 642–674. Extract both blocks from a commuting matrix and construct the continuous homomorphism from the product of unitary groups into K.
- 675–701. Unitarity of each block gives surjectivity. Normalized product Haar pushes to Haar on K and yields the double integral.
- 702–717. A counting bijection identifies twice rho in each block ordered by −l with the restriction of −2ρ꜀.
- 718–760. Assume continuity on invertible block matrices and right covariance for the triangular order −l. Rewrite that rule as a product of block characters.
- 761–794. Apply the compact invariance theorem separately to both variables. Swap integrals on the compact product to remove both invertible left multipliers.

## Lib/DiscreteSeries/FlenstedJensen/CasimirEigenfunction.lean | 1–848

- 1–69. Outline analytic dependence, independence of admissible block factors and the full Casimir formula via lowest-weight germs.
- 70–86. Compare signed counts termwise, strictly at the smaller index. Use analytic inversion at a unit.
- 87–120. The line 1+tEij stays invertible triangular for small t in a permitted direction. Differentiate its diagonal character, leaving weight i only for i=j.
- 121–150. Regard k and kᴴ as separate parameters on compact K. Accretivity after conjugation supplies the nonzero minor denominators for analytic dependence.
- 151–180. Taking the block part as analytic factor proves analyticity of c at group points even without a gap. Under HasGap, λ+ρ respects order and its negative is dominant for l.
- 181–207. Inject pairs (a,0),(a,1) via l_a and l_a−1 using parity. Their count inside a half-open interval bounds the adverse twice-rho difference and proves dominance of Λ for −l.
- 208–235. Define I(p,r) with denominator of weight λ+ρ at kᴴrg⁻¹pk. Inverting kᴴa⁻¹gk rewrites the original integral via I(a,1).
- 236–271. Adjoint preserves blocks and reverses triangularity. Establish dominance and determinant conditions for both numerator weights and the denominator.
- 272–296. Pull triangular characters from all three minors. Cancel the nonzero λ+ρ character and its conjugate, leaving the squared modulus at −2ρ꜀.
- 297–321. Check continuity by nonvanishing. Block flag invariance then identifies I(px,xᴴr) with I(p,r).
- 322–341. Use independent k and kᴴ parameters again for analyticity in (p,r) when rg⁻¹p is accretive.
- 342–377. Differentiate along x = 1+tY for real t. Polarize using iY to isolate the first component, then choose Y = p⁻¹X.
- 378–411. Accretivity of g⁻¹p persists on the segment between admissible factors. Its derivative calculation makes I(p,1) constant there.
- 412–437. Compare an arbitrary admissible block factor with the canonical one and state the two-sided splitting for g = p z qᴴ.
- 438–466. Use pq⁻¹ as block factor, transfer q by invariance, and rewrite qᴴg⁻¹p as z⁻¹ to recover the negative weight denominator.
- 467–503. Characterize splittable matrices by invertible block factors around an accretive middle. A fixed admissible factor works throughout a neighborhood.
- 504–539. Define splitCoeff by choice, zero outside. Independence gives both the fixed-factor and two-sided integral formulas.
- 540–569. Recover dsCoeff on the group and infer invertibility of both outside factors from the determinant of g.
- 570–596. Locally fix one admissible factor to obtain analyticity on the splitting domain. No assertion of analyticity across its boundary.
- 597–631. Replace p,q by b′p,bᴴq in the split integral. Oppositely triangular minor rules extract two Λ characters.
- 632–651. With both arguments accretive, factor 1 transfers the two characters back to Flensted-Jensen’s original integral.
- 652–686. Use a smooth partition on the closed group image subordinate to the analytic locus to build a global smooth extension and deduce continuity.
- 687–713. Enumerate by l and substitute doubled λ+ρ to identify κ with the all-compact eigenvalue for −l at weight λ+ρ.
- 714–750. In the integrand with fixed a, right translation by k t k⁻¹ acts on the denominator by the negative character. Differentiate its reciprocal for l_i ≤ l_j.
- 751–778. Send smooth functions through L to germs at g. Locality preserves the kernel so right differentiation acts on the range.
- 779–791. The twisted germ is highest for −l with constant signs. Twist invariance gives the full scalar, then evaluate at g.
- 792–824. Freeze the block part at g, choose a smooth representative of the local analytic family in C(K), and keep the needed identities near g.
- 825–848. Apply the germ argument at each k. The normalized K integral is continuous linear and commutes locally through both derivatives, giving Ωc = κc for any HasGap.

## Lib/DiscreteSeries/FlenstedJensen/PsiKTypes.lean | 1–495

- 1–56. Set out two K-projection cases for the explicit coefficient, leaving other in-cone shifts open.
- 57–86. Inversion conjugates principal minors and hence weight products, as does weight negation. At identity the numerator integrates to the positive K norm square so c(1)=1.
- 87–123. Apply the split formula to a positive definite middle and K end factors. Polar decomposition of g and its inverse yields conjugate integrands.
- 124–152. Negation reverses both Λ and λ+ρ, conjugating the polar integral while preserving the K norm.
- 153–182. For invertible block matrices use the imported holomorphic Schur relation to cancel the norm square. Thus c restricts to mΛ on K.
- 183–220. Choose −l for zero shift or a separating reversing order for shift outside the cone. Regularity forces the order injective.
- 221–237. The K integral against the conjugate weight minor is analytic in the last matrix near each group point by compact analytic dependence.
- 238–276. With N = o·(ν−Λ) nonnegative and accretivity on the disc, absorb sᴺ and reciprocal minors in an analytic q. Apply the imported circle mean formula.
- 277–310. Strip the triangular factor out of the denominator and extract the inverse Λ phase. At zero q vanishes for N positive and gives the desired product for ν=Λ.
- 311–346. Use compactness twice to arrange accretivity uniformly over K and the imported circle factorization for b sufficiently near 1.
- 347–365. Transfer both dominance conditions to the separating order. N vanishes exactly at the target weight.
- 366–398. Write a compact double integral in j=ak and k. The uniform accretivity makes its integrand continuous.
- 399–419. Average k along the diagonal circle. Recognize two normalized coefficient integrals and compute the original integrand using block part of x times a.
- 420–438. Right multiplication preserves product measure, so replace H by the separated mean. Apply Fubini and cancel the nonzero K norm square.
- 439–467. Continue the local formula along an imported analytic path from identity to b by real analytic uniqueness.
- 468–495. Specialize to Λ for the K norm square times c(x)c(b). For dominant ν with shift outside the cone, zero cannot be the shift and the projection vanishes.

## Lib/DiscreteSeries/Rigidity/HighestVectorsAndFiltration.lean | 1–937

- 1–66. Separate the large-gap compact Casimir growth result from the any-gap vanishing criterion for bounded coefficient maps.
- 67–89. Accumulate root increments along a word. Commuting a diagonal through Eab adds the corresponding coordinate of e_a−e_b.
- 90–120. On a nonzero finite-dimensional compact-stable space, commuting diagonals have joint weights in a finite set. Maximize the real pairing with l to kill raisers. The weights here can be complex.
- 121–152. One letter changes each coordinate by at most one. Induction computes the integral weight of every word applied to a highest vector.
- 153–179. To span a layer it suffices to include short words and be stable under compact lowering. Taking preimages for fixed sign pairs preserves this stability by the commutator rule.
- 180–204. At zero, classify compact generators on x to get full compact stability of the minimal lowering space. Prefixing a letter handles successors.
- 205–228. For finite generation reduce to layer zero. Span by words whose l-pairing drops at least their length, a property preserved by lowering.
- 229–257. The compact scalar bounds the squared weight of any nonzero such vector via diagonal terms. Expand |l+μ|² to bound length and deduce finiteness.
- 258–295. Represent sums of inner products by a commuting D. Signed adjoints and weighted commutator cancellation preserve this form when adjoining all matrix units.
- 296–313. Move a compact factor across D by commutation and across the inner product by adjoint, splitting compact Casimir into a sum of pairings.
- 314–345. Compress αDΩ_K−βD to finite stable U. Symmetry and a spectral basis reduce the desired form bound to nonnegativity of each eigenvalue.
- 346–368. The compressed eigenspace is compact-stable by commutation and adjoints. Its highest z must pair nontrivially with a short word or z⊥ would contain the layer and z.
- 369–386. Self-adjoint diagonals identify z’s weight with the integer word weight. Pair the compressed equation with z to transfer the assumed scalar bound.
- 387–414. Matrix expansion advances at most one layer. For initial coordinates bounded by L every short word has compact scalar at most n(L+s)(L+s+n).
- 415–443. Take α=−1 for an upper bound. The sum of all squared action norms is the pairing with 2Ω_K−Ω, controlled using κ ≥ −n³/4.
- 444–473. Bound entries by operator norm and apply Cauchy–Schwarz. Polynomial comparison gives action cost (n+1)⁴(L+1+s)‖X‖ per unit vector.
- 474–511. A word of length at most one detected outside layer zero must be a single noncompact letter. HasLargeGap gives |l_a−l_b| ≥ 1000n³.
- 512–529. The nonzero highest weight estimate gives l_a−l_b ≥ −n³−2, forcing the positive orientation. Expand the compact scalar and bound rho errors to gain at least 4n+2.
- 530–543. Signed adjoints send orthogonality to layer k+1 down to orthogonality to layer k.
- 544–581. For commuting P with kernel M₀⊥, only the M₁ component contributes. Separate projected norm sum N, cross term C and commutator square sum R.
- 582–609. On M₁ intersect M₀⊥ transfer the 4n+2 gain to the family PE. Each of the two commutator pieces contributes at most 2nN to the bound on R.
- 610–622. Expand the ordered product square as c_K(Λ)N + 2C + R after summing. The remaining gain forces N ≤ C.
- 623–648. Detection includes annihilation on M_k⊥, a converse assuming earlier orthogonality, cross terms and a bound with commutator squares subtracted.
- 649–681. Append matrix units to detectors. Earlier orthogonality shifts down, commutators vanish under J on M_{k+1}⊥ and adjoints recover the converse.
- 682–704. Add the previous level inequality and the cross terms. Expanding the new commutator squares increases the lower scalar by two.
- 705–744. Start detection with orthogonal projection onto finite M₀. It commutes with compact generators, satisfies the scalar equality there and inherits the cross bound.
- 745–777. Induct on t. A nonzero detected component forces c_K(Λ)+2t ≤ θ ≤ c_K(Λ)+s. Thus t ≤ s suffices by monotonicity, while total annihilation gives orthogonality directly.
- 778–820. For any gap, a uniformly bounded coefficient map vanishing on all layers at identity vanishes on x everywhere if vanishing propagates along one exponential. Use the imported two-exponential decomposition.
- 821–845. Bound coefficients by exponential barriers indexed by m. At a contact point the global bound forces R+1+s < m decay(t), hence s < m.
- 846–865. Apply induction on m−s to the derivative in the next layer and compare to the barrier slope. Summability in m at time one forces the fixed value to vanish.
- 866–880. Shift the derivative at identity by the one-parameter group law and compose with a continuous linear map to get every-time coefficient derivatives.
- 881–906. The positive invariant form defines an isometric action in its own norm, with no completeness or equivalent topology asserted. Moving a group element across the form inverts it.
- 907–937. Differentiate the inverse identity to obtain skewness on real Lie directions. Combine the signed elementary combinations for scalars 1 and i to isolate the signed adjoint.

## Lib/DiscreteSeries/FlenstedJensen/SquareIntegrability.lean | 1–955

- 1–52. Outline decay from principal minors, the L² model and additional quantitative estimates with a bound on the parameter entries.
- 53–89. Implement right translation as a bounded operator via the opposite action. Measure preservation gives strong continuity and isometry, hence growth exponent zero.
- 90–130. Split the block determinant and use complementary minors to get the square of either sign minor in modulus. Block invertibility excludes zero.
- 131–153. Polar decomposition removes the K factor. Functional calculus on z writes the block part as (z+z⁻¹)/2.
- 154–172. The spectrum contains the norm and its reciprocal for nonempty n. Retain these factors, each at least one, handling coincidence to get (‖g‖/2)² ≤ |det a|.
- 173–192. Positive definite submatrices have positive determinants, so each integer-weight product is positive.
- 193–215. For nested level sets with single-sign difference, apply Fischer to the block part, replace the difference minor by a complementary minor of g, then apply Fischer again.
- 216–240. Shift μ = λ+ρ uniformly by c ≤ h. The shift contributes a determinant power, and positivity permits cancelling mμ(a).
- 241–255. Truncate products to a common integer interval. The gap forces every crossing set to have one sign. Complementary minors give |det a|ᶜ ≤ |m_{−μ}(g)|² for positive definite g.
- 256–283. Transport this denominator lower bound by polar decomposition and K conjugation. Bound the numerator by the mean of two squared minors.
- 284–308. Both squares integrate to the same positive normalization. Obtain |cλ(g)|² |det a|ᶜ ≤ 1 and then decay (2/‖g‖)ᶜ for nonempty n.
- 309–339. Use the constant-sign layer zero of smooth right derivatives to generate DsModule with distinguished generator cλ.
- 340–358. For a right triangular block multiplier, inverse substitution in the negative-parameter formula leaves exactly its Λ character.
- 359–393. The holomorphic extension c_{−λ}(y⁻¹) agrees on the group. Differentiate its equivariance to prove the generator highest. Zero decay exponent gives the uniform bound one.
- 394–425. With large gap and nonempty n, transfer K averaging between an integrable weight and a bounded coefficient. Cancel the K norm to extract cλ(x) for weights satisfying the projection identity.
- 426–451. Build β(g)=b(ggᴴ)²cλ(g) from a smooth matrix bump at zero. The operator norm identity bounds support and an extension supplies smoothness.
- 452–470. In β(g⁻¹) the cutoff survives left K translation unchanged. The lowest projection gives its type and compact support yields an exact scalar smear of cλ.
- 471–484. Inversion makes the scalar an integral of cutoff squared times |cλ|², positive at identity. Remove the nonzero scalar in the range and use rightDeriv_smear for stability under all derivatives.
- 485–506. Each generated function thus inherits decay with a finite weighted bump integral as constant, using ‖g‖ ≤ ‖gy‖ ‖y⁻¹‖.
- 507–528. Imported Haar decay applies above 8n². Reserve 8n²+1 powers after absorbing a weight of exponent C ≤ A+1 within 500n³+A.
- 529–559. Zero moment yields L¹ and boundedness gives L². Continuity and c(1)=1 give positive formal degree. Apply the negative parameter estimate to kernel moments.
- 560–580. Use c(g⁻¹) as the averaging weight, substitute a⁻¹/g to move the other translate and cancel the square integral against the degree for Schur orthogonality.
- 581–609. Scale the L² inclusion by the square root of the degree. Translated inner products now carry the full degree and the generator orbit is continuous.
- 610–641. Test the smeared orbit against dense simple functions. Their integrability, compact bump and bounded c justify exchanging integrals and identifying the translated L² vector.
- 642–653. Differentiate the L² smear and the scalar smear using the same bump derivative to identify the derived action.
- 654–683. Apply Schur to the generator, then smear to reproduce every module function as its own coefficient against that generator.
- 684–709. Pointwise reproduction gives injectivity and permits pulling back the inner product. At identity the generator has squared norm one.
- 710–749. Cauchy–Schwarz bounds evaluation. Derived signed adjoints and propagation of the exact Casimir scalar supply IsUnitaryCasimirGe.
- 750–780. For |l| ≤ L, apply the layer-zero action estimate and |Λ| ≤ L+n to bound each right derivative uniformly.
- 781–808. Check the rational curve preserves the form by clearing a unit denominator, with a separate nonunit branch. Far from identity use |c| ≤ 1 twice.
- 809–837. Near identity, bound the inverse denominator by two via geometric series and differentiate the inverse in the curve.
- 838–860. The curve norm is at most three and velocity at most 4‖g−1‖. Use the right logarithmic direction and mean value bound to obtain constant 100(n+L+1)⁵.
- 861–873. Radius 1/(200β⁵) for β ≥ n+L+1 keeps c within one half of one.
- 874–900. Under assumed square integrability after a homomorphism, bound small-ball mass by ∫4|c|² and invoke the imported covering estimate for larger balls.
- 901–927. Degree scaling preserves integrability above 8n². Specialize ball mass to the group itself with factor 4/degree.
- 928–955. Integrating by layers costs at most two since c ≤ 2(c−4n²). Cancel degree to get the stated full integral bound 8(2000(n+L+1)⁶)^(2n²)2ᶜ.

## Lib/DiscreteSeries/Rigidity/KernelFixes.lean | 1–623

- 1–58. Distinguish the integrated operator, projection tests, rigidity and fixation. The acting representation has growth exponent A and the main gap is 500n³+A.
- 59–83. Kernel continuity and conjugation under parameter negation follow from c. Define the operator by strong integration and set up the weighted moment.
- 84–115. Strict positive real part gives a positive integral under integrability and nonzero measure. The imported holomorphic projection applied to coefficients gives the compact highest-vector average.
- 116–136. Remove the power from the orbit using polynomial growth. Weighted L¹ then suffices to move continuous linear maps through the integrated action on complete spaces.
- 137–162. Combine integrability, inverse symmetry and nonzero degree with Schur at y⁻¹,x. The second kernel argument is (zx)⁻¹y, yielding the minimal idempotent identity.
- 163–178. Smear c to itself and evaluate at g⁻¹. Inverse symmetry gives ∫α(x⁻¹)e(x⁻¹g)=e(g), with the inverse-argument bump on the left.
- 179–204. Integrate functions in the negative-parameter generated module against π. Their A moments ensure integrability and linearity.
- 205–227. Differentiate the scalar times orbit along right exponential paths. Integrate over time and group, using right invariance to cancel endpoints.
- 228–240. Multiply by the formal degree to obtain π(e) at the negative generator and extend the minus-sign integration rule to complex directions.
- 241–264. Two transfers reverse each pair of matrix units and cancel signs. Swap the sum indices and use κ(−l)=κ(l) for the projected Casimir equation.
- 265–281. Signed adjoints and the raising commutator express the lowering norm square as the weight difference times B(ιv,ιv). Nonzero image gives dominance.
- 282–309. Assume a nonzero projected translate, ensuring ιv ≠ 0. Compare the positive K norm multiplier on the vector with the zero average on c outside Λ plus the cone.
- 310–334. In the invariant norm matrix coefficients are bounded. Exchange the K integral with the integrable generator and divide by the positive K norm square.
- 335–344. Pair the projected translate with itself. The weighted kernel moment permits integration through B and inversion reduces the result to the vanishing integral, contradicting positivity.
- 345–370. For highest weight Λ assume strictly positive coefficient at every positive definite z. Derive compact averages on both sides using conjugate symmetry.
- 371–389. The A moment makes the pairing integrable. Two-sided K translation preserves its integral and polar decomposition reduces positivity to each averaged value.
- 390–408. Substitute the conjugate polar formula. Positivity of the denominator and compact continuity give integrability over the three compact factors.
- 409–431. Translate the two K variables by κu and u. The two compact projection identities leave a positive multiple of the coefficient at u⁻¹zu. Swap integrals and take strictly positive real parts.
- 432–458. Build the componentwise action on the orthogonal sum. Signed adjoints and lower Casimir bounds add.
- 459–489. Realize B as an inner product. Signed adjoints make the kernel of j∘ι stable, so the action descends without requiring ι injective.
- 490–505. Carry adjoints to the generated submodule. The imaged eigenvector equation propagates scalar c there and c ≥ κ gives the required bound.
- 506–534. For rigidity assume highest weight Λ and the exact scalar equation after ι. Pass to the generated image inside the invariant norm without requiring completeness.
- 535–553. Pair x with t times the model generator. The vector for t = −⟨x,x⟩ is orthogonal to the t=1 vector and its compact lowerings. The compact scalar spreads orthogonality from layer zero to every layer.
- 554–575. Subtract the scaled model evaluation from the representation coefficient. Derived actions give the coefficient rule, and isometry plus the evaluation bound gives uniform control.
- 576–593. At identity this difference is pairing with the orthogonal vector by model reproduction. The bounded coefficient vanishing theorem gives B(ιv,π(g)ιv)=B(ιv,ιv)cλ(g).
- 594–611. Assume weighted integrability and f*e=e with f on the left. Evaluate at g⁻¹ and cancel the positive degree to get ∫f(y)cλ(gy)=cλ(g).
- 612–623. Conjugate the defect pairing and move the group action through B. Rigidity and the last integral kill each orbit pairing. Integrate once more to kill the defect’s self-pairing, forcing fixation.
