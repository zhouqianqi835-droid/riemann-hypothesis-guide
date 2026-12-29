## Lib/Shimura/AbelianScheme/Basic.lean | 1–511

- 1–32. The roadmap replaces connected fibres by divisibility and distinguishes finite kernels from the assertion about fibrewise constant functions.
- 33–64. AddObj combines commutativity and inverses. ModuleObj puts modules on every point group with precomposition linear.
- 65–96. Abelian schemes require scheme surjectivity for each nonzero natural multiplier. Base change includes point linearity and isogenies require finite flat surjections.
- 97–126. Scalar compatibility on the identity propagates by composition. Universal additivity at the projections forces preservation of zero by cancellation.
- 127–154. Integer modules and scaled additive maps follow pointwise. The pullback uses braided compatibility and transports modules across an additive adjunction.
- 155–188. Forgetting preserves isomorphisms, properness descends through a separated target and relative smoothness pulls back. Negative translation gives the inverse.
- 189–219. Pic evaluation pulls along points. The mixed difference restores the zero term and the parallelogram identity keeps twice that correction. Forgetting extracts a commuting square.
- 220–249. The linear point map is inverted by lifting through the cartesian square. Agreement on both projections proves uniqueness.
- 250–277. Pulling a section inverts pointEquiv on a constant point. Pic evaluation agrees definitionally and linearity at the identity gives the scalar square.
- 278–308. Casting handles natural multiples. Additivity plus constant section compatibility gives translation compatibility. The homomorphism setup admits two base maps linked by a natural transformation.
- 309–333. Lift the transformed universal point. Naturality computes all evaluations, hence target injectivity transfers universal additivity, scalar compatibility and section compatibility.
- 334–366. On affine opens factor the finitely presented structure ring map through the finite type intermediate ring to get relative finite presentation.
- 367–393. The affine pullback is identified with Spec of global sections. Any factor through zero has structural first leg by composing with the base map.
- 394–419. Finite kernel data include conditional flatness and factorization of killed points. Separatedness makes the zero section closed by postcomposition.
- 420–451. Pull the finite map back along zero for module finiteness and conditional flatness. Flip the square for closedness and lift each killed point using its structure map.
- 452–479. Constancy compares evaluations over arbitrary rings. The affine base extension theorem assumes an integral abelian scheme over a field.
- 480–511. Flat base change gives a pushout on global sections. The field of functions injects by zero evaluation, so the base map is onto. Its pushout is epi and cancels in comparing evaluations.

## Lib/Shimura/AbelianScheme/Pairings.lean | 1–389

- 1–38. The introduction distinguishes local quasi-finiteness, the square formula over local rings and fpqc descent of pairing equalities.
- 39–70. A nonzero embedding power still separates. Properness over a separated target passes to residue fibres, leaving affineness for finiteness.
- 71–104. The class vanishes on the field fibre. Express the sections in a frame. Equal affine coordinates give matching transitions via the diagonal identity and projective separation then gives monicity.
- 105–135. A proper mono is closed, hence the fibre affine. Subtract parallelogram identities for the pairing recurrence and use two-step induction for natural multiples.
- 136–165. Pullback distributes over multiples. The adjunction equivalence is additive for the pullback structure, so its transported inverse gives linearity of the counit.
- 166–190. Commutativity gives symmetry and additive composition transports pairings. Proper products and abelian base change use pullbacks, including a cartesian square of multipliers for surjectivity.
- 191–222. Over local rings all section evaluations vanish. The diagonal parallelogram gives four times the class and the pairing recurrence increments the square formula by 2m+1.
- 223–254. Descent will normalize by restriction at zero. Whiskering the first component of a product point composes that component with the cover.
- 255–281. Repackage equal-image maps over a common base, project to recover equal first images and identical second points, and reconstruct by product uniqueness.
- 282–315. Two frames pulled along first points differ by a global function. Paste pullbacks for fibrewise constancy and evaluate at zero to obtain a single ratio across all second points.
- 316–344. Pull the frame along zero, invert and multiply. The product cover remains fpqc, reducing descent to agreement on equal-image lifts.
- 345–366. Separate the two open conditions. A unit frame value forces the ratio to be a unit so its inverse cancels across the two evaluations.
- 367–389. The universal difference vanishes after the cover. Pull the descended zero-section equality along an arbitrary pair and use additivity of the second maps at zero.

## Lib/Shimura/AbelianScheme/TangentCoordinates.lean | 1–578

- 1–34. The roadmap relates coordinate differences, rank-one signature transfer and the ideal of vanishing of an invertible-order section.
- 35–68. Point functions evaluate sections on opens. For a local source choose an affine neighbourhood of the closed image to cover the point.
- 69–103. Square-zero surjections define infinitesimal points by reduction. Étale charts prescribe unique lifts of coordinates. The split extension projection is an instance.
- 104–132. Lie charts impose additive differences and matrix action after arbitrary scalar extension. Signature requires a common eigenvector with a unit entry and an outer product.
- 133–161. Kernel products give nilpotence. Surjectivity gives the power-range condition for a homeomorphism of spectra, so landing in opens lifts.
- 162–188. Standard smooth charts supply étale polynomial coordinates. Polynomial extensionality identifies base and coordinate constraints with an algebra map condition on affine representatives.
- 189–215. Formal smoothness lifts along the nilpotent kernel. A competing point stays affine by reduction and formal unramifiedness identifies its algebra map.
- 216–243. Select signature witnesses after each test map. Write the shifted matrix as q and compute its mapped entries and its action on each chosen eigenvector.
- 244–268. Cancel the unit coordinate to descend the trace identity. Column eigenrelations and minors descend too. A local unit diagonal entry yields a column and normalized row factorization.
- 269–294. Scalar multiplication respects infinitesimal reduction. A commuting square of ring maps transports it by precomposition after forgetting to schemes.
- 295–327. Lift reduced zero with prescribed kernel offsets added to the original values. Nilpotent thickening preserves chart membership so regularity transports differences.
- 328–358. Naturality at reduction places coordinates in the kernel. Unique lifting identifies an infinitesimal point with zero when all differences vanish.
- 359–395. Extract zero membership, the scalar formula and addition separately. The converse constructor packages each with its own quantifiers.
- 396–424. At the local closed image choose an étale chart. Lift two disjoint basis blocks in the split extension and extract second components after scaling their sum.
- 425–452. Pair the target coordinates against arbitrary coefficients. Products vanish in the kernel, giving a specialization of the universal extension. Coordinate uniqueness recovers both points.
- 453–476. Universal first components vanish. Specializing one point to zero extracts the matrix and splitting the form for scalar one establishes addition over further extensions.
- 477–506. In an integer Lie chart induction identifies multiples with coordinate scaling. Unit scaling reflects zero while a zero cast kills the coordinates.
- 507–534. Separate corollaries expose both implications for infinitesimal points factoring over a local base before the section argument.
- 535–557. The nonzero test ring detects vanishing of invertible-order torsion. Finite presentation makes the vanishing ideal finitely generated and quotient representatives prove the square-zero claim.
- 558–578. Apply infinitesimal cancellation modulo the ideal square to force I ≤ I². The test ring makes I proper, so local Nakayama kills I and the identity tests the section.

## Lib/Shimura/AbelianScheme/IsogenyFlatness.lean | 1–290

- 1–30. Artinian factorization tests the kernel on finite local algebras. The second theorem instead uses a local base and assumes surjectivity and local quasi-finiteness.
- 31–59. At a minimal prime of the closed fibre, reducedness lets the radical localization identity identify the extended base ideal with the local maximal ideal.
- 60–84. The generated maximal ideal is a range. Tensor its presentation surjectively and cancel base change. Tensor induction identifies the composite with the injection from base flatness.
- 85–114. For the finite kernel ring localizations remain finite over the Artinian base and Noetherian. Test vanishing locally, annihilate the defining ideal globally and use kernel factorization.
- 115–142. Fpqc descent through the graph uses subtraction and naturality. For sum maps factor through a shear inverted by negation, preserving multiplicative base-change stable properties.
- 143–173. Translation gives a second pullback structure with uniqueness by cancellation and lift by subtraction. Faithfully flat tensor descent supplies scheme flat descent.
- 174–205. Cover the target by a sum map, swapping factors for flatness. The translated pullback is flat by further base change from the test map, allowing fpqc descent.
- 206–238. Finite presentation and finiteness reduce local freeness to tensor injectivity. Flatness of the pulled ring over the original base follows from the flipped square. Proper quasi-finite maps are finite.
- 239–265. Choose an affine chart at the closed origin. Its fibre is nonempty by the section and reduced via geometric reducedness and the tensor quotient. Localize at a minimal prime.
- 266–290. Localization gives the flat test map. Obtain an affine pullback and apply the local criterion. Generalization from the closed point gives base surjectivity for translation descent.

## Lib/Shimura/ComplexTheta/AppellHumbertData.lean | 1–736

- 1–33. The overview distinguishes a lattice tag from a condition. The first variable need only be real linear, so the form need not be Hermitian.
- 34–67. Normalize the additive character by 2πi. FinComplexSpace bundles normed finite dimensionality with low priority projections and finite function spaces.
- 68–104. Define the mixed continuous form, full discrete spanning lattices, pullback and the theta submodule by differentiability and exponential automorphy.
- 105–137. Antisymmetrize the imaginary part over 2π for E. Appell–Humbert imposes symmetric real part, unit norm and a half-phase law in reversed order. Positivity is separate.
- 138–169. Twisted shifts undo the exponential. Dual membership asks for integral pairings. Full symmetry upgrades first-slot linearity to complex and shifts preserve differentiability.
- 170–193. Pullback, alternation and the shift evaluation unfold directly. An everywhere trivial linear character would otherwise take value −1 at a preimage of one half.
- 194–218. The exponential laws distribute shifts over products and powers. Two positive real diagonal terms give positivity at (u,iu), preserved by nonzero natural scaling.
- 219–250. The Poincaré series sums exponential terms divided by the multiplier. Membership projections need no Appell–Humbert condition. Multiplying the form scales the dual test point.
- 251–280. Real symmetry identifies the skew difference as 2πiE. Half this difference reconciles exponents in the composition of two shifts on arbitrary functions.
- 281–312. Add forms and multiply multipliers, negate and invert, or scale and power. A phase character from any form also preserves the semicharacter law.
- 313–344. Compare opposite shift orders for the full commutator phase. Compare opposite semicharacter products, cancelling nonzero factors, for integrality by exponential periodicity.
- 345–374. Integral pairings of multiples yield the 2nm power identity. Matching Riemann forms force symmetry of the difference by subtracting skew identities.
- 375–399. Symmetry makes the quadratic exponential holomorphic and equates cross terms, transporting theta functions when lattice multipliers agree. Lattice shifts act by scalars.
- 400–431. Undo the half-phase to change a representative by a lattice vector. Translating by any vector twists the multiplier by the full phase with lattice argument first.
- 432–459. Dual membership and alternation kill the extra phase, giving restricted endomorphisms. Product closure starts directly from the theta laws.
- 460–493. Product and power automorphy combine exponents without Appell–Humbert assumptions. The full-lattice section announces factor reconstruction, separation and zero-free rigidity.
- 494–525. Assume nonvanishing and constant quotient logarithmic derivatives. A sum translation quotient factors into a translated quotient times the other.
- 526–557. Derivative uniqueness and nonzero cancellation give additivity. Extend along a lattice basis, integrate by undoing the exponential, then compare norms for lattice symmetry.
- 558–584. Double span induction extends symmetry. Periodicity gives compactness of the quotient. Positivity detects any nonzero radical vector against its imaginary multiple.
- 585–606. Compactness of the unit sphere permits a uniform perturbation, extended by rescaling. Nondegeneracy identifies the dual lattice with a dual basis span.
- 607–639. Integral pairing gives periodic characters. The double dual identifies the common kernel with the lattice and a trivial character on the whole space forces zero by nondegeneracy.
- 640–672. The normalized norm is continuous and periodic since representative changes have modulus one. For nonpositive directions remove a holomorphic quadratic exponential on the line.
- 673–696. Real-coordinate expansion bounds the corrected norm by the compact normalized range. Liouville fixes the corrected function at its origin value.
- 697–715. Nonvanishing permits inversion with negated form and inverse multiplier. Choosing the original or reciprocal by sign establishes the line formula in every direction.
- 716–736. Comparing norms at iz gives a diagonal identity. Polarization at u+iv gives imaginary symmetry and E=0. Evaluation at lattice points forces trivial multiplier.

## Lib/Shimura/ComplexTheta/DimensionFormula.lean | 1–790

- 1–31. The positive full-lattice results combine dimension, irreducibility and base-point freedom for degrees at least two. Normalized shifts need an adjoint relation.
- 32–64. The proof strategy uses a torus kernel without choosing symplectic coordinates. Positivity of E is temporarily dropped for series convergence.
- 65–99. Pointwise analyticity gives operator continuity. Homogenize on the compact sphere of real scalar and vector pairs. Strictness uses scalar nonvanishing when the vector vanishes.
- 100–129. Choose a small positive scale. Exponential decay beats the summable lattice power of exponent −rank−1. Normalizing the reciprocal scale and lattice point gives a uniform majorant.
- 130–161. Unit multiplier norms give summability. Differentiating the count-measure integral under domination yields analyticity. The kernel statement assumes positive real diagonal.
- 162–189. Specialize to constant identity and parameters (Bx,y−x,y). Fourier averaging the diagonal picks out the zero term. Composition gives continuity and second-slot holomorphy.
- 190–219. Reindex translation by m, cancelling the semicharacter cross term via the skew identity. Nonzero mean gives a nonzero value. Real symmetry yields symmetry of the linear part.
- 220–249. Add the negative linear part without changing E. Its corrected real diagonal equals πE(x,ix), so transfer a nonzero kernel section back by an exponential. Equal lattice ranks give finite index.
- 250–279. Pair two tuples by summing products of conjugated shifted evaluations at zero with shifted values at b, corrected by a quadratic exponential. Joint continuity follows from the explicit shift.
- 280–308. The same unit scalar on both factors cancels under conjugation. Periodicity removes representative dependence in the mean and symmetry makes the correction holomorphic.
- 309–339. Descend joint continuity via the quotient product map and integrate an analytic family in b. For the sign swap expand both translated exponents.
- 340–376. Real symmetry reconciles real and imaginary components. Translating the mean gives conjugacy. Liouville applied to an exponential of a negative squared norm propagates vanishing at zero.
- 377–405. Pair the test tuple against each representative shift of an independent tuple. Integrable periodic functions give linearity of the integral. Prove injectivity through the kernel.
- 406–434. Replace a dual point by its representative a+l. Propagate zero pairing to b−a, then commute shifts to produce the Fourier character and a nonzero constant.
- 435–463. Cancel the constant and use Fourier uniqueness. At y and parameter x−y the vanishing integrand gives an independent relation killing all tuple entries. A singleton yields finite dimensionality.
- 464–491. Positive rank uses the nonzero section. Distinct quotient representatives have distinct eigencharacters because the common character kernel on V is the lattice.
- 492–516. Opposite shifts cancel, so conjugation has the prescribed eigenvalues. Evaluate at a translated nonzero point to exclude zero operators and use simultaneous eigenspace independence.
- 517–541. Independent operators bound the index by endomorphism dimension. The injection for a full basis of sections gives the reverse inequality by tuple ranks.
- 542–576. Equality in the dimension bound makes representative shifts span, hence all shifts span. Endomorphism dimension gives Frobenius and the combined statement includes positivity.
- 577–599. A functional normalized on the given nonzero section constructs a rank-one map to any target. The preimage subspace under evaluation contains all shifts, hence that map.
- 600–630. Commutation extends to the span and centrality gives a scalar. The positive square index clears every dual denominator. Base-point freedom uses the same positivity assumptions.
- 631–660. Entire functions have no zero divisors by local nonvanishing and analytic continuation. Plan degree m+1 by oppositely translating one power and one original factor.
- 661–688. The phases cancel under shifts a and −ma. Common vanishing would give a zero product of entire functions in a, both nonzero by surjectivity since m is positive.
- 689–718. Define the canonical half-phase at (bx,x) and divide twisted shifts by it. Integrality is relevant to the multiplier law while the composition calculation uses adjoint compatibility.
- 719–747. Exponentiating a sum of pullbacks factors over the product. Undoing the normalization rewrites fixedness along the lattice as theta automorphy.
- 748–770. The multiplier has unit modulus. Adjoint compatibility and alternation turn the cross terms into E(m,l) plus twice an integer, giving the semicharacter identity.
- 771–790. Reexpress E(by,x) through E(bx,y) and E(x,y). Combine inverse multipliers with the twisted half-phase to leave the full phase at (bx,y).

## Lib/Shimura/ThetaGroup.lean | 1–538

- 1–28. A section lift records an isomorphism after pullback. Translation kernels, rigidity and an exponent bound all depend on what happens to coordinates.
- 29–63. On a cocycle cover sections transform by transitions and H0 requires zero off chart. Frames of differences model bundle isomorphisms between systems.
- 64–95. Local pullback through a frame defines the existential lift, specialized to translations as linear endomorphisms. Coordinate sections are columns of transitions.
- 96–124. Equality on each chart suffices since off-chart values vanish. Scalar evaluation uses the base ring map. The frame immediately gives equality of Picard classes.
- 125–157. Semilinearity of ordinary pullback follows from the base square. A chosen frame glues pulled sections to new global sections with prescribed local values.
- 158–190. Check linearity locally and extract a frame from class equality. Proportional lifted coordinates determine the system by cancelling the frame unit, without assuming a unit proportionality scalar.
- 191–215. If local sections transform by the prescribed ratios and some coordinate is a unit, the selected component divides that unit. Its frame gives the desired coordinate lift.
- 216–245. Ordinary pullback uses the transition cocycle as identity frame and carries coordinates to pulled coordinates. Lifts compose contravariantly across base rings.
- 246–274. Multiply local frame values on an intermediate cover. Glue via the trivial bundle there and compare regular sections chartwise to verify the composite formula.
- 275–310. The frame ratio is a global function, hence determined by zero under fibre constancy. A quasi-compact schematically dominant pullback detects equality by cancelling local frame units.
- 311–337. Both rigidity and the exponent argument will use intertwining. Translation lifts multiply by composing maps and combining constant sections.
- 338–366. Identity pullback begins power induction. Over a local base the pairing with the identity simplifies to the translation difference of classes, exactly the obstruction to lifting.
- 367–394. Theta data specify signed coordinate permutations with character coefficients, swapped negation symmetry, a common subgroup coordinate, unit order and vanishing square sums outside the subgroup.
- 395–419. To recover a system from an intertwining lift it suffices to determine the zero coordinate. Acting on the subgroup equalities expresses shifted coordinates with inverse character factors.
- 420–441. Summing negative subgroup operators kills outside coordinates by square orthogonality. Spanning bounds the image by the zero line. The lifted zero coordinate scales by the subgroup order, a unit.
- 442–471. For rigidity choose lifts on both systems. Additivity and compatibility of η identify the underlying composites, so fibre constancy supplies scalar comparisons.
- 472–497. Verify the doubled-shift reflection relation on spanning coordinates. Both transferred expressions carry the same product of scalars. Evaluate at −s and cancel a character unit, using oddness for doubling surjectivity.
- 498–519. The exponent theorem assumes embedding and spanning. Choose unsigned lifts U and compare the order powers of Ψ and ΨU since the order annihilates each ηs.
- 520–538. Proportionality to a power of ΨU gives commutation with ΨU. Cancel the injective Ψ to intertwine. Embedding then detects identity translation, forcing the multiple to vanish.

## Lib/Shimura/Uniformisation/AdelicFrames.lean | 1–677

- 1–38. The CM type singles out a signature place. Adelic frames model rational lattices, torsion and period structures for the counting problem.
- 39–68. CMBase includes nontriviality of the place set. The intended frame action combines rational conjugation and finite similitudes.
- 69–105. Form torsion by quotienting vectors by integral entries. In the frame product criterion Gram multiplication and cancellation of the original unit reduce to a scalar form.
- 106–134. Dimension counts indices times places. Positive rational scalar frames form GU by division. GUPlus restricts inverse entries to integral adeles.
- 135–165. Quotient projection gives the torsion map and the base place defines the algebra embedding. Reflections subtract identity from a rank-one operator with contraction two. Positivity inserts J only at the base.
- 166–195. Conjugation moves the reflection line and covector inversely. Transporting the form by rational congruence equals acting on the frame on the left.
- 196–223. For a signed frame transform the form by inverse congruence and positive rational scaling. The conjugated reflection cancels the intermediate base matrix and positivity persists placewise.
- 224–253. Equality means integral difference. Representative induction clears common denominators for torsion. Quotient by the open subgroup makes every class preimage open.
- 254–282. Integral matrices preserve class zero by closure under finite sums of products. Real vectors are tuples indexed again by infinite places.
- 283–315. Infinite-level data retain actual marked representatives, the signed frame and reflection evidence. Apply the CM embedding placewise for rational matrix action.
- 316–346. Embed rational vectors additively and compute finite coordinates with the inverse frame. Pull a torsion subgroup back then map through the real equivalence to form its lattice.
- 347–374. Frame lattice specializes to zero class. The period map intertwines the place-dependent imaginary action. Right GUPlus multiplication preserves signature while integers scale marks.
- 375–407. Level isomorphism requires relative frame membership, rational conjugacy and agreement modulo the target lattice. The next section studies both rational embeddings.
- 408–435. At the identity frame the kernel consists of integral vectors. Finite adelic density survives inverse matrix action and meets every open class fibre.
- 436–466. The CM embedding is injective and respects scalar and matrix actions. Unpack lattice membership through a rational representative for transport.
- 467–496. Relative matrix integrality sends a class-zero representative to another. Place evaluation commutes with the matrix sum. Rational density complements the adelic discreteness argument.
- 497–526. Compact real bounds together with compact integral frame bounds leave finitely many rational vectors. Any discrete class lattice spans since each dense rational point has a nonzero multiple inside.
- 527–558. The period section introduces the dimension n−1 parameter space and fibre with a distinguished line and a block for each other place.
- 559–588. Split complex scalars into real and imaginary parts. Real dimension comparison alone determines complex rank. Reduce rational conjugacy to testing the matrix identity on vectors.
- 589–619. Apply the linear intertwiner to a constant-place vector and read the period equation at the base place. Placewise scalars commute with the imaginary action, defining a complex-linear ring action.
- 620–648. Seek a matrix for an integer-linear torsion map one column at a time. Choose representatives on coordinate axes, retaining scalar linearity only modulo integrals. Restrict to a compact coset.
- 649–677. Class conditions are closed and finitely met by scaling the representative at an inverse common denominator. Compactness gives all constraints. Assemble columns by transposition and expand in single coordinates.

## Lib/Shimura/Uniformisation/HolomorphicFamilies.lean | 1–978

- 1–32. The file develops sectionwise holomorphy, jets and uniformisation over valuation rings in ℂ. The signature comparison also allows a separate acting ring.
- 33–64. Regular functions are tested on points landing entirely in an open. Homogeneous coordinates encode both chart membership by units and transitions by ratios.
- 65–95. ValuativeArc packages the fraction field and its generic point, including ℂ and valuation subrings. Complex points are sections over ℂ.
- 96–131. Fraction-field injectivity gives schematic dominance over the reduced spectrum. Separatedness ensures uniqueness and the valuative square with identity base supplies existence for proper schemes.
- 132–159. Generic restriction specializes to underlying points over ℂ. Germ tests require nearby chart membership and a function property for each regular pullback.
- 160–188. Jets evaluate sections in a split extension via a linear functional on differentials. A constant directional jet defines first-order constancy, excluded in nonzero directions by immersion.
- 189–209. Uniformisation includes surjectivity, full lattice kernel, immersion everywhere and complex-linear factorization of additive maps holomorphic at zero.
- 210–243. Theta coordinates require a linear system, Appell–Humbert data, theta membership componentwise and homogeneous coordinates pointwise. Germ tests will connect projective data to jets.
- 244–276. GermClass requires continuity of finite tuples and closure under analytic composition up to local equality. Continuous germs qualify and regular pullback transports family germs.
- 277–306. Pick one chart and use transition values as coordinates of the same class. For the affine converse shrink a further regular function to a basic open and clear a denominator.
- 307–337. The nonzero denominator persists by continuity. Evaluate the cleared equation, divide and use analytic composition. For projective coordinates likewise choose a persistent nonzero index.
- 338–370. Chart sections are polynomials in coordinate ratios with base evaluation fixed. For finitely many jointly separating maps from a proper source, choose embeddings and local coordinates on each target.
- 371–402. Products of coordinates are analytic in their factors. Units and transitions verify Segre coordinates componentwise. The product-family case follows using the two projections.
- 403–434. Analytic germs satisfy the class axioms by tuple analyticity and composition. Jet projections recover neighbourhood membership and the square-zero evaluation formula.
- 435–462. Affine section values determine a jet uniquely. Pullback gives postcomposition, germ equality preserves derivatives and projecting to the first component recovers the original point.
- 463–496. Constant base families have constant jets by uniqueness. Analytic precomposition preserves holomorphy. For existence choose the image point and obtain differentiable local evaluations.
- 497–521. Derivative sum and product rules give ring maps into the split extension. Germ invariance makes them a cocone, giving a stalk map and its required jet by Spec.
- 522–550. Sectionwise derivative composition transports directional jets. Splitting dual numbers equates constancy with vanishing of every directional derivative.
- 551–578. Immersion survives projection from a fibre by jet uniqueness on both legs. For a constant multiplied jet place the original and constant jets over a common dual-number base.
- 579–608. Their difference reduces to zero and is killed by a unit n. Smooth infinitesimal cancellation gives equality. The signature equivalence assumes compatible linear lifts and matching dimension.
- 609–636. Choose jets at zero, transport them to the relative scheme and verify infinitesimal reduction. The nilpotent components of chart differences are precisely the coordinate derivative D₀.
- 637–660. Vanishing D₀ forces zero transported jet by étaleness, then zero direction by immersion. Equal dimensions give an equivalence. The chain rule identifies action on jets.
- 661–688. Projecting the scalar chart law to nilpotent parts conjugates the actions by D. Transport vectors and dual functionals for the signature equivalence. The next section relates indices and determinants.
- 689–717. Continuous linear lifts agreeing downstairs differ by a continuous lattice-valued function. Connectedness forces its value at zero everywhere. The index calculation assumes lattice preservation and injectivity.
- 718–740. Pull a lattice basis back through the invertible endomorphism. The inclusion matrix computes the index and represents the real operator, whose determinant is the complex norm square.
- 741–770. Torsion pulls back to the inverse image lattice under multiplication. Surjectivity computes its size by relative index. The scalar determinant gives m to twice the complex dimension.
- 771–803. The coordinate section treats line-bundle operations and quotient sections. On generic points addition upstairs becomes translation by the corresponding section.
- 804–838. The lattice kernel gives periodicity. Linear pullback respecting periods transports Appell–Humbert laws, theta functions by composition and homogeneous coordinates by the point identity.
- 839–874. Degree monomials combine transformation laws and chart unit tests. A translated pullback changes the multiplier by a phase, and a common nonzero exponential preserves homogeneous coordinates.
- 875–905. Tensor products multiply the coordinates and multipliers while adding forms. For a periodic quotient section choose charts where both relevant coordinates are nonzero.
- 906–933. The cocycle makes the section times the coordinate ratio independent of chart. Local regularity gives holomorphy and shift laws let the translated chart serve at the original point.
- 934–959. Divide automorphy factors and use section periodicity to obtain quotient theta type. For a frame, periodicity of the whole family supplies this section condition.
- 960–978. Any zero of the quotient theta function would kill a unit chart value. Full-lattice zero-free rigidity identifies both Riemann forms and lattice multipliers and gives the exponential formula.

## Lib/Shimura/Uniformisation/AppellHumbert.lean | 1–471

- 1–36. The existence theorem assumes a projective embedding with parallelogram law on a uniformised group. A frame supplies doubling data for an analytic trivialisation in charts.
- 37–67. Solve the additive doubling equation on power series by dividing each degree by 2ⁿ−4. The quadratic obstruction is retained separately. Inverse integer bounds preserve radius.
- 68–96. Intersect convergence neighbourhoods for z and 2z. All degrees except two cancel on summing. Halving outside a positive ball strictly lowers the floor of the scaled norm.
- 97–125. Well-founded induction propagates properties by doubling. A fixed-point recursion extends the local multiplicative equation by halving, checking both cases for the doubled point.
- 126–158. Take the logarithm of the adjusted factor near its normalized value one. Solve with quadratic correction and extend exp(g) divided by the chart factor using the doubling recursion.
- 159–180. Locally the adjusted product divides by an analytic chart ratio. For the induction step multiply fourth powers by the analytic correction and compose with halving.
- 181–208. Define the second-variable logarithmic derivative. The doubled quotient for fixed x is periodic, entire and nonvanishing, hence constant as a theta function of trivial type.
- 209–238. Differentiating both expressions and cancelling twice the nonzero value gives doubling of the logarithmic derivative. Differentiability at zero makes it linear. Set up the translation quotient equation.
- 239–265. For z=2x solve for g(x+y) and differentiate at y=x. Only the derivative at zero of g is needed. Linearity leaves the constant correction −T(l,0).
- 266–293. Compare automorphy and doubling at 0,l,2l to eliminate the quadratic term. The normalized multiplier has fourth power one, hence unit norm.
- 294–320. Symmetric real part identifies the half skew term for the semicharacter law. Nonpositive directions give proportional coordinates along a line, contradicted by separation and uniqueness of lifts.
- 321–349. Abstract the chart changes and frame values over an additive image killing the lattice. Restrict the two-variable analyticity condition to the diagonal for the corrected doubling solution.
- 350–373. Compare σ and the frame through W. Insert local chart factors to prove analyticity. The quadratic parallelogram cancellation makes the doubled quotient periodic, giving linear logarithmic derivative.
- 374–401. The lattice shift quotient cancels chart factors near zero. Its relation with W makes its logarithmic derivative constant. Reconstruct the form and use normalized doubling on the lattice for the data.
- 402–432. Reduce to theta coordinates by the positivity lemma. Apply the parallelogram law to both projections for a frame, then choose chart indices at every complex point.
- 433–459. Near a point the fixed chart gives nonzero changes and analytic coordinate ratios. Holomorphy of the product family and the frame cocycle identify the normalized frame expression in fixed charts.
- 460–471. Apply the abstract construction, scale homogeneous coordinates by σ, and use local analytic products and lattice periodicity for differentiability and automorphy.

## Lib/Shimura/Uniformisation/LieExponential.lean | 1–790

- 1–43. The exponential construction takes ultrafilter limits of rescaled chart inverses. Smooth charts and projective compactness will connect this group construction to complex points.
- 44–72. Restrict analytic chart addition to each coordinate axis. The local right inverse gives the identity derivative there, determining the strict derivative on the product.
- 73–99. Apply strict differentiability between (φx,b) and (φx,0). The local inverse and neighbourhood conditions bound one addition error while retaining chart membership.
- 100–128. Same-ray norm additivity keeps intermediate multiples small. Summing errors by induction yields relative control. Isolation at zero gives discreteness of a kernel.
- 129–154. If a real form killed the kernel but missed v, compact recurrence and openness would produce a small lift of a positive multiple, contradicting its value. Define limits along the hyperfilter.
- 155–181. Two converging rescaled sequences shrink before scaling. Apply the derivative limit of chart addition to their pair and invert inside the chart to add exponential limits.
- 182–212. Near zero the finite multiple bound holds eventually on the representing sequence. Closedness retains the limit and chart continuity passes the norm inequality to it.
- 213–239. Identity derivative gives continuity at zero. For nearby points express the translated chart composite by analytic addition, gaining differentiability nearby and hence analyticity at zero.
- 240–265. For an additive map differentiable in coordinates, chart difference quotients converge to the derivative. Inverting locally and rescaling gives the exact original value eventually.
- 266–294. The target includes lattice kernel, finite-index image and universal factorization. Shrink to a closed neighbourhood of continuity and inversion, containing sums of sufficiently small lifts.
- 295–323. Compactness gives exponential limits using v/n. Adding a chosen limit at −v reduces uniqueness to zero via the estimate, so the graph defines an additive function.
- 324–350. Relative estimates give identity derivative and analyticity. Inverse function arguments give neighbourhood coverage and isolation. Compactness yields finite index, and the derivative realizes universal lifts.
- 351–378. Define the classical topology by regular evaluations constrained to opens. Continuity should capture the corresponding continuous germs.
- 379–410. Unfold induced neighbourhoods. The whole complex target tests persistent membership, arbitrary opens test values. For analytic zero sets require a surjective derivative and dimension difference.
- 411–443. Split the derivative via a right inverse, identify kernel dimension and center the second coordinate. Locally invert the augmented map and restrict the first output to zero.
- 444–477. Polynomial evaluation in generators agrees with point evaluation since constants pull through the structure map. The relation derivative will use the unit Jacobian minor.
- 478–506. Evaluate the invertible differential matrix and use its vector surjectivity on selected coordinate directions. Partial derivatives identify these with derivatives of the relations.
- 507–532. Polynomial evaluation killing the relations descends through the affine presentation. Constants verify the base and variables verify the required point coordinates.
- 533–564. The smooth chart must also detect first-order constancy in analytic coordinates. Choose a standard smooth presentation at the given point and evaluate its polynomials over ℂ.
- 565–590. The relations vanish on the coordinate image. Apply the zero-set chart and choose points above every zero. The topology makes local section evaluations continuous.
- 591–617. Affine section separation proves one inverse and the chosen coordinates the other. Polynomial representatives give holomorphy of the inverse. The chain rule transports vanishing directional derivatives.
- 618–650. Realize the embedding as a closed immersion. Unit vectors provide continuous projective points through homogeneous coordinates. The complement of the image cuts out an open condition on the sphere.
- 651–682. Lift the remaining compact subset through the closed immersion. Homogeneous coordinates ensure continuity. Normalizing any point's coordinates gives a preimage by projective separation and monicity.
- 683–717. Group operations are continuous through germ lifting and morphisms. Compose the analytic chart exponential with the inverse family and transfer holomorphy by local equality.
- 718–745. At zero gather the smooth chart, topological group and compactness instances. Pair inverse-chart families and apply addition to prove analyticity in the chart.
- 746–771. Apply the Lie exponential theorem. Translate the local holomorphic family. For surjectivity lift through multiplication by the finite index, which sends every point into the image.
- 772–790. Translate arbitrary points back to zero for immersion. The chart derivative is identity so a constant jet forces zero direction. Holomorphy at zero supplies the continuity and differentiability for universal factorization.

## Lib/Shimura/GoodReduction/TorsionSizes.lean | 1–480

- 1–34. Measure normalized theta values by a valuation at torsion points. The overview connects periodicity and boundedness to comparisons for products of shifts.
- 35–68. Torsion points are vectors with some nonzero multiple in the lattice. Ample type adds positivity and finite multiplier order. The norm takes the supremum after shifting to zero.
- 69–98. Sizes vary the ample multiplier within a degree. Good reduction assumes multiplicative norms, a valuation-one annihilator for dual classes and a valuation-one level above one.
- 99–124. Shift bounds compare every squared evaluation to a constant times a shifted product supremum. Shift products and powers pass to valuations and roots of unity have value one.
- 125–155. Clear both torsion denominators for the half-phase. Composition therefore translates sizes without correction. A lattice difference acts by the finite-order multiplier, giving periodicity.
- 156–181. A shifted product has summed positive degree. The two multiplier orders times a torsion denominator kill the new multiplier. Product and translation formulas recover the size.
- 182–206. At fixed denominator the possible classes lie in a finitely generated torsion group. Periodic values thus have finite range. Lattice basis fractional parts give compact coset representatives.
- 207–238. Near a nonzero value, compact representatives displaced by small operators avoid zeros uniformly. A left inverse puts one displacement in the vanishing set. Reciprocal multiples give torsion density.
- 239–268. The infimum D of admissible constants is admissible. Apply the doubling hypothesis to squared sizes to admit √(DC), implying D ≤ C without dividing by D.
- 269–299. For boundedness compare g^(4n) with g(2·)^n. Finite multiplier order trivializes both transformation multipliers and scaling matches the quadratic factors. Treat zero separately.
- 300–330. Irreducibility expands the high power in finitely many shifts. Choose a common torsion subgroup containing those shifts and the tested point. Ultrametricity bounds terms using its finite size supremum M.
- 331–360. The power inequality bounds M by one or a coefficient bound independent of the point. To compare products form the sequence of suprema along the torsion difference.
- 361–388. Periodicity returns the sequence to its start. Regroup the four factors in the unit shift bound for log convexity, ruling out any initial strict increase. Ample types survive positive multiples.
- 389–418. Nonzero theta functions have positive norm by torsion density. For downward transfer choose a nonzero auxiliary function in the positive difference degree with quotient multiplier.
- 419–443. Solve the pairing equation by nondegeneracy. Clearing first into the dual then the lattice proves torsion of the solution. Complementary shifts cancel the multiplier twists.
- 444–465. Evaluate at s−u, apply the original bound and dominate the auxiliary factors by their supremum. Take the supremum in s and cancel the positive squared norm.
- 466–480. Openness preserves positivity after subtracting A/m for large m. Rescaling gives positivity of mB−A.

## Lib/Shimura/GoodReduction/GaussSums.lean | 1–478

- 1–41. Hermitian data link canonical shifts to determinant-sized kernels. Unfolding the kernel mean leaves a Gauss sum and a Gaussian integral for fourth-power reality.
- 42–72. The form is positive Hermitian with lattice-integral E. Multiplications preserve the lattice and carry star to adjoint. β plus its conjugate is one.
- 73–101. Commutativity passes to the action. Nonzero elements of the integer-finite domain divide a nonzero integer, so their operators are injective and hence invertible.
- 102–135. Specialize canonical multipliers and normalized shifts. Divide the lattice by taking an operator preimage and quotient by the old lattice. Only the zero class has lattice representative.
- 136–170. Moving β across E gives the adjoint identity for canonical data. Integral dual evaluation after moving a across kills phases, so lattice shifts compose exactly.
- 171–201. Changing representatives adds a lattice shift fixed by hypothesis. Adjointness rewrites the multiplier directly using B. Positive integer rescaling preserves the action conditions.
- 202–229. The inverse-image lattice index equals the determinant norm square, nonzero by injectivity, giving finite kernels. Set up character-weighted translates of an invariant function.
- 230–258. Reindex by adding the translating class. Representative independence and exact composition identify the translates, leaving the character eigenvalue. The mean uses total mass one.
- 259–286. For the quadratic class function compare lifts Nx and zero where N is the kernel order. Its N² power is one and conjugation equals powering by N²−1.
- 287–313. A four-square representation gives a quaternion matrix with negative transpose right inverse modulo N. Mixed terms cancel on lifts, so permuting quadruples proves fourth-power reality. Integral skew differences preserve exponentials.
- 314–343. Shift the Poincaré index and simplify the semicharacter for the first-slot law. The second-slot theta law cancels it along adjoint arguments, yielding continuity and periodicity.
- 344–369. The quadratic factor for κ=c−c* is class invariant because the exponent difference is a skew difference on lattice vectors. Introduce the Gaussian factor at shifted representatives.
- 370–393. Reindex by the product of lattice and kernel via representatives then multiplication by κ. Sum the finite fibres and expand each exponent, using class invariance before simplification.
- 394–425. Choose basis-normalized Lebesgue measure and finite quotient measure by cocompactness. Matrix adjoints and quadratic evaluations encode the Hermitian form with multiplication.
- 426–452. Matrix composition factors the determinant. The Hermitian sum is positive by injectivity of κ. Its skew factor has real fourth determinant power. Evaluate the Gaussian integral and infer integrability from nonvanishing.
- 453–478. Unfold the periodic mean by the summable expansion and integrability. Translation invariance factors out the Gaussian integral. Cancel the conjugate determinant, retaining the real covolume and two real fourth powers.

## Lib/Shimura/ThetaNormality/NormalGeneration.lean | 1–713

- 1–30. The overview relates orthogonality, proportional stable modules, integral normal generation at level powers and dimension preservation after reduction.
- 31–62. Schur orthogonality uses the square-index dimension on a positive full lattice. A scalar identity cancels paired weights after dividing evaluations by q.
- 63–93. Assume translations permute the finite indexed representatives modulo the lattice. Build Q as a sum of rank-one operators and seek commutation to invoke Schur.
- 94–127. Congruence gives the same shift scalar on f and the inversely shifted input. Reindex for commutation. Evaluating the scalar operator and tracing its rank-one terms proves orthogonality.
- 128–154. The quotient order divides a power of a unit annihilator. Orbit proportionality compares finite families each containing a nonzero member, with opposite shift weights multiplying to units.
- 155–186. Choose a nonzero evaluation. Insert opposite weights and inverse integral units into the orthogonality expansion over quotient representatives, with translation giving the permutation.
- 187–215. A maximal valuation among shifted evaluations cannot vanish by expansion. All other values divide by it integrally. Stability and unit quotient order then yield scaled module membership.
- 216–247. Use the ratio of maxima in one direction and its cancellation in the other. The ball section works with finite-order ample data, multiplicative norms and unit levels.
- 248–277. Degree-m homogeneous evaluation gives the mth span power. Primitive coordinates divide by one scalar with a unit entry. Supremum identities give norm scaling and powers.
- 278–310. Testing against l/r gives the dual inclusion. Dual vectors are torsion, so shifts permute norm evaluations. Define balls by intersecting pointwise valuation submodules with theta space.
- 311–346. Boundedness identifies pointwise membership with the norm inequality, invariant under dual shifts. Good reduction at level powers follows by multiplying the dual annihilator by the level power.
- 347–378. For two lattices handle g=0 directly. The larger lattice has smaller dual, so inherits the valuation-unit annihilator used for proportionality.
- 379–411. Singleton proportionality in both norm balls gives norm equality after scaling. The module of functions with every shift in M is stable since phases have valuation one. Evaluate at shift zero.
- 412–441. A radius-zero ball contains only zero. Otherwise norm comparison makes the scaling integral. The power theorem adds a larger period lattice containing L/r.
- 442–470. Expand the ball definition for the forward inclusion and induct on the positive exponent, multiplying pointwise bounds. Prepare the converse with the powered data on both lattices.
- 471–498. Reduce to shifts of f^r. Replace a shift by b with the product of r−1 copies and one shift by rb, matching the larger-lattice multiplier. Its larger-lattice dual shifts are products in the power.
- 499–526. Multiplicativity and shift invariance equate norms, so the larger-lattice membership criterion supplies the missing shifts. State iteration for powers of r.
- 527–554. Induct by applying the power theorem to the already powered form and section. With equal lattices, shift stability expresses any theta function by an exact norm scaling from the ball.
- 555–587. Reduction assumes finite source, surjective coefficient map and kernel exactly below the radius. The torsion-free range is flat over the valuation ring, hence free by local finiteness.
- 588–617. Scaling gives full complex span. Reduction factors through the quotient by the ball map kernel. A killed element is a multiple of a ball element by a scalar of valuation below one.
- 618–647. Its basis coefficients vanish modulo the maximal ideal. Lift arbitrary field coefficients to prove independence. Flat extension gives the complex rank. Primitive evaluations will detect strict norm loss.
- 648–675. Strict norm loss yields a small scalar times integral evaluations. Conversely choose a test point in the lattice and form the submodule of strict smallness at that point.
- 676–713. For each shift pick a congruent test point. Cross multiplication against its primitive unit coordinate transfers strict smallness via integrality. Ball generation would then force a unit coordinate to be small.

## Lib/Shimura/ThetaModuli/FlatClosure.lean | 1–948

- 1–31. The chart criterion requires ranks at every selected degree but point tests only through a bound. Dense finite projective data and specializations will give flat reduced closure and selected reduced fibres.
- 32–63. Monomial ideals are upward closed exponent sets. The algebra strategy lifts leading monomials by determinants, spans by division and uses rank to establish independence.
- 64–94. Fixed degree exponent sets are finite. Cut degree propagates upper counts for standard monomials. Theta ranks take integer square roots of preimage cardinalities.
- 95–123. Induct upward on monomial ideals. At a failed count any acceptable extension must add one of finitely many omitted monomials. Take a common eventual bound for those larger ideals.
- 124–150. IsCutOut fixes the chart coordinate at one and separates global rank conditions from bounded vanishing tests. Restricted degree support gives homogeneous forms, finite in finitely many variables.
- 151–180. Choose a homogeneous witness for each designated leading exponent in degree d. Their coefficient matrix reduces to lower triangular with nonzero diagonal.
- 181–213. Locality lifts determinant invertibility. Solve over any target ring and subtract the mapped forms, eliminating all designated coefficients modulo the ideal. A rank bound makes supported forms independent.
- 214–242. Choose independent monomial classes by extracting a basis of their finite span. In the tested degrees relate dependence to determinants of evaluations at arbitrary point lists.
- 243–273. Homogeneous combinations give equivalent quotient and evaluation relations. Define the cofactor form by first-row expansion with the other rows evaluated at selected points.
- 274–303. One more monomial than the rank forces dependence. Evaluating the cofactor form adds a first evaluation row, so its determinant vanishes. Define leading exponents from supported reductions.
- 304–330. Multiplication by monomials preserves nonzero leading support and shifts degree. The standard count lemma assumes reduction into the field ideal and all appropriate cofactor forms in T.
- 331–359. By division and prescribed rank choose independent standard monomials with a nonzero evaluation minor. Adjoin a hypothetical extra standard monomial to make a supported cofactor witness.
- 360–396. The extra coefficient survives reduction so its leading exponent would also be standard, impossible. For flatness lift finite relations to one support set, where independence gives an actual polynomial relation, then descend triviality.
- 397–425. Under jointly faithful coefficient tests define T₀ by also imposing the special ideal. This allows division without presupposing T reduces into that ideal.
- 426–453. Standard images compute the specified ranks in all fields. Common cofactors and the cut bound control their number. Homogenize via Xc=1 up to r^j, then divide.
- 454–485. Joint injectivity gives independence over A. Remainders first force T into T₀, then the special ideal into the mapped T. Supported representatives and independence prove flatness.
- 486–514. At a field point require the normalized vanishing ideal on each projective chart to satisfy IsCutOut for every compatible choice of point charts.
- 515–544. Transition regularity transports the tests along a field specialization. The flat closure package starts with a projective embedding and flat structure morphism.
- 545–573. The package also requires coordinates, separating fibre and total families, and specializations to reduced fibres. Chart presentations give affine surjective polynomial evaluations compatible with base and points.
- 574–601. Flat quotient rings imply flatness via quotient isomorphisms and an affine source cover. Radical kernels likewise give reducedness through the same cover.
- 602–638. A point outside the closure admits a basic affine neighbourhood avoiding the family. Its polynomial vanishes on all normalized coordinates, forcing the section zero and the neighbourhood empty.
- 639–669. Killing the chart kernel factors a ring map through its section ring, producing the required point by Spec. Conversely lift the point into the pullback and evaluate.
- 670–699. On reduced schemes with dense points and finitely many base images, characterize the stalk chart kernel by all evaluations through compatible maps from the base stalk.
- 700–735. Separating lifts detect the zero section at the affine chart map. The nonzero coordinate identifies chart membership and ratios turn evaluations into polynomial tests in both directions.
- 736–764. Generalizations of the base point lift to the stalk pullback. Bijectivity on stalks transfers flatness of the composite. Prepare projective points from nonzero vectors.
- 765–795. Pull the hyperplane bundle to the reduced closure and retain separating points. The local theorem assumes compatible chart presentations after base change and cut-out data over a finite dense base family.
- 796–824. At the field image choose charts over the stalk. Index complex tests by compatible stalk lifts. Density detects coefficients and the stalk kernel criterion verifies the intersection for algebraic flatness.
- 825–854. Pass chart flatness to the scheme. Compare the two fibre ideals by testing all containing ideals using the ring-map criterion. A normalized evaluation killing the kernel yields a point rescaled to the prescribed coordinates.
- 855–885. Require specialization to cut-out geometric points in addition to the complex conditions. Form the reduced closure over the chosen finite dense family and get chart presentations after each affine base change.
- 886–916. Apply the local result at every cut-out point. Intersections of evaluation kernels are radical. Every prescribed nonzero coordinate vector thus gives a point and specialization gives flatness on all stalks.
- 917–948. Fibre density follows from the chart ideals and pulled coordinates. Preserve the specialization witnesses for reduced fibres. The new points include the old dense family by projective separation.

## Lib/Shimura/ThetaModuli/PELThetaTori.lean | 1–1144

- 1–31. A polarised period map relates the adelic pairing to the analytic one. The roadmap uses a Lagrangian generator and normalized translates for theta coordinates and generation.
- 32–60. The notation distinguishes finite adelic torsion classes and the CM embedding at infinity. Twisted translation divides by the canonical multiplier for normalization.
- 61–88. xiForm pairs finite adelic vectors with the conjugate of the second. Padding requires spanning integers with prescribed total norm after including the chosen element and three.
- 89–120. PEL data include β, level, rank, padding and exponent bound. The cut degree controls theta ranks and the level annihilates power preimages of T through that bound.
- 121–147. Odd-order T annihilates integral vectors. The Lagrangian is its own annihilator and contains r-torsion. Require two paddings, nonzero rank, positive imaginary ξ and the specified β embeddings.
- 148–177. The level kernel contains T by exponent zero. Odd cardinal gives finiteness. Good ideals exclude r and the group order and require a second finite place over the chosen prime.
- 178–204. The good ideal test imposes coprimality with the conjugate and a level condition. Class laws include the parallelogram, β adjointness and recovery up to the zero value.
- 205–234. Extract each law by projection, repeating y in the final specialization. The real polarization form will sum twice real parts over places.
- 235–264. Expand matrix products for real bilinearity. PeriodMap packages the polarizing rational matrix and the underlying real equivalence.
- 265–299. The remaining fields enforce the frame, complex structure, real symmetry, trace identity and positivity. Density of integers extends triviality of the additive character to integral multiples, then invert the unit.
- 300–336. The rational form is the field trace by CM embeddings. Substitute the inverse Gram expression in its finite character and move the inverse matrix onto each vector.
- 337–369. Rescale β by the odd order minus the integer half-order correction. The self-annihilator pairs trivially with class zero, hence lies in T.
- 370–396. Define r-torsion by preimage of zero. Normalize the rational lift by subtracting the chosen zero representative. Transport integer action via period multiplication.
- 397–428. ThetaTorus adds reflection, adjointness for the form and a diagonal model with conjugate action on the distinguished complement. Period lattice specializes the subgroup construction to zero.
- 429–456. The multiplier uses rescaled β. Apply the period equivalence to rational vectors and chosen representatives. Injectivity detects membership and inclusion of subgroups gives monotonicity.
- 457–480. For the rational part of a dual lattice extend adelic annihilation by density, using openness of the class condition and closedness of character equality. The frame unit drops from the kernel test.
- 481–502. Integral rational tests give trivial phases and hence the annihilator condition. Conversely lift tested lattice elements to rational vectors and recover integers from the trivial character.
- 503–533. Integer multiplication preserves class zero. For a nonzero natural multiple divide a rational representative and cancel the real scalar to express lattice membership as a subgroup preimage.
- 534–556. Injective rational embedding and surjective class map preserve relative index. The order of T therefore multiplies the lattice above T into the period lattice.
- 557–583. Rescaled β preserves every lattice above a subgroup of T by first clearing into periods. Odd cardinal and the conjugation rule give the same trace-one identity for the rescaled integer.
- 584–613. Transport to real vectors to check adjointness placewise. The Lagrangian annihilator property gives integral pairings after rescaling, so the canonical multiplier works for every sublattice there.
- 614–639. Dual vectors pair integrally with periods, hence a common multiple lies in the period lattice. Rationality removes the intersection in the annihilator formula. The Lagrangian lattice inherits discreteness from the dual.
- 640–666. Equal torsion classes correspond exactly to differences in the period lattice. For rescaled β the full-order term pairs integrally and changing a representative affects only an integer.
- 667–692. Extract the two integral pairings, use alternation and subtract to obtain the explicit correction −m₁+k m₂. The Fourier character removes it.
- 693–718. Class independence lets the sum of rational lifts represent the sum when proving character additivity. Alternation gives the swapped negation law.
- 719–739. To detect Lagrangian membership via squares of characters reduce to integrality on its lattice. The group order 2τ+1 already makes the pairing integral.
- 740–762. Change representatives in the square hypothesis to obtain integrality after multiplication by 2τ. Subtraction and alternation yield the required integer.
- 763–790. Self-duality forces squared dimension one. Choose the nonzero spanning vector as a function and extract its larger-lattice membership.
- 791–819. Descend the nonzero and spanning statements from subtypes. Restrict the generator to periods and shift by a dual point to put the normalized coordinate in the period theta space.
- 820–845. On the larger lattice the multiplier gains a Riemann phase. Shift back to see nonvanishing as a function. For Lagrangian classes both translates fix the generator.
- 846–876. To vary a representative take the difference from the selected lift. It is a period even after rescaled β, so duality and alternation trivialize the cocycle.
- 877–906. Apply period invariance and the composition law to recover the new representative. The theta law for translating θ_t will use the phase attached to a representative of s.
- 907–929. Restore the canonical multiplier to undo normalization. Compose the shifts and represent s+t by the sum of rational lifts to identify the remaining translated generator.
- 930–952. Split integer units into ±1. Negating the generator argument preserves its functional equation by simultaneous sign reversal. The one-dimensional space gives a common scalar.
- 953–976. Compute the negative coordinate with the negative representative and use reflection at the translated point. The canonical multiplier is even. Seal coordinate and bicharacter definitions.
- 977–1003. The group order clears both arguments of a Riemann pairing into periods. Apply the root-of-unity valuation lemma to the multiplier and to the square defining the phase.
- 1004–1025. For trivial valuation, periods give a multiplier of order dividing two. Use the dual exponent and r≥3 to supply good reduction data apart from multiplicativity.
- 1026–1047. If a nonzero entire function lacks norm one then every torsion value vanishes, a contradiction. Handle zero factors separately and use the entire product nonvanishing lemma.
- 1048–1074. Translation by a dual lift carries θ₀ to a unit times θᵢ. Trivial good reduction supplies shift invariance of the norm for arbitrary v. State generation for powers of r under good reduction at v.
- 1075–1103. Dual translates of θ_c are in the integral span. Equal norms give the reverse ball inclusion. The larger lattice contains the r-division lattice, enabling generation at all powers.
- 1104–1125. Assume common vanishing and take a degree r theta function nonzero at z. With trivial valuation and j=1 express it as a scalar times an element in the span power.
- 1126–1144. Evaluation maps the coordinate span to zero and respects powers. Positive exponent forces vanishing of the chosen function as well, contradicting its selection.

## Lib/Shimura/ThetaModuli/ThetaFamilyRigidity.lean | 1–622

- 1–31. Rigidity asks for constant functions and spanning coordinates on local Noetherian pullbacks. The introduction distinguishes the kernel criterion from identification via a compatible homomorphism.
- 32–61. Recall the Picard pairing and section lifts. A family requires separation by level coordinates over affine sources, without assuming a universal property.
- 62–87. Specify the abelian scheme, integer action, projective coordinates and linear level points. Every local group base change must admit a theta structure after restricting to T. Add class identities.
- 88–115. Require a chart realizing the signature for each b, smooth relative dimension and the affine equality test including the base map. Objects are maps to the family base.
- 116–141. Pull back the total scheme. The counit projects it to the family as a group base change. Smooth dimension follows on the second projection. Seal both definitions.
- 142–169. Pull the coordinate bundle and level sections back along this square. Preservation of the class laws reduces to evaluating pulled classes via the linear point equivalence.
- 170–200. Use the parallelogram at zero for oddness. For the β−b adjointness defect on integers, apply the parallelogram to consecutive shifts in each argument and subtract.
- 201–225. At zero the defect vanishes by conjugation and the class law. At one swap points and use oddness. Two-sided recurrence induction and then induction on k give adjoint powers.
- 226–255. Define the comparison map by lifting the family projection via the inverse point equivalence. Cancel a pullback square and identify its action on points as a composite of linear bijections.
- 256–282. Composition proves bundle compatibility and pullback commutes with powers. Check the two projections for level sections. A pullback object exists by composition. Define its affine base homomorphism.
- 283–314. Full level data extend the given points injectively to all torsion. Each complex specialization admits a unit fixing the commutator formula on coordinate sections for all m. Base homomorphisms compose.
- 315–341. At infinitesimal points require scalar compatibility, annihilation by conjugate β−b for zero logarithm, additivity, kernel values and naturality. Quantify over square-zero extensions.
- 342–366. When β−b maps to zero in the local ring, choose the signature chart. Use the distinguished coordinate after applying conjugate β−b and projecting to the family. Projection preserves infinitesimals.
- 367–391. Expand the rank-one matrix to place all coordinates on the eigenline. Its scalar action gives equivariance. The unit coordinate detects vanishing and the chart detects the zero point.
- 392–416. Chart functoriality evaluated at k gives naturality, unfolding point equivalence to compare maps. Extract the five fields at each infinitesimal point to give the conjunction version.
- 417–440. Move m from the bundle power to the torsion point in the Picard pairing. Vanishing supplies a translation lift. Aim to transport the entire full structure along a local complex map.
- 441–469. Locality reflects invertibility of torsion orders so pullback detects zero sections. Lift translations before base change. The two compositions with pullback are proportional by constant functions.
- 470–500. Pullback sends each power coordinate to its counterpart. Semilinearity sends the commutator scalar to its image and both proportionality factors occur on both sides. Define rigidity on all local Noetherian pullbacks.
- 501–533. Choose local character constants using the family theta law and recover the structure by its specification. Prepare the consequences over Noetherian local rings for a field object.
- 534–560. Assume universal pairing vanishing and characteristic-power annihilation after nonempty affine restriction. Pull to B and express the point as a section. Test against the universal point there.
- 561–582. The translation lift and rigidity give annihilation by |T|, prime to the characteristic. Coprime annihilators give zero after restriction, then invertible order yields zero over B.
- 583–607. To identify objects require equal base homomorphisms, linearity, pairing and level compatibility. Reconstruct the bundle class using β and the zero class contribution over a local ring.
- 608–622. Apply odd-order theta rigidity with spanning on the source to match coordinate bundles. Level coordinates identify affine base points, then the projective embedding identifies projections.

