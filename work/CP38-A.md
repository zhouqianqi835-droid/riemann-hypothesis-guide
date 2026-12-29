## Lib/Adelic/Landherr.lean | 1–600

- 1–33. Route from a quadratic norm calculation to rational frames and then splitting unitary cocycles. The latter uses a nonidentity generator at prime degree.
- 34–65. A Space includes its adelic normalization, so comparing signatures presupposes the finite frame. The first norm lemma asks only for local closure and total positivity.
- 66–99. If −1 is square use the explicit difference of squares. Otherwise separate zero before invoking imported Hasse for the quadratic field. The 5040 hypothesis gives i, and half traces of x and xi give a norm decomposition.
- 100–132. A conjugation-fixed finite unit is a star product by an imported result. Injectivity upstairs identifies its downstairs coordinate and adelic norm closure applies. The next claim allows different exceptional places for p and q.
- 133–161. Work in any field with m² = qp − B². For split or degenerate quadratic algebra use constants from the base. At a chosen place patch q⁻¹ on the conjugate closure with p outside to get a real unit.
- 162–190. Multiplying by the norm of (B,m) turns q⁻¹ into p where needed. Continuity transports local closure and multiplicativity keeps the approximants sums of squares.
- 191–220. Solve 1 + σa = b with equal norms separately at infinity and finite places. An idempotent patches a common divisor d of x(1−x) and 1+x. Their combination is 2, so d is invertible.
- 221–250. Both e and its star enter the equal-norm brackets, with no equality between those idempotents needed. Positivity and valuation one at finitely many places cut out an open neighborhood of one.
- 251–280. Approximate an adelic representative by a rational vector plus an error away from the prescribed places and their conjugates. Hermitian symmetry puts the value in the real field and positivity forces it nonzero.
- 281–310. A second vector avoids nonunits of the first. CM restrictions give total positivity. Separating coefficients of two squares in the quadratic algebra gives the norm equation and pr + qs = 0.
- 311–341. Pick α = p + iq and β = ir − s, so their mixed product is real. Subtract the symmetric cross term B in the coefficient of u, yielding norm one. Record the shear identity with both eigenvector equations.
- 342–370. Project off w by subtracting cJwwᴴJ from J. Adjust A along w so its only pairing is c at j. Since the projected form kills w on both sides the full Gram matrix gains just that diagonal entry.
- 371–400. Induct over selected columns allowing degenerate forms. The signed column has norm one for cJ, yielding rational w. Remove j from the row of pairings with w before shearing.
- 401–431. Shearing adds crᴴaᴴar while projection subtracts crᴴbᴴbr. Equal norms give the smaller adelic frame, then induction and rational projection restore j.
- 432–460. Compare each Space to signedSpace by taking the ratio of adelic frames. The full diagonal Gram is invertible, so the rational matrix is a unit. Compose the first change with the inverse second.
- 461–490. Moving the point by V.x⁻¹ a W.x preserves the standard form and implements conjugation of embedded rational unitary matrices. Introduce the ordered Galois product.
- 491–517. Cayley–Hamilton makes the radical evaluation N nilpotent. Normality makes NᴴN nilpotent, and complex trace positivity forces N = 0. Prime order turns single-generator invariance into descent.
- 518–546. The same powers argument descends fixed finite adeles. The unitary Hasse claim needs both twisted norm one and a finite adelic splitting, with the root assumption downstairs.
- 547–573. Forget unitarity to apply imported matrix Hilbert 90 at level one. The two splittings imply u⁻¹g descends adelically. Unitarity of s separately shows gᴴg descends rationally.
- 574–600. Lift each complex embedding for infinite isometries and use the descended finite matrix for the finite one. Landherr supplies a rational right correction l making gl unitary while preserving sσ(gl) = gl.

## Lib/Shimura/TraceFormula/DefiniteTrace.lean | 1–607

- 1–35. Distinguish the general weighted trace, finiteness of signed classes and the later marked expansion requiring regularity. The definite support condition is imposed on equivariant functions.
- 36–69. Neatness controls stabilizers fixing the sign datum. To factor the identity through evaluations, start with the operator summing ρ γ over each finite transport set S g.
- 70–100. Left multiplication reindexes the transporters and right K leaves their set unchanged. Emptiness ensures vanishing on D. Specify the trace term for T after reconstruction J and evaluation.
- 101–126. Move evaluation across the trace to W, expand the group ring support, and group by γ. Preservation of K by σ identifies the contributing g by the coset r⁻¹σ(eγ)σ(r)K.
- 127–154. The general theorem assumes an injective realization with the full stated range. That equality permits lifting the transporter sums to J i taking values in M.
- 155–181. Each transporter reproduces ψ(g) by equivariance and level invariance. Off D the weighted count is one, on D ψ vanishes. This gives a finite surjection and a trace decomposition by linearity.
- 182–211. For an invertible self-adjoint matrix use continuous functional calculus of √|x⁻¹|. The resulting congruence has scalar function x/|x| on the spectrum, hence is unitary.
- 212–240. Compactness in adelic GL requires bounds for the inverse too. Complete each finite frame by such complex congruences and express its Gram matrix with unitary infinite components and scalar finite unit.
- 241–267. Entry bounds cover both Gram and inverse. Two frames for the same β in one V coset have ratio in GU ∩ V, enough for equality of classes after rational left translation.
- 268–297. Openness makes the compact finite projection meet finitely many V cosets. At a place away from the base, positivity supplies invertibility and excludes every isotropic index in the imported Mahler reduction.
- 298–325. The dual basis Y puts β in the finite list and Y⁻¹x in the compact projection. This witnesses existence for the chosen representative and yields the same double coset as x.
- 326–355. Define definite forms by intersecting rational equivariance, vanishing on the complement of definite frames and right principal-level invariance. Use right translation for the Hecke representation.
- 356–384. The Hecke element's fixedness preserves level and its support span preserves equivariance and the frame condition. Definite classes select double cosets by the chosen representative.
- 385–410. The nonzero level supplied by neatness permits the open congruence subgroup finiteness argument. Label a right coset by y and the chosen frame and express membership via g⁻¹yxⱼ.
- 411–438. For sign one every rational stabilizer fixes the mark, so neatness makes the labels unique. Existence of labels for definite frames uses double coset decomposition and frame invariance in both directions.
- 439–466. Send (j,y,μ) to the orbit marked by y⁻¹. Equality forces the transporting element to be one from the coset coordinate. The coefficient uses y while the weight sees the polynomial of y⁻¹.
- 467–496. A contributing orbit must have definite frame and can be moved by γ⁻¹ into the chosen list. For fixed j injectivity in y pulls finite coefficient support back to a finite set.
- 497–521. Finite marks and classes now give finite orbit support. The first trace formula with finite W uses arbitrary Hecke elements and unit weights.
- 522–550. Construct S j g as a finite subsingleton. Off definite frames it is empty, and at a definite frame exactly one class has a singleton. Set both twists to identity.
- 551–579. Apply the general result, replacing the finite outer sum by finsum. Its dimension conclusion needs only the identity element. The marked version additionally assumes a character expansion at separable polynomials.
- 580–607. Restrict the orbit sum to its injective parametrization and curry using finite support. For nonzero coefficients regularity gives separability for y⁻¹, so the character expansion produces tr ξ(y).

## Lib/GaloisRep/BaseChange/CongruenceLevelMatching.lean | 1–900

- 1–36. Construct levels whose indicators match on arbitrary sets of places above the base. Keep the support of the cocycle equation separate from the requirement that the splitting element be trivial elsewhere.
- 37–65. Change coordinates to Y with image v(g−1). Shifting the characteristic polynomial by X+1 and scaling its coefficients proves τ-fixity by injectivity when σ fixes v and the original polynomial.
- 66–96. If −C satisfies a monic equation, its reversed characteristic polynomial lifts by integral closure. Comparing values at m and 0 yields determinant congruence modulo M. Composition transfers polynomial divisibility to arbitrary matrix sizes.
- 97–125. Unitarity and av² = v yield the star identity for the new coordinate. For indicators, norm stability and γ ∈ L implying a ∈ L give both value matching and a⁻¹δ membership.
- 126–154. Specify a universal inverse and twisted product relation at all matrix roots B. Require profiniteness, integral closure, tameness twice, a fixed c with invertible skew difference, and compatibility with star.
- 155–180. Check the relation on Y after embedding, then apply imported twisted root existence. Divisibility transports annihilation to B′ = v(B−1). Specializing exponents to zero and one gives the required split.
- 181–207. Apply the determinant lemma separately to z and z′ via characteristic polynomials of their negatives at Y. Taking determinants in the evaluated inverse equation proves the congruent elements are mutual inverses.
- 208–239. One g in L with fixed polynomial and invertible lift will supply a root for every γ of that polynomial. D must admit units with both directions congruent to one. Define substitution q.
- 240–268. The proposed q(1+mz) meets the support condition since um = m. The determinant lands in D, and q intertwines twists since σ fixes v. Apply the star identity to get the norm quotient.
- 269–293. Multiply the quotient equation by v and the adjoint inverse, then expand the product to exhibit an integral lift of v(a−1). Only the u component needs cancellation.
- 294–320. The combined abstract result assumes L stable and defined by integrality of v(g−1). Aim to lift the cut-down unitary to O, separately yielding splitting and matching of indicators.
- 321–347. From mv = u, uv = v and m = uM deduce idempotence and uniqueness, giving star and σ invariance. Injectivity lifts cutAt s to the unitary 1+mY. Stability keeps norms in L.
- 348–370. Both inclusion and cutting commute with twists, hence norm one lifts. Imported level Hilbert 90 gives t = 1+mW. Its image belongs to L, is identity off u and solves the equation on u.
- 371–400. Indicator invariance uses subgroup cancellation. Either side's support supplies a g in L, so the single-polynomial argument applies. Introduce base change over places and their conjugates.
- 401–430. Unramified for this step asks for proper inertia upstairs and μ trivial on local unit norms. Downstairs this is required at every place above w.
- 431–459. Matching levels package openness, σ stability, splitting and the paired indicators. A base change family also has integral bounds, full pullback inside H and maximal local levels under two good-place tests.
- 460–487. Star transports inertia by commutation. For a local unit norm z use the step relation on z star(z) and the conjugate-place hypothesis on star(z) to deduce μ(z) = 1.
- 488–517. The continuous patch adeleOneOn replaces entries by one on A and preserves inverse pairs. Conjugate transport covers every place counted by placesAbove.
- 518–550. A compact family of integral multipliers and unit ideles outside the open norm kernel gives a uniform neighborhood. At zero use closedness of the kernel to check components, which are trivial off A.
- 551–577. Repeat compact exclusion for integral matrices and points outside H. At zero, lifting each w in S to u outside A and using local injectivity forces g trivial on S.
- 578–606. Local congruence asks for integral GL and integral k(g−1). If k inverts an integral m, the latter condition alone on a conjugation-stable set suffices.
- 607–638. Multiply by m for integrality of g, then use the transposed entry at the conjugate place for the inverse. Verify integral closure placewise and restrict adelic maps to integral adeles.
- 639–668. Moving a place precludes inertia. Map an integral adele with unit skew difference up from E to obtain a σ-fixed witness. Prepare σ stability of the local level.
- 669–700. The masked k(g−1) transforms entrywise and integrality is preserved and reflected. These same entries realize openness by continuous preimage.
- 701–730. Lift integral entries and choose the fixed support idempotent e. The multiplier ek inverts em on e. Two integral inverse witnesses give unit ideles, so the assumed congruence puts them in the kernel. Take e = 0 for zero-level tameness.
- 731–756. Apply the abstract theorem to integral adeles with M = m and supported level em. This gives the matching structure. At places where k is patched to one the level is all integral GL.
- 757–788. For the full pullback recover integrality downstairs and use Y = k(g−1) upstairs to invoke the congruence implication into H. Next require vanishing at certain totally ramified divisors.
- 789–818. Use the norm of the ideal of σx−x as nonzero C. A trace-one integer and enumeration by powers verify the orbit sum and period. Restrict trivial action modulo an adelic prime to integers.
- 819–845. A nontrivial power generates the full group, forcing inertia and C in the contraction. This makes it a place. Reduction vanishing lifts to membership of m in the original prime via the kernel contraction theorem.
- 846–873. Pick A above unramified places avoiding the conjugate closure of the exceptional set for H. Choose N to meet both uniform neighborhoods at NC and patch NC and its inverse to one on A.
- 874–900. Fixed multiples em are tame since totally ramified divisors of C lie off A. Assemble the congruence family and check maximality using avoidance of both exceptional sets when H contains maxCompactAt.

## Lib/GaloisRep/BaseChange/StepMatchingPairs.lean | 1–590

- 1–35. At split matched places seek a family stable under simultaneous Hecke action. Pick one place over each conjugate pair to separate the varying function from the remaining integrality conditions.
- 36–68. The one-sided criterion needs μ trivial locally, no conjugate pair in T, positive product length, z equal to one away from T and norm congruent to X modulo P above T.
- 69–101. Check the support equation coefficientwise. On a unitary matrix of polynomial P the twisted product evaluates to g cut to the direct preimage of T by Cayley–Hamilton and stability of that preimage.
- 102–130. Invertibility gives coprimality of the product and hence of its zeroth factor. Bézout gives an inverse for arbitrary annihilated matrices. Local triviality or component one places the determinant in the closed norm kernel. Check the quotient on three regions.
- 131–161. At u above T the adjoint uses star u where z is one, yielding the quotient explicitly. Hecke transport assumes a spherical vector also fixed by all elements supported at the other lifts.
- 162–190. The completion map transports integral GL exactly. Compare local embeddings by their ratio, which is identity at u and star u and away from the entire fiber and its conjugate.
- 191–217. The ratio fixes the vector. Surjectivity lifts a uniformizer so valuations and basic double coset indicators agree. Define stability for all indices j conditional on both places being split.
- 218–245. The desired family includes the paired indicators, matches everywhere and admits one stable lift per w. Encode the unordered pair by belowPair to allow S to contain both sides.
- 246–275. Choose representatives bijective to the image of belowPair. Surjectivity covers each w up to star and injectivity forces distinct restrictions. Splitness prevents a selected place and its conjugate both occurring below V.
- 276–304. Deduce equal conjugate closures. Transport integrality of a base-changed element via the common downstairs place, and of a Galois iterate via comap at the corresponding power.
- 305–333. Free Galois action on u gives local surjectivity by taking the norm of an adele equal to y just at u. Define the leftover lifts and two-sided invariance under the level at V.
- 334–364. Pair F restricted downstairs with the pointwise product of F and the leftover-level indicator upstairs. Integrality on selected and leftover places covers their conjugates by unitarity.
- 365–399. Prime degree enumerates Galois elements by powers. Selection and freeness ensure precisely one action carries a given lift into V when such an action exists. Choose 1 + idem V (X−1) for every polynomial.
- 400–430. Full-level stability gives twisted invariance. Above a selected base place transitivity supplies the unique factor X in the twisted product. Apply the one-sided lemma with local μ triviality.
- 431–461. The quotient equals γ at V and identity at the remaining lifts. Right invariance gives equality of values. Nonzero twisted support makes δ integral on remaining lifts, so the norm tail is integral at V and a⁻¹δ lies in the full level.
- 462–489. For Hecke stability allow u over either side via V's conjugate closure. Integrality at V implies integrality at u. Left invariance gives sphericality. Begin uniqueness above the chosen base place.
- 490–516. Mixed cases violate one-sidedness. Hecke translation preserves both invariances by commutation on spherical vectors and direct expansion. Other lifts act trivially on V, permitting the downstairs comparison.
- 517–540. Neither u nor its conjugate is among the leftover lifts by uniqueness. Thus the local translations preserve their level indicator, which factors out of the Hecke sum.
- 541–567. Choose V for arbitrary split matched S and transfer the level by equal conjugate closures. The indicator at V is bi-invariant. On base-changed points integrality propagates through each fiber.
- 568–590. Factor the upstairs indicator, apply matching, and pick either v or star v for each w. Matchedness supplies the free action for the local surjectivity required in Hecke stability.

## Lib/GaloisRep/BaseChange/GlobalRoot.lean | 1–1015

- 1–33. The global objective is a rational polynomial w and adelic correction c controlling x = wzσ(c) at every unitary matrix killed by the radical. IsRootQuotient is an equation even before invertibility.
- 34–63. In a CM field symmetrize w = x star(w) by a principal multiplier. Choose z giving nonzero z + x star(z), with the skew-difference witness for x = −1.
- 64–90. Multiplication by the conjugate of that nonzero scalar gives a sum with its star. For g, identify the norm to its fixed field with the product over powers using the subgroup equivalence.
- 91–120. A totally positive principal idele equal to the norm of t gives local closure at every finite place. Cyclic Hasse supplies z of the desired norm and idele Hilbert 90 splits z/t.
- 121–151. Conjugation preserves the fixed field K containing CM base E. The twisted problem assumes L generated by x over E′, gx = x and μ kills the norm of u. Embed all fields compatibly.
- 152–179. Lift x into K. Pull the norm equation downstairs by injectivity, symmetrize by y and use imported CM splitting to write yN(u) = aw star(w). Select characters defining the two cyclic extensions.
- 180–208. Norm transitivity and triviality on principal ideles let the step criterion factor N(w) over E. Artin compatibility puts the representative in the kernel cutting out E′. It already fixes x.
- 209–235. Generation therefore fixes L, making w principal times N(s). Compute N(s star(s)/u) as principal and use total complexity for positivity. The resulting coboundary leaves a product of star pairs.
- 236–269. Unitary matrices are star-normal. Transport root quotients by unitary conjugation using polynomial semiconjugacy and the equality of adjoint and inverse.
- 270–300. A star-compatible ring map transports quotients. Invertibility of z(γ) gives the unique quotient by right cancellation, and commutation with its adjoint proves unitarity.
- 301–330. At a common γ the mixed adjoint and polynomial commute, allowing multiplication of quotient equations. For orthogonal support idempotents intersect levels and use support inclusion to access both matching hypotheses.
- 331–360. Multiply roots, preserving off-support identity and subgroup determinant. The polynomial norm factors by commutativity, and the cut matrices multiply without a cross term since uv = 0.
- 361–389. Restrict the combined quotient to each idempotent using star invariance. This gives both matching clauses. For twisted norms compare two ordered products via an inductive quotient that starts at one.
- 390–416. Apply σ, conjugate back by c and multiply by a. The same transport preserves invertibility. Uniqueness at length p identifies the quotient with γ, giving N(c) = γ N(a⁻¹c).
- 417–444. The global argument splits into factor fields, orbit transport and gluing. If v(γ) inverts γ, adjoint on polynomial values is conjugating the coefficients then composing with v.
- 445–470. Complex unitary spectrum puts roots on the unit circle. Distinct normalized prime factors are coprime over the field and stay coprime after mapping, so ideal CRT provides simultaneous congruences.
- 471–500. The product of those mapped factors divides any difference vanishing modulo each. Equality after evaluation needs annihilation by the radical. For finite permutations pick a representative via the periodic orbit.
- 501–530. Positions are unique below the minimal period and advance modulo that period. To transport full-period solutions take successive T iterates of the representative's witness and insert its multiplier only at position zero.
- 531–557. Units propagate by the transition formula. At wraparound use exactly the representative's full-period star equation. All other steps give star(t)t since the next local value is the transported one.
- 558–591. The extension fixing the adjoined root has order p by checking the pth power on coefficients and root, then excluding identity. A vanishing adjoint discrepancy yields characteristic polynomial divisibility only after taking a power.
- 592–620. A family of evaluations detecting equality at γ carries local inverse equations to a matrix inverse. Self-adjointness supplies the swap star(x)c = star(c)x used to rewrite the adjoint of c.
- 621–652. Use the rewrite to transfer any quotient for x to c. Roots of divisors inherit unit modulus, and σ preserves normalized prime factors of fixed nonzero P by irreducibility, monicity and divisibility.
- 653–680. Bézout with X gives a polynomial matrix inverse via Cayley–Hamilton. At full support the norm quotient yields the required power divisibility. Prepare to turn determinant control into algebra norm control.
- 681–709. In a finite free algebra apply the matrix condition to multiplication by a in a basis. Its polynomial evaluation represents multiplication by z(a). Iterating the coefficient map acts by the corresponding power.
- 710–740. For each factor assume an adelic presentation, compatibility with star and norm-kernel data. T iterated p times on one is the polynomial norm. Injectivity into local fields ensures reducedness.
- 741–770. Reducedness removes the exponent, yielding N = root star(N) after evaluation. For fixed q extend σ fixing the root with order p, transport the kernel condition by norm transitivity and intertwine T.
- 771–799. Apply the twisted idele result to θz, lifting its c by surjectivity. For length p take c = 1 and just symmetrize the norm. These cases supply the input to orbit transport.
- 800–828. Mapping q to τq induces field isomorphisms carrying evaluations forward. The transition multiplies by θ(τq)z, so apply the abstract orbit result with principal ideles as multipliers.
- 829–858. Gluing needs surjectivity, kernel divisibility, rational evaluation and the polynomial description of star at each factor. The period hypotheses provide separate local witnesses before any common polynomial is chosen.
- 859–887. Transport along orbits first. CRT over adeles chooses c, CRT over E′ chooses w representing the y values, then adelic CRT gives x′ from lifts of component inverses. Read each congruence as equality under evaluation.
- 888–911. Componentwise x is a unit with star(c)x self-adjoint. Radical annihilation gives equality detection and implies P annihilation, so v represents inversion. Apply the abstract quotient transfer.
- 912–940. State global existence for a fixed characteristic polynomial realized rationally, nonidentity σ killed by prime p and a full-support norm root. The same w,c must work for all eligible γ.
- 941–968. Map the realizing element to finite adeles, find Bézout coefficients from invertibility and permute the prime factors. Obtain norm discrepancy divisibility from the adelic realization and unit-modulus roots from the rational one.
- 969–993. Imported CM presentations give surjectivity, kernel and rational evaluation. Bézout and the unit-modulus identity identify v at each root with its star, implementing the adjoint substitution.
- 994–1015. The determinant test in all matrix sizes gives each component norm in the kernel, hence each component is a unit. Periods are one or p, giving the local solutions for final transport and CRT.

## Lib/GaloisRep/BaseChange/TwistedTraceIdentity.lean | 1–1026

- 1–34. Compare twisted and ordinary Hecke traces through weighted samples. The coefficient-space intertwiner must realize the downstairs character at a norm. Forms are smooth and equivariant, with Hecke action on fixed vectors.
- 35–62. IsSampleTotal uses finite sample support and a constant weighted incoming count only when every source of a move has nonzero value. Infinite move sets have ncard zero. The comparison restricts to eligible x in S.
- 63–91. For nonzero F′(y), the bijections to moves from y imply all sources moving to z have nonzero F. This licenses the first count. Nonzero F(x) likewise licenses counting into m(x).
- 92–119. Term equality separates empty move sets, moves in S and vanishing off S. Swap the two finite weighted sums to get bc = da without division. Moves of pairs combine a level test and twisted rational conjugacy.
- 120–149. Twist by precomposing with σ⁻¹ and applying s. The stabilizer contains an open preimage, and equivariance follows from the compatible rational automorphism τ and intertwining.
- 150–180. A level preserved by σ gives invariance under inverse images of its elements. Define transporter counts at a coarser J by the automorphism cardinal within one double coset and zero otherwise.
- 181–213. Changing level in the class sum yields [J:L] since the coarser sum has one surviving term of weight one after cancellation. At open L, invariance implies smoothness, identifying the range with the general trace input.
- 214–246. Specify moves using K, operators using L ≤ K, and the term φ(x⁻¹jγσx) tr(ρ(γ)s). A single nonzero sample count works across all such operators.
- 247–276. Finite type passes from the standard level to both groups. Compactness gives nonzero relative index. Finite coset support and finite transporter fibers justify retaining just nonzero terms at each L class.
- 277–303. Use inverse stabilizer weights in the general trace lemma, where the L count is one. Expand the given operator and reindex the rational sum by τ, moving s past ρ.
- 304–333. For eligible target (y,δ), partition K transporters by g⁻¹δτ(g). Eligibility keeps all those indices in the sample, giving weighted count [K:L]. Copy both parts of the weight at each place below.
- 334–360. Seek one s intertwining the weight action and giving character equality whenever Nδ = jγ. Write prime degree as k+1 and plan a rotation of the k+1 factors.
- 361–389. Compatible CM choices ensure agreement over E. Galois powers account for extensions. Injectivity and the count of infinite places identify the upstairs indices with families of downstairs indices.
- 390–418. Reindex Schur and determinant products to express ρ entrywise by G_l. Induction on the cycle length expands tr(M G₀(N(ωδ))) into a sum over basis labels by ordinary matrix multiplication.
- 419–448. Rotating labels intertwines since the last Galois power wraps to identity. For Nδ = jγ both traces expand to the same cycle sum with initial M = G₀(δ).
- 449–477. Iterating Galois action entrywise gives period dividing the extension degree, so twisted conjugation becomes ordinary conjugation on norms. Start specializing the global completion to rational matrices.
- 478–507. Normality annihilates each rational ν by the characteristic radical and embedding preserves evaluation. Thus one completion suffices for all ν with the same polynomial. Aim for conjugation-compatible A and B.
- 508–538. A is rational and B adelic. For δ intertwining ων and ν they must relate r⁻¹eδ to a twisted conjugate of e(Aδ). Choose the completing polynomials by characteristic polynomial.
- 539–568. Product invertibility gives unit factors, with rational invertibility reflected through embedding. Unique quotient choices for z₀ and the completed x transform correctly under conjugation since the polynomial is unchanged.
- 569–599. B also solves the b quotient equation. Apply σ and conjugate by eδ for the σb factor. Multiply with eA and r, use uniqueness of B and rearrange. Record the maps needed for descent.
- 600–630. Separate fixed-point descent from splitting rational cocycles. Matching data track twisted invariance, goodness at contributing terms, conjugation covariance and the factorization of the twisted norm.
- 631–658. Require r's value and K-membership tests at every conjugate y⁻¹eνy. A rational intertwining δ implies σ fixes the polynomial since ων and ν are conjugate.
- 659–688. Check embedding compatibilities by entries, invoke unitary Hasse for splitting and lift a fixed adelic matrix entrywise, reflecting unitarity by injectivity.
- 689–717. Descend fixed rational matrices likewise. Compatibility transports twisted norms through e. Applying twisted conjugation with eδ itself yields δ ω(Nδ) = Nδ δ.
- 718–746. Conjugation covariance at ν itself forces A⁻¹ and B to commute with ν and eν respectively. On good jγ, ω fixes jγ and the norm factorization gives N(A⁻¹) = jγ.
- 747–770. With y = B⁻¹ baseChange(x), the root relation changes y⁻¹ry into the twisted conjugate of e(A⁻¹). Its norm equals the required ordinary conjugate by commutation of B, giving equality of values.
- 771–800. Define eligible rational polynomials by σ-fixity and occurrence upstairs on either the image of support f or the twisted norms of support φ. Verify characteristic polynomials commute with embedding and conjugacy.
- 801–830. Coefficientwise invariance permits root selection from the matching pair. Obtain A,B from global completion. Ordinary base change and twisted norm conjugacy respectively put the contributing terms into the eligible class.
- 831–856. Split off the quotient r using the product norm identity, and transport r by conjugation for the two matching tests. The comparison now needs bijections of move sets for every contributing upstairs pair.
- 857–884. Fix ν = Nδ. Goodness and semiconjugacy force N(Aν δ) = 1 by cancellation. The support test will put its twisted conjugate by Bν x in K.
- 885–910. Apply splitting in K, then Hasse for rational g. Descend the fixed adelic and rational coordinates e(g)⁻¹Bν xk and g⁻¹νg. The move map a ↦ (g j(a))⁻¹ transports goodness and level membership.
- 911–939. Injectivity follows from j. For surjectivity take norms of the upstairs move equation, transport A,B and descend (ag)⁻¹. Verify both move tests. The main result requires splitting at K and an open stable L inside it.
- 940–968. One t preserves L-fixed forms and intertwines translation for all g. For matching at K the compared operators act at L and its pullback. Obtain s from the weight character lemma.
- 969–997. Realize rational and adelic twists by equivalences. Apply the sample formula untwisted downstairs and twisted upstairs. Use the ratio of nonzero counts c′/c and the operator precomposing by θ⁻¹ with coefficient action s.
- 998–1026. Map pairs by (B⁻¹ baseChange(x), A⁻¹). Nonzero terms ensure goodness. Twisted K invariance identifies function values, while intertwining and trace cyclicity give the character equality. Invoke the move bijection for double counting.

## Lib/GaloisRep/BaseChange/PrimeDegreeTransfer.lean | 1–922

- 1–34. Goal is existence of a weak transfer for a step, subject to local matching and trace hypotheses. Distinguish sphericity from eigenvalues and note the step's trace-one integer and character criterion.
- 35–66. Outside a finite set and its conjugates impose two implications at every lift. Unramified places preserve sphericity. At matched split places each existing Hecke polynomial transfers.
- 67–93. Local matching requires retractions, compatible pulled levels, open stable upstairs preimage, and a possibly larger intermediate K with splitting. All functions must be Hecke functions but only indices in P must match.
- 94–123. For empty data choose trivial groups, any nonidentity σ and the whole level. Zero support makes splitting and constant matching immediate. Prepare to join splittings on complementary regions.
- 124–161. Convert supported equations to component identities. Both solutions belong to the intersection by their opposite triviality. Stability of S under comap ensures the unused solution and its twist are both identity at each place.
- 162–188. Transport the Hecke operator from u.comap σ to u assuming t x spherical there. Treat σ as the structure map for a self-extension. Inverse action gives local surjectivity and there are no other lifts.
- 189–220. Define the joint generalized eigenspace inside level invariants. HasNonzeroTraceAround quantifies over every subrepresentation containing f with finite stable intersection. The local eigenvector predicate by itself permits zero.
- 221–255. For w away from Z and its conjugates, integral elements supported above w and its conjugate are trivial above Z. Maximal local levels there and identity elsewhere give the required intersection inclusion.
- 256–277. Choose Hecke polynomials where split, off the exception and at maximal level, zero elsewhere. Eventual maximality from openness and splitting at prime norm give the eigenform predicate with nonvanishing.
- 278–310. If g is trivial on Z, unitarity handles conjugates, so the complementary local constraints suffice for the full level. Prepare to multiply three pairs using the disjoint partition expressed by idempotents.
- 311–337. Multiply X and Y pairs first, then use the orthogonal complement of the Z idempotent to get full support. Matchedness implies proper inertia via a moving automorphism and triviality on local norms.
- 338–369. A property closed under comap by σ propagates to the entire fiber by transitivity and prime order. Set up the nonzero trace restriction with actual spherical eigenvectors and prescribed generalized local eigenvalues.
- 370–396. Form V using trivial-on-S level invariance and spherical generalized eigenspaces. Commutation gives stability under local translations. Splitting level and sum-index intersections identifies the finite joint space, licensing the trace hypothesis.
- 397–427. Fixed vectors are unchanged by viewing forms as functions. To get weak base change it suffices to transfer sphericity and each full list of split matched eigenvalues. Unpack a polynomial into that data.
- 428–453. Splitness lifts, matchedness gives equal residue norm and unramifiedness, so rebuilding the polynomial preserves it. Sphericity downstairs puts the maximal compact in the stabilizer and forces maximal chosen levels.
- 454–482. Transfer data separate the open stable operator level 𝓛 and integral larger K₁ with splitting. Decompose 𝓛 using the prescribed level, maximal level above split matched X and residual C.
- 483–511. Require matching of triple products, fixation of f only after imposing triviality on Z, and maximal compact containment over unramified spherical places. All split matched spherical places outside the exception must belong to X.
- 512–538. Choose m below f's open stabilizer and define X by maximality plus the split, matched and exclusion tests. The remaining-place lemma splits the level N away from Z and supplies the idempotent identities.
- 539–568. Choose K₁ = K ∩ N and 𝓛 = L₁ ∩ N. Combine complementary splittings and derive supported subgroup bounds from maximality. Sphericality supplies maximality whenever required.
- 569–598. Integrality follows placewise and stability by intersection. Multiply the matching pairs with the Y indicator. A pulled element trivial on Z meets all m constraints so fixes f. Splitness lifts over X.
- 599–626. The level contains maximal compacts above X. Elements supported at one X place or one of its lifts map to C or belong to C, which will leave its indicator unchanged.
- 627–650. Pull the three-part level downstairs. The retraction image is supported at Z and maximal compacts at X map into 𝓛. Invoke the imported commuting family and function relation construction.
- 651–680. Compare arbitrary eigenvalue assignments constant across operators intertwined by t. Level preservation and maximality make t x spherical, so the Hecke transport lemma applies to comap-related lifts.
- 681–710. Propagate equality with a fixed reference lift by comap induction. The next eigenvector statement uses retractions, matching for P and an assembled transfer level.
- 711–740. Require commuting local operators on each side, paired closure of products by selected generators and nonzero restricted trace. Seek g in the distinguished operator image, with both prescribed and spherical eigenvalues.
- 741–770. Enlarge the upstairs index set to all eligible maximal split places including those above X. Build the two operator relations. Twisted trace gives the same nonzero multiplier for all matching operators, and openness gives finite levels.
- 771–798. Pick one stable lift U per w. Use only spherical operators with witnessed eigenvalues on f as paired generators alongside the local ones. Q pairs an index from P with a stable matching function pair, hence satisfies the trace relation.
- 799–825. Preserve Q under local products via the common k and under spherical multiplication via the stable lifts. Commutation preserves the joint generalized space. Nonzero trace there and the indicator pair provide the distinguished starting operators.
- 826–854. The imported eigenvector lemma gives nonzero g in the distinguished image and eigenvalues invariant under intertwining. Restrict to local data. Equality at U propagates to all lifts by the twist.
- 855–883. The final theorem additionally assumes roots of unity upstairs. Its inputs include a distinguished j₀ in P, identical product indices on both sides and the trace-around condition on the local generalized space.
- 884–905. The conclusion gives an eigenform, weak transfer, exact local eigenvalue equations and image membership. The retraction kernel supplies trivial-on-Z containment for the transfer level and the eigenvector construction.
- 906–922. Get Hecke polynomials at maximal split places away from Z and use cofiniteness for the eigenform. Maximality over unramified spherical places gives sphericity and inclusion in X gives the matched polynomial implication.

## Lib/GaloisRep/LocalGlobal/LocalFormTypes.lean | 1–380

- 1–35. Restrict forms at a split place to a local GL action. The two aims are smoothness with finite fixed parts in a cyclic span, and a passage from transformation by a parabolic to a nonvanishing label.
- 36–66. Reindex the arbitrary finite matrix set n by Fin(card n) before applying ofSplitPlace. Pull global right translation back through that embedding.
- 67–96. Continuity of reindexing and the split embedding pulls the open stabilizer of each form to a local identity neighborhood. Finiteness below concerns the intersection with translates of one form.
- 97–123. Combine pro-Iwahori at w with the stabilizer away from w and its conjugate to get an open global level. The away part commutes past each local translate and fixes the generator, so the fixed intersection embeds into finite level forms.
- 124–151. Choose a global invariant positive form and restrict it locally. Nonzero vectors in the cyclic span retain the eigenform system after enlarging the cofinite exception by the conjugate pair.
- 152–178. At other places, support commutation preserves compact invariance of translates. Triviality at u also gives Hecke commutation. Membership in these subspaces extends to the span.
- 179–205. Transport compact fixedness and the Hecke coset sums through the numbering isomorphism. The local GL criterion gives exactly the same polynomial with the same residue norm.
- 206–233. In a parahoric type e numbers block zero. Integral elements reducing into the parabolic act on f by determinant characters on the remaining blocks and a determinant twist of F on block zero.
- 234–262. A product label includes separability of the combined polynomial, rank sum and HasLabel. The block-zero projection is surjective by extending x with identity off the selected indices.
- 263–292. Squarefreeness over the perfect residue field plus distinct new roots avoiding the old ones gives separability. The main implication assumes a nonzero idempotent action and an injective realization L of the first-block action.
- 293–320. A nonzero idempotent output forces c to be a label. Scaling roots preserves this property. Express the transformation rule using the renumbered projection and compare any trivial reduction with the identity.
- 321–350. Character injectivity gives distinct names and summing fibers gives the rank. Chosen lifts act multiplicatively on f via kernel invariance. Imported reciprocity converts hypothetical vanishing on GL to vanishing over the parabolic.
- 351–380. Reindex block zero by similarity. All determinant characters cancel against their conjugates, including the scaling twist ψ. Surjectivity preserves the average, forcing the original idempotent image under L to vanish, contradicting injectivity.

## Lib/LocalGL/Iwahori/HeckeDegrees.lean | 1–655

- 1–33. Count dominant pro-Iwahori cosets, then refine spherical sums by prescribed lattice containment for the Satake calculation. Keep the ratio tⱼ/tᵢ in the degree distinct from the quotient ideal's generator.
- 34–67. The exponent condition applies to dominant translation after compact averaging. Define iwahoriDegree as a product of norms over strict upper pairs.
- 68–100. When a column agrees below i, upper unitriangular multiplication preserves its difference at i. Unique representatives r(c)t with r(c) in pro-Iwahori yield distinct cosets.
- 101–125. Cover the indicator support via double coset decomposition. Its sum on a fixed vector is fixed, so averaging removes the r(c) from each term. Dominance makes tᵢ/tⱼ integral.
- 126–151. Parameterize upper entries by classes modulo tᵢ/tⱼ and choose integral representatives. Aim for exactly one representative per coset, even though multiplying triangular matrices mixes entries.
- 152–180. Replace k by upper unipotent u in the same translated coset. Record residues of u⁻¹r(c) as Ψ. Conjugating by t tests Ψ = 0. Compare each column from bottom upward.
- 181–205. The preserved difference at row i lies in the ideal by equality of Ψ, so c and d coincide. Injectivity gives unique preimage of zero on the finite class set. State the mean formula.
- 206–231. Product cardinality uses the inverse norm of each ideal generator. Nonzero degree proves finiteness via Nat.card. Integral upper unitriangular representatives lift into pro-Iwahori.
- 232–261. Apply the unique-representative count. Identify normAbsChar with the local norm. For a uniformizer in coordinate zero only pairs starting there contribute, giving q^(N−1) for N positive.
- 262–291. Partial sums require the first m inverse columns integral. Aim for right integral-GL and left block-parahoric stability by proving one combined inclusion and using inverses.
- 292–317. Terms outside the first block have at most one uniformizer denominator offset by a maximal-ideal entry from the inverse parahoric element. Finite coset support follows by inclusion.
- 318–347. With no prescribed columns recover the spherical sum. Requiring all columns excludes positive colength by determinant. Dividing row r by ϖ trades a vanishing residue row for one extra integral inverse column and lowers colength.
- 348–378. Project onto the first m coordinates and use the transpose kernel criterion to test containment. Define normalized rows with pivot one at r, earlier entries zero and later entries arbitrary.
- 379–406. There are q^(N−1−r) pivot rows. In colength j+1 the earlier coordinates vanish on the annihilator. If coordinate r also vanishes no row qualifies.
- 407–434. Otherwise coordinate r is a nonzero functional on a space of dimension j+1. Its fiber at one has q^j points by translation. Left invariance makes each partial sum on spherical x parahoric-fixed.
- 435–463. Colength zero forces integral inverse, giving identity on x. Form a coefficient identity with translates by n(u)⁻¹b where b scales coordinate r and n(u) lifts the row.
- 464–490. Pro-Iwahori multiplication preserves the initial containment. For integral g reduction of n(u)g tests row annihilation, giving q^j times the indicator difference. Outside the first set both indicators vanish.
- 491–521. To pass to operators require ψ invariant for pro-Iwahori matrices with off-diagonal variation confined to row r. Lift pivot rows by changing the identity only to the right of the pivot.
- 522–551. Invariance extends to inverse lifts. Translate each indicator inside heckeFun, checking finite coset support to move finite sums and subtraction through finsum.
- 552–579. Compare coefficients then collapse the row sum under ψ to the total pivot count. Obtain a version formulated with inverse action by applying that invariance to ρ(k)z. Begin Satake descent.
- 580–609. The target is the elementary symmetric function of the suffix divided by q^choose(j,2), times l(x). Handle r=N and j=0 first. The parahoric levels permit the monomial translation formula at r.
- 610–632. Cancel the row count against the character normalization and divide by q^j. The resulting recurrence matches adjoining θᵣ(ϖ) to the suffix by the binomial exponent identity. Set complementary indices m+i+j=N.
- 633–655. Inverse transpose followed by c⁻¹ switches partial colengths j and i by entry and determinant bounds. Transport cosets via the automorphism and undo the left shift by applying ρ(c), with ϖ⁻¹ past the first m positions.

## Lib/LocalGL/Iwahori/SphericalExponents.lean | 1–639

- 1–34. Two goals use different hypotheses. Sorted unramified exponents survive on spherical vectors over a valued field with compact integers. Stability for the line parahoric operator is at a number-field completion.
- 35–68. Ties in root magnitude are allowed. Plan to evaluate parahoric orbit sums via the last nonzero coordinate of a residue column and swaps of m with later indices.
- 69–97. In the diagonal of k⁻¹k at least one term has two unit factors since a sum of small terms stays small. Group residue columns with required nonzero coordinates I by their last nonzero j.
- 98–126. Count q−1 choices on I ∪ {j}, one after j and q otherwise. Swaps m,j for j ≥ m preserve the block. Raising the m level to N cuts the row off the diagonal modulo the maximal ideal.
- 127–158. Reduction intertwines the action on the mth column. If two such columns agree, the relative matrix has the identity column after reduction. The stated column stabilizer condition gives equal translates of x.
- 159–190. Extend the orbit vector to all residue columns by zero. A lifted column with last unit at j replaces column j of the identity to give an Iwahori matrix, its determinant the unit entry.
- 191–220. No column vanishing from m onward occurs, since a matching unit of the inverse would violate its parahoric bounds. Otherwise lift the column and locate its last unit j ≥ m.
- 221–250. Realize the column by the update matrix times a swap, removing the first factor by functional invariance. Translation permutes column vectors including the zero extensions, since the inverse preserves occurrence.
- 251–279. A reduced row supported at a must have nonzero entry there, so reindexing columns transfers nonvanishing at a to nonvanishing at i. Apply this to full and restricted orbit sums.
- 280–306. Y(∅) is fixed by the entire parahoric, so its mean gives the sum of all weighted swap values. Y({m}) is fixed by the updated parahoric via the reduced row test.
- 307–336. Swapping m with i carries Y({m}) to Y({i}). At j=i only one coordinate must be nonzero, while later terms pick up another 1−q⁻¹. Turn to line stabilizer eigenvectors.
- 337–366. Off-corner entries in column zero are small, forcing a unit inverse corner. Replacing row zero of the identity by the normalized inverse row gives a pro-Iwahori element clearing the row.
- 367–397. Intersect pro-Iwahori invariants with prescribed parahoric scalar action. Once row zero is cleared, conjugating by t with uniformizer in the corner preserves the parahoric by the valuation inequalities.
- 398–426. Intersect the parahoric with the open stabilizer of y for compact S. Scalar action places each conjugate of pro-Iwahori in S. For cleared matrices the corner is unchanged, so their actions commute with t on y.
- 427–456. Clear kg for g in S and absorb the clearing element in the mean. Taking k=1 identifies S and pro-Iwahori averages of ρ(t)y, then arbitrary k gives the required corner character. Restore the degree factor.
- 457–485. For the descent argument b has inverse uniformizer at m. Conjugation b⁻¹pb trades small column entries for small row entries. Compare updated source and target levels with the monomial lemma.
- 486–511. A swap moves the inverse uniformizer to coordinate i. Verify the level inequalities and apply the exponent formula for the resulting monomial, giving θᵢ(ϖ)⁻¹ q^(N−1−i).
- 512–540. Assume vanishing on the parahoric averages and on swaps indexed at least j. Induct on the cutoff with varying x. Nonvanishing at the successor stage forces m ≤ j by the identity swap.
- 541–570. Build z by orbit sums and x′ by subtracting a scaled x from θⱼ(ϖ)ρ(b)z. Conjugation preserves the required stabilizer. Tail terms vanish and the coefficient at j cancels, enabling induction.
- 571–601. The vanishing mean makes the swap-at-m value of z equal to aₘ/q. Combining this with l(x′)=0 and l(x) nonzero would force θⱼ(ϖ)=qθₘ(ϖ), contradicting weakly decreasing magnitudes since q>1.
- 602–620. In an Iwahori matrix the paired-unit argument forces diagonal units. Normalize them to reach pro-Iwahori. Unramified characters make this diagonal action invisible to the exponent.
- 621–639. Induct on m from the full compact to the Iwahori averages. The next mean has the requisite column stabilizer and cutoff N makes the swap condition vacuous. Finally Iwahori invariance identifies the last averaged value with l(x).

## Lib/GaloisRep/BaseChange/IwahoriEigenforms.lean | 1–837

- 1–35. Build local splitting and matching for strictly dominant double cosets, globalizing at a split place with a unique lift. The eventual eigencharacter is composed componentwise with the local norm.
- 36–67. Twisted diagonalization and separation of valuations drive matching. A valuation-preserving endomorphism preserves and reflects pro-Iwahori membership, by equivalence of valuations.
- 68–99. All powers preserve valuations. With an integral trace-one c form M by summing partial twisted norms weighted by σˡ(c). Stability under σ puts the partial products in pro-Iwahori and makes all summands integral.
- 100–124. Below-diagonal entries stay small. Trace one rewrites the diagonal errors as a sum of small terms. Lift the resulting residue-unitriangular M. The operator sσ shifts the summands cyclically by the period and norm-one equations.
- 125–150. A positive period gives surjectivity on GL. Imported twisted diagonalization for strictly increasing valuations conjugates δ to td with a diagonal pro-Iwahori correction. The same k ordinarily conjugates its norm.
- 151–178. Diagonalize downstairs with trivial twist. Lift each correcting 1-unit through the assumed norm surjection. Valuation equivalence preserves membership on mapping k and the diagonal product recovers the required norm.
- 179–208. Norm entries are distinguished across all corrections since valuations become v(tᵢ)^p and p>0. Interpolating a norm preimage at these distinct fixed points makes each linear factor divide the discrepancy.
- 209–239. Multiply the coprime divisibilities. For any second conjugate diagonal with the same polynomial each entry is a root, and separation forces the same index. Polynomial evaluation therefore uses that same ordered diagonal.
- 240–267. Descent compares two diagonalizations of a. They show σ acts by a separate scalar on each column of k. The diagonal entries of pro-Iwahori k are nonzero, allowing column normalization.
- 268–293. Divide columns by their diagonal entries and descend the fixed matrix to g. The remaining right factor maps to diag(e)N(d)k⁻¹ by diagonal commutation. Reflect both pro-Iwahori memberships through valuation equivalence.
- 294–320. For an alternative norm preimage δ, the quotient a⁻¹δ factors through k, d₀⁻¹d and (σk)⁻¹, all pro-Iwahori. Introduce the local matching polynomial with the norm congruence.
- 321–350. The two double coset tests include a conditional equivalence when a itself has norm γ, and containment in aK for any contributing preimage. Assume fixed-field descent, 1-unit norm lifting and strict valuations on both sides.
- 351–381. Start with a polynomial arising on either support. Both descriptions yield some diagonal norm ν(d₀) with that polynomial. The valuation test identifies coordinates across every admissible correction.
- 382–410. Interpolate z from entries of ν(d₀) to td₀. Its matrix value is conjugate to td₀. This gives the forward coset implication, while normalized descent gives the reverse and quotient factorization handles the other preimages.
- 411–440. Specialize to a unique lift u with split base place and locally trivial μ. Eigenvalues for dominant elements are defined using means. Evaluation at fixed u intertwines all adelic and local iterates.
- 441–470. For principal-unit surjectivity patch ιx−1 at u and zero elsewhere. Uniqueness makes this a base change. All reductions vanish, giving admissibility for tameness and invertibility of one plus the patch.
- 471–500. The tame norm solution reduces to one at u and evaluation recovers the required local product. Evaluating the global period on a single-component adele proves local periodicity.
- 501–530. A local fixed point extends by zero to a fixed adele and descends from below. For a local unit in the field, read its norm via the idele at u and enumerate the Galois group by powers.
- 531–560. For a compatible local retraction obtain an integral trace-one coordinate from tameness at zero. The cocycle norm descends through the retraction. Split locally and embed that pro-Iwahori solution back.
- 561–588. Retraction verifies membership, support gives identity off the fiber, and its kernel detects the supported equation. Taking the twisted product of a patched polynomial commutes with evaluation at fixed u.
- 589–619. Specify how reindexed component maps respect characteristic polynomials, twists and base change. Isometry and double coset bi-invariance yield twisted invariance of the upstairs indicator.
- 620–647. Local norm preserves strict ordering. Either support condition projects to the local matching theorem. Lift the resulting polynomial coefficientwise and patch to one off u, preserving its local norm congruence.
- 648–677. One-sided matching uses splitness and local triviality of μ. Reindexing yields ρ(a)=z(ρ(γ)) and preserves norms. Both local coset tests now prove the global indicator conditions at this place.
- 678–706. Take reindexed component projections as retractions. A nonidentity Galois element fixes u by uniqueness. Check compatibility of this action, characteristic polynomials and the image of base change.
- 707–732. Isometry gives level stability, valuation equivalence gives the pullback and continuity gives openness. Take the matching level to be exactly the upstairs preimage of pro-Iwahori, and combine splitting with strict matching.
- 733–761. For all dominant elements the double coset operators multiply on fixed vectors since compact-mean translations and degrees both multiply. The final transfer adds the upstairs primitive root assumption.
- 762–791. Seek a global eigenform with weak transfer away from the pair and local character θ composed with norm. Choose a strictly dominant distinguished t₀ and prescribe degree times the normalized torus eigenvalue for every dominant index.
- 792–814. Multiplication on fixed vectors gives commutation on both sides. Multiplying a strict index by any dominant element remains strict, supplying paired stability even though matching was proved only on the strict subset.
- 815–837. Every tested intersection contains nonzero f by the mean eigenvalue equations and lies in the generalized space for the nonzero distinguished eigenvalue. Thus the trace is nonzero. Cancel the degree upstairs using norm preservation to recover the mean eigencharacter.

## Lib/GaloisRep/LocalGlobal/IwahoriCompatibility.lean | 1–730

- 1–32. Sorted Iwahori characters supply annihilating polynomials. Away from ℓ the line parahoric yields a trace comparison on the image of inertia minus one, with a factorial exclusion on the corner character.
- 33–64. Distinguish PolyKillsAt matrix vanishing when ℓ is a unit from potential crystallinity and linear Frobenius on Weil pairs above ℓ. The global input is attachment to an eigenform on stdSpace.
- 65–88. Insert a principal unit in a single diagonal slot. It is dominant and pro-Iwahori so the mean acts identically on f. Since f is nonzero each character, like absolute value, kills principal units.
- 89–117. Taking (q−1)st powers reduces arbitrary units to principal units by residue-field Fermat. Prepare an elimination lemma requiring annihilation at φ⁻¹ with nonzero roots and at sφ⁻ᵐ for every positive m with scaled roots.
- 118–139. Away from ℓ apply the imported ring lemma directly. Above ℓ express q as a power of ℓ for the Weil degree of φ⁻¹. Use potential crystallinity and multiplicativity of linearFrob for the same argument.
- 140–170. An invariant positive form B supplies an exponent B(u,·) with u in the local cyclic span. Its compact projection g is nonzero since B(g,·) and B(u,·) agree on spherical vectors and sorted unramified exponents survive there.
- 171–201. The cyclic span preserves the global eigenform system. Vieta reconstructs the polynomial, and Satake gives functional eigenvalues. Commutation with the adjoint makes Tg−tⱼg have zero squared length, giving actual eigenvectors by positivity.
- 202–225. For x of nonnegative order k divide by the kth uniformizer power and kill the quotient to power q−1. Taking norms extends antitonicity. Next require k positive for finite index.
- 226–250. D is the preimage of the cyclic group generated by the combined absolute value and character tuple at x. It contains every k(q−1)st power, by balancing valuations, and hence has finite index.
- 251–278. For y/x a unit with trivial Artin symbol, a (q−1)st root of a uniformizer detects principal-unit congruence via the tame symbol. To handle D equal to the whole group compare absolute values using injective integer powers of q.
- 279–304. Testing the uniformizer forces k to divide one, and testing units forces their exponents to vanish. A prime divisor of an index yields a character of that order via finite quotient duality.
- 305–335. A character killing D and the norm image but nontrivial at x₀ omits the coset of x₀ from the image modulo D, strictly reducing the pullback index. Formulate the sorted unramified compatibility result.
- 336–365. Pass to the spherical vector with the same Hecke system, then invoke imported sphericalCompat_std for finite type, Hodge–Tate jumps and the polynomial at geometric Frobenius. Prepare positive-order induction.
- 366–390. Strongly induct on D's index varying the field and k. Index one is unramified. Otherwise choose a tame prime-order quotient character. Imported step existence supplies one place over w with μ locally trivial and its symmetrization realizing that character.
- 391–420. Transfer the Iwahori eigenform by local norm and obtain an attached upstairs representation with descent. Since x is a norm, residue degree e divides k. Both character kernels contain s, which lifts to s′ with a local symbol witness y of order k/e.
- 421–440. N(y) and x have equal order and Artin symbol, hence equal character tuples. Norm preserves absolute value, so the upstairs subgroup is the pullback. Norms are killed by χ. Apply induction at strictly smaller index and descend all conclusions.
- 441–465. The main claim takes sorting at the uniformizer and symbol x of order k with s⁻¹ acting by q^k on residues. For positive k use the norm ordering lemma and induction.
- 466–492. For order zero get finite type and jumps from a uniformizer. Multiply x by each positive power of that uniformizer and s by the corresponding geometric Frobenius power. The elimination lemma gives annihilation for s itself.
- 493–525. Away from ℓ define parahoric compatibility by commutation, every polynomial vanishing on the indicated inertia scalars annihilating T, and characters with a detecting exponent and product annihilators for FTᵇ.
- 526–550. Require nonzero y in the isotypic space with pro-Iwahori invariance and parahoric scalar data. Equality of the specified unit scalars must imply equality of block indices.
- 551–580. Thus permutations preserving those scalars lie in the parahoric. Imported sorting gives an exponent detecting y and a sorted eigenvector z in its cyclic span. The same Hecke system lets the compatibility theorem apply at z.
- 581–605. Finite type away from ℓ upgrades inertia annihilation to all polynomials vanishing on the roots. The commutator is inertial with symbol represented by one, hence killed by X−1. Evaluate at ϖuᵇ and undo the sorting permutation.
- 606–631. Separate the exceptional scalar ζ=d₀. The polynomial (X−1)(X−ζ) forces T to act by ζ through T−1. Commutation then moves FTᵇ to ζᵇF. The remaining factors have nonzero constant term.
- 632–654. Factor out ζᵇ and expand in its powers. The factorial condition prevents coincidence among the needed powers. Entrywise Vandermonde gives a zero constant coefficient, so F acts as α₀ on the image of T−1.
- 655–683. Now T denotes inertia minus one. Seek the trace identity for any polynomial G and auxiliary M without dividing by a trace. Start a degree-one relation with an additional left multiplier B.
- 684–706. A hypothetical nonzero difference z remains in the isotypic parahoric subspace by stability of U. It forces χ(1)=1, and the factorial hypothesis distinguishes the first slot. Obtain a compatible exponent detecting z.
- 707–730. The degree q^(N−1) cancels the torus modulus in l(Uy), while the matrix lemma gives the same scalar for FT through ιℓ. Thus l(z)=0, a contradiction. Horner induction lifts the identity to G.

