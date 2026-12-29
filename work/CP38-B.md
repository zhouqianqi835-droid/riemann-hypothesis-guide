## Lib/Adelic/Landherr.lean | 1–600

- 1–30. Landherr applies to spaces already equipped with adelic frames. Target cocycle splitting uses finite adelic splitting as input.
- 31–60. Infinity stores complex matrices with a prescribed signed diagonal. Begin the norm criterion with finite places tested by closure.
- 61–90. A square root of −1 gives an explicit difference of squares formula. Otherwise handle zero separately and use imported Hasse norms on units of a quadratic field.
- 91–120. Half traces recover the two square summands of a CM norm up to sign. Lift a conjugation-fixed everywhere unit to a norm and compare its component via injective local inclusion.
- 121–150. Work over any number field containing a square root of qp−B². In the square case constants suffice even for the nonreduced algebra at zero.
- 151–180. Patch q⁻¹ on the conjugate closure to p elsewhere. Multiplication by the norm of (B,m) there, by one elsewhere, transports norm closure to the desired local test.
- 181–210. Norm multiplicativity finishes that test. For a shear need b=1+σa with equal norms. At infinity handle σ=1 separately to avoid division by zero.
- 211–235. An idempotent chooses a common divisor of x(1−x) and 1+x. It divides 2 and hence is invertible. Both it and the conjugate idempotent enter the norm calculation.
- 236–264. Positivity and being a unit at finitely many places are open. Approximation errors must vanish also at conjugates because the form uses the adjoint.
- 265–291. Choose u positive first, then v a unit in form value wherever the first value fails to be one in valuation. Principal ideles give finiteness, CM restrictions give total positivity.
- 292–320. Compare both coefficients in the quadratic algebra. The zero mixed coefficient makes the two complex coefficients pair to a real number.
- 321–345. Combine u and v after subtracting B/N(u) times u from v. Only N(u) needs division. Record the Gram change of a shear under both eigenvector identities.
- 346–375. The projected form kills w on both sides. Adjusting columns by w sets exactly the missing signed entry without changing that projected Gram matrix.
- 376–405. Induct with both matrix and adelic frame variable, allowing degeneracy. Extract a rational vector from the signed column, then shear using the equal-norm pair.
- 406–431. The shear error and the projection correction cancel. Apply induction to the remaining signs and restore the omitted column rationally.
- 432–451. Compare each space with the signed space using the quotient of frames. The full diagonal is invertible, promoting the rational matrix to GL.
- 452–480. The residual change of adelic frame preserves the standard form. It conjugates the two rational embeddings in the direction from W to V.
- 481–508. Cayley–Hamilton gives nilpotence after evaluating the radical. Normality makes the adjoint product nilpotent too, so the embedded trace forces all entries zero.
- 509–535. A nonidentity element generates by prime degree. Thus invariance under it supplies the full field and finite adele descent tests.
- 536–565. Transfer the norm-one identity to GL and invoke Hilbert 90 at trivial level. The ratio u⁻¹g descends because both split the same cocycle.
- 566–584. Unitarity makes gᴴg descend to J. Lift embeddings for its infinite comparisons and use the descended ratio at finite places.
- 585–600. Use inverse local frames to package J. Landherr supplies a rational right factor making g unitary while preserving its cocycle equation.

## Lib/Shimura/TraceFormula/DefiniteTrace.lean | 1–607

- 1–30. Separate a general twisted trace on equivariant functions from its application to definite frames and finally marked triples.
- 31–60. Neatness concerns rational stabilizers, regularity concerns separability on Hecke support. Begin by factoring through representative values.
- 61–90. Sum representation maps over rational elements sending the representative into gK. Left reindexing gives equivariance and right multiplication preserves the indexing set.
- 91–120. Move the trace to W. After twisting, membership selects gK=r⁻¹σ(eγ)σ(r)K. Regroup the finite supported pairs by γ.
- 121–150. Require an exact range description, finite index family and weighted count one off D. These permit lifting the constructed functions back to M.
- 151–180. Every summand reconstructs the same value at g by the two symmetries. Weighted reconstruction gives surjectivity from copies of W, then trace linearity applies.
- 181–210. At the distinguished infinite place positivity uses the extra matrix. Functional calculus normalizes any invertible self-adjoint matrix to a unitary sign by congruence.
- 211–240. Bound Gram matrix and inverse together for compactness in GL. Choose archimedean components independently and use the finite unit multiplier.
- 241–270. Unitary entries give the bounds. Frames for one fixed form in the same open-subgroup coset differ by a similitude in that subgroup.
- 271–300. Mahler reduction gives finite candidate forms and a compact set for finite frames. Positivity at a different infinite place forces invertibility and excludes isotropic indices.
- 301–330. Apply the dual basis change, select a frame indexed by transformed form and open coset, then undo the rational change inside the double coset.
- 331–360. Definite forms intersect left equivariance, vanishing off definite frames and principal-level invariance. Hecke coefficients and coset invariance have separate jobs.
- 361–390. Right translations in GUPlus preserve the first two conditions. Definite classes use the chosen double coset representatives.
- 391–420. Nonzero level gives openness for finiteness. Neatness removes a rational stabilizer since conjugation fixes the identity marking.
- 421–450. Hence the coset determines class and rational multiplier. Transport frames in both directions and index marked orbits using the inverse multiplier.
- 451–480. Orbit equality forces the transporting element to be trivial. The coefficient uses y but the weight uses the polynomial of y⁻¹. Move every contributing triple into this parametrization.
- 481–510. Finitely many classes and marks suffice because each conjugated rational coset map is injective and the Hecke function has finite support.
- 511–540. For fixed g, each representative contributes at most one rational element. Nondefinite g contributes none and definite g selects a unique pair.
- 541–569. Apply the general trace with unit weights and trivial twists. Specialize to the algebra unit to recover finite dimensionality alone.
- 570–607. Reindex the finitely supported orbit sum. Only nonzero coefficients require regularity, applied to y⁻¹ to recover the trace of ξ(y) from the assumed weight formula.

## Lib/GaloisRep/BaseChange/CongruenceLevelMatching.lean | 1–900

- 1–30. Matching indicator pairs need a root for each relevant polynomial and splitting only on the indicated support. The construction will work simultaneously above arbitrary sets.
- 31–60. Work first over rings. Shift a characteristic polynomial by composing with X+1 to describe g−1 before scaling.
- 61–90. Fixed coefficients descend through an injection. A monic annihilator bounds the characteristic polynomial by divisibility and integral closure lifts reversed coefficients, controlling determinants modulo M.
- 91–120. Polynomial substitution transports matrix roots. The unitary inverse gives the adjoint relation for v(g−1) under av²=v. Reduce indicator comparisons to membership.
- 121–150. Norm closure and membership of the root quotient give both support implications. Require tame actions at zero and m and a fixed element with invertible skew difference.
- 151–180. Verify the integral adjoint identity after embedding. Apply the imported twisted root construction to Y and transport its inverse and splitting relations to every shifted matrix root.
- 181–210. Apply determinant congruence to both inverse polynomials via the annihilator for the negative evaluation. Determinants multiply to one, yielding congruent inverses as well.
- 211–240. Fix a supported g. The desired polynomial must also put any associated quotient back into L when the original unitary matrix belongs to L.
- 241–270. Substitute v(X−1) in the integral polynomial. Determinants land in D, and substitution respects twisting because v is fixed, giving the norm quotient equation.
- 271–300. Multiply the quotient identity by v and the inverse adjoint to exhibit an integral lift of v(a−1). Prepare the joint cocycle and indicator assertion.
- 301–330. From mv=u, uv=v and m=uM derive idempotence and um=m. Uniqueness of this supported inverse pair will force conjugation and twist invariance.
- 331–360. Lift the cut of each level element to 1+mY. Intertwining the two twists and injectivity transport norm one back to the integral lift for unitary Hilbert 90.
- 361–390. Push the solution forward, checking identity off u and coboundary on u separately. Both kinds of support give a g in L for the polynomial argument.
- 391–420. Step-unramified requires proper inertia upstairs and character triviality on norms of local units. Test every place in the fibre.
- 421–450. A matching level packages openness, Galois stability, splitting and indicator matching. A family must give this above every set including conjugates.
- 451–480. Demand containment after global pullback and maximality at eligible places. Conjugation commutes with Galois action, transferring proper inertia.
- 481–510. Use the step condition on z times its conjugate to transfer character triviality. Replacing coordinates on A by one is continuous and preserves inverse pairs.
- 511–540. Spread the unit-norm test from T to all places above its closure. Exclude the compact set of integral witnesses paired with unit ideles outside the open kernel.
- 541–570. At zero the idele equals one off A. Closedness handles arbitrary products of local components. Repeat compactness for integral matrices and group elements outside H.
- 571–600. Local injectivity detects triviality on S downstairs. Define congruence by integrality plus integral k(g−1), eventually with k inverse to the chosen modulus.
- 601–630. Multiplying back by m gives integral entries and unitarity at conjugate places controls the inverse. Integral closure is checked coordinatewise in valuation rings.
- 631–660. Iteration agrees with powers upstairs. A moved place excludes inertia by testing ideal membership. Base extension supplies a fixed integral adele with invertible skew difference.
- 661–690. Integrality and the supported multiplier are Galois invariant. State the uniform tameness and character assumptions sufficient for indicator matching.
- 691–720. The entry test gives an open subgroup and an integral lift. Cut m and k by the same stable idempotent. Both determinant and inverse must be integral.
- 721–750. Take the zero multiple for tameness at zero. Supply star compatibility, profiniteness and integral closure to the abstract theorem. On A the multiplier is one.
- 751–780. Global pullback gives integrality downstairs. Assemble the scaled differences into an integral matrix upstairs, so the congruence criterion puts the element in H.
- 781–810. Choose C from the absolute norm of a nonzero Galois difference. Powers run over all automorphisms, so the assumed trace-one integer yields the tame trace witness.
- 811–840. A nontrivial power acting trivially modulo P forces full inertia at the contraction. It contains C, making it a finite place, and reduction there places m in P.
- 841–870. Keep full level at unramified places avoiding the exceptional set for H and its conjugate. Choose N for both neighborhoods and patch NC with one there.
- 871–900. The patch is star and Galois fixed. Full inertia forces a place outside A, giving the required vanishing for all fixed multiples. Verify maximality using the choice of exceptional set.

## Lib/GaloisRep/BaseChange/StepMatchingPairs.lean | 1–590

- 1–30. Choose one lift per conjugate pair of split matched places. Seek stability of a set of matching pairs under simultaneous left Hecke actions.
- 31–60. A one-sided root equals one off the places above T. The set T avoids its conjugate. Require μ trivial on whole local multiplicative groups.
- 61–90. Require positive norm length and twisted norm congruent to X modulo P above T. Off the larger conjugate closure coefficientwise equality to one suffices.
- 91–120. Cayley–Hamilton gives the cut of g on evaluation. Invertibility yields coprimality for the product and then the zeroth factor. Bézout controls determinants even for other matrix sizes.
- 121–150. The adjoint uses the opposite place, so on the selected side the quotient reads off the polynomial itself. Hecke comparison also requires invariance on the other fibres.
- 151–180. Transport the double coset sum along the surjective local GL map with exact integral preimage. The ratio of adelic translations is trivial at u and its conjugate.
- 181–206. The residual support acts trivially on x. Lift a uniformizer by surjectivity to identify valuations and thus the basic double cosets.
- 207–234. Stability at a pair is conditional on both split hypotheses. The structure asks for an indicator pair, matching throughout and some lift per w working for all indices.
- 235–270. Use unordered pairs downstairs and a subset mapping bijectively to their image. Either orientation covers w and pair injectivity implies injectivity downstairs.
- 271–300. Splitness rules out both orientations at once. Conjugate closures coincide. Base-changed integrality transports through the common downstairs completion.
- 301–330. Integral membership persists under iterated Galois action with the place moved accordingly. Free action gives local surjectivity by norming a single changed component.
- 331–360. Use pointwise multiplication by the other-fibre indicator upstairs. Integrality on selected lifts together with remaining lifts controls all places above the image.
- 361–390. Conjugate integrality follows by unitarity. For matching select X on V and one elsewhere, indexing twists by the generator powers.
- 391–420. Only one Galois element can move a given place into V. Stability of the full level and bi-invariance give twisted invariance. Matched places furnish character triviality.
- 421–450. Transitivity gives exactly one X in each relevant product. The root quotient equals γ on V and identity at other lifts. Right invariance gives the first support comparison.
- 451–480. Nonzero support forces δ integral at the other lifts, so every positive remaining twist in the norm is integral at V. Combine to put a⁻¹δ in the full level.
- 481–510. Prove uniqueness within the conjugate closure by separating four orientations. Hecke translation preserves left invariance by commutation and right invariance termwise.
- 511–540. Other lifts act trivially on F for the downstairs comparison. Conversely translations at the chosen lift preserve the other-fibre indicator, proving the upstairs identity.
- 541–570. Use the level indicator on V as the generating function. For base-changed arguments its integrality automatically extends across each fibre.
- 571–590. Transport matching along equal conjugate closures. Select a lift or its conjugate over w and use free action for local surjectivity and simultaneous stability.

## Lib/GaloisRep/BaseChange/GlobalRoot.lean | 1–1015

- 1–30. Goal is a rational polynomial correction and adelic coboundary for norm roots at unitary matrices killed by the radical of a fixed rational characteristic polynomial.
- 31–60. In a CM field seek a principal multiplier making w self-adjoint given w=x·star(w). The conjugate equation turns the proposed product into a symmetric sum.
- 61–90. Choose z=1 except when x=−1, then use a nonreal z. Identify the norm to the cyclic fixed field by enumerating powers up to the order.
- 91–120. A totally positive principal idele norm gives an actual field norm by local closure and imported Hasse. Divide by the given idele and apply finite idele Hilbert 90.
- 121–150. The fixed field is CM by stability under conjugation. For the twisted assertion require x fixed, L generated by x over E′, and the norm character condition.
- 151–180. Descend the product equation to K by injectivity. Make the norm self-adjoint and invoke its principal-times-w·star(w) decomposition. Choose characters cutting out both cyclic extensions.
- 181–210. The step criterion and norm tower control the norm of w down to E. Artin compatibility makes its representative fix E′, and fixing x then forces it to fix L.
- 211–235. Thus w is principal times a norm from L. The ratio s·star(s)/u has principal norm. Apply the prior splitting to obtain the required symmetric product.
- 236–270. Unitary matrices are normal. A unitary intertwiner transports polynomial evaluations by conjugation and the adjoint respects this change, transporting root quotients.
- 271–300. Star-compatible maps preserve quotients. For invertible evaluation the quotient by its adjoint is unitary by normality and unique by cancellation.
- 301–330. Multiplicativity uses commutation with adjoint evaluations. For matching products take the intersection level and get individual polynomial witnesses through support inclusion.
- 331–360. Orthogonal cuts make the product root one outside their union. Determinants multiply in D and the two cut matrices multiply to the combined cut.
- 361–390. Project a common quotient back to each summand using self-adjoint idempotents. Next compare norms of c and a⁻¹c when c intertwines σγ with γ.
- 391–420. Iterate by applying σ, conjugating by c and multiplying the quotient by a. Track invertibility too, since uniqueness at length p identifies the norm ratio with γ.
- 421–450. To encode adjoints conjugate coefficients and compose with an inverse polynomial v. Embedded characteristic roots lie in the spectrum of a complex unitary matrix.
- 451–480. Distinct normalized prime factors stay comaximal after coefficient change. Use CRT for representatives and product divisibility for equality on radical-annihilated arguments.
- 481–510. The radical records one copy of each factor. On a finite permutation choose a common orbit representative and position below minimal period. Injectivity there gives modular advancement.
- 511–540. Abstract transport assumes a solution after one complete orbit. Propagate the initial value by T, tracking units through each ring map. Use correcting factors only at position zero.
- 541–570. At wraparound apply the given period equation. Elsewhere the product is star(t)t. An extension fixing the adjoined root has pth power identity on both generators.
- 571–600. Nontriviality descends to σ, forcing order p. Vanishing of the quotient discrepancy at γ gives characteristic divisibility by way of its rank-sized power, allowing nilpotents.
- 601–630. Local inverse equations and self-adjoint products glue to x(γ)x′(γ)=1 and an adjoint identity transferring the quotient from x to c.
- 631–660. A divisor inherits unit-circle roots. An automorphism fixing nonzero P preserves the normalized irreducible divisors. Start the powered congruence for full support.
- 661–690. Bézout supplies the inverse at γ, so the norm root hypothesis implies the powered congruence. Test arbitrary-size determinants on the regular multiplication matrix.
- 691–720. This determinant is the finite free norm. Iterate coefficient maps via ring homomorphism powers. Set up the single-factor Hasse problem for T(c)=zσ(c).
- 721–750. The p-fold iterate at one equals the twisted norm. Evaluation in the adeles of the factor field kills nilpotents by embedding into a product of fields.
- 751–780. For a fixed factor extend σ fixing its root. The tower gives the character kernel condition, and iterating the transported T gives the required norm equation for idele Hasse.
- 781–810. Lift the idele solution back to a polynomial by surjectivity. A length-p orbit needs only c=1 and the elementary principal adjustment. Prepare uniform orbit transport.
- 811–840. The isomorphisms between successive root fields transport evaluation, with multiplier z at the target. Apply the abstract orbit lemma before gluing polynomials.
- 841–870. Require exact evaluation kernels and compatibility with rational values and conjugation. CRT simultaneously lifts the adelic c data produced by transport.
- 871–900. Separately lift rational y to w and local inverses of x=wT(c) to x′. Their component identities hold on radical-annihilated γ by coprimality.
- 901–930. Radical annihilation implies P annihilation, making v an inverse there. State the global result for nonidentity σ of prime order and a rationally realized fixed P.
- 931–960. Use a rational unitary witness both for coprimality with X and for its adelic realization. Normalize factors and restrict σ to a permutation.
- 961–990. Apply the powered discrepancy bound. Unit-circle roots allow the imported CM field and adelic presentation theorem. The Bézout inverse equals conjugation on each root.
- 991–1015. The determinant condition gives unit factor values with suitable norm. Each period is one or p, so apply the corresponding factor argument and glue across orbits.

## Lib/GaloisRep/BaseChange/TwistedTraceIdentity.lean | 1–1026

- 1–30. The comparison runs through two weighted samples and a separate character identity at infinity. Rational equivariance uses the weight representation.
- 31–60. A sample is a finite weight function with prescribed total and incoming count only for targets whose every incoming source contributes. Infinite ncard is zero by convention.
- 61–90. For a nonzero second-side term, use the move bijection to find a target on the first side meeting the incoming condition. Zero terms require no count.
- 91–120. Compare summands by whether x lies in S and a move exists. Swapping the two finite weight sums gives bc=da without requiring a bijection of all points.
- 121–150. Twist functions by s after precomposition with σ⁻¹. A continuous inverse gives an open stabilizer and the rational lift and intertwiner give equivariance.
- 151–180. Stability of L under the twist keeps L-fixed forms fixed. Prepare a transporter count with inverse stabilizer weights at a finer level.
- 181–210. Imported change of level for class sums multiplies the coarse count one by the relative index. For functions on the entire group the vanishing set is empty.
- 211–240. Open-level invariance supplies smoothness. Moves use K while the operator acts at L, with L open, stable and contained in K inside standard level.
- 241–270. The count constant is [K:L], nonzero by compactness. Choose finite transporters and inverse rational stabilizer orders. Each supported Hecke coset catches finitely many rational points.
- 271–300. Sum single weights at nonzero representative terms. Use the general weighted identity with transporter count one at L and reindex by τ to place the twist on the right.
- 301–330. Partition K-transporters by their twisted rational coordinate. The target condition ensures every such coordinate belongs to the sample support. Begin pulling weights up at infinity.
- 331–360. Seek an intertwiner whose twisted character equals the original character when the ordered norm is rational downstairs. Write the prime degree as k+1 for rotation.
- 361–390. Compatible CM types identify extensions of conjugate embeddings by generator powers. Injectivity and infinite-place counts give the reindexing of Weyl bases.
- 391–420. Both Schur matrices and determinant powers factor over the new indices. Summing internal basis indices around a cycle multiplies the successive twisted matrices by induction.
- 421–450. Rotation wraps by σ to the degree being identity. With the initial matrix G₀(δ), the cycle sum computes both traces via the ordered norm assumption.
- 451–480. Entrywise iterates close after the extension degree. In a twisted conjugate norm intermediate factors cancel leaving ordinary conjugation. Begin specializing the global correction.
- 481–510. Normality of rational unitary points ensures the radical hypothesis after embedding. Need corrections chosen compatibly across all conjugates of a relevant point.
- 511–540. Choose rational z₀ and adelic b by characteristic polynomial so x=z₀σ(b)z is invertible and every x quotient also works for b.
- 541–570. Invertibility passes to the commuting factors and descends for z₀. Define A and B as unique quotients for z₀ and x. Uniqueness yields conjugation covariance.
- 571–600. Multiply the three quotient identities and rearrange to express r⁻¹eδ through A and B by twisted conjugation. Collect injection and compatibility conditions for base change.
- 601–630. Require rational and adelic fixed-point descent along with splitting rational cocycles. Package support, conjugation and the corrected norm comparison in matching roots.
- 631–660. Matching values require an actual norm equality. Nonzero twisted support instead forces a level ratio. Intertwining ω(ν) with ν makes its polynomial σ-fixed.
- 661–690. Construct the maps directly. Landherr's cocycle result supplies the Hasse clause. Descend fixed adelic entries and reflect the unitary condition by injectivity.
- 691–720. Descend rational points similarly. Twisted conjugation before taking norms induces ordinary conjugation afterwards. Applying this to eδ itself gives the intertwining with its norm.
- 721–750. Self-conjugation gives commutation for A⁻¹ and B with their respective arguments. At jγ, inserting δ=A⁻¹ in the corrected norm identity gives norm jγ.
- 751–780. Take y=B⁻¹ times the base-changed x. The conjugated quotient is then the required twisted conjugate, with norm exactly the base-changed test argument.
- 781–810. Select σ-fixed rational polynomials realized adelically on the image of either support. Coefficient comparison gives invariance after mapping to the adeles.
- 811–840. The two support conditions yield goodness using fixed base changes or norm intertwining. Split off eν in the norm by the polynomial quotient identity.
- 841–870. Transport quotient matching by conjugation. For each nonzero upstairs test seek one downstairs target and a uniform map on rational moves with the goodness restriction.
- 871–900. For ν=Nδ, Aν·δ has norm one and a twisted conjugate in K. Split there first, then apply rational Hasse. Adjust by these solutions to descend both coordinates.
- 901–929. The move map a↦(g·j(a))⁻¹ respects both conditions by covariance and is injective. Taking norms of an upstairs move gives ordinary conjugation, allowing descent of its preimage.
- 930–960. The theorem seeks one nonzero scalar and twist for all matching operators. K supplies splitting and matching, L supplies the stable level. Downstairs use its pullback.
- 961–990. Combine coefficient rotation and the base change maps. Promote the two Galois actions to equivalences and construct untwisted downstairs and twisted upstairs samples.
- 991–1026. Take the upstairs count divided by the downstairs count. For moves compare test values by twisted invariance and traces by cyclicity and the norm character formula. The move bijection finishes double counting.

## Lib/GaloisRep/BaseChange/PrimeDegreeTransfer.lean | 1–922

- 1–30. The input step includes the trace-one integer and a norm-detecting character. Aim for an eigenform upstairs with prescribed local operators.
- 31–60. Scope is weak existence. Outside the conjugate closure separate preservation of spherical vectors at unramified places from transport of polynomials at split matched places.
- 61–90. Both implications concern every lift. Local matching requires retractions onto supported groups, a finite exceptional set, stability, openness and compatible pulled-back levels.
- 91–120. The intermediate K must split cocycles on the indicated support. Matching is only demanded on P. At empty support take trivial local groups, top level and constant one.
- 121–150. Given splitting on complementary supports, membership in both groups follows from triviality on the other side. Multiply witnesses to solve the equation componentwise.
- 151–180. Stability of S ensures the unwanted twisted components remain one. Transport a split Hecke operator through an intertwiner by using σ as the algebra structure.
- 181–210. No extra lift remains for an automorphism. Intersect level invariants with all maximal generalized eigenspaces. Trace nonvanishing quantifies over subrepresentations through f.
- 211–240. The local eigenvector predicate alone permits zero. Factor the local action through form translation. A maximal family at w should admit supported integral elements in the combined level.
- 241–270. Disjointness from Z kills unwanted components. Integral membership handles the remaining ones. For eventual eigenform data choose polynomials only where the hypotheses demand them.
- 271–300. Use eventual maximality and splitting at prime norm. Elements trivial on Z automatically satisfy every local level above its conjugate closure, extending the complementary test.
- 301–330. Combine disjoint X and Y cuts first, then Z and its complement. Self-adjointness follows from conjugate closure, and the final matching level is the intersection.
- 331–360. Matched implies step-unramified via motion outside inertia and character triviality. Any property propagated by σ-comap spreads across the fibre by transitivity and prime order.
- 361–390. Intersect complementary invariance with spherical generalized eigenspaces. Commutation makes this a local subrepresentation containing f. The full joint space is its intersection with the local condition.
- 391–420. Finite dimensionality follows by level containment, allowing the trace hypothesis. Translate between forms and underlying functions to express weak change via spherical eigenvalues.
- 421–450. Splitness ascends by projecting conjugates and matched places have equal norms, so polynomial normalizations agree. Sphericity gives maximal level from the stabilizer construction.
- 451–480. Separate the L-fixed test level from its larger splitting level K₁. Record decomposition, support inclusions and split matched properties of X.
- 481–510. Require product matching with the residual indicator and only complementary invariance of f. Every eligible matched spherical place must be included in X.
- 511–540. Apply congruence matching to the open stabilizer. Define X by maximality above split matched places away from Z. The residual Y completes a disjoint partition upstairs.
- 541–570. Take K₁=K∩N and the smaller level L₁∩N using the same complementary N. Combine supported cocycle splittings, openness and maximality.
- 571–600. Check integrality by regions, use indicator matching at Y and pull back the complementary condition through the global stabilizer. Splitness follows from membership downstairs in X.
- 601–630. Both upstairs and downstairs translations supported at the selected places respect C. Prepare the commuting operator family together with its relation to test functions.
- 631–660. Pull back the intersection decomposition. Supported local images satisfy the other two conditions. Verify maximality at X and invoke the imported relation construction.
- 661–690. For eigenvalues already equal on intertwined operators, level preservation and maximality allow the σ-comap transport. Propagate equality across all places over w.
- 691–720. For the eigenvector step require commuting operators on both sides, the same product index in P on both sides, and nonzero trace around f for the distinguished test.
- 721–750. Seek simultaneous eigenvalues and membership in the distinguished image. X′ contains every split maximal-level place off the exceptional set, including all lifts of X.
- 751–780. Build both families and the common twisted trace identity on finite level spaces. Hecke-stable matching chooses a single lift U per w at this stage.
- 781–810. Include every spherical eigenpair actually satisfied by f. The set Q of operator pairs uses a P index and a matching test. Local products update the index, spherical products update the test.
- 811–840. Commutation preserves the joint generalized space. Nonzero trace there and the indicator base pair permit imported eigenvector extraction, retaining local image and intertwining constraints.
- 841–870. Transfer each chosen eigenvalue from U to every lift by the twist. The final theorem additionally assumes primitive roots upstairs to secure the eventual eigenform property.
- 871–900. The input f is a form with a trace hypothesis. Matching supplies the retractions and intermediate level, and the kernel description puts the off-support group inside the level preimage.
- 901–922. Construct the level and eigenvector. Use cofinite pullback and maximality for the eigenform claim, then check the unramified and split matched conditions separately for weak change.

## Lib/GaloisRep/LocalGlobal/LocalFormTypes.lean | 1–380

- 1–30. Relate the split local action on forms to spherical polynomials and two finite residue group descriptions. A product label is detected by nonvanishing.
- 31–60. Renumber n by Fin(card n) before embedding a local GL matrix on the conjugate pair. The eigenform definition tests prime norms eventually.
- 61–90. Pull back right translation along the continuous split embedding. The preimage of each form's open stabilizer proves smoothness.
- 91–120. For pro-Iwahori invariants in one cyclic span, build an open global subgroup from the local condition and the original off-place stabilizer. Off-place translations commute past local ones.
- 121–150. Extend the equality on translates by linearity to obtain global level finiteness for the invariant span. Restrict the chosen invariant positive form to the local action.
- 151–180. Excluding w and its conjugate preserves cofiniteness. Both the spherical subspace and the Hecke eigenspaces contain every local translate and hence the span. Require a nonzero new vector.
- 181–210. Renumbering respects integral invertibility and basic double cosets. Transport the sums on fixed vectors to characterize the polynomial entirely in the local representation.
- 211–240. The parahoric type numbers block zero by an embedding and allows function-valued dependence there. Other blocks act by determinant characters.
- 241–270. A product label imposes separability, total size and induced character detection. Extending by identity proves surjectivity to block zero. Perfectness converts squarefreeness to separability.
- 271–300. Assume injectivity of L and nonzero label-idempotent image. Scale roots by the distinguished character and require all other distinct character names to avoid them.
- 301–330. Idempotent nonvanishing forces a valid starting label. Trivial reduction fixes f by comparison with identity. Sum fibre sizes for rank and choose arbitrary reduction lifts.
- 331–360. The lifts multiply correctly on f. Frobenius reciprocity transfers hypothetical vanishing to the parabolic. Reindex the first block and cancel determinant characters using unit determinants.
- 361–380. Surjective projection preserves finite averages. The remaining block sum vanishes pointwise, forcing the image under L of the original idempotent vector to vanish, a contradiction.

## Lib/LocalGL/Iwahori/HeckeDegrees.lean | 1–655

- 1–30. Two counts drive the formulas, dominant double cosets for pro-Iwahori means and residual hyperplanes for the partial spherical sums.
- 31–60. Dominance orders multiplicative valuations. An exponent is a linear functional satisfying the torus relation after averaging, so eigenvalue arguments must track the mean.
- 61–90. Define degree using the later entry divided by the earlier one. Left upper unitriangular multiplication preserves a column difference when all lower entries agree.
- 91–120. Unique representatives index the whole coset sum exactly once. Its level invariance allows averaging, making all terms equal to the same translated mean.
- 121–150. Dominance makes the reciprocal ratios integral. Index upper unitriangular entries by classes modulo those ratios and seek one representative per coset.
- 151–180. Reduce k to an upper unitriangular u by imported factorization. The conjugation condition is vanishing of the classes of u⁻¹r(c). Compare from the bottom of each column.
- 181–210. Equal lower classes give equal chosen entries. The difference identity then proves equality at the current entry. Finite injectivity gives a unique preimage of zero.
- 211–240. Quotient cardinalities are inverse norms. Nonzero product proves finiteness. Lift the chosen matrices to pro-Iwahori and apply uniqueness and averaging.
- 241–270. For a first uniformizer only pairs starting at zero contribute, giving q^(N−1). Partial cosets impose integrality of initial inverse columns at fixed colength.
- 271–300. Left parahoric multiplication preserves the initial column condition. For later indices the possible inverse denominator is absorbed by a maximal-ideal entry.
- 301–330. Right integral GL preserves the condition too, and inverses give both directions. Finiteness follows from the basic double coset. At r=0 recover heckeGL.
- 331–360. At r=N positive colength contradicts determinant integrality of both inverses. Dividing one row shifts colength. A diagonal projection converts the initial column constraint to residual kernel vanishing.
- 361–390. Normalize a row by its first nonzero coordinate at r. There are q^(N−1−r) possible tails before imposing annihilation of the reduced lattice.
- 391–420. If the next basis vector is included no normalized row kills the lattice. Otherwise coordinate r is a nonzero linear functional on the (j+1)-dimensional kernel.
- 421–450. Its fibre at one has q^j elements. Partial operators send spherical vectors to parahoric invariants. At colength zero they act as identity there.
- 451–480. After a lifted row operation the divisibility test becomes membership in the transpose kernel. Thus the sum of indicators counts the difference of two nested sets with factor q^j.
- 481–510. Outside the larger set both terms vanish. For the operator version require invariance under pro-Iwahori matrices with off-diagonal entries only in row r. Lift tails in that row.
- 511–540. Check the chosen row modulo the maximal ideal and remove inverse translations under ψ. Move remaining translations into the test function while retaining finite coset support.
- 541–570. Compare coefficients after interchanging finite sums. Applying ψ leaves the full row count on the translated side. Restate with inverse invariance.
- 571–600. Apply the recursion to an exponent, descending from r=N with colength zero separate. A uniformizer at r needs a parahoric translation bound.
- 601–625. That bound permits evaluation with modulus q^−(N−1−r), canceling the row count. The remaining q^−j advances the binomial normalization in the elementary symmetric recursion.
- 626–655. For m+i+j=N, inverse transpose and a diagonal rescaling exchange complementary colengths. Transport the right-invariant indicator then undo the left translation.

## Lib/LocalGL/Iwahori/SphericalExponents.lean | 1–639

- 1–30. A sorted unramified exponent surviving somewhere must survive on some spherical vector. Separately study preservation of the corner scalar condition by the first Hecke operator.
- 31–60. Sorting allows ties. The argument uses residue columns and swaps in the final block of a sequence of parahorics.
- 61–90. A diagonal entry of k⁻¹k forces matching unit entries in its product sum. Start counting residue columns by last nonzero coordinate subject to required nonzeros.
- 91–120. For each possible last j, count q−1 choices at forced nonzeros including j and one after j. Swaps within the final block preserve the parahoric.
- 121–150. Raising m to the highest level forces row m off-diagonal reduction zero. Track instead the reduction of column m under left multiplication to describe translates.
- 151–180. Equal reduced columns imply the ratio fixes x. Extend the resulting vector function by zero off realized columns. Begin constructing a lift via replacing one identity column.
- 181–210. The new determinant is the pivot unit. A parahoric column cannot vanish from m onward because the inverse row must meet it in a pair of units.
- 211–240. Lift a nonvanishing tail using its last unit, then swap from m to that position. Iwahori invariance removes the lift. The column function is equivariant even outside the orbit.
- 241–270. A reduced row supported in one coordinate detects exactly that coordinate since the matrix is invertible. Reindex the restricted sums via the induced linear equivalence.
- 271–300. Take all columns for y and those with mth coordinate nonzero for z. The updated level fixes z by the row test. Compute functional values by the last-position formula.
- 301–330. The full sum is already fixed. Swapping z changes its required nonzero to i. For j>i the additional constraint costs another factor 1−1/q.
- 331–360. In the line stabilizer the inverse corner is a unit. Normalize that inverse row and insert it into identity to clear the original first row by pro-Iwahori multiplication.
- 361–390. Define scalar action intersected with pro-Iwahori invariance. Once the first row is cleared, conjugation by the first uniformizer stays parahoric.
- 391–420. Intersect the parahoric with the stabilizer of y to get compact S. Parahoric conjugates of pro-Iwahori lie in S. Cleared elements commute with translation on y since the corner stays unchanged.
- 421–450. Average over S, clearing a row inside the pro-Iwahori mean. At identity the means agree, and general k gives the required scalar action. Multiply by the Hecke degree.
- 451–480. For spherical descent use the inverse uniformizer in slot m. Conjugation converts a column condition to a row condition, shifting the special index to the highest level.
- 481–510. Swapping moves the diagonal translation to slot i. Check the monomial valuation inequalities, giving the inverse character value times q^(N−1−i).
- 511–540. Induct on the cutoff for vanishing of swapped evaluations. If l(x) survives, m is at most the current j. Use the orbit sums to construct a stricter test.
- 541–570. Subtract a multiple of x from the translated z to cancel the j term while all later terms vanish. Conjugation gives the same fixing condition for the new vector.
- 571–600. The zero mean reduces l(z) to a_m/q. Inductive vanishing would force θ_j(ϖ)=qθ_m(ϖ), impossible by nonincreasing size and q>1.
- 601–620. Unramifiedness removes diagonal unit characters. Normalizing all diagonal entries reduces Iwahori invariance of the exponent to its pro-Iwahori invariance.
- 621–639. Induct from spherical means to Iwahori means, invoking the cutoff N case where no prior swapped vanishing is needed. The last mean preserves l itself.

## Lib/GaloisRep/BaseChange/IwahoriEigenforms.lean | 1–837

- 1–30. Local pro-Iwahori cocycle splitting and strict dominant matching support a transfer at a single lift. The norm length is the extension degree.
- 31–60. Match by twisted diagonalization and the separation of diagonal valuations. The local algebra initially uses a general isometric field endomorphism.
- 61–90. Isometry preserves pro-Iwahori membership and all iterated valuations. Seek a coboundary by weighting partial norms by translates of a trace-one integer.
- 91–120. Integral weights preserve integrality and strict lower smallness. The trace sum normalizes the diagonal modulo the maximal ideal. Multiplication after σ cycles through the summands.
- 121–150. The cyclic sum is fixed. Positive period gives surjectivity for the imported strict-dominance diagonalization. The same conjugator acts ordinarily on the twisted norm.
- 151–180. Downstairs apply diagonalization with trivial twist. Lift each principal-unit correction through the assumed norm surjection to get a conjugate diagonal norm upstairs.
- 181–210. Distinct valuation slots remain distinct after norming since the correction factors are units. Fixed norm values allow polynomial norm interpolation modulo each linear factor.
- 211–240. Pairwise coprimality combines those factors. Matching characteristic polynomials and index separation force equal diagonals in the same order, so polynomial evaluation transports by conjugation.
- 241–270. Compare ordinary and twisted diagonalization of a. The action scales each column of k separately, so dividing by its unit diagonal gives a fixed matrix.
- 271–300. Descend the normalized matrix. The other factor maps to a product of the diagonal, a principal-unit norm and k⁻¹. Reflect pro-Iwahori membership using valuation equivalence.
- 301–330. Cancel t to show a⁻¹δ belongs to the level. Matching asks for norm congruence, double coset equivalence under the actual norm condition, and containment in one coset.
- 331–360. Require strict valuations on both sides and realization of P on either support. Plan interpolation from the norm diagonal to a chosen diagonal before norming.
- 361–390. Both support alternatives give a diagonal ν(d₀) realizing P. Interpolate on its distinct entries. Any other realization conjugated to ν(d) uses the same ordered values.
- 391–420. The interpolated matrix lies upstairs by its factorization. The converse uses normalized descent, and a general supported norm preimage uses the ratio calculation.
- 421–450. Return to the unique lift of a split place. Evaluation at the fixed lift intertwines iterates. Seek norm surjectivity specifically on principal units.
- 451–480. Put x−1 at the unique lift and zero elsewhere. This comes from downstairs and reduces to zero everywhere. Apply tame norm lifting there, then evaluate the congruence and product locally.
- 481–510. Test the global period on a single-coordinate adele. For a locally fixed element the same extension by zero is fixed globally by uniqueness of the lift.
- 511–540. Descend that adele and evaluate downstairs. The local norm is the component of the idele norm, with all Galois conjugates enumerated by powers.
- 541–570. Tameness at zero supplies the local integral trace-one witness. Apply pro-Iwahori Hilbert 90 after retraction and embed its solution, using the kernel to check splitting on support.
- 571–600. Cut an adelic polynomial to one place. Coefficientwise iteration evaluates its norm as the local twisted norm. Specify reindexing and characteristic polynomial compatibility.
- 601–630. The action is isometric, giving twisted invariance. Local norm preserves strict ordering, and both kinds of support map into those of the local comparison.
- 631–660. Apply local matching, lift coefficients by single adeles, then use the one-sided criterion with character triviality and splitness. Reindex the quotient equation for the local test.
- 661–690. The two local implications give indicator equality and level membership. Construct the local retractions by evaluating components and renumbering.
- 691–720. The unique lift is fixed by a nonidentity automorphism. Verify level stability by isometry, equality of pullbacks by equivalent valuations, and continuity of renumbering.
- 721–750. Take the upstairs level preimage itself for splitting and matching. For all dominant elements, translated means compose and degrees multiply on fixed vectors.
- 751–780. The transfer goal has weak agreement away from w and a norm-composed Iwahori character at u. Account for the degree when passing from averages to Hecke sums.
- 781–810. Choose a strictly dominant distinguished index. Use all dominant indices as generators. Their multiplication commutes and carries the strictly dominant subset into itself.
- 811–837. Every relevant generalized space contains f and the distinguished eigenvalue is nonzero, giving the trace condition. Cancel the common degree and use norm compatibility of absolute values.

## Lib/GaloisRep/LocalGlobal/IwahoriCompatibility.lean | 1–730

- 1–30. At a split place seek annihilating polynomials from sorted pro-p Iwahori data. Away from ℓ a special parahoric type leads to a trace identity on the inertia difference.
- 31–60. PolyKillsAt evaluates on r(s) where ℓ is a unit. Above ℓ it requires potential crystallinity and tests linearFrob for Weil pairs. Keep the absolute-value twist of torusChar.
- 61–90. A principal unit in one slot is dominant and its diagonal lies in proIwahori. Averaging fixes f, so nonvanishing of f forces each ξ component there to equal one.
- 91–120. Reduce a valuation-one unit and take its (q−1)st power to get a principal unit. To remove a Frobenius factor require nonzero roots a and all positive powers with paired roots αᵢaᵢᵐ.
- 121–150. Apply the same ring lemma to representation matrices and to linearFrob. Above ℓ write q as an ℓ-power to obtain the Weil pair for φ⁻¹, potential crystallinity and multiplicativity on the relevant products.
- 151–180. Average the exponent representative u for the invariant Hermitian form over integral GL. Sorted unramified data ensure a nonzero average. Its cyclic span gives the same P, and Vieta accounts for q raised to choose(j,2).
- 181–210. Satake tests T in the second argument. Commutation with the adjoint on spherical vectors makes Tg−tⱼg orthogonal to itself, so positivity forces the vector identity. Next propagate the norm ordering.
- 211–240. Divide x by the kth uniformizer power and use q−1 to remove unit effects on norms. For k positive the preimage D of the cyclic group generated by (|x|, ξ x) contains all k(q−1)st powers, hence has finite index.
- 241–270. For equal order and local Artin symbol, test the quotient against a (q−1)st root of a uniformizer. The tame symbol makes the quotient principal, enough for equality of all character values.
- 271–300. If D is everything, comparing absolute values at a uniformizer forces k to divide one. Units then require exponent zero, giving unramified ξ. For a prime dividing the index take an element of that order in the quotient dual.
- 301–330. Pull back the dual character. If it also kills the norm image, the class of any witness to nontriviality is missed, strictly decreasing the index. Start the attached standard-space case with nonempty rank and Weil data.
- 331–360. In the unramified case apply sphericalCompat_std to the replacement form for P, extracting finite type, weight jumps and the mapped annihilator. For positive order impose the symbol of x and qᵏ-power action of s⁻¹.
- 361–390. Induct strongly on D.index across fields and k. Index one reduces to the spherical result. Otherwise the prime order character χ killing D is tame. The imported step has one place above w, with μ locally trivial and its symmetrization realizing χ.
- 391–420. Transfer the eigenvector with norm-composed characters and use agreement to get DescendsAt for an attached r′. Since x is a norm, residue degree e divides k. Record both kernel conditions for s and choose y of order k/e for its lift.
- 421–450. Ny has the same order and symbol as x, enough to preserve character data and sorting. Absolute-value compatibility identifies the new subgroup with the norm preimage of D. Since χ kills norms, recurse at smaller index and descend all three conclusions.
- 451–480. Sorting at the chosen uniformizer suffices for positive order. At zero take finite type and jumps from the uniformizer case and pair x with every positive uniformizer power for the Frobenius removal argument.
- 481–510. Finish the product by multiplicativity. Now compare a vector of an isotypic space for standard V with its attached matrices at a split place away from ℓ.
- 511–540. IsParahoricCompatible requires all polynomials vanishing on the given d-values to kill T, commutation, and one exponent detecting the vector with product annihilators for FTᵇ for every b. Fix symbols for the uniformizer and unit separately.
- 541–570. Equal slot scalars must imply equal blocks, putting the required permutations in the parahoric. The sorting theorem yields an exponent nonzero on y and a reordered eigenvector z inside its cyclic span.
- 571–600. Use z for the same Hecke system. Finite inertia image away from ℓ gives semisimplicity and the stronger polynomial conclusion. The inertial commutator comes from unit one, so X−1 kills its matrix and F commutes with T.
- 601–630. Apply the symbol calculation at ϖuᵇ and undo the permutation. In the matrix lemma d equals one off slot zero and ζ there. Testing (X−1)(X−ζ) makes T act by ζ on the image of T−1.
- 631–654. Move T−1 through evaluation and cancel ζᵇ. The factorial condition separates the first N powers, without requiring infinite order. Entrywise Vandermonde isolates the constant coefficient, whose tail product is nonzero, forcing F(T−1)=α₀(T−1).
- 655–675. For the line stabilizer assume χ(u) nonzero and its N! power different from one. Here T denotes inertia minus identity. The trace comparison permits arbitrary polynomial G and auxiliary matrix M.
- 676–700. Insert an extra left matrix B in degree one. A nonzero discrepancy z remains in both subspaces by Hecke stability. Its type at the identity forces χ(1)=1 even though χ is given as a function. Slot zero is distinguished.
- 701–730. Take an exponent detecting z. The Hecke degree q^(N−1) cancels the modulus, giving θ₀(ϖ) through the functional. The matrix lemma gives the same scalar on the image of T, contradicting detection. Horner induction extends to G without dividing traces.
