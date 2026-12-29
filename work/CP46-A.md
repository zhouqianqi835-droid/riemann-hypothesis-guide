## Lib/Shimura/GoodReduction/MultiplicativeNorm.lean | 1–999

- 1–36. The overview reduces good reduction to kernel shift bounds and descent. It separates the unit conditions on the dual lattice and level.
- 37–68. Literature and conventions specify torsion sizes with exponential correction, finite-order multipliers and normalized shifts for the hermitian action.
- 69–98. Lattice preservation gives the torsion action. Shift commutation carries the Riemann phase and lattice integrality gives multiplier order dividing two and ampleness.
- 99–132. Torsion phases have valuation one, identifying sizes with translated evaluations. Relative index kills the division quotient, so inverse images of torsion are torsion.
- 133–160. Adjointness intertwines shifts through c composed with inverse d for d conjugate to c. Average the pullback over the d-kernel.
- 161–189. The pullback is fixed under dL. Summation makes it lattice invariant and differentiability persists. Dual shifts need compatibility modulo L.
- 190–219. A lattice difference contributes trivial phase by duality. Replace a by ca, pass through pullback as da, commute through each term and replace da by a.
- 220–248. Restrict the average to theta space, cancel the nonzero multiplier to commute with ordinary theta shifts and apply Schur for a single scalar.
- 249–276. The scalar also equals d-kernel order times a quotient mean. Take the Poincaré series in its second variable as test function.
- 277–302. Evaluation at dx produces translates of K(dx,cx). Periodicity permits summing means, and surjective pullback preserves diagonal mean one.
- 303–334. For a nonzero d-kernel class the translated function is cL-fixed. The c-kernel sum is therefore invariant under every lattice shift.
- 335–360. A nonzero sum forces both phase sum and translated value nonzero. Cancellation gives dual membership of cz, then lattice membership, contradicting z nonzero by Bézout.
- 361–389. Negating the lattice index and using adjoint symmetry identifies the conjugate kernel. The theta identity asks for agreement with det d after eighth powers.
- 390–421. Compute both scalars via conjugate means and kernel orders. Compose on a nonvanishing theta value, cancel all nonzero classes and deduce conjugate mean times μ equals one.
- 422–452. The normalized scalar has norm one and real fourth power by the imported mean theorem, giving eighth-power equality. Binomial divisibility bounds deviations of p-power roots.
- 453–485. Strict contraction eliminates the second maximum branch. Subtract two shifted theta identities to isolate a sum weighted by phase minus one.
- 486–514. Positivity reduces the kernel bound to degree B. The determinant makes μ a valuation unit and the p-power root of v(p) supplies strict contraction.
- 515–543. Bézout constructs g with dg congruent to w and cg in L. The p-power torsion hypothesis makes each phase a root of the required order.
- 544–570. Bound the ultrametric error by the factor times the supremum. Surjectivity of d and shifted-product square root bounds give the maximum inequality, hence constant one.
- 571–599. Pullback preserves hermitian action by commutation and injectivity. Descent costs the inverse squared valuation of kernel order under positivity of the degree difference.
- 600–629. Inverse composition is cL-fixed. Character sums twist the multiplier by inverse-image class with order dividing twice kernel size.
- 630–654. Translation eigenvalues certify membership in degree B. Expand the product of sums, use unit characters and apply the doubled-degree kernel bound to differences of representatives.
- 655–684. Character orthogonality recovers kernel order times the original function. Surjectivity transfers the cw bound. Eventual bounds use evaluations in degree two B.
- 685–711. Midpoints of w and inverse lattice points lie in the test set. Arbitrarily fine mesh forces vanishing at zero and finite dimensionality gives a finite evaluation expansion.
- 712–737. The symmetric product cancels the arbitrary multiplier. Its normalized evaluations are products of sizes, bounded by the shift condition and maximal coefficient valuation.
- 738–764. Choose a small right inverse by continuity and openness of positivity. Fix the cost from this one kernel independently of degree and torsion point.
- 765–792. Dominate A by a multiple of B. On n-torsion the sets of acceptable constants factor through a finite quotient, giving a common eventual bound.
- 793–824. Descent on stable n-torsion supplies doubling. Doubling again across degrees improves the uniform cost to one, giving reverse submultiplicativity by differences of points.
- 825–854. Choose large i congruent to n modulo p. A positive power of c is one modulo ni by finite quotient units and differs from its conjugate by coprimality and nonunit status.
- 855–885. Both powers fix the enlarged dual quotient. Divisibility by c gives p-power torsion and the determinant stays a unit. The final section averages over multiplication by i.
- 886–915. The average preserves the Riemann form. Verify hermitian symmetry, positivity, adjoints and integrality and state the two good-prime consequences.
- 916–943. Extract level and torsion units, strict p bound and conjugate β unit difference. Distinct maximal primes supply t, and dual torsion order kills the dual quotient.
- 944–973. Transfer the dual bound to the average. Continuity reduces expansion to small inverse embedding coordinates. Principalize a prime power with large embeddings.
- 974–999. Transfer local units by divisibility. Use the conjugate generator for expansion. The β differences give coprimality and standard determinant factors are units witnessed by t and the β difference.

## Lib/Shimura/ThetaNormality/RiemannRelation.lean | 1–721

- 1–36. The introduction connects reduced theta-vector ranks, the Riemann identity and maximal constants, fixing torsion lifts, integral coordinates and norm conventions.
- 37–70. The literature discussion limits normal generation to powers of r and identifies Schur orthogonality as the analytic input for CM coefficient tuples.
- 71–103. Move integer action across the form to preserve dual torsion. Riemann tuples have first-column norm r and cross sum zero. Doubling adds zero first entries.
- 104–137. Define the theta product at az+bw. For the combined shift law the weighted torsion equality passes to frame classes by linearity.
- 138–168. Lift differences lie in the period lattice and pair integrally with y. Adjointness converts tuple equations into norm and mixed exponent identities.
- 169–193. Exponentiation removes the integral phase discrepancy. Multipliers multiply to the rth power and the mixed terms vanish in the product of translations.
- 194–224. At a rational period point, rescaled β preserves dual membership. Apply the coordinate law to each scaled vector to shift indices by a times its class.
- 225–254. Matching weighted indices give the Riemann relation with square-root relative index. Multiplication by r identifies the required dual lattice over r-torsion.
- 255–281. Inclusion in the Lagrangian gives discreteness and factor transformation laws for a common theta space. Choose lifts of all dual classes.
- 282–306. Addition of the representing class permutes lifts modulo the smaller lattice. Apply Schur orthogonality for the phase-twisted Appell–Humbert datum.
- 307–331. The β phase identity gives multiplier power 2r equal to one. Opposite rational translations cancel phases because the weighted indices agree.
- 332–359. Sign symmetry transfers maximality from minus u to u. The next estimate compares the best pairwise minimum with the largest constant.
- 360–389. Write r as k+3. Use unit first coefficients and complementary indices s and ro−s with zeros so the total agrees with constant index o.
- 390–419. Apply Riemann at w zero. Valuation submodule closure handles the weighted sum, and min times max bounds the selected pair by best times top.
- 420–445. Recover the size by removing exponential powers. Unit group order and nonzero maximal constant allow cancellation of all common positive factors.
- 446–477. Choose both maxima by finiteness. Nonvanishing of the theta vector makes top positive and equal coordinate norms bound each evaluation after exponential correction.
- 478–511. Multiplicativity gives the product supremum ρ to power r. Cancel it to prove the desired maximality. Lift homogeneous polynomials coefficientwise by surjectivity.
- 512–541. Smallness means strict norm inequality in degree r to power j. The homogeneous evaluation range is the corresponding closed norm ball by the form span identity.
- 542–571. Field reduction detects strict valuation via the maximal ideal. Homogeneity transfers integral coordinates to all forms, with a unit coordinate power supplying normalization.
- 572–600. To restrict tests to chart c multiply by a positive power of its variable to reach the next degree. The original evaluation lies in the required ball.
- 601–627. Multiplicativity scales both sides by the same positive factor. Vanishing outside the chart is automatic, giving the chart criterion used for reduced ranks.
- 628–656. Identify the scaled dual via torsion preimage. The intersection of normalized point kernels detects small integral lifts by homogeneity.
- 657–687. Semilinear reduction modulo the chart ideal spans the homogeneous image by lifting. Its kernel criterion and the norm ball range permit the reduction dimension theorem.
- 688–721. The lattice index gives theta ranks. Through the exponent bound level lifts represent every dual class, and unit chart normalization preserves vanishing. Padding specifies the extra coefficient pairs.

## Lib/Shimura/Uniformisation/BallModel.lean | 1–996

- 1–33. The overview describes common analytic rescaling, positive lines, fixed-frame coverage and linearization of translated isomorphisms with a local determinant factor.
- 34–64. Signed frames select the distinguished-place reflection. The period domain uses n−1 coordinates and the common fibre separates that place from all others.
- 65–93. Test on vectors concentrated at one place. The period equation and imaginary ξ reduce the Riemann pairing to a real matrix pairing with explicit sign.
- 94–122. Symmetry tested on scalar basis vectors gives hermiticity. Alternation, injectivity and positive imaginary part of ξ transfer strict positivity.
- 123–155. The arbitrary Lagrangian generator needs analytic replacement. Define a connected open family with fixed frame and varying reflected tori in one fibre.
- 156–187. Require analytic periods, derivative injectivity modulo linear maps, fixed transported forms and real positivity. Continuity at a nonzero scaled value ensures nearby unit scalars.
- 188–221. Transport a nonzero diagonal Poincaré test by comparison of periods. Each resulting series is a scalar multiple of that member’s generator.
- 222–254. Reindex on the base lattice. Local analyticity of comparison maps and positive quadratic part permit the parameterized analytic sum theorem.
- 255–284. Constancy of forms matches terms under the lattice equivalence. Translate the scaled generator analytically and use nonvanishing at the test point for the common unit.
- 285–315. The ball models positive lines of the fixed frame. Define periods using the distinguished pairing, alternating coordinate difference and scalar multiples elsewhere.
- 316–343. Check separate complex and real linearity. Define positivity on the normalized chart and the rank-one correction to negative identity giving reflection.
- 344–369. A reflection fixes u, hence positivity of HJ gives positivity at u. Hermiticity determines its row functional. Project a test vector into the negative hyperplane.
- 370–401. Distinguish zero projection from strict negativity and expand the quadratic form for a strict real inequality. Define each place contribution with imaginary ξ weight.
- 402–432. Period substitution gives two symmetric terms and a reversed pairing at the base place, ordinary hermitian pairing elsewhere. Seek positivity, alternation and adjoints.
- 433–464. Sum the local forms as a continuous map and recover the pointwise expansion. The signed frame supplies hermiticity and other-place positivity.
- 465–497. Each nonzero place contributes positively and some place is nonzero. Antisymmetrization cancels chart terms leaving the conjugate difference times the ξ weight.
- 498–531. Sum to recover polarization and move CM scalars across terms by conjugation. A retraction extends choices, while positivity forces period injectivity and survives inverse transport.
- 532–562. Differentiate the affine period by inserting a zero first coordinate. Real dimensions agree and direct substitution verifies the reflection period equation.
- 563–593. For the connected positive ball take the constructed form and retract outside points into the open ball. This supplies positive periods everywhere.
- 594–622. Injectivity and dimensions produce equivalences. Local agreement gives derivatives and the explicit action splits into distinguished embedding, conjugate and other embeddings.
- 623–659. Assemble the family via inverse transport and the alternating identity. Test derivative linearity on the positive line where the second component is antilinear, forcing zero direction.
- 660–684. Split the normalized pairing by a right inverse along conjugate u. Rank identifies the kernel with the ball base.
- 685–719. Cross terms vanish along rays so positivity is convex in squared radius. Block preservation factors the characteristic polynomial and removes one scalar root.
- 720–748. Ball points add inverse-period displacements to marked vectors. Hecke translation changes the frame and chooses a positive rational inverse similitude.
- 749–779. Scale form and matrix, preserving positivity and adjoints while retaining periods and derivatives. Coverage assumes the explicit ball and reflections.
- 780–804. The frame determines β. A positive reflection vector avoids the negative hyperplane, normalizes into the ball and preserves reflection under scaling. Periods recover markings.
- 805–837. Define the fibre action from the distinguished eigenvalue, complementary block and other embeddings. Scale the base block by inverse conjugate eigenvalue for the full action.
- 838–874. Product determinants reduce to root factors. Equal root norms rewrite each Lagrange factor, and splitting embeddings and erasing one conjugate root gives the local term formula.
- 875–906. The family predicate combines origin, fixed-frame coverage and nearby linear action for separable marked level isomorphisms with the determinant identity for all t.
- 907–936. Choose positive-line coordinates at the given point. Negativity on its complement gives the connected family. The level condition supplies a similitude and common root norm.
- 937–964. The marked reflection singles out μ on the positive line. The similitude preserves the complementary block in conjugate coordinates, whose roots omit one conjugate μ.
- 965–996. Openness keeps both parameters in the ball. Block action intertwines periods, yielding reflection conjugacy and cancellation of the moving part in the lattice congruence.

## Lib/Shimura/Uniformisation/TorusModel.lean | 1–802

- 1–35. The overview connects dense theta uniformisation, full torsion, dual translations and the canonical multiplier to the two directions of matrix realization.
- 36–71. A valuative object carries its scheme, level and bundle. Rational vectors integral in frame coordinates give the kernel lattice of the proposed model.
- 72–99. The model records the distinguished embedding, exponential and theta data, integer equivariance, exact level lifts and equality of lattices.
- 100–130. For multiplier uniqueness pull both systems through the linear lift. The kernel assumption sends periods into the uniformising lattice.
- 131–155. Evaluation contains all dual translates of a nonzero coordinate, hence the whole theta space. An exponential correction gives sections representing the other coordinates.
- 156–182. Density verifies gluing into the quotient bundle. Using simultaneous nonzero chart coordinates shows the resulting theta function never vanishes on the lift image.
- 183–213. Zero form makes that function constant on lines, forcing equal lattice multipliers. Dense projective theta data with the parallelogram law should recover the exact uniformisation and dimension.
- 214–241. Take an auxiliary uniformisation and lift the map. Comparing the same bundle gives equal pulled forms and multipliers. Comparing translations extends duality to the full lattice.
- 242–268. Nondegeneracy makes the pairing composite bijective. Character triviality on the kernel and lattice spanning give injectivity of the outer map. Dual separation recovers the exact kernel.
- 269–298. Transport immersion by the jet chain rule, surjectivity and dimension by the linear equivalence, and universal lifting by its inverse.
- 299–328. Compose periods with the exponential to define π. Lift roots of unity by integrality and impose closed simultaneous action and inverse conditions on integral adele pairs.
- 329–363. Clear finitely many denominators. Cyclotomic primitivity supplies mutually inverse exponents. Compactness and character separation produce a single profinite unit.
- 364–390. Equality of sections is equality of frame classes. Rational lifts thus give injective linear torsion data, and the pairing uses the product of frame and embedding units.
- 391–423. Rewrite the Fourier pairing by finite characters. Correction terms pair with integral differences and disappear by duality. Any rational representative gives the same section.
- 424–458. Dual torsion order kills the dual lattice modulo periods. The theta law lifts each translation and preserves the span by scaled coordinate permutation.
- 459–489. Combine both dual conclusions. Integer multiplication respects periods and lifts the generic action, enabling a class-law comparison for the multiplier.
- 490–520. The β class law equates tensor and pullback multipliers. Expand the semicharacter at βl+l and cancel nonzero values to recover the canonical formula.
- 521–559. For two models the period action determines torsion action by the frame-adjusted matrix. Local constancy extends the identity from dense rational frame coordinates.
- 560–589. A linear morphism with nonzero Picard multiplier lifts to a complex linear map preserving lattices. Compare the powered source and pulled target line bundles.
- 590–616. Their Riemann forms agree. Rational vectors map to rational vectors by killing torsion and lifting lattice membership. Uniqueness of linear lifts gives integer equivariance.
- 617–645. Extend scalars by localization and use density for the matrix action. Nondegeneracy forces injectivity, hence invertibility. Complex linearity supplies reflection conjugacy.
- 646–679. Reading the form identity on periods gives the conjugate matrix formula. Fraction-field injectivity fixes base maps. Package linear isogenies with class, torsion and period data.
- 680–709. Conversely reflection conjugacy makes the transported matrix complex linear and adelic integrality preserves lattices, under the positive scalar frame hypothesis.
- 710–738. The signed-frame identity scales the pulled Riemann pairing and hence the canonical multiplier. Pull target coordinates along the resulting linear map.
- 739–771. Exponential correction gives the required type. Dual translation lifts enable algebraization. Dense image gives surjectivity and positive class scaling gives local quasi-finiteness.
- 772–802. Test linearity on dense sections and attach the torsion formula. The final theorem unpacks the matrix isogeny together with equality of base maps.

## Lib/Shimura/Uniformisation/ModelExists.lean | 1–462

- 1–34. The goal is to recover a framed reflected torus with exactly the prescribed full torsion over the distinguished complex embedding.
- 35–65. Given torsion evaluation through m and a uniformisation, the Weil unit compares the Fourier character of the pulled Riemann form with a finite adelic pairing.
- 66–97. Clear denominators and divide both arguments by N. Their classes are killed by N squared, so translation commutators give the phase and adjunction yields the scaled Gram matrix.
- 98–127. Fourier equality gives rational values modulo integers, hence rational values. Trace nondegeneracy recovers entries from ξ-inverse-scaled basis tests.
- 128–157. Character separation after adelic density identifies the matrix. Density in both real variables and triviality of a linear character identify the polarization form.
- 158–188. Apply Appell–Humbert and the pairing comparison. Nondegeneracy forces the recovered matrix injective, so its adelic image and right factor are units.
- 189–220. Invert m to obtain the frame. Rational lattice representatives and torsion injectivity give exact lattice equality, level points and full torsion.
- 221–245. In the rational image quotient the lattice image is stable under halves by lifting two-torsion. Finite generation would force one half integral unless this image vanished.
- 246–275. Lift integral basis actions using universality and extend on the corresponding real basis. Expansion with integer coefficients recovers the action on sections.
- 276–305. Half-integral agreement implies torsion on all rational vectors after clearing denominators. Full-level injectivity gives a linear class map represented by an adelic matrix.
- 306–335. Apply lifted actions to doubled lifts of half-basis classes and sum. Integral coefficients of twice the input verify agreement on half-integral vectors.
- 336–365. The lattice spans, and dimension comparison upgrades surjectivity to bijectivity. The signature supplies a rank-one defect for the conjugate β action.
- 366–399. Separate real and imaginary parts and divide by the nonzero imaginary component. The base place acquires the rank-one reflection formula and other places retain ordinary multiplication by i.
- 400–429. Build periods from a real integral basis and lifts of half-points. Basis testing proves multiplicativity of the lifted action. The Lie chart supplies an eigenline.
- 430–462. Extend the eigenvalue formula by linearity and sum the rank equations on coordinate vectors. Evaluation on Y normalizes the row pairing to two. Apply the framed model theorem.

## Lib/Shimura/ArcExtension.lean | 1–619

- 1–32. The overview develops section evaluation and translation commutators to construct a section, then an extending homomorphism over a valuative arc by its graph.
- 33–65. The extension claim concerns integer-scaled polarizations with kernel killed by a unit. Section components inherit the global section condition.
- 66–97. Components are regular, transform by transitions on overlaps and vanish off their charts. A frame is invertible on each valid chart.
- 98–130. Dominance gives reducedness and properness lifts complex points, establishing separation for surjective section families. Entire embedding coordinates imply holomorphy.
- 131–160. Choose a nonzero theta coordinate pointwise and multiply by the section component. The resulting linear map admits a ratio test on any valid chart.
- 161–194. Transition identities prove independence of chart and recover coordinate functions. Density turns equality of evaluations into equality of sections under uniformisation.
- 195–224. Compare a translation frame with shifted coordinates. Its ratio and exponential factor turn the lifted action into a single scalar times the twisted shift.
- 225–257. Package the evaluation properties. For two lifts on a bundle power apply injection and scalar shift comparison in the multiplied degree.
- 258–287. Shift commutation computes the phase. A coordinate nonzero at zero remains nonzero under both lifts, so scalar cancellation proves necessity and injection gives sufficiency.
- 288–316. For finitely many functions seek common scaling inside a stable section module with no orbit of common zeros. Choose lifts, their shift scalars and a nonvanishing origin chart.
- 317–345. Evaluate opposite lifts on a coordinate to identify their scalar product with a frame unit. Proportional orbit lattices then compare membership in every stable module.
- 346–379. The submodule vanishing on a whole orbit is stable by translation addition. Containing all scaled sections would force even the valid chart coordinate to vanish.
- 380–407. Extension assumes an additive lattice-killing family, positive source type, dual lifts with unit annihilator and a properly embedded target. The full section module is stable.
- 408–437. Translation by the lifted torsion disappears after multiplication by n. It shifts generic parameters and commutes through an additive projection.
- 438–468. For matching types and a specified class identity take its frame and the reduced closure of target points. Projection is surjective by properness and density.
- 469–498. Construct sections using orbit nonvanishing. Compare the two tensor products along the family via their frame. A hypothetical base point has a nonvanishing translated coordinate.
- 499–528. On simultaneous charts, the frame times powered section satisfies a translated identity by density. Multiplication kills the translating torsion, and frame units force translated vanishing.
- 529–558. Basepoint-free sections define a projective map of the required class. Matching coordinates lift through the embedding and density verifies the section equation. Next allow scaled types.
- 559–589. Choose k positive making μ+k a unit by testing consecutive values. Pair the two maps and use a product embedding of matching degree with enlarged dual annihilator.
- 590–619. Pairing laws give powered lifts and quadratic pullback gives the class identity. Project the resulting graph section to recover the map and class, then test additivity on dense pairs.

## Lib/Shimura/ThetaModuli/FamilyFromPoints.lean | 1–1110

- 1–34. The overview passes from mutually expressible coordinates to a same-class system, then builds a theta family by closure and extension from dense models.
- 35–71. Local combinations use a regular factor times a finite sum on a pointwise chosen open. Both directions are required to replace coordinates.
- 72–103. Refine the original charts by the local covers without changing transitions. Regular sums of transitions give local components valued at w divided by a nonzero coordinate.
- 104–132. Density glues those components. The reverse expression gives one locally as their combination, first on the dense family and then at any field point.
- 133–165. Pull back the hyperplane along the resulting projective map, compare classes and rescale ratios by the unit chart coordinate to recover w.
- 166–197. Products give coordinates for tensor systems. Properness lifts specialization into a reduced geometric fibre, and openness allows checking smoothness there.
- 198–229. Perfect-field density gives a smooth point and translations spread smoothness. Descend to the residue field and use the flat finite-presentation fibre criterion on affine charts.
- 230–264. Identify the algebraic fibre via pullbacks and deduce formal smoothness. The group construction assumes extending maps and separation both globally and fibrewise.
- 265–293. Flatness and the dense subfamily yield separating pairs and triples. Test unit, associativity, negation by minus one and commutativity on these points.
- 294–318. Test scalar endomorphism rules similarly and define the module on points. Nonzero multiplication reaches dense points via division in V, hence is surjective by properness.
- 319–348. A nonvanishing index requires every chart for a decomposition of the index. A modelled fibre uses the prescribed theta functions exactly.
- 349–378. At the trivial valuation every theta vector gives its own integral reduction, yielding cutout. The shift law at a rational lift gives the indexed translation formula.
- 379–408. Off the Lagrangian the squared restricted character is nontrivial, so its sum vanishes. Standard coordinates split the distinguished action for the eigenline calculation.
- 409–439. Take the first axis for the rank-one β defect. Period translation rescales the vector by a common unit, forcing equality of embedded points and killing the lattice.
- 440–476. Padding gives the norm equation and cancellation of mixed terms, including the all-one zero-parameter tuple. The resulting Picard relation should imply three class laws.
- 477–511. Subtract an equal-norm relation at zero to remove padding. Opposite units give parallelogram, while comparing β with one at the complementary argument gives adjointness.
- 512–544. Negative conjugate β at equal arguments yields the diagonal pairing law. Local nonvanishing indices are next used to realize bicharacters by regular functions.
- 545–579. Intersect product charts chosen at the closed point. A transition ratio for level l and zero cancels theta constants by the shift law and leaves the character.
- 580–610. For two doubled tuples seek a regular multiplier for the sum with interchanged roles. The two initial unit first coefficients allow adjustment of constant indices.
- 611–639. Split the weighted discrepancy k into two nonvanishing indices. Their product chart transition times the square-root index divided by unit torsion order gives Riemann’s coefficient.
- 640–672. Extension assumes separating pairs and morphisms for the reversed doubled tuple. Their pulled bundles have the predicted theta coordinates at the corresponding linear combinations.
- 673–704. Pull regular coefficients from the base in both directions. Mutual local combinations give a same-class system and the Segre embedding yields each new map by projection.
- 705–739. The padding begins with two unit first entries. With a zero section and separating pairs choose a spanning padding for one and reuse it for minus one.
- 740–768. Projections and zero supply the known maps. The other tuple yields addition, subtraction and generator actions. Closure under subtraction and integral spanning extend all actions.
- 769–799. With the group and action established, every coefficient pair gives a linear combination of projections matching the model points. Reduce class laws to the padded relation.
- 800–830. Density identifies these maps with the extensions. Pull back their product class equality along any pair and cancel common terms. The next target is local theta structure.
- 831–864. Evaluate regular bicharacters over a local base change. Base separation transfers the zero and addition identities and the swapped-index symmetry.
- 865–892. For signed translations use a unit character coordinate and compatibility with base change. The ratio law follows by regularity and testing signs and shifts on the dense models.
- 893–929. Density also proves Lagrangian coordinate equality and vanishing sums, while torsion order stays a unit. Level sections are linear since lift discrepancies are periods.
- 930–964. The fibre point equivalence gives a linear map whose underlying point is the pullback pair. Formulate uniformisation of a smooth fibre in the prescribed coordinates.
- 965–993. Pull back the embedding and parallelogram law, separation, coordinates and lattice vanishing for the dense uniformisation theorem. Signature requires the β difference unit.
- 994–1021. Work over the closed-point stalk. Dense tests reduce signature to the uniformised eigenline calculation and the β unit maps to the stalk.
- 1022–1054. With the embedding, specializations satisfying cutout, units and nonvanishing indices, take the flat closure from complex cutouts. It supplies separated families and reduced fibre tests.
- 1055–1082. Obtain separating pairs and level sections. Extend addition and actions, install the abelian and module structures, deduce class laws and kill periods to linearize level sections.
- 1083–1110. Fibre uniformisation fixes relative dimension. Assemble theta and signature laws, deduce point uniqueness by product embedding and base monicity, and verify equivariance and levels on each model.

## Lib/Shimura/Deformation/TangentBound.lean | 1–860

- 1–35. The overview distinguishes dual-number lifts and arbitrary square-zero direction spaces. Kernel factorization and rigidity will exclude invisible directions.
- 36–66. The stated scope is a first-order upper bound at good places using finite place torsion. Fix two deformations with a common reduction.
- 67–96. Agreement tests common family points after all affine restrictions over the closed point. Reduction requires a square-zero quotient with kernel generated by ε and universal factorization.
- 97–129. Quotient by the image of ε. Its square vanishes and closed-point tests kill this generator. Infinitesimal annihilation includes the characteristic and a conditional β product.
- 130–163. Check vanishing on affine covers after reduction. Smooth infinitesimal points are killed by the characteristic. The factored base action makes the logarithm vanish after c, giving the second annihilator.
- 164–193. Drinfeld lifting descends multiplication by an annihilator through agreement. Cover the source by affine opens lying in étale charts of the family.
- 194–226. Lift reduced coordinates in the chosen charts, then use universal factorization for agreement. Subtraction, kernel annihilation and pullback stability permit descent on the cover.
- 227–257. The descended additive map has the stated values. The reduction inclusions agree and give its scalar restriction. Further isogeny arguments assume algebraic closure and prime characteristic.
- 258–290. Compare points and Picard values on the special fibre via base-change equivalences. Multiplication by the characteristic gives the covering isogeny.
- 291–324. The linearity defect is infinitesimal and killed by the characteristic, so cancel the epimorphism. Kernel points reduce as claimed. Absolute Frobenius kills ε and multiplies classes by p.
- 325–358. After the flat cover the pairing comparison reduces to Frobenius pullback. Factorization tests finite local kernels also killed by a squared. Reduction maps are surjective on spaces.
- 359–390. The reduced isogeny gives finite fibres and surjectivity upstairs. Represent multiplication by a and zero on the finite kernel ring and compare their reductions.
- 391–423. The ring-map difference is divisible by ε. Its square-zero expansion makes two applications factor through zero. Descend through the isogeny and cancel multiplication by a after reduction.
- 424–458. The tangent argument lifts place torsion to C plus Hom(M,C). The base extension is local, and algebra maps act on both components by postcomposition.
- 459–491. Use the first projection for reduction. An étale chart at the local closed point lifts the point with coordinates included in the extension. Define the contravariant map on spectra.
- 492–524. Commutation with first projections proves naturality of lifts and identifies infinitesimal points. Rigidity for a lifted conjugate β difference needs coprimality and the level ideal condition.
- 525–555. Bézout and the residue equation ensure the conjugate difference a is nonzero. To divide the scalar map by the lift reduce kernel annihilation to pairing rigidity.
- 556–588. Adjointness and pairing preservation kill the mixed product. Bézout with squared annihilation kills ay. Two factorizations give an identity lift preserving the pairing and levels modulo ε.
- 589–619. The level discrepancy is killed by the level and infinitesimal annihilator ideals. Their sum is the unit ideal. Package a nonzero local generator for the remaining argument.
- 620–650. Include the localizer congruent to one, residue integer, coprimality and level conditions. The logarithm transforms through the residue map and zero log implies conjugate annihilation.
- 651–683. Require logarithm reduction and naturality plus chosen local point lifts and independence after multiplying by the generator. A common kernel direction must vanish.
- 684–718. Compare directional and constant deformations. Drinfeld lifts the product with the generator. Killing its generator kernel permits division, giving rigidity and hence a zero direction.
- 719–751. Evaluate the lifted point via a plus ε times the directional functional. Factoring closed tests through reduction proves agreement, so the lifted homomorphism is calculated by scalar action.
- 752–785. The localizer converts generator torsion into place torsion without changing logarithms. Both evaluated components vanish. The dimension theorem assumes good reduction data, rigidity and no constant direction.
- 786–820. Choose arithmetic witnesses, infinitesimal logarithm and point lifts. Generator multiples reduce to zero and lift differences contribute zero logarithm by additivity and the residue scalar rule.
- 821–860. Second components define natural semilinear tests. Subtract the constant part of a tangent lift to obtain infinitesimal vanishing. The directional argument proves separation for the counting theorem.

## Lib/Shimura/Deformation/TangentCount.lean | 1–501

- 1–29. Place torsion is killed by the structural kernel and is functorial in test algebras. The target bound is n−1 for natural semilinear functions.
- 30–57. Compose a linear monomial with q-Frobenius. Fixed points are the distinct roots of X to power qi minus X. Counting the finite fixed space and cancelling q gives the exponent.
- 58–87. Two generators of the Dedekind prime define a joint kernel. Projection to a nonzero scalar isogeny ensures finiteness, so a finite algebra represents the points.
- 88–124. Identify maps by the universal point, then localize at zero. Local maps reducing to the origin invert its prime complement, giving the desired factorization.
- 125–149. Descend on powers of the nilpotent parameter to generate the algebra. Its minimal polynomial divides a power of X, so every scaling extends via a power basis.
- 150–181. A nonzero factor has annihilator killed by the residue map. Duality therefore extracts the residue of its cofactor. Repeated divisibility with nilpotence detects zero.
- 182–210. The local parameter package records universality, a nonzero tangent specialization and its scalings, nilpotence, maximal ideal divisibility and lifts along the tangent line.
- 211–241. Given a fibre-cardinality nilpotence bound and tangent eigenline, represent its unit tangent by the universal point and recover scalar variants by scaling ε.
- 242–274. Quotient by the parameter kills the universal point, forcing that quotient map to factor through residue. The tangent component is nonzero and parameter scaling lifts every direction.
- 275–310. Represent a tangent lift by an endomorphism. Its effect on τ is multiplication by a cofactor of residue a. Naturality thus scales a lowest coefficient of degree i by a to power i.
- 311–342. Over finite local algebras split a point into its constant residue and a part factoring through the universal point. Vanishing on both implies full vanishing.
- 343–375. To separate directions use constant values plus coefficient functionals at positive powers of the residue cardinal. Assume naturality, vanishing on tangent vectors and finite-local separation.
- 376–408. A nonzero leading coefficient cannot be linear by tangent vanishing. Semilinearity on tangent lifts forces its degree to be a q-power, contradicting the selected coefficient tests.
- 409–441. Nilpotence and cofactor divisibility force universal vanishing, hence separation. The dimension theorem requires specialization from a full object and goodness at the structural kernel.
- 442–474. Obtain the tangent line, parameter, coefficient functionals and reduction map. Nilpotence forces every fibre nonempty. Kernel times image cardinal equals q to power n.
- 475–501. A surviving q-power has exponent below n−d for d the dimension of rational place torsion. Inject into constant tests plus positive-index coefficients of dimension d+(n−d−1).

## Lib/Cohomology/Hodge/GrothendieckSymbol.lean | 1–1068

- 1–30. The overview describes relative symbols for tuples, transformation, characteristic-zero multiplication and local point multiplicities with finite-support decomposition.
- 31–66. The functor setup uses free relative chains, square-zero tests, exterior coefficients and étale charts. Separation detects equality through ideal conditions.
- 67–98. Subtract the residue scalar to factor a map whose kernel contains that of a rational point. Cutout requires ideal-killing equivalence for every algebra.
- 99–130. Separation preserves field-point inequality after extension. Testing the failure locus against fields characterizes the unit image ideal, hence unimodularity.
- 131–161. For the symbol choose linear witnesses evaluating to one on the base components. Determinant identities will control both cocycle closure and products.
- 162–190. Naturality transports the dot product. Projecting a unimodular tuple to the base yields coefficients expressing one and hence a witness.
- 191–218. Weight a natural form by the witness determinant. Replacing one column by the all-ones combination and expanding there computes the signed sum of minors.
- 219–251. Border by a zero column to kill the alternating boundary and descend to the cokernel. The volume form wedges the module components naturally.
- 252–283. Define the relative symbol from the determinant cocycle and induced chain maps on generators. A unit coordinate after matrix combination produces an element in the tuple ideal.
- 284–318. The unit base component implies unimodularity upstairs. Pull back the universal symbol and define additive generalized fractions using arbitrary exterior numerators.
- 319–348. For base tuples related by M, map witnesses by row multiplication with the transported matrix. Naturality of matrix multiplication preserves the dot-product requirement.
- 349–380. Pulling the cocycle through this witness map contributes det M to the numerator. For a denominator generator use a basis-vector base with one scaled module row.
- 381–410. The auxiliary tuple is everywhere unimodular, so its relative map vanishes. Extend by summation to ideal multiples and compare general transformed numerators by minors.
- 411–439. Quotient by the denominator ideal to identify matrices of selected columns. Determinant multiplicativity and the scalar congruence kill every wedge-basis difference. Induced chain maps recover the symbol.
- 440–470. The identity matrix and M ensure both unimodularity inclusions. Apply the symbol comparison to obtain the transformation law for relative maps.
- 471–500. In degree one transfer the extension class to the relative short exact sequence. A witness inverts the base component, giving the module quotient in the logarithmic form.
- 501–534. Evaluate the one-witness boundary and determinant. Appending one coordinate takes either-factor unimodularity into full unimodularity by inclusion of generators.
- 535–568. Require the last witness coordinate zero unless the last tuple is unimodular. Extend a first-factor witness by zero or use a witness for the full tuple.
- 569–599. Relative tensor equality only requires testing points outside the killed subfunctor. There the last witness entries vanish and truncation preserves the witness equations.
- 600–630. Split chains into truncated witnesses tensored with the relative last point, using zero when that point is unimodular. This construction respects reindexing.
- 631–665. Define the signed determinant tensor cochain before quotienting the last point. Its boundary must lift through unimodular chains and yield full volume under logarithmic multiplication.
- 666–700. Last-column expansion gives the base component times determinant. For a unit last coordinate the logarithmic quotient restores the last wedge factor. Otherwise the zero column kills both sides.
- 701–732. In characteristic zero write the one-dimensional class as a boundary. Reindexing compatibility transports the signed tensor class to a cocycle on the combined witnesses.
- 733–765. Lift by the determinant tensor and compute the new cocycle on generators. Moving the connecting class past degree d contributes the parity sign, matched in total Ext.
- 766–800. Pullback comparison identifies the new cocycle with the appended symbol. Restate the cup formula with the explicit unimodularity inclusion and return to arbitrary fields for point classes.
- 801–832. The universal étale test section gives a cohomology equivalence by density of the some-unit locus inside unimodularity and excision along the representing map.
- 833–863. Testing all quotients identifies ideals for equal cutout conditions. Write one tuple as M times the other and obtain differential congruence by the Leibniz rule.
- 864–893. Injectivity on the universal test reduces equality to transformation with both matrices M. Open image plus neighborhoods inside the relative locus yields excision by Zariski descent.
- 894–927. Pullback composition and zero support the local symbol definition, combining cutout, complement inclusion and a scalar comparison. Composition preserves that description under ring maps.
- 928–956. Point sums require local multiplicities at the specified points. The absolute point class uses choice, with arbitrary fallback absent existence. Separation supplies open complements.
- 957–988. Chart excision supplies a multiplicity-one class. For comparison with the chosen class pass both descriptions to an intersection chart using its ring maps.
- 989–1018. Equal cutouts give equal symbols and excision gives equality with the scaled chosen class. Deduce choice independence and begin finite induction with the zero relative projection.
- 1019–1043. Excise the new point on the complement of earlier points. The difference restricts to zero, so the triple exact sequence supplies a summand supported on the earlier set.
- 1044–1068. On a multiplicity chart the other supported summand pulls back to zero by the field-point complement test. Inherit multiplicities separately and combine singleton and induction formulas.

## Lib/Cohomology/Hodge/DiagonalClass.lean | 1–282

- 1–35. The diagonal class is relative to its complement. Local symbols use equality as the cutout predicate and differences of étale coordinates as equations.
- 36–64. On a chart image the representing map is a cohomology equivalence by open excision since the entire image is covered.
- 65–96. Pull back to the universal test and apply lower-degree diagonal vanishing. The local description requires both components to lie in one chart.
- 97–127. Require multiplicity one for every chart presentation. Localize the product chart at an element making equality equivalent to coordinate agreement and identify both coordinate blocks.
- 128–157. Invertibility on the localization proves cutout. The element is invertible on every diagonal pair, so these points remain covered.
- 158–187. On each near-diagonal chart prescribe the difference symbol by cohomology equivalence, then transport its local description along arbitrary ring maps.
- 188–217. For gluing use subcharts closed under intersection. Restricted coordinates retain cutout and lower vanishing. The charts together with the open complement cover field points.
- 218–249. Equal cutouts give matching symbols on intersection charts. Injectivity upgrades agreement to classes, so gluing yields the desired local restrictions.
- 250–282. A finite atlas supplies the cover. Both projections factor through the original chart, and its injectivity identifies arbitrary presentations. Transport the difference symbol along that factorization.

## Lib/Cohomology/Hodge/Kunneth.lean | 1–363

- 1–37. The characteristic-zero target is spanning by external products. The proof treats represented tests first, then uses the Leray–Hirsch closed class in each variable.
- 38–66. Reindex and sign the exterior basis to express total cohomology in degree zero. Tensor coordinates combine two finite-support families over the tensor of base algebras.
- 67–94. Interpret each class as a morphism by Yoneda. Pulling the cross product to a pair of maps gives multiplication of the transported exterior forms.
- 95–125. Choose the scalar-tower basis. Represent the product using tensor rings and a disjoint sum of indices, with basis inclusions on the module parts.
- 126–157. Tensor descent gives the unique ring map and the prescribed basis images determine the semilinear part. The resulting isomorphism permits pullback to the representing test.
- 158–191. Products of disjoint wedges give the combined basis up to sign. Check the coordinate square on single generators, where coefficient multiplication gives the pure tensor.
- 192–223. A balanced coefficient endomorphism moves between tensor factors by bifunctoriality. Naturality and associativity transport the identity to total Ext.
- 224–255. With the second test represented, extend the form basis property in the first variable. Compare indexing by forms and graded classes via transposed finite-support coordinates.
- 256–280. On a single coefficient use Yoneda to express scaling as postcomposition. Bilinearity balances exterior multiplication, proving agreement of the two maps.
- 281–309. For the atlas choose a chart-built subfunctor dense by descent. Its free functor belongs to each required closed class by representability of individual charts.
- 310–338. Extend Leray–Hirsch in the second factor and restrict to the dense product. Use injectivity there and induction over finite supports and homogeneous degrees.
- 339–363. Lift homogeneous factors from the dense part. The tensor square and cup naturality identify restrictions, while projection onto degree n kills every mismatched degree.

## Lib/Cohomology/Hodge/FixedPointFormula.lean | 1–1041

- 1–33. The Hodge formula pulls a diagonal class back by the scaled graph. Reduced coincidences carry Jacobian ratios computed from tangent polynomials with nonzero value at one.
- 34–69. The conventions fix point symbols, tangent orientation and external products. The characteristic-zero argument imports diagonal gluing and Künneth spanning.
- 70–103. Constancy means a dual-number point factors through its reduction. A coincidence set also requires actual coincidences and coverage of every field-valued one.
- 104–134. In finitely many charts separation gives coincidence ideals. Choose rational points above their minimal primes by algebraic closure and use Noetherian finiteness.
- 135–168. Every field coincidence lies over such a prime. Constant tangents give a Nakayama colon witness outside the prime, forcing the rational point ideal inside it and yielding factorization.
- 169–198. The Jacobian ratio requires a determinant witness in every target chart carrying the ordinary tangent difference to the scaled one. Jet directions evaluate dual coordinates.
- 199–229. Openness lifts chart membership across square-zero extensions. Étale uniqueness identifies tangent representatives from a common base and equal infinitesimal coordinates.
- 230–256. Directional maps preserve the base. Their linear coordinate map is injective by uniqueness and the jet assumption, hence an equivalence by dimension.
- 257–286. Lift the coordinates of any tangent through that equivalence. Chart injectivity identifies base maps and étale uniqueness identifies the tangent, yielding the range statement.
- 287–315. Extract the coordinate equivalence separately. A tangent polynomial factors through an injective c derivative and an endomorphism B representing u relative to c.
- 316–346. Nonzero P at one inverts S equal to one minus B. Use source jet coverage and target coordinates to conjugate (1−tB)S⁻¹. Its determinant is P(t)/P(1).
- 347–378. The matrix takes the coordinate difference represented by −Sφ to the scaled difference. The same determinant condition gives injectivity of one minus B for constancy.
- 379–410. An infinitesimal coincidence gives Bφ equal to φ by injectivity after c. Thus φ vanishes and evaluation factors through the base. The next section uses local symbol transformation.
- 411–440. Scale only the module part of the first graph argument. Define constant maps and check field extension of the universal symbol by identical witnesses and determinant cocycles.
- 441–474. Ordinary and scaled graphs agree on base projection, so open membership persists. In a chart isolating one coincidence seek containment of the point kernel in its cutout ideal.
- 475–510. Nakayama gives a colon element nonzero at that point. No field point kills the colon since every chart coincidence factors through this one. Naturality transports chart expressions.
- 511–540. Field testing away from the finite set excludes ordinary coincidences and openness transfers avoidance to the scaled graph. The tangent calculation tests one coordinate at a time.
- 541–572. Compose the universal square-zero section with residue and projection to coordinate j. Its base is ζ, so the chart Jacobian equation forces the indicated difference into the point kernel.
- 573–606. The single-point formula assumes coordinate differences cutting out the isolated point, the kernel containment and a chart determinant witness. It compares relative pullbacks after base change.
- 607–640. Inject into the universal chart test. The scaled graph remains in the diagonal neighborhood and the lifted differences F have ordinary base components f.
- 641–673. A unit base coordinate ensures complement membership. Graph naturality gives the pullback square and base change transports the diagonal symbol. Apply transformation with identity base matrix and tangent matrix Q.
- 674–706. Compose comparisons to get multiplicity det Q. State the uniform diagonal formula over characteristic-zero extensions, with a relative point sum and an absolute weighted pullback.
- 707–737. Pull back with supports using avoidance and commute forgetting supports with extension and composition. It remains to check each point in the target diagonal neighborhood.
- 738–775. Choose a source chart avoiding the other points. Coordinate differences cut out exactly this point by kernel containment. Complement inclusion and the Jacobian witness apply the local calculation.
- 776–808. Project the absolute weighted formula. Specializing to constant first coordinate will yield multiplicity one, point classes as slices and a sum over a reduced finite fibre.
- 809–837. At t equal to one the identity matrix works. For the identity map the singleton is reduced. Compose the resulting point formula with u and use functoriality.
- 838–864. Extract singleton support, a common class for all constant slices and the pullback formula over a reduced finite fibre as separate lemmas.
- 865–898. If functions agree at two points, compare arbitrary restrictions using the projective test (k,0). Positive degrees vanish and degree zero reduces to equality of evaluated composites.
- 899–933. Each form coordinate gives a function, proving equality on restrictions. Künneth reduces comparison of diagonal slices to cross products, where only the first restriction varies.
- 934–971. For a product with a curve, relative cup naturality computes pullback at a pair by pulling the separate classes back and then restricting along the test diagonal.
- 972–1005. Choose supported classes of both factors with multiplicity one. Append the curve equation to the lifted first equations. The combined system cuts out the product point and provides its local symbol.
- 1006–1041. Outside the product chart one factor supplies an open neighborhood avoiding its point. Excision reduces comparison to the chart where the successor symbol rule applies. Forget supports to conclude.

## Lib/Cohomology/WoodsHole.lean | 1–294

- 1–29. The overview explains the vanishing implication through the diagonal and scaling. It recalls Ext on test functors, locally constant coefficients, Witt vectors and exterior coefficients on square-zero tests.
- 30–58. Survey proper and smooth base change in this theory and the local sum with denominator P(1). The outline distinguishes the needed point-class independence from comparison with other cohomology theories.
- 59–95. The cited Woods Hole implication concerns vanishing of local terms. Over an infinite field evaluation embeds polynomials into functions. Extend the coefficient functional by dual surjectivity and test on Q times a constant.
- 96–126. Base comparison commutes with the external product. Cup naturality gives the diagonal restriction of the scaled first pullback and ordinary second pullback after field extension.
- 127–157. With a target atlas and vanishing under λ_h when h ≤ d, the goal is a weighted sum for arbitrary degree-d product classes, tested by a linear form and coefficient extraction.
- 158–187. Define graph pullback Φ. Induct on Künneth generation, expanding λ_d of a cross product into signed binomial terms after diagonal restriction.
- 188–213. Scaling contributes tʲ, so extraction selects h when available. Apply the remaining linear map to the assumed vanishing sum. State the implication for proper Y and projective W with equal atlas dimensions.
- 214–239. Given simple coincidences take the diagonal class over the target field.
- 240–266. Projective point-class independence on the range gives a form taking value one on λ_d images. Choose the coefficient functional. Tangent polynomials yield Jacobian ratios and constancy for dual-number coincidences.
- 267–294. Finite charts and separation give finite reduced coincidence sets. Identify the full coincidence set with the finite dependent sum. Insert the diagonal formula into weighted vanishing, evaluate point classes at one and extract each coefficient divided by P(1).
