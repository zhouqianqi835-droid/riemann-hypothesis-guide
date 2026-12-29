## Lib/SiegelWeil/SingularForms/UnimodularCoefficients.lean | 1–864

- 1–23. For an invertible Fourier index, aim to reduce vanishing on the frame stabilizer off S ∪ S̄ to vanishing for lattices unimodular there. Straightening uses singularity.
- 24–43. Fix the two line shifts, opposite partial means, adapted frames and the self-dual character coming from Weil data.
- 44–65. Freitag’s idea here uses minimal denominator of the inverse determinant. The line constant term itself belongs to a separate module.
- 66–84. On hermitian scalars seek inverse idelic modulus as the Haar pushforward factor. Doubling should give its square.
- 85–104. Split a full scalar z into the hermitian traces of z and jz. The inverse uses j⁻¹ and division by two. Conjugation acts on both coordinates.
- 105–122. Transfer the full matrix volume formula and evaluate on square sets. Injectivity of squaring on extended nonnegative reals identifies the measures.
- 123–148. Set up nested splittings. Test integrality after cutting to S ∪ S̄ and keep the identity elsewhere in the group projection.
- 149–170. The cutting idempotent is self-adjoint. Cutting then taking the finite component respects multiplication, and the integrality ring is star-stable.
- 171–198. Write the projected matrix using complementary idempotents. Normalize γᴴTγ by δ = jκκ̄, whose inverse changes sign under star.
- 199–222. Expansion cuts both radical parameters, including quadratic terms by idempotence. It cuts the centre parameter as well.
- 223–245. On the selected components δ converts the standard character to the self-dual finite character. The central translation law uses only agreement there with a frame action c.
- 246–261. Commute the restricted central element past X using cMcᴴ. Cycle the trace to put the normalized bracket next to M and apply left equivariance.
- 262–281. For a = ub with u integral, the subgroup clearing b lies inside that clearing a. A distinguishing integral y and finite index from compact openness make the index drop strict.
- 282–301. Measure the defect by the denominator of the restricted inverse determinant. Multiplying γ on the right by integral r changes C to rᴴCr.
- 302–321. Assuming C integral, the new determinant invertible and inverse det r nonintegral, det(rᴴC) clears the old denominator alone. The multiplier is det(rᴴr).
- 322–347. Agreement requires equal restricted components and fixing the frame elsewhere. Projection gives such a point, as do supported finite points for the stabilizer condition.
- 348–365. Multiply agreements using the subgroup condition. A line shift preserves agreement because it acts trivially on the embedded frame.
- 366–385. Combine the two complementary frame equations to patch γ with identity. Nonzero det T and unit det γ give an invertible bracket.
- 386–407. Rewrite the rank-one trace as δ times a bracket pairing. Restricted right translation by a finite-integral point leaves the coefficient fixed by the level assumption.
- 408–429. For adapted A and B and their embedded frame, a nonzero coefficient forces bracket integrality. Test each entry against all completed integers by self-duality.
- 430–452. Use M with one transposed entry. The composite frame and coordinate blocks make the centre translation integral. Cancel the nonzero coefficient to force the character to equal one.
- 453–468. In adapted coordinates an integral point’s frame action is integral by applying the dual coordinate map. Restriction preserves this.
- 469–491. Iwasawa weights zero then one produce a triangular frame after integral right translation. Seek a simultaneous block diagonal action for both line choices.
- 492–509. Factor off a radical element. The Levi acts by γ on the embedded frame and by t and inverse adjoint t on the two lines.
- 510–526. Compare lower and upper triangular descriptions before and after integral κ. Nonintegral γ⁻¹x in the lower block will force a strict index drop given the indicated bracket hypotheses.
- 527–546. Read κ⁻¹ as integral a. Then x = γ′a₂₁ and γ = γ′a₂₂. An integral inverse determinant for a₂₂ would give integral γ⁻¹x by adjugates.
- 547–574. A straight point records an agreeing block point with two dual scalings and the same γ in both frames. Agreement allows freedom outside the selected places.
- 575–602. Swap the lines and adjoint the scalar relation. Identifying D’s frame shows the block point acts there by γ, so its determinant is a unit.
- 603–618. A nonzero shifted mean gives a shift and an opposite shift with nonzero coefficient. Both preserve agreement and the frame action γ.
- 619–640. Consequently adaptedness, level and automorphy force bracket integrality. Straightening next preserves the last triangular block while removing the radical.
- 641–659. Under shear invariance for nonempty U, start with a nonzero partial mean. Multiply by restricted κ on the right and the restricted inverse radical on the left to obtain agreement with the Levi.
- 660–681. Shear invariance removes the radical between eligible points. Level removes κ, leaving the new shifted mean nonzero at zero. This enables a minimal-index support argument.
- 682–706. For a supported a, shifting inserts −aᴴt below the diagonal. Retriangularize and straighten. Nonintegral γ⁻¹aᴴt would produce a smaller index at another nonzero shifted mean.
- 707–723. Opposite support control supplies periods for the original shifted mean. A column x with integral Cx prescribes the restricted row (γxt′ᴴ)ᴴ.
- 724–747. Pair Cx with γ⁻¹bᴴt′ for b in opposite support. Both columns are integral on the selected set, so the trace phase there is trivial.
- 748–762. Off support multiplication preserves zero. Transfer equality of opposite means back using invertible T, turning the line shift into an additive period.
- 763–781. For each inverse bracket column x choose that period. Its admissibility follows from Cx being a coordinate vector.
- 782–797. Translate a nonzero value and subtract the two integral support coordinates. The relation t′ᴴt = 1 leaves the restricted x, proving inverse integrality.
- 798–821. The final criterion assumes adapted splittings, an invertible index and shear invariance for both orientations on eligible points, with U nonempty.
- 822–839. Suppose vanishing is known at patched frame actions with primitive bracket. A counterexample forces a nonzero shifted mean by imported determination, then a straight point by Iwasawa.
- 840–864. Minimize the natural index. Swapping lines transports minimality via determination of the opposite mean. Both supports give an integral inverse. Apply the primitive case at the recovered nonzero coefficient to contradict it.

## Lib/SiegelWeil/Tower/PrincipalIdeles.lean | 1–94

- 1–24. Set up principal ideles and a logarithmic majorant on the product of complex multiplicative groups using the CM embeddings.
- 25–45. Take the image of field units. Its underlying adeles are rational, so continuity and injectivity of the units projection transfer discreteness. Unit coordinates never vanish.
- 46–69. Map to real log moduli. Polar coordinates are continuous and multiplication by the positive radial part induces arbitrary translation.
- 70–94. The image measure is translation invariant and finite on compacts by bounding preimages with compact phase fibers. Integrate a product of inverse quadratics against scaled Lebesgue measure and pull back.

## Lib/SiegelWeil/Tower/LineTerms.lean | 1–365

- 1–21. Introduce rank-one translations in two models, each removing one plane on each side. Poisson will compare theta sums over the whole field.
- 22–43. Recall slicing by the dual frame before averaging, the contragredient action on that frame and determinant twists in pairWeil.
- 44–68. Parameterize the radical by V.x⁻¹ times the first coordinate and twice the second. The Levi uses inverse idele on the line.
- 69–95. For true translate via k and remove the source then target. For false translate via l and reverse the removal order.
- 96–117. Extract the complement block g. The inverse target Levi and source Levi together scale the k map by x = cu.
- 118–140. The l map receives the conjugate inverse instead. Expect equivariance for u = 1 or equal lower ranks, with an extra two denominator powers of √|x| for false.
- 141–164. Apply imported zero-term laws separately. On the target the square-root norm enters inversely, on the source directly, both with inverse characters.
- 165–181. Combine factors by rank shifts, base change of the splitting character and the disjunction on u. Commuting translation through pairWeil supplies the new argument.
- 182–202. Index the final residual plane by the last singleton. Construct the first splitting by Kronecker blocks of frames and dual coordinates.
- 203–220. Verify Gram relations before reassociating products, then count dimensions. The remaining plane has two models exchanged by symmetry.
- 221–241. Identify each embedded translation column as a Kronecker product. Seek one common zero term followed by the respective plane slice.
- 242–259. Orthogonal frames and equal embeddings identify staged zero terms. Vectorizing the single scalar recovers each original translation.
- 260–279. Index rational plane vectors by E using uniqueness of the coordinate. Both theta sums compute theta of the common zero term by the slice summation formula.
- 280–303. The block basis leaves the last singleton unchanged under inverse adjoint. Each line operator becomes a slice of the composite splitting with only that final coordinate supplied.
- 304–330. Compute the three frame blocks at identity with basis and dual basis. The branch swaps two singleton columns while retaining the complement.
- 331–349. To prove adaptedness from adapted A and X, specify the column selection in the tensor product of frames and the sign changes. Check injectivity for both branches.
- 350–365. Signed products of adapted frames remain orthonormal at infinity and integral at finite places. Compare entries to transfer this to the line splitting.

## Lib/SiegelWeil/Tower/ConstantTerm.lean | 1–721

- 1–22. Average over the source radical. Only isotropic rational target vectors contribute. Removing zero and proving integrability are prerequisites for unfolding along the single line orbit.
- 23–47. Identify the lines, source slices, target theta integral and two line models. The initial ordinary term averages a source slice along the target line.
- 48–66. Use probability measures on the two matrix spaces modulo rational matrices for the radical mean.
- 67–92. At isotropic x take the mean in the first coordinate, otherwise zero. The central coordinate contributes the phase of xᴴJx and the other coordinate translates the slice independently of the twists.
- 93–110. Orthogonality on the rational matrix quotient writes the isotropy indicator as a central character integral. Multiplication gives the full radical average.
- 111–135. Bound each theta term uniformly by the theta norm times the corresponding slice norm. Summability of these bounds and dominated convergence integrate the rational expansion.
- 136–150. At zero recover theta of the zero slice. For a nonzero multiple ξ of the target line generator seek the ordinary line term.
- 151–169. Express the target zero term as a periodic mean. Sending y to vectorized ξyᴴ preserves rationality and is surjective because ξ is nonzero.
- 170–193. The pulled-back integrand equals the radical term and isotropy holds. Next assume uniform target boundedness to pass to the theta integral.
- 194–208. Compactness modulo rational radical elements bounds translated source heights. This supplies a uniform kernel bound, allowing Fubini after summing the rational terms.
- 209–235. For the target radical use a column and a hermitian scalar. Replacing an arbitrary scalar by its hermitian part preserves the matrix since only b + bᴴ occurs.
- 236–260. Recover coordinates continuously from two blocks. Hermitian projection removes the skew correction proportional to j, giving a closed embedding.
- 261–280. The group law adds columns and adds hermitian scalars with the hermitian part of a j-weighted pairing. Closure under division defines the subgroup.
- 281–304. Arbitrary radical elements exhaust the subgroup. Its closed range is homeomorphic to the coordinate space, so push the product additive measures there.
- 305–327. Left multiplication translates the column and then the central variable by a column-dependent amount. This preserves the product measure and gives Haar measure with the stated coordinate integral.
- 328–345. For a = u⁻¹ the Levi sends c to hcaᴴ and b to abaᴴ. Compute the effect on nonnegative measurable integrals.
- 346–362. The unitary determinant has modulus one. Matrix scaling gives |u| to the complement rank, hermitian conjugation gives one more power by UnimodularCoefficients.
- 363–383. Compare the line and complement diagonal blocks to show that a Levi point in the radical has both parameters equal to identity.
- 384–406. Unfold nonnegative Haar integrals in the idele and unitary factors by counting principal ideles and rational points against their separate quotient measures.
- 407–429. Define the rational line stabilizer by mapping into the adelic group. Relate the scalar frame equation there to action on the rational column.
- 430–455. Equality of spans gives the field unit. Discreteness comes from the rational subgroup. The displayed three-block matrix gives Levi continuity.
- 456–481. Iwasawa with weight zero yields radical times Levi times compact since a singleton GL block is scalar. Principal and rational Levi inputs stabilize the rational line.
- 482–501. Conversely factor a rational stabilizer element and exhibit its complement block in rational coordinates. Multiplying by the inverse Levi leaves a radical element.
- 502–519. A compact radical cover modulo rational elements proves cocompactness of the intersection with the stabilizer. Prepare an Iwasawa integral formula with a fixed nonzero scalar.
- 520–544. Require measurability, radical and stabilizer invariance and integrability after weighting in quotient coordinates. Supply the full and rational decompositions.
- 545–557. Apply the imported quotient Iwasawa theorem using the conjugation weight, trivial intersection, Levi unfolding and cocompactness. Translate invariance back to arbitrary radical parameters.
- 558–577. Collect rational terms by their span. For the chosen line the intended parameter set is Eˣ because zero spans a different subspace.
- 578–599. The dual Gram relation makes the generator nonzero and the parametrization bijective. A rational unitary element permutes the corresponding spanning fibers.
- 600–620. Rational equivariance persists after integrating theta terms. Each line sum is measurable by integration and countable summation. Begin radical invariance of ordinary terms.
- 621–642. Move a target radical through the source slice with the adjusted character. It fixes the line and has identity complement block, so the target zero term absorbs it.
- 643–663. With zero term absent, any contributing span has a nonzero isotropic generator. Witt’s theorem moves the generator to X.k and hence its span to the chosen line.
- 664–682. State unfolding with zero absent for every h and the weighted Eˣ sum integrable on quotient Levi and compact coordinates. The scalar is chosen before characters and data.
- 683–701. Count subspaces by finite spanning sets. Identify the orbit supporting the line sums and prove radical invariance of the chosen sum Φ. The weighted Φ equals Θ.
- 702–721. Apply Iwasawa to get stabilizer integrability, then unfold the orbit. Absolute summability of rational terms permits grouping by spans. The resulting integral is c times that of Θ.

## Lib/SiegelWeil/Tower/RealConeIntegral.lean | 1–253

- 1–24. Introduce the archimedean Tate integral in either model. Schwartz means all moments of the Fock vector are finite.
- 25–51. Assume both splittings adapted. Extend an archimedean unit by finite identity. Its continuous modulus is the product of squared coordinate norms.
- 52–74. Weight the compactly moved line term by angular powers 2μ and the z power of modulus. Integrate against product Haar, true for cone and false for dualCone.
- 75–102. For z positive absorb the small-y logarithm with yᶻ. Above one bound log y by y. A polynomial of degree twice the ceiling of z plus two suffices.
- 103–124. Multiply over infinite places after bounding each coordinate by the maximum norm. The remaining product of inverse logarithmic quadratics is integrable.
- 125–149. Apply the imported mixed slice bound. Inserting a at the final coordinate dominates its norm, so the higher moment N + M controls the polynomially weighted N-th moment.
- 150–176. Determinants and angular factors have modulus one, leaving the modulus power times the moment of the line term on the real Weil translate. Seek a separate majorant for each N.
- 177–198. Use logarithmic decay for the idele variable. Finite higher moments of the vector and vacuum and continuity of the matrix multiplier give an integrable compact factor.
- 199–223. Chain scalar growth, slice decay and the real Weil bound. The finite product majorizes the moment. Continuity in compact and idele variables follows from the translated slice formula.
- 224–253. Each moment integral is finite by domination. With strong measurability, the imported integration theorem gives integrability and a Schwartz output for both models at positive z.

## Lib/SiegelWeil/Tower/LineGaussSums.lean | 1–666

- 1–22. Introduce standard local functions by inverse determinant characters on integral blocks. Matching relates inverse last rows to first columns of an integral completion.
- 23–38. Announce shear invariance, line reduction with a residue-size Gauss factor and a linear coefficient with character given by the normalized Fourier index.
- 39–60. Recall semilocal compact open integers, Schwartz–Bruhat support, quotient coefficients and split ramification disjoint from its conjugate.
- 61–80. Define column data on integral y by extending χ⁻¹(det sy) by zero off integral units. Row data stack x under s in the chosen order.
- 81–99. For square matrices use determinants and adjugates to characterize primitivity. Transposition carries Schwartz–Bruhat data to the corresponding transposed support.
- 100–126. Local constancy with primitive support suffices for compact support. Multiplying the argument by an integral unit t preserves unit status and contributes inverse χ(t).
- 127–145. With s integral, nonzero column value gives integral y and primitive sy. Compose its integral left inverse with s to obtain one for y.
- 146–164. Establish support for matching. Use the inverse of the stacked integral matrix for row data and complete primitive columns using the valuation-pair property.
- 165–178. For stacked A using inverse last rows, det A det k equals the determinant of s times first columns as a matrix product. Unit covariance supplies χ(det k).
- 179–196. Tameness supplies local constancy before the clopen cutoff on integral matrices. Primitive support gives Schwartz–Bruhat membership.
- 197–215. Stack rows continuously and recover the last rows by projection. Pull back the square datum for identity, giving right-invertible row support.
- 216–238. Assume su = ru = 0 and invariance of a linear form under shears through sy on M. Require both the standard datum and its ry shear to belong to M.
- 239–258. Average over shears with parameter rt for integral t. Inversion by −t gives a locally constant family. Its differences lie in the kernel, so their integral does too without continuity of Λ.
- 259–281. If any y + uρ contributes, take g integral left inverse to sy. Translation by (y + uρ)g identifies the two averages using ru = 0. Otherwise both vanish.
- 282–304. Set up compatible row orders before and after removing planes. Build G by adjoining an identity block on b to the target frame.
- 305–327. Use the transposed construction on the dual blocks for an integral left inverse. Check entries with the nine frame identities.
- 328–346. For primitive G and mutually inverse integral P,R, integrality of GTR is equivalent to that of T. Cycling the determinant separates the factor at det(RG).
- 347–369. Form a triangular matrix with middle block the stacked lower rows. The two models exchange c and the last coordinate of z on the diagonal.
- 370–394. Integrality tests the middle block, c and all z. The determinant product isolates a single character coordinate. Division of extended inverse characters enforces both unit conditions by zero division.
- 395–416. In adapted local coordinates the large row datum with p projected by dualI evaluates on G times that triangular matrix times the inverse source frame.
- 417–443. Expand the Kronecker frame entrywise in both models. State reduction to a lower standard row datum with the shifted real vector and finite character factors.
- 444–464. Choose vacuum factors l before the tame local character. A single Gauss integral with integral conductor supplies γ of squared norm inverse residue size.
- 465–486. The primitive frame product RG contributes a phase absorbed into γ. Divide x by the scale idele and place the resulting a only in the last coordinate.
- 487–503. Factor the row datum along the adapted frame. All but the last integral give volume one. The Gauss quotient gives the two unit tests and the slice also requires integrality off S ∪ S̄.
- 504–524. Turn to equivariant lifts on a local subspace M at the split tame ramified set and shears of the input functions.
- 525–542. For a matrix 1 + eC − ēC′ the point is trivial at infinity and outside S ∪ S̄. At S only 1 + C survives by disjointness.
- 543–565. With kc = 0 conjugate a supported shear ν by x. Its local update has factors x⁻¹c and kx, exactly those in the transformed datum.
- 566–591. Cycling the determinant gives one. Translation equivariance keeps the datum in M and replaces x by ν⁻¹x in lift evaluations and hence in central coefficients.
- 592–614. Fix a point and Fourier index. Seek an ambient linear functional agreeing on M and transforming there by the local character of tr((δ⁻¹T)ₛz).
- 615–633. Automorphy permits addition of coefficients on M. Extend algebraically, lift z adelically and realize its shear by a supported central element.
- 634–648. Central equivariance at the inverse translate gives a positive character factor. The self-dual twist cancels δ⁻¹ inside the local trace.
- 649–666. Every invertible local matrix comes from a supported point. The translation law and surjective right multiplication preserve the lift kernel inside M.

## Lib/SiegelWeil/Tower/FiniteTateIntegral.lean | 1–374

- 1–23. Introduce partial L-products and the finite Tate integral. The latter uses x > 1 and retains the unit ideles’ Haar volume.
- 24–47. Use the split tame character and its semilocal restriction from base change on completions at ramified S.
- 48–67. Multiply squared norms at positive integers through e by Q^(e²), with Q the product of residue sizes. Extend by reciprocal to negative integers. L♯ uses Q^(z−1/2).
- 68–90. Positive weights imply nonzero weight and imported nonvanishing for z ≥ 1. Thus L♯ is positive. Squaring at z+1 supplies Q^(2z+1), exactly the residue increment.
- 91–106. Induct from the empty product for positivity, then divide positive quantities for integral indices. Evaluate on natural casts and their negatives.
- 107–125. The upward recursion and its reciprocal form both use L♯(z+1)² at positive integers, even when computing products on negative indices.
- 126–147. Define the finite factor by the quotient of inverse unit characters on a and āp under integrality away from the conjugation closure. At zero it vanishes.
- 148–159. Shift p from 1 to ϖ by multiplying a by an idele c supported at conjugate places. The inverse modulus is Q. Integrality away from the closure is unchanged.
- 160–177. Nonzero unshifted value forces units throughout S ∪ S̄ by the valuation of conjugates and integrality elsewhere.
- 178–199. On everywhere units the factor cancels the finite base change. On integral adeles it depends only on S and its conjugate by comparing both evaluations.
- 200–218. Multiply by the finite character and modulus to x. The unit ideles have positive finite Haar mass by compact openness. State the integral for x strictly greater than one.
- 219–234. Supply support, normalization and locality to the imported Tate formula. Obtain continuity of partial L through one separately using nontriviality of the Hecke type.
- 235–259. The ordinary variable is unchanged and the dual is conjugate inverse. Both preserve base change since a/ā is unchanged. The dual inverts modulus.
- 260–284. Split ideles into infinite and finite factors after the chosen change. Haar uniqueness absorbs any positive scaling into a finite-place Haar measure ρ.
- 285–304. Index principal ideles by Eˣ so their transformed values equal the usual principal embedding. Precompose by conjugate inversion in the dual case.
- 305–326. Carry two extra parameters through a measure-preserving map of product spaces using reassociation and swapping of s-finite factors.
- 327–346. Assume an idele-class sum splits termwise into integrable factors in the infinite part with parameters and the finite part, allowing a fixed multiplicative translation c.
- 347–374. Combine the quotient and principal counting measures, translate by the inverse image of c, then change variables and split. Reindex the sum and use Fubini on the integrable product.

## Lib/SiegelWeil/Tower/LargeSideConstantTerm.lean | 1–899

- 1–26. For even lower source rank define e = rk V − rk W/2. Seek the plane constant term at e+1 from the ordinary cone for e ≥ 0 and dual cone otherwise.
- 27–51. Recall split tame standard data and L♯. The character case leaves an isotropic orbit with a Tate factor in the tower property.
- 52–76. Set adapted source and both splittings. Adding planes increases the half-rank twist by one splitting-character power per plane.
- 77–96. Scalars can move into the finite test function. For an integral standard row parameter show invariance under integral finite target points with the prescribed twist.
- 97–118. Matching gives covariance under the restricted inverse finite point. Its determinant character cancels the action factor since the splitting character is trivial at level.
- 119–136. Form planeDatum with y projected by the dual complement coordinates. Average the large theta integral along the source radical before its Levi point (u,g).
- 137–160. On the zero source slice the lower rows kill K, as do the projected upper rows. Left invertibility would force K zero against dualK K = 1. Thus the slice vanishes for every y.
- 161–180. For a Schwartz vector and x > 0 seek joint integrability of the lower theta kernel on the target quotient and both archimedean cone parameters.
- 181–197. Standard row support gives the imported onto decay bound at exponent zero. With g fixed this costs a single Fock moment uniformly in h. Use the cone majorant at that moment.
- 198–210. Compare the kernel norm with a constant times the integrable majorant. Continuity of the kernel and strong measurability of the cone vector justify domination.
- 211–232. Define lineValue after moving by compact k and applying the selected line map. Its Levi transformation includes the parabolic modulus with exponent rk V + 1.
- 233–254. For even rank and u = 1 or equal lower ranks, separate k and move both Levi points through the line map. Rank twisting identifies the base change.
- 255–272. Combine square-root powers with the modulus. On |au| the remaining exponent is e+1 for true and e for false. Inverting the inverse character leaves ν̃.
- 273–292. With both line values zero at the origin, sum over E instead of Eˣ. Seek equality of the ordinary sum times |a| with the conjugate-inverse dual sum.
- 293–317. Take u = 1. The Levi calculation and full-field Poisson formula identify the weighted sums. Cancel the common nonzero ν̃(a)|a|ᵉ.
- 318–339. Define the zeta integrand by the ordinary sum at au times ν̃(au)|au|ˣ. Either branch should give an expansion with exponent x at its transformed variable.
- 340–359. Principal ideles have trivial character and modulus one. On the dual side Poisson supplies |au| and the transformed power supplies |au|⁻ˣ, recovering the ordinary exponent 1−x.
- 360–385. Package the standard kernel as a continuous linear form on the lower Fock vector. Its integral in h is definitionally thetaLarge.
- 386–405. For adapted splittings choose branch constants before the character. The finite line lemma gives a common Gauss scalar with norm squared the reciprocal product of residue sizes.
- 406–426. Integrality of y survives projection. The finite compact component fixes the datum, leaving the real action. Multiplying the argument by the scale idele cancels the slice normalization.
- 427–451. Define the lower cone kernel, quotient product measure and the precise two-branch factorization of lineValue with the shifted finite factor.
- 452–476. Translate by K = c⁻¹ times the scale idele with c inserted at finite places. The angular product in the cone kernel equals the archimedean base change by the weight law.
- 477–497. For x positive the theta-cone bound supplies integrability. Fubini and commutation of the continuous linear form with the vector integral recover the lower theta integral.
- 498–519. For x in [1,x₁] convergence at both endpoints gives continuity of the integrated kernel via the imported Mellin theorem. Fix a factored datum next.
- 520–538. The finite factor kills the line value at zero on both sides. For input αK seek separation into cone kernel and finite Tate integrand with scalar κ(β)ν̃(K)|K|ˣ.
- 539–560. Split α into its two parts. The finite translation cancels the uniformizer shift. Expand the character and modulus power multiplicatively to obtain the claimed separation.
- 561–584. For even rank, Schwartz data, the factorization and compatible Haar splitting, claim integrability and the product value at x or 1−x when x > 1.
- 585–602. Insert the finite Tate integral and unfold the class sum. Translate by the Poisson variable of u times K⁻¹ so each summand matches the separated formula.
- 603–624. For the endpoint x = 1 require continuity of the global integral as a function of its exponent. The conclusion extends the equality only.
- 625–647. Both expressions are continuous on [1,x+1] by hypothesis, continuity of the cone integral and partial L, and positivity of the shift modulus. Take closure from (1,x+1].
- 648–670. Assume absolute convergence at both x and 1−x for every x > 1. Factor the raw integrand into its exponent-zero value times |au| to a variable power.
- 671–689. For any real x choose R = |x|+2. Then x lies strictly between 1−R and R. The imported Mellin theorem gives integrability and real analyticity throughout. Prepare to evaluate at e+1.
- 690–707. A nonzero unfolding constant works before fixing the character. Assume Schwartz v, the Levi restriction and integrability at e+1. Form the translated datum and weighted ordinary sum.
- 708–728. The Levi law identifies that sum with the zeta integrand. The zero source slice kills the zero-vector contribution after translation. Target boundedness and orbit unfolding give the plane average.
- 729–744. Summarize the aim for integral y. One analytic function should interpolate the constant term and two factorizations with character-independent scalar moduli.
- 745–760. Choose positive C for each side before the split tame character, then ε with those norms before data and points. The factorizations hold for x ≥ 1 at x and 1−x respectively.
- 761–780. Assemble C from absolute unfolding constant, branch line factor and positive unit volume. Obtain the Gauss scalar and finite shift with inverse modulus Q.
- 781–798. Absorb γ√Q and the shift character into ε without changing its modulus. Convergence on both outer ranges supplies the global analytic integral, so unfolding applies at e+1.
- 799–816. Continuity includes x = 1. Split |K|ˣ as √Q times the scale power and Q^(x−1/2). Integrate the cone kernel and collect the factors.
- 817–837. Specialize to x = z+1 for natural z when e+1 equals the appropriate branch argument. The multiplier has norm C L♯(z+1) uniformly over all eligible vectors, rows and points.
- 838–852. Absorb the positive scale power into C and take the complex multiplier from the corresponding branch including L. Its norm uses the residue exponent z+1−1/2.
- 853–872. At e = z use the ordinary cone at z+1, retaining arbitrary u when ranks agree and u = 1 otherwise.
- 873–899. At e = −(z+1) use the dual cone at z+1 because e+1 = 1−(z+1). The equal-rank alternative is impossible. Only positive L arguments enter this deduction.

## Lib/SiegelWeil/Tower/TestVector.lean | 1–419

- 1–25. Use diagonal variables of Hom(H,H) at each place. These positive coordinates read conjugates in the Fock polynomial. Aim for a common vacuum multiple on both sides.
- 26–52. Recall Tate’s test function context and set up a general adapted splitting for the archimedean slice calculation.
- 53–76. Equal dimensions turn orthonormal columns into orthonormal rows. Conjugating the signs by this frame exchanges the isotropic blocks and preserves complement signs in their own coordinates.
- 77–101. Write positive projection as half of identity plus signs. The mixed point La + Iz + Kc is the full frame applied in block order a,c,z.
- 102–123. Restrict that matrix action to a single place. Positive projection should replace both isotropic coordinates by the midpoint and project the middle summand.
- 124–149. Transfer the projection through the frame using the sign identity. With equal outer coordinates the sign matrix acts only on z.
- 150–167. Subtraction is coordinatewise. Orthonormality reduces the inner product of points with repeated outer coordinates to twice the outer pairing plus the complement pairing.
- 168–188. Decompose and project any positive vector to obtain equal outer coordinates. For such a translate of the vacuum compare its slice at a with evaluation at (−a,u,−a).
- 189–215. The slice law and vacuum formula give exponentials. Compare exponents via the sign and inner-product rules. Tensoring a translated vacuum with vacuum extends the displacement by zero.
- 216–240. On positive-coordinate vectors tensored with vacuum, take the difference of the two evaluation functionals. Imported extensionality reduces vanishing to translates by positive vectors.
- 241–261. Recover the renamed polynomial via the tensor formula. Define tateVector by the diagonal monomial at each place and inherit all finite moments from polynomial vectors.
- 262–284. If each sign occurs once, a sign-preserving target acts diagonally. Each transformed diagonal variable receives its own diagonal entry.
- 285–304. The opposite-sign count is one. Target weight minus this count is −m, giving inverse determinant powers through principal minors. They cancel exactly the polynomial scaling.
- 305–325. With empty complement place a on the final line coordinate alone. The two complementary projections on k and l sum to identity.
- 326–348. In either order their contribution to each diagonal is −a. Therefore the rank-two line term should be the vacuum times a Gaussian and conjugate even powers.
- 349–367. Apply the slice evaluation to arbitrary positive-coordinate polynomials. Choosing one recovers the Gaussian factor exp(−Σ|a|²) by the vacuum slice law.
- 368–383. Diagonal coordinates are positive and read −ā. Multiplication over the two indices removes the signs and doubles the local exponent.
- 384–399. For bijective signs state the resulting scalar cone integrand for either model and every real z. Pointwise evaluation alone gives no convergence conclusion.
- 400–419. Compact invariance removes the translate. Nonzero unit coordinates allow phase cancellation against the conjugate powers, leaving norm-square powers times Gaussian and modulus.

## Lib/SiegelWeil/Tower/FunctionalEquation.lean | 1–444

- 1–24. Seek real analytic continuation beyond the Euler range for split tame positive weight. A common test gives both reflected values up to constants. Rank-zero kernels fix the normalization.
- 25–40. State the scope as a real interval and absolute-value comparison. Invoke the large-side and special-vector calculations.
- 41–56. For c > 0 absorb the logarithmic weight into a polynomial, then dominate its product with the Gaussian by bounding −y² + My above.
- 57–79. For positive coordinate exponents the product integrand is continuous and bounded by a constant times the integrable inverse log quadratics on complex units.
- 80–100. Define gammaWeight and its Mellin integral. The classical identification with a Gamma product is left aside.
- 101–119. For k ≤ m at every place and x > −k the effective powers m(w)+x are positive. Expand the idele modulus and Gaussian to apply the product bound.
- 120–138. Strict positivity on all units gives full support and hence positive integral within the convergence interval. Begin real analyticity of the complex-valued inclusion.
- 139–154. Pick x₀ strictly between −k and x. Integrability there and at x+1 permits the imported Mellin theorem, giving analyticity in the interior.
- 155–180. Standard identity data take value one at identity. In rank zero the finite function is a scalar times the box indicator and its operator scales the vacuum by Φ(0).
- 181–198. ThetaLarge is homogeneous in the real-place vector. For a plane over rank zero with both signs aim to compute the special cone integral in either model.
- 199–215. The test integrand is independent of the compact variable. Integrating gives compact volume times gammaIntegral times vacuum. The equality of integral expressions alone asserts no convergence outside the established range.
- 216–237. The vacuum theta value in rank zero is the empty product. With target zero isolate inverse β(det g), Φ(0) and theta of the integrated archimedean vector on vacuum.
- 238–263. The action on the zero Hom space is trivial. For source zero and archimedean vacuum the projection fixes the finite vacuum and leaves α(det g)Ψ(0).
- 264–279. At identity with target zero and archimedean vacuum the kernel is constant Φ(0). Integration contributes the quotient volume.
- 280–303. Seek one analytic function on all real arguments with both branch identities for x ≥ 1. Constants may differ by branch with positive moduli chosen before the character.
- 304–324. Remove the same hyperbolic plane on both sides down to zero. Take the single Schwartz tateVector, empty matrix and identity points. The empty standard datum takes value one.
- 325–344. The remaining theta integral is nonzero by the quotient volume. Multiply it by compact volume to form κ. Both cones now give the identical gammaIntegral factor.
- 345–361. Exponentials of logarithms of positive bases prove real analyticity of the scale and finite residue factor.
- 362–380. For natural k bounded by all integer weights, recast those weights as naturals. Seek Λ on x > −k with weighted norm comparison on 1 ≤ z < k+1.
- 381–395. The reflected point 1−z lies strictly inside. Choose C as the ratio of the two positive products of branch modulus, scale power and gamma integral before fixing the character.
- 396–410. Include the residue factor, ordinary branch scalar and κ in the denominator F. Its norm is nonzero on the open interval. The analytic quotient 𝒵/F agrees with L for x ≥ 1.
- 411–423. Evaluate the dual formula at 1−z, take norms and divide by the ordinary denominator there. The shared κ cancels and the two residue weights stay on opposite sides.
- 424–444. For a positive integer use imported L nonvanishing starting at one. For −k < j ≤ 0 apply the norm identity at 1−j. Vanishing contradicts positivity of C times L♯.
