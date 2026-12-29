## Lib/Shimura/GoodReduction/MultiplicativeNorm.lean | 1–999

- 1–36. Frames multiplicativity via torsion shift bounds and expanding endomorphisms. Good reduction also needs a unit level and unit clearing the dual lattice.
- 37–73. Gives PEL and CM references, the normalization by the canonical multiplier and the action on points of finite order modulo L.
- 74–110. The translation commutator is the Riemann phase. Squaring the lattice multiplier gives one. Torsion phase valuations express sizes through translated values at zero.
- 111–142. Finite relative index makes division points torsion. Applying the inverse and multiplying annihilators proves surjectivity. Adjointness transports shifts through c/d for d conjugate to c.
- 143–175. Defines the pullback summed over the d-kernel. Differentiability and invariance under dL let lattice translations permute summands and preserve the theta space.
- 176–203. For dual a, fixed lattice shifts and a trivial phase identify shifts congruent to a on theta functions. The phase against each d-kernel summand is one.
- 204–241. Moves ca through the pullback as da and commutes it past the sum. Assuming both act trivially modulo L on the dual, cancellation transfers commutation to theta shifts.
- 242–275. Schur gives a scalar on theta space. States its kernel-order times quotient-mean formula and retrieves the diagonal mean and theta membership of the Poincaré series.
- 276–311. Evaluating at dx turns each summand into a translate. Translation invariance, finite integration and preservation of the diagonal mean compute μ. States cancellation for nonzero d-kernel z.
- 312–348. Invariance under cL makes the c-kernel sum lattice invariant. Commutation factors its nonzero value into a phase sum and a translated value, both nonzero.
- 349–382. Cancelling forces cz into the dual, then L. Bézout contradicts z nonzero. Negating the lattice index and comparing exponents conjugates the Poincaré series.
- 383–409. For distinct coprime conjugates acting trivially on the dual quotient, obtains two scalars and expresses them through conjugate means and kernel orders. Chooses a nonvanishing test.
- 410–435. Composing averages kills every nonzero z, giving conjugate(m)μ = 1. The determinant correction has norm one and real fourth power, hence μ⁸ = det(d)⁸.
- 436–466. The binomial expansion in the valuation ring bounds v(ζ−1) raised to the p-power order by v(p). A strict contraction eliminates the second branch of a maximum.
- 467–498. Subtracting the identity translated twice from its plain comparison isolates a phase-minus-one error. States the unit shift bound for p-primary kernel points under positivity and determinant conditions.
- 499–529. Reduces to B, derives v(μ) = 1 and takes ρ below one from v(p). Bézout chooses g with dg congruent to w and cg in L.
- 530–557. Integrality makes each phase a p-power root. Ultrametric summation bounds the error by ρ sup φ, and lattice periodicity replaces dg by w.
- 558–582. Surjectivity of d allows a supremum over all points. The square-root estimate gives constant one. Pullback preserves hermitian action.
- 583–609. States the descent penalty as inverse squared valuation of the kernel order. Reduces to the pulled form, outlines decomposition by kernel characters and commutes normalized translation with inverse pullback.
- 610–638. Translation by cL fixes the composite. Each character sum has an Appell–Humbert multiplier of order dividing twice the kernel order, with transformation law from its eigenvalue.
- 639–667. Expanding two sums uses constant one for the difference of kernel representatives. Character orthogonality recovers the original function times kernel order. Surjectivity and the cw bound finish descent.
- 668–695. On the finite-dimensional doubled theta space, takes evaluations where 2y−w has constant one. Starts the kernel inclusion needed to express evaluation at zero.
- 696–724. Midpoints with arbitrarily fine division lattices force vanishing at zero by continuity. Finite spanning gives coefficients. Opposite translations of f cancel its multiplier in the doubled space.
- 725–754. Normalized product evaluations give the two sizes. Bounding coefficients on finite support proves eventual shift bounds. Continuity of pullback at zero starts contraction.
- 755–786. Chooses c expanding enough to dominate doubling. Enlarges degree to a multiple of B and works on n-torsion containing w. Periodicity makes admissible constants factor modulo L.
- 787–818. Finite range supplies a common constant. Descent inside n-torsion and doubling yield a uniform penalty. Doubling over all degrees improves it to one and gives the reverse product inequality.
- 819–849. For expanding divisors of p-powers, chooses i congruent to n modulo p and iB above A. Coprimality makes c a unit modulo ni, giving a power congruent to one.
- 850–880. This power differs from its conjugate and both fix the scaled dual quotient. Divisibility gives p-primary torsion, and the determinant stays a unit. Applies the kernel bound.
- 881–909. Averaging the automorphy form with its pullback by i preserves the Riemann form. Symmetry, positivity, adjoints, integrality and the β identity verify hermitian action.
- 910–942. Unpacks goodness into units for the level and torsion order, a small prime and a second prime containing an element locally invertible at the chosen embedding. The torsion order clears the dual.
- 943–972. Transfers the dual condition to the average and reduces to expansion. Continuity of complex multiplication and a generator of a prime power with large embeddings yield small inverses.
- 973–999. Dividing powers of local units gives unit valuations at the required embeddings. The conjugate generator divides a p-power and is coprime to the original. The standard action computes the determinant valuation.

## Lib/Shimura/ThetaNormality/RiemannRelation.lean | 1–721

- 1–36. Introduces theta products, Riemann relations, maximal constants and rank preservation under reduction. Defines notation for lifts, coordinates, twisted shifts, norms and unit conditions.
- 37–70. Places generation in degrees that are powers of r and the one-variable identity in the literature. Sets finite indexing and the CM torus context.
- 71–103. Moving scalars across the pairing shows the integral action preserves dual torsion. Riemann tuples impose norm r and orthogonality. Doubling prepends pairs with first entry zero.
- 104–137. Defines the product at az+bw and states its twisted translation law. The weighted index sum identifies framed torsion classes of the lifted sum and t.
- 138–168. The lift discrepancy belongs to the period lattice, giving an integral pairing. Adjointness turns tuple equations into exponent sums and removes integral phases.
- 169–193. Combines the multipliers to χ(u)ʳ and phases to the pairing with t. Orthogonality removes the cross term and factor translations give the product identity.
- 194–223. For a rational period point, the rescaled β gives the phase argument. Compatibility of integral action with period points and classes shifts each index by a times the class.
- 224–256. States the two-product identity with shared weighted index and square-root index factor. Computes the degree-r dual lattice over r-torsion and inherits discreteness.
- 257–289. Establishes both products in a common theta space using Lagrangian containment. Addition of a rational representative permutes the dual lifts modulo the smaller lattice.
- 290–320. Twists the common Appell–Humbert datum by a phase and applies Schur orthogonality. The rescaled β identity makes the squared degree-r multiplier one.
- 321–350. Opposite shifts cancel phases and convert to the required indices. At zero the sign symmetry transfers maximal valuation from −u to u without dividing by a theta constant.
- 351–381. With r = k+3, unit torsion order and a nonzero maximal constant, formulates a pointwise product bound involving the largest pairwise minimum and common norm.
- 382–411. Uses tuples with entries (1,0) and matching index sums. Riemann’s relation reduces the estimate to individual terms in a valuation submodule. Min times max bounds the selected pair.
- 412–442. Remaining constants contribute powers of the maximum. Rewrites the products as normalized sizes and cancels positive powers of the maximum and exponential.
- 443–470. Chooses maximizers of the single value and paired minimum on finite torsion. Good reduction gives positive norm and nonvanishing of the coordinate vector rules out zero maximum.
- 471–497. Equal coordinate norms bound values. Multiplicativity gives product supremum ρʳ. Taking the supremum and cancelling yields the desired three maximal constants.
- 498–534. Lifts homogeneous polynomials by choosing coefficients over the same support. Defines strict smallness at c and identifies integral evaluations with the closed norm ball.
- 535–571. Surjectivity identifies the residue kernel. Homogeneity gives integral coordinates for form evaluations using a power of a unit coordinate. Dual representatives detect strict smallness by reduced vanishing.
- 572–599. To restrict vanishing to one chart, multiplies by a positive power of its coordinate to reach the next degree. Establishes positivity of the radius and homogeneity.
- 600–635. Multiplicativity scales norm and radius equally. Evaluation on all points reduces to vanishing on the chart. States the rank and level-point criterion under good reduction.
- 636–667. Identifies each scaled dual and the normalized chart ideal. Smallness tests membership. Lifting homogeneous forms prepares the semilinear reduction into the quotient.
- 668–692. Its span gives the homogeneous image and its kernel the strict ball. The reduction rank equals theta dimension, determined by the square root of the lattice index.
- 693–721. Through the exponent bound, level lifts represent every dual class. Lift forms, test smallness there and divide by nonzero chart coordinates. Defines the padding pairs.

## Lib/Shimura/Uniformisation/BallModel.lean | 1–996

- 1–32. Outlines analytic theta coordinates up to a common scalar, positive-line charts and a local determinant formula for an isomorphism returning a translated moduli point.
- 33–65. Lists signed frame and period conventions and the common parameter and fibre spaces. Points to Appell–Humbert sources and begins the signature argument.
- 66–98. Concentrates vectors at one infinite place. The period law and imaginary ξ reduce the Riemann pairing to the real part of the signed matrix pairing and imply symmetry.
- 99–132. Basis tests recover hermitian symmetry. Alternation and positivity with positive imaginary ξ yield positive definiteness. Introduces a Poincaré series to replace arbitrary generators.
- 133–171. Defines a connected open family with fixed frame, analytic periods, injective variation modulo complex-linear maps, constant form data and positive real part.
- 172–205. A nonvanishing analytic product stays nonzero near its parameter, forcing the scalar to be a unit. States analytic rescaling simultaneously for all coordinates and fibre points.
- 206–237. Chooses a nonzero diagonal Poincaré value and scalar multiples of generators. The period comparison identifies Lagrangian lattices, allowing a series indexed by the base lattice.
- 238–269. Positivity and analytic period dependence give joint analyticity of the sum. Constancy of the forms and reindexing identify it with the scaled generator.
- 270–300. Analytic torsion translations and exponential factors preserve the conclusion. Nonvanishing at the selected point ensures nearby units. Introduces the fixed-frame positive-line chart.
- 301–340. Builds the period map complex-linear in the parameter pair and real-linear in the source, defines positivity and the rank-one formula for reflection, and poses its recovery.
- 341–376. The fixed reflection vector is positive for H. Hermitian symmetry determines the covector. Subtracts a multiple of the positive line to land on the negative hyperplane, handling zero separately.
- 377–405. Expanding the remainder gives a strict real-part inequality. Defines the contribution of each infinite place with a special expression at the distinguished one and verifies linearities.
- 406–441. Evaluates these forms on the explicit periods. States existence of a common continuous form with positivity on the ball, prescribed alternating part and CM adjoints.
- 442–475. Sums the placewise forms. The frame gives hermitian symmetry. The distinguished term uses the strict inequality and other terms use positive definiteness at nonzero components.
- 476–505. A nonzero component gives positivity of the sum. Symmetric terms cancel in the alternating difference, leaving the polarization via imaginary ξ. Scalar conjugation proves adjointness.
- 506–540. Extends data off any nonempty set by retraction. Positivity forces injectivity and transfers along the inverse equivalence. Differentiating affine periods inserts the direction as (0,v).
- 541–572. Real dimensions agree. Expanding the reflection at a line of nonzero norm proves the period equation. States the analytic family construction on the connected ball.
- 573–608. Uses openness and a set retraction to define periods everywhere. Positivity and dimension give equivalences, and local agreement inside the ball gives their derivatives.
- 609–643. Carries the alternating and adjoint formulas to these periods. Computes the three CM actions and assembles the tori using inverse transport of the positive form.
- 644–675. Local differentiability gives analyticity. Testing linearity on the distinguished line forces the direction to equal its negative. Completes the family and starts coordinates via a normalized functional.
- 676–705. Splits off the positive line using a right inverse and matching kernel rank. Orthogonality reduces radial interpolation to a convex combination with weight t². Begins the block decomposition.
- 706–738. Product characteristic polynomials remove one copy of the scalar root. Ball points add inverse-period vectors to markings. Specifies Hecke translation by a positive similitude.
- 739–767. Multiplies frame on the right, rescales matrix and automorphy form by the positive rational inverse factor, and retains periods, analytic variation and positivity.
- 768–804. A fixed frame determines β. A positive reflection vector has nonzero first chart coordinate by negativity on the hyperplane. Normalization preserves its reflection and periods recover markings.
- 805–837. Defines the fibre action and base block scaled by inverse conjugate μ. Expresses the determinant in terms of roots for the base, marked fibres and remaining places.
- 838–874. Product and indexed determinants prove the formula. Equal root norms rewrite Lagrange factors. Splitting embeddings and erasing the marked conjugate root identifies the local polynomial up to its constant.
- 875–909. Packages zero, fixed-frame coverage and local linear realization of level isomorphisms with separable characteristic polynomial and prescribed reflection. States existence for each moduli point.
- 910–940. Constructs the chart at the positive reflection line. Negativity on its complement and star convexity supply a connected family. The level condition gives a similitude and identifies the marked root.
- 941–968. The marked eigenvalue is nonzero of prescribed norm. The similitude preserves the complementary block in conjugate coordinates. Removing that eigenvalue supplies the determinant comparison.
- 969–996. Both parameters stay in the domain near zero. The block formula intertwines periods with the scaled rational action, so reflections conjugate and the original marking congruence transfers.

## Lib/Shimura/Uniformisation/TorusModel.lean | 1–802

- 1–35. Surveys uniformization, torsion pairing, translation lifts, the canonical multiplier and matrix descriptions in both directions for polarized isogenies.
- 36–69. Fixes frame and period notation and the valuation-ring setting with complex fraction field. The object carries its group, bundle and level points.
- 70–97. A torus model records the chosen embedding, theta coordinates along the uniformization, integral equivariance, level lifts and equality of the kernel lattice.
- 98–130. Compares two target multipliers via a linear lift of a separating additive family. Killing the period lattice permits pullback of either coordinate system.
- 131–161. Dual translates of a nonzero coordinate span theta space. Correcting pulled coordinates by the exponential of the form difference gives sections of N regular on the required charts.
- 162–191. Density glues them in N tensored with inverse M. Compatible nonzero coordinates give nonvanishing on the lift. The zero-form theta function is constant along lines, forcing equal multipliers.
- 192–224. States uniformization and dimension recovery for a dense theta family killing the lattice. Chooses an auxiliary uniformization, Appell–Humbert data and a linear lift F.
- 225–249. A trivial difference class identifies pulled Riemann forms. Translation transfers trivial phases to the full target lattice. Nondegeneracy makes TF bijective.
- 250–275. Fourier characters and lattice span give injectivity of T, making F an equivalence. Testing against the dual family recovers the exact kernel and composition of jets transfers immersivity.
- 276–306. Transfers surjectivity and the universal lifting property through the equivalence, calculates the dimension and defines π as periods followed by exponentiation.
- 307–336. Lifts roots of unity by integrality. Sets closed simultaneous constraints on an exponent and its inverse. Each finite test family has one common order and a lifted primitive root.
- 337–363. Cyclotomic preservation gives mutually inverse powers on the finite family. Compactness handles all tests, and separation by the adelic character makes the exponents inverse units.
- 364–393. Rational periods agree precisely on equal framed classes. Defines the linear injective full torsion structure and reduces the pairing requirement to a commutator with frame and character units.
- 394–423. Converts the polarized Fourier character to the adelic form. Integral corrections pair trivially by dual torsion. Independence of rational lift computes every framed torsion point.
- 424–458. The dual description shows its quotient is killed by the torsion order. The theta law at the corresponding level point lifts translation and preserves the coordinate span.
- 459–487. Combines annihilation and translation lifting. For the multiplier, starts with the bundle class identity at β and verifies that the integral action preserves the lattice and lifts generically.
- 488–520. Pullback gives theta systems for scalar actions. The class equality identifies their multipliers. Expanding the semicharacter and cancelling two nonzero factors gives the canonical formula.
- 521–548. Sets two modeled objects over the same arc and states compatibility of period action with torsion through the matrix in the two adelic frames.
- 549–582. Local constancy and density extend the period relation to adelic torsion. States rational matrix realization of a linear homomorphism of nonzero multiplier.
- 583–616. Lifts ψ to F and uses equality of bundle classes to compare Riemann forms. Torsion annihilators recover rational images. Uniqueness of linear lifts gives integral equivariance.
- 617–645. Extends scalars by localization and uses density to identify F with a matrix. Nondegeneracy of the scaled form proves injectivity and invertibility. Complex linearity conjugates reflections.
- 646–679. Reads polarization equality through both period maps. Injectivity into ℂ gives equality of base maps. Packages isogeny, linearity, class multiplier and both actions.
- 680–709. In reverse, assumes conjugacy, an integral framed matrix and the inverse scalar-frame condition. Conjugacy makes the transported action complex-linear, and integrality preserves lattices.
- 710–741. The signed frame identity gives the scaled Riemann form placewise. Canonical multipliers then agree on the lattice. Pulls coordinates back and prepares exponential correction.
- 742–772. Corrected coordinates, lattice killing and translation lifts produce the additive morphism with required class. Dense images give surjectivity and the positive multiplier gives local quasi-finiteness.
- 773–802. Tests equivariance on a separating family and invokes the adelic torsion comparison. Restates the matrix isogeny together with equality of base maps.

## Lib/Shimura/Uniformisation/ModelExists.lean | 1–462

- 1–33. Poses reconstruction of a framed polarized period model realizing a prescribed full torsion structure over ℂ and fixes character and object conventions.
- 34–65. Takes the pairing unit for the identity embedding. Seeks the character of the pulled Riemann form evaluated using the scaled adelic Gram matrix.
- 66–96. Clears simultaneous denominators then divides the vectors by N to obtain N²-torsion. Translation lifts compute the same commutator via Weil pairing and Riemann phase. Redistributing N and adjoint gives the formula.
- 97–128. Character equality implies rational values up to integers. Trace duality applied to coordinate tests with inverse ξ constructs entries of β, using that ξ is nonzero.
- 129–163. Dense adelic tests and character separation identify the matrix. Density in real vectors and triviality of the difference character recover the polarization. States model construction from a compatible period map.
- 164–198. Appell–Humbert supplies theta data. Nondegeneracy makes β invertible, then so are its adelic image and right factor m. The Gram identity supplies frame m⁻¹ and period data.
- 199–235. Rational lattice coverage and injectivity of torsion identify the exact kernel, levels and full structure. To derive coverage from half-integral tests, quotients by the rational image and lifts halves using 2-torsion.
- 236–275. A half differs from the rational lift by a lattice element. Stability under halving would make ½ integral for a nonzero finitely generated image. Lifts the integral basis and extends the action real-linearly.
- 276–305. Multiples landing in the kernel show rational points map to torsion. Injectivity gives an integral-linear class map, represented by an adelic matrix.
- 306–331. Builds P from twice the lifts of the coordinate half-points and the real extension of the action. Decomposition using integral coefficients checks all half-integral inputs.
- 332–365. Lattice span gives surjectivity and the dimension count implies bijectivity. States the period equation from a rank-one difference and a distinguished eigenvector with nonreal β.
- 366–396. Solves the real and imaginary equations placewise for the transported complex structure. Away from the distinguished place it is multiplication by i. States full model existence.
- 397–426. Chooses a uniformization, mixed basis, signature chart and half-point lifts. Lattice coverage gives the equivalence Q. Basis tests show multiplicativity of G, making Q equivariant.
- 427–462. Extends the signature eigenvalue to all scalars and sums the rank-one equations on basis vectors. Recovers the torsion matrix and normalizes the covector to pair to two. Applies the period reconstruction.

## Lib/Shimura/ArcExtension.lean | 1–619

- 1–31. Surveys extension over an arc by reading sections as functions, computing lift commutators, scaling a finite family and taking a section of the graph projection.
- 32–65. Specifies the polarization and unit hypotheses for arbitrary-rank valuation rings, cites extension results and begins unpacking section components.
- 66–98. Recalls component regularity, transition equality on overlaps, zero outside a chart and units for frames. Sets the arc and complex comparison variables.
- 99–130. Smoothness and generic dominance give reducedness. Properness extends complex generic points, so a surjective section family separates. Entire theta coordinates in an embedding imply holomorphy.
- 131–161. Chooses a nonzero theta coordinate at each point and defines linear evaluation as its product with the section component. States the chart-independent characterization.
- 162–194. Transition factors cancel, proving the quotient formula in either direction and evaluating coordinate sections. A separating family upgrades chartwise agreement to injectivity.
- 195–225. Frame comparison for a translation lift makes evaluation intertwine it with a scalar multiple of the twisted shift. Packages evaluation with its component and coordinate formulas.
- 226–259. Adds injectivity and shift behavior along a uniformization. For two lifts on a tensor power their evaluated commutator is the scaled Riemann phase by twisted translation.
- 260–291. A coordinate nonzero at zero and injective lifts detect the scalar. Conversely evaluation reflects equality. States a common scaling and orbit nonvanishing result for stable section modules.
- 292–320. Chooses lifts and associated scalars using theta evaluation. A chart through the zero section allows the frame from opposite lifts to supply a unit.
- 321–351. Evaluates the composite at the chosen chart to obtain the unit product. Proportional orbit lattices give one scaling valid in each stable module. Chooses the sections and forms the orbit vanishing submodule.
- 352–380. Translation adds orbit indices and outside-chart components vanish, proving stability. Common orbit zeros would annihilate a unit coordinate. Lists hypotheses for extending maps.
- 381–415. Takes the full section module for lift stability. Lattice killing makes multiplication by n invariant under translating by a point whose n-fold lies in the lattice.
- 416–450. Generic evaluation and projection commute with the respective translations. States the section theorem for matching theta types and a Picard identity under multiplication by n.
- 451–485. The reduced closure of lifted points surjects onto A by properness and density. Obtains scaled sections nonvanishing on each orbit and a frame quotient formula from the class identity.
- 486–515. Assuming a common zero, chooses an orbit witness and compatible charts. Translation fixes the multiplication map. Forms a product of a frame component with an mth power.
- 516–544. Equality of regular functions follows from theta transformation at the dense lifts. Unit factors force the orbit witness to vanish, a contradiction. The sections define a projective map yielding the desired section and class.
- 545–569. States the homomorphism theorem for proportional theta types and parallelogram laws. Plans to construct a graph after increasing the degree by k with μ+k a unit.
- 570–594. Consecutive integers cannot both lie in the maximal ideal. The graph kills the lattice and the product embedding has matching theta type. Scaled dual translations lift using the pairing law.
- 595–619. Combines the two quadratic scaling identities, obtains a graph section and projects to the second factor. Cancels the added degree and checks additivity on the separating product family.

## Lib/Shimura/ThetaModuli/FamilyFromPoints.lean | 1–1110

- 1–34. Outlines extending linear systems in the same class by reciprocal local expressions and constructing an abelian theta family from dense points. Recalls chart conventions.
- 35–71. Specifies regularity, specialization and finite sums times a regular scalar defining local combination. States extension assuming combinations both ways on a separating family.
- 72–103. Refines the coordinate cover simultaneously for all indices. The new sections are regular sums of transitions times local coefficients, evaluating to w divided by the chart coordinate.
- 104–133. Separating points verify transition compatibility. The reverse expression writes one as a regular combination near each field point, excluding common zeros.
- 134–165. Pullback of the projective hyperplane preserves the original class and scaling restores w. Introduces extension of operations on theta tori by density.
- 166–197. Products of coordinate vectors describe product bundles. For flat proper groups specializes a given point to a reduced geometric fibre and uses openness of smoothness.
- 198–229. A nonempty smooth open spreads by translations over the algebraically closed field. Descends smoothness to the residue fibre and applies flatness and finite presentation on affine opens.
- 230–265. Identifies the ring fibre with the geometric construction through corresponding primes. States abelian scheme and module reconstruction from extended maps and separation globally and on fibres.
- 266–297. Builds separating pair and triple families using flat products. Checks identity, associativity, inverses via −1 and commutativity, and starts additivity of the action.
- 298–335. Scalar laws define modules on morphisms. Division on V and density show surjectivity of positive multiples. Uses the smoothness criterion and defines nonvanishing indices for level charts.
- 336–363. Modeling specifies the fibre theta coordinates. At the trivial valuation all vectors are integral with a unit entry, so the reduction theorem gives the complex cutout.
- 364–396. The Heisenberg law translates a torsion lift into an index shift with phase. Outside the Lagrangian, the squared character restricts nontrivially and has zero sum.
- 397–425. Diagonal coordinates exhibit a distinguished eigenline containing the difference of the shifted conjugate action and the scalar. States lattice killing for an embedded additive map.
- 426–457. Period translation rescales homogeneous coordinates by a nonzero factor, so embedding identifies its image with zero. Padding tuples meet both norm and orthogonality requirements.
- 458–490. Formulates the Picard relation with padded coefficients. Uses paddings at one and β, then prepares subtraction at z = 0 for coefficients of equal norm.
- 491–522. Cancels padding. The −1 comparison yields the parallelogram law. Comparing β with one gives adjointness, and −star β at equal inputs yields the diagonal identity.
- 523–554. Nonvanishing indices at the closed image of a local point choose simultaneous product charts. A ratio of four coordinates is designed to isolate the bicharacter.
- 555–584. Takes a product transition on the intersection. Evaluating the shift law at zero cancels common constants and recovers all bicharacters by regular functions.
- 585–616. With unit torsion order, constructs a regular Riemann coefficient. Two unit constants fill the weighted index deficit, and opposite shifts define the new doubled index family.
- 617–646. A transition on two zero-point bundles times the square-root index divided by group order gives the coefficient. Applies Riemann’s relation and states the map extension problem.
- 647–672. For separating pairs, seeks the reversed doubled tuple maps with the same total pullback class. Introduces the linear combinations and verifies the coordinates of known maps.
- 673–704. Pulls the regular coefficient to pairs in both directions. Reciprocal combinations give the target linear system. The Segre embedding of a power supplies all maps and projection identifies their total class.
- 705–734. Checks the initial padding pairs and states extension of addition and every integral action assuming an extended zero, unit group order and separating pairs.
- 735–768. Padding −1 against the zero tuple requires only projections and zero. The resulting addition, subtraction and padding actions suffice since extendible elements form a subgroup containing the spanning set.
- 769–799. Reduces the Picard laws to padded identities. With the group and module structures present, realizes each coefficient pair as the corresponding sum of scaled projections.
- 800–830. Density identifies extended maps with those sums. Pulling the class equality to any pair and cancelling common terms gives the relation. Introduces theta structure on local base changes.
- 831–864. Regular bicharacter functions evaluated at a local point satisfy the character and swap rules by separation. Lists the remaining lift, coordinate, unit and sum tests.
- 865–900. Signed translation commutes with base change. Regular transition identities follow at theta points by the sign and translation laws and extend by density. Lagrangian coordinates agree and the torsion order remains a unit.
- 901–929. Separation transfers the off-Lagrangian vanishing sum. The additive and scalar defects of chosen lifts lie in the period lattice, so level sections assemble into a linear map.
- 930–959. The base-change point equivalence yields a linear fibre map. Pullback projections identify its underlying point and allow the separating uniformization theorem to apply.
- 960–988. Pulls back the embedding and parallelogram law and transports separation, theta coordinates and lattice killing. Obtains fibre uniformization and dimension, then introduces local signature.
- 989–1014. Factors a local point through its closed-image stalk. The dense family checks signature by uniformized eigenlines and the unit hypothesis on the conjugate difference.
- 1015–1048. States family existence under the base embedding, unit, specialization cutout and index hypotheses. Uses the complex rank tests and specialized cutouts to obtain a flat closure.
- 1049–1078. Extracts separating pairs, level sections and zero. Extends addition and scalar action, obtains the abelian scheme and class laws, then uses lattice killing to linearize level sections.
- 1079–1110. Fibre uniformization forces relative dimension. Assembles theta law and signature. Equality of level data gives equality via the product embedding. The linear fibre map verifies modeled action and levels.

## Lib/Shimura/Deformation/TangentBound.lean | 1–860

- 1–33. Introduces agreement of two first-order deformations, Drinfeld lifting, descent through a lifted multiplication and the upper bound for deformations without constant directions.
- 34–66. Gives the pairing and base-change conventions, literature on first-order parameter bounds and the common reduction data over dual numbers.
- 67–97. Defines agreement by affine closed-fibre tests. A reduction is a square-zero quotient by the image of ε with the factorization property for these tests.
- 98–133. Constructs the quotient, checking the square-zero kernel and factorization. States annihilation by the characteristic, and by a β-dependent product under base factorization and residue vanishing.
- 134–163. Checks affine restrictions are infinitesimal. Smoothness gives characteristic annihilation. The tangent logarithm sends c multiples to zero and star β minus b kills its kernel.
- 164–194. States lifting for c killing target points vanishing modulo ε. Chooses affine source opens mapping inside étale charts of the common family.
- 195–226. Lifts reduced points locally by lifting chart coordinates. The factorization property gives agreement. Subtraction and pullback preserve it, and the target kernel is killed on the covering relation.
- 227–257. Relational descent yields an additive morphism with the specified action on agreeing pairs. The two closed inclusions agree, giving its reduction. Specializes to algebraically closed prime characteristic.
- 258–295. States linearity, reduction of kernel points and pairing equality for constant source. Computes f and its bundle class on the closed fibre via point equivalences. The linearity defect vanishes on reduction.
- 296–334. The characteristic kills the defect, so isogeny cancellation gives linearity. Reduction handles kernel points. For pairing descent through the characteristic cover, absolute Frobenius kills ε and scales Picard classes. States descent via finite local kernel tests.
- 335–365. With a nonzero, multiplication on the reduction is an isogeny. Surjective closed reductions preserve the relevant point sets, supplying finite fibres for f.
- 366–397. Obtains the lifted isogeny. On its finite kernel the map γ induced by a agrees with the zero-section projection modulo ε, hence splits into that projection plus an ε multiple.
- 398–428. Applying γ twice eliminates the second-order term and factors through zero. Thus a² kills the kernel. Factors F and cancels a on the reduction. Introduces logarithms of lifted torsion points.
- 429–458. Sets up deformations over k plus the dual of M and algebras C extended by linear maps M → C. Locality follows from the first component. Defines covariant maps of extensions.
- 459–491. Defines the reduction on spectra. Étale coordinates at a local closed point lift points with prescribed reduction. Constructs the map on spectra induced by scalar change.
- 492–519. Compatibility of first projection with scalar change proves naturality of lifts. Reduction to zero yields infinitesimality. Begins the rigidity argument.
- 520–550. Under spanning coordinates, factorization of the base, coprimality and the level condition, seeks equality with the constant deformation. Bézout gives nonzero a = star β−b. Begins division by f.
- 551–575. Pairing adjointness and the kernel hypothesis give vanishing by rigidity. Bézout and a²-torsion then kill ay. Two descents give a linear map reducing to one.
- 576–600. Checks pairing preservation. The difference of transported level sections vanishes on closed tests. The characteristic, products of a with base-kernel elements and the level ideal annihilate it.
- 601–626. The annihilator contains the unit ideal by coprimality, so the level sections agree. Records a nonzero local generator of the base kernel and a localizer congruent to one.
- 627–660. Records residue, coprimality and level assumptions together with logarithm scalar action, annihilation at zero, reduction to zero and behavior under change of algebra.
- 661–693. Adds point lifts and independence after taking the generator multiple and logarithm. States separation of directions by second components on torsion over finite local algebras.
- 694–726. Compares pullback along l with the constant deformation. Drinfeld lifts the conjugate factor times c. Division and rigidity reduce constancy to killing ker c. Defines evaluation into a finite local test ring.
- 727–762. Transports the point and an agreeing lift via evaluation. The localizer puts it in place torsion without changing the relevant logarithm. Both evaluated components vanish, so the annihilator kills the image.
- 763–794. States the rank-minus-one upper bound with goodness, rigidity, full-level specialization, fixed base and no constant direction. Extracts arithmetic witnesses for the torsion test.
- 795–829. Chooses logarithm and lifts. Generator multiples are infinitesimal. Lift differences have zero logarithm after multiplication, giving independence and the semilinear second-component map.
- 830–860. Verifies naturality by base change. Subtracting the lifted constant part on dual numbers yields an infinitesimal lift proving tangent vanishing. Supplies separation data to finish via the counting bound.

## Lib/Shimura/Deformation/TangentCount.lean | 1–501

- 1–31. Defines place torsion and its functoriality. Introduces the count bounding natural semilinear functions and the finite-field restriction on linear powers.
- 32–57. Composing an F-linear power with Frobenius makes the fixed subspace the roots of a separable polynomial of degree qi. Counting gives qi = q^d, and cancelling q determines i.
- 58–88. Two generators of the base kernel yield a map to a product finite by projection to a nonzero multiplication. Its finite kernel represents place torsion.
- 89–124. Monomorphism and factorization give a bijection with algebra maps, hence finite field-valued point set. Localization at the origin preserves injectivity and represents local points reducing to zero.
- 125–150. Descending through powers of a nilpotent generator of the augmentation kernel shows it generates the algebra. A power-of-X minimal polynomial allows all scalar dilations to lift.
- 151–181. A nonzero t has annihilator in the maximal ideal. Duality factors the residue map through multiplication by t. Iterated cofactor divisibility forces vanishing at the nilpotence bound.
- 182–210. Packages the local universal point, specialization to the tangent line, nonzero infinitesimal parameter, nilpotence and divisibility, and lifting of all scalar tangent vectors.
- 211–244. Assumes a nonzero base-kernel element, compatible tangent eigenline and a local parameter bound by reduction fibre size. Represents L(1) by a dual-number map whose reduction gives the origin and whose dilations realize L(a).
- 245–274. Gets nilpotence bounded by the zero fibre. Injectivity identifies quotient and origin maps, proving divisibility. Nonzero L(1) forces nonzero ε coefficient. Dilations agreeing on the algebra generator lift the whole line.
- 275–310. A point over B lifting L(a) comes from an endomorphism scaling the parameter modulo its square by a. Naturality yields the coefficient ratio aⁱ using nonzero residue of the cofactor.
- 311–342. Over a finite local algebra subtracts the constant residue point. The difference factors through u, so naturality and vanishing on u and field points imply vanishing there.
- 343–373. States the separation criterion using field values and coefficient tests in positive q-power degrees. Assumes natural semilinearity, tangent vanishing and separation by finite local points.
- 374–408. A putative leading term cannot be linear by tangent vanishing. Addition and scaling of lifts make the power F-linear. Its positive q-power exponent contradicts the coefficient tests.
- 409–441. Cofactor divisibility and nilpotence kill the universal value, hence separation gives zero. States the dimension theorem for good reduction with a full-level lift.
- 442–474. Gets the parameter from the reduction count and tangent eigenline. Dual functionals extract coefficients. Nonzero nilpotence exponents imply surjectivity, so kernel size times q^d equals q^n.
- 475–501. Nonzero parameter powers require j < n−d and the parameter itself gives positivity. Field values and coefficients for 0 < j < n−d define an injective map into dimension n−1.

## Lib/Cohomology/Hodge/GrothendieckSymbol.lean | 1–1068

- 1–29. Introduces relative symbols on affine space, transformation, product and local multiplicity classes. The finite-support formula uses excision and Mayer–Vietoris.
- 30–62. Describes field complements, separation by ideals, Hodge tests, square-zero extensions, exterior coefficients, charts and the Ext interpretation. References fixed-point and point-class sources.
- 63–93. A map killing the kernel of a rational point factors through it by subtracting its scalar value. Defines cutting out a locus uniformly on all test algebras.
- 94–130. Separation keeps distinct field points distinct after extension. Fieldwise failure of the cutout predicate means no field map kills the ideal, precisely unimodularity of the tuple.
- 131–163. Introduces determinant cocycles via linear forms witnessing value one on the base part of a tuple. Defines the relation as a subfunctor of pairs.
- 164–200. Naturality transports the dot product equation. Unimodularity after projection supplies a witness. The cochain multiplies a natural form by the determinant of witness rows.
- 201–230. Replacing a column by the row evaluations gives a signed minor sum equal to one coordinate times the determinant. Applies this to a zero-bordered matrix to kill boundaries.
- 231–266. The alternating sum vanishes and descends to the cokernel. Wedging infinitesimal components defines volume and its determinant cocycle gives the symbol. Specifies coordinate-induced relative maps.
- 267–300. A unit among matrix combinations of the base tuple lifts to a unit in the ideal generated by the square-zero entries. Defines the pulled symbol on the unimodular locus.
- 301–331. Witnesses on the subfunctor define additive fractions of arbitrary exterior forms. States change of denominator along a matrix with numerator scaled by its determinant.
- 332–360. Multiplies witnesses by the transported matrix. The dot product remains one. Converts scalar action to pullback of cocycles and compares determinants by multiplicativity.
- 361–389. Completes scalar transport through the wedge. Replacing one identity column and using an everywhere-unimodular basis vector kills fractions whose coefficient is a multiple of a denominator entry, hence in the ideal.
- 390–421. For the transformation law, takes determinants after passing to the quotient by the denominator ideal. The differential matrix congruence and determinant condition control every minor.
- 422–460. Wedge basis expansion kills the numerator difference termwise. Relative generators identify coordinate-induced maps as symbol pullbacks. Applies the law where an entry of the base tuple becomes a unit.
- 461–494. Starts the product formula. Moves the degree-one cocycle to the relative short exact sequence, obtaining a form on the unimodular locus whose boundary is the symbol.
- 495–524. A single witness inverts the base component and gives the differential quotient on a chain with the correct boundary. Defines coordinate append and the union of the two unimodular opens.
- 525–553. Either factor generating the unit ideal suffices after appending. Restricts witnesses to have last component zero unless the last coordinate is unimodular.
- 554–584. Appending zero or using the full tuple gives the required witness. Tensoring with a relative generator ignores differences where that generator vanishes. Introduces first-coordinate projection.
- 585–618. Off the last unimodular locus, discarding the final zero entries leaves witnesses for the first tuple. Defines a natural splitting into those chains tensored with the last relative generator.
- 619–649. Splitting commutes with witness reindexing. Defines the signed determinant tensor cochain with the truncated rows and the last free generator. Begins its boundary comparison.
- 650–683. The desired lift of the tensor boundary must multiply with the one-form to yield the full determinant cocycle. Laplace expansion along the last column computes the boundary with sign (−1)^d.
- 684–712. On a unimodular last coordinate the one-form supplies the missing wedge factor after scaling. Otherwise the witness determinant vanishes. States multiplicativity in characteristic zero.
- 713–740. Replaces the degree-one symbol by its boundary. Splitting chains pulls the signed tensored class back to y. The determinant tensor lifts it through the exact sequence and produces z.
- 741–774. Evaluates z by the boundary calculation. Moving the connecting class through the cup factor gives the parity sign, handled in total Ext. Comparing on witnesses identifies the appended symbol.
- 775–809. Restates multiplicativity with the explicit inclusion of the relative locus. Starts étale chart excision using a section into the square-zero extension.
- 810–837. The universal chart point and projection give a comparison for the some-unit locus. Density and excision prove cohomology equivalence. Introduces independence of the defining functions.
- 838–871. Quotient tests identify the two ideals. Expresses f as Mg. The Leibniz rule gives the differential congruence modulo that ideal, so transformation with M twice and scalar one suffices by injectivity.
- 872–904. An open monomorphism and neighborhoods inside U cover field points. Zariski descent gives cohomological density, hence excision. Records contravariant composition and zero-map behavior.
- 905–936. Defines a local symbol by equations, the complement inclusion and multiplicity times a symbol pullback. Ring maps preserve the description. Defines point sums by such chart presentations.
- 937–968. Defines the point class by choice, with arbitrary fallback if multiplicity one is unavailable. For separated X, the open complement and excision produce a multiplicity-one class given chart equations.
- 969–995. Intersects the two charts and transports both symbol descriptions. Equality for two cutouts gives local equality up to multiplicity, and injective excision promotes it to the supported classes.
- 996–1028. Concludes independence for multiplicity one. Inducts over finite support, with empty quotient map zero. Excision obtains the singleton contribution agreeing off the remaining points.
- 1029–1068. The triple exact sequence supplies the remainder. On a chart for one support the other summand restricts to zero by fieldwise separation and complement inclusion. Applies the singleton formula and induction.

## Lib/Cohomology/Hodge/DiagonalClass.lean | 1–282

- 1–35. Introduces the diagonal class relative to the off-diagonal. Distinguishes the equality predicate defining equations from its complement for relative cohomology. Recalls the atlas, chart and test conventions.
- 36–67. Excision along a chart considered inside its image is a cohomology equivalence because every point there comes from the chart. Introduces lower-degree vanishing.
- 68–102. Pullback to the chart’s universal point and the some-unit locus transfers depth vanishing below d. Packages both projections landing in one chart and the multiplicity-one coordinate-difference description.
- 103–131. Localizes the product chart where equality is detected by equal coordinates. Tensor inclusions followed by localization describe each half of its coordinate tuple and the point.
- 132–165. The inverted element ensures the differences cut out equality. All diagonal pairs from the original chart invert it. States gluing from finitely many charts covering diagonal field points.
- 166–200. Excision prescribes each local class, then functoriality gives the symbol at all chart points. Uses a collection of subcharts closed under intersection for gluing.
- 201–232. Restricts coordinates to get lower vanishing. The off-diagonal and charts cover field points. On an overlap both equations cut out equality, so symbols agree. Uses chart injectivity to compare restrictions.
- 233–257. Finishes the overlap comparison. Gluing gives the prescribed local classes. In characteristic zero chooses near-diagonal charts from a finite atlas.
- 258–282. Coverage gives a global relative class. Expresses each chart point as a pair. Injectivity identifies representatives with the induced maps. Ring-map compatibility of differences transfers the local symbol.

## Lib/Cohomology/Hodge/Kunneth.lean | 1–363

- 1–36. The required characteristic-zero result is additive generation of product classes. Introduces Hodge tests, total Ext, exterior multiplication and the two-factor Leray–Hirsch strategy.
- 37–67. Encodes represented classes by reindexed signed form coordinates. Tensoring with a basis expands nested finitely supported families into subset-pair coordinates over the tensor algebra.
- 68–99. Degree-zero composition and Yoneda identify the cross product at a pair of test maps with multiplication of the two transported forms. States the represented basis property.
- 100–131. Takes a scalar-tower basis. The candidate coproduct test uses tensor product of algebras and disjoint index sets. The two inclusions send basis vectors into their blocks.
- 132–162. Extends maps uniquely via the tensor algebra and basis images. This identifies the product of represented functors. Wedges of disjoint images give the combined basis up to sign.
- 163–191. In signed coordinates compares Leray–Hirsch with the tensor equivalence on single generators. Scalar inclusions multiply to the pure tensor and the product evaluation finishes the square.
- 192–223. For a balanced coefficient endomorphism, bifunctoriality moves the action between factors. Naturality of total classes and composition transfer this to cross products.
- 224–255. Dévissage in the first factor gives a bijection for the form basis. Reindexes the same finite coefficient families instead by a homogeneous cohomology basis and starts comparing on generators.
- 256–286. Identifies scalar multiplication as a coefficient map. Bilinearity gives balance, so both descriptions agree. States the degree-by-degree external-product spanning result.
- 287–313. Restricts to the dense charting subfunctor. Universal points realize charts by tests and yield the closed-class induction. Introduces multiplication by homogeneous basis elements.
- 314–338. A second dévissage gives surjectivity onto total classes on the dense product. Restriction is injective. Uses linear and direct-sum induction to reduce to homogeneous generator pairs.
- 339–363. Lifts each factor from the charting locus. The natural square for products and compatibility of cup pullback identify each restricted cross product. Only terms of total degree n contribute, giving the additive closure claim.

## Lib/Cohomology/Hodge/FixedPointFormula.lean | 1–1041

- 1–33. Introduces reduced coincidences, tangent-polynomial ratios and the first-factor scaled graph. Plans the weighted diagonal pullback and product of a point class with one from a curve.
- 34–69. Recalls Ext coefficients, chart and tangent hypotheses, point multiplicities and tensor pairing. Distinguishes the imported diagonal and Künneth results and lists sources.
- 70–103. Defines constancy of a coincident dual-number point by reduction and reinclusion. A coincidence set requires this globally, lists rational solutions and covers every field solution.
- 104–137. Under algebraic closure and target separation, obtains a coincidence ideal on each covering chart. Noetherianity and the Nullstellensatz yield finitely many chosen rational points on minimal components.
- 138–168. Each chosen point is a solution. A field solution lies over a minimal prime. Constancy kills tangent coordinates, so Nakayama gives a colon element outside that prime. Primality forces factorization through the chosen point.
- 169–199. Defines the Jacobian ratio by a determinant and the tangent comparison in every target chart. Jet directions evaluate duals into dual numbers. States the full-coordinate assertion for injective jets.
- 200–229. A square-zero projection and openness place the jet inside the chart. Étale uniqueness determines a tangent lift from its base and infinitesimal coordinates.
- 230–256. Directional evaluation gives maps with a common base. Their coordinate map is linear, injective by uniqueness and jet injectivity, then bijective by equal dimensions.
- 257–286. Represents an arbitrary tangent point in the chart and matches coordinates via the equivalence. Uniqueness gives the direction and chart injectivity identifies representatives. Extracts the range statement.
- 287–315. Extracts the linear coordinate equivalence. For the tangent polynomial sets up the Jacobian comparison using du = dc composed with B and invertibility of 1−B.
- 316–345. Nonvanishing at one gives S = 1−B invertible. A source chart covers all tangents and target coordinates identify dc with D. Conjugates (1−tB)S⁻¹ by D and computes the determinant quotient.
- 346–378. Evaluates the conjugate on chart differences using N(−Sφ) = t(φ−Sφ)−φ. Starts coincidence constancy by deriving injectivity of 1−B.
- 379–410. Injectivity of dc makes a coincident direction fixed by B, hence zero. Evaluation at zero factors through reduction. Introduces the local calculation of the scaled pullback.
- 411–440. Defines the graph by scaling the first infinitesimal component and defines the constant map. The determinant cocycle, relation and relative chains agree under field extension.
- 441–471. Openness and equality after base projection transfer membership to the scaled graph. Introduces a chart isolating one solution ζ and an ideal cutting out coincidences.
- 472–499. Constancy and chart injectivity kill the tangent part. Nakayama produces a colon element nonzero at ζ. Any field point killing the colon would factor through ζ, forcing the colon to be the unit ideal.
- 500–533. Transports chart expressions by naturality. On the complement of the coincidence set the ordinary pair avoids the diagonal on fields. Separation and openness transfer this to the scaled pair.
- 534–559. States the error term for chart coordinate differences f and section ν. The tangent matrix Q compares scaled and ordinary differences on all dual-number lifts at ζ.
- 560–586. Projects the section onto direction j over ζ. Applies the tangent comparison to coordinate i to kill the error. Begins the local multiplicity statement for a diagonal symbol.
- 587–614. Assumes the point cut, kernel containment and chart exclusions. Poses equality with m times the symbol of f, obtains Q from the Jacobian ratio and prepares a universal section.
- 615–647. Pulls back along a cohomology equivalence. The scaled image lies in the symbol neighborhood with differences F lifting f. A unit component below remains a unit upstairs.
- 648–677. Naturality identifies the two pullbacks. Base change carries the local symbol identity. Applies the transformation law with identity on base coordinates and Q on infinitesimal ones, using kernel containment and det Q = m.
- 678–707. Moves the scalar through pullback. States simultaneous existence of a relative weighted point sum and the absolute scaled-graph formula for one diagonal class over all indicated extensions.
- 708–737. Takes the supported diagonal class and restricts the scaled pullback to support in s. Forgetting support commutes with base change and pullback. Chooses the target symbol neighborhood.
- 738–768. Shrinks the source chart away from other points. The target coordinate differences cut out coincidences, contain the point kernel in their span and thus cut out the selected point.
- 769–800. Checks the complement inclusion and applies the local multiplicity lemma. Extracts the absolute fixed-point formula and outlines the constant-map specialization.
- 801–830. Specializes at t = 1 using Q = 1. The identity paired with a constant has a singleton reduced coincidence set, giving its supported class and diagonal pullback.
- 831–863. Composes with the given map to pull back a point class to a sum over the reduced fiber. Separates out singleton existence, a common diagonal class and the fiber formula.
- 864–897. For points agreeing on all affine functions, represents the one-point functor by (k,0). Projectivity settles positive degrees. In degree zero expresses pullback by composing representatives.
- 898–933. Evaluates form coordinates on (A,0) as affine functions. Künneth reduces equality of point classes to products, where naturality compares restrictions of the first factor.
- 934–971. Introduces products with a curve point. Cup naturality and relative free group extensionality identify pullback at a pair with the two pullbacks multiplied along the diagonal.
- 972–1005. Chooses multiplicity-one classes for both coordinates and local equations on their charts. Appending the curve equation in the tensor ring cuts out the product point, giving a local symbol.
- 1006–1041. Uses the union of the two pulled-back complements. Outside the product chart one coordinate gives a neighborhood in this union. Excision, cup naturality and symbolClass_succ identify the supported classes. Forgetting support gives the product formula.

## Lib/Cohomology/WoodsHole.lean | 1–294

- 1–29. Outlines the weighted vanishing argument by diagonal pullback, cross products and coefficient extraction. Recalls the Ext definitions on algebra and module test objects.
- 30–59. Summarizes the valuation-ring base changes, Woods Hole hypotheses and local weights. Records the limits of the comparison claims and the role of projective-space point classes.
- 60–95. Places the vanishing implication in the literature without a trace computation. Injectivity of polynomial evaluation over an infinite field extends coefficient extraction to a linear functional on all functions.
- 96–126. Base change respects products by coefficient compatibility. Cup naturality identifies the scaled graph pullback of a cross product with the diagonal restriction, scaling the first pullback.
- 127–157. Seals Ext and states weighted vanishing on degree-d classes of the target square for arbitrary pair-cohomology functional and coefficient extractor. The pullback condition applies when h ≤ d.
- 158–187. Names the base-changed pullback Φ. Inducts over the additive closure of products. For a generator expands the Hodge–Tate map as signed, binomially weighted cross terms along the diagonal.
- 188–214. Rewrites the hypothesis on the finite support. Scaling supplies tʲ, so only weight h survives when present. The remaining functional M kills the weighted sum by linearity. Introduces woods_hole.
- 215–243. Assumes proper target, projective source, dimension-d atlases and conditional vanishing. Takes the coincidence data with P(1) nonzero. Independence on the range of point classes gives a functional normalized to one.
- 244–269. Chooses coefficient extraction and Φ. Tangent-polynomial lemmas give P(t)/P(1) and constancy of dual coincidences. Reducing a coincidence places it in S for the finite-chart argument.
- 270–294. Constructs the coincidence sets for each index by separation and chart coverage. Identifies S with their finite dependent sum. Substitutes the diagonal formula into weighted vanishing and evaluates both functionals.
