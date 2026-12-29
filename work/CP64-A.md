## New/UpperBound/Objects/LabelsAndIndexTypes.lean | 1–427

- 1–28. The good projection combines local labels in the two-prime group algebra. Its stated annihilation property singles out a nonzero hyperplane functional and a character killed by q₂.
- 29–56. At finite k a primitive label is irreducible and admits a root in the algebraic closure generating order |k|^r−1. The label already supplies monicity, squarefreeness, degree and nonzero constant.
- 57–84. The root order bound gives |k|^r≥2. Scale roots by an M-torsion unit via a polynomial equivalence. For p dividing the unit’s order d, pd divides d² and hence M².
- 85–112. Since M² divides q−1 dividing q^r−1, multiplying the primitive root preserves order. Frobenius conjugates multiply to its geometric-sum power, of order q−1.
- 113–140. The same exponent works on every root. Allowed labels exclude roots among M-torsion elements in their base field, without requiring irreducibility.
- 141–168. Good tuples filter the product of monic degree-r sets by universal allowedness and one primitive witness. Label monicity and degree discharge the ambient membership test.
- 169–196. BlockIndex appends T recursively to S, keeping the first inclusion by successive left embeddings. Induction starts the equivalence with α ⊕ Fin j × T from S ≃ α.
- 197–224. Split the last T as Fin 1 × T and redistribute sums. For positive j the chosen equivalence need not preserve blocks, while j=0 computes on the left.
- 225–252. Recursive sum instances give finiteness and decidable equality. The equivalence gives |S|+j|T|. Set ϱ=⌊m/2⌋−1 and reserve n_j−1 initial indices.
- 253–280. A final point completes X and distinguishes a vector in the Bessel shape. Y adds t-blocks to RowIndex, whose 2ϱ+n₀+1 indices total r by even m and positive k.
- 281–308. Transfer log bounds and number RowIndex by Fin r for doubled target parameters. At j=0 entrySign flips definitionally on increasing offset to accommodate opposite spaces.
- 309–336. Offset induction at j=0 recovers exponent o+a+min(a−o,j) with truncated subtraction. W switches to negative signs at posRank j. chosenPlace forgets the prime index.
- 337–364. chosenGL multiplies residue GL groups indexed by the finite chosen places. Uncurry the product of two sets of good tuples for q₂ and the row cardinal.
- 365–392. Mapping membership back through currying tests goodness separately above each prime. Sum the corresponding tensor idempotents in the complex group algebra to define e₀.
- 393–420. Apply the general central projection sum theorem. To kill a tensor containing a hyperplane sum, distribute over good families and reduce each summand to the specified place.
- 421–427. The named character unit is q₂-torsion and therefore excluded as a root. The local hyperplane vanishing lemma applies with l≠0.

## New/Spanning/MainTerm/BadTypes.lean | 1–274

- 1–28. The bad share is read at the identity of the complementary projector. Local weights (1−r/q)/q^r turn polynomial counts into a union cost plus exponential decay.
- 29–56. For M≠0 cover failures by multiples of X−a for a zero or M-torsion, or by P²B with monic factors of degrees ⌊(r−d)/2⌋ and d<r.
- 57–84. Outside these images no forbidden linear factor divides. Any nonunit square divisor yields a monic irreducible square divisor, whose positive degree places the monic quotient in the indexed cover.
- 85–112. The two covers cost (1+M+r)q^(r−1) by counting images. For r≠0 send the φ(q^r−1) primitive roots to minimal polynomials over k.
- 113–140. Frobenius gives d∣r for minimal degree d, while full order forces q^r−1∣q^d−1, hence d=r. Each fiber has at most r roots. Introduce the allowed mass estimate.
- 141–168. Split q^r monics into allowed and excluded. Nonnegative weight and the positive cross term give allowed mass ≥1−ε for ε≥(1+M+2r)/q and 1<r<q.
- 169–196. With A=2r(2r log q+1), compare q^r to twice q^r−1 and use the totient logarithm bound to obtain q^r≤A times the primitive count. Nonprimitive mass is ≤1−1/A.
- 197–224. Bound this by exp(−1/A). Green’s label degree bound gives the local weight lower bound in complex order. Multiply at the identity and take real parts.
- 225–252. For f equal-size residue fields and ε≤1, seek complementary coefficient ≤fε+exp(−L) when AL≤f. Allowed tuples outside the product of nonprimitive sets are good.
- 253–274. Multiply allowed estimates to bound (1−ε)^f by good coefficients plus exp(−f/A). Bernoulli bounds the left side below by 1−fε and f/A≥L finishes.

## New/UpperBound/Objects/InsertBlock.lean | 1–336

- 1–28. The doubled parameters add selected blocks to a stem, adjust parity and count omitted centres for signs. Down insertion gives the block rule directly, up insertion on negatives.
- 29–56. A CentreSystem stores integer centre values, lengths, up flags, the finite active centres and doubled stem. The block rule compares signs across common shifted entries.
- 57–84. Entries union stem and selected blocks, rank sums lengths. Lowering is one precisely for odd stem and odd selection size. Omitted up centres below or down centres above contribute minus signs.
- 85–112. Separation requires matching length parity, opposite entry parity and doubled distances ≥h+length. IsParam specifies rank, raised image and signs up to σ. Separation restricts to subsets.
- 113–140. Insertion unions entries and adds length for a fresh centre. Filtering the omitted set changes the exponent by one exactly when the inserted centre counts.
- 141–168. Stem and other-block distance bounds exclude overlap with the fresh block of radius length−1. Finset induction then equates entry cardinal and rank.
- 169–196. The centred formula gives odd entry plus stem size. Inserting a length of stem parity shows rank mod two equals stem parity minus lowering.
- 197–224. Adding lowering recovers entries. Reversing space signs replaces σ by −σ. Unequal signs force an omitted centre whose count test distinguishes the entries by filter congruence.
- 225–252. Image cardinal proves injectivity and parity identities give the rank congruence. Opposite sides of a distinguishing centre supply the doubled gap from the two distance bounds.
- 253–280. The two lowerings equal opposite rank residues by insertion parity. Rank increases weakly and raising by these residues restores comparable images and signs.
- 281–308. Rewrite images and apply the sign change test. With h≥500(n+n′)³, the down criterion uses centre plus floor half-ranks and counts exactly below the centre.
- 309–336. For up insertion negate both gaps and the union, reflecting the new block. The conjugate criterion uses negative centre plus ceiling half-ranks, reversing the above-centre test.

## New/UpperBound/Objects/Parameters.lean | 1–991

- 1–28. A Boolean combines Y and the negated parameter of transposed Ỹ. Offset zero gives the grids and i=0 accommodates triangles. The goals include diagonal sign matching and terminal interlacing.
- 29–56. GridIndex nests the base of size r+z inside i blocks of size t+z and j blocks of size t−z. Correspondence means a placewise block rule.
- 57–84. The true base adds number r to the row numbering. Two equivSum maps split coordinates into base and paired block indices. Express entrySign by exponent parity.
- 85–112. Base signs use excess n+1−k, added signs are positive. gridParam combines doubled targets with descending steps of two at positive and offset negative lift weights.
- 113–140. Case analysis gives odd i+j lowering for Y and a raised base with lengths t±1 for Ỹ. Negating the latter reverses centres and produces rising blocks.
- 141–168. Specialize the Y chain at i=o=0. gridWeight subtracts w_(l+1) from floor or ceiling half-rank, and gridHarmonic combines both weights with optionally negated parameters.
- 169–196. The splitting gives rank and reduces negative counts to a sum on the base. At offset zero induction counts odd excess above j, giving ⌊(m−j+z)/2⌋ with truncated subtraction.
- 197–224. The extra initial sign is positive by even m. On the diagonal the t±1 lengths balance, so compare signatures by counting one additional sign of parity min(j,m).
- 225–252. Negative counts match after adjoining that sign. Choose the diagonal equivalence with identity at zero, obtaining extra sign (−1)^j whenever j≤m.
- 253–280. Odd r,t give even true rank and false parity i+j+1. Successive lift weights differ by Δ. For j≥m all base exponents at offset zero are even.
- 281–308. Inductively count entries above x in rising and falling step-two blocks by clamped floor division. At fixed centre the longer block gains zero or one with explicit endpoint bounds.
- 309–336. Rewrite the target tail by halfGap−w_(a+1). Even k identifies the initial falling block and reflected rising block. The next target lies far below by the weight and size bounds.
- 337–364. The clamped formulas solve the initial case. For final interlacing express counts via threshold indicator φ and clamped g, strengthening the difference bounds to indicators of target endpoints.
- 365–392. Induct on paired block count. Negative-centred lengths t+1,t and positive-centred lengths t,t−1 each satisfy the comparison between consecutive target thresholds by gap spacing.
- 393–420. Combine bounds arithmetically and reindex both coordinate counts through gridBlockEquiv to obtain difference in [0,1]. For i,j≤m bound entries by 10w_(2m)≤⌈20b⌉.
- 421–448. Rank is ≤2n_m by enlarging both indices to m, and always positive. Target entries strictly decrease with doubled upper bound k. Successor weights dominate Δ.
- 449–476. For p<posRank j, the initial entries dominate −w_j+halfGap by size. Tail entries do likewise by comparing their weight index p+2−k≤j.
- 477–504. At or beyond posRank the weight index exceeds j, forcing the target at least halfGap below −w_j. Combine both branches and introduce signed grid centres.
- 505–532. Use two m-ranges of ±weights. gridBlocks selects up indices below i and down indices in [o,o+j). Successor identities insert either right endpoint or the first down index after shifting offset.
- 533–560. Strict target decrease gives stem size r+z. Bounds i≤m and o+j≤m give containment. For separation Δ−t−2, odd r,t settle both parity conditions.
- 561–588. Use the target upper bound against up centres and half-gap dichotomy against down centres. All four block comparisons use Δ spacing or opposite signs with weights ≥Δ.
- 589–616. When omitted up centres never count and omitted down centres count below a≤m, the filtered set is range a minus [o,o+j). Its cardinal plus min(a−o,j) equals a.
- 617–644. Parity gives the common offset factor. Raising cancels precisely the odd false-grid lowering, exposing the three block formulas. Order the excesses to compare unequal target entries.
- 645–672. Distinct excesses separate by Δ. A negative base sign excludes both excesses adjacent to a present down centre, enabling one-step or two-step weight separation.
- 673–700. This gives distance ≥3halfGap also for the initial stem by the large weight bound. Begin unconditional injectivity by raising both values and comparing centres and stem.
- 701–728. A difference below Δ forces equal weight indices. Split both coordinates three ways, ruling out mixed cases by stem bounds or centre separation and recovering equal positions within blocks.
- 729–756. Rank parity and odd t prove the entry congruence. For opposite signs exchange coordinates to put the negative one first, necessarily on the base.
- 757–784. For the other coordinate use unequal excesses, a positive weight ≥2Δ or down-centre distance ≥3halfGap. This gives doubled gap 2Δ and packages unrestricted HasGap.
- 785–812. Assume o+j≤m and either o=0 or i=0. Base sign counting follows from the posRank dichotomy. Presence of an up block forces zero offset.
- 813–840. An up block has no counting omitted centres. For down blocks exactly the missing indices below o count, cancelling the offset sign. Summing lengths starts IsParam.
- 841–868. Shift interval witnesses by o and split the raised image to finish IsParam. Both ranks ≤2n_m let the logarithmic estimate dominate the cubic block-rule threshold.
- 869–896. Even true ranks identify the roundings. Apply negated up insertion for the first direction, then rewrite opposite-flag weights as down centre plus floor half-rank.
- 897–924. For i≤m and j+1+o≤m insert the missing down index j+o using separation and the cubic bound. Encode both step choices by one tuple equality.
- 925–952. Split the direction flag, with positive target first index forcing o=0 on left steps. For first-block insertion, offset changes require reversing the smaller space’s signs.
- 953–980. Opposite signs align both factors to (−1)^i. Insert down index i for i+j<m and negate correspondence to obtain rank-complement weights.
- 981–991. Pair that first-block correspondence with its symmetry for removal, exchanging the two weights, negated parameters and signs.

## New/UpperBound/Objects/Weights.lean | 1–659

- 1–28. The definite weights use a last entry plus column multiplicities. X lifts increase rank by t+1, terminal restriction loses one rank, and total weight loss defines the branching exponent.
- 29–56. Height one has a columns at a-places only. Height k uses κ₁ minus half the first lifted rank and higher heights occur at positive steps of t+1 from k.
- 57–84. Bound multiplicities by the two exceptional contributions plus Δ. The last entry is zero initially, then previous half-rank minus κ_j. Y combines retained columns with shortened columns from one height higher.
- 85–112. Doubled block entries n−1−2p sum to zero by induction on the Gaussian sum. Parameters and weight rows use zero-based indices.
- 113–140. Ranks start at positive even k and add even t+1. Shifting the lift index by i adds iΔ and every lift weight dominates halfGap.
- 141–168. paramX starts with [k] and first-row excess, then negative-weight blocks. At n_j+b with b<t+1 the remainder is b and quotient j after subtracting k.
- 169–196. Even block lengths make subtraction of the doubled rank block exactly divisible by two. Shift the old weight and pad by zeros for the next diagram.
- 197–224. The old and new parts of the enlarged rank block shift separately. This yields the successor weight, initial diagram and diagram increment Δ−(t+1) on supported rows.
- 225–252. Height one recovers firstRowExcess. Since k>1 and the half-gap dominates k+t+1, natural counts at k and higher ranks cast to the intended integer differences.
- 253–280. Between consecutive ranks divisibility by t+1 fails. Below k only height one contributes, giving first-row excess precisely at p=0 in the open sum.
- 281–308. Passing to the next rank adds only the old endpoint count. Induct to identify diagram row p with the sum over heights strictly between p and the next rank, treating empty rows separately.
- 309–336. For j<m each step adds at most Δ. Row zero is bounded by excess plus κ_(j+1), other rows below k by κ_(j+1), and later rows by mΔ.
- 337–364. Split at j=0 or successor to obtain weightX as lastEntry plus all taller column counts. Isolate the last row via its empty open interval.
- 365–392. The last diagram row counts just full-height columns, giving the alternative lastEntry formula. The initial Y target equals [k−1], followed by halfGap−κ_(i+1).
- 393–420. sortedParamY intersperses these tail targets with t-blocks by divisibility. At n_j−1 the offset from k−1 is exactly j(t+1), selecting target k−1+j.
- 421–448. At n_j+b for b<t, quotient j and remainder b+1 pick block position b. Subtract the rank n_m−1 block and halve for weightY.
- 449–476. Compare with paramX at p+1 by initial, divisible and interior cases. The doubled difference minus one equals twice retained columns. Rank blocks differ by one.
- 477–504. Thus Y row p is X row p+1 plus retained columns and halving is exact. Bounding retention by the full count gives interlacing.
- 505–532. Height n_m−1 lies between consecutive ranks, so retains nothing. Telescope columnsY on [u,N) by induction, cancelling intermediate retention via its upper bound.
- 533–560. Specialize the telescope to obtain Y with X’s last entry. Retained counts and lost counts above k each cost at most halfGap, bounding columnsY by Δ at heights ≥k.
- 561–588. Define branchExponent by total weight difference. Summing paramX inductively gives twice first-row excess minus twice (t+1) times the lift-weight sum since centred blocks sum to zero.
- 589–616. For Y the initial block also sums to zero. Each extension adds one half-gap-shifted target followed by t entries centred at the negative weight.
- 617–644. Subtract sums to obtain excess−m·halfGap. Pairing each Y entry with the next X entry instead leaves the first X entry minus all retention, hence lost columns plus lastEntry.
- 645–659. Summing the exponent over places counts excess only on aPlaces and subtracts f times m·halfGap.

## New/UpperBound/Objects/LiftLawsModuloN.lean | 1–936

- 1–28. With the last vector marking each lattice, direct and mirror data encode a column condition and a corner character. The intended reduction of glued chains uses ramification, Up and lattice-change scalars.
- 29–56. IsSplitLevel requires disjointness from conjugates, residue size N and uniformizer N. LocProd uses integrality v≤1, while lifted residue functions vanish outside integral matrices.
- 57–84. The chosen and conjugate places exhaust N. residueOverN uses representatives divided by N on P only, hence is fixed by idem P. diagN scales the last coordinate selectively.
- 85–112. Residue field size identifies it with ZMod N. Component reduction equals c exactly when the difference from each chosen representative becomes integral after division by N.
- 113–140. The uniformizer valuation proves this criterion. Representatives supply surjectivity and reduction reflects units. Choose liftGL by surjectivity on invertible matrices.
- 141–168. diagNInv enlarges the last direction. ψ_N evaluates the self-dual character on negative residueOverN. For unit final entry u multiply column and normalized row updates of determinants u and one.
- 169–196. Lift this matrix integrally. Reduction preserves its prescribed last column and row, giving y under both left and right actions on the last basis vector.
- 197–224. Up applies the diagonal after the character-weighted sum over last-unit vectors. Mirabolic fixes the marking. Ramification demands membership in a scalar difference range separately at each place.
- 225–252. liftFn extends by zero and intertwines integral invertible multiplication with reduction on both sides. Evaluate it directly at included GL elements and define the last-row indicator.
- 253–280. Direct fixes the last column. Mirror pairs the last row with the basis vector through ψ_N. Gluing instead pairs with the first matrix’s reduced last column.
- 281–308. Expand gluing by that column. Primitive means a unit coordinate at each place. LiftLaw requires integral equivariance and a γ-scaled diagonal transfer from row to direct datum.
- 309–336. Reduction to zero or one is characterized by valuation ≤exp(−1) of the corresponding difference. Split vector coordinates to test reduction to the final basis vector.
- 337–364. Separate integral and nonintegral inputs to express a lifted indicator as integrality plus its valuation predicate. Apply first to the last row.
- 365–392. Apply the same test to the direct column. Conjugation D⁻¹TD fixes the upper block and corner while scaling off-corner last row and column oppositely.
- 393–420. The valuation tests now coincide since N is integral. Nonvanishing of a lifted function at g and its inverse forces integral invertibility and nonzero reduced value.
- 421–448. Mirabolic membership forces direct value one. Applying conjugation to g and g⁻¹ therefore gives an integral invertible conjugate with the marked last row.
- 449–476. For mirabolic g,h replace g,h⁻¹ by integral lifts. The source fixes the last vector and the target acts injectively fixing it, preserving the column test under h⁻¹Tg.
- 477–504. For mirror evaluated on D⁻¹T, conjugated h⁻¹ fixes the last row. Move the right factor across the dot product to see that the corner is invariant.
- 505–532. Conjugating a mirabolic action through D yields k preserving final coordinates. The representatives k·lastRowColGL(y) and lastRowColGL(ky) differ by a right mirabolic element when y has unit last coordinate.
- 533–560. Thus reindexing by k preserves Up on fixed vectors. Operators commuting with the action commute through its finite sum, including integral unit scalars.
- 561–588. Scalar-equivariant maps transfer the difference witnesses. This covers Up and its powers. Decompose any finite-valued matrix statistic into its weighted fiber indicators by linearity.
- 589–616. Assemble local invertible matrices carrying the marking to any primitive vector. For lifted residue data, inverse source and matching target scalars cancel by integral equivariance, preserving ramification.
- 617–644. Data invariant under scalars supported at one place annihilate the ramification difference there. Apply this to a homogeneous statistic whose prescribed value vanishes at that place.
- 645–672. The unit scalar fixes that value, so cancellation preserves the fiber test. Integral target translation carries last-column lifts indexed by y to those indexed by the translated vector.
- 673–700. For character data move the source action across the last-row pairing. Split mirror lifts by corner value to compare against a restriction to unit corners.
- 701–728. A nonunit corner vanishes at some place, killing its fiber on ramified input. Sort remaining terms by last column, obtaining translated direct lifts and hence target Up after applying D.
- 729–756. Sorting instead by last row, invertible row multiplication turns each fiber into the marked-row lift on a translated input. The diagonal law converts that sum to γ times direct after source Up.
- 757–784. Equate both mirror expressions to move Up through direct at cost γ. For two lifts examine the support of the paired column and character sum.
- 785–812. Nonprimitive fibers vanish. GL transitivity and integral lifting cancel the intermediate action on primitive fibers, each giving mirror after direct. Count these fibers for the glued expression.
- 813–840. The first direct lift stays ramified. Replace moved mirror by direct after Up, then transfer Up through the first lift, accumulating primitive cardinal times γ′γ.
- 841–868. For a chain with a law at every step, induction preserves ramification of direct prefixes and starts transferring Up through them at cumulative product cost.
- 869–896. Multiply by the latest γ to finish that induction. gluedLift scales each moved pair by d_i and sums over all intermediate y. The chain theorem targets 2p direct lifts after Up^p.
- 897–924. At successor q use ramification of direct prefixes after Up^q, move one more Up through 2q lifts and combine both new γ factors with the prefix product.
- 925–936. Apply the double-lift identity, pull scalars through both linear maps and identify the extended composite definitionally. Product recursion closes the induction.

## Lib/Weil/CompactLift/ThetaKernelDefs.lean | 1–421

- 1–28. An abstract kernel turns a finite-points action and rationally equivariant jet matrix into a lift of smooth algebraic forms. The definite realization uses Schur coefficient polynomials and finite Heisenberg data.
- 29–56. Polynomial induction shows variable scaling multiplies coefficient m by t^degree(m), using the product of powers for monomials and distributivity for sums.
- 57–84. Comparing nonzero coefficients at t=2 proves the converse homogeneity test. IsLiftWeight requires fitting strictly increasing ranks and adds full source columns to eb for e.
- 85–112. Form AᵀSκ(z)ξ in matrix variables across infinite places. Restrict the Heisenberg action and begin restricting finite Weil operators to the finite part.
- 113–140. The finite action preserves that subspace by the trivial infinite component, with group laws inherited. Kernel stores a representation, bilinear jet evaluation and rational equivariance.
- 141–168. Every datum needs open stabilizer. For the source integrand pair translated jet data with φ(g), invoking equivariance at (γ,1) for rational invariance.
- 169–196. Intersect the form stabilizer and source pullback of the datum stabilizer for smoothness. Define the bilinear lift by class integration with vol K=1.
- 197–224. Target smoothness comes from the other pullback. Rational target action and scalars commute with class integral. Right translation g↦ga gives simultaneous finite equivariance.
- 225–252. For positive signs conjugated inverse equals transpose. Pairing the Schur jet with A and ξ gives the coefficient-polynomial jet, and fitting ranks let ring maps pass through jets.
- 253–280. Polynomial evaluation gives the Schur pairing. For the real Weil action substitute an inverse source and use right Schur multiplication to isolate the full-column determinant power.
- 281–308. Identify substitution sums with yᵀwxᵀ. Evaluate polynomially, preserving conjugated inverses until transpose conversion, then combine determinants and left Schur multiplication.
- 309–336. Schur scaling yields degree equal to boxes below target rank by combining powers across places. The scaling test proves homogeneity entrywise.
- 337–364. Extract c^boxes from the scaled jet. For characters of weights ea,eb express scaled adelic theta as a jet coefficient with inverse target and forward source conjugate Weyl actions.
- 365–392. Separate integrated real and finite actions to prove the coefficient identity. Build thetaKernel with pairWeilFinite and the scaled Schur jet, invoking rational theta invariance.
- 393–421. Compare all covector pairings at rational points and identity, then cancel inverse target action. A product of open levels fixing the datum proves smoothness.

## New/UpperBound/Objects/LiftChains.lean | 1–628

- 1–28. For kernel towers joint invariance will turn chains at free levels into denominator-free class sums. Integral bounded-rank stabilizers receive a common divisibility bound.
- 29–56. TensorChain orders the newest datum first. classAut is the rational intersection with conjugated level, and pointwise n • A collects sums of n elements.
- 57–84. chain composes successive kernel lifts. Simultaneously moving adjacent data and the source should leave only target translation, including for general tensors.
- 85–112. Length zero is scalar linearity. On simple tensors combine the induction hypothesis with last-lift equivariance and extend by tensor extensionality.
- 113–140. If adjacent z-actions are trivial, use inverse z through j and identity afterward to isolate the j-th target action. Fixing that tensor thus absorbs source translation.
- 141–168. Level fixing specializes equivariance to pure chains. Define paired lifts and two-factor actions. Evaluation after TensorChain.lift gives the common linear map on data.
- 169–196. Joint invariance tests all linear maps against the coefficient sum for tuples trivial from m onward. classPoints inserts representatives and kernelProduct composes translated jet maps.
- 197–224. Use Fin.snocEquiv to separate the last class, checking earlier, equal and later indices. The class-sum assertion assumes freeness at every integrated level.
- 225–252. Induct on chain length. Extend a test β by tensor lifting the last translated jet at a variable point, producing the last-stage integrands on pure data.
- 253–280. Sum integrands before integration. Joint invariance at slot j and chain equivariance give right invariance. Freeness removes stabilizer denominators. Absorb each last kernel into coefficients and recurse.
- 281–308. Kernel products inherit stage properties by induction. Apply this to a real size bounded by the prefix product of nonnegative step factors times the initial bound.
- 309–336. Multiply inequalities by the next nonnegative factor. For set-valued bounds require the terminal combination to belong to A whenever one common β gives values satisfying the propagated property.
- 337–364. For each representative tuple use tensor lifting of the jet maps as β and propagate the property. The class sum then lies in A summed as many times as the product of class counts.
- 365–392. The norm and coprime cofactor give an equivalence from infinite places to chosen places over each p_i, hence f of them. N has uniformizer valuation by its congruence.
- 393–420. Apply the norm-factor lemma to π_N with cofactor one, and to π_M using the prime indexed by each chosen divisor and its coprime cofactor.
- 421–448. chosenGroupOrder counts the rank rt residue product. Norms multiply to M^f. Residue size p_i yields a ring equivalence to ZMod p_i, hence equal GL orders.
- 449–476. Group the product cardinal by prime, taking each order to the f-th power. chosenLevel imposes trivial reductions, and exactly one place of each conjugate pair is chosen.
- 477–504. Extend by identity blocks for rank ≤rt to get divisibility. The residue norm recovers the prime index, proving injectivity, and conjugate exclusion gives IsConjApart.
- 505–532. π_M divisibility implies principal-level inclusion. Already one prime’s chosen reductions give freeness through rank 4n_m since p_i^f exceeds (2·rank)^(2f).
- 533–560. Restrict to prime zero for chosenLevel freeness through 2n_m. For general integral K conjugate stabilizers by g⁻¹ then reduce at all chosen places.
- 561–588. Freeness kills the reduction kernel and 2n_m≤rt yields divisibility. For 0<|n|≤8m, χ_M^n detects chosen places since q₁d divides q₂ and exceeds 8m.
- 589–616. Compare log x≤log x₁ to bound q₂ by exp(log b/9). Counting all matrices bounds chosenGroupOrder by M^((rt)²f).
- 617–628. Taking logs and applying the scale bound gives ≤x³², packaged as HasLogUpper using nonnegativity.

## New/UpperBound/Seesaw/AdmissibleCombinations.lean | 1–907

- 1–28. A graded lattice controls the finite seesaw. Admissible translates have restricted support, denominator away from n and conditional conjugate norm bound. Targets include moved vacua and Schrödinger data.
- 29–56. Substitution is meant to multiply costs. The graded string pairs reversed indices with central norm −N. The finite multiplier uses the determinant of an intersection-lattice basis.
- 57–84. For odd string length mix the final X vector with the middle divided by ππ̄ and scale the string by u. Even lengths use ua⁻¹ and uā on opposite halves.
- 85–112. SpansLattice compares finite frames up to integral GL. integralAway n tests every ℓ-adic embedding for primes coprime to n, using ultrametric addition.
- 113–140. Admissible coefficients have support in A, d-scaled integrality and conditional ℓ¹ control under all complex automorphisms. Weighted translations impose coordinatewise integrality after scaling away from q.
- 141–168. Split squarefree data specify N=ππ̄, π of uniformizer valuation on P and unit elsewhere, with conjugates excluded. Introduce graded Gram calculations.
- 169–196. gluedGram p q couples the odd middle to the last base vector by −1. Reversal fixes just the odd middle, and ring maps transport parameters.
- 197–224. Expand the four blocks and split parity to show gluedGram p 0 times gluedGram 0 p is identity. Graded Gram also commutes with coefficient maps.
- 225–252. Reversal symmetry and star-fixed natural entries give Hermitian symmetry. For the transformed Gram write basis blocks T,0,Z,D and use N=ππ̄.
- 253–280. Unitary u cancels, as do paired even-string factors. For odd length the last norm cancels and mixed entries become −1, leaving the string unchanged.
- 281–308. Assemble and reindex the four block identities to obtain gluedGram N 0. Both that matrix and the proposed inverse have entries over any subring.
- 309–336. Construct the integral GL witness from the inverse product. For complex signature use signed reversed pairs divided by √2 and a middle vector divided by √N.
- 337–364. For N>0 compute normalization squares. Reversed noncentral signs multiply to −1, the central sign is negative and the real frame reduces Gram entries to sparse sums.
- 365–392. Split on fixed points of reversal. The centre has norm −1, partners are orthogonal and other diagonal norms are their signs. At N=1 the ordinary frame is unitary.
- 393–420. Exactly ⌊(s+1)/2⌋ negatives permit reindexing to the prescribed signs. Adjoin the identity frame to the string, preserving unitarity when N=1.
- 421–448. For c∣dq^k and ℓ coprime to q, q has unit norm so d/c is integral, handling c=0 separately. Integrality away from q implies integrality above ℓ.
- 449–476. Above ℓ the identity also saturates an integral g, forcing its saturating determinant to be a unit. Algebraic character norms give unit finite multiplier and reduce determinant character norms to local factors.
- 477–504. The place induced by each embedding sees determinant valuation one, finishing the product. An admissible combination is a finitely supported expansion satisfying the coefficient conditions.
- 505–532. Use Finsupp indicators for finite sums and singletons for one term. A generator in A has size one with arbitrary denominator.
- 533–560. For substitution choose inner coefficients on the outer support and sum their scalar multiples. Support stays allowed and divisibility by dd′ clears all product coefficients.
- 561–588. Triangle inequality and switching summation bound conjugate mass by B|B′|. Linearity recovers the represented vector. Unit-cost substitution preserves bounds and linear images reuse coefficients.
- 589–616. Admissible scalars act by linear mapping and unit-cost substitution. Zero and roots of unity qualify, permitting replacement of individual generators up to phase.
- 617–644. Apply substitution successively in both variables of a bilinear map. At ℓ coprime to n, multiplying by d puts the combination in every embedding-valuation submodule containing its generators.
- 645–672. For d≠0 scale coefficients by d to get denominator one and bound dB. normUnit(aC/d) implements this on a times the original vector, treating aC=0 separately.
- 673–700. For paired families, induction targets denominator d^m and bound |B|^m on pure tensors. The empty tensor is witnessed by the zero family.
- 701–728. Tensor the prior expansion with the last pair using flipped tensor multiplication. Updating indices 2m,2m+1 preserves the prefix and realizes a single admissible family.
- 729–756. Factor finMultiplier as cC. The lattice subgroup preserved into the lattice has index equal to the squared multiplier norm, hence finite. Introduce the Heisenberg phase and coefficient c/index.
- 757–784. Weil covariance and composition expand the moved vacuum over quotient representatives. Conjugate coefficient mass equals ‖σc‖ after index cancellation, and finite-order phases cost nothing.
- 785–812. From gq in the modulus obtain divisibility of the residue-vector count by comparing ideal norms after raising to the coordinate count. Prepare conjugated generator-scaled translates.
- 813–840. If dq reduces to zero then q times the weighted translate is conjugate-integral. Cancel q away from its places, giving the translation constraint for finite Fourier inversion.
- 841–868. Choose residue lifts, show primitive additive character values have finite order and set up point-indicator operators. Norm(g)^rank clears the reciprocal residue count away from q.
- 869–896. Each indicator is a mean of phased translates of the projected vector, of cost one in size. Expand Ψ in indicators and substitute to preserve its bound B.
- 897–907. Specialize d to the image of g, using the quotient zero criterion for gq to obtain the conjugate-g translation constraint.

## Lib/Weil/CompactLift/DefiniteThetaLift.lean | 1–351

- 1–28. The definite lift compares analytic integration to algebraic jets at strictly growing fitting ranks. Its proportionality scalar may vanish, and a separate result establishes IsThetaLift.
- 29–56. HC parameters list distinct standard entries up to order. Begin transporting that image equality through arbitrary integer functions for shifted comparisons.
- 57–84. Applying image f preserves the list equality. Empty intermediate column heights let the target diagram sum stop inclusively at source rank, matching the source determinant correction.
- 85–112. The shifted first n target entries are positive and coincide with shifted source entries. Later entries n′+n−1−2p yield exactly the doubled difference block by index translation.
- 113–140. The block rule supplies target injectivity and membership. Conversely both parameters give gaps and the image identity, while source positivity excludes the negative-entry sign condition.
- 141–168. Correspondence gives local matches. Only positive-sign columns occur and intermediate heights vanish. Uniqueness compares each joint harmonic with the staircase determinant product ordered by decreasing positions.
- 169–196. Schur action on permutation evaluation introduces determinant scalar d. The paired highest polynomial evaluates to the transposed minors, so multiplying local scalars by d gives global proportionality.
- 197–224. For c≠0 divide by c^boxes and source Weyl dimension to obtain a uniform constant before level index normalization. Open levels fixing finite data ensure source automorphy.
- 225–252. Write theta as the highest source coefficient via the scaled jet and target Gram functional. Convert integration to the class integral and commute that functional through it.
- 253–280. Algebraic coefficients are rapid, ensuring integrability of theta products and additivity in the functional. Seek one target functional uniform over characters, data and forms.
- 281–308. Choose standard HC enumerations at nonempty ranks. The block rule gives the harmonic edge, and translates of the highest Gram functional span the source dual.
- 309–336. For one translate express the moved polynomial lift as a real convolution. Integrate the scaled target functionals strongly, move x to the source form and apply harmonic proportionality using compact integrability.
- 337–351. Complete span induction with zero, sum and scalar witnesses by additivity and constant extraction from the integral.

## Lib/Weil/Seesaw.lean | 1–741

- 1–28. Families share a real edge while varying finite characters and data. Forward and transposed lifts, convolution for changing polynomials and a Petersson transfer prepare the period seesaw.
- 29–56. periodPairing integrates a moderate weight times two forms. Matched kernels on spanning polynomials will transfer proportionality. Edge hypotheses supply cuspidality, rapid decay and type-preserving arrows.
- 57–84. The seesaw transfers finite period sums at all real translates. kernelPair selects the type of l or −l using a Boolean flag.
- 85–112. modLift and modTransposedLift use the same polynomial and residue datum, swapping kernel arguments without conjugation. For integral points prescribe the transported single residue matrix.
- 113–140. Invertibility proves the precomposed indicator identity, leaving pairChar. Edge families require conjugate cusp pairs, fixed weights, a shared tame part per index and one real edge.
- 141–168. At nonempty rank negate the large gap if necessary to get cusp kernels for both signs. Discrete-series conjugation identifies the opposite type.
- 169–196. Matching and swapped matching give both large gaps. The joint harmonic supplies the edge. Introduce pairLift with separately chosen characters acting through determinants.
- 197–224. The transposed pair lift uses the swapped kernel. IsPairEdge keeps fixed weights while allowing separate tame parts. Local joint harmonics give a product edge.
- 225–252. Rename variables by place for that product. Forgetting the common tame choice gives a pair edge, also expressible on conjugates of opposite types. Its source is cuspidal.
- 253–280. The swapped source gives conjugate target cuspidality. With character weight instances, Schrödinger finite-part membership lets the edge supply both arrows.
- 281–308. Reversing the conjugate edge and cancelling double stars gives the desired transposed arrow. Seek one target convolution for every finite realization of another polynomial.
- 309–336. Use the common real Weil part and the arrow’s integral equality for uniform convolution. Pairing two real averages gives a scalar double integral via conjugation and Petersson convolution.
- 337–364. Forms of either conjugate type are rapid. Specialize paired arrows to families, rewriting target and source conjugations as Boolean flips.
- 365–392. Bundle the two arrows and specialize uniform convolution to modLift. The next comparison seeks one Petersson scalar valid for all spaces, moduli and finite data.
- 393–420. Conjugate the forms into forward types. The arrow adjunction identifies the transposed inner product with a Petersson pairing, and the edge scales the Q pairing relative to P.
- 421–448. Conjugate that scalar identity to finish. Under sign-preserving reindexing moved vectors and base lattices correspond, preparing comparison of heights.
- 449–476. Euclidean norms and first minima agree. Rapid decay times a moderate weight is integrable and the other translated form bounded, permitting a bilinear period integral.
- 477–504. Use integrability for additivity and pull out constants in both arguments. Extract source and target conjugate pairs from edge families.
- 505–532. Two rapid forms and moderate N ensure product integrability via the swapped kernel. Seek a continuous linear functional of the Fock vector representing the iterated integral.
- 533–560. Integrate pointwise bounded functionals on full data using integrability at each vector, compose with the continuous modDatum construction and apply Fubini.
- 561–588. Compact support of α, weighted rapid decay and bounded U give joint integrability for translated periods. Set up the matching comparison for one pair.
- 589–616. Swap both double integrals, recognize real convolution as the Q lift and substitute the weighted kernel identity after multiplying by y and f.
- 617–644. Matching requires Q, residue data and moderate weights giving both kernel equality and proportionality of the weighted Φ-lift period sums to c at every real translate.
- 645–672. For two edge families assume matched polynomials span. The desired conclusion is one scalar across the transposed period sums at fixed r, using the opposite type on S′.
- 673–700. Assemble the continuous double-integral functionals into L. The preimage of ℂc is closed, so polynomial density and the span assumption reduce to matched generators.
- 701–728. A common α averages the forward periods. Integrability permits exchanging finite sums and integrals, giving scalar ∫αβ. Identify the transposed periods via a real translate of Φ′.
- 729–741. The swapped arrow and right translation move r into the real Weil action. Apply line membership at that vector and read off the scalar coordinatewise.

## New/UpperBound/Objects/Columns.lean | 1–1012

- 1–28. compositeLift builds columns through m definite lifts and final branching to Y_m. Chain data incorporate glue at N while restrictedChain weights residue-indexed lifts before restriction.
- 29–56. Column counts are stage-independent below rank. The local objective identifies a sum of double translations with the glued Schrödinger datum without an additional factor.
- 57–84. Scalar finite components are diagonal. On Hom two scalar actions reduce to their ratio ν′/ν after factoring out the determinant character pairChar.
- 85–112. poleColumn places −y/N in the last column on P. poleRow places its conjugate in the last row on conjugate places, with zero outside these supports.
- 113–140. doubleLiftGluing sums the paired Heisenberg translations over y. Restrict vacuum projection to finite data and introduce local determinant characters and Schrödinger action.
- 141–168. schrodingerOpAt reads matrix entries at P. embedGL builds supported unitary elements with exactly those components, including selective diagonal N scaling.
- 169–196. The embedding is supported over P and conjugates. Integral invertibility at P extends to all places above N via the conjugate-place criterion.
- 197–224. Reduction of Nu to c tests integrality of u−c/N on P. For a norm-one scalar supported at one pair, evaluate it and its conjugate at P to obtain inverse units.
- 225–252. Disjoint conjugates force reduction one elsewhere. Supported equality identifies the embedded scalar. For liftFn match the local integrality and reduction tests with residueDatum.
- 253–280. Residue data are Schwartz–Bruhat by conjugate disjointness. Substitution k⁻¹Tg preserves this by expressing it as the inverse embedded Hom action.
- 281–308. Apply supported Weil covariance to the Schrödinger datum. The substitution carries a quotient of determinant characters evaluated at k and g with opposite rank parameters.
- 309–336. For unramified base change, unit determinants make both splitting and base-change factors trivial, as well as the norm factor. Thus detCharAt is trivial on integral GL.
- 337–364. On selective diagN the local determinant is N or one in any rank. Its local norm square root has N-adic norm ≥1, giving a product comparison for increasing k.
- 365–392. Inverse powers yield antitonicity. Split diagN over S and its complement in P. Integrality of z−y/N forces Nz integral and determines y by reduction.
- 393–420. Conjugate-disjoint support gives star(y/N)·(y/N)=0. Two choices P,S over N have equal conjugate-closure idempotents by split coverage.
- 421–448. Combine t on P with conjugated s on conjugate P. Testing this adele and its conjugate transfers simultaneous residue conditions to S with complementary factors p and N+1−p.
- 449–476. For translated box products choose the unique possible class b coordinatewise from the last column and last row. Write the two selective diagonals with those factors.
- 477–504. Their product is N. All summands except b vanish, and the phase differs from the glued corner character by a difference of two integral expressions.
- 505–532. The residue criterion also matches supports. Thus double translations after vacuum projection should equal paired column and character Schrödinger operators with complementary diagonals.
- 533–560. Separating evaluations give equality of function tensors. Apply the two Schrödinger models through injective inclusions. Equal conjugate closures identify vacuum projections and pole self-products vanish.
- 561–588. Unfold schrodingerOpAt for the last equality. The next construction needs an integral branching matrix with controlled norm, character equivariance and complex multiplicity one.
- 589–616. π_N is nonzero by its norm. Its finite divisor set contains exactly one of each conjugate pair above N, with norm N and uniformizer valuation by splitting.
- 617–644. Finish split coverage and count f divisors using the infinite-place bijection. levelX intersects chosenLevel with the last-row congruence modulo π_N and contains principal π_Mπ_N level.
- 645–672. That inclusion supplies openness. Identify Y_m with the initial X_m indices, giving rank n_m−1. The diagramWeight rows at the next rank equal liftDiagram by the column sum.
- 673–700. IsBranchingMap demands integral entries, equivariance for diag(g,z) with z to branching exponents in characteristic zero, squared norm ≤exp(x^70) and spanning of complex intertwiners.
- 701–728. The high-column box count is ≤f n_m²Δ using the Δ bound. Log estimates control the sixth power of l^l. Split source columns into lost and retained counts.
- 729–756. No retention at terminal height gives equal last entries. Apply the integral branching theorem using interlacing, substitute the exponent sum and bound the norm. Choose branching and deduce level-zero freeness.
- 757–784. SourceForm fixes levelX zero, FormX uses smooth algebraic forms. Restriction pulls back along the reindexed block diag(g,1), applies branching and scales by conjugate π_N to negative branching powers.
- 785–812. Continuity of borderU gives an open stabilizer preimage. Rational equivariance follows by commuting branching with the block action, whose extra scalar is one.
- 813–840. Adjacent ranks grow strictly with no intermediate column heights. lastEntry_eq supplies the determinant correction for IsLiftWeight. Define the standard Hom space at each step.
- 841–868. Use chainChar with both rank twists to realize the required weights. liftKernel uses levelX and jet scale π_M times the period. Translation tuples index all Hom entries.
- 869–896. Translate each normalized integral vacuum by its Heisenberg operator. chainCombination sums these chains with finitely supported weights, and restrictedChain restricts at m=2ϱ+2.
- 897–924. Each double datum glues consecutive factors by simple poles at π_N places and conjugates. Admissible translation tuples become integral away from q after multiplying by conjugate π_M.
- 925–952. ChainTensor groups ϱ+1 pairs, invariant under level actions trivial at the endpoint. Distinguish glued and plain tensor sums and define vanishing outside q.
- 953–980. A chain datum requires support over Mq, admissibility away from q, denominator one, conditional M^(3fm n_m²) size and glued invariance. Transport restriction along rank-stage equality.
- 981–1012. compositeLift applies the paired tensor lift then transported restriction. Weak data allow N denominators for translations, use ordinary joint invariance and conditional exp(x^60) size.

## New/UpperBound/Size/ClassCount.lean | 1–190

- 1–28. For nonzero N in the different encode each genus class by a short Gram matrix G and GX for a bounded approximation X. A rational isometry plus integral change of lattice detects equality.
- 29–56. Triangle inequality bounds product entries under any embedding by rank times the two entry bounds. Apply to short Y and approximation of size (2f)²N.
- 57–84. Writing c=6N(fr)² gives r≤c for G. The second multiplication costs 4N(fr)²≤c times c², bounding both matrices by c³.
- 85–112. Unitary invariance makes YᴴZ integral when gY and gZ are adelically integral. Equal Grams make YY′⁻¹ a rational isometry γ.
- 113–140. The remaining factor A′A⁻¹ belongs to standard level by integrality, proving class equality. Choose short Y and entrywise bounded approximations to A⁻¹ modulo integral adeles.
- 141–168. Integrality of A′(A⁻¹−X) gives integral AX on the diagonal. Apply the pairing lemma to Y and YX and the cubic bound to the Boolean-indexed invariant.
- 169–190. Equality of G and GX forces equal X by invertibility. Recover integral A′A⁻¹ and apply the class criterion. Counting 2r² bounded algebraic integers gives (1+2c³)^(4fr²).

## New/UpperBound/Objects/Rows.lean | 1–874

- 1–28. The rows use latticed Y_j, diagonal W_j and target ς with a widely separated tail. The objectives include finite-dimensional principal forms, the good summand and descent compatibility.
- 29–56. Identify X indices plus an odd string with Bessel indices by assigning e_i forward, z centrally and duals backward. Injectivity and equal cardinalities prove bijectivity.
- 57–84. The interval m/4≤ϱ≤m transfers logarithmic bounds. A twist place or conjugate divides normQ, hence coprimality with MN excludes divisors of π_M and N.
- 85–112. Use these exclusions for injectivity and conjugate separation of chosen plus twist places. twistModulus takes the chosen product to exponent c, optionally multiplying by Q.
- 113–140. For c≠0 any chosen place above the first prime divides the modulus. chosenIdele generates (π_M) with valuations determined by ideal multiplicities.
- 141–168. Outside chosen places the generator is one. Define ideleA by dividing α by its conjugate generator. Principal π_N yields split squarefree data and latticeScale raises divStar by ⌈(m−j)/2⌉.
- 169–196. Below m identify Y_j with X_j plus a shrinking string, explicitly at zero. Seek a graded frame whose integral correction reduces to identity at chosen places.
- 197–224. For j≥m all signs are positive. Otherwise the negative count matches the string signature, giving invertible complex frames, and unimodularity gives an integral orthonormalizing change.
- 225–252. Lift inverse chosen reductions to a standard-level unitary correction. Multiplication preserves orthonormality and trivializes reductions. Choose spaceY, standard from m onward.
- 253–280. Record the graded Gram and finite frame formulas for j<m. Y_m has the standard instance, while W_j uses its diagonal signs.
- 281–308. Principal forms carry the chosen GL representation through integral lifts. goodForms is the range of e₀, specialized to Y₀ for targetForms and its finrank.
- 309–336. The descent pair numbers positives forward and negatives backward. Clip target jumps against the inserted block endpoints to define column counts. The tame part is trivial off level.
- 337–364. inclY includes the first summand. At Q the chosen character contributes trivially. levelY forces identity reductions at chosen and twist places, hence lies in chosenLevel.
- 365–392. LevelReductionsY collects both residue GL families. pointDatumY is the inclusion indicator at level with vacuum elsewhere. thetaKernelY uses rank twists of the chain character.
- 393–420. For compatible reductions g′ι=ιg the datum should transform by the product of tame determinant ratios. Test preservation of the inclusion modulo the full modulus placewise.
- 421–448. Left multiplication by the inverse proves each residue equality. Identify the datum using the Fock vacuum and reduce the character computation to level places by tame support.
- 449–476. The weighted determinant product and single-indicator action give the scalar. W_m is standard since posRank m=r. Begin the Y₀ target gap instance.
- 477–504. Y₀ inherits the grid gap. W_j keeps parity and injectivity, separating opposite signs across −w_j. Since 500r³≤halfGap the type is cuspidal of order halfGap.
- 505–532. Open principal level and that cusp bound give finite dimensionality. For j≤m the Y_j rank r+jt is bounded by n_m.
- 533–560. The Y weight formula identifies sortedParamY with the HC list. Grid injectivity leaves occurrence in that list, with even m removing lowering.
- 561–588. Head entries keep position, tail targets occur at n_i−1 and block positions at n_l+b. Use basisNumber to count any interval by its attached finite indices.
- 589–616. Strict target decrease reverses basis order, and counting [posRank j,r) gives m−j negatives. Prepare the high-column sum for the descent weight.
- 617–644. Above posRank only reflected minus counts remain and omitted lower terms vanish. Reflect the sum. The HC formula inserts a descending t-block into shifted targets.
- 645–672. For a=posRank j set L=r−2a+2ℓ. The half-gap dichotomy resolves clipped counts. Above the block only plus columns give the successive excess over step two.
- 673–700. Inside and below use minus columns. At a the high-column sum cancels detExp and odd t fixes the anchor. Successive steps identify L everywhere. Restrict to centre −w_j.
- 701–728. A present singleton leaves all signs positive. For W_j the empty selection gives zero lowering and the stem image by basisNumber. The count test is the negative threshold.
- 729–756. Use that test in the sign insertion identity. Subtract 2u−1 with u=m−j+w_j−⌊r/2⌋ from the V list to expose the doubled target plus inserted block.
- 757–784. Odd stem and singleton give lowering one. The all-positive parameter paramV−2u has rank r+t. Transfer its raised image to the sorted HC list.
- 785–812. Split positions before, inside and after the block. Conversely target positions below it shift by t and block index b maps to posRank+b. Set up descent correspondence.
- 813–840. The log bound gives cubic separation for the singleton subsystem. Down insertion followed by shift (u,0) restores paramV and changes the source weight to m−j.
- 841–857. For FitsParams count preceding same-sign indices by intervals, reversing the negative order.
- 858–874. The positive count a and negative count m−j force the respective clipped counts to vanish above those heights.

## New/UpperBound/Objects/CharactersAtLevel.lean | 1–200

- 1–28. The lift twists are unramified above N. The aim is to annihilate ramified source forms whenever one tensor factor is fixed by a chosen scaling.
- 29–56. Places above N and their conjugates are outside Q and the chosen set, so the rank-twisted weight criterion implies unramified base change.
- 57–84. Even X rank cancels the splitting twist in spaceChar. A scaling pair acts trivially on Hom, and unramified characters on its compact determinants contribute one.
- 85–112. Kernel equivariance therefore commutes with scaling. By linearity a source difference maps to the corresponding target difference.
- 113–140. If the target-only datum action fixes Φ then the lifted form is fixed and that difference vanishes. For arbitrary tensors transfer a single fixed-factor scaling to the source.
- 141–168. Apply the tensor movement lemma using simultaneous triviality and subtract. Ramified source forms admit a difference witness for the chosen generator by their vanishing orbit sum.
- 169–200. For i<p regroup paired data into 2p factors. Only factor 2i+1 sees the target action, fixed by hypothesis. Rewrite the paired chain as the tensor lift and apply annihilation.

## New/UpperBound/Objects/RowChain.lean | 1–457

- 1–28. The lower chain sends principal Y₀ forms to terminal algebraic forms with a specified level character. Equivariance concerns the product of residue GL groups at chosen places.
- 29–56. blockNumber preserves old indices via castSucc and numbers the new summand last. Induction identifies block zero with the first inclusion’s range.
- 57–84. First-block inclusion gives nonempty Y_j. Pair the joint harmonic with the finite point datum, using floor half-rank minus lift weight for the two characters.
- 85–112. For j<m the grid’s right step gives correspondence. Its joint harmonic edge and finite-part datum yield a forward arrow and swapped arrow on conjugate types.
- 113–140. liftY scales formLift by the standard level index. lastResidueLevel requires identity at chosen places and block upper triangular reductions on Q.
- 141–168. Unfold product-subgroup membership. Chosen components are also parabolic since identity belongs. Pull back the residue conditions to define lastLevel.
- 169–196. Compose liftY on principal forms then use the terminal HC identification to obtain lowerChain. Matching the old block fibers by inclusion preserves diagonal block determinants.
- 197–224. Split the triangular determinant product into upper-left and last factors. For compatible source and target reductions state lift translation with tame determinant quotient.
- 225–252. The point-datum scalar survives integration. Apply arrow equivariance and commute with the index normalization. For the prefix theorem assume upper triangular reductions with chosen first block s.
- 253–280. At zero the residue action is principalRep. In the induction step the upper-left matrices remain triangular with nonzero determinant by factorization, so define their GL lifts.
- 281–308. Vanishing lower-left blocks gives inclusion compatibility. Cancelling the corner determinant leaves just the last tame factor. Apply one-step equivariance and the induction hypothesis to a residue lift.
- 309–336. Pull scalars through and combine their products. At j=m the desired algebraic action scales lowerChain of the principal translate by the same noninitial block product.
- 337–364. Use translation compatibility of toAlgForm. Define lastLevelChar as the product over places and noninitial blocks of evaluation, block projection, determinant and tame character.
- 365–392. For k in lastLevel its reductions are triangular with identity chosen first block. Specialize the action law at s=1 to prove level-character membership.
- 393–420. Evaluating the character product gives exactly the scalar. Codomain restriction defines lowerChainAtLevel. firstBlockLift lifts diag(s,1) at chosen places and identity at Q.
- 421–448. Rows outside block zero are identity rows. Hence the extension is triangular and all noninitial blocks have determinant one, so the character product is one.
- 449–457. Substitute the lifted reductions and cancel the scalar for chosen GL equivariance.

## New/UpperBound/Seesaw/GluedLevel.lean | 1–165

- 1–28. The grading embeds the small unitary group into frame coordinates. For odd string length the lattice couples the last small vector to the middle, requiring control of a marked-row congruence.
- 29–56. Under SpansLattice seek a uniform integral R expressing the embedded difference as RᴴMR. For odd s divide the final row of h−1 by π and column by its conjugate.
- 57–84. Take R from the small-block rows of the integral frame correction. In rational coordinates the Gram times the difference lives on that block and the corresponding frame rows equal DR.
- 85–112. The Gram identity replaces the inverse frame, yielding the formula by parity. For split squarefree π at least one of π and its conjugate is locally a unit everywhere.
- 113–140. The marked-row congruence and unitarity clear both odd divisions, giving standard level. Trivial reductions are equivalent to strict valuation bounds on every difference entry.
- 141–165. Outside P and conjugates the scaling factors are units, so M retains strict bounds. Integral R and its adjoint preserve them termwise and ultrametric summation finishes.

## New/UpperBound/Seesaw/EdgePairEvaluation.lean | 1–1199

- 1–28. Split zero terms into real and finite maps along isotropic frames. Paired evaluation on the Y tower reduces the opposite outer sum to definite pieces and possible hyperbolic planes.
- 29–56. Middle double lifts have one plane and the last none. Triple Weil equivariance concerns both the Hom splitting and finite evaluation. The zero term averages along k modulo rational vectors.
- 57–84. The finite zero term preserves finite data and factors translated tensors. Its vacuum image is controlled by the quotient lattice and Heisenberg translates.
- 85–112. Define zeroTermFin by inserting the adapted real vacuum. Equivalently undo the adapted finite action, project to the real vacuum, restore the full action and take the zero term.
- 113–140. The adapted vacuum slice gives a nonzero multiple of the smaller vacuum. Finite parabolic equivariance follows from the full law with inverse chiAdelic of the frame determinant.
- 141–168. Mixed-model translation sends vacuum generators into the smaller finite span after the adapted action. Extend by linearity and remove projReal there. Seek factorization uniform in the finite input.
- 169–196. Separate adelic translation, undo the adapted real action then apply the bounded Fock map. For z=iw+kb the semicharacters agree and the mixed law transports translation to w.
- 197–224. For periods MΛ with MM′ᴴ=1 rescale the isotropic basis so M′ᴴkt is integral with integral left inverse L. Test v=tᴴkᴴy against the self-dual lattice.
- 225–252. The isotropic period ktx fixes both f and zero-term evaluation. Commuting with translation y forces trivial character by nonvanishing. Thus v is integral and Lᴴv solves the orthogonality condition.
- 253–280. Define the finite embedding and isotropic basis. zeroTermLattice consists of w admitting an integral lift iw+kb, closed under addition and negation by combining b witnesses.
- 281–308. Adjoints of k and i recover the dual and quotient coordinates in the frame. Orthogonality to k kills the dual component, leaving precisely iw+kb.
- 309–336. Specialize the support criterion to the vacuum and identity period matrices to write y=iw+kb+l with l integral. Adding such l changes the vacuum translate only by a finite-order phase.
- 337–364. Remove l by its negative and transport translation to w. If the vacuum image vanished, the support criterion would force vanishing on every generator and hence the whole finite part.
- 365–392. Contradict the adapted nonzero witness. Quotient-lattice translations fix the vacuum image by integral lifting. For an arbitrary moved vacuum start pulling representatives of gΛ modulo Λ back through g.
- 393–420. The pulled-back representatives index the quotient bijectively by uniqueness. Reindex the vacuum sum with coefficient finMultiplier divided by its squared norm. Introduce B=ig+kc.
- 421–448. Applying Bᴴ to iw+kb returns g⁻¹w by orthogonality. If B is integral then Bx gives a lift for gx whenever x is integral.
- 449–476. Apply integral Bᴴ for the converse. Factor the identity using radical, Levi and adapted components to obtain an integral B from the inverse adapted action on i.
- 477–504. Read finite entries off the adapted frame. This realizes zeroTermLattice as gΛ. Pull both arguments of the duality pairing back through g.
- 505–532. Unitarity transfers self-duality to gΛ and hence to zeroTermLattice. Dualizing an inclusion gives equality. Relate finite index to the multiplier norm.
- 533–560. The nonzero squared norm proves finite relative index, also for the quotient lattice. Its translation invariance singles out the moved vacuum line.
- 561–588. Combine the two nonzero scalars for the representative sum. For translated input split off the zero case, then use y=iw+kb+l and compare w with gBᴴy.
- 589–616. The difference gBᴴl belongs to the quotient lattice. Its action fixes the vacuum image, leaving a finite-order character factor. Introduce the graded triple setting.
- 617–644. GradeZeroPart records an indexing of grade zero, supported isometric inclusion and opposite-weight Gram pairing. Begin the block sum formula in rational coordinates.
- 645–672. The block formula follows by multiplication. Off opposite weights J vanishes, giving positive and negative projections P J = J Q entrywise.
- 673–700. Conjugating projections gives positive-positive vanishing for J⁻¹ and equal ranks by trace. Use the positive basis columns and their J⁻¹ images as splitting frames.
- 701–728. Check Gram blocks by support and inverse identities. Count sign fibers with the zero injection and equal opposite counts. Prepare the even-weight Hom construction.
- 729–756. Odd middle-string weights preclude matching even target weights. Tensor the inclusions and calculate the Kronecker Gram. Stack the first string adjoint above the second map.
- 757–784. Pass to finite frame coordinates. Definite groups fix string maps by support. Require odd initial length, successive truncated decrements and matching first two generic constants.
- 785–812. DoubleLiftData adds a hyperbolic presentation of grade zero, even outer dimension sum and determinant-preserving intertwiner. The stacked map on zero rows is prescribed by selected grade-one columns.
- 813–840. The middle string has even length. Outer strings are odd or empty so their grades are even. Apply the Hom construction to identify degree zero.
- 841–868. Compose the grade splitting with target plane removal. finEval translates, takes zeroTermFin and applies arrowTensor’s left inverse. Recover the zero term on arrow products.
- 869–896. Finite-part preservation justifies inversion. For g trivial off weight zero and intertwining g₀ there, build a frame action from blocks of g and transposed h⁻¹.
- 897–924. Compare positive columns and degree bounds entrywise. Count s′/2 negative string indices and positive target indices for the determinant. Use the inclusion identity on nonpositive rows.
- 925–952. State exact tripleWeil compatibility. Plane removal fixes the frame and intertwines the inclusion, yielding the splitting character at det g′ raised to the number of planes.
- 953–980. Combine zero terms. The grading dimensions, outer parity and preserved determinants match all scalar exponents. Rational block identities verify support and intertwining.
- 981–1008. For finite k whose embedded image is finite k′, compare the two tensor actions. Trivial real components let tripleWeil commute with integrated Fock vectors.
- 1009–1036. Apply full equivariance to zeroTermFin. Identify the finite translation as two string maps, then commute it through arrowProduct via invariance. Introduce the nonfinal pair.
- 1037–1064. Take the two central string indices z,z′ with norms N,−N. Together with definite indices these exhaust grade zero. Check the hyperbolic basis (z−z′)/(2N), z+z′.
- 1065–1092. Use the identity embedding and compute the chosen grade-one column via reversal. For s=1 and p times its conjugate equal to N, adjoin the single string index instead.
- 1093–1120. Every grade is zero. Scale the new column by p⁻¹ for norm one. Embed the last group block diagonally fixing this column and preserving determinant.
- 1121–1148. With no planes the grade-one indexing is empty and the stacked condition reduces to vanishing. Grade Yₖ before the final space with string length 2ϱ+1−k.
- 1149–1176. The two imaginary factors give a common conjugation-fixed generic constant. Use the standard last space with empty string. Choose middle, last or zero evaluation according to i versus ϱ.
- 1177–1199. Discharge parity and endpoint conditions. Define the residue count M^(f nₘ²), translate each point datum with its next chain character and evaluate paired arrow products.

## New/UpperBound/Objects/PoincareMap.lean | 1–259

- 1–28. The period uses the generic unipotent character and a Weyl functional on the transformed algebraic source. Its representative lies at principal level and the prescribed discrete series type.
- 29–56. Finite dimension supplies completeness. Apply Riesz to the conjugated functional and reverse arguments by conjugate symmetry. Invert the flipped inner product to define the linear rieszMap.
- 57–84. Apply the inverse identity. Evaluate forms pointwise and sum right translates over K modulo J∩K without normalization.
- 85–112. For J-invariant input left multiplication permutes cosets and J absorbs changed representatives. Against a K-invariant form each translated product has the original quotient integral.
- 113–140. L² pairing permits termwise integration, giving relative index times the integral. Continuous rationally invariant products on the compact Bessel quotient are integrable.
- 141–168. Odd initial length supplies source equivariance. Integrate the source times conjugated right translate by (g,1) and verify source linearity using integrability.
- 169–196. Conjugation gives semilinearity in the principal form. Define poincareAt by Riesz representation with the chosen Bessel measure.
- 197–224. The Petersson identity follows by evaluation. Inner product extensionality gives linear scaling in t. Consider a conjugate-type test form of level J with finite chosen-level quotient.
- 225–252. Conjugate its level trace into the principal space. Replace the index-weighted product integral by the Petersson pairing and expand the resulting period into translated summands.
- 253–259. Equivariant integrability for each (g,q.out) justifies exchanging the finite sum and period.
