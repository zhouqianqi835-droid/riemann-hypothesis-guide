## Lib/General/LinearAlgebra/HermitianMatrices.lean | 1–396

- 1–36. Set the complex Loewner order and L² operator norm. Gaussian and congruence results are imported.
- 37–46. Double P and add the adjoint of the positive difference. The imported Ostrowski–Taussky bound cancels powers of two to give determinant monotonicity.
- 47–60. If Q is singular, a nonzero vector v in its kernel gives zero quadratic form at (0,v). Positivity kills that vector, forcing Av = 0.
- 61–70. Otherwise Q is positive definite, B = Aᴴ and the Schur complement bounds AQ⁻¹Aᴴ by P. Compare determinants and clear |det Q|.
- 71–86. Reverse the order and use LDL to diagonalize G by lower triangular congruence. Invertibility preserves strict positivity of the diagonal.
- 87–102. Scale columns by reciprocal real square roots. Reversing back turns the scaled adjoint into lower triangular Γ with ΓᴴGΓ = 1.
- 103–129. Define the principal minor by restriction to a predicate on both axes.
- 130–152. Compare the restricted Gram matrix with the restriction of xᴴx by adding the omitted rows. Bound by ‖x‖²I and take determinants then square roots.
- 153–172. Use the selector D to express a minor as det(1−D(1−x)). Off-set identity rows leave a triangular block determinant.
- 173–196. Factor minors over two diagonal blocks or a whole block family, swapping product coordinates for the latter.
- 197–216. Multiply the selector matrix for x⁻¹ by x to switch to 1−D. Jacobi needs det x ≠ 0. The full determinant formula also yields continuity.
- 217–235. Evaluate full, empty and identity cases, then transpose and adjoint.
- 236–250. For each omitted intermediate index assume one factor vanishes. This kills the cross block in multiplication. Simultaneous bijective reindexing preserves a minor.
- 251–271. For a sign form, both diagonal J factors in JgᴴJ split off and their minors square to one. Inversion thus conjugates each minor.
- 272–288. Jacobi gives the complementary minor as det g times the conjugate. Taking the full predicate in the norm estimate recovers the determinant bound.
- 289–321. Package Jᴴ = J and J² = 1, with sign and identity instances and nonzero determinant.
- 322–349. Define real-linear coordinate maps using diagonal imaginary parts and off-diagonal sums and differences scaled by √2. Inversion laws await the chart file.
- 350–374. J is unitary. Use the imported circle-valued determinant homomorphism to obtain |det g| = 1.
- 375–396. Remove unitary factors from JgᴴJ to preserve operator norm under inversion. In positive dimension ‖1‖ = 1 then forces ‖g‖ ≥ 1.

## Lib/General/Measure/HaarNormalisation.lean | 1–227

- 1–30. Outline three normalization problems, importing Hecke basics.
- 31–44. On the specified locally compact second countable group additive Haar uniqueness leaves a scalar. A shared real integral of one fixes it.
- 45–70. Translation by a subgroup element preserves the preimage of the subgroup and the restricted integral.
- 71–86. For an open subgroup a nontrivial multiplicative value forces a zero integral by translation. In the trivial case real mass includes the infinite-to-zero convention.
- 87–106. Compactness and openness give finitely many cosets. At any point only its own coset indicator contributes the prescribed constant.
- 107–121. Integrate the bounded pieces on compact M. Translation gives each the mass of L ∩ M times its value.
- 122–139. A nonzero Bochner integral supplies integrability, allowing conversion to a lower integral under almost everywhere nonnegativity.
- 140–159. Apply this to the positive Gamma integral. Specify Gaussian volume by ∫exp(−tq) = (π/t)^a for every t > 0.
- 160–176. With measurable q ≥ 0 and c,s positive, represent the reciprocal power by a Gamma integral at rate c+q.
- 177–194. Split exponentials and use the Gaussian law to lower the t exponent by a. Tonelli and s > a give π^a Γ(s−a)c^(a−s)/Γ(s).
- 195–215. Real and complex squares contribute exponents 1/2 and 1. Product integration adds exponents with the stated σ-finite and s-finite hypotheses.
- 216–227. On finite powers exponentiation turns a sum into a product, multiplying the Gaussian exponent by the index count.

## Lib/DiscreteSeries/Haar/CayleyChart.lean | 1–797

- 1–55. Set up the Cayley construction using skew coordinates and Gaussian Haar comparison. The compact probability assertion is deferred.
- 56–71. In a complex standard basis left and right multiplication give P ⊗ Qᵀ. Restrict scalars to square the determinant modulus, with exponents twice the opposite sizes.
- 72–87. Form preservation gives a group element. Use the imported closed embedding to test continuity on matrix entries.
- 88–111. Split diagonal and off-diagonal coordinates to recover y and show skew symmetry under adjoint.
- 112–130. Conversely adjoint negation makes real parts antisymmetric and imaginary parts symmetric, giving the inverse on the skew subspace.
- 131–155. Define real differentiability in ambient matrices and the form ΦᴴJ dΦ.
- 156–171. Differentiate the constant Gram matrix. The two terms are adjoints summing to zero.
- 172–196. Identify all complex matrices with S+iT for skew S,T by adjoint separation and equal real dimensions.
- 197–210. Congruence acts identically on both copies. Taking the square root of its full determinant gives factor |det C|^(2n) on skew coordinates, unchanged by conjugating coordinate bases.
- 211–225. Compute a lower triangular linear determinant in a product basis. Only the second component on (0,w) matters for the second diagonal block.
- 226–249. Supply Haar and Gaussian product instances, then lift exp(it) to a scalar in U(J).
- 250–274. At t = π the integral is one independently of exponent. A form-matching linear equivalence therefore preserves additive Haar volume by the shared test.
- 275–292. A sum-of-squares pullback gives injectivity. Equal rank makes it an equivalence whose inverse preserves measure.
- 293–316. Plan generic rotation to enter the chart and define D = 1−J⁻¹S/2.
- 317–343. From JD+DᴴJ = 2J derive form preservation by 2D⁻¹−1. Singular D gives −1 by totalized inverse.
- 344–366. Define chart and density (|det J| |det D|²)^(−n), sphere factors and their product volU.
- 367–391. Push the weighted measure forward only from det D ≠ 0, dividing by positive volU. For J = 1 accretivity excludes singularity everywhere.
- 392–413. Show the chart measurable and the denominator continuous with open regular domain.
- 414–443. Differentiate inversion at units. For M = D⁻¹, gᴴJM = MᴴJ turns the logarithmic derivative into MᴴS(v)M.
- 444–459. Recover D = 2(g+1)⁻¹ on the regular domain. Reading skew coordinates gives a left inverse and injectivity.
- 460–484. When N = (g+1)⁻¹ exists, Gram preservation with gN = 1−N yields JN+NᴴJ = J. This makes 2J(1−2N) skew and recovers g.
- 485–510. Standard Borel injectivity gives a measurable embedding. Pull back lower integrals even for arbitrary nonnegative extended tests using the finite density.
- 511–539. For a local factorization a·chart(y)·b require bᴴ(εJ)b = J′. Take determinants and use involutivity of J′ to fix the scalar relation.
- 540–563. Differentiate the local equality. The inverse formula cancels a, leaving congruence by D⁻¹b on skew coordinates scaled by ε.
- 564–579. The n²-dimensional scalar determinant combines with congruence via the Gram relation. The result is the Cayley density times the coordinate Jacobian.
- 580–602. Specialize to identity coordinate and group factors for the chart derivative and determinant.
- 603–626. Inverse coordinates are differentiable when the translated matrix plus identity is a unit. Bad angles for a fixed matrix lie over a finite spectrum, hence are countable.
- 627–656. For an injective parametrization with volume-preserving coordinate equivalence, exchange almost everywhere quantifiers on angles and image points before choosing the test.
- 657–679. Restrict to a measurable conull part O of A. Rotated inverse coordinates Ψ differentiate there and the local Jacobian formula computes w.
- 680–701. Apply injective image integration in V via e⁻¹Ψ. Enlarge the image to the chart domain, obtaining only an upper bound for the rotated test.
- 702–727. Apply that estimate to the transported chart of a bijection g ↦ agb under the form relation.
- 728–745. Choose t good for this chart with −t good for the target chart. Consecutive inequalities cancel rotations without assuming invariance.
- 746–767. Apply the same comparison to the inverse bijection with reciprocal scalar. Both directions imply measure preservation.
- 768–797. Deduce left invariance and σ-finiteness. Positive density on an open domain through zero yields a positive finite subset, excluding zero and infinite Haar multiples.

## Lib/DiscreteSeries/Haar/GramCoordinates.lean | 1–446

- 1–34. Identify the target Gram coordinates and the claimed 2^(−n) volume factor for splitting a complex matrix.
- 35–50. Define the real linear equivalence concatenating columns in prescribed positions. Finite dimension yields continuity.
- 51–73. Reindex the Gaussian square sum to preserve volume. Stacking rows uses product measure directly. Left multiplication commutes with joining.
- 74–97. A vector as a one-column matrix and a vector with real corner as a matrix pair give volume-preserving homeomorphisms.
- 98–118. Adjoin a column and evaluate on old and new indices. The map is continuous and preserves product measure by composition.
- 119–138. Left multiplication acts separately. Read out the corner and give the empty-column space Dirac volume by the empty product.
- 139–148. The real-linear adjoint equivalence preserves the square sum by swapping indices, hence preserves volume.
- 149–170. Supply measurability of multiplication, determinant and totalized matrix inverse.
- 171–182. Undo the inverse determinant factor in the linear Haar pushforward for measurable lower integrals and invertible T.
- 183–196. Apply the two-sided multiplication determinant from CayleyChart, retaining both rectangular dimensions.
- 197–224. Set T = −iS(t) and read Gram coordinates from iYᴴJY. Hermitian J ensures this is skew, so reconstruction works.
- 225–250. Prove continuity and transfer the skew congruence determinant to Hermitian substitution with factor |det C|^(2n).
- 251–269. Product differentiation gives the two Gram variations followed by skew coordinate extraction. Record C¹ regularity.
- 270–301. Construct the real equivalence (t,s) ↦ S+T/2. The adjoint sum recovers T and the half difference recovers S.
- 302–314. Compute entrywise scaling determinants via two product linear maps.
- 315–331. Scale t by 2/d and s by 1/d with d = 1 on the diagonal and √2 elsewhere. Expand an entry's squared norm.
- 332–349. Paired scale factors multiply to one off the diagonal and two on it, giving total determinant 2^n.
- 350–367. Sum transposed entry pairs to cancel mixed terms. The scaled equivalence preserves Gaussian volume.
- 368–383. Undo scaling to obtain 2^(−n), then separate outer t and inner s by product integration.
- 384–408. Cut out two diagonal real coordinate blocks and one complex cross block. Each cross entry accounts for two real squares.
- 409–428. Reindex sums and compare real dimensions. Gaussian matching gives the measure-preserving block homeomorphism.
- 429–446. Specialize the second block to a singleton and invert the corner identification for a complex vector and real scalar.

## Lib/DiscreteSeries/Haar/GramPolar.lean | 1–427

- 1–42. State the local square-basis formula with compact-dual normalization and Siegel attribution.
- 43–64. Right translation preserves Haar by the chart comparison. Involutivity gives |det J| = 1. Multiplication by g preserves tuple volume and Gram coordinates.
- 65–74. The pushforward defining Haar lies almost everywhere in the regular chart, where g+1 is invertible.
- 75–90. Require an open base V, global measurability and, on V, a differentiable invertible lift σ of Gram coordinates.
- 91–123. On the slice 1+JX/2 each Gram variation contributes X/2, giving identity derivative at zero.
- 124–151. Apply the local inverse theorem near the Gram point of 1. Shrink for differentiability and units and set σ to one elsewhere for measurability.
- 152–173. Differentiate the section equation inside the open set and allow restriction to smaller open sets.
- 174–190. Conjugate left multiplication by the skew and Hermitian splitting to recover determinant factor |det P|^(2r).
- 191–216. For the candidate tangent map, the group term is skew. The first split coordinate thus recovers just the Gram variation.
- 217–227. On zero Gram variation the second coordinate is the chart derivative under congruence by σ. Triangularity gives determinant modulus |det σ|^(2r) times density.
- 228–252. Differentiate the full product Y = γ(y)σ(t) in both variables.
- 253–266. Premultiply by YᴴJ to obtain the candidate tangent map. The same positive |det σ|^(2r) occurs on each side, leaving the density.
- 267–283. Equal Gram matrices imply Yσ⁻¹ preserves J, giving the required factorization for every Y over V.
- 284–310. For each such Y, almost all g make gY+σ invertible by right translating the regularity of group elements plus identity.
- 311–317. Swap almost everywhere quantifiers and undo a single good g by tuple measure preservation.
- 318–330. Read t back by Gram invariance and cancel σ to recover y by chart injectivity.
- 331–348. The preceding almost everywhere invertibility gives inverse chart coordinates. Thus the parametrized image agrees with the Gram preimage up to null sets.
- 349–374. Set up the product domain, injectivity and pointwise derivative choices in real split coordinates.
- 375–393. Restrict to the measurable image, introducing 2^(−r) through the linear split. Apply injective change of variables with the computed density.
- 394–412. Split the numerical prefactor to insert the positive volU divisor in the chart density.
- 413–427. Integrate first on the group, then over V. The exact multiplier volU(r)/2^r holds for measurable nonnegative tests over a section.

## Lib/DiscreteSeries/Haar/TotalMass.lean | 1–482

- 1–55. Outline a local density computation for U(n) and a separate packing argument. Witt, polar integration and packing results are imported.
- 56–69. For equal norm vectors handle zero directly. Otherwise apply Witt to one-column matrices to find a unitary carrying one to the other.
- 70–89. Compute squared-radius sublevel volumes from complex ball volume. Integrate half the sphere density to obtain the matching primitive.
- 90–110. Identify the pushforward on generating half-lines by finite exhaustion, with density restricted to r > 0.
- 111–125. Introduce continuous coordinates of wwᴴ and a local density predicate on supported measurable tests.
- 126–147. Fix a vector v of squared norm r > 0. Rotate the distinguished axis to v/√r and write the other columns by adjoining row wᴴ to X.
- 148–160. The old Gram block gains wwᴴ and the cross column becomes √r w. Dividing its outer product by r recovers the gain.
- 161–180. Translate the test onto W and use the lower-rank density. Scaling w has real determinant r^k for k remaining columns.
- 181–204. Formulate the induction step on the positive corner with Schur difference in W, using volume-preserving corner coordinates.
- 205–219. At each v ≠ 0 the other columns supply c/r^k. The radial density cancels that power and support excludes nonpositive r.
- 220–237. Omit the null zero column and integrate by squared radius. Reassociate product measures and recover the test integral with an extra sphere factor divided by two.
- 238–256. Verify the corner homeomorphism on joined columns gives the old Gram coordinates, Yᴴv and ‖v‖².
- 257–283. Induct on size from empty Dirac spaces. Removing one index matches the sphere recurrence for volU(n)/2^n.
- 284–294. Continuity on the positive corner gives openness. Identity splits to smaller identity, zero and one, ensuring the new neighborhood contains the base.
- 295–312. Intersect density and section neighborhoods with a finite open neighborhood. This leaves a positive finite measure and a cancellable density.
- 313–330. Evaluate its Gram preimage using both formulas to obtain mass one for J = 1. Transport to all positive signs.
- 331–359. Pull back the operator metric and compact closed balls using the closed embedding. Record properness of the identity and compact norm sublevels.
- 360–378. Positive open measure gives nonzero sublevel mass under strict slack at identity. State the covering comparison with only measurable multiplication and right invariance on S.
- 379–394. Choose a maximal 1/(DR)-separated family among images j(s)y of norm at most R. Imported packing in dimension 2n² bounds its size by K^(2n²) when K ≥ 3DR².
- 395–409. If an element misses every right translate of the small ball, multiply image differences by the inverse center of norm ≤ R. It could join the family, contradicting maximality and positive separation.
- 410–423. Sum translate masses by right invariance. Properness and finiteness on compact sets enter separately to bound the reference ball.
- 424–442. Set D = 1, giving radial growth R^(4n²) uniformly in y. For the decay theorem require nonempty indices, Borel domain and natural c > 8n².
- 443–449. Use c > 4n² and c ≤ 3(c−4n²) with norm ≥ 1 and the imported layer estimate for N^(−c).
- 450–463. Restore 2^c and enlarge 2^c·3^(2n²+1) to 16^c, preserving integrability. No sharp threshold is asserted.
- 464–482. Convert the nonnegative integrable test to a lower integral and recover actual reference mass using finiteness.

## Lib/DiscreteSeries/Haar/GramFibre.lean | 1–377

- 1–46. Import TotalMass and the general fibre-measure theory. Aim for lower bounds on Gram fibres by choosing vectors successively.
- 47–68. LeGramFibre bounds the pushforward under g ↦ gE by the fibre measure. Continuity of Yσ(T)⁻¹ holds over the open section domain.
- 69–93. For E = 1 lift open O in the group to an open set of products gσ(t). Its indicator integrates on every slice to the chosen measure of O.
- 94–106. The lower semicontinuous indicator test and local polar formula bound m O by c times Haar, c = volU(r)/2^r. Extend by outer regularity of the upper measure.
- 107–131. Conversely use the imported coordinate criterion with constant c and the polar formula restricted to V. The section through 1 gives admissibility of c times Haar itself.
- 132–151. Express squared entry sum as real Gram trace. Adjoint projections recover both inputs of DM+Rx for mutually orthonormal columns.
- 152–166. Gram splitting and equal dimensions imply Gaussian volume preservation. Translate Gram coordinate equalities back into matrix equations.
- 167–175. Substitute D = JE since J preserves ordinary norms and the stated cross term is zero.
- 176–192. The adapted coordinates project to M under EᴴJy. The measure-preserving fibre criterion admits the complementary x volume at fixed M.
- 193–212. For s-finite m use product integration. Acting by g on the freely added columns preserves their volume, so completion can precede the common action.
- 213–233. When g′ fixes E₁ almost surely, g applied after moving only E₂ realizes multiplication gg′. The resulting measure uses convolution m ∗ m′ in that order.
- 234–256. For the append theorem split the target into first Gram block and the pair of cross and remaining blocks. Require fibre bounds for both stages and fixation of earlier columns.
- 257–271. Transfer the first bound by adjoining free columns. Transfer the second by common-action Gram invariance and the convolution identity.
- 272–289. Identify both projections with the Hermitian block homeomorphism, compose bounds by fibre transitivity, then invert the volume-preserving target change.
- 290–315. Specialize to one new vector. Its Hermitian self-product has zero imaginary part, matching the real corner coordinate.
- 316–324. Transport through the corner and column equivalences, then apply append.
- 325–337. Empty-column Dirac volumes give the starting bound for the identity point mass.
- 338–346. Build the index bijection adding a singleton outside the old predicate.
- 347–377. Identify appended standard columns with the larger inclusion matrix. Its old adjoint selects coordinates and entrywise fixation supplies the hypothesis of append_vector.

## Lib/General/LinearAlgebra/MinorProducts.lean | 1–471

- 1–43. Import the weight definition and analytic machinery. Set out the determinant identities, inequalities and expansions.
- 44–56. Bound weights by their total absolute sum. Transpose fixes the product and conjugation transfers to the adjoint.
- 57–72. For det x ≠ 0 reindex by t ↦ 1−t. Upper levels become complements, and Jacobi with the denominator switch identifies m_{−w}(x) with m_w(x⁻¹).
- 73–91. For a ≤ w ≤ b the lowest minors are full and the highest empty. Thus normalized factors have finite support.
- 92–104. Separate positive and negative determinant counts. Their difference is a, leaving det(x)^a times the unnormalized levels a < t ≤ b.
- 105–124. Near invertible x use a common finite interval and polynomial determinants to obtain complex analyticity. Constant weights yield determinant powers.
- 125–142. Assume p contains only weights at least as large as those outside, and c ≥ 0. Handle empty p or choose its least weight.
- 143–149. Raising weights on p inserts c copies of its minor just above that minimum.
- 150–162. Shift higher levels down by c and use the inverse shift to identify remaining products with the original. The determinant prefactors agree.
- 163–168. Start with zero weight for the indicator-power case.
- 169–184. For left diagonal multiplication count occurrences of d_i from −S up to w_i, including the baseline d_i^(−S).
- 185–201. Split off diagonal minors and interchange finite products. This gives the character factor ∏d_i^w_i and its specialization at identity.
- 202–218. An injective order turns block triangularity into ordinary triangularity for diagonal determinant expansion. Product and inverse closure also hold with ties.
- 219–235. Under injectivity each diagonal factor is nonzero and only the matching index contributes in a product. Apply this to b⁻¹b for inverse diagonals.
- 236–259. Double the upper cross block and zero the lower one so Θ+Θᴴ = 2z. Ostrowski–Taussky and triangularity give Fischer's bound.
- 260–274. Reindex a disjoint union of predicates into two blocks and inherit positivity.
- 275–295. Split off a last singleton recursively to obtain Hadamard for positive semidefinite matrices, with no equality classification.
- 296–315. Set up exterior power expansions over a commutative ring with k-subsets listed increasingly.
- 316–338. Coordinates of the exterior product of columns are row minors. Evaluating the induced linear form on the basis yields the alternating expansion.
- 339–353. Apply to the determinant after A acts on columns. Basis evaluations are column minors of A, giving Cauchy–Binet.
- 354–379. Curry the determinant over two sets of inputs and freeze Z. The remaining dependence is alternating, checked using the transpose.
- 380–400. Precompose with selected identity columns to expand along combinations with coefficients X. This equality allows arbitrary row map r.
- 401–421. Given a bijective enumeration of chosen and remaining rows, a row permutation yields triangular form. Its sign disappears in modulus.
- 422–451. For embedded r, complementing the selected image is injective on subsets. Enumerate the two pieces to account for all rows.
- 452–458. Replace completed determinants in norm by complementary minors and enlarge to every subset using nonnegativity.
- 459–471. Cauchy–Binet identifies the enlarged sum of squares with the Gram determinant modulus. Hadamard bounds it by the product of squared column lengths.

## Lib/DiscreteSeries/Holomorphic/MaximalCompactMinors.lean | 1–312

- 1–41. Set out the compact subgroup and block triangular character laws. Right derivatives and the weighted minor calculus are imported.
- 42–60. The block algebra centralizes J and includes diagonals. Checking sign pairs gives the projection (x+JxJ)/2.
- 61–75. Commutation means unlike-sign entries vanish. All positive signs impose no constraint, and projection always lands in the algebra.
- 76–89. The sign-group inverse is JgᴴJ, while a compact element has ordinary adjoint inverse.
- 90–110. Under AᴴJA = J and J² = 1 ordinary unitarity is equivalent to commuting with J. Specialize to characterize compact membership.
- 111–132. For a block Lie vector Y the real exponential stays compact by commutation. Restrict the complex derivative to real scalars and differentiate the curve at identity.
- 133–140. Lie parts preserve block zeros. Use the imported decomposition into Y₁+iY₂ and complex linearity to determine the derivative on all block directions.
- 141–156. Place the continuous diagonal torus in K. Record probability and right invariance for normalized haarK.
- 157–191. Projection fixes the algebra. Commute each block factor through J to extract it on the corresponding side of a product.
- 192–198. Commutation passes to negative powers, hence to matrix inverse.
- 199–218. Recall the extension and character requirements. The default auxiliary signs are all one.
- 219–233. Use the same linear combination of witnesses for a finite sum at common weight.
- 234–254. Multiply witnesses to add weights. Injective order supplies nonzero diagonal entries for integer exponent addition.
- 255–273. Under dominance within signs, an entry with smaller row weight than column weight vanishes by upper triangularity or by sign separation.
- 274–287. The outside-to-inside block vanishes on every upper level. Restricted triangular determinants equal diagonal ones, so xb and diag(b)x have matching minors.
- 288–291. Their full determinants match too. Apply the diagonal character law.
- 292–312. For left lower multiplication transpose both factors and use the right upper identity. Dominance is still for o while triangularity of b uses −o.

## Lib/General/LinearAlgebra/PolarDecomposition.lean | 1–241

- 1–39. Separate ordered orthogonalization, the lattice frame definition, sign-group polar decomposition and representation of one.
- 40–60. Refine column weights by a tie breaker. The given left inverse makes X injective, allowing pullback of the standard inner product.
- 61–77. Use normalized Gram–Schmidt columns G for the pulled-back metric. The refinement implies block triangularity and (XG)ᴴX is a left inverse to G.
- 78–104. Define finiteImage by the inverse finite idele. A tight frame requires integrality and a weighted sum of outer products equal to M times identity.
- 105–112. Replace multiplicities by repeating vectors over a dependent sum. This preserves the bound and lattice condition.
- 113–134. For g in the sign group form P = gᴴg and its Hermitian functional calculus logarithm L.
- 135–147. The inverse-adjoint involution fixes P. Logarithm uniqueness on Hermitian exponentials then gives −J⁻¹LᴴJ = L, placing L in the Lie algebra.
- 148–159. Set z = exp(L/2). Positivity and z² = P make gz⁻¹ compact, so g factors as kz.
- 160–173. Upper hemicontinuity keeps the spectrum of y+yᴴ in the positive reals near an accretive point.
- 174–184. Principal restrictions inherit accretivity, so all minor and denominator factors of m_w are nonzero.
- 185–192. Invertible congruence preserves accretivity by positive definiteness of the Hermitian part.
- 193–204. If k⁻¹z is accretive both determinants are nonzero. Congruence by z⁻¹k gives its adjoint, whose Hermitian part is unchanged.
- 205–221. For B the block part, JgJ = (g⁻¹)ᴴ makes g⁻¹B = (1+g⁻¹(g⁻¹)ᴴ)/2 positive definite. Invert to obtain det B ≠ 0 and B⁻¹g accretive.
- 222–241. Failure of negative semidefiniteness gives a positive real value by Hermitian symmetry. Scale the vector inside the subspace by its inverse square root.

## Lib/DiscreteSeries/Holomorphic/HighestVectorExtension.lean | 1–777

- 1–59. Outline exponential paths, highest-vector extension and mean formulas. Analytic integration tools and sign-group polar decomposition enter as prerequisites.
- 60–76. Functional calculus of i·arg on the compact element gives a skew logarithm commuting with J, hence a block Lie vector.
- 77–85. The finite spectrum permits continuity on that spectrum. The scalar exponential recovers each spectral value on the circle, hence the original matrix.
- 86–96. Combine the compact logarithm with the positive exponential factor from polar decomposition. This gives two exponentials for general g.
- 97–120. Define the strict lower mask inside auxiliary sign blocks. Form a real-linear Lie part N−JNᴴJ with an optional diagonal term in N.
- 121–135. Expand the defining Lie condition using Jᴴ = J and J² = 1. The terms cancel.
- 136–152. Set up the local product E(Lx)(1+(1−L)x) with block first factor and matching lower entries for L.
- 153–167. The strict derivative at zero is L+(1−L) = id. The local inverse ψ sends 1 to zero and has identity derivative there.
- 168–182. Near identity both factors are units. For block y divide out the first factor to force block membership of the second. Matching lower entries then makes it upper triangular.
- 183–201. Given a continuous family of complex-linear ray derivatives into a Banach space, integrate over real segments. The segment integral derivative yields complex differentiability at zero.
- 202–222. Weighted minors vary continuously along invertibles. Their compact squared norm has strictly positive integral by continuity and value one at identity.
- 223–229. Diagonal circle powers are invertible and triangular.
- 230–251. For unrestricted signs use a product of scaled exponentials to join identity to g analytically. With the original sign blocks use a single commuting compact logarithm.
- 252–262. With no extra block restriction the witness at b = 1 agrees with F at every group tuple, giving continuity.
- 263–279. Compare the witness at a common diagonal torus translate as a group point and as a triangular product to extract its weight character.
- 280–299. For dominant weights and invertible a the product of m_u(a g) extends by the same expression. Triangular equivariance gives its character and nonzero determinants give analyticity.
- 300–320. In the sign group triangular inversion and JtᴴJ force zeros on both sides for injective order. Reciprocal diagonal norms equal their originals, giving unit phases.
- 321–339. For highest weight with parameter −o, all off-diagonal terms of a block upper triangular Y vanish on x by blocks, triangularity or annihilation. Diagonal terms give ∑u_a Y_aa.
- 340–358. Express a triangular group element as exp Y for diagonal imaginary Y. Its Lie action is the scalar λ given by the weighted angles times i.
- 359–368. Differentiate exp((1−s)λ) times the coefficient along exp(sY). Zero derivative and the endpoints yield the character law.
- 369–385. For two products representing the same point, the relative group element is triangular. Character multiplication and the coefficient law prove independence of factorization.
- 386–395. With zero diagonal term the Lie part is block diagonal for ε′. Commutation passes to its exponential.
- 396–411. The adjoint correction to the masked lower part is block upper triangular with zero diagonal, hence kills the highest vector.
- 412–420. Extracting the lower mask again removes the correction.
- 421–444. Use the complex-linear lower mask in the derivative family. Coefficient continuity gives continuity and annihilation verifies the real ray formula, yielding complex differentiability at zero despite the real Lie part.
- 445–469. For each component choose an extension agreeing with all factorizations of the projected block part. No value is prescribed where that set is empty.
- 470–483. Use the exponential in the local chart. Its inverse ψ has complex identity derivative at 1. Translate a factored point back to 1 by inverse factors and projection.
- 484–494. Factor all nearby projected points by shifting back, appending b on the right of the new triangular factor. Factorability is open here.
- 495–510. The new triangular factor has the diagonal of 1+Z. Combine its character and the differentiable exponential coefficient to identify the extension locally.
- 511–519. Apply the continuous multilinear form to all extensions. Nearby differentiability gives analyticity and multilinearity extracts the product of characters.
- 520–539. Specify a circle factorization with fixed block triangular b, entire A starting at identity and m_w(x) equal to the character of b.
- 540–556. For D(s) = diag(s^o), move D past the lower unipotent factor. Each retained entry gets a strictly positive power o_i−o_j. Only nonzero s is used for integer-power cancellation.
- 557–567. The lower unipotent matrix is triangular for −o and has determinant one.
- 568–586. Use the local chart again with E(Z) = 1+Z and L the idempotent lower mask to split nearby block x.
- 587–601. Form polynomial A from lower entries. Compactness keeps its entire closed-disc image inside a prescribed neighborhood when x is close enough to 1.
- 602–610. Left lower equivariance removes the unipotent factor. Right upper equivariance at identity leaves diagChar w b.
- 611–622. Move the diagonal through the product to finish the local circle identity and use positive retained powers for A(0) = 1.
- 623–646. For factored tuples assume witness analyticity along the closed disc and analytic q there. The fixed product β of triangular characters is nonzero.
- 647–659. On the boundary write A = (Dg)(Db)⁻¹. The inverse is block triangular so the witness rule applies.
- 660–669. Its character contributes β⁻¹ and the inverse circle weight. At the center the witness gives F 1 and the product qβF′(A) is analytic.
- 670–677. Cancel β on the circle and apply the imported mean value identity. Recover q(0) times the minor product times F 1.
- 678–696. For ε′ equal to one or ε join each allowed g to identity along block analytic paths. Globalization concerns the mean identity.
- 697–709. Evaluate the witness along diagonal translates of the path with triangular factor one. Equality of the two path functions at time one suffices.
- 710–723. Use a continuous compact family of circle parameters for analytic dependence under integration. Minor analyticity handles the other side, reducing equality by real analytic continuation to a germ at zero.
- 724–741. Choose a product neighborhood of identity for witness analyticity. Local circle factorizations stay inside it simultaneously for small time, giving the germ without requiring global triangular factors.
- 742–757. For a single copy with original sign blocks assume continuity separately. Average the compact pairing by left torus translation.
- 758–769. Translating the conjugate minor supplies the inverse character. The global circle formula with constant q equal to the old conjugate minor leaves its squared norm times F 1.
- 770–777. Haar invariance and compact integrability identify the average with the initial integral, giving w.kTypeNormSq times F 1.
