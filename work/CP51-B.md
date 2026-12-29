## Lib/GLn/SchurModule/Basic.lean | 1–770

- 1–38. Coloured arrays carry right triangular semi-invariance and left row substitution. Schur rows describe the substituted polynomials, with columns acting on the dual. The bilinear Fock form and the kernel coefficient matrix play separate roles.
- 39–70. Choice supplies coordinates conditionally. The Borel sum stops at the current column and the weight adds one per position below each height strictly under N.
- 71–104. Fillings have arbitrary entries. A jet pairs each monomial with its factorial-weighted series coefficient. Restricting series to polynomials gives Fock pairing. Minors use initial columns.
- 105–134. The semi-invariant equation lives in a generic polynomial tower. Standard sets require independence and spanning of all minor products over every ring plus an alternant identity over ℂ, without dividing by the Vandermonde.
- 135–172. Project the two linear requirements and the character identity separately and package their converse. Spanning all semi-invariants remains a separate assertion.
- 173–207. Epsilon selects a finite set independently of coefficients. Its members need no prescribed ordering. Take one per place below the local rank and multiply their minors on disjoint blocks.
- 208–238. Define the leading product, full determinant powers and generic matrices. The integer hook number is a Fock square. FitsRanks excludes intermediate heights and permits the smaller full height as a determinant factor.
- 239–275. Rectangular row substitution pulls polynomials back from the larger array. Numberings give indicator arrays. Plain basis combinations bypass Gram multiplication. Matrix evaluation recovers each generic block.
- 276–313. Expand the jet on support. Erasing one index isolates the factorial recurrence, which converts the shifted support of multiplication by X into the series derivative.
- 314–344. Specialize to polynomial monomials, constants and derivatives. The inverse function defining a Schur row has no coordinate guarantee until the determinant-adjusted expansion exists.
- 345–372. Invoke invFun_eq on a witness. Count occurrences of each row for diagonal weights. Substituting the transpose array into highestPoly gives the Weyl kernel.
- 373–407. Two inverse choices expand the generic kernel. Polynomial-ring independence identifies the outer coefficients from any witness G. The rows then reconstruct those coefficients by existence alone.
- 408–447. Cast the integer Gram matrix and compose Gξ with basis combination to get toPoly. Evaluation uses the raw basis values. Polynomial induction with Leibniz gives the chain rule for linear substitution.
- 448–482. Move one variable through the pairing as a derivative and use the chain rule to obtain transpose adjointness. Express substitution via the transposed matrix of linear forms to check identity and composition.
- 483–518. Mapping coefficients commutes with substitution. Homogeneity confines expansions to the finite degree antidiagonal. Expanding the inner substitution proves multiplicativity of the symmetric power matrix.
- 519–553. Pack a family of exponents into a single exponent on pairs. Evaluation at pairs recovers the indices, justifying the embedding used for polyOfCoeffs. Symmetric powers respect coefficient maps.
- 554–584. Specialize the defining generic equation through a tower evaluation for arbitrary algebra points. Conversely test on the polynomial tower itself. Base ring points alone would miss that argument.
- 585–615. Weights add by the diagonal character law. A same-colour minor after triangular substitution is the determinant of YB, where B has the prescribed upper triangular entries.
- 616–642. Identify the character with the product of the diagonal and use determinant multiplicativity. Row substitution preserves weight because the finite row sum stays in one colour and commutes with the column sum.
- 643–675. Successive row substitutions by z′ then z give z′z. Symmetry follows on intersecting supports since all omitted products vanish. Monomial induction handles coefficient changes for jets.
- 676–709. Power series coercion respects coefficient maps. For transpose substitution differentiate a variable explicitly, matching the dependent row types only at equal place and column.
- 710–745. Induct on the first polynomial and transfer multiplication across as differentiation. Over a star-ordered domain, positive factorials and regular nonzero coefficients give strict positivity on nonempty support. Filter heights by i < h.
- 746–770. Diagram weights add. Expanding determinants proves compatibility of basis products, highest polynomials and determinant powers with coefficient maps. Zero determinant exponent gives one.

## Lib/GLn/SchurModule/MinorBasis.lean | 1–883

- 1–36. Removing one row induces an interlacing exponent and a lower-weight leading coefficient. Bordering supplies lifts of smaller products, the key to uniform bases over rings.
- 37–69. A single-colour character identity accompanies the basis. Lex order on the dual index set compares the largest column first.
- 70–101. HasLeadingTerm allows a zero coefficient. Degree inequalities and the coefficient formula at the sum of upper bounds therefore work even with zero divisors.
- 102–130. Induct over finite products. For sums, lower degrees cannot contribute at the distinguished exponent. An absent distinguished summand requires its nominated coefficient to vanish.
- 131–159. Repeated products collect powers by their exponent support. Split off one row via renaming and a polynomial tower. Interlacing is a finite interval using truncated adjacent differences.
- 160–194. Columns record a colour and height. Splitting the sum over triples recovers diagramWeight. Graded multiplication puts each coloured minor product into the correct space.
- 195–228. With no added row the expansion is constant. Otherwise Laplace expansion along the appended row has largest variable in the last column, whose positive cofactor recovers the old determinant.
- 229–263. For each i the weight drop counts exactly the eligible columns of height i+1 at the selected colour. Choose γ i distinct members of that difference for shortening.
- 264–299. The zero-one flag e yields h = k + e. Summing singletons at k recovers γ. Appending x restores the weights, multiplies leading terms and adds degree γ occurrences for the character.
- 300–334. Subtract a scaled predecessor from each power column. A geometric sum extracts the row difference and leaves the distinguished row supported in column zero. Antitonicity assures increasing exponents.
- 335–366. Expand permutations and geometric sums. Reversing indices identifies chosen exponents with interlacing γ satisfying γ N = l N. The cutoff filters handle overlong partitions. Reindexing the degree verifies powers of the removed variable.
- 367–398. Prepare a two-column comparison. A collision after adding the swapped adjacent exponents fixes their sum and determines every exponent off the pair.
- 399–435. A distinct competitor with no larger i entry must increase the higher-priority successor entry. Assuming the interlacing bound fails ensures that γ and its leading coefficient are nonzero.
- 436–469. Shift the other rows by T times the next column, recovering coefficients at T = 0. Specialize the distinguished row so the exponent becomes δ. Introduce the triangular block with diagonal s,T and off-diagonal −1.
- 470–503. The transformed left side factors through T ↦ sT. Its selected coefficient vanishes since the T degree exceeds the s degree. The right character shifts both degrees, leaving the comparison in Ψ f.
- 504–538. Other exponents reaching δ either require too much T or exceed γ by the adjacent comparison. Thus the coefficient equals the nonzero leader, contradicting semi-invariance. Next seek the weight of that coefficient.
- 539–571. Use generic β on the remaining rows. The distinguished row variable j goes to βⱼⱼ times itself plus earlier variables. The leading-term rules isolate the transformed coefficient even when the expansion vanishes.
- 572–606. Verify the substitution on generators, split the diagonal weight and compare coefficients. Regularity of a monomial in generic entries allows cancellation over any base ring.
- 607–639. IsStdMinorFamily requires uniform independence and containment of the whole semi-invariant module in the span. The alternant condition applies for one colour and arbitrary row enumerations.
- 640–670. Combining lifts of the same exponent combines their coefficients by linearity while preserving the upper bound. Within each exponent the smaller products must be independent.
- 671–706. A nonzero relation has a largest occupied exponent. Its coefficient forces that entire part to vanish by independence, contradicting support. The spanning criterion separately requires all interlacing weights.
- 707–737. Well-founded induction picks the actual leading exponent and writes the lower-weight leading coefficient in its family. Lift that combination back to obtain a semi-invariant in the global span.
- 738–769. Subtraction reduces the degree or leaves a polynomial with zero leading coefficient and hence zero. Counting columns exceeding a threshold proves the antitonicity needed for the character argument.
- 770–797. With no rows there are only constants. For all heights zero a singleton supplies the unit. Otherwise evaluating at the zero matrix kills every semi-invariant and the empty family has the required character.
- 798–828. Strong induction on row count chooses shortened heights and bordering lifts for each γ before choosing any coefficient ring. The lifts track both coefficients and character monomials.
- 829–857. Sum the smaller index types over interlacing exponents. Apply independence and spanning criteria. Expand both alternants along the chosen row, using that zero interlaces only zero.
- 858–883. Enumerate remaining rows by skipping the removed index. The lowered weight is the shortened diagram. The character recursion matches termwise after inserting the extra power, so coincident variables require no division.

## Lib/GLn/SchurModule/SchurMatrix.lean | 1–1014

- 1–33. Relates the uniform minor basis to polynomial matrix representations, integer twists and the extremal functional determined on basis elements by the kernel at a permutation array.
- 34–69. Rectangular substitutions require rank compatibility. The determinant exponent records columns at the smaller full height only when rank increases.
- 70–102. Index coloured columns by place, height and copy to get membership. Specialize the coloured basis theorem to Unit to construct an abstract single-place set.
- 103–139. Independence over ℤ makes the indexing map injective. Transport independence to its finite image, span arbitrary fillings by semi-invariance, and transfer the character formula. This validates the epsilon choice.
- 140–172. Read independence on the subtype and unpack span as a finite coordinate sum. Convert the subtype sum to the finset sum for the alternant identity.
- 173–205. Induct on places with variable coefficient ring. Split one place into the coefficient polynomial ring. Over it the remaining factors are independent by induction.
- 206–231. Reindex by the distinguished place and its complement. Combine the independent families. For determinant regularity reflect variables about the permutation array by y ↦ I−y, then embed in series where the constant is one.
- 232–262. A full smaller-rank minor after substitution factors by determinant multiplication after reindexing the rows. Specializing to square substitution gives the scalar on determinant powers.
- 263–296. Model an augmented weight by adjoining full-height columns using a sum type. The coloured basis theorem reduces spanning to expanding each of its products.
- 297–329. Recover block row labels and expand the ordinary columns placewise. Applying the full-height minor identity at identity matrices gives scalar multiples of the fixed determinant even for repeated rows.
- 330–363. Multiply the expansions after renaming variables and distribute finite products over sums. At exponent zero obtain exactly the range of the injective combination map, hence valid inverse coordinates.
- 364–400. Determinant multiplication preserves independence by regularity. For an additive subgroup A embed R/A additively into a square-zero extension. Integral polynomial coefficients convert vanishing classes into a relation there, forcing each coordinate class to vanish.
- 401–428. Equal ranks within the same family give trivial extra powers. Any matrix satisfying the row expansions is the chosen Schur matrix by uniqueness in the determinant-adjusted independent family.
- 429–464. Diagonal substitution scales each minor by its row factors. The single-place character identity yields a Vandermonde times the sum of monomials, with the terminal weight zero by rank.
- 465–504. Trace factors as a product of placewise sums. Check identity and collect diagonal factors by row counts. Under FitsRanks the extra interval contributes only its initial height to the weight.
- 505–538. Weight preservation and augmented spanning supply the witness for each rectangular Schur row. Apply coefficient maps to the expansions and invoke uniqueness to prove naturality.
- 539–574. The entrywise mapping rule follows immediately. Left multiplication by a large square matrix has ordinary composition since the square expansion introduces no determinant. Exchange the two coordinate sums.
- 575–603. For right multiplication, substitution acts on the determinant powers already present. Their scalar remains outside S(z)S(g), including for singular g. Single-place determinant exponents agree definitionally.
- 604–641. Expand each one-place Schur row over its tableau subtype. Rename those variables into the global array and multiply the sums. The resulting candidate satisfies the global expansion, proving entrywise factorization.
- 642–680. Scaling by place is left multiplication by a scalar diagonal. Each exponent counts boxes in the larger diagram. On invertible blocks the product of integer determinant powers is multiplicative, giving weylRep.
- 681–713. A repeated row in a chosen column would annihilate its determinant and basis product over ℤ, contradicting independence. Summing all occurrence counts returns the box count.
- 714–744. Each column contributes at most min(|A|,h) entries to a row subset A by injectivity. Summing this bound counts exactly the leading |A| parts of the weight.
- 745–780. Equality forces every column to attain its own bound, hence short columns lie entirely in A. Evaluating after row substitution gives evaluation at the product array.
- 781–816. Evaluate each rectangular expansion keeping the determinant scalar on the Schur side. Zero exponents remove it. Kernels are semi-invariants by substitution and evaluate to one at the same permutation array.
- 817–847. For a filling with all positions below the corresponding heights, factor each minor through its position matrix. The unique matching index in each row recovers the variable, proving proportionality to the permutation kernel.
- 848–883. A position at least the column height gives a zero row at the permutation array. State the functional identity under componentwise weight dominance whenever the functional sees this product.
- 884–914. In the good case use proportionality. Otherwise dominance forces equality in the subset bound for the first k rows, contradicting the bad position. The one-row comparison reverses basis indices and transposes the input.
- 915–942. For rank above one and only height-one positive columns, count each transported letter to obtain a degree-a monomial. Empty columns contribute one. Independence gives injectivity of the exponent assignment.
- 943–975. Every such monomial in column zero has the prescribed Borel weight. Missing an exponent contradicts its expansion after renaming back and extracting its coefficient over ℂ, proving surjectivity.
- 976–1014. Pull cᵃ into the matrix, expand the homogeneous substitution and reindex to identify symmetric power entries. Generic Schur entries evaluate to square Schur entries by base change, proving continuity over topological rings.

## Lib/GLn/SchurModule/TensorModel.lean | 1–345

- 1–39. The tensor model uses one exterior factor per column. The integral embedding records the coordinates of increasing minor products. Its splitting is asserted for ℤ-modules only.
- 40–70. Enumerating an h-subset increasingly yields a bijection with strict maps from Fin h. Reindex Cauchy–Binet along it so each intermediate row set appears once.
- 71–106. Numbering rows converts the matrix of linear forms into a product. Cauchy–Binet then gives a sum over increasing row numbers, used independently in each diagram column.
- 107–136. Each filling supplies a polynomial. A pair supplies the minors of the tensor action, with first filling for rows and second for columns. Transposition exchanges them by determinant invariance.
- 137–171. Apply the single-minor formula after row substitution, then distribute products over independent choices. Specialize the arbitrary input tableau to increasing columns for the tensor matrix formula.
- 172–209. Choose integer coordinates for each filling by membership in the semi-invariants. Mapping the identity over ℤ proves that these same rows reconstruct every filling polynomial over R.
- 210–241. Evaluation turns the row identity into the image of weylEval. The transposed embedding combines filling polynomials. Square Schur rows encode substitution with trivial determinant factor.
- 242–268. Apply the injective polynomial coordinate map to both sides of FS = MF. Both represent substitution. Expanding arbitrary basis products at identity matrices proves increasing products span.
- 269–293. Finish the identity expansion. Choose integer combinations of filling polynomials representing each basis polynomial. Row comparison gives QF = 1.
- 294–318. Over an infinite field, a linear functional annihilating the array tensors gives a polynomial vanishing identically by polynomial extensionality, so the functional’s coordinate vector lies in the transpose kernel. Evaluation gives the reverse inclusion.
- 319–345. For integral v in the rational span use the range description over ℚ and cast QF = 1. It forces any rational preimage to equal Qv, which is integral. Cast injectivity descends the equality.

## Lib/GLn/SchurModule/WeylKernel.lean | 1–693

- 1–38. The kernel connects G with tensor restriction, while the hook number measures the Fock square of the leading polynomial. Density and a cyclic vector will control the commutant.
- 39–69. At the identity array all leading minors evaluate to one. The leading polynomial is therefore nonzero and Fock positivity over ℤ with trivial star gives strict hook positivity.
- 70–105. Products of factorials divide the factorial of the sum. Consequently signed monomial pairings are bounded above by the degree factorial. Expand every determinant independently using a tuple of permutations.
- 106–138. There are at most d! permutation tuples in degree d, hence at most (d!)² pairs. Each costs at most d!, giving (Lᴸ)³ including degree zero. Apply to the leading filling.
- 139–172. Set up the square part of an array using arbitrary row numberings. Its Schur matrix acts on evaluation at the associated permutation array.
- 173–209. Multiplication recovers all columns read by the minors. To test linear maps into a free module apply separating functionals and multiply the resulting basis polynomials by the determinant product D.
- 210–239. On the infinite grid the multiplied polynomials agree even at D = 0. Independence recovers coordinates. Kernel base change and determinant transposition yield symmetry via generic variables.
- 240–270. Transfer semi-invariance to the parameter by symmetry, evaluating the generic equation in the coefficient algebra. Evaluating toPoly at y gives the bilinear expression evᵧᵀGξ.
- 271–302. Define reindexed block diagonals and the successor difference of diagram weights. For a lower triangular g in order e, encode its transpose as a triangular array.
- 303–337. Triangular zeros identify kernel substitution with parameter Borel multiplication. Collect diagonal powers including missing support. The extra row increases rank by one. Expand the generic kernel over ℤ[Y].
- 338–372. Its monomial coefficients are semi-invariant in Y. The additive subgroup lemma transfers this to basis coordinates, permitting a second expansion. Specialize to get toPoly(evᵧ) = Kᵧ and compare after relabelling places.
- 373–397. Coefficient maps respect toPoly. Cauchy–Binet on each leading block of yᵀX and determinant transposition turn the kernel into a sum of filling products weighted by their evaluations.
- 398–428. Compare FᵀF and G on evaluation vectors over ℤ through the injective basis combination. Cast to arbitrary R and derive the filling expansion of toPoly from the transpose formula.
- 429–459. The factorization implies symmetry. Over ℂ the integral F is real and has a cast left inverse, so FᴴF is positive definite. Adjointness over general rings is formulated using transpose.
- 460–484. Push the Schur action into tensors, transpose the minors matrix and pull back to get GS(g) = S(gᵀ)ᵀG. For rectangular row coordinates cancel the regular determinant polynomial and use basis injectivity.
- 485–516. To describe the column action through toPoly, split the large kernel product at the smaller rank. The boundary term contributes both evaluated and variable determinant powers. Higher exponents vanish.
- 517–550. Test at evaluation vectors with D(y) nonzero and cancel the scalar after composing substitutions. Complex positivity yields a nonzero integer determinant and injectivity over characteristic-zero domains. Full range here uses invertibility over ℂ.
- 551–580. Set up density for products of complex unitary groups. Polynomial evaluation is entire since matrix entries depend linearly on the tuple.
- 581–611. Exponentiation is a submersion at zero. Use an entire one-parameter path whose exponent is skew-adjoint for real parameters and equals y at i. The identity theorem extends vanishing to exp(y).
- 612–640. For a characteristic-zero field test on the grid where the determinant product is nonzero. Each square part is invertible after reindexing, so translates of the frame detect linear maps.
- 641–668. Extend commutation on the frame by polynomial density. Scaling one row by two detects its weight.
- 669–693. Compare norms on nonzero coordinates to force Tv into the highest weight. Split the basis combination over ℂ to define a linear form reading Tv. Highest-weight detection gives Tv = cv and commutation propagates that scalar to the cyclic orbit.

## Lib/GLn/SchurModule/Polarisation.lean | 1–329

- 1–36. Irreducibility here concerns complex representations of the product of compact unitary groups. Polarisation gives coefficients independent of evaluation, while averaging gives a scalar independent of the testing form.
- 37–72. Separate an excluded vector from the orbit span by a functional. Schur orthogonality would make its value times the positive Gram square divided by dimension zero, a contradiction.
- 73–105. Lift both semi-invariants through the complex range theorem. At twist zero toPoly carries the conjugate representation to transpose substitution by conjugated unitary matrices. Transport the spanning statement.
- 106–137. Algebra maps preserve paired determinant products. Reindex p and expand each factor by Cauchy–Binet as a combination of maximal minors in the first |p| columns.
- 138–173. Since |p| < |n| the diagram counts those columns. Graded multiplication adds their weights. Substitution changes each η to ηz, so the desired polarisation can use a single fixed row selection.
- 174–205. Evaluate the fixed product at the transposed selection, obtaining one by injectivity. Irreducibility gives finite coefficients on the universal polynomial array. Specialize afterward to any complex algebra and Y.
- 206–237. For a weighted mean of square matrix translates, form a polynomial whose coefficients are polynomials in generic translating entries. Its finite support will work uniformly across the group.
- 238–268. Evaluate those coefficients and integrate termwise using compactness and continuity. Every linear functional reads the resulting finite polynomial correctly. Rename the difference from a determinant power by transpose.
- 269–299. Determinants are unchanged by transpose, so the difference vanishes on the unitary group. Density and polynomial extensionality prove equality. The averaging character is multiplicative with reciprocal values at inverses.
- 300–329. Weight by χ(u⁻¹). Evaluation at xᵀ uses (xu)ᵀ and left Haar invariance, giving aχ(x). Density identifies the mean, while testing with M cancels χ under probability integration and returns t.

## Lib/GLn/SchurModule/LeadingRows.lean | 1–502

- 1–36. Strip q leading rows at each place, transfer the remaining filling back through tensors and retain the smaller hook multiplier. Complement evaluation produces a common factor independent of the filling.
- 37–66. Splitting each pair of indices into initial and later parts proves that prefixing consecutive numbers and shifting the original sequence by p preserves strict increase.
- 67–100. An increasing sequence has value at least its index. If it contains the initial segment, strong induction forces those entries to be fixed. flatColumns shifts multiplicities by q.
- 101–138. Split heights below q from heights q+k using the rank equality. Fill short columns with their initial positions and prefix each longer column with q positions, shifting its old entries.
- 139–168. Reading shifted positions proves injectivity. To reconstruct a filling with fixed leading entries take the tail of every long column. Its values are at least q by the index bound.
- 169–201. Subtract q within rank and preserve strict increase. Reassembly agrees on short columns, prefixes and tails by the fixed-entry assumption and exact subtraction. Numbered rows give positionEntry.
- 202–233. Agreement for invertible top blocks suffices for integral polynomial identity. Specializing each generic block to identity proves its determinant nonzero, so test in the injectively containing fraction field.
- 234–265. Define D−CA⁻¹B using the matrix inverse operation. The determinant factorization explicitly requires a unit determinant. Select the three other blocks by later rows and shifted columns.
- 266–294. Reindex both axes together so signs cancel, identify the complement entrywise and apply the block formula. Define diag(I,y) and a leading factor using shorter corners and one top determinant per remaining column.
- 295–326. At arrays with invertible top blocks, short columns use the fixed-row formula and longer ones use the appended determinant formula, with the same Schur complement for all fillings.
- 327–359. Split the product at q to extract the common factor. On diag(I,y) the leading corners and top block are identities and the complement is y, so evaluation recovers the original product.
- 360–393. A missing leading row leaves a zero column in its evaluated minor. Thus a nonzero evaluation requires all initial entries. Strict ordering then puts the filling in the wedge image.
- 394–424. The incidence matrix sends each smaller basis tensor to its prefixed filling. Interchange sums to express pairing with the new products. Integral evaluation reads the filling matrix on weylEval.
- 425–452. For a filling in the image, injectivity picks exactly one preimage. Off the image both sides vanish. Thus wedging evaluation tensors corresponds to the block array, preparing the integral transfer.
- 453–477. The integral projection FQ fixes the transferred evaluation tensors. Extensionality on the infinite integer grid promotes this to FQW = W, giving preimages without claiming evaluations generate integrally.
- 478–502. Apply the prior hook theorem to the smaller filling and transfer its tensor. Expand toPoly on both sides and evaluate at invertible top blocks. Multiplying the smaller identity at the complement by the common leading factor suffices.

## Lib/GLn/Branching/NormBound.lean | 1–713

- 1–38. For each added row the branching polynomial multiplies two kernels with opposite placements. The size estimate needs both block equivariance and a prescribed extremal image.
- 39–72. Insert the new row at a chosen place using the option decomposition of Fin and invert that enumeration. The other rows retain their order.
- 73–103. In the two kernels the added row is respectively first and last. A diagonal block is triangular in both orders. Scaling the added row therefore counts exactly the positive γ columns.
- 104–133. Indicator entries select the unique inverse-numbered row in every minor. Permutation substitution composes the row list with the permutation, fixing the direction of the later renaming.
- 134–168. Compute the front cycle on positions below, at and above p. Rotation advances all positions except the last. The extremal rows use either the initial h positions or those advanced by one.
- 169–195. Write both kernels as products and split the column copies at κ′ for each positive height. Empty determinants contribute one so the relation at height zero is unnecessary.
- 196–226. Construct a filling on the truncated ranks using either consecutive positions or their successors. Reattaching p leading rows leaves each index fixed below p or in the first κ′ columns, shifting the rest by one.
- 227–262. For a nonempty unshifted column the low-height exclusion forces p below its height. Undo the front cycle internally, contributing a determinant sign. Shifted columns omit p so the new list needs no further permutation.
- 263–293. Apply the signed identity per column and multiply all units. The permuted lifted product agrees up to that unit with the two-kernel product. The rank inequality is required only at nonempty ranks.
- 294–328. Choose p = min(q−1, rank−1) with natural subtraction. This covers q = 0 and empty ranks. Take the hook of the stripped diagram and obtain its integral lift and the permutation sign.
- 329–355. Apply the Schur matrix at the transposed permutation to implement renaming in toPoly. Reindex remaining boxes with weight h−p. Nonzero contributions require h ≥ q, so their total is bounded by the stated L.
- 356–389. The norm calculation uses a transposed contraction. Define leading minors along an enumeration and branchRows with γ copies using the new row first followed by κ′ copies using it last.
- 390–419. Splitting the product recovers branchVector. extendedTensor uses the same row lists against increasing filling columns of diag(a,1). The inserted numbering recovers old rows by skipping the new position.
- 420–448. With the new row first, Laplace expansion removes the initial unit row and column. With it last, the leading blocks through the old full rank are unchanged.
- 449–480. Compute the product of principal minors of diag(p,1) on branchRows. Reindex heights using the rank successor and separate the two orders, shifting down by one in the first.
- 481–513. Isolate the empty minor and the full determinant. For positive interior heights combine γ(h+1) and κ′(h) using κ₀. The full kept columns leave a determinant factor outside the smaller diagram.
- 514–543. Cauchy–Binet sums over increasing intermediate columns for each block of diag(a,1)diag(b,1)ᵀ. Multiplying gives the extended tensor pairing. Kernel evaluation gives the corresponding smaller Gram pairing via transposed square parts.
- 544–578. The pairing identity assumes an extremal row after Gram multiplication and block intertwining on all complex matrices. Substitute the transposed square part into the extremal polynomial. Filling expansion gives cEᵀ times the extended tensor.
- 579–606. Gram symmetry and Schur adjointness turn the frame into evaluation at y. Intertwining supplies the determinant factor on that pairing. Any functional vanishing on evaluations with that factor nonzero is zero by evaluation extensionality, proving spanning.
- 607–635. Conjugation respects extended tensors. In the abstract projection estimate write η in the spanning vectors and use the same coefficients on the comparison side. The comparison vector M uses the same finite support.
- 636–661. Equal Hermitian pairings identify the Gram square with ‖M‖² and the mixed pairing. Cauchy–Schwarz and nonnegativity yield the bound without division by its norm. The branching estimate targets squared Gram norms with factor c².
- 662–687. Normalize the extended tensor by d(y)⁻¹ on d ≠ 0. Determinant multiplicativity cancels d(y)d(z), matching bilinear pairings. Both d and the normalized tensor respect conjugation.
- 688–713. Use conjugated first arguments for Hermitian comparisons on the spanning locus. The real tensor matrix satisfies EᴴE = G, so the projection estimate gives c² times the original squared norm as an upper bound.

## Lib/GLn/Branching/IntegralMap.lean | 1–525

- 1–33. Build the integral intertwiner from an extremal polynomial, then study the squared Gram estimate and unitary spanning. Keep the Gram-weighted and plain basis combinations distinct.
- 34–70. SpansBranchingMaps asks only that each complex unitary-block intertwiner be a scalar multiple. It imposes no independent nonvanishing condition on the proposed generator.
- 71–106. Seek a cyclic vector for lower triangular blocks. Translate the new-row-last frame by u with a last row of ones. Build a linear upper triangular correction U with prescribed column sums.
- 107–143. The first factor becomes diag(g,1)u with g lower triangular. The upper factor scales the frame. The product map has identity derivative at zero, so polynomial vanishing extends everywhere and full frame cyclicity kills r.
- 144–183. Define the two-array kernel by substituting the transposed smaller square part, and multiply smaller toPoly by full determinant powers. The kernel respects base change and has the sum weight in y by graded multiplication.
- 184–220. Factor the block product so g transfers to gᵀx while s scales the new row. On the smaller side detPowToPoly takes determinant-scaled Schur action to transpose substitution over characteristic-zero domains.
- 221–257. If the new row vanishes after column zero, use its first entry for all shortened columns. Expand along that row. Multiplying the resulting scalar, determinant power and Schur translate of η gives the desired polynomial after matching transposed minors.
- 258–286. Given the shifted kernel identity, seek an integer matrix with its complex extremal row and an intertwining equation for arbitrary matrices and scalars over characteristic-zero fields.
- 287–316. Clear the generic new row after column zero by triangular column operations, introducing a monomial multiplier. Separately expand the unmodified scaled kernel in y over ℤ[x] using its Borel weight.
- 317–344. Extract the μ+δ coefficient to recover unshifted δ without division. The additive subgroup lemma gives integral preimages for every basis coordinate. Use them as columns and specialize the kernel identity over arbitrary rings.
- 345–375. At the smaller permutation array the determinant factor is one, giving the top row by Gram symmetry. Equivariance follows on evaluations via the block identity, using determinant regularity and injectivity of toPoly.
- 376–405. For multiplicity fix the Gram-weighted frame x, lower triangular cyclic vector v and polynomial defect D. The goal is to detect every zero-defect matrix by the single value xT′v.
- 406–441. Lower triangular eigenrow scaling and cyclicity promote zero value to xT′ = 0. Invertible transposes, Gram adjointness and frame cyclicity give T′ᵀG₀ = 0. Invert G₀. Separately cancel twists on unitary points and extend each defect entry by density.
- 442–471. Each kernel factor is nonzero by its own evaluation. Thus the prescribed image with c ≠ 0 ensures the detector on B is nonzero. Subtract the ratio times B and use detection to prove spanning.
- 472–500. The final statement packages one integer matrix before quantifying over fields and box bounds. Shift γ down by one, select a positive bounded hook and its integral preimage, construct B and specialize the block formula to s = 1.
- 501–525. Factor det(x) as det(g)s and combine integer powers on units, supplying the prescribed twists. Cast the hook estimate to ℝ and use nonnegativity to enlarge c² to ((Lᴸ)³)².

## Lib/GLn/Dual.lean | 1–1151

- 1–35. Complementing column heights implements inverse transpose with determinant twist. Separate the integral isometry, the split embedding for mixed weights and the opposite-parameter pairing with hook-scaled inverse.
- 36–69. The Hodge construction works on filling tensors before restriction to Weyl lattices. Complementarity relates multiplicities only for heights from one through rank minus one.
- 70–105. For Jacobi’s identity reorder A and replace the first group of identity columns by inverse columns to form M. Both M and BM have triangular blocks. Comparing determinants and squaring the permutation sign gives complementary minors.
- 106–139. Realize arbitrary square parts by filtered entries. Count positive columns by min(1,h). Integer casts preserve matrix products, and subtracting twice from the rank reverses the complement relation.
- 140–176. Negating Fin heights reindexes positive columns, while empty factors equal one. Enumerate the complementary set increasingly. Its range is the set complement, making column complementation injective.
- 177–213. Split the columns into the reversed last a and initial b positions and the rows into I and its complement. The permutation between the splittings fixes a sign independent of ring and matrix. Apply Jacobi.
- 214–238. For a positive target height take the complementary source height and cast the copy index along equal multiplicities. Zero height uses the unique empty tuple. Matching indices simplify to ordinary column complement.
- 239–263. Each nonempty source column is recovered by injectivity on its matching complement. Empty tuples agree trivially. Applying injectivity in both directions and finite cardinality gives bijectivity.
- 264–295. Construct P with rows indexed by κ and columns by κ′. Each row selects the complementary filling and multiplies by the product of Jacobi signs on positive heights. Bijectivity and unit squares give PᵀP = I.
- 296–328. For invertible square parts and reversed inverse-transpose arrays, Jacobi compares each pair of evaluated minors. Reindex positive heights and use exponent min(1,h) to suppress determinant and sign contributions for empty columns.
- 329–358. Combining signs with minors gives one determinant per positive column. The remaining factors are the evaluated tensor of the reversed array. Seek J realizing P on the two embedded Weyl modules.
- 359–383. Choose an integral left inverse Q of the κ embedding. Apply the tensor identity to arrays realizing the invertible square parts. For J = QPF′ check FJ = PF′ by complex frame cyclicity and injective casting.
- 384–416. IsDualIsometry requires an integer two-sided inverse, Gram congruence, frame reversal and characteristic-zero equivariance. The inverse-transpose action corresponds to a negative determinant twist on the complementary side.
- 417–450. Construct K by reversing the roles of the weights. Reflected sums show equal determinant exponents and hence cancellation on double application. Check both inverse identities over ℂ and the intertwining rule on translated frames.
- 451–483. Restriction of PᵀP = I along FJ = PF′ gives Gram congruence. Unpack these properties with explicit inverse and reversed enumeration. Unimodularity concerns J, leaving the Gram determinant unrestricted.
- 484–516. Transport the complementary Fock matrix F to JFJᵀ. Insert KᵀJᵀ and use the Gram congruence to obtain GJFJᵀ = hook(κ′)I. This gives a second denominator bound for polynomial preimages.
- 517–551. Apply the transported matrix to ordinary coordinates over any ring. Define the mixed weight as kp plus the reflected km, and define evaluation at a common position map.
- 552–584. The mixed embedding must split integrally and preserve the Kronecker Gram form. The second frame reverses, and the negative determinant exponent compensates the inverse-transpose action on that factor.
- 585–613. Put kc equal to reflected km. Compose comultiplication for kp+kc with I⊗J. The inverse on the second factor and the left inverse for comultiplication are integral. Check compatibility of the composite with casting.
- 614–645. Compose left inverses in reverse order and combine the two isometries. Comultiplication splits the frame and J reverses its second factor. Move the determinant twist through Kronecker multiplication and choose a witness.
- 646–677. For a splitting of the alphabet the next construction targets the mixed module via the chosen embedding. Casting an integer product and acting equals applying each cast matrix in sequence.
- 678–705. Choose an integral left inverse, which remains a left inverse over every ring. Kronecker multiplication on a vectorized transposed outer product acts independently on each factor.
- 706–735. Factor the Hermitian product of pure tensors by the two finite sums. For ultrametric coefficients, matrices bounded by one lift to the valuation ring. Base change of Schur gives sup-norm contraction. HasColumnsBelow also excludes the boundary height.
- 736–763. Extract FitsRanks and vanishing determinant exponent separately. The bilinear Cartan product applies the chosen left inverse to transformed factors using the N columns of g and m columns of its inverse transpose.
- 764–788. Unpack the tensor orientation. With zero determinant exponent, rectangular right multiplication is untwisted. At identity the Cartan product commutes with field maps from ℂ by naturality of the inclusions and Schur entries.
- 789–821. To show the embedding recovers the tensor at identity, define the bilinear tensor of the two Schur inclusions. Equality of bilinear maps suffices. A left inverse alone cannot prove that the given tensor lies in the image.
- 822–850. Use translated frame vectors in both slots. Assemble an invertible block matrix from u and inverse-transposed w with the second block of columns reversed. Intertwining and the top-vector identity express its image.
- 851–881. Match the minors by cases on the split row, using height restrictions to stay in the relevant block. This proves image membership, so the chosen left inverse loses nothing. Next move the product by a general g.
- 882–906. Intertwining transfers the twisted action to the two factors. Compose each square Schur action with the corresponding inclusion to select columns. Apply the left inverse to recover cartanProduct at g.
- 907–936. At g = 1 the integral embedding pulls the complex tensor Gram form back via conjugate transpose. Each injective inclusion satisfies ιᴴι = I. The rectangular Gram formula with zero exponent preserves the factor norms.
- 937–967. Move M across the pairing, identify the image tensor and factor its Hermitian product. The squared Gram norm at identity is the product of squared norms. The final section uses doubled Harish-Chandra parameters.
- 968–1001. Adjacent parameter differences are twice the column count plus two. Decreasing positions for l reverse under negation. Choose the entry occupying position q and identify its new position p by p+q+1 = rank.
- 1002–1036. Compare both adjacent differences at reflected indices to identify complementary columns. In nonempty rank compare the first and last parameter values to obtain e′+e equal to minus the first row length for κ′.
- 1037–1071. IsDualPairing includes characteristic-zero bilinear invariance, evaluation of the opposite algebraic form, an integer left inverse up to the hook tested over ℂ, and a norm-preserving Hermitian representative.
- 1072–1101. Enumerate by decreasing l, so J now runs from κ to κ′. Define A = Gκ′J. The twist relation replaces the duality exponent by e′+e and permits moving both determinant scalars.
- 1102–1126. Gram adjointness cancels the inverse-transpose action and proves invariance. Symmetry makes the Hermitian representative the conjugate of Jv. Frame reversal and invariance identify ofAlgForm after moving the infinite component.
- 1127–1151. The transpose Fock identity and J′J = I give the hook-scaled left inverse J′Fᵀ. Gram congruence and reality of J show that the representing vector has the required norm.
