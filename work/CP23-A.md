## Lib/DiscreteSeries/FlenstedJensen/Defs.lean | 1–433

- 1–65. Import the Cayley chart and announce the coefficient, rigidity and holomorphic applications proved elsewhere.
- 66–97. Exponentiate JX=−XᴴJ to land in U(J). Define weightMinors by threshold minors divided by det for nonpositive levels, and the gap threshold 500n³+A.
- 98–124. Count lower minus higher related entries for 2ρ. Use floor division in λ+ρ, define the Weyl product and take mass-one Haar on the compact intersection K.
- 125–158. Mask unequal-sign entries by a continuous linear map. HCParam is a bare integer function, with compact reinterpretation and a squared minor norm over K.
- 159–179. HasGap adds injectivity, parity n−1 and separation 2h across signs. Set Λ=λ+ρ−2ρ_c and κ from differences of squares divided by four.
- 180–206. Normalize the K integral with denominator minor of weight −λ−ρ and squared K norm. Evaluate at the block part a and a⁻¹g. Degree is reciprocal squared mass and kernel degree times conjugate coefficient. Positivity remains to prove.
- 207–252. Count negative signs on negation and sums. Equal total sizes and equal negative counts identify both sign fibers, giving an index equivalence.
- 253–292. Bound each 2ρ entry by n and negate by swapping inequalities. Injectivity partitions the indices around i into two strict sides and i itself.
- 293–325. Parity makes division by two exact. Splitting both counts by sign gives 2Λ=l+2ρ_n−2ρ_c.
- 326–363. Deduce |Λ|≤L+n from |l|≤L. Pass gaps to smaller bounds, all positive signs and negation. Negation reverses Λ as well.
- 364–403. Specify diagonal powers, invertible triangularity, dominance within signs, positive-first orders, the directed holomorphic gap and the centralizer algebra.
- 404–433. Require analytic extension at hb with Borel character, optionally on blocks. Shift positive coordinates for a quotient of minors, multiply over places and embed circle tuples diagonally.

## Lib/DiscreteSeries/Rigidity/RepresentationsAndCasimirs.lean | 1–462

- 1–53. Outline the sign split of matrix units, the chosen raising order and the prospective lower bound on weight displacements.
- 54–81. Require a bracket-preserving linear action. Group representations have continuous orbits, an invariant positive Hermitian form and an independent operator growth estimate.
- 82–113. Restrict to stable submodules and define differentiation at zero along expU. Diagonal eigenvalues and vanishing compact raisers allow zero as K-highest.
- 114–141. Test the root cone against all order-reversing integer vectors. Coefficient maps differentiate at every real t. Filter E_ab E_ba by a relation to obtain Casimirs.
- 142–168. IsUnitaryCasimirGe separately assumes signed adjoints and a quadratic lower bound for the full operator. Define the integer compact scalar.
- 169–190. Twist by matrix conjugation and multiply words in list order. Start the filtration with compact closure of x under the action in the algebraic sense, then adjoin all single steps.
- 191–223. Expand matrices by units. Bracket preservation allows swapping two operators with the two delta correction terms.
- 224–247. Expand the commutator through E_cd D E_dc. Equal signs at a,b and commutation with D cancel the weighted sum. Specialize to compact Casimir.
- 248–269. Expand twisted units and contract both indices against the inverse. Full Casimir survives arbitrary GL conjugation.
- 270–298. The filtration increases and contains x. Arbitrary units cost one step while compact units preserve each step by commuting past the outer generator.
- 299–329. The compact eigenspace is stable and contains step zero when it contains x. Constant signs give the restricted generated module and propagate a full scalar there.
- 330–352. Recover K-highest from the action on the weakly ordered equal-sign pairs by separating the diagonal.
- 353–387. For symmetric r and injective l split diagonal and both strict orientations. Swap one half by symmetry, collecting diagonal commutators into 2ρ_r and doubling the other half.
- 388–410. Compact raisers kill the remaining products on a highest vector. Signed adjoints separately express arbitrary Casimir pairings as signed squared norms.
- 411–433. On weight Λ+ν split the full operator and order the noncompact part using −l. Obtain a scalar sum and twice a noncompact remainder.
- 434–445. Opposite signs make that remainder nonpositive in the pairing. Apply the full lower bound and cancel the strictly positive squared norm using x≠0.
- 446–462. Rewrite each scalar as ν(ν+l)+Λ(l−Λ). Complete the square and bound 2ρ entrywise to deduce Σν(ν+l)≥−n³.

## Lib/DiscreteSeries/FlenstedJensen/RightDerivatives.lean | 1–508

- 1–71. Import Haar, representation and integration results. Package ambient real-smooth E-valued functions as a complex submodule and extract differentiability.
- 72–112. Check expU at zero, continuity and the derivative of g exp(tY). Define SmoothU as the range of ambient restriction.
- 113–158. Transport a Lie action through quotient by a stable kernel onto a range. Test linearity and brackets on representatives, recording the intertwining equation.
- 159–192. Take half the skew part relative to J on X and −iX to recover X as Y₁+iY₂. Real differentiation along xY preserves smoothness and is linear in f.
- 193–226. Combine these real directions complex linearly. The vector-field bracket formula on smooth functions reduces the commutator law to matrix identities.
- 227–267. A restriction vanishing identically has zero derivative along each group exponential. Both real components vanish, so rightDeriv descends independently of extension.
- 268–304. SmoothU functions are continuous. A group curve with velocity γX forces X into the real form by the logarithmic derivative identity. Apply the chain rule, including exponential curves.
- 305–321. At a point with a complex differentiable extension, compare derivatives along exponentials and extend by linearity to get D(gX).
- 322–348. Differentiate a local equality through a continuous linear form along nearby real directions, then complexify to retain equality of germs.
- 349–377. Bumps impose compact support on SmoothU. Apply locality with the zero functional off the support to restrict the action.
- 378–410. For g,g₀ in N the translated bump difference vanishes outside (supp α · N⁻¹)⁻¹. Inside, use the extension Lipschitz bound and matrix submultiplicativity.
- 411–435. Compact inverse support makes α(y⁻¹)F(gy) integrable for continuous F, giving linear smear. Left invariance turns it into α(y⁻¹g)F(y) under the integral.
- 436–463. Choose a compact neighborhood of the curve value and a uniform Lipschitz constant on the enlarged support. Combine the indicator estimate with the velocity bound.
- 464–485. Differentiate the bump along y⁻¹γ, verify integrability and measurability, then use imported local dominated differentiation to identify the derivative as smear with bumpDeriv.
- 486–508. Given smear F α=f with f already smooth, compare exponential derivatives at zero and extend to complex X. This conclusion requires the supplied smooth representative.

## Lib/DiscreteSeries/FlenstedJensen/FlagDensities.lean | 1–794

- 1–52. Import HighestVectorExtension. Plan the transfer of flag integrals across signatures by applying one inequality in both directions.
- 53–87. Define the orbit GB and the density law with squared modulus of the 2ρ character. Two factorizations with positive diagonal ratios differ by a triangular unitary, whose positive phases equal one.
- 88–102. In byb⁻¹ only the diagonal multiplier contributes at an entry if y vanishes further below, by triangularity and injectivity of the order.
- 103–148. Compute skew coordinates of J times the Lie projection in three order cases. Recover real coordinates of skewOfReal by combining real and imaginary parts.
- 149–170. Factor each later-to-earlier diagonal ratio into two ordered terms. The row exponents count 2ρ, and transposing the product produces its square.
- 171–205. Order coordinate pairs by absolute distance then by their indices under o. Positive diagonal entries are real. A skew basis column vanishes beyond its distance, fixing the conjugation multiplier there and at equality.
- 206–231. Compute entries on and below the real transformation diagonal. The matrix is upper triangular, and taking absolute values removes signs to give the squared character.
- 232–269. Absorb diagonal phases into the group factor. Use the imported Borel chart and local accretivity to obtain positive diagonal near identity, with chart derivative identity.
- 270–286. Translate the chart to gc by multiplying on each side by the respective inverse. Recombine to show every orbit point has a neighborhood inside GB.
- 287–324. Positive-diagonal uniqueness pins the chosen unitary factor locally to a translated exponential. Differentiate to get Φ(y)L(Φ(y)⁻¹ Z B(y)⁻¹).
- 325–364. For x c(y)=u b write the new logarithmic derivative using b conjugation and the two sign matrices. Composition multiplies the original Jacobian by the squared character.
- 365–396. Choose positive factors on the orbit and restrict Cayley coordinates to its translated preimage and valid denominators. Inverse-factor uniqueness and Cayley injectivity give injection.
- 397–413. Combine the two Jacobians and use the imported rotated chart inequality with matching volume normalization.
- 414–433. On the orbit the inverse translate lies in the reciprocal orbit and the density law supplies the Jacobian factor. Indicators vanish elsewhere. Undo the rotation by left invariance.
- 434–471. Gram–Schmidt covers all invertibles for compact signs. Apply the inequality to x and then to x⁻¹ with the translated density for equality of positive-part integrals.
- 472–506. Transfer the norm to a subset of a compact group to prove integrability under continuity on GL. Separate complex integrals by real functionals and their positive and negative parts.
- 507–549. At identity obtain an orbit integral and its compact-total-minus-complement version. For all positive signs the orbit covers GL, proving invariance for every invertible translate.
- 550–603. Assemble sign blocks by reindexing and check multiplication, determinant, identity, adjoints and each entry.
- 604–641. Block matrices commute with J, detect identity blockwise and preserve the form for unitary blocks. Combine Borel factors and split diagonal characters.
- 642–674. Extract blocks of a commuting matrix and show continuous assembly. Form a continuous homomorphism from the two compact groups to K.
- 675–701. Unitarity of each extracted block gives surjectivity. Haar probability pushes forward and compact integrability permits Fubini over the blocks.
- 702–717. Identify the count on a single sign subtype by a bijection, giving −2ρ_c when ordered by −l.
- 718–760. Assume a continuous density on invertible sign blocks with the −2ρ_c transformation law. Pull it back to the two GL factors and rewrite the character blockwise.
- 761–794. Freeze each variable to apply compact invariance separately. Decompose the translating matrix into invertible blocks, use compact Fubini and eliminate both translates.

## Lib/DiscreteSeries/FlenstedJensen/CasimirEigenfunction.lean | 1–848

- 1–69. Import flag integration. Plan to vary a splitting via analytic pairs, then freeze a block factor and differentiate the integrand in a conjugated basis.
- 70–86. Compare all signed counts with strict improvement at a to order 2ρ. Transfer analyticity of inversion at units to matrix inverse.
- 87–120. Restrict Borel equivariance to 1+tE_ij near zero, where the determinant stays nonzero. Differentiating the diagonal product gives the weight on the diagonal and zero elsewhere.
- 121–159. Treat k,kᴴ as auxiliary parameters. Accretivity after conjugation protects the denominator. Integrate the analytic family with the block part as analytic factor to obtain analyticity at group points for arbitrary l.
- 160–180. Under HasGap the ordering of λ+ρ agrees with l, making its negative dominant for l with constant signs.
- 181–207. Inject the eligible l_a and l_a−1 into the interval between equal-sign entries using parity. Count their contributions to the change in 2Λ−l to get K-dominance for −l.
- 208–245. Write the splitting integral with independent p,r and denominator of positive weight λ+ρ. Invert the accretive factor inside K conjugation to recover the original normalized formula at (a,1). Record adjoint rules.
- 246–272. Prepare the Borel density proof using dominance of Λ and λ+ρ for −l, invertibility from accretivity and opposite triangularity of the adjoint.
- 273–296. Extract characters from both numerator minors and both sides of the denominator. Cancel nonzero λ+ρ characters, leaving the squared modulus for −2ρ_c.
- 297–321. Check continuity on invertible blocks using accretivity. Replacing (p,r) by (px,xᴴr) translates y to xy, so the flag density theorem preserves the integral.
- 322–341. With r independent of p, encode K parameters as k,kᴴ and integrate analytically at pairs with rg⁻¹p accretive.
- 342–377. Polarize the vanishing derivative in (pY,Yᴴ) by testing iY. Real paths through invertible blocks supply this vanishing. Use Y=p⁻¹X to isolate (X,0).
- 378–411. Convexity of accretivity for g⁻¹p keeps the segment of block factors admissible. Integrate the zero derivative along it to prove independence of the normalized splitting.
- 412–435. Apply independence to the group coefficient with its canonical block part and state the two-sided product formula.
- 436–466. From g=pzqᴴ derive both determinants nonzero. Choose pq⁻¹ as factor, use invariance with q, and invert kᴴzk to convert the denominator back.
- 467–503. Equate existence of one admissible block factor with a two-sided invertible block splitting. One fixed factor works nearby by openness of accretivity.
- 504–539. Set splitCoeff to zero outside the product domain. Inside, independence removes the arbitrary choice and gives the normalized integral for pzqᴴ.
- 540–569. Restrict splitCoeff to the group and recover the two-sided formula there, with invertibility of the outer factors forced by the group determinant.
- 570–596. Freeze an admissible factor in a neighborhood and invoke analytic integration for holomorphicity inside the open set. No boundary assertion follows.
- 597–631. For lower left and upper right block factors in decreasing l order, replace p,q by b′p,bᴴq and extract the two Λ characters from the numerator.
- 632–651. On accretive y and b′yb the factor one is admissible at both points, transferring the triangular law to the original integral.
- 652–686. A smooth partition subordinate to the analytic locus and summing to one on the closed group supplies an ambient smooth representative and hence continuity.
- 687–713. Enumerate the indices increasingly by l. Substitute the doubled λ+ρ identity and reversed roots to identify κ with the all-compact scalar for −l at λ+ρ.
- 714–750. Multiplication by ktk⁻¹ acts through right multiplication by t in the denominator. Differentiate the reciprocal character for l_i≤l_j to obtain the conjugated lowest weight relations at k.
- 751–777. Apply a continuous linear functional to smooth functions and pass to germs. Locality gives a stable kernel, so derivatives act on the image.
- 778–791. In the twisted action the germ is highest for −l with constant signs. Use compact scalar evaluation and full twist invariance, then evaluate the germ.
- 792–823. Freeze the block part at g. Realize the analytic family in C(K) by a globally smooth function agreeing nearby, preserving analyticity and admissibility there.
- 824–848. Test the full Casimir pointwise by evaluation at k using the conjugated relations. Commute the normalized integral through two local right derivatives to get Ωc=κc.

## Lib/DiscreteSeries/FlenstedJensen/PsiKTypes.lean | 1–495

- 1–56. Import the Casimir and Frobenius orbit files. Set out the projection problem for one explicit coefficient without presupposing a discrete series representation.
- 57–86. Inverse principal minors conjugate on the group, hence so do inverse and negated weight products. At identity the integral equals its positive normalizer, giving one even without HasGap.
- 87–123. Specialize the splitting to pzq⁻¹ with p,q in K and positive z. Use a polar decomposition and inverse conjugation of denominator minors to get c(g⁻¹)=conj c(g).
- 124–152. Exact division makes λ+ρ odd under parameter reversal. Negate Λ too, conjugate the polar integrand and preserve the squared normalizer.
- 153–182. On invertible sign blocks the middle matrix is one. Imported compact Schur integration for a dominant minor cancels the normalizer, giving m_Λ there and on K.
- 183–219. For displacement zero use order −l and exponent zero. Outside the dual cone choose a reversing order pairing strictly positively. Regularity forces any reversing order injective.
- 220–237. Treat the conjugate minor and xk as continuous K parameters to integrate analytically in the last matrix.
- 238–275. Set N=o·(ν−Λ) and include s^N in a disc-analytic factor protected by accretivity. Apply the holomorphic circle mean with the ν character removed.
- 276–310. Extract the triangular character from the denominator, match torus powers in the numerator, then evaluate at zero. Positive N vanishes and N=0 gives the separated factors.
- 311–346. Compactness over j and k yields simultaneous accretivity for b close to identity. Invoke the local circle factorization keeping products accretive on the closed disc.
- 347–365. Transfer both required dominance conditions to the reversing order and its negative, retaining N=0 exactly for ν=Λ.
- 366–396. Near identity form H(j,k) with j=ak. The numerator includes the ν minor at kj⁻¹. Uniform accretivity ensures continuity and compact integrability.
- 397–419. Compute the mean of H(j,kτ) and identify the two separate coefficient integrals. The block part of x times a is admissible for xab.
- 420–438. Average by a measure-preserving right rotation on K×K. Fubini after (a,k)↦(ak,k) and cancellation of the positive squared K norm give the local formula.
- 439–467. Pull both sides back along an imported analytic path from identity to b. Equality near zero propagates to time one.
- 468–495. At Λ obtain the squared K norm times c(x)c(b). For dominant ν outside Λ+cone get zero since the cone contains zero. Other weights inside the cone remain untreated.

## Lib/DiscreteSeries/Rigidity/HighestVectorsAndFiltration.lean | 1–937

- 1–74. Import highest vector extension and eigenvalue tools. Separate the large-gap compact Casimir growth claim from the bounded coefficient criterion under an ordinary gap.
- 75–89. Fold root increments through a word. Commuting E_cc past E_ab changes the eigenvalue by the c coordinate of e_a−e_b.
- 90–120. The commuting diagonals on a nonzero finite compact-stable space have a common eigenvector and finitely many possible weights. Maximize the real pairing with l to kill compact raisers. The initial weight is complex.
- 121–152. Induct on a word to bound each weight displacement by its length and compute the diagonal action on its value at x.
- 153–180. To generate M_s from short words and compact lowering, show that lowerer stability passes to joint preimages under matrix units of selected sign pairs by the bracket relation.
- 181–204. At step zero the least lowering-stable space containing x is compact-stable by the diagonal and raising laws. For successors prefix one letter and apply induction to the full preimage.
- 205–229. Successors are finite sums of images. At zero span by words in M₀ whose length is paid for by a decrease in l pairing. Lowering preserves this constraint.
- 230–257. Compact Casimir is scalar on M₀. Its diagonal terms bound the squared weight of nonzero words. Expand |l+μ|² to bound word length, allowing zero separately, and deduce finite dimension.
- 258–295. Represent the family form by D commuting with compact units. Appending all matrix units gives a new such D by signed adjoints and weighted commutator cancellation.
- 296–313. Move one compact factor through D and across the pairing to split the compact Casimir into a sum over matching actions on both arguments.
- 314–345. Compress αDΩ_K−βD to finite compact-stable U inside M_s. Symmetry and a finite eigenbasis reduce the form bound to nonnegative eigenvalues.
- 346–369. The compression eigenspace stays compact-stable by adjoints and commutation. A nonzero highest z there must pair with a short word, since z⊥ is lowering-stable.
- 370–386. Self-adjoint diagonals and the nonzero pairing identify z's weight with that integer word weight. Pair the compressed equation with z to transfer the assumed bound.
- 387–423. Arbitrary matrices raise filtration by at most one. With N=L+s the short weight bound gives c_K≤nN(N+n). Apply the preceding form inequality with α=−1 and identity family.
- 424–443. Sum all squared actions as the pairing with 2Ω_K−Ω by signs. Bound −κ by n³/4 and use the full lower bound.
- 444–473. Bound entries by the matrix operator norm and sum by Cauchy–Schwarz. A nonnegative polynomial comparison gives the action factor (n+1)⁴(L+1+s), together with next-step membership.
- 474–511. For z orthogonal to M₀ but pairing with a word of length at most one, rule out the empty word and compact letters. The large gap forces |l_a−l_b|≥1000n³.
- 512–529. The nonzero highest vector bound for e_a−e_b gives l_a−l_b≥−n³−2, excluding the negative direction. Expand the compact scalar and use the doubled Λ identity to obtain gain at least 4n+2.
- 530–543. Signed adjoints take M_k into M_{k+1}, so arbitrary action sends the latter orthogonal complement into the former.
- 544–581. For commuting P with prescribed kernel, invariant form and compact scalar identity, discard the M₁-orthogonal component of a. Name the projected energy N, cross term C and commutator squares R.
- 582–597. Extend the first-step gain to M₁∩M₀⊥ for the family P E_qp, then express the compact form as the sum of squared double actions.
- 598–622. Each bracket has two delta terms, giving R≤4nN. Expand the double actions as base scalar times N plus 2C+R, so the spare two force N≤C.
- 623–648. Detection requires an invariant family form, annihilation of M_k⊥, a cross-term bound and a converse given earlier orthogonality. The compact lower estimate subtracts commutator squares.
- 649–681. Append each E_qp. Shift orthogonality down one step and swap factors where the family kills the bracket. Use adjoints to recover orthogonality to all generating images.
- 682–704. Sum the previous estimate on single actions and the cross-term inequality on a. Expand the product commutator squares to raise the lower bound by two.
- 705–744. Start with orthogonal projection onto finite M₀. Compact adjoints give commutation, the compact scalar gives equality, and the first-step estimate supplies the cross term. Iterate by appending units.
- 745–777. For θ≤c_K(Λ)+s and a⊥M_s use strong induction on t. Either detection vanishes or a positive squared sum forces c_K(Λ)+2t≤θ, hence t≤s and orthogonality by inclusion.
- 778–821. For bounded scalar coefficient maps assume vanishing at identity on every filtration step. Factor the target into two exponentials and reduce to propagation through one.
- 822–845. Compare each coefficient on [0,1] with an exponential barrier indexed by m. At contact the uniform norm bound forces R+1+s<m decay(t), allowing descent in m−s.
- 846–865. Use the action estimate and induction one step higher to bound the derivative strictly below the barrier derivative. At time one summability in m forces the constant coefficient to vanish.
- 866–880. Translate differentiation at zero to any t by the one-parameter law. Composing the orbit map with a continuous linear map gives a coefficient map.
- 881–906. Equip the underlying space with the invariant-form norm and obtain an algebraic linear equivalence and isometric action. Completeness and equivalent topologies are unnecessary. Inversion gives the group adjoint.
- 907–937. Differentiate the invariant form to get skew action for real Lie directions. Combine signed matrix-unit tests at 1 and i to isolate the signed adjoint law.

## Lib/DiscreteSeries/FlenstedJensen/SquareIntegrability.lean | 1–955

- 1–52. Import K projections and highest-vector bounds. Plan determinant decay, the normalized L² realization and polynomial estimates in the parameter bound.
- 53–89. Realize right translation by the opposite domain action on L². Measure-preserving composition gives strong continuity and isometry, with growth exponent zero.
- 90–130. Split the block determinant into two complementary minors of equal modulus. Block invertibility then excludes a zero sign minor.
- 131–153. Polar decomposition removes K. For positive z the block part is (z+z⁻¹)/2. Functional calculus writes its determinant modulus as a product over eigenvalues.
- 154–172. Nonempty dimension gives the norm and its reciprocal as eigenvalues. Each factor is at least one. Treat coincident extreme indices separately to get (‖g‖/2)²≤|det a_g|.
- 173–215. Positive minors yield positive weight products. On a single-sign threshold difference the block part agrees with g. Apply Fischer twice with complementary minors between.
- 216–239. Shift μ=λ+ρ by c≤h. Positivity of the block average allows cancellation of its μ minor, reducing the determinant power bound to a product comparison.
- 240–255. Choose a common finite threshold interval. The gap forces each newly added slice to share one sign. Multiply the preceding inequalities and use Jacobi complements for inverse minors.
- 256–280. Polarize g=kz. The block determinant modulus survives K factors, so apply the denominator bound at each positive u⁻¹zu.
- 281–308. Dominate the numerator by the average of two squares whose integrals agree by Haar invariance. Cancel the K norm and use the determinant estimate for decay (2/‖g‖)^c in nonempty dimension.
- 309–339. Define DsModule as step zero for all-positive signs under right derivatives, restrict the action and name the coefficient generator.
- 340–358. In the inverse-argument coefficient for −l a block Borel factor cancels from the denominator and extracts a Λ character in the numerator.
- 359–393. Inversion and negation give a differentiable extension agreeing on the group. Differentiate its Borel law for the generator's K-highest relations. Exponent zero gives |c|≤1.
- 394–425. For integrable w satisfying the specified left K average, use convolution interchange with bounded c and compact minor. Move the projection between factors and cancel the nonzero K norm to extract c(x).
- 426–452. In nonempty dimension and large gap construct β(g)=b(gg*)²c(g). Smoothness follows from ambient extension and compact support from a group norm ball.
- 453–470. The cutoff for β(g⁻¹) is left K-invariant. Apply lowest-weight projection then the translate identity to show smearing multiplies c by a scalar.
- 471–484. Inverse conjugation makes the scalar integral nonnegative with positive integrand at one. Cancel it in the smooth part of the smear range. Stability via rightDeriv_smear gives bumps for every generated vector.
- 485–506. From ‖g‖≤‖gy‖‖y⁻¹‖ transfer coefficient decay to each vector with a finite weighted bump integral as constant.
- 507–532. Imported decay integration needs c>8n². Reserve 8n²+1 after absorbing any C≤A+1 from the large gap. At C=0 get ordinary integrability.
- 533–559. Boundedness and integrability give L². Continuity and c(1)=1 force positive formal degree. Apply weighted integrability to −l for the conjugated kernel.
- 560–580. Use w(g)=c(g⁻¹) to extract c(x), then substitute a⁻¹/g to extract c(a). Positive degree cancels the squared mass for Schur orthogonality.
- 581–609. Embed by scaling the L² representative by √degree. Right translation pairs by integrating z(gx) against conjugate y(g), with the full degree after scaling.
- 610–641. Pull a pairing through orbital smear by compact support. Test the equality with translated embedded vectors against dense simple functions and interchange using bounded c.
- 642–653. Represent v by β and its derivative by bumpDeriv β. The L² orbit identity and hasDerivAt_smear establish the derived action.
- 654–690. Schur gives point evaluation against the generator for the generator itself. Smearing extends it to every vector and hence proves injectivity.
- 691–721. Pull back the norm and inner product. Evaluation at one gives unit generator norm, and Cauchy–Schwarz with isometric translation bounds every value by the pulled-back norm.
- 722–749. The derived action gives signed adjoints. Centrality propagates the exact full Casimir scalar from c, supplying the required lower bound.
- 750–780. Combine |Λ|≤L+n with the step-zero action estimate and evaluation bound to control right derivatives by (n+1)⁴(n+L+1)‖X‖.
- 781–813. Check form preservation of the rational curve through identity, using the zero ring inverse in the singular case. For ‖g−1‖≥1 the trivial bound two suffices.
- 814–845. For smaller increments a geometric series bounds the inverse by two. Differentiate the curve, bounding its norm by three and velocity by 4‖g−1‖.
- 846–873. Use γ⁻¹γ′ as right direction and apply the interval mean value bound. Constant 100(n+L+1)⁵ yields |c|≥1/2 within inverse radius scale 200β⁵ for β≥n+L+1.
- 874–900. For a homomorphism and right-invariant measure assume square integrability of the pullback. Bound small-ball mass by four times squared mass and use the imported covering estimate at radius r≥1.
- 901–930. Integrability of the degree-scaled power for c>8n² follows by constant multiplication. For the explicit bound use the identity map and mass 4/degree in the covering estimate.
- 931–955. Integrate by layers at cost two. Positive degree cancels to give 8(2000(n+L+1)⁶)^(2n²)2^c as a whole-group integral bound.

## Lib/DiscreteSeries/Rigidity/KernelFixes.lean | 1–623

- 1–58. Import the L² construction and outline the kernel tests. Match large-gap allowance A to representation growth, with derivative along ι.
- 59–92. Continuity of c and parameter reversal give continuity and conjugate reversal of e. Define integratedRep by strong integration. An integrable function with everywhere positive real part has positive real integral for a nonzero measure.
- 93–115. For dominant highest weight ν use the derived coefficient map and imported holomorphic extension and integration to project any continuous functional against the conjugate ν minor.
- 116–136. Weight integrability of f by ‖g‖^A absorbs orbit growth. For complete spaces this permits moving a continuous linear map through the integrated operator.
- 137–162. Combine ordinary kernel integrability, inverse conjugacy and positive value at identity. Schur at y⁻¹,x yields the minimal idempotent convolution with argument (zx)⁻¹y.
- 163–178. Choose a bump smearing c to itself. Evaluate at g⁻¹ to convert c(g⁻¹x) to conjugate c(x⁻¹g). Thus α(x⁻¹) reproduces e by left convolution.
- 179–204. Integrate functions in the −l module against π. Weighted decay of each vector makes the operator linear in the function. The eventual witness scales it by the formal degree.
- 205–227. For real Lie Y differentiate the product of function and orbit. Both terms are integrable. Integrate over unit time and use right invariance and skew-product interchange to make the total derivative integral zero.
- 228–240. The negative generator scaled by degree is e. Complexify the real identity for integration by parts, retaining one minus sign.
- 241–264. Integrate by parts twice. Signs cancel and swapping the two summed indices restores the full Casimir on the −l generator. Its scalar equals κ_l by negation symmetry.
- 265–281. For ιv≠0, signed adjoints and compact raising give the squared norm of a lowered image as (ν_a−ν_b) times a positive norm square. Hence ν is dominant.
- 282–310. Assume a nonzero projected translate to force ιv≠0 and dominance. The K average scales the vector coefficient by T>0 while annihilating c for ν−Λ outside the cone.
- 311–344. Invariant-form isometries bound the coefficient. Move the K average by convolution interchange and cancel T. Invert the group integral to test the projected translate against itself, contradicting positivity.
- 345–371. For lowest K-highest weight assume strictly positive coefficients on every positive definite group element. Derive the K projection on both slots by Hermitian symmetry.
- 372–390. Weighted kernel integrability permits averaging the pairing over k₁⁻¹gk₂ without changing the integral. Polar decomposition reduces positivity to this average.
- 391–409. Insert the conjugated polar formula introducing u in K. Positive definite conjugates ensure nonvanishing denominator minors and compact integrability.
- 410–431. Translate the compact pair by (κu,u) and project both slots. Positive degree, squared K norm, reciprocal minor and the assumed coefficient at u⁻¹zu give strict positivity after both averages.
- 432–458. Transport componentwise action to the orthogonal sum. Signed adjoints hold componentwise and both norm squares and full Casimir pairings add.
- 459–489. Require ι(Ωv)=cιv with real c≥κ. Signed adjoints show the kernel of jι is stable, so the action descends to its image without assuming ι injective.
- 490–505. Lift representatives for signed adjoints. The scalar equation descends and propagates over the generated module, yielding the full lower bound there.
- 506–536. Begin rigidity without completeness of X. Use B for the inner product and sum the module generated by x=jιv with the explicit L² module.
- 537–553. All d(t)=(x,t c_λ) are highest. Unit generator norm gives orthogonality of d(−⟨x,x⟩) to d(1), and compact lowering extends this to step zero. Equal compact eigenvalue propagates it to all steps.
- 554–575. Subtract ⟨x,x⟩ times second-component evaluation from the first orbit coefficient. Both derivatives agree with the action, and isometries and bounded evaluations give uniform control.
- 576–593. At identity the difference functional is pairing with the orthogonal vector. Apply the bounded coefficient vanishing theorem to d(1) to recover B(ιv,π(g)ιv)=B(ιv,ιv)c_λ(g).
- 594–611. For complete X and weighted integrable f assume left reproduction f*e=e. Evaluate at g⁻¹ and cancel positive degree to get ∫f(y)c(gy)=c(g).
- 612–623. Invariance, rigidity and reproduction make d=π(f)ιv−ιv orthogonal to the orbit. Move the integrated operator through B(d,·) to get B(d,d)=0, forcing d=0.
