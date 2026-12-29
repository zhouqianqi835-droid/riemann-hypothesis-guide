## Lib/General/Algebra/LongExactSequences.lean | 1–569

- 1–33. Both Ext variables give comparison sequences. The two product formulas concern disjoint unions in the source and pointwise products in the coefficients.
- 34–66. Index exactness by triples Aⁿ,Bⁿ,Cⁿ and connect Cⁿ to Aⁿ⁺¹. Initial injectivity replaces exactness at a nonexistent negative degree.
- 67–98. A morphism respects δ as well. Rotation inserts the trivial group, with exactness at the new middle term in degree zero supplied by original injectivity.
- 99–134. Shift c by one, setting its initial component to zero. Compatibility there uses preservation of zero and thereafter the δ square.
- 135–166. Count injectivity before surjectivity by strict bounds on 2n and 2n+1. Taking r=2n+2 recovers both. Bijections on opposite sides transport these bounds.
- 167–204. Read off exactness from the Ext sequences. Precomposition reverses the terms and starts injectively by epimorphy, while postcomposition uses monomorphy.
- 205–232. Onto boundaries present the next terms as cokernels. For injectivity assemble componentwise lifts in B and detect equality in C. For surjectivity lift first through each target boundary.
- 233–258. If c and δ kill x, lift through g and use surjectivity of a and injectivity of b to force the lift into im f. Next-degree injectivity of a also permits lifting modulo im f′.
- 259–286. Add a lifted f correction without changing g. The shifted c inherits each property separately, including at degree zero by uniqueness in the trivial group.
- 287–319. Two rotations give the kernel chase for a and one gives surjectivity. The previous-degree requirements on c fit r−1. Running all bounds gives one five-lemma direction.
- 320–348. Recover bⁿ in degree n+1 after two rotations. Surjectivity of the previous g kills the incoming boundary, proving f injective, with initial degree handled separately.
- 349–375. Express pull as restriction bracketed by degree-zero classes. A map into the restricted short complex reverses term order on Ext. Naturality of the extension class handles δ.
- 376–407. In coefficients the complex map goes out of the restriction. If pullback along the inclusion is bijective, the quotient cohomology injects into its kernel and hence vanishes.
- 408–441. Vanishing in degrees n and n+1 gives the reverse implication. Acyclicity of the subobject including degree zero similarly makes the quotient map a cohomological equivalence.
- 442–470. Identify maps from the disjoint union by adjunction. Embed coefficients into an injective to make boundaries onto and apply the family chase to the injective and cokernel in degree n.
- 471–505. Construct the kernel functor by restricting each map to additive kernels. Objectwise surjectivity closes the short exact sequence.
- 506–540. Cover by free representables indexed by every object and element, evaluating identities to hit those elements. Positive Ext vanishes on each summand by projectivity and restrictions jointly detect zero.
- 541–569. Projections identify Hom into the product using the componentwise lift. Shift in the source using the cover and its kernel, so no assumption about products of injectives is needed.

## Lib/PadicComparison/HodgeTate/ExtCocycles.lean | 1–355

- 1–32. Yoneda composition is written first class first. Separate the sign from commuting extension classes from the exterior sign in contraction.
- 33–66. Descend the square through the cokernel of the target mono by exactness. The resulting morphism of sequences identifies the pushed and pulled Ext classes.
- 67–99. Pull both terminal classes from the diagonal mono. Push out the last row and descend the difference of the two middle maps, which cancels on the subobject.
- 100–132. Cancellation against row epis leaves −c on the quotient. Associativity yields anticommutation in Ext². The general degree-zero case follows from ordinary naturality.
- 133–164. Induct by appending a short extension to a class. Moving that extension past the row contributes one minus, multiplying the induction sign. Tensoring preserves the zero composite.
- 165–199. Right exactness supplies two objectwise conditions and flatness of the quotient preserves injectivity. Write units additively and specify a cocycle by its two-term composition law.
- 200–230. The triangular action on G×F is functorial since the law forces D(id)=0 and gives the cross term for composites. Objectwise exactness gives a degree-one class.
- 231–255. An objectwise lift σ need only have prescribed naturality defect. Pair it with the subobject map to get an actual morphism of extensions, then apply class naturality.
- 256–285. Lift α as (0,α) for intertwined cocycles. Restriction sends the extension to that for the restricted cocycle by exact functoriality.
- 286–320. Left induction checks degree-zero projection under semilinear change. Map to the exterior algebra of the product, contract the first projection and project to the second factor.
- 321–355. The leading generator contributes its scalar part minus its vector part wedged with the remaining contraction. Induction yields Leibniz with the grade involution on the transported first factor.

## Lib/PadicComparison/HodgeTate/GenericFibre.lean | 1–497

- 1–33. Distinguish the localization K of a product of cells from the first-order quotient B of localized Witt vectors. Only algebraic p-adic scalars are claimed to lift uniquely.
- 34–66. Localization killing x means some p power kills x. Cancel by regularity in the product. Bundle a characteristic-zero field with an embedding into the algebraic closure.
- 67–100. Recover the chosen ℂₚ structure on integral scalars from the localization formula, yielding a scalar tower. Localize Fontaine’s map at p.
- 101–131. Tilt naturality identifies θ on A_inf, hence kills μ. Descend θ through its kernel squared. Images of the powers of p still give the localization.
- 132–158. Surjectivity survives localization and quotient. Mapping the original principal kernel gives (ξ), and mapping its square into the quotient gives zero.
- 159–185. Combine formal étaleness of localization and separability. Check ℤₚ-linearity through A_inf, then lift by smoothness and compare lifts by unramifiedness.
- 186–220. Record the chosen lift and its uniqueness. Localizing a test map gives a ℂₚ-algebra map extending the original on integral elements.
- 221–252. The Witt map respects the squared ideals generated by ξ². Commutation with projection on representatives implies compatibility of the unique lifts.
- 253–279. Localization respects identity and composition and preserves the test property. Forget the algebra to obtain the additive generic coefficients.
- 280–313. Complete the θ isomorphism, undo completion on complete R and use the localization pushout. Verify naturality on pure tensors and evaluate a⊗(1⊗w) as aθ(w).
- 314–344. Restrict ℂₚ scalars for K and use the algebraic lift for B. The quotient functor laws reduce on representatives to localized map identities.
- 345–372. Elements become associates of integral elements, whose divisibility can be compared on idempotent pieces. Injectivity then gives descent under the partition hypothesis. Projection respects k via the lift.
- 373–403. Descend multiplication by μ additively since it kills the square-zero kernel. Lifting inputs proves projection kills the image and gives B-linearity via projection.
- 404–437. Test maps preserve μ. For ξ-regularity before flat localization, write a nonzero vector as an iterated Verschiebung. Its first nonzero coefficient survives multiplication by the corresponding power of p♭.
- 438–467. Write μ=ξτ with θ(τ) a unit after inversion. Cancel regular ξ in divisibility by ξ² to identify mulMu(a)=[ξy] exactly when θ(τ)a=θ(y).
- 468–497. Taking y=0 gives injectivity. Every kernel representative ξy comes from θ(τ)⁻¹θ(y), giving exactness together with projection vanishing. Compose the multiplicative Teichmüller lift into B.

## Lib/PadicComparison/Primitive/PeriodCoefficients.lean | 1–696

- 1–33. The comparison passes from almost coefficients to completed Witt tensors via W(𝔪). The primitive map extends locally constant functions on the generic spectrum into the tilt.
- 34–63. Perfect torsion-free values require regularity of p♭. The comparison hypothesis concerns all cohomological degrees. Products will be recognized by bijectivity of the pairing.
- 64–101. Interpret the pairing as a limiting cone to transport it through product-preserving functors. For tilts split sequences in R coordinatewise, reflecting p-power compatibility by joint injectivity.
- 102–139. The pair requires p-completeness and regularity in S, p dividing ξ there and τ invertible in K. For O_C and ℂₚ use θξ=0 and θτ nonzero.
- 140–170. Witt coordinates preserve the product. Carry it through scalar extension, module completion and further scalar extension, then across the natural isomorphism to Ψ.
- 171–198. The image of ξ acts as p♭ on O♭⊗S but is divisible by the vanishing p. For W(𝔪), cancellation of p in the residue Witt domain gives saturation.
- 199–223. Teichmüller lifts hit every element of 𝔪. Restrict the constant-coefficient kernel calculation from A_inf, using saturation to keep the p-divided representative in W(𝔪).
- 224–259. Multiplication S⊗W(𝔪)→S and insertion of τ compose to multiplication by τ in both orders by tensor balancing. Introduce the completed intermediate coefficient with a W(b) factor.
- 260–290. Rearrange tensors using the surjection A_inf→O♭. Taking both zeroth coordinates defines natural reduction, vanishing on p multiples since the target is an O♭-module.
- 291–325. For perfect b the reduction on W(b) has kernel p and the remaining reduction becomes bijective after tensoring with b. Evaluate completion at level one and identify its kernel by finite generation.
- 326–356. Establish p-regularity through the two tensor factors and completion. Derived completeness of cohomology promotes the reduction comparison using naturality at β. Prepare to remove W(𝔪).
- 357–389. Tensor the two τ maps with W(b). Completion respects scalar multiplication and extension to K makes both composites bijective. Opposite composites give injectivity and surjectivity separately.
- 390–426. Lift almost comparison to completion, extend to flat K using both cohomological base-change assumptions, and transport through the τ and module-to-algebra completion isomorphisms.
- 427–465. Encode vanishing after inverting 1−a for some a∈I by a submodule. For a sum take a+(1−a)b so invertibility forces both required units.
- 466–499. Injective localization gives dense image on spectra, hence uniqueness of locally constant extension. Comparability supplies existence. Restrict generic scalars through Ω→ℂₚ.
- 500–534. Use tilt kernels for the near-zero ideal. Invert restriction of locally constant functions, pass to R/p, evaluate by germs and form the constant sequence.
- 535–566. Frobenius fixes function values in 𝔽ₚ. Verify naturality after localization at every prime and transpose by base change to O♭. Plan to recover vanishing in K from the tilt.
- 567–598. For each n cut by an idempotent comparing r with pⁿ. Its constant sequence is near zero, so f(e) vanishes mod p and 1−f(e) is a unit. Separatedness then kills f(r).
- 599–630. Reduced target tilts make the near-zero ideal radical using the same witness for a power and its root. Frobenius surjectivity descends from the tilt. Consider the tensor kernel of the quotient.
- 631–660. Right exactness puts that kernel in the span of tensors with near-zero first factor, enough for a common witness. Form the theory assuming acyclicity on perfect algebras and p invertible in Ω.
- 661–696. Killing I is equivalent to unique factorization of the tilt through this perfect quotient. Apply acyclicity and tensor surjectivity, obtain descent via products and use 1−a outside each maximal ideal containing I.

## Lib/PadicComparison/Primitive/Periods.lean | 1–321

- 1–36. The map starts at K⊗W(L) for locally constant 𝔽ₚ functions L. Cohomological bijectivity requires finite integral cohomology, flat base change, the period hypotheses and almost comparison.
- 37–75. Give characteristic-p algebras their ℤₚ structure by reduction. If q and π have the same kernel and πj is reduction, lift πx along πj and use the kernel equality to hit qx.
- 76–107. Include L into O♭⊗L and apply Witt vectors, then include into the S tensor. Verify ℤₚ compatibility coordinatewise through A_inf and transpose to S-algebras.
- 108–139. Follow base change by completion. Reinsert the S tensor via inverse cancellation natural on pure tensors and specify the completed image of 1⊗w.
- 140–168. Compose with primitiveMap and θ. On a⊗x this uses Witt vectors of locConstToTilt without requiring flatness. O♭⊗L is perfect and torsion-free over O♭.
- 169–198. Take zeroth coordinates as reductions on both sides. Tensoring A_inf→O♭ with L makes it bijective because p kills L.
- 199–224. Cancel the intermediate base change to identify reduced targets over S. Compare the square factor by factor on pure tensors and transfer to any target reduction by kernel equality.
- 225–257. Separate the two non-isomorphism steps. A nonzero p-adic integer divides a power of p, giving torsion-freeness of S. Identify p-adic completeness via the maximal ideal.
- 258–285. Verify completeness and regularity of both coefficient systems. Finite generation supplies the rank bound for lifting the reduction comparison. Extend to K and independently lift almost comparison.
- 286–321. Compose both comparisons and transport through cancellation and θ. The existential form uses a single natural γ with the tensor formula before quantifying over cohomology inputs.

## Lib/PadicComparison/HodgeTate/Map.lean | 1–855

- 1–34. The pair algebra combines a thickening with a split square-zero extension. Restriction to pairs and λ_h have the same total Ext target. Recovering a generic class requires bijectivity in its own degree.
- 35–64. Hodge inputs take values in exterior algebras. The scalar component of a pair morphism supplies the contraction, while the vector component transports the remaining factors.
- 65–95. A test and a natural-number rank specify the standard free module over the localized ring. Sealing the generic algebra limits unfolding of ring structures.
- 96–130. The composite adds the transported scalar component to the next semilinear map on the vector component. Identity uses zero scalar. Forgetting this scalar component gives the Hodge test functor.
- 131–157. Realize the pair ring as a pullback subalgebra. Projection naturality transports the defining equality from the thickening component to the scalar part of the split extension.
- 158–183. Correct the thickening map by mulMu applied to the scalar component of the module image. Semilinearity produces both cross terms and the product of corrections vanishes by projection.
- 184–218. Additivity follows by distributing the module map and mulMu. Pair the corrected map with the split-extension map, checking the pullback condition because the correction projects to zero.
- 219–250. Naturality of mulMu and associativity give the composite law. Project to the split extension and then T. Pull back forms and generic coefficients, retaining the latter’s scalar action.
- 251–280. Prove the contraction chain rule alongside functoriality on the vector part by exterior induction. Start the power at scalar projection and prepend one degree-one class per step.
- 281–312. Wedge pairing comes from Hodge tests. Ordinary coefficient multiplication commutes with contraction by semilinearity over k, so it crosses the whole power as a single scalar.
- 313–344. Scaling the underlying module fixes degree zero. For the successor, compare cocycles under scaling with an additional scalar on the target using semilinearity on vectors.
- 345–370. Exterior transport preserves scaling while contraction lowers form degree by one. Generator induction extracts t, and ordinary linearity combines it with the preceding tʰ.
- 371–404. Pull a degree-q Hodge class to pairs via the split projection, then compose with contraction power. Move scalar actions through the latter to obtain k-linearity. Pair cohomology pulls back contravariantly.
- 405–430. Generic restriction includes the pulled class in the degree-n summand. Its scalar action is coefficient composition. Precomposition with a degree-zero class proves naturality.
- 431–456. Restricting the Hodge class commutes with pulling along α by the same comparison identity. Reassociate the unchanged final contraction to obtain naturality of λ_h.
- 457–490. Site scaling moves from the source to coefficients by naturality of Ext, giving weight h. Define cross by external product and scalar multiplication, linear in the first argument with flat first source.
- 491–519. Package D⊗Λ and Λ⊗D into a Boolean-indexed cocycle. Verify composition on pure tensors and identify the true projection with contracting the first class.
- 520–550. Tensor the objectwise section with identity. Its naturality defect realizes the true projection via the extension comparison. The second projection requires commuting across a degree-a class.
- 551–583. For the false projection use identity tensored with the section and the signed extension rule, contributing (−1)ᵃ. Before wedging, the false component also receives the first factor’s grade involution.
- 584–616. In the binomial identity the zeroth case uses multiplicativity of scalar projection. For the successor, expand Pascal’s rule, insert the two cocycle projections and recurse on each.
- 617–646. The second-factor term gains (−1)ᵃ from Ext and (−1)ʰ from grading. The first shifts a by one, yielding the common exponent (a+h)(l−h). Apply this to Hodge products.
- 647–678. Restriction preserves the cup pairing, giving the λ product formula. Define pair restriction bijectivity degreewise on p-adic tests with generic coefficients.
- 679–711. Direct-sum insertion preserves injectivity. Each contraction raises Ext degree by one, so surjectivity in q+h suffices to represent λ_h on the generic site.
- 712–740. Basis values uniquely determine the semilinear component above a fixed test map. Lift generic elements through the thickening with zero module part. Both kernel components have zero products.
- 741–772. Period coefficients supply partitions. Cut the underlying test and retain rank by sending basis vectors to pure basis vectors. Uniqueness of test factorization and prescribed basis images gives the pair factorization.
- 773–802. The union of étale chart loci is locally everything by field coverage. Zariski descent gives density on generic tests and on pairs by preimage. Reduce comparison to universal lifts.
- 803–829. Lift chart coordinates using chosen thickening lifts and free basis vectors. Differences of competing lifts project to zero, hence have unique mulMu parameters. Étale uniqueness reduces the comparison to these basis images.
- 830–855. Use injectivity of mulMu on the scalar components and assemble the universal point over the identity test map. Openness puts any point reducing into the chart back in it, and chart injectivity transports the unique factorization.

## Lib/PadicComparison/HodgeTate/GaloisWeight.lean | 1–272

- 1–35. The twist changes structure maps while keeping both rings. The stated weight uses χ(g⁻¹), conditional on a scalar representative and the restricted class coming from Hodge cohomology over E.
- 36–72. Check the twisted generic structure by localization on O_C. Reduction and uniqueness identify the new algebraic lift with the old lift precomposed by g.
- 73–106. Lift t to B and rewrite μ using g⁻¹μ modulo μ². The square dies in the twisted thickening. Moving the lifted scalar through mulMu gives ι_c(t)=ι_tw(χ(g⁻¹)t).
- 107–138. The coefficient identifications run in opposite directions on generic scalars and forms. The pair twist keeps rank and semilinear data. State invariance of the contraction power after both identifications.
- 139–174. For h=0 use scalar projection. For the successor commute the form identification through the cocycle by naturality and apply induction. The weight statement compares restricted images.
- 175–208. Fixing E makes the identity of generic rings E-linear. Scale the module by the representative t and combine the square-zero map with the identity of B using lift compatibility over E.
- 209–236. Semilinearity sends module scaling to χ(g⁻¹) on the scalar component. This compensates the change in mulMu and proves naturality of the pair map. Isolate the restricted class and twisted contraction.
- 237–272. Pulling the E-class along the resulting square replaces twisting by scaling forms. Reassociate the Yoneda products, remove the twist on contraction and extract tʰ. No cancellation of restriction is used here.

## Lib/PadicComparison/HodgeTate/PeriodMap.lean | 1–375

- 1–30. Weight h means the action on the vector is χ to exponent −h. The comparison concerns geometric cohomology on tests, with twist by precomposition of structure maps.
- 31–62. The scope explicitly leaves identification with ordinary étale cohomology and bijectivity of the Hodge–Tate map open. Period coefficients use the completed S tensor followed by extension to K.
- 63–93. Compatibility of e and j and the fixed R-action let the ring identity map into the twist as an R-algebra, hence on points. Localization reconciles tensor scalars.
- 94–126. Equivariance tests β only on period tensors with Frobenius-fixed Witt coordinates. The period map must be natural for every scheme, bijective for proper charted schemes.
- 127–161. Images of locally constant Witt coordinates satisfy wᵢᵖ=wᵢ. Apply the tensor formula on both twists to identify acting on a by σ with postcomposing comparison by β.
- 162–192. Cancel rational scalar extension, move K into coefficients and pull by γ along the map from integral points to generic geometric points. This defines J for each scheme.
- 193–223. On pure tensors J is one pull using w↦γ(a⊗w). Tensor induction gives naturality. For equivariance the coefficient square follows from Frobenius fixation.
- 224–253. On points the remaining square uses Spec composition and equivariance of e. For proper charted Y, p♭ annihilation enables almost acyclicity. Finite comparison and flat base change give bijectivity.
- 254–289. The vector lies in degree q+h for smooth proper charted Y. For proper W a single ε-semilinear Θ must work for every map to Y. The section ε of the embedding is assumed.
- 290–318. Use the place to make R integral, specialize periods to O_C and ℂₚ, and check scalar compatibility. Properness identifies generic and integral point cohomology by B.
- 319–349. The section makes J semilinear. Smooth charts supply restriction bijectivity, giving ξ and then v above Bξ. Define Θ via J on W, inverse B and restriction. Check equivariance on period tensors.
- 350–375. Cancel pair restriction for Y and commute B with twists by functoriality of Spec. Semilinearity converts χ(g⁻¹)ʰ to χ(g)⁻ʰ. Naturality of J, λ, B and restriction gives the pullback identity.

## Lib/PadicComparison/ToricTower.lean | 1–837

- 1–30. A line is defined by an all-degree cohomological comparison over the monoid category. Root systems of units will give lines by a periodic sequence model in which twisting is shift.
- 31–64. The acyclicity input concerns perfect rings. The argument treats one discrete generator at a time, using a Wang sequence with the shift difference on coefficients.
- 65–101. Define the projection and inclusion for C×Bℕ. The representable ℕ carries translation. Restricting Y to C gives its monoid of endomorphisms indexed by ℕ.
- 102–132. The point (y,0) is universal over y since the second coordinate fixes the shift, and coefficients see identity. Define the recursive retraction by subtracting the generator at the preceding index.
- 133–163. Naturality of evaluation (x,k)↦γᵏx follows from a commuting square in the product category. The proposed relation is (γx,k)−(x,k+1).
- 164–194. Split objectwise with section at index zero. Check the two inverses on generators and the middle identity by induction using the retraction at (γx,k). Objectwise exactness suffices.
- 195–229. Name the difference and power maps and assemble the short exact Wang complex. KoszulExact requires injectivity, containment of fixed points in the image and surjectivity of g−1.
- 230–260. Assume a restricted representable models Y on C, with compatible projection and shift. Compare the induced free terms with the representable by first dropping the translation coordinate.
- 261–288. Acyclicity gives sections parametrized by F′(E) and vanishing above zero. Evaluate on generators to identify precomposition by the difference with F′(g)−1 and pullback via q with F′(i).
- 289–315. Recover each section from a fixed element using image containment and cancel the epi. Surjectivity of the difference in degree zero and higher vanishing embed positive cohomology into zero.
- 316–345. Restrict ε powers to nonnegative rationals and pass to the untilt. A compatible system is a multiplicative character of this additive monoid.
- 346–380. Push characters along the ring map and iterate the twist. Composition adds iteration counts. Since ε♯=1, evaluation at one is natural and can be pulled back to a prescribed point.
- 381–410. The unit hypothesis enters the line property for every object. Representing such root systems requires a universal property of periodic sequences with domain targets.
- 411–442. Require n! to be a period eventually, giving simultaneous closure under ring operations and shift. Any positive period divides all sufficiently large factorials.
- 443–469. Partial sums of a sequence of period n! have period p·n! since each period adds the same increment and p kills it. Construct linear evaluation and summation.
- 470–497. Telescoping splits constants followed by shift minus identity. Tensoring with arbitrary M preserves this splitting. For maps to domains seek simultaneous evaluation on a finite family.
- 498–523. If every index fails, multiply one failed difference per residue modulo a common factorial period. The product vanishes pointwise, contradicting nonvanishing in the domain. Set up extension prescribed by root values.
- 524–553. At 1/n! compare roots using a primitive n!-th root. Nonzero base permits cancellation and fixes the exponent modulo n!. Every rational is eventually a multiple of 1/m!, stabilizing evaluations.
- 554–583. Eventual evaluations respect sums and products and give the required extension. Simultaneous evaluation of y and one chosen root forces uniqueness. Termwise Frobenius equivalence preserves periodicity in both directions.
- 584–617. A nonzero O_C element divides a p power, hence survives in any cell. Recover a base map from restriction to constants using fullness of tilt, and detect equality by faithfulness.
- 618–649. For two periodic sequences choose a common evaluation index separately in each target cell. Untilting there transports termwise multiplicative relations along the recovered base map.
- 650–680. Injectivity of O_C in each cell preserves primitive orders. Apply the domain extension result cellwise to the unit roots, then combine the resulting maps by the product equivalence for tilts.
- 681–710. Agreement on constants supplies O♭-linearity and the correct base map. Cell projections prove the prescribed untilts and detect uniqueness. Next require an initial root system and periodic representatives.
- 711–737. Absolute integral closure supplies compatible unit roots and a section of untilt as sets. Use this same section on the twisted values, whose denominator gives a positive period.
- 738–765. State flat base change on the restricted root functor and the line property on the monoid category assuming perfect acyclicity. Choose the periodic representatives and perfect representing ring.
- 766–797. Termwise identities after untilting give a character and the correct value at one without requiring the chosen representatives to multiply in the tilt. A shift multiplies roots by the prescribed twist.
- 798–837. Unique extension gives a bijection on each test. Naturality follows on roots by untilt compatibility and on bases by constants. Representability gives flat base change and the shift calculation supplies the Wang criterion.

## Lib/PadicComparison/Crystalline/DividedPowerEnvelope.lean | 1–584

- 1–40. Adjoin the factorial quotients in the rational tensor before completing. The one-variable exactness result needs a basis, prescribed scaling with divisibility constraints and a base change making q invertible.
- 41–69. The p-th power descends from the divided power quotient to S/p because p divides p! and hence xᵖ for any element of the ideal. Factor n! into its p-part and coprime part.
- 70–100. The Jacobson radical makes the coprime factor a unit, so the factorial valuation bound gives divided powers of p. Radicality also shows reduction by the divided power ideal reflects units.
- 101–132. Perfections compare S and S/p. For the further quotient compose Frobenius back with the inverse power on the perfect source monoid. Both composites cancel. Handle a zero Witt target separately.
- 133–157. Undo Frobenius by taking a root in the tilt and apply θ after Witt functoriality. Reduction gives the prescribed zeroth coordinate. Multiplicative lift uniqueness on Teichmüller representatives determines the ring map by separation.
- 158–185. Extend linearly along a map bijective modulo all p powers. Verify multiplication on image pairs and extend successively in both variables by uniqueness. The unit already lies in the image.
- 186–220. Positive n divides n! and hence pⁿ, so cancellation in crystalline tests follows from p-regularity. The pre-envelope has no p-torsion inside the rational tensor, and completion preserves regularity.
- 221–252. Divisibility in the target places each rational generator in its integral image. Invert that embedding on its range by torsion-freeness and extend uniquely to completion, retaining the original map on T.
- 253–278. Clear an integer denominator for each pre-envelope element and cancel it in the target to force agreement before completion. The adjoined generators explicitly witness factorial divisibility after completion.
- 279–313. For z=t−v, send the given basis uₐvⁿ to uₐzⁿ. Polynomial evaluation of (t−X)ⁿ on both variables proves this B-linear substitution involutive.
- 314–339. The divided powers multiply with binomial coefficients. Extract each translated basis coordinate in the rational tensor and multiply by the corresponding factorial. Injectivity for B proves independence.
- 340–365. Reduce spanning to translated basis elements times products of divided powers. Absorb each additional generator by increasing the index and multiplying the integral coefficient by the binomial factor.
- 366–402. Construct the divided-power polynomial for x+pX. Cancel (n+1)! to identify its value and derivative at zero and its value at p²z. The quadratic remainder is divisible by p⁴z².
- 403–441. Derived completeness gives injectivity of 1−pW on iterates and surjectivity by approximation. Write a fixed element as Vx=mκ′x−SGx. Injectivity of (γ−1)S kills Gx, while surjectivity gives all differences.
- 442–474. After base change the scalar q becomes a unit. Multiplication by v and 1−pW are already bijective, and tensoring preserves their bijections.
- 475–501. Transport both operator equations, the retraction and fixed inclusion to K and apply the preceding criterion. State the basis hypotheses with p³ dividing q and pη dividing q for each nonzero index.
- 502–528. Factor q and apply the Taylor estimate to the displacement −qv of t−v. Extend arbitrary basis prescriptions and the constant coefficient functional along the completion comparison.
- 529–559. Shift yₙ to −yₙ₊₁ on the zero index, using pcₐv on other indices for q=pηₐcₐ. The constant coefficient splits the inclusion. Four basis cases verify (γ−1)S=qv(1−pW).
- 560–584. Multiply by n! to use vyₙ=tyₙ−(n+1)yₙ₊₁. The degree-zero t contribution comes from the projection to constants. The second identity then gives exactness after base change.
