## Lib/Shimura/HeckeTower/HeckeData.lean | 1–1000

- 1–29. The file joins universally acting Hecke elements to fixed point terms and announces a large norm rigidity criterion.
- 30–57. Conventions distinguish adelic unitary matrices, rational scalar forms and integral inverse frames. Basic representatives use kernels of reduction.
- 58–83. SpanOn uses group basis vectors. Evaluating the permutation action at the trivial coset aggregates coefficients without a convolution measure.
- 84–110. FixedToEigen quantifies over small representations and fixed inputs for K. The delta vector works because multiplying its coset by K changes nothing.
- 111–142. Contraposition and span induction detect a supporting representative. Products land in the requested span by basis multiplication and set inclusion.
- 143–172. The quadratic splitting predicate requires a translated generator in the place coprime to its conjugate. The signature exception is confined to v₀.
- 173–201. A common conjugate prime would contain both coprime elements. Quadratic decomposition then excludes inertia and identifies the other factor and prime norm.
- 202–230. Projections extract the norm and two-place characterization. HasQuadSubfield supplies the congruence class of d and algebra structure.
- 231–260. Epsilon chooses a root enumeration with an arbitrary injection fallback. Only existence warrants the specification. Lagrange interpolation prescribes the signs.
- 261–283. The marked polynomial evaluates on the embedded matrix. Splitting the proposition yields identity in the definite case.
- 284–309. Rational action multiplies the coset and conjugates y while retaining the mark. Frame coordinates use the inverse of y.
- 310–335. Inverse transpose converts split insertion to the dual convention. Cuspidality tests every proper nonzero idempotent. The uniformizer idele is normed to the quadratic base.
- 336–365. Safety imposes splitting below and excludes the level at w and across the conjugate fiber. Central scalars include conjugation.
- 366–392. The inverse isogeny multiplies a negative rank power via that scalar by split insertion of a transposed representative.
- 393–418. The sum filters by dimension. Intersecting inverse-integral support with universal preservation of fixed vectors is closed under composition.
- 419–441. The principal level projects into GU. The algebra supplies the two properties separately before coset evaluation.
- 442–471. CountTerm uses chosen representatives and a signed-frame guard. Regularity tests nonzero coset values even without that guard. Lie roots depend on the embedding.
- 472–495. Lie roots contribute a variable factor. Multiplicity survives the multiset products and a scaled Lagrange basis singles out the mark.
- 496–530. A kernel decision bounds the totient and hence the field degree under the primitive-root hypothesis. The CM degree relation forces another place.
- 531–558. Splitting the rational idele by class number one gives scale reciprocal absolute value via the product formula. Its sign is absorbed by the integral unit.
- 559–591. Real cast injectivity pins down the scalar. Adelic injectivity and conjugation fixing rational ideles prove the form Hermitian after embedding.
- 592–619. The identity gives the unitary signed frame. A diagonal entry of the inverse Gram expression proves scalar integrality, using nonempty n.
- 620–641. Level membership both ways gives integer reciprocal multipliers. Their product and positivity force one.
- 642–666. For two forms sharing a frame, the unit ratio scales one into the other. Positive trace gives a nonzero rational basis coordinate for descending that ratio.
- 667–689. The coordinate quotient descends the ratio. Positive trace fixes its sign and applying the level-zero identity-frame lemma forces equality.
- 690–719. Transport to a common frame and choose a place away from v₀. Both forms stay positive by scaling and invertible conjugation.
- 720–743. Specializing to self-transport gives the similitude. At v₀ fixing the signature yields commutation and elsewhere the auxiliary matrix is identity.
- 744–766. Characteristic roots give nonzero eigenvectors. Cancel the positive signed pairing to obtain r times its conjugate equal to c.
- 767–793. Cyclicity contracts the congruence to the trace ideal. A root sum and triangle inequality bound the shifted trace by twice the size.
- 794–814. The norm factors as squared CM moduli. Bounding each factor doubles the place count in the exponent.
- 815–854. Ideal norm divides the trace difference norm. Strict inequality forces that norm and the difference to vanish. Apply positivity of the Kronecker form to the vectorized difference from identity. The isometry and trace reduce its quadratic value to zero.
- 855–878. Combine unit multiplier, eigenvalue bounds and a second positive place to force identity for the signed-frame stabilizer.
- 879–901. Neatness includes nonzero level and triviality only for elements satisfying the frame and signature conditions.
- 902–927. Northcott removes finitely many small places. Adelic divisibility descends for nonzero level, giving the needed contraction bound uniformly.
- 928–957. For definite rational unitary matrices direct complex diagonal bounds supply the same trace estimate without eigenvalues.
- 958–977. Intersect reduction kernels. Distinctness gives contraction into the product ideal and multiplicativity gives its large norm.
- 978–1000. Extract the rational representative of any stabilizer element. Inclusion into the trivial reduction level gives componentwise identities and hence bottom.

## Lib/Shimura/HeckeTower/Model.lean | 1–929

- 1–28. The model interface precedes safe Hecke action, nonzero ideal torsion counts and common deep levels.
- 29–62. The cited correspondence setup is adapted to eventual semigroup translations and descent by invariants.
- 63–93. Levels are finite sets. Legs exist on all cosets but translation compatibility only covers specified indices, eventually in the source.
- 94–116. Each deck element translates by some level matrix. Surjective complex parametrization identifies points after projection by level isomorphism and computes acted legs.
- 117–140. Smooth proper base, projective reduced covers, Galois projection and tangent identities are structure fields. The tangent condition requires separability and matching reflection.
- 141–164. The congruence field assumes safety, containment and all relevant legs. Rank sets both signed q-power and complementary Frobenius exponent.
- 165–195. Transposing the inverse unitary identity puts entrywise conjugation back in the group and proves split insertion unitary.
- 196–229. The dual component retracts insertion. Scalar Gram ensures conjugation remains unitary, so support and evaluation at w suffice for equality.
- 230–250. Kernel elements commute by the conjugation formula. Inverse transpose preserves integral GL and reduces the criterion to split insertion.
- 251–276. Integrality and matching level elements separately at divisors imply global entrywise divisibility. Continuity gives openness for nonzero level.
- 277–311. Removing the dual component leaves a commuting factor. The inserted component stays in level by matching κ at w and one elsewhere among divisors, excluding the conjugate.
- 312–347. Support in the double centralizer extends commutation by span. The residual factor fixes the input while local fixedness controls the output.
- 348–374. Density lifts the quadratic norm identity to adeles. Diagonal multiplication then gives the scalar Gram and membership in GU.
- 375–409. The rational norm specifies the frame. Each sum term lies in the span and the central component is trivial off the conjugate fiber.
- 410–442. Expand both inverses into diagonal and single-place matrices. Entrywise integrality reduces to a valuation test at w for an integral scalar.
- 443–471. The uniformizer norm is integral and strictly small at w. Its rank power absorbs the determinant denominator of the adjugate, proving inverse integrality.
- 472–503. Safety inserts the local compact in the principal level. On fixed inputs replace each filtered rank by j to extract a common central factor.
- 504–536. Central times split terms satisfy double commutation. Spherical invariance survives the central action and proves global Hecke membership.
- 537–569. Apply the action formula twice using preservation of fixed inputs, then slide the inner scalar through the outer Hecke operator.
- 570–594. Inverse transpose gives a unitary representation spherical at every safe place, so split commutation applies. Pullback reverses the legs.
- 595–621. IsHeckeAction requires commuting operators, pullback identities and eventual compatibility for arbitrary words, supported prefixes, changed coefficients and additive observations.
- 622–655. Word induction generalizes the prefix. Span induction handles sums by intersecting eventual sets and handles scaling on coefficients.
- 656–681. For a basis prefix translate the first letter's legs to a deeper level, pull back the operator equality and remove the tail by induction.
- 682–705. Existence requires injective projection pullbacks, descent of invariant vectors and simultaneous availability of all subspace legs per place.
- 706–736. Permutation coefficients fixed by the level give deck invariance and descent. Compare opposite two-letter words at common depth and cancel injective pullback.
- 737–760. Adelic torsion models sections of fibers. The count will use the identity frame.
- 761–784. The torsion preimage is the coordinatewise inverse ideal by the frame kernel. Fractional ideal quotient equivalence compares its index with the integral quotient.
- 785–804. Relative index survives injective inclusion. Quotient by the coordinate kernel and multiply indices to get the norm power.
- 805–830. Factor norm multiplication in both orders. Picard scaling gives local quasi-finiteness and surjectivity descends through the opposite order, yielding an isogeny.
- 831–857. Uniformization counts complex m-torsion. The CM degree identity matches adelic cardinality, making the restricted injection onto.
- 858–882. Level one imposes no additional local conditions. Seek a simultaneous conjugation bound including identity and the eventual chosen level.
- 883–902. Intersect finitely many open neighborhoods and fit a congruence subgroup inside. Conjugation preserves GU and the identity condition covers the extra pair.
- 903–929. Nonzero norm gives finiteness of torsion. Openness inside compact integral GL gives finite relative index after intersecting GU.

## Lib/Shimura/IntegralModel/PELDataExistence.lean | 1–471

- 1–28. The target permits levels divisible by a chosen element avoiding finitely many places. The alternating pairing and padding are preparatory.
- 29–51. Extend a chain maximally. Alternation on differences recovers the reverse pairing, maximality gives the annihilator equality and subtraction closure gives a subgroup.
- 52–78. Express the norm defect in an integral basis. Append shifted basis vectors, zeros and arbitrary ones, preserving spanning.
- 79–104. Expanding the cross terms and using both coordinate identities cancels the defect. A square root of minus one seeds the imaginary codifferent element.
- 105–131. A Dedekind ideal sum supplies a Bézout relation over the real subfield. Adelic fundamental domain bounds all shifted embeddings with an integral correction.
- 132–156. The imaginary shift enforces strict positivity. Transitivity puts the seed in the codifferent, hence multiplication by the different gives character triviality.
- 157–189. Trivial relative different and the square relation prove the required congruence. Conjugating selected embeddings adjusts quadratic restrictions without changing their places.
- 190–215. Good reduction additionally excludes padded norm and dual torsion order. Splitting supplies a distinct place above the same prime and a coprime translate.
- 216–241. Transport the translate and conjugate. Any common prime over the level violates safety at w or the conjugate fiber, or contains both coprime elements.
- 242–274. Scaled integral vectors pair trivially. A prime common to s and the torsion order would make the annihilator both zero and minus one modulo a prime above it.
- 275–302. Averaging with conjugation yields alternation. Apply the maximal chain argument and define the dual subgroup by testing integral vectors.
- 303–326. Test one coordinate at a time using conjugate singleton vectors. The different criterion converts annihilation into integrality and skewness kills real parts.
- 327–359. The unique quadratic infinite place forces unequal restrictions to be conjugate. Norm coprimality excludes membership. Package rank, level, generator and safe goodness.
- 360–390. Choose s factorial large for both paddings and divisible by exceptional norms. Its successor scales the form for a Lagrangian through torsion.
- 391–414. Saturation by integral vectors allows quotient passage. The dual image has order coprime to s, hence odd and finite, and the cut degree defines an admissible multiple.
- 415–439. A rank-power times the dual order kills each required point by the subgroup index. Assemble the data using the saturated images and both paddings.
- 440–471. The CM restrictions and positivity settle embedding fields. Divisibility excludes the bad factors at safe places. Choosing the CM type first gives the stated quantifiers.

## Lib/Shimura/IntegralModel/UniversalFamily.lean | 1–1056

- 1–32. The goal is rigidity over noetherian local pullbacks and classification of marked points at the intersection of levels. Graph closures retain several translations.
- 33–61. The strategy transfers complex theta spanning and uses it for rigidity of maps preserving pairing and points.
- 62–89. Generic restriction is a linear equivalence of sections by the valuative criterion and group base change, for an existing object over the arc.
- 90–118. Transport the exponential back. Pull analytic coordinates across the bundle equality to invoke universality on the complex fiber.
- 119–151. Surjectivity and kernel transport directly, immersion uses pullback. Unchanged theta coordinates and restriction of level sections finish the model.
- 152–180. The rigidity argument will trace down high powers. Multiplication by c cancels the rescaling of the exponential for c nonzero.
- 181–212. Pull theta coordinates along multiplication. Holomorphic rescaling and lattice periodicity allow comparison against the zeroth bundle power to recover a theta function.
- 213–237. To compare a rescaled section with pullback, surjectivity survives division of the argument by c.
- 238–265. Dense generic points test section equality chartwise where the theta denominator is nonzero. The next target is integral span membership under periodicity.
- 266–291. Outside the mapped span any scaling into it must use a nonunit. In particular the associated theta function cannot vanish identically.
- 292–322. Translation stability supplies a scaled representative nonvanishing somewhere on each orbit. Integral scaling would reduce to zero throughout the zero orbit.
- 323–346. If instead the inverse scale is integral, rescale the representative back to force one a nonunit. Then target the sum over torsion translations.
- 347–378. A period divided by c exponentiates to torsion and permutes the trace summands. Thus periodicity suffices before extending the image claim across base change.
- 379–404. The parallelogram law equates Picard classes. Compare section lifts up to scalar via constant functions and use spanning monomials plus injectivity of the return lift.
- 405–430. Define pullback and the desired image on both rings. Compatibility of multiplication with base change supplies a semilinear section lift.
- 431–457. Enumerate arc torsion using the uniformization count. Translation preserves the pulled bundle and base change commutes with the sum and preserves the image.
- 458–477. The lift lemma now controls every trace. Isogeny pullback is injective and its image is translation invariant, leaving the unit torsion count to cancel.
- 478–502. Rigidity tests noetherian local pullbacks. Compose the two base maps and inherit constant functions from the field fiber.
- 503–529. Use Serre spanning above a threshold. One of two consecutive larger integers survives in the field and is a unit after base change, so trace descends spanning.
- 530–558. UniversalFamily records the Dedekind ring, projective smooth base of relative rank minus one and the theta family.
- 559–584. Models indexed by analytic families supply holomorphic evaluation on their domains and dense base points. Finite products are available over schemes.
- 585–619. Assemble sections by product lift. IsPointOf demands a torus model simultaneously realizing all nonzero torsion labels and marked vectors.
- 620–649. Compute base and projections by the product equations. A ball family at zero realizes any datum, allowing a chosen point.
- 650–680. Product extensionality retains base equality even with empty index. A generic realization extends the torus model on the projected arc.
- 681–715. Separatedness recovers arc equality from generic coordinates. Ordinary and divided unit vectors test integrality and level congruence respectively.
- 716–745. Writing k as identity plus an integral level multiple proves the converse torsion action. Nonzero ξ and trace nondegeneracy detect polarization entries.
- 746–771. For an intersection-level isomorphism use integral frame coordinates and unit multiplier to obtain a compatible isogeny.
- 772–796. The level congruence fixes level labels. Pairing preservation and spanning rigidity identify base objects, then the second congruence and marked equality identify projections.
- 797–828. Rewrite point equality as base, torsion and mark agreement. The target lattice equals the exponential kernel under period coordinates.
- 829–858. The identity between two models yields a rational matrix. Polarization equality yields a unit multiplier and injective torsion parametrizations force both directions integral.
- 859–882. Recover each level from torsion agreement, treating zero separately for auxiliary labels. Injectivity into family points handles marks. Reverse via the isogeny lemma.
- 883–913. Take reduced graph closure in the product. The identity isomorphism proves uniqueness and over-morphism extensionality gives the chosen-point criterion.
- 914–947. Projectivity passes through products and closed immersion. A common deep level handles every translate and inverse integrality enlarges the marked lattice.
- 948–970. Build products inductively from the terminal object and binary pullbacks. Add dimensions, then transport through reindexing and limit uniqueness.
- 971–990. No nonzero one-torsion remains. The ν factors contribute their summed dimension before composition with the smooth base.
- 991–1012. Over the dense analytic base choose exponential preimages for every fiber coordinate. Smoothness lifts density and uniqueness identifies the resulting datum.
- 1013–1033. Multiply separate factors via the product map. Equivariance realizes the changed marks on the same model.
- 1034–1056. Package smooth relative dimension, density and multiplication compatibility for the level-one fiber power.

## Lib/Shimura/IntegralModel/BallImmersion.lean | 1–492

- 1–35. The graph-closure strategy needs immersion, finitely many analytic families and arc centers. Complex surjectivity additionally assumes a projection recovering level one.
- 36–64. Differentiate the moving directional derivative at zero. The reciprocal integer sequence of zeros contradicts a nonzero derivative via punctured nonvanishing.
- 65–98. Arbitrary scalar multiples of basis vectors detect matrix equality via torsion. Exact matching with inverse frame change gives every level because the relative matrix is identity.
- 99–125. Project the zero section to get holomorphy. It suffices to show that the derivative of period transport along a stationary base direction is complex linear.
- 126–151. Transport lattice elements and divide by k. Multiplication gives the zero section and first-order constancy reflects through nonzero multiplication.
- 152–179. Test fiber immersion on regular functions. Reciprocal torsion points eventually stay in the chart, giving the second derivative formula on lattice elements.
- 180–203. Extend by real span using additivity and real homogeneity. Complex linearity of the second derivative then forces the base direction zero.
- 204–232. Finite signed frame double cosets allow one ball per representative. Transport reflection and marks by the rational factor, retaining inverse level factor.
- 233–269. Begin the fiber-power immersion by applying the base immersion result and pulling period regularity to parameter pairs. Joint projections detect holomorphy because a factor sees the base, using nonzero ν. Torsion lifts and shifted coordinates depend analytically.
- 270–293. Base projection kills v. With base fixed each marked projection reduces via the jet rule to an immersive uniformization, killing each y i.
- 294–318. The closure projections are jointly monic and each acted coordinate is a point of the translated analytic family, giving holomorphy.
- 319–344. At an arbitrary scheme point require an arc centered through a residue extension, with generic equalities extending for every compatible map. Choose a determining level.
- 345–366. Pick a generic member in each connected domain. Specialization gives a dense finite family and the arc theorem applies. Generic realization extends along its projections.
- 367–397. For a complex center extend its countable residue embedding through the valuation residue field using the cardinal bound. Recompose the center equality.
- 398–426. Surjectivity assumes a level-one map. Pull the corresponding arc object and all full level structures to the complex center.
- 427–449. The structure map gives the correct embedding. Model the center, lift marks through its surjection and obtain positive integral multipliers for components.
- 450–472. Base change the component isogeny and compare Picard classes to extract a rational matrix. Agreement on every torsion class identifies the adelic change.
- 473–492. Compute projected torsion and marks after specialization. Exact matrix identification gives an isomorphism at every level and component equality concludes.

## Lib/Shimura/ThetaModuli/UniversalFamily.lean | 1–535

- 1–29. A reduced closure of projective level coordinates will carry the family over a good localization. Immersions and the tangent bound supply smoothness.
- 30–57. Goodness tests contractions of maximal ideals. The closure construction imports the passage from point data to families.
- 58–83. If the product were a nonunit, maximality and goodness force both coprime translates into one prime. Peak charts require a simultaneous three-index pattern.
- 84–104. Assume good reduction, unit dual order and reduced normalized coordinates. Choose the simultaneous maximizing peak for each s.
- 105–124. The theta shift converts valuations to shifted constants with one common nonzero factor. Cancellation makes the normalized peak a unit and gives chart membership.
- 125–149. The arc lemma requires agreement of the structural embedding and goodness at contraction. It targets cut-out ranks and peak charts at the closed point.
- 150–171. Choose charts over the local ring. Regular transition functions compute both the generic theta ratios and homogeneous residue coordinates.
- 172–197. Normalize every theta vector by a maximal coordinate, nonzero by nonvanishing. Apply the reduction and peak results with these integral coordinates.
- 198–227. Nonvanishing supplies a complex unit, hence a chosen projective point over R realizing each parameter's level coordinates.
- 228–267. Pull hyperplane bundles to the reduced closure. Projection equations transport coordinates and closed immersion into the product yields projectivity.
- 268–301. Joint projections give an embedding. Properness specializes any point over a maximal ideal. A finite dense family gives an arc centered there and contraction gives goodness.
- 302–327. Seek modeled fibers under localization. Verify the structural embedding at all parameters and choose arcs from the finite dense subset.
- 328–355. Apply cut-out and peak results at residue points. The two units and localization monomorphism enter family existence. Open peak charts persist to generizations.
- 356–375. For the full parameter set multiply analytically rescaled theta coordinates over level labels to prove holomorphy into the closure.
- 376–402. Combine homogeneous coordinates of base and fiber using the product embedding. Nonzero scaling and pullback identify the joint uniformization.
- 403–433. Use the closure of just two parameters to avoid assuming density for the full family yet. Their level isomorphism identifies projected points, hence all factors agree.
- 434–458. Generic members of finitely many connected balls suffice by specialization and the just established two-point comparison.
- 459–492. At generic parameters holomorphic uniformization yields immersion. Extend the torus model over the arc and feed spanning rigidity and goodness to the tangent bound for smoothness.
- 493–514. Nonzero localization preserves Dedekind structure. Finite level torsion gives the product closure and finite generic density gives its family.
- 515–535. Smooth neighborhoods of arc centers contain the starting scheme points by generization. Locality glues the dimension statement and chosen models fill the universal fields.

## Lib/Shimura/CongruenceRelation/KernelReduction.lean | 1–887

- 1–30. The target connects characteristic-zero kernel density with special-fiber torsion equations through a distinguished tangent line.
- 31–62. Cartier density concerns finite flat subgroup schemes or cosets over a subring of the algebraically closed field.
- 63–91. Subtract the point value and differentiate annihilator relations. Induction yields a square killed by a nonzero integer and Artinian stabilization gives an annihilator evaluating to one.
- 92–121. Flat scalar extension preserves the nonzero element. Nullstellensatz finds a point annihilating its annihilator. Set up dual-number evaluation and inclusion maps.
- 122–149. Translate the universal point by the infinitesimal difference. Monicity gives a section evaluating to the tangent, hence zero derivative. A colon witness rules out vanishing of the element.
- 150–171. Represent the finite flat kernel affinely and encode the closed condition by an ideal. Additivity supplies coset closure.
- 172–199. Multiples stay in the finite set of complex points, so all are torsion. Cartier kills the ideal and the resulting universal factor pulls back.
- 200–224. Goodness at a field kernel must produce a prime characteristic, an almost-generator and coprimality for the translated β and the level.
- 225–252. The supplied prime identifies the characteristic and excludes zero kernel. Generate modulo the square using Dedekind structure, then apply Nakayama to obtain t.
- 253–275. Full structures label sections on the valuation ring. The intended local equation comes from a function detecting one tangent direction.
- 276–300. Place torsion is killed by the entire structural kernel. Precomposition makes the algebra change linear and respects composition.
- 301–327. Pull the full structure to the complex fiber. Generic injectivity and equal torsion counts label every required kernel point. Restriction reflects the kernel equality.
- 328–359. The tangent line is additive with nonzero generator, structural action, dual-number scaling and containment of the conjugate translate's image.
- 360–382. Signature supplies étale coordinates and a unit-entry eigenvector. Unique tangent lifts of multiples give additivity from the Jacobian rule.
- 383–408. The unit coordinate detects the generator. Coordinate uniqueness proves eigenaction and scaling. The scalar term disappears modulo the kernel, leaving rank one.
- 409–436. At a point of the d-kernel translate the line generator by the constant lift. Vanishing of ρ d ensures factorization through that kernel.
- 437–468. Choose a function detecting the translated generator. Bézout expresses any tangent difference via the conjugate translate. Monicity yields scalar proportionality, so one derivative suffices.
- 469–503. Apply detection to positive powers, retaining coprimality. Vanishing after ring change can be tested on any over-map with the same underlying morphism.
- 504–528. Count by indices through the point. Local equations encode two implications with different hypotheses on kernel containment and scaling.
- 529–558. Induct on distinct sections. A tangent-based colon witness makes the parameter difference generate the section kernel up to a factor mapping to a unit.
- 559–579. Other sections cannot annihilate that difference without coinciding. Domain cancellation leaves the quotient vanishing on the rest and induction adds one power.
- 580–618. For converse divisibility choose parameter differences for sections through the point and differences mapping to units for all others. The product vanishes along every section and divides the desired power after evaluation. Prepare to transfer vanishing by density.
- 619–639. Factor scaled torsion through the principal quotient. Kernel density supplies a factor after ring change and canceling the immersion kills F.
- 640–667. Factor killed labels through the affine kernel using linearity. For the reverse implication require distinct sections and one shared difference at those through o.
- 668–687. The zero-section pullback ideal vanishes along each label. The divisibility lemma makes its image killed by G, giving the requested factorization.
- 688–716. Coprimality excludes zero translate. Its next power yields a finite flat kernel containing z and every allowed label.
- 717–745. Subtract the detected function from its residue lift to get t. Section injectivity and finite freeness ensure finite indexing. Monicity identifies section counts.
- 746–774. Locality makes nonvanishing functions units. The product and ideal arguments prove the two equation clauses. Reduction is additive by base change.
- 775–800. Rewrite reduced equality via point equivalence. If c kills a label then multiplication by t places it in place torsion by the ideal containment.
- 801–829. The parameter statement ties its nilpotence exponent to the reduction fiber and tests maps killing the parameter over zero. Extract arithmetic witnesses from goodness.
- 830–851. A singleton zero fiber would make the parameter itself zero at the nonzero dual-number generator. Applying the identity algebra map contradicts nonvanishing.
- 852–887. Take M one and all place labels. The near-unit fixes the point and scales c-torsion into place torsion, producing the nilpotence power. For a zero closed value take just the zero section and the identity isogeny. Its count is one, and point equivalence reflects vanishing.

## Lib/Shimura/CongruenceRelation/HeckeNeighbours.lean | 1–1053

- 1–31. The geometric congruence step studies inverse action on torsion followed by comparison of Frobenius-twisted reductions.
- 32–58. The target is pointwise dependence only on the sum with a nonzero subspace. Begin with the residue-vector description.
- 59–89. Divide integral lifts at w by a uniformizer. Equality of kernels with residue reduction factors the map through an injection.
- 90–120. Annihilation and equal finite counts identify its range. Apply the same reduction criterion to matrix products. Scalar killing is entrywise valuation control.
- 121–145. Splitting below w removes the central factor there, leaving the basic representative after inversion. Away from w and the conjugate fiber both factors vanish from the action.
- 146–169. Idele norm compatibility computes the multiplier as q to the rank. The unitary local term preserves that frame.
- 170–194. On level torsion the inverse acts identically at level divisors and preserves integral vectors elsewhere.
- 195–222. For simultaneous β-translate-power and inverse-matrix annihilation check every place. At w a single uniformizer suffices by the inverse-entry bound.
- 223–242. Elsewhere a translate divisor cannot be over the conjugate prime by coprimality. Use trivial matrix action there and the unit translate at remaining places.
- 243–265. The second section assumes good safe reduction and the specified β for comparison after twisting by the complementary dimension.
- 266–296. Translate inhabited fibers to the kernel to count by index. The inverse Gram identity factors q to the rank through the inverse matrix with integral left factor.
- 297–324. The characteristic divides the translated quadratic norm, giving a product annihilator. A q-power Frobenius fixes the structural map by residue arithmetic.
- 325–357. Closed zero-section factorization extends annihilation by torsion density. Inverse Hecke action fixes level labels by representing their classes.
- 358–386. Injectivity on target torsion translates killed sections into inverse-matrix annihilation, hence the q bound and the primary place restriction.
- 387–409. Bundle these three implications for any map with the required torsion action. The primary restriction uses the chosen quadratic generator.
- 410–438. Apply the integral-matrix test at w. The basic representative's reduction has kernel C, identifying exactly which residue labels are killed.
- 439–460. Equal Picard multipliers identify pairings on the source. Faithfully flat descent extends the identity through the isogeny.
- 461–487. Mutual factorization after conjugate scaling gives one annihilator on the kernel. For the other use rigidity of x and the given characteristic-power bound.
- 488–525. Adjointness moves the scalar across the pairing, forcing vanishing. Bézout removes both powers to obtain actual additive factorization. Epimorphism cancellation proves linearity and pairing descent checks preservation. Rigidity with matching base and level gives equal objects and compatible family maps.
- 526–561. Absolute Frobenius forms a natural transformation between two structural maps. Twisted reduction records the point equation, linearity and section compatibility.
- 562–589. Obtain the reduction by group base change. Pull back the Picard identity on the universal point, multiplying its scalar by the Frobenius degree in the exponent.
- 590–613. A surjective residue map and bijective field Frobenius give a closed immersion. Lift a preimage via pullback and use that absolute Frobenius fixes underlying points.
- 614–643. For a local kernel point its multiple vanishes after Frobenius by the original kernel bound. The multiplier identity kills its pairing so rigidity removes the twist.
- 644–672. Construct the twisted target and map. Nonzero multiplier yields local quasi-finiteness and the established surjectivity promotes it to an isogeny.
- 673–704. The scaled factorization criterion requires injective kernel label families, a primary annihilator and equality of section counts after the respective Frobenius weights.
- 705–730. Test on finite local algebras, choose a residue map by Nullstellensatz and get one parameter for both scaled-point equations. Ring Frobenius realizes the twist.
- 731–750. The first equation vanishes to its weighted power. Rewriting by the count identity gives the second equation and hence kernel containment after scaling.
- 751–790. Rigidity for the two targets needs common multiplier and base map, full level compatibility, mutual scaled factors and the kernel bound on the second map. Remove the conjugate power by the previous factor lemma. The resulting j respects levels by section compatibility and hence lies over the family.
- 791–814. Scaling by the conjugate power preserves killed sections and forces primary torsion by the norm identity. Obtain an element of C via the residue-kernel test.
- 815–846. For each subspace the weighted fiber size depends only on the reduction image by rank cardinality. Adding a line reducing to zero preserves that image by residue surjectivity.
- 847–875. Set up comparison with an injective residue parametrization covering place torsion, a rigid source and linear isogenies indexed by subspaces.
- 876–906. Assume the primary restriction, exact residue kernels, equal twisted multipliers, rigidity, matching base maps and weighted counts. The sought factor respects the family.
- 907–939. Density and rigidity transfer the kernel bound. Apply scaled factorization to both count equalities and remove powers by the two-target lemma.
- 940–965. The pointwise theorem starts from an arc realizing a level-one point, a surjection onto an algebraically closed field and a good safe place.
- 966–992. Assume prescribed complementary exponents and neighboring points. Extract their models and identity-matrix isogenies with the required torsion action.
- 993–1018. Use goodness and the kernel parameter theorem to choose a nonzero label reducing to zero. Complementary ranks make all twisted multipliers equal.
- 1019–1053. Identify kernels and enlarge annihilating powers to the common multiplier. The collapsed label spans W and the twists preserve the base homomorphism. Apply count comparison with rigidity from each torus model. Equality on the base and compatibility on pulled marked sections prove dependence through join with W.

## Lib/Shimura/IntegralModel/TowerExistence.lean | 1–476

- 1–31. The model will be built from a universal family. Graph translations, fiberwise cancellation, safety and neatness specify distinct requirements.
- 32–61. Only the base needs smoothness. Start the cancellation proof by aggregating signed powers according to joining W.
- 62–84. Lower sums vanish by emptiness or the zero factor in the subspace q-binomial formula. Möbius inversion kills each joined coefficient, hence any further image.
- 85–107. The graph relation assumes legs matching every Hecke translate plus the original projection. Residue cardinality determines the complementary Frobenius twists.
- 108–135. Lift through a residue point to an arc. Maximality identifies w, giving join factorization and cancellation. Frobenius naturality and epimorphic field spectra descend equality.
- 136–160. The tangent statement requires an actual level isomorphism fixing the marked reflection and separability. The polynomial comparison allows the specified scalar.
- 161–189. Take a linearized ball family and a universal jet. Composing directional jets with the legs gives the original family and its linear reparametrization locally.
- 190–217. Compute dimension and center. Equal first-leg jets imply a stationary difference killed by immersion. Chain rule and jet uniqueness compare the second leg.
- 218–239. Equal base points yield a rational isomorphism. Inverse level translation removes its relative level part, so the determining deep level identifies closure points.
- 240–263. Package genuine translating maps with witnesses. The identity-leg map supplies an inhabitant for arbitrary cosets, with its compatibility hypothesis unused here.
- 264–288. Equal cosets induce identical translates by identity level isomorphism, so separation gives map equality. Algebraicity over the integers proves characteristic-zero injectivity.
- 289–310. Quotient the level by the normal core of the deeper subgroup. Index closure factors by representatives times enlarged level pairs.
- 311–330. The chosen representative differs by deep level. Conjugation puts the difference into both required levels so the projection formula holds for any representative.
- 331–353. Lift inverse permutation of factors to a deck map. Freeness will use the extra pair with level M.
- 354–378. Compare translated points at all conjugating indices. Neatness forces the rational automorphism trivial, leaving precisely normal-core membership.
- 379–405. Assuming neatness, the specified β, goodness at safe places and nonzero ν, choose simultaneous deep levels, smooth base and closures.
- 406–431. Define supported legs by actual translation, check identity and composition on points and descend the deck action through the normal core.
- 432–454. Once all translated target pairs appear, projection maps lift translation and respect all supported legs. The identity projection gives point surjectivity and classification.
- 455–476. For covering use deck invariance, closed dense image and simple transitivity from translation and neatness. The tangent and congruence lemmas fill the remaining fields.

## Lib/Shimura/Transfer/MarkedPairs.lean | 1–231

- 1–32. The orbit count uses a mark on an eigenvalue and the signed-frame guard. Separability matters for reflection classification.
- 33–59. Polynomial evaluation is equivariant under rational conjugation. Signed frames transport in both directions using inverse similitudes.
- 60–79. Extract the representative's weight multiplicatively and restrict the finsum to the assumed finite unweighted support.
- 80–100. Separable numbered roots diagonalize the matrix. Evaluation of the interpolant at each node gives the corresponding diagonal sign matrix.
- 101–125. Write the doubled coordinate projection as an outer product and conjugate to verify reflection. The inverse direction also identifies the eigenvalue.
- 126–152. In the diagonal basis commutation kills off-diagonal products. A nonzero summand of the dot product singles out the only surviving entry and forces it to be two.
- 153–179. The coordinate projection gives scalar action on J plus identity. Comparing diagonal entries gives uniqueness. Permutation action transports coefficients.
- 180–203. The fixed delta image proves invariance under level conjugation. A supported coset representative and level closure put every nonzero argument in GUPlus.
- 204–231. Express both chosen representatives by rational and level changes. Characteristic polynomial, sign condition and coset evaluation survive, proving the formula on any triple.

## Lib/Shimura/Transfer/Lefschetz.lean | 1–546

- 1–30. Group coincidences by marked class. Lattice solutions should cancel the local denominator and the deck group gives the remaining multiplicity.
- 31–63. Nullity is conditional on regularity and tests even multipliers. Occurrence rejects universal left annihilation for every word combination normalized at θ.
- 64–94. Frame integrality restricts βz to an integral lattice operator A. Compare the ambient action with identity minus twice A.
- 95–119. The integral determinant is odd. Compute the complex determinant by coordinates and pair embeddings with conjugates to identify the preimage index.
- 120–142. Orbit equality means rational conjugacy with unchanged mark plus a level isomorphism after replacing target marks by transported marks.
- 143–172. Equality after deck motion implies base isomorphism. Neatness identifies the lattice classes and torsor freeness identifies deck elements.
- 173–199. Solution vectors form a preimage lattice. Nonzero coset support gives inverse integrality and hence determinant and quotient size.
- 200–235. Fixed pairs require support, reflection and solution membership. Conjugate by an isomorphism, transfer lattice solutions and subtract the marked discrepancy.
- 236–274. Regularity selects the unique reflection mark. Equal cosets make the ratio of any competing matrices a level automorphism, eliminated by neatness. Evaluation at one is set up to turn the interpolated product into the size of the tuple of solution quotients.
- 275–306. Determinant root products complete evaluation. Expanding acted level isomorphism recovers the coset, reflection and solution conditions. Nonzero determinants prevent denominator zeros.
- 307–332. Any contributing orbit is realized with zero marks since regularity gives a genuine reflection. Deck changes preserve projection.
- 333–357. Equal triple class supplies an isomorphism transporting marks to solutions. Take quotient representatives and use torsor transitivity to recover the lifted point.
- 358–386. Conversely deck equality induces a base isomorphism transporting the fixed pair. Two pairs at one point in one class agree by neatness.
- 387–412. Reflection equivariance supplies fixedness and the acted isomorphism criterion gives exactly the input needed by the model tangent field.
- 413–437. Set up the coincidence fiber bijection assuming chosen point lifts and uniquely labeled coincidences. Its map forgets the coset.
- 438–459. Class equality puts points in range. Neatness recovers the pair and coset from each point. Transport back and use uniqueness for surjectivity.
- 460–484. Assume eventual geometric nullity and restrict to regular b. Choose one deep level containing all representatives by finite support.
- 485–513. Translate coincidence membership to the three conditions and select unique pairs. Their tangent polynomials are nonzero at one so geometric nullity gives finiteness and a zero sum.
- 514–546. Zero solutions put every contributing class in the finite image. Bijection and injectivity count each fiber as solutions times deck order. Evaluation cancels solutions and the uniform deck factor leaves vanishing.

## Lib/Shimura/TraceFormula/TestFunction.lean | 1–388

- 1–34. Combine character averaging with an injective dominant operator at another split place. Regularity will be deduced from local support.
- 35–71. Test vectors require cuspidal eigenaction at the first place and maximal compact invariance at the second, along with level and conjugate exclusions.
- 72–93. The local construction prescribes support, universal eigenaction and evaluation after removing the central factor and applying an auxiliary operator.
- 94–123. Intersect local level with its conjugate. Compactness gives finite index. Weight representatives by reciprocal character and index, and check the translated input is subgroup fixed.
- 124–145. Right invariance and left character covariance give eigenaction. Centrality and integrality give the double-commuting support needed for algebra membership.
- 146–174. Strip the central factor and cancel character values to sum a normalized constant. For dominant products split the middle Iwahori element and move factors across diagonals.
- 175–202. Strict valuation growth persists under multiplication. A nonzero coset coefficient supplies a supported strictly dominant representative for the regularity argument.
- 203–231. Absorb the level discrepancy into the Iwahori double coset. Local diagonalization of the transpose gives roots with unchanged distinct valuations and separability descends.
- 232–257. Span multiplication inducts over positive powers. The desired second-place operator also needs injectivity on fixed vectors and commutation with locally trivial terms.
- 258–297. Choose a dominant injective operator on smooth vectors. A central reciprocal integer clears inverse denominators, enabling the local average. Pro-Iwahori fixedness implies smoothness. Extend compact averaging linearly and recover the injective operator after removing the scalar. Vanishing contradicts injectivity.
- 298–318. Commutation extends on both spans. Dual component inverts the scalar, producing a common factor N preserving strict growth.
- 319–342. Require c to fix the test vector with support trivial at the second place. Comparing character action and level fixedness on the nonzero vector proves character triviality there.
- 343–362. Construct both averages. Level exclusions rule out conjugate places so the first average times c commutes with the second and the product has dominant support.
- 363–388. Commute the fixing product past earlier powers and induct using second-place injectivity. Reorder a positive power with the first average outermost to recover character action.

## Lib/Shimura/TraceFormula/MarkedDefiniteSums.lean | 1–850

- 1–32. Irreducible terms will match by changing signs. Reducible terms use translation within unipotent blocks and a nontrivial character.
- 33–56. The comparison is a finite coset version of a trace argument with odd rank for sign matching. Orbit classes are invariant under action.
- 57–76. Freeness makes the orbit map injective. Equivariance identifies its restricted image with the block intersection, counting it by the block stabilizer.
- 77–101. Translate a chosen representative to characterize classes meeting a block. The cancellation criterion assumes finite support inside contributing blocks.
- 102–124. Infinite global support gives zero by finsum convention. Otherwise partition by block orbits and compute constant fiber size using point freeness.
- 125–149. Transfer the zero sum to the class image and identify the supported partition piece. A wrapper bundles local assumptions.
- 150–189. Descend r injectively to cosets. Left translation permutes the quotient and a nonidentity scalar multiplying the same sum forces zero. Compact representatives meet finitely many cosets of an open subgroup, bounding supported image points.
- 190–211. For a separable reducible nonunit split into coprime factors. A Bézout summand is idempotent modulo their product and each complementary piece shares a factor.
- 212–237. Cayley–Hamilton turns this choice into a matrix idempotent. Positive degree and the unit-evaluation criterion exclude zero and one.
- 238–262. Polynomial evaluation respects conjugation by semiconjugacy. Transport radical membership by conjugating its additive parameter.
- 263–284. A radical element fixes e on the right under inverse multiplication. Evaluating the chosen polynomial on the conjugate recovers ea and reconstructs the radical element.
- 285–313. A polynomial difference supplies the conjugating radical element for left translation. Commutativity gives radical inclusion under self-conjugation and conjugating back gives equality.
- 314–343. Cuspidality supplies a radical element with nonidentity character for proper splitting idempotents. Recover triples from chosen representatives.
- 344–373. Triple equality means a level discrepancy and equal matrices for fixed marks. Rational action preserves inverse frame coordinates and right translation conjugates them.
- 374–395. Split insertion conjugates localAut directly. Its inverse-transpose convention makes its characteristic polynomial the localized polynomial of y.
- 396–419. Parameterize blocks by the additive radical, retaining y and mark. Representative independence reduces to one inclusion and its inverse.
- 420–445. Transport the radical by the dual level component. Similitude conjugation absorbs the discrepancy. Radical shifts merely reparametrize by multiplication.
- 446–476. Rational action translates blocks because frame coordinates are unchanged. The chosen-representative block contains its center and is equivariant throughout the block.
- 477–498. A triple stabilizer preserves y and therefore the polynomial reflection. Its frame component is level, so neatness gives triviality.
- 499–523. Evaluate the eigenvector equation for the trivial-coset image at j inverse. Left translation has inverse character and contributing dual matrices are integral.
- 524–545. Split shifts preserve signature and weight. For similitudes only the local factor changes under conjugation, leaving a fixed residual product.
- 546–570. Two block parameters agree precisely modulo the pullback of level through radical and split insertion. This enables compact-support counting.
- 571–593. Evaluate the fixed splitting polynomial on integral local matrices to get compact parameters. Radical recovery and openness give finite block support.
- 594–625. Translate by the parameter realizing jg as a conjugate. Radical commutation yields left multiplication by j throughout, hence cancellation by its nontrivial inverse character.
- 626–649. For a weight vanishing on irreducibles, use block cancellation on the quotient. A nonzero term supplies the signed frame and nonzero coefficient and weight.
- 650–689. Regularity survives localization and monic irreducibility would descend, contradicting the weight. Cuspidality supplies j, neatness gives freeness and nonzero level gives finiteness. Only unmarked roots at the base place get negative signs in the marked case. Odd rank gives even parity of their count.
- 690–711. At the exceptional place interpolation gives the defining polynomial. Elsewhere interpolation of one uses injectivity and the mark as a nonemptiness witness.
- 712–735. Convert signed frames to sign types using conjugation-fixed reflection and the similitude/root identity for irreducible y. Reverse via frame and positivity fields.
- 736–763. Odd parity permits an orbit permutation changing marked signs to definite for irreducible-supported weights.
- 764–790. The moving matrix commutes with the centralizer so the Hecke argument stays fixed. Nonzero product supplies irreducibility and a scalar frame for the sign comparison.
- 791–829. The combined comparison assumes separate finite unweighted supports along with neatness, odd rank, regularity and the cuspidal type. Use the common finite support within each sign to subtract the zero reducible sum. Match the residual irreducible part by sign change.
- 830–850. Restate directly with countTerm and a uniform finiteness hypothesis specialized to the two flags.

## Lib/Shimura/Transfer/WeightOccurs.lean | 1–710

- 1–30. Occurrence tests local term noncancellation. The coefficient character uses Schur and determinant data with jumps depending on the CM embedding.
- 31–61. For finite complex dimension compare every matrix power trace with the zero endomorphism, including equal identity traces at power zero. Characteristic polynomial equality implies nilpotence.
- 62–88. Odd degree gives the negative root product at coefficient zero. Induct over safe words to keep support in GU with trivial selected dual component.
- 89–109. The selected place divides the level so it misses both supports by safety. Evaluating the split and central factors gives identity.
- 110–134. Word action on a common eigenvector follows by induction and scalar multiplication. The next sum isolates dependence on the marked root.
- 135–158. Assume a Schur factor at the base and specific determinant powers at the conjugate and other chosen embeddings. Separability identifies the marked Lie root uniquely.
- 159–182. Count a minus one variable factors at the conjugate and a at other CM embeddings. Opposite embeddings there are constant. Apply the Schur interpolation identity at the base.
- 183–205. Pair embeddings to pull a fixed monomial out of the marked sum. Its degree shift determines the nullity test.
- 206–236. The trace comparison assumes a character identity on separable matrices. Nullity supplies finite marked support and vanishing. Divide the target coefficient by its nonzero multiplicity.
- 237–256. Sum the normalized coefficients to recover the character. The definite trace formula and both support bounds identify the trace with a finite marked sum.
- 257–276. Form a linear functional by Lagrange multiplication, coefficient extraction and dot product. Degree and root counts let independence of doubled embeddings extend vanishing to the q products.
- 277–302. Test eigenforms combine definite membership, two local test conditions and simultaneous safe eigenvalues. Occurrence is required at each shifted exponent.
- 303–329. Assume every left multiple of the normalized word polynomial is null. Safe-word support ensures triviality at the second test place.
- 330–352. Normalization fixes φ. The test multiplier preserves nonvanishing under every power and makes positive powers regular of type χ. Each ends in p so trace vanishes, contradicting nilpotence on finite forms.
- 353–378. Reverse both determinant indices after inverting roots to shift exponents without a sign. Factor a common nonnegative shift in the integer bialternant formula.
- 379–402. Weyl comparison prescribes Schur and determinant factors in each pair of embeddings depending on a predicate, with reversed complemented exponents on the inverse branch.
- 403–424. Enumerated roots are nonzero by invertibility. Inverse-reversed or conjugate lists remain injective and give the chosen component spectra.
- 425–448. Cancel the nonzero Vandermonde product and apply Weyl. On inverse components both determinants gain the same reversal factor, reducing to the shifted bialternant.
- 449–473. The transpose branch uses the direct bialternant. Scalar action sums Schur degrees and determinant exponents with signed multiplicities.
- 474–498. Quadratic degree forces exactly the pair of conjugate embeddings. The two alternatives determine evaluation after restriction.
- 499–538. Extend by chosen embedding or inverse transpose of the conjugate. Twist by an inverse determinant norm power and pass from matrices to linear maps. On the unitary subgroup conjugate determinant pairs multiply to one and the two embedding branches coincide. Entry conjugation offsets that of the weight action.
- 539–563. Quadratic scalars enter with opposite exponents according to restriction. The Weyl degree sum gives B for the conjugate embedding.
- 564–583. Each paired norm contributes the same product. Combining the inverse twist and B gives central exponents μ and μ minus B.
- 584–612. The coefficient system requires compatibility with the unitary and central actions, nonnegative shifted jumps and occurrence for every matching auxiliary CM base.
- 613–641. Matrix trace and scalar pullout compute the twisted character on the inverse. The target is one system for the given odd rank and weight.
- 642–661. Bound the absolute values of all signed exponents by m before conversion to naturals. Choose Schur exactly on embeddings extending s₀ and determinant powers elsewhere.
- 662–681. The conjugate restriction dichotomy verifies both branches of the character formula. Set μ from m, rank and number of infinite places.
- 682–710. Pick the index or its reversal to express each shifted jump as the target natural degree. This gives nonnegativity. The auxiliary CM base selects precisely the needed Schur embedding for occurrence.

## Lib/Shimura/CongruenceRelation/EichlerShimura.lean | 1–219

- 1–30. Overview separates the trivial action of absolute Frobenius on coefficients from the inverse Galois powers in the desired pullback. Charted smooth base change supplies lifts of classes.
- 31–54. Set the place, prime and group action assumptions. Only rings actually supporting a point need kill p to define absolute Frobenius.
- 55–79. Functoriality under composition gives naturality of raising coordinates to p^j. Reduce pullback on rational classes to pure tensors.
- 80–109. Prime ideals are unchanged by inverse image under Frobenius. This fixes functions and hence Witt coefficients. Restrict injectively to the tautological point, then move Frobenius across to the coefficients.
- 110–140. Lift the class on proper charted Y over Ω to A. Restrict g to inverse powers on A using decomposition membership and R-linearity, composing each transition with its given morphism.
- 141–168. Recover the Ω sum by functorial pullback and linearity. On W proper base change makes restriction to points killing the maximal ideal injective. Those rings kill p.
- 169–192. Insert the now harmless absolute Frobenius factors. Properness reduces density of the cancellation locus to coincidences at geometric points. The valuation congruence exactly undoes the restricted inverse action there.
- 193–219. All base coordinates thus agree. Apply cancellation on the W component and transfer along coincident indices. Inertia follows by taking g inverse, f zero and two identities with opposite coefficients.

## Lib/Shimura/Eigenspace.lean | 1–769

- 1–27. Introduce the largest simultaneous eigenquotient, the polynomial consequence and the implication from a missing weight. The overview fixes CM, signature and safe-place conventions.
- 28–56. Record dependencies from model to definite forms and Galois representation. Its dimension stays open. Jump containment requires a safe induced place and controls a specified embedding.
- 57–80. Survey theta uniformisation through transfer. Mutual commutation of the operators is flagged for the missing jump argument.
- 81–113. Distinguish weight vectors from semilinear weight forms. The polynomial is evaluated on linearised Frobenius with potential crystallinity built into the claim. The group maps with open image.
- 114–144. The defining maps intertwine the group, span over the algebraic closure and turn T into θ. Factorisation asks only for the eigenvalue condition on the test family.
- 145–169. Assume finite total dimension and continuity after arbitrary linear coordinates. Base change the direct sum, quotient by the span of T minus its prescribed scalar, then choose coordinates.
- 170–194. First check spanning via a second quotient and eigenvalues by membership in the first kernel. The extended sum of any eligible family kills the relations. Apply factorisation to translates using commutation.
- 195–215. Verify the group law on spanning images and take matrix units. Continuity on generators extends via the submodule of vectors with continuous orbit maps.
- 216–235. Equivariance of every scalar multiple of F transfers crystalline period spanning by additive closure. State the polynomial implication with powers scaled by f.
- 236–275. Reduce the tensor identity to pure tensors and then to scalar multiples of generators, using crystallinity to supply potential crystallinity. Restrict each scaled map to integral scalars. Naturality and multiplicativity move Frobenius powers inside the base-changed map. Tensor induction does the same for T coefficients. Expand monomial evaluation and sum the assumed relation.
- 276–304. For zero jump seek words evaluating to one at the conjugate eigenvalues and killing that weight. Let each word pull back a family of weight forms.
- 305–329. A simultaneous eigenfamily factors through a γ-semilinear form by twisting the scalar action. Its weight follows on generators, so zero jump kills it. Commutation now supplies the word combination.
- 330–350. Obtain a Hodge–Tate frame and pair tensors with each basis form. Shift the combination onto the form and use annihilation directly at equal weight.
- 351–374. For unequal weights pair the eigencondition on a finite tensor sum near identity and invoke Tate on the nontrivial twist. Every functional arises from the pairing, so dual separation finishes.
- 375–409. Introduce the model application. Write a localisation element times a denominator as an integer. The denominator lies outside the prime, so the integer bound descends to the element.
- 410–435. Formulate eventual equality of coset sums with word action through the legs, tested against additive maps. Require neatness, integrality at A and compatible embeddings.
- 436–459. The killing hypothesis ranges over degrees up to twice the dimension. Pass to a common deep level by finiteness and reduce nullity by Woods Hole using smoothness and projectivity.
- 460–481. Hodge–Tate comparison supplies a weight vector of degree q plus h. The word identity and interchanged sums reduce each tested value to the image of the zero vector.
- 482–508. Jump occurrence uses nonnegative input weights, global Hecke equivariance and an eigenquotient and crystalline hypothesis on the decomposition group. The specified multiset is empty off the base embedding.
- 509–534. Membership selects the base embedding. Lift to a natural weight, absorb the local automorphism into ε and transport the normalized combination back. Nullity for all left factors contradicts occurrence.
- 535–560. Away from ℓ assume an injective identity leg and a pullback formula grouped by subspace dimension on levels carrying all inverse isogenies.
- 561–588. Geometric Frobenius means its inverse satisfies IsFrob. Supply charts, identify the residue characteristic and residue cardinality power, and instantiate the model congruence over A.
- 589–608. Check the matrix polynomial on spanning generators. Pull its summands back inside F using both intertwining equations. Apply leg injectivity and regroup the cohomological congruence by dimension.
- 609–637. At ℓ the corresponding identity for Hecke operators is required after restricting scalars to ℤℓ and tensoring with Bmax.
- 638–664. Here use the local quotient, crystalline input, place embedding and a Weil pair. Supply geometric instances and the model congruence again.
- 665–688. The Weil pair identifies q as ℓ^k. Use the crystalline comparison relation on the tensor space, whose leg stays injective by flatness. This gives polynomial annihilation on the local quotient.
- 689–714. Package a single continuous representation satisfying local conditions at all safe places, assuming all denominators avoid those primes. Smooth and projective data supply charts and comparison hypotheses.
- 715–740. Transfer supplies injection and descent. Simultaneously choose enough legs at each place, obtain the action and base change its identity. Check equivariance after injection and form the continuous quotient.
- 741–769. At each place prove integrality, get crystallinity from the empty relation and restrict equivariance to the decomposition group. Combine both polynomial results and jump containment. Triviality on inertia descends on spanning images.

