## Lib/ClassField/Places/GaloisDefs.lean | 1–256

- 1–40. Lib.Base supplies the valuation and Galois vocabulary. A place is a valuation subring with maximal ideal detected by value below one. Introduce Ω as an algebraic closure of ℚ.
- 41–77. Define complex conjugation via one embedding and write units additively with discrete topology. IsProGalois requires Galois action, compact totally disconnected topological group and open point stabilizers.
- 78–109. The decomposition group stabilizes A. Pull valuation back to K. Local hypotheses add algebraically closed Ω in characteristic zero, full stabilization and a DVR below with finite residue, without completeness. Package the action on units.
- 110–139. Arithmetic Frobenius imposes stability and q-power residue action on all integral elements. Place over v compares the maximal ideal on integers to v. Stability is equivalent to preserving membership both ways.
- 140–180. Translation is comap by the inverse. Equivalent valuations on pullbacks preserve strict smallness, so equivariant ring maps pull back decomposition membership and Frobenius.
- 181–213. Conjugate using g⁻¹x in the old ring. With σ Frobenius of exponent q, split the product error into a translated error and a nonunit at x^q′. Cancellation gives the equivalence for στ at qq′ and τ at q′.
- 214–256. Induct on powers and use the product equivalence to form the inertia subgroup at exponent one. Equal-exponent lifts differ by inertia. Compose the imported cyclotomic character with the action and then the coefficient map.

## Lib/ClassField/GaloisCohomology/ContinuousCocycles.lean | 1–725

- 1–39. GaloisDefs supplies discrete units, places and inertia. Outline the explicit cochain implementation, local choices and counting results.
- 40–77. Use inhomogeneous cochains with discrete coefficients. Constant scalar multiplication is continuous. Check the twisted derivation equation and continuity under linear operations for Z¹. Define the degree-zero differential.
- 78–109. Construct Z² and B² by linear combinations, using continuous cochains as witnesses for boundaries. H² quotients Z² by the pullback of B² along inclusion.
- 110–146. Compatible pairs pull back group arguments and push coefficients forward. The same operation on the witnessing cochain descends to H². Define representations by composition and by scalar characters.
- 147–184. The stated cup interpretation is motivational only. Equip the rational circle with discrete topology. Choose representatives in [0,1) and take the floor of their sum for the carry.
- 185–222. Addition takes the fractional part. Cast the carry to ℚ as the defect in additivity, then telescope to get the 2-cocycle identity. Continuous QZ characters are trivial-action Z¹.
- 223–262. Multiply the carry by an invariant for a continuous 2-cocycle. Additivity in the character holds in H² via the coboundary of the negative mixed carry times the invariant, comparing integer coefficients over ℚ.
- 263–304. Define a uniformiser by its valuation threshold on K, subgroup fixed fields under IsProGalois, and the modular character assuming enough roots and N nonzero.
- 305–345. Write the character multiplicatively. Its kernel is a closed zero fibre containing commutators, allowing descent through their closure. Base units land in invariants under the commuting action.
- 346–382. Nat.card of residue is zero when infinite. Choose rational order by matching powers to uniformisers. Invoking the normalization requires existence.
- 383–411. The class-of-invariant specification demands injection and a formula on unramified characters at residue Frobenius for integral orders. Choice satisfies it given a witness.
- 412–448. Artin evaluation after classOfInvariant equals the negative cyclic class. Choose a homomorphism on completion units by this condition on base units using the decomposition fixed field, with conditional specification.
- 449–488. Choose the prolongation over v by epsilon, again requiring existence to recover its property. Introduce bundled discrete modules and outline the finite coset construction.
- 489–524. Bundle a discrete R-module, representation and joint continuity. Supply coercion, instances and continuous subgroup inclusion. Hom means intertwiner.
- 525–561. Restrict coboundaries to Z¹ using continuity. Define H⁰, H², restriction and induced H² maps through compatible pairs. Short exactness includes endpoint injection and surjection.
- 562–598. Restriction leaves underlying exactness untouched. Stable submodules give exact sequences with discrete quotient. An open quotient map on the product transfers continuity to its action.
- 599–629. For finite discrete cosets translate the argument by g⁻¹ and act on values by g. Constants and summation intertwine since translation permutes the cosets.
- 630–667. Postcompose cocycles with intertwiners. In an exact pair with injective first map, identify the preimage of W with the restricted kernel and use relative index for its image. Nat.card allows infinite types.
- 668–694. Using all of N and surjectivity gives the product for short exact sequences. Injective equivariant postcomposition reflects Z¹ since it preserves fibres and detects the equation.
- 695–725. Lift kernel cocycles valuewise through ι and apply reflection. Exactness and injectivity on cocycles now give the subgroup count using the actual image in Z¹(P), with no surjectivity claim there.

## Lib/ClassField/Places/ProfiniteGalois.lean | 1–272

- 1–44. ContinuousCocycles supplies fixed fields and base units. Transfer algebraicity up from ℚ to identify the fixed Ω as a closure over a characteristic-zero subfield. Choose number field embeddings.
- 45–85. Use the Krull group and closed subgroups as IsProGalois instances. Open subgroups are closed, closed subgroups compact, and orbit maps locally constant via discrete stabilizer quotients.
- 86–120. Predicates on orbits give closed sets. Embed Γ in functions on discrete Ω by compactness and faithfulness to detect continuity through equivariant injections. The closed automorphism image has fixed field K, hence is full by infinite Galois theory.
- 121–160. Descend invariant units by nonzeroness. Normality and surjectivity identify embeddings agreeing on K up to Γ. Apply this to g acting on the target, using faithfulness for multiplicativity and equivariance for continuity.
- 161–193. Over a common top field, matching actions give an injective continuous map with compact image. Every element fixing L arises by the comparison of embeddings, so the image is precisely its fixing subgroup.
- 194–227. In a tower pull back the fixing subgroup index along the surjection to Gal to obtain [L:K], allowing zero in infinite degree. Finite extension gives a closed finite-index image, thus open.
- 228–272. Transfer fixed field recovery via the same surjection. Apply restriction to subgroup inclusion to recover closed subgroups and degree-index equality. Open subgroups yield finite extensions and preserve the number field instance.

## Lib/ClassField/Places/DecompositionCyclotomic.lean | 1–394

- 1–40. Import ProfiniteGalois and general topology. Aim to detect cyclotomic values via roots of unity at primes where their order is a unit.
- 41–80. Express stability as an intersection of closed orbit conditions. Minimize valuation on a finite orbit and use equivalence after translation to prove one comparison, then invert for equality.
- 81–115. Inertia adds closed pointwise residue conditions. For arbitrary field actions set up the root separation estimate with threshold A(N).
- 116–151. For x≠y expand exponent N+1 with integral remainder after writing x−y=aN. Cancellation makes N divisible by x−y, contradicting strict smallness. Specialize to A(N)=1 and import modular root action.
- 152–185. For algebraically closed characteristic zero and N nonzero, primitivity detects exponents reduced modulo N. The all-roots characterization restricts to divisors and gives kernel inclusion.
- 186–216. Restate the criterion on additive unit torsion. Frobenius and q-power images are integral congruent N-th roots, hence equal under the unit assumption.
- 217–249. Kernel membership then means q≡1 mod N and includes inertia. Any additive map from ℤ/N to units intertwines cyclotomic scaling because its image is N-torsion. Introduce prime-power reduction.
- 250–287. Reduction kernels detect divisibility of χℓ−q. Additive maps with image killed by ℓʳ see only the residue of a cyclotomic scalar. All reductions together give the ℓ-adic Frobenius value for A(ℓ)=1.
- 288–319. Specialize to inertia. Intertwining embeddings detect equality on roots by injectivity and therefore preserve both modular and ℓ-adic characters.
- 320–359. Transfer continuity from the automorphism group. The modular kernel contains an open primitive-root stabilizer. Lift powers of a chosen primitive root to an injection of ℤ/N onto unit torsion.
- 360–394. Over ℚ the kernel fixes exactly the field generated by the roots by Galois correspondence. Its index is the cyclotomic degree φ(N), giving modular surjectivity.

## Lib/ClassField/Places/ValuationSubrings.lean | 1–630

- 1–43. Import basic adeles, profinite Galois theory, adic completion and topology. Plan to compare places with prime ideals, extend embeddings and count prolongations.
- 44–80. Integral closedness puts every integer into A. Contract its maximal ideal to obtain the centre, detected by value below one.
- 81–112. Pullbacks extend along towers. Under equivalence with a discrete valuation attaining exp(−1), compare the proposed uniformiser and a witness at that value to identify the exact threshold. The centre is prime.
- 113–149. Maximality lets inclusion in the centre suffice. Contract through intermediate rings and show the pullback contains the localization at v by inverting denominators outside v.
- 150–183. Nonzero v prevents the pullback being the whole field, giving equality by maximality of the proper valuation ring. Recover equivalence, prime uniqueness, integer tests, small norm q and uniformiser criterion.
- 184–218. Translation over K preserves the place. Factor the local ring map into the closure through a dominating valuation ring to witness placeOver. The norm of (p) over ℚ proves primality and gives q=p.
- 219–254. Divisibility of prime ideals forces valuation one at other places. At (p) the singleton formula gives exp(−1), and smallness of p puts the ideal in the centre.
- 255–281. Lift algebraicity and the Galois action to rings of integers by fraction fields. A zero centre forces trivial valuation on nonzero integers and then algebraic elements, so a nontrivial place lies over a finite prime.
- 282–320. Bind the cofinite filter to unions of inertia groups. A cluster point moving an integer would locally impose the same difference on inertia elements. Only finitely many primes divide its nonzero contracted ideal. Compactness gives convergence to one.
- 321–349. Use the nonzero norm of v as witness of nontrivial valuation above L, and uniqueness below. For transitivity give top integers discrete topology and use open stabilizers to act continuously on centres.
- 350–380. Profinite conjugacy sends one centre to the other. For each x restrict to the number field fixed by its open stabilizer, where the translated valuations induce the same prime and agree on membership. Introduce p-adic embeddings.
- 381–425. Integral elements have norm ≤1. The norm valuation centre contains nonzero p, yielding a finite place with equivalent valuation and membership detected by strict norm inequality.
- 426–459. Define the induced prime via a chosen complex isomorphism. The compositum ℚₚ(σE) has degree bounded by [E:ℚ]. Plan a completion extension even for incomplete target F.
- 460–490. Restrict to that complete finite subfield. Equivalent absolute values differ by a positive real power, giving uniform continuity for the norm induced by the completion and a dense source.
- 491–528. Extend as a ring map, pass the power identity through density and compare order by strict monotonicity. Select an extension and extract continuity, restriction, image and valuation properties.
- 529–567. Evaluate finite adeles at the induced prime before extending. Equivalent valuations test equal norms and control integral adeles. In a CM field the integer membership test commutes with conjugation.
- 568–597. Density of the diagonal number field transfers conjugation compatibility to adeles. Define the conjugated weight embedding. Introduce the Galois efg formula.
- 598–630. Identify places over the contraction with prime ideals over it via divisibility of the extended ideal. Substitute Mathlib’s Galois count, common ramification index and inertia degree, and automorphism cardinality.

## Lib/General/Groups/ProfiniteCharacters.lean | 1–413

- 1–38. ContinuousCocycles and topology provide discrete characters and abelian lifts. Outline divisible extension, finite dual cardinality, separation and evaluation on the topological abelianization.
- 39–75. Open kernel implies continuity by checking near identity. Rational circle elements are torsion, 1/n has order n for n positive, and the quotient kills precisely integers.
- 76–114. Embed the rational circle in complex units by exponentiation and check the kernel via periods. Divisibility gives Baer extension after quotienting by a killed kernel. Import separation of abelian groups by characters.
- 115–156. Lift multiples of 1/n to embed ℤ/n by exact order. Every n-torsion value lifts, so maps from groups killed by n lift additively by injectivity.
- 157–189. For finite A take n its exponent. Convert the character count to multiplicative maps with cyclic target containing enough roots, and invoke finite dual cardinality. Positivity proves finiteness.
- 190–227. Postcompose trivial-action cocycles by the residue embedding. Discreteness gives open character kernels and quotient lifting preserves continuity.
- 228–255. For a nonarchimedean group choose an open subgroup V whose σ-translate avoids a closed kernel. Separate fσ modulo fV by an abstract character. Pullback kills V, ensuring continuity.
- 256–296. Compactness makes each character killed by its kernel index. A finite list generates finite T. Evaluation image E separates T, so T injects into E’s dual. Comparing finite sizes gives all of T’s dual.
- 297–326. Compactness and the finite intersection property realize any additive functional simultaneously. A clopen basis supplies open subgroups. Start separation modulo a closed subgroup of the abelianization.
- 327–367. Compose quotient projections and separate outside the closed kernel. Apply this at the trivial subgroup for point separation, making chosen evaluation representatives multiplicative after abelianization.
- 368–413. Characters embed the compact abelianization into a discrete-factor product, reducing continuity to open composite kernels. Extend multiplicative maps into divisible abelian groups through G/H when the preimage of H is killed.

## Lib/ClassField/Places/LocalFields.lean | 1–695

- 1–48. Import cyclotomic, place and character results for local fields with stable valuation ring, DVR below and finite residue. Completeness is unnecessary. Outline Frobenius density, normalization, ramification and unramified characters.
- 49–93. Stability induces an action on the valuation ring. Lift arbitrary residues and translate their equality to strict smallness of differences, identifying Frobenius with q-power residue action.
- 94–132. State the three-part Frobenius theorem. Open stabilizers give a continuous action on the discrete top ring B. Its invariants are the base ring, giving integrality by profiniteness.
- 133–172. Lift arithmetic Frobenius through residue stabilizer surjectivity. For the closed subgroup generated by φ, residues of fixed elements solve X^q−X=0, so lie in the finite base residue field and are fixed by Γ.
- 173–211. Apply residue surjectivity again to match any g by s from the closed cyclic subgroup. Then s⁻¹g is inertia. Compactness replaces integer powers by nonnegative powers in closure. Extract existence, density and integrality separately.
- 212–252. In the ring below, divisibility reverses valuation comparison. Thus the uniformiser threshold agrees with irreducibility in the DVR, including the vacuous comparisons outside the ring.
- 253–297. Multiply the finite orbit of x to descend its valuation raised to the stabilizer index, using decomposition invariance. Equal valuations give the same principal ideal, so quotient by value πᵃ has qᵃ elements.
- 298–338. Factor nonzero base elements as units times integer powers of π. For each top unit x choose exponent b for the descended product, with positive orbit size m from open stabilizers.
- 339–366. Cross-multiply using injective integer powers of the strictly small positive valuation of π. This proves additivity of b/m and the required power test, independent of uniformiser since their values agree.
- 367–396. Apply the epsilon specification to ordRat. Uniformisers have order one and exist from DVR irreducibles. Order zero is equivalent to multiplicative valuation one.
- 397–442. The additive index of the maximal ideal puts q in it. Package ef=index, residue growth and order scaling together with the unramified implication and quotient counts in IsLocalExtension.
- 443–488. Transfer the power test at the denominator of ordRat to scale by e. If inertia and σᶠ lie in an open subgroup with f positive, density and reducing powers modulo f cover all cosets, bounding index by f.
- 489–525. Begin finite extension proof with degree equal to index. Integrality descends to the larger valuation ring P. Noetherianity and a nonzero maximal ideal give a DVR with finite residue extension.
- 526–565. Base change a free basis to count P/x. Compare counts at π using its nonnegative exponent e upstairs and residue degree f, giving ef=index. If inertia is included, compare σᶠ with upstairs Frobenius to get index ≤ f and e=1.
- 566–599. Specialize to fixed fields of open subgroups. For a unit fixed by inertia take the finite extension fixed by its open stabilizer and unpack ramification data.
- 600–644. The stabilizer contains inertia, so orders agree and the unit has integral order by the upstairs power description. Project the closed disagreement set along compact Y to find uniform equality near identity on an open normal subgroup.
- 645–669. For prescribed r of order m choose N=qᵐ−1, positive and a valuation unit since q is small. The order n of modular Frobenius gives qⁿ≡1 modulo N, so m divides n.
- 670–695. Extend the prescribed cyclic value by divisibility of QZ. Composing with the modular character is continuous and kills inertia. Induction gives agreement on Frobenius powers times inertia and density proves uniqueness.

## Lib/ClassField/Places/DecompositionCompletion.lean | 1–844

- 1–47. LocalFields and AxTheorem supply local extension theory and p-adic isometries. Outline the decomposition action through an open subgroup of Gₚ, compatible completion embeddings and tower formulas.
- 48–85. The integers pulled back from the p-adic algebraic closure make p small. Identify their trace on ℚₚ with ℤₚ and compute residue size by the equivalence with ℤ/p.
- 86–127. Isometries preserve the valuation ring, giving the local instance. Rational density puts ℚₚ in every subfield closure. In ℂₚ the closure of embedded Ω is complete and algebraically closed by density, hence contains the algebraic closure of ℚₚ.
- 128–157. Define the open embedding property with image fixing e(K). Transfer local Galois structure from the open image over its fixed field along the homeomorphic group identification.
- 158–194. Inducing a place requires the pullback, equivariance and the open image condition. A decomposition element preserves distance from each base point, so fixes x when its image lies in the base image closure.
- 195–228. Restrict the open subgroup fixing ℚₚ(ιK) along ι. Equivariance puts its image in the decomposition group, and density in the p-adic algebraic closure gives injectivity.
- 229–261. The restriction image is compact and closed. Its fixed elements map into ℚₚ(ιK) inside the base closure and are thus fixed by decomposition. Galois correspondence gives surjectivity. Invert the resulting continuous bijection using compactness.
- 262–295. Verify the inverse image description by the generating property of adjoining ιK. Bundle a number field equipped with an embedding into Ω.
- 296–324. IsPadicAt requires a continuous completion embedding with the correct integers and a compatible embedding of Ω inducing A. IsCompletionEmb adds the equivariant local decomposition action.
- 325–359. Restriction gives the induced prime. When A(p)<1, conjugate an arbitrary embedding via transitivity above the rational prime. Begin upgrading compatible embeddings to the local action.
- 360–387. The completion image is a closed finite-dimensional line and contains ℚₚ, so the top extension is Galois over it. Decomposition fixes the completion by continuity from the dense base.
- 388–421. Any automorphism fixing the completion fixes K and belongs to the open image, hence invariants descend. Transfer local data and read off residue cardinality and the uniformiser criterion.
- 422–454. Choose the rational prime below v and an embedding inducing A. Uniqueness identifies the restricted prime. Extend to the completion and compare valuations against one to verify the integer ring condition.
- 455–494. The zero fibre of a twisted cocycle with monoid action is closed under division. Vanishing on the specified commutator equates the values at gγ and γg, giving Sah’s scalar identity.
- 495–529. Expand conjugation twice under the hypothesis that a(g) fixes x(γ⁻¹), cancelling the residual term via the cocycle equations. State local structure, residue and uniformiser results for the decomposition field F.
- 530–565. Map F into the completion via the fixed points of the equivariant action. Pull back the completed valuation ring. Integers of K already surject on residues, giving a residue equivalence by identifying the kernel.
- 566–596. A base uniformiser ensures nontrivial discrete valuation. Obtain local structure and residue size v.q, and transfer uniformisers using the shared valuation exp(−1).
- 597–633. Choose a nonzero uniformiser from K that works in F too. Equality of ordRat choices follows by equivalence of the predicates since all F uniformisers have this same valuation.
- 634–671. Use local Frobenius and the zero-order criterion in F. For nonnegativity clear the denominator of the order and compare the corresponding uniformiser power to one, giving membership in A.
- 672–697. On a base unit the negative log of its multiplicative v-value supplies the exponent of a uniformiser of equal valuation. Apply the order test in F and transfer back.
- 698–730. Compare both orders to each rational by testing integrality after a power and a uniformiser adjustment. Translation preserves this test. Inertia-fixed units have integral order by the local theorem.
- 731–761. In a tower with open U contract w to v. Apply finite local extension theory to the intersection with decomposition, viewed as an open subgroup therein.
- 762–795. Identify the two fixed fields as sets. Compare residue growth with the norm formula to identify f and evaluate both orders at a base uniformiser to identify e. Inclusion of inertia gives e=1 and full decomposition gives both factors one.
- 796–815. Extract unramifiedness and the relative index formula for the ideal-theoretic ramification index and inertia degree.
- 816–844. An open subgroup containing inertia and Frobenius contains their power products. Closedness and density in the decomposition group imply containment of the entire group.

## Lib/ClassField/GaloisCohomology/ShapiroCorestriction.lean | 1–405

- 1–39. ProfiniteCharacters supports restriction, partial Shapiro statements, the projection formula and a Sylow reduction. H² uses explicit carry classes.
- 40–70. Work with open U in a compact group. Express the corestriction calculation through coset sums when a suitable class exists. Pull characters back along a continuous homomorphism.
- 71–115. A finite cyclic quotient embeds into QZ, realizing its open normal kernel. Evaluation at the identity coset intertwines U actions, defining Shapiro maps on Z¹ and H². Norm sums translates.
- 116–147. Normalize representatives by the inverse representative of U. This gives s(x)⁻¹gs(g⁻¹x) in U. An invariant function is determined by its U-fixed value at the identity coset.
- 148–179. Reconstruct a coboundary from m by gU ↦ gm−F(g)(gU), independent of the representative by the restricted equation. Begin the analogous H² injection using a section and a cochain c on U.
- 180–207. Correct the translated cochain c(t(x,g)) by two F evaluations. Combine three cocycle identities using the multiplication rule for t and the section relation. Cancellation gives a continuous boundary witness. Summed constants equal index multiples.
- 208–239. By Shapiro injectivity a class matching restriction is the constant-function pushforward, so summing multiplies by index. A U-invariant w gives an invariant function gU ↦ gw.
- 240–269. Its symbol evaluates to the restricted symbol and sums to the symbol with norm, proving projection. Choosing zero for the matching class shows the restriction kernel is killed by index.
- 270–313. On restriction move k from kr to χ when r is fixed. Vanishing of kχ then kills the symbol. HoldsCorestrictions requires all coboundaries and a Shapiro lift with sum in Y for each specified cocycle.
- 314–348. Swap the two presentations of an intersection by a continuous homomorphism to transport zero restrictions. Assume prime-index normal lifting modulo S from above W, and test prime divisors of the order modulo S.
- 349–376. In Γ/W choose a maximal ℓ-subgroup where a correction by S dies on the preimage, starting with the trivial subgroup. Index annihilation forces ℓ to divide its index, allowing a larger ℓ-subgroup by Sylow.
- 377–405. The step has index ℓ and is normal by the least-prime-factor criterion. Pull back, swap restrictions, and apply the assumed lifting step. Maximality contradicts proper enlargement, forcing membership in S.

## Lib/ClassField/GaloisCohomology/KummerCyclicClasses.lean | 1–746

- 1–36. ClassSums, ShapiroCorestriction and LocalFields support cup products, semilinear descent, Hilbert 90, Kummer characters, and describing relative H² and norm kernels by symbols.
- 37–68. Recall cochain and carry conventions. Proofs operate with continuous functions explicitly, with multiplication of field units written as addition.
- 69–101. Reduce equality, action and base maps to underlying field elements. In an algebraically closed field an n-th root of a unit for n nonzero is a unit.
- 102–138. Open stabilizers give continuous discrete action on units. Finiteness of additive maps from a finite source transfers from multiplicative characters. Root extraction gives divisibility.
- 139–164. Define the right annihilator by restricting and flipping. With target isomorphic to QZ, right kernel index divides left kernel index by embedding into a finite quotient dual, or trivially for infinite left index.
- 165–205. Flip again for equal indices. Relative indices give #L⊥·#L=#B·#(L∩ker b). Define the discrete Cartier dual by conjugating maps, with continuity from finitely many coordinates.
- 206–230. For an equivariant biadditive pairing the twisted evaluation b(x(g),gy(h)) is a continuous 2-cocycle by the two twisted identities. Descend and specialize to evaluation with dual first.
- 231–263. Reversing the two cocycles and flipping the pairing negates the class. Expanding at gh gives the boundary of the negative diagonal pairing as the sum.
- 264–300. For semilinear descent index by cosets of j⁻¹U. The fixed-scalar fixer hypothesis distinguishes characters on U-fixed scalars. Dedekind independence makes their evaluation vectors span the coefficient space.
- 301–332. The linear map taking coordinate vectors to translates sends evaluations to invariant traces, by right invariance and coset permutation. Its identity coordinate yields y, giving the spanning result.
- 333–377. Normal subgroups have Galois fixed fields. For ξ mod n, n times the carry equals the residue addition defect. The cochain ξ(g).val·a has boundary the Kummer cup plus the symbol for na, explaining the negative sign.
- 378–411. A continuous unit cocycle vanishes on an open normal subgroup. Twist the field action by it and apply descent to one. A nonzero twisted invariant gives the inverse unit exhibiting Hilbert 90.
- 412–454. For trivial mod n cyclotomic action, take an n-th root of an invariant. Its coboundary is n-torsion, so the rootPowHom inverse gives a continuous homomorphism to ℤ/n. Fixed root differences give independence of choice.
- 455–492. For the closed pointwise fixer of L inherit topology from the subgroup over its fixed field, prove scalar compatibility directly, and recover invariants by the Galois correspondence.
- 493–523. An injective finite character has a largest fractional representative γ producing carry one except at identity. Apply Hilbert 90 on U and Shapiro in degree one to coset functions.
- 524–558. For a class dying on the character kernel use its finite quotient, the maximal carry element and the right difference operator D, whose sum vanishes by permutation.
- 559–584. Shapiro injection gives a cochain a bounding the constant class. D kills constants, so Da is a cocycle and hence a boundary of ε. The sum of ε is invariant and descends to a base unit.
- 585–610. Weight by carries and sum by parts, leaving only two exceptional coordinates. Translate the action sum and evaluate at γ to give an explicit boundary between the original cocycle and the descended symbol.
- 611–642. Conversely suppose a bounds the carry symbol of w. With the same finite difference data form z(g)(q) by subtracting a(g) from the translated carry multiple of w.
- 643–669. The carry identity makes z a cocycle. Hilbert 90 gives η. The identity-supported function with value w minus Dη is invariant, so Shapiro in degree zero makes its sum w a norm.
- 670–698. Symbols die on the kernel by restriction. The projection formula applied to zero makes symbols of norms vanish. Combine with both constructed converses.
- 699–727. For finite separable L/K in algebraically closed Ω match cosets with embeddings by restriction, injectivity from the fixing subgroup and the degree bound. Reindex products to obtain the field norm.
- 728–746. When the kernel is the Galois group over L, bijective descent on units and the product computation identify symbol vanishing exactly with being a field norm.

## Lib/ClassField/GaloisCohomology/TateIndexFormula.lean | 1–464

- 1–31. Import DecompositionCyclotomic. Introduce the rational cokernel/kernel index, comparison of equivariant counts and Tate’s norm formula under an exactness hypothesis.
- 32–69. The ratio is zero for either infinite side. For I=image f and N=kernel g the shared factor t=[N:I∩N] enters kernel g and cokernel f. Compute kernel of the composite by the intersection.
- 70–106. Index of the mapped image supplies the composite cokernel. A nonzero factor index forces t≠0 for cancellation. For exact A→B→C verify both adjacent exactness statements for ψ(b,a)=(ℓb−fa,gb).
- 107–136. Factor multiplication on B through range ψ. Compare sums and intersections with the coordinate subgroups to identify factor indices with q_A and q_C, using q_A≠0. Commuting multiplication past a nonzero-index map preserves q.
- 137–167. Finite generation makes torsion finite. Pass through the quotient by torsion and apply the free lattice index formula for multiplication by nonzero ℓ to obtain ℓ^rank.
- 168–201. Assume the Higman trace identity for τ over prime ℓ. Lift the averaging operator on Hom by a sum of Kronecker products of transposed inverse action matrices and lifts of σ(g)τ. Averaging lands in and fixes invariants.
- 202–228. Induction on the annihilating power of π−1 identifies invariants with the generalized 1-eigenspace. Count by characteristic root multiplicity. Prepare comparison to a permutation lattice.
- 229–258. Over ℝ the two integral sums represent a single tensor operator in two bases, using the permuted dual forms. Injectivity of coefficient extension gives equal integral characteristic polynomials. State the lattice count.
- 259–287. Lift target matrices entrywise. Pass the action and real forms through the torsion quotient. Independence implies finite Z and the rank bound completes the permuted basis.
- 288–310. Descend intertwiners killing torsion, compare invariant counts by the common lifted characteristic polynomial, then evaluate on the permutation basis for equivariant maps Z→V.
- 311–344. Assume σˡ=1, injective j onto the fixed group C, exactness at s and sj=ℓ with q_C nonzero. The geometric sum kills N=(σ−1)B, so the cyclotomic minimal polynomial annihilates σ on N.
- 345–373. Transport association of (ζ−1)^(ℓ−1) with ℓ. Composition gives q_C=[C:sB]·index(t) for t=(σ−1)|N. Thus index(t) is nonzero and q_N=index(t)^(ℓ−1). Multiply along C→B→N to get Tate’s formula.
- 374–410. In a prime degree Galois extension take a generator and stable U inside Lˣ. Require invariant classes modulo U to descend, and q_V nonzero for the base preimage V. Products of conjugates put norms in V.
- 411–439. Recast relative index as the norm image index inside V. Generator invariance descends to V by fixed units. Norm kills σ−1 by automorphism invariance. Plan Hilbert 90 for the converse.
- 440–464. For norm-one y obtain y=z/gz. Its witness z is fixed modulo U by the generator, hence the group. Use the extra descent hypothesis to choose x from Kˣ with w=x/z in U and gw/w=y. Norm on included units multiplies by degree, completing the application.

## Lib/ClassField/LocalDuality/KummerFiniteness.lean | 1–388

- 1–40. Combine KummerCyclicClasses and TateIndexFormula to count n-torsion cocycles over a local field and show finiteness for arbitrary finite discrete coefficients.
- 41–71. For a−Xˡ split over Ω, if all roots are farther than nonzero r from one, the logarithmic derivative at one is strictly smaller than 1/r. Its explicit value contradicts |a−1|≤|ℓ|r.
- 72–98. Under 0<r<|ℓ| the chosen root is a unit of valuation one. Galois invariance of valuation makes each conjugate ratio an ℓ-th root of unity strictly closer than |ℓ| to one. Separation forces descent.
- 99–132. DVR ideal powers and finite residue give finite nonzero-principal quotients. Pull root separation back to L. Introduce the order homomorphism on an additive copy of Lˣ.
- 133–166. Injectivity of powers of the uniformiser value gives additive exponents. Uniformiser powers realize all integers. State the nonzero power index ℓ·#(O/ℓ) for arbitrary positive ℓ.
- 167–197. Use characteristic zero and |ℓπ|<|ℓ|. Inside the order kernel form V=1+ℓπO, closed under quotients since denominators have valuation one. Construct elements from small increments.
- 198–229. Reduction modulo ℓπ detects unit cosets, giving finite index. Root separation gives trivial ℓ-kernel on V. The scaled difference from one is additive modulo ℓ by the product defect and onto by lifting x to 1+xℓπ.
- 230–259. A zero residue implies the stronger bound for Hensel descent, yielding a root in V. Thus the ℓ-cokernel is O/ℓ. Transfer through finite index and include the order quotient ℤ by exact multiplicativity.
- 260–293. State the local Kummer count n²·#(O/n) and its positivity for n≠0. The target is all continuous cocycles killed by n, before taking any quotient by boundaries.
- 294–325. Hilbert 90 makes the coboundary map onto with kernel the base units. Divisibility passes from Ωˣ to Z¹. Counting roots and applying exact multiplicativity gives 1/n=n·#(O/n)/c, forcing the finite positive count.
- 326–360. Extract finiteness and size separately. For finite M choose an open normal subgroup fixing its whole finite Cartier dual, making all unit-valued characters equivariant on that subgroup.
- 361–388. Use Kummer finiteness over the subgroup fixed field with n=#M. Record each restricted character composite and the values at coset representatives. Character separation recovers the restriction, and the cocycle equation recovers every value.

## Lib/ClassField/Local/InvariantMap.lean | 1–352

- 1–42. Import KummerFiniteness to identify QZ with local H² through the inverse invariant. Cancel ℓcˡ under nonvanishing and use injectivity of the positive (ℓ−1)-st power to deduce norm index ℓ.
- 43–84. For open normal V of prime index use a character with kernel V. All split classes are symbols and the symbol homomorphism factors through the quotient of base units by field norms.
- 85–108. Local power indices are ℓc downstairs and ℓcˡ upstairs by the quotient count. Tate for full unit groups gives norm index ℓ. Every nonzero split class is therefore a generator.
- 109–145. For general open normal V use prime-step lifting. At W normal of prime index in U scale the restricted β by [W:V] so it dies on W. Nonvanishing follows since otherwise a smaller positive integer kills β.
- 146–183. Lift the correction from the prime case by an integer multiple of β. To construct the invariant inverse pair a uniformiser with the unique unramified character. A vanishing symbol is a norm whose order is the kernel index times an integer by inertia and valuation invariance.
- 184–217. Character uniqueness gives additivity. Norm divisibility forces injectivity for order one and gives exact generator order. A split symbol’s coefficient agrees with the order modulo the kernel index, independent of Frobenius by inertia. Apply the choice specification.
- 218–249. For an equivariant embedding pulling back A′ to A assume an invariant unit with orders 1 and e, and residue change q↦qᶠ. Present r by an unramified character and pull back both character and fixed unit.
- 250–281. Mapped Frobenius agrees modulo inertia with the f-th power, so evaluation scales by f. Carry representatives commute with coefficient mapping, producing the full ef factor after normalization. Bundle the order assumptions.
- 282–306. Specialize to subgroup inclusion with base uniformiser and finite ramification data, giving restriction by index and vanishing for index-torsion invariants.
- 307–339. Continuity makes a representative constant in the second argument near identity uniformly on an open normal W. There it is a constant cochain’s boundary. The class of 1/[Γ:W] splits with exact index order, so generates this class, proving surjectivity.
- 340–352. For an arbitrary upstairs class choose its invariant and divide by the nonzero index in divisible QZ. Restriction of the resulting class realizes the original one.

## Lib/General/Algebra/CartanMap.lean | 1–640

- 1–37. Import ContinuousCocycles. Plan a Cartan-map consequence for multiplicative functions on finite modules with a central-modulo-level element acting without fixed vectors. Use parallel affine hyperplanes.
- 38–77. Higman’s condition sums conjugates of an additive map over chosen representatives. The witness need not commute with Q. When Q acts trivially the terms depend only on cosets.
- 78–116. Construct function modules with actions on values and arguments. Bundle finiteness, annihilation by n, trivial Q action and injection of ρz−m. These descend to a subobject by testing after inclusion.
- 117–154. Surjections transfer the properties to quotients since endomorphisms of finite modules are injective exactly when onto. For index coprime to n, Bézout supplies a scalar Higman witness.
- 155–183. State reduction by length from ℓʲ-torsion to ℓ-torsion fixed by normal P, assuming powers of elements of P land in Q and stability under extensions. The zero module qualifies directly.
- 184–207. The image of P is an ℓ-group. The fixed point congruence and Cauchy give a nonzero fixed vector killed by ℓ. Normality makes that fixed torsion submodule stable, and its quotient has smaller length.
- 208–235. Pull back a Sylow subgroup of the finite quotient for an open subgroup of coprime index with the power property. Define diagonal function modules via restriction to the graph of the quotient.
- 236–256. Factor the order of the central image of z as ℓʲn. The power z^(ℓʲ) generates a central normal subgroup S of order n prime to ℓ.
- 257–281. A z-fixed function is fixed by that power which acts trivially on arguments. On values, the prime-power binomial identity and injectivity of ρz−1 force zero. The remaining module properties hold pointwise.
- 282–325. A scalar function with translate sum one yields a Higman witness by pointwise scaling divided by #S. Summation over G/U repeats each coset of S exactly #S times. Combine with the chosen S.
- 326–361. For a function multiplicative across orbit removal, induct on K then size of Y over Δ/K. Move a point above identity to get stabilizer ≤K. Smaller stabilizers contribute one, leaving powers of the value on Δ/K.
- 362–399. A fixed point of X ensures at least one Δ/K orbit in X×Δ/K. Nonnegativity forces the value one when a positive power is one. Split functions into orbit and complement by a linear equivalence.
- 400–424. Check extension by zero and restriction intertwine, yielding the orbit exact sequence. A permutation preserving differences is a translation, so exponent n on the group kills this permutation.
- 425–467. Translate the affine hyperplane of fixed sum to the sum-zero kernel. Permuting arguments gives actions sharing their linear part. Evaluation at identity sums over translates to the chosen total.
- 468–494. Define multiplicativity in short exact sequences for admissible modules. A zero module has a trivial Higman witness, so normalization there and exactness make the function invariant under equivalence.
- 495–520. Two restrictions agreeing modulo a normal exponent-ℓ subgroup have equal values when both qualify. Reduce by dévissage to trivial subgroup action and propagate equality by multiplicativity of restricted sequences.
- 521–549. Apply the comparison to linear and affine actions with the same differences on finite ℓ-torsion V. Factor the permutations continuously through the discrete quotient.
- 550–573. Form pairs of group elements and affine permutations with prescribed linear part. The two sections differ in the translation kernel killed by ℓ. Restrict a common function module along them.
- 574–609. For the main theorem take Δ=(G/U)/S and X the sum-zero hyperplane. Evaluate φ on A-valued functions. The empty case is Higman and orbit decomposition is multiplicative by the exact sequence.
- 610–640. Curry functions on X×Δ/K. Compare with the sum-one hyperplane where evaluation gives the required trace-one witness. Zero is fixed on X, so orbit induction gives value one on all Δ/K and hence on A via the one-point quotient.

## Lib/ClassField/LocalDuality/DualityInequality.lean | 1–373

- 1–34. Import InvariantMap and CartanMap. Aim for an inequality for orthogonal cocycle subgroups under ℓ-power action and a divisibility criterion via corestrictions at coprime index.
- 35–60. The kernel index kills any value χ(g), so its associated invariant class splits there. The symbol description and injectivity show that vanishing against every base unit forces χ=0.
- 61–91. Assume both subgroup pairs hold corestrictions, index acts invertibly on M, and the local annihilator lies in X′. For z annihilating Y, pair it with a Shapiro lift of y in Y′.
- 92–117. Evaluation yields the restricted cup and summation gives zero by global orthogonality. Lift the evaluated class using invariant surjectivity under restriction. Index times its invariant vanishes by summation and injection, so the evaluated class vanishes.
- 118–139. Lift the restriction in X′ and subtract the constant lift of z. Shapiro in degree one makes the difference a coboundary. Sum to obtain index times z in X and invert the index.
- 140–175. For trivial M killed by ℓ use an 𝔽ℓ basis. Evaluation embeds dual cocycles into tuples of ℓ-torsion unit cocycles. Kummer counts bound their number by #M^(2+d) when #(O/ℓ)=ℓᵈ.
- 176–210. Test a primal cocycle y by characters via ℤ/ℓ. Twist a root coboundary by each coordinate to form a dual cocycle. Its cup with y is the negative symbol, so orthogonality against all dual cocycles forces y=0.
- 211–246. For M killed by ℓʳ and fixed by Q, require every group element to reach Q by an ℓ-power. Dévissage reduces to trivial ℓ-torsion and extensions. The base uses the annihilator formula with zero primal kernel and the dual bound.
- 247–270. Dualize by precomposition. Quotient surjectivity gives injection of the dual quotient map. Divisibility permits extending a map killing M′ through M″, giving exactness at the middle dual.
- 271–292. Cup compatibility pairs the preimage under the dual injection with the primal image, and conversely. Multiply subgroup count identities crosswise and use the two induction bounds with short exact cardinality.
- 293–319. Repackage the bound with finiteness inferred internally. It gives a numerical consequence without proving perfectness. Introduce descent of divisibility using maximal product over U.
- 320–349. Coprime index acts invertibly and the invariant map identifies the target with QZ. Finiteness over U allows cancelling positive factors from maximality, giving both mutual annihilator equalities there.
- 350–373. Index inversion passes to the Cartier dual. Descend annihilator inclusions both ways using anticommutativity for one direction. Since X contains the kernel, the annihilator cardinality formula and subgroup divisibility give #L⊥·#L dividing #W·#X.

## Lib/PadicHodge/Crystalline/Basic.lean | 1–695

- 1–42. DecompositionCompletion and DeRhamPeriods supply Gₚ and Bmax. Outline spanning by periods fixed globally or near identity, Hodge–Tate maps, Weil operators and twists.
- 43–83. OverGp requires a homomorphism with open image. GroupOverGp bundles a group with this structure. Set up coefficients and towers over ℤₚ.
- 84–112. Define diagonal tensor action and eventual fixed periods. Admissibility means their Bmax-span is full, crystalline uses all g. crysCocycles is specified on functions by becoming a boundary after tensoring.
- 113–142. Sum witnesses and apply 1⊗a commuting with the action for scalar closure. A Weil pair requires the inverse of s to be pᵐ-Frobenius, giving inertia at m=0.
- 143–178. Pull back cyclotomic character and identity neighborhoods. Algebraic scalars are eventually fixed. Dpcris uses this filter, potential crystallinity its span. Define tensor weight by χ⁻ᵘ and matrix representation on columns.
- 179–214. Semilinear Hodge–Tate maps satisfy the transformed equation eventually for each x. Algebraic scalars preserve it. Their finrank gives jump multiplicities, with infinity read as zero.
- 215–244. Choose a Bmax-linear extension of φᵐs⊗ρ(s) on Dpcris by epsilon. Specification requires existence and uniqueness follows by spanning for potentially crystalline representations.
- 245–278. Base-change scalar multiplication to coefficient endomorphisms. IsKilledBy conjoins potential crystallinity with polynomial vanishing at the chosen operator. It does not itself impose a Weil pair condition.
- 279–311. Transfer flatness through ℚₚ. When toGp is an open embedding nearOne agrees with neighborhoods. Identify the field of elements fixed by its image.
- 312–350. Extend a ℤₚ-algebra map to ℚₚ scalars by localization and restrict through normality to get a Gₚ element. Open image gives the neighborhood comparison. Introduce pairing base change.
- 351–389. Register total order of tilt ideals. Extend bilinear pairings by scalar extension and show compatibility with multiplicative scalar maps and intertwining endomorphisms by tensor induction twice.
- 390–431. Restrict representations to ℤₚ. The Bmax tensor is free by first extending to ℚₚ, hence torsion-free. Define periodTensorMap along coefficient extension and a linear map.
- 432–468. Tensor induction proves semilinearity, compatibility with periodTensorMap for intertwiners, and the action composition rule. Unfold membership in fixed periods.
- 469–494. Testing 1⊗x suffices for spanning. Eventual intertwining sends fixed periods to fixed periods after base change. Record p as a Bmax unit.
- 495–525. For twist χᶜ use the imported t-period τ associated to μp. Both factors become invertible. Commutation of Frobenius with Galois gives the iterated p-scaling on gτ.
- 526–548. The FrobGal action multiplies the period unit by pⁿχ(g). On tensors its −c power cancels the character in the twist, leaving p^(−nc). Zero iterations give the ordinary action.
- 549–584. Multiplying fixed periods by the twist unit preserves the spanning criterion, hence admissibility. Passing to finer filters also preserves it by inclusion of fixed sets.
- 585–609. Extend eventual intertwining to spans, deduce potential crystallinity from crystalline, and obtain admissibility for scalar cyclotomic powers by twisting the trivial representation.
- 610–645. Pullback is admissibility along the image filter. Injective toGp and open composite image give equality of nearOne filters after mapping. The weaker inclusion alone proves stability under pullback for open composite image.
- 646–675. Use a finite ℤₚ-basis for matrices. Apply Galois to coordinates before multiplying by the representation matrix. Fixed entries make this a representation.
- 676–695. Expand in the base-changed basis and use semilinearity termwise to match tensor action with the coordinate formula.

## Lib/ClassField/Places/TameInertia.lean | 1–534

- 1–43. Import KummerCyclicClasses and Crystalline.Basic. Plan inertia transitivity, finite-level tame characters, cyclotomic values and degree arithmetic for Weil pairs.
- 44–82. For a valuation unit w, inertia gives sw/w congruent to one. If wⁿ is fixed and n a unit, root separation forces sw=w.
- 83–110. An n-th root y of a nonzero base unit and the exponent are nonzero under the tame condition. Inertia fixes ratios of roots, so acts by a common multiplier which powers under iteration.
- 111–137. Taking the product over an inertia orbit gives an inertia-fixed element. Its integral order expresses the value of y raised to orbit size as an integer power of the uniformiser value.
- 138–169. When |x|ⁿ=|π|, injectivity of powers forces n to divide the orbit size. A containing finite set of at most n elements therefore equals the orbit.
- 170–202. Apply to roots of Xⁿ−π for every positive n. For an open-kernel homomorphism killed by a valuation unit n with kernel index dividing nᴹ, introduce a deeper root of degree nᴹn.
- 203–228. If a stabilizer element r moves a kernel-fixed x, normalize rx−x to a valuation unit by a deep-root power using orbit divisibility. The sum of inertia ratio errors telescopes to −n since rⁿ fixes x, contradicting smallness.
- 229–249. Frobenius normalizes inertia by conjugation and stability of A. When the root stabilizer lies in the kernel, matching ratios with powers forces matching character values.
- 250–287. Finiteness and exponent n give kernel index dividing some nᴹ. Choose the deeper root. For r fixing the original root use transitivity to match its deep action by an n-th power, hence f(r)=1.
- 288–326. A primitive ratio generates every ratio and thus all f values. Frobenius conjugation raises the ratio to its q-th power by modular cyclotomic action, giving the same law for f.
- 327–366. Bundle stabilizer, generation and conjugation for one tame n at a time, with no inverse-limit construction. Turn to roots of order prime to ℓ over ℚℓ.
- 367–410. Discrete norms identify ℓ as uniformiser and numbers prime to ℓ as units. Frobenius acts by q-power on such roots and density of Frobenius powers times inertia gives an ℓ-power for every automorphism.
- 411–442. For closed S in Gₚ, realizing the desired action at each primitive p-power level approximates the specified integer arbitrarily closely. Compactness makes the cyclotomic image closed.
- 443–467. Apply the orbit bound to primitive roots minus one using their imported totient-power norm formula. A coprime exponent preserves primitivity, realizing each natural p-adic unit on inertia by closedness.
- 468–505. Multiply and power inverse Frobenius conditions for Weil pairs. Compare the ℓ-adic character at a prime ℓ>p to force any competing exponent q to equal pᵐ.
- 506–534. Specialize exponent one to show inertia fixes prime-to-p roots. For f≠0, pᶠ−1 is nonzero and its residue modulo p rules out divisibility by p.

## Lib/GaloisRep/Main/Defs.lean | 1–324

- 1–39. Import global Chebotarev and SplitHecke. Outline weights and spherical polynomials for definite unitary forms, followed by geometric Frobenius filters.
- 40–77. A weight specifies column counts by height and determinant exponents. Define the alternating Hecke polynomial with q^(j choose 2) and require maximal compact invariance and simultaneous operator eigenvalues at split w.
- 78–115. Eigenforms require nonzero and cofinitely many prime-norm places split and spherical. Spherical off S includes level invariance and excludes both S and its conjugate. Labels test a weighted translate sum. Jumps use opposite shifts at the two CM embeddings.
- 116–157. Isolate the N−j term for coefficient j, zero above N. The zeroth Hecke operator fixes spherical vectors, so nonvanishing forces leading coefficient one and degree N.
- 158–187. Shrinking the tail of the column sum and strictly decreasing the integer offset gives pairwise distinct jumps for either embedding choice. Start the Frobenius filter.
- 188–218. Bundle a prime-norm place, prolongation and geometric Frobenius with arithmetic inverse. Each nonempty open V must contain a nonempty open O where every eligible datum qualifies outside finitely many places.
- 219–252. Shrink twice to prove intersection closure. Refine by neighborhoods at g to get convergence for continuous functions. Projection to places tends to the cofinite filter.
- 253–291. Transfer cofinite statements and push a most-data condition through an open embedding for all matching lifts. Map the exceptional finite set forward. Opens missing the range impose a vacuous test.
- 292–324. Apply Chebotarev to the inverse open set outside the exceptions and invert its arithmetic witness. This gives density and makes each neighborhood-refined filter nontrivial.

## Lib/PadicHodge/BlochKato.lean | 1–898

- 1–33. FixedRatios and HodgeTateJumps support Bloch–Kato lattice cocycles. Outline the Hodge frame, admissible extensions, reduction, rank and vanishing for cyclotomic twists.
- 34–68. Recall the period spanning condition, discrete cocycles and corestriction requirements. Rank will come from the fundamental exact sequence. Local duality is deferred.
- 69–93. Equivariant linear maps send crystalline witnesses to witnesses by periodTensorMap. An integral coboundary already has the witness 1⊗x.
- 94–132. Freeness makes x↦1⊗x injective, so the tensor coboundary identity recovers the twisted cocycle equation. Divide witnesses by nonzero ℤₚ scalars inside Bmax for saturation.
- 133–165. For a potentially crystalline representation in a finite ℤₚ basis seek Hodge coordinates with ordinary Galois action, filtration steps −kᵢ, jumps kᵢ and an invariant period matrix.
- 166–202. Use an open subgroup inside the given neighborhood. Galois correspondence verifies the scalar fixer condition for semilinear descent. The imported near-identity spanning result now supplies an invertible matrix of globally invariant columns.
- 203–236. Apply the Hodge frame theorem globally. Reducing W gives weights via the row criterion. Inverse multiplication by W·diag(t^kᵢ) conjugates the action and takes integral de Rham vectors to the stated filtration by invertibility of W.
- 237–269. An R-linear family of crystalline cocycles defines the upper triangular action on T×C by the twisted identity. The first inclusion intertwines, and a witness for the term indexed by x corrects a simple tensor.
- 270–305. The correction lies in the span and the remainder is fixed globally, proving admissibility along the same filter. Restriction of nonzero-weight forms to T is injective by Tate vanishing for the twist of a fixed value, bounding jumps.
- 306–346. Extend by one trivial coordinate using c and take a Hodge–Tate frame. The last column above the diagonal is continuous in Gₚ coordinates near identity and zero there. Simultaneous norm bounds give pᵐ-divisibility of c near one.
- 347–384. Assume toGp an open embedding for reduction. Count the index of pᵐT by tensoring a finite free basis with ℤₚ/pᵐ, obtaining (pᵐ)^rank.
- 385–424. Map residues to the chosen roots of unity and compare cyclotomic scaling to their Galois action. Eventual divisibility and the cocycle equation make composites with any additive pᵐ-torsion image locally constant.
- 425–469. An equivariant map q with kernel pᵐT produces continuous reduced cocycles. Pointwise divisibility in the kernel lifts to a function, and saturation shows the kernel is precisely pᵐZ_f.
- 470–498. Assume compactness and q onto. Lift coboundaries from T. Use a normalized section s and u(x,g)=s(x)⁻¹gs(g⁻¹x) to construct the Shapiro lift, lifting its sum using translated periods.
- 499–531. The section identity gives the twisted equation and evaluation at the trivial coset recovers y. Sum the translated witness identities and reindex by g⁻¹ to verify the crystalline lift. Reduction commutes with summation.
- 532–558. Compute rank of a preimage by rank-nullity on the restricted map. Containment with torsion quotient gives equal ranks over a domain.
- 559–592. For a BdRPlus coboundary with rational p-adic entries use θ, integral matrices and Galois isometries to bound all entries uniformly, clearing denominators by one p power. Separatedness and torsion freeness yield finite generation from finite rank.
- 593–620. Frobenius fixes ℤₚ. Its fixed Bmax entries lying in BdRPlus are in ℚₚ by the imported period theorem. Apply the uniform denominator bound to the coboundary and return to Bmax.
- 621–641. In basis coordinates let D be the Bmax coboundary. The preimage of integral functions under D has rank rk Z_f + rk ker D by the injective coordinate realization of crystalline cocycles.
- 642–667. For Hodge coordinates N write P for the image of BdRPlus vectors, u for Hodge coordinates on Bmax and w for local fixed-field inclusion. Set Φ=(φ−1,u mod P) and state the rank for preimages of Z times the projected w range.
- 668–695. The fundamental exact sequence gives surjectivity coordinatewise and kernel ℚₚ vectors. Modulo P the fixed-field vectors retain exactly negative-jump coordinates. Apply rank-nullity to this product.
- 696–731. Set up the finite generation and rank theorem with the Hodge basis. Compare A of integral coboundaries’ witnesses to B given by Φ with Z=ker D and fixed-field classes modulo P.
- 732–753. Hodge coordinates intertwine D with ordinary Galois differences. Descend vectors invariant modulo filtration to fixed-field representatives. Since φ commutes with D and fixes integral entries, A lies in B.
- 754–777. Conversely write u(y) modulo a fixed-field vector as N(x) for x over BdRPlus. Then Dy is a Frobenius-fixed coboundary there, so one power of p puts y in A. Compare the two rank expressions.
- 778–799. The shared kernel injects into fixed-field vectors and has finite rank, permitting cardinal cancellation. The degree equals the image index n, giving d+n·#(negative jumps). Transfer finite generation to R.
- 800–835. Strictly positive jumps eliminate the negative contribution and rule out nonzero invariants by the trivial subrepresentation’s jump zero. The injective coboundary map has full rank, so each crystalline cocycle has a nonzero multiple that is a boundary.
- 836–867. For trivial action apply linear forms to get scalar period y. Its Frobenius difference is invariant, hence after scaling a Witt vector admitting a Frobenius difference lift x in Ainf. Invariance modulo BdRPlus decomposes y into an integral part and algebraic constant.
- 868–898. Thus pⁿy−x is p-adic rational. Inertia fixes the Witt residue of x, forcing each scaled evaluation to vanish. For χ^(−a) with a positive use positive jumps and cancel the nonzero multiple of a coboundary at any s acting trivially.

## Lib/ClassField/LocalDuality/CrystallineDuality.lean | 1–856

- 1–32. Main.Defs, TestCategory, BlochKato and Regularity support classes of lattices, twists, cup products and local duality. The targets are a product of indices and a relative divisibility.
- 33–69. Recall admissibility, inertial annihilators and jump multiplicities. The local result uses an optimal orthogonal pair over a subgroup of index prime to the module order. Perfect cohomological duality and the Euler characteristic formula remain outside the claim.
- 70–105. GalLattice packages a finite free O-module with compatible ℤₚ action and O-linear representation. Register instances and coerce to the carrier.
- 106–147. Define the cyclotomic dual and diagonal tensor. InClass imposes admissibility for nearOne ⊔ F, support of jumps in U and K-prescribed annihilation for inertia. Monotonicity gives potential crystallinity.
- 148–179. A Pairing supplies exponent m, form ψ, ℤₚ-functional and crystalline c with δψ=pᵐc. Compose ψ with the functional and reduce, then test the twisted cup product in units for membership in B².
- 180–216. cupOrthogonal allows arbitrary functions on Γ. Move O-scalars across the tensor onto the testing cocycle. dualDefect is relative length, zero exactly at inclusion. HasCupExponent increases by submodule closure.
- 217–254. Assuming O free over ℤₚ, evaluate pᵐλ+oψ on the tensor. In the extension action the scaled cocycle corrects the form by its coboundary. At (0,1), reduce to obtain cyclotomic equivariance modulo pᵐ.
- 255–298. For O finite over ℤₚ pass finiteness to lattices. Scalar χ^c gives support {−c} and evaluation reflects dual jumps by u↦−u−1. Over a domain finite jointly injective families detect admissibility, jumps and annihilation.
- 299–332. Dual evaluation transfers admissibility, reverses s in K and reflects allowed jumps. For tensor products use the common filter and spanning pure tensors. The initial tensor class has an empty annihilation condition.
- 333–364. Kronecker products of inverse Hodge frames satisfy the row identity by multiplying entries and sums. This bounds tensor jumps by pairwise sums. Pose a degree bound for a dual tensor annihilator under two monic integral annihilators.
- 365–397. Take the characteristic polynomial of multiplication by the tensor of universal roots. Evaluate remainders on simple tensors and use compatibility of powers of linear Frobenius to transfer Cayley–Hamilton. Duality gives annihilation at s⁻¹ with degree at most the product.
- 398–430. Specialize to a p-adic integer ring R at ℓ. Give its ℤ_ℓ-dual the R-action by precomposition. Nonzero elements divide nonzero base scalars, establishing torsion freeness.
- 431–457. Rank multiplication makes that dual free of rank one. A generator f induces a perfect lattice pairing, with inverse obtained by taking o↦l(ox) in dual coordinates. State the complementary count for any twisted perfect pairing.
- 458–488. Reflect the multiset of jumps by the injective involution u↦−u−1. Exactly one of each pair is negative. Bloch–Kato ranks therefore add to d(2+n) with n the image index. Multiply the corresponding ℓ-power indices.
- 489–521. Given a presentation q of V=L/ℓᵐ, reduce the perfect form into roots of unity and descend along q to r. Its kernel consists of pointwise divisible forms. Injective multiplication by ℓᵐ gives a single linear quotient form.
- 522–547. The character count using enough roots of unity identifies the size of the range with the full dual. For nonzero l extend the root map along multiplication by l using divisibility. Association to ℓⁱ gives exponent ℓ^(i+m).
- 548–584. cupModPow pairs a(g) with gc(h). IsCupOrthogonal demands a continuous reduced cocycle and some lift annihilating H. Seek opposite twists preserving b and equivariance of q with positive dual jumps on U.
- 585–605. Choose N=(a+1)·#Perm(V) above the jump bound a. The twists by ±N cancel in b, act trivially on V and translate each dual jump upwards by N.
- 606–636. With positive dual jumps write lc=δy for l≠0. Using the extended root map E, g↦E(b(y,w(g))) is continuous by torsion and the open embedding. Its coboundary is the desired cup in the dual-first order.
- 637–669. Convert reduced cocycle range sizes to kernel indices and apply the product formula, with no surjectivity needed here. The quotient of integers of the local field by ℓ has ℓ^n elements.
- 670–702. Intersect a subgroup H with the kernel to show #range f divides #f(H)·[A:H]. Under local Galois hypotheses test r on q(gy), using surjectivity and the cyclotomic action to prove equivariance for the Cartier dual.
- 703–738. For arbitrary dual cocycle subgroup Y target #Y⊥·#Y dividing #V^(2+n). Choose an open normal kernel and open Sylow preimage U of index prime to ℓ. Twist to positive dual jumps on U while preserving both reductions.
- 739–769. The restricted twisted reduction ranges Z,Z′ are orthogonal by the explicit cup coboundary. Apply the ℓ-power action bound using the normal kernel and local integer count. The complementary size formula attains the bound, proving maximality.
- 770–801. Apply the two corestriction results and coprime descent, then compute the twisted product over Γ. State that [S:S∩A] divides the dual relative index, assuming both A and S annihilate H.
- 802–830. Return to the original lattices. Reduce H∩Z_f(L′) to Y. For each supplied lift convert the cup via r and flip its sign in cohomology, placing A⊔S in the image of Y⊥ among functions.
- 831–856. Count A⊔S by #A·[S:S∩A]. Its size times #Y divides N=#V^(2+n), which divides #A·#Y·[Z_f(L′):H∩Z_f(L′)] by the range lemma. Positivity of N permits cancellation.

