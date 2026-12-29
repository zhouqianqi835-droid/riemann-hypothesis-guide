## New/UpperBound/Objects/LabelsAndIndexTypes.lean | 1–427

- 1–27. The projection selects labels independently at both level primes. A hyperplane sum in one tensor factor suffices for annihilation.
- 28–56. Use monic squarefree labels with nonzero constant term. Primitivity adds irreducibility and one root of full order qʳ−1 in the algebraic closure.
- 57–87. A nonzero root forces qʳ ≥ 2. Scaling by an M-th root preserves full order since each prime dividing its order times that order divides M², hence q−1 and qʳ−1.
- 88–118. Frobenius conjugates multiply to the geometric-sum power of any root. Multiplication of that exponent by q−1 gives qʳ−1, proving the norm generates.
- 119–142. Allowed labels exclude base-field M-th roots of unity. Goodness asks this everywhere and primitivity somewhere.
- 143–166. Filter the finite product of monics. The allowed condition recovers monicity and degree so membership needs only the two substantive tests.
- 167–188. BlockIndex adjoins T recursively to S and embeds S by iterated left inclusions.
- 189–213. Induction identifies the sum with α plus Fin j × T by splitting off the last block. The chosen positive-stage equivalence need not preserve blocks.
- 214–239. At zero the equivalence is definitionally the original bijection followed by left inclusion. Recursive finite and equality instances support counting |S| + j|T|.
- 240–270. Single out the final X index via Unit. Bessel indices add z and paired vectors for ϱ hyperbolic planes, then each Y step appends t indices.
- 271–297. Even m and positive k reduce the row count to r, transporting log bounds. Number rows arbitrarily and double the target parameter for W.
- 298–325. Recursion negates signs when offset increases at j = 0. Induction matches the closed exponent offset + excess + min (excess − offset) j with truncated subtraction.
- 326–356. W changes sign at positive rank. Index the finite GL product by pairs of prime and chosen place, uncurry the two good tuples into one family.
- 357–385. Invert the currying equivalence to test membership separately at each prime. Sum the associated tuple idempotents in the complex group algebra.
- 386–408. Apply centrality for sums of tuple idempotents. The local obstruction uses a nonzero covector and an inverse determinant character of order dividing q₂.
- 409–427. Distribute multiplication across the sum and isolate the designated tensor factor. The character name is a forbidden root for every allowed label there, killing each term.

## New/Spanning/MainTerm/BadTypes.lean | 1–274

- 1–31. The bad Plancherel share splits into a loss per factor and an exponential loss for absence of primitive labels. Green degree bounds connect counts with coefficients.
- 32–59. For nonzero M cover failures by a linear factor at zero or an M-th root and by P²B with monic B of degree d < r. Count monics by q to their degree.
- 60–86. Outside these images divide by X−a to exclude roots. A nonunit square divisor supplies a monic irreducible factor whose positive degree forces B into the indicated range.
- 87–109. Image sizes give at most (1+M+r)q^(r−1) failures. For nonzero r count primitive roots of order qʳ−1 by the totient.
- 110–131. Map generators to minimal polynomials. Frobenius gives d dividing r and full order forces qʳ−1 dividing qᵈ−1, hence d = r. Each fiber has at most r roots.
- 132–157. For 1 < r < q weight each monic by (1−r/q)/qʳ. Subtract the failure count and discard the positive cross term to get mass ≥ 1−ε for ε ≥ (1+M+2r)/q.
- 158–185. With N = qʳ−1, bound qʳ by 2N and N by φ(N)(2 log N + 1). This gives at least qʳ/A primitive monics for A = 2r(2r log q + 1).
- 186–207. Replace the weight on nonprimitive monics by 1/qʳ, giving ≤ 1−1/A ≤ exp(−1/A). Tensor products use the original weight.
- 208–234. Multiply local character degree bounds in the complex order using nonnegative weights. Taking real parts bounds the identity contribution of each tuple from below.
- 235–254. For f equal-size fields and ε ≤ 1 take all allowed tuples and remove those lying in the product of nonprimitive sets. Every survivor is good.
- 255–274. Multiply the mass bounds and dominate good counts by identity coefficients. Bernoulli gives 1−fε and AL ≤ f absorbs the remaining exponential into exp(−L).

## New/UpperBound/Objects/InsertBlock.lean | 1–336

- 1–30. Doubled entries encode the stem and chosen blocks. The missing centres determine signs. Down insertion acts on the parameters and up insertion on their negatives.
- 31–60. CentreSystem records undoubled centres, lengths, orientations and a doubled stem. Entries form a union of that stem with the selected centred blocks.
- 61–89. Rank adds lengths. Lower by one doubled unit when both stem size and block count are odd. Count missing up centres below or down centres above the entry.
- 90–115. Separation requires common length parity, complementary stem parity and distance from other blocks and stem. IsParam records rank, raised image and signs up to σ. Restricting centres preserves separation.
- 116–144. Fresh insertion adds one block and its length. Filtering the missing set flips the sign exactly when the new centre counts. Old entries inherit distance ≥ h + length in doubled units.
- 145–168. A block element has displacement strictly below its length, so insertion is disjoint. Induction counts entries by rank.
- 169–193. The explicit block progression gives parity opposite to stem size. Induction on insertion computes rank modulo two as stem parity minus lowering.
- 194–218. Raising recovers membership, and opposing the space negates σ. Distinct coordinate signs require different counting predicates somewhere since otherwise the filters coincide.
- 219–245. Image size forces injectivity and the two parity identities give the rank condition. Opposite signs place two entries across a missing centre with the required gap.
- 246–264. Before and after insertion each lowering equals the other rank modulo two. The rank increment also gives the order of the two dimensions.
- 265–286. Undo both lowerings with these residues. The extra block has length the rank difference, and coincident raised entries disagree in sign exactly when the inserted centre counts.
- 287–310. With h ≥ 500(n+n′)³ weaken both gap estimates. For down insertion the character criterion uses centre plus floor half-ranks and changes signs below the centre.
- 311–336. For up insertion negate both parameters and use negative centre plus ceiling half-ranks. Negation sends the union to a reflected block union and reverses the comparison defining the sign flip.

## New/UpperBound/Objects/Parameters.lean | 1–991

- 1–24. One flag handles Y and the negative parameter of transposed Ỹ. Zero offset describes grids and i = 0 gives intervals. Diagonal signs and final interlacing precede block correspondence.
- 25–55. With even m, odd r and t = 5r, build indices by adjoining z base points then i blocks of length t+z and j of length t−z.
- 56–83. The extra base point receives number r. Nested sum equivalences choose coordinates, canonical at the origin. Convert the entry sign to a parity test.
- 84–103. Only base coordinates carry variable signs. The parameter uses doubled target entries, positive weight blocks and offset negative weight blocks, then applies the flag-dependent shift.
- 104–127. Split by coordinate to rewrite Y with lowering by parity of i+j and Ỹ with a raised base and unequal block lengths.
- 128–147. Negating the true formula at zero offset gives rising blocks. Specialize the false node (0,j) for Y signs and parameters.
- 148–167. Step weights subtract the lift weight from a rounded half-dimension. The joint harmonic takes both grid signs and optionally negated parameters.
- 168–196. Transport through the sum equivalence to count rank and reduce negatives to a base sum. At offset zero induction counts excesses j+1,j+3,… giving floor((m−j+z)/2) with truncated subtraction.
- 197–221. At the origin Ỹ adds a positive point since m is even. On the diagonal t+1 and t−1 balance, leaving one extra dimension.
- 222–248. Match negative counts by adding the sign (−1)^min(j,m). Choose the inverse matching equivalence, identity at zero, and simplify the exponent for j ≤ m.
- 249–269. Induction gives even rank for Ỹ and parity i+j+1 for Y. The successor weight formula gives at least two gaps when an index is skipped.
- 270–289. At j ≥ m every base exponent doubles at zero offset. For descending progressions of step two count entries above x by clamping a floor quotient.
- 290–313. The rising progression gives a second clamped count. For concentric lengths n+1 and n their difference is trapped between outer threshold indicators. Rewrite the target tail by lift weights.
- 314–339. Even k identifies the first k−1 entries with a descending progression and the reflected entries with a rising one. The next target lies far below, establishing the initial count interval.
- 340–368. For final interlacing define threshold indicators and separate each count into its base and two sums of clamped block counts.
- 369–394. Induct with endpoints determined by the next target and its reflection. The down and up count differences occupy adjacent intervals, giving the next bound after expanding sums.
- 395–419. Reindex actual parameters by block equivalences and weaken the indicator interval to [0,1]. For i,j ≤ m, ten times weight 2m bounds absolute entries by ⌈20b⌉.
- 420–444. The rank formula gives nonemptiness and a 2nₘ upper bound on the square. Target entries decrease strictly and twice their values never exceed k.
- 445–472. Before posRank j, separate the initial short progression from the tail with weight index ≤ j. Both put the target at least half a gap above −wⱼ.
- 473–498. At or after posRank j the weight index exceeds j, putting the target at least half a gap below −wⱼ. Combine both cases.
- 499–524. Use paired up and down centres ±w at indices below m and stem 2λ+z. Present centres are the up prefix and down interval, with successor steps adjoining the final index.
- 525–548. Alternatively extend the down interval at its beginning by reducing offset. Strict decrease counts the stem. Bounds i ≤ m and o+j ≤ m ensure inclusion.
- 549–574. For separation Δ−t−2 use odd t,r for parity and the target upper bound for positive centres. Negative centres use the two-sided half-gap estimate.
- 575–602. Expand the other block element in all four orientation cases. Distinct weights differ by Δ or more, and opposite centres are separated by their magnitudes.
- 603–630. Missing counting centres are exactly down indices in range a outside the interval. Subtract the intersection of size min(a−o,j) and compare parity after multiplying by (−1)^o.
- 631–652. Compute lowering from stem and block counts, then split coordinates to recover raised entries. Different truncated excesses give target separation Δ by ordering them and comparing weights.
- 653–678. Negative base sign excludes both excesses adjacent to a present down centre. Weight growth then gives distance at least three half-gaps.
- 679–704. For unrestricted injectivity raise both entries. Strict decrease distinguishes stem entries and weight differences below Δ force equal block numbers.
- 705–730. Split both indices into three cases. Half-gap separation excludes stem and down collisions. Other bounds exclude mixed pairs and equality within a block fixes position.
- 731–755. Odd t and rank parity give parameter parity by cases. For the full opposite-sign gap put the negative coordinate first, necessarily in the base.
- 756–779. Compare against another base by excess, an up block by its large weight, or a down block by three half-gaps. Assemble HasGap Δ without grid bounds.
- 780–808. With o+j ≤ m and either o or i zero, compute the missing-centre sign for a base entry using posRank and the target bounds.
- 809–830. An up block forces zero offset and contributes no missing counts. For down blocks exactly the earlier indices below o count, cancelling the common sign.
- 831–848. Establish IsParam by summing block lengths and shifting the down interval to a range. The raised image follows by transporting existential witnesses through the block equivalence.
- 849–873. The log bound on Δ and ranks ≤ 2nₘ imply cubic separation. Left steps use negative parameters with ceiling half-rank, equivalent to floor for Ỹ.
- 874–895. Apply up insertion at i after checking membership and freshness. Down-step weights always equal the negative centre value −w plus floor half-rank.
- 896–913. Right steps insert down index j+o with unchanged common sign. Endpoint bounds give membership and the cubic gap on grids and triangles.
- 914–934. A tuple equality fixes target and character rounding for either direction. Splitting the flag forces offset zero for a left step.
- 935–960. Prepending a block changes offset parity. Oppose the smaller space to match signs, then negate the correspondence to obtain rank-complement weights.
- 961–991. Insert down index i at the beginning of the interval using i+j < m. Pair the negated correspondence with its symmetry to include removal.

## New/UpperBound/Objects/Weights.lean | 1–659

- 1–30. Definite weights are encoded by column counts and a final entry. The objectives are lift diagrams, branching interlacing and the difference of weight sums.
- 31–58. Height one carries a only at a-places, height k carries κ₁ minus half the first new rank, and subsequent rank heights carry Δ−t−1.
- 59–84. Bound counts by ignoring subtractions. The last entry is zero initially, then previous half-rank minus current lift weight. Y receives kept columns and shortened columns from one higher.
- 85–110. Use doubled parameters and zero-based rows. Summing n−1−2p by the inductive arithmetic sum shows the standard block contributes zero total.
- 111–137. Ranks start at k and grow by t+1, remaining positive and even. Lift weights increase by Δ and dominate the half-gap.
- 138–164. Start X with the k-block and first-row excess, then append blocks centred at −κ. Division and remainder at nⱼ+b recover block j+1 and position b.
- 165–187. Subtract the standard block and halve exactly by oddness of both doubled terms. Shift by next lift weight minus next half-rank, padding rows by zero.
- 188–208. Split at nⱼ. The standard block shifts old entries by t+1 in doubled units and cancels the appended progression, giving a common determinant shift.
- 209–232. The first diagram adds κ₁−n₁/2 to the excess vector. Two successive rank increments yield recursion by Δ−(t+1) on active rows.
- 233–254. Since k > 1 and the half-gap dominates k+t+1, cast height k and later rank counts without truncation. Only height one survives below k.
- 255–285. Divisibility fails between consecutive ranks. Thus the open sum below k isolates height one and extending the upper endpoint adds only the previous rank count.
- 286–310. Empty rows have zero column sum by the intervening vanishing. Induct on lifts using the initial counts and rank increment to express each row as a column sum.
- 311–338. Bound growth inductively by Δ each step. For j < m rows below index k cost κⱼ₊₁ plus excess only at zero, later rows cost mΔ.
- 339–366. At zero recover X weight from the first-row excess, and at successors add the diagram sum to lastEntry. In the bottom row only full-height columns remain.
- 367–392. Compare the two bottom-row formulas for lastEntry. Even k gives the target head [k−1] and the remaining indices give half-gap minus lift weight.
- 393–420. Sorted Y intersperses target tail entries with t-blocks after the head. At nⱼ−1 the divisible branch selects target index k−1+j.
- 421–449. At nⱼ+b the nonzero remainder b+1 locates the block entry. Define Y weight by subtracting its rank block and halving.
- 450–473. Compare Y parameter p with X at p+1. Only divisible tail positions leave twice the kept count after subtracting one, exactly the standard block shift.
- 474–500. Thus μ′ₚ equals μₚ₊₁ plus kept columns, and halving is exact. The gap bounds kept by available counts, yielding the upper interlacing inequality.
- 501–530. Kept counts vanish below k and at nₘ−1 by strict location between ranks. Summing Y columns telescopes by induction using the bound for natural subtraction.
- 531–557. Apply telescoping at p+1 to recover the shared last entry and Y column formula. For heights ≥ k the two contributions each cost at most half a gap.
- 558–584. Define the branch exponent by subtracting weight totals. For doubled X sum the initial excess and inductively subtract 2(t+1) times each lift weight.
- 585–613. Y starts with zero sum. Split each increment into one midpoint entry and a t-block contributing −2tκ, giving the second parameter sum.
- 614–639. Standard blocks sum to zero, cancelling the lift sums leaves aτ−mΔ/2. Alternatively pair Y rows with shifted X rows to isolate the initial X weight.
- 640–659. Reindex the kept counts and subtract within the column sum. The exponent equals lost boxes plus last entry. Summing over places gives #aPlaces·a−fmΔ/2.

## New/UpperBound/Objects/LiftLawsModuloN.lean | 1–936

- 1–31. A marked basis identifies enlargement with division of the last vector by N. The intended lift laws exchange direct and mirror data and accumulate Up factors through a chain.
- 32–58. Split level chooses one place per conjugate pair above prime N, with residue size N and N a local uniformizer.
- 59–85. Put representative residues divided by N on P, zero elsewhere, fixed by idem P. The diagonal matrix scales only the last coordinate at selected places.
- 86–117. Identify residue fields with ZMod N. Subtract the least representative and use uniformizer valuation to characterize reduction by integrality of the quotient.
- 118–143. Reduction is local and surjective by lifting representatives. Map GL by inclusion and reduction, choose a section and invert the full diagonal scaling.
- 144–166. Evaluate the self-dual character on negative residue over N. Multiplying column and normalized row updates realizes both prescribed last vectors, with unit determinant by Cramer.
- 167–194. Lift the simultaneous row-column matrix integrally. Reducing its action on the final basis column or row recovers the prescribed vector when its last entry is a unit.
- 195–224. Up sums these actions with last-entry character before applying diagonal enlargement. Mirabolic fixes the last residue column. Ramification requires a scalar difference per place, trivial in other residues.
- 225–247. Lift residue functions by zero off integral matrices. Integral GL multiplication passes through reduction on both sides and evaluation on included matrices simplifies.
- 248–277. Direct data select the last column, mirror data evaluate the corner character. Last-row data instead select the last row, and gluing pairs that row with the intermediate column.
- 278–308. Sort glued data by intermediate column. Primitive vectors have a unit coordinate at each place. LiftLaw assumes integral equivariance and diagonal row-to-direct transport costing γ.
- 309–336. Residue zero or one means valuation at most exp(−1) after subtracting its representative. Apply componentwise for the last basis vector.
- 337–363. Split by integrality to evaluate a lifted indicator with any equivalent predicate. Specializing gives the last-row valuation tests.
- 364–390. The direct version imposes column tests. For D = diagNInv the product D⁻¹TD leaves the corner and initial block unchanged.
- 391–417. Scaling the other row and column by N and its inverse exchanges the tests. Nonvanishing of a lifted function on g and its inverse certifies integral invertibility.
- 418–447. A mirabolic matrix has nonzero direct indicator. Apply conjugation to it and its inverse to obtain an integral GL representative fixing the last row modulo N.
- 448–476. Write both stabilizers as integral matrices. Their reduced last-column action and injectivity preserve the direct predicate, hence its lifted indicator.
- 477–505. In enlarged target coordinates the inverse target action fixes the final row. Move the source action through the dot product to preserve the corner and mirror character.
- 506–535. Conjugating g gives k preserving the last coordinate of y. The chosen lifts of ky and k times the lift of y differ by a mirabolic element acting trivially.
- 536–562. Reindex the Up sum by k, preserving the weights. Commutants and integral scalars commute with Up. Scalar-equivariant maps transport ramification witnesses.
- 563–587. Up and all its powers thus preserve ramification. Expand any datum factoring through a finite set as a weighted sum of fiber indicators by linearity.
- 588–616. Assemble local invertible matrices sending the last basis vector to a primitive vector. Inverse source and target scalar actions cancel on data, so lifts preserve ramification.
- 617–642. A datum invariant under scalars supported at w kills the difference ψ−xψ by integral equivariance. Apply this to fibers of scalar-compatible maps.
- 643–669. If y vanishes at w, these scalars fix it and cancellation preserves the fiber. Target GL translates a last-column lift to the corresponding transformed column.
- 670–695. Moving right multiplication across the dot product cancels the source action against a transformed character argument. Restrict mirror data to unit corners on ramified input.
- 696–724. Sort by corner and kill nonunit fibers at a zero component. Sorting survivors by column instead identifies each term as a translate of the direct lift.
- 725–749. The weighted sum followed by D is target Up. Sorting by row uses injectivity of right multiplication to replace the row fiber by translated lastRowDatum.
- 750–769. Apply diagonal transport to this row expansion. Comparing with the target formula moves Up through a direct lift at cost γ.
- 770–797. Nonprimitive middle vectors contribute zero by vanishing of the first lift. Transitivity and cancellation between the two actions give one identical mirror-after-direct term per primitive vector.
- 798–826. The intermediate direct lift remains ramified. Convert the mirror lift then commute Up through the first direct lift, multiplying the primitive count by γ′γ.
- 827–855. Set up varying representation spaces indexed by chain length. Induction propagates ramification along every direct prefix.
- 856–882. Moving Up through j direct lifts costs the product of the first j factors. A glued pair sums the column and character composites followed by diagonal action and dᵢ.
- 883–907. Induct on p to replace p glued pairs by 2p direct steps on Upᵖ. Every prefix on the powered input stays ramified.
- 908–936. Push the last Up through 2q earlier steps. Multiplying in the two new γ factors gives the full prefix through 2q+2, and linearity combines the accumulated scalars.

## Lib/Weil/CompactLift/ThetaKernelDefs.lean | 1–421

- 1–29. An abstract kernel converts finite data to jet matrices between Weyl spaces. The definite realization uses theta applied to Schur coefficient polynomials and finite Heisenberg translates.
- 30–55. Polynomial induction pulls out the scale raised to monomial degree, separating matching coefficients and distributing over addition.
- 56–84. Compare coefficients at scale two for the converse homogeneity criterion. IsLiftWeight demands fitting ranks, strict growth and adding full source columns to the determinant exponent.
- 85–107. Form AᵀSκ(z)ξ with polynomial variables for each infinite place. Restrict finite Heisenberg operators to the stable finite part.
- 108–132. The finite pair action preserves this part since its infinite component is trivial up to a scalar. Restrict the representation and inherit multiplication.
- 133–160. Kernel requires a finite-points representation, bilinear jet map, rational equivariance and open datum stabilizers. K only normalizes integration.
- 161–182. Rational source equivariance cancels the form transformation. Intersect its open stabilizer with the source pullback of the datum stabilizer for smoothness.
- 183–203. Normalize class integration by vol K = 1. The target pullback supplies smoothness and the rational weight map passes through the integral.
- 204–232. Linearity follows from integral addition and scalar transport. Right translation g ↦ ga proves lift equivariance. For positive unitary forms conjugating the inverse gives transpose.
- 233–257. Pairing a Schur jet against A and ξ gives one polynomial jet. FitsRanks permits coefficient ring maps and evaluations to pass through Schur entries.
- 258–280. The real action sends ξ by x and A by inverse y in conjugate Weyl weights. Right Schur multiplication contributes the full source-height determinant power.
- 281–301. Express the double sum as yᵀwxᵀ after inverting x. Evaluate both polynomials and combine Schur multiplication with transposed determinant factors.
- 302–328. Scaling every variable scales each Schur entry by the box-count power below target height. Apply the scaling criterion for homogeneity.
- 329–354. Extract that power from the jet series at scale c relative to scale one. The theta coefficient identity assumes both automorphic characters have the prescribed weights.
- 355–380. Separate finite translation of f and real action on the polynomial. Pairing the scaled jet gives the theta identity and defines the concrete kernel map.
- 381–406. Compare coefficients for rational points and identity via theta invariance of the integrated vector. Both expressions retain the same scale power.
- 407–421. All covectors separate the vectors, so cancel inverse target action to prove equivariance. An open product level fixing the datum gives smoothness.

## New/UpperBound/Objects/LiftChains.lean | 1–628

- 1–28. Joint invariance permits a denominator-free double-coset sum when stabilizers vanish. Bounded rank and reduction at chosen places will control automorphisms.
- 29–55. TensorChain orders the latest datum first. Each kernel acts on adjacent groups and maps data to Weyl module maps. Set multiples denote repeated sums.
- 56–82. Compose lifts along varying ranks and determinant exponents. Simultaneous endpoint translation of every tensor factor transports the translated input to translated output.
- 83–102. At length zero the tensor is a scalar. For successors use previous equivariance then last-lift equivariance on simple tensors and extend linearly.
- 103–131. For jointly trivial z-actions take inverse z through j and identity later. Only the j-th factor changes, so its invariance cancels a source translate.
- 132–155. Specialize to pure tensors with level-fixed input. Paired lifts instead compose on adjacent two-factor data, with middle group acting on both factors.
- 156–179. Evaluation after tensor lifting gives a linear test β. Joint invariance tests all such maps against coefficient sums for tuples trivial from m onward.
- 180–205. Class points use representatives before m and given values afterwards. KernelProduct composes the translated jet maps at these points without integration.
- 206–234. Split off the final class by Fin.snocEquiv, updating that coordinate. For free levels and fixed input the jointly invariant sum equals the resulting tuple sum.
- 235–257. Induct on length. Extend each shorter test by the final jet via tensor lifting and move the finite coefficient sum inside the last class integral.
- 258–277. Act at slot j alone to prove right invariance of the combined integrand. Freeness removes class weights. Absorb the final jet into shorter coefficients and reuse joint invariance.
- 278–300. General induction transports any point-dependent property through the kernel product. Specialize to a size estimate with nonnegative step factors.
- 301–329. Multiply the inductive bound using positivity. For set membership require the coefficient sum in A whenever a single linear test gives outputs satisfying the propagated predicate.
- 330–350. Choose a point family ending at p. Each representative tuple defines such a test by tensor lifting the translated jets. The class expansion gives the product of class counts many summands.
- 351–379. Separate the level prime from chosen places above pᵢ. Norm factorization with coprime cofactor gives a bijection between infinite places and those chosen above each pᵢ.
- 380–404. Thus each family has f places. The level congruence gives uniformizer valuation for N, and πN times its conjugate equals N, yielding the same valuation at divisors.
- 405–433. Use the coprime cofactor for πM at either prime. Define chosenGroupOrder using rank rt. Multiplying chosen norms yields Mᶠ.
- 434–459. Identify each residue field with the prime field of order pᵢ. Transport matrix units and multiply the GL orders to obtain two f-th powers.
- 460–483. Chosen level requires trivial reduction. Conjugation exchanges chosen and unchosen places above each prime. Block extension embeds smaller GL products into rank rt, giving divisibility.
- 484–512. Norms identify the prime index and conjugate exclusion gives separation of places. Their range is the chosen set, so πM dividing a ensures principal level inclusion.
- 513–541. For rank ≤ 4nₘ the f norms above either prime beat twice rank raised to degree 2f. Apply freeness and restrict the full chosen level to prime zero for rank ≤ 2nₘ.
- 542–565. Conjugate stabilizers of integral levels into the standard level then reduce. Kernel elements stabilize the free chosen level, proving injectivity and hence divisibility via 2nₘ ≤ rt.
- 566–588. For 0 < |n| ≤ 8m the character power detects chosen places because q₁d divides its local order there and exceeds |n|. Elsewhere the character is trivial.
- 589–608. Compare log x with log x₁ to place q₂ below exp(log B/9). Begin the chosen group estimate by bounding GL by all matrices.
- 609–628. Multiply those bounds to obtain M^((rt)²f), take logs and use the scale estimate ≤ x³². Record the result as a log upper bound.

## New/UpperBound/Seesaw/AdmissibleCombinations.lean | 1–907

- 1–29. Graded lattice bases support finite seesaw calculations. Admissible combinations track support, denominators away from n and conditional bounds over all complex conjugates.
- 30–59. The graded Gram pairs reversed indices with a negative middle norm. Finite multipliers use the intersection lattice determinant. Split squarefree data separate conjugate places.
- 60–84. For odd string length modify the last base vector using the middle vector and π, scaling the string by unitary u. For even length use complementary diagonal factors.
- 85–105. Spanning means agreement of frames up to integral GL. IntegralAway requires norm ≤ 1 at every embedding for primes coprime to n, closed under addition by ultrametricity.
- 106–135. Coefficients have support in A, denominator d and conditional conjugate ℓ¹ bound B. Translation groups impose weighted coordinate integrality outside primes over q.
- 136–162. Split squarefreeness requires N = ππ̄, valuation exp(−1) precisely on P and one elsewhere, excluding conjugates within P.
- 163–189. GluedGram couples the final base vector to the middle with −1. Reversal has a unique fixed point for odd s and none otherwise. Ring maps preserve the formula.
- 190–212. Multiply gluedGram p 0 by gluedGram 0 p blockwise. Split on oddness to verify both diagonal identities and vanishing mixed terms.
- 213–243. Ring maps preserve gradedGram. Reversal symmetry and star-fixed natural entries give hermitianity. Under N = ππ̄ the proposed basis should make the odd distinguished vector isotropic.
- 244–267. Name the triangular basis blocks and string form. Unitarity and the norm factorization cancel the odd final norm, while even length leaves the base identity.
- 268–286. Compute the two mixed blocks from the middle term and cancel paired factors in the string block. Reindex the block product to obtain gluedGram N 0.
- 287–315. Conjugate-transpose preserves hermitianity. Build inverse matrices H(N,0) and H(0,N) over any subring and map the first to the computed Gram matrix, proving unimodularity.
- 316–345. Assign negative signs to the first floor((s+1)/2) coordinates. Combine reversed partners with inverse √2 and normalize the middle by inverse √N for N positive.
- 346–365. Reversed distinct indices have opposite signs and the middle is negative. Expand frame columns with real entries to reduce the Gram equation to a single sum.
- 366–391. Middle norm is −1 and mixed terms vanish. Off centre only equal or reversed columns can meet, giving sign or cancellation. At N = 1 check unitarity entrywise.
- 392–417. Count string negatives and choose a permutation realizing any prescribed matching sign vector. Adjoin the identity on base coordinates and reindex to obtain the required congruence.
- 418–443. If c divides dqᵏ then d/c is integral away from q by taking norms and treating c = 0 separately. Places above a coprime prime avoid q.
- 444–469. Express the finite multiplier as an algebraic character on the saturating determinant. Local integrality lets the identity saturate too, giving determinant valuation one.
- 470–494. The weighted automorphic character also has norm one above l. Every embedding picks a place where the determinant is a unit, making the product trivial.
- 495–518. An admissible combination is a finitely supported scalar sum with controlled coefficients. A finite sum meeting the bounds uses the indicator extension of its coefficients.
- 519–543. Single coefficients with conjugate norm ≤ 1 give size one, including coefficient one for any denominator. Substitution requires dd′ dividing e and conditional B|B′| ≤ C.
- 544–569. Choose inner expansions on outer support and sum their scaled coefficients. Support stays inside A′, clearing e factors termwise, and the triangle inequality allows exchanging the two norm sums.
- 570–590. Apply inner then outer size bounds and linearity of linearCombination. Unit-cost substitution preserves bounds and linear maps retain the coefficients.
- 591–606. Scalar stability follows by linear mapping then unit-cost substitution. Zero and finite-order scalars qualify since every image of a root of unity has norm one.
- 607–633. Replace vectors by root-of-unity multiples without loss. For a bilinear map expand the first variable then substitute the second, giving denominator dd′ and size B|B′|.
- 634–654. At a prime coprime to n, multiplying by d places the sum in any valuation-ring module containing its generators. Rescaling by normUnit targets denominator one.
- 655–680. Use coefficients dr for size dB when d ≠ 0. Their sum equals the normalized vector unless aC vanishes, when scalar stability handles zero.
- 681–705. For m paired inputs the pure tensor costs dᵐ and |B|ᵐ. Start with the zero family representing the empty tensor and apply bilinearity at successors.
- 706–734. Updating coordinates 2m and 2m+1 preserves earlier factors. For moved vacua factor the multiplier as cC and require support containing g(x+z) for lattice z.
- 735–762. The subgroup of lattice vectors retained by g has index equal to the multiplier norm squared. Expand over this finite quotient and combine Heisenberg translates with a phase.
- 763–788. Index many coefficients c/index have total conjugate norm ‖σc‖. Use assumed cleared integrality and absorb the finite-order phases.
- 789–813. If gq belongs to the modulus, multiplicativity of absolute ideal norms makes the residue-vector count divide N(g)^rank times a q-power.
- 814–841. For dq reducing to zero, generator division is integral after multiplication by dq. Conjugate the supported vector and cancel q at places away from q.
- 842–865. For the Schrödinger expansion lift residue vectors, identify character values as roots of unity and control translates by conjugate d. The count divisibility clears the averaging denominator.
- 866–883. Each point indicator acts by a size-one Fourier average on the projected vector. Expand Ψ in point indicators and substitute to preserve the conditional bound B.
- 884–907. Specialize d to the integral adelic image of g. Membership of gq in the ideal supplies the reduction condition, with denominator N(g)^rank unchanged.

## Lib/Weil/CompactLift/DefiniteThetaLift.lean | 1–351

- 1–27. Compare analytic theta integration with algebraic jet lifting for strictly growing definite ranks. The proportionality constant may vanish and the level normalization divides by an index.
- 28–54. Parameters may list doubled entries in any order. The stated comparison uses Taylor coefficients against Schur polynomials and leaves the constant unspecified.
- 55–78. Mapping both parameter images through f preserves equality. FitsRanks reduces the target open column sum to the source sum including full-height columns.
- 79–102. Consequently the first n shifted target entries match the source and are positive. Later entries form an arithmetic progression because the remaining sum is empty.
- 103–125. Reindex the tail by p−n and unite the ranges. Correspondence gives injectivity and target membership. Conversely the gaps and positive source shifts settle the sign conditions.
- 126–151. Matching supplies local highest-vector uniqueness. The staircase exponents vanish between ranks for positive sign by FitsRanks and vanish identically for negative sign.
- 152–173. Order rows and columns by decreasing parameter. Uniqueness makes each joint harmonic a scalar times a product of leading minors. Combine these scalars with a determinant evaluation.
- 174–204. Apply Schur multiplication to the permutation evaluation vector. The Gram-paired coefficient produces transposed minors, yielding the harmonic identity. For nonzero jet scale seek one factor uniform in characters, levels and inputs.
- 205–226. Divide by c to the box count and by source Weyl dimension. A product level fixing the finite datum fixes its integrated vector and ensures automorphy in the first variable.
- 227–250. Express theta as a highest-vector coefficient using the scaled jet. Replace integration by the class integral and move the target linear form outside, obtaining the index factor.
- 251–271. Algebraic coefficients are rapid on definite groups, giving integrability of both products. Integral additivity then proves linear-form addition.
- 272–297. For nonempty ranks and nonzero scale seek one target functional per polynomial and source functional, uniform over twists. Choose standard parameters by finite numberings.
- 298–321. Parameter correspondence gives the harmonic edge. Induct over the span of translated highest coefficients. For a generator use real convolution and integrate the scaled inverse translates of the target functional.
- 322–351. Transfer the source translate to the form and substitute proportionality under convolution. Compactness gives integrability. Finish span induction by zero, integral addition and scalar multiplication.

## Lib/Weil/Seesaw.lean | 1–741

- 1–29. Families share real weights and an edge polynomial. The goal is uniform convolution and pairing identities independent of finite data, with separate-character and shared-tame formulations.
- 30–59. Matching on a spanning set transfers proportionality of periods to transposed lifts. Edge hypotheses supply cuspidality, nonzero doubling integral and convolution control in both directions.
- 60–83. KernelPair selects the parameter or its negative by a Boolean flag. Modular data combine a real polynomial with a residue matrix function.
- 84–105. Use chosen form lifts forward and on the swapped kernel for transpose without conjugating. At integral points an indicator moves by inverse target and source reduction.
- 106–128. Invertibility cancels both matrix factors to identify the transformed singleton, leaving pairChar. Conjugate kernel pairs require order-zero cuspidality and complex conjugacy upon toggling.
- 129–159. EdgeFamily fixes weights but allows a shared tame part varying by index. Large gap persists under negation, giving cuspidality and conjugacy by the discrete-series kernel identity.
- 160–178. For nonempty spaces derive the source gap by swapping and negating the match, the target gap directly. The joint harmonic realizes the real edge.
- 179–203. Define forward and transposed pair lifts with characters given separately and the same modular datum. The transposed integral uses a swapped kernel.
- 204–228. IsPairEdge permits different tame parts with fixed weights. Placewise joint harmonics for target and negative source give an edge after renaming variables and multiplying.
- 229–257. Forget the shared tame condition to obtain a pair edge or rewrite by conjugate opposite types. The edge and its swap give source and conjugate-target cuspidality.
- 258–286. Instantiate the two character weights separately. The Schrödinger datum belongs to the finite part, supplying forward and swapped arrows on conjugate types.
- 287–317. Double conjugation gives a swapped arrow for ordinary types from a starred edge. A common real action provides one compactly supported convolution for every finite datum.
- 318–343. Rewrite bilinear averages as Petersson products using the conjugated first form. The convolution formula yields one double-integral scalar. Cuspidal kernel pairs give rapid decay.
- 344–361. Specialize the pair arrows to families and rewrite conjugated kernels as opposite flags for transpose.
- 362–391. Bundle both arrows and inherit one convolution for all modular data. The paired comparison seeks a scalar independent even of spaces and moduli.
- 392–421. Conjugate the forms to apply the edge Petersson scaling. Adjointness identifies the paired lift with the transpose inner product, leaving the conjugate of the scaling factor.
- 422–447. Relabel a moved space by a sign-compatible equivalence. Vector evaluation commutes with relabelling and identifies the two base lattices.
- 448–466. Reindex Euclidean sums to preserve first minimum and height. Rapid decay times a moderate weight is integrable and the translated pullback of the other form is bounded.
- 467–487. Define the bilinear period on the source quotient with real translation after comparison. Integrability permits adding in either variable and scalars pass through.
- 488–519. Extract conjugate pairs at both endpoints. Rapid decay on the two quotients gives product integrability for the weighted swapped kernel.
- 520–545. Regard the integrand pointwise as a continuous functional of the Schwartz datum. The product integrability estimate applies at each datum.
- 546–574. Integrate functionals and compose with the modular datum map, then apply Fubini. For real translates combine compactly supported α with rapid weighted integrability and bounded target forms.
- 575–597. The single-pair identity assumes weighted kernel equality under the comparison maps and that the Q-lift equals the α-convolution of U.
- 598–619. Exchange both integration orders, expand convolution and use the kernel equality pointwise after multiplying by both forms. Family matching adds proportionality for every real translate.
- 620–641. One Q and families of finite data and moderate weights witness matching. The period scalar may depend on the translate but must work across all family indices.
- 642–669. Given two edge families and spanning by matched polynomials, seek one scalar for the transposed period sum at the specified translate, using opposite types on the second edge.
- 670–694. Combine weighted double-integral functionals into a continuous map L to families. The inverse image of the line through c is closed, so density reduces membership to matched polynomials.
- 695–719. For each match choose proportionality factors by translate and a uniform averaging function. Integrability and the single-pair identity allow summing under the integral to get the averaged scalar.
- 720–741. Translate the swapped lift by moving r onto the real datum using common weights. Evaluate L at this translated Fock vector and extract the scalar from line membership.

## New/UpperBound/Objects/Columns.lean | 1–1012

- 1–29. Compose m definite theta lifts followed by restriction to Yₘ. Distinguish a weighted restricted chain from the composite using gluing at N for each pair.
- 30–55. Stage-independent column counts and chosen-level reduction support the construction. The modular Schrödinger calculation aims at gluing with no extra constant.
- 56–86. Two scalar actions on Hom depend only on ν′/ν. Factoring pairChar leaves the trivial-character action with this ratio on the target.
- 87–111. PoleColumn places −y/N in the last column on P. PoleRow uses the conjugate in the last row and vanishes away from conjugate places.
- 112–136. Sum tensor Heisenberg actions indexed by residue vectors. Restrict the vacuum projection to finite data and normalize the local determinant character by |det|^(−k/2).
- 137–159. Read adelic matrix entries on P for the bilinear Schrödinger operator. Embed GL by split places and recover the original matrix by evaluation.
- 160–182. The diagonal scaling has last entry N at selected places and one elsewhere. Embedded matrices have controlled support and P excludes conjugate pairs.
- 183–208. Integral invertibility on P passes to conjugate places above N. Reducing Nu to c is equivalent to integrality of u−c/N after restriction by idem P.
- 209–233. Restrict an integral norm-one scalar supported on one pair to obtain a unit with conjugate inverse. Away from the chosen component it reduces to one, and embedding recovers the scalar.
- 234–260. Reorder integrality quantifiers and identify residue maps to rewrite the local lift as a residue datum. This gives Schwartz–Bruhat regularity.
- 261–277. For invertible g,k the substitution k⁻¹Tg is the inverse Hom action on vectors after split embedding. Composition preserves Schwartz–Bruhat regularity.
- 278–307. Apply the supported Weil action to the Schrödinger datum. Besides substitution it contributes target determinant character at rank n divided by source character at rank n′.
- 308–329. Identify the scalar by simplification. On integral GL the determinant is a unit, so unramified base change and the unramified splitting character give trivial determinant factor.
- 330–354. For diagonal scaling the local determinant is N or one independently of dimension. Squaring shows the square-root norm factor has N-adic size at least one.
- 355–374. Write the embedded absolute value as a product of character norms and reciprocal powers. Increasing the exponent decreases the result. Factor full scaling over complementary subsets.
- 375–401. When Nz is integral its reduction uniquely specifies the subtracted simple pole. Conversely such subtraction implies integrality of Nz. Conjugate-disjoint support kills the pole times its conjugate.
- 402–428. Two split choices P and S have equal conjugate-closure idempotents. Seek one residue class matching simultaneous pole subtraction from t and conjugate subtraction from s.
- 429–455. Combine t on P with conjugate s on its partner set. Switch integrality of both components to S and apply unique pole subtraction to obtain complementary diagonal conditions.
- 456–483. Choose the matching class coordinatewise for the last column and row. The diagonal factors p and N+1−p multiply to N and encode the two enlarged supports.
- 484–507. Expand indicator actions and retain the unique class. Products of integral differences and the reduced corner yield congruent additive phases. The same conditions identify the vanishing cases.
- 508–532. Applying doubleLiftGluing to projected data should yield a sum of last-column and character tensors in any split model, with scaling on complementary parts of P.
- 533–552. Equality of tensors of functions follows by separating evaluations and the pointwise gluing identity. Check support of the poles and form the tensor map applying the model.
- 553–578. Inject into the ambient tensor product. Translated box indicators act on vacuum projections, identical for P and S by closure equality, so the tensor identity gives exact gluing.
- 579–603. Nonzero πN gives a finite set of prime divisors. Its norm relation and the congruence for N select exactly one of each conjugate pair above N.
- 604–629. Verify split level from residue size, uniformizer and pair coverage. A bijection from infinite places counts f divisors since πN membership implies N membership.
- 630–650. Intersect chosen level with last-row congruence modulo πN. Principal level πMπN lies inside, supplying openness, and chosen-level containment supplies integrality.
- 651–662. Choose the final Y index equivalence by cardinality, giving |Yₘ| = nₘ−1. Positivity restores the last X coordinate for |Xⱼ| = nⱼ.
- 663–687. The diagram weight recovers lift rows. IsBranchingMap requires an integer matrix intertwining diag(g,z) over characteristic-zero fields up to the product of branch powers.
- 688–713. Also require complex spanning and squared norm factor exp(x⁷⁰). Bound relevant Y boxes by fnₘ²Δ using at most nₘ heights and Δ columns each, then compare logs.
- 714–741. Split X counts into shortened and kept parts. Vanishing below k and at final Y height gives the branching hypotheses. Rewrite the exponent by lost boxes and apply the box estimate.
- 742–765. Choose the integer branching matrix with these properties. Stage zero is free by chosen-level containment. Source forms are level-fixed, whereas FormX allows smooth algebraic forms at each stage.
- 766–794. Border by diag(g,1) after relabelling. Restriction applies the branching matrix and the product of conjugate πN embeddings raised to negative branch exponents. Block entries give continuity.
- 795–818. Pull back the open stabilizer along borderU. Rational equivariance follows from compatibility of block embedding and the branching law with z = 1.
- 819–840. Rank growth, missing intermediate columns and the last-entry formula supply IsLiftWeight with next half-rank minus κ. Define the standard Hom space for the step.
- 841–863. Rank twist the chain character of weight −κⱼ₊₁ at both ends. These weights instantiate thetaKernel with source levelX and scale πM times jetScale.
- 864–891. Translate normalized integral vacua by a tuple of adelic matrices. Sum the associated chains with finitely supported coefficients, restrict at m and write m = 2ϱ+2.
- 892–918. Group successive data in pairs and apply the pole gluing operator at πN divisors, with conjugate support for the second factor.
- 919–944. Admissible translations become integral away from q after conjugate πM scaling. ChainTensor has ϱ+1 pairs, with joint level action trivial at the endpoint. Form glued vacua and plain sums.
- 945–964. Glue termwise. Chain data vanish in translation coordinates outside Mq, have coefficients integral away from q, require conjugate size ≤ M^(3fmnₘ²) for empty Q and impose glued invariance.
- 965–988. Extract admissibility from the support intersection. Transport final restriction along equality of stage indices and lift paired tensors linearly from the initial form.
- 989–1012. CompositeLift restricts the glued chain. Weak data instead use ordinary joint invariance, allow translation denominators over N without vanishing restrictions and impose exp(x⁶⁰) only for empty Q.

## New/UpperBound/Size/ClassCount.lean | 1–190

- 1–28. Encode standard genus classes by a short basis Gram matrix G and product GX with a bounded rational approximation. Both matrices must have integral entries and together determine the class.
- 29–54. Triangle inequality bounds product entries by rank times both bounds. Take short-basis constant c = 6N(fr)² and approximation bound (2f)²N.
- 55–81. The Gram bound rc² is ≤ c³. For GX the two rank factors and approximation bound contribute 4N(fr)² ≤ c.
- 82–107. If gY and gZ are integral, unitarity expresses YᴴZ as an integral adelic product, hence algebraically integral. For equal Grams require A′A⁻¹ integral.
- 108–134. YY′⁻¹ is then a rational isometry and the remaining transition belongs to standard level. Choose short bases using nonzero N in the different.
- 135–160. Approximate A⁻¹ entrywise modulo integral adeles. Integrality of A′(A⁻¹−X) gives AX integral on the diagonal case, yielding integrality of both encoded matrices.
- 161–190. Equal codes recover X by cancelling G, so the transition is integral and classes coincide. Count 2r² algebraic integers bounded by c³ to obtain (1+2c³)^(4fr²).

## New/UpperBound/Objects/Rows.lean | 1–874

- 1–28. Y and W support the rows. The target staircase controls cuspidality, chosen-level forms carry the good projection and a negative centre supplies descent correspondence.
- 29–53. The tame modulus avoids MN and its conjugates. Identify Bessel indices with κ plus a string by putting z in the middle and reversing the dual half, checking injection and cardinality.
- 54–81. Compare ϱ with m/4 and m for both log bounds. A twist place or its conjugate contains the product norm because its own norm divides it.
- 82–109. Coprimality excludes πM and N at those places. This gives injectivity and conjugate separation of the combined level places for the chosen-power modulus with optional Q.
- 110–138. A positive exponent includes a chosen prime above p₀. The modulus generator of (πM) defines chosenIdele with valuation determined by ideal multiplicity.
- 139–162. Outside chosen places the generator equals one. Divide Weil α by its conjugate generator for ideleA. The principal πN idele satisfies split squarefreeness by local valuations.
- 163–188. Raise ideleA divided by its conjugate to the rounded-up remaining half-length. Index Y before m by X plus the shrinking string, using the Bessel bijection at zero.
- 189–214. For j ≥ m use the positive signed space. Earlier, the grid negative count matches the string signature, giving complex frames invertible because the sign matrix squares to identity.
- 215–239. Orthonormalize the unimodular finite lattice, then multiply by an integral unitary lifting the inverse chosen reductions. Assemble adelic frames and verify identity reduction of the correction.
- 240–267. Choose spaceY and extract standardness from m onward. Earlier stages retain the graded Gram and the basis up to the prescribed integral correction.
- 268–293. At m install standardness. W is diagonal with signsW. Integral lifts act on principal-level target forms through chosenGL, and goodForms is the range of e₀.
- 294–319. Target dimension is the finrank of good forms on Y₀. The descent pair numbers positive coordinates forward and negative ones backward, clipping target differences against the inserted block endpoints.
- 320–345. Use the lift character of weight −wⱼ, trivial tame part outside level places, and positive t for rank increase. Next define the Y-chain levels and point data.
- 346–372. Include Yⱼ as the left summand. On Q the chosen-character factor disappears. LevelY fixes all chosen and twist reductions, hence lies inside chosen level.
- 373–398. PointDatumY selects the inclusion matrix modulo the first twist modulus and vacuum elsewhere. Rank twists of the chain character define the kernel with common tame part.
- 399–425. For compatible reduced actions check inclusion invariance modulo the product by reduction at every place. Multiplication by the inclusion matrix extracts the required columns.
- 426–452. Cancel the target action and express the datum using the Fock vacuum. Tame support reduces pairChar to a product of determinant ratios and singleton equivariance gives the result.
- 453–477. Wₘ is standard since posRank reaches r. The target parameter gap on Y₀ is inherited from the grid origin.
- 478–503. Reuse injectivity and parity for W. Opposite signs straddle −wⱼ with a half-gap margin. Since 500r³ ≤ halfGap the gap gives cuspidality of order halfGap.
- 504–533. The open chosen level and cusp kernel imply finite-dimensional principal forms. For j ≤ m use r+jt to bound Y rank by nₘ.
- 534–556. Reconstruct the sorted final HC entries from the weight and standard block. Grid injectivity leaves occurrence to check. Even m removes lowering and monotone ranks bound positions.
- 557–578. Head entries retain their positions. Tail target i lies at nᵢ−1 and block entry b lies at nᵢ+b. The descent target index sum has rank r+t.
- 579–605. Count interval predicates by attaching Fin bounds and using basisNumber. Target values decrease strictly in that numbering. Negative W entries occupy [posRank,r), of size m−j.
- 606–626. Above positive rank only reflected minus columns contribute. Extend the sum by zeros below that cutoff and reflect indices to obtain the full minus-column sum.
- 627–651. Write a = posRank. Propose a list r−2a+2ℓ by inserting the t-string into the shifted target and subtracting t from later indices.
- 652–679. Half-gap separation resolves all clipped differences. Above the string only plus counts contribute, within it no columns occur and below it the reflected minus counts govern the steps.
- 680–702. At a the minus-column sum cancels the determinant exponent. Odd t fixes the remaining value, determining the list by its steps. Restrict grid centres to the single down centre −wⱼ.
- 703–724. With the centre present all signs are positive. For W without insertion the lowering vanishes and the basis numbering identifies the stem image of rank r.
- 725–753. The missing centre counts exactly indices at least posRank by half-gap separation. Odd r,t simplify the shifted V list after subtracting 2u−1, u = m−j+wⱼ−⌊r/2⌋.
- 754–779. The occupied singleton has lowering one. Verify rank r+t and positive signs, then transport the shifted V image through its HC parameter equality.
- 780–803. Identify the three ranges with stem, block and remaining stem. In reverse keep early indices, shift late indices by t and put block position b at posRank+b.
- 804–833. Restrict grid separation and verify the cubic bound for r and r+t. Insert the down block then shift by u to restore V and make the first character weight m−j.
- 834–857. FitsParams uses correspondence and sign-specific numbering. Count larger basis numbers for negative coordinates and smaller ones for positive coordinates using strict decrease.
- 858–874. Count a positive and m−j negative coordinates. Beyond each cutoff the respective clipped column difference is nonpositive, giving zero by natural conversion.

## New/UpperBound/Objects/CharactersAtLevel.lean | 1–200

- 1–27. The level argument uses unramified characters to slide a scaling to the source of a tensor chain. Fixing one factor then obstructs ramified input.
- 28–51. Above N both the place and its conjugate avoid Q by coprimality and avoid the chosen set. Their trivial tame factors imply unramified rank-twisted base change.
- 52–76. Even X rank cancels the splitting-character correction in spaceChar after rankTwist. Equal source and target scalings act trivially on Hom.
- 77–107. At a split πN divisor, unramified determinant characters are trivial on compact scalings. Kernel equivariance thus transports scaling and, by subtraction, each scaling difference.
- 108–129. Fixing the datum by the target scaling alone fixes the lift. Its difference vanishes. The tensor version only requires invariance at one specified slot.
- 130–157. Move this isolated action back using diagonal triviality at every step. Linearity in the starting form cancels the two terms. Ramification is defined by zero sums on generator orbits.
- 158–182. Express a ramified source form as a difference for the chosen generator. For paired data the hypothesis is fixation on the second tensor factor at some i < p.
- 183–200. Regroup into 2p factors. Only position 2i+1 acts nontrivially and the hypothesis fixes that pair. The single-factor vanishing theorem applies via lift_ofPairs.

## New/UpperBound/Objects/RowChain.lean | 1–457

- 1–30. The Y chain maps principal forms to algebraic forms of prescribed final level and character. Equivariance uses the distinguished size-r block and the subsequent t-blocks.
- 31–59. Number blocks recursively by retaining old numbers and assigning the last number to each new block. Induction identifies zero with the first-block image, which gives nonemptiness.
- 60–86. Define Y forms by the parameter type and integrate the joint harmonic with the inclusion datum. Correspondence before m is the grid right step from (0,j).
- 87–116. The harmonic edge and finite-part property supply forward and swapped arrows, the latter using conjugate target and source types.
- 117–143. Normalize liftY by the standard-level index. Final residue level means identity at chosen places and block upper triangularity at twist places.
- 144–168. Every component is parabolic because chosen components are identity. Pull the residue subgroup back to the final adelic level.
- 169–191. Compose lifts on principal forms and convert through the final HC identification. Reindex old diagonal blocks into the larger matrix to preserve their determinants.
- 192–217. Factor a triangular determinant into the upper-left determinant and final block determinant. Compatible reductions of adjacent levels allow translating through a single arrow.
- 218–233. The integrated inclusion datum scales by the product of tame determinant ratios. Apply form-lift equivariance and commute this scalar with the normalization.
- 234–258. For triangular reductions seek the principal action of chosen block zero and a product of tame characters on every later diagonal block. Induct on chain length.
- 259–286. At zero use the reduction lift action. For successors the upper-left blocks remain triangular and invertible by determinant factorization. Vanishing below them gives inclusion compatibility.
- 287–315. Cancel the upper-left determinant character to isolate the final block. Lift the smaller reduction family, invoke induction and combine scalars by linearity.
- 316–343. At length m transport translation through the linear equivalence to algebraic forms. The principal action and diagonal character product survive this conversion.
- 344–364. Define lastLevelChar by composing evaluation, parabolic block homomorphism, determinant and tame character and multiplying over places and positive blocks.
- 365–389. For an element of lastLevel, extract its parabolic reductions and show block zero at chosen places is identity by restricting the identity matrix.
- 390–413. Apply the chain law with s = 1 and recognize the character product. Restrict the codomain to level forms and choose a lift of the first-block extension.
- 414–435. To intertwine chosenGL, take reductions diag(s,1) at chosen places and identity at Q. Outside block zero all rows are standard and the first submatrix recovers s.
- 436–457. Such rows imply triangularity and identity on all later diagonal blocks. Their tame factors multiply to one, yielding equivariance under firstBlockLift.

## New/UpperBound/Seesaw/GluedLevel.lean | 1–165

- 1–26. For a grading spanning the glued lattice, identify congruences in the smaller unitary group sufficient to preserve the lattice and reduction levels.
- 27–52. The embedded difference from identity factors as RᴴMR with R integral. For odd string length scale the last row of h−1 by π⁻¹ and its last column by conjugate inverse.
- 53–77. Extract R from the integral basis change. Conjugate into rational coordinates and multiply by the Gram matrix, leaving only the h−1 block on X plus its distinguished point.
- 78–102. Restrict the finite frame to those rows, yielding the scaled R. Substitute the inverse frame from orthonormality and split on parity to get the claimed factorization.
- 103–128. At every place π or its conjugate is a unit. Unitarity lets last-row congruence absorb both divisions, giving standard level. Trivial reduction means all differences have valuation below one.
- 129–148. For auxiliary places disjoint from P with conjugates also outside P, combine the standard-level result with entrywise smallness of the original h−1.
- 149–165. Both inverse scalings are units there. Integral R and its adjoint preserve strict smallness termwise and ultrametricity carries this through the two matrix sums.

## New/UpperBound/Seesaw/EdgePairEvaluation.lean | 1–1199

- 1–25. The planned reduction separates the finite zero term, then treats consecutive lifts with decreasing strings, allowing the second string to stay empty at the end.
- 26–52. Middle and last pairs use one or zero hyperbolic planes. Recall the adelic splitting, its averaging map and the α normalization of finite translations.
- 53–78. The finite model is spanned by translates of the vacuum. The announced support calculation will express the finite zero term at the vacuum using a self-dual lattice.
- 79–103. Integrate against the real vacuum moved by an adapted point. Factoring its finite inverse before real projection rewrites this operation via the full Weil action.
- 104–123. Test on the vacuum moved by the adapted finite component. The slice at zero gives a nonzero scalar times the target vacuum, whose norm excludes vanishing.
- 124–155. The parabolic law retains the inverse determinant character. For finite-part preservation, apply the mixed slice law on translates, extend over the span and drop real projection there.
- 156–181. Translate a pure tensor, undo both components of the adapted point and use its bounded real map. The resulting real vector is independent of the finite input.
- 182–198. For z = iw + kb isotropy gives matching semicharacters. Commuting finite translation through integration and evaluating the mixed law leaves translation by w.
- 199–218. For periods Mx and MM′ᴴ = 1, seek a lattice correction M′l to a translate with nonzero image. Rescale M′ᴴk to an integral primitive matrix with integral left inverse L.
- 219–242. Isotropic periods fix the input and disappear under evaluation. Their commutator with the translate fixes a nonzero vector, forcing trivial character and hence integrality of v = (kt)ᴴy.
- 243–271. Adjointing the left inverse gives l = Lᴴv and cancels the rescaled projection. Define the quotient lattice by existence of integral lifts iw + kb and check additive closure.
- 272–298. With zero dual-frame coordinate, expand the finite frame vector. Projecting the adjoint frame identity onto its blocks reads off the dual and quotient coordinates.
- 299–324. Orthogonality kills the dual coordinate. Specialize the support lemma to identity matrices and vacuum periods to obtain y = iw + kb + l with integral l.
- 325–350. Adding a lattice vector changes a vacuum translate by a finite-order character value. Shift by −l then use the frame law to reduce translation to w up to this phase.
- 351–375. If the vacuum image vanished, support and the phase formula would kill the spanning translates. Every quotient-lattice translation fixes that image by lifting to an integral period.
- 376–398. For representatives of gΛ modulo its intersection with Λ, pull back through g. Equality modulo Λ ∩ g⁻¹Λ becomes the original representative condition.
- 399–424. Unique representatives give a bijection for reindexing the vacuum formula with nonzero multiplier divided by its squared norm. For B = ig + kc, Bᴴ takes iw + kb to g⁻¹w.
- 425–455. Integral B lifts the entire lattice gΛ into the quotient lattice. Applying its integral adjoint to a lift proves reverse inclusion via the g⁻¹ membership test.
- 456–483. Decompose identity as radical times Levi times adapted point. The inverse adapted point applied to i has form ig + kc and its finite columns are integral.
- 484–510. Thus the quotient lattice is a unitary image of the standard one. Pull back through g and use pairing invariance to transfer the self-dual character criterion.
- 511–538. Self-duality gives equality from containment of a unitary image alone. The squared norm of the nonzero finite multiplier witnesses nonzero relative index.
- 539–566. Transfer finite index to the quotient lattice. Its fixed finite vector lies on the moved vacuum line, and nonvanishing plus the reindexed expansion yields a nonzero scalar times the representative sum.
- 567–586. For integral B, allow zero coefficient when evaluation vanishes. Otherwise decompose the input translate into quotient, isotropic and lattice components and obtain a first phase.
- 587–610. The projected vector gBᴴy differs from w by a quotient period, adding only another finite-order phase. Introduce the triple Weil action on data for graded spaces.
- 611–638. GradeZeroPart records an index injection onto weight zero, a supported rational isometry there and opposite-weight support for the ambient Gram matrix.
- 639–667. Direct-sum group elements act block diagonally in rational coordinates. The Gram matrix intertwines positive and negative projections by checking each entry against the weight condition.
- 668–688. Conjugation by the Gram matrix forces the inverse to vanish on pairs of positive indices. Equal traces of the two projections give equal cardinalities.
- 689–714. Build isotropic frames from positive basis columns and their images under the inverse Gram matrix. Check duality and orthogonality to the weight-zero inclusion using support.
- 715–739. Count indices by sign, identifying zero indices via the injection. For Hom, even target weights and odd source string weights restrict weight zero to maps from X′ into the zero part.
- 740–766. Check the Kronecker inclusion against the Hom Gram matrix. Stack the adjoint of the first string map with the second map, extract finite coordinates and verify definite groups fix string maps.
- 767–791. Consecutive strings start odd, decrease by truncated subtraction and share the first two generic constants. Double lifts add a hyperbolic decomposition of weight zero and even total outer dimension.
- 792–815. Require a determinant-preserving last-group map and equivariant inclusion. Designated grade-one columns alone contribute on zero rows, through second plane vectors scaled by the generic constant.
- 816–840. Truncated subtraction gives even middle length and even outer grades, including the empty last string. Thus Hom has zero part from X′ into the stated hyperbolic sum.
- 841–858. Compose splittings to remove nonzero degrees and plane targets. Translate joined data by the finite stacked map, apply the finite zero term and invert arrowTensor on its range.
- 859–882. For two finite inputs, preservation of the finite part justifies cancellation of the left inverse. State the general zero-term law for actions supported in weight zero.
- 883–903. Model the positive columns by two block diagonals acting by g over negative source grades and transposed inverse h over positive targets. Begin checking agreement and degree constraints.
- 904–928. Exactly half the middle string has negative weight, determining the g determinant power. Use the intertwining hypothesis for the remaining rows and state the scalar cancellation for tripleWeil.
- 929–953. Factor through the zero grades then remove the planes. The extended action fixes their isotropic frame, so the latter zero term contributes the middle determinant character raised to the plane count.
- 954–976. Combine the two factors and rank twists. Splitting dimensions, middle indexing and parity match the exponents additively. Reindexing and the given intertwiner supply the action hypotheses.
- 977–998. Finite equivariance assumes the last embedding maps (1,k) to (1,k′). The tensor factors then transform under the two definite edge actions sharing the middle point.
- 999–1023. Trivial infinite components commute with integration. Apply the full intertwiner, recover the finite stacked translation and commute it through each edge action using invariance of string maps.
- 1024–1049. For initial odd length other than one, the outer string midpoints and both definite blocks exhaust grade zero. Use a singleton plane index.
- 1050–1066. The midpoint norms N and −N make their difference divided by 2N and their sum a hyperbolic basis. Verify support and opposite grades by expanding the graded forms.
- 1067–1081. Keep the last definite action unchanged. Select the middle grade-one column at half the last string length and use reversal and the adjoint formula for the stacked entries.
- 1082–1103. When the initial length is one both later strings are empty. Every index has grade zero. Add the lone string vector scaled by p⁻¹ as the final definite coordinate.
- 1104–1128. The norm identity p times its conjugate equals N gives unit norm. Extend the last action by identity, preserving determinant. There are no grade-one columns and the stack vanishes.
- 1129–1153. For k below m grade Yₖ by a string of length 2ϱ + 1 − k. The imaginary different generator and j make the common nonzero generic constant conjugation invariant.
- 1154–1179. Give the standard endpoint an empty string and constant one. Use the middle evaluation below ϱ, the last at ϱ with the norm identity for π, and zero beyond.
- 1180–1199. Record M raised to f times the squared final rank. Translate each point datum by adjacent finite points with the next chain character, then evaluate the joined consecutive pair.

## New/UpperBound/Objects/PoincareMap.lean | 1–259

- 1–27. The Poincaré map should represent a Bessel period in principal-level discrete series forms. Specify the source function using the generic character, inverse infinite action and Weyl functional.
- 28–48. In finite dimension completeness allows Riesz representation of a conjugate-linear form after conjugation. Inner symmetry recovers the desired orientation and inner extensionality gives uniqueness.
- 49–69. Invert the flipped inner-product equivalence and compose with a family of functionals to obtain a linear representing map. Evaluation follows from inverse cancellation.
- 70–98. Sum right translates over K modulo its intersection with J. Left multiplication permutes classes and changes chosen representatives by right factors in J, giving K-invariance at level J.
- 99–120. Against a K-invariant factor, every translated product has the same quotient integral. L² integrability justifies summing, producing the relative index multiplier.
- 121–150. Compactness of the rational Bessel quotient and continuity ensure integrability of the equivariant product. The odd initial string makes the source function equivariant.
- 151–171. Integrate the source against the conjugated target translated by (g,1). Verify linearity in the source and conjugate linearity in the target by distributing through integrable sums.
- 172–190. The period evaluation is definitional. Apply the Riesz map in the principal-level space, with any positive normalization change of Bessel measure absorbable into the functional.
- 191–210. The Petersson identity follows directly from representation. Test against every target and move constants through the integral to prove scaling in t.
- 211–236. For a form of conjugate type and level J, assume a finite quotient of the chosen level. Conjugating its level trace produces a valid principal-level test vector.
- 237–259. Convert the index-weighted product integral into the trace pairing, then a Bessel integral. Expand the trace and interchange the finite sum using integrability of each translated product.
