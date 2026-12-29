## Lib/General/Algebra/LongExactSequences.lean | 1–569

- 1–33. Outlines long exact sequences for Ext in both arguments, cohomological equivalence via vanishing on a quotient, and product formulas from inclusions or coefficient projections.
- 34–66. Stores additive f, g and degree-raising δ with three exactness conditions. The initial injection is separate since no δ enters A⁰.
- 67–98. Requires commutation with δ as well as f and g. Rotation puts the trivial group before A⁰, using the initial injection to recover exactness there.
- 99–134. Shifts c into degree n+1, inserting zero in degree zero. The new first square uses preservation of zero or the old boundary square according to degree.
- 135–166. Alternates injectivity and surjectivity tests at indices 2n and 2n+1. Bound 2n+2 catches both. Cancelling bijections on either side transports every prefix of tests.
- 167–197. Cancels the vertical maps in a commuting square. The contravariant Ext sequence reverses the short complex, with its initial injection supplied by precomposition with the epimorphism.
- 198–232. Postcomposition with the mono starts the covariant sequence. For onto boundaries, lift each kernel witness through g′, assemble via b and use joint injectivity of c. Lifting through δ′ then c gives surjectivity.
- 233–260. If δx and cx vanish, lift x through g and use surjective a and injective b to place the lift in im f. Conversely a next-degree injection detects δx = 0 and leaves an f′ correction.
- 261–286. Lift that correction along a and add its f-image without changing g. Shifted maps inherit the preceding degree’s properties, both automatic in degree zero.
- 287–319. The four lemma uses two rotations for the kernel argument and one for lifting. Arithmetic gives c one fewer required test. Applying every bound yields one direction of the five lemma.
- 320–349. Two rotations recover b in degree n+1 from shifted c and a. Earlier surjectivity of g kills the boundary entering Aⁿ, while degree zero uses the stored injection.
- 350–379. Expands comparison into restriction flanked by degree-zero compositions. Contravariant maps appear in reverse order and boundary commutation uses naturality of the extension class.
- 380–413. Covariant comparison preserves order. For the inclusion equivalence, the quotient’s cohomology injects into the middle term with zero image. Conversely vanishing in degrees n and n+1 gives injectivity and surjectivity.
- 414–445. Vanishing on the kernel makes quotient pullback bijective by exactness. Begins dimension shifting on disjoint unions, varying coefficients in the induction.
- 446–473. In degree zero use free adjunction and descent out of a coproduct. Embed coefficients into an injective to make δ onto and apply the family result to injective and cokernel.
- 474–505. Forms the kernel pointwise by restricting each transition map to the relevant subgroups. Objectwise surjectivity suffices for short exactness of this complex.
- 506–536. Index representables by pairs (A,x). Each identity maps to x by Yoneda. Positive Ext vanishes on the summands by projectivity, so coproduct detection and exactness make δ onto.
- 537–569. Products of coefficient maps assemble pointwise. Transfer the Hom product property to Ext⁰ then shift the first argument by the acyclic cover, using comparison for each coefficient projection.

## Lib/PadicComparison/HodgeTate/ExtCocycles.lean | 1–355

- 1–34. Specifies the order of Yoneda multiplication, the degree-dependent sign for connecting classes, and contraction by the first component of a semilinear map.
- 35–66. Descend b followed by the cokernel projection along the short exact quotient since the composite kills S.f. Extension naturality identifies pushforward along a with pullback along the descended map.
- 67–96. Compares two paths through a 3×3 diagram via the diagonal mono and its cokernel. A pushout along v makes the difference of two middle maps vanish on the row injection.
- 97–125. Descend the difference and cancel row epis. Its right square involves −c. Extension naturality and associativity therefore give anticommutation, the induction step needed for arbitrary degree.
- 126–157. In degree zero naturality gives the sign +1. Factoring off an extension contributes a minus through anticommutation, converting (−1)ⁿ to (−1)ⁿ⁺¹. Tensor functoriality preserves zero composites.
- 158–188. Evaluate objectwise and pass to ℤ-linear maps. Right exactness handles the last two positions, flatness of the quotient preserves injectivity. Unit values are written additively and detected by their ring elements.
- 189–219. A cocycle gives the off-diagonal entry of the action on G × F. Applying the rule to two identities forces the identity component to vanish, and composition is the cocycle equation.
- 220–251. Inclusion and projection give objectwise short exactness. To compare classes, combine a componentwise lift with the kernel map. The prescribed failure of naturality of the lift exactly supplies the extra cocycle term.
- 252–284. Apply extension naturality. For intertwined cocycles the lift is (0,αx), whose defect is checked componentwise. Restriction applies the original cocycle to mapped arrows.
- 285–319. Left induction transports the scalar projection along the base ring map. Extend φ to the exterior algebra, contract against the first projection and map by the second. The unit contracts to zero.
- 320–355. Identify the composite exterior map by induction. Contracting m ∧ x subtracts the term carrying m past contraction. A second left induction gives the product rule with the grading involution on the first factor.

## Lib/PadicComparison/HodgeTate/GenericFibre.lean | 1–497

- 1–33. Sets K = R[1/p] and B equal to localized tilt Witt vectors modulo the square of the Fontaine kernel. Goals include functorial lifts and identification of the infinitesimal ideal.
- 34–66. An element dying in the localization is killed by a power of p. Regularity permits cancellation. The coefficient field carries characteristic zero and a fixed embedding into the algebraic closure of ℚ_p.
- 67–99. Defines the ℂ_p action by localizing the structure map, unpacking the choice only to verify restriction on O_C and the corresponding scalar tower. Localizes Fontaine’s map too.
- 100–131. Compatibility with the tilt map computes θ on A_inf, in particular θ(μ) = 0. The squared kernel lies inside the kernel, so θ descends to B.
- 132–162. Surjectivity persists under localization and quotient descent. Localizing the principal kernel preserves generation by ξ. Mapping the kernel square to the quotient proves square-zero.
- 163–194. Localization and separability give formal étaleness over ℤ_p. Check the projection respects ℤ_p through A_inf. Formal smoothness lifts the algebraic closure and unramifiedness makes that lift unique.
- 195–225. Uniqueness identifies any competing lift. Localizing a morphism of tests gives a ℂ_p-algebra map, whose agreement on R follows from the localization formula.
- 226–254. The Witt map respects the squared ideals since it preserves ξ. On representatives, θ naturality yields projection compatibility, so composition with the chosen lift is the unique lift at the destination.
- 255–287. Localization gives a functor into ℂ_p-algebras and preserves the test property. Defines the additive coefficient and specifies the comparison value on completed Witt tensors.
- 288–319. Complete the θ isomorphism, undo completion using completeness of R, and realize inverting p as a pushout. Natural compatibility on pure tensors gives multiplication by the image of a.
- 320–351. Restrict scalars on K through ℂ_p and on B through the unique lift. Check identities and compositions on quotient representatives. Formulate descent assuming additivity on integral partitions.
- 352–383. Injectivity and association to integral elements give localized comparability and descent. The natural projection lets multiplication by μ descend additively because μ kills the square-zero kernel.
- 384–414. Lift arbitrary generic elements through the projection to prove zero composite, B-linearity and compatibility of multiplication by μ with test maps.
- 415–444. Reduce ξ-regularity to the unlocalized Witt ring by flatness. On the first nonzero coordinate of a Verschiebung expansion, multiplication contributes a regular power of the image of p♭.
- 445–472. Write μ = ξτ and t = θ(τ), a unit in K. Cancelling regular ξ in the squared ideal equates mulMu(a) = [ξy] with ta = θ(y). Taking y zero gives injectivity.
- 473–497. Represent a kernel element by ξy and take t⁻¹θ(y) as preimage. The reverse inclusion uses the zero composite. The Teichmüller lift to B is multiplicative.

## Lib/PadicComparison/Primitive/PeriodCoefficients.lean | 1–696

- 1–34. Describes the passage from almost coefficients to completed period coefficients via W(𝔪), and the primitive map from scalar-extended locally constant functions to the tilt.
- 35–67. Distinguishes regularity of p♭ on a perfect algebra from degreewise comparison bijectivity. Starts the product argument with the concrete map to pairs.
- 68–101. A bijective map to pairs exhibits a limiting binary cone and is preserved by finite-product-preserving functors. For tilts use compatible root sequences in the original rings, testing the recursion in both projections.
- 102–133. Requires S complete and p-torsion-free with p dividing ξ, but τ invertible only after mapping to K. Introduces the specialization via θ.
- 134–168. θ kills ξ and sends τ to a nonzero field element. Witt coordinates preserve products of tilts. Base change, module completion and extension to K preserve the product before transport along θ′.
- 169–199. Natural isomorphism and universe lift transfer the partition property. Divisibility of ξ kills the action of p♭ on O♭ ⊗ S. The Witt residue target has regular p, giving p-saturation of W(𝔪).
- 200–230. Restrict the constant coordinate to W(𝔪). Teichmüller representatives give surjectivity, and saturation upgrades a factorization by p in A_inf to one in the ideal. Introduces maps multiplying to τ.
- 231–262. Multiplication and tensoring by τ compose in both orders to τ by balancing and commutativity. Sets up comparison for the completion still containing W(𝔪), assuming regular p in S.
- 263–293. Rearrange tensor factors using surjective reduction for compatible scalars. Taking both constant coordinates defines a natural map killing p since the target is an O♭-module.
- 294–325. For perfect b the Witt reduction is exact modulo p and tensoring with b turns the other reduction into an isomorphism. Evaluate completion at level one and compare a chosen representative to detect its kernel.
- 326–355. Flat reduction, Witt tensor regularity and completion give both short exact sequences. Derived completeness lifts comparison from reduction, using naturality at β for the square.
- 356–389. Tensor both τ-factor maps with W(b). Completion preserves scalar multiplication and base change makes τ invertible. Opposite composites respectively certify injection and surjection of the natural map.
- 390–420. Lists distinct base-change requirements for N and N′. Apply completed comparison while the ideal is present, then use the isomorphism after extension to K to remove it.
- 421–451. Transport along the agreement of module and algebra completions and use both base-change hypotheses. Begins the analysis of near-zero sections on the generic ring.
- 452–484. Combine witnesses a,b by a+(1−a)b so invertibility of the complement implies both original tests. Density gives uniqueness of locally constant extension and divisibility comparability gives existence.
- 485–516. Specialize near-zero submodules to kernels of tilt maps. For the map to the tilt, plan to extend functions from the generic spectrum then restrict modulo p.
- 517–547. Choose the ring map with prescribed germs and invert the restriction isomorphism. Constant sequences satisfy the recursion by the 𝔽_p power identity. Compare in all prime localizations to get naturality.
- 548–579. Transpose under scalar extension to define primitiveMap. To detect killing I, take an associated integral r and split divisibility against pⁿ by an idempotent e. Inverting p puts e in I.
- 580–610. The constant tilt of e dies where 1−e is a unit. Hence fe vanishes modulo p, making 1−fe invertible by the Jacobson condition. Every pⁿ divides fr. Reduced test tilts also detect radicals.
- 611–640. Lift pth roots from the perfect tilt to its reduced quotient. Right exactness expresses the tensor kernel as a span with first entries in the near-zero ideal, so the submodule property combines witnesses.
- 641–670. Assuming acyclicity on perfect algebras, apply the quotient sieve criterion. A generic map killing I induces a unique factorization on tilts, and the idempotent argument proves the converse.
- 671–696. Characteristic p kills coefficients and product preservation yields descent using ℚ as auxiliary field. Tensor surjectivity gives restriction, and for every maximal ideal containing I the complement 1−a avoids it.

## Lib/PadicComparison/Primitive/Periods.lean | 1–321

- 1–33. Summarizes the coefficient transformation and its conditional cohomological bijectivity. Flat base change for both inputs and finiteness over ℤ_p accompany comparison with almost coefficients.
- 34–65. Fixes compatible towers through A_inf and S. Makes each 𝔽_p-algebra a ℤ_p-algebra by reduction and formulates a criterion for replacing one reduction by another with equal kernel.
- 66–99. To hit qx, lift πx through πj and use equality of kernels on the difference. Witt inclusion is ℤ_p-linear by checking coordinates from 𝔽_p then moving scalars across the tensor.
- 100–132. Extend Witt inclusion to S by adjunction and follow by completion. Cancellation of the intermediate extension through S gives a natural isomorphism checked on pure tensors.
- 133–163. Compose scalar cancellation, completed inclusion, the primitive map and θ. The pure tensor formula follows from compatibility of completion and coordinatewise multiplication by one, independently of flatness.
- 164–193. The tensor over 𝔽_p is perfect and torsion-free over O♭, giving p♭ regularity. Reduce source and target of the Witt base change via their respective constant coordinates.
- 194–224. Tensoring reduction A_inf → O♭ with B killed by p gives an isomorphism. Reassociate to identify reductions by E, check the square on elementary tensors and apply the common-kernel criterion.
- 225–257. Separates two nontrivial comparison stages. Each nonzero p-adic integer divides a power of p, so p-regularity makes S torsion-free over ℤ_p. The maximal ideal description gives completeness of ℤ_p.
- 258–289. Witt and completed period values are complete and p-regular. Reduction compatibility plus finite rank gives the first cohomological bijection, extended to K by flat base change. Almost comparison supplies the second.
- 290–321. Compose the two comparisons and cancel endpoint isomorphisms. The same γ witnesses the formula uniformly before quantifying over N,N′ and α satisfying the comparison hypotheses.

## Lib/PadicComparison/HodgeTate/Map.lean | 1–855

- 1–34. Describes pairs with finite free M over T = S[1/p], the fibre product B and λ_h as pullback followed by h contractions and scalar projection. Chart coverage concerns restriction bijectivity.
- 35–65. Recalls the distinct Hodge and p-adic test categories, the order of Yoneda composition and how the scalar component of a semilinear map feeds the contraction cocycle.
- 66–99. A pair stores a test and natural rank. Its semilinear arrow has both a scalar and a module component, so composition must add the transported scalar to the next scalar contribution.
- 100–131. The identity uses zero scalar and unchanged module. Verify associativity componentwise. Forgetting to Hodge tests retains the second component, which composes independently of the first.
- 132–162. Realizes B as the subalgebra where both projections to T agree. Naturality transports this equality, preparing the correction by μ times the scalar component.
- 163–193. Semilinearity and B-linearity of mulMu turn the module part of a product into two cross terms. The quadratic correction vanishes because projection kills mulMu.
- 194–226. Componentwise additivity gives the first algebra map. Pair it with the trivial extension map, using zero projection of the correction to land in the pullback. Composition uses naturality of mulMu.
- 227–257. The projections to T ⊕ M and T are natural. Forms and scalars restrict from the two sites, and the k action descends to scalars. Defines contraction on arrows.
- 258–285. Simultaneous left induction proves the contraction chain rule and functoriality on remaining exterior factors. Start the Yoneda recursion with projection to scalars, prepending the cocycle at each successor.
- 286–313. Scalar projection commutes with k. Semilinearity of contraction for a test morphism fixes this base action, so cocycle naturality moves multiplication by t through each of the h factors.
- 314–343. Scaling the module leaves scalar projection invariant. For the successor, intertwine the cocycle with scaling on the source and scaling followed by multiplication by t on the target.
- 344–372. Left induction first commutes scaling with the second exterior map, then extracts one t from contraction. Combining this with k-linearity yields t^(h+1) without dividing by t.
- 373–402. PairH uses total Ext. Pull a degree-q Hodge class through the projection to the trivial extension, then compose with contractionPow. Moving scalar action past the latter proves linearity.
- 403–432. Restrict a generic class along B → T and include its degree summand. Precomposition by a degree-zero class commutes with restriction, giving naturality in N.
- 433–461. For λ_h the same comparison identity through the trivial extension is followed by a fixed contraction power. Associativity then identifies pullback by α on both sides.
- 462–492. Naturality on the site converts scaling the space to scaling coefficients. Defines cross as cup followed by scalar multiplication, linear in the first argument with that source assumed flat-valued.
- 493–521. Put D ⊗ Λ and Λ ⊗ D in two Boolean-indexed components. Expand their cocycle equations on elementary tensors. The true projection should contract the first class.
- 522–550. Use the objectwise splitting σ tensored by the identity. Its defect equals the true projection, identifying that extension after cup. The false projection requires moving a degree-one extension past x.
- 551–583. Tensor short exactness and signed commutation contribute (−1)^a for the second component. The splitting now acts on the right. Before wedging, grade-invert the first factor of this component by the contraction product rule.
- 584–613. For l contractions the coefficient at h is binomial with exponent (a+h)(l−h) on −1. Multiplicativity of scalar projection proves l=0. Pascal’s rule matches the two components of the derivation.
- 614–642. Acting on y combines the Ext sign (−1)^a and grading sign (−1)^h. Acting on x shifts its degree by one. This yields the product formula with the source degree written b+a.
- 643–673. Compatibility of comparison with cup transfers the pair formula to Hodge classes. Begins a separate argument about bijectivity of restriction from p-adic tests.
- 674–704. Degreewise bijective restriction followed by a direct-sum inclusion is injective. Yoneda induction exhibits contractionPow as homogeneous of degree h, which identifies the summand containing λ_h.
- 705–735. Lift λ_h by surjectivity in degree q+h. Prescribed basis images determine a unique pair map over a given test map. Lift t to a thickening element together with (t,0).
- 736–767. Both kernel components multiply to zero. Period coefficients give partitions for generic coefficients. To cut a pair keep the rank and carry basis vectors to themselves with scalar component zero.
- 768–797. Basis uniqueness gives the universal factorization through the cut. Form the union V of chart loci. Field-point coverage and openness give local coverage, hence cohomological density by descent.
- 798–827. Density of the preimage reduces comparison to universal points. Lift chart coordinates with independent basis vectors by étaleness. For each competing lift, exactness expresses the base difference as mulMu(t).
- 828–855. Injectivity of mulMu detects the scalar coordinates of the pair map. Étale uniqueness identifies the lifts. Openness puts every point reducing into the chart inside it, and chart injectivity converts equality to coordinate equality.

## Lib/PadicComparison/HodgeTate/GaloisWeight.lean | 1–272

- 1–32. The twist changes the structure map while preserving underlying rings. Predicts χ(g⁻¹)^h on a restricted class arising from Hodge cohomology over the fixed field.
- 33–64. Distinguishes restriction to pairs from its possible bijectivity. Localization reduces the twisted generic structure formula to the defining change on O_C.
- 65–94. Uniqueness identifies the twisted lift with precomposition by g. Lift the generic input and compare μ via g⁻¹ modulo μ², checking the twisted A_inf map on Witt coordinates.
- 95–125. The squared term vanishes in the thickening. Move the lifted cyclotomic scalar through mulMu by linearity. Twist tests without changing ranks or module arrows and identify generic coefficients by identity.
- 126–156. Identify forms by identity. For contraction powers, degree zero reduces to scalar projection. Restrict the cocycle and commute the forms identification through its extension class for the induction.
- 157–186. The theorem assumes g fixes E and t maps to χ(g⁻¹). Its equality is after restriction, with n arbitrary. The identity of generic rings respects E by the structure formula.
- 187–217. Scale the module by t and use identity on the thickening. Compatibility of unique lifts gives E-linearity. Semilinearity identifies the extra factor in the first coordinate with the cyclotomic scalar.
- 218–246. The mulMu twist formula makes the pair map natural. Retain its second projection to compare the pullback of the E-defined class with scaling followed by identification of forms.
- 247–272. Expand restriction of the twisted class using the commuting projection square. Substitute the Hodge expression, reassociate, cancel the forms twist against the contraction power and evaluate scaling to obtain t^h.

## Lib/PadicComparison/HodgeTate/PeriodMap.lean | 1–375

- 1–33. Frames weight h as the character to exponent −h and distinguishes the twist of a test’s structure map from its unchanged underlying ring.
- 34–70. Separates period comparison from the Hodge–Tate map, which has no asserted inverse. Introduces θ for completed Witt coefficients and compatibility of e with the action via j.
- 71–105. Since j g fixes R, the identity induces a map to twisted points. Localization reconciles tensor scalars. β need only transport period tensors whose Witt coordinates satisfy Frobenius fixation.
- 106–135. Packages pullback naturality, equivariance for every compatible β and σ, and bijectivity on proper charted objects. The tensor here is over ℤ_p even on rational cohomology.
- 136–169. For locally constant 𝔽_p coefficients, the pth power identity persists in the tilt under the ring map. Apply β after γ on each lifted Witt vector to obtain precisely comparison at σ a.
- 170–202. Takes primitive γ and defines J by cancelling rational extension, moving K into coefficients and pulling along generic points. Pull after push reduces its pure tensor value to comparison at a.
- 203–234. Tensor induction reduces naturality to equality on free generators. For equivariance split the equality into one for coefficient transformations and one for the two composites on base-changed points.
- 235–263. The twisted structure map uses hj. For proper charted Y combine almost acyclicity, affine coverage on tests, finite geometric cohomology and primitive comparison to prove all three factors bijective.
- 264–295. Requires a section ε on the full algebraic closure, compatibility over E and proper W. The existential conclusion gives v and a semilinear Θ working for every u, without requiring a nonzero v.
- 296–323. Specialize J to O_C and ℂ_p. Compatibility over E identifies the R-structures. Properness yields B by unique extension of points and the section identifies the scalar actions.
- 324–350. Smooth charts lift the Hodge value to ξ. Surjectivity lifts B ξ to v. Compose J W with inverse B and pair restriction. Reduce weight via injective J Y and its twist formula.
- 351–375. Injective restriction detects the twisted ξ. Spec functoriality commutes twist with B and semilinearity recovers the exponent −h. Pullback along u follows by naturality and cancellation of B W.

## Lib/PadicComparison/ToricTower.lean | 1–837

- 1–33. Models an endomorphism via C × Bℕ and a two-term Wang resolution. A line is a cohomological equivalence over the base. Root systems of a unit will be modeled by periodic sequences with shift.
- 34–65. States the role of acyclicity on perfect algebras and the tensor version of exactness. The discrete monoid treats one variable at a time, with cohomology defined by Ext.
- 66–100. Defines projection and inclusion for the one-object additive monoid factor. Its corepresentable gives translation on ℕ, and restricting Y to C leaves a character into endomorphisms.
- 101–132. Over y the point (y,0) is universal since both components of a lifting arrow are forced. Coefficients restrict by identity. Starts the recursive retraction subtracting the preceding basis element.
- 133–163. The action power map is natural by a commuting square in the product category. The proposed relation is (γx,k)−(x,k+1), sent to zero by evaluation at γ^k.
- 164–195. Split objectwise by the recursive retraction and the section at zero. Induct on k to decompose the identity in the middle term. Pointwise exactness suffices without naturality of these splittings.
- 196–226. Name the difference and power maps, using the preceding witness for both the zero composite and short exactness of the Wang complex.
- 227–258. KoszulExact asks for injectivity, containment of fixed points in the image and surjectivity of g−1. Set up representability after restriction and an explicit section map r on the induced terms.
- 259–289. Acyclicity composed with the projection identifies sections with F′(E) and kills higher groups. On free generators, the shift square turns the first differential into F′(g)−1 and base pullback into F′(i).
- 290–319. Injectivity and the fixed-point condition identify sections, cancelling the final epi. Surjectivity of the difference in degree zero and vanishing above give injections of positive cohomology into zero.
- 320–350. Restricts the chosen ε character to nonnegative rationals. Root systems are multiplicative characters of this additive monoid, transported by the algebra map and iterated multiplication by the untilted character.
- 351–382. Iteration respects composition by the power law. Evaluation at one is unchanged by twisting since ε untilts to one. Pull back this evaluation along the chosen point to impose the root condition.
- 383–414. Quantifies the line property over units. Introduces periodic sequences using eventual periods n!, which allow finitely many periodicity requirements to hold simultaneously.
- 415–447. Intersect eventual conditions for closure under addition and multiplication. Successor induces shift over O♭. Any positive period works since it divides every sufficiently large factorial.
- 448–479. Partial sums of an n!-periodic sequence have period p·n! because a block sum added p times vanishes. Evaluation at zero and partial summation split the difference sequence by telescoping.
- 480–509. The splitting survives tensoring with arbitrary M. For a ring map to a domain, failure of simultaneous evaluation on finitely many sequences gives a zero product with every factor mapping nontrivially.
- 510–540. At q = 1/n!, two chosen characters give roots of the same nonzero value. Primitivity supplies an exponent unique modulo n! by cancellation, fixing evaluation of each sequence with that period.
- 541–572. Every rational argument is a multiple of 1/m! eventually. Hence evaluation at the chosen exponents stabilizes, defining a ring map. Joint evaluation on y and one prescribed sequence pins down any competitor.
- 573–604. Coordinatewise Frobenius equivalence preserves periodicity in both directions. A nonzero O_C element divides a power of p, so cannot die in a cell. Recover a base map from the action on constants.
- 605–636. Fullness and faithfulness of tilt identify the base map uniquely. To pass an untilt identity through a homomorphism, evaluate both sequences at one common index separately for each target cell.
- 637–669. Untilting that equality yields the claimed product relation. Apply the single-domain extension lemma on each cell, using injectivity from O_C to retain primitive orders and the unit hypothesis for nonvanishing.
- 670–700. Assemble cell maps through the product equivalence of tilts. Their behavior on constants supplies O♭-linearity and the correct base arrow. Cellwise uniqueness forces equality of any alternative map.
- 701–732. Choose a section of untilt and a compatible rational root system of the unit by absolute integral closure. The twisting character raised to each argument’s denominator is one.
- 733–765. Applying the fixed section to each twisted value preserves denominator periodicity. Sets up flat base change and the line criterion through the perfect periodic sequence ring.
- 766–798. No multiplicativity is assumed for the section. Pass termwise untilt relations through ϕ to get a character, its value at additive one, and multiplication by the twist under shift.
- 799–837. Unique extension gives objectwise bijections with root fibres, natural by compatibility of tilt and untilt. Representability gives flat base change. Acyclicity, constants, shift compatibility and split exactness prove the line claim.

## Lib/PadicComparison/Crystalline/DividedPowerEnvelope.lean | 1–584

- 1–32. Describes lifting modulo the factorial divisibility ideal, the envelope inside rational extension before completion, and the difference operator argument for one divided power variable after inverting q.
- 33–64. Records the fixed-point containment required for KoszulExact. Since p divides p! and hence the pth power of every element of the ideal, Frobenius descends from the divided power quotient to reduction modulo p.
- 65–95. The prime-to-p part of n! is invertible by Bézout and the Jacobson condition. The valuation bound gives n! ∣ pⁿ. Taking pth powers puts the whole ideal in the Jacobson radical, so units lift.
- 96–126. Factor reduction through S/p. Perfection compares S and S/p for monoid maps, and composing frobModPd with a pth root on the source inverts further reduction. Formulates the Witt lift.
- 127–157. Treat the zero ring separately. Undo the Frobenius in the induced tilt map before applying Witt vectors and θ. Constant coordinates give existence and separatedness plus Teichmüller agreement yield uniqueness.
- 158–186. Extend an algebra map linearly through κ using completeness. Multiplicativity on two image elements extends one variable at a time by linear uniqueness and commutativity. The unit is already in the image.
- 187–218. For nonzero n cancel n through n! dividing pⁿ and regularity of p. The pre-envelope adjoins rational divided powers, where invertibility of p rules out p-torsion.
- 219–249. Complete to obtain a crystalline test. In the rational extension of B, balance each factorial across the tensor to put generator images inside B. Torsion-freeness identifies that image, and completeness gives the extension.
- 250–279. Agreement on T determines agreement on the pre-envelope after clearing a nonzero integer denominator, then on completion by uniqueness. Each adjoining generator witnesses the required divisibility in the envelope.
- 280–312. For z = t−v, use a B-linear substitution on the prescribed basis. Expanding (t−X)ⁿ by polynomial evaluation shows substitution twice recovers every basis vector.
- 313–341. Transfer to the z-power basis. Divided powers multiply with a binomial factor. Apply a coordinate map after rational extension and multiply by its factorial to detect independence using B’s torsion-freeness.
- 342–372. Reduce spanning to products of generators multiplied by translated basis vectors. Absorb each extra divided power into the index and integer coefficient by induction. States a first-order expansion for increments p³z.
- 373–403. Build P from (x+pX)ⁿ⁺¹ divided by (n+1)!. Factorial cancellation computes P(0), P′(0) and P(p²z). The quadratic remainder contributes a multiple of p⁴z².
- 404–434. Derived completeness makes 1−pW injective via the difference of iterate sequences and surjective by approximation modulo p. Starts the abstract criterion using a split inclusion and a bijective V.
- 435–465. For a fixed Vx the relation forces S(Gx) fixed, hence Gx zero by injectivity of (γ−1)S. Its surjectivity supplies difference preimages. Restrict scalars to A before extending to K.
- 466–494. The map v(1−pW) is already bijective, so tensoring preserves it. Invert q over K, also take W=0, and transport both operator identities to apply the criterion.
- 495–525. Assume p³ divides q and pη divides q for each nonzero index. The change of t−v is −qv, so Taylor gives the error terms w. Completion bijectivity extends prescribed basis values.
- 526–555. Extract κ at (0,0). The shift negates the next divided power at a=0 and multiplies by p·c(a)·v elsewhere. Define W,G and verify the splitting before comparing endomorphisms on basis vectors.
- 556–584. Complete the four cases for (γ−1)S. For the second identity cancel n! to use vyₙ = tyₙ−(n+1)yₙ₊₁, with the n=0 constant supplied by κ. Apply the base-change criterion.
