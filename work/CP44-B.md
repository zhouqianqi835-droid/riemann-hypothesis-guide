## Lib/Shimura/AbelianScheme/Basic.lean | 1–511

- 1–32. Introduces relative points, finite zero fibres and constant functions. Divisibility replaces the usual connected-fibre condition here.
- 33–64. AddObj combines commutativity with the additive group structure. ModuleObj imposes an O-module on each Hom group natural under precomposition.
- 65–96. Surjectivity concerns the underlying scheme map for each nonzero natural multiplier. Group base change requires a cartesian square and linearity. Isogenies include flatness.
- 97–126. Linearity at the scalar multiple of identity propagates by composition. Evaluating the universal addition relation at zero recovers preservation of zero.
- 127–154. Integer modules come from group multiples. Scalar multiples preserve addition. Pullback transports modules by the additive adjunction bijection and its naturality.
- 155–184. Forgetting preserves isomorphisms. Properness descends past a separated target and smooth relative dimension survives base change. Translation adds a constant section.
- 185–219. Negating the section inverts translation. Pic pairing takes a corrected second difference. The parallelogram identity is a predicate on all test schemes. Equality descends to underlying maps.
- 220–249. pointEquiv inverts composition with p using the pullback lift. Both projections detect equality, while linearity is supplied by the structure.
- 250–277. Pulling sections uses the inverse equivalence on constant points. Pic evaluation agrees definitionally. Applying linearity to identity gives the scalar square.
- 278–308. Casting handles natural multiples. Additivity splits translation into identity and section. The induced homomorphism allows distinct base maps related by F.
- 309–333. Lift F followed by p and χ at the universal point. Naturality computes all other points. Injectivity then reflects universal addition, scalar compatibility and the constant section formula.
- 334–366. On affine opens use finite presentation of the source over R and finite type of the target to cancel the intermediate ring map.
- 367–393. Affineness identifies a pullback with Spec of global sections. Factoring through zero forces the first leg to equal the structure map.
- 394–419. The finite kernel record includes conditional flatness and factorization of killed points. Separatedness makes the zero section closed by cancellation.
- 420–451. Pull back the finite morphism over zero. Opposite projections inherit finiteness and closed immersion, with flatness if given. The universal lift represents each killed point.
- 452–477. Constancy compares ring-valued evaluations in one fibre. The result assumes integrality over a field and arbitrary affine base change.
- 478–511. Flat base change gives a pushout on global sections. Evaluation at zero injects the field of global functions and retracts the base map. Pushout preserves the resulting epimorphism so evaluations agree by cancellation.

## Lib/Shimura/AbelianScheme/Pairings.lean | 1–389

- 1–38. Previews a nonzero embedding multiple criterion, pairing rules and descent. The square formula later requires local base and parallelogram law.
- 39–70. Properness passes through a separated target to f and its fibres. Local quasi-finiteness reduces to showing each residue fibre affine.
- 71–104. The powered class vanishes over the fibre. Express its sections in a frame. Equal affine coordinates give equal transitions by normalization, hence equal points by separation and pullback extensionality.
- 105–135. Proper mono gives a closed immersion into affine space. Subtract parallelogram identities for the pairing recurrence and solve by two-step induction.
- 136–165. Multiplying a class moves the multiple into the first pairing argument. The pullback counit is linear since modules were transported across that adjunction.
- 166–190. Pairing symmetry and composition follow by expansion. Proper products use a projection. Pullback cancellation identifies the multiplier square so surjectivity survives.
- 191–222. Over a local ring sections evaluate trivially. The diagonal parallelogram gives four times c at doubling. Pairing with identity supplies the increment for m².
- 223–254. Descent will divide frames by zero-section values. Whiskering f acts on the first coordinate of a lifted point.
- 255–281. Two lifts with equal images share the same base. Repackage them over this base and project the equality to recover common second coordinate and equal f-images.
- 282–315. Pulling two frames to the same scheme gives a global multiplier. Pasting the integral abelian variety pullback makes its value independent of a, hence evaluable at zero.
- 316–344. Normalize the chosen frame by its inverse on the zero slice. Base change preserves all three fpqc hypotheses, reducing descent to comparing equal-image points.
- 345–366. Chart membership legitimizes both ratios. A unit frame value forces their common multiplier to be a unit, which cancels against its inverse.
- 367–389. Form the universal pairing difference and kill it on the cover. Descent equates it with the zero slice where additivity of the second maps annihilates both pairings.

## Lib/Shimura/AbelianScheme/TangentCoordinates.lean | 1–578

- 1–34. Introduces tangent coordinates as differences over square-zero kernels and outlines signature transfer and torsion via Nakayama.
- 35–68. Sections are evaluated on opens. A local-ring point fits in any affine neighbourhood of the closed point image.
- 69–98. A surjection with pairwise vanishing kernel products defines an extension. Étale coordinates prescribe unique lifts with fixed coordinate values.
- 99–126. Trivial extension projection qualifies. Lie charts demand additive differentials and scalar matrices after every base map. Signature requires a common eigenvector with a unit entry and rank-one factorization.
- 127–161. Kernel square zero gives nilpotence. Spectrum comap is a homeomorphism, so open containment can be checked on the reduction.
- 162–188. Use an étale polynomial presentation on standard smooth affines. Agreeing over the base with specified coordinates amounts to one evaluation-map identity on generators.
- 189–215. Formal smoothness lifts the algebra map across the nilpotent kernel. Another lift stays in the affine open and agrees by formal unramifiedness.
- 216–243. Signature descent works through identities for q equal to the shifted b-matrix. At each test map choose factorizations and rewrite the b-eigenvector equation.
- 244–268. Cancel a unit coordinate to obtain trace, and descend column and minor identities by joint injectivity. In the local target a unit diagonal entry supplies the eigenvector column and normalized row.
- 269–295. Infinitesimality survives scalars. Passing to underlying schemes and composing the reduction square proves stability under compatible precomposition.
- 296–327. Prescribe the desired kernel vector plus the coordinates of zero. Étale uniqueness identifies the infinitesimal lift. Open containment makes coordinates commute with ring maps.
- 328–358. Reduction sends differentials to zero. Uniqueness at zero coordinates detects the zero infinitesimal point. Extract the étale condition from a Lie chart.
- 359–395. Project the zero containment, scalar and sum rules, then bundle the separately quantified versions back into the chart predicate.
- 396–424. Choose coordinates near the local closed point at zero. Realize two disjoint sets of basis vectors over a trivial extension and extract the coefficients of the scaled sum.
- 425–452. Dot products with concatenated differentials lie in the square-zero kernel. They define a map from the universal extension. Uniqueness recovers each original point on pullback.
- 453–476. The universal differential has vanishing base component. Set the second argument to zero to read off scalar matrices and split the form for scalar one for additivity.
- 477–506. In an integer Lie chart induction gives multiplication by the cast natural number on coordinates. Cancel a unit or substitute zero and use coordinate detection.
- 507–534. Export separately torsion cancellation at invertible order and annihilation when the order vanishes. Both require a local base factorization.
- 535–557. Cut out the zero locus by a finitely generated ideal using finite presentation. Quotient representatives verify that reduction modulo I² to modulo I is square-zero.
- 558–578. Unit torsion cancellation forces vanishing modulo I², hence I ≤ I². A nonzero test ring ensures properness. Nakayama kills I and the identity map gives global vanishing.

## Lib/Shimura/AbelianScheme/IsogenyFlatness.lean | 1–290

- 1–30. Distinguishes Artinian kernel testing from the local flatness theorem. Abelian schemes here assume all positive multipliers surjective.
- 31–60. Reduced special fibre means the extended maximal ideal is radical. At a minimal prime it therefore becomes the maximal ideal, setting up the tensor injection.
- 61–88. Present the extended ideal as a range. Surject onto its tensor by cancelling base change. The composite identifies with the inclusion tensored over R, injective by flatness.
- 89–114. Represent the kernel by a finite algebra. Localizations remain finite Noetherian over the Artinian base, so testing kills the vanishing ideal and then all kernel points.
- 115–142. Descend g using the graph relation stable under pullback and subtraction. Factor the sum map into base change, an invertible shear and projection.
- 143–173. Translating the pullback changes v to f plus v. Subtracting the first coordinate builds the inverse lift. Flat descent reduces to faithfully flat tensor descent.
- 174–205. The sum of f and u gives an fpqc cover, using swapped factors for flatness. Translation identifies the pullback with a further base change of the given flat one.
- 206–237. A finite pullback algebra is finitely presented over D and flat over R via u and A. Maximal-ideal tensor injectivity gives local freeness and hence flatness.
- 238–265. Proper quasi-finite gives finite. In an affine chart through the closed origin the special fibre is nonempty and geometrically reduced by smoothness. Localize at a minimal prime.
- 266–290. The localization gives a flat chart with flat pullback. Its base image contains the closed point and is stable under generalization, allowing descent and assembly of the isogeny.

## Lib/Shimura/ComplexTheta/AppellHumbertData.lean | 1–736

- 1–33. L merely tags the mixed real/complex form. The overview separates basic theta translation identities from assertions needing a full lattice.
- 34–67. Normalizes the Fourier character by 2πi and packages finite complex normed spaces, lowering projection priorities for instance search.
- 68–104. Full rank combines discreteness with real span. Pullback composes both slots. Entire functions with the exponential automorphy law form a submodule.
- 105–137. Alternating imaginary difference divided by 2π defines E. Symmetric real part and a unitary semicharacter with reversed E arguments define Appell–Humbert data. Positivity is separate.
- 138–168. Twisted shifts remove the exponential automorphy term. Duality tests integral E-values. Symmetry upgrades first-slot linearity and shifts preserve holomorphy.
- 169–197. Pullback and antisymmetry follow directly. A nonzero linear functional takes value one half, ruling out a constantly trivial Fourier character.
- 198–230. Shifts distribute over products and powers with adjusted forms. Diagonal real positivity implies E positivity by adding values at u and iu. Introduces Poincaré terms and tsum.
- 231–262. Unpack membership into differentiability and translation. Scaling B transfers to dual membership by scaling the vector. Real symmetry gives the exact imaginary commutator.
- 263–295. The composed shift exponent differs by half the commutator, producing a πi phase. Adding or negating data multiplies or inverts the multipliers.
- 296–325. Natural multiples and twisting by another form’s character preserve the laws. Reversing the two shifts negates the half phase, giving the full Fourier phase.
- 326–359. Compare semicharacters in opposite orders, cancel nonzero multipliers and use exponential periodicity to get integrality. Clearing lattice denominators gives exponent 2nm.
- 360–393. Equal E makes the form difference symmetric and complex bilinear. The exponential of its half diagonal is holomorphic and adjusts the automorphy law when multipliers agree.
- 394–420. Lattice shifts act by χ. Composing removes a lattice displacement up to inverse half phase. An arbitrary shift instead changes the multiplier.
- 421–452. The cross terms give the extra E character. Antisymmetry and integrality kill it on dual shifts, yielding an endomorphism.
- 453–479. Products add forms and multiply characters by the exponential sum identity. Powers scale forms and raise characters, independently of Appell–Humbert hypotheses.
- 480–508. The full lattice section sets goals for logarithmic derivatives, dual characters and zero-free classification. The first construction assumes all translated ratios defined.
- 509–535. Differentiate the quotient for l+m factored into two translated ratios. Derivative uniqueness and nonvanishing cancel the common coefficient to give additivity.
- 536–563. Extend from the integral basis to a real basis. Removing the exponential gives derivative zero. Norm comparison of the two translation orders gives real symmetry, extended by spanning.
- 564–597. The quotient map has compact periodic range. Positivity gives nondegeneracy by testing iu, and persists uniformly on the compact sphere then by scaling.
- 598–620. A dual basis exhibits the full dual lattice. Integer pairings give periodicity, and bilinearity and the imaginary exponent give unitary bicharacter identities.
- 621–650. The double dual detects lattice membership from trivial phases. Conversely triviality for all real inputs forces a zero functional and nondegeneracy kills the parameter.
- 651–684. Normalized absolute values have compact periodic range. On a nonpositive line compare real quadratic exponents by expanding a complex scalar into real and imaginary parts.
- 685–715. The comparison bounds an entire normalized restriction, hence Liouville gives its value at zero. In a positive direction apply this to the reciprocal using nonvanishing.
- 716–736. Two evaluations at iz force a diagonal real-imaginary identity. Polarizing at u+iv kills E, and comparison at lattice points shows χ is one.

## Lib/Shimura/ComplexTheta/DimensionFormula.lean | 1–790

- 1–31. Introduces the dimension-index equality, irreducibility, absence of common zeros for n ≥ 2 and normalized translations with the adjoint condition.
- 32–63. References a basis-free kernel argument. Initial convergence drops positivity of E in favor of an explicit diagonal estimate.
- 64–99. The parameter-dependent exponent is homogenized on the unit sphere in ℝ × V. At zero scale positivity or a nonzero real component makes the inequality strict.
- 100–130. Choose a common positive scale by compactness. A lattice norm power dominates exponential decay. Rescale the direction of (inverse scale,l) to bound every term by a summable majorant.
- 131–161. Dominated differentiation against counting measure proves analyticity. The Poincaré specialization seeks continuity, theta membership and a nonvanishing diagonal via its mean.
- 162–189. Take constant T equal to identity. The diagonal commutator becomes a Fourier character, so the quotient mean selects only l=0. Parameter composition supplies continuity and holomorphy.
- 190–218. Translating the index and using the semicharacter cancels the cross term. A nonzero mean gives a nonzero diagonal value. Real symmetry implies symmetry of the complex-linear part.
- 219–249. Subtract that symmetric part preserving E. The new real diagonal is π times the positive pairing. Transfer the nonzero series back by an exponential. Equal lattice ranks give finite quotient.
- 250–279. Define the corrective form and continuous two-variable shifts. Pair tuples by summing conjugated values at zero times shifted values at b with a quadratic correction.
- 280–308. Common lattice shift factors have unit modulus so cancel in the pairing. Periodicity removes quotient representative dependence and symmetry makes the correction holomorphic.
- 309–339. Quotient lifting gives joint continuity and pointwise holomorphy gives a differentiable integral. Set up the exponent comparison after swapping tuples and negating b.
- 340–376. Real symmetry identifies exponents. Translation invariance and conjugation give the reflected mean. Apply Liouville to the exponential of minus its squared norm to propagate vanishing.
- 377–405. Pair with shifted independent tuples at quotient representatives. Integral additivity uses periodic integrability. Assemble the linear functionals and test injectivity at zero.
- 406–435. Write a representative as a+l. The zero pairing propagates to b−a. Commuting the shifts introduces the desired Fourier character up to a nonzero constant.
- 436–464. Cancel the constant and use uniqueness of Fourier coefficients. Evaluating at y produces a relation among independent functions, killing the tuple. One nonzero function now proves finite dimension.
- 465–491. Nonzero existence yields positive dimension. Dual shift conjugation characters distinguish quotient classes since a trivial difference pairs integrally with the dual lattice.
- 492–516. Opposite shifts cancel, proving the simultaneous eigenvector identity. A nonzero function tested at a translated point prevents zero operators. Independent joint eigenspaces give independence.
- 517–541. Independent operators bound the index by endomorphism dimension. Embedding tuples indexed by a theta basis gives the reverse bound after computing function space ranks.
- 542–576. Cardinal equality upgrades independence to spanning. The rank formula for endomorphisms supplies the square identity and the three results are packaged together.
- 577–611. Endomorphisms sending f into S contain all shifts and hence the rank-one map from f to arbitrary g. Commuting with all shifts similarly forces centrality, hence scalar action.
- 612–638. The positive index sends each dual vector into L by multiplication. The next section retains the full lattice and positivity assumptions for base point freeness.
- 639–665. Local nonvanishing and analytic continuation exclude zero divisors among entire functions. For degree m+1 choose a nonzero theta function and vary two translations.
- 666–694. Translating the mth power by a and f by −ma cancels multiplier phases. A common zero would give an identically zero product despite both affine argument maps being surjective.
- 695–726. The canonical multiplier uses πi E(bx,x). Its reciprocal normalizes shifts. A product of pullbacks transforms termwise for the sum of pulled forms.
- 727–760. Fixed normalized shifts express automorphy. Real symmetry, adjoint identity and integral E(bL,L) give the semicharacter law since the discrepancy is an even integer in πi units.
- 761–790. Under the adjoint identity the raw half phase and normalization cross terms combine into the Fourier phase at (bx,y), proving the Heisenberg law.

## Lib/Shimura/ThetaGroup.lean | 1–538

- 1–28. Introduces section and translation lifts, rigidity and an exponent bound for sections whose translations lift.
- 29–56. Line bundles use transition cocycles. Global sections obey chart compatibility and vanish outside each chart. Frames implement isomorphisms via a tensor quotient.
- 57–85. IsPullbackVia requires one frame for all sections and compatible values on overlapping charts. Translation lifts specialize to endomorphisms over the base.
- 86–114. Coordinate sections are given by transitions. Equality on charts suffices since both components vanish off chart.
- 115–144. A lift gives Picard equality by its frame. Pullback of sections is semilinear since evaluating the base scalar commutes with the structural square.
- 145–169. Multiply pulled sections by the frame and glue. Chartwise equality establishes linearity. Picard equality supplies the required frame.
- 170–190. Proportional coordinate images force equality of linear systems by comparing at k=i then cancelling the frame unit, without needing the given scalar to be a unit.
- 191–215. Conversely the local coordinate ratios make a frame because one component divides a unit. Its lift gives the prescribed sections by chartwise comparison.
- 216–245. Transition functions frame the identity isomorphism, making ordinary pullback a lift respecting coordinates. Composed lifts act contravariantly across three bases.
- 246–274. Multiply frame factors on intermediate charts. Use a trivial bundle on that cover to glue them and compare both regular expressions locally.
- 275–310. The global ratio of frames evaluates at zero to a common scalar under fibrewise constancy. Quasi-compact schematic dominance detects sections after pulling back and cancelling frame units.
- 311–337. Translation composition specializes the section composition theorem to addition of sections and products of endomorphisms.
- 338–366. Identity pullback handles power zero, composition handles successors. Over a local ring the section terms vanish and pairing zero is equivalent to translation lift existence.
- 367–393. Theta structures prescribe signed translation lifts with character symmetry, equal coordinates on Lg, invertible group order and vanishing squared character sums outside Lg.
- 394–418. Intertwining on the zero coordinate will propagate proportionality to all coordinates. Applying U t to an Lg coordinate gives the inverse-character rule.
- 419–441. Summing U over negative subgroup elements projects into the zero coordinate line by orthogonality and spanning. It scales the transferred zero coordinate by a unit since subgroup order divides group order.
- 442–471. Picard equality supplies T. Additivity and matching η give two composites lifting one map. Constancy makes them proportional for every sign and index.
- 472–497. Check a doubling relation on the spanning coordinates. Both transferred sides acquire identical scalars. Evaluate at −s, cancel a character unit and use oddness for surjective doubling.
- 498–520. For the exponent bound take n equal to group order. The nth powers of Ψ and Ψ U s lift the same translation since n kills η s.
- 521–538. Proportionality implies commutation with Ψ U s. Injectivity cancels Ψ, giving intertwining. Equality of pulled linear systems forces identity translation by projective embedding.

## Lib/Shimura/Uniformisation/AdelicFrames.lean | 1–677

- 1–39. Presents adelic frames, torsion classes, full period lattices and the special infinite place in the CM uniformisation.
- 40–75. CMBase requires at least two infinite places and a distinguished one. Adelic torsion is a quotient by integral vectors as an integer-ring module.
- 76–105. A frame gives unit scalar Gram matrix. Multiplication by g moves rescaling of β to the scalar frame condition after cancelling the old unit.
- 106–134. Define abelian dimension and build the similitude subgroup by closure under division via frame multiplication. GUPlus additionally requires an integral inverse.
- 135–165. Torsion class is the quotient map. At the chosen embedding a reflection has rank-one correction with pairing two. Positivity tests βJ only there.
- 166–195. Conjugation carries the reflecting line and dual form by inverse transformations. A rational congruence on β corresponds to a left frame change.
- 196–227. For z x g choose the inverse congruence of β scaled by the positive similitude factor. At the base place z cancels in J and positive definiteness survives.
- 228–260. Quotient equality means integral difference. Clear finitely many denominators to kill each class. Open integral vectors give discrete classes preserved at zero by integral matrices.
- 261–294. The real vector model is a product over infinite places. Infinite level data include an adelic frame, complex matrix and representatives for the marked points.
- 295–325. Require both signed frame and reflection. Define rational matrix action through coordinatewise CM embeddings and the additive embedding of rational vectors.
- 326–351. Frame coordinates apply g inverse. Restrict scalars for the quotient class. Pulling a torsion subgroup back and then applying Q gives classLattice, with zero subgroup giving the frame lattice.
- 352–387. A period map intertwines iℓ at the base place and i elsewhere. GUPlus acts on frames with independent integral marking scalars. Level isomorphisms constrain frame, conjugacy and marking differences.
- 388–418. The period lattice section starts with the identity frame. Its class kernel consists precisely of algebraic integers in every coordinate by finite-place integrality.
- 419–452. Density of rational frame coordinates meets each open class fibre. The CM map is injective and respects integer-ring scaling. Membership requires a rational representative.
- 453–485. An integral change matrix carries zero classes to zero, so rational action sends the source lattice into the target. Evaluation is placewise and rational vectors are dense.
- 486–507. Compact sets meet the zero-class lattice finitely. Pair their real preimages with integral adelic coordinates transformed by g, and use discreteness of the diagonal rational lattice.
- 508–540. Any discrete class lattice spans since each rational point has a nonzero multiple there and the finite-dimensional real span is closed. Introduces period linear algebra.
- 541–573. Ball base has one fewer coordinate, fibre adds a scalar and the other place blocks. Comparing real dimensions yields the specified complex dimension.
- 574–599. Apply the inverse target period map after a complex linear map and evaluate at v₀ on constant vectors to deduce conjugacy. Introduces transported placewise scalars.
- 600–629. Placewise scalars commute with the period matrices. Decomposing a complex scalar proves complex linearity and the ring laws follow pointwise. States matrix realization of torsion maps.
- 630–651. Choose lifts on individual coordinate vectors. Their classes respect integral multiplication. Each fixed input imposes a closed condition on a compact coset of integral vectors.
- 652–677. For finitely many inputs clear a common denominator m and take m times the lift at its inverse. Compactness supplies each simultaneous column. Sum the standard coordinate expansion to recover φ.

## Lib/Shimura/Uniformisation/HolomorphicFamilies.lean | 1–978

- 1–33. Introduces germ tests for families, jets and uniformisations over valuation rings with fraction field ℂ. Signature comparison allows a separate arbitrary action ring.
- 34–64. Sets conventions for regular point functions, chart membership via unit coordinates, and transition ratios under a linear system.
- 65–95. ValuativeArc specifies the generic morphism and identifies it with the fraction-field inclusion. Examples include ℂ and valuation subrings. Complex points are sections.
- 96–131. Injectivity into the fraction field gives schematic dominance on the reduced base. Separatedness gives uniqueness of extensions and universal closedness supplies a valuative lift.
- 132–159. atGeneric restricts families to the complex point. HasGermAt requires nearby containment and regular evaluations in a class, specialized to analytic functions for holomorphy.
- 160–184. Jets evaluate sections by value plus a chosen linear image of their differential. Constant directional jet defines first-order constancy. Immersion excludes nonzero such directions.
- 185–209. Uniformisation bundles additive surjectivity, full kernel lattice, immersion everywhere and universal continuous complex-linear factorization of homomorphisms holomorphic at zero.
- 210–243. Theta coordinates require an actual linear system with homogeneous representatives and theta membership for each component. Previews testing germs by separating maps.
- 244–270. GermClass requires continuity of finite tuples and closure under analytic composition up to eventual equality. Continuity itself satisfies this by composition.
- 271–299. Morphism composition pulls regular functions back. Pick a nearby chart and use its transitions for homogeneous coordinates in the given class. States affine sufficiency.
- 300–323. On a smaller basic open express a regular function as G divided by a power of H. Continuity keeps H nonzero and analytic division recovers the class.
- 324–351. For a finite projective embedding keep a nonvanishing component. In that affine chart evaluate sections as polynomials in coordinate ratios at the fixed base point.
- 352–376. Properness and jointly separating projections give a Segre embedding. Choose nearby homogeneous representatives in each factor. Products stay in the germ class.
- 377–402. Chart membership and transition ratios of the product hold factor by factor. Apply to the two projections to lift germs to the square of a projective scheme.
- 403–434. Analytic germs satisfy the closure rule by tuple composition. Jet projections recover chart containment and the prescribed value plus differential expression.
- 435–462. Affine evaluation proves jet uniqueness. Jets compose with scheme morphisms and depend only on the germ. Projection onto the first summand recovers the original point.
- 463–490. Uniqueness identifies the base of a jet of a fixed-base family. Analytic precomposition preserves holomorphy. Plan to build jets by stalk evaluation.
- 491–521. Product and sum derivative rules give a ring homomorphism. Eventual equality gives compatibility with restrictions. Descend to the stalk and evaluate germs through its spectrum.
- 522–543. Applying the derivative chain rule to each section transports directional jets. Comparing the square-zero components identifies first-order constancy with all directional derivatives vanishing.
- 544–571. Pullback projections detect equality with a constant jet after mapping a uniformisation into the ambient scheme. For a multiple compare the two jets over dual numbers.
- 572–604. Jet uniqueness identifies the bases and n-multiples. Their difference reduces to zero and unit n kills it, so smoothness gives equality. Introduces signature transfer across an equivariant fibre.
- 605–636. Choose directional jets at zero, project them through base change and verify infinitesimality. The square-zero part of chart evaluations is the coordinate derivative D₀.
- 637–667. Étale detection and immersion make D₀ injective, hence bijective by dimension. Jet uniqueness and the chain rule transport the action. Taking second components intertwines the matrices.
- 668–698. Reindex vectors and dual functionals through D to translate the eigenvector and rank-one conditions. Introduces the torsion index and linear lift results.
- 699–729. Continuous lifts differ by a lattice-valued map, constant by connectedness and zero at zero. Pull back a lattice basis by F and compute relative index by its change determinant.
- 730–759. Extending to a real basis identifies the change matrix with F over ℝ, so its determinant is the complex norm square. Surjectivity expresses torsion cardinality as that index.
- 760–790. Multiplication by nonzero m has determinant m to the complex dimension. Squaring yields the section count. Turns to operations on theta coordinates.
- 791–817. Addition is translation on generic points. Elements killed by the section map give periods, hence the whole kernel lattice does. Immersion includes holomorphy.
- 818–844. Compatible linear pullback sends source periods into target periods, transporting the form, multiplier, entire coordinates and chart values. Introduces power monomials.
- 845–874. Product automorphy and simultaneous chart membership give power coordinates. Translation adds the phase to χ and a common invertible exponential preserves homogeneous coordinates.
- 875–903. Tensor product multiplies coordinate vectors componentwise over pairs and adds forms. For a periodic quotient section identify simultaneous nonzero components as valid charts.
- 904–927. Define G by the section times the coordinate quotient. Transition cancellation makes it independent of chart, so a fixed nearby chart proves differentiability.
- 928–953. The chart chosen after a period works before translation as well. Periodicity and division of automorphy factors give the difference type. States the full lattice frame comparison.
- 954–978. Frame units prevent G vanishing in any valid chart. The zero-free theorem kills the difference Riemann form and multiplier quotient and determines the exponential with constant G at zero.

## Lib/Shimura/Uniformisation/AppellHumbert.lean | 1–471

- 1–24. Existence is conditional on a uniformisation and embedding satisfying the parallelogram law. The proposed trivialization solves a corrected doubling equation.
- 25–50. Records chart and positivity conventions and relates this existence statement to PEL uniformisation literature.
- 51–86. Divide power-series coefficients by 2ⁿ−4. Integer reciprocal bounds preserve convergence. All degrees cancel except two, absorbed by the negative curried quadratic coefficient.
- 87–108. Outside a positive ball halving reduces the natural floor of the relative norm. Well-founded induction gives propagation by doubling.
- 109–140. Use the same measure to extend a solution recursively outside the ball. If twice the argument stays inside so does the argument. States corrected analytic existence in charts.
- 141–168. Logarithm is analytic near normalized value one. Exponentiate the corrected local solution and divide by the zero chart. Nearby chart quotients give analytic products.
- 169–194. Multiply analytic factors in the doubling equation then precompose by halving to propagate analyticity. Define the second-slot logarithmic derivative P of W.
- 195–228. The periodic fourth-power quotient is a nonzero theta function of trivial type, hence constant. Differentiate the identity, cancel nonzero values and recover P from its derivative at zero by doubling.
- 229–258. Solve for g(x+y) using the functional equation. Differentiate at y=x so g(x−y) uses only the derivative at zero. Linearity of T removes x dependence.
- 259–290. Compare doubling and translation at zero, l and 2l. Eliminating the quadratic exponential and using σ(0)³=1 gives the fourth power identity.
- 291–320. The normalized multiplier has fourth power one. Real symmetry gives the semicharacter phase. A nonpositive line would have proportional projective coordinates, hence constant image, contradicting linear lift uniqueness.
- 321–349. For the abstract chart functions restrict the analytic two-variable quotient to the diagonal. Its normalization and diagonal chart identities yield σ and q.
- 350–373. Build W from C and σ at x,y and x±y. Local chart factors cancel, giving a nonzero entire function. Quadratic terms cancel from the doubled quotient, making it periodic.
- 374–401. Periodicity cancels chart factors from translated σ ratios near zero. The W identity gives constant logarithmic derivatives, producing B. On the lattice C reduces to one, yielding the multiplier laws.
- 402–430. Reduce positivity to the earlier lemma. At the two universal projections the parallelogram law gives a frame of the quotient bundle. Choose charts at points and verify membership on the product.
- 431–448. Transition to the fixed chart is locally nonzero. Dividing by it yields analytic coordinate ratios. Holomorphy of paired points gives analytic normalized frame values in fixed charts.
- 449–471. Expand transitions on four component charts to identify the required quotient. Apply abstract existence and scale transition coordinates by σ. Local cancellation gives holomorphy and the lattice law gives automorphy.

## Lib/Shimura/Uniformisation/LieExponential.lean | 1–790

- 1–25. The construction takes ultrafilter limits of scaled chart values. It goes from compact analytic group data to an exponential, then to uniformisation of embedded abelian varieties.
- 26–54. Lists the geometric and germ conventions. The first analytic step determines the strict derivative of chart addition at zero.
- 55–86. Restrict addition to each coordinate axis. The local inverse law and derivative uniqueness identify both restrictions as identity. State a uniform error estimate for multiples.
- 87–117. Strict differentiability compares (φx,b) and (φx,0). Inductively the radius bound keeps each step inside the chart. Triangle inequality sums the errors using same-ray norm additivity.
- 118–143. Isolation gives a discrete kernel. If a functional separates a vector from its span, compact recurrence produces a positive multiple with an impossibly small functional value on a lift.
- 144–170. Define exponential limits by simultaneous hyperfilter convergence of scaled vectors and scaled inverse-chart values. The natural scales diverge so unscaled vectors approach zero.
- 171–199. Addition of limits uses the derivative as a difference quotient and the local inverse on chart sums. Prepare to transfer the uniform error bound to limits.
- 200–229. Closedness retains chart membership and continuity passes the estimate to the limit. For an additive map with identity derivative at zero, chart addition is analytic near the translated arguments.
- 230–257. Translate differentiability to every nearby point for analyticity. For another homomorphism use difference quotients at zero and additivity to obtain a limit above its derivative.
- 258–286. The compact group exponential theorem asks for full kernel, analytic chart expression with derivative identity, finite index image and factorization of differentiable homomorphisms.
- 287–310. Restrict to a closed neighbourhood of inversion and continuity. Obtain the additive limit relation and its estimate. Compactness gives limits for inputs v/n.
- 311–339. Adding a chosen limit at −v forces uniqueness by the estimate at zero. This gives additivity and identity derivative. Analytic inverse mapping yields openness at zero.
- 340–365. The derivative isolates zero. An open subgroup in a compact group has finite index. The earlier kernel argument and uniqueness for derivative limits finish the exponential theorem.
- 366–400. The induced topology records open-chart and regular-value tests. Taking the whole scalar space detects nearby containment. Other opens recover the continuity germ criterion.
- 401–426. Split the surjective derivative using a right inverse. Kernel dimension identifies the complementary coordinates, translated to vanish at the base point.
- 427–461. Invert the augmented map locally and fix the first component at zero. Both inverse identities follow. Evaluating presentation polynomials at a point sends constants through the base.
- 462–488. The differential minor remains a unit after evaluation. Solve by vector multiplication with that matrix and place coefficients in the selected generator directions, matching polynomial derivatives.
- 489–515. Conversely a zero annihilates the ideal generated by relations. Evaluation therefore lifts through the surjection onto the affine coordinate ring.
- 516–547. Map the spectrum of the lift back to the affine open. Constants give the correct base and variables the prescribed coordinates. State chart and directional derivative requirements.
- 548–576. Standard smoothness provides a finite submersive presentation. Read polynomials analytically, verify relations at points and apply the zero-set chart using the surjective differential.
- 577–603. Choose points representing zeros. Regular coordinate continuity and generation by polynomials prove local left inversion by affine extensionality. The chart identity gives right inversion.
- 604–632. Polynomial evaluation proves holomorphy of the inverse family. Chain rule transports first-order constancy. Compactness begins with a closed immersion pulling back the hyperplane system.
- 633–665. Unit vectors define continuous projective points. Those landing in the closed image form a compact subset. Lift through the immersion and use homogeneous coordinates to check continuity.
- 666–694. Normalize representatives and use projective separation to prove surjectivity, hence compactness. Addition and negation are continuous by lifting paired germs and composing morphisms.
- 695–724. Analyticity in the chart gives holomorphy by composing with the inverse family and using eventual equality. States uniformisation under projective embedding and smooth dimension.
- 725–753. At zero pair the inverse chart families and apply group addition to obtain analytic addition in coordinates. Compactness gives the exponential and its local holomorphy.
- 754–790. Multiplication by the nonzero image index is surjective, giving global surjectivity. Translation propagates holomorphy and injective derivative. Holomorphic homomorphisms meet the exponential factorization assumptions.

## Lib/Shimura/GoodReduction/TorsionSizes.lean | 1–480

- 1–34. Defines valuation sizes of normalized theta values at torsion representatives. Previews periodicity, boundedness and transfer of shift estimates between degrees.
- 35–64. Torsion representatives have a positive multiple in L. Ample type adds positive E and a finite-order multiplier to Appell–Humbert data. Size evaluates the shift at zero.
- 65–98. Sizes allow varying ample multipliers. Multiplicativity of suprema is a predicate. Good reduction additionally needs valuation-one level greater than one and a valuation-one dual annihilator.
- 99–123. Shift bounds compare each squared value with a constant times the supremum of paired values. Products and powers respect sizes. Roots of unity have unit valuation.
- 124–155. Clearing the two torsion orders makes the half phase a root of unity. Twisted shifts thus translate sizes. A lattice difference contributes only a finite-order multiplier.
- 156–180. Multiply by a translated second function. Positivity adds and the two multiplier orders times the translation order kill the new character, producing a size in the sum degree.
- 181–206. Fixed-order torsion lies in the finite image of the divided lattice modulo L. Periodic functions thus have finite range there. Basis fractional parts give compact coset representatives.
- 207–238. Compactness gives uniform nonvanishing near a putative nonzero value for all sufficiently small meshes. A left inverse finds a contradicting zero. Meshes 1/n prove detection by torsion.
- 239–268. The infimum D of admissible constants remains admissible. Applying the doubling hypothesis to a square makes √(DC) admissible. Minimality gives D² ≤ DC and then D ≤ C.
- 269–299. For multiplier order n, compare g to the 4n power with g(2z) to the nth power. Their types agree since both multiplier powers disappear and exponents match.
- 300–330. Irreducibility expands the first in dual shifts of the second. On torsion of order dividing Nm the sizes have a finite maximum and stay there under shifts and doubling. Apply the ultrametric sum inequality.
- 331–356. The maximum satisfies M⁴ⁿ ≤ Mⁿ times the coefficient bound. Split at one to obtain a uniform bound. Introduces the unit shift comparison via log convexity.
- 357–382. Index paired suprema by multiples of d=y−x−w. Periodicity closes the sequence and regrouping four factors proves log convexity. A strict initial increase would propagate forever.
- 383–414. Positive multiples preserve ample type. Torsion detection and boundedness give positive norm. To lower degree choose the initial size and its multiplier.
- 415–443. Choose a nonzero complementary function of quotient type. Solve E(u,−)=E′(s−x,−) by nondegeneracy. Clearing denominators puts u in torsion, and the chosen shifts cancel the extra phases.
- 444–480. Evaluate the translated product at s−u and bound complementary factors by their supremum. Take the supremum over s and cancel its positive square. Openness and scaling give eventual positivity of mB−A.

## Lib/Shimura/GoodReduction/GaussSums.lean | 1–478

- 1–26. Outlines the Hermitian action, finite kernels and real fourth powers after unfolding the Poincaré kernel.
- 27–54. Fixes normalization conventions and introduces a commutative star domain finite over the integers acting by complex linear operators.
- 55–82. The structure imposes lattice stability, positive Hermitian symmetry, adjointness, integral E and β plus its conjugate equal to one. Actions commute by ring multiplication.
- 83–110. A nonzero element divides a nonzero integer in the stated setting. Applying that multiple to a difference proves injectivity, hence invertibility in finite dimension. Specialize the canonical multiplier.
- 111–139. Define normalized shifts and the quotient of inverse lattice by lattice. A chosen representative lies in L exactly for the zero class.
- 140–170. The β adjoint condition gives the canonical Appell–Humbert data. Moving a across E turns duality into a trivial phase. Lattice shifts therefore compose exactly.
- 171–201. Changing representative by l contributes a shift by al, harmless under the fixation hypothesis. Rewrite the multiplier through star β. Positive multiples preserve all Hermitian conditions.
- 202–228. For nonzero a the determinant norm square computes the kernel cardinality and is nonzero. Introduces the character-weighted sum using negative class arguments.
- 229–255. Reindex by addition of y. Representative independence and composition give the eigenrelation after combining character factors. This identity permits the zero sum.
- 256–286. For q defined compatibly on every lift, scaling by group order N gives q to N² equal to one. Thus conjugation raises q to N²−1.
- 287–312. Write N²−1 as four squares. The quaternion matrix has right inverse negative transpose on N-torsion. Mixed terms cancel upon lifting, so reindexing quadruples proves equality. Lattice commutators exponentiate to one.
- 313–343. Shift the kernel index with the first argument to obtain the inverse factor. For paired adjoint arguments both factors cancel by commutation and adjointness.
- 344–369. With κ=c−star c the quadratic Gauss exponent changes by a lattice commutator. This ensures representative independence for the announced kernel expansion.
- 370–393. Representatives plus lattice vectors enumerate the divided lattice, and κ maps it bijectively to L. Regroup the summable kernel over finite fibres and separate the Gauss and Gaussian exponents.
- 394–421. The mean theorem assumes κ nonzero. Choose normalized volume transported from basis coordinates. Cocompactness gives finite quotient measure. Adjointness identifies starred matrices.
- 422–450. Positivity on κx gives an accretive Gaussian matrix with nonzero determinant factors. Skew-Hermitian Mκ gives a real fourth determinant power. Evaluate the normalized Gaussian integral.
- 451–478. Its nonzero integral guarantees integrability. Unfold the lattice sum, integrate finite translated Gaussians by invariance, cancel the conjugate determinant and invoke the Gauss fourth-power identity.

## Lib/Shimura/ThetaNormality/NormalGeneration.lean | 1–713

- 1–29. Introduces Schur orthogonality and proportionality for weighted orbit lattices. Good reduction supports generation of norm balls, powers and the rank comparison.
- 30–56. Establishes full lattice, positivity and multiplier conventions. The orthogonality result uses the previously established dimension-index identity.
- 57–86. A scalar identity will remove opposite weights. The finite family of dual vectors need only be permuted modulo L under translation. Constructs the averaging operator.
- 87–114. Composing a shift with a chosen representative gives a scalar times the permuted shift. Apply the same computation to the inversely shifted input to match both sides term by term.
- 115–140. Reindex to get commutation and hence a scalar operator. Evaluate and take traces of rank-one terms. The square dimension formula gives orthogonality. A unit annihilator implies unit quotient order.
- 141–170. For two nonzero finite families fix a nonvanishing evaluation and the finite quotient. Opposite weights multiply to an integral unit whose inverse is chosen per representative.
- 171–203. Insert weights into the orthogonality expansion. A maximal valuation among shifted evaluations divides all others integrally. It cannot vanish since the expansion would kill a nonzero function.
- 204–232. The ratio of the two maxima supplies γ. Integral quotients and invertible cardinality make the expansion preserve membership in a stable module. Apply in both directions.
- 233–262. Introduces the good reduction ball setting. Degree m forms evaluate onto the mth span power. Primitive integral scaling requires one unit coordinate.
- 263–285. Pull valuation scalars and powers through the supremum. Testing a scaled dual pairing on l/r gives inclusion in the original dual lattice.
- 286–310. Dual vectors are torsion so shifts permute the evaluation set without changing norm. Define a ball as restriction of theta space intersected with evaluation preimages.
- 311–346. Boundedness turns pointwise bounds into a norm inequality, proving shift stability. Good reduction in degree rʲ follows by multiplying the dual annihilator by rʲ.
- 347–375. For f of both lattice types, seek a scaled representative of g in the module containing the larger lattice’s dual translates. Treat zero g and reverse the dual inclusion.
- 376–404. The same unit annihilator suffices for the larger lattice. Singleton orbit proportionality gives equivalent membership in stable modules. Applying it to each ball identifies norms.
- 405–432. All shifts landing in M defines a stable module by the unit-valued composition phase. Shift by zero gives membership. A smaller norm then forces the scaling factor integral, handling radius zero separately.
- 433–460. With L₀ containing L/r, compare the rth power of the ball with that of fʳ. Split r as successor and begin submultiplicative inclusion by induction.
- 461–488. Products satisfy pointwise bounds. Reverse inclusion reduces to shifts by b of fʳ. The auxiliary product fʳ⁻¹ times shift by rb has their multiplier on L₀.
- 489–516. The dual inclusion puts shifts of the auxiliary product into the ball power. Multiplicativity gives matching norm, so a second application of the module criterion finishes.
- 517–547. Iterate the one-step equality at degree rʲ using powered data on both lattices. Prepare reduction by requiring a nonzero reference function.
- 548–575. The ball scaling formula specializes to the ball itself. Reduction assumes a finite module mapping onto it, surjective coefficient map and exact detection of strict norm drop.
- 576–603. The finite torsion-free ball is flat over the valuation ring and free by locality. Scaling gives complex span. Reduction descends through the map kernel and the transported basis spans its image.
- 604–635. A strictly smaller norm gives a maximal-ideal scalar times a ball element. Hence all basis coordinates reduce to zero. Lift coefficient relations to prove independence and compare ranks by flatness.
- 636–660. To test strict norm drop require points covering every dual class and primitive scaled evaluations. Choose denominators and unit witnesses. Every ball element then has integral values.
- 661–686. Scaling proves the forward implication. Conversely use a representative of zero and the module of strictly small evaluations there. Each shifted argument agrees modulo L with another representative.
- 687–713. Cross multiply against a unit witness to show all shifts lie in that module. Without strict norm drop orbit generation would include the original unit witness, a contradiction.

## Lib/Shimura/ThetaModuli/FlatClosure.lean | 1–948

- 1–31. Overview separates ranks at all power degrees from vanishing tests through a finite cutoff. The geometric target includes specialization to reduced fibres.
- 32–60. Standard monomials are those outside a monomial ideal. The proposed strategy obtains leading terms by determinants and spans by division.
- 61–88. Define a uniform cutoff over all monomial ideals and thetaRanks by square roots of preimage cardinalities. Fixed total degree has finitely many exponents.
- 89–117. Induct upwards on ideals. If one degree has too many standard monomials, every admissible larger ideal must include a new one there. Combine the finitely many resulting bounds.
- 118–148. imageMod is the module image in the quotient. IsCutOut imposes chart normalization, all prescribed ranks and bounded vanishing tests. Restricted support gives homogeneous forms.
- 149–174. In a fixed degree choose forms realizing each forbidden leading exponent after reduction with nonzero pivot coefficient. The reverse inclusion of images is immediate.
- 175–202. The reduced coefficient matrix is triangular with nonzero diagonal. Locality lifts determinant invertibility before arbitrary base change. Solve for coefficients and subtract the combination without changing quotient class.
- 203–231. A sufficient image rank forces trivial intersection with the kernel. Conversely extract a basis from spanning monomial classes and choose their exponents.
- 232–259. Within the tested degrees, relations coincide with relations among evaluations. Thus vanishing of every square evaluation minor detects dependence. Define a cofactor polynomial by first-row expansion.
- 260–283. One more monomial than the prescribed rank must be dependent modulo the ideal. The corresponding cofactor polynomial remains homogeneous.
- 284–314. Evaluation adds a row to produce a vanishing determinant. Leading exponents of nonzero reduced homogeneous forms in T form an additive ideal by multiplication with monomials.
- 315–342. Under reduction and cofactor inclusion assumptions, divide modulo I₀ to span by standard monomials. Choose σ independent ones there.
- 343–373. Independence supplies points with nonzero minor. Any extra standard monomial gives a cofactor with this nonzero coefficient and entirely standard support. Its leading term contradicts standardness.
- 374–396. Lift any finite relation to one common degree support. Independence forces an actual polynomial relation. Polynomial flatness trivializes it and projection returns the trivialization.
- 397–425. For joint field tests intersect T with the preimage of I₀ first. This T₀ permits division without presupposing that reduction of T is contained in I₀.
- 426–453. Division gives equal ranks in each field. Cofactors belong to T₀, so the cutoff bounds all standard counts. Homogenize arbitrary low-degree polynomials using Xc equal to one.
- 454–483. Joint injectivity kills coefficients of standard remainders in T. Divide first modulo T₀ and then modulo the mapped ideal to prove both inclusions. Apply the finite relation criterion.
- 484–514. IsCutOutAt quantifies over chart choices for the test systems and a separate target chart. The vanishing ideal intersects evaluations normalized by each nonzero c-coordinate.
- 515–542. Regularity transports transition coordinates along ring maps. The flat closure record begins by requiring an actual projective embedding.
- 543–571. Also require flatness, homogeneous values, reduced dense complex fibres, specialization to reduced fibres and total reduced density. Chart presentations specify surjectivity and compatibility on constants and points.
- 572–601. Check flatness on affine chart covers by transporting quotient flatness through the presentation isomorphism. Radical chart kernels imply reducedness by the same cover.
- 602–638. A point outside the closure would lie in a basic open disjoint from the family. Its polynomial then vanishes at all normalized representatives, so the defining section is zero.
- 639–669. A ring map killing a chart kernel factors through the affine chart and gives a point with specified base and transitions. Conversely lift such a point to evaluate the kernel.
- 670–699. In the stalk base change assume reduced source and base, dense complex points and finite base image. It suffices to test chart sections at all compatible lifted points.
- 700–735. Lifted points separate regular functions, detected on the chart spectrum itself. Membership in the chart is equivalent to nonzero c-coordinate. Evaluation therefore becomes normalized polynomial evaluation.
- 736–774. A generalization of p lifts to the stalk base change with bijective stalk map, transferring flatness. Form a reduced projective closure from nonzero vectors by pulling back the hyperplane bundle.
- 775–803. The local theorem assumes finite dense base subfamily, compatible dense representatives upstairs and chart presentations after each affine change. It identifies fibre ideals where the cut condition holds.
- 804–831. Choose test charts over the local ring. Its complex factorizations separate by density. The algebraic theorem applies using the stalk kernel test. Compare reduction to the fibre kernel by testing both against arbitrary quotient maps.
- 832–854. An evaluation killing the chart kernel yields a complex point with prescribed affine coordinates. Multiply its representative by the nonzero chart coordinate for the original homogeneous vector.
- 855–879. The global theorem assumes reduced base and enough specializations satisfying the cutoff data. Start with the reduced closure using just the finite dense base subfamily.
- 880–903. Projective embedding gives chart presentations after every affine change. At eligible geometric points the local theorem identifies kernels with intersections of prime ideals, proving reduced fibres.
- 904–926. Every supplied vector now defines a point by killing a chart kernel. Specialization and the stalk criterion give global flatness. The chart ideal test gives complex fibre density.
- 927–948. Pass reducedness to the specialization statement. Original dense points coincide with chosen points by projective separation, proving total density and completing the record.

## Lib/Shimura/ThetaModuli/PELThetaTori.lean | 1–1144

- 1–31. Introduces the PEL structure and programme for canonical coordinates indexed by the odd polarization kernel, with integral generation at good reduction.
- 32–60. Fixes finite adelic character, CM embedding and normalization conventions and announces the class laws.
- 61–88. xiForm multiplies the starred dot product by ξ. Padding requires integers spanning the full integer ring with a prescribed sum of norms.
- 89–120. PEL specifies β with conjugate 1−β, nonzero level, rank, padding size r≥3, kernel T, Lagrangian and degree bound. Level kills the tested power preimages of T.
- 121–147. Require odd kernel order, two character annihilator tests, r-torsion in the Lagrangian and paddings for one and β. Embeddings constrain the imaginary ξ and distinguish the base β value.
- 148–174. Level torsion contains T by testing exponent zero. Odd cardinality implies finiteness and rank has an inhabitant. Begins the good ideal conditions.
- 175–204. Goodness excludes r and kernel order and requires a prime, coprime shifted conjugates, level avoidance and a second place. The Picard laws impose parallelogram, β adjointness and diagonal reconstruction.
- 205–234. Project each class law individually, repeating the point for the last one. Introduces the archimedean polarization form.
- 235–263. Verify real bilinearity of the sum over CM places by expanding matrix and dot products. A polarized period map begins with a rational form matrix and real equivalence.
- 264–299. Require frame, period compatibility, real symmetry and positive E pulling back to the trace form. Density of integers and inverse multiplication show unit scaling preserves the finite character kernel.
- 300–326. On rational vectors the sum becomes the field trace. For a scalar Gram matrix identify the adelic form matrix by multiplying through by inverse frames.
- 327–355. Mapping the rational scalar expression to adeles and moving the conjugate transpose across the dot product gives the Fourier identity. Introduces the rescaled multiplier.
- 356–386. Rescale β by kernel order and subtract its integer half. Integral representatives of zero show Lagrangian containment in T. Normalize a rational lift by subtracting the chosen zero representative.
- 387–415. The frame class recovers the lift input. Transport integer multiplication via Q. ThetaTorus adds reflection, adjointness and the standard block action at the chosen and other places.
- 416–445. Define lattices over torsion subgroups, zero-class periods, the canonical multiplier and period images of rational lifts. The normalized lift of zero vanishes.
- 446–474. Injectivity detects membership by class and inclusion is monotone. To identify rational dual vectors with annihilators extend character tests from dense rational frames using openness of class fibres.
- 475–502. The Gram identity and unit cancellation equate trivial adelic pairing with integral E. Pass both ways using rational representatives and the annihilator hypothesis.
- 503–533. Integer multiplication preserves periods by linearity of frame class. For m nonzero divide rational representatives by m and cancel on real vectors to identify inverse lattices.
- 534–556. Injectivity of the period embedding and surjectivity of frame class transfer relative indices. Thus kernel order sends the lattice over T into periods.
- 557–583. Rescaled β preserves every intermediate subgroup lattice since its first term lands in periods and the other is an integer multiple. Odd order gives the conjugate relation.
- 584–613. Transport to real vectors to verify conjugate adjointness for E. Lagrangian self-annihilation and rescaled β stability give the canonical semicharacter on each smaller lattice.
- 614–645. A nonzero multiple takes every dual vector into periods, proving rationality. Remove the intersection with rational vectors to identify the full dual with the lattice over T. Its Lagrangian subset is discrete.
- 646–674. Equal frame classes are equivalent to period differences. For the phase comparison, pairing the β part after multiplying by kernel order and pairing a lift difference both give integers.
- 675–704. Antisymmetry makes the phase discrepancy −m₁+k m₂ with k the integer half order. Hence the phase depends only on class and sums of representatives prove character additivity.
- 705–731. Swapping arguments in E gives the negated character symmetry. To detect Lagrangian membership from squared characters it suffices to pair integrally with its entire lattice.
- 732–762. Write the order as 2τ+1. The order gives one integral multiple of E and the squared character gives the consecutive multiple 2τ. Subtraction and antisymmetry give integrality.
- 763–793. The Lagrangian lattice is its own dual, so the square dimension formula gives dimension one. Choose a generator and record theta membership and nonvanishing as a function.
- 794–819. Every function of the Lagrangian type is proportional to the generator. Its normalized translate by a torsion lift retains the period-lattice type since the lift belongs to the dual.
- 820–843. On the larger lattice the multiplier acquires a character twist. Opposite translation proves each coordinate is a nonzero function. Lagrangian shifts fix the generator, giving the zero coordinate.
- 844–872. To replace the chosen representative by another rational lift, their difference is a period. Rescaled β preserves this period and pairs integrally with a dual lift.
- 873–902. Thus the composition phase is trivial. Apply fixation by normalized period shifts to obtain representative independence. State the raw translation law with its multiplier and bicharacter.
- 903–928. Factor out the canonical multiplier, apply the normalized Heisenberg law and identify the summed rational lift as a representative of s+t.
- 929–952. Positive sign acts trivially. Negation preserves the Lagrangian theta type by evenness of the multiplier and simultaneous reversal of both form arguments. The generator line supplies one scalar.
- 953–979. Compute the negative coordinate with the negative representative. Expanding the shifts gives the same scalar for every index. The valuation argument uses torsion of both phase inputs.
- 980–1010. Kernel order clears the rescaled vector and each lift. Half phases are roots of unity so the multiplier and squared half phase have valuation one. On periods the multiplier squares to one.
- 1011–1035. At the trivial valuation the dual annihilator and r have valuation one. Every nonzero entire function has norm one because otherwise it vanishes at every torsion representative.
- 1036–1061. Entire functions have no zero divisors, yielding multiplicativity after zero cases. For any valuation the shift law and unit phase identify each coordinate norm with the zero coordinate norm.
- 1062–1089. At good reduction the coordinate span contains every dual translate by integral scaling, and equal norms give the reverse containment in the reference ball.
- 1090–1115. Orbit generation proves span equality. The Lagrangian contains r-torsion, so its lattice contains the divided periods needed for iterated normal generation. Choose a degree r function nonzero at z.
- 1116–1144. Trivial valuation and scaling place that function up to scalar in the degree r coordinate span. A common zero would send this positive power to the zero module under evaluation, contradicting its choice.

## Lib/Shimura/ThetaModuli/ThetaFamilyRigidity.lean | 1–622

- 1–30. Introduces rigidity over Noetherian local pullbacks and previews its implications for the polarization kernel and homomorphisms respecting pairings and level.
- 31–61. Recalls the normalized Picard pairing and the meaning of section lifts. The family specification asks for separation by level coordinates, without a universal property.
- 62–87. The family carries an abelian scheme, integer action, embedding, level section map and class laws. For each local base change the theta law supplies character data on the kernel.
- 88–114. Signature gives a Lie chart and rank-one condition, with smooth relative dimension separately specified. Affine base points agree if their structure maps and pulled level coordinates agree. Objects are base maps.
- 115–142. Pull back the abelian scheme and use the adjunction counit as the group base change. Smoothness follows from the second pullback projection before hiding both definitions.
- 143–169. Pull the embedding and level map to the object. The level sections project correctly. Transport the Picard identities along the linear equivalence on points.
- 170–190. To move powers of β−b across the pairing first treat one factor. The parallelogram identity at zero gives oddness even without assuming bilinearity.
- 191–220. Symmetry and the parallelogram identity give a second difference of zero for the adjointness defect. The β law and its odd transposed version settle b=0 and 1. Two-sided integer induction then power induction conclude.
- 221–250. Pullback of objects is composition. Lift the new projection through the old point equivalence. Cancelling the right pullback square proves the comparison square is cartesian.
- 251–276. Compose linear equivalences through family points to certify group compatibility. Functorial pullback gives the bundle and its powers, and projection uniqueness identifies level sections.
- 277–306. A full level structure injects all adelic torsion and extends the level map. For each complex specialization one profinite unit controls the scalar commutator on all coordinate sections of all powers.
- 307–334. Pullback composes the structure homomorphism. The logarithm at a point has scalar equivariance, a kernel killed by conjugate β−b, infinitesimal additivity and values, and naturality.
- 335–364. Quantify the log properties over points vanishing modulo square-zero extensions. Assuming the local structure kills β−b, choose the signature chart and read the unit coordinate after applying conjugate β−b.
- 365–397. Factoring the tangent action as a rank-one matrix puts its image on the Y line. The eigenvector identity gives scalar action, and a unit entry recovers the vanishing coefficient. Chart compatibility handles base change.
- 398–428. Repackage the five log fields as a conjunction. Translation by a full m-torsion point lifts on the m-th bundle power since the pairing transfers m to the point.
- 429–454. Pull full torsion sections to ℂ along a local map. Their nonzero annihilating orders become units already downstairs, so vanishing upstairs detects zero. Extend the pairing scalar by applying the map.
- 455–480. Choose two translation lifts downstairs. Composing each with pullback in either order gives proportional lifts by constancy. On pulled coordinates both composites pick up the same scalar product, transporting the commutator.
- 481–516. Rigidity requires constant functions and spanning of all sections on every Noetherian local pullback. Over any local ring choose theta constants and apply the family law to the object's own base change.
- 517–550. State the characteristic ℓ vanishing criterion. Universal triviality of pairing is required, whereas ℓ-power torsion need only hold after restriction to one nonempty affine scheme.
- 551–582. Read the point as a section. Pairing with the universal point gives a lift, so rigidity supplies a global annihilator prime to ℓ. Coprimality kills the restriction and smoothness with invertible order detects zero globally.
- 583–607. For a compatible linear map from a rigid pullback, reconstruct both bundle classes via β and the pairing. The local base makes the zero-section terms vanish, yielding class equality.
- 608–622. Odd kernel order and spanning identify the entire coordinate bundles under pullback. Level compatibility and equal base homomorphisms identify the base points. The embedding then forces equality of the projections.

