## New/Spanning/Frames/Lengths.lean | 1–639

- 1–32. The folder plan starts with a single filtration for scalars and frames. The intended local density arguments sum over shells and call gains proved later.
- 33–62. Quadric Plancherel, depth, Heisenberg estimates and separation of frame weights are advertised inputs to the positional gains. Two disjoint pivot blocks leave free coordinates.
- 63–97. Distinguish level from floor. The two hyperbolic partners share a floor while z and the remaining middle indices share a level. R and U impose different triangularity.
- 98–128. Size assumes products add indices, sums of at most rank plus one cost one and signs and star preserve size. Both Gram matrices have index one. This does not supply invertibility.
- 129–157. Form w_q⁻¹w_p and split columns by floor below min(j,ϱ). Opposite indices have complementary levels and unchanged floors.
- 158–187. Two swaps give diagonal p/q and star(q/p), elsewhere identity. Exchange heads for the inverse. Count retained pairs and the full middle block above a.
- 188–215. Orthogonality kills early dual coordinates. Congruence means equality at levels ≥l. When l≤ϱ lower levels are exactly the earlier e columns.
- 216–244. Coordinate equality gives an equivalence relation. At l≤ϱ every dual coordinate survives, so the new lift remains orthogonal below l.
- 245–264. Scalar multiplication preserves both conditions. For l≤j partial triangularity keeps an early dual entry zero using vanishing of all preceding ones.
- 265–294. With l≤ϱ, differing input columns vanish in every retained output row of R. For U below l the retained coordinates themselves stay fixed on orthogonal vectors.
- 295–320. Expand the form once in each argument. The terms allowed to change pair with zero dual coordinates of the opposite vector.
- 321–342. Subtract the a-coordinate discrepancy times any lift f of e_a modulo earlier vectors. Its pivot equals one and the other retained entries vanish, improving congruence from a+1 to a.
- 343–368. Apply the correction with e_a. A dual lift still pairs to one there and lower terms vanish on both sides. The difference of pairings therefore recovers the discrepancy exactly.
- 369–398. Length tests g⁻¹y entrywise. Induced length asks for one congruent short lift, with orthogonality separate. Balance requires both that lift of e_a and a normalized short dual.
- 399–428. Agreement bounds a divided difference of readings after changing the second lift. Gauge comparison is directional, short dual adds agreement, and a head controls inverse prefix products through j including after star.
- 429–463. Multiply by one at the missing index for monotonicity. Signs cost nothing. Rank permits sums on Fin j for j≤ϱ+1 and the two-term difference.
- 464–503. Identity, difference and Gram bounds pass entrywise. Dot products only need the first bound on the second vector’s support. Matrix products thus cost i+j+1.
- 504–538. Scalar multiplication adds indices while vector subtraction costs one. Reading gv at g recovers v. Gram multiplication and a dot product give i+j+3 for the form.
- 539–565. A self-adjoint unit of size one also has self-adjoint inverse. Reconstruct v′ at i+2 and expand the divided pairing difference into two controlled terms, giving i+j+6.
- 566–583. For order j≤ϱ expand along row zero. Signs are free and each successive row costs seven plus one, yielding determinant index 8j.
- 584–604. Expand the exceptional last row at index nine against minors at 8j. For j positive the sum fits 9(j+1). At j zero read the unique entry directly.
- 605–639. For hermitian invertible J write X=J⁻¹YᴴJ. Only rows touching the specified J column need control. Two products give i+4, hence also the inverse bound for isometries.

## New/Spanning/Frames/Levels.lean | 1–849

- 1–37. The orbit map reads the inverse image of each frame vector. Floor pushforwards and invariance for partial products have different hypotheses.
- 38–67. Work over a place with hermitian invertible Gram matrix. Descending convolution puts the highest index first. PlaceData extends a hyperbolic basis.
- 68–107. Supply s-finite top and H measures, support and top pushforward, H nonvanishing, right invariance and a translated box mass bound. M is self-adjoint. Close pairs are open around zero with compact closure.
- 108–144. Project the assumed top and H properties. The mass ≤1 applies to h for which some left unipotent correction sends hg into K.
- 145–174. Below ϱ use inverse Weyl law convolved with Heisenberg measure, then top, H and identity masses. Partial group products prepend another Heisenberg measure per floor. Quotient products omit these extra factors.
- 175–206. Nearness asks that Rg meet K. Reserve two blocks of 2m+2, embed remaining coordinates by basis columns. Stability permits a changed second lift while shortness uses one vector.
- 207–233. At x and xy take stable dual-coordinate images, then reciprocal volume for depth. Weight the first j inverse depths with a truncated natural exponent. Common vectors also lie in the row kernel.
- 234–263. Product differences divide the pairing difference by M. A measurable common bound controls reciprocal image volume and admissible scalar volume, with moment ≤Λ^(99n(j+1)). Floor modulus includes a half power.
- 264–298. Enumerate a pair then higher floors, proving distinctness by strict inequality. Membership covers both partners and both kinds of middle index.
- 299–328. The selected Gram matrix splits as a plane plus upperGram. The inclusion has left inverse its adjoint and transports volume to floor volume.
- 329–355. Transport quadric disintegration and use uniqueness at parameter zero for e_a. The Weyl element sends that vector to t times its partner.
- 356–384. Zero extension preserves the upper form c. Cancel the conjugate unit to obtain chart coordinates ((β−element·c)t,t,tu), matching the Heisenberg action.
- 385–414. Use the given top map. Below it test by measurable nonnegative functions. Expand both measures into t, higher vector and skew integrals with modulus density on the floor side.
- 415–441. Almost every t is a unit. Negation and skew reflection account for inversion. Scaling u by t cancels the density using the retained dimension count.
- 442–469. An isometry in the floor group preserves floor volume via the retained block and preserves the form. Uniqueness again gives quadric invariance and the twisted orbit pushforward.
- 470–499. Both lower convolution factors lie almost surely in the floor group. Check top, H and Dirac cases separately, allowing integrand replacement on that subgroup.
- 500–528. Peel off the lowest quotient floor even past the endpoint by identity masses. Below ϱ its Weyl law commutes past higher floors by their support.
- 529–553. Entrywise comparison absorbs the new ratio into the inverse floor Weyl parameter. Set up induction for translation of the quotient integral by the diagonal ratio.
- 554–588. Isolate the jth Weyl law and substitute (p_j/q_j)c. Its density exponent plus the change of volume gives k+2(ϱ−j), with the matrix identity needed almost everywhere.
- 589–613. For S containing the floor group split s in R_l∩S into floor and lower unipotent parts. Conjugating the latter across the floor factor puts it in R_(l+1)∩S where left invariance removes it.
- 614–636. For l<n factor the test through orbitPoint and use both pushforwards for γ⁻¹. At n use right H invariance and above n triviality.
- 637–662. Partial products stay in G_l almost surely. For products ending at ϱ+2 prove right invariance inductively, isolating the last floor measure on the right.
- 663–694. In R_(l+1)∩G_l split off a higher group element and a floor unipotent. Commute the former through Heisenberg measure, then absorb both. The resulting average qualifies for the floor translation lemma.
- 695–724. At zero this gives full right invariance. Commute each higher floor through earlier Heisenberg factors to separate ascending Heisenberg from descending floor convolutions.
- 725–754. Quadric pushforward proves nonvanishing through the top, then H and Dirac suffice. A zero lower Heisenberg factor would annihilate its floor measure.
- 755–780. Multiply total masses inductively for nonzero partial products. For a separate left translation lemma assume Haar and a supported right invariant first factor commuting with the translation.
- 781–814. Average a positive integrable function over the first factor. The average is invariant, nonzero and finite almost everywhere for each complementary factor. Division recovers the same integral for either complement by Haar invariance.
- 815–849. Split at j≤ϱ+2. Higher floors commute with the inverse Weyl element and are right invariant. Thus left G_j-invariant measurable tests have unchanged lower partial integral, conditional on Haar.

## New/Spanning/Frames/TwoGauges.lean | 1–435

- 1–34. Directional comparison descends through quotient lifts and matching duals. The other input uses leading minors to bound columns for two points related by a Weyl element.
- 35–65. Require triangular corrections bringing g and γ⁻¹g to index one. For minor order j≤l within the frame claim index 9n.
- 66–90. Their ratio has size seven and unchanged leading minors. In JX early rows are partner rows, with only the last needing index nine. Handle order zero directly.
- 91–119. For self-adjoint r of size one choose short frame lifts at both points and an agreeing dual. Pair the first lift with ω to bound α=ω(e*_a) by c+i+3.
- 120–138. Removing αζ kills the next dual coordinate. Apply the higher comparison to ω₀. Lengths’ pairing difference lemma and divided error bound control μ/r for the pivot discrepancy. Subtract μf′ when restoring αζ′.
- 139–154. Expand the new divided error into the higher error, scaled dual error and pivot correction. Two subtractions give total comparison loss t+4c+12.
- 155–178. Iterate for j≤ϱ, stepping from the highest available dual and restricting the hypotheses to earlier indices. Total added loss is (4c+12)j.
- 179–204. At zero the lift is forced. Test on columns of g at index zero for (x⁻¹−1)/r. The adjoint identity with self-adjoint r gives (x−1)/r at i+4.
- 205–235. Select rows e*_b for b<a and a final arbitrary row i against e_d for d≤a in sw_pη⁻¹. Both box conditions give index seven. The η⁻¹ prefix block C has determinant one.
- 236–255. Columns of η⁻¹ in this prefix vanish outside the prefix by level triangularity. Restrict the sum injectively and evaluate the Weyl columns to factor Z=LC.
- 256–276. Dual rows make L lower triangular. Its last diagonal entry is s(i,e*_a)p_a. The determinant bound therefore controls the column multiplied by the inclusive prefix at 8ϱ.
- 277–313. Weyl leading minors give prefixes at 9n using both box witnesses. The head assumption separately bounds inverse prefixes at one, recovering the dual column at 8ϱ+1.
- 314–339. Divide consecutive prefixes in both orders for p_a and its inverse. Enlarge these and column estimates to 10n.
- 340–362. On swapped indices the inverse Weyl entries are zero, conjugated parameters or inverse parameters. Untouched columns are standard, so no additional loss occurs.
- 363–384. Assume s also belongs to U below j. Compare 1 with s⁻¹. The latter transforms a representative into a congruent lift with identical reading at j, and triangularity provides earlier short lifts.
- 385–399. Use e*_a twice, with discrepancy at d+1 by the column bound. Descend and apply the adjoint estimate, then subtract from identity for (4(d+1)+12)j+5.
- 400–435. Insert d=10n and write g=s⁻¹(sg). With j≤ϱ this fits 60n² and multiplying by the inverse Weyl matrix fits 99n². The unipotent condition concerns the correction s.

## New/Spanning/Frames/Correlations.lean | 1–566

- 1–36. The abstract scale and kernel provide separate geometric and analytic inputs for partial correlations and weighted moments.
- 37–63. FloorMassLe tests every translate, restricting to nearness at the next floor. Partial correlation averages the pair after common left translation over quotient floors starting at j.
- 64–86. Require joint measurability, the character law at l+1 for two lower unipotents, centralization of G_j, uniform finite absolute bounds for every l and nearness of the first argument upon nonvanishing.
- 87–116. Cut reciprocal depth weight by nearness. Integrate absolute next correlation for the pivot norm. Accumulate weighted squares recursively until n, then integrate over earlier floors.
- 117–146. Gauge adds compact sizes, finite Λ≥2, m≤9n, a kernel bound and index-one controls including the first reading of a close pair and the divided difference.
- 147–174. Shrinking arbitrary pairs requires small M⁻¹. Require modulus and volume bounds, room for two blocks, block disintegration with uniform masses and common bounds for every allowed box point, position and row matrix.
- 175–198. Turn two nearness witnesses into the 9n leading minor estimate. Restrict positions by requiring (z−1)/M at size one.
- 199–237. Absorb triangular left translations into either box witness. Nearness descends to lower indices, so a floor factor can be dropped after lowering.
- 238–258. Identify the near set with the product of the closed triangular subgroup and compact K using inverses. Closedness yields measurability.
- 259–282. Assume a uniform V per floor. Induct on n−l for translated terminal nearness with H or a point mass at the base. Isolate the next near set N.
- 283–301. Higher floors are supported in G_(l+1), forcing the remaining mass to vanish off N. Integrate the inductive V^i bound there for V^(i+1).
- 302–331. Read the Heisenberg column after subtracting identity. Congruence retains the corrected central coordinate and the higher vector, giving both divided estimates without loss.
- 332–353. A floor element sends e*_a to a vector orthogonal below a. Earlier unipotents keep its retained entries, hence also those after subtracting identity.
- 354–375. Combine the column lemmas to allow a lower unipotent correction. Finite products of compact size sets give measurable vector boxes.
- 376–397. The inverse of ξg in the box has index five. Its paired columns give the readings of ξ⁻¹e_a and ξ⁻¹e*_a, triangularity giving congruence and normalized orthogonality for balance.
- 398–430. For σg near at b+1 truncate a column of g(ξσg)⁻¹ below floor b to bound the orbit at i+6. Close positions are measurable by the compact matrix test.
- 431–463. Joint measurability passes through averaging. Increasing j weakens the centralization condition. Uniform absolute bounds supply integrability of the defining correlation.
- 464–484. Rewrite the quotient measure as a convolution, pull integrability back along multiplication, then integrate the higher variable to obtain floor integrability.
- 485–514. Apply Fubini to put the floor variable outside. Reassociate the group products and package the resulting one-floor recursion with absolute convergence.
- 515–544. The triangle inequality gives the pivot bound. For simultaneous translation by R_l∩G_j, j≤l, begin at the terminal Dirac law where centralization makes the two characters cancel.
- 545–566. Inductive invariance of the next correlation allows the floor translation rule on measurable nonnegative tests. Equality in distribution then gives equality of complex integrals.

## New/Spanning/Frames/RealPlaceGauge.lean | 1–1337

- 1–35. The real place uses ℂ over a real base. Separate the exact unipotent Haar normalization by a Gaussian from the full group multiplier estimated through Gram fibres.
- 36–66. The preview identifies the common subspace, quotient lengths and reciprocal disc area. Imported complex conventions include squared modulus, imaginary skew measure and the special top cell.
- 67–97. Sum squared norms of higher entries and the squared imaginary pivot in each selected dual column for the Gaussian. Evaluate one Heisenberg dual column explicitly.
- 98–127. Later Heisenberg elements fix earlier dual vectors. The new column on higher floors reads precisely v by zero extension.
- 128–150. The hermitian self-pairing is real, leaving Im β at the pivot. Earlier dual coordinates vanish so the lower unipotent preserves the needed entries. Split off the new Gaussian factor.
- 151–177. Push product Lebesgue measure forward using skew coordinate r i. Set up Gaussian induction over the first l≤ϱ floors.
- 178–210. Almost sure lower support allows factorization and each Gaussian integrates to one. Inversion by J yᴴ J turns dual columns into free rows up to squared-norm preserving changes.
- 211–230. Reindex free rows and imaginary coordinates in the inverse Gaussian. The imported free-entry pushforward of Bessel Haar gives standard Gaussian mass one.
- 231–251. For ascending Heisenberg convolution use right invariance of test integrals and left invariance of Gaussian integrals under U. Both normalization integrals are one.
- 252–275. Insert the inverse Gaussian and swap integrals. Almost every x is in U, allowing y↦xy in Bessel Haar. A second swap identifies the two measures by all nonnegative measurable tests.
- 276–305. Assume ρ=b^(6n+2)≥8r, b≥2, k=s+3n+6≥n⁷, s>10⁹n³ and ϱ≥10⁸. These are supplied numerical hypotheses.
- 306–338. Squared length sum below one controls both vectors entrywise. Push compact Haar through embedH. Choose M=1, all positions, an operator norm box and the top cell law convolved with H.
- 339–368. Imported top pushforward, probability mass and H surjectivity give the measure fields. Coordinate bounds yield relatively compact close pairs. Right invariance supplies a chosen extended Haar multiplier.
- 369–394. The inverted floor law sends the current frame vector to its quadric law and fixes earlier floors. Insert it at half mass using the frame-vector fibre bound.
- 395–423. A floor Heisenberg element fixes lower columns and e_a by the floor and level constraints. State the partial inverse measure bound with a half factor per tuple column.
- 424–454. Start with the empty tuple. Inversion reverses convolution and the Heisenberg law is inversion invariant. Insert e_a then e*_a with their respective fibre estimates, gaining two half factors per plane.
- 455–477. Adjoin z to the hyperbolic tuple with one more half factor. The complementary positive indices give a bijective decomposition of the basis.
- 478–496. Finish by convolving with embedded compact Haar. The comparison for the complement cancels 2^(2ϱ+1), giving inverted group measure ≤volU(r)/volU(k) times volume. Record the chosen multiple.
- 497–516. Volume is inversion invariant. Evaluate the measure inequality on the operator norm ball of radius two, whose positive finite volume cancels to bound haarRatio.
- 517–549. Write group measure as unipotent Haar convolved with the quotient floors. Unfold their product by multiplication. For left U-invariant measurable tests the quotient integral scales by haarRatio.
- 550–583. Nonzero partial measure excludes multiplier zero. The comparison excludes infinity and the reciprocal compact-volume ratio times the multiplier is ≤1. Install the Haar instance.
- 584–616. Multiply disc areas for polydisc volume. From rank(C)+d≤column count select d zero eigenvectors of CᴴC in a unitary basis. These columns are killed by C.
- 617–647. Rotate by Qᴴ, split off nonempty D and push its squared length to positive real sphere density divided by two. The complementary entries are bounded by dimension times the original entry bound.
- 648–676. In dimension s+1 the radial power r^s cancels (36/r)^s on r>0. Bound the factorial quotient by exp(144) and integrate the constant 4·3^144 on (0,R].
- 677–709. With exactly s+1+3n columns, rank ≤3n and L≥4 dominating the column count choose s+1 orthonormal kernel columns. Their squared projected norm and remaining coordinates have product law.
- 710–727. The original box maps into squared radius ≤L(L·L^j)² and complementary polydisc of radius L·L^j. Its complex dimension is exactly 3n.
- 728–757. Enlarge the integration domain, push forward and separate radial integral from polydisc volume. The exponent 145+(2j+3)(3n+1) fits 198n(j+1).
- 758–783. The rank gives ρ≥4. The free embedding e has eᴴJe=1, so a J-fixed gew has Euclidean squared norm equal to that of w by form invariance.
- 784–800. Cauchy–Schwarz for J and twice-product bounded by sum of squares bound each pairing. The two close pair conditions bound the difference by one.
- 801–828. For orthonormal kernel columns O fixed after both readings, let r be the squared projected length. When nonzero, w=O((t/r)Oᴴu) realizes product t.
- 829–853. For |t|≤√‖r‖/2, w has squared length ≤1/4. Both readings preserve this norm so w is common. Record the closed disc area.
- 854–880. Containing the radius √t/2 disc bounds reciprocal area by 36/t. Containment in the radius 2/√t disc bounds area by the same expression for t positive.
- 881–908. Equal hyperbolic coordinates and zero z suffice for J-fixity. Remove the distinguished index and two rank-two blocks to get free dimension s+1+3n≤ρ.
- 909–945. Stack up to n rows of v with n selected rows of 1−J after each inverse reading. Row count gives rank ≤3n. Vanishing forces both fixed-space conditions and vw=0.
- 946–985. For d+3n within free dimension select and reindex d kernel columns. A submatrix identity gives orthonormality and testing on every vector gives the annihilation and fixed matrix identities.
- 986–1018. For any x,y and scale L≥ρ use the stacked equations and the kernel integral estimate. The abstract volume exponent specializes to s.
- 1019–1051. Set q=‖Oᴴu‖² and use reciprocal of q/36, infinite at zero. The disc bound controls reciprocal image area. Testing a boundary value forces admissible scalar norms ≤2/√q.
- 1052–1084. Bound squared Euclidean norm by r times the squared entry bound. Dividing both vectors by L^(i+2) gives total ≤2r/L⁴<1.
- 1085–1120. Build the gauge from closed discs of radius L^j and loss L². The involution supplies Gram bounds, operator norm controls the box and the constructed shrinking and common estimates supply the corresponding fields.
- 1121–1146. For blocks of rank two the imported sphere disintegration has bound 4π²L^(2j), fitting (L²)^(2(j+1)). The rank margin pays for sums and L≥4 covers minimum loss.
- 1147–1167. Check basis and trace entries explicitly. Close pairs have entries bounded by one, hence differences by two. Squared modulus and disc area verify the remaining scale estimates.
- 1168–1202. Specialize the leading minor bound at L=ρ. Define Euclidean length after inverse reading, its infimum over lifts and real depth by minimizing two squared induced lengths over normalized duals.
- 1203–1239. Length scales by scalar norm. Nonnegative infima and nonempty lift sets convert strict squared bounds to actual lifts. A standard dual witnesses nonemptiness for the depth infimum.
- 1240–1269. Choose two lifts successively within the remaining strict budget. Congruence preserves orthogonality and normalization. Reverse by using the given lifts. Unpack stable products with squared budget one.
- 1270–1292. Zero is immediate. Divide both lifts by c≠0 to get a normalized dual pair and rescale back, identifying stable products by ‖c‖²d<1 with d the real depth at x and xy.
- 1293–1309. At d=0 the reciprocal area vanishes. Otherwise the open disc has radius √(1/d) and area π/d. Thus abstract depth equals ofReal(d/π).
- 1310–1337. A Euclidean length ≤L^i controls all entries at index i. The reverse conversion loses √r by summing squares.

## New/Spanning/Frames/Shells.lean | 1–283

- 1–39. Import positional gains. The plan bounds moderate heights directly and uses depth at remote positions to recover a summable reciprocal height.
- 40–66. Normalize by floor moduli, kernelBound to free dimension times ϱ and pairingNormSq. Require finite H≥1, ≤2H^(9n) covering gauges with losses ≤ΛH² and depth ≥σ⁻² under the stated remote test.
- 67–97. The cover implies position membership and height cancels. Assuming Haar, cut W and j≤ϱ, only q must be a head for the first estimate with a supplied squared gain.
- 98–115. Intersect with each covering position set. Apply the imported weighted product integral bound with the new gauge loss, obtaining height power 50000n² per piece.
- 116–136. Sum by subadditivity, allowing overlap. Absorb cardinality using Λ≥2 and H≥1 for total powers 2·10⁶n³ on Λ and 10⁵n² on H.
- 137–166. With both heads and floor bound V≥1, take τ^(800n²)=H⁻¹ beyond Λ^(2400n²). Squaring checks the remote test. The deep-vector estimate gives gain Vτ^volumeExponent.
- 167–193. For f dominated by the majorant and a squared gain with e≤1, reserve 9·10⁷n⁴ of the volume exponent besides r. Seek g≤e that pays for one extra height power.
- 194–214. Keep e^r, insert H⁻¹H and combine losses to Λ^(3·10⁸n⁴). Through the threshold use g=e, bounding its reserved power by one.
- 215–234. Above threshold take min(e,τ). The reserved exponent is 800n² times 112500n², enough to cancel height growth. Choose between the supplied gain and the remote majorant by order.
- 235–255. Assume dyadic shells cover support. The extra gain is needed only when e<1. Reciprocal heights sum to two.
- 256–283. For e≥1 invoke the floor mass bound on the majorant. Apply the shell estimate with min(1,e), sum over the cover and absorb two, ending at Λ^(4·10⁸n⁴) with head density still on the left.

## New/Spanning/Frames/RealShells.lean | 1–744

- 1–29. At ℂ use dyadic shells to prove absolute convergence and to transfer a local squared gain into a normalized floor estimate.
- 30–64. The imported cut pair controls support and approximation. Head weights combine a prefix cutoff with inverse powers, dampedPower adds six powers at small argument, and normalization includes head density.
- 65–87. IsCutBessel combines the cut pair and real size hypotheses with scalar commutant irreducibility. The position ball is a measurable entrywise bound T^(99n) on x−1.
- 88–116. An operator norm bound gives a least dyadic index i. If T≥1 and 2T^(99n)≤2^i, membership in the ball would imply a smaller index or contradict i=0.
- 117–145. Divide volU(k)/volU(r) by (haarRatio·card I)² for formConst. Cut support provides a unipotent move into the box. Heads exactly bound reciprocal prefix norms by L.
- 146–171. Nonzero orbital integral bounds every leading minor by ρ^(9n). The large rank assumptions imply s≥10¹⁰n⁴ and the volume exponent equals s.
- 172–199. Enlarging L by a maximum costs the corresponding max(1,x)^K factor. The next prefix supplies precisely that head-weight factor when within R.
- 200–225. Starting from ρ take successive maxima with both inverse prefix norms. The resulting scale works for both lists and its Kth power is paid by both weights whenever R bounds all prefixes.
- 226–254. For nonempty I unfold each U-invariant squared norm with a Haar multiplier. The irreducible inner-product estimate followed by total cut mass gives pairingNormSq≤haarRatio²·card I.
- 255–285. An active point would force both prefix products through j≤ϱ below the ρ^(9n) bound at the original scale. A violation therefore permits zero gain in the auxiliary gauge, with positive volume exponent.
- 286–301. For any weight bounded by one, zero majorant forces zero integrated modulus at every position, hence zero floor form by its norm estimate.
- 302–327. Outside the ball at T≥L^(11n) and with both heads and activity, argue by contradiction that some a≥j has real depth ≥T². Switch to the larger gauge.
- 328–347. The two nonzero values give corrected box points with difference at size two. If every later depth were smaller, T⁻¹ belongs to each stable disc. The imported stable-product matrix estimate would put x in the ball.
- 348–370. If T⁻¹≤τ/2, the depth formula and π≤4 give τ⁻²≤T²/4≤realDepth/π for every active point at some later or current index.
- 371–399. Specialize the imported floor mass and volume estimates at Λ=ρ². Enlarge (ρ²⁴)^(k−5)ρ^(2574n) to V=(πρ²⁴)^kρ^(9999n) and show V≥1.
- 400–416. Multiply the desired inequality 2T^(99n)≤H by τ^(400n²), T=L^(11n+1)/τ. With 0<τ≤1, L≥2 and n positive the remaining power fits 2400n².
- 417–440. One gauge at scale L·2^i covers the entire shell and has loss L²·(2^i)². Verify the cardinality and height conditions.
- 441–464. Convert finite σ<1 to real τ. The remote inequality forces positivity and excludes the position ball at the chosen T. Its inverse is ≤τ/2, proving the required depth.
- 465–492. For t≥1 and a dominated integrand with gain required when t>1, split s=10⁸n⁴+r. Use full dyadic support coverage and the finite nonzero Haar ratio.
- 493–512. Convert gain to ofReal(t⁻¹) and invoke abstract summation. Level one removes floor moduli, kernelBound gives π^(2(k−5)ϱ), and the pairing estimate contributes haarRatio²·card I.
- 513–533. Normalize with formConst and card I. Cancel the positive factors, bound ρ by L and enlarge the scale power to 10⁹n⁴, leaving scaledVolumeRatio·ρ^(24k)t^(10⁸n⁴)/t^s.
- 534–560. Restrict the majorant by the measurable complement of the position ball at tL^(11n). Use card I≥1 and obtain the deep-vector condition there with parameter t⁻¹.
- 561–592. Convert depth into squared gain (V/t^s)² for the restricted integrand. Separately choose a common head gauge and t=1 for the unrestricted majorant. Nonzero multiplier implies finiteness.
- 593–618. Write k=n⁷+K. The large rank gives 10⁹n⁴≤n⁶ and 10⁸n⁴+K+6≤s. Choose t=max(1,ρ²⁴r) for positive r.
- 619–638. Absorb the remaining ρ powers into b^(2000n⁹). Use ρ²⁴/t≤r⁻¹ and 1/t≤min(1,r⁻¹) for the K powers and six damping powers respectively.
- 639–661. For s≤m≤k and ρ²⁴r≥1 insert ρ²⁴ into numerator and denominator of π/r. Raising the numerator exponent and lowering the denominator exponent gives the desired squared mass comparison.
- 662–694. Assume the local squared estimate for each gauge with p a head. Any prefix above R=b^(60n²) exceeds ρ^(9n) since n≥3, so the form vanishes.
- 695–723. Otherwise choose the common gauge paid by both weights at exponent n⁶. For t>1 replace the local factor by (π²/‖y‖²)^(k−5), then apply the comparison with m=k−5.
- 724–744. Bound the floor norm by head density times integrated modulus. Apply the normalized shell bound and damping comparison, retaining card I on the left and both prefix weights on the right.

## New/Spanning/Frames/RealBandLimits.lean | 1–758

- 1–26. The aim is a normalized continuous cell integral and a sequence of forms for the sieve. The bottom mass requires additional full coefficient and volume bounds.
- 27–58. The Weyl part uses the hyperbolic entries. The top chart uses the z entry. The coordinate update substitutes one at zero. The intended caller is Bessel.FillingData.
- 59–91. Define Ξ by the normalized orbital integral at the top chart. Around p choose a head scale L and enlarge to L+1. The nonzero top parameter permits the continuous boost formula.
- 92–114. Finitely many continuous inverse prefix norms stay under the enlarged bound locally. Two nonzero cut values force the integration variable into a fixed compact matrix box, giving coordinatewise continuity and continuous normalization.
- 115–141. Embedded compact action preserves inner products. For the same last entry and a matching top block σ, norm ≤1 gives vanishing normalization. Above one use a common gauge and compact double-coset decomposition.
- 142–173. Translate both double integral variables together. Weyl commutation and inner product invariance remove both compact factors. Above the top floor compact averaging likewise leaves the two explicit inner products.
- 174–203. For measurable |φ|≤1 apply the imported chart descent lemma using finite majorant integral, H support, almost everywhere finite cell density and the inverse chart convolution.
- 204–227. Almost every chart parameter is a unit. Density and normalization vanish at norm ≤1. Otherwise combine the full floor stack and substitute (y,yx) in product Haar to match the correlation product.
- 228–250. Multiply the two orbital normalizers. The explicit top density, head density, formConst and two Haar multipliers match by the open cell constant. The chart Gram entry supplies the desired argument of φ.
- 251–270. Specialize to wave(ξc) for any complex ξ, obtaining integrability and top descent. Define the quotient pairing using right translation in its second argument.
- 271–306. The squared Bessel norm is U-invariant so quotient right translation preserves its integral. Apply Cauchy–Schwarz with strongly measurable first function. Subtraction preserves Bessel laws of the same type.
- 307–337. Use cut and full squared masses ≤card I and the error bound ε²card I with ε=b^(−r³f). Cauchy–Schwarz proves diagonal integrability and bounds each cross term by ε·card I.
- 338–364. Expand the coefficient difference inside the integral for a uniform 2ε·card I error. At floor zero common left unipotent translation cancels the two phases.
- 365–392. Test the law of the invariant complex pairing against nonnegative functions to obtain the scaled quotient law. Integrate the identity. Trivial Weyl elements give conjugate factors and hence haarRatio² times the squared coefficient norm.
- 393–417. Use the L² triangle inequality in extended nonnegative reals via half powers. Record ρ≤b^(7n) and r=s+5n+5.
- 418–450. On the ball at scale b^(6r)ρ^(11n), entries bound the operator norm of x−1 by r² times their bound. Absorb r²+1 into ρ² and use r≥10⁹n³ to reach b^(700nr).
- 451–471. For f≥4000n and positive ranks, 2r³f covers 2+6300nr³+99r² with 24 spare. Thus the squared uniform error factor times the ball volume numerator is ≤b⁻²⁴.
- 472–500. Assume positive deg, a full coefficient squared integral bound and degree-scaled ball volume bounds for every T≥1. Restrict the first estimate to the near ball with α=card I/√deg.
- 501–527. The enclosing operator ball controls the constant error integral by (b⁻¹²α)². Minkowski with the full coefficient yields (1+b⁻¹²)²α² for the cut coefficient on the ball.
- 528–556. For t=b^(6r) use deg·scaledVolumeRatio≤b^(4r²) and ρ≤b^(7n). Substituting the rank identities and s≥10¹⁰n⁴ leaves twelve powers of b in the denominator beyond deg.
- 557–579. Since b≥2, (1+b⁻¹²)²+b⁻¹²≤1+b⁻¹⁰. For nonempty I cancel the normalization against (haarRatio·card I)² and use the volume ratio comparison for the extra multiplier.
- 580–601. State the floor-zero bound for every pair of lists with f≥4000n and all three external estimates. Split position space at the scale used for the coefficient comparison.
- 602–630. Near positions contribute three Haar multipliers, one from the measure and two from the integrand. Apply the normalized coefficient bound. At zero every list is a head with empty density, so the remote majorant gives b⁻¹²/deg.
- 631–657. Add the two measurable pieces for (1+b⁻¹⁰)/deg. For any i≤ϱ and unit frequency the imported character gain feeds RealShells’ conditional norm estimate.
- 658–686. For i+1≤ϱ use the heads gain with ν=p_i⁻¹−q_i⁻¹ a unit. For i<ϱ use absolute convergence and the imported one-floor identity for a common update and arbitrary ξ.
- 687–714. Under the same external hypotheses choose J on naturals to be normalized floor forms through ϱ, and the Gram pairing of Ξ thereafter.
- 715–741. Identify the top with matching orbital integrals. Use ordinary descent below ϱ and cell descent at ϱ. At zero frequency recover J_i. For a unit frequency drop card I≥1 from the stronger estimate.
- 742–758. Gram positivity and joint continuity give the top fields. Supply the bottom mass and inverse-entry difference decay to complete existence of HasLocalBounds under the stated inputs.
