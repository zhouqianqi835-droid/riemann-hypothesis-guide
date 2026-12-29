## New/UpperBound/Divisibility/ChainDatumExpansion.lean | 1–435

- 1–43. ChainValuation supplies the chain conventions. Distinguish expansion for primes away from N from projection at N, and the conditional conjugate norm bound from unconditional integrality.
- 44–78. Coprimality excludes normQ at places over N. Admissibility and the unchosen-place condition make projection fix each original translate. Reading the final column and using split reduction shows that an integral pole forces the entire residue vector to vanish.
- 79–107. Apply projection through both tensor factors. The column indicator alone kills every nonzero y. At zero both shifts and the semicharacter simplify, leaving the original pair.
- 108–148. Actual vanishing of t above N makes every conjugate cross product with a level-supported shift zero, removing the Heisenberg phase. Apply separately to the column and row.
- 149–194. Index the m/2 pairs by Fin (ϱ+1). Single-coordinate sums select even columns and odd rows by parity. Sum induction proves support only over N, using both halves of the split level.
- 195–217. Count functions at f places, bound intermediate ranks by n_m, then multiply over pairs. Division by two in the exponent is exact from m = 2(ϱ+1).
- 218–255. Define the unglued vacuum, expand pure tensors of finite sums, and combine disjoint translations. Adding a level shift weakens translation admissibility to qN.
- 256–289. Unit coefficients cost at most the class count, enlarged to N^(f m n_m). Bind singleton combinations to collect repeated tuples. Coefficient denominators remain 1 away from q even though translation support uses qN.
- 290–322. Regroup pairs into single factors by a linear map on pure tensors. Apply any test map to paired invariance with final component 1. The unchosen and coprimality facts exclude Mq over N.
- 323–351. Original support away from Mq forces actual vanishing above N. Expand termwise to obtain the double sum, count and level support together.
- 352–384. Bind the two combinations and apply the imported logarithmic bound when Q is empty. Equality of glued and new plain tensors transports invariance and, by pairing and restriction, gives one weak Ψ′ for all source forms.
- 385–413. Project all pairs to recover the original plain tensor. Integral level actions commute with each projection by omega_projOn, so glued invariance descends.
- 414–435. The original Ψ also satisfies weak conditions by relaxing support and size, retaining integrality and using projected invariance. This does not identify its plain lift with the glued lift.

## New/UpperBound/Divisibility/ChainValuation.lean | 1–456

- 1–62. MarkedPrimes and ThetaLiftGauge supply levels and local gauges. GaugeLe measures values at g using g times the base point. Invariance is joint across the coefficient sum.
- 63–96. Distinct primes exclude the level and its conjugate places. Pass from admissibility to integralAfter using πMBar directly, or its unit valuation when the conjugate place is unchosen.
- 97–145. Integral translates on the conjugation closure survive projection. Cut x down to Mq with an idempotent. Its complementary part fixes the vacuum and conjugation stability kills the phase, preserving all data.
- 146–167. Joint invariance and source level fixity give the sum over class tuples and support. Trivial class stabilizers below m, via chosen level and rank bounds, remove possible divisors.
- 168–193. For p coprime to normQ and different from N, each supported weak translate belongs to the standard span for δ = πMBar, or arbitrary δ if p does not divide M.
- 194–237. Expand at an arbitrary endpoint. Two ultrametric sum bounds incur no cardinality factor. Multiply the raises estimates along a class path, using unit source gauge and integral coefficients, then combine positive powers into p^(Σr).
- 238–275. Compose each test map with the tensor of operators. Commutation on supported data preserves joint invariance. Coprimality supplies coefficient integrality for the chain bound. Integrality also bounds the conjugated πMBar.
- 276–311. Restriction requires a specific final diagonal at conjugate induced places. Integral branching contracts the p-adic sup norm, reducing the estimate to a gauge identity.
- 312–346. Identify the inverse bordered matrix with a block scalar, intertwine branching, and compare the determinant scalar with the restriction scalar by split valuations. Equality of absolute values suffices.
- 347–354. Away from N the identity base point satisfies the diagonal condition automatically.
- 355–397. Separately, π times its conjugate equals N, giving the logarithm of the squared complex scalar under any embedding. Integer branching commutes with the embedding and the imported squared norm bound contributes exp(x^70).
- 398–438. At X₀ the final weight entry vanishes. Unitarity changes the transpose of the conjugated inverse in the Schur action into substitution by g.
- 439–456. Verify rank greater than one and the one-row shape. The imported polynomial span criterion and sup norm identify gauge ≤ 1 with membership in the valuation-ring span of multinomial-weighted monomials.

## New/UpperBound/Divisibility/ColengthAtLevel.lean | 1–292

- 1–31. Imports lattice colength, level setup and Rows. Compare standard, diagonal and dual integral modules. The preliminary monomial model is illustrative.
- 32–67. A diagonal determinant gives N to the sum of exponents. Coordinate transpositions preserve degree, so k times one sum equals total degree across monomials.
- 68–97. Define the source sum over class and Weyl indices. Swapping variables inside two integer matrices interchanges AB and BA. Equal Schur determinants compare powers of two and give degree symmetry.
- 98–116. Trivial class automorphisms make the number of pairs equal D_X. Sum over k coordinates and bound each place’s total weight by a, yielding kℓ ≤ D_X f a.
- 117–142. The inverse dual point acts by integral diagonal entries. With zero last weight, the Schur norm contraction includes standard integral forms in the dual module.
- 143–155. Use imported simultaneous approximation to choose a rational multiplier adapting each representative to both points above N.
- 156–181. Evaluate at those representatives. A diagonal matrix with powers given by final tableau weights has determinant N^ℓ. Map its colength estimate through inclusion and pull back by evaluation. Dual integrality gives integral coordinates.
- 182–214. For the converse inclusion decompose arbitrary g by class. Mirabolic conjugation gives an integral factor, equivariance moves to the representative, and the inverse diagonal cancels weighted coordinate powers, leaving unit gauge.
- 215–242. Up preserves source membership by setup. Rewrite each right translate using an integral factor between the two points. Additive characters have unit norm, so ultrametricity sends diagonal integral forms to dual integral forms.
- 243–264. Pull back the dual-to-diagonal comparison once at identity, then through successive Up powers using transitivity. Even i = 0 costs ℓ, giving ℓ(i+1).
- 265–292. Choose e = ℓ(ϱ+2), since the power is ϱ+1 = m/2. Combine the mean degree bound and imported (ϱ+2)a ≤ mbk, cancelling positive k. This controls a determinant for finite families, not every individual form’s membership.

## New/UpperBound/Divisibility/HeckeEdges.lean | 1–868

- 1–54. MarkedPrimes supplies the normalized operator. ElementaryDivisorTheorem supplies the eventual estimate conditional on a matching Frobenius cycle and size bounds. The target is a sum of the image and p^j₀ times the module.
- 55–105. Entrywise valuation comparison for the matrix and inverse identifies local compactness with rational valuation-ring GL. Reindexing by q describes its range.
- 106–136. Define d scaling the first r coordinates and identify the basic double coset using p as uniformizer and r < k.
- 137–181. The upper-right block i < r ≤ j must vanish modulo the maximal ideal. Conjugating by d⁻¹ on the left divides exactly that block by p. Check all four blocks and use subgroup inversion for the inverse matrix.
- 182–204. Inverse transpose preserves integral GL and exchanges d with d⁻¹. This converts a parahoric relation on transposes to compactness for the opposite conjugation.
- 205–246. Define edgeStep = g_l⁻¹ βd. Integral g_l places this in the double coset. The quotient of two steps cancels g_l and detects precisely β⁻¹β′ in the parahoric.
- 247–277. For a split place write z = u₁du₂. Weak approximation makes ηgu₁ and its conjugate integral. Lift η through latticeGL and use the inverse lift for a step in the desired coset.
- 278–324. Edges pair a terminus class and a parahoric coset. Record integral representatives, origin class, rational and level factors and the origin basis change, including the factorization of the rational inverse.
- 325–359. Choose representatives integral above p and decompose moved points by class. At l, γ⁻¹βd equals a product of integral factors, supplying the origin change of basis.
- 360–394. Solve for the rational part adelically and as βdg⁻¹. Away from l and its conjugate the step disappears, so integrality persists above p.
- 395–423. To recover an edge from its origin and transposed basis coset, form the ratio η of rational parts. The transpose conjugation criterion gives its local integrality.
- 424–450. Equal origins cancel away from the split pair. Maximality there gives a level relation between termini. Freeness forces the termini equal and η = 1. Conjugation then gives equality of cosets.
- 451–493. Use step coverage and the coset equivalence to pull back the indicator sum for spherical forms. Equivariance turns each term into the rational action on the origin value.
- 494–530. Define the reindexed entry embedding for a cycle letter. The required normalization is p at even letters and 1 at odd letters.
- 531–560. For odd letters transpose the inverse factorization back to obtain inverse transpose actions and deep indices i < r. For even letters unitarity gives γ⁻¹, and p d⁻¹ selects i ≥ r.
- 561–582. Multiplicative symmetric powers and Kronecker products assemble the letter actions around a diagonal p-power counting total deep degree.
- 583–603. The imported one-row Schur equivalence uses the rank estimate and degree a or zero. Symmetric power indices appear reversed.
- 604–645. Split the Weyl basis along the selected a-places and their complement. Factor the Schur product and combine c_s^a to obtain one scaled Kronecker factor.
- 646–690. At remaining a-places transfer integral GL through the conjugate induced valuation. Degree-zero places allow identity. The product Schur action is a unit over embValRing.
- 691–724. Zero determinant twist reduces weight action to Schur. Invert the free-level evaluation equivalence to construct forms from integral values at representatives.
- 725–753. Integral representatives identify the range with integral source forms by equivariance and invariance under integral right factors. Conversely read the representative coordinates and use class extensionality.
- 754–782. State the conditional colength bound (3c + θj₀)D_X for any j₀. The cycle length N here is a parameter, distinct in role from the level. Matching embeddings, scaling exponent, nonunit and large-degree hypotheses remain required.
- 783–821. Marking supplies splitting at l, uniformizer and maximality. Choose edges and the weight decomposition, using off-pair integrality for all complementary positive-degree places.
- 822–845. Assemble edge coordinates using b.out⁻¹ at the terminus and freeness at the origin. Rewrite scaling as one p per even letter raised to a and identify each edge coefficient.
- 846–868. Compare the two operator sums at representatives. Rewrite dimension by freeness and module by the evaluation range, then invoke the imported elementary divisor theorem.

## New/UpperBound/Divisibility/JetExponent.lean | 1–560

- 1–39. Count and NearPairs supply predicted divisibility and partner arithmetic. The target is a lower bound for small nonsplit p after removing selected long rows.
- 40–78. Define low columns and boxes excluding height one. Stage divisibility includes prediction on the erased diagram, γ per removed box and a negative logarithmic correction. Partner terms also subtract the source low-column count divided by p^e.
- 79–115. Dominate the absolute partner term by a geometric series. Erasure leaves low counts unchanged and retains a height-one row exactly at a-places outside S.
- 116–137. Loss always contains the base logarithmic allowance. For odd e the a-place test is divisibility by the order of −p. Collision excludes p = d and forces odd e.
- 138–162. Shift the collision series to the assumed lower exponent o. Since p ≥ 2, a ratio-1/2 majorant gives 2fa/p^o.
- 163–184. For nonexceptional small nonsplit p, the ±1 congruence branch has an extra m in loss. Otherwise collisions require e ≥ ceilLogLifts + 1 so the geometric bound absorbs m.
- 185–202. Height k occurs below the next rank. Its contribution alone bounds low boxes below by k times the weight.
- 203–241. For j < m bound remaining heights by gap and use imported logarithmic size estimates. Low columns and boxes are at most weight and k times weight respectively, each plus x^60.
- 242–266. Split out height one and count erased boxes as a times the cardinality of aPlaces ∩ S. There is no credit for other removed places.
- 267–288. Bound the box count by fa + fM, use max with 1 and log p ≥ 1/2, then invoke the scale estimate for the logarithmic correction.
- 289–325. Compare the first positive part separately for unselected, removed and surviving rows. At e = 1 a removed row has surplus a/x₁ since p < x₁ and partner weight ≥ a/x₁. Two surviving rows cost a/p^e.
- 326–335. The lower bound on source boxes and upper bound on partner boxes control the second positive part with error x^60.
- 336–365. For the ramified zero exponent the two classes differ. They cannot both be a-places or both b-places. Bound the two minima and column term separately by a/(dm).
- 366–389. Exchange finite and infinite sums using summability. The half-weighted ramified correction costs at most 2fa/(pm). For other primes the correction vanishes.
- 390–402. Use γ ≤ 1/(p−1) ≤ 2/p and the weight estimate to charge at most a/(pm) per place for low columns.
- 403–441. Formulate the local gain comparison and divide by positive π valuation. Keep the surplus on the gain side, distinct from full credit γa on the prediction side.
- 442–470. Write both gain terms, singleton surplus, full credit, collision series and finite error as convergent sums for termwise comparison.
- 471–492. Outside the exponent set even the singleton vanishes. Below the cutoff combine the two x^60 errors. Above it p^e ≥ x₁ makes both gains zero and e ≠ 1, preventing an infinite error sum.
- 493–533. Set u = a/(pm). Bound the finite error by u using size assumptions and the valuation by 1 on nonnegative collision sums. Together with low columns this costs 2u per place.
- 534–560. Sum over places. Prediction costs another 2u and the logarithmic count u. Absorb 5u into the logarithmic allowance, obtaining gain/m less collisions plus removed-row surplus less the base loss divided by m.

## New/UpperBound/Divisibility/LocalDivisibility.lean | 1–528

- 1–59. Imports level colength, marking, the two valuation branches and size estimates. Valuation ≥ v means gauge ≤ p^(−v). Colength measures a determinant for combinations of each finite family.
- 60–89. The literature notes distinguish lift integrality from recovering gain on a modified source module at exceptional primes. The proof fixes p and an embedding.
- 90–112. Gauge exponents increase monotonically. Ultrametricity takes a maximum on sums and scaling multiplies the bound by the p-adic norm.
- 113–137. Dividing by p^β adds β to the gauge exponent r since |p|ₚ = p⁻¹. Any integer β ≤ −r suffices, including the floor of a negative net gain. No floor is taken here.
- 138–154. Away from N and for p coprime to normQ, use identity datum maps and base points in the chain estimate, then restrict.
- 155–182. When p also differs from d, standard data for πMBar and the unit norm of d cancel the scale ratio. Summing zero exponents preserves integrality.
- 183–217. Small nonsplit p avoids M and N. Use the unmarked single-stage estimate and JetExponent with S empty, then sum over m stages to get m·collisionSum + loss − gain in the gauge exponent.
- 218–243. Since positive collision exponents start at 1, j_p = ceil(2mfa/p) covers the full collision cost. Applying p^j_p to the source subtracts j_p from the gauge exponent.
- 244–284. Full marking kills collisions and excludes d. The removed-row surplus plus loss/m pays for marked transfer and low columns. Summing the remaining bounds gives 2 loss − gain on Y^m of integral forms.
- 285–325. Sum scaling exponents ≤ af, use at most f marked places and keep the ceiling error +1. The total per-dimension cost is at most (14fa + p/m)/p, absorbed by loss via size bounds.
- 326–356. Flatten m copies of the list and apply the product colength theorem with the same j_p throughout. This controls Y^m M + p^j_p M, with exponent ≤ loss·D_X.
- 357–370. Identify the finite small nonsplit set using the strict cutoff. Its complement consists of split primes or primes at least x₁.
- 371–400. Expand the glued chain once and decompose a member of the enlarged image into its two summands. Apply full marking and scalar correction respectively, then ultrametric addition using loss ≥ 0.
- 401–423. For each fixed p and embedding choose l,S before every twist, datum and ramified member, with p coprime to the twist norm. Colength here compares the whole integral module to S.
- 424–436. Outside small nonsplit primes and away from N, exclude d, use zero gain and zero loss and choose all integral forms with l = 0.
- 437–448. At small nonexceptional nonsplit p use all integral forms again. One loss absorbs m times collisions and one covers the stage error.
- 449–462. At exceptional primes choose a full mark independently of twists. The enlarged image has cost ≤ loss·D_X and the weaker budget 2 loss·D_X suffices.
- 463–481. At N pull upIntegralForms back along the subtype. Level colength costs ≤ mfb·D_X while the ramified valuation bound uses 2mfb. Gain vanishes since N ≥ x₁.
- 482–509. A single error function on naturals precedes all primes and embeddings. Every finite weighted sum is bounded. Local choices can depend on p and embedding and must work simultaneously for every admissible twist and datum.
- 510–528. Choose allowedLoss using imported nonnegativity and the finite sum estimate. Pull back by identity to intersect S with integral ramified forms at no extra determinant cost. Extract both memberships to reuse the uniform gauge bound.

## New/UpperBound/Divisibility/MarkedPrimes.lean | 1–560

- 1–50. JetExponent supplies the collision test and low-column estimates. Marking depends on the p-adic embedding, exceptional p and the strict cutoff.
- 51–76. Define induced primes by composed embeddings. A marked set selects induced primes disjoint from their conjugates. Fullness requires coverage of every a-place pair. Pull back the standard integral module.
- 77–102. Distinguish all inducing places from a-places among them. Group by fibers to sum scaling exponents as a times the number of marked a-places.
- 103–137. Extract inertness and odd order o₀. Compare the least r with m ≤ p^r to towerExp and l₀ using p ≥ 2, supplying a logarithmic size instance.
- 138–171. A two-adic product lemma moves the required power of two to the order o upstairs. Reduce (−p)^o = 1 modulo the tower power and use exclusion of p ≡ ±1 modulo m in both lifting cases.
- 172–193. Even o simplifies the inert residue norm to p^o. A self-conjugate prime would make the identity an odd power of an element of even order.
- 194–203. All level factors are primes ≥ x₁, so small nonsplit p avoids M and N.
- 204–224. Induced primes lie over p and multiplication acts by pullback. For inert p an odd partner exponent conjugates the induced prime.
- 225–249. Use a chosen linear order to select the smaller prime of each pair. Odd o₀ produces another a-place inducing the opposite prime, and distinctness ensures coverage.
- 250–265. Divide the places and use even and odd inert action criteria to characterize equal or conjugate primes by a common orbit.
- 266–309. Package the order, norm, conjugation and orbit properties. Exceptional arithmetic suffices here without a separate cutoff hypothesis.
- 310–342. Surjectivity from inducing places gives #Λ ≤ f. Inherit level exclusions and show odd powers exchange inducing and conjugate-inducing sets.
- 343–374. An orbit meeting an a-place cannot meet a b-place. A power equal to −1 modulo q₀ contradicts odd o₀. Thus both sides have weight a/x₁.
- 375–393. Multiplication by −p pairs the fibers over l and its conjugate, preserving liftWeight and hence any function thereof.
- 394–427. Group arbitrary weight-and-prime sums over Λ. Fiberwise equality implies the signed sum over all infinite places vanishes.
- 428–447. Inertness avoids q₁d so p is a uniformizer. Conjugate disjointness implies splitting at l, compatible with inertness of p in K.
- 448–468. Neither l nor its conjugate contains πMπN since p avoids MN. Supported compact elements thus lie in the principal level and hence levelX 0.
- 469–483. Maximal compact inclusion gives sphericity. Define the scaled Hecke endomorphism by restricting the level-preserving operator and multiplying by p^A_l. Integral-module preservation is proved separately.
- 484–505. For a full mark a surviving a-place induces the conjugate of a marked prime. Any collision would have odd exponent, making its partner marked, a contradiction.
- 506–526. State the per-stage price as #Λ times transferExponent plus r times all marked low columns. Its budget is loss/m plus a/x₁ per marked a-place.
- 527–548. Bound low columns placewise. For p ≤ m use scale separation. For p ≥ m, r = o₀ = 1 forces every inducing place to be an a-place, making the surplus available.
- 549–560. Sum those bounds, cancel the surplus terms and use #Λ ≤ f and the imported logarithmic estimate for the remainder.

## New/UpperBound/Divisibility/MarkOperator.lean | 1–416

- 1–46. HeckeEdges reduces the one-prime colength bound to matching a cycle. The literature notes motivate the scaling and exceptional elementary divisor allowance.
- 47–78. Take θ = 1/(m²f). Given cycle length N, 13 ≤ p < x₁, exponent between 1 and r and exponent times N ≥ m, use q ≥ 3^m to dominate a^4.
- 79–104. Bound log q by the exponent times N log x₁. Since the exponent ≤ r ≤ l₀, the power factor is bounded by √b and the logarithmic scale estimates supply the remaining large-degree inequality.
- 105–141. Bound each divisor-constant summand by 1/(mp) using p ≤ P, p^r ≥ m and r²m ≤ k. When N = 2ℓ this gives 3c ≤ 12aℓ/(mp).
- 142–179. At an a-place τ, iterate the o₀-th power of the place named by −p modulo its order. Injectivity follows from the order. Orbit membership among the two inducing fibers is exactly the a-place test o₀ dividing the exponent.
- 180–223. Conjugate the embedding on the opposite fiber so all letters induce l. Restrict to valuation rings and verify p is a nonunit from its norm.
- 224–249. Reduce modulo the ideal generated by p. Use the imported congruence on algebraic integers to relate the Galois action to the p^e power of the conjugate.
- 250–276. Odd e switches the two distinct primes, forcing exactly one conjugation. Check both orientations and extend the ring-map equality from integers by localization, recovering divisibility.
- 277–292. Identify the residue field cardinality with the prime norm. Even order collapses lcm(o,2) to o.
- 293–335. Construct a cycle with exponent o₀, an integral square root of p and parity determined by inducing l. Odd o₀ switches parity and o = o₀N gives the required residue size.
- 336–369. Start with a marked l and its inducing a-place. Order divisibility identifies the positive cycle length N and gives an injective enumeration of both a-fibers.
- 370–391. Instantiate the cycle and nonunit condition. The image of even letters equals the l-fiber among a-places, hence scaling exponent equals a times their count.
- 392–416. Use m dividing o, the order cardinality bound and p ≥ 13 to justify large degree. Even letters account for half the cycle. Invoke HeckeEdges for any j₀ and enlarge cost to (12A_l/(mp) + j₀/(m²f))D_X.

## New/UpperBound/Divisibility/SetupAtLevel.lean | 1–333

- 1–45. Import MarkedPrimes for induced places. At p = N define Σ_N as the image of conjugate induced places. All lie above N.
- 46–64. The split-level instance uses the split congruence to separate conjugates, degree-one and uniformizer facts, and orbit coverage up to conjugation.
- 65–88. Define diagonal and dual points, conjugated embedding and the resulting action. The diagonal scales the last coordinate at Σ_N ∩ piNPlaces only.
- 89–112. Factor the adelic weight embedding through the completion at the conjugate induced place. The resulting last diagonal entry is N precisely on the selected subset.
- 113–129. Unfold directDatum and split reduction. Nonvanishing requires integral entries and last column congruent to the final basis vector.
- 130–161. Conjugation multiplies the last column and divides the last row by the selected scalar. Unitarity exchanges the last column with the inverse’s last row at the conjugate place.
- 162–190. Where w divides π compare the four matrix blocks separately, retaining the corner congruence. Otherwise the scalar is 1 and the conjugate divides π.
- 191–215. Apply the criterion to a level element and its inverse. Both integral conditions and the reduction of the last column give mirabolic membership.
- 216–244. The converse needs support over N. Apply mirabolic membership and inversion to recover standard integrality and both orientations of the last-row congruence.
- 245–270. For each w choose the π-place in its pair. The scaling generator gives an integral scalar, unchanged by conjugation. The source difference decomposition supplies a ramified vector for the local representation.
- 271–286. Conjugated embeddings have level support. The supported converse thus sends every mirabolic element into levelX.
- 287–320. Factor a level element into its mirabolic component and a remainder trivial above N. The latter fixes the source and commutes with Up by disjoint support. Imported mirabolic invariance handles the former.
- 321–333. Define upIntegralForms by pulling back diagonal integral source forms through Up^(ϱ+1) on ambient forms. This condition depends on the embedding and is independent of twist.

## New/UpperBound/Divisibility/ValuationAtLevel.lean | 1–561

- 1–52. ChainDatumExpansion, SetupAtLevel and CharactersAtLevel supply the projected chain, local action and characters. The goal at N requires ramification and integrality after Up^(m/2).
- 53–85. For i ≤ 2m evaluate the unitary determinant using the inverse at the conjugate place. Each selected embedding contributes at most N^(2b) by the lift-weight estimate.
- 86–95. Character norm antitonicity reduces the determinant exponent to zero. Apply the imported weight formula and support identity to multiply the bounds.
- 96–125. Subtract the generator’s residue c in the degree-one field from βK. The resulting δ vanishes at all induced primes since embeddings agree on K. The conjugate times d has nonzero residue as N avoids d.
- 126–149. Projected translates belong to standardData for any integral δ. Projection either kills the translate or ensures integrality on both halves over N.
- 150–177. For directDatum choose δ and a modulus on Σ_N. The conjugate δ′ and N lie in that modulus. Introduce the Fourier denominator c from the norm of (N) raised to matrix dimension.
- 178–202. Model the final-column test by a residue function with values 0 or 1. Imported reduction expansion writes cΘ as an integral combination of shifted projections, standard for δ by the pole condition.
- 203–216. Apply the standard raises theorem and divide by nonzero c. The character scale ratio costs at most one. The remaining exponent 2f n_(j+1)n_j is at most fb by rank and size bounds.
- 217–230. Set up the determinant character for GL at Σ_N.
- 231–259. The finite Weil formula for T ↦ k⁻¹Tg supplies a character ratio. Lift equivariance then translates output by k and input by g⁻¹.
- 260–288. Put the Schrödinger operator into diagonal lattice bases and make the lift linear in its function. Equivariance computes it via an inverse input translation and forward output translation.
- 289–321. Define the Up commutation factor and prove LiftLaw. Unramified characters give integral equivariance. Conjugating last-row data by diagNInv produces the direct rule with the character ratio.
- 322–343. The two glued character factors select complementary subsets of Σ_N. Each embedding contributes once, giving N^(2fb) per pair.
- 344–371. State the projected double lift as a sum over residues with a last-column test, a row character, the output diagonal inverse and glued scalar.
- 372–400. Extract the two diagonal actions separately. Decompose the full diagonal by complementary supports, invoke the split gluing expansion and cancel the middle translations.
- 401–422. Choose one scalar for every datum sequence and ramified source at fixed character. Its product includes glued factors, primitive-vector counts and commutation factors.
- 423–442. Integer counts and commutation factors have norm ≤ 1, leaving (m/2)·2fb = mfb. Apply the imported iterated LiftLaw to the ramified vector to obtain m direct lifts after Up^(m/2).
- 443–468. The conjugated local level parts are mirabolic, so the two-sided action preserves the direct test function.
- 469–487. Move the diagonal pair into the function with common scalar, pass integral Weil actions through it and identify both matrix evaluations to establish commutation.
- 488–501. Equivariance transports the standard direct estimate to the consecutive diagonal base points, still costing fb per lift.
- 502–525. At N assume φ ramified and its underlying form in upIntegralForms. This supplies a new source ψ integral at the first diagonal point.
- 526–541. On supported translates the vacuum projection fixes the original data. Apply the common-scalar identity termwise and sum before restricting, identifying the paired length with m.
- 542–561. Use the original weak datum, commuting direct operators and twist coprimality to charge mfb along the chain. The final diagonal cancels the restriction normalization. The scalar contributes another mfb for gauge ≤ N^(2mfb).

## New/UpperBound/Divisibility/ValuationAtNonSplitPrimes.lean | 1–1029

- 1–54. ChainValuation and CharactersAtLevel supply gauges and local character facts. The route is to transfer source Hecke factors into lift data and estimate neighbors uniformly.
- 55–75. Define liftLoss as r times marked low columns minus the erased divisibility bound. With empty erasure and level-one standard data use imported predicted divisibility directly at any nonsplit p.
- 76–108. Define marked indices, signed neighbor exponents, nonnegative charges and the diagonal with p on J. Exponents and charges have different roles.
- 109–136. Column injectivity limits marked entries to r per low column. At height one the marked entries and unmarked complement together count the entire long row.
- 137–174. Inert partner exponents are odd. The two places use the same marked indices, so an unmarked index is charged on the inducing height-one row and a marked index at its conjugate. Check both possible orientations.
- 175–206. Factor every local double-coset element through a chosen diagonal and compact factors. The selected index set has the given degree ≤ r because p is a uniformizer.
- 207–236. Read the diagonal in each completion on the marked, conjugate and outside sets. The weight embedding uses the conjugate induced place, hence the sign in p^(−neighborExponent).
- 237–250. Apply the signed weight balance to the size of J times the final determinant weight. The total determinant exponent cancels.
- 251–291. At inducing places exponents plus charges count long rows and at most r per low column. At conjugate places the negative exponent cancels the charge. Sum and identify the long-row contribution with ΣA_l.
- 292–325. Reduce the neighbor gauge estimate for level-one standard data to the Schur jet inequality by stripping the two integral factors.
- 326–342. Invoke the charged jet estimate using the partner coverage condition. Combine its total charge with the tableau exponent bound for the same row filling.
- 343–360. The norm of p^(−e) is p^e. Convert diagonal weights to powers, cancel determinant contributions, and add jet exponents to get ΣA_l + liftLoss.
- 361–383. Coprimality with normQ and avoidance of MN exclude the twist modulus, both principal factors and N at each marked prime.
- 384–413. The tame character is trivial on the split pair. Rank twists are unramified, and supported weak translates are fixed by the local vacuum projection by admissibility.
- 414–454. The uniformizer idele has norm of p on its inducing fiber and 1 elsewhere. Evaluate base change at a/star a and use equality of lift-weight sums across conjugate fibers to get norm 1.
- 455–463. Write the prime norm as (p^h)² with 2h ≤ f from even order and the group cardinality.
- 464–493. Build a polynomial R over embValRing with constant 1 from the uniformizer character value and q, z. It is independent of supported x and spherical input.
- 494–524. Supply rank difference, unramified characters, projected vacuum and equivariance to the imported Hecke transfer. Even ranks reduce the Frobenius ratio to z^(t+1), giving the polynomial identity and output sphericity.
- 525–535. Expand the scaled polynomial in U, retaining the signs and q to the binomial coefficient.
- 536–565. State the triangular transfer for index i ≤ n_e with integral coefficients chosen before x and φ. The input operator is multiplied by z^((t+1)i) q^choose(i,2).
- 566–592. Compare coefficients after multiplying by the formal inverse of R. Its constant term 1 allows inversion without new denominators.
- 593–602. Only i′ ≤ i survive by the power-series shift. Multiplying by the outer sign cancels the input sign.
- 603–622. Use i + 2 choose(i,2) = i² to write the exponent as hi(t+i). Conditions 2h ≤ f and i ≤ r ≤ t imply divisibility into p^(frt).
- 623–667. Choose a natural complementary factor for each index. Bounds r ≤ t and r ≤ k ≤ n_e allow uniform transfer with p^(frt), still integral and independent of x.
- 668–694. For any e formulate spherical preservation and a combination for T_r through the first e lifts at total exponent efrt.
- 695–724. Start with the singleton coefficient at r. At the next lift convolve over i′ ≤ i ≤ r, swap the triangular sums and add one exponent frt.
- 725–733. Since jt ≤ n_m for j ≤ m, jfrt is at most transferExponent = rf(n_m+r).
- 734–757. Projection makes the maximal compact action a determinant character. Unramifiedness makes that character trivial, giving target sphericity.
- 758–798. Rescale transfer through j+1 lifts by the integer power transferExponent − (j+1)frt. The equality is general but integrality of coefficients is only asserted for j < m.
- 799–827. Define the target representation. Split the Weil action into source and target parts. On spherical data, compact target action and the intertwining source action commute with Hecke.
- 828–836. Equivariance of the lift in the target variable passes a Hecke operator on the datum to one on the output form.
- 837–867. Expand a Hecke operator over cosets. Join each term to the tuple by a single local component and use closure of raises under sums.
- 868–913. State the induction for a duplicate-free list L of marked primes. One map t per stage works across all supported x. The gauge invariant allows arbitrary bounded neighbors off L and identity on L.
- 914–935. Empty list uses standard data and the neighbor estimate. For the head compose a transfer sum scaled by s = p^A_l/p^transferExponent with the tail map. Commutation gives spherical tail data.
- 936–952. Check commutation and lift identity by moving each Hecke action to the lifted form and applying transfer to the scaled tail product, spherical because the source level contains the local compact.
- 953–974. The fresh head slot is identity, so inserting any coset representative satisfies the tail hypothesis. Integral coefficients and |s|ₚ contribute transferExponent − A_l in the exponent. Close under sums.
- 975–1009. Use the full attached list and trivial tuple. Scaling exponents cancel, leaving #Λ times transferExponent plus liftLoss per stage. Choose one map for each stage.
- 1010–1029. Induction identifies changed chains on v with original chains on Y^j v. Sum over support, use commutation to apply the weak chain bound, and restrict since p differs from N.
