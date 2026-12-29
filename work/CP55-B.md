## New/Spanning/Frames/Lengths.lean | 1–639

- 1–37. The folder plan traces density bounds for two frames back through shell and mass estimates to pointwise gains.
- 38–71. Quadric Plancherel leaves free coordinates off two blocks. Depth weights separate the frames before the frequency, head and depth gains.
- 72–107. Floors identify the two members of a hyperbolic pair. Levels place them on opposite sides of the middle. R and U impose different triangular conditions.
- 108–140. Size indices add under multiplication. Sums of ≤r+1 terms cost one. Both Gram matrices J and J⁻¹ have size one.
- 141–171. Opposite indices swap twice in w_q⁻¹w_p. Below min(j,ϱ) the factors are p/q and star(q/p), elsewhere one. Inversion exchanges the heads.
- 172–203. Count k+1+2(ϱ−a−1) higher indices. Orthogonality zeros earlier dual coordinates. Congruence fixes all levels ≥l.
- 204–236. For l≤ϱ only earlier e_b can change, so equivalent lifts agree at every dual index. Check reflexivity, symmetry and transitivity.
- 237–264. Orthogonality transfers across lifts. Scalar action respects both conditions and partial triangular action preserves orthogonality for l≤j.
- 265–294. In rows of level ≥l the earlier columns vanish for R^(j) when l≤min(j,ϱ). U below l acts trivially on orthogonal classes.
- 295–320. For l≤ϱ an orthogonal opposite argument kills contributions from changed lift coordinates on either side of J.
- 321–341. Correct congruence from a+1 to a by subtracting the e_a coordinate discrepancy times any lift of e_a.
- 342–368. Pairing the corrected vector with a lifted dual extracts the discrepancy as the difference of pairings. The dual coordinate one fixes the sign.
- 369–398. Length tests g⁻¹y entrywise. Induced length allows a congruent lift. Balance asks separately for such a short lift and a short normalized dual.
- 399–428. Gauge comparison sends each short orthogonal vector one way to a lift with controlled difference divided by r. A short dual also needs this agreement. Heads bound inverse prefix products.
- 429–459. Star preserves the head condition. Multiply by one for monotonicity, remove signs by parity and compare ϱ+1 with the permitted sum size.
- 460–490. Scalar and matrix differences cost one. Dot products need the left bound only on the right support and cost i+j+1.
- 491–523. Apply the dot product estimate by rows or columns. Scalar multiplication adds indices, vector subtraction costs one and single basis vectors qualify at every size.
- 524–552. Pulling gv back by g cancels. Gram multiplication and contraction yield i+j+3. Recover v′ of size i+2 using the size-one modulus.
- 553–582. Self-adjoint r lets the divided pairing difference split into two terms of size i+j+5. Subtraction costs one. First-row expansion gives 8j for size-seven determinants.
- 583–604. A last row of size nine allows 9(j+1) by expanding against size-seven minors. When j=0 use the entry directly to avoid a sum loss.
- 605–639. From JX=YᴴJ bound column b using just rows of Y meeting column b of J. The inverse Gram and two products yield i+4, also for unitary inversion.

## New/Spanning/Frames/Levels.lean | 1–849

- 1–38. A floor selects a quadric point and Heisenberg coordinates. The overview separates right invariance from the conditional Weyl integral identity.
- 39–74. PlaceData extends the hyperbolic basis with top floor and H measures and a unit level M.
- 75–107. Require s-finiteness, the top orbit law and a nonzero right H-invariant measure with translated UK mass ≤1. M is self-adjoint, close pairs open around zero with compact closure.
- 108–144. Extract support and map laws and H translation and mass bounds. The box K is compact and the positions measurable.
- 145–178. Below ϱ take inverse Weyl law convolved with Heisenberg measure, then the supplied top, H and identity masses. Partial group convolution adds left Heisenberg factors. Nearness means R^(j)g meets K.
- 179–207. Reserve two blocks of rank 2m+2. Shortness reads one vector twice. Stability requires orthogonality and allows changing the second lift.
- 208–240. Stable dual coordinates at x,xy define depth by reciprocal volume. Use truncated free rank minus 3n+1+m for the weight exponent. Common vectors also satisfy row constraints.
- 241–275. A measurable common bound controls reciprocal product volume and admissible scalar volume with an integrated power bound. Floor modulus uses the higher dimension plus one half.
- 276–311. Enumerate the pair then all higher indices without repetitions. Restricting J gives the hyperbolic plane plus the higher Gram.
- 312–341. Extension by zero has a left inverse and pushes volume onto the floor. Uniqueness of disintegration identifies the null quadric at parameter zero.
- 342–373. Weyl sends e_a to t e*_a. Compute the scaled higher pairing and cancel star t to evaluate the first flat chart coordinate.
- 374–400. Expand the inclusion on the two coordinates and higher vector to match the Heisenberg action. The top orbit map is supplied separately.
- 401–432. Compare the Weyl density integral with the unweighted chart integral. For almost every t a unit, inversion changes u to −u and β to c−β without changing measure.
- 433–469. Scaling by t on d higher coordinates cancels the modulus power. Floor isometries preserve volume and the form, so uniqueness preserves the orbit law after their action.
- 470–498. Both big cell factors lie almost surely in the floor group. Check the remaining cases and allow changes of integrand off this group.
- 499–527. Peel off the lowest floor even past the terminal index. Below ϱ its Weyl law commutes past higher factors by their support.
- 528–561. Compare monomial matrices after rescaling the new Weyl parameter by p_j/q_j. Start induction for translation of the quotient measure by isolating this law.
- 562–589. Rescale c in the weighted integral. One Jacobian exponent joins the higher dimension to give k+2(ϱ−j). Apply the matrix identity almost everywhere.
- 590–613. For S containing G^(l), split a right R^(l)∩S shift as γν. Move ν left by conjugation into R^(l+1)∩S where the test is invariant.
- 614–635. Factor the test on G^(l) through the orbit and apply invariance under γ⁻¹. At n use H invariance and above n use triviality.
- 636–663. Partial convolution stays on G^(l). For l+i=ϱ+2 induct on i, separating the last θ_l from the higher measure convolved with η_l.
- 664–694. Commute the higher group factor past η_l and absorb it by induction, then absorb the floor unipotent by η_l. The average now satisfies the single-floor translation lemma.
- 695–724. At zero get right invariance on G. Commute each θ_j past the earlier Heisenberg convolution to separate ascending η and descending θ factors.
- 725–754. Floor measures are nonzero by the quadric pushforward, H hypothesis or identity atom. Lower η cannot vanish since it occurs in θ, and later η are identity atoms.
- 755–780. Multiply total masses to show every partial measure nonzero. For the left translation lemma additionally assume Haar and a factorization ρ∗ν with ρ supported and right invariant on S.
- 781–809. Average a positive Haar-integrable function against ρ. Its S-invariant average is nonzero and finite almost everywhere for each complementary measure. Dividing by it recovers the invariant test integral.
- 810–849. Commutation and Haar left invariance give the same factorization with translated ν. Split at j≤ϱ+2 and use higher-floor support and right invariance to remove inverse Weyl on G^(j)-invariant tests.

## New/Spanning/Frames/TwoGauges.lean | 1–435

- 1–40. The comparison runs downward through quotient lifts with matched duals. The determinant argument later supplies control of dual columns over a head.
- 41–73. Two size-one representatives yield a relative element X of size seven. Partial triangular corrections preserve leading minors through order l.
- 74–102. Except possibly the last, rows of the minor are rows of X. Use size nine on the last and handle order zero separately. Descent requires self-adjoint r of size one.
- 103–135. Pair with a short lift to bound α=ω(e*_a). Subtract αζ, compare on Y^(a+1) and use the pairing difference to bound the remaining e_a error μ divided by r.
- 136–154. Restore αζ′ and subtract μf′. Combining the quotient, dual and correction errors costs 4c+12 beyond t.
- 155–177. Iterate for j≤ϱ using both induced bounds and the matched dual at each earlier index, giving t+(4c+12)j.
- 178–204. At floor zero lifts coincide. Testing g times basis vectors bounds (x⁻¹−1)/r. Its form adjoint gives (x−1)/r at a cost of four.
- 205–235. For sg and ηw_p⁻¹g in K, select earlier dual rows and row i against the initial columns of sw_pη⁻¹. The initial η⁻¹ block has determinant one.
- 236–267. Entries outside the chosen initial rows of η⁻¹ vanish in these columns. Factor the block as LC. Dual row identities make L lower triangular.
- 268–291. Its final diagonal entry is p_a times the requested dual entry. Bound the determinant by 8ϱ and all prefix products by 9n via leading minors.
- 292–313. A head supplies a size-one inverse prefix, allowing cancellation in the determinant bound and giving size 8ϱ+1 for s e*_a.
- 314–338. Take successive prefix quotients in both orders. The head entries, their inverses and the dual columns then all have size 10n.
- 339–369. Inverse Weyl entries are controlled by the two bounds and star. To estimate s⁻¹ from its dual columns also require s in the lower unipotent group.
- 370–398. Compare 1 to s⁻¹ with modulus one. Trivial action on Y^(j) starts descent. Standard duals work with cost d+1, giving (4(d+1)+12)j+5 for s⁻¹.
- 399–435. With the extra unipotent condition, write g=s⁻¹(sg). Use d=10n and j≤ϱ to reach 60n² for g and 99n² for w_p⁻¹g.

## New/Spanning/Frames/Correlations.lean | 1–566

- 1–37. Introduce floor averages of kernels, their depth-weighted moments and the quantitative gauge assumptions needed for near points.
- 38–76. Floor mass restricts σg by next-floor nearness. Correlation integrates k(xg,xy). The character law acts on the average from l+1 with the conjugated second root sum minus the first.
- 77–109. Require centralization of G^(j), uniform absolute bounds per floor and first-point nearness on nonvanishing. Define the restricted inverse weight, pivot L¹ norm and recursive weighted squares ending at n.
- 110–143. Integrate the recursion over lower floors. A gauge requires compact sizes, finite Λ≥2, m≤9n, kernel bound ≥1 and size-one control of M, basis, trace ratio and box.
- 144–174. Close pairs bound the first vector and divided difference. Scaling arbitrary pairs needs M⁻¹ small. Require modulus and volume estimates, two blocks, block disintegration and common bounds for every row system.
- 175–210. Near witnesses feed the leading minor estimate. Close positions must already be positions and have (z−1)/M of size one.
- 211–237. Nearness survives partial triangular translation and descends to lower indices. This removes a left G^(j) factor when inferring nearness at j.
- 238–274. Near sets are closed subgroup times compact box, hence measurable. To multiply floor bounds start with H mass ≤1 or the identity atom.
- 275–301. Almost sure higher-floor support forces the remaining mass to vanish off next-floor nearness. Restrict there and apply induction to obtain V^(n−l).
- 302–331. Read the divided Heisenberg vector and the corrected scalar β−τ⟨ω,ω⟩ from the dual column modulo earlier frame coordinates.
- 332–368. A lower unipotent prefix changes only earlier coordinates since n e*_a remains orthogonal below a. The same divided bounds therefore apply.
- 369–397. Compact sizes yield measurable vector sets. At a near point use ξ⁻¹e_a and ξ⁻¹e*_a as lift and dual, read as columns of a size-five inverse.
- 398–426. Cut the frame column of g(ξσg)⁻¹ to rows of floor ≥b for the orbit bound i+6. Intersect measurable positions with the compact matrix condition pulled back.
- 427–454. Integration gives joint strong measurability. Raising the kernel index weakens the centralization requirement since floor groups decrease.
- 455–483. The uniform norm integral bounds give absolute convergence. Pull back along multiplication to get integrability of the next average on one floor.
- 484–514. Split quotient convolution and use Fubini to express the current correlation as the absolutely convergent single-floor integral of its successor.
- 515–544. The triangle inequality yields the pivot bound. For simultaneous left R^(l)∩G^(j) translation with j≤l, terminal character phases cancel by centralization.
- 545–566. Descend by applying single-floor right translation to nonnegative tests of the successor average. Equal distributions give equal complex integrals.

## New/Spanning/Frames/RealPlaceGauge.lean | 1–1337

- 1–37. At ℂ over a real place the goal is to normalize unipotent convolution, compare full Haar measure through Gram fibres and find common directions.
- 38–76. The conventions use squared complex modulus, kernel constant π² and an imaginary-axis measure. Depth will involve an area correction.
- 77–106. Define the Gaussian on higher entries and one imaginary coordinate of each dual column. A Heisenberg element changes its own dual column by the stated vector and scalar, fixing earlier ones.
- 107–137. The self-pairing is real, leaving Im β in the frame coordinate. Earlier dual zeros let a lower unipotent prefix preserve these free entries.
- 138–161. Isolate the last Gaussian summand and factor the exponential. The complex Heisenberg law is Lebesgue measure in v and the real coordinate of β.
- 162–190. Integrate the last standard Gaussian against this law. Almost sure support of the prefix permits factorization and induction gives mass one.
- 191–229. Using y⁻¹=JyᴴJ, exchange columns for free rows up to signs and conjugation. The inverse Gaussian thus integrates to one under Bessel Haar.
- 230–266. Insert that Gaussian into the test integral and swap integrations. U support permits Haar substitution y↦xy. Two-sided invariance of ascending convolution removes the Gaussian, identifying both measures.
- 267–304. Assume ρ=b^(6n+2)≥8r, b≥2, k=s+3n+6≥n⁷, s>10⁹n³ and ϱ≥10⁸.
- 305–338. Close pairs have sum of squared Euclidean norms below one. Push compact Haar into H and convolve after the top cell law. Use level one, m=0, operator box radius ρ and all positions.
- 339–367. Verify the top law and support. Compact probability controls translated H mass. Coordinate bounds give compact closure of close pairs. Choose a Haar multiplier by right invariance.
- 368–393. Insert a frame vector into a Gram fibre bound via half the inverse floor measure. Its column pushforward is the quadric law and it fixes earlier floors almost surely.
- 394–428. Floor unipotents fix lower vectors and e_a by triangularity. Begin the inverse partial measure comparison with the empty tuple.
- 429–454. Invert the convolution to insert e_a then e*_a. The dual insertion uses Heisenberg support and a null diagonal, costing a second factor 1/2.
- 455–490. Append z and enumerate the definite complement. Convolving with embedded H and canceling the 2^(2ϱ+1) factors bounds the inverse measure by volU(r)/volU(k) times Haar.
- 491–515. Inversion preserves Haar. Evaluate the comparison on the compact operator ball of radius two and cancel its positive finite volume to bound haarRatio.
- 516–549. Separate ascending Heisenberg convolution to unfold U times the quotient measure. For left U-invariant tests the orbit law gives the quotient integral scaled by haarRatio.
- 550–582. Nonzero partial measure excludes a zero ratio. The bound implies finiteness and yields the reciprocal volume inequality. Install the Haar instance.
- 583–615. Compute complex polydisc volume. Choose d eigenvectors of CᴴC at eigenvalue zero when rank C+d fits the column count, hence d unitary columns killed by C.
- 616–647. Rotate by Qᴴ, split coordinates and take squared norm on a nonempty subset. The radial density is sphereDensity/2. Each rotated entry costs at most the dimension factor.
- 648–676. With s+1 selected coordinates the positive radial density cancels (36/r)^s. Bound the factorial ratio by an exponential and integrate to get 4·3^144 times the positive part of R.
- 677–709. For exactly s+1+3n columns, rank ≤3n and L≥max(4,column count), select s+1 kernel columns O. Push to the squared projection norm and remaining coordinates.
- 710–741. The transformed box fits radial cutoff L(L·L^j)² and a polydisc in 3n coordinates. Absorb its volume and radial constants into (L²)^(99n(j+1)).
- 742–766. Enlarge the domain, push forward and separate the radial integral from complement volume to conclude the kernel estimate. Rank positivity gives ρ≥4.
- 767–799. On vectors carried to the J-fixed subspace, the embedded Gram identity gives exact Euclidean length preservation. Bound product differences by one using the two close pair inequalities.
- 800–828. For O killed by the prescribed rows and fixed after both transports, put r=⟨Oᴴu,Oᴴu⟩≠0. The vector O((t/r)Oᴴu) pairs with u to t.
- 829–864. For |t|≤√|r|/2 the squared length is ≤1/4 at each point. Thus the product image contains a closed disc and inverse area is ≤36/|r|.
- 865–896. The reciprocal-radius disc also gives area ≤36/t for radius 2/√t. Equal pair coordinates and zero z imply J-fixity. Two rank-two blocks leave s+1+3n free indices.
- 897–926. The free count is ≤ρ. Select n rows of 1−J to impose fixedness after each of two transports along with at most n original rows.
- 927–959. Stack all three systems for rank ≤3n. The kernel satisfies both fixedness conditions and the original equations. Seek d orthonormal solutions when d+3n fits.
- 960–986. Reindex selected kernel columns by Fin d. Unitarity gives OᴴO=1 and testing on arbitrary coefficient vectors gives both matrix identities.
- 987–1018. For L≥ρ apply the integrated projection estimate to the stacked constraints. The free rank gives volumeExponent=s.
- 1019–1050. Take φ=(q/36)⁻¹ in extended nonnegative numbers with q=‖Oᴴu‖². At zero it is infinite. Otherwise the disc bounds inverse area and a boundary witness bounds admissible scalars.
- 1051–1084. Dividing two size-i vectors by L^(i+2) makes the squared length sum ≤2r/L⁴<1 using L≥ρ≥8r.
- 1085–1120. Build the gauge from closed discs of radius L^j with loss L². Use the involutory Gram, operator box, scaling lemma and common bound for arbitrary points.
- 1121–1152. The rank-two block disintegration costs at most 4π²L^(2j), absorbed by (L²)^(2(j+1)). Check the sum, lower loss, basis and trace bounds.
- 1153–1184. Verify entry differences on close pairs, squared modulus and disc volume. Set L=ρ to convert near-point leading minor bounds into norms ≤ρ^(9n).
- 1185–1214. Define Euclidean pullback length, its infimum over lifts and realDepth over normalized duals using two induced lengths. Record homogeneity of length and nonnegativity.
- 1215–1239. Reflexivity and a standard dual give nonempty domains. Use bounded-below infima and square roots to replace strict length bounds by witnesses.
- 1240–1269. Choose each lift with the remaining strict allowance. Congruence retains the normalized dual coordinate. Reverse the choices for the converse and unpack stable products.
- 1270–1291. Scale the two lifts by c or c⁻¹ for c≠0. Zero has zero witnesses, giving exactly the set |c|²·realDepth<1.
- 1292–1309. Handle zero realDepth separately. For positive d the open disc has area π/d, giving depth=ofReal(d/π).
- 1310–1337. Euclidean length ≤L^i implies the gauge bound. Summing coordinate squares gives the converse with factor √r.

## New/Spanning/Frames/Shells.lean | 1–283

- 1–39. The aim is to integrate the pointwise gains from Gains with height growth on bounded shells and depth gain on remote ones.
- 40–75. Normalize by floor moduli, kernel power and pairing norm squared. A shell requires finite height H≥1, ≤2H^(9n) covering gauges of loss ≤ΛH² and conditional depth. The cover implies membership in positions.
- 76–112. Height cancels against its inverse. Assuming Haar, cut W, j≤ϱ and only q a head, use the pointwise square gain and imported one-frame estimate on each intersection.
- 113–136. Sum over the finite cover by subadditivity. Absorb cardinality and per-piece losses into Λ^(2·10⁶n³)H^(10⁵n²).
- 137–166. With both heads and floor mass V≥1, H>Λ^(2400n²) gives τ<1 for τ^(800n²)=H⁻¹. Square the depth threshold to verify it and apply the majorant gain Vτ^volumeExponent.
- 167–192. For f dominated by the majorant and gain parameter e≤1, seek g≤e whose 9·10⁷n⁴ powers absorb H^(1+10⁵n²) up to a scale loss.
- 193–214. Reserve r powers of e when volumeExponent≥9·10⁷n⁴+r. Cancel one H to gain H⁻¹ at total loss Λ^(3·10⁸n⁴). For H≤Λ^(2400n²) take g=e.
- 215–234. Beyond the threshold take g=min(e,τ). The reserved height cost is bounded by (H⁻¹H)^(112500n²). Use whichever of the direct and majorant estimates realizes the minimum.
- 235–255. For a dyadic cover of the support require the extra gain on positions only when e<1. Bound the sum of inverse heights by two.
- 256–283. For e≥1 use floor mass alone on the majorant. Apply the shell estimate with min(1,e), sum by subadditivity and absorb two to reach Λ^(4·10⁸n⁴).

## New/Spanning/Frames/RealShells.lean | 1–744

- 1–36. Integrate the cut Bessel majorant at the complex place and convert a pointwise gain into a floor form bound. The cut pair carries the full function and decay index.
- 37–69. The numerical size assumptions determine s. Head weights truncate large prefix products and penalize small ones. Damping retains six extra powers for arguments below one.
- 70–101. IsCutBessel adds scalar commutant to the cut pair and real sizes. Position balls test entries of x−1. Operator norm and unbounded powers give a least qualifying dyadic index.
- 102–134. For T≥1 and 2T^(99n)≤2^i, ball membership would qualify the preceding shell, with i=0 impossible. Define formConst using the squared Haar and dimension factor and verify cut support.
- 135–169. Read heads as inverse prefix bounds. A nonzero orbital integral forces every leading minor ≤ρ^(9n). Rank hypotheses give 10¹⁰n⁴≤s and the volume exponent is s.
- 170–202. Enlarging L by a maximum costs a factor max(1,x)^K. A prefix inside cutoff R contributes exactly this factor with x its inverse modulus.
- 203–225. Starting at ρ take successive maxima with both inverse prefixes. The same L works for every R bounding the forward products, with L^K controlled by ρ^K times both weights.
- 226–254. Unfold two U-invariant squares. The cut norm bound and the scalar commutant inner product estimate give pairingNormSq≤haarRatio²·card I for nonempty I.
- 255–285. A prefix above ρ^(9n) contradicts nearness at an active point. The zero gain with positive volume exponent forces the majorant to vanish even with infinite mass allowance.
- 286–317. For weights bounded by one vanishing passes to floorForm. Outside the T ball with T≥L^(11n), seek a post-head index of realDepth≥T² for each active point.
- 318–346. If all are shallow, T⁻¹ belongs to every required stable disc. Use the two cut box witnesses, unit level and enlarged gauge to bound x−1 by size 99n, contradicting exclusion.
- 347–369. For T⁻¹≤τ/2 and an active point, divide realDepth by π≤4 to get depth ≥τ⁻². The index can depend on the point.
- 370–398. At L=ρ use the one-floor estimate and scalar volume. Round ρ^(2574n)(ρ²⁴)^(k−5) up to V=(πρ²⁴)^k ρ^(9999n), which is ≥1.
- 399–428. For 0<τ≤1, L≥2 and n≠0 the height inequality implies 2(L^(11n+1)/τ)^(99n)≤H by comparing exponents. Begin the real shell proof.
- 429–451. One gauge of scale L·2^i covers the shell with loss L²·2^(2i). Passing the depth condition to real numbers forces the parameter τ positive.
- 452–482. At T=L^(11n+1)/τ minimality excludes ball membership. Both depth criteria hold. State the normalized integral estimate requiring a square gain only for t>1.
- 483–512. Write s=10⁸n⁴+r and sum shells with gain t⁻¹. Normalize using M=1, kernel bound π², k−5 free coordinates and the pairing estimate.
- 513–533. Cancel the nonzero finite Haar multiplier and dimension factors. Absorb ρ^(9999n) into L powers and collect π into scaledVolumeRatio, leaving L^(10⁹n⁴).
- 534–571. Restrict the majorant outside the ball at tL^(11n) with a measurable indicator. There depth gives the square bound with V/t^s. Remove the dimension factor using card I≥1.
- 572–591. Choose a gauge admitting both arbitrary lists. At t=1 the extra gain premise is vacuous. A finite bound after multiplication by a nonzero factor gives absolute convergence of the majorant.
- 592–627. Put K=k−n⁷ and t=max(1,ρ²⁴r) for r>0. The ranks allow replacing the L exponent by n⁶ and keeping K+6 denominator powers. Bound ρ²⁴/t and t⁻¹ separately.
- 628–652. Convert remaining ρ powers to b^(2000n⁹) and retain dampedPower K r⁻¹. For ρ²⁴r≥1 and s≤m≤k compare (π²/r²)^m to the square of the rescaled mass.
- 653–684. The local premise is for every gauge admitting p and every position. For a unit y and bounded weight seek the dimension-weighted normalized form bound with both head weights at R=b^(60n²).
- 685–705. R dominates the support threshold, so a larger prefix gives zero. Otherwise choose L with both heads and pay L^(n⁶) from their weights. Majorize the integrand.
- 706–744. For t>1 translate the local kernel/modulus gain using m=k−5. Integrate and apply the damping comparison, retaining scaledVolumeRatio, b^(2000n⁹) and both weights.

## New/Spanning/Frames/RealBandLimits.lean | 1–758

- 1–35. The file assembles the forms for the sieve. The top is built from a continuous normalized cell integral, the bottom uses a comparison with the uncut coefficient.
- 36–74. The character is exp(c−c̄). Cell integral Ξ evaluates the normalized orbital tensor at the top chart with parameter p_ϱ. FillingData uses the resulting bounds.
- 75–113. Enlarge the head gauge from L to L+1 for a neighborhood of p by finitely many prefix conditions. The boost is continuous at units. Uniform compact support of size 60n² gives coordinatewise continuity.
- 114–145. Embedded H acts unitarily. For σ on the top floor realizing the common last entry, normalization vanishes at modulus ≤1. Above one use the compact double coset decomposition.
- 146–172. Translate both variables by the first compact factor and cancel the remaining unitary actions. Above floor ϱ compact averaging leaves two inner products with reversed second ordering.
- 173–203. For measurable |φ|≤1 descend the Ξ inner product after updating both last entries by unitOrOne c. Use the inverse chart density, H support and finite majorant integral in the general descent lemma.
- 204–227. Almost every c is a unit. Below or at norm one the density and normalization vanish. Otherwise combine the measures into groupMeasure and substitute (y,yx) in the double integral.
- 228–249. The two normalizers give formConst times head density, cell density and haarRatio². Compute the positive-part density explicitly and match the remaining integrals.
- 250–278. Specialize descent to wave(ξc) for any complex ξ. Define the quotient matrix coefficient by right translation and set up its absolute integral estimate.
- 279–307. U-invariance of the second squared norm gives right translation invariance in law. Apply Cauchy–Schwarz. Differences of same-type Bessel functions retain boundedness and both transformation laws.
- 308–346. With ε=b^(−r³f), justify integrability of both diagonal coefficients and expand the difference using F−W in each slot. Each mixed integral costs ε·card I uniformly in x.
- 347–372. At floor zero the common translated character cancels in c(y)=⟨F(y),F(yx)⟩. Test the pushed measures to compare the floor and quotient laws.
- 373–391. Integrate the identity against those laws. Trivial Weyl factors make the correlations conjugate, giving formIntegrandL1Norm=haarRatio² times the squared cut coefficient modulus for weight one.
- 392–417. Use extended nonnegative Minkowski at exponent two. Record ρ≤b^(7n) and r=s+5n+5.
- 418–449. At scale b^(6r)ρ^(11n), turn entry bounds into an operator bound using r²+1≤ρ². The rank lower bound absorbs the remaining powers into b^(700nr).
- 450–470. With f≥4000n, 2r³f dominates 2+6300nr³+99r² by at least 24. Thus the squared cut error times the stated ball factor is ≤b⁻²⁴.
- 471–498. Assume deg>0, the full coefficient integral bound, ball estimates for all T≥1 and sufficient f. Restrict the full coefficient to the position ball, with L² bound α=card I/√deg.
- 499–526. Embed into the operator ball and integrate the uniform error to get squared cost ≤(b⁻¹²α)². Minkowski gives (1+b⁻¹²)²·(card I)²/deg.
- 527–556. Use deg·scaledVolumeRatio≤b^(4r²) and s≥10¹⁰n⁴ to compare the total remote exponent plus twelve with 6rs. This leaves b⁻¹²/deg.
- 557–579. For b≥2 combine (1+b⁻¹²)²+b⁻¹²≤1+b⁻¹⁰. For nonempty I the Haar comparison bounds |formConst|λ(λ·card I)² by one with λ=haarRatio.
- 580–615. For the normalized bottom form split at b^(6r)ρ^(11n). In the ball one Haar factor comes from measure conversion and two from the coefficient square. Apply the coefficient and normalization bounds.
- 616–641. Both empty heads qualify and density equals one. Control the complement by the remote majorant estimate and combine to get (1+b⁻¹⁰)/deg for arbitrary lists.
- 642–670. Apply the conditional form estimate using the character gain at i≤ϱ for unit ν, or the unequal-head gain at i+1≤ϱ with ν=p_i⁻¹−q_i⁻¹ a unit.
- 671–686. Below ϱ update both entries at i to unitOrOne c. The general descent theorem with absolute convergence integrates the wave-weighted successor into the current weighted form.
- 687–714. Under the full coefficient, scaled degree, volume and f hypotheses define J by normalized unit-weight forms through ϱ and the Ξ Gram form above. FillingData passes these inputs at lines 401–409.
- 715–739. Supply the top orbital identity for matching last entries. Split descent between the ordinary and top cases. At zero frequency the wave weight is one.
- 740–758. Use card I≥1 to drop the dimension factor in both decay bounds. The Gram construction gives positivity and joint continuity. Insert the bottom estimate to finish HasLocalBounds.
