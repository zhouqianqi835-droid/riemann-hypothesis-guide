## Lib/General/LinearAlgebra/IdempotentRadical.lean | 1–186

- 1–33. Work over a commutative ring with finite matrix index. Upper blocks form the submodule cut out by εZ = Z and Zε = 0.
- 34–45. Idempotence puts εY(1−ε) in this space. Insert ε to kill any product YZ with Y upper and εZ = Z.
- 46–62. For g preserving the projected image both left and right multiplication preserve upper blocks. For Zg use Z(gε) = 0.
- 63–79. Vanishing cross term turns addition into multiplication for 1 + εY(1−ε), giving a homomorphism into units.
- 80–100. Upper parameter Z gives 1 + Z. Every element fixes ε on the right and the homomorphism is continuous over a topological ring.
- 101–119. If x−g is upper and g preserves the image, intertwine via ε and 1−ε on image and quotient. Imported polynomial semiconjugacy gives the same two agreements for p(x), p(g).
- 120–129. A polynomial projection e = p(g) with εe = e and eε = ε ensures image stability since e commutes with g. Equality e = ε is unnecessary.
- 130–148. Write D = p(x)−p(g), Z = x−g. Commutations give gD−Dx = eZ−Z(e+D) = Z, hence (1+D)x = g(1+D).
- 149–167. Double translation by 1+A, 1+B changes g only by Ag+gB because AgB vanishes. Both remaining terms are upper.
- 168–186. Apply this to units and use that D itself is upper. The radical element parametrized by D conjugates x back to g.

## Lib/Adelic/AutomorphicForms/HeckeEigenforms.lean | 1–507

- 1–27. SchurNorm imported. Route from one-class forms to finite level spaces and simultaneous split Hecke eigenvectors.
- 28–55. Set definite signatures, weight-valued functions and inverse stabilizer weights in class sums. Distinguish the form subtype from its underlying function.
- 56–71. Left equivariance and level membership give φ(eγ g k) = χ(k)ρ(γ)φ(g).
- 72–85. Decompose each argument through a class representative. Equality of form values there determines the forms.
- 86–104. Restrict linear precomposition with r twice. The preceding extensionality gives injectivity for genuine representatives.
- 105–126. Local triviality of χ and openness of K suffice for smoothness of a right eigenfunction, since nearby elements fix it.
- 127–148. Under finite type and injective e choose the imported finite transporter. Membership reduces to x⁻¹eγ y ∈ K.
- 149–165. Its size is the stabilizer order for matching classes and zero otherwise. Weight transported vectors by χ and use the inverse γ in ρ.
- 166–190. Evaluate the linear sum pointwise. Replacing y by yk preserves transporter membership and multiplies the sum by χ(k).
- 191–212. Reindex δ ↦ δγ for left translation by eγ. Together with smoothness and the right eigencondition this restricts deltaFun to deltaForm.
- 213–231. State the explicit transporter sum and prescribe arbitrary values on representatives at a free level.
- 232–239. Off-class transporters are empty and a diagonal one has size one and contains identity. Thus the sum takes the prescribed value.
- 240–262. Make evaluation a linear equivalence by the delta sum inverse. Extensionality on representatives proves the inverse on forms.
- 263–282. Unpack inverse. For additive L varying with the point require invariance on the transported vector at x.
- 283–299. Every transported term maps to L x v, so transporter size multiplies it. Only the class of x survives and inverse stabilizer weighting cancels that size without freeness.
- 300–320. Finite-dimensional W gives finite level space by injection. At a free level the equivalence gives exactly class count times dim W.
- 321–339. For the definite space pair forms by the imported smooth pairing with invariant Weyl Gram form. Translation invariance comes from the pairing theorem.
- 340–355. On a nonzero form its Gram square is smooth invariant, nonnegative and positive somewhere. At stabilizer intersect standard level the weighted sum and normalizing scalar are positive.
- 356–376. Even an arbitrary open K gives finite-dimensional character space by restriction to K intersect standard level with finite type.
- 377–402. Seek a finite set S controlling the integral part of an open subgroup H, avoiding pairs whose whole local compact lies inside H.
- 403–416. Cover the compact complement in standard level by nonidentity coordinate conditions and choose a minimal finite controlling set.
- 417–430. Split an integral element into the pair-supported part and its complement. If H contains that compact, deleting the pair still works, forcing its absence.
- 431–442. Away from the finite conjugate closure, pair-supported integral elements meet the triviality test, so H contains almost all local compacts.
- 443–460. Intertwining by inclusion in functions converts the split Hecke polynomial condition into sphericality and eigen-equations for every j.
- 461–470. Pull back an open subgroup by deleting a split pair. Commutation of disjoint parts supplies multiplicativity.
- 471–489. Assume a finite-dimensional space fixed at integral level trivial on S and stable under all good split Hecke operators. The good places are conjugation-stable.
- 490–507. Imported joint eigenvector spanning applies by unitarity, sphericality and stability. Drop zero and assemble polynomials from the eigenvalues of each remaining vector.

## Lib/LocalGL/Green/LabelCharacters.lean | 1–663

- 1–30. Import Galois covers and Shintani descent. Green label characters use Hall products indexed by squarefree monic polynomials with nonzero constant.
- 31–61. Faithfulness includes algebraic closure. Irreducibility incorporates scalar convolution. Auxiliary facts recover u from u vᵀ via a nonzero coordinate and the one-dimensional determinant from charpoly.
- 62–87. Use the name a of χ under faithful T to identify the linear label X−a with the rank-one determinant character.
- 88–113. Reduce to negative Green cuspidal rank one. A product vanishing below rank two identifies that with Brauer lift. The single eigenvalue yields χ by restriction.
- 114–128. If Frobenius fixes every root, each relevant minimal polynomial has degree dividing one. Descend splitting from the closure.
- 129–148. Factor a split label inductively. A monic split irreducible factor is linear and its nonzero root names a multiplicative character. Append the remaining list.
- 149–163. Combine with the fixed-root criterion. For rank support of the Hall product induct again on irreducible factors.
- 164–173. Subspace and quotient dimensions add. Off total rank, the Green factor or inductive remainder vanishes in each summand.
- 174–190. For an absent irreducible label P, skew by its τ is a derivation by imported cuspidality and positive degree.
- 191–203. It kills the unit by Leibniz and each distinct factor by imported Green orthogonality. Thus the whole product dies.
- 204–222. If c(1) ≠ 0, moving each factor across the inner product as skew kills the constant-function derivative term. Induct to remove the extra constant-function factor.
- 223–244. Prove orthonormality in fixed rank by stripping factors on the left. Degree zero forces the second monic polynomial to be one.
- 245–261. If P misses the second label skew vanishes. Otherwise divide it out, retaining label conditions and excluding another P by squarefreeness.
- 262–273. The τ self-pairing is one. Leibniz therefore removes exactly one P and the inductive inner product reduces equality by cancellation.
- 274–292. Build an integral virtual character via imported Brauer lifts, rank operations and products over the irreducible factors.
- 293–302. Use norm one, nonnegative real degree from imported bounds and integral pairings of a virtual character in the imported irreducibility criterion.
- 303–321. At other ranks the function is zero and still a character. Trivial Galois action yields the natural-number self-lift, which by itself states less than irreducibility.
- 322–335. A missing root a excludes X−a. Thus rank-one determinant skew annihilates the character.
- 336–364. Define the scope of orthogonal group-algebra projections with conjugated coefficients scaled by character degree over group order. Invalid labels give zero.
- 365–384. Apply scalar convolution for d against c shifted by x⁻¹ and use orthonormality. Conjugation equals inverse evaluation, giving exactly the coefficient of the orthogonal product.
- 385–409. Projection coefficients are class functions, permitting commutation with the weighted hyperplane sum. Discard invalid labels.
- 410–426. Invertible 1+u lᵀ form a finite cancellative monoid, hence a group. Split coordinates via the nonzero functional l and a complement to its kernel.
- 427–446. Identify the scalar block determinant and triangular similarity class. Parametrize by invertible scalar and arbitrary corner, using outer-product injectivity and recovering the scalar from determinant.
- 447–463. Restrict Ξ to this subgroup and weight by inverse determinant character. Evaluate the vanishing skew at identity on the complementary block.
- 464–482. Change means through the parametrization. The inverse character supplies the conjugate factor. An imported character lemma upgrades zero mean to all translated coefficient sums.
- 483–499. Tensor the local projections in a finite product group algebra. Centrality and idempotence follow coordinatewise.
- 500–521. Different tuples have a differing coordinate with zero product, so every finite sum of distinct tuple projections remains a central idempotent.
- 522–549. Separate twisting and orbit-length results. Scaling roots by a unit gives a multiplicative polynomial equivalence with inverse scaling by its inverse.
- 550–560. Transport squarefreeness by divisibility under this equivalence. Monicity, degree and nonzero constant also persist.
- 561–581. With q ≡ 1 mod 9 put q^(3^e) = 9s+1. Factoring the cube minus one gives order b = 81s²+27s+3 for ξ^(9s).
- 582–601. Since b exceeds three and has exactly one factor of three, it divides no prime power. Thus raising ξ to any prime power preserves the full Frobenius period 3^(e+1).
- 602–624. Extend χ by θ and evaluate at the product of characteristic roots. This is χ(det) and factors over every stable subspace and quotient.
- 625–638. For irreducible P choose compatible roots y and ay. The scaled polynomial stays irreducible and only the matching rank needs a cuspidal identity.
- 639–649. Use imported cuspidal comparison on Frobenius strings. The product is a norm giving the extra θ factor, with zero treated separately.
- 650–663. Multiply over the label by Hall induction, using rank zero for the unit and determinant multiplicativity on each summand. Evaluate on GL to finish twisting.

## Lib/Adelic/TraceFormula/TestFunction.lean | 1–251

- 1–26. Import local factors, radical algebra and HeckeGL. Separate the split-place cancellation from a second support condition.
- 27–44. Test functions are locally constant compactly supported functions. Precompose by x ↦ a⁻¹xb using the inverse translation to control support.
- 45–66. This gives a representation of G × G. A compact open subgroup supplies a test indicator since it is clopen.
- 67–82. Apply the left action of the group algebra to that indicator. A singleton at b of weight c gives c on bK.
- 83–103. Left multiplication translates and scales the test. Under weak local compactness local constancy of the curried action gives smoothness.
- 104–128. The coordinate diagonal projector is idempotent and its radical construction commutes with entrywise ring maps.
- 129–141. Cuspidality quantifies over every nonempty proper coordinate subset, every residue translate, every system of integral lifts and every g. Sum over all matrix parameters.
- 142–160. Lift each residue parameter entrywise to integral entries then map to the local field. Functoriality gives an integral unit reducing to the required radical element.
- 161–179. Choose one such lift per residue matrix. This fixes a finite nonempty family independent of the following compact element k.
- 180–190. Multiply the chosen units by k and apply the cuspidal condition with t its reduction. Evaluation at arbitrary g gives zero sum of right translates.
- 191–208. Left multiplication of the algebra input by any b preserves cuspidality by linear induction. A singleton only changes g to x⁻¹g and scales.
- 209–227. Simple zero requires integral entries and residue charpoly multiplicity one. A monic j-th power descends from fractions by integral closure after normalizing its root by leading coefficient.
- 228–251. Apply descent to the integral matrix charpoly. Reduction of a j-th power would have zero-root count divisible by j, contradicting one for j > 1.

## Lib/Adelic/TraceFormula/CuspidalType.lean | 1–271

- 1–34. Import TestFunction and LabelCharacters to transfer irreducible Green cancellation at one tuple coordinate to an adelic test.
- 35–60. Extract the block from outside T to inside by an additive map. Extending the matrix by zero elsewhere proves surjectivity.
- 61–84. Reorder coordinates outside first, making this the lower-left block of a unipotent matrix. Splitting coordinate functions intertwines its action with blockTriangularEnd.
- 85–99. A surjective additive map preserves the finite mean, allowing all matrix parameters to replace the single block.
- 100–112. Nonempty proper T gives two nonzero dimensions. Identify the irreducible label with Green τ and use imported cuspidality at identity diagonal blocks.
- 113–136. For a valid label of matching degree pair the restricted character with the trivial representation. This mean is the preceding zero.
- 137–144. Genuine character status and the imported group algebra vanishing theorem give zero after each shift z y, evaluating the trivial action at one.
- 145–158. Cycle y through by class invariance, conjugate the zero sum and scale to get two-sided cancellation for projection coefficients.
- 159–178. Identify bottom level as the reduction kernel. Lifting a residue group-algebra element and convolving its indicator should recover its coefficient at reduction.
- 179–188. By linear induction only a singleton matters. The section property identifies kernel-coset membership with equality of reductions.
- 189–208. Outside standard level each singleton translate vanishes because the lift and the kernel are inside that subgroup.
- 209–222. For tuples require a valid irreducible label at just x. The varying factor is multiplied by the fixed product at all other indices.
- 223–233. Split the tensor coefficient product at x and factor out the complement. The single-label coefficient sum vanishes.
- 234–252. Assume conjugate separation. Remove arbitrary left multiplier by stability of cuspidality and embed each allowed lift in standard level.
- 253–271. For standard g the local lift changes only coordinate x upon reduction, giving tuple cancellation. For other g every summand stays outside standard level.

## Lib/Adelic/TraceFormula/LevelAlgebra.lean | 1–105

- 1–28. Import Hecke.Basic. Fix a complex representation and subgroup K.
- 29–46. Linear induction identifies pushed group-algebra action with restriction along a homomorphism and extends commutation with group operators to all finite sums.
- 47–61. Operators preserving K-fixed vectors form a subalgebra by composition, addition and scalar closure.
- 62–82. Restrict the representation algebra map to those vectors, checking algebra laws after inclusion into the original space.
- 83–96. Take the infimum over all representations on complex spaces in Type. Membership means preserving fixed vectors in every one.
- 97–105. Specialize the universal condition to obtain inclusion into each representation-specific level algebra.

## Lib/Adelic/TraceFormula/LineCount.lean | 1–327

- 1–33. Import BesselGroups. Work with proposition-valued levels to separate a basis line and complementary hyperplane.
- 34–61. Strict order means false then true. Thus the line stabilizer has column i zero off-diagonal, the hyperplane stabilizer has row i zero off-diagonal.
- 62–82. A coordinate-supported vector is a scalar basis multiple. Applying g⁻¹ shows g⁻¹h stabilizes the line exactly when the two i columns are proportional.
- 83–103. Dually h g⁻¹ stabilizes the hyperplane for proportional rows. In either stabilizer the distinguished diagonal entry cannot vanish by invertibility.
- 104–119. Cramer and transpose give determinants for replacing a column or row of identity. Use a nonzero coordinate and swap columns to realize any nonzero column vector.
- 120–139. Count equal fibers of a surjective additive map. Evaluation at i gives q^(n−1) forms normalized at eᵢ.
- 140–156. For z off the line, solve two prescribed values by adjusting one additional coordinate with zⱼ nonzero. Fiber size times q² equals qⁿ.
- 157–173. Count q vectors on the line by injective scaling. Exchange normalized form and vector sums to weight each f(z) by its number of incident forms.
- 174–194. No other vector of the line can also take value one under a normalized form. For f constant y on nonzero line vectors their unweighted contribution is (q−1)y.
- 195–215. Add and cancel f(0) to split the nonzero sum. Introduce d = q^(n−2) using integer powers, so dq² = qⁿ even in dimension one.
- 216–229. Only eᵢ contributes on the line after weighting, with count dq obtained by cancelling q.
- 230–247. Each off-line vector has weight d. Thus the incidence sum equals d times y plus the nonzero sum inside the same parentheses, since qy = y + (q−1)y.
- 248–264. KeepsLine requires zeros off the diagonal in column i and an invertible complementary block. The distinguished diagonal may vanish.
- 265–288. In products the diagonal multiplies and the complementary block multiplies because the omitted corner term is zero, preserving KeepsLine.
- 289–307. Factor determinant by triangular blocks over any commutative ring. An invertible matrix preserving the line therefore has invertible complementary block.
- 308–327. For diagonal entry zero the same factorization on XI−M gives X times the complementary characteristic polynomial. Its constant term is nonzero, so zero has multiplicity exactly one.

## Lib/Adelic/TraceFormula/LineDeterminant.lean | 1–367

- 1–23. Import Base. Recover projected traces from positive mixed powers by two spectral separations and a determinant identity.
- 24–39. Commutation gives restriction to maximal generalized eigenspaces, compatible with powers.
- 40–53. On the μ-space the nilpotent part of A commutes with restricted T. Its product contributes trace zero, leaving μ tr(T).
- 54–66. Iterate the trace formula with AˡT in place of T to extract μˡ.
- 67–90. Sum over the internal direct sum of nonzero generalized spaces. Extra indices in a finite covering set contribute zero.
- 91–102. Distinct sequences l ↦ μˡ are independent by independence of monoid homomorphisms on additive naturals in multiplicative notation.
- 103–115. Independence of generalized spaces gives finite support. Take both spectra together and insert any requested μ.
- 116–128. Equal traces tr(AˡT) for all l ≥ 0 imply equal restricted traces by uniqueness of exponential coefficients.
- 129–141. Positive powers alone compare restricted traces for μ ≠ 0 by applying the previous result to AT and cancelling μ.
- 142–158. Identity traces give dimensions. These dimensions count charpoly roots with multiplicity and over ℂ determine the monic polynomial.
- 159–172. Thus equality of all power traces gives equal characteristic polynomials. Invertibility independently excludes a generalized zero-space.
- 173–183. For invertible T and T′ only positive power traces are needed since the missing zero multiplicities are both zero.
- 184–201. For idempotent e, 1+ce acts by 1+c on its image and identity on the quotient. Factor determinant to get (1+c)^rank(e).
- 202–226. LineRelation asks for d,c positive, e idempotent, adjoints T⁺ and T⁻ with product d(1+ce), and A commuting with both.
- 227–248. Solve for e as an affine function of T⁺T⁻. Hence A commutes with e and any subspace stable under both operators is e-stable.
- 249–266. Restriction to a common invariant subspace for A and both operators preserves all relations, including adjointness for the induced pairing.
- 267–279. In particular every generalized A-space supports the relations, even without normality of A.
- 280–301. In finite dimension take determinants, exchanging product order in the scalar determinant. This gives |det T⁺|² = d^dim (1+c)^rank(e) and ensures invertibility.
- 302–317. Matching raising charpolys give equal dimensions and determinants. Cancel the common positive d power and use 1+c > 1 to read off equal ranks.
- 318–332. Fix nonzero α. For each positive raising power the mixed traces with positive A powers compare its trace on the generalized α-spaces.
- 333–340. Restricted raising operators remain invertible, so those power traces identify their characteristic polynomials and hence restricted projection ranks.
- 341–355. Expand tr(Ae) on a common finite spectrum using commutation. This uses all positive mixed moments in the hypothesis.
- 356–367. At zero the scalar weight vanishes irrespective of rank. At other eigenvalues idempotent traces equal the ranks just compared, so the total traces agree.

## Lib/Adelic/TraceFormula/LineStabiliser.lean | 1–851

- 1–35. Import line counts, test functions and Hecke data. Target the raising-lowering product, adjointness and support of all positive raising powers.
- 36–62. Define the formal sum over chosen representatives of JtJ/J via finsum, reduced to an ordinary sum under finite coset support.
- 63–85. Each contributing representative lies in the double coset. The representation sends this sum to heckeCoset.
- 86–103. On J-fixed vectors translation depends only on gJ, and right multiplication by J preserves double-coset membership.
- 104–125. Any family in JtJ with distinct cosets covering all jt gives the same operator on fixed vectors by the imported Hecke sum formula.
- 126–142. For unitary ρ each matrix coefficient between two fixed vectors reduces from jtl to t. Summing multiplies by family size.
- 143–163. Pull line and hyperplane parabolics back along reduction in the local compact, then include in local GL. Put the uniformizer at coordinate i of t.
- 164–182. The line subgroup J contains the reduction kernel, so is open and closed in the compact subgroup. Double-coset indicators are Hecke functions.
- 183–201. Unfold diagonal t and t⁻¹. Integral units have bounded entries, and reduction respects multiplication and inversion.
- 202–226. Entrywise reduction vanishes precisely at valuation below one. Membership in the two stabilizers reduces to parabolic membership.
- 227–244. Translate the two conditions into small off-diagonal entries in column or row i together with membership in integral GL.
- 245–258. Compare integral cosets by proportional reduced columns for the line and proportional reduced rows for the hyperplane.
- 259–272. Multiplication by the uniformizer takes integral elements exactly into the maximal ideal. Prepare entry comparisons in four regions.
- 273–292. Conjugating to t⁻¹gt divides row i and multiplies column i by the uniformizer. This exchanges required smallness while keeping the corner and remaining block unchanged.
- 293–307. Since determinant is invariant, the integral GL criterion yields t⁻¹gt ∈ J exactly when g belongs to the hyperplane subgroup.
- 308–322. Choose a lift by inverse function on matrices. Reduction surjectivity guarantees the chosen preimage for nonzero determinant.
- 323–350. Raising representatives are inverse lifted row updates times t. Lowering representatives are t⁻¹ times lifted column updates. Normalization makes both updates invertible.
- 351–372. Row updates lift into J. Column updates lift into the hyperplane stabilizer, so conjugating places the lower representatives in Jt⁻¹J.
- 373–391. Normalized proportional vectors coincide. Compare a raising representative to k⁻¹t by conjugating to the row criterion for k.
- 392–403. For lowering compare with t⁻¹k by cancelling t and checking proportionality with the reduced i column.
- 404–424. Define raising and lowering algebra elements by double-coset sums. The spherical element averages chosen lifts of the entire finite GL.
- 425–452. Define their actions T⁺, T⁻ and spherical mean, plus a translate y[z] via a chosen column. Identify the formal sums with Hecke operators by finite support.
- 453–468. Both operators preserve J-fixed vectors by Hecke invariance.
- 469–484. For z nonzero realize it as a column and lift. Proportionality shows y[z] depends only on its line for J-fixed y.
- 485–495. For a nonzero multiple of eᵢ take the identity lift, obtaining y itself.
- 496–513. Acting by integral k on y[z] gives y[k̄z] via the product of lifts. Invertible reduction keeps z nonzero.
- 514–531. Reindex finite sums over nonzero vectors by the bijective reduced action. Equal reductions act identically on J-fixed vectors.
- 532–542. Expand sphericalMean into its normalized sum. It fixes any vector already invariant under the full integral compact.
- 543–558. Left multiplication permutes the reduced group, so the spherical mean sends J-fixed vectors to full compact invariants.
- 559–573. Right multiplication gives the same mean after translating the J-fixed input by any integral unit.
- 574–589. Compute raising on fixed vectors by normalized forms ξ. Equal representative cosets force proportional normalized rows and hence equality.
- 590–601. Normalize row i of the inverse of j ∈ J by its nonzero diagonal entry to cover jtJ. Invoke the representative formula.
- 602–616. For lowering, two normalized vectors giving the same coset must coincide by the column test.
- 617–633. Conjugate j to the hyperplane stabilizer and normalize its reduced i column. This covers jt⁻¹J and yields the lower sum.
- 634–654. Acting by t on T⁻y cancels t⁻¹ in each representative, leaving the sum of y[z] for zᵢ = 1.
- 655–665. The lifted row update sends ξ(z) = 1 to the normalized coordinate condition. Undoing this action converts each raising term into an incidence sum.
- 666–683. The sum over all nonzero z is integral-compact invariant since reduction permutes the nonzero vectors.
- 684–693. Average this fixed sum termwise. Each translate averages to the same vector, counted qⁿ−1 times including scalar duplicates of each line.
- 694–718. Expand T⁺T⁻ on J-fixed y. The incidence identity in LineCount gives q^(n−2) times y plus the nonzero-vector sum inside the same factor, yielding the spherical term.
- 719–736. For adjointness assume unitarity and both vectors J-fixed. Move t to t⁻¹ across the pairing.
- 737–746. Each double-coset pairing is constant and the normalized row and column counts agree. Conjugate symmetry gives T⁻ as adjoint on fixed vectors.
- 747–765. KeepsLineMod requires bounded entries and reduced KeepsLine shape. Matrix valuation bounds and integral reduction preserve it under products.
- 766–783. The distinguished residue diagonal multiplies in such products. J elements have the shape by the parabolic criterion.
- 784–802. The uniformizer diagonal has bounded entries and reduces to identity on the complementary block.
- 803–817. Every element of JtJ inherits the shape with zero distinguished residue diagonal, since t supplies a zero factor.
- 818–834. Use monotonicity of group-algebra spans to put lineHecke in the span of this stronger shape condition.
- 835–851. Right multiplication by any KeepsLineMod element preserves the stronger shape. Induct over positive powers and append any k ∈ J. LineCount gives simple zero throughout each resulting coset.

## Lib/Adelic/TraceFormula/OffPlace.lean | 1–150

- 1–31. Import local tests, Hecke data and split Hecke. Deepen K at v to J and track both the other-place cancellation and the new local support.
- 32–59. Remove the v pair by multiplying by the inverse embedded component. Disjoint support proves multiplicativity and the v component becomes identity.
- 60–76. Assume both levels compact open, K containing the local compact, and a spanned by elements integral at v. Claim the deeper indicator convolution is a cutoff.
- 77–91. In each generator the removed factor already belongs to K. The remaining coset conditions are exactly the original K condition and gᵥ ∈ J. Extend linearly.
- 92–108. For a split w outside the v pair, apply the cutoff to transfer cuspidality.
- 109–117. All local translates at w have the same v component, so the sum either stays the original zero sum or vanishes termwise.
- 118–131. Place u supported on S at v before the off-place image of arbitrary b. A nonzero test value requires gᵥ ∈ S J.
- 132–150. Contrapose and induct on the spans. For singletons x,y the deeper coset condition fails since x⁻¹gᵥ ∉ J, independently of y.

## Lib/Adelic/TraceFormula/LevelCut.lean | 1–385

- 1–30. Join the universal algebra, determinant lemma, line actions and deletion of a split pair. Compare positive mixed powers on a larger vector space to recover old-level trace.
- 31–53. Cut K by the inverse image of J under evaluation. For a line stabilizer this is still open and contained in standard level.
- 54–66. Off-place elements commute with the embedded local group. Maximality at w puts embedded integral units in K.
- 67–82. Define offRep and localRep by precomposition. Their product reconstructs ρ(g) on every vector.
- 83–93. Extend the disjoint commutation to one group-algebra argument in either direction.
- 94–110. For a supported on elements integral at w, the local factor fixes spherical vectors, so linear induction equates off-place and full actions there.
- 111–124. Include K-fixed vectors into the line level. With local maximality and J integral, cut invariance separates into two conditions.
- 125–135. The off part of every k ∈ K and the embedded J each belong to the cut level. Conversely factor each cut element and use both invariances.
- 136–144. Taking J equal to the full compact recovers K itself since K lies inside standard level.
- 145–158. Restrict the off-place algebra action to cut vectors. It preserves off invariance by hypothesis and local invariance by commutation.
- 159–170. The local action similarly preserves off invariance by commutation and J invariance by its defining membership.
- 171–185. Coercions to the ambient space recover both original representation actions by pushforward compatibility.
- 186–195. Lift commutation from group elements to both algebra arguments and restrict on cut vectors.
- 196–209. Commute the two factors so the off-times-local operator is represented by a global product with local first, as needed for support.
- 210–223. Put the raising and lowering sums into the local action using preservation of J-fixed vectors.
- 224–234. The spherical mean lands in K-fixed vectors since it preserves off invariance and restores full compact invariance.
- 235–255. Forget the subtype to read the two local operators, inclusion and inclusion after averaging as their ambient formulas.
- 256–263. Mean after inclusion fixes every old-level vector by compact invariance, giving a left inverse.
- 264–278. Assume finite-dimensional cut space and an old operator T realizing the off action. Inclusion implies finite-dimensional old space too.
- 279–285. Intertwine the off action with inclusion, cycle the trace through the two spaces and cancel mean after inclusion.
- 286–300. The mixed powers of off and raising actions are represented by the embedded raising power times the deleted image of the original algebra power.
- 301–321. Under unitarity recover LineRelation with d = q^(n−2), c = qⁿ−1 for each cut space by first extracting local J invariance.
- 322–338. Positivity uses i to ensure positive dimension. The left inverse gives idempotence, local adjoint and product identities restrict, and off action commutes.
- 339–354. For two unitary representations require finite cut spaces, universal preservation at K and support integral at w.
- 355–366. Ask for equal cut traces for every positive pair of powers and realizations of their actions. The desired operators at K realize the initial a.
- 367–375. Universal preservation applies also to the off representations. Old vectors are spherical so replace their actions by off actions and rewrite traces with the mean.
- 376–385. LineRelation.trace_mul_mean_eq now reduces to exactly those assumed mixed traces via the representation of the two powers.

## Lib/Adelic/TraceFormula/CuspidalComparison.lean | 1–114

- 1–26. Import HeckeEigenforms, LevelCut and TraceComparison. Remove a second support hypothesis by varying tests at a deeper level.
- 27–38. Finite group-algebra support allows simultaneous integrality of all terms outside finitely many places. Introduce the primitive 5040th root assumption.
- 39–57. Intersect frequent prime norm, hence splitting, with cofinite avoidance of the first pair, containment of maximal compact in K, and integrality for a.
- 58–75. Require even infinite-place count, rank at least two, both gap bounds, a level and universal preservation. Retain cuspidality at a split w.
- 76–84. Compare any two induced operators on the type-kernel level spaces, with action specified after forgetting the subtype.
- 85–97. Choose v and a coordinate i. Imported cusp-kernel finiteness and invariant pairings permit LevelCut. Invoke TraceComparison 665 on every pair of positive powers at this new level.
- 98–102. Factor a^(j+1) on the right by a. Its off-place image still yields cusp cancellation at w because v avoids both conjugates. All remaining left factors preserve cancellation.
- 103–114. A nonzero test value has v component xk with k in the line stabilizer and x in the positive raising power support bound. Thus xk has simple zero, completing the comparison.

## New/Spanning/Multiplicities/HeckeEigensystems.lean | 1–490

- 1–34. Import LevelAlgebra and Rows. A single spherical algebra element defines operators on all principal spaces, commuting with the finite action on the level.
- 35–51. Express trivial-character level membership as pointwise invariance under all subgroup elements.
- 52–64. An element supported on S and its conjugates commutes with the group algebra trivial on S, by disjoint support and pushforward.
- 65–83. For J between the off integral compact and standard level, split k ∈ J into a supported factor and off factor. Both lie in J.
- 84–95. Universal preservation in the off group fixes the output under the off integral factor. The supported factor commutes through and fixes the input.
- 96–118. A good place is split and outside the conjugate closure of chosen places, conditions stable under conjugation.
- 119–135. The split embedding at such w lands in the subgroup trivial at chosen places, since both components avoid them.
- 136–149. Principal forms are spherical there by local compact containment. Imported Hecke stability then preserves the level.
- 150–161. Restrict each good T_{w,i} to principal forms with unchanged underlying action.
- 162–180. The spherical algebra is the preimage of universal chosen-level preservation in the off group algebra. The preceding intermediate-subgroup lemma gives a sufficient local criterion.
- 181–199. A Hecke family across all signs and spaces has one common spherical representative. Products, sums and scalars use the corresponding algebra elements.
- 200–211. Unpack membership with the representative quantified before all V and vectors, crucial for comparing different spaces.
- 212–230. Conversely a spherical element defines such a family by applying universal preservation to each form representation and restricting.
- 231–247. Apply the local Hecke operator to one in the regular representation of the off group. The resulting algebra element realizes the split operator in every global representation by the same coset sum.
- 248–269. Every vector fixed at principal level is spherical at w, so this common element preserves the level universally. Thus each split operator family belongs to the algebra.
- 270–284. Index heckeOperator by all finite places and natural indices, extending by zero where the split off-level condition fails.
- 285–305. Define eigenPart as the intersection of all eigenspaces. The equations at good w and sphericality imply the Hecke polynomial evaluation on underlying forms.
- 306–313. On a d-eigenvector, a(T Tₓ−bT) acts by a(dₓ−b) times T on the vector. The order avoids any need for commutativity of the entire algebra.
- 314–328. For a target q and finite competitor list build one operator across all V by induction starting from identity and ignoring another occurrence of q.
- 329–337. Choose x distinguishing each new e from q. Multiply on the right by the normalized difference, killing e while retaining q and previous zeros. No prescription outside this list.
- 338–351. Principal representation acts by lifts. Push forward group-algebra coefficients through the chosen section, obtaining an additive map.
- 352–360. Linear induction identifies the resulting ambient action on principal vectors without requiring a multiplicative section.
- 361–373. The imported levelRep on fixed vectors realizes each residue lift, proving preservation in arbitrary representations.
- 374–384. Extend universal preservation to the full lifted group algebra by linear induction.
- 385–406. A common spherical representative commutes with each supported lift in the ambient action. Restrict and extend linearly to the chosen finite algebra.
- 407–421. Thus every Hecke family preserves the range of e₀, yielding a multiplicative action on good forms.
- 422–435. Conversely the finite group algebra preserves every eigenPart. Independence of all simultaneous parts follows by intersecting independent ordinary eigenspaces.
- 436–442. Intersecting each part with any subspace preserves independence, giving finitely many nonzero intersections in finite dimension.
- 443–458. Extend simultaneous good-place eigenvalues to all indices by choosing zero at the other places.
- 459–477. Finite-dimensional principal spaces admit imported joint eigenvector spanning via V.inner_formRep, star closure, sphericality and stability. This uses the type-kernel representation.
- 478–490. Map into ambient forms via the injective subtype. Each spanning vector belongs to some eigenPart by extension, hence the supremum equals top.

## New/Spanning/Multiplicities/EqualMultiplicities.lean | 1–412

- 1–26. Import both cuspidal steps and AdjointThetaLift. Compare good forms through common Hecke operators, including a separate application to Rallis sums.
- 27–51. Fix D and potentially different signatures, holding finite representation group, parameter family and level constant.
- 52–65. Unpack tuple membership and select a primitive polynomial from the first level-prime family. The coordinate can depend on the tuple.
- 66–79. For γ off level, average translates kγ over K/H inside the off group, where K is integral there and H = K ∩ γKγ⁻¹.
- 80–95. Closedness of the off group yields compact K, and openness of the conjugate gives finite index. The algebra action is the coset sum.
- 96–106. For K-fixed y, multiplying k on the right by h ∈ H inserts γ⁻¹hγ fixing y. Permutation of terms gives universal off invariance and spherical membership.
- 107–120. Obtain a common Hecke family and divide by the coset count. In the pairing with principal z every k disappears by unitarity and level invariance.
- 121–135. A Rallis representative avoids the twist modulus, hence is trivial at the chosen places by the imported inclusion. Apply the translate-pairing lemma.
- 136–145. Scale by the vacuum coefficient divided by matrix count. Linearity in the second variable gives one operator for this term across all spaces.
- 146–167. Under both gaps assume pointwise sums of scaled terms on two spaces, allowing different scalars. Seek a single p representing both limits with those scalars.
- 168–180. Take the range of simultaneous evaluation at V,V′, then its image under the pair of scaled matrix coefficient maps.
- 181–190. Endomorphism spaces are finite-dimensional here, so the image is too. Each paired term belongs to it via its common p.
- 191–205. Combine pointwise sums by Pi and product convergence. Closedness of the finite-dimensional image keeps the pair of limits inside. Extract one p for the pair without asserting algebra-valued convergence.
- 206–218. For spherical T on good forms use e, the action of e₀. Central projection data supplies idempotence.
- 219–226. Te maps into good forms and agrees there with T. Replace the restricted trace by the full trace of Te and expand e₀ as a finite tuple sum.
- 227–244. Fix one good family and both gap assumptions. The aim is equality of the two principal traces with that tuple projection inserted.
- 245–255. Choose a common spherical representative a for T and a primitive coordinate x. Multiply the pushed a by the lifted tuple element. Both preserve principal level universally.
- 256–266. Verify this product realizes T e_c everywhere. Data bounds give rank and large gap. At x use label irreducibility for cusp cancellation, then CuspidalComparison with field parity and both gaps.
- 267–276. Sum the termwise comparisons. This works for each spherical Hecke family even when the cuspidal place varies among summands.
- 277–293. Apply trace equality to every power including zero using the monoid action. Characteristic polynomials agree by LineDeterminant, hence degree and signed constant term give equal determinants.
- 294–309. Imported summation for the Rallis operator gives sums of N times each term, where N clears the nonzero matrix-count denominator.
- 310–315. Use the paired-limit lemma and scale p by N. Equality of all matrix coefficients determines both endomorphisms.
- 316–330. Apply the common-family result with the same space twice to see Rallis preserves good forms and define its restriction.
- 331–345. For the two spaces choose one shared representative. Identify both restrictions with its good-form actions and invoke determinant equality.
- 346–361. If T acts as identity on q and zero on all other parts, then every part maps into q. Their span is the full principal space.
- 362–368. Restrict to good forms. The image lies in the intersection with q and the operator fixes this intersection. Projection trace and subtype equivalence give its dimension.
- 369–383. For arbitrary q form the finite union of both principal spectra by independence and finite dimension. Interpolate one Hecke family on this union and q.
- 384–395. Outside the union the parts vanish. Hence the projection test works on both spaces, and equality of its traces gives equality of the natural multiplicities after removing casts.
- 396–403. Transfer absence by zero dimension. FitTwistsExist 343–346 uses this contrapositively to transfer occurrence from Wⱼ to Wₘ.
- 404–412. Apply the identity test alone to Y₀ and Wⱼ to match total dimensions. NormOfChain 130 uses this and the separate Rallis determinant equality.
