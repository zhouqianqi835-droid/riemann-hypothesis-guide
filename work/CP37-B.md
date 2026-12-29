## Lib/Adelic/Adeles/StrongApproximation.lean | 1–766

- 1–30. Target self-annihilation of the diagonal under the standard additive pairing, then density allowing errors on nonempty finite-place support.
- 31–60. Dual family means injective character indexing with prescribed common kernel. Poisson is one-sided. Introduce conjugated rational unitary points.
- 61–92. Evaluation at a finite place witnesses nontriviality. Projection to finite coordinates carries conjugation by x to conjugation by xFin.
- 93–125. Finite projection detects rational elements. For discreteness continuously undo conjugation into the discrete rational matrices and pass to subgroups.
- 126–158. Clearing denominators gives finite-order values individually. Triviality on the open integral subring gives continuity at zero and hence everywhere.
- 159–191. Infinite phase uses negative doubled real parts. Replace a finite adele by a field element modulo integral adeles to compute both its phase and integrality tests.
- 192–216. Density reduces integral tests to integers of E. Integral traces identify the inverse different. An element with all multiples integral lies in each zero neighborhood by dividing by N.
- 217–241. Write arbitrary multipliers as discriminant times another multiplier. The discriminant belongs to the different, so equal pairings imply equality. CM conjugation preserves trace on a dense set.
- 242–270. For totally complex E, pair embeddings to express trace and absolute norm. Nonzero integral norm bounds the product of embedding sizes below by one.
- 271–300. Trace phases cancel on E. Transfer a mixed lattice basis to complex coordinates and expand the trace pairing as a real linear combination.
- 301–328. Dual basis tests force rational coefficients. Finite phases force rational infinite tests modulo integers. Recover the remaining finite component by density and separation.
- 329–360. Full annihilation forces a diagonal element with zero finite part. CM invariance on the half-scaled argument gives invariance under self-adjoint projection.
- 361–385. Extend this projection identity to all adeles. Package periodicity, biadditivity, modulus one and the two kernel tests as duality.
- 386–415. Use the trace of a rectangular matrix product. A singleton in reversed position isolates an entry for either kernel condition.
- 416–449. Finite places cover rational primes. Nondegeneracy kills r times the support idempotent, and one place in its support then detects r.
- 450–471. Close the subgroup of diagonal plus supported sums. Separate a hypothetical exterior class by a continuous function and subtract its mean modulo E.
- 472–500. Translation symmetry leaves only frequency zero whose centered integral vanishes. Project density with all finite places allowed to get density at infinity.
- 501–525. Approximate xY entrywise then multiply back by x inverse. The supported error stays supported because scalar multiplication commutes.
- 526–554. Smooth an integrable real function by a bounded continuous quotient function. The Fourier factor on the original space uses negative x.
- 555–578. Translate the quotient mean to extract the phase. Unit bounds yield product integrability and justify swapping integrals.
- 579–608. Dominated continuity gives a periodic smoothing. Its finite coefficient norm sums are bounded by bump mass times S, enabling inversion at zero and a real-part bound.
- 609–636. Lower estimate uses nonnegativity. Match quotient probability to the fundamental measure and fold the weighted integral by counting rational translates.
- 637–660. Translate the finite set by u minus x, retaining only those terms in the nonnegative orbit sum. Integrate the almost-everywhere bound.
- 661–692. For each lower target, semicontinuity gives a neighborhood supporting a quotient bump equal to one at zero. Cancel its positive integral between bounds.
- 693–729. Define self-adjoint z with Mz in the conductor by testing all integral multipliers. Openness follows from a neighborhood where Mz itself is integral.
- 730–746. Compactness uses M invertible. Multiply by the nonzero norm of the different to contain the closed subgroup in a compact rescaling.
- 747–766. Normalize additive Haar by the compact open subgroup at M equal to one and record its unit volume.

## Lib/General/Measure/HaarModulus.lean | 1–491

- 1–33. Distinguish scaling volumes from inverse scaling measured by genIndex. For the determinant formula require a compact open subring with the valuation-pair property.
- 34–68. Correct a nonunital map by applying it to x minus one then adding one. For spanning sets choose and reindex a basis to obtain invertible columns.
- 69–100. A right translate contained in K bounds measure by invariance, with empty case separate. Stable lifts must preserve O in both directions on both sides.
- 101–129. Pull left and right translations back through selected lifts before applying bi-invariance. Taking one translation trivial gives left invariance of the restricted pushforward.
- 130–151. Compare s-finite measures via nonnegative integrals. Right translates have fixed mass, leaving the inversion image of the target measure multiplied by that mass.
- 152–182. Transfer left invariance through the scaled equality and bundle both claims without dividing by a potentially zero or infinite scalar.
- 183–211. For a compact open L compare L and gL through their intersection. Positivity and finiteness permit cancellation, with the index inside L in the numerator.
- 212–239. Haar uniqueness transports a scalar across a topological additive equivalence intertwining the maps. Pushforward takes preimages and hence the inverse modulus.
- 240–270. Convert the scalar to extended nonnegative reals. Establish continuous matrix action and extend the inverse modulus on units as a multiplicative character.
- 271–307. For an ambient unit belonging to O the scaled lattice is contained in O. Denominator one leaves the cardinal of the principal ideal quotient.
- 308–334. Integral invertibility makes the determinant generate the unit ideal and the vector lattice invariant. These are separate scalar and matrix calculations.
- 335–353. Test a diagonal matrix on a product of compact sets of normalized mass one. Product measure yields the product of moduli.
- 354–378. Imported Smith decomposition uses the valuation pair. Lift diagonal entries to units by determinant invertibility and cancel both integral factors by multiplicativity.
- 379–410. Recall submoduleIndex counts inside its second argument. Lift integral entries to the subring to transport determinant and adjugate.
- 411–431. In an adelic pair, an integral ambient unit has positive natural quotient size by the real modulus formula, hence index at least one.
- 432–451. Star preserves nonunits. On units it fixes the integral subgroup and interchanges conjugate rescalings, preserving each relative index.
- 452–475. Column span equals the transformed standard lattice. Apply the compact open index ratio and matrix modulus formula.
- 476–491. Integral entries alone suffice for inclusion of the column lattice, so the reverse index drops out for ambient invertible M.

## Lib/ClassField/Places/Ideles.lean | 1–434

- 1–34. Finite ideles are units of the finite adele ring. Aim to bound indices for open subgroups containing the totally positive principal elements.
- 35–68. Set up diagonal units and insert a local unit-group element via the corrected nonunital single-coordinate map.
- 69–99. Include finite ideles with infinite component one. Evaluation is continuous and retracts local insertion. Only finitely many valuations differ from one.
- 100–139. Everywhere local units form the compact open units of the integral subring. Enlarging S relaxes restrictions. Diagonal membership is exactly the S-unit condition.
- 140–169. Cover compact units outside a neighborhood using finitely many coordinate tests for inequality to one. Apply to a translated complement of a closed subgroup.
- 170–189. Include all exceptional valuations in the truncation. The product of components lies in the subgroup while its ratio to a passes all neighborhood tests, a contradiction.
- 190–217. For an open kernel the finite tests force triviality on each local unit group away from them. Define total positivity by all real embeddings.
- 218–245. Fractional ideal factorization gives extensionality via counts. Orders use negative logarithms of multiplicative valuations.
- 246–275. Finite support permits forming a nonzero prime-power product. Compare inverse valuations with exponentials of counts to obtain multiplicativity.
- 276–305. For a principal element subtract denominator counts from numerator counts. Single uniformizers have Kronecker counts. Read off integrality and everywhere-unit kernel.
- 306–333. Pass to ideal classes, killing precisely principal times everywhere-unit ideles. Class number powers enter this kernel. Allowing S recovers principal valuations away from S.
- 334–360. Adjust representatives by density at a finite forbidden set using local constancy away from zero. Adjoin exceptional places to R without new forbidden ones.
- 361–380. Containment of the kernel and representatives for actual image classes suffices, so a total inverse choice needs no surjectivity proof. Specialize forbidden set to empty.
- 381–399. The principal step in the index tower is finite since the pullback contains the kernel of finitely many real signs.
- 400–414. Next use compactness against the open subgroup, then class group finiteness. Multiply three nonzero indices, where zero would encode infinite index.
- 415–434. Inject continuously into the product of totally disconnected completions. Lift the nonarchimedean group property from the compact open subgroup.

## Lib/Adelic/Adeles/IdeleModulus.lean | 1–599

- 1–29. Compare the positive idele module with inverse Haar pushforward scaling and trace its preservation by the finite adelic norm.
- 30–60. Infinite coordinates here are complex. Norm functoriality in this file concerns the module and place support.
- 61–88. Multiply squared complex sizes and finite normalized norms. Exceptional support is finite, so products split. Unit-valuedness excludes zero.
- 89–117. Finite units contribute one on a neighborhood of identity, reducing continuity to the infinite product over archimedean places. Reindex finite places for diagonal elements.
- 118–150. Total complexity makes every multiplicity two in the product formula. For CM, star permutes finite factors and preserves sizes. A positive unitary module squares to one.
- 151–178. Normalize a uniformizer to valuation exp of negative one. Dividing by it turns strict smallness into integrality.
- 179–211. Comparing two uniformizers recovers inverse absolute value from their common character value q. Patch adeles by selecting larger valuations to establish the valuation-pair condition.
- 212–242. Restrict the module to finite ideles. Principal elements give reciprocal absolute field norm, single places give local size. Reduction is onto via integers.
- 243–260. A locally inserted uniformizer generates the integral reduction kernel by testing divisibility at each coordinate. The quotient has q elements.
- 261–282. The equality subgroup of inverse module and index contains open integral units and is closed. Uniformizer tests give every local component and hence every idele.
- 283–300. In the local ring itself a uniformizer generates the maximal ideal. The same residue cardinal computes the inverse local norm.
- 301–320. Combine inverse pushforward scaling, valuation-pair determinant reduction and scalar index identification for finite adelic vectors.
- 321–354. Split all vectors. Restrict scalars to compute the real determinant as a product of squared complex norms. Transport the product scaling back via Haar uniqueness.
- 355–383. Star commutes with determinant. Vectorize an n by one matrix to identify two-sided action with a Kronecker product, raising the right determinant to n.
- 384–413. Treat zero separately for diagonal finite index. For nonzero field elements apply the product formula. CM degree doubles the infinite place count for natural scalars.
- 414–447. The induced basis makes the upper finite adeles finite free over the lower. In coordinates the algebra norm is a continuous determinant.
- 448–478. Compare left multiplication matrices on field elements. Extend the power formula and, in Galois extensions, the conjugate product by density.
- 479–510. Define local norm by insertion then evaluation below. Integral preservation follows by closure. At other places use a lower idempotent to force norm component one.
- 511–536. Apply integrality to both an idele and its inverse to preserve everywhere units. Compatible CM conjugations transport the norm through ring equivalences.
- 537–566. To compare finite modules take the upper class-number power, decomposing into a principal idele and everywhere units. Norm on the first agrees with field norm.
- 567–584. Unit contributions disappear and transitivity identifies principal factors. Cancel the nonzero power on positives, then specialize to single-place support.
- 585–599. Given the residue cardinal power relation, injectivity in the lower base converts equality of absolute values into the f-th power law on valuations.

## Lib/General/NumberTheory/SUnitsAndClassNumber.lean | 1–280

- 1–39. Plan to extract S-unit rank from ordinary units and class number finiteness, and a coarse class number estimate from Minkowski.
- 40–69. Zero ideal is principal immediately. Otherwise take the class-number power. Norm above one permits later powers large enough for all embeddings.
- 70–92. Bound the fundamental cone at norm at most one. Move the inverse generator into it by a unit and rescale. Undo the unit on the generator, preserving its ideal.
- 93–120. Compute conjugation of the quadratic generator algebraically. With the prime congruence hypothesis, integral membership and conjugation follow through the field embedding.
- 121–148. Extend prescribed exponents by zero outside finite S. An idele with those valuations becomes principal modulo units after the class-number power.
- 149–180. The integer-linear valuation logarithm on S-units has kernel the empty-set units, identified with ordinary integral units.
- 181–202. Noetherianity gives finite generation. A uniform nonzero multiple of every vector in the image forces full rank. Apply rank-nullity with Dirichlet.
- 203–219. Strict smallness at chosen embeddings implies smallness at every embedding, contradicting the house bound for a nonzero algebraic integer.
- 220–240. Bound the factorial ratio by one, complex-place factor by two to the degree and square root of absolute discriminant by itself enlarged to absolute discriminant.
- 241–259. Parameterize classes by k from one to B and a residue modulo k, using the ideal generated by k and a representative.
- 260–280. Use Minkowski to choose k as ideal norm. A second generator survives changing lifts. Sum k to degree n over k and bound by B to n plus one.

## Lib/Adelic/Adeles/LocalFactors.lean | 1–470

- 1–30. Agenda includes idelic ideal generators and evaluating a given splitting character, then function spaces and tame character data.
- 31–60. The adelic pair uses extra CM arithmetic. Splitting character values on finite units with infinite phases are input here.
- 61–90. Prescribe negative multiplicity logs by uniformizers with finite support. The generated ideal contracts correctly by intersecting maximal dividing powers.
- 91–107. Multipliers taking y into integral adeles form an ideal. Map-comap adjunction changes a universal test on I to a single generator test.
- 108–142. Use a nonzero element of I for extension after contraction and quotient bijectivity. Apply the inverse equivalence after reduction, detecting kernel by division by t.
- 143–163. Principal triviality follows from the character structure. Divide by a matching finite idele to isolate the archimedean phase.
- 164–183. Away from one exceptional place assume unit valuations. Use the inverse uniformizer to logarithmic valuation power, giving the negative log as ordinary order.
- 184–210. Conjugated uniformizers give inverse values even when choices differ by units. Coprimality excludes simultaneous maximal-ideal membership.
- 211–234. Supply the adelic pair instance for CM with primitive root of order 5040 by transporting special integers and using the norm minus one witness.
- 235–274. Form a submodule of locally constant compactly supported functions with prescribed support. Continuous retraction makes pullback along the section preserve compact support.
- 275–300. Joint local constancy gives uniform parameter agreement over compact sets. Apply to the family composing one parameter’s map with another’s left inverse.
- 301–319. Obtain a neighborhood square working on the support. If either value is nonzero compare there via the left inverse, handling two zeros separately.
- 320–341. A locally constant family on a compact parameter space has finite image. Its pointwise integral is a finite weighted sum in the given submodule.
- 342–368. SemilocalField permits a ring with zero divisors. Require normalized compact open integers, valuation pair and a topologically nilpotent integral ambient unit.
- 369–401. Cut off inverse character outside integral units. Tameness supplies a finite residue ring, surjective reduction with prescribed kernel and primitive inducing character.
- 402–430. Identify integral-unit predicate with subring invertibility. Integral conductor requires continuity and exactly the integral annihilator.
- 431–450. Product integers have volume one, compactness and openness over finitely many completions. Uniformizer powers converge componentwise.
- 451–470. Assemble the idempotent and divisibility witnesses coordinatewise. Integer membership tests each valuation against one.

## Lib/ClassField/Local/ArtinMap.lean | 1–1115

- 1–33. Distinguish the local symbol from its global abelianized image. The global product specification is conditional here. Uniformizers correspond to geometric Frobenius.
- 34–60. Imported completion embeddings identify decomposition actions. The cyclic class enters with a minus sign, while IsFrob uses positive residue power.
- 61–92. Conjugation transports local insertion. Algebraic Hecke data impose open finite kernel and negative infinity exponents on every principal element. Division preserves both.
- 93–122. Project finite character and infinity type. Map the local symbol to the global quotient using continuity and functoriality of commutator closures.
- 123–148. Epsilon chooses a homomorphism regardless of satisfiability. Only an existence witness licenses the characterwise product identity.
- 149–184. An unramified character gives the same value on inverse Frobenius and the uniformizer symbol by order one and the sign convention. Correct Frobenius by inertia to realize exact equality in the quotient.
- 185–210. Specialize to a prime of a number field. The completion and decomposition fixed field provide two settings for invariants.
- 211–240. Nonzero power maps have nonvanishing derivative at one. Finite-index character kernels contain powers, so their pullbacks are open and all such local homomorphisms continuous.
- 241–268. Collect inertia above a set. State restriction of the completion symbol formula to base elements via equivariant embedding.
- 269–298. A common uniformizer and equal residue sizes give invariant multiplier one. Injectivity upstairs reduces comparison to matching cyclic cocycles on base elements.
- 299–329. Invert the invariant isomorphism and use duality to represent the negative cyclic pairing by a homomorphism. Its restriction meets the fixed-field criterion.
- 330–351. Density and automatic continuity identify the constructed map with the chosen one. Next compare evaluation of adelic norm with completion field norm.
- 352–387. Evaluate a base-changed finite module onto the completion. Multiplication by a single-place idele fixes the kernel and acts by y on the quotient, giving the determinant.
- 388–415. Restrict a p-adic embedding through the lower completion. Pull back integral subrings and check the prescribed field embedding commutes.
- 416–438. Norm compatibility combines transport of symbols with a converse norm test that requires the character kernel equal the decomposition image.
- 439–467. Set up a common p-adic closure and continuous action inclusion. Plan to compare both cyclic classes via the same invariant multiplied by the subgroup index.
- 468–490. Identify the open image U as the upper Galois group. Lift the restricted-character cyclic class from below, then corestrict to obtain the norm class.
- 491–522. Restriction scales by ramification times residue degree, equaling the index. Factor through the range and compare both negative invariants by injectivity.
- 523–555. Install the completion algebra tower, identify local norm and build compatible embeddings and the local Galois restriction.
- 556–589. Faithfulness identifies this restriction with the given global map on decomposition. For the converse, symbol triviality kills the cyclic class and exact kernel identifies the norm field.
- 590–621. Package norm compatibility with optional identity embedding. A character annihilating the local range kills every cyclic pairing, hence vanishes, proving density.
- 622–646. Pull inverse Frobenius representatives back from the p-adic closure. Comparing π and unit times π shows unit symbols have inertia representatives.
- 647–668. Given inverse residue exponent q to n, correct by the nth Frobenius power to enter inertia. A unit preimage then gives order n.
- 669–700. The unit symbol image is compact. Any character killing it agrees with an unramified character on uniformizer and units, hence everywhere by density and valuation decomposition.
- 701–732. Specialize to inertia and inverse arithmetic Frobenius, then repackage the nonnegative exponent theorem. Density alone would not yield these exact preimages.
- 733–765. Compare any place above w with the chosen one by conjugation. Self-extension norm is identity and conjugation vanishes in global abelianization.
- 766–792. Evaluate by restricting the character to decomposition. On principal components the invariant class equals minus the restriction of the global cyclic class.
- 793–822. Injectivity turns this into a vanishing criterion. Begin the tame congruence for the action ratio on a root of degree q minus one.
- 823–850. This degree is a valuation unit. Frobenius and inertia density trivializes its cyclotomic action. Choose Kummer cocycles describing action on every root.
- 851–877. Equivariant multiplication gives a cup product representing negative cyclic classes. Anticommutativity and the inverse Frobenius convention cancel signs in the Kummer evaluations.
- 878–900. Rewrite equal evaluations as equal action ratios. Frobenius on a unit root gives residue u after division. Prepare comparison through base elements.
- 901–930. Pass to the common p-adic field, using equivalent valuations for inequalities. Add the small tame difference, then pull back through equivariance.
- 931–962. A tame generator requires primitive ratios for every residue-prime-to exponent, allowing the root and uniformizer to depend on that exponent.
- 963–996. Fix one uniformizer. For a finite collection take the product exponent, use transitive inertia action and descend primitive ratios to each divisor. Intersect closed conditions by compactness.
- 997–1025. Choose the generator. For a homomorphism killing nearby inertia and with prime-to-residue inertia exponent, target cyclicity of the image and Frobenius conjugation.
- 1026–1058. Restrict twice to inertia inside decomposition. The neighborhood condition yields open kernel. Apply the imported tame theorem to the generator and to s separately.
- 1059–1090. A tame unit must realize the chosen generator in abelianization and generate residue units after reduction. Lift the inertia class using local surjectivity on units.
- 1091–1115. Raise to the residue order d. Congruence becomes equality for prime-to-residue roots, forcing q minus one to divide d. Cardinal comparison proves generation.

## Lib/ClassField/Global/ArtinMap.lean | 1–305

- 1–31. Global product refers to character values on finite ideles. Goals include continuity, local decomposition tests and norm compatibility.
- 32–59. Translate between characters and lifts definitionally. Set up decomposition above v and an open subgroup fixing a finite Galois extension.
- 60–87. Number of primes above times relative index equals degree via ef. Decomposition containment sets the index to one.
- 88–105. Then residue degree is one. The automorphism orbit covers degree-many primes, making the orbit map injective and stabilizers trivial.
- 106–130. Local character range lies in the decomposition image by representatives. Conversely each discrete character fiber is open, so local density hits it.
- 131–155. Triviality on all symbols means killing decomposition. Restricting to local units tests inertia exactly by the two local symbol directions.
- 156–183. Choose a uniformizer matching the given inverse Frobenius. Cancel valuation by a power, so unramified evaluation multiplies arithmetic Frobenius value by negative order.
- 184–213. For each character intersect open conditions at finitely many ramified places with the open integral unit group, killing all local factors nearby.
- 214–243. Finite ramification and finite exceptional valuations guarantee finite support separately for each pair. Bilinearity gives existence by duality and activates the chosen product formula.
- 244–261. Character kernels contain those neighborhoods, giving continuity. Character separation and one surviving factor identify single-place symbols.
- 262–280. For norm transport first construct continuous Galois restriction through j and identify the required representative by faithfulness.
- 281–305. The equality subgroup of two character compositions is closed. Local norm compatibility puts each single-place idele inside, whence every idele.

## Lib/ClassField/Global/AlbertBrauerHasseNoether.lean | 1–745

- 1–30. Second inequality for finite ideles assumes positive principal elements and norms. The H² vanishing test needs a splitting extension keeping real places real.
- 31–58. Fix character and algebraic closure conventions. The symbol is the carry cocycle paired with a base element.
- 59–84. Total positivity is vacuous without real embeddings. A conjugation witness on the closure restricts to a real embedding on the base.
- 85–105. Extend a real embedding and compare with its conjugate to obtain a Galois element. Faithfulness makes its square one.
- 106–136. Intersect a square-root stabilizer with the kernel of twice the character. The symbol dies there and total positivity makes every conjugation fix the root.
- 137–173. Total complexity excludes conjugations. Otherwise conjugation inverts roots of unity by complex norm one, giving minus one modulo every N and l-adically.
- 174–202. Expand the product of one plus each auxiliary character. Invariance under twisting and linear independence force a twisted subset product to be trivial.
- 203–239. Pull a quotient character back. Avoiding phase minus one implies positivity, so some subset of archimedean phases cancels the principal restriction.
- 240–263. Open kernel gives Hecke type with entries zero and one. Imported analytic input gives nontrivial mean a nonpositive integer. Set up the index inequality.
- 264–288. Same-norm primes upstairs number at most the degree. Outside finitely many places, any such prime gives uniformizer membership modulo units via norm. Apply character orthogonality and density.
- 289–321. Positive finite index forces every integer deficit in the means to vanish. Substitute the exact means to bound index by extension degree.
- 322–354. Translate the character sum to each coset. Mean one excludes eventual vanishing at prime norms. Bundle with finite index and its upper bound.
- 355–390. Returning to the character field, adelic norm extends the principal norm. Its evaluation lies in the closure of field norms by finite adelic density.
- 391–414. The open unit projection permits transferring closure. A closed local symbol kernel contains field norms by vanishing of the global cyclic class.
- 415–438. Multiply trivial factors for the adelic norm. Conversely a local kernel element is a norm since restricted character kernel equals the upper decomposition image.
- 439–461. Split an index through the subgroup generated by the principal image and intersection. The modular law gives the lower factor by pulling back to E.
- 462–489. For prime degree compare norms of T-units in S-units via Tate’s index formula and Dirichlet ranks, retaining the infinite-place terms.
- 490–520. Off S ramification index one preserves valuations. Galois stability follows by permuting primes. Invariant divisors descend by dividing norm logs and using generation off S.
- 521–535. If conjugations lie in the character kernel, extending a real embedding to the closure shows its restriction to the character field remains real.
- 536–556. Prime degree factors as place count times local symbol range size. The two possibilities yield the same power identity.
- 557–585. Package independent symbols over S into a product of ranges. Single insertions prove surjectivity already among ideles unit off S.
- 586–610. Multiply the place identities and sum fiber sizes. For a principal x with trivial symbols the strategy is to compare the resulting index to S-unit norms.
- 611–637. Enlarge S for norm supports of class representatives, ramification, x and generation. The tuple kills adelic norms. Joining principal elements to its restricted kernel gives open W.
- 638–657. Decompose upper ideles by class representative, principal and everywhere-unit factors. This puts norms in W and licenses the second inequality.
- 658–677. Inertia containment gives unramified valuations outside S. Real-place preservation cancels infinite factors in Tate’s count. Compare with the local count and W index bound.
- 678–701. Norm containment and the reverse index bound force equality on S-units after excluding infinite index. Obtain x as norm. State the stronger real assumption for H².
- 702–729. Restrict to the open normal core and use the imported prime-step reduction. Local vanishing survives intersection and conjugates of conjugations still lie in the original subgroup.
- 730–745. At normal prime index choose a character cutting out the subgroup. Write the class as a symbol, apply prime-degree norm detection and convert back to zero.

## Lib/ClassField/Global/ArtinReciprocity.lean | 1–563

- 1–36. Overview separates results across the library, including inequalities for cocycles and the totally complex existence theorem. The current task is finite-idele reciprocity.
- 37–73. Specify the real-place condition via an open subgroup splitting the cyclic class. Separate total positivity from the sign criterion using absolute Galois characters.
- 74–102. For inertia acting by exponent a on ζ near one, expand the ratio on (ζ minus one) times a unit by a geometric sum. Each term reduces to one.
- 103–120. A rational homomorphism trivial on primes depends only on sign by clearing denominators. Nontriviality at minus one detects positivity exactly.
- 121–150. At odd q represent the local symbol of an integral rational unit by inertia. The tame formula identifies its action ratio residue with k.
- 151–173. Direct expansion identifies the same residue with cyclotomic exponent. Norm divisibility gives equality modulo q. Equal kernels translate this to character equality.
- 174–200. For prime conductor choose a character cutting out the cyclotomic field over the rationals. Fix Frobenius lifts and separate local from global evaluations.
- 201–232. Correct ζ minus one by a unit root to obtain a tame root of q. Off q inertia is killed, so for another prime only two places can contribute.
- 233–262. At q use the norm of ζ minus one. For other primes the tame and unramified Frobenius values cancel. Minus one survives. Transport the sign law by norm.
- 263–289. Record additive character calculus. Seek a prime divisor of a cyclotomic value with index l times its successor, using the strict size bound.
- 290–304. The order modulo p is the p-free part m of the index and below p. If p divided l then m would contain l plus one, impossible. Thus l divides m.
- 305–333. Apply this to q raised to twice m. Double the cyclotomic character so every principal element is killed while the specified Frobenius multiple retains l-torsion in its order.
- 334–360. Local evaluations have finite support. A gcd argument shows the required order divides an index by testing annihilators prime to each prime factor.
- 361–389. Aim to kill the original class over the auxiliary character field. Pull back the real splitting subgroup and apply the H² vanishing criterion there.
- 390–408. Frobenius value lies in the decomposition image at any chosen lift. Its order divides the local index, forcing the original symbol order to divide that index and restriction to vanish.
- 409–431. Equal cyclic classes have equal local evaluations by restriction and injectivity of the local invariant parametrization.
- 432–459. Define the subgroup satisfying principal reciprocity and the bad subgroups where a scaled value has prime-to-l order. Seek one character avoiding all relevant bad groups.
- 460–489. Orders are finite and positive. A putative finite subgroup index multiplied by a local order contradicts the auxiliary character lemma since index multiples must enter the subgroup.
- 490–517. Only finitely many place and prime pairs matter. The coset covering lemma gives simultaneous avoidance. Rewrite the class using this character and transfer its product formula.
- 518–536. Characters killing conjugations use their own kernels. Totally positive elements supply a splitting subgroup separately for each character, hence trivial global image.
- 537–563. If every conjugation value is nonzero it equals the unique element of order two. Subtract the mod-three character and recover the positive norm criterion.

## Lib/ClassField/Global/NormTheorems.lean | 1–238

- 1–31. For cyclic extensions distinguish principal norm detection for positive elements from the finite idele kernel, which also contains positive principal factors.
- 32–58. Join everywhere units with the Artin kernel. Openness and positivity give finite index. The image is a finite union of translates of a compact set and closed.
- 59–80. Separate this closed image by characters. An annihilating character kills all local symbols, forcing decomposition containment everywhere in its kernel.
- 81–102. All primes then split into degree-many same-norm primes. Comparing this constant count to mean one forces degree one and hence global surjectivity.
- 103–124. For cyclic Galois L over K pull back a faithful finite character through restriction. Its kernel fixes precisely the required field.
- 125–157. Embed the tower, then test the cyclic class of x. Finite closure of norms kills the local restrictions. Total positivity supplies the real condition. Global vanishing yields a field norm.
- 158–181. Pullback along surjections preserves index, computing the character kernel index as the field degree. Aim to identify it by comparison with the second inequality.
- 182–211. Norms of everywhere units form a compact image. Near one, local vanishing produces norm lifts at chosen upper places, necessarily integral units by normalized size. Closedness assembles the components.
- 212–238. The subgroup generated by norms and positive principal elements has index at most the degree and lies in the kernel. Strict inclusion would contradict the kernel index.

## Lib/ClassField/Global/Chebotarev.lean | 1–109

- 1–21. Qualitative Chebotarev concerns density of arithmetic Frobenius lifts as a topological statement without a numerical density.
- 22–49. Given a nonempty open W choose a normal open U with gU inside W. The target includes every lift at a single chosen closure place outside the excluded set.
- 50–74. Over the fixed field of the group generated by g and U, cut out U by a cyclic character. Take an idele mapping to g and apply the second inequality to its inverse coset.
- 75–90. Avoid the excluded lower primes and ramification modulo U by cofiniteness. Prime norm upstairs forces residue degree one and the same norm below.
- 91–109. The uniformizer maps to inverse arithmetic Frobenius, so the inverse idele coset places arithmetic Frobenius in gU. Other lifts there differ by inertia inside U.

## Lib/ClassField/Global/ExistenceTheorem.lean | 1–1018

- 1–35. Factor continuous principal-trivial maps for totally complex K by first handling fixed roots of unity, then cyclic descent. Record local powers and detection applications.
- 36–69. Norm transitivity extends by density. Define powers at S by intersecting pullbacks under evaluation. First powers impose no condition.
- 70–92. Translate the additive cokernel to kernel ratio into power index divided by torsion size. Nonzero ratio permits clearing the denominator.
- 93–124. Use a p-adic embedding and equivalent valuations to identify the value of n with that of the uniformizer raised to its ideal multiplicity.
- 125–145. Local unit index formula gives n times the local quotient size times the root count. Bounding roots by n gives the stated inequality.
- 146–175. Surjective evaluations preserve indices. Multiply bounds for finite S and use coprime ideal parts dividing (n) to bound the total norm by n to the absolute degree.
- 176–200. A character vanishing on conjugations kills principal elements. Local tests also apply at n zero, unlike the index estimates.
- 201–226. At S use powers and the decomposition range. Outside use inertia and units. Formulate the corresponding zero test for discrete trivial-action cocycles.
- 227–241. Compose with arbitrary Q/Z probes. At n one the generating hypothesis covers every idele and Artin surjectivity gives every Galois class.
- 242–269. Aim at a weighted Frobenius sum for distinct unramified primes. Other factors may vanish directly or via an inertia-fixed root modulo units.
- 270–298. Inertia-fixed roots have integral order, so n-torsion kills the omitted factors. Convert the remaining product to a sum and reverse the common negative sign.
- 299–327. In a p-adic embedding divide an algebraic root by the completion root. The ratio is an nth root of unity, so cyclotomic triviality forces fixation.
- 328–360. Assuming generation and local power detection for S-units, use the relative-index identity to make the product of two indices divide the local power index.
- 361–389. Total complexity doubles the archimedean count. Dirichlet rank and sufficient torsion bound that local index by the square of the S-unit power index. Cancel a positive factor.
- 390–421. With roots of unity fixed, choose Kummer cocycles. Independence of root lets sums use sums of chosen roots. Injectivity of the root parametrization gives additivity.
- 422–448. Name the chosen homomorphism and turn the defining action ratio into a zero test by fixation of any root.
- 449–478. Translate additive units back into powers. Away from n inertia fixes roots of local units, killing the corresponding Kummer evaluations.
- 479–496. A globally fixed root descends by bijectivity of base units onto invariants. Its nth power being an S-unit forces the same for the root.
- 497–524. Descend a primitive nth root as an S-unit. The size of the power kernel kills this element, hence is divisible by n.
- 525–552. A zero Kummer character fixes a chosen root and yields an S-unit power. Prepare the local-to-global version with S containing primes over n.
- 553–575. At S use the local root test, outside use inertia, and exclude conjugations by total complexity. Generation then kills the cocycle globally.
- 576–605. For finite S, compare the principal-plus-local subgroup quotient with S-units modulo powers. The previous torsion and descent results supply the index upper bound.
- 606–636. Lift Kummer characters to quotient probes. Artin surjectivity turns equality into equality on Galois elements, proving injection. The cardinal inequality gives surjection and character separation.
- 637–661. Bundle the Kummer root formula with idele detection, retaining total complexity, generation and primes over n for the latter.
- 662–697. Enlarge S for ramification of ψ and n. Its closed kernel contains every component of permitted ideles and all principal elements. Kummer detection puts the Artin kernel there.
- 698–729. Kernel containment gives an algebraic lift through the surjective Artin map. Openness by sigma compactness makes the lift continuous, then precompose with abelianization.
- 730–754. Modulo commutators with the character kernel U, the image of U is central with cyclic quotient from a finite subgroup of complex units. Thus all commutators die.
- 755–774. Conjugation invariance kills those mixed commutators. Continuity and the closed embedded kernel give containment of the commutator closure.
- 775–805. Lift k by an upper idele. Twist the self-algebra via inverse action to transport its symbol by conjugation. Norm transitivity leaves its lower norm unchanged.
- 806–833. Induct on cyclotomic image size. For nontrivial action choose a separating character and decompose a as principal times norm from its cyclic field.
- 834–861. Restriction to the proper kernel strictly decreases the index. Pullback by norm preserves principal triviality and exponent, so induction gives a continuous conjugation-invariant lift.
- 862–877. A representative of the upper Artin image maps to identity in lower abelianization by norm compatibility. The closure result kills it and both factors contribute trivially.
- 878–904. For a T₁ target the kernel is closed. Separate any hypothetical exception by Q/Z. Its open kernel containing principal elements provides a nonzero finite killing exponent.
- 905–930. Define locally constant m-torsion homomorphisms unramified off S. Set up the index divisibility of the subgroup image under Artin.
- 931–949. Joining all off-S units gives index dividing the class number. The relative factor divides the power index, and mapping by surjective Artin preserves divisibility.
- 950–981. A nonzero local power index gives a finite abelian quotient. Decompose into nontrivial cyclic factors for detecting points independent of the target.
- 982–1003. Lift each factor generator twice. Every Q/Z probe of an allowed homomorphism kills the subgroup by local conditions and absence of conjugations.
- 1004–1018. Generator powers lie in that subgroup. Express each element modulo it by signed powers and separate target elements by probes to obtain detection.

## Lib/ClassField/Global/CMSplittingCharacters.lean | 1–919

- 1–27. Separate restriction of an existing splitting character from its conditional construction. Also target conjugation and vanishing properties of characters from the norm-one torus.
- 28–61. Fix CM type and phases, maximal real subfield and Artin evaluation. Positivity in complex notation includes reality.
- 62–95. Extend the quadratic norm formula by continuity and density. Reduce statements on the relative Galois group to identity and conjugation.
- 96–125. Base change transports principal times norm into principal times z times its conjugate. Descend a fixed finite idele and its inverse separately and use injectivity.
- 126–151. A cyclic character cuts out the quadratic extension. A fixed prime prevents complete splitting, so some local character value below is nontrivial.
- 152–173. Restricting the chosen embeddings to the totally real subfield lists each embedding once via the bijection of infinite places.
- 174–199. Prescribe real-part signs by density in open half planes. Trace down to realize those signs in the real subfield, with nonvanishing guaranteed.
- 200–221. A character cutting out L cannot kill any complex conjugation. Its sign law reads positivity of the product of the restricted embeddings.
- 222–257. Choose an element with specified signs. Matching their product to Artin triviality puts the quotient in the index-two kernel. Absorb the totally positive correction.
- 258–283. Choose signs all positive or one negative as needed. Thus every lower finite idele is principal times norm. Ascend to factor invariant finite ideles.
- 284–300. Product-one signs permit the same decomposition at the identity, giving a principal element with those signs canceled by a finite norm.
- 301–320. Conversely descend a fixed principal element whose product with a finite norm is one. Its trivial symbol implies a positive product of embeddings.
- 321–350. Define the full real-principal-times-norm predicate. The quadratic sign function is used as a character only on invariant ideles. Infinite coordinates are nonzero.
- 351–385. Choose a nontrivial local symbol below a fixed place. Its inserted idele ascends to a fixed idele supported there since the relative orbit is a singleton.
- 386–406. A real-times-norm decomposition would force positive infinite principal components. Descending the finite equation would then kill the selected local symbol, impossible.
- 407–430. Cancel a fixed finite norm to detect a real principal factor. Principal triviality and conjugation inversion kill full real-times-norm products.
- 431–460. With real nonzero infinite coordinates and finite part one, the phase equals the product of signs. Trivial splitting value forces even sign parity.
- 461–484. Realize those signs by b admitting a finite norm correction. Fixedness gives real embeddings and the coordinate ratios are positive.
- 485–501. Choose real square roots of those ratios and attach the finite correction. Verify invertibility and the desired full norm identity coordinatewise.
- 502–538. Factor the invariant finite part first. Divide by its principal and norm lift to leave finite part one, then recombine the two decompositions.
- 539–555. On fixed ideles the splitting character squares to one. The two kernel directions distinguish the signs and identify the quadratic function there.
- 556–580. For a fixed prime the uniformizer value squares to one. A single-place witness of value minus one and the unramified power formula rule out plus one.
- 581–607. Apply this to the chosen uniformizer. Bundle conjugation inversion, phases on finite units, fixed-place values and the restriction theorem.
- 608–639. Construction needs the 5040-root and a special integral unit for each root of unity. Seek phase triviality on principal times norm with integral-unit finite part.
- 640–663. Compare conjugate valuations to show conjugate y divided by y is integral with unit absolute conjugates. Correct y by the assumed unit. The fixed finite unit admits a norm lift.
- 664–682. Cancel that lift to obtain positive product for corrected y. The correcting unit has embedding product one and norm factors do not change phase.
- 683–711. Define the continuous circle-valued phase homomorphism, the open finite-unit subgroup U and principal times norm subgroup R.
- 712–737. Phase triviality on the intersection and circle divisibility yield extension killing R. Agreement on open U gives continuity. Principal elements and norms in R give the character axioms.
- 738–776. Define identity or conjugate inverse. Conjugation on Galois elements is involutive, continuous and preserves the cyclotomic character by equivariance.
- 777–805. View the field as a self-extension through conjugation. Degree-one norm compatibility proves the Artin transformation. Define conjugate places by pullback.
- 806–833. Pull the over-place test back to conjugate integers. Transport Frobenius without changing exponent. Inertia equivalence follows at exponent one by involutivity.
- 834–862. Cyclotomic inertia vanishes away from ℓ. For norm-one torus characters choose an idele by surjectivity. Conjugate inverse preserves its ratio with its conjugate.
- 863–893. At S, local density hits the open image of the required character fiber. The inserted ratio is one outside S and its conjugates, so decomposition is killed.
- 894–919. Outside I and its conjugates, inertia symbols admit unit lifts. Their ratios are everywhere units and exactly one on I, meeting the modulus condition.

## Lib/General/NumberTheory/CMFields.lean | 1–212

- 1–29. Aim for a simultaneous conjugation criterion and a compatible polynomial presentation of finite adeles after adjoining a root.
- 30–60. A totally complex subfield excludes real places. Products with simultaneous conjugates are in the maximal real subfield and recover squared sizes. Bijective place restriction forces degree two.
- 61–87. Irreducibility gives a finite number field by a power basis. Each embedding sends the distinguished root to one covered by the common rational squared-size hypothesis.
- 88–114. Conjugate polynomial coefficients and substitute ν divided by the root, treating zero separately. The criterion gives CM and injectivity recovers the internal norm equation.
- 115–137. Evaluating base polynomials in finite adeles commutes with the field map. Monicity supplies an adelic power basis and hence surjectivity.
- 138–156. The mapped monic polynomial vanishes and has the minimal polynomial’s degree by the basis dimension. Divisibility identifies them, determining the kernel.
- 157–175. If c represents the conjugate root, conjugating coefficients and composing with c transports star by polynomial induction.
- 176–191. Define the four presentation requirements, including compatibility on field polynomials and any representative of the conjugate.
- 192–212. Under monicity, irreducibility and the common rational size condition across all embeddings, bundle CM, the root equation and evaluation presentation.

## Lib/General/NumberTheory/FrobeniusOrbits.lean | 1–269

- 1–38. Distinguish prime-norm splitting with a primitive 5040-root from the general finite exception statement. Root orbits will track multiplicity.
- 39–60. Nonzero base permits expanding a sum of signed powers multiplicatively. Introduce the special integers for the residue involution argument.
- 61–90. Moving i forces star i equal to negative i and odd characteristic. Two traces give coordinates over fixed elements. Minus one nonsquare there forces size three modulo four.
- 91–105. At a fixed prime above two, an even norm forces one conjugate factor and thus both into the prime, contradicting trace one.
- 106–129. Descend star through a fixed prime. Since two survives, the residue of i moves. Apply the finite field count to its norm.
- 130–152. Choose an integer moved by conjugation using fractions. At a fixed prime of prime norm every residue is rational, forcing divisibility of the nonzero conjugate difference.
- 153–180. Obtain the two special integers from the primitive root. Primes above two split and fixed primes have square norm, excluding prime norms.
- 181–205. Record finite field power laws. The irreducible factor test against X raised to q to n minus X identifies periods as degree multiples.
- 206–220. Cancel common Frobenius iterates by injectivity. The remaining period criterion translates to exponent congruence modulo degree.
- 221–235. The first degree-many conjugates are distinct roots. Their multiset exhausts the roots by the degree bound.
- 236–253. Induct on polynomial powers, repeating the orbit after each full period. Degree zero for the zeroth power gives the empty list.
- 254–269. Extract a bounded iterate realizing any other root. For prime modulus split a sum into its zero entry and unit contributions.

## Lib/GaloisRep/BaseChange/CommutingHeckeFamilies.lean | 1–642

- 1–39. Set up a prime-degree CM step, matching functions and a common group-ring witness relating Hecke functions to operators. Spherical operators are away from the local support.
- 40–74. IsStep assumes Galois prime degree, special roots, trace one and open principal-trivial character. Norm detection evaluates μ on z times its conjugate.
- 75–100. CMTypeOver tests chosen embeddings by restriction. Matched places require local μ triviality, same residue cardinal upstairs and no nonidentity stabilizers.
- 101–129. Places above S use its conjugation closure before pullback, accounting for both components of a split pair.
- 130–159. Galois action reads a pulled-back component. Specialize matching by idempotent and norm kernel. Base change is continuous and applies the local embedding componentwise.
- 160–184. Conjugation preserves the upstairs set. Integral invertibility is equivalent after local mapping. Standard levels and supported elements behave compatibly under base change.
- 185–220. Multiplication by an idempotent detects triviality. The support idempotent is Galois-fixed. Open norm kernel is clopen. Prime degree gives a nonidentity automorphism.
- 221–251. Left translation uses inverse multiplication. IsOperatorOf requires one group algebra element inducing both the coset function and the action on fixed vectors.
- 252–274. Compose by a finite-coset Hecke sum preserving fixed vectors. Multiply its weighted representative sum by the original witness, checking action and translation separately.
- 275–299. A local retraction has supported section, left inverse and kernel exactly the elements trivial on S.
- 300–330. Define commutation and product only on level-fixed inputs. Combine local function operators and split spherical operators using disjoint indices.
- 331–349. Package the fixed-space intersection, preservation by local actions of the off-S fixed space, mixed commutation, stability and commutation after restriction.
- 350–373. The function relation starts from the B indicator, includes a C cutoff, and allows local multiplication given a product identity or spherical multiplication given support in C.
- 374–395. Assume a decomposed integral level, local bi-invariance and commutation, and maximality at the away split places. The section sends local level into L.
- 396–419. Factor k into its lifted projection and kernel remainder. This yields the fixed-space decomposition. Disjoint support preserves the off-S fixed space.
- 420–438. The local section is trivial at each spherical place. Finite sums preserve the off-S part and spherical stability uses maximality.
- 439–455. Move spherical maps across the finite local sum. Separate the four index pairings, using assumed local commutation and imported spherical commutation.
- 456–487. Define the relation with a common residual operator s so every local index acts on s with the prescribed function form.
- 488–513. Start from the group-ring identity. Right coset representatives differ by local level elements, leaving the pulled-back coefficient on B intersect C. Apply local products to s v.
- 514–528. Multiply s by the spherical operator using commutation. Supported translations preserve both the retracted coefficient and the C indicator.
- 529–559. With a unique upper place and split conjugate pairs, one component determines its partner, giving both retractions and the integral test. Disjoint support implies triviality.
- 560–588. Choose remaining Y outside both conjugation closures. Above Y is precisely the complement of both upper sets.
- 589–618. Check disjointness using the two conjugate cases and show the union exhausts the complement. Idempotents multiply to zero and T support is trivial above Y.
- 619–642. Add the disjoint idempotents to get the complement indicator. Maximality over T then splits the level as the required intersection.

## Lib/ClassField/Grunwald.lean | 1–936

- 1–20. Frame the Grunwald problem at prime exponent over a totally complex field. The CM application must also carry auxiliary Weil data up the extension.
- 21–43. Prescribe the finite-place agreement and unramified conditions separately. The symmetrized character must remain nonzero to produce a genuine degree p step.
- 44–74. Establish conventions for the finite ideles and torsion characters. Fix the prime exponent before making any root choices.
- 75–106. If every element fixing μp fixes a chosen root, the root lies in the cyclotomic field. Taking norms makes the dth power of x a pth power with d dividing p−1. Coprimality contradicts the choice of x.
- 107–139. Given triviality on principals inside U, extend the character to kill all principals by divisibility of ℚ/ℤ. Agreement on an open subgroup gives continuity for the existence theorem.
- 140–168. Generation using T and the powers in U force exponent dividing p globally. Surjectivity of Artin transfers it to Galois. Local insertion preserves the off-T condition at T and on units elsewhere.
- 169–200. Starting ψ may detect principals. Enlarge prescribed S to generating T and reduce the T-units modulo pth powers to finitely many classes by finite generation.
- 201–223. For each representative detected by ψ, choose a prime-norm place outside T by Chebotarev in the open cyclotomic kernel excluding the root stabilizer.
- 224–244. A principal in the narrowed subgroup is a T-unit. Its representative differs by a pth power, so is itself a local pth power at the selected place. Frobenius would then fix the indicated root.
- 245–267. The finitely many local restrictions define an open subgroup containing the required powers. Prescribed insertions miss the auxiliary places by membership in T or by nonprime norm.
- 268–293. Add the character pulled back by conjugation and exponentiate the associated idele character. The Artin formula evaluates the result as a product at a and its conjugate.
- 294–333. Fix the kernel of this sum to define the step field. Symmetry makes the kernel invariant under CM conjugation, allowing conjugation to restrict to the field.
- 334–354. Extend an embedding upstairs. Comparing conjugation before and after embedding yields an automorphism whose product with its conjugate is one. Kernel membership gives simultaneous conjugation and hence CM.
- 355–378. Choose compatible embeddings at each place for the extension. Transfer the primitive root condition along the field embedding.
- 379–393. Containment of inertia in the fixing subgroup yields ramification index one. This excludes the upper prime from the relative different.
- 394–416. If the trace ideal is proper, a prime containing it contains p by tracing one. Primes above this one are unramified, so it suffices to force a different divisor.
- 417–434. Multiply elements of the inverse upper prime by elements of the lower prime to reach the integers. Cancel the nonzero lower ideal in the trace bound to deduce integrality, forcing divisibility of the different.
- 435–471. The nonzero sum takes values in the subgroup of order p. Its image has order greater than one, hence p, giving exactly the desired fixed-field degree.
- 472–497. Obtain trace one and open kernel trivial on principals. Symmetrization turns the cyclic norm test into evaluation on the product of an idele with its conjugate.
- 498–521. Specify compatibility of the chosen CM types over the base. The restriction condition controls which embeddings occur above each chosen embedding.
- 522–545. Reindex the product above a place by the embeddings over the lower field to identify it with the corresponding embedded norm.
- 546–582. Pull the splitting character through the continuous full norm with archimedean product and finite algebra norm. Verify principals, phases on units and conjugation.
- 583–611. Compare multiplicities for a generator and its conjugate using finite-character duality. Conjugation invariance gives the inverse-integrality constraint in both directions.
- 612–629. At places avoiding the relative different, the tower formula leaves the lower different multiplicity multiplied by the ramification index.
- 630–651. At a fixed place the self-duality relation determines the logarithmic valuation of j from the different multiplicity and twice the valuation of α.
- 652–679. Preserve j while choosing β to compensate for the different. The resulting product s has identical logarithmic valuations on conjugate places.
- 680–705. The tower calculation ensures evenness at fixed places. A temporary order assigns any odd remainder across a two-element orbit. Uniformizer powers need only finite support.
- 706–732. Combine the lifted splitting character with the inherited conditions on j. The two assigned exponents sum to the negative valuation of s, giving self-duality. Retain the inert sign condition.
- 733–766. Package a local step with ν trivial at w and prescribed symmetrization. Require uniqueness above w and movement under conjugation, together with the condition involving A.
- 767–799. Above p the residue cardinality is divisible by p, so its predecessor is coprime to p. A tame p-torsion character kills units there. Record the Grunwald conditions.
- 800–832. Pull χ back through the conjugated w-component. Powers give open kernel. Match the data at w, its partner and places above p. Distinct partners make ν trivial at w while the sum recovers χ.
- 833–850. Fixed places have nonprime norm under the primitive root hypothesis. For an insertion whose conjugate is at w use tameness above p, and elsewhere use the support restriction.
- 851–882. Assume χ is nontrivial. Conjugation preserves the places over p, so the symmetrized character kills inertia there as well as at fixed places.
- 883–905. A nonzero local value witnesses nontrivial decomposition and a degree p step. The product of place count and local degree is p, with the latter greater than one. This gives uniqueness.
- 906–920. The upper place satisfies the condition under A and moves because its restriction does. Exclude fixed upper places from the relative different by the inertia calculation.
- 921–936. Assemble the transferred Weil data and local step. The final existence formulation retains the character witness needed to recover the prescribed local behavior.

