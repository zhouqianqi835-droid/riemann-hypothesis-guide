## New/Determinant/Chain/ChainNorms.lean | 1–807

- 1–25. A row extends an interval on its right. Descent deletes the left block and reversed lift restores it. The auxiliary triangle adds a base line, shortens each block and suppresses the twist.
- 26–51. The first square will carry the quotient ratio only modulo a fixed constant and norm power. The levels distinguish principal chosen places from a flag condition at Q.
- 52–78. The comparison to the literature concerns injectivity beyond a single lift. Import OneSquare and the finite and formal triangle calculations.
- 79–101. Entry parity balances the negative counts across opposite corners. Only stem entries can be negative and one block already exceeds stem size, giving a strict range bound.
- 102–118. Ranks grow arithmetically. Positivity of the lift distance j and the halfGap bound put the jth rank below the magnitude of the quotient weight.
- 119–141. For even combined rank, compare character exponents additively in each flag case. The product is rankTwist of the quotient character times triangleTwist to distance n+1.
- 142–165. Require adjacent left edges and a tame character for the inverse twisted quotient. The point-data square has fixed C, κ and a nonzero denominator c varying with twist.
- 166–193. Test composites by any linear functional. Supply OneSquare with two right edges of common index, swapFirstTwo, signature, rank difference t−z.toNat, range, weight and character identities. The c norm uses that many L factors.
- 194–216. The first square weights the descent-first path by Nₙ and the other by Nₙ₊₂ times the inverse conjugate of β. Only false requires the quotient modulus.
- 217–239. Use tameness at distance n+1 and β=conj(c/κ). Expand both descents into indicators and apply sum_eq_nextDatum to the inner-product functional.
- 240–250. Identify the quotientRatio by the difference of indices. Norm division changes C to C/‖κ‖², with no need to cancel κ.
- 251–277. In the false reversed square start from the smaller corner and finish at the larger. Exchanging row and column blocks now compares paths through equal ranks.
- 278–302. Reuse the diagonal and weight bounds with reversed order. OneSquare takes rank difference zero, so the L product is empty and ‖c‖² is constant.
- 303–332. A norm square reciprocal to a residue size power gives modulus class one. The ascent relation uses Fourier data before and after nextDatum and has no explicit GL weights.
- 333–352. Obtain primitive characters from tameness and the additive character lemma. Multiply the Fourier summation scalar by κ/c, both of modulus class one.
- 353–369. Apply the Fourier identity to the two matrix indicator sums and reassemble reversed lifts by right linearity of the inner product.
- 370–406. Conjugating the kernel swaps spaces and characters, Fourier transforms the conjugate datum and flips the conjugate polynomial with signs. A central shift remains on g and the norm identity forces the turn scalar nonzero.
- 407–430. To represent the descent adjoint, compare this flipped polynomial with a chosen reversed edge via the Petersson identity. The factor is turn times conjugate κ.
- 431–456. Conjugate the integral pointwise. Translate both forms by the inverse central element to cancel the shift and conjugate the traded pairing.
- 457–479. Obtain the converse independently by taking a polynomial whose conjugate flip is Φ′. Only turn must be inverted, avoiding any assumption on the polynomial comparison scalar.
- 480–499. The conjugated lift of conjugate y equals turn times the translated-input reversed lift. Pair with x and use the original edge to trade the polynomial.
- 500–522. The central pair acts on the datum through a circle character. Apply the invertible target translation to deduce the inverse-translation relation with phase η.
- 523–533. The swapped arrow and source and target conditions give a representing vector for the adjoint of each right lift.
- 534–553. The second square assumes x′ represents the upper adjoint of x. Compare the descent of x′ against y with the descent of x against the lower lift of y.
- 554–578. Turn the first descent, move x′ across the pairing, exchange reversed and right lifts, commute translation and turn back. The product c₀ γ η c₁ retains modulus class one.
- 579–606. Choose left polynomials throughout the valid region. At n=0 select finite data realizing the adjoint pairing after negation of the source.
- 607–623. Extend the initial datum recursively by nextDatum. Equality tested against arbitrary x gives SquareCommutes for those same descents.
- 624–649. Pull the first descent after first lift back through the negation isometry. Its pairings are first-lift Gram pairings, so the imported first-lift result gives base membership and zero reflection.
- 650–671. For false record both square laws under the multiplicatively closed modulus relation, using the adjoint witness just obtained.
- 672–695. Identify the first-block parabolic index by its vanishing entries. The final level index splits into chosen GL orders and twist flag indices.
- 696–710. Each Nₙ instead uses full GL orders at both sets of places by the product ring formula.
- 711–735. Write the final index as C times N(Q)^k δ^m Nₘ/(N₀ N₁^m), δ the first descent gramFactor. The trivial twist fixes the chosen-place constant.
- 736–763. Replace the local GL orders at 1 and m by index times flag cardinality. Clear nonzero denominators and collect the residue exponent (k₁−tr)m−kₘ.
- 764–789. Convert algebraic forms back to functions and identify principal-level weights with the weighted chain. The class pairing multiplies its Petersson pairing by final index and target Weyl dimension.
- 790–807. A zero image forces zero weighted-chain self-pairing by nonvanishing of those factors. Apply formal triangle injectivity on the base.

## New/Determinant/Chain/Moduli.lean | 1–430

- 1–36. Fix chosen places with exponent e and twist places Q with exponent one. An m-fold twist retains nontrivial local powers through m.
- 37–60. The residue cardinality is the fixed chosen product to e times normQ. lRatioProd takes absolute twisted over untwisted inverse-character values for 1 through s, omitting Q in the numerator as well as the chosen places.
- 61–79. Inversion preserves both incomplete functions by weight and triviality off their respective supports. Products of norm quotients are nonnegative.
- 80–98. Cast the product to complex lowerPoint ratios over the critical interval or remove inverses using the two L identities.
- 99–118. Apply the imported ratio-square formula and descend the equality to reals. The twisted lValueProd gains N(Q)^(z²) times the squared ratio product.
- 119–136. At the trivial twist verify denominator nonvanishing before reducing each ratio to one. HasAbsUpToNormPower allows a zero fixed constant and any integral norm exponent.
- 137–161. Multiply witnesses by adding exponents since normQ never vanishes. Fixed chosen factors and constant complex functions fit modulus class one.
- 162–176. Inversion negates the exponent. Finite product closure follows by adjoining one factor at a time.
- 177–196. For nonnegative f normalized at one and c(1) nonzero, evaluate C there. Equality of squares gives ‖c(ϑ)/c(1)‖=N(Q)^(k/2) f(ϑ).
- 197–221. With e positive replace the place set by the union. Absorb the untwisted product and z² exponent for powers of twists. IsRamifiedRatio additionally requires ramification and an allowed lift power.
- 222–244. For twists with HasSmallRatios, each inverse ramified product costs at most t x₁ in height by summing over lower critical points.
- 245–264. Combining #s factors costs #s t x₁. Coprimality makes the rational norm power free. Each ratio is nonnegative and normalized at one.
- 265–295. The nth power of the common geometric step has weight −n gap and endpoint t. Log bounds ensure criticality, and 1≤n≤m ensures exact chosen ramification.
- 296–321. quotientRatio uses truncated j−i. For i<j≤m this is a valid lift distance and identifies the required ramified pair.
- 322–344. For squarefree modulus locate a nonzero residue of a by CRT on 1×1 matrices. Choose a local unit x detected by the tame character and lift (x−1)/a.
- 345–359. Multiply the lift by the local idempotent. Then 1+ca is x there and one elsewhere, yielding a character value neither zero nor one.
- 360–379. Ramification and twist support give tameness at positive chosen exponent. Inversion changes the weight sign and inverts the residue character.
- 380–393. For either sign reduce the L product to the inverse formula, using inversion symmetry for the positive case.
- 394–416. Package the two tameness conclusions and both norm identities under the common hypotheses of a ramified pair and a twist.
- 417–430. Specialize inverse tameness to powTwist n. The m-fold hypothesis makes this a twist of the original modulus.

## New/Determinant/Chain/NormOfChain.lean | 1–528

- 1–26. Volume denotes the determinant of the Gram operator. Compare good single lifts and the chain on target forms via Rallis operators, then describe spanning by eigenforms.
- 27–59. Import equal multiplicities and chain norms. The twist factors and quotient ratios come from different parts of the Gram computation.
- 60–74. Test against all x to infer u* u=a S. Taking determinants raises a to the dimension of the domain. The jth volume uses the jth twist power.
- 75–89. Injectivity of the single lift survives restriction to good forms. Its squared normDet and hence the complex volume are positive.
- 90–113. Restrict the chain to target forms to obtain Θ with the specified algebraic level, weight and character. Chain injectivity gives positive chain volume.
- 114–138. The single adjoint identity gives (Aⱼ c_Q)^d times a series determinant. Imported equality of dimensions and determinants transfers this from Wⱼ to Y₀.
- 139–167. rallisProduct orders the series by increasing j. The weighted pairing has coefficient κ N₀ N₁^m/(Nₘ M^m), M the cardinality of matrices over the combined modulus.
- 168–186. For each first lift identify two sums by uniqueness. Put M⁻¹ inside the operator and retain the fixed Cᵢ outside the inner product.
- 187–199. Invoke the false triangle with its square moduli. Extract one M⁻¹ from each list entry without changing operator order.
- 200–221. The passage to algebraic forms uses the last-level index. The remaining twist dependence sought is c_Q^m and one ratio per strict index pair up to a constant and norm power.
- 222–247. Combine Weyl dimension, chosen factors and index constant. The residue exponent doubles on squaring the norm. GL factors cancel and gramFactor/M splits into chosenFactor times twistFactor.
- 248–276. The dependent sum of strict pairs has size at most m². Each pair supplies a ramified ratio, hence their product is nonnegative and one at the trivial twist.
- 277–290. If c(1)≠0, normalize its modulus to get the product times N(Q)^(e/2).
- 291–313. Seek an operator identity with a positive constant even though the preliminary Gram comparison permitted zero.
- 314–328. If c(1)=0, positivity of the pairing and chain injectivity force every target vector to vanish. All endomorphisms then vanish so the ratio itself works with constant one and exponent zero.
- 329–343. Otherwise the constant is ‖c(1)‖. Move the adjoint across and test all vectors to obtain Θ* Θ=c c_Q^m R.
- 344–366. Choose nonzero single-lift constants simultaneously. Divide the positive norm constant by the norm of their product.
- 367–390. All twist powers retain Q. Take determinants of the ordered product, reindex from Fin m to 1…m, and absorb the common c_Q^m and series determinants into single volumes. Norms remove phase since volumes are real squares.
- 391–409. Divide by the trivial-twist identity. The fixed constant cancels and the norm-power and pair product together retain exponent targetDim, while individual determinant ratios already include their own dimensions.
- 410–429. Package the factorization with positivity of the chain and each single determinant for every m-fold twist.
- 430–447. HasSmallRatios bounds the inverse correction before its dimension power by m² t x₁, using the rough pair count.
- 448–464. Orthogonality and centrality give e₀ times each good tuple idempotent equal to itself. Applying the representation embeds each image into the good image.
- 465–484. Expand the group algebra action as a finite sum and commute singleLift with each chosen group element.
- 485–506. To contain the good-lift range it suffices to contain each lifted good eigenform lying in a specified good tuple image, for all systems and tuples.
- 507–528. Pull the containment back along the lift after e₀. Decompose into joint eigenspaces and then tuple pieces. Each piece stays good and in its eigenspace, and equivariance gives the required image witness.

## New/Determinant/Chain/SquareLaw.lean | 1–511

- 1–38. The finite model compares matched matrix sums with their extensions and Fourier transforms. Matching uses complementary columns and inverse rows with a determinant character.
- 39–67. SquareLaw assumes left and right covariance and the sum identity for every matched pair over the full finite commutative ring.
- 68–85. pointDatum singles out the inclusion. nextDatum vanishes unless the bottom blocks are 0 and 1, then divides p of the negative first block by the number of possible shear blocks.
- 86–106. Reconstruct matrices bijectively by rows or columns. Successive splitting produces the ordered fourfold sum over B,A,D,C.
- 107–131. Write inclusion as stacked identity and zero. Summing nextDatum removes two blocks and leaves the normalized shear average. Conjugation commutes with this extension.
- 132–143. Inverse determinant weights kill nonunits. On GL the character cancels against covariance and leaves the group order times one value.
- 144–166. Test the square law with matched block functions built from the indicator at w. Reindex along σ and split the two sums.
- 167–177. On invertible blocks the indicator forces the complementary rows or columns. Covariance and the determinant-weighted sum lemma yield the two GL factors at (1,−w) stacked and (w,1) side by side.
- 178–205. Take w stacked from η and zero and permute blocks. Left multiplication by the upper shear introduces s without changing the character since its determinant is one.
- 206–216. Negate the summation variable and average the point identity over s. The free-block denominator cancels on the p side.
- 217–234. Embed GL by adjoining an identity block. matchOf extends the character times first-column value along inverse last rows by zero.
- 235–256. Equal inverse last rows imply the two first-column blocks differ by an invertible h, constructed with inverse first rows. Two determinant identities give det γ′=det γ det h.
- 257–276. Support on first columns and inverse character covariance ensure the matchOf value is independent of the chosen completion.
- 277–289. A matched left partner is unique since values on inverse last rows are prescribed and all others vanish.
- 290–313. Translation sends x to xg and y to g⁻¹y. Multiply both values by c and the left one also by χ(det g) to preserve matching.
- 314–330. Stack a left inverse s above inverse last rows. The determinant is a unit. On columns where s vanishes the corresponding inverse submatrix yields a left inverse of the remaining block.
- 331–351. Extend a left inverse of either row block by zeros and apply the preceding construction to the complementary columns.
- 352–370. Under IsValuationPair, a left inverse on either block makes the whole matrix primitive and hence completable to first columns.
- 371–399. The Fourier transform of nextDatum at blocks A,B,C,D is supported on C=0 and equals the original transform at −A times ψ(tr D) there.
- 400–414. Separate the trace into three terms. Negation reindexes η and primitive additive orthogonality averages the s term to the indicator of C=0.
- 415–444. For primitive characters compare two weighted sums against left-covariant L. The intermediate scalar is a determinant Gauss sum times #Mat(N,T), with norm square #R^(T(T+2N)) using cardinalities.
- 445–466. The lower corner d transforms by χ(det g) via diag(1,g). Fourier evaluation at the identity replaces its sum by G times the value at d=1. Restore the shear average.
- 467–491. The Fourier square uses equal middle ranks and compares transforms of conjugates before and after extending p. Its scalar beyond c has the reciprocal norm square.
- 492–511. Apply the direct square to the transformed conjugate. Cancel equal nonzero GL orders and divide by the intermediate scalar, nonzero by its norm formula.

## New/Determinant/Chain/TriangleLifts.lean | 1–658

- 1–40. Arrange forms and lifts on either triangle. First edges use an imported Rallis formula with the principal-modulus level and source GL order.
- 41–77. Pull quotient integrals back under group negation. The equivalence of form conditions and equality of integrals yield a linear isometry between opposite spaces for the same parameter.
- 78–102. Evaluation at the negated point recovers the original value. The isometry commutes with finite translation. Expand a transposed lift linearly in matrix indicators.
- 103–123. The ordinary lift integral is definitional. For a transposed lift the swapped edge identifies the function with the target quotient integral.
- 124–145. Transfer inverse translation of the input to direct translation of the kernel by the theta action and automorphy.
- 146–160. Paired central flip scalars act trivially on the Hom argument, leaving the pair character. The opposite character inverts the original and adds the rank power of upsilon.
- 161–184. Assume compatible edges for the source and its opposite with complementary flags. Choose conjugated, rescaled finite datum times c conj κ to realize adjointness.
- 185–209. Pull back the integral over the opposite space and conjugate the kernel. Trade its polynomial for Φ′ in the Petersson pairing. Conjugate linearity on the left accounts for the scalar.
- 210–241. Each node uses the parameter kernel and finite right translation. triangleLift adds block n+i+1 using the adapted character, joint harmonic and inclusion indicator.
- 242–265. Iterate negation isometries to copy the corner. Base forms are fixed by chosenLevel for false and by the higher principal level for true.
- 266–289. Embed the fixed subspace isometrically and prove compatibility of the iterated isometry with translation by induction.
- 290–321. The base level is integral and contains the kernel of reduction at the triangle modulus. Thus every copied base form has the required principal level.
- 322–349. Lift the block diagonal reduction of u and identity to an integral g. This pair fixes the inclusion point, so first lifts intertwine the actions up to a unit character value.
- 350–366. Sharpness at the conjugate closure of the modulus gives mass 1/(number of matrices times source GL order).
- 367–382. On the single support point the transpose is a left inverse and the finite norm square is one. Off the modulus use triviality of the tame part.
- 383–405. The first lift acts after copying to row i. Divide each vacuum-weighted coset pairing by the matrix count.
- 406–422. Both flags give a first target rank strictly larger than twice the base rank. Consider a vector representing the first-lift Gram pairing of a fixed base form.
- 423–440. Test against all translated x using surjectivity. Move translations through the lift and cancel the phase against its conjugate to show the representing vector is fixed.
- 441–454. Apply the injectivity conclusion of the imported Rallis theorem using sharpness, rank range and level. A vanishing copy implies a vanishing base form.
- 455–473. The same theorem supplies a constant independent of twist for the first-lift series with y fixed by level and x arbitrary.
- 474–486. Multiply by the source GL order to remove that part of the mass. Pull translations back through the isometry to recover the corner terms.
- 487–513. Combine convergence with base membership and zero reflection. For v=0 evaluate against y to force the first lift to have zero norm.
- 514–536. The signed transpose after coefficient conjugation is surjective. Interchanging signs and repeating undoes it by polynomial induction since each sign squares to one.
- 537–559. Specify the pair of kernels, inverse first-lift character corrected by upsilon, polynomial variables and finite matrix datum types.
- 560–589. Left and reversed edges share characters and the true kernel flag. Their transposed lifts run respectively down to (i+1,n) and back up to (i,n+1).
- 590–614. Generalize the right lift to arbitrary finite data and recover the inclusion case. Expand a descent into indicator lifts.
- 615–628. The reversed expansion has swapped matrix dimensions. fourierDatum uses the primitive additive character on the conjugate datum.
- 629–658. For i+n<m use parameter correspondence and the character weights to obtain the right edge and polynomial witnesses for both left orientations.

## New/Determinant/Chain/TriangleNorms.lean | 1–498

- 1–39. Two ingredients are a flag group count and an abstract induction on weighted row composites. Injectivity needs fewer hypotheses than the Gram identity.
- 40–64. Appending a last block preserves triangularity precisely when the old corner is triangular and the new lower-left block vanishes, checked on all four index cases.
- 65–86. For an invertible triangular block matrix the two diagonal corners are units by reconstruction with a zero lower-left block.
- 87–97. A bijection to the old parabolic, free upper-right block and final GL block gives the cardinality recursion.
- 98–122. The initial group is full GL. At each step add the free block size to the residue exponent, independent of the ring.
- 123–145. SquareCommutes weights the lower lift after descent by wₙ and the alternate path by wₙ₊₂/conj β. Lean division permits a zero factor here.
- 146–168. SquareAdjoint supplies a representing vector and a descent pairing rule. IsTriangle requires the first square, first adjointness on copies, return to the next copy and zero reflection there.
- 169–193. HasSquareModuli adds unital multiplicative M, pair factors L and adjoint constants of class one. weightedChain appends wₙ times arrow n to an identity start.
- 194–211. ChainCommutes collects wₙ₊₁/(w₁ w₀ conj β) on descending after the longer chain. ChainAdjoint compares consecutive rows on copies of the same input.
- 212–234. Append a weighted arrow and commute the next square. Its β′ multiplies β and the old numerator weight enters the longer chain.
- 235–259. Move the last arrow using its representing vector. Apply the shorter adjoint relation then the square relation. The weight enters the lower chain and the κ factors multiply.
- 260–279. Induct from first adjointness to the full row relation, retaining M κ 1 at each step.
- 280–301. Nonzero weights allow the empty commutation relation with β=1. IsTriangle alone then supplies row commutation by induction.
- 302–322. With square moduli the accumulated β has one L(i+1,k) for each i+1<k≤i+1+n. Append the largest k at each successor.
- 323–343. Split on availability of square moduli. In either case produce row commutation, with modulus and adjoint assertions conditional on the stronger data.
- 344–363. If the longer chain kills a copy, the next shorter chain kills the returned first descent after lift. Induct and use first zero reflection without dividing by β.
- 364–384. On nontrivial V, β=0 would make the shorter chain kill that return for any nonzero input, contradicting injectivity.
- 385–397. Append a given square to a shorter commutation relation. Nonvanishing of the product implies nonvanishing of its new factor.
- 398–416. The longer Gram pairing reduces to the shorter one evaluated on the returned x′ and unchanged z. Separate trivial V before using nonvanishing.
- 417–431. Moving the scalar out of the first slot removes the conjugation on β. Use ChainAdjoint in the second slot and clear denominators for κ β w₀ w₁ wₙ/wₙ₊₁.
- 432–453. Assume first Gram relations on inputs x and s(y) with endomorphisms S of U and constants of class one. A row ending at m has ordered series product and all factors i<r<k≤m.
- 454–476. Induct from the empty row. The next shorter row accounts for r>i+1. Multiply by the new β for r=i+1 and the class-one adjoint and first constants.
- 477–498. Return x to x′, apply first adjointness against the tail product, and put Sᵢ on the left. The intermediate wₙ cancels and the first pairing consumes one w₀, leaving w₀ w₁^(n+1)/wₙ₊₁.

## New/Determinant/Norms/AdjointThetaLift.lean | 1–1080

- 1–34. The algebraic lift and normalized class descent use different inner products. The comparison of the block mass with the level index will yield both forms of the single-lift Gram identity.
- 35–73. The source rank r and definite target rank r+t put these pairs in the convergent range. Start with equivariance for general descent data.
- 74–98. An integral source element reducing to s and a lift of diag(s,1) act on the finite datum by the inverse product of chosen determinant characters. The real Fock vector stays fixed.
- 99–121. formAction instead multiplies translation by the direct product c. Equivariance of descent means translating its argument by k agrees with applying this action to the input form.
- 122–138. Express descent through the conjugate swapped lift. The pair scales the datum by c⁻¹, which matches the conjugate scalar on the translated algebraic form.
- 139–154. Under FitsParams and nonempty source indices the highest-vector datum gives both an ordinary arrow and a swapped arrow on conjugate types.
- 155–172. Compose the form lift with conversion to algebraic forms. The datum transforms by the required level character, allowing restriction of the codomain.
- 173–190. The two coercion formulas recover the analytic lift by ofAlgForm and the underlying algebraic form by toAlgForm.
- 191–213. Determinants of s are units so c is nonzero. Intertwining of the lift and cancellation with c⁻¹ gives chosen-group equivariance.
- 214–231. For split w off the conjugate closure, a spherical input with Hecke polynomial p lifts with an extra rank-difference q-Pochhammer factor and p evaluated at q^t α X/β.
- 232–250. Both characters are unramified and the vacuum projection fixes the datum there. Apply the imported transfer theorem and transport to algebraic forms.
- 251–269. For 1≤j≤m restrict thetaLift to principal forms. singleLift is defined as zero outside this range.
- 270–293. Set up the adjoint and mass calculation using chosen places M and twist places Q separately.
- 294–314. Let x be the analytic form of Ξ. Conjugate the swapped lift of conjugate x, then multiply by the target level index and Weyl dimension to obtain normalizedDescent.
- 315–326. Pass from the class product to Petersson with exactly that factor and use both arrows for adjointness. Linearity of the second slot absorbs the scalar.
- 327–341. The conjugate swapped lift satisfies the correct form condition by the edge hypothesis. Scalar multiplication preserves it for normalizedDescent.
- 342–361. Expand in an orthonormal basis of FormV. Each coordinate of y(g) times the vector kernel is integrable as a product of two square-integrable forms.
- 362–385. Split h into real and finite parts. Move the real Weyl action across the invariant Gram pairing to identify the kernel form evaluated at h with scalar theta.
- 386–409. Apply continuous evaluation after ofAlgForm to the vector integral. Integrability permits commuting evaluation with integration and injectivity recovers thetaLift.
- 410–435. Split the rows along the embedding and its complement. Matrices invertible on those rows are counted by |GLᵣ| times |R|^((n−r)r).
- 436–452. blockFn uses inclusion at chosen places and determinant characters on the selected rows at twist places. The original higher modulus reduces to the same residue data at exponent one.
- 453–476. Character absolute squares detect units of determinant. CRT injectivity and the count of matrix families make reduction a bijection at exponent one.
- 477–506. Factor the square of blockFn into local indicators. If any chosen matrix misses inclusion the product vanishes, otherwise only invertibility indicators remain.
- 507–525. Sum by CRT independently at each place. Chosen factors contribute one, twist factors contribute the twist GL order and N(Q)^(tr) from the free rows.
- 526–545. For a support matrix take its selected square block at every place. The chosen blocks are identities by the transpose inclusion identity.
- 546–561. Nonvanishing of each character gives invertibility at twist places. Lift the resulting family to an integral point in J_M and use reduction injectivity.
- 562–578. Verify the sharp-function level inclusions by reduction, and nonvanishing from the norm square count.
- 579–588. The action law at trivial chosen reduction fixes the datum. The transpose inclusion selects the supported block whose level lift was constructed above.
- 589–607. Divide the support count by all matrices and the chosen source GL order for blockMass. Constant signs or nonempty modulus upgrades sharpness to the adelic datum.
- 608–621. gramFactor multiplies the support count by target index over source index. Dividing by all matrices yields target index times mass.
- 622–645. twistFactor is N(Q)^(rt) times the product of local (1−q⁻ⁱ) over t<i≤t+r. chosenFactor divides the analogous local products by chosen GL orders and is nonzero since q>1.
- 646–658. Multiply the target index by the twist GL order to replace parabolic indices by stabilizer indices of the indicated basis vectors.
- 659–683. These indices count full-rank matrices. Express them as q^(nr) times the full-rank proportion and compute the nonzero total matrix denominator place by place.
- 684–698. Cancel the q^(nr) factors and separate chosen and twist places. The remaining gramFactor divided by the matrix count equals chosenFactor times twistFactor.
- 699–733. For fixed tame twist define rallisTerm on any rank-r principal forms by dividing the vacuum-weighted translated pairing by the matrix count.
- 734–758. liftSeries uses the undivided terms as operators. The strict rank bound and sharpness supply unramified and level conditions for an imported principal-form realization.
- 759–783. Given a form equal to that series, boundedness of y and integrability of x permit the termwise Petersson pairing.
- 784–813. Choose series forms for each y. Test against arbitrary x and use uniqueness of sums to prove additivity and scalar compatibility.
- 814–833. Choose rallisOperator as the resulting endomorphism. Its underlying function is liftSeries and its matrix coefficients sum the coset terms.
- 834–863. Specialize adjointness to principal inputs. Trivial chosen reduction fixes the descent by equivariance, so it belongs to the principal space. Testing all inputs identifies the adjoint.
- 864–881. The adjoint at g pairs the vector kernel with the target form. Conversely the single lift integrates y times that kernel.
- 882–906. The descent vanishes exactly on the orthogonal complement of all principal lifts by adjointness. Record the analytic function of singleLift.
- 907–930. Use Rallis injectivity under the strict rank bound, sharp datum and principal level. A zero algebraic image forces zero analytic lift by ofAlgForm.
- 931–953. The real data are independent of the tame twist. Apply Rallis at the trivial real data and absorb the fixed Weyl dimension into the nonzero constant A.
- 954–980. For each twist use the sharp mass in the analytic Gram series. Convert to the class pairing, substituting target index times mass by gramFactor divided by matrix count.
- 981–1010. Absorb chosenFactor into the twist-independent constant. The remaining coset terms carry c_Q and the vacuum coefficient at the target rank and character.
- 1011–1023. Pair against every source form and compare sums to identify the adjoint composite with cⱼ c_Q times rallisOperator.
- 1024–1041. A joint Hecke eigenform is spherical with prescribed polynomial off the chosen places at split w. Further excluding twist places permits the lifted polynomial formula.
- 1042–1062. At the common root (α q^(t−1))⁻¹ the target polynomial kills lifts of all eigenforms. Their span gives annihilation of every principal lift.
- 1063–1080. Lift s at the chosen places and apply thetaLift equivariance to intertwine principalRep with formAction.

## New/Determinant/Norms/VectorKernel.lean | 1–173

- 1–32. Use one vector in the weight representation to encode all scalar kernels varying linearly with the Fock input. The Gram form conjugates its first argument and class sums weight by inverse stabilizer order.
- 33–58. conjKernel on ξ is the conjugate theta value with datum from star ξ. Evaluate normalized descent by summing this functional on each value of Ξ.
- 59–83. Multiply conjugates of the coordinate functional values by the inverse Weyl Gram matrix. Positive definiteness makes it invertible. Expanding ζ in coordinates yields scalar theta with input star ζ.
- 84–103. Conjugate symmetry gives conjKernel when the vector kernel is first. Under rational and level translations expect the weight representation and the inverse local determinant characters on selected blocks.
- 104–128. The level character has finite order. Its product with the weight action preserves the Gram form and is onto. Test against these translates and apply equivariance of conjKernel.
- 129–144. Set either argument to identity for rational covariance and the right level eigencharacter separately.
- 145–160. The open level eigencondition gives smoothness. Together with rational covariance it packages the function of h as an algebraic level form.
- 161–173. Replace each scalar functional in the descent class sum by a Gram pairing with this form first. The class-sum inner product gives the desired evaluation.

## New/Determinant/Twist/FitTwists.lean | 1–235

- 1–40. The family index includes both the prime and the field isomorphism. These definitions state the conditions needed in later congruence arguments.
- 41–73. The trivial m-fold twist underlies the trivial twist, with character one and empty Q. Incomplete L-functions also omit conjugate places.
- 74–96. The complex ratio divides absolute values of inverse-character L-values, twisting the numerator by sign ±1 before inversion and removing Q there too.
- 97–111. RankOneIndex has blocks 12,4,4 and truncated 2z−20. goodLift restricts singleLift to the image of the chosen idempotent in principal forms.
- 112–137. Ramified means exact chosen support. A main pair requires HasLiftRank, m<z≤r, 1≤j≤m, prescribed jth tame power and wⱼ+r−t≤c≤wⱼ at every infinite place.
- 138–154. The allowed exponent keeps the tame power nontrivial at chosen places. Set denominatorBudget to errorUnit/(m k).
- 155–172. ClearsProjection chooses one endomorphism Λ on the lift range Z with ‖ι det Λ‖≥exp(−dim Z ·r β). It makes projected integral inputs integral at this embedding when they are orthogonal to the specified false lifts.
- 173–193. HasDenominatorsLe additionally requires every pair of test forms for every main pair to have projected inner product of norm ≤exp β on the line of the trivial lift.
- 194–204. A denominator bound γ depends on the prime for fixed j. Every finite prime sum stays within budget and every embedding uses γ(ℓ) for the jth twist power.
- 205–213. IsNegligible separately requires nonnegative values and bounds finite prime sums weighted by log ℓ by x^C. The preceding γ definition has no explicit nonnegativity field.
- 214–225. HasSmallRatios requires coprime norm at each index and height ≤x₁ for inverse ratios for every ramified pair, lift power and both signs.
- 226–235. Regularity extends those conditions by existence of a denominator bound for each j separately. The structure gives no family existence proof.

## New/OneLift/TestedForms.lean | 1–622

- 1–31. Point forms give explicit evaluations and descents. The aim is a bound at all conjugate pairings for the ordinary projection of inputs orthogonal to false lifts.
- 32–68. Work on definite algebraic forms with chosen and twist level data. At split places off their conjugate closure test with the Hecke polynomial at the lift root.
- 69–88. IsPointLift prescribes support, columns Y at chosen places and rows e equal to the corresponding standard inclusion vectors at twist places.
- 89–116. Complete full-column-rank Y to invertible matrices. At twist places complete the inclusion on indices e and transpose. Lift the combined family with controlled support.
- 117–134. classForm uses the equivariant delta form at a double coset. The ordinary inner product sums Gram values divided by automorphism orders.
- 135–158. Apply the delta class-sum rule to the pairing. Weight invariance and unit modulus of the level character reduce it to gramForm v (φ h).
- 159–182. The same rule for the equivariant conjugate kernel gives the descent as conjugate modKernel at h with polynomial of star v and residue block data modulo the exponent-two level.
- 183–215. Choose one integral point lift A and define pointForm at hA. Its pairing evaluates φ at this translated point.
- 216–244. pointFormDatum tests equality with Y at chosen places, then multiplies twist characters on determinants of rows e. Claim this is the original block datum at A⁻¹X.
- 245–264. Multiply the chosen-place condition by A. At twist places transpose the prescribed row identity and cancel A against its inverse to select rows e.
- 265–285. For a point form the descent should evaluate the conjugate kernel at the original h using the changed datum and the same conjugated-vector polynomial.
- 286–298. Move A into the finite datum by the kernel transformation law. Its determinant character factor is one and reduction commutes with the inverse multiplication.
- 299–333. Extend innerAt σ to a translation-invariant pairing on smooth forms with first-slot involution σ⁻¹ conj σ. Prove weight invariance after applying σ and multiply by level index.
- 334–350. Apply spherical Hecke adjointness to this pairing. The adjoint polynomial is at the conjugate place with parameter σ⁻¹(conj(σ X)).
- 351–384. falseLiftsAt intersects the chosen algebra image, the Hecke kernel at the test root and a supplied subspace. Orthogonality uses the ordinary product and is required separately for every eligible split place.
- 385–406. IsTestForm requires integrality for every PadicPlace above ℓ and false-lift orthogonality with tuple labels X−1 and descent kernel. ofIso composes one isomorphism with the inclusion into the completion.
- 407–422. DenominatorLe asks for a determinant-controlled operator on Z making projections integral at ι for eligible inputs. It also bounds pairing with every everywhere-integral-above-ℓ form, an extra clause beyond ClearsProjection.
- 423–448. Chosen determinant character products are torsion. formAction is translation times such a scalar c and ‖σ c‖=1 for every σ.
- 449–472. The two semilinear scalar factors cancel, proving invariance. Any operator commuting with all chosen actions preserves each group algebra image by expansion.
- 473–494. Expand two Hecke polynomials into double sums and commute their spherical Hecke operators, including equal or conjugate places.
- 495–516. A central idempotent is self-adjoint for all conjugate pairings. The explicit adjoint Hecke polynomial commutes with the original, giving normality.
- 517–537. A kernel vector is killed by the commuting adjoint by testing its self-pairing. Thus the image is orthogonal to the kernel at every σ. At identity the image complement also lies in the kernel.
- 538–558. Express normSqAt as the real part of σ applied to the self-pairing. Orthogonality kills both cross terms, and nonnegativity yields the Pythagorean bound.
- 559–584. For a fixed eligible place write A for the test operator. The complement of Z+ker e₀+range A lies in the false lifts for Zᗮ. Double orthogonality puts eligible y in this sum.
- 585–603. Assume central projection and Z inside the chosen image and Hecke kernel for one eligible place. Split y=z+x with z in Z and x in ker e₀+range A.
- 604–622. Self-adjointness and normality make x orthogonal to Z for every conjugate pairing. At identity this identifies z as the ordinary projection. Pythagoras at σ proves contraction.
