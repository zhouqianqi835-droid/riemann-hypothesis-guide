## Lib/SiegelWeil/SingularForms/UnimodularCoefficients.lean | 1–864

- 1–23. For an invertible Fourier index T, automorphy, a supported level and shear invariance reduce vanishing to unimodular normalized indices on S and its conjugate.
- 24–43. Fix dual lines of A, the complementary frame of B, their shifts and opposite partial means. The finite character uses the self-dual scaling jαᾱ.
- 44–72. The proof minimizes an inverse determinant denominator. Start separately with compactness of the maximal compact subgroup and Haar measure on the line centre.
- 73–100. Two Hermitian coordinates z+z* and jz+(jz)* recover z by dividing by two and using j* = −j. The resulting additive homeomorphism identifies a product with all matrices.
- 101–122. Conjugate both coordinates simultaneously. The full matrix measure scales by |det a|⁻², so equality on product squares and injectivity of squaring give |det a|⁻¹ on one copy.
- 123–151. Fix the compatible splittings. Define local integrality by cutting to S∪S̄ with its idempotent e, and restrict group elements by replacing the other components with identity.
- 152–180. The self-adjoint idempotent makes the finite cut multiplicative and preserves star stability. The restricted matrix is eg+(1−e)1.
- 181–199. Normalize γᴴTγ by δ⁻¹ with δ = jκκ̄. Its finite scaling uses α and the inverse scalar is anti-self-adjoint.
- 200–223. Cutting radical or central elements amounts to cutting all their parameters. The quadratic contribution uses e²=e.
- 224–245. At eδx the global character equals the finite self-dual character at the cut of x. State the right central translation formula under local agreement with a frame action c.
- 246–261. Commute the restricted centre across X by conjugating M to cMcᴴ. Cycle the trace to express the multiplier through the normalized bracket and apply left equivariance.
- 262–281. If a=ub with u integral then the clearing subgroup for b lies inside that for a. A separating integral y gives strict inclusion, hence smaller denominator for a by finite index.
- 282–299. Define dualIndex as the denominator of the cut inverse determinant. For integral C and r with rᴴCr invertible, a nonintegral reciprocal of det r forces strict increase.
- 300–321. Factor the inverse determinants with multiplier det(rᴴr). The witness det(rᴴC) clears the first to det rᴴ and leaves the second equal to (det r)⁻¹.
- 322–348. Agreement requires equal restrictions and fixing D's frame outside the cut. The restricted point qualifies, so supported finite elements fix the exterior frame.
- 349–379. Multiply agreements and transport by line shifts fixing D. Splitting the frame with e and 1−e gives the patched action eγ+(1−e)1.
- 380–398. Invertible T and γ give an invertible bracket. Contract against γ⁻¹bᴴt and x, cancel γ, and cycle to recover the trace after scaling by δ.
- 399–423. Supported level invariance passes through the coefficient integral. For adapted A,B and D's frame inside their composition, a nonzero coefficient forces bracket integrality.
- 424–443. Test an entry using a transposed single-entry matrix M with arbitrary integral finite value. Extract integral frame and coordinates from the second block to put the centre at standard level.
- 444–468. Cancel the nonzero coefficient and invoke self-duality for each entry. Conversely a finite integral element acting on an adapted frame has integral action in those coordinates.
- 469–491. Iwasawa with weights zero on the line and one on B kills the lower left block after integral right translation. Seek a simultaneous diagonal action up to the radical.
- 492–509. Remove the radical using the line action. The Levi acts on the complementary frame by γ and on the two lines by t and its inverse adjoint.
- 510–526. Compare lower blocks x,γ before an integral change with 0,γ′ afterward. A nonintegral γ⁻¹x should strictly decrease dualIndex given invertibility and integrality of the new bracket.
- 527–546. Read κ⁻¹ on the frame as integral a. Then x=γ′a₂₁ and γ=γ′a₂₂. An integral inverse determinant of a₂₂ would make γ⁻¹x integral by the adjugate formula.
- 547–574. A straight point agrees locally with a simultaneous block point, fixes D's exterior frame, and records γ and dual scalars satisfying t′ᴴt=1.
- 575–602. Swap the lines without changing γ. The second block gives D's action and hence the unit determinant of γ.
- 603–631. Nonzero shifted mean gives shifts in both directions with nonzero coefficient. Each shift preserves the frame action, yielding bracket integrality under the level and adaptation hypotheses.
- 632–649. Straightening assumes a nonempty shear set, invariance on the exterior stabilizer and a triangular action after κ. It preserves the lower right block and gives a nonzero shifted mean.
- 650–670. Right multiply by restricted κ and left multiply by the restricted inverse radical. Agreement supplies both stabilizer conditions for shear invariance, then level invariance recovers the starting value at shift zero.
- 671–691. At minimal dualIndex among nonzero straight shifted means, the positive support must satisfy integrality of γ⁻¹aᴴt when T is nonsingular.
- 692–707. Shift the block point to produce lower column −aᴴt. Triangularize and straighten again. Failure of integrality would give a smaller index at a nonzero mean.
- 708–734. Assume negative support satisfies the opposite bound. If Cx is integral for C the normalized bracket, the restricted adjoint of γxt′ᴴ is a period of the positive shifted mean.
- 735–747. Pair Cx against the integral normalized negative support vector. The scaled negative trace has trivial character by self-duality.
- 748–762. The positive shift therefore leaves the opposite function unchanged, including at zeros. Transfer that equality using nonsingular T and read it as translation of the positive function.
- 763–781. With both support bounds and a nonzero positive function, take x to be any column of C⁻¹ and form its candidate period.
- 782–798. Cx is a standard column. Subtract normalized support values at y and y plus the period. Duality of the scalars gives ex, proving inverse integrality entrywise.
- 799–817. The vanishing theorem assumes both shear invariances, adapted splittings, nonempty U, nonsingular T, automorphy and the supported integral level.
- 818–839. Require vanishing at each patched action with integral bracket admitting an integral left inverse. A contrary coefficient gives a nonzero shifted mean and then a straight point.
- 840–864. Minimize over positive means and transfer minimality by exchanging lines. Both support bounds give an integral inverse. A nonzero coefficient at the resulting primitive action contradicts the hypothesis.

## Lib/SiegelWeil/Tower/PrincipalIdeles.lean | 1–94

- 1–24. Principal ideles come from the diagonal field units. The second goal is an integrable logarithmic weight on a finite product of complex multiplicative groups.
- 25–46. Pull discreteness of the rational adelic lattice back by the injective continuous units projection and restrict to the principal subgroup. Unit coordinates never vanish.
- 47–66. The coordinatewise log modulus map L is measurable. Construct continuous polar coordinates from real logarithmic radii and circle phases.
- 67–86. Multiplication by positive radii induces all translations after L. Lift a compact set into its polar image with all phases to get finite pushforward mass.
- 87–94. The pushforward is a finite scalar multiple of Lebesgue measure. Finite products of integrable reciprocal quadratics pull back to the desired bound.

## Lib/SiegelWeil/Tower/LineTerms.lean | 1–365

- 1–21. Two rank-one translations followed by zero terms give models of the same plane. The goal is equivariance and equality after summing theta values.
- 22–43. Recall frame coordinates, zero terms as averages, slices as translated zero terms, and determinant twists in pairWeil.
- 44–69. In a line splitting D use V.x⁻¹q₁ and 2q₂ for radical parameters. The Levi homomorphism puts the inverse idele on the line.
- 70–95. For source A and target X the true model translates along their k lines then removes source and target. The false model uses l lines and reverses removal order.
- 96–117. Read the complement block of a Levi as g. Source line scalar u on the right and inverse target Levi with parameter c on the left multiply the k map by cu.
- 118–140. The l map scales by the conjugate reciprocal. Equivariance assumes u=1 or equal downstairs ranks, and uses the extra splitting twist upstairs.
- 141–164. Set x=cu. Apply imported zero term laws on either side. Target contributes inverse norm and character factors, source a positive norm power and inverse character.
- 165–181. Combine powers using the two rank increments and the disjunction on u. The denominator exponent of √|x| is source rank downstairs plus two only in the false branch. Commute translations across pairWeil.
- 182–203. Isolate a single hyperbolic plane over Hom(W,V) after removing the other isotropic directions. Write its embedding and both frames by Kronecker products of the original coordinates.
- 204–230. Check Gram relations and dimensions. Exchanging the two lines of this remaining plane makes its embedded translation frame the appropriate k or l tensor.
- 231–250. Compare staged zero terms via orthogonality of the first frames and equality of the complement embeddings in each model.
- 251–275. The scalar coordinate yields the original rank-one translation. Apply the theta slice sum after reindexing the unique coordinate by E. Both complete sums equal the same intermediate theta value.
- 276–303. Compose splittings in a block basis. Its inverse adjoint preserves the final scalar coordinate, giving one slice with zeros elsewhere.
- 304–331. Compute translation, averaging and complement column blocks at identity. Basis and dual act separately, with the Boolean exchanging just two tensor columns.
- 332–365. For adapted A,X exhibit an injective column selection from the tensor of X's frame and conjugated A frame with diagonal signs. This transfers orthonormality and finite integrality to both models.

## Lib/SiegelWeil/Tower/ConstantTerm.lean | 1–721

- 1–22. The kernel's constant term is a sum over isotropic vectors. Target boundedness permits integration. Orbit unfolding separately requires zero-vector vanishing and integrability.
- 23–47. Distinguish the source line A used for averaging from target X used to parameterize nonzero isotropic contributions. Recall theta terms and line models.
- 48–76. Use a product probability measure modulo rational matrices for the radical parameters. For isotropic x define the term by the noncentral average with trivial twists, zero otherwise.
- 77–93. The radical formula evaluates the slice in adelic coordinates times the global character of the central parameter paired with xᴴJx. The twists disappear.
- 94–110. Orthogonality on the rational matrix quotient realizes the isotropy indicator. Multiplying the two integrals gives the full radical integral for any characters.
- 111–135. Bound each summand by the theta functional norm times a slice norm, summable independently of radical coordinates. Dominated convergence integrates the kernel expansion after column reindexing.
- 136–157. At zero obtain theta of the zero slice. For nonzero ξ on X express theta of the true line term as a periodic quotient mean.
- 158–179. Change variables by the continuous surjection y ↦ ξyᴴ preserving rational points. Isotropy and the tensor formula identify the pulled-back integrand, using ξ≠0 for surjectivity.
- 180–194. For a kernel bounded uniformly in the target by a source height power, state the radical mean of the lift as the target integral of the vector sum.
- 195–208. Rational translates place radical elements in a compact set. Bound height after multiplying by g, sum the expansion and swap the bounded continuous kernel integrals.
- 209–236. Parameterize the target radical by a column and Hermitian scalar. Replacing b by its Hermitian part leaves b+bᴴ unchanged.
- 237–260. Read the column and centre continuously from two matrix blocks. The j times quadratic correction is skew-Hermitian, so disappears on projection, giving a closed embedding.
- 261–281. Columns add, with a central correction given by the Hermitian part of j times the cross pairing. Closure under division makes the image a subgroup.
- 282–304. Arbitrary central parameters give the same range. Identify the closed subgroup homeomorphically with the coordinates and push product Haar forward.
- 305–327. Left translation is a skew product of additive translations, hence preserves the measure. The homeomorphism gives compact finiteness, open positivity and the integral formula.
- 328–345. Write a=u⁻¹ and h for the unitary complement. Levi conjugation sends c to hcaᴴ and the centre b to abaᴴ.
- 346–362. The column pushforward contributes |u| to the rank of V since |det h|=1. The Hermitian centre contributes one extra |u| by the earlier measure lemma.
- 363–383. Compare the line and complement blocks of a Levi element lying in the radical. Both parameters must be identity.
- 384–407. For nonnegative measurable integrands unfold the Haar product over principal ideles and rational unitary points using the two orbit measures and countable sums.
- 408–429. Define the rational line and embedded stabilizer. Characterize preservation by scaling the vector by a nonzero field element in adelic coordinates.
- 430–457. Transport singleton-span equality through injective vector coordinates. The stabilizer inherits discreteness. Expanding the three diagonal blocks gives continuity of the Levi map.
- 458–481. Apply Iwasawa at weight zero and write the one-dimensional matrix as an inverse scalar. Principal idele and rational complement parameters give a rational line stabilizer element.
- 482–501. Conversely extract the rational complement matrix using V.J⁻¹X.iᴴV′.JγX.i. Right multiplication by the inverse Levi data moves the stabilizer element into the radical.
- 502–513. A compact cover modulo rational radical points restricts to the closed radical. Such rational points fix the line and give cocompactness of the intersection.
- 514–531. For measurable functions invariant by radical and rational stabilizer, integrability in weighted Levi and compact coordinates suffices for stabilizer quotient integrability with one fixed nonzero real multiplier.
- 532–557. Supply the decomposition, conjugation factor, rational Levi injection and unfolding, trivial intersection and cocompactness to the imported quotient Iwasawa formula.
- 558–586. Group vector terms by their spans. The Gram pairing ensures X.k is nonzero, so its spanning vectors are bijective with Eˣ. Use the nonzero line-term calculation.
- 587–613. Simultaneous rational movement of span and target argument permutes the vectors and preserves their theta terms under integration. Continuous integrands and countable summation yield measurability.
- 614–630. Move a target radical through the source slice by dividing the source twist by the splitting character and applying the source Levi law.
- 631–642. The radical fixes X.k and has identity complement block. Its action disappears in the target zero term, proving invariance for the true model.
- 643–663. With vanishing zero term, any nonzero line sum contains a nonzero isotropic vector. Witt carries it to X.k and hence moves its span to the chosen line.
- 664–682. State unfolding for all twists and data with zero term vanishing at every target point and integrable weighted sum over Eˣ. The constant precedes these choices.
- 683–701. Count subspaces via finite generators. Restrict support to one orbit and use radical invariance to identify the weighted expression with the chosen line sum in Levi coordinates.
- 702–721. Obtain integrability on the stabilizer quotient by Iwasawa. Group the summable series by span, apply orbit unfolding with that integrability, then substitute the fixed multiplier.

## Lib/SiegelWeil/Tower/RealConeIntegral.lean | 1–253

- 1–24. Both real line models on Fock vectors require control of every weighted absolute moment. The cone integrals use positive real exponents for convergence.
- 25–52. For adapted splittings and integer weights use real ideles with finite part one. Their continuous norm is the product of squared complex moduli.
- 53–74. Multiply the real line term of the compact translate by phases of exponents 2μ and idele norm to z. Integrate over compact target and archimedean units for cone or dualCone.
- 75–96. With z>0 control y² to z times log² y. At small y bound |log y|yᶻ by 1/z. At large y bound log y by y and round the power upward.
- 97–124. A polynomial bound of degree 2⌈z⌉+2 absorbs the extra logarithm. Multiply coordinate bounds using the supremum norm to leave a product of integrable reciprocal logarithmic weights.
- 125–149. Invoke the adapted mixed slice estimate with a in the final coordinate at each place. A polynomial weight of degree M on the Nth moment costs the upstairs moment N+M.
- 150–164. The phases and determinant twist have unit modulus. The integrand moment is exactly the positive power factor times the line moment of the real Weil translate.
- 165–184. Obtain an integrable logarithmic factor L for each z>0. Choose the slice decay order to match the degree required by the scalar estimate.
- 185–202. The compact variable contributes a finite continuous bound K from the multiplier, matrix norm and finite vacuum and input moments. Its real value times L is integrable.
- 203–223. Combine scalar growth, slice decay and the Weil moment estimate pointwise. Continuity follows from nonzero unit coordinates and continuous translated slices.
- 224–253. Every integrated moment is finite by domination. Strong measurability and the imported Schwartz integration result give Bochner integrability and a Schwartz output in either branch.

## Lib/SiegelWeil/Tower/LineGaussSums.lean | 1–666

- 1–22. For integral s the column datum reads inverse determinant character on sy with integral y and unit determinant. The row datum uses s stacked over x. Their matching uses the completion determinant.
- 23–38. Separate shear invariance on the standard datum, scalar reduction of the two line models by Gauss sums, and the character law for central coefficients of lifts.
- 39–61. Recall the compact open integer ring, character extended by zero, and split tame ramification disjoint from its conjugate. Fourier coefficients average with a trace character.
- 62–90. Implement the row datum as the square column test after reordering rows. Primitivity for square matrices means integrality with unit determinant by determinants and adjugates.
- 91–110. Transpose transports the Schwartz–Bruhat support condition. Primitive support gives compact containment in the integral matrices and existence of a left inverse.
- 111–127. Multiplying the input by a unit preserves the integral unit condition. The character of that unit compensates the change in its inverse on units.
- 128–146. For integral s, nonvanishing gives primitive sy and integral y. Compose a left inverse of sy with s to get a left inverse of y.
- 147–164. A nonzero row test gives an integral completion by inverting the stacked matrix. Complete nonzero columns by the valuation pair result.
- 165–178. At an integral k the stacked determinant times det k equals det of s times its first columns. Use the integral unit law to prove the partner relation.
- 179–196. For tame χ, local constancy composed with the determinant and cut by clopen integrality gives a Schwartz–Bruhat column function for integral s.
- 197–215. Row extraction retracts continuous stacking and carries invertible matrices to rows admitting right inverses. Pull back the square test to get the row space condition.
- 216–239. Assume su=ru=0 and invariance of Λ under all uzs shears on M. Require both the standard column function and its ur shear to belong to M.
- 240–262. Average shears with z=rt over compact integral t. The inverse comes from −t. Local constancy puts the mean difference in the linear kernel without continuity of Λ.
- 263–281. If y+uρ contributes, an integral left inverse g of sy gives the shift t₀=(y+uρ)g. Translation by t₀ identifies the two averages. Otherwise both vanish.
- 282–304. With row orderings for upstairs and downstairs, build G from the target frame K,I,L and the untouched b rows.
- 305–327. Use the transposed construction on the dual blocks to give G an integral left inverse. The product identity follows from the nine dual-frame equations.
- 328–346. For integral inverse frames P,R recover T from GTR by integral multiplication. Commuting the determinant gives det(RG)det T, and the inverse character separates on integral inputs.
- 347–369. Form an upper triangular matrix with the reordered rows p,y in the middle and c and the final z-coordinate at opposite ends, interchanged by the model.
- 370–384. Its determinant multiplies the three diagonal determinants. Integrality tests every z coordinate. All but the final factor are plain integral indicators, leaving the smaller row datum.
- 385–396. Express the gated character ratio as a quotient of inverse-on-unit functions. Division by zero is zero here, preserving the cutoff when the denominator vanishes.
- 397–416. For adapted splittings read the frame locally. With p composed with the source complement coordinates upstairs, the stacked row matrix is G times the triangular form times R.
- 417–429. Substitute the Kronecker expansion before simplifying the frames. Multiplying the three blocks and rearranging entry sums proves the identity for both choices.
- 430–449. State the line factor with model-dependent units l chosen before the tame data and one γ for both choices, of squared norm reciprocal residue order.
- 450–464. Write a=xκ⁻¹. Require finite integrality off S∪S̄ and units at S for a and ϖā. Use adapted vacuum factors for l and import the integral-conductor Gauss formula.
- 465–482. The primitive product RG has unit determinant. Absorb its inverse character phase into γ without changing its norm. The scaled translation occupies just the final coordinate.
- 483–504. Factor the row test. Each ordinary integral has volume one, the final integral supplies the character quotient. Apply the local slice formula and retain the exterior cutoff.
- 505–523. Turn to linear equivariant lifts on a subspace of local column functions. Read components at the split tame ramification set S.
- 524–542. For a matrix 1+eC−ēC′ with e the S idempotent, both corrections vanish at infinity and outside S∪S̄. Disjointness leaves 1+C at S.
- 543–559. For C=ck and kc=0, aim to relate the local shear by conjugation through x to moving the lift from yx to yν⁻¹x.
- 560–575. The conjugate remains supported. Exchanging products inside det(1+AB) gives determinant one, so translation contributes no character factor and keeps the datum in M.
- 576–592. Integrate the lift translation identity through the defining central mean. The sheared coefficient at x equals the original at ν⁻¹x.
- 593–614. Seek a linear functional representing the coefficient on M and transforming under every local central shear z by the trace character of δ⁻¹T against z.
- 615–633. Prove linearity on M by automorphy and the mean law, then extend algebraically. Lift z to N adelically and apply the shear law to the centre with parameter eN.
- 634–648. Moving from ν⁻¹x to x produces the positive global trace character. The finite self-dual scaling cancels δ⁻¹ in its local expression.
- 649–666. Lift any invertible local matrix to a supported element. Equivariance and surjectivity of right multiplication imply stability of M intersected with the lift kernel.

## Lib/SiegelWeil/Tower/FiniteTateIntegral.lean | 1–374

- 1–23. Finite Tate evaluation uses x>1. The product recurrences also use the endpoint value at one. Both Poisson branches require unfolding against idele classes.
- 24–47. Fix a positive-weight split tame character. Its semilocal character reads the base change at its ramified set S, disjoint from S̄.
- 48–65. Define L_* with Q raised to e² and squared norms through e, Q the product of residue sizes. Extend by reciprocals at negatives. L♯ uses Q to z−1/2 and the partial Euler value.
- 66–91. Nonzero weight gives nonvanishing for real z≥1 by an imported theorem. Squaring the new Q power gives the increment 2z+1 at z+1 and proves the recurrence.
- 92–116. Induct for positivity using L♯>0. Reduce integer arguments of either sign to natural arguments or their reciprocals and record upward recursion.
- 117–141. Invert the positive recurrence for negative indices. The finite line factor gates an inverse-character quotient by integrality off S∪S̄ and vanishes at zero.
- 142–159. Choose a finite idele c supported on S̄ with conjugate uniformizers at S and |c⁻¹|=Q. Multiplying by c removes the shift without affecting the exterior cutoff.
- 160–177. Nonzero unshifted factor forces integral components outside and units throughout S∪S̄, using conjugation of valuations for the second half.
- 178–200. On everywhere-unit ideles the factor cancels the finite base change. Among integral inputs the factor depends only on S∪S̄.
- 201–218. Tate's integrand multiplies the unshifted factor by finite base change and module to x. The compact open unit group has positive finite Haar volume.
- 219–234. Apply imported Tate evaluation with support, unit and locality checks to obtain integrability and partial L times unit volume for x>1. A separate density result gives continuity on [1,∞).
- 235–259. Use a in the true branch and conjugate reciprocal in the false branch. Both give the same quotient by conjugation, while the latter inverts the module.
- 260–284. Split the idele into real and finite components. After either variable change absorb the positive Haar proportionality constant in the finite measure ρ.
- 285–304. Enumerate principal ideles by field units so their transformed values are the usual principal embeddings. For the dual branch precompose with conjugate inversion.
- 305–326. Product associativity and swaps carry two untouched parameter measures along a measure-preserving map, keeping the final coordinate separate.
- 327–346. Assume each summand factors into integrable archimedean and finite functions evaluated after principal multiplication, Poisson substitution and fixed translation. Seek integrability and a product integral.
- 347–374. Combine the quotient measure and principal counting measure, translate before substitution and split the result. Reindex the count and apply measure-preserving Fubini to the integrable product.

## Lib/SiegelWeil/Tower/LargeSideConstantTerm.lean | 1–899

- 1–27. Let e be target rank minus half the even source rank downstairs. The constant term evaluates a Tate integral at e+1. Two Poisson models give ordinary and dual cones at positive arguments.
- 28–51. Standard row data carry a ramified determinant test and real Fock vector. The isotropic orbit contributes a Hecke factor with modulus involving L♯.
- 52–76. Work with paired splittings and row orderings. Adding planes multiplies rankTwist by one splitting character per plane since the source rank grows by twice their number.
- 77–99. Scalars on local data can be moved into the finite test. For integral stacked parameters seek invariance under finite integral target points with inverse character rank twist.
- 100–118. Matching shows translation by the inverse local matrix contributes precisely the reciprocal of the determinant factor in pairWeil. The splitting character is trivial there.
- 119–136. Project y to the source complement by dualI in the upstairs row datum. Average thetaLarge over the source radical at Levi point (u,g).
- 137–159. Any w killing the source frame column K makes the entire stack kill K. Primitivity would force K=0 in conflict with dualK. The local slice theorem therefore kills the source zero slice.
- 160–180. For x>0 and Schwartz v, state joint integrability of the smaller kernel on the cone integrand over the smaller target quotient, compact group and real units.
- 181–197. The standard row function has full row rank on its support. Apply the imported decay bound with target exponent zero, then dominate its required moment by the cone majorant.
- 198–210. Continuity of the kernel and measurability of the integrable cone function give strong measurability. The majorant independent of the quotient variable suffices.
- 211–232. Define lineValue using compact translation upstairs and twisted pairTheta downstairs. The parabolic weight combines with the Levi transformation into a base change value and shifted power.
- 233–255. With even source rank and u=1 or equal downstairs ranks, split off the compact factor, change rank twist, then use line equivariance at ξ times the Poisson variable of au.
- 256–272. Parabolic exponent r+1 minus half the denominator exponent gives e+1 for true and e for false. Cancel the nonzero square-root power to obtain the base change multiplier.
- 273–291. If both values at zero vanish, replace each Eˣ sum by the sum over E using support. The intended dual sum is weighted by one extra |a| on the ordinary side.
- 292–316. Apply full Poisson summation to the Levi translate with source scalar one. Cancel the common nonzero character times |a|ᵉ, leaving the ordinary sum times |a| equal to the dual sum.
- 317–339. Define zetaIntegrand with the true sum and |au|ˣ. Seek the same branch expression at x or 1−x with the corresponding Poisson argument raised in modulus to x.
- 340–359. Principal ideles have trivial character and module. In the dual branch substitute the weighted sum equality and invert the module, yielding |au|¹⁻ˣ.
- 360–385. Package the smaller standard theta kernel as a continuous linear form on the real Fock vector. Its target integral is thetaLarge by definition.
- 386–405. State line factorization at α times the scale idele with units l chosen before the character. Convert the Gauss norm to 1/Q after squaring, Q the product of ramified residue sizes.
- 406–426. Integrality of y passes to the projected row parameter. Compact finite translation fixes the datum, leaving real translation. Remove the scale and pull the line scalar outside theta.
- 427–451. Define coneKernel, the measure of idele classes times target quotient times compact Haar, and the pointwise factor hypothesis for arbitrary data and constants κ β.
- 452–477. Set K to the scale idele times the inverse finite shift. Move the cone phases into the real base change value via the weight formula and kernel linearity.
- 478–497. For x>0 joint integrability gives Fubini. Commute the continuous kernel functional with the cone integral to identify the smaller theta lift.
- 498–516. On [1,x₁] use the Mellin integral lemma with both endpoints integrable and measurable positive real idele norm. It supplies continuity of the integrated kernel.
- 517–539. The finite factor kills zero in both branches. For an input αK seek a product of cone kernel, κ β, character and module power at K, and finite Tate integrand at α's finite part.
- 540–561. Split α and evaluate the factorization with finite input α₂c⁻¹. The uniformizer shift cancels, and multiplicativity separates character and norm powers.
- 562–584. Under factorization, even source rank, Schwartz input and compatible Haar choice, both transformed arguments x and 1−x give absolutely convergent Tate integrals for x>1.
- 585–602. Use finite Tate evaluation and cone integrability. Translate the idele-class unfolding by the Poisson variable of u times K⁻¹ so every term has the required product form.
- 603–624. Given continuity of the total Tate integral, extend the value formula to x≥1. This statement only equates values at the endpoint.
- 625–647. On [1,x+1] both sides are continuous by cone continuity, partial L continuity and the assumed total continuity. Equality on (1,x+1] extends by closure.
- 648–670. For the full zeta integrand assume convergence at both x and 1−x for all x>1. Write it as its exponent-zero value times a positive measurable norm power.
- 671–680. At any real x choose R=|x|+2. The imported Mellin theorem gives integrability and real analyticity inside (1−R,R), hence everywhere.
- 681–698. With even source rank and adapted splittings, absolute convergence at e+1 suffices to identify the plane constant term with one fixed nonzero real multiple of the Tate integral.
- 699–717. Apply Levi equivariance term by term to the weighted true sum. Separately the source zero slice dies under the source Levi formula, giving zero-vector vanishing throughout the target.
- 718–726. Schwartz input and the standard row support give target boundedness. Integrate the full vector expansion and use the orbit unfolding under the supplied integrability.
- 727–744. For integral y and admissible u seek a real analytic function realizing the constant term and both branch formulas above the positive threshold. Its branch constants have character-independent moduli.
- 745–762. The quantifiers choose C before the character, ε before v,y,u,g, then the analytic function. The values at x and 1−x use the same partial L at x≥1.
- 763–781. Fix the unfolding constant, line units and branch Haar volumes. Their absolute product gives positive C. For the chosen character take γ of squared norm 1/Q and a shift of inverse norm Q.
- 782–798. Include γ√Q and the phase at K in ε, preserving its modulus. The two convergence tails give real analyticity and allow unfolding at e+1.
- 799–816. Apply continuity up to x=1. Rewrite |K|ˣ as √Q times the scale norm power and Q to x−1/2. Substitute the integrated cone kernel and collect factors.
- 817–837. Given e+1 equal to z+1 or its reflection with natural z, specialize to a single branch. The complex coefficient has modulus a positive character-independent constant times L♯(z+1).
- 838–852. Absorb the fixed scale power into the positive constant. Compute the coefficient norm using positivity and replace the branch argument by the rank identity.
- 853–872. For e=z≥0 take the true branch and cone at z+1. The source scalar can vary when downstairs ranks agree.
- 873–899. For e=−z−1 use the dual cone at z+1 since e+1=−z. The rank condition forces u=1. Only Euler values at arguments at least one enter this computation.

## Lib/SiegelWeil/Tower/TestVector.lean | 1–419

- 1–25. For a plane paired with itself take powers of its positive diagonal coordinates times the Gaussian. Expect compact invariance and one common positive scalar integrand in both models.
- 26–52. Prepare a general adapted frame calculation underlying the special test vector for the real Tate integral.
- 53–76. Equal cardinalities turn orthonormal columns into orthonormal rows. The Gram identity shows that signs exchange the two plane blocks and act by complement signs on the remainder.
- 77–101. Positive projection is half identity plus half the sign matrix. Write La+Iz+Kc as the real frame applied to blocks ordered a,c,z.
- 102–123. Read the block diagonal action at a single place. The positive projection should replace the two line coordinates by their midpoint.
- 124–149. Intertwine the sign matrix with the block exchange. Its half-sum with identity gives both midpoints and projects z. At equal plane coordinates only the middle changes under signs.
- 150–168. Frame points subtract coordinatewise. Orthonormality splits the dot product for equal outer coordinates into twice the outer pairing plus the middle pairing.
- 169–189. Decompose a positive vector and project to get equal outer coordinates. For such a vacuum translation compare its slice at a evaluated at u with evaluation at frame point (−a,u,−a).
- 190–215. Expand the translated slice and match Gaussian and Heisenberg exponents via the sign and pairing formulas. An external vacuum product embeds translations by extending their vector with zeros.
- 216–233. For a positive-coordinate polynomial, subtract evaluation from slice evaluation and tensor with the complementary vacuum to obtain a continuous linear functional on the positive space.
- 234–248. The difference vanishes on all positive vacuum translates, hence identically by the imported extension principle. The polynomial times the complementary vacuum gives precisely the renamed polynomial vector.
- 249–272. Define tateVector by the diagonal monomial with powers m at each place. Polynomial moment bounds make it Schwartz. For bijective signs consider target elements preserving each sign.
- 273–294. Such target matrices are diagonal. Each sign occurs once so the exponent in the character contribution is −m, combining the two principal minors to the inverse determinant power.
- 295–318. Polynomial substitution contributes the determinant power that cancels the character. Specialize to a plane over rank zero and evaluate equal negative outer coordinates on the diagonal.
- 319–335. Only two line columns contribute. Their projections sum to identity because the complement is empty. Both choices give diagonal entries −a at each place.
- 336–361. State the line slice formula when upstairs rank is two. In the adapted frame the positive polynomial evaluation rule applies at the equal negative coordinates.
- 362–383. Apply that rule to the constant polynomial to compare Gaussians. Each positive diagonal reads −ā, and two equal powers give ā to 2m, leaving the smaller vacuum.
- 384–400. For bijective signs and either model the cone integrand at every real exponent is a scalar times vacuum with Gaussian, norm power and squared moduli to m.
- 401–419. Coordinatewise square the phase times the conjugate, using nonzero unit entries. Raising to m and applying compact invariance and the line slice formula eliminates all phases.

## Lib/SiegelWeil/Tower/FunctionalEquation.lean | 1–444

- 1–15. The plane test vector evaluates two sides of one Tate integral with a common real factor. Divide it out to continue partial L and exclude integer zeros in the allowed region.
- 16–40. The functional equation here compares absolute values on a real interval. Fix the split tame setting and the zero-space conventions.
- 41–56. Multiply the earlier polynomial-log bound by a Gaussian. Dominate polynomial growth by exp(My) and bound −y²+My uniformly for positive exponent c.
- 57–79. For a finite family of strictly positive exponents the continuous product is bounded by the integrable product of reciprocal logarithmic weights times a constant.
- 80–99. Define gammaWeight by Gaussian and squared modulus powers, then gammaIntegral by an additional idele norm power. Its classical Gamma product evaluation is left unused.
- 100–119. With k≤m at each place and x>−k, the combined powers m(w)+x are all strictly positive. Rewrite as the previously controlled product for integrability.
- 120–133. All coordinates of a unit are nonzero. Thus the weight times norm power is everywhere positive, yielding positive integral by integrability and nonzero Haar measure.
- 134–155. For each x in the domain choose a smaller x₀ still in it. Mellin analyticity between x₀ and x+1 applies to the complexified integral, proving real analyticity.
- 156–180. At identity the square standard column datum equals one. In rank zero every function is its value at zero times the box indicator so the Schrödinger operator scales the vacuum accordingly.
- 181–205. Pull any scalar on the archimedean input through thetaLarge. For the plane over zero the test vector cone integral equals gammaIntegral times compact volume times vacuum on both sides.
- 206–225. Integrate away the unused compact variable after substituting the pointwise test formula. Rank-zero vacuum theta is the empty product one.
- 226–246. With zero target the Hom action is trivial. The kernel retains the inverse source determinant twist, finite value Φ(0), and theta of the integrated real input on vacuum.
- 247–264. With zero source and real vacuum the kernel reduces to target determinant character times Ψ(0), using projection onto the finite part and the vacuum value.
- 265–280. For zero target, source identity and real vacuum, integrate the constant Φ(0) to get the rank-zero quotient volume times Φ(0).
- 281–303. Seek fixed positive phase moduli for each weight. Each character then gives a nonzero κ and one real analytic function with both evaluations for all x≥1.
- 304–319. Apply the general Tate theorem to two copies of the same hyperbolic plane over zero, signs bijective, and specialize once to the diagonal polynomial test, empty row test and identity points.
- 320–343. Empty matrix uniqueness identifies the finite value with one. Nonzero quotient and compact volumes give κ. Homogeneity inserts the common gammaIntegral factor into both branch formulas.
- 344–361. Positive scale and residue bases turn the varying powers into analytic exponentials. Multiply the finite family and compose with complex inclusion.
- 362–380. For natural k bounded by the integer weights, convert those weights to naturals. Seek an analytic extension on x>−k and a character-independent positive ratio for 1≤z<k+1.
- 381–395. Both z and 1−z lie in the domain. Form C from the two moduli, scale powers and gamma integrals in that order before choosing the character. The residue product Q is positive.
- 396–410. Divide the analytic Tate function by F, the ordinary coefficient times scale, Q, gammaIntegral and κ. All factors are analytic and nonzero on the interval. Ordinary evaluation proves agreement for x≥1.
- 411–420. Take the norm of the dual evaluation. Cancel κ in the quotient and multiply by Q(1−z) to get C(z)L♯(z).
- 421–444. For positive integer j use j≥1 and imported nonvanishing. For −k<j≤0 use 1−j in [1,k+1) and positivity of both factors. This leaves the open interval (0,1) untreated.
