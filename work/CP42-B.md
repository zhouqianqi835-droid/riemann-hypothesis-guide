## Lib/General/Algebra/AdicCompletion.lean | 1–771

- 1–30. The roadmap separates convergence of two-generator Cauchy sequences from freeness, which also needs separatedness and a rank bound.
- 31–60. The coordinate forms recover finite combinations. The prime parameter gets its own typeclass before introducing norm and divisibility lemmas.
- 61–90. The p-adic field class requires a normed algebra. The complex isomorphism lands in the algebraic closure while the place maps into its completion. Norm preservation gives 1/p.
- 91–120. The closed unit ball inherits valuation, local and integral closure structures. Divisibility reverses the norm comparison.
- 121–149. Localization supplies flatness. Coprime integers retain norm one and reflecting divisibility inductively needs cancellation of the target uniformizer.
- 150–180. Separatedness detects equality modulo all powers. Completeness puts the ideal in the Jacobson radical for unit lifting and transfers to the base via its image ideal.
- 181–209. Differences between successive even terms split into xⁿ and yⁿ multiples. Solving both recurrences makes the corrected sequence constant and the Cauchy property recovers all terms.
- 210–239. Agreement at a common approximation makes the image difference divisible by pⁿ. Only separatedness of the target enters this extensionality test.
- 240–269. Pullback containment passes to powers, so components descend through the quotients. Differences of Cauchy representatives verify compatibility for the lift.
- 270–298. Component evaluation checks agreement on the original ring. Determination on the image transfers identity and multiplication laws to extended endomorphisms.
- 299–332. Localizing requires every translate of the denominator to become a unit. Witt coordinates use functoriality and equivariance propagates through the scalar tower.
- 333–358. Finite generation of the principal ideal identifies the evaluation kernel with multiples of πⁿ. Choosing a quotient representative gives an approximation.
- 359–393. Evaluation reflects divisibility on original elements and detects zero. Regular multiplication identifies X with nX and completion of the latter injects into the completed X.
- 394–427. Tensor surjectivity gives precompleteness of finite modules. Coordinate projections into a separated module distinguish points after completion.
- 428–457. A finite free basis gives completeness. Surjectivity modulo I yields surjectivity after completion and comparing levels n and 2n kills the kernel, allowing descent.
- 458–486. Express membership by two scalar multiples. After solving at exponent one, regularity modulo a lowers the exponent on t with t zero handled separately.
- 487–519. Regularity of z modulo p and cancellation of nonzero p let p pass through zⁿ divisibility. The basis records density only modulo I and exact duality on finite sums.
- 520–543. Maximality supplies the residue field. Extend the prescribed independent images and restrict scalars along the surjection to prove density.
- 544–572. Independence first detects coefficients modulo I. Two applications of power lifting and I²ⁿ ⊆ (pⁿ,zⁿ) give the continuity required to extend each coordinate.
- 573–599. Duality gives independence and the rank bound makes the index finite. Completeness of the finite free source and separatedness of M turn residual spanning into surjectivity.
- 600–630. Linear maps preserve the additive range nX and singleton ideal powers acting on X give exactly pᵏX, regardless of torsion.
- 631–657. Applying each coordinate to a finite approximation controls its coefficient error modulo Iⁿ, preparing convergence over finite subsets.
- 658–684. Lift y to the completion of finitely supported coefficients. Every finite superset of the nth support works by summing coefficient errors, giving membership in submodules containing IⁿA.
- 685–720. Separatedness kills elements with zero coordinates. Equal shift differences force each discrepancy into every power by iterating the one-step relation.
- 721–743. The shift operator reduces to identity modulo π. Lift after completion and recover the desired sequence one coordinate at a time by completeness.
- 744–771. Iterate the remainder choice and solve the source recurrence. Target injectivity identifies the images at zero. Finite multiplicity separately extracts a last divisible power.

## Lib/General/NumberTheory/CoefficientRings.lean | 1–214

- 1–31. The cardinality comparison distinguishes divisibility from inequality. The coefficient system uses integers of finite Galois extensions and low-priority subalgebra instances.
- 32–57. Each simple quotient corresponds to the unique maximal ideal. Additivity of length and multiplication of cardinalities give the residue-size power.
- 58–90. A nonzero maximal ideal gives finite residue field. Infinite modules have zero natural cardinality and thus infinite length. A finite source forces finiteness across the cardinal inequality.
- 91–119. Divisibility permits an infinite target since its length is top. Coefficient rings intersect the valuation ball with a restricted intermediate algebra.
- 120–148. Bounded norm bounds every minimal polynomial coefficient by the spectral criterion. Lifting this monic polynomial gives integrality over ℤℓ.
- 149–175. Containment in the finite integral closure gives module finiteness. The norm inequality places the quotient in the same ring, with zero divisor input forcing zero dividend.
- 176–214. Total divisibility, Noetherianity and a nonzero maximal ideal give a DVR. Finite generation gives compactness, while normal closures and monotonicity give directed eventual containment.

## Lib/General/Algebra/AbsIntegrallyClosed.lean | 1–155

- 1–32. Vanishing of the prime makes its iterated power map additive. Absolute integral closure uses positive-degree monic roots without assuming a domain.
- 33–69. The field criterion uses monic irreducibles. Mapping a monic polynomial preserves degree in a nontrivial target and integral closedness plus injection brings a root back.
- 70–98. Lift coefficients preserving degree and monicity to push roots forward. Power equations need positive exponent and the linear perturbation needs exponent above one.
- 99–121. Surjections cover all coefficients. Scaling roots by a common denominator makes coefficients liftable and its invertibility allows cancellation after evaluation.
- 122–155. Splitting off a linear factor reduces the degree. Absence of zero divisors in the target forces a prescribed root onto one factor, giving image membership for integral elements.

## Lib/Cohomology/Etale/Basic.lean | 1–1211

- 1–30. Spaces give free abelian functors in the first Ext variable. Density tests the inverse image over every representable point.
- 31–60. The comparison framework separates partitions by idempotents from descent for subfunctors locally full near each maximal ideal.
- 61–90. Scoped application syntax and a larger Ext universe support covariant functors. Čech degree m consists of m+1 coordinates with equal image.
- 91–122. Projections select coordinates and indexed sums retain their summand under maps. Cohomology uses standard Ext after free abelianization and lifting coefficients.
- 123–150. The representable varies contravariantly. Degree-zero precomposition pulls classes back and postcomposition adds covariantly in the coefficient arrow.
- 151–182. An endomorphism action on coefficients induces the module structure. A comparison restricts first, then pushes coefficients and pulls along the given source map.
- 183–211. Evaluating arrows makes fibre powers functorial. The fibre product enforces equality of images and Yoneda supplies the map from a point.
- 212–238. Disjoint summands descend separately. Density quantifies over all points. A quotient test needs universal factorization as well as ring surjectivity and the kernel bound.
- 239–264. Partitions require quotients for nonidentity idempotents and preservation of binary products by coefficients. Zariski descent is a stated property with all unit-making maps tested.
- 265–291. Restriction preserves the local witness outside a maximal ideal. Comparability takes the splitting idempotent from the source of the map.
- 292–319. Fibre cancellation survives coarsening because the new generator assignment extends along the old labels. Products of abelian functors and projections act objectwise.
- 320–350. Objectwise bijectivity gives an isomorphism when forgetting reflects isomorphisms, preparing passage to ring-valued tests.
- 351–381. Test rings require reducedness and piecewise divisibility in addition to monic roots. The category includes nonlocal rings as a full subcategory.
- 382–411. Pulling locally constant functions back along spectral comaps makes coefficients covariant. Restriction to tests and free abelianization give cohomological pullback.
- 412–442. Dense image concerns the restricted range. Taking the ring map corresponding to the composite spectrum morphism gives a natural structure map under extension.
- 443–473. Vanishing and invertibility of prescribed subsets define stable point subfunctors. Base change uses a representable fibre product.
- 474–502. Valuation subrings inherit absolute closure by relative integral closedness. Clopen fibres supply idempotents for locally constant function expansions.
- 503–536. Only the matching fibre contributes at each point. In an extended ideal, span induction uses total divisibility to choose a single original divisor of a sum.
- 537–560. Total divisibility on an absolutely closed domain permits the trivial partitions. Product reducedness follows componentwise.
- 561–591. Product roots are chosen by projected evaluation and comparisons by coordinatewise idempotents. Multiplying either input by units preserves the mapped divisibilities.
- 592–618. Mapping idempotents transfers comparability internally. Localized fractions are associates of numerators and radical quotients retain reducedness.
- 619–650. In a local test one side of each partition is a unit. Total divisibility forces a zero product to divide one square, so reducedness gives a domain.
- 651–679. The valuation ring identifies with its integer subring in the fraction field, transporting localization. Localization and quotient closure give algebraically closed fraction and residue fields respectively.
- 680–709. Exact functors preserve finite limits and colimits and are additive. Scalars act by push and the Grothendieck category instance supplies the context for injectives.
- 710–740. Generalizing coefficients permits dimension shifting through the cokernel of an injective embedding. Degree zero is represented by maps and this induction proves functor composition.
- 741–771. Naturality of connecting classes transports a transformation of exact functors through induction. Associativity gives pullback and push composition and commutation.
- 772–805. Pullback commutes with coefficient scalars. Identity restriction follows by shifting, isomorphisms invert pullbacks and compatible coefficient squares commute with comparison.
- 806–835. Composite comparisons reverse the test functors and whisker the first coefficient arrow. Degreewise bijections cancel and identity-source comparisons reduce to push.
- 836–868. Naturality moves a transformation between restriction functors from coefficients to the source. A commutative square identifies pullbacks and exact functor composition combines comparisons.
- 869–900. Forgetting module structure and lifting universes retains a scalar action through the endomorphism map on functors.
- 901–932. Scalar-compatible ring homomorphisms give algebra arrows. Restriction along R → k makes Spec contravariant over Spec R and Yoneda gives k-algebra points.
- 933–966. The tangent setup uses square-zero extensions. Projection to the base is onto with square-zero kernel, allowing lifts of points.
- 967–990. Points move covariantly with algebra maps. A point over the dual extension encodes tangent directions by evaluation against vectors.
- 991–1021. The determinant identity is pointwise, with injectivity after c on the chosen directions. Nullity requires finite coincidences and weighted cancellation conditional on admissible polynomials nonzero at one.
- 1022–1049. Congruence tests formal cancellation after Frobenius on residue-characteristic fields. Covering surjectivity is on schemes and unique group translation is required on characteristic-zero field points.
- 1050–1075. Natural assignments on points extend objectwise by the free group lift, with naturality checked on generators.
- 1076–1105. Evaluation and extensionality reduce to generators. The whiskered free-forgetful adjunction supplies the Hom correspondence.
- 1106–1132. Additive Yoneda turns lifting against an epimorphism into evaluation at one object and a surjective preimage. Evaluation respects sums.
- 1133–1161. Naturality descends maps modulo the component ranges. Quotient representatives prove the projection epic, specializing to relative free groups on subfunctors.
- 1162–1189. Joint reflection by evaluation lifts objectwise exactness. Component injection and surjection supply the remaining mono and epi for short exactness.
- 1190–1211. Annihilating the original map permits descent through each quotient. Cancel the epic projection to compare relative maps on generator classes.

## Lib/PadicComparison/Descent/TestCategory.lean | 1–657

- 1–31. The framework separates complete p-torsion-free algebras from products of cells. Flat base change is a property of the source of Ext.
- 32–60. The ideal records factorial divisibility for every exponent without choosing divided powers. Closure under addition must account for mixed terms.
- 61–92. Binomial coefficients combine both factorial divisors into n!. Ring maps preserve these divisibilities and induce quotient maps. Completeness and regularity are separate fields.
- 93–121. Crystalline reduction gets its scalar action through the base quotient. Representatives check compatibility and functoriality. Restriction retains both underlying ring properties.
- 122–150. Regularity survives principal completion. The next tensor construction requires a compatible scalar tower from S through T.
- 151–184. Left tensoring gives an additive functor to T-modules. Inserting m is additive in m and moving S-scalars across the tensor product gives balancing.
- 185–210. Postcomposition on Ext turns insertion into the base-change map. Tensor induction proves T-linearity. Bijectivity for all flat inputs remains an explicit condition.
- 211–238. Whiskering module maps gives coefficient comparisons. Algebra base change tensors on the left. If p were invertible, separation would equate zero and one.
- 239–265. Cells require p nonzero in complete absolutely integrally closed valuation domains. A nonempty product carries one structure map from the integers of Cp.
- 266–296. Morphisms are algebra maps of products. Divisibility by pⁿ is coordinatewise, giving both separation and the product of chosen limits.
- 297–330. The tilt inherits its algebra map by functoriality. Twisting changes the original structure map while retaining the underlying rings and maps.
- 331–360. Completion acts by the induced map on quotients and detects both functor laws there. Constant coefficient and Fontaine’s map give distinct Ainf-algebra structures.
- 361–382. Witt vectors use induced scalar maps through W(k). Period algebras base change these vectors before completing. Test points restrict algebra points.
- 383–407. Roots of units are units, making their additive presentation divisible. Extending the integer multiple map to the rationals makes the choices compatible.
- 408–430. A locally constant function defines candidate values in all localizations. The structure sheaf gives a route to representing them by one global element.
- 431–462. Each open fibre has a fraction with denominator one. Localization detects ring laws. Comparing an idempotent with its complement lifts it and hence its indicator.
- 463–488. Frobenius fixes every locally constant prime-field function. The constant coefficient of ξ defines p♭ and its regularity is imposed alongside perfection.
- 489–519. Reduction means surjectivity and exactness after multiplication. For perfect Witt inputs separate the trivial ring before deriving characteristic p and identifying the kernel.
- 520–549. Perfection gives complete Witt vectors with regular p. The zeroth coefficient kernel is (p) and vanishing through index k−1 detects pᵏ multiples.
- 550–573. Bundling these facts preserves the domain hypothesis on the base. Nondivisibility of ξ by p and its primality make p♭ nonzero and noninvertible.
- 574–602. Tensor right exactness preserves reduction. Tensoring against a module killed by m annihilates the kernel contribution, giving bijectivity. Pure tensors determine additive maps.
- 603–630. Bézout domains give flatness from torsion-freeness. Divisors of powers of a regular element act regularly. The stronger tensor claim uses flatness after reduction.
- 631–657. A free presentation of L stays left injective after reduction by regularity. Flatness over O and base-change cancellation transfer this to M′, then balancing exact sequences gives regularity on L ⊗ M.

## Lib/General/Geometry/GaloisCovers.lean | 1–835

- 1–31. Countability allows compatible embeddings and analytic generic points. The complex torsor criterion still assumes scheme surjectivity and injective base maps to characteristic-zero fields.
- 32–64. Separating families combine reducedness and density. Relative Steinitz requires algebraic closure, equal cardinality and faithful embeddings of the countable base.
- 65–97. Uncountability forces each transcendence basis to have full cardinality. Renaming variables identifies the generated algebras and extension to closures respects the original maps.
- 98–128. Adjoin continuum many variables and take the algebraic closure of the fraction field. Both cardinal bounds permit applying relative Steinitz and composing with its inverse.
- 129–159. Witt vectors contain the prime-field Witt ring and thus have characteristic zero. Finite simple extensions give a finite monoid algebra mapping onto the needed Teichmüller values.
- 160–186. Integrality puts the lifts in a domain admitting a complex embedding whose kernel lies over zero. The first Witt coordinate reflects equality and validates the chosen faithful character.
- 187–214. Finite type on each affine open gives a quotient of a polynomial ring over a countable base, so the sections supply countably many analytic tests.
- 215–240. A field-valued point factors through its image’s residue field. Localizing countable sections and passing to the quotient preserves countability.
- 241–269. Baire simultaneously avoids the boundaries of nonvanishing loci. Analytic continuation on a preconnected open makes each nontrivial nonvanishing locus dense there.
- 270–292. A connected neighbourhood stays in one affine open by holomorphy. A simultaneous nonvanishing witness belongs to every basic neighbourhood of each nearby image, fixing specialization direction.
- 293–320. Local specialization propagates over the connected parameter domain. At a boundary point apply the local lemma inside the good open and compose specializations.
- 321–350. Reduced closure data consist of a closed immersion into a finite product and dense lifts of the tuples over a fixed complex point.
- 351–380. Projection recovers each coordinate. Existence follows from reduced closure of the product maps and the monic inclusion lets projections detect equality.
- 381–405. A compatible reindexing places all distinguished points in the target closure. Density in a reduced source gives factorization and projections verify its point action.
- 406–430. The finite algebra criterion needs faithful scalars and all invariants to come from the base. Summing the right action gives an invariant trace by reindexing.
- 431–452. A maximal ideal over two twisted multiplication kernels contradicts unique translation between residue points. Chinese remaindering gives a delta tensor yielding the trace dual expansion.
- 453–473. Exchanging trace coefficients proves the tensor symmetry needed for formal unramifiedness. The dual expansion splits a finite free presentation, giving projectivity and étaleness.
- 474–501. Encode two arbitrary field points in one fibre-product point. Its countable residue field embeds compatibly into ℂ because base embeddings are injective.
- 502–534. Cancel the epimorphisms induced by field extensions to descend unique translation. For underlying points use the residue field of a pullback point to get an orbit witness.
- 535–562. An injective projection bounds each fibre by a finite orbit. The universal pullback lift between affine schemes gives an algebra map via full faithfulness.
- 563–591. Pull back the covering action to algebra endomorphisms. The monic projection reflects equality, allowing computation by composing the associated spectrum maps.
- 592–620. Contravariance reverses products and the characteristic-zero torsor condition gives unique translation of algebra points. Faithful extensions of residue fields jointly detect reduced Artinian elements.
- 621–646. The Artinian product decomposition also assembles componentwise lifts. Smooth base change of integral closure descends integral elements from the generic algebra over a normal domain.
- 647–676. Lying over produces a prime containing I above any given contraction since I contracts to zero. Orbit translation and injective projection put the element in every prime.
- 677–704. Agreement of all evaluations forces a value into the Galois fixed field. The pullback criterion requires a reduced finite algebra, monic projection and an étale chart over a normal domain.
- 705–730. The generic étale algebra is a finite product of fields. Lift a point over each algebraic closure and combine these to detect the base faithfully.
- 731–757. Invariants descend componentwise then by integrality. All conjugates of the remaining difference lie in the kernel, so reducedness kills it. Flat preimmersions preserve reduced stalks.
- 758–790. Paste pullback squares to transport relative dimensions zero and d. Faithfulness gives the factorization of the characteristic-zero field map through the generic field.
- 791–810. Generic points have characteristic zero and the generic source stays reduced. Finite orbits give quasi-finiteness and properness gives finiteness, leaving relative dimension zero.
- 811–835. A smooth affine chart is étale over the polynomial ring on d variables. Finiteness makes its inverse image affine and the pasted square satisfies the algebra criterion.

## Lib/General/NumberTheory/PadicLimitsValuation.lean | 1–369

- 1–31. The bound for algebraicity ranges over all isomorphisms at a single prime. Quadratic approximation tracks the norm simultaneously and valuation is truncated outside the unit ball.
- 32–64. A transcendental element of arbitrarily large norm exists by countability of algebraic values. Matching evaluations on ℚ[X] contradicts the common bound.
- 65–99. The residue has characteristic p. The continuous additive character associated with u−1 evaluates at qⁿ tending to zero in ℤp, so the powers tend to one.
- 100–131. Equal residues and a unit limit put the quotient near one. For the noninert prime norm the fixed residue is in the prime field and an integer suffices.
- 132–159. Inertness excludes two. Frobenius exchanges β with 1−β and negates the nonzero denominator 2β−1. Both extracted coefficients are prime-field elements.
- 160–186. The bounded image of quadratic integers lies in the valuation ring. Lift the unit residue and its pth power by a single integer and its conjugate.
- 187–216. Iterating the qth-power identity controls both limits. Multiplying gives ζᵖ⁺¹ along the same sequence. Truncation limits the general product law.
- 217–247. Treat zero separately before logarithms. The second argument’s unit-ball bound avoids truncation there and the resulting inequality recovers divisibility.
- 248–277. Norm order reverses valuation order. Taking positive parts gives subadditivity on products but exact scaling on powers, including exponent zero separately.
- 278–309. The extended rational norm computes valuations of nonzero integers and gives v(ℓ)=1. Units have norm one and a chosen irreducible scales the length map.
- 310–339. Zero maps to infinity. Factoring a nonzero element into a unit and uniformizer power identifies normalized additive valuation with v and proves independence of the uniformizer.
- 340–369. Additivity gives monotonicity and natural scaling. Primitive roots of positive order eventually lie in the directed system by norm one. Compactness gives finite quotients by open nonzero ideals.

## Lib/GaloisRep/Pseudocharacter/SemisimpleRepresentations.lean | 1–653

- 1–30. Trace nondegeneracy only detects elements of the image span. Conjugacy, continuity, cancellation of disjoint character families and eventual invariant lattices are distinct goals.
- 31–61. The normal restriction argument passes from semiprime span to matrix blocks. Multiplicities will be read on primitive diagonal idempotents in nonempty blocks.
- 62–91. Block diagonal assembly preserves algebra operations and summing diagonal matrix units in each block gives the product identity.
- 92–122. Rank comparison embeds one range in the other. A projective lift and left inverse give rectangular factorization. Characteristic zero detects vanishing rank from trace.
- 123–151. Algebra maps preserve the corner idempotents. For a lift of a trace-orthogonal element choose an idempotent generating its principal left ideal.
- 152–182. Cyclicity and spanning kill the trace on that ideal, hence the image of its generating idempotent. A tracial functional has constant diagonal values and vanishes off diagonal.
- 183–209. Natural multiplicities repeat the blocks. The trace at one fixes total size by injectivity of natural casts, permitting reindexing and passage to units.
- 210–236. The matrix-unit sum leaves one term on multiplying either side. Matching the proper inner index in each order gives identical products.
- 237–267. Expand in the product basis for full intertwining. Rank inequalities supply block factorizations whose assembled composite sums to the identity, yielding a split embedding.
- 268–300. The restricted span equals the generated algebra and is Artinian. Normality of the image ensures that conjugation by the larger group stabilizes it.
- 301–328. A minimal ideal inside the radical is killed by it via Nakayama. Conjugation preserves the radical, contradicting ambient semiprimeness. Wedderburn transports the spanning family to blocks.
- 329–358. A vanishing sandwich forces square-zero translated matrices and zero trace. Nondegeneracy therefore gives semiprimeness and survives restriction with normal image.
- 359–388. Pair the representations and verify semiprimeness componentwise. Equal traces on generators extend to all corners and give equal ranks, so the square split intertwiner is invertible.
- 389–416. On the finite-dimensional span, the common kernel of translated trace functionals vanishes. Matrix entries are linear combinations of these continuous translates.
- 417–444. Character twisting uses unit scalar multiplication. Cancellation will compare virtual traces on one joint block decomposition.
- 445–472. Twisted elements stay in the original span and the unit scalar cancels from trace tests. Cancellation assumes no common character between the two subtracted families.
- 473–500. Matrix projections of the joint span satisfy semiprimeness while the scalar coordinates have zero square at identity. Wedderburn gives a common domain for the two virtual traces.
- 501–525. A nonnatural corner value forces both scalar families to detect the corner. Sandwiching then identifies two forbidden equal characters. The identity value gives the desired remaining dimension.
- 526–550. A stable lattice uses one conjugating matrix for every group element. The proof separates bounding entries by Auerbach from confining them to a finite extension.
- 551–579. Conjugation preserves characteristic polynomials and inclusion maps their coefficients. Translated coordinate forms separate vectors already at the identity.
- 580–608. Auerbach selects dual coordinates among the forms. Using these rows and the basis columns bounds every conjugated entry. Compact entry ranges have countable dense sets.
- 609–633. Automorphisms fixing the dense values fix their closures. Finite subsets of the generators yield a countable closed cover. Baire and compactness give finitely many translates.
- 634–653. Enlarge the coefficient ring to contain each selected ring and the inverse translate entries. Matrix multiplication now captures every entry and the inverse basis change witnesses the lattice.

## Lib/GaloisRep/Pseudocharacter/Pseudorepresentations.lean | 1–711

- 1–32. The three steps separate spanning over a coefficient ring, recognition of traces by polynomial identities and recovery of continuity from uniform approximation.
- 33–62. Recognition assumes every identity for the fixed dimension. The tame pair criterion targets integral spanning, strong enough for residual irreducibility and lattice uniqueness.
- 63–99. Iterating conjugation raises the exponent to qᵏ. Commutation extends to mixed powers and norm-one differences give distinct residual eigenvalues.
- 100–130. Commuting with a spanning family forces a scalar by matrix units. The tame criterion also assumes periodicity after the dimension many q-powers.
- 131–160. Reduce the characteristic root and move its eigenvector by Frobenius powers. Conjugation gives the new eigenvalues while invertibility preserves nonvanishing.
- 161–194. Applying a relation to translated eigenvectors yields a Vandermonde system. Its independence gives unit determinant over O. Periodicity ensures inverse Frobenius power commutes with this basis.
- 195–227. Stability extends by span induction after any map to a field. Acting on one nonzero coordinate by matrix units and rescaling produces every vector.
- 228–257. Treat empty dimension separately. Integrality of conjugates of a spanning family extends to all integral matrices by additivity and scalar compatibility.
- 258–290. Matrix units give integral mixed entry products. Cancel one nonzero inverse entry after norm comparison inside O to show maximal-entry normalization and its inverse both descend.
- 291–324. Uniform closure means a single finite combination works at every argument for each positive tolerance, using closed metric entourages.
- 325–351. A closed monoid pairs a target with arrays indexed by positive tolerance and finite slots. Approximation is uniform over the entire monoid as tolerances decrease.
- 352–382. Normalize at a nonzero evaluation of the eigenfunction. Uniform closure supplies finite approximants for every tolerance independently of any operator.
- 383–403. Products correspond to composed contractions. Evaluate the transported error at the normalizing point and extend the continuous bound to the monoid closure.
- 404–426. Monomials evaluate on products inside the monoid, including the empty product. Scaling and adding uniform limits transfer polynomial evaluations with unchanged weights.
- 427–450. The recursive polynomial retains factorial scaling in Newton’s identity. The induction tracks changes at all offsets m when adjoining one element.
- 451–478. Expanding at offsets one and m+1 proves the update formula. Constant terms handle the empty multiset and the elementary symmetric recurrence handles insertion.
- 479–508. For powers proportional to one element, recursion factors into shifted linear terms. Vanishing at offset one therefore forces a natural multiple of the scaling factor.
- 509–540. More than n² translated trace forms force dependence by dimension. Substituting linear combinations of variables transports trace identities to the group algebra.
- 541–569. Cyclicity gives the pairing ideal. Independent lifts modulo it would yield independent functionals even for n²+1 inputs, contrary to the matrix dimension bound.
- 570–600. Determinant identities force all such minors to vanish. Applying identities to commutators gives cyclicity and associativity yields two-sidedness, so the functional descends.
- 601–630. The Newton identity above the matrix size vanishes by eigenvalue count. For square-zero translates this kills their traces and proves semiprimeness in the quotient, admitting Wedderburn decomposition.
- 631–661. Scalar one in the power test gives natural corner traces. The identity trace fixes dimension, yielding the representation. The limiting statement needs nontrivial filters and a complete set.
- 662–690. Along each product filter, approximant differences tend to zero. Uniform convergence gives Cauchy first coordinates and eventual containment in the complete set gives limits in the closed monoid.
- 691–711. Uniform sums of continuous traces give continuity. Polynomial evaluation tends to the value on the target, preserving all identities. Trace nondegeneracy then upgrades continuity to the representation.

## Lib/Adelic/AutomorphicForms/SmoothAlgebraicForms.lean | 1–568

- 1–30. Weights combine column counts with determinant powers. Coefficients use inverse archimedean translation and the formal degree product is compared with dimension.
- 31–60. The compact signs and conjugate representation matter. Harish-Chandra entries are doubled and may be presented out of decreasing order.
- 61–90. Smooth functions intersect the coinduced space. Right translation preserves both conditions by associativity, giving a subrepresentation.
- 91–119. The rational weight action projects to infinite factors before applying the conjugate Weyl representation. Standard space forms carry finite adelic right translation.
- 120–150. The gauge measures the maximum p-adic coordinate after the inverse finite action through conjugated embeddings. Integral level constrains every place over p.
- 151–179. Apply a linear functional after inverse infinite action on the finite value. The highest-vector Gram functional specializes this construction and standardness reduces signs and space to canonical choices.
- 180–210. On arbitrary definite spaces use paired weights and the same right action. The quotient integral normalization fixes standard level volume one.
- 211–240. Paired values are rationally invariant by equivariance. The open intersection of both stabilizers gives smoothness, allowing the class integral.
- 241–269. Additivity of integration yields sesquilinearity with σ on the first input. Simultaneous translation preserves the integral by right invariance.
- 270–303. Consecutive entries strictly decrease, so indexing by a finite equivalence gives distinct entries and a valid parameter.
- 304–329. The row recurrence gives a step of twice column multiplicity plus two. Thus matching one entry and all steps determines the entire finite segment.
- 330–357. Orthogonality averages the product to inverse dimension times evaluation because the highest vector has unit norm. Coordinate projections detect vanishing against all translates.
- 358–379. A functional killing the highest-vector orbit vanishes by the same integral. Any proper span would admit a nonzero annihilator.
- 380–405. The common kernel of translated Gram functionals is zero. Finite dimensionality gives dual spanning and both cyclicity statements hold for every determinant twist.
- 406–430. Injectivity makes decreasing positions a permutation. Lowering a threshold strictly enlarges the upper set by including the given index.
- 431–461. Chosen parameter indices form a bijection by cardinality. Strict decrease identifies their lower intervals with greater-value sets and gives the rank threshold bound.
- 462–490. Surjectivity of positions identifies the two finite images. Uniform positive signs make the mixed gap condition empty while parity follows from the doubled formula.
- 491–520. Complementary counts compute twice rho, recovering determinant shift plus row length for the lowest K-type. Decreasing order supplies the indices for compact minors.
- 521–547. Conjugation and transpose identify compact coefficients with weight minors. Their product computes the highest-vector Gram coefficient and inversion removes conjugation.
- 548–568. Schur orthogonality evaluates the product of squared moduli. Splitting the finite product integral gives reciprocal formal degrees, then injectivity of inversion gives dimension.

## Lib/GLn/SchurModule/SchurNorm.lean | 1–378

- 1–31. The rectangular adjoint includes determinant powers from columns reaching the smaller rank. The norm estimate uses nonnegative squared singular values weighted by diagram rows.
- 32–60. The form uses the integral Gram matrix over ℂ. Rank compatibility excludes intermediate column heights and requires the target rank to dominate at each place.
- 61–88. Evaluate on vectors and compose row substitutions by transpose and conjugate. Determinant invariance under transpose gives the extra scalar before translating back from polynomials.
- 89–117. Enumerating a largest value first preserves the sum. Erasing one element from any nonempty subset bounds its product inductively. Filling rows are injective within columns.
- 118–142. Equal column fillings give products of diagonal entries. Different increasing fillings have different ranges, forcing a zero row or column in a minor.
- 143–171. Factor the Gram matrix through the filling matrix. Diagonal action converts the quadratic form into squared coordinate norms weighted by filling products.
- 172–198. Each column uses distinct rows, permitting the subset bound. Reordering the product by boxes separates full-height determinant powers from shorter columns.
- 199–227. Choose the enumerated nonnegative eigenvalues of zᴴz simultaneously for the sum and all column-product bounds.
- 228–250. Trace computes the squared entry sum and determinant the full-column factor. The spectral unitary passes through the adjoint identity and preserves the Gram norm.
- 251–279. Apply the diagonal estimate to transformed coordinates. The full-set product bound and the box count supply the remaining exponents, with nonnegativity preserving inequalities.
- 280–307. Base change respects the Schur matrix and integer powers of determinant units. Integral entries follow by lifting invertible matrices over the subring, including their inverses.
- 308–336. At standard space the infinite component applies the chosen CM embedding. Conjugated matrices remain unitary, preparing cancellation of twists.
- 337–356. Determinants times their conjugates equal one even after integer powers. The equal-rank adjoint preserves the Gram matrix and base change transports the rational action.
- 357–378. After a complex ring endomorphism the composite CM embeddings respect conjugation. This permits compact Gram invariance without requiring the endomorphism to preserve conjugation everywhere.

## Lib/Adelic/AutomorphicForms/PAdicGauge.lean | 1–886

- 1–30. Gauge integrality is pointwise after inverse translation. Inner products pair conjugate places and need a common stabilizer multiple. The rational coordinate metric assumes trivial automorphisms.
- 31–60. Class weights are reciprocal intersection orders for rational and conjugated level subgroups. The valuation module uses a chosen embedding of ℂ.
- 61–90. The induced place lies above p. Equivalence of valuations on completion preserves integral entries and inverses, enabling simultaneous integrality after conjugation.
- 91–126. Weak approximation in the open intersection gives a rational move with an auxiliary factor trivial above p. Rational equivariance cancels against inverse translation in the gauge.
- 127–154. Integral matrices act contractively in the ultrametric norm. Applying this to both directions gives equality. Homogeneity and evaluation at identity give the coordinate test.
- 155–184. The uniform bound on finite sums needs a nonnegative bound. Integrality at d tests values at g against gd and is closed under valuation-ring scalars.
- 185–213. Standard level controls every finite place. Rational translation to a point integral above p and equivariance reduce the global gauge test to ordinary coordinates there.
- 214–243. Move each chosen double-coset representative by its own rational element. Left multiplication preserves the class, so all can be made integral above p.
- 244–272. Finite-order character factors have norm one. Every supported delta summand differs by rational action and integral level translation, giving the original bound without a cardinality factor.
- 273–301. After complex automorphisms Gram invariance and root-of-unity norms control each summand. The transporter has at most the stabilizer order many terms.
- 302–329. Apply the triangle inequality to square roots of squared Gram norms, explaining the squared stabilizer factor. Level metrics will use the same integral Gram matrix.
- 330–360. Chosen places and twist places form two finite families with joint injectivity and no conjugate coincidences, including self-conjugacies.
- 361–390. Compact support away from both conjugates makes every selected reduction trivial. Letter substitution sums variables at prescribed sign and order before forming the linear polynomial map.
- 391–420. Integer Gram entries let σ act through the pairing with conjugation on both sides of σ in the first argument. Positive definiteness supplies the pointwise bound.
- 421–450. Each rational stabilizer weight splits across two square roots. Sum by triangle inequality then finite Cauchy–Schwarz. Restricting apartness gives the chosen-place instance.
- 451–480. The combined index selects the residual subgroup and reduction character. Level forms are the corresponding eigenspace with evaluation as functions.
- 481–509. Trivial reduction fixes each form, yielding spherical vectors off the conjugate closure. Evaluation and inclusion into smooth forms are linear.
- 510–539. Twisted conjugation σ⁻¹ conj σ gives a sesquilinear pairing via the smooth integral multiplied by the level index. Right translation acts through the reduction character.
- 540–569. Rational invariance and cancellation of the common finite-order scalar give the class sum formula after normalization. Gram symmetry transports through the twisted conjugation.
- 570–600. One nonzero representative forces a positive summand among nonnegative terms. Definiteness and positivity at identity automorphism construct the complex inner product.
- 601–629. Finite-dimensionality comes from the level space. The residual character has finite order and is trivial near identity because its reduction kernel is open.
- 630–658. Reindex both matrix sums by the place permutation preserving the Gram entries. Separate conjugate transformation hypotheses cancel the point-dependent scalars, leaving the two constants.
- 659–688. The conjugate norm bound uses different automorphisms for the two entries. Transpose preserves determinant twists and gives the algebraic Gram adjoint relation.
- 689–718. Unitarity exchanges inverse and transpose under conjugate weight embeddings. The two gauge hypotheses therefore bound the transformed vectors for matching transpose and inverse actions.
- 719–744. Adjointness cancels both actions in the dot product. Integral Gram entries put the result in the valuation ring and level integrality is the pullback of the gauge condition.
- 745–771. The common stabilizer multiple clears all rational weights of the integral pairings. Coordinates then record one entry per representative and Weyl index.
- 772–800. The rational metric has identical Gram blocks. Positivity follows under complex base change by Kronecker product. Trivial stabilizers make the class weights one.
- 801–830. Expanding the product-index sum recovers classwise pairings. Identity automorphism gives the inner product and taking real parts recovers the conjugate squared norm.
- 831–859. At a fixed gauge point additivity of the matrix action gives the ultrametric maximum estimate, allowing a common scalar on all class values.
- 860–886. The scaled gauge ball is an additive submonoid for denominator clearing. In the complex bound each rational reciprocal is at most one so the triangle inequality costs the class count.

## Lib/General/LinearAlgebra/TensorChains.lean | 1–311

- 1–31. The chain orders later data on the left. Tensor separation uses torsion-freeness of the second module over a principal ideal domain.
- 32–60. The empty composite is the identity and each successor postcomposes by the next step. The matrix completion lemma starts with a unit coordinate.
- 61–87. Replacing one identity column yields unit determinant. Swapping columns sends any chosen basis vector there. Over a field the nonzero orbit gives index |F|ⁿ−1.
- 88–117. Tensor chains start at ℂ and prepend the next factor. Pure data arise by composing tensor insertions starting at one.
- 118–144. Paired lifting flips composition to accept the earlier datum first. A general lift begins with scalar multiplication and recursively evaluates the leftmost step last.
- 145–177. Pure evaluation agrees with composition by induction. Tensor extensionality propagates subtraction of initial vectors. Insertion after each endomorphism defines the factorwise map.
- 178–201. Scaling factors multiplies their scalars. Taking them all one yields dependence only on the initial segment and permits arbitrary extensions of finite choices.
- 202–235. Split a tuple into its last coordinate and prefix to distribute sums. Double-step evaluation on pure data composes exactly two consecutive single steps in order.
- 236–260. Regroup using paired tensor insertions. Induction on the last pair’s tensor extends evaluation compatibility from simple tensors to arbitrary sums.
- 261–285. Extensionality on pure pairs commutes factorwise endomorphisms with regrouping, reducing the identity to the lift calculation.
- 286–311. Contain all second factors in a finite torsion-free submodule, free over the PID. Independence in that basis kills each tested coefficient, then separation makes all coefficients zero.

## Lib/PadicHodge/Limit/CrystallineLimit.lean | 1–725

- 1–31. The uniform denominator depends on the local group and jump bound. The limit criterion works through finite free group-ring quotients.
- 32–64. Fixed periods involve the diagonal Galois action and the chart controls a subgroup by constants and θ(z). Flatness preserves the period-ring injection under tensor.
- 65–90. Bounded crystallinity tests each coefficient embedding and every nonzero jump. Bundling the finite index permits varying dimensions and matrix evaluation on vectors is linear.
- 91–120. The uniform bound requests invariant columns whose product with a second matrix is scalar. Start with a Kummer chart for the fixed local group.
- 121–145. Choose Frobenius exponent by the radius threshold and use divisibility by μ for invertibility. Applying the matrix identity to 1 ⊗ t yields a combination of invariant columns.
- 146–174. The bounded frame and a translate of z allow radius factorization into a fixed matrix and integral unit. Multiplying by this unit verifies the new period matrix expression.
- 175–202. The frame product gives the scalar denominator. Check invariance after injection into BPlus using Frobenius commutation, fixedness of C and the original invariance over Bmax.
- 203–230. Extend global matrices linearly to the integral group ring. Composing with a local multiplicative map gives units and hence the restricted action.
- 231–254. Quotient data require exact common kernel, surjectivity and finite freeness. The induced left regular action must inherit bounded crystallinity for every such restriction.
- 255–285. Take the joint matrix image. Individual invariant lattices place it in a finite product of conjugated finite modules, proving finiteness over ℤp.
- 286–317. Torsion-freeness gives freeness. Equivariant column maps jointly detect every entry and transfer crystallinity. Independence after applying coefficient embeddings detects every jump in a component.
- 318–345. Parameterize the quotient by compact integral coordinates. The continuous translated trace map has zero fibre reduced to zero by surjectivity, nondegeneracy on the span and the reverse kernel inclusion.
- 346–367. Closedness of the compact-source map gives a uniform ball forcing all coordinates into the kth maximal ideal power. Basis expansion gives divisibility by pᵏ.
- 368–396. Transfer fixed vectors to Bmax and consider the kernel of their combination map. Saturation and stability reduce independence to killing invariant relations.
- 397–417. Chart invariants have coefficients in W[1/p]. A finite common denominator, tensor injectivity and W-independence force the relation to vanish after cancellation.
- 418–445. Independence after extending scalars bounds the rank of a fixed submodule. Ambient basis coordinates give its p-adic separatedness.
- 446–477. Write the maximal ideal as (0,p) for the finite free criterion. A basis stays independent, giving injectivity after extension. Finite free Amax modules are complete and separated for additive powers.
- 478–500. Partial unions of finite supports approximate all members at each stage. Outside these sets the coordinate estimate forces divisibility to the prescribed precision.
- 501–529. The span passage requires shrinking preimages, kernel bounds, injective comparison maps and closed saturated target periods. Extract Λ-coordinate combinations of the chosen decompositions.
- 530–551. Injectivity at the earlier stage equates tensor lifts, so coordinate differences lie in its kernel. Their images converge into D and saturation gives small tails inside D itself.
- 552–578. Nested finite supports make the tensor sums Cauchy. Coefficient errors, coordinate limit errors and the tensor tail telescope to the desired equality by separation.
- 579–604. Cumulative kernels encode all previous approximants. After base change they must vanish at earlier stages and map into pᵏ multiples in the limit lattice.
- 605–630. Multiply a kernel element by every group generator to test translated traces. Right exactness expresses the extended kernel by tensors of original kernel elements.
- 631–662. The compact trace-limit criterion needs uniform smallness on each selected common kernel. Fix a chart and denominator once, then fixed periods form modules over the chart constants.
- 663–691. Choose one family per trace tolerance and accumulate them through k. The kernel estimate applies after base change and invariance becomes vanishing of action differences.
- 692–725. Uniformity puts the same δ ⊗ 1 in every approximating span. Separation gives closure and torsion-freeness saturation. Evaluate the limiting periods on arbitrary vectors and cancel δ over Bmax to prove crystallinity.

## Lib/PadicHodge/Limit/TraceLimit.lean | 1–919

- 1–34. The overview explicitly uses Bmax without comparing Bcris. Local inheritance needs continuous approximants and trace nondegeneracy. Jump compatibility and polynomial coefficient convergence are additional conditions.
- 35–68. The given limit representation is assumed. Linear Frobenius is characterized on potentially fixed periods for Weil pairs, and crystalline cocycles replace the local cohomology rank.
- 69–98. The trace formula needs a common denominator for all bounded-jump lattices even as ranks vary. Begin by bounding θ on quotients by a fixed nonzero period.
- 99–125. Factor e as ξᵐ times a unit. Approximation modulo ξᵐ⁺¹ gives pointwise p-power annihilation and finite generation supplies a common exponent c.
- 126–151. Reflect ξᵐ divisibility to BPlus. Multiplying the quotient by p²ᵐ returns it to Amax, then θ kills the ξ error. The diagonal projector selects weight w.
- 152–180. For an equivariant matrix map with u(x)=1 choose the target Hodge–Tate frame and the lattice basis of weighted maps from inverse θ rows.
- 181–204. Left multiplication by the frame and cyclic trace reduce the formula to a projector identity. Each matrix entry is a pulled-back map of a specified weight.
- 205–229. Applying θ to the selected inverse-frame coordinate proves the identity on basis maps. Span induction extends it within the same weight, giving the projected matrix.
- 230–255. The frame equation after injection into BdR makes UY intertwine the diagonal projector with its W-conjugate because the two diagonal matrices commute.
- 256–282. Mapping the adjugate product cancels Y by determinant one and UU′ gives e. The bounded trace statement requests one scalar before choosing a lattice and its vector.
- 283–315. Fix the uniform period and a coefficient ring containing the local integers. Its θ bound works for every frame since the fixed integral entries of Y lie in that ring.
- 316–344. Lift Y entrywise, multiply projected coordinates by κ and apply θ. Cancelling θκ recovers the multiplicity. Local conditions separate places over ℓ from others.
- 345–372. Integral group-ring coefficients and the ultrametric sum bound preserve uniform trace accuracy over all supports. Relation transfer also requires a fixed limiting matrix.
- 373–402. A proper filter supplies an index witnessing span membership. Right-translate every relation by g. Each translated trace of the fixed matrix is a constant sum of vanishing errors, so nondegeneracy forces zero.
- 403–436. One integral tensor represents linear Frobenius in every target. Use the Weil action on fixed generators then extend the witnesses by addition and scalar multiplication.
- 437–463. A weighted singleton in the group ring implements the inverse cyclotomic power. Finiteness of possible jumps for one continuous representation ranges over all coefficient embeddings.
- 464–492. Pull a weighted functional back to the group-ring lattice and test at one to bound its jump. The negative cyclotomic twist shifts jumps up by d into [0,2d].
- 493–520. Trace-limit data impose continuity, nondegeneracy of the limit, local goodness of each term, finite index set or shared jumps, and uniform weighted convergence.
- 521–549. The adic basis uses the maximal ideal of ℤℓ. Trace bounds extend to the group ring. Approximation jumps lie in a finite union by either continuity or shared embedding-indexed multisets.
- 550–579. Choose d bounding the union including limit jumps. On a common kernel all approximating terms vanish, so uniform convergence supplies the small-trace hypothesis for twisted crystallinity.
- 580–603. The opposite Tate twist recovers crystallinity of the restriction. Away from ℓ, transfer the single inertia relation [s]−1 using constant coefficients.
- 604–631. At each stage take the simultaneous finite group-ring image of the limit and approximants. The same bounded twist applies to each component for reading the requested multiplicity.
- 632–654. Lift a basis through the quotient and apply the projector at w+d. The weighted trace error includes γ on the coefficients too, with isometry returning the original distance.
- 655–679. Bounded projector entries and ultrametric summation make the error bound independent of lattice rank. Passing a multiplicity relation requires the explicitly assumed compatibility with weighted limits.
- 680–706. Specialize relation transfer to polynomial coefficients over a common finite range. For a Weil pair the next calculation uses complementary powers of ℓ to compensate twisting.
- 707–739. Frobenius of sᴺ on the twist contributes ℓ raised to kdN. For N below n the complementary exponent combines to kdn, allowing a common factor outside polynomial evaluation.
- 740–771. Lift the coefficient-weighted polynomial action to an integral period tensor. Every ℤℓ-linear coordinate evaluates it by the corresponding group-ring relation applied to the vector.
- 772–803. The local killing theorem requires bounded degrees and uniform convergence with each coefficient. Combine the limit with each approximating family and use both twisted and original crystallinity.
- 804–832. Uniform periods put scaled generators in the invariant span. Represent every Weil power simultaneously and pull each linear reading back through the surjective group-ring quotient.
- 833–857. Approximant annihilation and period injectivity kill their integral representatives. The same injection makes the limit representative independent of stage, as required for relation transfer.
- 858–888. Adic coordinates separate the remaining tensor. Cancel the common period and ℓ factors over Bmax. Away from ℓ ordinary group-ring powers directly express polynomial evaluation.
- 889–919. The final conjunction packages goodness and jump relations with a conditional polynomial assertion. A proper filter, compatibility of multiplicity limits and the extra weighted convergence are retained.

## Lib/PadicHodge/Characters.lean | 1–1104

- 1–30. The avatar corrects a finite idele character at p. Twists transfer local conditions and finite inertia gives potential crystallinity with trivial weight.
- 31–61. Compatibility over zero infinity type is the initial case. The character argument uses a Lang period and restricts its treatment to potentially unramified characters.
- 62–90. On principal ideles the infinity exponents occur with negative sign. The compensating product uses positive exponents through the corresponding finite components.
- 91–120. An open kernel gives continuity after the abstract isomorphism on the character factor. The continuous adelic factors cancel on principal ideles and allow Artin factorization.
- 121–153. Surjectivity of Artin determines the chosen factors and gives multiplicativity using addition of infinity types. The chosen avatar inherits continuity and its evaluation formula.
- 154–182. A local Artin symbol comes from the single-place idele. Each correcting factor has zero exponent at a matching prime or unit component one elsewhere.
- 183–214. Away from ℓ a positive inertia power enters the triviality neighbourhood. Finite order permits replacement of a killing polynomial by one vanishing on all its roots.
- 215–246. For degree-zero Weil pairs eventual triviality gives finite order of linear Frobenius. Commutation with coefficient endomorphisms permits ring evaluation and passage to multiples.
- 247–273. Inertia forces degree zero. Crystallinity makes that operator identity and conversely potential crystallinity plus annihilation by X−1 gives inertia descent. Away from ℓ evaluate directly.
- 274–301. The twist pairing multiplies a vector by the sole coordinate of the character space. Pointwise twisting gives decomposition-group equivariance.
- 302–331. Surjectivity via the tensor with one transfers admissibility along either filter. Simultaneous eventual triviality on inertia gives finite type of the twist.
- 332–361. Goodness uses full inertia triviality. A commuting evaluation map replaces Q(cX) by evaluation at cβ, with c read from the character away from ℓ.
- 362–388. Potential crystallinity permits Frobenius compatibility with the scalar pairing. Evaluating at the unit tensor makes the twisted operator c times the original, giving annihilation.
- 389–412. A jump of multiplicity one yields a nonzero functional value with the required period transformation. This shifts each original weight w to w+u.
- 413–440. For the embedding attached to the local chart and inverse Galois element, singleton jump counts and injective translation move the multiplicity relation to shifted multisets.
- 441–476. The four twist implications retain separate hypotheses on the character. The unramified period construction will use an open embedding and nilpotence modulo p.
- 477–507. The Frobenius-Galois action affects the Ainf factor. Tensor right exactness transfers surjectivity of Frobenius minus identity from Ainf.
- 508–530. Flatness preserves the kernel sequence, giving fixed tensors from the second factor. For Weil pairs the combined action disappears after Witt residue reduction.
- 531–554. Correct the error successively modulo powers of 1−α by solving the untwisted additive Frobenius equation. Nilpotence modulo p turns a high power into a p multiple.
- 555–569. Completeness gives a solution of α φ(x)−x=1 from the approximations. The Jacobson radical gives invertibility of 1+(1−α)x and the equation gives invariance.
- 570–594. The unit furnished for finite free T must span a stable line and have prescribed action at every Weil pair. All actions fix the scalar α.
- 595–624. Iterating the equation shows the quotient of a translate by the unit is Frobenius fixed, hence a coefficient. Witt reduction and injectivity force coefficient one for the combined Weil action.
- 625–650. Evaluating Xᶠ−b at one rules out all roots being far from one for f positive. Continuity and the open embedding give an open subgroup enforcing closeness and inertia triviality.
- 651–673. Intersect with the image of the chart to obtain a finite extension with nonzero residue degree. Density of Frobenius powers times inertia pulls back through the embedding for closed sets.
- 674–700. Choose a root of the arithmetic Frobenius value of order equal to the residue degree, close to one. A finite coefficient ring contains its difference from one.
- 701–720. A sufficiently high power of that difference is divisible by p. The resulting period transforms by a coefficient identified after applying θ via a closed equality on a finite tensor sum.
- 721–748. Inverse products give Weil degree fk and scalar a^(fk). Apply density at g⁻¹ and cancel the image of the unit. Right multiplication by any such unit preserves spanning.
- 749–778. For each embedding γ shrink the neighbourhood to fix finitely many conjugated coefficients. Then the image of the unit gives a nonzero weight-zero period and the twist preserves jumps.
- 779–808. Map both factors to Bmax and T. Splitting the scalar action at h gives the tensor action formula. Near one the inverse character on the period cancels the scalar action on vectors.
- 809–837. The invariant translates by 1⊗x span because the mapped period is a unit. Thus the scalar action is potentially crystalline and its jump equality follows separately from the same period.
- 838–856. On those spanning vectors the combined Weil action fixes the period, leaving exactly ν(s). This gives equality of linear endomorphisms and annihilation by X−ν(s).
- 857–887. The three conclusions require the chart to be open and the continuous character to be trivial on inertia near one. The Weil assertion remains conditional on the pair.
- 888–913. Removing one from the finite inertia image gives a closed set missing the identity. Its preimage complement controls the character near one and the chart supplies openness.
- 914–933. Degree zero corresponds to inertia on the decomposition group. Scalar finite type follows by eventual identity away from ℓ and the unramified period theorem at ℓ.
- 934–955. Matrix scalar evaluation gives the linear killing polynomial away from ℓ. At ℓ restrict to decomposition and apply the Weil-pair result for scalar action.
- 956–973. Jump comparisons only read embeddings inducing w. Uniqueness of the restricted place and norm invariance under inverse Galois action establish that condition.
- 974–1004. A unique index makes the trivial action have just weight zero via cyclotomic exponent zero. Combine its jumps with finite type and the scalar polynomial for every s.
- 1005–1025. Avatar compatibility asks for negative infinity weights and a local Artin representative of valuation exp(−m) for inverse Frobenius degree m restricted to zero or one.
- 1026–1047. Off ℓ an unramified character depends locally on valuation. The geometric Frobenius value therefore reads the uniformiser coefficient, with both hypotheses holding cofinitely.
- 1048–1073. Vanishing exponents above w remove the correction. Inertia comes from unit ideles whose compactness and the open kernel make the quotient image finite.
- 1074–1088. Finite inertia supplies weight zero, rewritten using the type only over w. The chosen Artin lift gives the killing scalar for the specified Frobenius power.
- 1089–1104. Under compatibility and unramifiedness use m=0 for X−1 on inertia and hence goodness, then m=1 for the chosen Hecke coefficient. The weight relation is equality.

## Lib/ClassField/Avatar/LocalGlobalCompatibility.lean | 1–226

- 1–36. For a CM field containing a primitive 5040th root, compatibility even above ℓ is to come from odd rank one, splitting after base change and correcting the type by a quotient character.
- 37–60. Restriction of scalars is continuous by openness of the embedding. Agreement on the dense geometric Frobenius set off ℓ suffices for equality of the two continuous avatars.
- 61–83. A local Artin lift restricts through the local norm. Its single-place idele has the adelic norm needed for the base-changed character. The rank-one construction keeps w split.
- 84–112. Choose auxiliary level away from w and its conjugate with norm above 2^[E:ℚ] to remove stabilizers. Hecke stability and nontriviality give a nonzero spherical eigenform, using splitting at prime norms.
- 113–140. At the split place use the type of θ on embeddings above w and the negative conjugate elsewhere to define the weight. Odd rank one gives goodness, jumps and Frobenius control.
- 141–160. The determinant character has the prescribed opposite types on each CM pair. Splitting distinguishes the places, so the quotient has zero type over w. In rank one determinant identifies the matrix entry.
- 161–183. Add singleton weights under the twist. Use the quotient's Artin lift for both factors. Units fix the spherical vector for m=0 and for m=1 the root of X+t is −t.
- 184–205. For arbitrary w choose a step extension with a quadratic subfield and decomposition group fixing the extension. This preserves residue norm at the place under A.
- 206–226. Splitting upstairs gives the three local clauses. The restriction with identity retract descends them, lifting s since it fixes the field and taking the local norm of its representative with residue degree one.

## Lib/GaloisRep/TaylorWiles.lean | 1–850

- 1–31. The project is a closed integral algebra acting by eigensystem scalars on forms of deeper principal level. Residue groups act there, with the targeted conjugate sum equal to a scalar c.
- 32–62. The level comes from prescribed reductions, while isotypic membership uses almost all places. Stabilizer orders qualify the freeness claim and the intended argument uses a single Higman operator.
- 63–94. Auxiliary Frobenius data give conjugate-apart places and divisibility of each residue order minus one by m. The place projection retains the apartness instance.
- 95–120. The base type is stable under operators commuting with maximal level components on the chosen places. An open subgroup acts by a character there, and all standard stabilizer orders divide m.
- 121–139. Integrality tests every Weyl coordinate only at inputs integral above ℓ. Transporting scalar multiplication back through ιℓ makes closure follow from multiplication in the valuation ring.
- 140–164. Off ℓ both a place and its conjugate avoid all primes above ℓ. Supported translations preserve the input condition, giving integral preservation by the generated algebra.
- 165–187. Intersect the base type with principal invariants outside the conjugate closure. A system must occur nontrivially and an off-level place must realize its chosen eigenvalues on each intersection.
- 188–220. Translation already trivial at base places survives the cutoff. Integral endomorphisms preserve the pulled-back module. The empty family's trivial reduction and level antitonicity embed base forms in every level.
- 221–249. For finite auxiliary families the scalar construction needs finite-dimensional level spaces spanned by isotypic pieces. The function values are transported from the ℓ-adic closure to complex scalars.
- 250–277. Intersect the open type subgroup with principal level. Factor every element into the type component acting by the restricted character and the complement fixing the vector, obtaining finite dimension.
- 278–309. Choose nonzero level vectors in independent isotypic subspaces to prove finiteness of systems. Singleton spans and finite joins extend cofinite eigenvalue agreement to finitely generated subspaces.
- 310–343. Apply cofinite agreement simultaneously to all level intersections and exclude the bad primes. Standard elements trivial at the auxiliary and base places act by the uncut translation and fix the level.
- 344–369. Define a diagonal operator on ambient forms via a left inverse to the direct-sum injection. Independence recovers the single supported vector on every participating system.
- 370–394. To prove spanning use spherical eigenforms outside the combined finite set. Split Hecke operators preserve the type since translations at base components are trivial at the Hecke place.
- 395–414. Local integrality gives commutation on spherical vectors, hence preservation of principal invariance. Each nonzero spherical generator exhibits its own participating isotypic space.
- 415–449. Apply spanning to the image of the equalizer to test endomorphisms on isotypic pieces. This also restricts the diagonal map to the level, where scalar identities verify all algebra laws.
- 450–470. The Hecke algebra pulls integral-preserving endomorphisms back along the system action. Restrict the codomain accordingly and seek closedness in the product of ℓ-adic fields.
- 471–494. Expand lattice preservation into intersections of coordinate valuation bounds. Each value after transport is a finite sum of variables times constants, so the inequalities are closed.
- 495–528. Reindex residue groups using an ordering of n. Local operators are integral level endomorphisms witnessed on level vectors by an ambient operator from the supported group algebra.
- 529–559. Lift a residue tuple and translate outside base places. Commutation protects the type, standard integrality preserves the lattice and the principal level representation supplies the multiplication law.
- 560–590. Base vectors are fixed by every lift. Conversely each standard translation agrees with that of its reduction on principal invariants. Local operators preserve each system, so commute with Hecke scalars.
- 591–622. For auxiliary places off base level, reindex an integral matrix and insert it at its split place. Its reduction is single-supported, and the base cutoff leaves the translation unchanged.
- 623–649. Surjective reduction realizes every single-coordinate residue operator locally. Principal-level elements reduce to identity entrywise after reindexing, sufficient for pro-p Iwahori membership.
- 650–670. A polynomial in a pro-p Iwahori double coset is to act after a local operator with Iwahori-fixed image. The image assumption matters for preserving principal level.
- 671–690. Adjoining the double-coset action gives locality and preservation of Iwahori invariants for the polynomial. Commutation with disjoint base components protects the form type.
- 691–718. Insert the inverse local component of a principal element. It fixes both input and output of T, making the remaining action commute with T. Away from ℓ the composite also preserves integrality.
- 719–740. On G/Γ choose orbit representatives under the preimage of the embedded finite group. Place weight c divided by the pulled-back stabilizer-image order on the specified coset and zero elsewhere.
- 741–764. Two points related by an inverse lift have the same orbit representative, so the transition lies in its stabilizer. Conjugation embeds the stabilizer into a class automorphism group, so the order of the subgroup pulled back along the embedding divides c.
- 765–787. Reindex the coset sum onto the subgroup, whose order divides c, yielding total c. Apply the construction to family reduction and the reindexed embedding of Δ.
- 788–812. Cutting base components preserves auxiliary reductions. Hence the weight evaluated at inverse cosets is principal invariant. Multiplication preserves rational equivariance, has open stabilizer and commutes with principal translations.
- 813–830. Commutation protects both the type and the complementary level. Natural weights preserve integrality pointwise. Evaluate the desired conjugate sum in each coordinate and expand c by the weight sum.
- 831–850. The cut lift of φ(d⁻¹) shifts the weight to u(g⁻¹,d) while the two residue actions cancel. Summation gives exactly c times identity, without division by c.
