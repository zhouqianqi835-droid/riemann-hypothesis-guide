## Lib/General/Algebra/LevelModulus.lean | 1–392

- 1–32. PAdicGauge and Weil kernel results back the passage from residue indicators to vacuum translates. A separate algebraic descent concerns the same labelled roots at every positive power.
- 33–61. The lift cuts off nonintegral inputs at the modulus. Primality of w reduces containment of a finite product to one factor, with maximality upgrading inclusion to equality.
- 62–91. The Boolean switch adds Q to Mᶜ. Absolute norm rules out zero. A prime containing either factor belongs to the combined family, where apartness excludes paired conjugates.
- 92–121. At c=1 omitting Q recovers M. Recovering the exact combined support uses c≠0 to reverse the prime power test, supplying the containment for each residue map.
- 122–150. Distinctness matters for the matrix equality test. Lift entries to integers and use membership of their difference in the product iff membership in each prime.
- 151–181. Reducing an integral unitary element first at the modulus agrees entrywise with local reduction. To compare lifted functions only equality of the two sets of places is required.
- 182–212. The idempotent imposes exactly the componentwise integrality test. On that branch residues agree. Taking the intersection realizes the desired support even with repeated labels, using separation from conjugates.
- 213–241. Rewriting through the constructed modulus lets Schwartz–Bruhat regularity follow from the lift theorem independently of Weil data. The Gaussian part enters the operator interpretation separately.
- 242–272. Integrated action commutes through the finite operator and fixes the vacuum. For ideal (star g), each kernel element is an integral multiple of star g and pairs integrally with star x.
- 273–296. The conjugated cutoff changes x by a lattice vector y. Its vacuum action supplies a semicharacter and Heisenberg composition gives another phase. The projected translate realizes the primitive character of the reduced pairing.
- 297–319. Expand by matrix indicators. Reduction surjectivity represents each primitive value by a self-dual character, so the three phases combine by adding arguments. The subsequent section leaves the adelic setting.
- 320–341. Monicity gives finite K[X]/q. Nonzero roots ensure q(0)≠0 and hence X is invertible modulo q. Its tensor power satisfies a polynomial p with nonzero constant coefficient.
- 342–366. Evaluate each factor at (T,aᵢ), then apply the linear combination with left multiplier S and scalar −αᵢ. Ordered multiplication sends positive powers to the assumed zeros, leaving only the cancellable p(0) term.
- 367–392. Passing to the centralizer of the coefficient image gives a K-algebra containing both S and T. Inclusion reflects zero of evaluated polynomials. Mutual commutation of S and T is unnecessary.

## Lib/General/LinearAlgebra/BlockEmbeddings.lean | 1–407

- 1–32. Matrix cardinality, dual pair definitions and unramified Hecke support the comparison between a parabolic and a column stabilizer. The unitary block result uses the L² operator norm.
- 33–65. The selected identity columns are independent by injective reindexing. Extend the isomorphism of their span with the proposed column range, then check the resulting automorphism by multiplication on vectors.
- 66–95. Selection commutes with ring maps because it is a submatrix of one. Multiplication by the transpose picks rows by collapsing the identity sum.
- 96–119. For an embedding P the selected rows give PᵀP=1. Residue data evaluate f only under simultaneous local integrality at all labelled places.
- 120–145. Units.map uses 1+P(g−1)Pᵀ. Expanding gh−1 in that order and cancelling PᵀP proves multiplication, and restricting both indices recovers g.
- 146–172. Outside the chosen rows each entry contributed by P vanishes. Block recovery proves injectivity. The column action agrees with transpose of the product, translating pointwise stabilization into xT=T.
- 173–198. Split each row according to image membership to test extension by zero. With propositions ordered by implication, strict level increase translates into crossing from the selected set to its complement.
- 199–226. The upper parabolic preserves selected column support. Applying inverse transpose defines the opposite subgroup, where inversion inside membership reduces its entry test to the transposed upper condition.
- 227–252. Vanishing of outside summands restricts multiplication on selected rows to the square block, even for arbitrary column selections. The automorphism leaves subgroup index unchanged.
- 253–282. In the upper parabolic AᵀxA multiplies correctly by preservation of the span. Block extension splits this map onto GLᵣ. Its kernel fixes A, giving the index identity by relative index.
- 283–317. Over a field column extension gives transitivity on independent families. Orbit–stabilizer and reindexing by Fin yield the finite count ∏(qⁿ−qⁱ), using r≤n from the embedding.
- 318–345. Since i≤N, natural subtraction casts correctly and each factor contributes qᴺ times 1−q⁻⁽ᴺ⁻ⁱ⁾. The involution i↦N−i gives the closed interval of exponents.
- 346–376. The unitary embedding composes inclusion into the first product factor with the sum homomorphism for concatenated signs. The norm argument is stated separately for complex matrices.
- 377–407. The injective nonunital star homomorphism from the product is isometric, giving the maximum norm. Continuity and upper-left projection back to the closed matrix embedding give properness.

## Lib/General/LinearAlgebra/HermiteForm.lean | 1–251

- 1–34. The valuation pair assumption produces a common generator by idempotent interpolation. Integral GL controls entries of both directions, while primitivity asks for an integral left inverse.
- 35–66. Transvections and inverses have integral coefficients for parameters in R. Total divisibility in a valuation domain lets the idempotent be zero or one when R is top.
- 67–97. Write both entries as gx and gz. Idempotence makes the shear by e−ex produce g, then subtract z times that row. Other rows and jointly zero columns remain unchanged.
- 98–123. Finset induction clears rows away from the pivot. The last two-row operation leaves earlier cleared entries alone and preserves every previously protected column.
- 124–149. The reduction invariant confines treated columns to selected rows with no higher weight. Induct by appending a maximum-weight column, choosing its embedded index as pivot.
- 150–168. Earlier columns vanish at that pivot and outside the enlarged image. Clearing therefore preserves them. Inverting the accumulated operations and restricting the sum to pivot rows gives the factorization.
- 169–193. Append zero rows to X. Its left inverse forces the square triangular factor to be a unit. Multiplication by the inverse exhibits an integral upper-right block with integral left inverse from U⁻¹.
- 194–217. Apply Hermite to the transpose. Off-image rows of selected identity columns vanish, so transposing the inverse change clears the desired columns. This supplies no pivot normalization or uniqueness.
- 218–235. For multiplicative valuation the ultrametric sum bound controls each matrix product entry by cd independently of the inner dimension.
- 236–251. Transport the determinant through the integer inclusion. Valuation one detects a unit, so entrywise integrality plus this condition constructs the required GL lift.

## Lib/LocalGL/Iwahori/ParahoricStructure.lean | 1–816

- 1–34. ClassSums and HermiteForm underpin compact averages and integral subgroups. The level operators act on pro-p Iwahori fixed vectors for dominant diagonals.
- 35–67. The decomposition promises existence only. Twisted conjugacy is a further assertion inside a double coset, distinct from the row reduction.
- 68–98. Permutation matrices carry eᵢ to eσ(i), pull the diagonal back by σ on moving it right, and relabel both transvection indices. Residues zero and one become strict valuation inequalities.
- 99–131. Compact integers yield a finite residue field. A lifted residue subgroup contains the open congruence subgroup since its elements reduce to identity, proving openness of the lift.
- 132–160. The block condition is strict valuation below one when the row level exceeds the column level. Dominance means monotone valuations. Closedness inside compact integral GL supplies compactness.
- 161–186. I₁ lifts the upper unitriangular subgroup. Openness needs no compactness. An exponent equation averages before translation and at the identity forces the form to factor through averaging.
- 187–216. Eigenvectors must be nonzero and fixed, with averaging after translation. The character bijection twists coordinate i by q raised to log valuation times N−1−i, visible on a single nontrivial coordinate.
- 217–244. Lift an integral matrix to the integer ring. Its unitriangular reduction has determinant one, reflecting invertibility of the lifted determinant and producing an element of I₁.
- 245–271. Package the two triangular tests together. Equality of underlying matrices transfers membership to any GL element with those entry bounds, supplying inverse integrality automatically.
- 272–299. On upper unitriangular matrices only strict upper entries require checking. A transvection is allowed with any small parameter or with an integral parameter above the diagonal.
- 300–325. Valuation-one diagonals give integral GL by the determinant criterion. In I₁ the diagonal units follow from congruence, a key fact for the first maximum pivot rule.
- 326–349. Induct from lower rows up. Lexicographic maximization with reversed column order breaks ties. A zero maximum contradicts invertibility. Updating the pivot-row column of identity subtracts multiples above that row.
- 350–376. For I₁ input the maximum has valuation one, keeping all multipliers integral. Earlier pivot columns stay cleared since the row now subtracted already vanishes there.
- 377–407. Distinctness of pivot columns follows from zeros above each pivot. They give a permutation p, and the monomial uses p⁻¹ so division by pivots moves them to the diagonal.
- 408–427. The first maximum rule makes entries left of a pivot strictly smaller, giving the I₁ condition after scaling. For input in I₁ pivots are diagonal and the remaining matrix lower triangular.
- 428–455. Conjugation scales by tᵢ/tⱼ. Block triangularity kills precisely the potentially expanding entries, preserving both valuation bounds. Diagonal values stay unchanged.
- 456–484. With t dominant, factor g in I₁ as upper unitriangular times lower triangular. Inverse diagonal conjugation controls the lower factor and forward conjugation controls the upper factor.
- 485–509. Factor each element in the inner average. The lower part fixes the t′-translate of the fixed vector and the upper part is absorbed into the outer average after conjugation by t.
- 510–538. Restrict the averaged translations to level vectors. The mean acts as identity there and the composition formula makes the assignment a monoid homomorphism.
- 539–563. The cyclic span contains its generator and is stable under translation. The quotient map kills all translated summands of an average, hence kills the mean too.
- 564–592. Eventual fixation near identity is linear and stable under translation by continuity of conjugation. Subtype equality gives smoothness of the restricted representation.
- 593–623. The twisted target requires strict valuation growth, preservation of valuation, continuity and surjectivity on GL. The double coset has I₁ on both sides.
- 624–649. Diagonal congruence implies integrality via valuation one. Equivalence of the pulled-back valuation already suffices to reflect ordinary I₁ membership across fields.
- 650–674. Strict growth sends each upper ratio power to zero. Finiteness makes integrality simultaneous and choosing coefficients sᵢ/sⱼ proves eventual dominance of tᵏs. Define Hⱼ by conjugating into I₁.
- 675–706. The normalized twisted conjugate X(k)=t⁻¹k⁻¹gσ(k) is tested in Hⱼ. Exact valuation preservation gives reflection for every j. Taking the left double-coset factor as k handles j=0.
- 707–734. Write X(k)=uσ(z) using factorization and GL surjectivity. The upper factor lies in every nonnegative Hⱼ, while z covers −1 through b. Replacing k by kz⁻¹ widens the interval by one.
- 735–752. Set y=tX(k)t⁻¹ using membership at one. Then X(ky)=σ(y) shifts the whole interval down by one, giving both endpoints by nested induction.
- 753–775. A nonzero off-diagonal entry in every Hₘ would bound an affine integer function above for all m. Strict growth gives nonzero slope, contradicted by testing opposite signs.
- 776–797. Take a cluster point of choices on symmetric intervals in compact I₁. Continuity of σ and group operations lets each fixed conjugation condition define a closed preimage.
- 798–816. Eventual containment for m≥|j| gives simultaneous membership at the cluster point. The zero index gives diagonal units congruent to one, all indices force diagonality, and multiplying back by t finishes.

## Lib/LocalGL/Iwahori/QuadraticRelation.lean | 1–476

- 1–34. The aim is one injective strictly dominant operator on fixed vectors for a smooth representation with uniformizer. Exponent evaluations without averaging are limited to specified translates.
- 35–65. The identity-level parahoric together with diagonal congruences gives exactly I₁. This separates the two tests needed when conjugating by monomials.
- 66–95. For m=σ diag(t), entry ab of m⁻¹gm scales the permuted entry by t_b/t_a. Conjugation preserves determinant. Integer logarithms turn a strict source bound into one unit of allowance for the target.
- 96–122. Diagonal factors cancel on diagonal entries, leaving only permutation. Thus any common set constraint survives alongside the parahoric criterion, which exempts zero entries.
- 123–145. A transvection fixes the inverse-permutation translate when its permuted indices are increasing and the coefficient integral. Reflecting strict level inequalities into index inequalities puts I₁ inside the coarser parahoric.
- 146–178. Compare entries to factor swap times a nonzero upper shear through diagonal (−u⁻¹,u). For an adjacent swap choose −gₐᵦ/gₐₐ as column correction, integral by the unit pivot.
- 179–201. Adjacency makes the cleared entry the sole crossing needing attention in the monomial bound. The diagonal from the shear factorization has unit valuations for unit parameter.
- 202–234. The quadratic relation assumes an invariant map and a vector fixed by integral reverse shears. Small parameters pass through the swap into I₁, unit parameters reduce by factorization to the common diagonal value c.
- 235–261. Sum the upper-shear translates over residue lifts. Their mean is q times the original mean. For g in I₁ the correction z moves g past the swap modulo left invariance, shifting each lift by −z.
- 262–291. Exactly one shifted lift reduces to zero. This gives φ(sx)+(q−1)c independently of g, so averaging the constant expression supplies the quadratic identity.
- 292–322. A diagonal with unit valuations conjugates I₁ into itself. The product of tail steps equal to ϖ⁻¹ starting at a is strictly dominant, and multiplicativity reduces injectivity to each step.
- 323–347. Correct the step by an inverse cycle. The indicator inequality follows by finite modular arithmetic, giving an I₁-fixed translate y. The kernel hypothesis says its permutation average vanishes at the inverse cycle.
- 348–373. An adjacent inversion gives reverse-shear invariance. Unit diagonal normalization makes the common value zero, so the quadratic relation propagates vanishing through each swap. At identity the mean equals y and the action is invertible.
- 374–401. The exponent at one yields invariance under averaging, hence under I₁ itself. For diagonal units conjugation absorbs every intermediate element into that invariance.
- 402–427. For the monomial translate of a K-fixed vector, assume K contains the prescribed parahoric elements with diagonal congruence. Factor each averaging element and test the conjugate of its lower factor in K.
- 428–445. Entries above the diagonal vanish, and below it the logarithmic comparison permits a one-step loss when c i≤c j. Thus the lower factor fixes the translate and dominance handles the upper factor.
- 446–476. To evaluate a possibly nondominant t, make t₀ᵏt dominant using inverse uniformizer powers. Compare the two permitted evaluations on the same translate and cancel the unit ξ(t₀ᵏ).

## Lib/LocalGL/Iwahori/SortedExponents.lean | 1–918

- 1–28. QuadraticRelation and LiftingGreenCharacters feed the sorting and determinant arguments. Sorting starts with a nonvanishing exponent and a scalar action of permutations preserving the unit type.
- 29–61. The ordering uses absolute values at the uniformizer. The torus normalization depends on position, so sorting characters changes more than the order of arguments. Unitarity enters the conversion to and from eigenvectors.
- 62–97. Adjacent reversed indices differ by one. Testing the character identity on single coordinates and extending multiplicatively gives the correction |tᵢ/tⱼ| for swapping adjacent characters.
- 98–128. Commuting a shear right through a diagonal scales its coefficient by t_b/t_a. For an adjacent swap only the reversed pair needs the one-step logarithmic allowance to evaluate the monomial translate.
- 129–160. The step w puts ϖ strictly before j. Swapping moves one factor from i to j. Dividing by w adds one to earlier logarithms, allowed by a strict gap at adjacent positions.
- 161–185. If the upper shears fix z, correcting each I₁ element before swapping removes the mean under the swapped form. Here the local U notation averages before translating.
- 186–215. The step ratio has order one and integral lower shears rescale to small entries, so they fix the translated mean. This supplies the quadratic relation with common unit-diagonal value κ.
- 216–248. On ker l seek the exchanged eigenvalue for the swapped averaged form. At gap zero the upper shear test removes the outer mean, and the character correction equals one.
- 249–273. For positive gap, dividing by w reduces it by one. U(w) preserves ker l, killing the diagonal term κ. Division by q accounts for the character correction, then mean composition permits induction.
- 274–313. On a nonzero permutation evaluation the unit type must match by commuting a single diagonal across the permutation. If l(y)=0 but the swapped value survives, upper-shear fixation or the zero-κ relation ensures survival through averaging.
- 314–342. Bubble sorting maintains an exponent nonzero on the inverse-permuted vector. The hypotheses require I₁ fixation, diagonal scaling and scalar action of every permutation preserving the coordinate values of τ on units.
- 343–374. At a strict inversion set π=σsᵢⱼ and y=ρ(π⁻¹)x. The swapped form is nonzero at y. Compose its average S with U(w)−ξ(w), whose image lies in ker l, and use mean composition for the exponent law.
- 375–394. Assume the new form vanishes on y. Failure of type preservation forces l(y)=0 while S(y)≠0. Comparing the two evaluations at w would then equate the two roots, contradicting the strict inversion.
- 395–419. Type preservation makes y a scalar multiple of the prior translate, so both shear directions fix it. The swap factorization identifies κ and the quadratic relation forces root i to equal q times root j, again impossible.
- 420–454. If l kills every permuted x, span induction gives eventual vanishing after strict diagonal powers. On generators Iwasawa–Bruhat drops the right I₁ factor and the powers absorb the upper factor while making the remaining diagonal dominant.
- 455–482. Eventual dominance presents the torus as fractions with denominators powers of s. For a given eigenvector y the unitary argument seeks an exponent represented by B(w,·), assuming finite dimension only on fixed vectors in the cyclic span.
- 483–513. Inverse adjoints and self-adjoint averaging preserve the restricted space of forms under dual Hecke maps. Evaluation at y is nonzero by positivity. Commuting duals yield a common eigenform, extended to the exponent identity by averaging inputs.
- 514–544. The parahoric-type theorem returns an initial exponent detecting x, matching characters on units and a sorted eigenvector in its cyclic span. Take an injective strictly dominant operator and the stable fixed part C.
- 545–574. Intersect C with simultaneous unit eigenspaces containing x. Commutativity gives stability, hence a common eigencharacter. Injectivity gives χ(s)≠0 for localization, and the inverse torus bijection recovers θ with the required unit restrictions.
- 575–604. Convert to B(w,·). If it killed x, any surviving permutation would preserve the unit type and thus scale x, impossible. Eventual vanishing on the mean of w then contradicts the nonzero multiple of B(w,w).
- 605–626. Sorting supplies a form detecting the permuted translate and hence its average in C. Restricting the form to fixed vectors and applying the commuting eigenvector theorem produces the sorted vector.
- 627–656. A nonzero projection for a Hall product of distinct determinant characters motivates passage to a parahoric vector. Construct block labels by sorting the first coordinate of a sigma-type enumeration.
- 657–688. Equivalences preserve the fibre sizes and transport integral GL lifts. The projection assumes fixation under the reduction kernel and a section lifting every residue GL element.
- 689–719. Products act on x through reduction by kernel fixation. Frobenius reciprocity with the determinant lifts isolates a nonzero weighted parabolic coset sum. Reindexing by inverse left translation extracts the block determinant characters.
- 720–751. Small entries vanish after reindexing and reduction. Monovariation and injectivity of e make triangularity in the transported order imply block triangularity, allowing the action formula to be grouped by fibres.
- 752–781. Each triangular block determinant is its diagonal product in the induced order. For I₁ all diagonal entries reduce to one, giving fixation for any extension R of reduction.
- 782–809. Apply the transported triangular formula to the inverse reindexing of g. Return the product to Fin N using e⁻¹ and replace the integral reductions by R.
- 810–830. Lifting residue units permits character extensionality and injectivity of the label family separates labels. Grouping linear factors by fibres records prescribed multiplicities as powers.
- 831–859. The final theorem assumes finite fixed parts for every cyclic span, a uniformizer, unitarity, distinct residue characters and a nonzero lifted projection. Its output preserves multiplicities and identifies characters on valuation-one inputs.
- 860–888. Consecutive fibres and reciprocity supply nonzero y in the original span. Extend reduction by zero, derive the triangular character formula and block scaling, and specialize to I₁ and the integral torus.
- 889–918. Single-coordinate values separate the blocks, so a type-preserving permutation has zero entries across their boundaries and acts by a scalar. Sort, include the smaller cyclic span into the original, and transport fibre cardinalities by σ followed by e⁻¹.

## Lib/LocalGL/Shintani/CosetDescent.lean | 1–829

- 1–28. A common semidirect character combination links two Hall functions rankwise. Parabolic multiplication and pointwise Möbius weighting have different roles in lifting the eigenvalue sum.
- 29–57. Rank inner products conjugate the first argument. CosetRootChoice supplies equivariant roots and relative induction, used with block homomorphisms on the parabolic.
- 58–88. Galois acts entrywise. Descent quantifies over each automorphism with the designated fixed field and each element over it whose order power equals the specified embedded matrix.
- 89–117. HasCommonLift asks for one virtual character serving both descents at the given index set. Lift quantifies over Fin m. Reindexing commutes definitionally with entrywise action.
- 118–148. The semidirect reindexing preserves the root equation, while simultaneous row and column relabelling preserves similarity. Pulling back the rank witness thus handles arbitrary finite indices.
- 149–170. GL evaluation is conjugation invariant by the intertwining linear equivalence. A descent may change target whenever the two evaluations agree at this rank.
- 171–188. The dimension bound kills the error (1−constOne)ᵐ⁺¹ times −μ at rank m. The inverse relation identifies each next approximation with J−(constOne∗J−1).
- 189–216. Fixed matrices are the base-change image by entrywise descent. Semilinearity and injectivity give compatible roots lying in every matrix subalgebra containing the image of γ.
- 217–236. Descent to the upstairs field equals restriction along inl because only the identity automorphism fixes the entire field and its order is one.
- 237–269. Assemble an upstairs function from arbitrary rankwise extensions of the restricted class functions using class dimension. With trivial Galois group the left projection is multiplicative and pulls back the given virtual character.
- 270–301. Truncation uses the common witness at the chosen rank and zero elsewhere. The trivial character lifts constOne and its rank-zero part lifts the Hall unit. Self-extension lifts imply virtuality on GL by restriction.
- 302–335. Subtraction needs ring coefficients. For products the parabolic construction takes a block homomorphism retaining the Galois coordinate for each factor and induces their pointwise product.
- 336–363. Block triangular subalgebras keep chosen roots in P, whose downstairs preimage is parabolic. Relative induction and the Hall inner product formula reduce descent to applying the power relation on each block.
- 364–393. In rank m summing over two-block cuts contributes exactly once per stable subspace, at its dimension. Choose common lifts on the two Boolean fibres for each cut.
- 394–427. The matrix parabolic is stable under Galois and diagonal blocks commute with the twist. Pure automorphisms ensure surjectivity for virtual induction. Sum over cuts and apply block descent on both fields.
- 428–457. Starting at zero, Hall multiplication and subtraction lift each approximate inverse. Truncation at m+1 suffices in rank m. Pointwise multiplication of the two witnesses then lifts F·μ.
- 458–487. Apply the Hall product with constOne after weighting, restrict rank and implement odd signs by repeated subtraction. The norm character construction allows a finite monoid with Galois action on units.
- 488–517. A product over all automorphisms is multiplicative since the twist permutes factors. The fixed field hypothesis makes σ a generator. Iterating semidirect powers through its order gives the claimed norm value.
- 518–549. With θ on the ambient field, passage from left multiplication to its matrix preserves the similarity class via the coordinate isomorphism.
- 550–582. Scalar extension makes the first-factor action coordinatewise σ by tensor induction. Fixed coordinates descend to k and recover a pure tensor 1⊗y. Nonvanishing ensures y is a unit of L.
- 583–608. The downstairs torus lemma assumes compatible multiplication matrices and a character evaluating on powers via θ∘φ. Its target is greenCuspidal weighted pointwise by μ.
- 609–636. The fixed tensor units identify with Lˣ. Semilinearity gives roots there, separately from the GL roots. Multiplication by a descended unit agrees with scalar extension of its original matrix.
- 637–658. Apply relative induction against arbitrary class functions. Reality of μ moves it across the inner product, letting the imported Green rank identity turn the expression into a mean over Lˣ.
- 659–690. The upstairs target is specified by a rank pairing over all tensor units. The full fixed field forces σ=1, so inl itself supplies roots with kernel equal to its image.
- 691–717. On inl the product character equals θ of the mapped tensor norm. The inner product assumption and the coordinate similarity identity identify the induced restriction, yielding a criterion for either descent.
- 718–743. The existence theorem requires only a specified algebra map φ. A basis of L yields a finite tensor algebra with Galois action on units through first-factor coordinates.
- 744–762. Multiplication matrices intertwine this action, defining the semidirect homomorphism. Inducing the norm character yields a genuine character and the two preceding descent conclusions.
- 763–785. Obtain a lift I for the weighted Green function using zero at rank zero and an extension of the requested degree otherwise. Start rank recursion approximating the negative Green function with no conditions below zero.
- 786–809. Multiplying the error by 1−constOne gains one rank of vanishing. The Green product identity then gives the correction involving J∗constOne−J, followed by pointwise μ weighting and induction against constOne.
- 810–829. Select approximation m+1 at each rank m to lift −greenCuspidal. Its Hall product with constOne is the Brauer eigenvalue sum, producing an existential virtual lift without specifying a unique upstairs function.

## Lib/LocalGL/Shintani/CosetRootChoice.lean | 1–539

- 1–30. Relative induction counts conjugators in the kernel. Root choices are intended to transport pairings, while the semidirect extension theorem separately requires a norm identity and a multiplicity congruence.
- 31–58. Irreducibility includes a convolution identity in addition to being a character of norm one. Descent compares values for every matching power equation over σ.
- 59–84. Induction multiplies the source mean by the source kernel index. Root choice adds a strong condition to equivariance and the power law, requiring every kernel conjugator of chosen roots to come from j(G).
- 85–111. The change x↦yxu⁻¹ matches conjugators when y and u have equal images. Frobenius reciprocity assumes surjectivity of π∘ρ and class invariance of the test function.
- 112–139. The two kernel indices coincide by surjectivity. Exchanging sums lets every kernel element contribute the same conjugated test value, and index times kernel cardinality cancels the target denominator.
- 140–164. Lift the image of a conjugator to prove invariance of the induced function by matching terms. Reciprocity moves character pairings to the source, proving membership over the coefficient semiring.
- 165–195. Evaluate the cyclic group algebra of order |G| at jγ. Semilinearity and fixation of jγ intertwine coefficient action with τ by linear induction, even for a noncommutative target ring.
- 196–219. Transfer tameness to the cyclic group algebra and obtain a norm preimage of the generator. The semidirect power formula uses products there before evaluation, giving the required power at order σ.
- 220–243. Polynomial evaluation follows ordinary conjugation. Taking powers of a root conjugacy and comparing ordinary with twisted conjugation forces βσ(u)=u, hence u lies in the embedded group. Subalgebra closure follows termwise.
- 244–271. Replacing a function on the identity fibre changes the total mean by the change of its restricted mean divided by |Γ|. Apply this to patch invariant irreducible Y into virtual Φ.
- 272–297. Test against Y extended by zero. Invariance gives class functions, the pairing equals 1/|Γ|, and the self-pairing hypothesis gives norm one. The value at identity is a representation dimension.
- 298–323. Compare the convolution identity for a qualifying χ with the translated and conjugated identity for Y. Their shared mean and nonzero pairing force χ restricted to G to equal χ(1)Y/Y(1).
- 324–349. The conjugate scaling factor equals the integer multiplicity N. The patch changes the integer pairing M to M−Nm. Separately, powers put j(G) inside ker π.
- 350–378. Parametrize the fibre by a chosen kernel coset representative and γ. Equal outputs give a conjugator between chosen roots, forcing the representatives into the same coset.
- 379–406. Once representatives agree, taking powers and using injectivity recovers γ. Cardinal comparison upgrades injection to bijection, proving every fibre element is a kernel conjugate and setting up the normalized pairing.
- 407–430. Reindex the fibre sum via that bijection. Kernel invariance removes the representative and descent evaluates the remaining terms. Restriction to H works when roots land there and H₀ is exactly its preimage.
- 431–455. To identify the correct γ for a specified power, restrict to its image centralizer. The conjugator there fixes jγ, so taking powers forces the chosen label to equal γ.
- 456–483. Counting conjugators between chosen roots reduces to summing over G using equivariance and root injectivity. Induction compatibility assumes the embedding square commutes and the downstairs function satisfies the pairing identity.
- 484–508. Kernel conjugation preserves the count in either slot. It vanishes off the relevant fibre, and power compatibility gives descent of the pulled-back count, rewriting induction as a source pairing.
- 509–539. Replace s by its chosen root in the first slot. The real class count pairs with F to give F(γ), since each conjugator contributes the same value. Conjugating pairings twice applies downstairs reciprocity in the correct direction.

## Lib/LocalGL/Shintani/LiftingGreenCharacters.lean | 1–744

- 1–31. LabelCharacters supplies the squarefree label functions. The target is a genuine common character at each rank. A separate determinant result and a projection criterion support the earlier sorting argument.
- 32–62. The prime-degree label result gives no general character bijection. The projection criterion translates annihilation for an induction product into tests on every translate at parabolic level.
- 63–94. Only multiplication on the orbit of v is assumed. Map the group algebra to V by g↦A(g)v. Stability of its kernel yields a quotient of the regular representation.
- 95–123. Natural-number lifts ensure genuine characters for the Hall product and block product. Orthogonality and reciprocity equate annihilation on the quotient. Conjugation invariance extends the full-group test from v to every translate.
- 124–154. The determinant evaluation follows from the characteristic polynomial coefficient. Two irreducibles sharing a root have degree divisibility tests related by the extension rank since both express Frobenius fixation.
- 155–185. For a label dividing the mapped P, seek Frobenius representatives, a degree count and a signed pairing as a product-field mean. Induct by irreducible factors with the zero-dimensional class as base.
- 186–219. Each new factor has degree [k′(x):k′] by matching divisibility tests and a root x raised to a Frobenius power. The Green pairing evaluates its skew operator by a signed unit mean on direct sums.
- 220–244. Product equivalences followed by the cons equivalence identify direct sums with coordinate multiplication. Apply the smaller pairing to B′, exchange the unit means and cancel the two signs.
- 245–273. For each Frobenius exponent u use the root x raised by that power. Conjugacy over k′ gives the remainder aⱼ of u+[k′:k]v modulo deg P.
- 274–304. The quotient is below s by the rank identity. Adding [k′:k]v leaves the action on k′ unchanged. Surjectivity and the cardinality comparison give a bijection indexing the norm factors.
- 305–334. Group the norm by j. The relation |k′(x)|=(|k|^deg P)ˢ and the nonzero root identity let thetaChar_eq_apply_norm_pow convert each group to the character of its conjugate root.
- 335–366. Map the label to k′, choose representative exponents and embed L into k′(x) by rank divisibility. Define χₘ using inverse Frobenius after the embedding. Powers differing by deg P agree on L.
- 367–390. Trace-dual coordinates are recovered by Galois sums determined by the χₐⱼ. Hence the product map π is injective, and equal dimensions give an equivalence intertwining left multiplication.
- 391–411. Move the real sign and μ across the pairing, then compare the product-field mean with the tensor-unit mean via the induced unit equivalence. Similarity and the grouped norm identity match both factors.
- 412–439. For the twisted self-algebra with trivial Galois group, complex coefficients span all class functions. The assumed power action on roots transfers the Brauer evaluation through the characteristic polynomial map.
- 440–468. Induct through irreducible factors preserved by the structure map. The mapped factor has root xᵃ, and the Green power formula reduces its lift to the Brauer result with weighting and rank extraction.
- 469–497. Surjectivity gives the full fixed field at identity, so the two descents identify evaluations along the structure map. Twisting by σ produces a self-algebra whose commuting automorphisms are trivial.
- 498–530. Frobenius powers transport roots and the ring equivalence preserves irreducibility, giving label equivariance. For matching character names use the norm character of the matrix monoid evaluated through determinant.
- 531–550. The power descent gives the downstairs determinant character. Upstairs the product of conjugate determinants is the field norm, and the theta norm identity plus name compatibility gives χ′.
- 551–570. When P(1)≠0, moving the weight and sign and inserting the induction factor constOne reduces the Green–Brauer pairing to the unit norm of the label.
- 571–596. For a label avoiding one, transfer the signed Möbius factor to B and insert constOne with rank truncation. A base-changed label is Galois stable by equivariance and coefficient fixation.
- 597–626. Prime rank makes the fixed subalgebra bottom exactly for nonidentity σ. Thus the coset decomposition of pairings has a restriction term and identical contributions downstairs for all remaining σ.
- 627–648. Scale each restricted mean by the kernel index. At identity this gives the pairing on GL upstairs. Elsewhere apply GL root choices and the descent isometry, then sum over the erased identity complement.
- 649–679. For P avoiding one, reduce to its rank. Choose a virtual lift β of the Brauer function and use signed rank extraction after weighting and induction to obtain Φ lifting Y, with restriction C.
- 680–703. Set N=⟨J,β⟩ integral. The two pairing formulas and coset split give ⟨Y′,Φ restricted⟩=1+|Gal|(N−1). Applying the split to Φ itself and using norm one downstairs supplies the second extension condition.
- 704–725. Replace Φ on the identity fibre by the stable irreducible label upstairs. The extension criterion yields irreducibility and other fibres retain descent. Multiplicativity reduces the general label to its irreducible factors.
- 726–744. Handle X−1 separately by the rank-one trivial determinant lift. For every other factor use positive degree, its signed Green description and the torus character J to invoke the preceding extension argument.
