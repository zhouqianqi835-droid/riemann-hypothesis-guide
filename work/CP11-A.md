## New/Determinant/Chain/ChainNorms.lean | 1–807

- 1–25. Nodes encode consecutive blocks over an alternating stem. Right lifts append the last block, descents remove the first, reversed lifts prepend. The second triangle starts one line larger and uses shorter untwisted blocks.
- 26–62. The intended Gram calculation uses GL orders to normalize measures and ratios up to constants and integral norm powers. The announced relation to the literature does not supply a proof of the triangle conditions.
- 63–88. Compare negative signs diagonally in a square by expanding each count into a sum and checking entry parities.
- 89–106. Only the stem can contribute negative signs. The block exceeds the stem size by the lower bound on t, giving the strict range inequality. The three consecutive ranks are in arithmetic progression.
- 107–140. For distance j ≥ 1 the gap bound dominates rank j at every infinite place. Comparing character exponents for each flag gives the quotient times the selected twist to j and the splitting correction for even total rank.
- 141–176. On a valid square with two left edges and tame inverse character, the law for point data compares the two paths tested by arbitrary L. κ is fixed, c is nonzero and may depend on the twist, and ‖c‖² uses the product of length t − z.toNat.
- 177–193. Invoke the imported one-square identity with the right edge families, interchanging blocks. Supply matching signs, rank difference, strict range, sufficient weight and the character identity after double inversion.
- 194–225. The first commutation compares lower and upper paths weighted by N_n and N_(n+2). Tameness comes from distance n+1 and ramification. Choose β as the conjugate of c/κ, allowing zero.
- 226–249. Expand the descents in point indicators and test by the inner product in the second slot. The finite sum law yields κ/c. For false, convert the squared norm using the quotient pair and divide the constant by ‖κ‖².
- 250–277. For the twisted reversed square both paths now run from the shorter node to the longest. The same inverse character tests matched point data with a new scalar κ/c of twist-independent squared magnitude.
- 278–302. Equal intermediate ranks set the product length to zero. Reverse the diagonal sign comparison and reuse the strict range, weight and character proofs before simplifying the empty product to one.
- 303–332. A squared magnitude times a fixed residue-cardinality power equal to one gives modulus class one by negating the exponent. The reversed commutation concerns Fourier transforms of conjugates on both sides.
- 333–352. Take the inverse tame residue character. Primitivity of both characters gives the Fourier sum comparison. Its Gauss factor and κ/c each have modulus class one, hence so does their product.
- 353–369. Use the inner product as linear functional on the reversed square. Summing the two matrix shapes against Fourier data reconstructs the two reversed lifts.
- 370–406. Reversal conjugates the left kernel, swaps spaces and characters, transforms finite and polynomial data, and translates by the central flip scalar. The imported swap identity gives a nonzero multiplier with inverse residue power squared magnitude.
- 407–430. For two chosen polynomial edges, combine the reversal factor with the conjugate of the constant trading the flipped polynomial for the reversed edge.
- 431–455. Lift the conjugate input along the reversed pair. Simultaneous inverse translation preserves the inner product and removes the kernel translation. Conjugating the Petersson trade gives the claimed pairing with the ascent.
- 456–479. For the opposite direction choose a preimage of the reversed polynomial under conjugation and signed transpose. Invert only the known nonzero reversal factor, obtaining an independent polynomial trade.
- 480–499. Express the translated ascent as the conjugate of a left lift divided by the reversal factor by moving conjugation through the integral. Pairing and trading the polynomial now gives the descent.
- 500–522. The central pair acts on the right lift datum by a circle character. Apply the invertible target translation to prove the inverse translation formula with the same unit phase.
- 523–542. A swapped arrow and edge hypotheses supply an adjoint image for every right-lift target. The next relation compares descent after this adjoint with the lower adjoint after descent.
- 543–564. In the twisted triangle choose reversed edges at both columns. Multiply the two directional trade constants, the reversed square constant and the translation phase, all of modulus class one.
- 565–579. Replace the first pairing by the ascent with shifted input, use conjugate symmetry and the adjoint hypothesis, commute the ascent, transport the shift and return to the second descent. κ multiplies the pairing on the right.
- 580–606. Both flags require commuting squares, first adjointness, base return and injectivity. Choose left polynomials throughout and a first datum realizing adjointness under the negation equivalence.
- 607–623. Recurse with nextDatum to define every descent. Inner product separation turns the first scalar identity into SquareCommutes with the required ratio when false.
- 624–649. Pull the descended first lift back by negation. Its pairing with arbitrary forms is the first-lift Gram pairing, so the first-lift theorem supplies base level and trivial kernel. Surjectivity and the zero preimage give the two base fields.
- 650–671. For false, supply closure under one and multiplication, the first square modulus and the second commutation with the chosen adjoint image.
- 672–695. Rewrite the opposite parabolic index as the two-block index by matching zero blocks. The last level index splits into full GL orders at chosen places and flag indices at twist places.
- 696–710. The node weight splits into full GL orders at both sets of places since the triangle uses principal levels.
- 711–734. Express the last index as C times a norm power times δ^m N_m/(N₀ N₁^m). Evaluate the fixed pieces at the trivial twist. The exponent is m(k₁ − t·r) − k_m for flag exponents k and stem rank r.
- 735–763. Lagrange gives full orders from flag indices, diagonal block orders and residue powers. Expand at 1 and m, identify the first flag in δ, cancel nonzero products and use the empty twist support for fixed factors.
- 764–790. Algebraic level pairing contributes the last index and the dimension of the final weight. Converting back to functions identifies the remaining Petersson pairing with the weighted chain by the GL order formula.
- 791–807. A zero image gives zero weighted self-pairing after cancelling nonzero index and dimension. The abstract triangle kernel theorem at row zero forces the original principal form to vanish.

## New/Determinant/Chain/Moduli.lean | 1–430

- 1–36. Fix twists nontrivial through power m and critical pairs with a bounded negative weight. The chosen primes occur with exponent e and the twist primes once.
- 37–60. The residue size is the fixed chosen product to e times normQ. lRatioProd multiplies absolute inverse-character L-value ratios over 1 through s with the extra twist primes omitted in the numerator.
- 61–78. The weight identity allows inversion away from tame support for the pair and its twist. Each real ratio product is nonnegative.
- 79–98. At the critical upper point cast the product to complex lower-point ratios. At arbitrary length remove inverses by the L identities and use multiplicativity of norm under division.
- 99–118. Apply the imported squared-ratio product formula in complex numbers and cast back. Twisting contributes normQ to z² as well as the ratio product squared.
- 119–136. Lower-point nonvanishing legitimizes cancellation at powers of the trivial twist. HasAbsUpToNormPower uses a single real constant, possibly zero, and a single integer exponent across twists.
- 137–165. Products add exponents since normQ never vanishes. Chosen-place powers are constant. One, constants and totalized inversion preserve the relevant modulus classes.
- 166–196. Finite products follow by induction. If f is nonnegative, f(1)=1 and c(1)≠0, evaluating at one determines C. Squaring and using nonnegativity gives the normalized norm with real exponent k/2.
- 197–221. Nonzero chosen exponent gives the right place set. At any tame power the L-product hypothesis yields exponent z². A ramified ratio additionally requires ramification and a power in 1 through m.
- 222–245. Under HasSmallRatios each inverse ramified product costs at most t·x₁ in height by summing over the at most t lower points, all retaining ramification.
- 246–264. Multiply over s, paying #s times that cost. Coprimality makes the negative half power of normQ free. Every ramified ratio is nonnegative and normalized at one.
- 265–285. The distance-n pair uses the n-th power of the common character step, weight −n·gap and upper point t. The logarithmic bounds and lift index supply the critical inequalities.
- 286–308. Cancel the starting character by the geometric progression and use local nontriviality for 1 ≤ n ≤ m. quotientRatio uses truncated distance, reducing at j=i+n to the specified pair.
- 309–329. Strict i < j ≤ m supplies a valid positive distance for ramification. The next primitivity proof needs squarefree exponent one.
- 330–358. CRT on a singleton matrix detects some nonzero residue of a. Select a unit with nontrivial local character there, lift (x−1)/a and isolate it with an idempotent. Then χ(1+ca) equals that nonzero nonidentity value.
- 359–379. For positive e a ramified pair times a twist has the prescribed support, residue character and negative weight. Inversion reverses character and weight.
- 380–393. Both signs give the same product formula by cases on integer units and the L inversion identity, without a ramification premise here.
- 394–416. Assemble both tame assertions and the signed L-product comparison for the ramified pair and genuine twist.
- 417–430. Use powTwist at a lift index to retain full tame support and project the inverse assertion needed for squares.

## New/Determinant/Chain/NormOfChain.lean | 1–528

- 1–43. Volume means the squared norm determinant. Compare the chain on target forms with the single lifts on good forms via the series operators on Y₀ and the pairwise quotient ratios.
- 44–70. Pairing equality over finite-dimensional complex inner product spaces gives u* u = a S by separation. Taking determinants contributes a to the source dimension.
- 71–89. liftDeterminant evaluates the restriction at power j. The underlying single lift and subtype inclusion are injective, so the squared norm determinant is positive at valid j.
- 90–113. Θ restricts the level chain to good forms on Y₀. The chain injection similarly ensures a positive real determinant in complex order.
- 114–138. Import the single Gram scalar and transfer both dimension and Rallis determinant from W_j to Y₀ by equal multiplicities. Pairing on the subtype gives (A c_Q)^targetDim times the transferred determinant.
- 139–167. Define the ordered list product of Rallis operators at successive powers. The weighted chain formula targets N₀ N₁^m/N_m divided by the m-th power of a matrix count, with all strict pairs entering κ.
- 168–186. For each first lift, uniqueness of a convergent series identifies the weighted Gram sum with C_i times the corresponding operator scaled by inverse matrix count on the target subspace.
- 187–199. Apply the abstract triangle comparison to these operators. Extract the common scalar from the ordered list product once per term, preserving operator order.
- 200–231. The last level index supplies opposite GL factors. Absorb the weight dimension, fixed chosen factors and norm power into indexFactor, whose squared magnitude doubles the integer exponent.
- 232–247. Convert the algebraic pairing into the weighted pairing. Cancel GL orders and use gramFactor divided by matrix count to leave the variable c_Q exactly m times.
- 248–276. Flatten pairs into a dependent finite set. Strict ordering supplies ramified ratios, the count is bounded by m², and the product is nonnegative with value one at the trivial twist.
- 277–303. For nonzero c(1), divide the modulus formula by its value there to obtain a half-integer norm power times the pair product. The desired operator statement also needs a positive fixed constant.
- 304–328. If c(1)=0 then the trivial chain has identically zero self-pairings. Injectivity forces the target space to be zero. All endomorphisms vanish and the nonnegative pair product itself serves with constant one and exponent zero.
- 329–343. Otherwise use ‖c(1)‖ as positive constant, multiply the normalized norm back and separate all inner products to prove Θ*Θ equals the scaled ordered product.
- 344–366. Choose nonzero constants A_i for each single lift. The factorization rescales the fixed positive constant by the reciprocal norm of their product.
- 367–390. The tame powers keep Q, so c_Q is common. Map the ordered list determinant to a scalar product and shift indices by one. Substitution cancels the fixed A_i and accounts for c_Q^m. Take norms since the volumes are real squares.
- 391–409. Evaluate at one and divide. The fixed constant cancels by positivity, leaving the norm power and strict-pair product raised together to targetDim and each single volume ratio once.
- 410–429. Package positivity of both kinds of determinant with one exponent valid simultaneously across twists.
- 430–447. Under small ratios, flatten the inverse correction before the dimension power and apply the ramified product height bound. Enlarging the pair count to m² costs at most m²·t·x₁.
- 448–464. Centrality and orthogonality make e₀ act as identity on each good tuple idempotent. Applying any algebra representation gives the claimed range inclusion.
- 465–484. Expand both group algebra actions as sums over the chosen finite group. Elementwise equivariance and linearity intertwine the full actions with singleLift.
- 485–506. To capture the good-lift range in a subspace N it suffices to include lifts of good joint eigenforms whose images belong to a good tuple summand.
- 507–528. Pull N back along singleLift after e₀. The imported spanning result reduces to eigenforms. Split e₀ as a sum, use preservation of eigenspaces and the range inclusion on each piece, then exhibit the lifted preimage by equivariance.

## New/Determinant/Chain/SquareLaw.lean | 1–511

- 1–38. The finite law relates sums against matched functions supported on complementary inverse rows and forward columns. The Fourier application additionally requires primitivity.
- 39–67. For a splitting b ⊕ a ≃ n require determinant covariance on the left for L and right for L′, and the L′ sum equal to c times the L sum for every matched pair.
- 68–85. pointDatum singles out the inclusion. nextDatum imposes bottom blocks zero and identity and divides p at the negative top-left by the number of free top-right blocks. swapFirstTwo reorders the split.
- 86–113. Row and column assembly are bijective with block pairs. Iterating gives the four-block summation order B,A,D,C. Entrywise, the inclusion stacks identity over zero.
- 114–131. The support conditions collapse two inner sums, leaving the average over s and the sum weighted by p(−η). Real normalization makes conjugation commute with extension.
- 132–156. Inverse determinant character kills nonunits and cancels covariance on GL, leaving a group order. The point identity applies this principle to complementary graph matrices with opposite signs.
- 157–177. Insert matched block data from the indicator of w and reindex the sums. For each invertible diagonal block the indicator selects one other block. Covariance removes the invertible matrix, leaving both GL counts.
- 178–205. Evaluate the point identity at w stacking η over zero. After permutation a determinant-one shear introduces any free block s without changing L.
- 206–225. Reindex by negation and average the shear identity, cancelling a nonzero matrix count. The block inclusion g ⊕ 1 also specializes to g for empty complement.
- 226–255. Extend prescribed values by zero off inverse last rows. Equal inverse last rows force first columns to differ by a GL matrix built from opposite first rows and columns. A mixed determinant gives the corresponding determinant ratio.
- 256–276. Right inverse-character covariance cancels that ratio, so the prescribed values factor through inverse last rows. The extension and the assumed first-column support prove matching.
- 277–289. Uniqueness of a left partner follows pointwise from the prescribed values on the support and common zero elsewhere.
- 290–313. Translate the arguments by g and g⁻¹ with a common scalar and an extra χ(det g) on the left. Transport supports by g and factor the determinant to check matching.
- 314–330. Stack a left inverse of the first columns over the inverse last rows. The resulting determinant is a unit. Restrict its inverse identity to injected columns where the upper rows vanish to obtain a left inverse for the remaining block.
- 331–351. Pad either given row-block inverse by zeros. Apply the preceding argument to the other injection to produce the complementary column-block inverse.
- 352–370. Under IsValuationPair a left inverse on either row block makes the whole matrix primitive by zero extension, hence completable as first columns.
- 371–399. The Fourier version compares two orders of extension and transformation. The transform of nextDatum vanishes for nonzero lower-left block and otherwise equals the transform at −A times ψ(tr D).
- 400–414. Expand the trace into three terms. Negate η to identify the first transform, then primitive additive orthogonality in s cancels the averaging denominator precisely at C=0.
- 415–444. With primitive characters the comparison for left-covariant L uses the matrix Gauss constant times the number of free blocks. Squaring the norm adds 2|N||T| to the Gauss exponent |T|².
- 445–465. Multiplication by diag(1,g) makes the corner d transform by χ(det g). Evaluate its Fourier transform at identity to collapse the d sum, restoring the extension average by the matrix count.
- 466–491. The final law on the indicated shapes weights L′ by the Fourier transform of the conjugate input and L by that of its extended conjugate. Its multiplier uses an inverse power in squared magnitude.
- 492–511. Apply the ordinary rule to the transformed input. Equal GL sizes cancel. Positivity licenses inversion of the comparison constant, yielding γ with ‖γ‖² |R|^(|T|(|T|+2|N|))=1.

## New/Determinant/Chain/TriangleLifts.lean | 1–658

- 1–40. The triangle uses two choices of grid with fixed-level copies of a common corner within each. Only the first edge of each row invokes the Rallis formula here.
- 41–76. Pulling back along G.neg identifies forms on opposite spaces and preserves quotient integrals. Invert this pullback to construct the linear isometry formNegEquiv.
- 77–101. Evaluation at the negated point recovers the original value. Finite translations commute by definition. Linearity in the finite datum expands transposed lifts in point indicators.
- 102–123. Ordinary lifting integrates against modKernel over the source. For the opposite type the swapped arrow similarly identifies the transposed form with an integral over the target.
- 124–145. Inverse right translation on the transposed input becomes forward right translation of the kernel via automorphy and the theta lift action.
- 146–160. Simultaneous central flip scalars act trivially on the hom space leaving the character factor. oppositeChar inverts the original and multiplies by the splitting character to the rank.
- 161–184. Given opposite edge families with flags false and true, choose the transformed datum by precomposing with the inverse norm-minus-one scalar, conjugating and multiplying by c times conjugate κ.
- 185–209. Pull the opposite integral back, yielding the conjugate forward lift as c times a lift of the conjugate input. Trade the polynomial in the Petersson pairing. Antilinearity in the first slot gives the chosen scaling exactly.
- 210–240. Each node carries forms of its grid parameter and finite right action. The right edge uses gridHarmonic and pointDatum, adding block n+i+1 and twisting by that power for false.
- 241–265. Recursively compose opposite-space isometries for row copies. The false base uses chosenLevel and true uses the principal grid generator. triangleBase takes fixed vectors.
- 266–289. Express membership by translation invariance. Restrict the copy isometry to the fixed subspace for the embedding. Induct on rows for equivariance of the full isometry.
- 290–320. Both base levels are integral. The principal triangle level lies inside the base level by the reduction kernel or the grid ideal. Every transported base form therefore has the required level.
- 321–350. For i < m lift the reduced integral translation u enlarged by an identity block. The pair stabilizes the inclusion, so parameter correspondence and the Weil action give an intertwiner up to a unit phase.
- 351–382. The point indicator has squared mass one in the finite sum and a common left inverse on its support given by transpose. With tame triviality outside the modulus, imported sharpness gives mass 1/(matrix count · N₀).
- 383–405. triangleFirstLift means copy then lift. Its series uses cosets modulo integrality away from the conjugate-closed support, and divides each vacuum-weighted matrix coefficient by the rectangular matrix count.
- 406–426. Both grids have first target rank strictly larger than twice the initial rank. To prove a Gram representative lies at base level, use the intertwiner for each integral base-level element.
- 427–440. Test against all translates by surjectivity. Unitary translations preserve both pairings, the two phases cancel, and y is fixed, forcing v to be fixed too.
- 441–454. Apply the injective part of the imported Rallis formula to the joint harmonic, rank bound, sharp datum and transported level. Vanishing of the copy implies vanishing downstairs.
- 455–478. The series part gives one constant for the row before choosing the twist. Its two copied arguments are arbitrary x and fixed-level y.
- 479–486. Multiplication by N₀ cancels the GL factor in the sharp mass. Equivariance and isometry return the coset terms to row zero.
- 487–513. Combine base membership and the series statement. A zero representative tested against y gives zero norm of its first lift, hence y vanishes.
- 514–536. Signed transpose after conjugation is surjective. Reverse the signs and indices and apply again, checking on polynomial generators that conjugation and the paired signs cancel.
- 537–559. Specify both signs of the kernel, the row character inverse adjusted by rank, and polynomial and finite matrix data ordered target by source.
- 560–589. Left and reversed pairs use the same characters and true type flag with opposite endpoints. Their transposed lifts supply respectively descent and ascent.
- 590–613. Allow an arbitrary finite datum on the right lift and recover triangleLift at the inclusion indicator. The descent expands by the general point sum.
- 614–637. Expand the ascent with reversed matrix shape. fourierDatum applies the primitive transform to conjugate data. Character weights and parameter correspondence establish the right edge when i+n < m.
- 638–658. The two directions of imported left parameter correspondence give polynomials for the left and reversed edge families under the same strict index bound.

## New/Determinant/Chain/TriangleNorms.lean | 1–498

- 1–41. Two counts enter the application, the upper triangular group order and the scalar in a weighted chain Gram form. The latter tracks abstract multiplicative moduli along rows.
- 42–65. Split off the final T block. Checking the four index combinations shows upper triangularity is exactly triangularity on the old corner and a zero lower-left block.
- 66–96. The zero block makes invertibility equivalent to invertibility of both diagonal corners. Splitting and reassembling give a bijection with the smaller parabolic, free rectangle and GL(T).
- 97–121. At zero blocks use the full GL(N). Each extra block adds |BlockIndex j|·|T| to the exponent of |R| and one GL(T), with exponent independent of the ring.
- 122–151. SquareCommutes compares w_n a d to w_(n+2) d a divided by conjugate β, totalized at zero. SquareAdjoint separately requires adjoint vectors and a pairing identity with κ.
- 152–168. IsTriangle assumes the commuting squares, first adjointness on embedded copies, return of d a to the next copy and trivial kernel there.
- 169–193. HasSquareModuli specifies unital multiplicative M, first constants of modulus L(i+1,i+n+2) and second constants of modulus one. weightedChain starts at identity and appends w_n a.
- 194–210. ChainCommutes moves the first d a past n weighted arrows with scalar w_(n+1)/(w₁ w₀ conjugate β). ChainAdjoint compares corresponding length n images of the same embedded vector.
- 211–234. Append one arrow, substitute the square relation and reassemble the longer weighted chain. The constants multiply without cancelling a potentially zero β.
- 235–259. For adjoint extension choose the vector supplied by the square, use conjugate symmetry to move the upper arrow, apply the shorter adjoint relation, then the lower pairing rule. The shared weight transfers to the lower chain.
- 260–285. Induct from first adjointness to obtain chain adjoints of modulus one. Empty-chain commutation with constant one uses nonzero weights.
- 286–301. Plain triangle commutation follows by induction with arbitrary square witnesses and requires no modulus law.
- 302–322. With specified moduli the same induction appends exactly L(i+1,i+n+2) at the new upper endpoint of the product over k.
- 323–343. Choose compatible constants by cases on HasSquareModuli. When available multiply the adjoint and commutation moduli. Otherwise only commutation is promised.
- 344–363. For a killed embedded input take the preimage of d a in the next copy. Commutation makes the shorter chain kill that preimage. Induction and first injectivity conclude without dividing by the square scalar.
- 364–384. If V is nontrivial, β=0 would kill the shorter-chain image for a nonzero starting vector by totalized division. The two injections rule this out.
- 385–397. Extending a chain by any given commuting square forces the product of its constants nonzero and therefore its last factor nonzero under the same hypotheses.
- 398–416. For the Gram recursion replace x by the preimage x′ of d a. A subsingleton V makes both sides zero. Only the nontrivial case needs nonvanishing β.
- 417–431. First-slot scaling removes conjugation from β. Moving the final unweighted arrow on the second side gives κ w_n, leaving κ β w₀ w₁ w_n/w_(n+1) times the shorter Gram form.
- 432–453. Assume w₀ times each first Gram pairing equals C_i times the pairing via S_i on U with s mapping to V. For i+n=m seek the ordered S_i through S_(m−1) product with weight w₀ w₁^n/w_n.
- 454–476. The empty case uses isometry. The shorter row accounts for pairs with first index greater than i+1. Add exactly those beginning at i+1 via β, while the adjoint and first constants have modulus one.
- 477–498. The first adjoint and isometry turn w₀ times the x′ pairing into C_i times the pairing with S_i applied after the shorter product. Cancel w_n, combine powers of w₁ and apply this first Gram equality to the remaining w₀.

## New/Determinant/Norms/AdjointThetaLift.lean | 1–1080

- 1–41. The descent pair lifts from W to definite V using highest-vector data. Goals include the class-sum adjoint, chosen group equivariance, sharpness, injectivity and two normalizations of the Gram series.
- 42–73. The literature discussion concerns the large-rank setting. Here a general pair has finite source and target index types and a CM field with Weil data.
- 74–98. Lift the enlarged chosen reduction diag(s,1) at the target. The block transformation law for this pair of integral elements multiplies by the inverse tame determinant product, unchanged by integrating the infinite datum.
- 99–121. The action on target algebraic forms is translation by this lifted element times the forward character product. The matching equivariance assertion for descent concerns right translation on the source.
- 122–138. Express descent by a conjugated swapped lift. Moving translation across the kernel introduces the inverse character, exactly the conjugate of the formAction scalar.
- 139–154. With nonempty source and fitting parameters, the edge theorem supplies both an arrow on the prescribed types and a swapped arrow on their conjugates.
- 155–172. Define thetaLift on all source forms of the fitting type. Convert the lifted function to an algebraic form and restrict its codomain using the level character action on the highest-vector datum.
- 173–190. Converting that form back to a function recovers the forward lift by the equivalence. Forgetting just its level gives the direct algebraic image.
- 191–213. For an integral source translation the character product is nonzero on invertible reductions. Intertwining at the lifted target element and cancelling the inverse scalar proves thetaLift equivariance.
- 214–230. At a split place outside the conjugate-closed bad set, transfer spherical polynomial p to the rank-difference q-Pochhammer at αX times p at q^t αX/β, with α and β the two Frobenius values.
- 231–250. Tame triviality at both places supplies unramifiedness. Disjointness makes the vacuum projection fix the datum. Apply the imported transfer and the algebraic-form equivalence.
- 251–269. singleLift is the domain restriction to principal forms for 1 ≤ j ≤ m and the zero map elsewhere. Evaluation at a lift index unfolds the former branch.
- 270–294. Prepare the adjoint and block mass calculations, distinguishing the chosen and twist sets and the normalization by the matrix count.
- 295–314. Convert Ξ to a target form and conjugate it before and after swapped lifting. The normalized class sum equals this adjoint lift times the level index and weight dimension.
- 315–341. Pass from the algebraic pairing to Petersson, apply arrow adjointness and move the scalar into the second argument. The swapped edge and scalar closure also give the descent the required source type.
- 342–361. Expand the vector kernel times y in an orthonormal basis. Each coefficient is y times a conjugate descended form, integrable by the two L² bounds. Sum finitely and reconstruct by the kernel pairing.
- 362–385. For h=(x,k), transfer the inverse real action on the vector kernel to the highest vector by Gram invariance. Reality of this vector and Fock equivariance recover the scalar theta kernel at (g,h).
- 386–409. Compare the vector integral with thetaLift by injectivity after conversion to functions. Continuous linear evaluation commutes with the integrable expression, reducing pointwise to the scalar lift.
- 410–435. Split rows into the embedded indices and their complement. The constrained square block runs through GL_r while the remaining (n−r)r entries are free.
- 436–452. blockFn requires the inclusion at chosen places and multiplies twisted block determinant characters elsewhere on the support. The old datum at chosen exponent two reduces to exponent one because both depend only on residue reductions.
- 453–476. A finite character times its conjugate on a determinant detects invertibility. Reduction of matrices to local families is injective by CRT and surjective by comparison of finite cardinalities.
- 477–506. Use the CRT equivalence to factor squared values into local indicators. If any chosen inclusion fails both sides vanish. Otherwise the twist determinants leave exactly the unit tests.
- 507–525. Sum locally. Each chosen factor counts one point, each twist factor counts a GL block and free rows. The total squared norm is |TwistGL| times normQ^(rankDiff·r).
- 526–550. On the support the selected square block is identity at chosen places and invertible at twist places. These define a family of units.
- 551–561. Lift all the units simultaneously. The chosen reduction gives level membership and equality at each residue identifies the entire reduced matrix with the selected block.
- 562–577. Check sharpness by including the full principal kernel in J_M, bounding J_M by the integral group and ruling out zero using the squared count.
- 578–588. The pair (k,1) fixes the datum for chosen-trivial k. The transpose inclusion extracts precisely the supported block realized by the preceding integral lift.
- 589–607. Divide the squared count by the total rectangular matrix count and chosen GL order. With equal signs or nonempty modulus support, sharpness of the vacuum extension has exactly this blockMass.
- 608–629. gramFactor is target level index times blockMass before the matrix division. twistFactor is normQ^(rt) times the local full-rank factors for exponents t+1 through t+r.
- 630–645. chosenFactor uses those full-rank proportions at chosen places divided by source GL orders. It is nonzero because all residue sizes exceed one and exponents are positive.
- 646–658. Expand the level index into local components. Multiplying each twist parabolic index by its GL_r order turns it into the index fixing the selected basis columns, already present at chosen places.
- 659–683. The stabilizer index counts full-rank matrices, hence equals q^(nr) times the local proportion. The global matrix count is the nonzero product of these q powers.
- 684–710. Cancel the matrix powers, then split the remaining proportions by place and reorganize the order denominator and twist power to prove gramFactor/count equals chosenFactor times twistFactor.
- 711–744. For a fixed tame twist, rallisTerm includes the rectangular division whereas liftSeries uses unscaled vacuum coefficients. The target rank exceeds twice the source rank.
- 745–758. Use sharpness, the resulting unramified and support conditions, and the rank inequality to obtain a principal form realizing the series on any compatible rank-r space.
- 759–783. Test against x. The imported termwise Petersson summation applies because y is bounded measurable and x is integrable by its square-integrability. Its sum is the inner product with the series form.
- 784–813. Choose realizations and prove their additivity and homogeneity by separating with all x. Each equality uses uniqueness of the sum after linear operations on the coset terms.
- 814–833. Choose this endomorphism as rallisOperator. Its underlying function is liftSeries and its pairings sum the unscaled coset terms.
- 834–863. For valid j specialize thetaLift adjointness. Chosen-trivial integral translations fix the descent by equivariance. With the established form type this gives a principal form identical to the adjoint by pairing separation.
- 864–881. Pointwise the adjoint pairs the vector kernel in the first slot with its input. The forward map integrates y times the same vector kernel over the source quotient.
- 882–906. A zero descent is equivalent to vanishing of all pairings against lifts by the adjoint equality and separation. Converting singleLift to functions gives the highest-vector lift.
- 907–930. Apply Rallis injectivity to the fitting large-rank edge and sharp datum on the given principal level. A zero algebraic lift converts to a zero analytic lift, forcing y=0.
- 931–954. Choose the Rallis constant at the trivial twist because the infinite data are fixed. Multiply by the target weight dimension for a nonzero scalar independent of the tame twist.
- 955–980. For the twisted pair obtain a Petersson series with blockMass. Conversion to the class pairing adds index and dimension. Substitute index times mass to get gramFactor multiplying the divided coset terms.
- 981–1009. Absorb the fixed nonzero chosenFactor into the constant. The matrix division then leaves twistFactor multiplying the unscaled vacuum-weighted terms.
- 1010–1023. Testing the adjoint composite against all vectors and using uniqueness of the operator series sum gives singleLift* singleLift = c_j c_Q R.
- 1024–1041. An eigenform has the required spherical polynomial off the chosen conjugate closure. Restrict to split places also away from twist support and transfer to its lift.
- 1042–1062. Compose the Hecke polynomial at the special root with the lift. Each joint eigenspace is killed by the transferred polynomial identity. Their imported spanning property gives vanishing on all principal forms.
- 1063–1080. Use a residue lift of the chosen group element and specialize pair equivariance to show singleLift intertwines principalRep and formAction.

## New/Determinant/Norms/VectorKernel.lean | 1–173

- 1–32. With block and vacuum data fixed, the Fock vector varies linearly in weight coordinates. One vector-valued kernel represents all evaluations through the conjugate-linear first Gram slot.
- 33–57. conjKernel evaluates the conjugated theta function on conjugated coordinates at trivial real target component. normalizedDescent sums this linear functional over finite classes with inverse automorphism weights.
- 58–83. Construct the kernel by applying the inverse Weyl Gram matrix to conjugated basis evaluations. Positive definiteness permits cancellation. Expand ζ in coordinate vectors and remove double conjugation.
- 84–103. Swapping the Gram slots gives exactly conjKernel. The combined transformation law uses the rational weight action and the level character on the selected diagonal blocks.
- 104–128. The finite-order character has unit modulus and the weight action preserves the Gram pairing. Write every test vector as an image under this combined unitary map. Scalar kernel equivariance then proves the vector law by separation.
- 129–144. Setting respectively the level element and rational element to identity separates rational covariance from the level eigencharacter.
- 145–160. The open-level eigencondition gives smoothness. Together with rational covariance and the same eigencondition it packages g's kernel as an algebraic form evaluating to the original vector.
- 161–173. Substitute the kernel-first Gram identity into the normalized class sum. The class formula for the level inner product identifies it with ⟨vectorKernelForm g, Ξ⟩.

## New/Determinant/Twist/FitTwists.lean | 1–235

- 1–40. A family chooses an m-fold twist separately at each prime and isomorphism. These definitions specify demands for congruences. The literature pointer to FitTwistsExist supplies no existence proof here.
- 41–73. The trivial twist has empty Q and trivial character, and forgetting the m-fold condition on one gives one. Omitted Euler factors include conjugates.
- 74–96. ratio is the complex-valued quotient of absolute L-values at z. The numerator uses (ν ϑ^s)⁻¹ and omits Q additionally. The default sign is positive.
- 97–111. RankOneIndex splits as 12,4,4 and truncated 2z−20, giving 2z when z≥10. goodLift simply restricts singleLift to the e₀ image.
- 112–137. Ramification requires exact chosen support. A main pair for j must meet the lift-rank condition, m<z≤r, 1≤j≤m, prescribed tame power and the pointwise band w_j+r−t ≤ c ≤ w_j.
- 138–154. The local order bound gives ramification for main pairs since j lies in the allowed interval. The logarithmic budget is errorUnit/(m k).
- 155–172. For fixed ι, twist, j and β, a single endomorphism Λ of the lift range Z must have ‖ι det Λ‖ ≥ exp(−dim Z·r·β). It sends the orthogonal projection of each eligible ι-integral form back into the integral lattice. Eligibility uses the false lifts in Z perpendicular with e₀.
- 173–193. HasDenominatorsLe also bounds by exp β the ι-norm of the pairing of two projections onto the rank-one trivial-lift line, for every main pair at j and every two ℓ-test forms.
- 194–204. At fixed j one function γ of the prime works for all isomorphisms at that prime and bounds the j-th powers. Its sum over every finite prime set fits the budget. This structure has no separate nonnegativity field.
- 205–213. The distinct IsNegligible condition requires nonnegativity for every natural argument and weights by log ℓ on finite prime sets with bound x^C.
- 214–225. HasSmallRatios requires coprimality at each index and inverse-ratio height ≤ x₁ for every lift index, ramified pair and sign. Restriction to main pairs alone would weaken this condition.
- 226–235. IsRegularFamily extends small ratios by requiring a denominator function for each j individually. The function may vary with j. No family is constructed.

## New/OneLift/TestedForms.lean | 1–622

- 1–32. Point forms allow prescribed finite data. The projection comparison uses orthogonality to false lifts and the adjoint of a Hecke polynomial for each conjugated pairing.
- 33–68. The pair fixes weight, embedding and two kinds of places. Translating the support by an integral element A will precompose the descent datum with A⁻¹.
- 69–88. IsPointLift requires support on the indicated places and conjugates, selected columns Y at chosen places, and rows e equal to the corresponding unit rows indexed by incl at twist places.
- 89–115. Complete the full-rank chosen columns to invertible matrices. At twist places complete the unit columns indexed by e and transpose. Lift both families simultaneously with the required support.
- 116–134. classForm is a linear delta form on a single double class including the rational equivariance sum. Inner products are Gram pairings summed with inverse stabilizer orders.
- 135–158. Apply the delta class-sum identity to the pairing with φ. The rational representation preserves Gram and finite-order level phases cancel between slots, leaving evaluation at h.
- 159–182. Use the same delta identity with the equivariant conjugate kernel to evaluate descent at g. It is the conjugate modKernel with polynomial from star v and block datum at chosen exponent two.
- 183–206. Choose a witnessing pointLift A and record its properties. The point form is the class form at hA.
- 207–229. Pairing evaluates φ at hA against v. The desired pointFormDatum tests exact equality to Y at all chosen places, then multiplies determinant characters of the e rows over twist places.
- 230–251. For the reduced A⁻¹X the chosen inclusion test is equivalent to X=Y since A takes the inclusion to the prescribed columns.
- 252–264. Transposed inclusions select rows. The e-row condition inserts A beside A⁻¹, giving exactly X on the e rows at twist places. Substitute in the residue product.
- 265–285. The point-form descent formula returns to h with pointFormDatum applied to the residue family and retains the Fock polynomial on conjugate coordinates.
- 286–302. Reduction respects inverse multiplication. The kernel translation introduces a trivial determinant character here, so the preceding residue identity removes A from the argument.
- 303–333. Extend innerAt σ to a translation-invariant smooth pairing times the level index. Its first scalar action is σ⁻¹ conjugation σ. Applying σ reduces rational invariance of the matrix form to known Gram invariance.
- 334–350. Apply the imported Hecke adjoint theorem on spherical forms. A split off-level polynomial moves to the conjugate place with parameter σ⁻¹(conj(σX)).
- 351–376. Orthogonal complements use the ordinary pairing. At a split off-level w, falseLiftsAt is the intersection of the group-algebra image, the Hecke kernel at the lift root and the supplied subspace Z.
- 377–396. Require orthogonality for every such w. IsTestForm additionally requires integrality at every place above ℓ and fixes the tuple idempotent at X−1 and the auxiliary subspace to the normalized descent kernel.
- 397–421. Compose ι with completion. Selmer.DenominatorLe requires one operator on Z with determinant lower bound, taking projections of eligible forms to integral forms and pairing integrally against every everywhere-above-ℓ integral test vector. The latter is an extra clause beyond ClearsProjection.
- 422–445. The product of tame determinant values is torsion. The chosen group action on smooth forms is translation multiplied by this root of unity.
- 446–457. Every σ preserves finite order, so the transported conjugate scalar times the scalar equals one. Translation invariance now gives invariance of innerAt σ.
- 458–472. An endomorphism commuting with each chosen group action preserves the image of any group algebra element by expanding its finite sum.
- 473–494. The Hecke polynomials at two eligible split places commute, even for equal or conjugate places. Expand the two sums, use spherical Hecke commutation and switch the summations.
- 495–516. For every σ a central projection is self-adjoint by group invariance. The Hecke polynomial has a commuting adjoint by combining the conjugate-place formula with polynomial commutation.
- 517–537. If A z=0, commutation implies the adjoint image has zero self-pairing, so range A pairs trivially with ker A for every σ. At σ=1 the orthogonal complement of the range lies in the kernel too.
- 538–558. Read normSqAt as the real part after σ of the self-pairing by moving real part through the class sum. Vanishing of both cross terms and nonnegative squared norm give the Pythagorean inequality.
- 559–584. With e₀ central, the ordinary perpendicular of Z+ker e₀+range A lies in the false subspace defined with Z perpendicular by symmetry and normality. Taking perpendiculars again puts eligible y in that sum.
- 585–603. For one eligible w assume Z lies in the e₀ image and Hecke kernel. Decompose y=z+x with z in Z and x in ker e₀+range A using the universal false-lift condition.
- 604–622. Split x. Self-adjointness kills its kernel component against Z and normality kills its range component for all conjugated pairings. At identity this identifies z as the ordinary projection. At arbitrary σ it gives contraction by Pythagoras.
