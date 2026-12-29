## Lib/General/LinearAlgebra/IdempotentRadical.lean | 1–186

- 1–16. MatrixPolynomials supplies evaluation identities. Seek conjugacy by the same radical under a polynomial projection hypothesis over a commutative ring.
- 17–33. The two equations εZ=Z and Zε=0 define a submodule by distributivity and scalar compatibility.
- 34–44. Idempotence puts εY(1−ε) in the submodule. Any upper block annihilates every matrix whose image ε fixes, including other upper blocks.
- 45–61. If εgε=gε then g preserves these blocks on either side. Right stability uses annihilation of gε.
- 62–79. Pairwise zero products turn addition of parameters into multiplication of 1+εY(1−ε). Passing from a group to units gives radicalHom in GL.
- 80–99. For an upper block Z the image is 1+Z. Each radical element fixes ε’s image pointwise, and ring continuity gives continuity into GL.
- 100–119. If x−g is upper and g preserves the image, x and g agree on image and quotient. Polynomial semiconjugacy through ε and 1−ε retains both equations.
- 120–128. If e=p(g) satisfies εe=e and eε=ε then e fixes gε by commutation. Therefore ε fixes gε as required.
- 129–147. Put Z=x−g and D=p(x)−e. Both are upper, so Ze=ZD=0 and eZ=Z. Subtract polynomial commutations to get gD−Dx=Z.
- 148–166. For two radical factors 1+A and 1+B the perturbation of g is Ag+gB since AgB vanishes. Both terms are upper.
- 167–186. For x obtained by those two translations, the radical element with parameter D equals 1+D and intertwines x with g. Passing to units gives the claimed conjugacy.

## Lib/Adelic/AutomorphicForms/HeckeEigenforms.lean | 1–507

- 1–45. Import SchurNorm. Separate general finite-type class calculations from definite hermitian forms with weight representation and the split Hecke family.
- 46–70. Left Γ-equivariance and right K-character combine to give φ(eγ g k)=χ(k)ρ(γ)φ(g).
- 71–103. Every point factors through a double coset representative. Evaluation there is linear and injective, with no freeness assumption needed.
- 104–125. For an open K and χ trivial near one, a right eigenfunction has open stabilizer by transporting the fixing neighborhood from K to G.
- 126–147. Under finite type and injective e, imported transporter existence selects the finite set of γ with x⁻¹eγy∈K.
- 148–172. Transporter size is the class stabilizer order when classes agree and zero otherwise. Sum χ(x⁻¹eγy)ρ(γ⁻¹)v over it to define the linear delta function.
- 173–189. Right translation keeps the transporter unchanged. Multiplicativity of χ contributes precisely the level eigenvalue.
- 190–211. For left translation by eγ reindex δ by δγ. Equivariance, eigenbehavior and smoothness let the function land in the stated level space.
- 212–238. Evaluate a sum of delta forms on representatives at a free level. Other classes have empty transporters and the matching one has only identity.
- 239–253. Thus evaluation becomes a linear equivalence. Evaluation of the sum gives one inverse law and injectivity supplies the other.
- 254–271. The forward map reads representative values and its inverse sums the corresponding single-class forms.
- 272–291. An invariant family of additive functionals sends each transporter term to the same Lₓ(v), using γ⁻¹. The resulting value scales by transporter cardinality.
- 292–306. In the class sum only one class survives and inverse stabilizer order cancels this cardinality. Finite dimension already follows by injective evaluation for finite-dimensional W.
- 307–330. With trivial stabilizers the equivalence yields class count times dim W. Specialize next to definite sign one and weight κ.
- 331–354. Use smoothPairing of the invariant Gram form. For a nonzero form it is pointwise nonnegative and somewhere positive, giving a positive class sum and hence positive normalized integral.
- 355–375. For arbitrary open K and character restrict to K intersected with standard level. This smaller group has finite type and its larger eigenspace is finite dimensional.
- 376–402. Seek finite S controlling a given open subgroup while omitting conjugate pairs whose supported maximal compact already lies inside.
- 403–416. Cover the compact difference of standard level and H by open nonidentity-component conditions. Choose a minimal finite set whose vanishing forces membership.
- 417–429. Factor off any allowed conjugate pair as an integral supported element. The remaining part is trivial on S, so both places could be dropped. Minimality forces them absent.
- 430–443. Outside the conjugate closure of S, supported integral points are trivial on S. Thus an open subgroup contains the local maximal compact almost everywhere.
- 444–459. Inclusion of forms into functions intertwines split Hecke operators. Recover the polynomial from the local eigenvalues with alternating signs and powers q^(j(j−1)/2), assuming spherical invariance.
- 460–470. Pull an open subgroup back along the continuous homomorphism deleting a split pair of components.
- 471–493. On a finite-dimensional stable space fixed by integral points trivial on S, the allowed split places are conjugation closed. Apply the imported unitary joint eigenvector spanning theorem.
- 494–507. The zero vector contributes nothing. Nonzero joint eigenvectors inherit level invariance and satisfy the polynomial criterion everywhere required, proving the span inclusion.

## Lib/LocalGL/Green/LabelCharacters.lean | 1–663

- 1–46. GaloisCovers and CosetDescent provide background. For monic squarefree labels of matching degree with nonzero constant, combine Green functions by Hall multiplication using a faithful character on the algebraic closure.
- 47–76. A nonzero coordinate of v recovers u from uvᵀ. On the one-dimensional field space, g(1) is minus the constant characteristic coefficient.
- 77–97. For the linear label named by χ rewrite Green’s factor as minus the rank-one cuspidal part. Both sides vanish outside rank one.
- 98–112. Two factors vanishing at rank zero have product zero in rank one. This identifies greenCuspidal there with negative Brauer lift, whose single root term gives χ of the determinant.
- 113–127. A Frobenius-fixed root in the algebraic closure has minimal degree dividing one, hence belongs to k. Descend splitting by the injective inclusion.
- 128–147. Induct on split label factors. Each monic irreducible factor is linear and the negative constant names a character since it is nonzero. Append its character to the factor list.
- 148–172. Apply this when all roots are fixed. Hall multiplication adds ranks by the dimension formula for invariant subspace and quotient, yielding rank support of labelChar.
- 173–190. For a missing irreducible label P use imported Green cuspidality and positive degree to make skew by τ_P a derivation.
- 191–202. This derivation kills one and each distinct factor by the imported Green inner products. It therefore kills the whole label missing P.
- 203–221. If c(1)≠0, move each factor to the opposite side of the pairing as skew. It kills constOne, so pairing against A induced with constOne reduces to pairing against A.
- 222–244. Compare equal-degree labels by induction with the same adjunction. At degree zero monicity forces both polynomials to equal one.
- 245–251. For a first factor P missing in the other label the skew vanishes, agreeing with the inequality of labels.
- 252–263. If P divides the second label, its cofactor retains label conditions and cannot contain P by squarefreeness. The matching Green factor has norm one.
- 264–272. Leibniz now leaves only the cofactor after skew. Apply induction and cancel nonzero P to get orthonormality.
- 273–291. Construct an integral virtual lift along the trivial extension from imported Brauer lifts, rank truncation and multiplicative closure.
- 292–301. Norm one, nonnegative real degree from imported bounds and integral pairings of a virtual character supply the irreducible character criterion, including the scalar class action identity.
- 302–320. At other dimensions rank support gives the zero character. Genuineness at all ranks then gives a natural-number lift to itself along k/k.
- 321–335. The rank-one determinant skew vanishes when the named unit is not a root, by absence of its linear factor.
- 336–364. The projector coefficient uses degree divided by group order times conjugate character. Invalid polynomials give zero and settle those products.
- 365–384. For valid labels the irreducible convolution identity at x⁻¹ and orthonormality evaluate the product coefficient. Character inversion converts conjugation, leaving diagonal idempotence and zero cross-products.
- 385–409. Coefficients are class invariant so the projector commutes with the determinant-weighted hyperplane sum. Reduce its annihilation statement to a valid label missing the character name.
- 410–425. Invertible 1+uℓᵀ form a finite cancellative submonoid, hence a group. A complement to the kernel of ℓ gives scalar and quotient coordinates.
- 426–437. Express u via two linear maps from k. The scalar block determines the determinant and the other supplies the off-diagonal map, giving the block similarity class.
- 438–451. Parametrize the group bijectively by an invertible scalar block and any corner. Injectivity uses ℓ≠0, surjectivity takes the determinant. Introduce the inverse determinant character representation.
- 452–463. Evaluate the vanishing rank-one skew at the identity on the quotient. Its expansion averages the conjugate scalar character against the triangular block average.
- 464–482. Transport that average through the parametrization. Character orthogonality then annihilates all translates, hence every coefficient of the hyperplane sum times the projector.
- 483–498. Tensor the label idempotents over the finite family. The tensor result transfers centrality and idempotence.
- 499–520. Different tuples differ in a factor where the product vanishes. Orthogonality and class invariance give a central idempotent for any finite sum of distinct tuples.
- 521–548. Scaling roots by a unit gives a multiplicative equivalence with inverse scaling by the inverse unit.
- 549–559. Monicity, degree and the nonzero constant persist. Pulling divisibility through the equivalence preserves squarefreeness.
- 560–575. Put r=3^(e+1) and q^(3^e)=9s+1 from q≡1 mod 9. A primitive root ξ of order qʳ−1 is fixed by the rth q-power iterate.
- 576–589. Factor qʳ−1=9s b with b=81s²+27s+3. The order of ξ^(9s) is b>3, divisible by three only once and thus dividing no prime power.
- 590–600. Taking a prime-power exponent therefore cannot shorten the period to 3^e. The period is r, yielding r distinct iterates.
- 601–624. Extend χ by θ and express its determinant value as θ on the product of eigenvalues. This weight factors across stable subspace and quotient by characteristic polynomial multiplication.
- 625–638. For irreducible P use any root y and the scaled root ay to compute both Green factors. Both vanish outside the degree of P.
- 639–649. At the correct rank the imported Green identity reduces comparison to a Frobenius orbit of z. At zero both sides vanish. Otherwise the orbit product is the norm and character compatibility gives the required factor.
- 650–663. Induct over the label factors, starting at dimension zero. Distribute the determinant weight across each Hall summand to identify twisting with scaling roots by the character name.

## Lib/Adelic/TraceFormula/TestFunction.lean | 1–251

- 1–38. LocalFactors, IdempotentRadical and HeckeGL support the split embeddings and radical tests. Test functions are Schwartz–Bruhat on the full group.
- 39–58. The change x↦a⁻¹xb has a continuous inverse. Restriction of pullback gives the product-group representation, with associativity checking composition.
- 59–81. Compact open K is clopen, giving a locally constant compactly supported indicator. Apply the left group algebra action to it. A singleton of weight c gives c on bK.
- 82–103. Left multiplication by a weighted singleton scales and translates the test. With weak local compactness, local constancy of the curried function gives a common open stabilizer near identity.
- 104–124. The coordinate diagonal projector is idempotent, and applying ring maps entrywise preserves the corresponding radical parametrization.
- 125–140. IsCuspidalAt asks for zero sums over all residue matrices for every proper nonempty coordinate set, residue translate t, choice of lifts of U(Z)t and adelic left factor g.
- 141–159. Lift residue matrix entries to local integers. Naturality through inclusion and reduction produces actual integral local radical elements reducing to the required parameters.
- 160–178. For fixed proper coordinates choose this nonempty finite family once for all integral k, using the whole residue matrix type as index.
- 179–190. Multiply chosen lifts on the right by k. Reductions are U(Z)k̄, so pointwise cuspidality gives vanishing of the sum of right translates.
- 191–208. Linear induction on b transports cuspidality from a⋆1_K to (ba)⋆1_K. In the singleton case absorb the inverse into g.
- 209–226. HasSimpleZero includes integral entries. A monic integral polynomial equal to Qʲ over the fraction field descends over an integrally closed domain because Q is integral up to leading coefficient whose jth power is one.
- 227–251. A proposed local characteristic polynomial power thus descends and reduces. Its zero multiplicity would be divisible by j, contradicting simplicity if j>1. This excludes perfect powers only.

## Lib/Adelic/TraceFormula/CuspidalType.lean | 1–271

- 1–32. Combine TestFunction with LabelCharacters to pass from Green’s block cancellation to cuspidality of a lifted tuple.
- 33–59. Extract the block from the complement to T as an additive map. Extend a given block by zeros for surjectivity.
- 60–83. Coordinate inspection gives the radical as identity plus that block. Order the complement first so the displayed block is lower left, then intertwine via splitting coordinate functions.
- 84–111. Surjectivity preserves finite means. Monic irreducible c gives greenTau. Proper nonempty T gives two positive dimensions, so imported Green cuspidality kills the block average.
- 112–136. A full label supplies a genuine character. Pair its radical pullback with the trivial character to express the preceding vanishing as a representation hypothesis.
- 137–143. Apply the character vanishing theorem at zy in the trivial representation and evaluate on one to turn that statement into the translated sum.
- 144–157. Conjugation rotates y to the right of U(Z)z. Pull the degree/group order and complex conjugation outside the sum to annihilate the coefficients.
- 158–187. Inside standard level, levelOf w ⊥ means trivial family reduction. For conjugate-apart places the section followed by convolution returns the coefficient at reduction, proved on singletons then extended linearly.
- 188–207. Outside standard level every lifted singleton coset misses the point since section and kernel are both inside. Hence the test vanishes there.
- 208–232. At a tuple translated in coordinate x split the coefficient product into the varying label and a constant complement. Only x needs an irreducible label for cancellation.
- 233–252. Remove an arbitrary left group algebra multiplier by cuspidal stability. Insert arbitrary allowed radical-coset lifts at the split place x inside standard level.
- 253–271. A base point in standard level gives the coefficient sum because reduction changes just x. Outside, right multiplication by integral lifts leaves every term outside, giving zero individually.

## Lib/Adelic/TraceFormula/LevelAlgebra.lean | 1–105

- 1–36. With Hecke.Basic, linear induction proves pushing a group algebra element forward acts by restricting the representation along the homomorphism.
- 37–45. Commutation with each group element extends to their complex linear combinations.
- 46–60. Level-preservers for a fixed representation form a subalgebra by composition and closure of fixed vectors under sums and scalars.
- 61–81. Restrict action to fixed vectors and verify the algebra map identities after inclusion. The resulting operator agrees pointwise with ambient action.
- 82–105. Intersect over all complex representations on carriers in Type for universal preservation. Membership can thus be specialized separately for each such representation.

## Lib/Adelic/TraceFormula/LineCount.lean | 1–327

- 1–28. BesselGroups supplies parabolics. Line and complementary hyperplane use opposite two-block orders on propositions.
- 29–51. Strict order is false below true. Level j≠i forces column i to vanish off its diagonal, hence fixes the coordinate line as a subspace.
- 52–68. Level j=i instead forces the dual row condition. Vectors supported on i are multiples of eᵢ with scalar their i-coordinate.
- 69–81. Read column i of g⁻¹h as g⁻¹ acting on the column of h. Left cosets agree iff the two columns are proportional.
- 82–94. Right cosets for the other parabolic use row i of hg⁻¹. Right multiplication back by g gives proportional rows.
- 95–110. A sparse row or column of an invertible matrix must have nonzero diagonal. Cramer and transpose give determinant zⱼ for a single identity column or row replacement.
- 111–128. Complete nonzero z by replacing a column at a nonzero coordinate and swapping. A surjective finite additive homomorphism has equal fibers whose sizes sum to the source size.
- 129–155. Evaluation at eᵢ gives qⁿ/q forms normalized there. For zⱼ≠0 with j≠i, set ξᵢ=a and ξⱼ=(b−azᵢ)/zⱼ to realize any two values, giving qⁿ/q² forms for (1,1).
- 156–179. The line has q scalar multiples. Exchange the normalized double sum into weights N(z). No multiple except eᵢ itself can give the second value one.
- 180–200. Split the nonzero vector sum into (q−1)y and the sum off the line by adding f(0) on both sides. Constancy is needed only on the nonzero line.
- 201–218. For d=q^(n−2) use integer exponents, valid even at n=1. Clearing q² gives qⁿ.
- 219–228. Among vectors on the line only eᵢ contributes. Cancel q in its fiber identity to get weight dq.
- 229–247. Off the line cancel q² to get d. Since qy=y+(q−1)y the pair sum equals d times y plus d times the entire nonzero vector sum.
- 248–270. KeepsLine allows a zero pivot but requires the complementary block invertible. With a right factor of this shape, the pivot of the product multiplies.
- 271–287. Products retain the shape. The missing summand through i in the complementary block vanishes by the first factor’s sparse column, so the block determinants multiply.
- 288–307. Split a sparse-column determinant over any commutative ring using the singleton corner. In the invertible parabolic case this forces the other block invertible.
- 308–327. Apply the same factorization to XI−M when the pivot is zero. The complementary polynomial has nonzero constant by its determinant, so exactly one X divides the characteristic polynomial.

## Lib/Adelic/TraceFormula/LineDeterminant.lean | 1–367

- 1–38. Import Base. Operators commuting with A preserve its maximal generalized eigenspaces and restriction respects powers.
- 39–65. On the μ-block the nilpotent part of A contributes zero trace against a commuting T. Iterating gives tr(AˡT)=μˡtr(T) there.
- 66–89. The internal direct sum of generalized eigenspaces splits the trace. Enlarge to any finite spectral cover by adding zero spaces.
- 90–101. Compare all power moments by linear independence of distinct multiplicative characters of the additive naturals, including evaluation at exponent zero.
- 102–114. Each operator has only finitely many nonzero generalized eigenspaces by independence. Take both supports and insert the desired point even if absent.
- 115–127. On this common set the power sequence uniquely identifies each restricted trace for the two commuting pairs.
- 128–146. For positive powers only, absorb one A into T and cancel μ when nonzero. Choosing T=1 reads a block’s dimension.
- 147–165. Block dimensions are root multiplicities. Splitting and monicity give characteristic polynomial equality from all traces of powers including zero.
- 166–182. A nonzero determinant excludes a zero root. Thus positive moments suffice for invertibles, even before dimensions are known equal.
- 183–200. For idempotent e the map 1+ce is scalar 1+c on its image subspace range(e) and induces identity modulo that subspace. Multiply determinants.
- 201–225. LineRelation requires d,c positive, an idempotent, an adjoint pair with T⁺T⁻=d(1+ce), and A commuting with both. No normality of A is assumed.
- 226–247. Solve for e using both nonzero scalars. Consequently A commutes with e and subspaces stable under the pair are stable under e.
- 248–265. Restrict all relations to a common invariant subspace. The adjoint equation passes by the inherited inner product since both maps preserve it.
- 266–278. Specialize to any maximal generalized eigenspace of A. The two commutations supply the required stability.
- 279–300. In finite dimension adjoint determinants give |det T⁺|². Swap product order at determinant level, then obtain d^dim times (1+c)^rank(e), strictly positive.
- 301–316. Equal raising characteristic polynomials give dimension and signed constant coefficient, hence determinant. Cancel the same positive d-power and use injectivity of powers with base 1+c>1.
- 317–339. For each positive raising exponent, vary the positive A exponent to compare traces on a nonzero α-block. Restricted raising operators are invertible, giving equal characteristic polynomials and thus equal projected ranks.
- 340–367. Expand tr(Ae) over both spectra. At α=0 the prefactor kills any rank difference. Else multiply equal restricted idempotent ranks by α. This concludes trace equality without comparing zero-block dimensions.

## Lib/Adelic/TraceFormula/LineStabiliser.lean | 1–851

- 1–35. LineCount, TestFunction and HeckeData supply residue geometry, simple zeros and Hecke action. Goal is an operator identity on line invariants and a support property of positive powers.
- 36–61. Sum singletons at chosen representatives of JtJ/J via finsum. Under the finite coset hypothesis restrict this to the indicated finset.
- 62–84. Nonzero coefficients select points in the double coset, giving span membership. Mapping the finite sum to the representation realizes heckeCoset.
- 85–102. On J-fixed vectors g acts only through gJ. Multiplying on the right by J also preserves membership in JtJ.
- 103–124. For any finite family in JtJ check distinct cosets and coverage of jt for j∈J. Right invariance upgrades coverage to all supporting elements and justifies changing representatives.
- 125–141. Between two fixed vectors unitarity removes the left J factor and invariance removes the right. Summing multiplies the common matrix coefficient by the cardinality.
- 142–162. Define J and the opposite hyperplane stabilizer by pulling back parabolics under reduction inside integral GL. Put the uniformizer at coordinate i of t.
- 163–181. J contains the open reduction kernel. It is closed in compact integral GL and thus compact. Imported Hecke facts give bi-invariance and finite cosets.
- 182–208. Compute t and its inverse diagonally. Reduction respects products and inverses, and on integral GL agrees with entrywise residueOrZero.
- 209–225. For integral entries v≤1 turns zero residue into v<1. Injective inclusion identifies both stabilizers by the reduced parabolics.
- 226–243. Membership in J requires integral GL and strict smallness off the pivot in column i. Hyperplane membership uses row i.
- 244–264. Left J cosets compare reduced columns while right hyperplane cosets compare rows. Multiplication by the uniformizer takes exactly integral elements into the maximal ideal.
- 265–284. Split entries into pivot, remaining row, remaining column and complement. Conjugating by t⁻¹ on the left and t on the right separately rescales row and column.
- 285–306. Row integrality after conjugation requires initial strict smallness. Column strict smallness requires initial integrality. Pivot, complement and determinant stay unchanged. Thus t⁻¹Ht=J for hyperplane group H.
- 307–321. Choose a lift by partial inversion. The reduction theorem requires nonzero determinant and uses imported surjectivity.
- 322–349. For ξᵢ=zᵢ=1 take the inverse of a lifted row update times t and t⁻¹ times a lifted column update. The replacement determinants are one, validating the lifts.
- 350–371. The row lift belongs to J, placing its representative in JtJ. The column lift belongs to H, so conjugation puts the second representative in Jt⁻¹J.
- 372–390. Proportional normalized vectors coincide. Compare a raising representative with k⁻¹t by conjugating to H and testing proportionality to the reduced row of k.
- 391–412. Compare the lower representative with t⁻¹k by cancelling t and testing the column. Package the raising double coset sum as lineHecke.
- 413–440. Define the inverse double coset sum, normalized mean over lifted residue GL, their operators and the translate y[z] from a chosen column lift.
- 441–467. Finite coset formulas identify the group algebra actions. Both Hecke operators preserve J invariants.
- 468–494. Every nonzero z is realized by completion and lifting. Proportional reduced columns give the same translate on invariants, hence y[z]=y on the nonzero distinguished line.
- 495–512. Applying integral k sends y[z] to y[k̄z]. The new column stays nonzero by invertibility, and one may choose the product lift.
- 513–530. Use the finite permutation z↦k̄z to transport sums avoiding zero. Different lifts of the same residue matrix give the same action on J invariants.
- 531–557. Expand the normalized mean. It fixes integral GL invariants. Left permutation of residue group elements shows its image on J invariants is fixed by integral GL.
- 558–573. Right permutation similarly shows that averaging any integral translate of a J-fixed y gives the same mean as averaging y.
- 574–600. Raising representatives are distinct by normalized row proportionality. Cover jt by normalizing the row of j⁻¹ at its nonzero pivot and apply the general sum formula.
- 601–632. Lowering representatives are distinct by normalized columns. Write jt⁻¹=t⁻¹k with k∈H and normalize column i of k̄ using its nonzero diagonal.
- 633–653. Applying t to the lower sum cancels its inverse and leaves the translates indexed by zᵢ=1.
- 654–664. The lifted row ξ sends the slice ξz=1 to zᵢ=1. Its inverse in the raising representative therefore turns the lower sum into the ξ slice.
- 665–682. Integral GL permutes nonzero residue vectors, making the total sum of translates fixed.
- 683–692. Average this sum and use the common mean of each translate. The scalar qⁿ−1 counts vectors, with q−1 per projective line.
- 693–717. Lowering preserves J invariants so the raising sum applies. Insert the slices, invoke LineCount with y constant on its own line, and get T⁺T⁻y=q^(n−2)(y+(qⁿ−1)e y).
- 718–745. In a unitary representation the two sums have identical index counts. The coefficients for t and t⁻¹ correspond by unitarity, giving adjointness on J invariants.
- 746–764. KeepsLineMod requires integral entries and the reduced triangular shape with invertible complement. Integrality allows reduction of products, preserving both conditions.
- 765–782. Reduced pivots multiply for such matrices. Every J element has this shape by reduction to the line parabolic.
- 783–801. The uniformizer diagonal t has integral entries and identity complementary block after reduction.
- 802–820. Sandwiching t between J elements preserves the shape and forces the reduced pivot zero. Record monotonicity of support spans.
- 821–842. The set of such matrices stays closed under right multiplication by any KeepsLineMod element. Induct from exponent one using multiplication of spans.
- 843–851. Every right J translate still has zero pivot, so LineCount gives simple zero for the entire required support. Exponent zero lacks this argument.

## Lib/Adelic/TraceFormula/OffPlace.lean | 1–150

- 1–40. TestFunction, HeckeData and SplitHecke provide split placement, supports and test convolution. Goal is to deepen a level without disrupting a distant radical sum.
- 41–57. Divide by the embedded component at v, removing its conjugate too. The supported factor commutes with the remainder, proving multiplicativity. The v-component is now one.
- 58–76. Assume K contains the supported maximal compact, both levels are compact open and a lies in the span of points integral invertible at v. Compare the offPlace test at the deeper level with a cutoff.
- 77–90. On generators the removed component is in K. The new coset condition is precisely old membership plus gᵥ∈J. Extend by span induction.
- 91–116. If w is away from v and its conjugate, translations at w leave gᵥ fixed. The cutoff either retains the whole zero radical sum or deletes it.
- 117–131. For a local factor supported in S times any stripped adelic element, nonvanishing of the deeper test forces gᵥ∈SJ. Only inclusion is claimed.
- 132–150. Contrapose and reduce both factors to singletons. Outside SJ every possible x∈S violates x⁻¹gᵥ∈J, forcing each coset indicator to vanish.

## Lib/Adelic/TraceFormula/LevelCut.lean | 1–385

- 1–30. Combine LevelAlgebra, LineDeterminant, LineStabiliser and OffPlace. Work at the larger invariant space of a smaller subgroup and recover the original trace via an averaging projection.
- 31–52. Intersect K with the preimage of J at w. For J the line stabilizer, openness follows by continuity and containment in standard level follows from K.
- 53–65. Disjoint support gives commutation of offPlace with split placement. Maximality there places every integral local GL element in K.
- 66–92. Precompose ρ to define off and local representations. Factor each group action through them and extend commutation in either variable to the other group algebra.
- 93–109. For input spherical at w, integral local components act trivially. Extend agreement of stripped and original actions from these generators to their span.
- 110–123. Smaller level group yields an inclusion of old vectors into cut vectors. For K maximal locally and J inside integral GL, test the latter by two independent invariances.
- 124–134. Both the stripped K factors and embedded J elements lie in the cut. Conversely factorization recovers every action by a cut element.
- 135–143. Specialize J to integral GL. Standard level containment makes the cut redundant, giving the analogous description of the old space.
- 144–156. Map off-level preservers along offPlace to act at the cut. Commutation with the local group retains local invariance.
- 157–169. Map local J-preservers along the split embedding. The other commutation retains off-level invariance.
- 170–184. After forgetting the subtypes each restricted action is its original algebra action by functoriality of mapDomain.
- 185–208. The restricted actions commute. Write the ambient element for the product in reversed factor order, local on the left and stripped on the right.
- 209–222. Raise and lower are cut operators by local preservation of line invariants, with no extra normalization.
- 223–233. The local spherical mean takes cut vectors into K invariants. It preserves off invariance by commutation while restoring full local invariance.
- 234–254. Forgetting level subtypes identifies raising and lowering with local operators and inclusion after mean with spherical averaging.
- 255–262. Averaging after inclusion is identity on the old space since K invariants already have full local invariance.
- 263–284. The inclusion proves finite dimension of the old space from the cut and intertwines T with off action A. Cyclically pass inclusion across the trace to obtain tr(A inclusion mean)=tr(T).
- 285–299. Algebra map power laws realize Aˡ(T⁺)ᵐ as the embedded local power times the stripped adelic power.
- 300–321. Assume ρ unitary. Apply the local fixed vector statements to each cut vector using split invariance. The constants depend only on q and cardinality n.
- 322–337. q>1 and a coordinate i give positivity. The retraction gives idempotence. Local unitarity and the counting relation plus off commutation supply all remaining LineRelation fields.
- 338–354. Compare two unitary representations with finite cut spaces. Assume one universal K-preserver a lies in the span integral at w.
- 355–366. The mixed trace hypothesis quantifies all positive exponent pairs and realizations at the cut. T and T′ realize the original a at K.
- 367–375. Universal membership applies to both stripped representations. Local integrality makes the original actions agree there on old vectors, converting both traces to averaged cut traces.
- 376–385. Apply LineRelation.trace_mul_mean_eq and realize each required mixed power in the ambient group algebra to invoke the hypothesis.

## Lib/Adelic/TraceFormula/CuspidalComparison.lean | 1–114

- 1–25. HeckeEigenforms and LevelCut adapt the earlier TraceComparison by adding an auxiliary place to the test.
- 26–36. Each supporting point is in integral GL almost everywhere. Finite support lets a single cofinite set work for the whole algebra element.
- 37–56. Under the root-of-unity assumption use imported frequency of prime q and splitting. Intersect with cofinite local maximality, integrality and avoidance of w and its conjugate.
- 57–69. Retain even infinite-place count, rank N≥2, both sign gaps ≥500N³+10N⁵ and split cuspidality. Require universal level preservation to run the cut.
- 70–84. The same a must induce T and T′ on the respective level spaces. The conclusion is equality of their complex traces.
- 85–96. Choose one auxiliary v and one coordinate. Both cut spaces are finite by the cusp kernel gap. Unitary form actions permit reduction to mixed traces for all positive powers.
- 97–101. Invoke TraceComparison 657–708 with v as second place. Reserve the rightmost a from a^(j+1). Its stripped test stays cuspidal at w, and arbitrary left multiplication preserves this.
- 102–114. Support at v lies in xJ where x is from the positive raising power and J stabilizes the line. Every xk is integral with simple zero, fulfilling the other local condition.

## New/Spanning/Multiplicities/HeckeEigensystems.lean | 1–490

- 1–50. LevelAlgebra and Rows supply universal preservation and the principal and good spaces. Trivial level character means pointwise fixation.
- 51–63. Operators supported on S and its conjugates commute with the group algebra action from elements trivial on S, by restriction and linearity.
- 64–82. For J inside standard level containing its intersection with the trivial-on-S group, factor k∈J into supported u and off v. Both lie in J.
- 83–94. Universal preservation in the off group gives fixation of Ty by v. Commutation moves u through T to act on y. Thus pushing forward preserves J invariants universally.
- 95–117. IsSplitOffLevel means split and outside the conjugate closure of the chosen places. This condition is stable under conjugation.
- 118–140. The split embedding for an allowed w lands in the subgroup trivial at chosen places. Its supported maximal compact fixes principal forms.
- 141–160. Imported level stability for spherical vectors permits restriction of every local split Hecke operator to the principal forms.
- 161–179. Define sphericalAlgebra as the preimage of the universal principal-level algebra. Preserving standard invariants universally in the off group suffices by the factorization argument.
- 180–198. A Hecke family has one spherical witness acting on every space and sign. Products, sums and scalars inherit witnesses by group algebra operations.
- 199–210. The membership equivalence exposes the quantifier order. Choose the witness before varying V and its vectors.
- 211–229. Conversely any spherical witness gives a family by restriction since universal preservation specializes to each form representation.
- 230–246. Evaluate the local Hecke operator on the identity of the off group algebra in the left regular representation. The resulting coset sum acts as that operator in every representation.
- 247–268. Principal invariance implies spherical invariance at this place in every representation, giving universal preservation and membership of the split family in heckeAlgebra.
- 269–283. Define heckeOperator(w,i) by the split operator when allowed, zero elsewhere. On allowed inputs inclusion recovers the ambient action.
- 284–304. eigenPart intersects the scalar eigenspaces over all pairs. At allowed places an eigenvector has the Hecke polynomial evaluation with its eigenvalues substituted.
- 305–312. On a d-eigenvector the family a(T Tₓ−bT) acts by a(d(x)−b) times T. Applying Tₓ first requires no independent claim of commutativity.
- 313–336. Induct over a finite list F. For e≠q choose x separating them and append the normalized factor (Tₓ−e(x))/(q(x)−e(x)). This fixes q and kills e while preserving earlier zeros, simultaneously on every V.
- 337–359. Lift each finite group basis element by a chosen section. Linearity realizes the finite algebra action after inclusion, without needing the section to multiply.
- 360–383. The level representation ensures every lifted element preserves principal-level invariants. Extend by linearity in all representations for universal membership.
- 384–405. The finite lifts are supported over chosen places and the spherical witness is trivial there. Commute their actions in ambient forms and then in principal forms.
- 406–420. Commutation with e₀ preserves its image, giving heckeOnGood as a multiplicative map acting by restriction.
- 421–441. Commutation also retains joint eigenparts under the finite algebra. Independence follows by intersecting the independent eigenspaces for each coordinate. Finite dimension forces finite occurrence even after intersection with any subspace.
- 442–457. Choose scalars for every allowed Hecke pair and zero elsewhere to place any simultaneous eigenvector in an eigenPart.
- 458–476. On finite-dimensional principal forms use the imported unitary spectral spanning result. Verify unitarity, closure of allowed places under conjugation, spherical invariance and Hecke stability.
- 477–490. Push the join along the injective inclusion of principal forms. Every spanning vector in its ambient image belongs to some eigenPart, proving the join is top.

## New/Spanning/Multiplicities/EqualMultiplicities.lean | 1–412

- 1–42. Combine CuspidalComparison and CuspidalType with AdjointThetaLift. Compare all off-level Hecke families on good forms of two spaces satisfying both gaps, and apply this to Rallis operators and joint multiplicities.
- 43–64. Unpack good tuple membership at the first of the two primes to obtain a primitive polynomial in at least one coordinate.
- 65–78. For a translate γ trivial at chosen places take K the off integral subgroup and H=K∩γKγ⁻¹. Aim to match its matrix coefficients on principal vectors simultaneously.
- 79–94. The off group is closed by component equalities. Compactness of K and openness of the conjugate give finite K/H. Sum the translations kγ over representatives.
- 95–105. On K-fixed vectors kγ acts through kH since γ⁻¹Hγ lies in K. Left multiplication permutes cosets, proving universal preservation there and hence spherical membership.
- 106–119. Every term has the same coefficient against a principal test vector fixed by K, by unitarity. Divide the family by the nonzero coset count.
- 120–142. A Rallis representative is off level by the modulus support. Multiply the common family by the vacuum coefficient divided by the finite matrix count to represent the normalized term.
- 143–167. Assume both gaps and pointwise sums of scalar multiples of the terms. Seek one family giving both resulting coefficient functions with their respective scalars.
- 168–184. Evaluate families into a pair of endomorphism spaces, then map to scaled matrix coefficient functions. Both principal spaces are finite-dimensional, hence the paired image is finite-dimensional.
- 185–204. Every pair of terms belongs to this image. Product and pointwise summation give convergence of finite sums. Closedness yields one common witness for these two spaces, with no claim of convergence inside the Hecke algebra.
- 205–225. The principal action of e₀ is idempotent with good image. Te₀ lands there and restricts to T there, so the trace on good forms is the sum of the principal traces of Te_c.
- 226–244. Fix a good tuple and the same Hecke family on both spaces. Aim at a trace identity for that tuple by cuspidality at one primitive coordinate.
- 245–258. Multiply the common off-level witness by the lifted tuple idempotent. Both preserve principal invariants universally, and their product acts as Te_c in every space.
- 259–266. Data bounds give rank at least two and the comparison gap for both signs. The primitive coordinate gives an irreducible label and split cuspidality. Apply the one-place comparison using evenness.
- 267–284. Sum tuple trace identities for any T. Apply this also to every power including zero to recover the characteristic polynomial.
- 285–292. Degree and signed constant coefficient of the common polynomial give determinant equality.
- 293–314. Multiply the normalized terms by the nonzero matrix count N to recover the imported Rallis coefficient sums. Scale the paired witness by N and apply nondegeneracy of the inner product.
- 315–329. Taking the same space twice shows its Rallis operator preserves good forms. Restrict and identify the included action.
- 330–344. Use the witness for the pair V,V′ to realize both restricted operators as the same family. Determinants therefore agree, as used in NormOfChain 130.
- 345–360. An operator fixing q and annihilating other parts sends their entire join into the q-part. This is the additional test needed beyond a generic trace.
- 361–367. Spanning makes the join top. Restriction to good forms therefore projects onto good∩eigenPart(q). Identify the dimension via subtype equivalence and take the projection trace.
- 368–383. For arbitrary q take the union of the finite principal spectra on both sides. Interpolation provides one Hecke operator that separates q on this union.
- 384–394. Outside the union all relevant vectors vanish. Thus both restrictions are projections even for an absent q. Compare their traces and cast back to natural dimensions.
- 395–402. Zero dimension transfers absence. FitTwistsExist 343–346 uses the contrapositive for occurrence on W_m from a nonzero good eigenform on W_j.
- 403–412. The identity test alone gives targetDim on each W_j from Y₀. This feeds the exponent in NormOfChain 130, the height calculation in LiftVolumeHeight 737, nonvanishing in GluingMaps 1087 and the bound in SpanningTheorem 104.
