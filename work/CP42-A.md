## Lib/General/Algebra/AdicCompletion.lean | 1–771

- 1–37. The overview ties two shift equations to precompleteness and a doubled precision estimate to extension. Adic coordinates read finite combinations without requiring finite support for arbitrary elements.
- 38–73. The prime is an output parameter. A normed algebra over Qp need not be complete, and the chosen complex isomorphism targets an algebraic closure.
- 74–110. The separate place maps into Cp. Norm preservation gives the reciprocal norm of p and the closed unit ball realizes its valuation ring with divisibility reversing norm order.
- 111–147. Localization supplies flatness and coprime integers retain norm one. Divisibility reflection iterates by cancelling the target nonzero divisor after extracting one source factor.
- 148–184. Separation gives equality at all powers while completeness puts the ideal inside the Jacobson radical for lifting units. Base change of the principal ideal transfers completeness.
- 185–220. At even indices split each Cauchy difference using containment in the two pure powers. Solving both shifts makes the adjusted subsequence constant and the discarded terms vanish modulo each required power.
- 221–257. Agreement at a common approximant factors the difference of maps by pⁿ. Ideal containment then defines a map between completions through compatible quotient maps.
- 258–294. Cauchy congruence descends to the smaller exponent, proving compatibility. Evaluation recovers quotient transport and hence agreement on ring elements. Multiplicative endomorphism families define actions.
- 295–330. Extensionality on the original image guarantees action laws. Localization needs invertible translates of the denominator, Witt vectors use functoriality, and scalar compatibility gives equivariance.
- 331–367. Tower compatibility follows by expanding the scalar. Finite generation of the principal ideal identifies the component kernel with multiples, yielding approximants and reflection of divisibility.
- 368–404. Components separate points. Regular multiplication by n identifies X with nX and the completed inclusion of this power submodule remains injective.
- 405–441. Tensor surjectivity gives precompleteness for finite modules. Injective coordinate embeddings transfer separation, completing the finite free case. Extension needs density modulo I and control at twice the precision.
- 442–477. Completed density gives a quotient presentation. Comparing representatives at n and 2n makes the completed map kill the kernel, so descent and the target completion equivalence give the extension. Pair membership starts a power induction.
- 478–514. Cancel t modulo a or handle t zero separately to lift coefficients. In reverse order, regularity of z modulo p and cancellation of nonzero p give regularity of p modulo zⁿ.
- 515–551. Extend the prescribed independent images over the residue field and lift spanning by restriction of scalars. Independence detects every coefficient of a relation modulo the maximal ideal.
- 552–587. Apply the pair induction first to z then to p. Sandwiching their pure powers between I²ⁿ and Iⁿ allows each coefficient map to extend into the complete base.
- 588–624. Duality gives independence, the rank bound forces finite index and separatedness permits lifting surjectivity from the residue module. Linear maps preserve additive multiples.
- 625–661. Principal power submodules coincide with additive power multiples. Applying a dual form transfers any finite approximation error to the corresponding coefficient.
- 662–698. A completed preimage gives finite support at precision n. Every larger sum of actual coordinates works by coefficient control, implying membership in open submodules and uniqueness under separation.
- 699–734. Equal shifts push coordinate differences into every power. The shift is identity modulo π so surjective after completion, and completeness recovers each preimage coordinate.
- 735–771. Iterate the approximation rule and solve the source shift. Target shift injectivity identifies the mapped sequence, giving a lift at zero. Finite multiplicity extracts a maximal power without assuming a domain.

## Lib/General/NumberTheory/CoefficientRings.lean | 1–214

- 1–36. The coefficient rings range over finite Galois subextensions. The length comparison distinguishes divisibility from inequality, and subtype scalar instances receive low priority.
- 37–71. The unique maximal ideal identifies simple quotients with the residue field. Multiplicative cardinality and additive length give the power formula, whose base is finite by nonzero maximal ideal.
- 72–107. Nat.card vanishes on infinite types. A finite source makes inequality force finite target and permits comparing exponents. Divisibility allows infinite target because its length is top.
- 108–143. Coefficient rings intersect restricted intermediate fields with the valuation ball. Spectral value bounds the minimal polynomial coefficients of each integral-sized algebraic element.
- 144–178. Lifting that monic polynomial to the integers places O inside the image of a finite integral closure. Norm comparison puts y/x in O and explicitly handles zero x.
- 179–214. Total divisibility and Noetherianity give a DVR since the maximal ideal lies over a nonzero one. Module finiteness gives compactness. Normal closures capture bounded elements and directed inclusion retains them eventually.

## Lib/General/Algebra/AbsIntegrallyClosed.lean | 1–155

- 1–31. The overview allows zero divisors in the absolute integral closure condition. Prime characteristic kills mixed terms for the indicated iterated Frobenius.
- 32–62. Positive degree monic root existence recovers algebraic closure via irreducibles over fields. Monicity preserves degree after mapping into a nontrivial target.
- 63–93. Integral closedness retrieves a mapped root and injectivity verifies it. Coefficient lifts preserve degree and monicity. Nonzero exponent suffices for pure roots.
- 94–124. Degree above one protects the leading term against linear subtraction. Surjectivity lifts coefficients, while localization scales roots by a common unit denominator then cancels its power.
- 125–155. Split off one linear factor at a time. The target domain forces a specified root into that factor or the smaller monic cofactor. Applied to an integral equation this proves image membership.

## Lib/Cohomology/Etale/Basic.lean | 1–1211

- 1–38. Cohomology is Ext from free abelian functors, contravariant in spaces and covariant in coefficients. Density tests pullbacks at all represented points in every degree.
- 39–76. Objectwise coercions support covariant functors to abelian groups. The larger universe for this functor category matters for forming Ext.
- 77–114. Čech degree m uses m+1 coordinates with common image. Disjoint unions preserve the index under transport. The standard Ext instance realizes H.
- 115–151. Lifted coyoneda makes representation contravariant in its representing object. Degree-zero Ext composition defines pull and push, the latter additive also in the coefficient map.
- 152–189. Ring actions pass through the Ext endomorphism action. Comparison first restricts along a functor in the reverse direction, then pushes coefficients and pulls the source.
- 190–227. Fibre products impose equality objectwise and Yoneda represents points. Density requires equivalence for the free inclusion of every pointwise preimage.
- 228–265. An idempotent quotient needs both universal factorization and ring kernel control. Partitions require coefficient products. Zariski descent demands density when inversion near each maximal ideal forces membership.
- 266–303. Restriction preserves each local witness. Comparability uses a source idempotent to divide in opposite directions on two pieces. Fibre cancellation is an integral free group relation.
- 304–341. An extended generator map preserves cancellation when fibres merge. Products of coefficients have evaluation projections. Pointwise bijections give an isomorphism assuming reflection by the forgetful functor.
- 342–378. Absolute integral closure for local domains is separate from the test condition. Tests form a full subcategory requiring reducedness and divisibility after partition.
- 379–416. Spectrum comap followed by precomposition makes locally constant coefficients covariant on rings. Cohomological equivalence and dense image both use restriction to tests.
- 417–454. Taking the ring map underlying a composite scheme point is natural. Postcomposition preserves killing a specified subset and carrying it into units.
- 455–492. Representable pullback implements base change. Algebraically closed fields and their valuation subrings supply absolutely integrally closed local domains by integral closedness.
- 493–530. Clopen fibres are idempotent opens and summing indicators over the finite range reconstructs each function. Span induction seeks one image divisor per element of an extended ideal.
- 531–568. Total divisibility lets one divisor handle both summands and supplies zero or one as comparing idempotent. Product roots are chosen separately and verified by projected evaluation.
- 569–606. Product comparability is componentwise. Replacing images by associates preserves both divisibilities, so localization can use source partitions after clearing unit denominators.
- 607–643. Radicality ensures reduced quotient. Localizing at a prime makes one of the complementary factors a unit, yielding total divisibility and a square divisible by each pair product.
- 644–681. A vanishing product thus forces a vanishing square and reducedness gives a domain. Transport the localization across the valuation subring equivalence. Further localization and residue quotient give algebraically closed fields.
- 682–719. Exact functors preserve finite limits and colimits and are additive. Scalar multiplication is coefficient push. The Grothendieck instance supports induction on degree with varying coefficients.
- 720–757. Embed coefficients into an injective. Exactness supplies a predecessor from the cokernel. Induction proves compatibility of exact functor composition and naturality using connecting classes.
- 758–795. Associating Ext products gives pull and push laws and their commutation, making pull linear. Identity restriction follows by shifting and inverse morphisms give cohomological inverses.
- 796–833. Intertwining coefficient squares commute with comparison. Identity specializations recover ordinary pull and push. Bijective pull along the first arrow cancels in a composite.
- 834–870. Exact functor naturality moves a transformation between the two slots. Source squares then commute by precomposition, and double restriction identifies successive comparisons with the composite.
- 871–908. Forgetting modules and lifting universes retains a coefficient action through endomorphisms. Ring homomorphisms must respect structural scalars to give algebra arrows.
- 909–946. Restriction of scalars supplies spectra over the fixed base. Restricting Yoneda to those spectra defines algebra-valued points used for tangent vectors.
- 947–984. Projection from the trivial extension is onto with square-zero kernel. Point transport along algebra maps allows evaluation of the proposed universal tangent lift.
- 985–1022. A finite module and dual lift encode directions, with injectivity after c and an intertwining endomorphism. The determinant formula is pointwise. Nullity requires finite coincidences and weighted cancellation conditional on admissible polynomials.
- 1023–1060. Congruence means integral cancellation on characteristic p points after Frobenius and annihilation of the given subset. The covering predicate requires scheme surjectivity but tests simple transitivity only in characteristic zero.
- 1061–1097. A natural assignment on points extends by free additive lift. Evaluation on generators computes the extension and detects equality of maps.
- 1098–1135. The free adjunction followed by coyoneda identifies maps with evaluation additively. Surjectivity of an epi at the representing object lifts any such map, proving projectivity.
- 1136–1173. Objectwise quotients by ranges give a functorial cokernel with epic projection by representatives. Relative generators are classes modulo the subfunctor. Pointwise exactness forces zero composition.
- 1174–1211. Evaluations jointly reflect exactness and objectwise injection and surjection supply the endpoints. Maps killing the image descend by quotient lift, and epic cancellation reduces relative equality to generators.

## Lib/PadicComparison/Descent/TestCategory.lean | 1–657

- 1–36. The overview distinguishes complete p-regular crystalline algebras from products of valuation cells over Cp integers. Flat base change for Ext is introduced as a property.
- 37–73. Factor n! as the binomial coefficient times the two smaller factorials for each summand. This defines an ideal by divisibility alone with no chosen divided powers.
- 74–110. Ring maps preserve factorial divisibility. Reduction of complete p-regular B-algebras receives k-scalars through the quotient of B, with compatibility checked on representatives.
- 111–146. Representative calculations give both functor laws. Restriction of scalars leaves the test condition intact and regularity survives principal completion.
- 147–182. Tensoring on the left gives an additive module functor over the larger ring. The coefficient map inserting a fixed vector varies additively in that vector.
- 183–219. Balancing follows by pushing scalar endomorphisms through composition. Pure tensor induction yields target linearity, while bijectivity for all flat inputs remains a separate predicate.
- 220–256. Restriction comparisons use identity coefficients. Completeness in a nonzero ring excludes invertible p, and a valuation cell additionally requires nonzero p and absolute integral closure.
- 257–292. A nonempty cell product receives OC and admits arbitrary OC-algebra maps. Coordinatewise power divisibility proves separation and reduces existence of limits to each cell.
- 293–328. Assemble the coordinate limits. Twisting precomposes only the OC map. Tilting that map supplies OFlat scalars and compositionality verifies compatibility on arrows.
- 329–365. Tilt respects identities and composites. The p-completion functor checks laws on successive quotients. Constant coefficient and theta supply distinct Ainf algebra structures.
- 366–402. Form Witt vectors before extension and completion. Restrict points to test algebras. Divisibility of units gives an injective integer module, extending integer powers to compatible rational powers.
- 403–438. Locally constant values define a structure sheaf section by using denominator one on each open fibre. Affine global sections then recover a ring element.
- 439–474. Localizations detect the ring laws. Comparing an idempotent with its complement forces a source idempotent mapping to it, so indicator generators give surjectivity on locally constant functions.
- 475–511. Pointwise Fermat gives perfect locally constant prime-field functions. The zeroth coefficient of ξ defines p♭. Reduction requires both surjectivity and kernel equal to scalar multiples.
- 512–548. Treat trivial Witt rings separately. Otherwise characteristic transfers and perfection identifies the constant kernel with p multiples, gives regularity and prepares the higher coefficient criterion.
- 549–584. Initial coefficient vanishing characterizes p-power multiples. Primality of ξ and nondivisibility by p exclude unit and zero p♭ respectively. Right exactness preserves reduction under left tensor.
- 585–620. A factor killed by m makes tensoring the reduction bijective. Pure tensors detect additive maps. Divisibility into regular powers gives torsion freedom and Bézout domains convert that into flatness.
- 621–657. Present L by a free module. Balancing exact sequences transfers m-regularity to injectivity after reduction, flatness over the quotient preserves this for M′, and a second balancing proves tensor regularity.

## Lib/General/Geometry/GaloisCovers.lean | 1–835

- 1–38. The overview separates complex fibre detection over a countable domain from smoothness after characteristic-zero base change. The latter requires proper reduced source and separated smooth target.
- 39–76. Holomorphy controls both landing and analytic evaluation. For relative Steinitz, injective embeddings give faithful scalar actions and allow transcendence bases over the same ring.
- 77–114. Uncountability forces both bases to have the fields’ cardinality. Rename polynomial variables to match generated subalgebras and extend their equivalence to algebraic closures respecting the base.
- 115–152. Adding continuum many variables and taking fractions and algebraic closure yields the desired size. Inverting the relative isomorphism gives the extension. Prime-field Witt vectors provide characteristic zero.
- 153–190. A finite simple extension has finite monoid algebra over the integers as a module, proving integrality of Teichmüller images. The complex lift has kernel over zero and coefficient zero detects inputs.
- 191–228. Finite polynomial presentations make affine sections countable. A field-valued point factors through its image residue field, whose size is controlled by an affine neighbourhood.
- 229–266. Localization and residue surjection preserve countability. Baire gives simultaneous agreement of nonvanishing sets with their closures at one point, and analytic continuation rules out local vanishing of nonzero members.
- 267–304. Choose a connected neighbourhood landing in one affine chart. Simultaneous nonvanishing transfers every basic open containing a nearby image to the chosen member, in the required specialization direction.
- 305–342. Local specialization defines an open locus. Reapply the local result at its boundary and use transitivity to spread across the connected parameter set. Reduced closures retain marked lifts.
- 343–380. A separating family gives reducedness and density. Build the closure on the product of point tuples and use the monic inclusion to detect arrows by projections.
- 381–418. A reindexed dense family mapping into the closed target forces factorization from the reduced source. The affine étaleness criterion additionally assumes injectivity and descent of invariants.
- 419–455. The group sum descends to a trace. A common maximal ideal over two graph kernels contradicts uniqueness on field points. Chinese remaindering gives a delta tensor and trace reconstruction.
- 456–493. Expanding twice gives tensor symmetry and the separability identity. Trace reconstruction splits a finite free presentation, so flatness and formal unramifiedness yield étaleness. Complex orbit descent starts with the fibre product.
- 494–531. Embed its countable residue field compatibly into C. Cancellation of epimorphisms between spectra of fields transports unique group elements. A similar residue argument handles fibres of underlying points.
- 532–569. An injective projection bounds each fibre by a finite orbit. The affine pullback universal property and full faithfulness of relative Spec realize compatible points by algebra maps.
- 570–607. Lift each group translate, then cancel the monic projection to verify the action in opposite multiplication order. Characteristic zero permits using the covering condition for algebra points.
- 608–645. Residue factors of a reduced Artinian ring detect equality and reconstruct elements componentwise. Smooth base change of integral closure over a normal domain retrieves integral elements of the generic algebra.
- 646–683. Integrality provides a prime containing the ideal over each desired contraction. Transitivity and injective projection move it to the given prime, forcing membership everywhere and hence nilpotence.
- 684–721. Galois fixed values descend. For the affine criterion the generic étale algebra is a reduced Artinian product, so take algebraic closures of its residue fields to test invariant elements.
- 722–759. Lift points by surjectivity. Their product detects A, and invariants descend first to the generic algebra then by integrality to A. Reducedness kills the residual nilpotent. Flat preimmersions preserve reduced stalks.
- 760–797. Paste pullbacks and add relative dimensions before further base change. A faithful field embedding factors through the function field, reducing smoothness to dimension zero for the generic covering.
- 798–835. Characteristic-zero fibres lie in finite orbits and proper quasi-finiteness gives finiteness. Smooth charts are étale over normal polynomial rings, allowing the affine criterion on each finite inverse image.

## Lib/General/NumberTheory/PadicLimitsValuation.lean | 1–369

- 1–37. The overview fixes one prime but varies all complex isomorphisms for algebraicity. Valuations truncate above unit norm and lengths require rescaling across coefficient rings.
- 38–74. Pick a transcendental image exceeding the common bound by density. The two evaluation embeddings of countable Q[X] extend to a field isomorphism, contradicting the bound at X.
- 75–111. Small norm gives residue characteristic p. Continuous extension of powers to Zp sends qⁿ tending to zero to one. Divide by a fixed norm-one representative to compare equal residues.
- 112–148. For noninert p choose a prime-field integer. In the inert case p differs from two, Frobenius conjugates beta and negates its nonzero discriminant square root.
- 149–184. The quotient of two Frobenius-negated terms gives the integer coefficient of beta. The remaining constant is fixed too, giving simultaneous lifts for a residue and its conjugate.
- 185–221. Raise the lift and conjugate to qⁿ. Their limits multiply to ζ raised to p+1, proving pair closure. The next comparison requires bounded second argument because of truncation.
- 222–258. Separate zero arguments before taking logarithms. Norm at most one for y prevents loss of its logarithm, giving the weighted inequality and integral divisibility test. Antitonicity holds globally.
- 259–295. Positive-part subadditivity controls products, with exact scaling on powers including zero cases. Extended p-adic norm recovers integer valuations, and integral units have norm one.
- 296–332. The normalized length maps infinity separately and finite exponents to multiples of the chosen irreducible’s valuation. Unit times power decomposition compares it with additive valuation.
- 333–369. Evaluating on powers proves independence of uniformizer. Additivity gives monotonicity, finite-order norm gives eventual primitive roots, and open nonzero ideals in compact O have finite quotient.

## Lib/GaloisRep/Pseudocharacter/SemisimpleRepresentations.lean | 1–653

- 1–36. Nondegeneracy tests only the image span. The overview uses this criterion for conjugacy, continuity and character cancellation, with compactness added for stable lattices.
- 37–73. Normal restriction is approached through semiprime span and finite matrix products. The block diagonal target uses the disjoint union of indices.
- 74–109. Diagonal matrix units sum to one blockwise. A rank inequality embeds the smaller range into the larger one, and lifting and splitting that embedding give a rectangular factorization.
- 110–145. Trace equals rank for an idempotent and characteristic zero detects zero rank. Mapped diagonal units remain idempotent, preparing the trace test on a spanning family.
- 146–181. Lift x into the product and choose an idempotent generating its principal left ideal. Cyclicity and spanning force its image trace to vanish. For reconstruction cyclicity compares matrix unit products.
- 182–218. Unit evaluations identify the tracial form as a sum of block traces with natural weights. Repeat blocks and use the identity trace to reindex. Right multiplication of the intertwiner selects one term.
- 219–254. Left multiplication selects the same term. Linear expansion in the product basis gives intertwining for every element, reducing construction of a retract to block rank inequalities.
- 255–290. Compose the two intertwiners using the chosen rectangular factors and sum the diagonal units to get identity. Semiprime span is the vanishing sandwich criterion.
- 291–326. Normality stabilizes the restricted algebra under conjugation. A minimal left ideal in the radical is killed by it, so conjugating gives zero sandwiches contrary to semiprimeness. Wedderburn then decomposes the span.
- 327–363. Zero sandwiches imply square-zero products and hence vanishing trace. Normal restriction inherits nondegeneracy via Wedderburn. Conjugacy starts with a paired representation.
- 364–399. Check paired semiprimeness componentwise. Equality of traces extends by spanning, recovering equal ranks on diagonal units in characteristic zero. The square retract therefore has invertible intertwiner.
- 400–435. Nondegeneracy makes each entry on the image span a linear combination of translated trace functionals. These give continuous functions by group translation, with no algebraic closure needed here.
- 436–472. A unit twist preserves span containment and detects the same trace zeros. Cancellation assumes cross-family disjointness and the dimension difference, bundling both representations and characters together.
- 473–508. Matrix projections use semiprimeness and scalar projections use vanishing squares at identity. On the resulting product both virtual traces coincide by spanning, with cyclicity inherited componentwise.
- 509–544. A nonnatural multiplicity forces both families to see the same primitive idempotent. Its corner then identifies two forbidden equal characters. The identity trace fixes the reconstructed dimension.
- 545–580. A lattice uses one simultaneous conjugator and preserves characteristic polynomials after coefficient inclusion. The compact family of translated coordinate forms separates by taking the identity.
- 581–617. Auerbach coordinates bound all conjugated entries. Each compact entry range has countable dense subset, whose fixing subgroup fixes its closure, giving finite generators separately for each value.
- 618–653. Countably many closed coefficient constraints cover the group. Baire gives interior and compactness gives finitely many translates. Enlarging coefficients for inverse translates makes one conjugate integral throughout.

## Lib/GaloisRep/Pseudocharacter/Pseudorepresentations.lean | 1–711

- 1–37. Reconstruction assumes every polynomial identity on dimension-n traces. Continuous limits use a closed approximating monoid with uniform linear combinations, a stronger setup than individual trace convergence.
- 38–75. The tame-pair criterion targets integral spanning and scalar centralizer. Inductively moving each additional φ past γ multiplies the exponent by q.
- 76–112. Iteration finishes by conjugating powers. Commutation survives powers and inversion. Norm-one differences produce distinct residues, and commutation with a spanning family implies scalarity via matrix units.
- 113–150. Lattice conjugacy transfers the characteristic root and all representation equalities. Reduce to obtain an eigenvector and iterate tame conjugation, preserving nonvanishing by invertibility.
- 151–187. Evaluate a residual matrix relation on each translated eigenvector. Independence and Vandermonde force every coefficient zero. Residual column independence makes the integral determinant a unit, giving full span.
- 188–225. Periodicity makes the inverse Frobenius power central on the spanning family. For any field specialization, stability extends linearly to all integral matrices and matrix units exploit one nonzero coordinate.
- 226–262. Summing the coordinate vectors finishes irreducibility. For lattice uniqueness separate empty dimension, then extend integral conjugacy by span induction to extract all inverse-entry times entry products.
- 263–299. Normalize by a maximal-norm nonzero entry. Compare products using the same nonzero inverse entry so divisibility takes place inside O. The scaled inverse is integral too, yielding homothety.
- 300–337. Uniform closure allows one finite approximation valid everywhere per tolerance. The monoid requires closedness and uniform recovery of its first coordinate as positive tolerances decrease.
- 338–374. The contraction hypothesis preserves every pointwise common norm bound. Nonzero f permits normalization at one point, with one family of test vectors chosen for all such operators.
- 375–412. Composition preserves the eigenvalue monoid. Applying contractions to the normalized approximation and evaluating at the chosen point gives an error bound surviving closure by continuity.
- 413–449. Evaluate each monomial at a monoid product, scale and add. This transfers polynomial evaluations without assuming linear combinations respect products. Newton recursion uses a shifted second index.
- 450–486. Adding one power sequence yields the recursive correction by induction at two indices. Zero constant terms handle empty multisets and adjoining an element recovers factorial-scaled elementary symmetric functions.
- 487–524. For scaled powers, induction factors the Newton value into linear terms. Vanishing at starting index one forces a natural multiple, with factor index at most d. Matrix dimension bounds independent trace functionals.
- 525–561. Substitution of linear group-algebra expressions transports all identities. Cyclicity makes the pairing kernel a left ideal. Infinite quotient rank would supply n²+1 independent classes.
- 562–599. Those classes yield independent functions but every evaluation minor is a vanishing trace polynomial. The reconstruction proof derives cyclicity from commutators and descends the form through the two-sided kernel.
- 600–636. Degree n+1 elementary symmetry vanishes on n eigenvalues. Scale zero thus kills traces of square-zero products, giving semiprimeness by the kernel definition. Scale one handles Wedderburn idempotents.
- 637–674. The identity polynomial fixes dimension and reconstruction returns T on generators. The limit theorem requires nontrivial filters per group element and eventual membership of first coordinates in a complete subset.
- 675–711. Uniform approximation transfers the Cauchy property of finite sums. Completeness and closedness give limit points, then uniformity gives continuity and transfers all trace identities. Nondegeneracy promotes trace continuity to representation continuity.

## Lib/Adelic/AutomorphicForms/SmoothAlgebraicForms.lean | 1–568

- 1–38. Weights count columns and determinant twists. The overview links right translation, invariant pairings, highest vector cyclicity and the product of formal degrees.
- 39–76. Parameter entries are doubled and may be permuted. Smooth forms intersect smooth functions and coinduced vectors, so associativity keeps left equivariance under right translation.
- 77–114. Rational points act through infinite components and conjugate Weyl action. The standard space supplies the finite embedding for algebraic forms.
- 115–151. The gauge is the sup norm after embedding values and applying the inverse finite adelic action through conjugated embeddings. Integral level imposes invertibility above p.
- 152–189. Scalar coefficients apply a linear form after inverse infinite action, specializing to the highest-vector Gram pairing. Standardness induction first fixes signs then the space itself.
- 190–227. Right translation restricts on general definite forms. The pointwise pairing must both descend under rational points and have open right stabilizer before integration.
- 228–265. Weight invariance handles descent and the intersection of two open stabilizers handles smoothness. Class integration normalized at standard level inherits semilinearity in the first slot.
- 266–303. Right invariance gives simultaneous translation invariance. Strict decrease of the canonical parameter supplies an injective enumeration satisfying the parameter predicate.
- 304–341. Matching adjacent drops twice the column count plus two makes the difference constant, fixed at one position. For compact signs a vanishing product of coefficients is tested by Schur averaging.
- 342–379. Unit highest norm yields the reciprocal dimension factor. Coordinate projections separate orthogonal vectors, and a functional killing the highest orbit vanishes, excluding a proper orbit span.
- 380–417. Zero common kernel gives dual spanning by finite dimensionality. Both cyclicities use injective parameter entries, and the order equivalence realizes every zero-based position.
- 418–454. A lower threshold counts the chosen index too. Injective parameter labels select distinct canonical positions and hence a bijection, which identifies position by counting larger entries.
- 455–492. Every admissible position occurs, yielding image equality. All-positive signs make the opposite-sign gap vacuous but parity still follows from the parameter. The two comparison counts encode twice rho.
- 493–530. Counting both sides of each entry gives the lowest K-type weight. Reordering by decreasing position and conjugating minors identifies the highest matrix coefficient with conjugated compact coefficients.
- 531–568. Inversion conjugates compact coefficients. Schur averaging gives reciprocal dimension for their product of squared norms, and splitting the product measure gives reciprocal formal degrees.

## Lib/GLn/SchurModule/SchurNorm.lean | 1–378

- 1–38. The rectangular adjoint includes determinant powers from full source-height columns when the rank increases. The norm estimate uses target diagram weights on the source range.
- 39–76. FitsRanks excludes intermediate column heights. Testing the adjoint on vectors reduces to composition of row substitutions with the conjugated matrix.
- 77–113. Transpose preserves the composite determinant and gives the polynomial identity. Induction prepending a maximum preserves the sum and bounds each subset product by an initial segment.
- 114–151. Strict column fillings give distinct rows. Unequal fillings differ in some column range, producing a zero row or column of a diagonal minor. Equal fillings give products of selected entries.
- 152–189. Factor the Gram matrix through fillings. Weighted and unweighted sums of squared coordinates differ only by diagonal products bounded columnwise using row injectivity.
- 190–227. Reorder row powers into short columns and full determinant columns under the rank constraint. Sort nonnegative eigenvalues of zᴴz by the prefix-product lemma.
- 228–265. Trace controls the eigenvalue sum. Unitary conjugation preserves the Gram norm by the square adjoint formula. Apply the diagonal bound and include the nonnegative determinant factor for rectangular ranks.
- 266–302. Nonnegative Gram norm preserves the last inequality. Schur matrices and determinant unit powers commute with base change, allowing negative determinant twists when inverses are integral.
- 303–340. Lift each invertible matrix over the subring. Standard rational components are CM embeddings and the weight action uses their conjugates. Conjugated compact matrices remain unitary.
- 341–378. Determinant powers cancel with conjugates and the adjoint preserves Gram. After a complex endomorphism use conjugation compatibility of the restricted CM embeddings, avoiding any global continuity assumption.

## Lib/Adelic/AutomorphicForms/PAdicGauge.lean | 1–886

- 1–37. The overview measures values after inverse adelic transport. Integrality of pairings uses two embeddings related by conjugation and a multiplier clearing stabilizer denominators.
- 38–74. Class sums weight each double coset by inverse stabilizer order. The place induced by a p-adic embedding lies above p, so integral level controls that component.
- 75–111. Equivalent valuations preserve integrality including inverses. Weak approximation targets simultaneous standard-level membership before and after conjugation, dropping the auxiliary factor trivial above p.
- 112–148. The rational weight action cancels its inverse in the gauge. Integral matrices and inverses give both norm inequalities for right multiplication. Scalars contribute their embedded norm.
- 149–185. At integral points use the identity gauge to test coordinates. Ultrametricity bounds finite sums and together with scalar homogeneity makes shifted integral forms a valuation submodule.
- 186–222. Move an arbitrary argument into the integral locus by a rational point. Left equivariance and gauge invariance promote coordinate bounds there to global gauge bounds.
- 223–258. Representatives can be moved independently without changing classes. Finite-type assumptions give finitely many classes. Finite-order character values have p-adic norm one for delta estimates.
- 259–295. Each contributing transporter permits removing an integral right factor and rational left action. For the complex bound, Gram invariance after automorphisms controls each term separately.
- 296–332. Triangle inequality for square roots and transporter cardinality give the squared stabilizer cost. The next level construction separates chosen and twist places.
- 333–369. The combined finite place family is injective and disjoint from all conjugates. Away from this conjugate closure a supported maximal compact acts trivially on chosen reductions.
- 370–406. Substitute sums indexed by sign and order into the weight polynomial. In class-sum Cauchy–Schwarz the first argument requires the conjugated automorphism.
- 407–443. The integer Gram matrix transports through σ. Apply positive-definite Cauchy–Schwarz with each rational weight, then the finite sum inequality to square roots across classes.
- 444–480. Chosen places inherit separation. Level forms are vectors transforming through χ composed with reduction to H at the combined family, evaluated as adelic functions.
- 481–517. The reduction kernel fixes forms, implying sphericality away from both place families and conjugates. Evaluation and smooth inclusion are linear. Transported conjugation defines the twisted inner pairing.
- 518–554. The smooth pairing is multiplied by the level index. Pointwise character transformation and rational Gram invariance prepare identification with the inverse-transported class sum.
- 555–591. Roots of unity have unit norm after σ, giving right invariance and cancelling the level normalization. Hermitian symmetry follows from Gram symmetry, and one nonzero class forces positivity.
- 592–628. Nonnegative weighted self-pairings give the ordinary inner product at identity automorphism. Finite level gives finite dimension and a torsion character trivial on the open kernel.
- 629–664. Reindex both coordinates by the place permutation, preserving the integer Gram entries. Pointwise factors cancel by hypothesis, leaving the conjugated constant times the other constant on the self-pairing.
- 665–701. Conjugate norms use two automorphisms. Transposition preserves determinant powers and intertwines Gram action, while inverse unitary points under the conjugate embedding give transposed components.
- 702–738. Transport the first vector by transpose and the second by inverse. Gram adjointness cancels these actions, so the embedded pairing is a sum of products of integral coordinates and integers.
- 739–775. Pull back the global gauge ball to level forms. A common multiple of stabilizer orders clears denominators for the mixed-place inner product. Coordinates pair a class with a Weyl index.
- 776–812. The rational metric is identity tensor Gram and stays positive definite after casting. Trivial automorphisms remove all class weights, allowing this block matrix to compute the pairing.
- 813–849. Identity specialization computes the ordinary inner product and taking real parts computes twisted squared norms, both under trivial stabilizers. General class estimates then return to weighted sums.
- 850–886. Ultrametricity makes vectors bounded after scaling an additive submonoid, so clearing stabilizer orders preserves integrality. Complex triangle inequality costs at most the number of classes since rational weights are at most one.

## Lib/General/LinearAlgebra/TensorChains.lean | 1–311

- 1–35. The overview distinguishes finite GL orbit size, ordered complex tensor chains starting at the scalar field, and a PID separation lemma requiring torsion-free right factor.
- 36–69. Successor composition appends the next map on the left. Replacing a column of identity by a vector with unit entry gives unit determinant, then a swap selects the requested column.
- 70–104. Nonzero ensures an index exists. All nonzero vectors are in one basis-vector orbit over a field and invertibility excludes zero, giving the stabilizer index by counting that orbit.
- 105–138. The newest factor is leftmost in the chain. Paired data instead list even then odd, with flipped composition ensuring the even step acts first. Length-zero lift scales the initial vector.
- 139–173. Induction evaluates pure data as successive composition. Tensor extensionality reduces subtraction in the starting vector to one simple tensor at each step. Endomorphisms act by modified insertion.
- 174–207. Factorwise scaling multiplies all initial scalars and implies independence from later entries. Multilinearity over sums splits tuples into the last index and the initial segment.
- 208–242. Reindex by adjoining the last coordinate and distribute tensor sums. Each pure pair performs two steps in order, giving twice the composition length. Paired insertion defines regrouping.
- 243–276. Induction on the final pair tensor extends compatibility to arbitrary pair data. Agreement on simple pairs also identifies factorwise maps after regrouping.
- 277–311. Restrict the right factor to a finite submodule containing the tensor data. Torsion freedom over a PID gives a basis, whose independence reduces all contractions to the original separating forms.

## Lib/PadicHodge/Limit/CrystallineLimit.lean | 1–725

- 1–36. The limit hypothesis uses finite families restricted through a group-ring map. The planned uniform denominator depends on the local group and jump interval, independently of lattice rank.
- 37–72. Flatness preserves the period-ring injection after tensoring. Bounded crystallinity combines invariant spanning with all nonzero jumps in the interval for every coefficient embedding.
- 73–109. PadicRep bundles a finite matrix index and group map. Evaluation on a fixed vector is linear. The uniform bound requests one Bmax unit in Amax for all based lattices.
- 110–145. Choose the Kummer chart and a Frobenius power meeting the radius threshold. The image of (Eτ)ʰ becomes a unit by divisibility into μ. Applying a matrix factorization to a pure tensor expresses it through invariant columns.
- 146–181. The jump bound supplies a period matrix and frame. Radius factorization of the transformed Z into fixed C and integral invertible V gives an integral replacement α(EʰQ)V⁻¹ with partner Vα(L).
- 182–218. Check invariance after inclusion into BPlus using injectivity, equivariance, fixed C and commuting actions. The limit setup then fixes a compact group and a local group over Gp.
- 219–254. Extend representations linearly to the group ring before restriction. The finite quotient requires exact common kernel, factorization, finite freeness and transfer of bounded crystallinity to left multiplication.
- 255–290. Use the simultaneous image. Compactness and continuity supply individual integral conjugates in finite coefficient rings, bounding the image inside a finite module. The matrix embedding gives torsion freedom.
- 291–326. Projection columns jointly detect the quotient and intertwine actions. This transfers crystallinity and detects every jump in some constituent. Trace control next requires both factorization and kernel containment.
- 327–362. In compact integral coordinates the translated trace map is closed. Nondegeneracy detects the zero fibre using a group-ring lift. A small uniform ball therefore forces all coordinates into pᵏ, hence divisibility.
- 363–399. Extend fixed periods to Bmax. Their relation kernel is saturated and stable, reducing independence to invariant relations whose coefficients the chart controls up to p powers.
- 400–435. Clear denominators with the largest exponent and descend the relation by tensor injectivity. Witt coefficient independence and regularity of p force zero coefficients. Apply this to invariant submodules.
- 436–471. Independence bounds rank and coordinate embeddings give separation. Writing the maximal ideal as (0,p) permits the two-generator freeness criterion, and basis independence gives injective base change. Finite free Amax modules are complete.
- 472–508. Choose supports large enough for each finite family and take partial unions for monotonicity. Dual coordinates outside each support vanish modulo the corresponding power.
- 509–544. Decompose x at each level. Nested preimages and injective scalar extension identify the tensors at earlier levels. Applying coordinates and kernel control gives Cauchy images whose limits belong to D by hypothesis.
- 545–580. Saturation makes the limiting coordinates small inside D outside the chosen supports. Sum their tensors in the complete finite free extension. Three approximation errors telescope and separation identifies the image with Qx.
- 581–616. Multiply group-ring kernel elements on the right by each group generator to control translated traces. Cumulative families give earlier vanishing. Tensor right exactness lifts a kernel element to tensor data in the original kernel.
- 617–652. Pure tensor induction finishes kernel transfer. The main conclusion asserts crystallinity under common-kernel trace approximation. Fix one chart and denominator for every bounded crystalline approximant.
- 653–689. Fixed chart scalars make invariants a module with injective extension. Use the singleton quotient for R and cumulative quotients for the chosen trace tolerances. Base-changed kernels control both precision and nesting.
- 690–725. Uniform periods and quotient surjectivity give span membership before passage to the limit. Separation turns approximate invariance into invariance and torsion freedom gives saturation. Evaluate the limiting span on each vector and invert δ in Bmax.

## Lib/PadicHodge/Limit/TraceLimit.lean | 1–919

- 1–37. The overview explicitly uses Bmax and leaves comparison to Bcris unformalized. It distinguishes goodness, multiplicity compatibility and coefficient-weighted polynomial convergence.
- 38–74. Linear Frobenius is specified on potentially crystalline periods. The local limit starts with a given representation. A uniform scalar times a bounded trace sum is to recover each jump.
- 75–110. In BdRPlus split a denominator nonzero in BdR as ξᵐ times a unit. The goal concerns theta after one common rescaling of all elements whose denominator-cleared values lift.
- 111–147. Finite generation makes individual p-power approximations modulo ξᵐ⁺¹ uniform. Descend ξᵐ-divisibility to BPlus, clear by p²ᵐ and apply theta to kill the remaining ξ term.
- 148–184. Project in Hodge coordinates by a weight indicator. Given equivariant matrix evaluation sending x to identity, compare the target frame with rows of the inverse reduced lattice frame.
- 185–221. Taking trace after changing frame counts matching weights. Each entry pulls a target weight map back along a column, and the projector identity holds on matching rows then throughout their span.
- 222–257. Same-weight spanning finishes the trace identity. To realize the scaled projector integrally, compare UY with W times the diagonal period matrix in BdR, where that diagonal commutes with the projector.
- 258–294. The determinant-one adjugate identity and UU′ scalar relation clear both inverses. Choose a uniform period denominator and a coefficient ring containing integers of the fixed local field.
- 295–331. Invertibility over BdR supplies a Hodge frame. Lift fixed integral Y entrywise, bound theta of each scaled projector coordinate, then cancel the nonzero theta factor to recover the jump.
- 332–368. Integral group-ring coefficients have norm at most one, so ultrametricity extends uniform trace approximation to all group-ring elements regardless of support size.
- 369–404. A nontrivial filter supplies an index witnessing span membership. Multiply each relation by a group element. Summed errors converge to zero but equal a fixed translated trace, forcing zero matrix by nondegeneracy.
- 405–441. For a Weil pair, actual tensor action represents linear Frobenius on fixed vectors in all targets simultaneously. Span induction extends this choice by addition and scalar multiplication.
- 442–478. The group-ring twist attaches inverse cyclotomic powers. For continuous representations pull weight maps to a finite image lattice along vector evaluations, then evaluate at one to bound all jumps.
- 479–515. Twisting by χ⁻ᵈ shifts jumps up d into [0,2d]. Trace limits require continuous nondegenerate target, continuous good approximants, uniform trace convergence and finite family index or common jumps.
- 516–551. Uniform error specializes to target coefficient one. Jump support is finite by finite union or by representing all coefficient embeddings through the local Galois group and using common multisets.
- 552–588. Bound target and approximating jumps together. Twisted approximants are bounded crystalline, and the nontrivial filter yields common-kernel trace control for the twisted limit theorem. Reverse the twist for the restriction.
- 589–625. Untwisting proves crystallinity, while off ℓ the inertia difference passes as a singleton relation. To recover jumps include the target as an extra member in each approximating family.
- 626–662. Use each simultaneous quotient basis at the shifted jump. The embedding is isometric, so the multiplicity error becomes a fixed scalar times a sum of bounded coefficients times group-ring trace errors.
- 663–698. Ultrametricity removes any rank factor. Passing a relation on multiplicities still needs the explicit numerical limit implication. Polynomial coefficients specialize the earlier finite relation transfer.
- 699–735. Untwist the linear Frobenius of the Nth Weil power. The factor ℓ raised to kdN combines with the complementary scaling of the input, making the denominator independent of N.
- 736–772. The strict degree bound permits a fixed finite sum. Tensor the coefficient-scaled evaluation maps against integral power representatives. Each linear functional then reads the corresponding group-ring combination.
- 773–809. Above ℓ assume common degree bound and uniform convergence for each coefficient weighting. Test on base-change generators and form simultaneous quotients containing the limit and all approximants at one index.
- 810–845. A common period gives integral representatives for the scaled Weil powers. Lift each contraction through the quotient. Approximating polynomial annihilation forces the corresponding tensor to vanish by injectivity.
- 846–882. Injectivity also makes the target tensor independent of approximation index. Transferred relations vanish on each adic coordinate, so tensor separation gives zero and cancellation removes the period and ℓ powers.
- 883–919. Off ℓ use literal group-ring powers and finite polynomial expansion. The bundled conclusion retains the separate numerical jump implication and degree and coefficient hypotheses for annihilation.

## Lib/PadicHodge/Characters.lean | 1–1104

- 1–37. The overview distinguishes avatar construction, twisting and four local predicates. Compatibility here covers infinity type zero over the place, leaving the general algebraic character case separate.
- 38–74. The period construction is restricted to characters trivial near identity on inertia. On principal ideles the negative infinity type dictates the positive exponents needed for correction.
- 75–110. Form the corrected character from embedded values and local components. Open kernel of the original character and continuity of adelic extensions suffice for continuity without assuming the complex isomorphism continuous.
- 111–147. The principal-idele identity cancels the correction. Artin factorization gives continuous characters, and surjectivity transfers multiplicativity in the Hecke character to the chosen avatar.
- 148–184. Local reciprocity computes the global class of a supported idele. Each correction factor has either unit component one or exponent zero under the stated place hypothesis.
- 185–221. Off ℓ powers of inertia accumulate at one and stay in inertia, so finite type gives finite order. Root containment then suffices to replace an annihilator.
- 222–258. Degree-zero Weil powers reach the neighbourhood where linear Frobenius is trivial. Coefficient commutation permits multiplicative polynomial evaluation, giving root replacement for inertia and divisibility closure generally.
- 259–294. Inertia forces Weil degree zero by equality of prime powers. Goodness gives identity action there, and conversely X−1 annihilation plus potential crystallinity gives crystalline descent. Twisting uses scalar evaluation at coordinate zero.
- 295–331. The equivariant twist pairing is onto via one tensor x. Bilinear admissibility transfers along either filter, and intersecting neighbourhoods handles triviality on inertia near one.
- 332–368. Goodness transfers similarly. For an operator commuting with coefficients, Q(cX) evaluates at the scaled operator. Away from ℓ the character equation directly identifies c.
- 369–405. Above ℓ evaluate Frobenius compatibility of the extended pairing on one tensor one to extract scalar c. A multiplicity-one character jump supplies a nonzero weight map for shifting jumps.
- 406–442. Evaluating this map at a nonzero value yields a period near identity. Translate multiset counts by the unique character jump at the chart-dependent embedding, preserving any multiplicity relation.
- 443–478. The four twist implications retain separate assumptions. For potentially unramified characters the next construction seeks a Lang unit when one minus the scalar is nilpotent modulo p.
- 479–515. Frobenius and Galois act on the first tensor factor. Tensoring preserves surjectivity of Frobenius minus identity, and flatness is required to identify its kernel with coefficient scalars.
- 516–552. Weil pairs act trivially after reduction to residue Witt vectors. Successively solve the twisted difference equation modulo powers of one minus the scalar using surjectivity of the ordinary difference.
- 553–589. Nilpotence modulo p and completeness turn approximation into an exact solution. The Jacobson radical makes the adjusted solution a unit, preparing simultaneous Frobenius and Galois transformation laws.
- 590–626. Iterating the equation shows the ratio of each translate to the unit is Frobenius fixed. Residue Witt reduction forces that scalar to one for Weil pairs, leaving aᵏ for s alone.
- 627–662. Evaluating the root polynomial at one forces some root near one. Openness and continuity supply a subgroup with small character variation and trivial inertia, where arithmetic Frobenius powers times inertia are dense.
- 663–699. Intersect with the image subgroup and transfer local Galois density by the embedding. Take a near-one root of the Frobenius character value of order the residue degree and enlarge coefficients.
- 700–736. Small norm forces a power of the difference into pO. Apply the Lang construction and test through theta, where the inverse character relation is closed and holds on the dense Frobenius-inertia products. Cancel the unit image.
- 737–773. An invertible z transports spanning by pure tensors to spanning by (1⊗x)z. Evaluating the period through theta and γ requires a neighbourhood fixing the finitely many conjugated coefficients.
- 774–810. Its image is nonzero of weight zero, hence preserves jumps. Mapping to Bmax tensors and separating the scalar action shows exact cancellation of ν(g) against ν(g⁻¹) near identity.
- 811–846. The resulting Dpcris vectors span because a homomorphism preserves units. The open embedding and continuous character trivial near one on inertia give both potential crystallinity and equality with trivial jumps.
- 847–883. Compare linear Frobenius on the spanning vectors. The combined Weil action fixes y, so only ν(s) remains, proving X−ν(s) annihilation for every Weil pair and completing the three conclusions.
- 884–920. Continuity makes the preimage of the finite set of nonidentity inertia values closed and disjoint from one. Restrict this neighbourhood to the decomposition group and use the chart’s open embedding.
- 921–957. A degree-zero Weil pair detects inertia. For arbitrary scalar matrix rank obtain finite type and X−μ(s) annihilation by direct evaluation off ℓ and the period theorem above ℓ.
- 958–994. Galois norm preservation shows each tested embedding induces w, permitting local replacement of jump data. Rank one is needed for the singleton jump, identified via cyclotomic power zero.
- 995–1030. Avatar compatibility for totally complex E requires finite type, jumps −n and a local Artin representative with valuation exp(−m) for m=0,1. Frobenius is imposed on the inverse of s.
- 1031–1067. Off ℓ unramifiedness makes the order-one representative interchangeable with the chosen uniformiser. Cofiniteness gives the eventual identity. The zero-type assumption separately gives the local Artin formula even above ℓ.
- 1068–1104. Compact unit ideles modulo the open kernel give finite inertia image. Replace the zero jump by −n on relevant embeddings and obtain the annihilator from reciprocity. Given compatibility, unramifiedness at orders zero and one yields goodness and the spherical polynomial.

## Lib/ClassField/Avatar/LocalGlobalCompatibility.lean | 1–226

- 1–38. The CM theorem needs a primitive 5040th root. Above ℓ the plan uses the odd-rank automorphic result in rank one and the zero-type character case after base change to a split place.
- 39–75. To identify the base-change avatar with restriction, continuity reduces equality to the dense Frobenii off ℓ. Local norm compatibility identifies the restricted Artin class, and the adelic norm on supported ideles agrees.
- 76–113. Choose large principal level at v away from w and its conjugate. Trivial stabilizers give a nonzero finite-dimensional space by double cosets. Hecke stability yields a nonzero simultaneous eigenform spherical at w and almost all prime norms.
- 114–151. Choose k using the desired type over w and the negative conjugate elsewhere. Odd-rank compatibility gives a good representation and the determinant yields θ₁. Splitting separates conjugate embeddings when matching the types.
- 152–188. The quotient has type zero over w. Twisting the rank-one representation adds negative types and combines annihilators using the same x. For order zero use compact invariance, for order one identify the root −t of X+t.
- 189–226. Pass to a step field fixed by the decomposition group so the residue norm is unchanged, with splitting inherited from a quadratic subfield. Restriction and identity retract descend local conditions. Lift s using fixedness and norm the representative, preserving valuation and Artin class.

## Lib/GaloisRep/TaylorWiles.lean | 1–850

- 1–37. The overview fixes a type and then adds principal levels. Operators acting by system scalars must also preserve the integral lattice. Residue fixed vectors recover the base, and a conjugate sum will recover a scalar c.
- 38–74. The advertised freeness assertion is qualified by stabilizer orders. Isotypic membership uses almost all places, while a local translation acts at one split place. The auxiliary place data begin with Frobenii.
- 75–111. The chosen places are pairwise apart even under conjugation and satisfy m ∣ q−1. The base type is a submodule stable under every operator commuting with translations at the marked components.
- 112–148. An open subgroup acts there by a character and every standard-level stabilizer order divides m. Integral forms are tested on integral-above-ℓ points coordinatewise through ιℓ, which sends scalar multiplication back to the valuation ring.
- 149–185. A translation supported off ℓ is trivial above ℓ even at conjugates. Principal-level forms intersect the type with invariants away from its support. A system occurs via nonzero intersection, and off-level status also tests its chosen eigenvalues.
- 186–222. Translation on elements trivial at the marked places equals the cut action. Integral endomorphisms preserve the pulled-back lattice. Empty auxiliary level embeds in all levels by reversing subgroup containment, since empty reduction is trivial.
- 223–259. For a finite auxiliary family intersect the open character subgroup with the open principal level. Restrict its character to this intersection to bound the space by a finite-dimensional level space.
- 260–296. Split each element componentwise into a character part and a part fixing the form. Finiteness follows, and choosing one nonzero vector in each independent isotypic intersection gives finitely many systems.
- 297–333. Finite generation upgrades eventual eigenform membership of each generator to a common cofinite condition by induction over sums. Intersect over all occurring systems and exclude marked places, conjugates and ℓ.
- 334–370. Triviality on both sets gives actual translation invariance. Define a diagonal operator using a left inverse to summation of the independent isotypic spaces. On each summand only its own inverse-ιℓ scalar contributes.
- 371–407. To span by simultaneous eigenforms, check split Hecke stability away from the excluded sets. Commutation with marked components preserves type. Sphericality permits commuting past the integral local level action on the chosen form.
- 408–443. Every nonzero spherical generator supplies its own occurring system. Apply spanning to the equality locus for endomorphism extensionality and to the preimage of the level space to restrict the diagonal operator.
- 444–480. Product, sum and integral scalar laws reduce to calculations on each system. The Hecke algebra is the preimage of lattice-preserving operators. Closedness expands to intersections of individual coordinate valuation bounds.
- 481–517. Each coordinate after applying ιℓ is a finite linear combination of evaluations in the function topology. Auxiliary operators now use ℓ^ν divisibility data and relabel each residue general linear group via a finite indexing equivalence.
- 518–554. Local operators admit a translation-algebra witness on the level space. Residue action uses lifts whose cut translations preserve type and integrality. The principal-level representation supplies multiplication laws independent of lift choices.
- 555–591. Empty-level membership implies fixedness under all lifts. Conversely reduce an arbitrary standard-level element and use equality with its lifted action. Local operators keep isotypic spaces, so they commute with Hecke scalars there.
- 592–628. At auxiliary places off the base, reindex an integral matrix and support it at the split pair. The family reduction has the required single component and cutting away the marked components leaves this translation unchanged.
- 629–665. Surjectivity lifts one residue matrix to a local operator. Principal-level elements reduce to identity, hence reindex into pro-p Iwahori. Polynomial double-coset composition assumes the first operator already takes values fixed by that group.
- 666–702. The polynomial operator belongs to the local algebra and preserves Iwahori invariants by generation. It commutes with marked translations. Cancel the auxiliary component of a principal-level element by a supported inverse fixing both input and output.
- 703–739. The compensated translation commutes with T, giving principal-level preservation for T after a. Integrality uses the place off ℓ. For orbit weights choose transporters to representatives and support the weights on a coset of the pulled-back stabilizer image.
- 740–776. Transporters for related points differ after correction by a stabilizer, giving the shift identity. Conjugation, image divisibility and injectivity of ψ force the denominator to divide c. Reindexing the coset sum yields c exactly.
- 777–813. Apply the weights to family reduction, using the reindexed subgroup inclusion as comparison map. Cutting components preserves reductions off the base. Principal-level invariance and the inverse coset argument keep weighted forms equivariant with open stabilizer.
- 814–850. Commuting with level translations preserves both type and level. Natural weights preserve integrality. At each coordinate shift the weight by the cut inverse lift, cancel inverse residue actions and sum to c. No division by c in the lattice is asserted.
