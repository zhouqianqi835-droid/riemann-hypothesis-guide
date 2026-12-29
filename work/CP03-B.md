## New/UpperBound/Divisibility/ChainDatumExpansion.lean | 1–435

- 1–49. Import ChainValuation. Separate the expanded glued tensor used away from N from the plain tensor used at N. Coprimality excludes q = normQ at every place over N.
- 50–78. Admissibility gives integrality above N since those places are unchosen. Vacuum projection therefore fixes translated data. Last-column integrality forces each residue y to vanish via split-level reduction.
- 79–107. Projection on both factors multiplies each translate by box indicators. The column already kills every nonzero class. At zero both translations act trivially.
- 108–148. Vanishing of t above N and of z off N kills each conjugate cross product. The Heisenberg composition law now adds translations without a phase, including both pole terms.
- 149–194. Encode one residue vector per pair by two single-coordinate insertions. Parity isolates each insertion and sum induction verifies support above N.
- 195–217. Count functions over f places and each middle basis, bound ranks by n_m and multiply over ϱ+1 pairs. Even m makes division by two exact.
- 218–245. Regroup plain vacua into pairs. Multilinearity distributes the expanded sums over all simultaneous classes when t vanishes above N.
- 246–287. Adding level support enlarges admissibility from q to qN. Binding unit coefficients gives denominator one away from q with optional norm bound N^(f m n_m), deliberately weakening the count.
- 288–322. Flatten pairs via liftInPairs before testing by any linear map. Terminal identity suffices for invariance. Unchosen places over N also avoid Mq.
- 323–351. Strong support off Mq gives the required zero components. Sum expansion over supported x retains the sharper class count and support conclusion.
- 352–384. Bind the outer coefficients with the class sums and use the logarithmic bound when Q is empty. One collected weak Ψ′ works for every source form by tensor equality, joint invariance and restriction.
- 385–413. For the original Ψ, project the glued tensor pairwise. Integral levels commute with projection by omega_projOn, so glued invariance descends to plain invariance.
- 414–435. Ψ itself satisfies weak support, integrality and the conditional exponential norm bound. This conclusion alone supplies no equality between its plain and glued lifts.

## New/UpperBound/Divisibility/ChainValuation.lean | 1–456

- 1–70. MarkedPrimes and ThetaLiftGauge supply data and gauge machinery. A place above prime p ≠ N excludes N and its conjugate place cannot divide π.
- 71–108. Admissibility gives integrality after δ when q is a unit and δ is πMBar or the conjugate place is unchosen. For δ=1 throughout the conjugation closure the vacuum projection fixes the translate.
- 109–145. Cut x to the places over Mq by an idempotent. The complementary part is integral, fixes the vacuum and pairs trivially with the retained part by conjugation stability.
- 146–167. Joint invariance and trivial class automorphisms below m give an unweighted class sum of kernel products. Freeness uses chosen level and rank monotonicity.
- 168–193. Weak support gives standard data for p coprime to q and distinct from N. Arbitrary δ works away from M. At primes of M use πMBar.
- 194–236. Extend any terminal point to a tuple. The kernel product bound multiplies the p^(r j) factors. Ultrametric sums and integral coefficients add no class-count cost.
- 237–274. Compose the test map with the tensor of operators commuting on supported data. Weak integrality supplies the coefficient bound via p coprime to q. The conjugate of πMBar is integral as well.
- 275–312. For restriction, assume the terminal diagonal has last entry N at conjugate induced places over π and one elsewhere. The integer branching matrix is contractive.
- 313–346. Intertwine the inverse block action through branching. Split-level valuations match the determinant powers to the restriction scalar in norm, giving the same gauge at base one.
- 347–354. Away from N every exceptional diagonal entry disappears, so the unit base point suffices.
- 355–397. For every complex embedding the squared norm of each embedded π equals N. Logarithms sum the signed branch exponents. The imported branching bound contributes exp(x^70) to squared norm.
- 398–425. State the source gauge criterion as membership after substitution in a valuation-ring span of multinomial-weighted monomials with prescribed degrees.
- 426–456. Last entry zero leaves a Schur action. Unitarity converts the transpose of the conjugated inverse into g. The one-row span theorem and sup norm identify the unit ball.

## New/UpperBound/Divisibility/ColengthAtLevel.lean | 1–292

- 1–48. Colength, SetupAtLevel and Rows provide the comparison tools. An illustrative monomial module uses diagonal entries N^(α_i). Their product bounds the determinant and the matrix image lies in the span.
- 49–68. Swapping coordinates preserves total degree. Summing the equal coordinate totals proves k times one total equals a times the monomial count. This model is unused later.
- 69–97. For actual source coordinates sum tableau weights over classes, indices and embeddings. Swapping diagonal entries 2 and 1 through AB and BA and comparing Schur determinants gives equality for any variables.
- 98–115. Trivial class stabilizers identify the number of coordinates with D_X. Sum over the k variables and use the degree cap at each place to get kℓ ≤ D_X f a.
- 116–142. At p=N the inverse dual point has integral entries at all relevant embeddings. The source weight is polynomial, so Rows bounds the Schur action and standard integrality implies dual integrality.
- 143–155. Imported simultaneous approximation supplies a rational left adjustment per representative, making the dual point integral and the diagonal point integral after removing one diagonal.
- 156–181. Evaluate on the adjusted representatives. The diagonal matrix of N raised to last-variable degrees has determinant N^ℓ. Map to complex coordinates then pull back along evaluation. Dual-integral forms have integral evaluations.
- 182–214. Conversely, evaluation in that matrix image suffices on source forms. Decompose g by class, use mirabolic integrality after conjugation and rational equivariance, then cancel the Schur diagonal to recover an integral vector.
- 215–242. Up sends diagonal-integral to dual-integral forms. Each translate aligns the two points up to an integral factor, additive character values have norm one and ultrametric summation preserves the bound.
- 243–264. The preimage under Up^i costs ℓ(i+1). Even i=0 needs the initial comparison via standard ⊆ dual. Each subsequent pullback uses Up on diagonal-integral forms and colength transitivity.
- 265–292. Take i=ϱ+1=m/2. Combine kℓ ≤ D_X f a with the imported (i+1)a ≤ mbk and cancel positive k. The exponent e ≤ mfbD_X controls a determinant for each finite family, without asserting integrality of every original vector.

## New/UpperBound/Divisibility/HeckeEdges.lean | 1–868

- 1–53. Import MarkedPrimes and ElementaryDivisorTheorem. Goal is near-surjectivity modulo p^j₀ under a matching Frobenius cycle. Cycle length N in this file can differ from the level.
- 54–105. Entrywise valuation compatibility for a matrix and its inverse identifies local compact membership with the reindexed image of GL over the valuation ring inside the global field.
- 106–136. Scale the first r coordinates by p and compute the inverse. For a uniformizer and r<k the scaled diagonal lies in the basic double coset.
- 137–181. The two-block parahoric requires upper-right entries in the maximal ideal. Conjugation d⁻¹βd divides precisely this block by p. Check four valuation cases and apply subgroup inversion.
- 182–204. Inverse transpose changes d to d⁻¹. The transpose parahoric relation therefore makes d g⁻¹ g′ d⁻¹ integral.
- 205–246. With integral g_l the step g_l⁻¹βd belongs to the correct double coset. Equality modulo local compact is equivalent to β⁻¹β′ lying in the parahoric.
- 247–277. For a split place decompose any element as u₁ d u₂. Simultaneous approximation supplies a rational correction integral there with the required conjugated integrality. Its inverse gives a step covering that coset.
- 278–324. Index edges by terminus class and parahoric coset. Record integral representatives, origin, rational and level factors, and origin basis change with the ordered inverse formula.
- 325–359. Pick integral representatives and split each translated representative by class. At l the product γ⁻¹βd is locally integral so it lifts to the required basis change.
- 360–394. Solve the factorization for γ=βdg⁻¹. Away from l and its conjugate above p the step disappears, leaving only integral factors.
- 395–423. For equal origins and the transpose parahoric relation, form η as the quotient of rational parts. The inverse-transpose argument gives local integrality.
- 424–450. Adjust by the two level factors. Support and maximal compact inclusion give level membership. Freeness forces equal termini and η=1, then the conjugation criterion identifies the parahoric cosets.
- 451–493. Pull the double-coset indicator sum back to parahoric cosets using coverage, equality criterion and spherical invariance. Level equivariance evaluates each term at the origin via the rational action.
- 494–531. Reindex and embed matrices according to letter parity. The scaled transposed action should place p precisely on deep variables.
- 532–560. Odd letters transpose the factorization of γ with p on the first block. Even letters use unitarity and multiply γ⁻¹ by p, leaving p on the complementary block.
- 561–582. Multiplicativity of symmetric powers and Kronecker products combines letter matrices. The middle diagonal becomes p raised to total deep degree.
- 583–603. The one-row Schur equivalence gives transposed symmetric powers in degree a at a-places and zero degree elsewhere.
- 604–645. Split Weyl indices into chosen a-places and their complement. Factor the product over places and track the reversed monomial indices and common scalar power.
- 646–690. On complementary a-places use integrality at the conjugate induced place. Degree-zero factors allow identity representatives. The assembled Schur matrix is invertible over the embedded valuation ring.
- 691–724. Source last entry zero removes determinant powers. Trivial stabilizers identify forms with assigned values at class representatives by freeLevelEquiv.
- 725–753. For representatives integral above p the range of integral value families is exactly the integral sources. Rational equivariance and integral level action reduce the gauge to those coordinates.
- 754–794. Assume a marked place, matching embeddings, scaling exponent, nonunit p and large-degree bounds. Obtain r<k, splitness, uniformizer, maximal level and finite coset set.
- 795–832. Choose edges, split the weights, and obtain integral invertible complementary transitions. EdgeCoordinates uses inverse terminus representatives and the uniqueness argument.
- 833–846. Rewrite the scaling exponent as a times the even-letter count. The factorization of γ⁻¹ and the symmetric-power product identify each scaled matrix entry.
- 847–868. Compare sums on representatives to intertwine the two operators. Replace dimension by class count times weight dimension and apply imported elementary_divisors for each j₀, with cost (3c+θj₀)D_X.

## New/UpperBound/Divisibility/JetExponent.lean | 1–560

- 1–50. Count and NearPairs supply the divisibility framework. Low columns exclude height one and stop strictly below n_(j+1). Low boxes weight each such column by height.
- 51–78. The bound combines predicted divisibility after erasure, γ_p per removed box and a logarithmic debit using the original box count. Partner terms include a negative low-column correction.
- 79–115. A geometric majorant gives absolute summability. Erasure replaces height-one counts with longRow and leaves both low statistics unchanged.
- 116–137. Loss always dominates f(log b)²a/p. An odd exponent returns to the a-class precisely when the order of −p divides it. Collision conditions exclude p=d and force oddness.
- 138–162. If collision exponents start at o, shift the supported series and majorize by ratio 1/2 using p≥2. Summing over f places costs at most 2fa/p^o.
- 163–184. For small nonsplit nonexceptional p, the ±1 congruence supplies m in the loss. Otherwise collisions require e>ceilLogLifts p, whose geometric tail absorbs m.
- 185–202. The height k contribution alone gives at least k times the weight in low boxes.
- 203–241. For j<m, sum the column bounds and the arithmetic progression of heights. Imported scale inequalities absorb gaps into x^60 above weight and above k times weight respectively.
- 242–266. Split off height one in the total box sum. The difference after erasure is exactly a times the number of a-places in S.
- 267–288. Bound max(B,1) by fa+fM+1 and log p below by 1/2 to dominate the logarithmic factor by (log b)² using the scale hypotheses.
- 289–325. For the long-row positive part, removed places receive a/p^e, allowing an extra a/x₁ at e=1 since p<x₁. For surviving rows charge collisions or use the low-column bound.
- 326–335. Compare the weighted positive part to low boxes using opposite sides of the two box bounds. This contributes another x^60 error.
- 336–365. At p=d partner exponent zero gives distinct classes, preventing simultaneous a-membership and simultaneous b-membership. Bound each of three correction terms by a/(dm).
- 366–389. Interchange the summable series and finite place sum. The ramified correction has factor 1/2, so 2fa/(pm) covers it. Else the correction vanishes.
- 390–402. Bound γ_p by 1/(p−1) ≤ 2/p, then the scale inequalities give γ_p times low columns ≤ a/(pm).
- 403–441. For each place divide the desired comparison by positive v(π_p). Keep the extra erased-row surplus and separate collision and finite error sums.
- 442–470. Build convergent series for both gain terms, the surplus supported at one, full γ allowance, collisions and the truncated error. Apply termwise comparison.
- 471–492. Excluded exponents cannot be one. Below the ceiling logarithm combine the two x^60 estimates. Beyond it both gain terms vanish by the weight floor, and the low-column subtraction cancels.
- 493–533. Set u=a/(pm). Since v≤1, charge collisions at full value and bound the truncated error and low-column cost together by 2u per place.
- 534–560. Sum the place bounds. The predicted correction adds 2u and the counting debit u per place. Absorb 5fu in f(log b)²a/(pm), retaining gain/m minus collisions plus the erased-place surplus.

## New/UpperBound/Divisibility/LocalDivisibility.lean | 1–528

- 1–79. Import both valuation branches, level colength, marking and size estimates. Gauge p^(−v) means valuation at least v. The preliminary literature discussion provides context only.
- 80–112. Gauge bounds weaken as the real exponent increases. Ultrametric sums preserve a common bound, and scalar multiplication contributes its embedded p-adic norm.
- 113–126. For integer β≤−r, multiplying by p^(−β) adds β to gauge exponent r. Thus rounding a valuation lower bound down is safe, including for negative bounds. This lemma does not choose a floor.
- 127–154. Fix prime and embedding. For weak data, p coprime to q and p≠N, identity operators and unit base points give the summed exponent after restriction.
- 155–182. When also p≠d, the standard-data estimate with πMBar has ratio one because d is a unit. Every stage preserves integrality.
- 183–217. Small nonsplit primes avoid M and N. The empty erasure bound sums to gauge exponent m·collisionSum+loss−gain on integral sources.
- 218–243. Positive collision exponents give m·collisionSum ≤ j_p=⌈2mfa/p⌉. Multiplication by p^j_p pays that term, giving exponent loss−gain.
- 244–270. For a full mark at an exceptional prime, collisions outside inducing places vanish and p≠d makes v(π_p)=1. Keep the extra a/x₁ per removed a-place.
- 271–284. The surplus and loss/m pay transfer and low-column costs. Another loss/m pays the counting error. Summing the marked valuation bound gives 2loss−gain on Y^m applied to integral forms.
- 285–325. Sum the scaling exponents ≤ af and bound the mark count by f. Accounting for the ceiling in j_p gives (14fa+p/m)/p after m repetitions, within loss by the size estimates.
- 326–356. Flatten m copies of the operator list. The product lemma adds costs without reordering. Y^m preserves integral sources M and Y^m M+p^j_p M costs at most loss·D_X in colength.
- 357–370. For prime p, membership in the small nonsplit set is equivalent to p<x₁ and χ_K(p)≠1. Its complement gives splitness or p≥x₁.
- 371–400. Expand strong data to one weak combination. Decompose a member of the enlarged image into the marked and p-power parts. Ultrametric addition gives both the weaker common exponent 2loss−gain.
- 401–423. For fixed prime and embedding choose ℓ and a module before any twist or chain datum. The gauge conclusion requires conductor coprimality and ramified membership. Split into four cases.
- 424–436. Outside the small nonsplit set and away from N, exclude d and use zero gain, zero loss and the entire integral module with ℓ=0.
- 437–448. In the nonexceptional small nonsplit case the collision total costs at most another loss. Keep the whole integral module at zero colength.
- 449–462. Exceptional small nonsplit primes use a full mark and the enlarged image. Its colength fits even the single-loss budget, while valuation uses twice the loss.
- 463–481. At N the gain vanishes. Pull back upIntegralForms to source forms. Colength ≤ mfbD_X fits the doubled allowance. Here the ramified hypothesis is used in the gauge theorem.
- 482–509. One error function works for all primes, with nonnegativity, support and finite weighted-sum bounds over naturals. The module can vary with prime and embedding but works simultaneously for eligible twists and strong data.
- 510–528. Set err=allowedLoss. Invoke imported nonnegativity and weighted-sum estimates. Intersect the local module with integral ramified forms via identity pullback, preserving the exponent measured against full source dimension.

## New/UpperBound/Divisibility/MarkedPrimes.lean | 1–560

- 1–54. Import JetExponent. Fix prime and embedding. The CM type followed by the p-adic embedding defines the induced finite place.
- 55–76. Marked sets are conjugate-disjoint, each member induced by an a-place, with exceptional small nonsplit p. Full marks cover each a-place up to conjugacy. Pull back integral forms to source space.
- 77–102. Distinguish places inducing Λ from those inducing conjugates. Summing A_l=a times the a-place fiber size counts exactly the marked a-places with multiplicity a.
- 103–137. Exceptional p is inert with odd short order o₀. Compare m with powers of two to bound r=ceilLogLifts by the tower exponent and l₀.
- 138–171. A valuation comparison transfers a large power of two from a product to its second factor. Lift the order congruence and exclude p≡±1 mod m to deduce m divides the full order o.
- 172–193. Even o reduces the inert residue norm formula to p^o and excludes any prime over p fixed by conjugation, since an odd power would be the identity.
- 194–203. The cutoff separates small nonsplit p from N and both factors of M by primality and size.
- 204–224. Induced primes contain p. Multiplication of places acts by pullback and odd powers of −p induce conjugate primes at inert p.
- 225–249. Choose the smaller prime in each pair under a chosen linear order. Odd o₀ ensures the conjugate is also induced by an a-place. Distinctness makes the mark full.
- 250–265. Apply the inert action criteria to the quotient of two places. Equal or conjugate induced primes correspond exactly to a common −p orbit.
- 266–309. Package the order, size, norm, conjugation and orbit conclusions as HasExceptionalOrbits for the marked-operator argument.
- 310–342. Surjection from places bounds mark size by f. Odd powers exchange the two inducing sets, and the exclusion of MN persists.
- 343–374. A marked orbit meets the a-class. A b-place there would make a power of a unit of odd order equal −1, forcing 1=−1. Hence all relevant weights are a/x₁.
- 375–393. Multiplication by −p pairs fibers over l and its conjugate preserving lift weights, giving equal sums of arbitrary functions of those weights.
- 394–427. Group the two inducing sums by marked prime. This extends the balance to functions of weight and prime, so the signed total vanishes.
- 428–447. Each marked l lies over p with p a uniformizer by unramifiedness. Although p is inert in K, l differs from its conjugate.
- 448–468. Exclude πMπN at l and its conjugate via the rational norm MN. Supported maximal compact lies in the principal level and hence the source level.
- 469–483. Spherical invariance allows restriction of the split Hecke action of index r to the source. Scale by p^A_l and restrict scalars. Preservation of integral sources still needs proof.
- 484–506. A surviving a-place under a full mark induces a conjugate of a marked prime. Its odd partner induces a marked prime, ruling out every collision.
- 507–537. At each inducing place insert the weight a/x₁ into the low-column estimate. The desired bound permits a surplus only at a-places.
- 538–560. If p≤m use size estimates. If m≤p then r=o₀=1, so the orbit consists of a-places and the surplus applies. Sum over places and absorb the transfer exponent and residual terms in loss/m.

## New/UpperBound/Divisibility/MarkOperator.lean | 1–416

- 1–46. HeckeEdges provides the conditional operator theorem. Construct its cycle from the a-place orbit and bound the elementary-divisor cost on integral sources.
- 47–79. Use 13≤p<x₁, positive Frobenius exponent ≤r, cycle length N≤f, and exponent times N≥m. Set θ=1/(m²f). Bound a^4 by exp(m) ≤ 3^m ≤ q.
- 80–104. Bound log q by exponent times N log x₁. The power P^(3r) is at most √b by the l₀ bound. Imported growth estimates complete IsLargeDegree.
- 105–141. Since P≥p and m≤p^r, the first divisor term is ≤1/(mp). The second uses r²m≤k. With cycle length 2ℓ this yields 3c≤12aℓ/(mp).
- 142–179. Iterate the o₀-th power of the place named −p modulo its order. Injectivity is by order. A-place membership singles out exactly multiples of o₀ in the full orbit over l and its conjugate.
- 180–218. Conjugate precisely the embeddings inducing the opposite prime. Both now induce l and restrict to maps from its valuation ring to embValRing.
- 219–250. The norm of p makes it a nonunit. In the quotient modulo p use the inert Galois congruence on global integers to relate the shifted map to Frobenius after conjugation.
- 251–276. Odd shift switches the induced primes, so exactly one embedding uses conjugation. Verify both choices, then localization extensionality gives divisibility for every local element.
- 277–292. Identify the residue field by localization. Even full order o gives cardinality p^o.
- 293–335. Given o=o₀N and the prescribed orbit, assemble the cycle. Include an integral square root of p, the lower bound p≥13, alternating parity from conjugation, and q=(p^o₀)^N.
- 336–369. For l in a mark take an inducing a-place. The order of the projected element divides the full order, producing a positive cycle length N=o/o₀ and the required orbit.
- 370–392. Obtain the cycle and match its embeddings. The injective orbit maps even letters onto precisely the a-places inducing l, giving the scaling exponent A_l.
- 393–416. Use m dividing o and the order bound for large degree. Half the letters are even. Apply HeckeEdges and weaken the per-dimension cost to 12A_l/(mp)+j₀/(m²f) for arbitrary natural j₀.

## New/UpperBound/Divisibility/SetupAtLevel.lean | 1–333

- 1–45. Import MarkedPrimes. At p=N set Σ_N to the image of conjugated induced places, all lying over N.
- 46–64. Congruence of N gives degree one and unramified valuation. The orbit description excludes conjugate pairs and covers all primes over N up to conjugation, proving split level.
- 65–88. Define δ_j with last entry N on Σ_N∩π-places and one on the rest of Σ_N. The dual point divides by the full diagonal. Conjugate embedded GL by δ_j to act in lattice coordinates.
- 89–112. The weight embedding reads the conjugate induced completion, so diagonal evaluation tests membership there.
- 113–129. Nonvanishing of directDatum means integral entries and reduction of the last column to the last basis vector. Convert reduction into valuation inequalities.
- 130–162. In δ_j⁻¹kδ_j divide rows and multiply columns by the corresponding diagonal entries. Unitarity compares the last column to the inverse last row at the conjugate place.
- 163–190. At a π-place check the four blocks separately, including the corner congruence. Else the diagonal is trivial and the conjugate lies over π, so use the inverse row.
- 191–215. Apply the nonvanishing criterion to a level element and its inverse. The two integral conditions give invertibility over integers and the reduced last column gives mirabolic membership.
- 216–244. For the converse require support above N. Both mirabolic conditions give standard integrality, then chosen level and the π-row condition via the appropriate side of each pair.
- 245–270. At each place of Σ_N select its π-side scaling generator. The zero-mean hypothesis yields a scalar difference, unchanged under diagonal conjugation. This is ramification for formRepAtN.
- 271–286. The conjugated embedding stays supported over N. Hence it takes mirabolic elements into the level.
- 287–320. Decompose each level element into a conjugated mirabolic element and a factor trivial above N. The latter commutes with Up by disjoint support. Mirabolic fixedness of Up handles the former.
- 321–333. Define the twist-independent preimage under Up^(ϱ+1) of source forms integral at δ₀. Its ambient space is FormX 0, so application to source forms later uses a pullback.

## New/UpperBound/Divisibility/ValuationAtLevel.lean | 1–561

- 1–49. Import ChainDatumExpansion, SetupAtLevel and CharactersAtLevel. Aim to trade glued pairs for direct lifts after Up on ramified inputs, separating scalar loss from kernel loss.
- 50–85. For character index i≤2m, unitarity reads the determinant as inverse at the conjugate induced place. Lift weight ≤2b bounds the factor by N^(2b) on the selected subset and one elsewhere.
- 86–95. Antitonicity reduces the rank correction to zero. Character weight and support give the product bound.
- 96–126. Reduce β_K to an integer c in the prime-order residue field. Then δ=β_K−c vanishes at every induced place since embeddings agree on K. Its conjugate reduces to a square root of −d, so the conjugate times d remains a unit.
- 127–149. Projection on Σ_N and its conjugates kills a nonintegral translate. Otherwise the retained point is integral above N and belongs to standard data after any integral δ.
- 150–177. For j<m choose the modulus on Σ_N, containing N and the conjugate of δ. The direct datum will be cleared by the absolute norm of (N) raised to the matrix dimension.
- 178–202. Express the last-column test as an integral indicator on the residue ring. Imported Fourier expansion and stability of projected translates under admissible shifts put the cleared datum in standard data.
- 203–216. Undo the scalar. The standard-data ratio costs nothing by the δ estimate and πMBar integrality. Rank 2f and monotonicity bound the Fourier cost 2f n_(j+1)n_j by fb.
- 217–230. Define the determinant character at Σ_N using the base change and rank correction.
- 231–259. Moving k⁻¹Tg through a lifted residue function gives the ratio of determinant characters by the pair Weil formula, then equivariance moves g⁻¹ to the input and k to the output.
- 260–288. Define the modified datum and linear lift in the bases of L_j. Equivariance realizes this by translating the input by δ_j⁻¹ and output by δ_(j+1).
- 289–321. The Up commutation factor is a character ratio. Unramifiedness gives integral equivariance. Conjugating the last-row test to the direct test proves the second LiftLaw rule.
- 322–343. The glued factor uses two complementary subsets of Σ_N, so each infinite place contributes once. The norm per pair is at most N^(2fb).
- 344–379. For vacuum-projected inputs state the glued pair identity. Moving the first diagonal out of the datum produces the first character and an inverse intermediate translation.
- 380–400. Moving the complementary diagonal through the second lift gives the other character and final inverse diagonal action. Expand gluing and cancel the intermediate translations for every residue vector.
- 401–422. Choose one scalar before all finite data and ramified source forms. Multiply glued factors, primitive-vector counts and the prescribed products of commutation factors over pairs.
- 423–442. Natural counts and character ratios have norm ≤1 by ultrametricity and rank monotonicity. The m/2 glued factors cost mfb. Imported compUpTo_gluedLift_eq_smul uses LiftLaw and ramification to move Up^(m/2) to the input.
- 443–468. The two conjugated level parts are mirabolic, hence preserve the direct datum on both sides.
- 469–488. Pass the integral pair through the Schrödinger operator. Matrix evaluation respects inversion and composition, reducing commutation to the preceding invariance.
- 489–501. Translate the unit-base kernel estimate by the Weil action. The same N^(fb) bound now links successive diagonal base points.
- 502–525. Require a strong datum and a ramified form whose Up^(m/2) image is a source integral at δ₀. Define the direct chain on that new input.
- 526–541. Vacuum projection fixes each supported translate. Apply the common scalar identity termwise, sum by linearity and transport the chain length to m under restriction.
- 542–561. Use the original coefficients as weak data and automatic conductor coprimality at N. The direct chain costs mfb, the scalar another mfb. Diagonal restriction adds nothing, leaving gauge ≤ N^(2mfb).

## New/UpperBound/Divisibility/ValuationAtNonSplitPrimes.lean | 1–1029

- 1–54. ChainValuation and CharactersAtLevel connect Hecke transfer, neighboring evaluations and the weak-chain gauge estimate. Fix a prime and embedding.
- 55–75. Define liftLoss as r times the inducing low columns minus the erased divisibility bound. For any nonsplit p and level-one standard datum, empty erasure gives the ordinary predicted estimate.
- 76–107. Define marked indices, signed exponents and charges. Charge unmarked height-one entries on the inducing side and marked entries of any height on the conjugate side. The local diagonal puts p on marked indices.
- 108–136. Tableau columns are injective, so at most r entries in a column have marked indices. At height one the two complementary choices count every box once.
- 137–174. Odd partner exponents interchange the two sides and preserve the selected index set. Under the stated height condition either an unmarked index is charged on the inducing side or a marked index on the conjugate side.
- 175–206. For each marked place choose an index subset of the given double-coset size ≤r. The uniformizer p realizes the diagonal between two integral invertible factors.
- 207–236. Compute local components at marked, conjugate and other places. The weight embedding reads the conjugate component, giving entries p raised to minus the signed exponent.
- 237–250. Balance of the two fibers for every lift weight cancels the total determinant contribution involving lastEntry.
- 251–291. On the inducing side exponent plus charge counts all long-row boxes and at most r per low column. On the conjugate side they cancel. Sum to get ΣA_l plus r times inducing low columns.
- 292–326. For the neighbor estimate on standard data remove integral factors and apply the imported diagonal Schur jet criterion.
- 327–342. The charged jet theorem applies by the partner dichotomy. Its exponent is total charges minus erased divisibility. The tableau bound controls charges plus signed exponents.
- 343–360. Convert diagonal norms to p-powers using the opposite sign. Determinant cancellation leaves the signed box sum. Combining yields gauge multiplier p^(ΣA_l+liftLoss).
- 361–383. Coprimality to the twist conductor and avoidance of MN exclude the conductor, πM, πMBar and N at every marked prime.
- 384–413. Neither prime in the conjugate pair is chosen or in Q. The rank twists are unramified. Weak support ensures vacuum projection at the pair fixes each supported datum.
- 414–454. Compute the character norm at a uniformizer via its weighted idele product. Opposite signs over l and its conjugate cancel by balance, giving norm one.
- 455–463. Even order gives residue norm q=(p^h)² with 2h≤f.
- 464–501. Choose the same integral polynomial R with constant one for every supported translation. Its factors use the unit character value. Rank difference t+1, unramifiedness and vacuum projection prepare the transfer identity.
- 502–524. Invoke hecke_transfer_of_pairing by equivariance. Even ranks identify the two character terms and q=z² reduces the argument scaling to z^(t+1), preserving sphericality.
- 525–535. Expand the Hecke polynomial at sU, keeping the sign and q raised to the binomial coefficient.
- 536–575. Seek an integral triangular transfer independent of x. Since R(0)=1 its formal inverse over the valuation ring exists. Define signed coefficients from that inverse times powers of X.
- 576–602. Compare polynomial coefficients at i≤n_e. Entries indexed above i vanish. Correct the sign to get z^((t+1)i)q^(i choose 2) times the source Hecke term.
- 603–622. Use i+2(i choose 2)=i². For i≤r≤t and 2h≤f the exponent hi(t+i) is at most frt, giving divisibility by the common power in the direction needed to clear coefficients.
- 623–667. Choose the missing integer factor per i. Growth assumptions ensure r≤t and r≤k≤n_e. This gives p^(frt) times the one-step source term with integral transfer coefficients.
- 668–699. For a chain of e lifts seek p^(efrt) times the source action of T_r as an integral combination of T_i on the target. Length zero uses the single coefficient at r.
- 700–725. The induction preserves sphericality. Convolve coefficients over i′≤i≤r, interchange the finite sums and use the next lift identity to add frt to the exponent.
- 726–734. For j≤m, jt≤n_m gives jfrt≤ν=rf(n_m+r).
- 735–758. The projected vacuum transforms under target maximal compact by a determinant character. Unramifiedness makes it trivial, proving fixedness.
- 759–799. Normalize the j+1 lift formula by p^(ν−(j+1)frt) with an integer exponent. The identity holds for all j, while coefficient integrality is asserted only for j<m.
- 800–837. Define the target action on data. For spherical data the Hecke action commutes with source action and integral target action. Equivariance carries target Hecke action through the lift.
- 838–867. Expand Hecke action as a finite coset sum. Inserting one component into the existing tuple produces each translated term, so a common raises bound survives the sum.
- 868–913. For a duplicate-free list seek one linear operator for all supported x. Track commutation, the source product after j+1 lifts and a gauge bound with neighbors permitted only at remaining places.
- 914–936. Empty list uses standard data and the neighbor theorem. For a new place compose with the transferred Hecke combination scaled by s=p^A_l/p^ν. Prior commutation preserves sphericality there.
- 937–952. Commute the new combination using sphericality. Move each Hecke operator to the output and use transfer on the scaled previous source product, spherical by maximal compact inclusion.
- 953–975. For each coset insert the new component where g was trivial. Distinctness allows induction. Coefficients are integral below m and the norm of s contributes exponent ν−A_l.
- 976–1010. Take the whole marked list and identity g. All scaling exponents A_l cancel, leaving #Λ·ν+liftLoss per stage. Choose one operator per j uniformly on support.
- 1011–1029. Induction identifies the modified chain with the original on Y^j v. Sum over support, restrict away from N and use weak joint invariance on integral v to get the claimed bound on Y^m v.
