## Lib/GLn/SchurModule/Basic.lean | 1–770

- 1–37. Polynomial variables allow infinitely many columns. The triangular action uses colours and the Weyl module uses coordinates dual to minor products. The kernel determines its integral Gram matrix.
- 38–70. Choice supplies candidate bases and coordinates. Right multiplication by the triangular part uses only indices i≤j. Each height h contributes κ copies of the first h unit exponents.
- 71–99. A filling assigns arbitrary row tuples. Define the jet by factorial-weighted power series coefficients on the monomial basis, restrict to polynomials for the Fock form and take determinants in initial columns.
- 100–134. The equalizer defining ∇ tests a generic triangular matrix. Standard sets must span all filling products independently over every ring and satisfy a complex alternant identity even at repeated variables.
- 135–172. Project out independence, spanning and the character identity, then reassemble the three hypotheses. No quotient by the Vandermonde is needed and no equality with ∇ has yet been deduced.
- 173–207. Classical choice selects a finite set, valid once existence is known. Enumerate rows by rank and multiply one chosen minor product per colour in the sigma type of rows.
- 208–238. Leading principal minors define the highest polynomial, whose integer Fock square defines the hook number. FitsRanks excludes intermediate excess heights but permits columns exactly as tall as the smaller rank, recorded separately.
- 239–268. Left substitution by a rectangular matrix pulls polynomials back to the smaller row space. Permutation arrays test row numberings. Introduce basis combinations and evaluation of generic square matrices.
- 269–302. Specializing a generic matrix returns its entries. Expand the jet by monomial coordinates and isolate one factorial by erasing its index. Incrementing that exponent contributes the successor factor.
- 303–331. Shift support by a variable and match that successor with the power series derivative coefficient. Restriction gives the monomial and constant formulas and multiplication–derivative adjunction for polynomials.
- 332–363. Each Schur row uses a chosen preimage of the substituted basis vector under combination with a common determinant factor. Existence suffices for the displayed reconstruction. Count occurrences to define row weights.
- 364–396. Substitute yᵀ into the highest polynomial to get the kernel. Two inverse choices first extract x-coefficients over ℤ[y] and then y-coefficients over ℤ. Reconstruction assumes outer independence and a joint expansion.
- 397–425. Injectivity identifies the outer coefficients with any supplied expansion, then each row has a preimage. Cast this Gram matrix and multiply coordinates by it before forming toPoly. Evaluation reads the basis directly.
- 426–463. For linear substitution zᵀx, polynomial induction and Leibniz give the chain rule. Transfer each variable of the first argument across the Fock pairing by differentiation to obtain transpose adjointness.
- 464–497. Express substitution as binding to linear forms. This gives identity, multiplication in order and coefficient change. Exponents in the finite antidiagonal have fixed degree, preserved on substituted monomials.
- 498–527. Reconstruct a homogeneous polynomial coefficientwise. Expanding the inner substitution therefore proves multiplicativity of the symmetric power matrix. Families of exponents inject into exponents on product variables.
- 528–559. Assemble polynomials by summing projected coefficients at these exponents. Symmetric powers commute with ring maps by coefficient extraction. The next section allows different coefficient rings for the identities.
- 560–592. Testing semi-invariance in every algebra is equivalent to the generic identity by two-stage evaluation and the generic instance itself. Multiplicativity of the diagonal character adds the weights.
- 593–622. A monochrome initial minor transforms as the determinant of the selected block times an upper triangular determinant. The latter equals the character of the sum of the initial unit weights.
- 623–656. Blockwise row combinations commute with right triangular multiplication by exchanging finite sums. Thus substitution preserves the weight. Applying z after z′ on polynomials uses the matrix product z′z.
- 657–684. Symmetry follows by restricting both factorial sums to common support. Monomial induction transports jets across ring maps, and power series inclusion commutes with coefficient change.
- 685–720. For transposed row substitution prove a separate chain rule with colour and column equality checked on each generator. Induction on the first polynomial then moves substituted variables to derivatives of the second.
- 721–745. Positivity needs a star-ordered domain. Every support coefficient is regular and conjugates a positive factorial product. Evaluating diagramWeight leaves precisely heights strictly between i and the bound.
- 746–770. Weights add under addition of multiplicities. Determinant expansion transports basis, highest and determinant polynomials through ring maps. Zero determinant exponents give one.

## Lib/GLn/SchurModule/MinorBasis.lean | 1–883

- 1–34. Bordering and leading coefficient descent address opposite directions of the induction on rows. The target is a single finite family valid simultaneously over all rings, with coloured columns.
- 35–68. The character statement concerns one colour. The construction seeks existence without identifying semistandard tableaux. Lex order on the opposite indices puts the largest differing column first.
- 69–101. HasLeadingTerm combines a degree bound with one specified coefficient, possibly zero. Bounds add under multiplication and isolate the product coefficient even with zero divisors.
- 102–130. In a sum only the maximal assigned exponent contributes at its index. If the designated summand is absent its coefficient must be zero. Finite products follow by adjoining factors.
- 131–159. Multiply powers with singleton leading exponents to recover a finitely supported exponent. Split off one row by renaming variables. Interlacing bounds use truncated successive differences.
- 160–194. Assignments respect column colours. Splitting sigma sums identifies diagram and column weights. Graded multiplication of monochrome determinants puts each product in the required ∇.
- 195–228. With no border the minor is constant in the singled-out row. Appending x gives a cofactor sum whose largest variable comes from the final column, with positive sign and old determinant.
- 229–263. At colour c(x), weight differences count columns of exact height i+1. Interlacing lets one choose γᵢ of them. The lift must work over all rings and also preserve the specified entry product.
- 264–299. Mark chosen columns by e∈{0,1}, shorten to k=h−e and write γ as a sum of singletons at k. Restore x at marked ends. The columnwise calculation gives the weight decomposition, leading term and extra |γ| factors.
- 300–329. Subtract powers of xᵢ times preceding columns to expose geometric sums. Expansion along row i gives the signed product of differences and leads to a lower-dimensional alternant recursion.
- 330–366. Antitonicity orders the exponents. Match geometric-sum choices with reversed exponents of μ=l−γ. The filters enforce l(N+1)=0 and μ(N)=0 on corresponding sides. Reindex the remaining power sum to |γ|.
- 367–403. Two-stage evaluation reduces to evaluating coefficients and variables separately. A collision after merging adjacent exponents fixes their sum and all other positions. Equality at i would force full equality.
- 404–435. A distinct collision with nᵢ≤γᵢ thus strictly exceeds γ at i+1. To prove interlacing assume a violation, which forces nonzero γ and hence a nonzero leading coefficient.
- 436–470. Work with T over polynomials in s. Shear the other rows by T, recovering the identity at T=0, and merge adjacent exponents in row x. Use an upper triangular block with diagonal s,T and upper entry −1.
- 471–503. Verify entrywise that the left substitution factors through T↦sT. The requested T-degree exceeds the s-degree so its coefficient vanishes. On the right strip the character and isolate the γ summand.
- 504–538. Any other contributing exponent would meet both the collision condition and nᵢ≤γᵢ, contradicting maximality. Semi-invariance now contradicts the nonzero coefficient. Next extract the lowered weight of that coefficient.
- 539–571. In the generic triangular action the jth variable leads with its own diagonal entry. Products of powers and the maximal summand rule give the transformed top coefficient, including the zero case.
- 572–606. Identify this substitution with triangular multiplication on generators. Split the weight character and cancel the γ-part because the generic diagonal monomial is regular even over rings with zero divisors.
- 607–639. Package independence and containment of ∇ in the span uniformly in the coefficient ring. Only a subsingleton colour type with a chosen colour carries the additional alternant formula.
- 640–675. A linear combination with fixed assigned exponent has that bound and the combined coefficient by linearity. For independence of the whole family split a hypothetical nonzero relation by exponent.
- 676–706. The maximal nonzero block gives a zero relation among its independent leading coefficients. Spanning instead assumes each lowered ∇ lies in the corresponding span and each lift has the original weight.
- 707–740. Well-founded induction selects the interlacing leading exponent. Express its coefficient in the lower span and lift the same finite combination. Subtract within ∇ to kill the coefficient without increasing degree.
- 741–774. Strict decrease invokes induction. Equal degree forces zero since its coefficient vanished. Counting taller columns proves antitonicity. For empty rows and zero heights the unique product is one.
- 775–806. With no rows every polynomial is constant. If some height is positive, evaluation at the zero triangular matrix kills semi-invariant constants, and the empty family also gives the required zero alternant.
- 807–843. Recurse on row cardinality. For each admissible exponent choose shorter columns and border the inductively obtained products. The dependent sum of these families satisfies both leading-term criteria.
- 844–883. Expand both alternants at the omitted row. The zero weight allows only γ=0. Compare sums with the common factor retained, so repeated coordinates cause no division. The skipped enumeration and lifted entry products give the inductive identity.

## Lib/GLn/SchurModule/SchurMatrix.lean | 1–1014

- 1–33. The square representation uses substitution coordinates twisted by determinant units. The highest-weight claim concerns a functional supported where each row count reaches the enumerated partition bound.
- 34–69. Rectangular matrices require FitsRanks for the general existence result. The determinant exponent records the smaller full height only when ranks differ.
- 70–102. Combine placewise fillings into a coloured filling indexed by triples. Splitting the sigma products proves membership. For one alphabet use the standard family with colour Unit.
- 103–139. Rewrite each product and prove injectivity of its filling index via independence over ℤ. Transfer spanning through ∇ and transfer the character to the image set. Existence validates the epsilon choice.
- 140–172. On the chosen subtype, independence restricts directly and finite span gives explicit coordinates for any tableau product. Reindex the subtype sum to recover the alternant formula.
- 173–205. Separate a place by viewing its variables as coefficients. The remaining family is independent over this polynomial ring by strong induction, with the empty product covering zero places.
- 206–238. Combine the two independent families by splitting the index tuple. For regularity of determinant powers reflect y to I−y and embed in power series. The transformed constant coefficient is one.
- 239–264. Substitution in a full-height minor factors the matrix into selected rows of z and the enumerated variable block. Taking determinants gives the factor for any tuple and hence the square determinant character.
- 265–296. Append e full columns per place by a disjoint sum of column indices. Recompute the weight and invoke the coloured family theorem. It remains to expand each resulting product.
- 297–328. Recover ordinary rows from their colour subtypes. Expand shorter products in the chosen basis. Full columns are scalar multiples of the enumerated determinant by substitution with identity, including repeated rows.
- 329–363. Rename into each block and distribute products of sums. At zero extra exponent the resulting containment and membership give exactly the range of the injective combination map. Its chosen inverse reconstructs every member.
- 364–400. Regularity preserves independence after determinant multiplication. For an additive subgroup A embed the additive quotient in a square-zero extension. Integer polynomial coefficients turn vanishing classes into a relation there. Independence kills every coordinate class without requiring an ideal.
- 401–427. Equal row families fit with zero exponent. Independently of fit, any matrix satisfying all expansion equations supplies the necessary preimages and equals the chosen Schur matrix by uniqueness.
- 428–460. A diagonal substitution scales each minor by its row entries. This gives a diagonal Schur matrix and reduces the denominator-cleared character formula to the one-place identity.
- 461–486. Identify enumeration lengths with ranks and weight-zero alternants with Vandermonde determinants. Distribute the trace over places. Identity substitution gives identity and regrouping diagonal factors gives row-count powers.
- 487–524. Split the larger height range at the smaller rank. Only the boundary height contributes to the difference under FitsRanks. Weight preservation and determinant-twisted spanning now supply the actual rectangular expansion.
- 525–558. Map the expansion coefficientwise through a ring homomorphism and use uniqueness over the new ring. The entrywise version also holds. Begin left multiplication by a square matrix on the larger space.
- 559–596. Expand g then z to obtain S(gz)=S(g)S(z). In the reverse setup substituting the smaller square g after z acts on the extra determinant too, giving the scalar ∏det(g)ᵈ in S(zg).
- 597–630. The determinant exponent restricts definitionally to one place. To identify entries with products of local entries, first reindex each Unit-family expansion by a single basis tableau.
- 631–667. Rename the local variables, multiply and distribute to verify the global expansion. Left scalar matrices give homogeneity by the larger diagram’s box counts. On GL twist by integer powers of determinant units.
- 668–705. The weight results start with column injectivity. Repetition would make an integer minor vanish by equal rows, contradicting independence over ℤ of the whole product family.
- 706–737. Fibre counts sum to the number of boxes. A column contributes at most min(|A|,h) entries in a row set A by injectivity and its own height.
- 738–766. Summing those capacities gives the initial partition sum. Equality forces every short column into A since each bound is attained. Evaluation after substitution evaluates at the matrix product array.
- 767–796. Evaluate each expansion to obtain detPow(y)·S(z)ev(y)=ev(zy). Zero determinant exponents remove the factor. Nothing here licenses dividing by the value at singular y.
- 797–829. The kernel belongs to ∇ by substitution and evaluates to one at its defining permutation array. Columns confined to initial positions should give the kernel scaled by the basis evaluation.
- 830–867. Factor each such minor through a position matrix. Only the designated position contributes to each product entry. Conversely a position beyond the height gives a zero row on evaluation.
- 868–899. For an admissibly supported functional use this factorization or the zero evaluation. In the latter case a nonzero functional value would force saturation on the first k rows, contradicting the offending position.
- 900–934. One place of rank above one and only height-one positive columns give degree-a first-column monomials. Count occurrences after transport along q to obtain their exponents. Height zero contributes one.
- 935–974. Independence makes the exponent assignment injective. Every degree-a first-column monomial transforms with the required weight. A missing exponent would have coefficient zero in its own expansion after renaming, contradicting coefficient one.
- 975–1014. Scale z by c and reindex the homogeneous expansion. The (i,j) Schur entry times cᵃ uses the (φj,φi) symmetric-power entry of reindexed c zᵀ. Specializing the generic square matrix proves continuity over topological rings.

## Lib/GLn/SchurModule/TensorModel.lean | 1–345

- 1–39. Increasing column fillings index exterior tensor coordinates. The embedding uses the rows of integral minor-product coordinates in the chosen polynomial basis. Its proposed splitting is as an integral module.
- 40–70. A subset of prescribed cardinality has a unique increasing enumeration. Use the equivalence with ordered embeddings to reindex the Cauchy–Binet formula.
- 71–106. Reindex a row combination of variables as a matrix product with constant coefficients. Cauchy–Binet gives the sum over increasing minors. Each tensor filling chooses one increasing list per column.
- 107–136. Transport row numbers to actual rows to define filling polynomials. The tensor matrix uses a determinant per column with output rows and input columns. Transposition swaps these selections.
- 137–171. Apply the determinant sum to each selected tuple of rows. Products distribute into a sum over all fillings. When the starting tuples are increasing this gives precisely the tensor matrix row.
- 172–209. Choose filling coordinates over ℤ and cast the matrix F. Membership in ∇ ensures the integral expansion exists. Transporting the determinant coefficients proves reconstruction over every ring.
- 210–241. F sends evaluation vectors to filling values. Its transpose converts a tensor to coordinates for the corresponding sum of filling polynomials. Square Schur rows reconstruct substituted basis polynomials directly.
- 242–273. Compare rows by injectivity of basis combination to get F S(z)=M(z) F. To span ∇ use identity substitution in arbitrary-order basis products, giving combinations of increasing fillings.
- 274–305. Lift each integral basis polynomial to an integral sum of filling products. The resulting rows give QF=1 by coordinate uniqueness. The evaluation-span comparison separately assumes an infinite field.
- 306–345. An annihilator yields a polynomial vanishing everywhere and hence in the kernel of Fᵀ on coefficient vectors. Evaluations give the reverse inclusion. For integral v in that rational span any preimage must equal Qv, proving saturation.

## Lib/GLn/SchurModule/WeylKernel.lean | 1–693

- 1–38. The hook number is a Fock square. The distinct Gram matrix is extracted from the two-array kernel. Its tensor interpretation should yield positivity and adjointness. Unitary density enters the scalar commutant result.
- 39–73. Evaluation at the identity proves the highest polynomial nonzero. Trivial integer conjugation gives strict Fock positivity. Multinomial divisibility bounds products of factorials by the total factorial.
- 74–106. For two signed monomials the pairing is bounded above by the factorial of the first degree. Expand determinant products over independent column permutations. Every exponent has the same total degree d.
- 107–138. The number of permutation choices is at most d!. Bilinear expansion therefore bounds the square by (d!)³ and hence by (Lᴸ)³ when d≤L. Apply this to leading principal minors.
- 139–174. Extract the square part using the specified column numbering. Applying its Schur matrix to the permutation evaluation should recover arbitrary evaluations because the basis reads only the initial columns.
- 175–214. Verify agreement in those columns. For maps to a free module over a domain test by linear forms, multiplying the comparison by detPow. Vanishing at its zeros is automatic. Polynomial uniqueness on infinite grids and twisted independence suffice.
- 215–246. Base change transports the kernel. Write it as a product of leading determinants of yᵀx. Exchanging arguments transposes each block, identifying the kernel with evaluation of the generic one.
- 247–278. Use this symmetry and generic semi-invariance to obtain the triangular character in y. Evaluating toPoly gives the dot product of ev(y) with Gξ. Introduce a reindexed block augmentation.
- 279–317. Adjacent partition differences count exact heights. For g vanishing above the diagonal in the chosen order, row substitution in the frame kernel corresponds to a right triangular operation by transposed entries. Compute its diagonal character.
- 318–353. A unit summand raises rank by one. Expand the generic kernel over ℤ[Y]. Its coefficients are semi-invariant in Y, and additive subgroup descent puts each coordinate there too. Expand again and specialize to get toPoly(ev(y))=K.
- 354–390. To relabel places, test on evaluations and rename the polynomial variables. The resulting Gram matrices correspond under the same reindexing on both axes. Begin a separate Cauchy–Binet expansion of the kernel.
- 391–429. Transpose the numerical minor and distribute over fillings. Both FᵀF and G give the same kernel upon applying to evaluations and forming basis combinations. Deduce equality over ℤ, transport it, then express toPoly by filling values.
- 430–469. Symmetry is immediate. Over ℂ the integral left inverse gives injectivity and the real entries identify transpose with adjoint, yielding positivity. Over general rings tensor intertwining gives G S(g)=S(gᵀ)ᵀG.
- 470–503. For row vectors, the substitution criterion cancels a regular polynomial determinant. The column-vector toPoly formula assumes a characteristic-zero domain and transposes z after multiplying by the determinant polynomial.
- 504–540. Split the larger product at the smaller rank, where the full minor contributes both determinants. Compare linear maps on evaluations with D(y)≠0 and cancel that scalar. Complex positivity implies nonzero integer determinant and injectivity in characteristic-zero domains.
- 541–580. Over ℂ invertibility gives the entire range ∇. The density argument starts with entire dependence of matrix polynomials on their inputs because each entry is linear.
- 581–610. Exponential is a submersion at zero. For each y continue along an entire path whose real parameters give skew-adjoint exponents and whose value at i is y. The identity theorem gives vanishing on all exponentials.
- 611–640. Over characteristic-zero fields test linear maps on GL translates of the permutation evaluation. Nonvanishing of the full determinant product makes every square part invertible after reindexing. These translates suffice by evaluation extensionality.
- 641–668. Apply unitary density to entries of the commutator on the frame v. Use a diagonal with one entry 2 to distinguish the frame weight at each row.
- 669–693. Comparing norms forces the frame weight at every nonzero coordinate of Tv. Extend those coordinates to a polynomial functional via a left inverse. The support result gives Tv=cv. Commutation on v gives that same scalar on every translate, proving the scalar conclusion by cyclicity.

## Lib/GLn/SchurModule/Polarisation.lean | 1–329

- 1–36. Two outputs use unitary translates. Polarisation gives coefficients independent of the evaluation algebra. Averaging gives one scalar for every functional meeting a specified character condition.
- 37–72. Separate any vector outside the orbit span by a functional. Schur orthogonality forces its value times the nonzero Gram square and inverse dimension to vanish, contradicting separation.
- 73–105. Lift two semi-invariants through complex toPoly. With twist zero conjugating a unitary still gives a unitary, and toPoly converts the action into substitution by its transpose. Map the spanning relation forward.
- 106–137. Paired determinant products respect algebra maps. Renumber the p columns to apply Cauchy–Binet. Each determinant becomes a sum of maximal minors having the same initial-segment weight.
- 138–173. The strict rank inequality ensures the desired column height occurs in the diagram. Multiplication adds the weights. Substituting z puts z on the right of each η. Seek one finite combination for every target algebra.
- 174–205. Evaluate the fixed row selector at its transpose. Injectivity of r makes the product identity and proves nonvanishing. Irreducibility gives finite coefficients for generic variables before applying any evaluation map.
- 206–239. Average square-matrix translates with a continuous weight. Encode the translates over polynomial coefficients in the entries of a generic translating matrix to have one finite support for all u.
- 240–272. Integrate each coefficient and use compactness for integrability. Finite sums then commute with arbitrary linear functionals. To recognize a determinant power, transpose the variables of the difference and evaluate on unitaries.
- 273–301. Determinants survive transpose. Zariski density and polynomial extensionality identify the polynomial. Define the multiplicative determinant character χ and form the mean with weight χ(u⁻¹).
- 302–329. Evaluation at xᵀ turns a translate into evaluation at (xu)ᵀ. Left invariance gives aχ(x), identifying the mean. Applying M cancels the character under probability integration and yields the claimed common scalar.

## Lib/GLn/SchurModule/LeadingRows.lean | 1–502

- 1–36. The multiplier sought is the smaller diagram’s hook number. The proof transports a tensor through adjoining leading rows and compares polynomials on arrays with invertible top blocks.
- 37–74. Appending shifted entries to the leading interval preserves strict increase by splitting both indices into old and new positions. Induction bounds each increasing entry below by its index.
- 75–106. If every required initial value occurs, strong induction forces it to occur at its own index. Deleting q rows shifts the column counts by q. The rank equation allows the reverse operation.
- 107–138. Define leadingWedge separately for heights below q and at least q. Short columns consist of the initial interval. Taller ones append the translated smaller filling. Record both evaluation rules.
- 139–175. Reading the tail proves injectivity. For the range criterion truncate each long column and subtract q. The index lower bound makes subtraction exact, preserving strict increase and giving entries in the smaller rank.
- 176–206. Reattach the prefix and check every position, using the fixed-point hypothesis for short and leading positions. Read arrays in the chosen row order and extract their q-square top blocks.
- 207–238. To test integral polynomial identities use the generic array over its fraction field. Identity specialization proves each top determinant nonzero there. The coefficient embedding is injective. Inversion is only used as such on unit blocks.
- 239–276. Define the remaining array by D−CA⁻¹B. Reindex the augmented minor by a sum of index sets on both axes. Check its four blocks and identify the complement entrywise before applying the block determinant formula.
- 277–307. Complete a smaller array to diag(I,y). For general arrays define a common factor using each short leading minor and one top determinant per longer column, including those of height q.
- 308–344. Evaluate short columns by the fixed initial positions and tall ones by the complement formula. Splitting the product at q pulls out exactly this common factor, independent of the smaller filling.
- 345–383. For diag(I,y) all leading factors are one and the complement is y. Conversely a missing required leading row creates a zero column in the selected minor, forcing the entire product to vanish.
- 384–414. Nonvanishing therefore places the filling in the wedge image by strict increase. Define the integral incidence matrix of this injection. Exchanging sums shows its pairing with filling polynomials amounts to adjoining the prefix.
- 415–445. Rewrite the integer evaluation tensors by their filling coordinates. In the image only the unique preimage survives. Outside it both the incidence sum and block evaluation vanish.
- 446–475. With F the larger embedding and Q its integral left inverse, FQ fixes the lifted evaluations. Extensionality over ℤ proves FQW=W for the whole lifted matrix W. Thus QW supplies integral coordinates.
- 476–502. Invoke the earlier Gram result on the smaller filling. Lift its witness and compare both tensor expressions where top blocks are invertible. Both are the same leading factor times the smaller identity on the complement.

## Lib/GLn/Branching/NormBound.lean | 1–713

- 1–38. The new row sits first for γ and last for κ′ in the branching polynomial. The norm result requires equivariance and a specific image of the extremal covector. It does not construct that map.
- 39–72. The relevant kernels are products of leading minors at frame arrays. Insert a fresh row at a chosen index by the finite successor and option equivalences, keeping old rows ordered.
- 73–102. Multiply the two frame kernels. Scaling only the new row gives the character counting positive γ columns, since the block scalar is diagonal in either order and κ′ never uses that row.
- 103–133. At a permutation array only the inverse-numbered row survives in each sum, yielding an explicit product of minor powers. Permutation substitution acts directly on selected row tuples.
- 134–168. Cycle p to the front while advancing earlier positions. The full rotation adds one away from the last position. Define extremal rows using the original order on the first k columns and rotation on the rest.
- 169–204. To combine two kernels on one alphabet assume κ₀(h)=κ′(h)+γ(h) at positive allowed heights. Split the finite product there. Empty minors ignore the zero-height multiplicity. Define the corresponding filling after deleting p rows.
- 205–240. Reattaching p rows produces position s when s<p or j<κ′(h), and s+1 otherwise. Comparing the renamed minor with the extremal one requires excluding the first-column case at positive low heights.
- 241–276. For j<k the height exceeds p, so the front cycle permutes the selected rows with its determinant sign. Otherwise position p is omitted and all positions become s+1 in order, giving sign one.
- 277–313. Multiply the individual signs and use permutation substitution to identify the lifted product with the shifted γ and unshifted κ′ kernels up to that sign. Seek a positive integral multiplier controlled by heights ≥q.
- 314–351. Take p=min(q−1,rank−1) with natural subtraction. The smaller hook supplies the multiplier. A transposed permutation Schur action handles renaming. Every surviving positive residual height comes from h≥q, giving the required box bound.
- 352–389. The norm argument uses a transposed tensor contraction. Define principal minors in chosen order. Branch rows now use γ columns with the new row first followed by κ′ columns avoiding it.
- 390–419. The tableau product equals the branch polynomial. Extended tensor coordinates are products of minors of diag(a,1) with branch rows and filling columns. Skipping the insertion position recovers old indices.
- 420–449. With the new row first expand along that unit row to reduce size h+1 to h. With it last every initial minor up to the old rank is unchanged.
- 450–482. The contraction uses the different relation κ₀(h)=κ′(h)+γ(h+1). Partition branch columns by type and reindex heights by the old rank plus one. Identify the empty minor and the old full determinant separately.
- 483–513. Peel off the empty γ factor and the full κ′ determinant power. Combine remaining exponents at positive heights. The resulting product controls pairings of extended tensors.
- 514–543. Multiply block matrices and apply Cauchy–Binet in each column. This computes the bilinear dot product using abᵀ. Independently evaluate the kernel and transpose each minor to express the evaluation Gram pairing via yᵀz.
- 544–578. Assume the Gram-weighted frame row times B represents c times the branch polynomial and B obeys the twisted block identity. Substitution by diag(yᵀ,1) expands this row through the transposed filling matrix.
- 579–606. Gram adjointness transports the frame to evaluation at y. Block equivariance introduces the full determinant weight d(y) in the pairing identity. Evaluations with d(y)≠0 span by annihilator testing and polynomial extensionality.
- 607–638. Conjugation commutes with extension by the determinant formula. For abstract families with matching Hermitian products, use the same finite coefficients expressing η to form M in the tensor family. Their squares agree.
- 639–663. The pairing hypothesis identifies this square with ⟨M,u⟩. Cauchy–Schwarz and nonnegativity give the projection estimate without division by a possibly zero norm. State the squared branching bound with c².
- 664–688. Normalize the extended tensor of the transposed square part by d(y)⁻¹. On the allowed arrays the factor d(y)d(z) cancels, yielding bilinear isometry. Normalization also commutes with conjugation.
- 689–713. Divide the transported pairing only at d(y)≠0. Conjugate the first array to get Hermitian equalities. The real embedding matrix identifies tensor square with Weyl norm square. Projection against c times that tensor gives the c² bound.

## Lib/GLn/Branching/IntegralMap.lean | 1–525

- 1–35. Construct an integral matrix from a special kernel value. Separate equivariance, a bound on the squared Gram norm and spanning of the complex unitary intertwiners.
- 36–70. SpansBranchingMaps quantifies over complex T intertwining the twisted representations at unitary g and lifts of diag(g,1). Its conclusion is proportionality. No nonzero conjunct appears.
- 71–106. Seek cyclicity for lower triangular blocks. Use the frame with the new row last and translate by the identity with final row all ones. The upper triangular correction U(M) matches above-diagonal entries and prescribes column sums.
- 107–143. Thus u+M−uU(M) is a lower block translate of u. The upper factor 1+U(M) scales the frame. Their product has identity derivative at zero, extending annihilator vanishing to all matrices by submersion. Frame cyclicity kills the row.
- 144–174. Define the branch kernel at x,y by acting with the transposed square part of x on the old rows. Multiply toPoly by the fixed determinant power of κ′. The kernel transports across ring maps.
- 175–209. The two factors give additive weights in y. A block change diag(g,s) moves gᵀ onto x by matrix multiplication and pulls out the s-character counting shortened columns.
- 210–240. Twisted toPoly intertwines the determinant-scaled Schur action with transpose substitution. Assume an integral preimage for c times the two smaller kernels. At a y whose new row vanishes beyond column zero choose a scaled translate of this preimage.
- 241–270. Expand along the new row, matching transposed minors and shifted numbering. The powers of the first entry and old full determinant account for the scaling. The aim is now an integral matrix with that prescribed frame row.
- 271–307. The polynomial equivariance sought allows singular g over characteristic-zero fields. Clear the generic new row by upper triangular column operations. This produces an integral representation of the scaled kernel times a monomial.
- 308–336. Expand the generic semi-invariant in y over ℤ[x]. Compare degree μ+δ after clearing with degree δ before clearing. Every coefficient belongs to the additive image of twisted toPoly. Subgroup descent lifts each basis coordinate integrally.
- 337–364. Transpose the collection of preimages into B. Its evaluation identity specializes over any ring. The frame gives the prescribed row, and over characteristic-zero fields evaluation extensionality, determinant regularity and toPoly injectivity yield block equivariance.
- 365–398. Assume c≠0 and the target determinant twist increased by the retained full columns. For proportionality select the source cyclic vector v and target Gram-weighted frame x. One scalar xTv will determine an intertwiner.
- 399–425. Form the linear equivariance defect. For a zero-defect map with zero test scalar, the triangular eigenrow and cyclicity give xT=0. Invertible translates and Gram adjointness then give TᵀG=0 and positivity forces T=0.
- 426–457. Cancel the common invertible twist at unitary points before applying density to polynomial defect entries. Each frame kernel is nonzero by evaluation, so the prescribed image forces xBv≠0. Subtract the scalar ratio times B.
- 458–488. Specify the interlacing data with γ shortened, κ′ retained and κ′ zero below q. The final matrix works over characteristic-zero fields on invertible blocks, satisfies a squared norm bound and spans. The statement omits explicit nonvanishing.
- 489–525. Apply the earlier hook bound to the shifted γ(h+1), construct B and use its complex restriction at s=1. Splitting det(x)=det(g)s gives the integer twists. Positivity permits squaring c≤(Lᴸ)³ and multiplying by the input norm square.

## Lib/GLn/Dual.lean | 1–1151

- 1–35. Complementary heights give an integral isometry intertwining inverse transpose up to determinant twist. Compose with comultiplication for mixed weights. The final pairing of opposite parameters additionally uses the Gram matrix.
- 36–68. Distinguish the two-sided integral inverse of duality from the left inverse of the Cartan embedding. Complementarity concerns positive heights strictly below rank. The evaluation frames use reversed enumerations.
- 69–105. For Jacobi’s formula rearrange A and multiply by a matrix combining inverse columns and standard columns. The product and auxiliary matrix have triangular block determinants. Squaring the row permutation sign removes it.
- 106–139. Realize every square matrix as a square part by summing over rows at a given position. Counting positive columns uses min(1,h) to ignore empties. Integer casts preserve matrix products. Complementarity is symmetric.
- 140–176. Reindex heights by finite negation, treating zero separately since only its unit factors matter. Enumerate the complementary row set increasingly. Equality of complements implies equality of original ranges and increasing enumerations.
- 177–213. Split columns into reversed last a and initial b, and rows into I and its complement. Their relative permutation gives a sign independent of the matrix and ring, matching Jacobi’s inverse-transpose minor.
- 214–247. Define the complementary filling by matching positive heights summing to rank and transporting the copy index. Empty columns use their unique sequence. The pointwise rule simplifies after identifying both indices.
- 248–281. Column injectivity yields filling injectivity in each direction. Finiteness then gives a bijection. The star matrix acts from κ′ tensors to κ tensors with a determinant power when the square parts are inverse transposes.
- 282–319. Multiply column signs only at positive heights. The signed incidence matrix satisfies PᵀP=1 by bijectivity. Read Jacobi on the two arrays with reversed numbering and reindex the complementary product.
- 320–358. Since empty minors equal one, distributing all signs and determinants gives exactly the first-row-length exponent. Seek the restriction J satisfying Fκ J=P Fκ′ and a formula on translates of the frame.
- 359–390. Set J=Q P Fκ′ with Q the integral left inverse for κ. Realize g and its inverse transpose as square parts. Check the restriction over ℂ on spanning frame translates and descend by injective cast. Frame transport itself holds over any commutative ring with units.
- 391–425. IsDualIsometry requires an integral inverse, Gram preservation, frame reversal and characteristic-zero equivariance with a negative determinant twist. Apply the restriction construction in both directions with reversed enumeration.
- 426–458. Reflect the height sum to see that the determinant exponents coincide. Testing on complex translates gives both inverse laws integrally. Identity gives frame transport. Translate testing gives equivariance and PᵀP=1 gives Gram preservation.
- 459–491. Unpack this structure for a supplied reversed enumeration. The next objective is to invert the original Gram matrix up to multiplication by the complementary diagram’s hook number.
- 492–524. Conjugate the complementary Fock matrix F to J F Jᵀ. Insert KᵀJᵀ=1 to obtain G B=hook′·1. Casting B and applying it to polynomial coordinates gives a preimage for hook′ times any semi-invariant.
- 525–556. Mixed weights add kp to reversed km using truncated subtraction. Define evaluation at a numbering and require an integral split embedding into coordinates indexed by the two factors.
- 557–591. The Kronecker Gram matrix must pull back to the mixed Gram matrix. The top evaluation reverses the second factor. Intertwining places the negative column-count twist on the mixed source and inverse transpose on km.
- 592–625. Choose the dual isometry J from reversed km to km. Follow comultiplication by 1⊗J. Cast compatibility lets the integral matrix work uniformly. Compose left inverses in reverse order and combine the two Gram identities.
- 626–662. Comultiplication splits evaluation and J reverses its second factor. Move the inverse determinant twist using J’s equivariance and then use equivariance of comultiplication. Choose one embedding for the ensuing split-alphabet construction.
- 663–697. Casting an integer product and applying it equals applying the two cast matrices successively. Choose a left inverse of the mixed embedding. Its left inverse identity survives arbitrary ring change.
- 698–729. For vectorized transposed outer products the Kronecker action and Hermitian pairing both factor. Over an ultrametric field entries bounded by one lift to the valuation ring. Schur base change then bounds the sup norm under FitsRanks.
- 730–763. HasColumnsBelow adds vanishing of the boundary determinant exponent to FitsRanks. Define the bilinear Cartan product using selected columns of g and of its inverse transpose, then the mixed left inverse.
- 764–796. The explicit tensor expression fixes the factor order. Vanishing determinant exponent gives right multiplication without a scalar. At identity base change commutes with the product. Re-embedding requires proving this tensor lies in the image.
- 797–829. Form the bilinear map to the tensor of the two inclusion images. By applying frame cyclicity to each argument in turn reduce equality to independent translates by invertible u and w.
- 830–865. Number the first block forward and the second backward. Reindex diag(u,w⁻ᵀ) using this ordering for columns and ε for rows. Intertwining and the frame rule give the desired tensor by checking all minors stay inside their blocks.
- 866–899. Thus the chosen left inverse loses no information on these tensors at identity. To translate by general g, intertwine the embedding and separate the Kronecker action on the two inclusion factors.
- 900–936. Composing with inclusions selects the prescribed columns. Apply the left inverse to recover the translated product. For the complex norm pull back the tensor Gram form and use orthonormality of each inclusion with zero determinant exponent.
- 937–970. Factor the tensor pairing and use the two inclusion isometries to obtain multiplicativity of squared norms at identity. The last section links opposite doubled Harish-Chandra parameters to the invariant pairing.
- 971–1001. Adjacent parameter differences are 2κ(p+1)+2 by the weight recurrence. Choose decreasing positions for l. At the same letter negation reverses its position, identifying opposite parameter values in reverse order.
- 1002–1036. Compare the two adjacent differences in reversed order to identify complementary column counts. For nonempty rank the first and last entries show e′+e equals minus the number of positive κ′ columns.
- 1037–1071. IsDualPairing requires characteristic-zero invariance, an algebraic-form evaluation identity, a left inverse up to the κ′ hook and a same-norm Hermitian representative. The evaluation formula uses a bilinear dot product.
- 1072–1111. Use decreasing positions for the frame isometry J from κ to κ′ and define A=Gκ′ J. The parameter relation combines the twists into the duality exponent. Gram adjointness then cancels the inverse transpose, proving invariance.
- 1112–1151. Symmetry represents the pairing by the conjugate of Jv. Frame reversal and invariance compute the form at −l. With complementary Fock matrix F and inverse J′, the product J′FᵀA equals hook′ times identity. Reality and Gram preservation give the norm assertion.
