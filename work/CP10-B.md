## New/OneLift/HeckeValues/AlgebraicPartIntegrality.lean | 1–391

- 1–53. Fix p=(ν,z), rank 2z with z≥2 and a tame modulus Q. The goal here is interpolation of scaled squared norms. The L-value identification is separate.
- 54–65. IsIntegralMeasure requires one finite family of points and coefficients for every twist with exactly this Q. Each coefficient passes all embeddings at every prime coprime to normQ.
- 66–85. Squaring the absolute value pairs indices x,y at uₓuᵧ⁻¹. Circle inversion supplies conjugation and testing cᵧ at j composed with conjugation proves integrality of its conjugate.
- 86–116. Transfer the log bound via z≤t. Scale the identity block vacuum by the vacuum factor to the number of entries and the kernel variables by conjugate πMBar times jetScale.
- 117–148. Column boxes sum to rowLengthSum by the single nonzero weight component. Expand blockDatum over residue unit families with inverse lifts. Linearity extracts the datum scale once and jet homogeneity extracts the variable scale to that box count.
- 149–171. Trivial class automorphism groups remove all class weights on U(1). Evaluating the normalized sum yields points indexed jointly by chosen-level classes and residue units.
- 172–202. Coprimality makes the scaled indicator standard after multiplying by M^(4fz). The remaining (Md) power clears the jet boxes. The raises estimate on the constant vector 1 gives the bound at arbitrary g,h in the gauge based at h.
- 203–220. The determinant exponent vanishes. The ultrametric gauge of the finite sum stays ≤1 without a factor for its length.
- 221–244. Apply the integral inner product estimate at j and j composed with conjugation to the scaled form. The chosen group order clears target stabilizers, the denominator enters twice, and normQ^(2z−1) is a local unit.
- 245–260. The empty modulus has norm one, allowing every prime. Norm extension transfers the result to each field isomorphism into the algebraic closure.
- 261–293. Fix the points using Q. Replacing the character by its zeroth power retains Q and all data except the inverse determinant character scalar in the Weil action.
- 294–315. Define pairings in order b,a at fixed representatives. Individual kernel terms need no separate proof of invariance at the lift level.
- 316–334. Identify the levels by equality of Q and expand the Gram class sum. Conjugating the inverse circle scalar at b gives the character at b divided by that at a.
- 335–355. Move one denominator into each Gram argument. The two pointwise gauge bounds and stabilizer divisibility give integrality separately for every scaled pairing.
- 356–391. Use the determinants of these quotients as group ring points and scaled pairings divided by normQ^(2z−1) as coefficients. Coprimality controls this inverse and equality of moduli makes the normalization uniform in the evaluation identity.

## New/OneLift/HeckeValues/AlgebraicPartSize.lean | 1–525

- 1–45. Two estimates serve different roles. Flat pairs admit an absolute bound for the scaled algebraic part. Main pairs will have a multiplier bound by comparison at fixed rank.
- 46–78. Flatness kills the column count and the conjugated constant vector has Weyl norm one. The empty twist product leaves residue size M^f. Indicator values survive every automorphism with norm ≤1, permitting the vacuum jet estimate.
- 79–103. For any rank witness and fixed σ, a pointwise bound C implies C≥0 by evaluation at the identities. Both levels contain the required principal subgroup, bounding each class count by exp(x³⁰).
- 104–117. The empty twist family contributes one choice. Apply the triangle inequality over source classes, square and sum over target classes with stabilizer weights at most one.
- 118–131. For flat pairs the squared clearing denominator contributes 8fz log M. Together with log chosenGroupOrder this costs at most x³³.
- 132–162. Apply the uniform bound to both conjugate arguments in the mapped inner product via Cauchy–Schwarz. The trivial modulus and rational scaling leave a total logarithmic cost ≤x³⁴.
- 163–187. For σ fixing K construct σ′=star ∘ σ ∘ star. Its restriction along the distinguished CM embedding agrees with σ, giving the same place permutation.
- 188–211. Isolate A with only jetScale^J included. Taking the norm square of the remaining scalar produces the squared vacuum factor times M^J by the norm identity for πMBar.
- 212–239. Obtain transformation laws for σ and σ′ before choosing p. The product of their nonzero constant moduli gives a positive a independent of the pair at fixed rank and σ.
- 240–265. On ideles trivial at infinity both actions give the same conjugate character by circle inversion. Use one Y with inverse-permuted rows and conjugated tame parts for both coordinate formulas.
- 266–278. Finite multiplier ratios cancel after conjugating one side of the Gram product. Character factors have norm one and the two powers contribute Ω^(−J).
- 279–308. For a fixed level with no twists and even rank 2k≥4, separate the two quotient volumes, Euler denominator and chosen unit count as constants in the inner product formula.
- 309–329. At k≥2 the Euler bound gives nonvanishing and |log ‖ℓ‖|≤4f. Hook factors are row factorials. The remainder includes log dimension, nonnegative in general and zero for empty rows by basis independence.
- 330–364. Combine the vacuum, a and level constants into one c before quantifying over p. Surjectivity of the place permutation transfers flatness for the upper remainder bound.
- 365–386. Reindex the factorial sum and expand logs of positive factors. The M and Ω terms contribute J log(M/Ω), exactly the linear part of the summed jet sizes.
- 387–437. For even 4≤card n≤t, take z=card n/2 and multiply the prescribed weight-zero character by inverse υ^z. This preserves tame parts, gives constant negative weight −z with z≤4b, and rank twisting recovers the input.
- 438–460. Flatness includes the rank witness. For main pairs z≤r and the gap imply c−z≥wⱼ−t≥κ, while the index bound gives c−z≤κ+x⁴².
- 461–485. Choose an empty-row q of the same rank using 2z≤2r≤t. Divide its integral algebraic part by the main squared norm to obtain the common multiplier.
- 486–510. Subtract the two log formulas for each σ fixing K. Their c cancels, the flat jet sum vanishes and the main jet sum dominates the κ sum. The remainder difference costs ≤8f, leaving room for x³³ in the budget.
- 511–525. Replace each unrestricted automorphism by one fixing K with equal moduli. Multiplying back recovers the everywhere integral flat value, so the finite-place cost is zero.

## New/OneLift/HeckeValues/CentralAction.lean | 1–348

- 1–55. Compose the central representation with the determinant of finite U(1). Normalization multiplies scalar right translation by charV evaluated on that determinant.
- 56–76. Invariance of the smooth pairing gives unitarity. Moving translation across the inner product inverts z and conjugating the inverse character restores the original scalar.
- 77–100. Write z⁻¹ as a one-dimensional scalar. Acting simultaneously on source and target multiplies blockDatum by χ⁻¹, so normalized translation at z⁻¹ sends the kernel at g to that at gz.
- 101–128. Translation of the class sum fixes the lift. Centrality gives commutation with every individual translation on algebraic forms.
- 129–161. The residue group action is translation times a scalar, so the image of any group algebra element is stable. At split w outside the conjugate closure of the level, commutation also passes through the entire Hecke polynomial for every X.
- 162–188. For z integral above ℓ both scalar matrix and inverse are integral there. The weight character has local norm one and translation by this matrix preserves the required gauge.
- 189–215. Trivial source stabilizers and representative invariance give an unweighted kernel sum for any section s of the class map.
- 216–227. The inverse translates of the kernel at any g sum to the lift by commutativity and invariance. Adjointness then puts the forward sum of translates of a vector orthogonal to the lift in the descent kernel.
- 228–261. For each admissible w, the forward sum retains both image and Hecke kernel conditions. Test against Ξ using descent orthogonality and transfer the sum back by adjunction to obtain inverse-sum orthogonality for the line complement.
- 262–297. A zero lift makes the projection zero. Otherwise choose representatives integral above ℓ and inverse-sum Ξ′, retaining integrality at every embedding and gaining the required orthogonality. Only integrality of Ξ is used.
- 298–313. The new projection equals class count times the old one. In dimension one the clearing operator is scalar μ with mapped norm ≥exp(−β), so the integral pairing yields the class-weighted bound exp β.
- 314–348. Self-adjoint idempotence allows projection in both arguments. The positive class count N has local norm ℓ^(−vℓ(N)), so removing N adds exactly vℓ(N) log ℓ to the exponent.

## New/OneLift/HeckeValues/CharacterLift.lean | 1–818

- 1–73. Set up the lift as the weighted U(1) sum with the character inside the kernel. Descent, a Hecke root and conjugation require distinct hypotheses.
- 74–101. At matching Harish-Chandra parameter the Gram class sum equals the Petersson pairing times level index and weight dimension. The reduction character has finite order because the residue group is finite.
- 102–149. LValueData needs rank >1, tame support in the two place families and weight −(row length + floor(rank/2)). Choose a single basis position for the definite line and retain only height-one positive columns.
- 150–178. Apply the Schur jet of the scaled translated datum to 1. Absence of intermediate columns and the exponent difference give the rank-one lift weight.
- 179–212. Definite signs and zero negative columns make charW and the determinant exponent trivial. Rank twisting leaves charV of weight minus row length. The real line acts trivially on the source.
- 213–240. The block datum transforms under the open level by its residue character. Multiplicativity and jet linearity give the eigenfunction law and smoothness, while kernel equivariance gives the rational transformation law.
- 241–274. Define the weighted sum at the principal chosen level. Source rational invariance follows from trivial real action and right invariance follows from reduction to 1 at the chosen places.
- 275–300. Commutativity fixes the level under conjugation. Translation therefore has relative index one, and double-coset invariance makes the translated class sum identical.
- 301–326. Rename the single-column Fock variables to column zero. Equality with toPoly follows by checking translates of the evaluation vector via the highest polynomial and the Cartan intertwining law.
- 327–357. Evaluate on the array induced by z acting on the rank-one all-ones vector. Single minors and symmetric Gram matrix give the Schur coefficient with covector ηᵀG.
- 358–386. Split real and finite Weil actions. The Gram pairing at star η becomes a jet along that coefficient, hence a Fock theta value. The inverse real target action remains and the real source disappears.
- 387–420. For zero row lengths the Schur row sum is one by the constant basis identity. Each coordinate is the scalar modKernel with levelModulus 2, residue block function and constant polynomial.
- 421–448. Testing all Gram covectors identifies kernelForm with vectorKernelForm. The descent value is therefore pairing against this kernel, and summing at gz gives pairing against the lift for every finite z.
- 449–487. The one-row hook product is the product of row factorials. Counting its boxes also gives the exponent of c when the jet variables are rescaled.
- 488–527. Rank one has empty intermediate height range and parameter zero. The parameter correspondence follows from the lift weight, with numbering zero and both sign restrictions satisfied.
- 528–550. For any descent pair with lift Hecke polynomials, strict rank inequality supplies a last q-Pochhammer factor. Evaluating at its reciprocal coefficient kills the operator on that form at each split place outside the conjugate closure.
- 551–583. Permuting places in a power series transports the Schur differential matrix by simultaneous reindexing of rows and columns. Compare each polynomial by reindexing its product.
- 584–598. On Hom from the definite line, translating the source by z⁻¹ multiplies the column action by z.
- 599–635. Assume a semilinear map scaling translations with a prescribed Schrödinger law, even rank, empty twist index, common places and matching conjugated characters on finite points.
- 636–654. The two residue data are the same zero-one indicator because the twist product is empty. The Schrödinger law therefore sends the block vector to a scalar times a central translate.
- 655–671. Separate the two finite Hom actions. Moving the semilinear map past each introduces its multiplier ratio, and the central translate is absorbed by changing g to gz⁻¹.
- 672–689. Rank 2m converts the source multiplier into the mth power of the squared ratio. The determinant inverse law identifies that power with the discrepancy in the splitting character of the rank twist.
- 690–711. The inverse charV in the pair action cancels the source multiplier. The surviving factors are l, the shifted determinant character and the target multiplier ratio.
- 712–762. For fixed σ over K, rank type and twist-free places, t,l,u are chosen uniformly before X. The coordinate law requires even rank, the prescribed place permutation and an admissible conjugate finite character.
- 763–780. Conjugate disjointness supplies the Schrödinger law from jet conjugation. Take u from z⁻¹ and extract ‖t‖=1/√Ω from the squared norm.
- 781–792. Evaluate each weighted class sum coordinatewise and translate the second by z⁻¹. The required common factor is independent of the source representative.
- 793–818. Put jetScale^D inside the jet, map its coefficients, permute the indices and apply the transformed datum law. Reindexing preserves total degree D and homogeneity produces t^D.

## New/OneLift/HeckeValues/CharacterLiftNorm.lean | 1–600

- 1–62. Distinguish the critical-pair lift with its two scaling factors from the LValueData class sum whose norm will be evaluated.
- 63–81. HasLiftRank requires card n=2z and z≥2. Empty rows additionally require cτ=z everywhere. Total order J sums cτ−z and the clearing integer is M^(4fz)(Md)^J.
- 82–104. Multiply characters and tame parts and use cτ≥z to recover the weight from the rows. Scale the lift by vacuumScale^(2z) and (conjugate πMBar times jetScale)^J.
- 105–135. Divide the squared norm by normQ^(2z−1) and multiply by chosenGroupOrder times the squared clearing integer. The subsequent partial L-function omits both the specified places and their conjugates.
- 136–157. The line highest vector has Gram norm one and gives a constant algebraic form, realizing 1 as an adelic form of parameter zero.
- 158–186. Pair with arbitrary y. The real average of descent is the kernel pairing and is level invariant. The quotient integral divides the class sum by the source index, proving the lift comparison by nondegeneracy.
- 187–209. Mapping to adelic functions and cancelling that index identifies the highest Fock theta lift with the corresponding index-normalized algebraic function.
- 210–234. At every admissible split place the constant form has polynomial 1−Y. Transfer its spherical property and polynomial along the theta lift and retain both after scalar multiplication.
- 235–253. Inverse transpose converts the hyperplane stabilizer to a line stabilizer. The index is the projective count ∑_{j<N} q^j for N=card n.
- 254–271. A fixed single column has orbit all q^N−1 nonzero vectors. Renaming both polynomials by an injection preserves their Fock pairing by the jet identity.
- 272–300. Rename the highest Fock polynomial to toPoly. Its pairing with its conjugate is the hook number times the Gram norm square, which is one.
- 301–333. GL of a line identifies with residue units, giving source index ∏(q−1). The target level index multiplies vector counts at chosen places and projective counts at twist places.
- 334–368. With one allowed column at chosen places and (q−1)q^(N−1) at twist places the mean square factors are q^(−N) and (q−1)/q. Block mass divides this mean by the source index.
- 369–382. The level modulus has exactly the designated places. Apply the sharp block datum result with the computed mass and the principal chosen level.
- 383–420. Combine mean square and target index with inverse omitted factors (1−q^(−N))⁻¹. Each chosen term cancels to one and the geometric sum leaves q^(N−1) per twist place, since q>1 and N>0.
- 421–454. The real source action fixes the highest Fock vector by the matching determinant power. Integrating the constant coefficient and pairing 1 with itself gives hook number times source volume.
- 455–493. For N>2 identify the algebraic theta lift with its Fock adelic function. The constant on the definite source is rapidly decreasing as required.
- 494–516. Use the sharp Rallis integral formula. The constant input reduces its translated series to vacuumSum, and the algebraic Petersson comparison inserts the target level index and weight dimension.
- 517–535. At k>1 the sign Euler product is a nonzero exponential. Its zeta interpretation requires the extra unramified hypothesis, while the formal calculation uses the sign product.
- 536–554. Enumerate the conjugate closure without repeats using disjointness. Erase it and pair the two opposite signs of each split pair, obtaining 1−q^(−2k).
- 555–578. For N=2k≥4 the explicit formula uses the inverse U(1) character and a constant given by both volumes divided by the sign Euler product.
- 579–600. Evaluate vacuumSum by the partial L-value and restore omitted factors. The source index enters squared through the class sum and once inversely in the mass. The remaining factors are the hook, dimension and normQ^(N−1), with nonzero volume constant.

## New/OneLift/HeckeValues/PeriodAtOne.lean | 1–300

- 1–68. For two standard definite spaces of equal rank define the kernel with both characters α and determinant powers cτ. Its standard-level weighted period uses the tame determinant datum. Rank two motivates the general statement.
- 69–86. Full rank gives an empty product. A nonunit matrix has positive corank by its kernel, so the l=0 factor vanishes, matching the trivial multiplicative character extended by zero.
- 87–99. Reduction commutes with determinant, giving the lifted datum as a product over the modulus places on integral inputs and zero elsewhere.
- 100–129. For a new place v, integrality over the enlarged set splits into two conditions and the finite product splits off the new factor. This proves the residue datum identity even outside the supports.
- 130–155. Under weight −c, inverse rational substitution in the determinant polynomial contributes the inverse of the translation factor. Nonzero determinants allow cancellation for every datum.
- 156–187. With tame support in the modulus, expand the determinant character over invertible matrices. Each weighted indicator is the translate of the identity indicator because the action supplies the determinant character.
- 188–208. At the standard level the character of the translating determinant cancels the inverse reduction in the input, giving right invariance for the full determinant datum.
- 209–234. The enlarged modulus is conjugate disjoint, so the old datum is vacuum at the new split place and the character there is unramified. Use transposed Hecke representatives indexed by subspaces.
- 235–255. Inverse Frobenius cancels the nonzero local scalar in the Hecke sum. The corank product then imposes invertibility. Combine the two Schwartz functions by the disjoint-union Schrödinger law.
- 256–282. The modulus condition itself ensures splitting. Applying the theta functional to the datum identity writes the enlarged kernel as a weighted sum of right translates.
- 283–300. Both full kernels have standard level. Convert to class integrals so arbitrary translates preserve the integral of the old smooth rationally invariant kernel. The subspace q-binomial identity sums their coefficients to ∏_{l<N}(1−q^l/Frob).

## New/OneLift/HeckeValues/TwistedRatio.lean | 1–442

- 1–66. The norm interpretation assumes z≥2. The general ratio also covers z=1, where the partial L-function uses its right limit. Omitted places include conjugates.
- 67–99. Fix the weight at the trivial twist. Mass, chosen units, hook and dimension form one nonzero C for all ϑ, leaving the inverse character L-value and normQ^(2z−1) in the unscaled square.
- 100–125. Both the integer clearing factor and the vacuum and derivative scalar are nonzero. Outside chosen places and Q both tame parts vanish in the sense of being trivial, allowing the inverse-character L identity.
- 126–143. Since c≥z≥1 the negative weight is nonzero at the distinguished place. Weight-zero twisting preserves this and the finite omitted set permits L nonvanishing even at one.
- 144–165. The unscaled square has only nonzero factors, hence the scaled lift is nonzero. Dividing its positive squared norm by a positive norm power gives positivity in complex order.
- 166–203. Cancel the normQ power and absorb the squared scale into C. Obtain a common nonzero A for every character and modulus, with positivity asserted for each resulting algebraic part.
- 204–227. For sign +1 compare against the empty-modulus character. Positivity guarantees cancellation of A and identifies the norm of the resulting quotient with that quotient itself.
- 228–257. Multiplying by the same nonzero clearing integer preserves nonvanishing and ratios and gives an inverse-character formula with a new uniform constant.
- 258–284. For either unit sign and any critical point, use nonzero weight for both inverse L-values. The ratio of absolute values is fixed by conjugation and nonzero.
- 285–309. Translate the constant form by a chosen residue lift. Its invariance and equivariance of theta lifting imply the chosen GL₁ action fixes the class sum.
- 310–349. The scaled adelic form is the highest Fock lift times the nonzero product of the scale and chosen level index. The chosen group still fixes it by linearity.
- 350–386. Regularity gives local coprimality. Pointwise integer powers of normQ preserve the height bound despite varying with the prime and embedding. Zero outputs satisfy domination automatically.
- 387–414. Clamp the argument to [1,p.z] to keep the critical-pair inequalities globally. On this interval the ratio is evaluated at the input point. Chosen places are disjoint from Q.
- 415–442. Split the finite norm product by disjointness. At each lower point nonzero ratio implies nonzero denominator, allowing cancellation before squaring. Multiplying yields normQ^(p.z²) times the untwisted product and all squared ratios.

## New/OneLift/HeckeValues/TwistedValueHeights.lean | 1–1091

- 1–69. The goal is an upper height bound for inverse ratios. A lower local norm of a test pairing limits its valuation. Regularity supplies projection denominators and controls the auxiliary ramified ratios.
- 70–91. The finite scalar map sends rational points into Γ and units congruent to 1 on S into K by checking the single reduced entry. This descends through the subgroup join.
- 92–126. In commutative U(1) the double-coset relation equals the quotient relation by Γ⊔K. Finiteness and trivial stabilizers give ordinary sums on fixed representatives even for arbitrary s.
- 127–142. Pull each finite quotient character back to a tame character using the subgroup inclusion and the finite determinant section.
- 143–156. Translate by the inverse representative of the identity class. Orthogonality makes the sum of normalized twisted sums equal s(1), so at least one term dominates its local norm by ultrametricity.
- 157–173. For prescribed ψ the map χ↦ψ/χ permutes the finite group. The product of the candidate paired norms equals ‖ιV‖^card, so a maximizing factorization dominates ‖ιV‖.
- 174–197. A point form is a delta form at h times an integral point lift. Gauge invariance under this shift and the finite-order level character give integrality from the gauge at h.
- 198–220. Weight an arbitrary form family F by the flat lift pairing with 1, two denominator factors and inverse normQ^(m−1), then clear stabilizers with chosenGroupOrder.
- 221–236. For ℓ coprime to normQ the quotient scalar is integral. Trivial weight controls the gauge of 1, and scaled lift integrality controls the other Gram argument. This preserves any valuation-ring submodule containing all F(g).
- 237–267. For a conjugate-linear functional with the specified coordinate identity, normalized central invariance makes the kernel pairing with the lift independent of the source point. The norm square becomes a constant class sum.
- 268–280. Expand both class sums and Gram coordinates term by term. Multiplying the functional by source mass times vacuumScale^m recovers B times the integral algebraic part times A.
- 281–305. Empty rows reduce each coordinate to a scalar theta kernel. Ideal containment permits reading the residue datum through any finer modulus.
- 306–335. Place the twist row in block two and use x₀ in the twelve-row block followed by three basis columns. Restriction to the last block proves injectivity independently of x₀.
- 336–378. The pointwise seesaw uses ranks 12,4,4,2z−20. Require the starred vector polynomial to be a scaled first-block monomial and the four characters to multiply to charV. Only the second flat block carries ϑ.
- 379–400. Choose levelModulus 2 as a common refinement for the first indicator, the twisted residue function and both untwisted functions. Twist places avoid the chosen set.
- 401–416. Lift the matrix from the quotient and compare reductions. The four indicator conditions reproduce the full test column, while the twist factors all occur in the second datum.
- 417–432. Rewrite the pairing through normalized descent of the point form. Apply the polynomial and character identities and join scalar kernels by block seesaw, cancelling double conjugation.
- 433–479. To test the last-block average, assume the integer vector is fixed over every characteristic-zero field whenever the first twelve columns agree with the identity. Main-pair size gives 2z>45. The last block has empty modulus.
- 480–490. The inverse block point fixes the integer vector. Its mapped coordinates have norm ≤1, giving integrality of each point form and of the last-block sum at every embedding above ℓ.
- 491–517. For a false lift use the Hecke and descent kernels in the period vanishing theorem. Twist ramification is supplied by ϑ, and main-pair ramification at chosen places kills the hyperplane sums on the specified image.
- 518–546. Verify equivariance using fixed c and weight zero on the last block. Constant kernel coordinates identify the period integrand. Fixing the standard column under reduction preserves both the residue function and the assembled test column.
- 547–553. Expand the last lift and exchange class sums. Every inner period vanishes, giving the required orthogonality.
- 554–598. With prescribed monomial degree at each place and ℓ coprime to normQ, seek one test form working for every g with the three flat integral values and the factorial coefficient.
- 599–620. The invariant integral Weyl vector supplies the ratio of the product of row factorials to α factorial. The pointwise seesaw then holds for every triple of flat coordinates.
- 621–641. Average first over the last block and then over the two four-dimensional blocks. Module closure preserves integrality and orthogonality. Applying the functional identity three times introduces N³ and vacuumScale^(2z−20+8).
- 642–659. Dividing the source character by ψ inserts ψ(det g) in the kernel. For nonzero ρ moving a mapped factor across a norm inequality is reversible by positivity.
- 660–690. Choose one nonzero complex root L of the product of paired untwisted flat values of degree the character group size. For each automorphism the factorization estimate and two flat bounds give ‖σL‖≤exp(x³⁴)².
- 691–736. Fix p and a flat q₂ on rank four. The remaining two ranks are even and between four and t, giving flat pairs above every chosen tame character. Source stabilizers are trivial.
- 737–752. Apply sharpness to the allowable jet degrees. The common multiplier c₀=t times the untwisted q₂ value times L is nonzero and costs fmb/k+3x³⁴ before choosing a prime, embedding or twist.
- 753–779. Locally choose α and x₀. Orthogonality selects a translated character mean and the product estimate factors its character into ψ₃ψ₁. Dividing the first character by this product yields the required test form and source mass N.
- 780–803. Write the sharp coefficient as c times s(1), with c including 1/t. Let W be the selected pair of flat values and A the normalized translated mean.
- 804–819. Sum the test identity at gz. The inserted character makes the source sum AN, leaving N³ on the pairing side before normalization.
- 820–839. Total degree equals rowLengthSum and the twelve remaining vacuum powers complete the rank. Dividing by q₂.ratio replaces its twisted value by its untwisted one. Cancelling nonzero N and t yields the exact identity with N².
- 840–850. Combine the coefficient bound and local domination by W and A. Since the integer N² has norm ≤1, dropping it only enlarges the right side of the lower pairing bound.
- 851–884. For regular twists choose q₂ above chiM. Its ramification gives height control of inverse ρ and the multiplier cost fits one denominatorBudget.
- 885–906. For the same twist choose separate test forms at ι and at ι composed with conjugation. Reality of ρ and conjugate symmetry yield a product bound involving c₀ times its conjugate. Strict positivity legitimizes division.
- 907–916. Scaling the lift by a nonzero factor preserves its line. The regular denominator bound therefore controls the projected pairing at cost one budget.
- 917–936. For ρ² divided by the pairing product use multiplier c₀ times its conjugate and local exponent twice localPrimeSumTotal times log ℓ. Sum over finite prime sets. Combining four heights with x₁≤budget gives 6 budgets minus directionAmount.
- 937–965. The projected pairing is the pairing product divided by the squared twisted norm. Cancelling nonzero factors recovers the inverse ratio up to a positive integer normQ power, harmless under the local norm.
- 966–998. The high interval above 7(m/2) through mainPairPoint leaves the default pair unclamped and satisfies the main weight bounds. All lowered exchange pairs are ramified since signed exponents have absolute value j.
- 999–1017. Apply the product identity to all three exchange characters. The total modulus exponent is the sum of their squared points and the combined ratio product is squared.
- 1018–1056. Split the default interval at 7(m/2). Evenness gives k/2 upper factors and 7m/2+m+m/2=5m remaining factors with their assigned signs. This partition is uniform in ϑ.
- 1057–1091. Multiply inverse height estimates and double for the square. Cancel the untwisted product when the target is nonzero, then discard the negative modulus power by local coprimality. The bound is 10mx₁+k(6 denominatorBudget−directionAmount).

## New/OneLift/LiftVolumeHeight.lean | 1–781

- 1–47. For each lift index j the target height concerns the untwisted Gram determinant divided by the twisted one. Gluing through the smaller definite space supplies operators whose compressed determinants compensate the twist dependence.
- 48–69. Identify the source with the range of injective u. Pairing against ux removes the orthogonal projection, so u*Tu factors as u*u times the conjugated compression. Multiplicativity gives normDet² times the compression determinant.
- 70–85. Over ℂ the characteristic polynomial splits. Count roots with multiplicity and take an eigenvector for each root to bound the mapped determinant by B^dimension, without a diagonalizability hypothesis.
- 86–119. Scalar multiplication changes normSqAt σ by ‖σc‖². A nonzero form is nonzero on some representative by double-coset extensionality, giving a strictly positive summand by Gram positivity.
- 120–141. Choose representatives integral above ℓ. A nonzero form has a coordinate of maximal positive mapped norm on the finite list of representative-coordinate pairs. Divide by this coordinate.
- 142–163. The rational and level transformations preserve the gauge because the level character has finite order. Thus every value is integral and the normalized coordinate equal to one forces each additional integral scaling to have norm ≤1.
- 164–195. The comparison assumptions require nonzero Hecke ratios, one common positive definite pullback up to these ratios, false-lift orthogonality on lifts, integrality away from Q and the archimedean norm bound only at twist one.
- 196–223. Define U as glue after its adjoint multiplied by chosenGroupOrder and the squared hook. The common nonzero numerator of squared twist factors gives ρ=|c₁|²/|cϑ|². Adjoint gluing of the lift is periodLift divided by cϑ.
- 224–266. Move glue across the pairing and use the period identity twice. This gives the reciprocal squared twist factor. On a lift the operator produces a scalar times a glued period, hence is orthogonal to false lifts.
- 267–303. Index a frame by tuple component, class and column filling. At a given rational γ require reconstruction with factor hk², integrality after acting by γ on the conjugate, and squared norm ≤hk² under all automorphisms.
- 304–331. Move the integer frame by conjugation around the inverse weight action. This unitary linear map transports the reconstruction identity, and the forward action on conjugated vectors recovers the original integers.
- 332–340. Apply the Gram transformation law with σ composed with conjugation. Integer coordinates are fixed by σ, giving the same norm bound for the moved frame.
- 341–385. Choose a frame separately for each component and class using its assigned rational element. Extend by zero to a tuple. Both reconstruction and the squared norm calculation reduce to the one supported component.
- 386–400. Apply reconstruction to the adjoint image and map back by glue. Each term is the glued vector multiplied by chosenGroupOrder times its pairing with the input.
- 401–434. For each ℓ choose rational translates integral above ℓ. The frame integrality then controls glue at every embedding when ℓ is coprime to normQ. At the conjugate embedding this also clears the first pairing argument, while chosenGroupOrder clears stabilizers.
- 435–466. Put A=fmb log²b and N equal to the number of tuple coordinates. Discard factors at least one from the splitting estimate to get (N chosenGroupOrder)²≤exp A and N≤exp(A/2).
- 467–478. Separate the filling count and squared hook in the frame cardinality expression. Their squared contribution costs at most 6x^999≤A/2, completing the bound exp(2A).
- 479–512. At trivial twist take the identity translates. Mapped Cauchy–Schwarz, the glue bound and the frame estimate give each coefficient norm ≤chosenGroupOrder times hk times √S, where S=exp(2A) normSqAt σ of the input.
- 513–543. Bound each component by its tuple norm, sum by the triangle inequality, then square and sum over components. The cardinality estimate and final gluing each cost exp(2A), giving total squared growth exp(6A).
- 544–578. The common operator is the positive scalar chosenGroupOrder hk²/|c₁|² times periodLift* periodLift. Injectivity makes its pairing strictly positive off zero. Combine the established properties to certify comparisonOp.
- 579–607. Injectivity fixes the range dimension. Each lift lies in the idempotent image and the admissible Hecke kernel. Choosing one split place off the level yields projection contraction under σ for vectors orthogonal to false lifts.
- 608–643. Restrict U to lifts and project back. Positive definiteness gives C=det U₀≠0. The pairing identity implies Θ*UΘ=ρU₀, hence ZϑΔϑ=Cρ^d with Δ the compressed determinant and d the source dimension.
- 644–671. At a coprime prime suppose Λ clears projections with determinant norm ≥exp(−drβ). Maximally normalize an eigenvector of Λ times the compression. U sends it to an integral form orthogonal to false lifts, allowing the clearing law.
- 672–688. The cleared image is the eigenvalue times the normalized vector. Maximality and isometric inclusion bound every eigenvalue by one. The determinant product bound then gives ‖ιΔϑ‖≤exp(drβ).
- 689–715. For the untwisted compression apply projection contraction after U. Cancel the positive mapped squared norm of the eigenvector to get eigenvalue bound exp(3A), giving determinant bound exp(3dA).
- 716–749. Trivial twist powers remain trivial. For a regular family take a common prime budget β and identify d with targetDim. The determinant identity and nonzero ratios imply every Δ is nonzero.
- 750–767. Use Δ₁ as common height multiplier for Δϑ/Δ₁. Summing the local d r β costs and adding the archimedean 3dA and d copies of the inverse Hecke bound fits d k(logB denominatorBudget−directionAmount) by the data inequality.
- 768–781. At the trivial twist Z₁Δ₁=C and at ϑ=(θι)^j one has ZϑΔϑ=Cρ^d. Cancellation of nonzero factors yields Z₁/Zϑ=(Δϑ/Δ₁)ρ^(−d), exactly the family bounded above.

