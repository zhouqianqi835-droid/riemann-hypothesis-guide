## Lib/Shimura/HeckeTower/HeckeData.lean | 1–1000

- 1–29. The roadmap connects universal group ring actions to fixed point weights and neatness through frame rigidity.
- 30–60. Frame multipliers and inverse integrality distinguish GU and GUPlus. Basic representatives encode kernels of given dimension.
- 61–97. cosetFn acts on the trivial coset vector. fixedToEigen quantifies over representations on Type 0 and closes under scalars by commutativity.
- 98–126. The trivial vector is fixed by coset equality. Contraposition and span induction force each nonzero coset coefficient to have a representative in D.
- 127–153. Products of spans reduce to products of basis elements. Signed frames impose positivity away from the base place.
- 154–180. A translate of the quadratic generator coprime to its conjugate witnesses splitting. Pick a rational prime below and apply the quadratic decomposition alternatives.
- 181–216. A fixed conjugate prime would contain both coprime elements. Identifying the second prime excludes inertia and gives prime norm and the exact fibre.
- 217–249. HasQuadSubfield bundles the congruence and algebra. Epsilon selects an injection into ℂ with a root enumeration guarantee conditional on existence.
- 250–279. Interpolate signs with one positive mark and evaluate on the complex matrix. In the definite branch the polynomial is constant one.
- 280–311. Rational matrices translate the coset and conjugate y while preserving the mark. The frame expression uses inverse y. Split insertion takes inverse transpose.
- 312–340. Dual evaluation reverses insertion locally. Cuspidality demands character detection in each proper idempotent radical. The central map conjugates the included idele.
- 341–377. Safety demands the quadratic split witness, level avoidance at w and avoidance at every place over the conjugate base prime.
- 378–406. Inverse isogenies combine inverse norm powers indexed by dimension with transposed representatives. heckeSum filters subspaces by that dimension.
- 407–436. The algebra intersects inverse integral support with preservation of principal invariants. Multiplication uses support closure and composition in each representation.
- 437–461. countTerm tests chosen representatives for signedness then multiplies the inverse frame coefficient by the marked weight. Regularity requires separability wherever that coefficient survives.
- 462–495. Lie roots pick the mark, exclude its conjugate at the opposite embedding and otherwise follow the CM type. localTerm multiplies a rescaled interpolation basis by all twisted factors.
- 496–530. A primitive root forces degree at least three via totients, giving a second infinite place by the CM degree formula.
- 531–558. Class number one decomposes the rational idele. The product formula gives inverse absolute principal scalar and its sign adjusts the remaining unit.
- 559–591. Scalar frames yield GU membership and level elements have integral inverse. The inverse Gram expression and fixed rational multiplier descend hermitian symmetry by injectivity.
- 592–619. Unitary points give identity frames. A diagonal entry of the inverse Gram expression shows c integral everywhere, using a nonempty index type.
- 620–644. Level inversion yields integral c and reciprocal. Their integer product and positivity force c equal to one.
- 645–665. Compare frame units by their quotient. A positive trace supplies a nonzero rational basis coordinate for extracting this quotient.
- 666–689. The adelic trace coordinate identifies a rational ratio. Injectivity descends scaling, positivity fixes its sign and the identity level argument forces one.
- 690–719. Transport both forms to a common frame. At a second place positive scaling and invertible conjugation preserve definiteness, invoking uniqueness.
- 720–743. An automorphism scales β and commutes with the sign matrix at each place by the base conjugation hypothesis.
- 744–765. Extract a nonzero eigenvector by the characteristic equation. Pair the similitude with the signed form and cancel its positive value to identify squared modulus.
- 766–794. Cyclic trace and contraction give an integer in I. Unit roots with multiplicity bound each conjugate trace difference by twice the dimension.
- 795–815. The CM norm is a product of squared absolute values. Uniform bounds thus contribute the full field degree as exponent.
- 816–837. Divisibility by the ideal norm and a strict smaller bound force the trace difference norm to vanish, hence the difference vanishes.
- 838–854. The Kronecker form on vectorized matrices is positive. Expanding on y minus one cancels the traces and forces equality by embedding injectivity.
- 855–879. Assemble rigidity using multiplier one, unit roots and large norm, then choose an off-base positive place for the last trace argument.
- 880–901. Neatness requires nonzero level plus triviality of rational stabilizers preserving the sign, both available as projections.
- 902–927. Northcott discards bounded norms. Adelic divisibility reflects to integers for nonzero level, putting contraction inside the large prime as required.
- 928–959. For definite unitary matrices the diagonal entry bounds directly control the trace at every embedding.
- 960–978. Intersect reduction kernels and use distinctness to contract into the prime product. Multiplicativity supplies the norm bound and identity positivity finishes.
- 979–1000. Expand the class stabilizer, recover simultaneous trivial reductions from the level inclusion and apply definite rigidity to its rational witness.

## Lib/Shimura/HeckeTower/Model.lean | 1–929

- 1–29. The introduction separates tower axioms, local operators, torsion cardinalities and eventual depth.
- 30–63. The action only needs translations at sufficiently high levels and descent of invariants. Analytic points carry ν vectors.
- 64–93. Model indexes covers by finite pairs. All cosets have legs, but translation identities are promised only for designated indices, eventually for each GUPlus element.
- 94–120. Deck maps translate by a level element. Surjectivity concerns cover points while level isomorphism characterizes equality after the identity leg. Multiplied legs implement analytic action.
- 121–153. Proper smooth base, reduced projective covers, Galois covering, marked tangent formula and safe Frobenius relation are fields to supply. The last requires all subspace legs.
- 154–179. The local calculation sets up two safe place and degree pairs and a representation over a general commutative ring.
- 180–212. Transpose the inverse unitary equation to define entry conjugation. Split insertion stays unitary and evaluating its dual component retracts it.
- 213–239. Scalar Gram matrices ensure conjugation preserves unitarity. Support and equality at w identify the conjugate and imply commutation for trivial dual component.
- 240–268. Inverse transpose preserves integrality. To test level membership compare entries placewise with possibly different level elements at divisors.
- 269–293. Continuity gives openness for nonzero level. Reinserting the dual component agrees with κ at w and one at all other divisors when the conjugate prime is avoided.
- 294–315. Removing the local factor leaves a similitude in the kernel of the retraction, hence commuting with the whole local image.
- 316–347. Under the support bicommutant condition this remainder commutes with b by span closure and fixes the input. Local fixedness handles the remaining factor.
- 348–374. Density extends the quadratic norm formula to adeles. It gives the scalar Gram expression and hence central GU membership.
- 375–409. Record the scalar multiplier and subspace support. Conjugation moves possible nontrivial scalar components over the conjugate base place.
- 410–442. Unfold both inverse matrices and reduce integrality of scaled single-place matrices to a local valuation test and integral scalar.
- 443–471. Local norm has valuation size below one. Its dimension power absorbs the determinant denominator in the adjugate formula, making both factors of the inverse integral.
- 472–503. Safety places the local compact inside level after insertion. On fixed vectors factor out the common central term using the dimension filter in the spherical sum.
- 504–531. Centrality supplies the support commutation test. Spherical invariance survives the scalar translate since the preimage level is locally integral.
- 532–557. Bundle τ and recover fixedness. For commutation separate the norm scalar operators and prove they commute with each represented element.
- 558–580. Move the inner scalar past the outer sum. Restrict through inverse transpose to the unitary group and invoke split commutation on spherical vectors.
- 581–615. IsHeckeAction demands commuting descended maps, pullback identities and eventual word compatibility for arbitrary auxiliary coefficients and additive observations.
- 616–643. Given all subspace legs and the one-letter identity, induct on lists with a variable prefix b, resolving the empty product by identity.
- 644–672. Span induction handles addition and scaling on common deep levels. For a generator, translate the one-letter identity and evaluate on the tail product.
- 673–703. Apply tail induction with extended support and then the additive observation. Existence requires injective pullbacks and containment of deck invariants in their range.
- 704–724. Invariance of the coset vector yields deck invariance of the leg sum. Factor through the injection and choose simultaneous operators.
- 725–751. On a common deep cover the two products agree on the trivial coset vector. Cancel the injective pullback. Next identify adelic torsion with rational classes.
- 752–778. Pull back I-torsion along the surjective frame class map. The integral kernel translates annihilation into coordinatewise inverse fractional ideal membership.
- 779–804. A fractional ideal quotient equivalence computes the one-coordinate index. The quotient by the product kernel raises this index to the dimension.
- 805–830. Factor multiplication by the positive ideal norm in both orders. Picard class growth gives quasi-finiteness and abelian surjectivity supplies the other half for isogeny flatness.
- 831–858. Uniformisation and the principal norm formula give equal finite m-torsion sizes, forcing an injective linear map onto each torsion subgroup.
- 859–885. Level one adds no condition at primes. Seek simultaneous control of conjugated levels including identity and the eventual chosen integer.
- 886–912. Intersect open conjugation conditions and extract a congruence neighbourhood. GU is closed under these conjugations. The identity pair handles M itself and the torsion count yields finiteness.
- 913–929. The similitude condition has relative index one. Openness in compact integral matrices controls the congruence factor and hence the intersection.

## Lib/Shimura/IntegralModel/PELDataExistence.lean | 1–471

- 1–28. The target is PEL data at every nonzero multiple of a chosen level avoiding prescribed places, with goodness restricted to safety.
- 29–51. Extend the isotropic chain maximally. Alternation on differences reverses pairing triviality. Maximality gives self-annihilation and subtraction closure gives a subgroup.
- 52–86. Expand the norm deficit in an integral basis. Pair each basis vector with its integer shift, using the conjugate equation to cancel cross terms. Zeros and ones adjust length.
- 87–117. Choose γ squaring to minus one and a real codifferent element generating at primes over s by a Dedekind sum identity. Its multiplier lies in the different.
- 118–143. Translate an archimedean target into a bounded adelic domain with finite part integral. The extra unit of imaginary displacement ensures strict positivity after antisymmetrizing.
- 144–166. Codifferent transitivity gives character triviality. The trivial relative different permits lifting μ and the quadratic identity for γ supplies the required congruence.
- 167–195. Conjugate embeddings selectively so the base equals σ and other restrictions differ. Conjugation preserves the underlying infinite place.
- 196–220. Goodness also assumes avoidance of padded norm and dual order. Use the split witness and another place above the same quadratic prime.
- 221–247. A common prime divisor would violate level avoidance or contain both coprime translates. Scaled torsion vectors pair trivially by integral dot product.
- 248–274. Any common prime dividing s and the subgroup order divides the annihilator norm. Reducing above it forces the annihilator both zero and minus one.
- 275–302. Averaging with conjugation proves alternation. Bimultiplicativity extends torsion to a Lagrangian and defines the integral annihilator.
- 303–326. Test against an integral single coordinate to obtain annihilation after multiplication by the different witness. Anti-invariance kills real parts.
- 327–359. Distinct restrictions are conjugate by uniqueness of the quadratic infinite place. Coprimality with a multiple of a place norm gives avoidance. Record rank, β, level and goodness.
- 360–390. Choose a factorial dominating both padding thresholds and containing all specified norms. Use its successor r for the scaled form and Lagrangian.
- 391–414. Subgroups containing integral vectors descend exactly. Coprimality makes the dual order odd and positive, hence finite. The cut degree sets the exponent in the avoiding level.
- 415–439. Level divisibility kills preimages under bounded r powers by subgroup order. Assemble PEL fields using the descended annihilator and Lagrangian.
- 440–471. Embedding conjugacy controls β, and safety excludes both divisors needed for goodness. The final theorem first chooses the CM type then supplies uniform N.

## Lib/Shimura/IntegralModel/UniversalFamily.lean | 1–1056

- 1–32. The programme extends torus models over valuation arcs and uses fibre rigidity to characterize equal tuples by two simultaneous level conditions.
- 33–64. The proposed spanning proof reduces complex theta functions through multiplication and Serre spanning. The target application is rigidity over the family.
- 65–101. Valuative bijectivity identifies sections with the generic fibre by a linear equivalence j. Compose the exponential with its inverse and compute the generic restriction.
- 102–128. Pull homogeneous coordinates back to transfer holomorphicity. Invoke the old universal mapping property, transfer the lattice by injectivity and immersion by pullback.
- 129–158. Keep the theta data through the line bundle pullback, recover equivariance and level by j, then set up the high power trace argument.
- 159–180. For nonzero c, evaluate along exp(z/c). Linearity of the additive exponential under natural multiplication recovers exp(z) after the multiplication map.
- 181–212. Pull theta coordinates onto the divided argument and compare a periodic section to the zeroth tensor power. Holomorphicity and periodicity give a representing theta function.
- 213–239. A section representing β times that function should pull back to β times the original. Scaling surjectivity gives a separating family of generic evaluations.
- 240–270. On each chart membership ensures a nonvanishing theta denominator. Compute both evaluations to prove equality, then target membership in the integral coordinate span image.
- 271–299. Assuming failure makes every scalar realizing the pullback a nonunit and excludes the zero theta function. Translation stability supplies a scaled section nonvanishing somewhere on each orbit.
- 300–332. The valuation dichotomy either reduces a nonunit to zero on an entire translated residue orbit, or rescales the section by the integral inverse to force one a nonunit.
- 333–359. The translation sum is periodic since adding a divided lattice vector permutes the enumerated torsion sections. Apply the periodic span result.
- 360–385. To extend membership tests from lifted sections compare the multiplication pullback with the square power by the Picard parallelogram law.
- 386–404. Compose section lifts in opposite directions. Constant functions make ordinary base change proportional, so spanning monomials land in the desired image and injectivity reflects membership.
- 405–430. With c invertible on the local base define the multiplication pullback, its coordinate span image and semilinear base change map.
- 431–457. Enumerate torsion using the exponential count. Translation preserves the pulled bundle. Base change respects the span on generators and commutes with the trace.
- 458–477. The lifted-section test puts every trace in the span image. Isogeny pullback is injective and trace multiplies pulled sections by an invertible torsion count.
- 478–502. For a noetherian local pullback of a geometric fibre compose spectrum maps to the arc and inherit constant functions from the field fibre.
- 503–529. Serre gives a threshold. One of two consecutive larger integers survives in the field, hence is a unit after base change. Identify the square power bundles and descend spanning.
- 530–558. UniversalFamily requires a Dedekind coefficient ring, a theta family and a projective base smooth of relative dimension rank minus one.
- 559–584. Torus models indexed by family and ball parameter, holomorphic joint variation on the domain and density are structure fields. Finite slice products are available.
- 585–619. Define the fibre power, projections and pointOf by product lifting. IsPointOf witnesses a model and a tuple comprising nonzero auxiliary torsion and marked exponential images.
- 620–649. Projection formulas compute all components. A ball family through the datum at zero yields existence and a chosen complex datumPoint.
- 650–680. Equality of base maps and projections suffices even for empty products. For arc descent identify the generic base object and extend its torus model.
- 681–698. Separatedness extends equality checked generically on both types of factors. Testing preservation of integral vectors on basis columns recovers integral entries.
- 699–731. Test on inverse-level multiples of basis vectors to deduce congruence. Conversely write k as identity plus a level multiple of an integral matrix to see torsion fixed.
- 732–752. Positivity forces ξ nonzero. Evaluate the polarization on specially scaled basis vectors and use trace nondegeneracy to recover each matrix entry.
- 753–779. A level isomorphism induces a multiplier-one isogeny. The torsion evaluation identity and congruence identify both systems of torsion labels.
- 780–805. Pairing compatibility and agreement on prescribed level points permit fibre rigidity over ℂ. This identifies base objects and carries the remaining marked and torsion sections.
- 806–828. Translate tuple equality into base and section equalities and convert the lattice condition into equality under the target exponential.
- 829–852. Base change detects sections. Represent the identity map between models by z and use recovered polarization matrices to establish the frame similitude.
- 853–882. Injective torsion labels detect integrality in both directions. The original level uses common structure points and the extra level treats zero separately. The reverse uses rigidity.
- 883–913. Take the reduced closure of simultaneous translations. Identity isomorphism makes the chosen representative unique and the equality criterion passes to slice morphisms.
- 914–947. Projectivity passes to products and closed embeddings. Choose simultaneous conjugation depth and use inverse integrality to preserve marked lattice differences under translation.
- 948–971. Construct products inductively by binary pullback, adding smooth dimensions from zero, then transport through reindexing and limit uniqueness.
- 972–990. Level one has no nonzero torsion. Only ν abelian factors contribute before adding the base dimension.
- 991–1012. Smooth projection propagates density from the base since every tuple over a designated point lifts coordinatewise through the exponential.
- 1013–1032. Product multiplication by the given integers implements vector scaling by equivariance with the same underlying model.
- 1033–1056. Collect the dimension, density and multiplication compatibility on the level-one power over R for use in constructing the tower.

## Lib/Shimura/IntegralModel/BallImmersion.lean | 1–492

- 1–28. The local immersion argument and finite analytic coverage feed arc existence. Surjectivity on complex points additionally needs the identity component map.
- 29–64. Differentiate the moving directional derivative. Zeros at reciprocal naturals contradict eventual nonvanishing for a nonzero derivative and force the mixed derivative equation.
- 65–98. Arbitrary scalar multiples of basis vectors detect matrix equality on torsion classes. An exact inverse frame equation makes the translated level component identity for any subgroup.
- 99–126. Evaluate the uniformisation at zero for base holomorphicity. To detect an invisible tangent v, transport periods by the varying real equivalence and seek complex linearity of its derivative.
- 127–151. Divided periods remain torsion throughout the family. Their multiples are stationary over the stationary base, so immersion of nonzero multiplication makes their jets stationary too.
- 152–179. Test with regular functions at the origin. On lattice vectors the reciprocal sequence enters the chart and the mixed derivative lemma computes the derivative on transported periods.
- 180–203. Extend by real span induction. The second derivative expression is complex linear, so fibre immersion and the period criterion force v zero. Next seek finite coverage.
- 204–232. Finite signed frame double cosets supply families. Transport reflection and vectors by z to the chosen frame and use the inverse level element for the comparison.
- 233–260. Compose holomorphic exponentials with analytic fibre coordinates. Identify chosen datum points by uniqueness and test holomorphicity via product projections.
- 261–293. Nonzero ν gives a factor detecting the base. Base immersion kills the first tangent component and exponential immersion kills each remaining marked component.
- 294–318. Projection of a graph point is the datum of a Hecke translated family. Joint detection transfers holomorphicity to the closure.
- 319–344. Seek an arc through a prescribed scheme point controlling every morphism taking its generic datum to a designated fibre tuple. Choose finite families at determining level.
- 345–366. A generic member on each connected domain specializes throughout it. Finite density gives the valuation arc and generic model extension controls compositions.
- 367–397. For a specified complex point extend the embedding of its countable residue field through the valuation residue field using its cardinal bound. Compose spectra to recover the point.
- 398–425. Given the identity component morphism, take the centred arc and pull all objects and full structures to its complex centre.
- 426–449. The over-R condition fixes the base embedding. Model the centre and lift marked vectors through its exponential. Each GUPlus component has a positive integer multiplier.
- 450–474. Construct component isogenies along the arc, base change their class equations and obtain rational matrices. Agreement on torsion identifies each inverse adelic translator.
- 475–492. Verify each centred tuple using transported marked points and pulled torsion. The exact inverse equation yields level isomorphism and joint equality, proving surjectivity.

## Lib/Shimura/ThetaModuli/UniversalFamily.lean | 1–535

- 1–36. Build the projective base as a reduced closure of level theta coordinates. The intended smoothness proof combines ball immersion with a tangent upper bound at good reductions.
- 37–74. IsGoodOver tests maximal contractions. A nonunit product puts the β difference in a maximal ideal avoiding the dual order, contradicting coprimality after translation.
- 75–103. Peak charts demand three specified sums of indices for each s. Reduction assumes normalized theta ratios at level lifts give homogeneous residue coordinates.
- 104–124. The shift formula contributes a common positive valuation factor. Maximal theta constants force the selected ratios to be units and thus detect the charts.
- 125–150. Good contraction along the arc supplies good reduction and unit dual order. Choose one local chart per level point.
- 151–171. Regularity of transitions gives generic theta ratios and identifies their residues with homogeneous coordinates at the centre.
- 172–197. Normalize arbitrary theta vectors at a maximal component, nonzero by basepoint freeness. Integral coordinates feed the cut-out criterion and peak result.
- 198–227. For each family parameter and torsion lift a nonzero coordinate gives a projective point over R. Choice retains its homogeneous-coordinate equation.
- 228–251. ThetaClosure allows any parameter subcollection. Pull each hyperplane bundle to its reduced closure and compose structure maps to the integer ring.
- 252–273. Projection identifies the coordinate vectors. The closed embedding gives projectivity and jointly determining projections give the product bundle embedding.
- 274–301. Properness specializes z over a maximal ideal. A finite dense family supplies an arc to that specialization. Compute the contracted centre ideal to invoke goodness.
- 302–326. With localization and finite density seek a theta family modelled at every chosen parameter. Its complex base maps agree with the fixed embedding.
- 327–355. Apply reduction to the arcs. Supply the construction from points with cut equations at specializations and both units. Openness propagates peak indices to z.
- 356–375. For the full parameter closure take products of locally normalized analytic theta values. The product embedding then detects base holomorphicity.
- 376–402. Combine analytic homogeneous coordinates of the base and scaled fibre theta values to prove joint holomorphicity into the total scheme.
- 403–433. Avoid needing finite density of the full closure by building the comparison family on a two-parameter closure. The level-one tuple criterion gives equality there and projection equality globally.
- 434–458. Use finite families representing unmarked level classes. Generic parameters specialize across connected domains and the comparison result transfers density.
- 459–484. At a generic parameter joint holomorphicity yields ball immersion. Supply nearby specialization and the generic arc equation to the smooth neighbourhood criterion.
- 485–505. Extend the torus model along the arc and invoke the tangent bound with special-fibre spanning and good contraction. State existence over localization away from zero divisors.
- 506–535. Finite level torsion and Dedekind localization permit the full closure construction. Smooth opens through arc centres cover by specialization, so glue smoothness and bundle the model data.

## Lib/Shimura/CongruenceRelation/KernelReduction.lean | 1–887

- 1–30. Kernel reduction aims at scheme-theoretic density, a distinguished tangent direction and a single parameter with section-count exponents.
- 31–62. The full setting allows arbitrary test algebras. Cartier density assumes a faithful embedding into an algebraically closed characteristic-zero field and finite flatness.
- 63–91. Subtract the value at c. Differentiate a power annihilator, multiply to eliminate its derivative, and induct using characteristic zero to cancel the successor. Artinian stabilization gives an annihilator evaluating to one.
- 92–119. Flatness preserves a nonzero tensor. Nullstellensatz selects a point killing its annihilator. Encode dual number points by tensor adjunction to translate a tangent.
- 120–149. The universal point minus c plus v yields a derivation by monicity. Evaluation at c recovers v, forcing zero tangent. The colon witness then contradicts vanishing of the chosen tensor.
- 150–171. Represent the finite flat kernel and the closed condition by a ring and ideal. Additivity gives the ternary closure required for Cartier.
- 172–199. Finitely many complex kernel points contain all multiples, so each is torsion. Cartier detects any nonzero ideal element, giving universal factorization.
- 200–224. Goodness at the kernel is to produce prime characteristic, a local principal generator after scaling and the coprime β and level relations.
- 225–254. Identify the characteristic from the prime in the kernel. Generate modulo its square by Dedekind theory and use Nakayama for a multiplier congruent to one.
- 255–281. Tangent detection will use a conjugate β operator. Define place torsion over test algebras by annihilation by the base map kernel.
- 282–306. Precomposition gives functorial linear maps. To test closed factorization on isogeny kernels it will suffice to use full torsion labels.
- 307–327. Restriction to the generic fibre preserves injectivity. Torsion counting lifts a complex point to a section and restriction injectivity detects the kernel condition.
- 328–347. IsLieLine includes a nonzero generator, zero reduction, scalar character, dual number scaling and containment of the conjugate operator image.
- 348–374. The signature chart supplies a common eigenvector with unit coordinate and rank-one remainder. Identify infinitesimals via the base change equivalence.
- 375–398. Unique tangent lifts of multiples of Yε are additive by coordinate uniqueness. The unit entry, eigenvector formula and substitution naturality give the first line properties.
- 399–427. The β scalar term vanishes, leaving a pairing with ξ times Y. For a coprime kernel through o seek a single function detecting every tangent.
- 428–449. Translate the generator to the constant lift of o and select a detecting function there, allowing a trivial case. Bézout reduces any translated tangent to the line.
- 450–468. Substitute mε and cancel the monomorphism to identify all derivatives as multiples of the generator derivatives. Vanishing on T forces all to vanish.
- 469–488. Apply the line construction to the positive power of β minus b. Coprimality persists and the scalar still maps to zero.
- 489–510. Define vanishing after a ring map independently of the slice presentation. sectionCount counts labels giving exactly the specified point.
- 511–529. IsLocalEquation tests two implications. Scaled kernel containment forces equation vanishing, while killing the family and equation forces vanishing of the composite point.
- 530–555. For distinct sections through o induct on finite subsets. Tangent detection yields a colon witness making each section kernel locally generated by its T difference.
- 556–573. Another section killing the difference would coincide by cancellation in the domain. Thus after division the remaining sections still vanish and the local unit cancels.
- 574–601. For the converse divisibility multiply one factor per section. Missed sections contribute units by a separating value, so only incident sections contribute powers.
- 602–631. Realize F vanishing on labelled sections by a closed quotient. Scaled isogeny kernel sections factor through it by the range assumption.
- 632–653. Density extends this to the changed point and monicity yields the ring equation. Kernel universality represents killed sections by algebra maps.
- 654–679. Conversely the zero-section ideal for a map killing the family lies in every section kernel. Through o each evaluated T difference equals t.
- 680–702. The power divisibility lemma kills the entire ideal under G. State the simultaneous local equation for arbitrary injective place torsion families.
- 703–727. Coprimality excludes β equal to b. Factor z through the next power kernel, choose a tangent detector at its residue and subtract its evaluation from its residual value.
- 728–750. Full structure injectivity distinguishes section maps. Finite flatness over the local ring gives freeness and finite indexing. Translate section counts and reflect units by the local retraction.
- 751–774. Combine product divisibility and density for one implication and kernel ideal divisibility for the reverse. Define additive reduction via point base change.
- 775–800. Unwrap reduction equality using the equivalence. Injectivity turns c-killed sections into c-torsion vectors, which the Nakayama multiplier sends into place torsion.
- 801–829. The final parameter is nilpotent to the reduction fibre cardinal and detects zero-centred points after any algebra change killing it. Extract the local arithmetic witnesses.
- 830–851. If the zero fibre were singleton, the claimed power equation would kill the parameter of the nonzero Lie generator and the identity test would kill that generator.
- 852–873. Use the first power local equation with all torsion labels and c-multiplication. The multiplier fixes z and sends killed labels into the family. Naturality converts the count into fibre cardinal.
- 874–887. For zero residue take just the zero section and identity isogeny. The exponent is one, giving detection after changing algebras by the base change equivalence.

## Lib/Shimura/CongruenceRelation/HeckeNeighbours.lean | 1–1053

- 1–34. The geometric goal is dependence of twisted reductions only on adjoining a common nonzero subspace. The local computation uses the inverse of the designated Hecke element.
- 35–69. Specify a residue-vector embedding onto place torsion with representatives that test every integral matrix by its residue kernel.
- 70–103. Multiplication by a single inverse uniformizer followed by torsion class has the residue kernel. Descend through the quotient, compare cardinalities and apply the same test after matrix multiplication.
- 104–132. Valuations characterize scalar annihilation. Safety separates the quadratic conjugate support, leaving the basic representative at w after inversion.
- 133–169. Away from w and the conjugate fibre both factors are trivial. Idelic norms give multiplier q to the dimension power since the split factor is unitary.
- 170–194. At level divisors safety makes the action trivial. Elsewhere level torsion forces integral entries of the vector, preserved by the integral inverse.
- 195–224. For β-primary classes killed by the inverse, membership in place torsion is local. At w a single factor in w absorbs the simple pole of the inverse representative.
- 225–254. Elsewhere either the β translate is a unit or coprimality excludes conjugate support, making the action trivial. Introduce the twisted comparison.
- 255–274. For finite additive groups each occupied fibre bijects with the kernel. Index times kernel cardinal yields the weighted quotient formula and missing fibres contribute zero.
- 275–296. Multiply the integral inverse by its scaled adjoint. The Gram identity factors scalar multiplication, so killed classes are annihilated by q to the dimension power.
- 297–324. Quadratic norm divisibility kills characteristic-power torsion after both conjugate powers. Powers of residue cardinal induce identity on the embedded residue field.
- 325–350. Density extends numerical annihilation of torsion labels to arbitrary kernel points by factoring through the zero section. Begin transferring computations to isogenies.
- 351–369. Represent sections by torsion classes. Safety identifies level sections and target injectivity reflects annihilation to classes.
- 370–391. Apply the same representative and injectivity reduction to β-primary kernel labels, forcing them into place torsion.
- 392–414. Bundle level preservation, the scalar exponent and the primary restriction. Next isolate the precise kernel on the embedded residue space.
- 415–438. Package the inverse as an integral matrix, use target injectivity and reduce at w. The basic representative has exactly kernel C.
- 439–460. With matching multipliers the pairing comparison descends along the first isogeny. On lifted points both sides reduce to the same source pairing.
- 461–487. To remove conjugate scalar factors, test on the kernel of the second map. One multiple vanishes by factorization and rigidity tests the other using characteristic-power annihilation.
- 488–511. Move the conjugate factor across the pairing by adjointness and use the first factorization. Bézout combines the two vanishings to descend the unscaled map.
- 512–541. Epimorphic cancellation gives linearity and fpqc descent gives preservation of pairings, so level rigidity identifies the objects. Absolute Frobenius defines a natural transformation between changed base structures.
- 542–575. Twisted reduction records a point equation, linearity and compatibility with sections. Construct it from the base change property using that transformation.
- 576–600. Evaluate on the identity to relate Picard pulls and multiply the multiplier by the Frobenius degree on coordinates. Surjective residue and perfect field maps give a closed target immersion.
- 601–625. Lift an underlying point through the original map and source pullback. Frobenius fixes topological points, giving surjectivity. Infinitesimal kernel tests require more.
- 626–644. Rigidity uses vanishing after Frobenius from the original kernel bound and pairing vanishing by the twisted multiplier formula to deduce actual annihilation.
- 645–670. Construct the twisted target and map. Nonzero combined multiplier implies local quasi-finiteness and surjectivity upgrades this to an isogeny.
- 671–700. For scaled factorization require injective place torsion families, scaled containment of source kernel labels and annihilation of comparison labels.
- 701–731. Test on a local kernel point, choose a residue map by Nullstellensatz and obtain one parameter for both families at the scaled point. Identify twist vanishing with a Frobenius ring test.
- 732–752. The first local equation vanishes after twisting. Weighted counts identify exponents, so the second equation forces comparison vanishing and hence additive factorization.
- 753–782. For equal multipliers use mutual scaled factors and kernel annihilation to remove the scalar. Pullback compatibility gives the resulting map on level points and rigidity identifies targets.
- 783–813. The conjugate power sends killed labels to the β-primary kernel by norm divisibility. Lift to the residue space and use exact kernel membership to land in C.
- 814–832. Weighted comparison assumes a vector t reducing to zero and constant weight times subspace cardinal. Equality after adjoining its span is the comparison hypothesis.
- 833–856. Compute occupied weighted fibres by dividing the common total by image size. Residue scalars lift to integers, so the whole line maps to zero and the images coincide.
- 857–885. Package the comparison for all subspaces using the torsion embedding, exact kernel, β-primary range, uniform exponent and preservation of level sections.
- 886–906. The reductions must be linear isogenies with common multiplier, rigid targets and identical base characters. Weighted count equality is required at all points.
- 907–939. Density and source rigidity give kernel annihilation. Norm divisibility and the range lemma allow scaled factorization in both directions, then target rigidity applies.
- 940–965. The pointwise theorem assumes an arc model, surjective reduction to an algebraically closed field and a good safe place equal to the base character kernel.
- 966–992. Require every translated neighbour and complementary Frobenius exponent. Extract models and construct isogenies via identity rational matrix with the computed multiplier.
- 993–1018. Obtain a nonzero reducing label by the kernel parameter result and lift through the residue embedding. Dimension subtraction gives common multiplier for all twisted isogenies.
- 1019–1037. Their exact residue kernels and common torsion exponent permit comparison after adjoining the line. Residue Frobenius powers leave the base character unchanged.
- 1038–1053. Supply fibre spanning to rigidity and compare every marked section by exponential compatibility and the resulting map over the family, proving factorization.

## Lib/Shimura/IntegralModel/TowerExistence.lean | 1–476

- 1–31. The goal is a model from a universal family via graph closures, with arithmetic cancellation and a fixed-point tangent formula.
- 32–61. Only the base needs smoothness. Group Möbius coefficients by the value of joining with W.
- 62–85. Each lower sum is empty or a q-binomial product with zero first factor since W is nonzero. Invert the lower sums and push cancellation through factorization.
- 86–108. The congruence statement needs prescribed identity and neighbour maps, good safety, image containment in the coefficient set and q equal to a prime power.
- 109–135. Lift through an arc at the residue point. Maximality identifies the place kernel, so twisted dependence implies cancellation. Commute Frobenius with field embeddings and descend by epimorphy.
- 136–160. The fixed-point tangent assertion assumes separability, a specified mark and a level identification of the translated scaled point. It uses the model dimension formula.
- 161–189. Take a ball through the point and its local linear action K. Evaluate the universal jet along vectors and identify both projections using translation and local level equality.
- 190–217. Compute dimension and centre, detect equal directions by base immersion, then use the chain rule and uniqueness of jets to compare the second projection with K.
- 218–242. Base equality gives a level element whose inverse translation trivializes the frame discrepancy at every depth. A single map also witnesses nonemptiness of the leg codomain.
- 243–276. Collect actual translating legs. Equal cosets give identity level isomorphisms and the separating family gives morphism equality. Extend the resulting function to unused cosets.
- 277–301. Algebraicity over integers gives injective coefficient maps in characteristic zero. The deck quotient uses the normal core of the relative deep subgroup.
- 302–330. Enlarge pairs by the identity and depth pair, then translate by quotient representatives. Their discrepancies conjugate into both required levels by depth choice.
- 331–353. Lift the permutation of graph factors to deck maps translating complex data by the inverse. Freeness will test the extra depth factor for every conjugate.
- 354–378. Project equal deck images to the chosen conjugate. Neatness kills the rational automorphism and the remaining M-condition gives normal core membership.
- 379–405. With nonzero ν, neat level, prescribed β and goodness at safe places choose simultaneous depths and closures above the smooth marked base.
- 406–431. Choose legs by coset and register their actual translation domain. Composition translates products. The deck homomorphism descends since the core fixes every projection.
- 432–454. Eventually all translated pairs occur, giving the inter-cover lift and its identities. Arc surjectivity and datum equality supply point fields.
- 455–476. The identity leg is invariant and surjects by closed image and density. Translation and neatness give simple transitivity. Apply the tangent and congruence results to the chosen legs.

## Lib/Shimura/Transfer/MarkedPairs.lean | 1–231

- 1–35. The marked count needs commuting reflections classified by marks and invariance under changes of orbit and coset representatives.
- 36–61. The evaluation polynomial respects rational conjugacy. Signedness transports in both directions under rational left and similitude right actions.
- 62–85. Factor every weighted term into its weight-one coefficient and its chosen weight. Finite support for weight one then suffices for the sum.
- 86–116. Diagonalize with the separable numbered roots and evaluate interpolation at every node. The resulting diagonal rank-one update of minus identity is a reflection after conjugation.
- 117–145. In the eigenbasis write J plus identity as an outer product. Commutation and distinct roots force off-diagonal products to vanish.
- 146–172. Dot product two selects a unique nonzero diagonal term, necessarily two. This identifies the mark and the eigenvalue on the image of J plus identity.
- 173–194. Permutation coefficients transform equivariantly. The Hecke image of the identity coset is fixed under level, giving invariance under level conjugation.
- 195–214. Support gives a GUPlus representative and level multiplication preserves membership. State evaluation of an orbit term at arbitrary representatives.
- 215–231. Write the choices as rational translate and right level shift. The framed automorphism changes by level conjugation while the signature, mark and characteristic polynomial preserve the value.

## Lib/Shimura/Transfer/Lefschetz.lean | 1–546

- 1–35. Coincidences are to be grouped by marked triples. The anticipated fibre factor comes from lattice solutions and deck order.
- 36–63. Nullity is conditional on regularity and tests even multipliers. Occurrence excludes universal nullity of left multiples of any word combination taking value one.
- 64–93. For B equal to identity minus twice βz, frame integrality makes βz a lattice endomorphism. Choose an integral basis for comparison.
- 94–119. The real determinant is odd by reduction modulo two. Compute the complex determinant coordinatewise, proving nonvanishing and the relative index by pairing conjugate embeddings.
- 120–142. Equality of triple classes amounts to a rational conjugator and level isomorphism after replacing marked vectors by their transported values.
- 143–172. Equal deck-shifted points give base equality. Neatness trivializes the isomorphism, lattice differences identify quotient vectors and torsor freeness identifies deck elements.
- 173–199. Define solution lattices by preimage. Nonzero Hecke support ensures the needed inverse integrality and the quotient size is the determinant product.
- 200–224. A fixed pair records support, reflection and every solution condition. Level conjugation preserves the coefficient and transports the reflection.
- 225–249. Transport solutions by the integral frame action and subtract the lattice discrepancy. Formulate uniqueness over a supported coset.
- 250–277. Regularity selects the mark and neatness identifies competing matrices. Evaluating the polynomial at one removes the Lagrange factor and gives the product of solution counts.
- 278–306. Expand the translated level test into coset, reflection and solution conditions. Nonvanishing of each determinant gives nonzero evaluation and signedness follows from the mark.
- 307–332. Realize any nonzero class with zero vectors using separability. Deck translation leaves the identity leg invariant.
- 333–357. From equal classes transport vectors into the solution lattices, pass to quotient representatives and use fibre transitivity for the missing deck transformation.
- 358–386. Conversely compare base points after deck movement and conjugate the fixed pair. For a common point neatness identifies any two pairs of equal class.
- 387–412. A fixed pair preserves the reflection. The translated level criterion and regularity therefore supply the hypotheses of the model tangent field.
- 413–437. With chosen point lifts and unique supported pairs, formulate projection from coincidences of one class to the range of shifted solution points.
- 438–459. Class transport gives membership. Neatness recovers the pair and coset from a point. Reverse transport and uniqueness supply surjectivity.
- 460–485. Under eventual geometric nullity choose one level containing representatives of every supported coset by finite simultaneous translation.
- 486–507. Lift each complex point, specialize to twice α and identify coincidences via the leg law. Select the unique fixed pairs.
- 508–529. The tangent polynomial is nonzero at one, so nullity supplies finite coincidences and sum zero. Zero-vector witnesses bound all weighted supports by their class image.
- 530–546. The bijection and injectivity compute fibre cardinal as solution count times deck order. Evaluation cancels the former and the fibre summation lemma removes the common latter factor.

## Lib/Shimura/TraceFormula/TestFunction.lean | 1–388

- 1–34. The intended test combines a character projector and an injective dominant operator via the two split embeddings.
- 35–59. Test data include distinct places, precise level avoidance at conjugates, level divisibility at the second and containment at the first.
- 60–80. Require cuspidal character on an integral subgroup, spherical invariance at the second place and nonvanishing. The averaging lemma also allows a central shift.
- 81–110. Intersect local level with the conjugated preimage to get finite index by compactness. Average representatives with inverse character and cardinal weights.
- 111–131. Conjugated level fixes the input and centrality gives U-invariance of the translate. Left covariance and right invariance of coefficients yield eigenvectors.
- 132–160. GUPlus support and commutation reduce Hecke membership to character triviality on level. Cancel the central factor and sum equal normalized contributions.
- 161–190. Split the middle Iwahori product into a movable unipotent and remainder. Dominance absorbs both and strict valuation monotonicity persists in products.
- 191–214. Nonzero coset support gives a strictly dominant representative. Reinsert the level discrepancy into the pro-Iwahori and diagonalize the resulting local element.
- 215–244. The dual of inverse y is its transpose. The diagonal units preserve distinct valuations, giving separability after scalar extension. Span multiplication propagates regularity to positive powers.
- 245–275. Choose an injective dominant operator on smooth vectors. Clear adelic inverse denominators by an inverse central scalar and use trivial-character averaging.
- 276–297. A fixed vector is smooth. Extend the compact mean linearly and apply the averaging identity to recover the injective operator, excluding zero output.
- 298–318. Local-trivial similitudes commute termwise. The dual component inverts the denominator scalar and multiplies all diagonal entries uniformly, preserving strict dominance.
- 319–346. Require a level test vector fixed by c with support trivial at the second place. Comparing character and fixed actions on that nonzero vector gives local level triviality.
- 347–369. Construct both factors and use conjugate avoidance to show the first average times c commutes with the second. It fixes φ, initially pro-Iwahori invariant.
- 370–388. Commute the fixing product through powers and use injectivity to preserve nonvanishing. Strict support gives regularity and moving the projector outermost forces character type.

## Lib/Shimura/TraceFormula/MarkedDefiniteSums.lean | 1–850

- 1–32. Split marked versus definite comparison into matching irreducible classes and cancelling reducible blocks using a nontrivial radical character.
- 33–59. The orbit argument replaces integration by sums. Translating a point preserves its orbit quotient.
- 60–90. With trivial point stabilizer, the block stabilizer injects onto the block-orbit intersection. Meeting a block is equivalent to the chosen block lying in its orbit.
- 91–112. Partition by orbits of blocks. Infinite support already gives finsum zero by convention, a case without a finiteness conclusion.
- 113–136. On the supported block all quotient fibres have the same stabilizer size. Transfer its vanishing sum to its image, exactly the relevant partition on support.
- 137–160. Bundle the local hypotheses. For summation by translation descend the parameter map to the quotient by its coset fibres.
- 161–185. Translation permutes the quotient, so a nontrivial scaling forces zero sum. Open subgroup cosets meeting a compact parameter set give finite support.
- 186–211. For a separable reducible nonunit use Bézout on coprime factors to make an idempotent modulo P with both complementary sides noncoprime. Otherwise choose zero.
- 212–237. Evaluate the chosen polynomial. Cayley–Hamilton gives idempotence and the unit evaluation test excludes both extremes for separable reducible characteristic polynomial in nonempty rank.
- 238–262. Polynomial semiconjugacy transports the idempotent and hence its radical by conjugating the matrix parameter.
- 263–296. Recover the radical element from the polynomial of its conjugate using inverse fixation of e. Conversely polynomial differences give a radical conjugator realizing left translation.
- 297–328. Commutativity keeps the radical unchanged under internal conjugation in both directions. Cuspidality detects an element of the resulting proper radical.
- 329–352. Represent triples by a frame, rational element and mark. Equality tests the frame discrepancy in level and equality of rational elements.
- 353–378. Right frame shifts conjugate the inverse automorphism while simultaneous rational action fixes it. The dual component retracts split shifts.
- 379–409. Transposition and conjugacy identify the local characteristic polynomial. Blocks vary the frame through the corresponding radical while holding matrix and mark fixed.
- 410–430. Under a level change conjugate the radical parameter by the dual component. The similitude conjugation law identifies the new frame coset, with reverse inclusion by inversion.
- 431–452. An internal radical shift merely reparametrizes the block by multiplication. Rational action carries blocks equivariantly because the framed expression is unchanged.
- 453–476. Read blocks at chosen representatives, use independence for arbitrary frames and combine self-membership and equivariance into the partition property.
- 477–498. Stabilizing a signed triple entails level membership and commutation with y, hence preservation of its reflection. Neatness forces identity.
- 499–523. Evaluate the character equation for the inverse local element on the permutation module. Left translation scales by inverse character. Support implies dual integrality.
- 524–545. Local shifts preserve signature and weight. Split conjugation of the framed similitude separates the changing local factor from a fixed remainder.
- 546–570. The block map has coset fibres for the pulled-back level in the additive parameter group. This sets up finiteness for nonzero terms.
- 571–593. Nonzero terms force the conjugate matrix integral. Polynomial recovery gives compact representatives, and the parameter subgroup is open at nonzero level.
- 594–625. A radical conjugator realizes multiplication by j. Radical commutation extends this to all parameters. Inverse character scaling then forces block cancellation.
- 626–648. For weights vanishing on irreducibles, reduce to a supported representative with signedness and nonzero coefficient and weight. Apply the general orbit partition lemma.
- 649–675. Regularity gives local separability, and local irreducibility would descend for the monic polynomial. Thus cuspidality supplies the cancelling element. Begin rootwise sign assignment.
- 676–697. Definite signs are all positive. In odd rank the marked sign product is positive because only rank minus one entries are negative.
- 698–721. Interpolating gives the designated reflection at the marked place and identity otherwise, with the mark witnessing nonemptiness. Relate signedness to elliptic sign type.
- 722–747. Self-conjugacy fixes the reflection. Frame rigidity supplies the similitude and common root modulus, while interpolation identifies positivity both ways. Name the two sums.
- 748–770. For weights supported on irreducibles, product-one signs provide an orbit permutation by changing the frame with a centralizer-commuting matrix U.
- 771–792. Commutation keeps the framed argument fixed. Zero products need no sign comparison. Otherwise support supplies a scalar frame and the sign transport equates the remaining indicators.
- 793–815. The comparison assumes neatness, odd rank, regularity, cuspidal type and finite weight-one supports on both sides.
- 816–850. Restrict the weight to reducibles and subtract its vanishing sum using finite supports. Match the complementary terms by the sign permutation and restate for countTerm.

## Lib/Shimura/Transfer/WeightOccurs.lean | 1–710

- 1–31. The aim is occurrence, in the sense of noncancellation, in degrees determined by jumps of Young diagram weights and determinant exponents.
- 32–61. Odd-rank transfer uses two counts. Compare traces of powers with the zero endomorphism, treating power zero separately, to identify the characteristic polynomial and infer nilpotence.
- 62–88. For odd rank the constant root coefficient is minus the product. Induct on safe Hecke words to control support at a level divisor.
- 89–109. Safety excludes both the chosen place and the conjugate base fibre at this divisor. Local insertion and central norm therefore evaluate trivially.
- 110–134. Word action on a common eigenvector multiplies eigenvalues by induction. Specify the Schur and determinant factors for the marked root sum.
- 135–158. Separability enumerates all roots. At the distinguished embedding only the marked root is multiplied by X.
- 159–182. The conjugate contributes exponent m(rank−1). Other chosen embeddings contribute ma and their conjugates constants. Apply Schur interpolation at the mark.
- 183–205. Factor all mark-independent products by pairing embeddings. Their common power shifts each exponent l k and the scalar is the full product of evaluations.
- 206–229. Assume the inverse character identity and regular cuspidal type at neat odd rank. Nullity in one shifted degree gives finite marked support and vanishing for every even multiplier.
- 230–252. Divide the extracted coefficient by the positive multiplicity of the selected exponent. Summing marks recovers the trace weight, so finite definite trace comparison transfers to marked classes.
- 253–276. Encode coefficient extraction after Lagrange multiplication and weighted summation as one linear functional. Degree bounds and algebraic independence for doubled integral arguments extend vanishing to the desired root evaluations.
- 277–302. Test eigenforms combine definite membership, two-place test data and common safe eigenvalues. The desired occurrence parameter adds one to the sum of polynomial degrees.
- 303–332. Suppose all left multiples of a normalized word combination p are null. Its support is trivial at the second test place and its eigenvalue fixes the form.
- 333–352. Choose the auxiliary test b. Every positive power of bp remains regular of type χ and ends in p, hence has zero trace. Nilpotence on finite definite forms contradicts survival of every power.
- 353–378. Reverse both determinant indices to invert nonzero eigenvalues with a common power factor. Shift the bialternant exponents by m to allow integer powers.
- 379–402. State Weyl comparison for a place-dependent choice of inverse or conjugate transpose. Each conjugate pair contributes one Schur and one determinant factor.
- 403–424. List nonzero eigenvalues via separability and invertibility. Choose reversed inverses or conjugate roots by branch and verify their characteristic equations.
- 425–448. Multiply by nonzero Vandermonde determinants, invoke Weyl’s formula and split by places. For inverse eigenvalues both determinants acquire the same reversal factor.
- 449–469. In the other branch the bialternant applies directly. For scalar matrices the character exponent adds signed Schur degrees and determinant twists.
- 470–497. The imaginary quadratic field has exactly the two conjugate embeddings by degree. Resolve restrictions and conjugation by testing equality to the fixed embedding.
- 498–520. Extend the unitary embedding to rational GL by choosing evaluation or conjugate inverse transpose. Twist the Weyl matrix by the inverse determinant norm power and pass to linear operators.
- 521–545. Unitary determinants have norm one and the two embedding branches agree. This identifies the restriction with the weight action after entry conjugation.
- 546–566. At quadratic scalars assign signs by embedding restriction. The Weyl action contributes a power B of the conjugate value while the other exponent is fixed by the norm twist.
- 567–583. Pair conjugates to evaluate the twist and combine exponents, giving μ minus B for the conjugate exponent.
- 584–612. The coefficient system requires unitary restriction, central exponents and nonnegative shifted jumps. Occurrence quantifies over CM bases singling out the specified embedding above s₀.
- 613–642. The inverse twisted trace unfolds to the determinant norm power times the matrix trace. State existence of the coefficient system in odd rank.
- 643–664. Bound all integral Weyl exponents in absolute value and add m to obtain natural indices. Use Schur factors exactly above s₀ and determinant powers elsewhere.
- 665–683. Check both branches using conjugate restrictions, invoke the character formula and choose μ equal to m times rank times number of infinite places.
- 684–710. Reindex jumps by identity or reversal to recover the shifted natural exponents. Set N to total degree sum and apply the test eigenform result for any qualifying CM base.

## Lib/Shimura/CongruenceRelation/EichlerShimura.lean | 1–219

- 1–38. Smooth base change lifts classes to A. The intended application converts point cancellation after Frobenius to a sum of pullbacks with inverse Galois powers and yields trivial inertia.
- 39–69. Frobenius is a natural self-map on any functor whose points force p = 0. Its jth iterate uses the characteristic proof supplied by each point.
- 70–92. Work on the category of elements. The natural endomorphism of underlying test rings fixes every prime by primality and positive power, so acts identically on the Witt coefficients.
- 93–109. Universal points give injectivity after restriction. Move Frobenius from the tautological point to the coefficients in the commuting square and apply the identity there.
- 110–138. Both schemes must be proper and Y charted. Lift x by smooth base change with ℓ invertible and p in the maximal ideal. The inverse powers restrict to A and fix R.
- 139–168. Compose each uᵢ with the corresponding base change and commute pullback past the integral sum. Proper base change for W gives injectivity to the locus killing the maximal ideal.
- 169–192. On that locus insert absolute Frobenius of exponent eᵢf for free on cohomology. Properness reduces density of the relation locus to geometric coincidences. Frobenius cancels the inverse action on the base ring map modulo the ideal.
- 193–219. The point hypothesis supplies cancellation in the W-to-Y component. Equality of base maps and monotonicity under coincidences finish. At f = 0 take g inverse and two identity maps of weights −1 and 1 to deduce trivial inertia.

## Lib/Shimura/Eigenspace.lean | 1–769

- 1–35. The proposed object is the largest simultaneous scalar quotient of total cohomology. The overview recalls safe places, signature and conditional model construction, which only needs a family of abelian schemes.
- 36–67. Odd rank and the two test places enter the separate occurrence input. Safe-place annihilation leaves dimension open. At the chosen embedding the indicated jumps are included with no multiplicities promised.
- 68–103. Crystallinity is a spanning condition on fixed periods. The polynomial acts through the linearized Frobenius. Weights use inverse cyclotomic powers, and jump dimensions count semilinear forms.
- 104–131. Set up representations over ℚℓ and eigenvalues over its algebraic closure. The local period arguments use a map to the local Galois group with open image.
- 132–159. The family F must intertwine, span, convert operators to scalars and admit all such scalar factorizations. Existence requires finite dimensions and Galois commutation. Continuity is tested after arbitrary linear maps.
- 160–186. Divide the scalar-extended direct sum by the span of the eigenvalue relations and choose coordinates. The quotient by the image span is zero, and every candidate map annihilates those relations.
- 187–209. Factor Fᵢ composed with each group element by universality. The spanning property forces multiplicativity and extends continuity of orbits to every vector, hence continuity of the matrix homomorphism.
- 210–231. For crystallinity induct on the span. Each scalar multiple of an Fᵢ is equivariant, so its period tensor map carries vectors into the span of fixed periods.
- 232–257. Assume a Weil pair and the operator relation on every source tensor product. Reduce annihilation on the quotient to pure tensors with second factor cFᵢx.
- 258–281. Naturality and the power law exchange linearized Frobenius with the extended map. Tensor induction exchanges coefficients with Hecke actions. Evaluate monomials and sum the original relation.
- 282–304. The missing-jump argument needs pairwise commutation too. Seek one finite combination of words normalized at the conjugated eigenvalues and annihilating vectors of weight u in all degrees.
- 305–328. Let words pull back families of forms. A joint eigenfamily would factor through the quotient by twisting scalars via γ. It has weight u on generators, so vanishes by zero jump. Commutation gives a normalized annihilator.
- 329–350. Use a Hodge–Tate frame and the pairing of tensors with forms. Move the word combination across the pairing. For a basis form of matching weight the annihilator makes the resulting form zero.
- 351–374. At other weights compare the two cyclotomic powers on a neighborhood fixing the transformation laws for finitely many terms. Tate vanishing gives zero. All dual maps arise by pairing, so the vector itself is zero.
- 375–409. To apply the construction at a place, express a localized element by clearing denominators. Every allowed denominator has valuation at least one, and the resulting integral numerator has valuation at most one.
- 410–443. For a neat model with compatible embedding assume the coset identities at sufficiently deep levels and annihilation on each weight-h space. The target is Lefschetz nullity after arbitrary left multiplication by b.
- 444–472. Choose depth uniformly over finite support and degrees. Woods Hole and Hodge–Tate comparison express a Hodge test through a weight-h vector in degree q+h. Interchange the coset and word sums, then use annihilation.
- 473–505. Assume nonnegative occurring weights J, Galois-compatible Hecke actions, a local eigenquotient and crystalline cohomology. The jump predicate requires occurrence only for the distinguished embedding.
- 506–533. A missing jump picks out the embedding and a natural h. Adjust the coefficient isomorphism by s, pull the normalized annihilator back to complex coefficients and contradict occurrence using nullity for every b.
- 534–560. Away from ℓ the chosen level must carry all inverse isogeny legs. Identity-leg pullback is injective and turns T(w,j) into the sum of pullbacks indexed by dimension-j subspaces.
- 561–585. Use geometric s with s inverse arithmetic and ℓ a unit. Chartedness and properness allow cohomological comparison. Write q as a prime power and specialize the model congruence at A.
- 586–607. Evaluate the matrix polynomial on the spanning F-images. Equivariance and scalar action pull it inside F. After injective pullback, regroup by subspace dimension and apply the cohomological relation.
- 608–637. At ℓ use the corresponding pullback identity after scalar extension to Bmax. The target is annihilation for a Weil pair acting through crystalline Frobenius.
- 638–665. Restrict the quotient to the decomposition group and assume crystalline cohomology. Obtain integral charts and the same geometric relation for the prime below w.
- 666–680. The Weil pair identifies q with ℓᵏ. Apply the quotient lemma and crystalline comparison, then use tensor preservation of injectivity to remove the identity-leg pullback.
- 681–704. Assemble a continuous representation with the spherical conditions at all safe places, assuming localization away from them and nonnegative occurrence. Dimension and exact characteristic polynomial remain unspecified.
- 705–730. Transfer gives injective pullback and descent. Choose levels containing all required legs, construct Hecke operators degree by degree, and extend the identities to period tensors.
- 731–753. Check Galois commutation after injective pullback, obtain a continuous eigenquotient, and restrict to the local group. Integrality and the empty congruence relation yield crystalline cohomology at ℓ.
- 754–769. Combine the jump and both annihilation results. Away from ℓ, inertia acts trivially on each summand by the residue-prime argument, hence on the quotient by spanning.
