## Lib/Adelic/TraceFormula/ChangingSigns.lean | 1–411

- 1–37. Import class field sign existence, eigenvalues, CM and marked frame data. Rational GL translates a finite coset and conjugates its attached y, keeping the mark fixed.
- 38–60. Separability, degree and complex splitting give a root embedding of the right size. The chosen numbering thus recovers the root multiset and each mapped root. Interpolation takes the prescribed values at distinct nodes.
- 61–88. Ellipticity here requires an irreducible characteristic polynomial, nonzero rational multiplier, matrix equation and circle condition for Φ. Sign type also quantifies a form meeting the finite Gram condition with positive definite sign-corrected form at every infinite place.
- 89–113. In any permuted order distinct roots give an eigenbasis by the imported diagonalization lemma. Irreducibility gives separability in characteristic zero.
- 114–129. Transfer the similitude into this basis. Multiplying entry ij by root i and using the circle equation forces ν(xⱼ−xᵢ)Gᵢⱼ=0. Thus the Gram matrix is diagonal, without prior positivity.
- 130–152. Polynomial evaluation intertwines with the basis and diagonal map. Positivity means each dᵢq(xᵢ)>0. If dᵢtᵢ>0 factor it as c̄ᵢcᵢ and rescale columns by tᵢ/cᵢ, retaining the eigenvalues.
- 153–188. Cancel ν to identify βc(y)=yᴴβ when yc(y)=νI. Diagonal testing and interpolation show that multiplying β by δ(y) changes ε to εη whenever ηᵢδ(rᵢ)>0.
- 189–212. Every embedding is chosen or conjugate, so conjugate roots extend the circle law. Invertibility and commutation of δ(y) make the similitude condition reversible.
- 213–234. Lifts from Φ to the simple root field distinguish pairs (place,index). Equal places give equal embeddings or conjugates. The latter would force a real CM embedding and the former recovers the index by injectivity.
- 235–248. Evaluate the finite adelic norm congruence at y. The mapped characteristic polynomial vanishes by Cayley–Hamilton.
- 249–278. The circle law supplies a CM root field. Multiply signs over each fiber of lifted places, preserving total product one. Imported class field theory gives x with these signs and a finite idele u with xuū=1.
- 279–299. Represent x, the conjugate root and u⁻¹ by δ,c,g. Nonzero x gives coprimality. Singleton fibers give the individual signs. The root norm gives Xc≡ν for any valid multiplier, and evaluation detects the finite congruence ḡ(c)g≡δ.
- 300–327. Evaluate Xc≡ν by Cayley–Hamilton. Transfer the adjoint identity to finite adeles and through polynomial evaluation, proving the Gram identity g(y)ᴴβg(y)=βδ(y).
- 328–355. Fix P and η globally. If no elliptic witness exists take polynomial one. Else a single witness gives data for all y of polynomial P. Coprimality makes δ(y) invertible and the finite product identity makes U=g(y) invertible.
- 356–368. Reindex forms by right multiplication by δ(y). Both the sign and finite Gram tests now identify type εη at x with ε at Ux for arbitrary F.
- 369–397. Make the polynomial choice per P and mark. Conjugation preserves P and intertwines polynomial evaluation, so the shifts are compatible with rational conjugacy.
- 398–411. Translation on the coset coordinate gives an equivariant bijection, descending to a permutation of orbits. Specializing conjugation to a centralizer element proves commutation with U.

## Lib/Adelic/TraceFormula/FibreIntegral.lean | 1–586

- 1–55. Descent starts with compactly supported locally constant functions. Pull back left/right translation along g↦(jg,jg) for conjugation, inheriting smoothness by continuity at one.
- 56–78. Package evaluation linearly. Local constancy gives continuity and compact support gives integrability for measures finite on compact sets with measurable opens.
- 79–120. Tensor products have support inside the product of compact supports. Fixed-coordinate restrictions use the projection as a left inverse. Compact open indicators are tests since compact subsets are closed here.
- 121–138. Separate a compact set S inside an open U by a uniform right neighborhood. Shrink inside a compact neighborhood to an open subgroup M, closed hence compact there. SM works.
- 139–154. The complement of a relatively compact-open piece in closed C is closed in G. Thicken the piece by this separation without meeting the complement.
- 155–182. Extend each nonzero level by a scaled compact-open indicator. A finite subcover of the support by open fibers suffices to reconstruct the function on C. Extend zero by zero.
- 183–206. Invariance means conjugation invariance and dependence only on C. The compact mean of conjugates preserves this linear functional.
- 207–225. If right translates by j(κᵢk) sum to zero for all k in K, evaluate at (jk)⁻¹x. The sum of evaluations kills all conjugates and so kills their mean.
- 226–249. Right translations in the first variable fixing Ψ form an open subgroup using uniform local constancy of the curried translation with continuous inverse.
- 250–272. Intersect with a given compact open subgroup to get O. Projection of compact support into discrete Γ/O is finite.
- 273–287. Recover Ψ as a sum of tensors of translated O indicators and slices at representatives. Right O invariance recovers the unique matching term and missed cosets give zero.
- 288–308. For a left-invariant linear form supported on Γ×X use this decomposition. Every translated indicator integrates to the same nonzero finite Haar volume.
- 309–325. Integral zero for each y in X forces the sum of the second factors to vanish there by canceling volume. Left invariance removes all shifts before using support.
- 326–355. A slice requires H and C closed, saturation exactly C, return to X precisely by H, and nearby points of C movable into X by small conjugators. Saturation implies conjugation stability.
- 356–382. An image realizes the H integral along (gh,h⁻¹yh) at gyg⁻¹. Local constancy of the whole integrand as parameters vary follows by recovering h from the first coordinate.
- 383–409. Nonzero integral gives a point of support over that conjugate. Images respect scaling, and left translation of the first argument induces conjugation on images.
- 410–429. Vanishing on Γ×X gives zero as an image, since H preserves X. Two images agree throughout C by saturation and thus under I.
- 430–451. Left Haar substitution makes the integral constant on H orbits. Restrict a compactly supported pullback to closed H for integrability.
- 452–472. This integrability gives additivity of images. Two ways of reaching X differ by g⁻¹g′ in H, hence give identical fiber integrals.
- 473–503. For arbitrary choices of conjugators at x, replace locally by the one at x₀ times a small correction. The slice neighborhood property and joint local constancy give local constancy on C without continuous choices.
- 504–538. The descended function is supported over the compact conjugation image of support restricted to closed C. Extend this test to G and use independence to verify the image equation.
- 539–559. Apply I after choosing images. Independence under I, additivity and scaling give a well-defined linear form Λ on product tests.
- 560–586. Conjugation invariance makes Λ left-invariant in Γ and the zero image ensures support on Γ×X. Parameterized Haar uniqueness then kills every image if each Γ integral over an X parameter is zero.

## Lib/Adelic/TraceFormula/CoprimeFactors.lean | 1–812

- 1–53. At a split place aim to kill an invariant distribution supported on the characteristic polynomial AB by a cuspidal test. The plan uses the block slice, Haar descent and a specific lift of the averaged test.
- 54–86. H centralizes ε and N consists of units differing from one by upper blocks z with εz=z and zε=0. Commutation with ε preserves these conditions under H conjugation.
- 87–117. Project hu onto both diagonal blocks and add to recover h. For integral ε and integral invertible hu this recovers integral h and h⁻¹, after rewriting the inverse using normalization.
- 118–145. KN is stable under right N. For g in KN and h in H, gh stays there exactly when h is integral. Compare two factorizations and recover h from an integral product with N.
- 146–171. Given εe=e and eε=ε, the radical element 1+ε−e intertwines ε with e. Recover any such radical conjugator uniquely by square-zero multiplication and unit cancellation.
- 172–210. Encode an image subspace as the set of matrix multiples. Invertible right factors preserve it, left factors transport it, idempotents fix it and permutations carry coordinate projectors accordingly.
- 211–229. In characteristic zero conjugation by 1+ε doubles the upper block, taking m to m². Its inverse is 1−ε/2.
- 230–268. Diagonal images use exactly nonzero coordinates. Valuation-pair Smith form and a permutation send any coordinate space of matching rank to the desired image via an integral unit.
- 269–289. Pull the projector back by this integral unit. Its image matches the coordinate projector, so both fix the other's image and a radical correction aligns the projectors.
- 290–306. Apply to gεg⁻¹. The resulting u in KN satisfies g⁻¹u in H, proving KNH covers GL.
- 307–326. Trace of polynomial evaluation sums over roots with multiplicity by monomial induction and imported trace of powers. Bézout uA+vB=1 gives (vB)²=vB−uvP so Cayley–Hamilton makes p(y)=(vB)(y) idempotent.
- 327–354. Over an algebraic closure p is one on A roots and zero on B roots. Counting multiplicities computes trace as deg A, hence rank in characteristic zero. Neither factor must have distinct roots.
- 355–370. Nonunits in a realized product are nonzero of positive degree. Degree addition permits a nonempty proper coordinate set T of size deg A.
- 371–401. Intersect closed coefficient equations from the universal characteristic polynomial. GL is open in matrices over a complete normed field via the operator norm.
- 402–422. For nearby idempotents e and e₀, ee₀+(1−e)(1−e₀) tends to one, hence is a near-identity unit, intertwining e₀ with e.
- 423–454. Embed local GL continuously at the split place. Strip off the local component, leaving a commuting factor, to lift a local conjugation identity to the finite adelic group.
- 455–494. The block locus X inside characteristic locus C imposes p(y_w)=ε. Polynomial evaluation is continuous and intertwines conjugation. Moving into X is equivalent to membership in C and intertwining projectors.
- 495–525. For p=vB and coordinate ε, H and C are closed. Correct rank gives saturation by KN, return inside X means centralizing ε, and nearby idempotents supply the small conjugators.
- 526–547. Restrict the conjugated test to compact open V in the first variable. The inverse coordinate change sends V times compact support to a compact bound for support.
- 548–571. To realize the KN indicator on the slice for a K-conjugation-invariant test φ, take V=K·ρ(tsupport φ), with ρ the continuous radical map of ε−p(x_w). This V is compact open.
- 572–591. For g=kr with nonzero value, remove k by invariance. At x=ryr⁻¹ the polynomial equals rεr⁻¹ and ρ(x)=r. Thus g lies in V. Outside KN use V⊆KN.
- 592–614. Choose h₀ in H bringing g into KN on the right. Left translation by h₀ turns the fiber cutoff into the indicator of H∩K, so integrating a constant costs its volume.
- 615–648. H preserves X and total conjugation stays fixed along each fiber. Thus the lift has image vol(H∩K)φ. Closed H gives compact intersection, open and containing one, so Haar volume is finite positive.
- 649–663. The modular character takes equal values at m and m², hence equals one by positivity. This establishes right N invariance for inner regular left Haar.
- 664–676. For p(y_w)=ε and prescribed radical translate x=y_wν use the imported polynomial difference intertwiner, then its inverse and split embedding, to realize yν by radical conjugation.
- 677–716. Choose such mᵢ for the canceling translates νᵢ. Outside KN all shifted indicators vanish. Inside, g=ku allows removal of k and commutation of u with νᵢ, leaving precisely the given zero sum.
- 717–752. Each right shift preserves Haar and integrability. Integrate the finite sum to obtain cardinality times the original integral zero, canceling because the index type is nonempty.
- 753–783. Empty characteristic locus is immediate by support. Otherwise choose T and obtain the nonempty translate family from cuspidality. Averaging over K gives ψ with conjugation invariance and the required pointwise zero sums.
- 784–812. Build the block slice and compact lift for ψ. Integrability on sections follows from the product test. Descent kills the volume multiple, and linearity, invariance and nonzero volume give Iφ=0.

## Lib/Adelic/TraceFormula/IsotropicStabiliser.lean | 1–241

- 1–39. With γA=Ar and sA=0, reverse two block factors. Both products are triangular with common first diagonal block r. Equality of characteristic polynomials and cancellation of the monic factor give χ(γ+As)=χ(γ).
- 40–57. If γX=Xr and X≠0, χᵣ(γ) annihilates X. Irreducibility of χγ would force divisibility by the coprimality criterion, hence monic equality by degree. Singular r then contradicts invertible γ.
- 58–80. Define the column span stabilizer by intertwining. Multiplication composes witnesses and inversion uses a polynomial inverse modulo χγ obtained from Bézout.
- 81–111. Hermitian orthogonality is symmetric. A dilation with scalar one fixes X and preserves pairings of orthogonal vectors when applied to one argument, and lies in the stabilizer.
- 112–138. The frame assumes Hermitian invertible J, isotropic X and orthogonal Y with Ye+bXᴴJ=1. Thus Ye acts as identity on A⊥ for A spanned by X.
- 139–161. Taking adjoints and canceling J shows XbᴴJ fixes all vectors orthogonal to Y. Therefore γ stabilizes A iff YᴴJγX=0.
- 162–191. Applying γ⁻¹ in both slots shows A⊥ stable. Isotropy and nonzero X force det X=0, making cγX singular for the reconstruction c. Apply the irreducibility contradiction.
- 192–217. For radical ν put N=ν−1. Nγ kills A, has image in A⊥ by the isometry equation, and sends A⊥ into A by the dilation pairing identity. P=1−Ye kills A⊥.
- 218–241. First add NγP factored through Y and then NγYe through X. Each satisfies the earlier zero product condition since the first update leaves γ unchanged on A. Their sum changes γ to νγ without changing its polynomial.

## Lib/Adelic/TraceFormula/KernelBound.lean | 1–351

- 1–41. Estimate a sum over rational unitary elements using translates of one box at x. Height H is the reciprocal capped minimum of the moved lattice. The goal is uniform in the other argument g.
- 42–61. Left invariance turns each base value times box volume into a constant integral. Dominate by a finite multiple of f over that translate and use countable disjoint union, then positivity on the whole group.
- 62–84. Smoothness of finite translation in each variable gives a common identity neighborhood fixing the test on both sides. Shrink to a nonzero principal level.
- 85–105. For nonempty dimension, distance at most δ≤1 gives norm at most two. Norm of inverse equals norm, so z′z⁻¹ differs from identity by at most 4δ.
- 106–126. The box is the product of these closed neighborhoods across infinite places and an open finite subgroup, hence measurable.
- 127–153. The imported covering bound compares the positive norm-two ball volume with (12D)^(2n²) copies of radius 1/D for D≥1. Multiply over f places and the open finite subgroup for a fixed nonzero lower bound after scaling.
- 154–185. Rational GL is countable. For t=x⁻¹γx integral and close to one, t−1 has integral finite entries and operator norms at most 1/((b+1)H²).
- 186–200. In moved coordinates γy−y is obtained by applying t−1. For lattice y of length ≤bH this difference lies in the lattice with length strictly below 1/H. It must vanish.
- 201–219. Imported short basis supplies uniform b. Fixing every column of its invertible matrix makes γ the identity.
- 220–246. An intersection of two translates g⁻¹γxB would make x⁻¹γ′⁻¹γx=z′z⁻¹ integral and sufficiently close after shrinking radius by four. Thus γ=γ′ independently of g.
- 247–279. Define the majorant as absolute finite test times the inverse Ath power of the product of infinite norms. Right invariance and submultiplicativity compare it to its right shift by a box element at cost 2^(fA).
- 280–300. For A>8n² imported decay gives integrability at each infinite place. Product integration combines these with the compactly supported continuous finite test.
- 301–327. Take A=8n²+1, d=2n²f and D=cH². Choose a fixing level, separation constant and scaled volume lower bound v. The comparison factor times the integral is finite.
- 328–351. The sum times box volume is bounded by that finite quantity. Multiply by the cover count and divide by nonzero v in extended reals, then convert the finite ratio. Dependence on x is H^(2d)=H^(4fn²).

## Lib/Adelic/TraceFormula/Convergence.lean | 1–482

- 1–54. Import cuspidality, stabilizers and the majorant. A finite bound on the sum of extended norms bounds the norm of the sum. For n positive, B≥13n³ leaves at least 4n³ above 8n²+1.
- 55–90. The weighted term evaluates k⊗φ at g⁻¹γx. Polynomial restrictions use indicator weights at g=x, including the irreducible set. Partial kernels sum over arbitrary selected rational points.
- 91–112. Test continuity and measurable k give joint measurability. Reindex γ by left multiplication to transfer stability of the selected set to invariance in g.
- 113–142. Left finite invariance of φ gives right level in g. Right convolution there fixes each term because the infinite pair becomes k(h)k(h⁻¹y) and k is idempotent.
- 143–168. A uniform absolute bound in g at fixed x times integrable |k| dominates the summed convolution integrands. Exchange sum and integral and apply termwise reproduction.
- 169–182. Read the algebraic isotropic frame from cusp data. For δ≥1 height H is at most δⁿH.
- 183–213. The norm product N≥1 turns decay into the B-majorant estimate. Where φ is nonzero, rN≥1 and A+j≤B give an extra factor rʲ relative to the A-majorant.
- 214–255. With A=8n²+1 apply this on any chosen Z, using zero elsewhere. Pull the nonnegative constants out of the extended sum and apply KernelBound to obtain C rʲ Hᵈ with d=4fn².
- 256–293. Set j=0 and r=1 for B>8n². Finite extended norm sum gives summability, specialized at the stronger threshold for general subsets and polynomial selections.
- 294–318. For a size δ cusp frame seek a sharper bound on elements moving its isotropic span. Use compact finite support and the imported nonzero pairing estimate.
- 319–342. A mover has some nonzero pairing between a moved isotropic column and an orthogonal column by the stabilizer criterion. Length product ≤δ gives 1≤(cδ)ᶠN. With j=4n³ the bound becomes C′(δⁿH)ᵈ.
- 343–373. Imported cusp alternative fixes κ=δⁿH. For δ≥1 use ordinary height control. For δ≤1 irreducibility forbids stabilizing the nonzero isotropic span. The absolute sum is therefore uniformly bounded using decay alone.
- 374–410. For stabilizers filtered by any polynomial set S require a cusp kernel, a finite fixing level J and radical coverage. The rational radical preserves this set by subgroup cancellation and preservation of characteristic polynomial.
- 411–430. The partial kernel in g is measurable, bounded by CHᵈ, of level J and fixed by convolution, hence continuous. Imported decay under radical coverage for such an invariant function gives factor (δ/δ₀)^(nd) at x. This controls the norm after summing.
- 431–463. Choose a fixing level and the corresponding cusp alternative, and a common maximum covering both regimes. The low-height case follows directly from the absolute bound in terms of H.
- 464–482. Split by stabilizer membership using pointwise summability. Add the norm bound for stabilizers and the absolute estimate for movers. This gives a uniform bound on the norm of the sum for all x,S.

## Lib/Adelic/TraceFormula/ReduciblePolynomials.lean | 1–260

- 1–35. Combine global convergence of a real cusp kernel with local descent for cuspidal finite tests. Polynomial parts are quotient integrals.
- 36–54. A monic nonirreducible polynomial excluding proper powers cannot be a unit. Split off the maximal positive power of a monic irreducible divisor. The coprime monic remainder cannot be one, which would give irreducibility or a forbidden power.
- 55–80. Conjugation via the product of the finite base frame and x_fin shows that the polynomial at each finite place is the mapped rational polynomial.
- 81–104. Simultaneous conjugation reindexes the sum without changing the selected polynomial. Thus the measurable sum is invariant under rational left translation.
- 105–137. For a cusp kernel with B≥13n³ the uniform norm bound on the sum gives integrability over finite quotient measure. This and pointwise summability justify the linear form in φ.
- 138–152. Integrability and summability move a finite sum of singleton parts inside both operations. Each γ has just one polynomial.
- 153–176. Over the countable polynomial ring direct finite subsets by inclusion. For fixed x, membership eventually holds for each γ and the full summable norms dominate the terms.
- 177–184. Use the uniform bound on the summed functions for dominated convergence of quotient integrals. Finite additivity then proves HasSum over polynomial parts.
- 185–203. Conjugating φ by g moves x to x(1,g). Rational invariance and measurability allow the right-translation identity for orbit measure.
- 204–220. If the finite test vanishes throughout one local polynomial fiber then every singleton summand vanishes by the mapped polynomial formula.
- 221–245. A nonzero contribution forces a point on the w′ fiber with nonzero test, so R is monic and the simple-zero hypothesis there excludes proper powers by an imported lemma. A nonirreducible R must thus have a coprime nonunit split.
- 246–260. Map this split to the completion at split w. Both nonunits and coprimality persist. The invariant singleton functional only sees that fiber for all tests, so local cuspidality at w gives a contradiction. No distinctness assumption on w,w′ appears here.

## Lib/Adelic/TraceFormula/OrbitalUnfolding.lean | 1–651

- 1–47. Link the level kernel, spectral trace and orbital integral. Frames allow comparison across spaces. Triple convolution later tests which orbital integrals can contribute.
- 48–78. Take the full partial kernel at (g,x⁻¹) with level indicator. The height bound for B>8n² gives bounded measurability in g. Reproduction, rational left invariance and level give a form via imported convolution machinery.
- 79–95. Invert rational indices, use e(y⁻¹)=conj(e(y)) and inversion stability of K. The embedding equivalence rewrites the conjugate form as the Γ kernel at xγg.
- 96–137. Frame classes are marked triple orbits with trivial mark and right U(1) cosets for the identity matrix form. Equality means a rational z transports the finite coset and conjugates y′ to y. Signed classes impose polynomial R, multiplier one and singleton identity Gram condition.
- 138–157. Orbital integrals integrate one term modulo its embedded rational centralizer. Class integrals sum polynomial-filtered term integrals on the original quotient over one frame fiber.
- 158–187. Compose Gram changes for two orthonormal finite frames. Faithfulness of the finite map equates coset transport with zᴴJz=β. Within one space, frame equality is precisely rational unitary conjugacy.
- 188–205. At infinity the embedded matrix is its Φ image in the given frame. Selecting the element’s own polynomial gives the orbital integrand.
- 206–237. Rational centralizer translation fixes the conjugated argument. Test continuity gives measurability with measurable k. Nonzero class contribution requires some rational isometry there with exactly polynomial R.
- 238–263. For the form F with conjugate the level kernel, the level indicator integrates to positive volume. Integrability of e times this indicator and boundedness of v justify unfolding their Petersson product to the full group.
- 264–274. Translate by g, remove finite translation on K using the level of v, separate the product integral, and use e reproduction. Thus ⟪F,v⟫=vol(K)v(g).
- 275–297. At B≥13n³ expand F in the orthonormal basis and conjugate its evaluation at g′. This yields vol(K) times the sum of bᵢ(g)conj(bᵢ(g′)).
- 298–332. For one group element in a, shift g by its finite action. Induct by addition and scaling in the group algebra using summability to obtain the kernel for a⋆1_K, acting on the first basis factor.
- 333–357. Assume T realizes a on level forms. Use imported finite dimensionality and integrate on the diagonal. L² pairings justify the finite sum, which becomes vol(K)tr(T).
- 358–379. For irreducible R the sum of norms is bounded by the uniform irreducible estimate and hence has finite lower integral over the finite quotient. Only decay of k is needed here.
- 380–396. Add measurability to integrate termwise and group integrals fiberwise by frame class, obtaining HasSum.
- 397–427. Terms transform equivariantly under conjugation and simultaneous rational translation. Apply imported orbit integration with frame fiber the orbit and centralizer the stabilizer, proving both integrability on that quotient and equality with the class integral.
- 428–453. In distinct diagonal coordinates a commuting matrix is diagonal by the off-diagonal entry equations. Hence each selected row of the diagonalizer scales by a scalar under right action.
- 454–474. For nonzero Q, unit multiplication preserves positive norm. Bound the logarithmic increment by the norm ratio then the right factor norm. Applying the same to its inverse gives the absolute bound.
- 475–511. Triple measure uses the centralizer quotient and two real Haar factors. For c=x⁻¹γx take z=u⁻¹y⁻¹c∞ and multiply e(y)e(u)e(z)φ(c_fin). Rotation sends (x,y,u) to (x(y,1),u,z), cycling the e factors. The product is centralizer invariant and measurable for measurable e.
- 512–541. Assume f measurable, centralizer invariant and integrable before and after rotation. Decompose rotation into right translation of x and a Haar-preserving change of (y,u) depending on the translated x. The resulting integrand still respects the centralizer.
- 542–551. Fubini, the right-translation identity on invariant quotient integrands and skew product integration preserve the integral.
- 552–585. For irreducible γ and measurable weight bounded by N(y)N(u), use the orbital integral for N⁻ᴮ, integrable by unfolding, and two integrable moments |e|N^(B+1).
- 586–606. Since c∞=yuz, submultiplicativity gives |e(z)|≤C(N(y)N(u))ᴮ/N(c∞)ᴮ. Including the weight yields exactly that integrable product bound.
- 607–618. Fubini allows iterated integration after a measure-preserving substitution on the real pair.
- 619–651. For integrable weighted products compare b(x,yu) with b(x,y) via (y,u)↦(u,u⁻¹y) on the first. Convolution idempotence collapses different pairs of factors to the same double kernel.

## Lib/Adelic/TraceFormula/TraceComparison.lean | 1–712

- 1–82. Import Landherr, orbital unfolding and formal degree. Compare geometric sides by removing irreducible off-circle terms, matching elliptic terms and using the finite test to remove the rest.
- 83–105. If a rotates to b, both weighted kernels are integrable, e and a measurable, and a centralizer invariant, the triple rotation identity equates their integrals because the kernel itself rotates unchanged.
- 106–133. Suppose measurable H changes by a bounded increment under right action, by ℓ under left γ, and by constants under the centralizer. The three increments on x∞, x∞y, x∞yu, γ∞x∞ telescope to ℓ.
- 134–145. The product norm is at least one. Weighted integrability applies directly to the unweighted kernel and the first two increments. Subtraction from ℓ times the kernel gives integrability of the third.
- 146–157. Convolution twice recovers the orbital integral. Weighting by the first two increments together is weighting an increment at yu, with the same integral as at y. Hence the second weighted integral is zero.
- 158–174. Centralizer shifts cancel in differences. Rotation takes the first increment to the second and the second to the third. Their equal integrals all vanish, proving ℓIγ=0.
- 175–198. For irreducible γ diagonalize its framed matrix at a place with an off-circle root using the distinct numbered roots. Select the corresponding nonzero row Q of the diagonalizer and put H(y)=log‖Qy_w‖.
- 199–222. A scalar acting on this row is nonzero for invertible elements and shifts H by its log modulus. Commuting matrices act this way. Right increments satisfy the product norm bound. Cancel ℓ=log|r|≠0 for γ.
- 223–239. Every nonzero class contribution would unfold to such a vanishing integral, so uniqueness of the class sum kills the off-circle polynomial part.
- 240–252. Unit norms for all numbered roots of the irreducible polynomial of a rational isometry give ellipticity of multiplier one.
- 253–276. Given a conjugation to (t,y) and a finite cutoff summing to one along rational centralizer orbits after this change of variables, insert it into the orbital integral. Left translation separates the finite weighted integral and real orbital integrals.
- 277–312. For sign type s∘σ⁻¹ interpolate at the roots ordered by σ. Each diagonal Gram entry then has sign sᵢ, enabling normalization of an eigenbasis. Combine these bases with finite x to construct W having the required torus components.
- 313–344. Equal finite conjugation on the rational GL centralizer transfers isometry membership using the Gram criterion. Both inclusions identify the finite centralizer images. Group isomorphisms transport centralizers.
- 345–373. Fix a positive representative and its definite space W₀. Take a counting cutoff for its finite centralizer image intersected with the containing discrete rational image. This defines a finite-place integral c independent of subsequent s,V,l,σ.
- 374–390. Construct W with prescribed signs. Imported Landherr under the root-of-unity hypothesis identifies W with V of the same signs and transports y to γ in the requested class. Equal finite conjugation identifies y and its centralizer images with those from W₀.
- 391–418. Reindex the cutoff sum via injective embeddings and the isometry to get a cutoff on V. Irreducibility survives conjugation. Unfold and split the class contribution as real product times c.
- 419–453. For total products one apply ChangingSigns to ε′⁻¹ε with trivial mark. Multiplication by Z(y) transports representatives, its inverse gives surjectivity and commutation preserves finite conjugation on the full centralizer.
- 454–463. Each place has the same sign product after reordering. Raising it to the even number of infinite places gives one.
- 464–495. Choose representatives for the all-positive classes. Sum their finite-place constants by tsum, transport the classes to each order, and pull out the common real product. The equality uses reindexing and scalar multiplication of tsum without separately proving summability of these constants here.
- 496–520. Class membership for an elliptic representative is exactly positivity of its own interpolated form. Transport from any witnessing representative via rational Gram congruence and polynomial intertwining.
- 521–542. Map the adelic Gram equation to an infinite place and express the diagonal eigenbasis form by congruence from the sign matrix.
- 543–565. Diagonal entries are real nonzero by Hermitian invertibility, each requiring a unique correcting sign. Normalize and apply imported Sylvester inertia to write those signs s∘τ. Left multiplication by τ identifies successful σ with the stabilizer of s.
- 566–575. Conditions are independent across places, hence the count of acceptable families is the product N of sign-stabilizer sizes.
- 576–602. FormalDegree 583–590 supplies its second conclusion at each injective torus point. Distribute the product of permutation sums over all families. The common factor (−1)^#oppositePairs has even total exponent, giving N times the product of conjugate compact characters.
- 603–630. For irreducible R with unit-circle numbering take the shared finite constant, the signed subsets and the convergent class sum. Each stabilizer contains identity so N is nonzero in ℂ.
- 631–654. Each nonzero class contribution has an elliptic representative and is counted N times. Zero classes need no count. Sum the restricted class sums over finitely many orders, substitute the matching formula and local identity, and cancel N.
- 655–681. Compare operators induced by common a on two level spaces with common doubled parameters satisfying both gap conditions. Require a primitive 5040th root, evenly many infinite places, rank at least two and both finite tests on a⋆1_K.
- 682–700. Rank makes B=10n⁵ at least 13n³. Imported product kernel construction gives cusp kernels. For each polynomial the unit-circle irreducible branch has the same character expression on both sides, the off-circle branch vanishes, and the remaining branch uses finite cuspidality and simple zero.
- 701–712. Identify each volume-scaled trace with its geometric side. HasSum and termwise equality compare them, and the common positive level volume cancels. The next caller CuspidalComparison 85–110 supplies an auxiliary place and cut level to enforce the support condition.

