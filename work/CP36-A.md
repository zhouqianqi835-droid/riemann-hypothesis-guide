## Lib/ClassField/Places/GaloisDefs.lean | 1–256

- 1–37. Introduce abstract field actions and place vocabulary from Lib.Base. Valuations are multiplicative with integral cutoff ≤1 and maximal ideal cutoff <1.
- 38–71. Fix Ω over ℚ for conjugation via a complex embedding. Give additive field units discrete topology. IsProGalois combines Galois data, compact totally disconnected group and open point stabilizers.
- 72–108. Define decomposition as place stabilizer and restrict valuations by comap. Local data require algebraically closed characteristic zero upstairs, whole-group stability and a DVR with finite residue below. Completeness is absent. Units carry a ℤ-representation.
- 109–146. IsFrob q requires stability plus the q-power residue congruence. IsPlaceOver tests integers against a given prime. Translate stability into membership equivalences and transport it by conjugation.
- 147–181. Equivalent comapped valuations agree on strict smallness. Equivariance along a ring map pulls decomposition membership and Frobenius congruences back, even for an unbundled group-side function.
- 182–214. Transport Frobenius by conjugation. For σ a q-Frobenius split the qq′ error for στ at σ(x^q′), cancel the small summand and use stability to reflect smallness.
- 215–256. Induction handles powers. The multiplication equivalence makes q=1 a subgroup and puts differences of equal-q lifts in inertia. Compose ring actions with the cyclotomic character and extend coefficients.
## Lib/ClassField/GaloisCohomology/ContinuousCocycles.lean | 1–725

- 1–40. GaloisDefs supplies units and places. Outline explicit continuous cochains, local choices and counting.
- 41–78. Work over a commutative ring with discrete modules. Z¹ cuts out continuous crossed homomorphisms by a linear condition. Degree-zero coboundary takes m to gm−m as a function.
- 79–108. Z² imposes continuity and the inhomogeneous identity. B² uses continuous witnesses c with δc(g,h)=g c(h)−c(gh)+c(g). Comap along Z² inclusion defines the quotient without assuming continuous action yet.
- 109–145. Pull back group inputs along φ and apply a compatible linear coefficient map. Equivariance respects cocycles and transports coboundary witnesses, giving maps on Z¹ and H². Bundle scalar character actions.
- 146–184. The cup product interpretation is commentary only. Define discrete ℚ/ℤ, lift to [0,1) and take floor of the sum for integer carry.
- 185–222. Fractional part recovers representatives. Cast to ℚ to telescope the carry identity. Trivial-action Z¹ characters convert products to sums.
- 223–266. Multiply carry by invariant w for a continuous cocycle. Additivity in characters holds in the quotient via the cochain −carry(χg,ψg)w, checked by comparing four summands in two orders.
- 267–304. Uniformisers bound precisely the values below one. Define fixed fields and modular cyclotomic action under enough roots of unity.
- 305–346. Bundle characters multiplicatively. The zero fibre is closed, so commutator closure lies in the kernel and the map descends. Base units are invariant by scalar compatibility.
- 347–382. Residue size uses Nat.card. Choose ordRat by epsilon and extract its power comparison only given existence.
- 383–423. Invariant class maps are required injective with normalization on unramified characters by integral order times Frobenius value. The choice depends on existence for its specification. Artin duality uses the negative cyclic class.
- 424–464. Choose a homomorphism from completion units tested on base units over the decomposition fixed field. Its specification and placeOver both require existence separately.
- 465–501. Bundle a discrete module with jointly continuous linear action. The default proof reduces continuity to fixed-vector orbit maps.
- 502–539. Bundle subgroup inclusion and equivariant linear morphisms. Continuous action now places coboundaries in Z¹. H⁰ and H² abbreviate invariants and previous quotient.
- 540–571. Restrict by precomposition. Pair maps induce H² restriction and coefficient maps. Short exactness is unchanged on underlying maps.
- 572–599. Stable submodules and quotients inherit actions. Open quotient maps give discrete quotient and continuity of the action. Inclusion and projection form a short exact sequence.
- 600–629. For finite discrete coset space use inverse translation of inputs and forward action on values. Constant and summation maps intertwine by permutation of cosets.
- 630–667. Postcompose cocycles. For injective f with range ker g, identify the preimage of W with W∩ker g and multiply by relative index for its image. Infinite Nat.card is zero.
- 668–695. At W=⊤ surjectivity supplies the whole target. Injective equivariant maps reflect the cocycle equation by cancellation and continuity by equality of singleton fibres.
- 696–725. Injectivity passes pointwise to Z¹. For cocycles killed by projection choose pointwise lifts and use reflection. This proves middle exactness and the subgroup count with actual image, without claiming surjectivity on cocycles.
## Lib/ClassField/Places/ProfiniteGalois.lean | 1–272

- 1–44. Use ContinuousCocycles fixed fields. The chosen closure of ℚ is algebraic over every characteristic-zero subfield supplied by an algebra structure. Pick a number field embedding.
- 45–76. Krull topology gives the concrete instance. Open subgroups are closed, closed subgroups are compact here and inherit the profinite Galois action over fixed fields.
- 77–108. Orbit maps factor through discrete stabilizer quotients. Embed the compact group into maps with discrete target by faithfulness. Equivariance through an injection descends local constancy, proving continuity.
- 109–142. Compact image inside Gal is closed with fixed field K, hence all by infinite Galois correspondence. Invariant units descend by nonzero lifts. Normality and surjectivity compare embeddings agreeing on K.
- 143–177. Compare each translate of j to j when the embedded base is fixed. Faithfulness gives multiplicativity. With common top field, action compatibility also forces injectivity and a closed embedding.
- 178–205. Compare automorphisms over L to identify range with its pointwise fixer. In a tower transfer degree-index equality through the concrete Gal surjection, with zero denoting infinity.
- 206–237. Package the three conclusions. Finite degree makes the closed image finite index and open. Transfer field recovery via surjectivity on automorphisms.
- 238–272. Apply restriction to subgroup inclusion. Closed subgroups equal the fixer of their fixed field, of degree their index. Openness gives positive finite index and preserves number fields.
## Lib/ClassField/Places/DecompositionCyclotomic.lean | 1–394

- 1–49. ProfiniteGalois and topology support closed subgroups, root separation and computation of cyclotomic actions.
- 50–88. Both groups are intersections of closed orbit conditions. Finite orbit values attain a minimum at t. Equivalence of the valuation pulled back by t transfers its comparison to the identity, and inversion forces equality.
- 89–133. Strict comparison with A(N) rules out N=0. Expand x^(N+1) about y in the valuation ring. For distinct Nth roots cancellation makes x−y divide N, a contradiction.
- 134–172. Unit N therefore ensures injective reduction on roots. In algebraically closed characteristic zero test the modular character on a primitive root and compare reduced exponents.
- 173–202. Divisor compatibility follows by inclusion of roots. Restate character values and kernel using additive unit torsion.
- 203–241. Frobenius congruence lifts to equality on roots for unit N. The kernel tests q≡1, covering inertia. Any additive map from ℤ/N into units intertwines the cyclotomic action.
- 242–275. Reduction of the ℓ-adic character gives the modular one. The kernel ideal gives divisibility of differences, so additive maps with ℓ^r-killed image see only the residue scalar.
- 276–319. Use all ℓ-power reductions to compute Frobenius and inertia values when ℓ is a unit. Equivariant embeddings reflect root equations and hence both character values.
- 320–359. Continuity factors through concrete Gal. The modular kernel contains an open primitive-root stabilizer. Powers of a primitive root identify ℤ/N with unit torsion, preserving order of one.
- 360–394. Over ℚ identify the kernel fixed field with the field generated by roots via the fixer of the adjoin. Its imported totient degree gives full image by index.
## Lib/ClassField/Places/ValuationSubrings.lean | 1–630

- 1–54. Adeles, profinite actions, completion and topology supply tools for primes over number fields and embeddings into ultrametric targets, possibly incomplete.
- 55–88. Integral closure puts all integers in A. Pull the maximal ideal back to form the centre. Restricted valuations extend along towers by composition.
- 89–119. For a discrete equivalent valuation attaining exp(−1), transfer strict and weak inequalities and test at both candidate and witness to characterize uniformisers.
- 120–159. Maximality makes containment of v in the centre sufficient. Descend through towers. Denominators outside v invert in the pullback, which stays proper since v is nonzero. Maximality among proper valuation rings gives equivalence.
- 160–190. Identify units, unique prime, natural-number membership and small residue size. Translate uniformisers and show actions fixing K preserve the prime below.
- 191–218. A dominating valuation ring preserves local nonunits, supplying the existence needed by placeOver. Compute norm of (p) over ℚ and deduce primality.
- 219–254. Prime divisibility shows p is a unit elsewhere. At its own place it has value exp(−1). Smallness upstairs gives centre containment and the full rational place specification.
- 255–285. Algebraicity transfers along fraction fields, as does the Galois action on integers. A zero centre makes valuation trivial on base integers and hence on nonzero algebraic elements.
- 286–320. Combine cofinite primes with all inertia elements over each. Compactness reduces convergence to excluding nonidentity cluster points. Moving an integer locally constantly forces primes to divide a fixed nonzero contracted ideal, only finitely possible.
- 321–351. Small nonzero absolute norm supplies a place over v on intermediate number fields. Use discrete integer action and profinite transitivity to transport centres.
- 352–390. For each x pass to its stabilizer fixed field, finite by openness. Transported centres give the same prime there and valuation equivalence settles membership of x. Introduce p-adic embeddings.
- 391–426. Integrality bounds norms by one. The norm valuation centre contains nonzero p, hence defines a finite prime with equivalent valuation and strict norm membership test.
- 427–459. Compose chosen complex isomorphisms for induced primes. Bound the rank of adjoining the image over ℚ_p by its finite rational degree.
- 460–490. Work inside that complete finite extension. Equivalent absolute values differ by a positive power, giving uniform continuity with the induced norm on E and density in its completion.
- 491–528. Extend the ring map, transfer the power norm identity by density and use strict monotonicity for valuation equivalence. Record the chosen extension and its range.
- 529–555. Project finite adeles to this component before extending. Continuity and agreement on E follow, as do equal-norm and integral-adele bounds.
- 556–586. In CM fields compare conjugate primes on integers. Density of E in finite adeles extends conjugation compatibility. Define weight embeddings by precomposing with star.
- 587–630. For number field Galois extensions identify the fibre over the lower place with prime ideals above it via divisibility. Apply Mathlib’s ideal count and common ramification index and inertia degree.
## Lib/General/Groups/ProfiniteCharacters.lean | 1–413

- 1–38. Set up discrete ℚ/ℤ duality from continuous cocycles and topology, distinguishing algebraic extension and continuous character detection.
- 39–76. An open kernel ensures continuity at one. Rational classes are torsion with 1/n of exact order n for positive n and kernel of the quotient the integers.
- 77–114. Factor exponential through the circle. Its periods give trivial kernel on classes. Baer injectivity for divisible groups extends maps after quotienting by a killed kernel. Characters detect zero.
- 115–156. Embed ℤ/n by k↦k/n and identify the image by n-torsion. Lift maps from n-killed groups pointwise and reflect additivity by injectivity.
- 157–189. Use the finite group exponent for n. The corresponding multiplicative cyclic target has enough roots, so imported character cardinality gives the dual equal size and finite.
- 190–226. Postcompose trivial cyclic cocycles with the embedding. Character kernels are open and lifts to the topological abelianisation continuous by quotient topology.
- 227–255. For a point outside a closed kernel pick a translated open subgroup avoiding it by nonarchimedeanness. Detect the point after quotient by the subgroup image and pull back to a continuous character.
- 256–282. Compactness makes open kernel index finite and annihilates each character by that index. Any finite family generates a finite subgroup T. Form the subgroup E of evaluations on T.
- 283–315. Evaluation distinguishes characters, injecting T into the dual of E. Dual counts force every functional on T to be evaluation. Compactness joins closed conditions globally. Clopen neighborhoods give open subgroups.
- 316–351. Separate a point from a closed subgroup of the abelianisation by applying kernel detection to the composite quotient. Apply to the trivial subgroup to separate points.
- 352–385. Choose evaluation points per parameter. Separation forces multiplicativity after abelianising. Embedding the compact quotient in a product of discrete groups detects continuity by open character kernels.
- 386–413. In commutative multiplicative notation, kill the preimage of H to extend into a divisible group along the quotient composite. Pull back to get an extension killing H.
## Lib/ClassField/Places/LocalFields.lean | 1–695

- 1–48. Use cyclotomic actions, valuation subrings and profinite characters. Local hypotheses include stable valuation ring and finite residue DVR below, without completeness.
- 49–93. Stability restricts the action to the valuation subring upstairs and induces a residue action. Lift every residue and translate equality into strict smallness to characterize Frobenius.
- 94–132. Plan Frobenius, density and integrality together. Give the upper ring discrete topology and continuous action by open stabilizers. Invariants descend to the lower ring, implying integrality by profiniteness.
- 133–172. Lift arithmetic Frobenius on the algebraic residue extension by stabilizer surjectivity. Residues of elements fixed by the closed group generated by this lift satisfy y^q=y, hence come from the finite base and are fixed by everyone.
- 173–211. Lift any residue action within that closed subgroup. The discrepancy lies in inertia. Compactness equates closures of integer and nonnegative powers, giving density after translation. Extract the three assertions.
- 212–252. Reverse divisibility into valuation comparison. Uniformisers correspond to irreducibles in the DVR via generation of the maximal ideal. Outside the ring both inequalities fail.
- 253–272. Multiply the finite orbit of x for a fixed base element. Stability gives its value as A(x) raised to the stabilizer index.
- 273–310. Equal valuation to π^a identifies the principal ideal with the maximal ideal power by mutual divisibility, giving quotient size q^a. Nonzero base elements have valuation an integer power by DVR decomposition.
- 311–342. For each nonzero upper element clear valuation denominators by its positive orbit size m. Choose b with A(x)^m=A(π)^b. Strictly intermediate uniformiser value makes integer exponentiation injective.
- 343–366. Clear three denominators for additivity of b/m and compare after raising to m to get the power characterization. All uniformisers share a value.
- 367–396. Apply the existence lemma for ordRat. A uniformiser has order one, an irreducible supplies one, and zero order is equivalent to valuation one.
- 397–442. Residue size kills one modulo the maximal ideal. Bundle ef=index, residue size exponent f, order scaling e, local hypotheses and quotient counts for an extension.
- 443–468. Clear the rational denominator and use the uniformiser valuation comparison upstairs to scale additive orders by e.
- 469–489. When V contains inertia and σ^f, reduce exponents modulo positive f on a dense family. Closedness extends the coset cover to all of Γ, bounding index by f.
- 490–526. For a finite extension with open subgroup V transfer integrality to its valuation ring. Integral closure results give Noetherianity, lying over excludes a field and residue finiteness descends from module finiteness.
- 527–555. Base change a free basis to count quotients by base elements with exponent the degree. Read e from the old uniformiser and f from residue dimension. Two counts modulo π force ef=index since q>1.
- 556–580. Frobenius upstairs differs from σ^f by inertia, forcing σ^f into V under the containment hypothesis. The index bound then yields e=1. Specialize to open subgroup fixed fields.
- 581–618. An inertia-fixed unit lies in its open stabilizer’s fixed field. Ramification index one preserves the normalized order, integral there by uniformiser powers.
- 619–644. For continuous discrete-valued functions of group and compact parameter, project the closed disagreement set away from the parameter. Its complement contains an open normal subgroup giving uniform equality at one.
- 645–668. To prescribe r at Frobenius use the unit modulus N=q^ord(r)−1. The modular Frobenius image order n gives N dividing q^n−1 and hence ord(r) dividing n.
- 669–695. Extend the prescribed homomorphism from powers by divisibility of ℚ/ℤ. Compose with the continuous modular character, trivial on inertia. Uniqueness follows by induction on Frobenius powers and density.
## Lib/ClassField/Places/DecompositionCompletion.lean | 1–844

- 1–47. LocalFields and AxTheorem give the local and p-adic tools to compare a decomposition group with the Galois group over a completion.
- 48–85. Comapped p-adic integers make p small. Identify the induced ring on ℚ_p with ℤ_p and residue size with p.
- 86–127. Isometries preserve upper integers, giving local data. Rational density puts ℚ_p in any subfield closure. In ℂ_p the closure of embedded Ω is complete and algebraically closed, hence contains all of ℚ̄_p by splitting. Deduce density there.
- 128–157. Define open embeddings with prescribed fixer image. Transfer local data across the homeomorphic group equivalence to an open subgroup using finite-extension locality.
- 158–194. InducesPlace also requires equivariance and the right comap. A decomposition element fixes x when its image lies in the base closure, by comparing distances to base points and taking limits.
- 195–228. Take the open subgroup fixing the finite field generated over ℚ_p by the base image. Equivariant restriction lands in decomposition and is injective by density of Ω.
- 229–261. Compactness closes the range. Its fixed elements map into the generated field inside the base closure, so decomposition fixes them. Correspondence gives surjectivity. Invert the compact-to-Hausdorff bijection.
- 262–295. The inverse followed by inclusion is open with range exactly the fixer of the embedded base. Introduce number fields with a chosen embedding into Ω.
- 296–332. IsPadicAt imposes continuity, valuation ring identities and agreement on K. IsCompletionEmb adds compatible action and local Galois data. The pullback place lies over the induced prime.
- 333–369. Transitivity over the rational prime twists any embedding to induce a given A. To upgrade compatible embeddings, use the open decomposition image and closedness of the completion image as a finite-dimensional subspace.
- 370–405. That image contains ℚ_p, so the upper extension is Galois. Density of K shows the action fixes the completion, and every automorphism fixing the image comes from decomposition. Transfer local ring properties.
- 406–437. Read residue size and uniformisers through the identified integers. Pick p inside v and induce A by an embedding. Uniqueness recovers v on restriction.
- 438–468. Extend to the completion by the embedding extension theorem. Equivalent valuations give equality of rings and hence all compatibility data. Introduce separate cocycle lemmas.
- 469–506. A crossed map’s zero set is closed under division. Vanishing on the indicated commutator equates the two product values for Sah’s identity. Expand conjugation under the inverse-value fixing condition and cancel the identity term.
- 507–540. For the decomposition field F choose completion data. Equivariance puts its image among fixed points, defining a map F→K_v.
- 541–575. Compare on K to pull back the completion valuation. Base integers supply every residue. The quotient kernel gives equal residue fields and an old uniformiser witnesses nontriviality for discreteness.
- 576–615. Valuation equivalence transfers the exp(−1) test. Extract local structure, residue count and persistence of base uniformisers, including existence of one in Kˣ.
- 616–652. Equate the predicates selecting ordRat via a common uniformiser and equal values for all others. Lift Frobenius into Γ and transfer the zero-order criterion.
- 653–683. Clear denominators to identify nonnegative order with integrality, using that positive exponents lower the uniformiser value. For base units target the negative discrete logarithm.
- 684–722. Matching valuation with a uniformiser power computes the base order. Compare all rational lower bounds by testing integrality of denominator powers divided by uniformiser powers, invariant under simultaneous translation of place and unit.
- 723–759. Inertia-fixed elements inherit integral order from the local result. For a number field tower identify the lower prime and take the open subgroup U∩D of decomposition.
- 760–795. Identify its fixed field as a set with the upper decomposition field. Compare residue counts to identify f, then evaluate the scaled orders on a base uniformiser to identify e. Inertia containment yields e=1, and D containment gives ef=1.
- 796–844. Extract unramified and relative-index formulas. An open subgroup containing inertia and Frobenius contains their dense products and is closed, hence contains all of D.
## Lib/ClassField/GaloisCohomology/ShapiroCorestriction.lean | 1–405

- 1–49. ProfiniteCharacters supports partial Shapiro and corestriction arguments. H² uses summing function-valued classes without defining a general transfer map.
- 50–88. Precompose characters. For an open normal subgroup with cyclic quotient, compose projection, cyclic identification and ℤ/n embedding in ℚ/ℤ to realize its kernel.
- 89–118. Evaluation at the identity coset is U-equivariant, yielding Shapiro maps on Z¹ and H² after restriction. Define the norm by summing translated values.
- 119–147. Normalize a coset section by correcting its representative of U. An invariant function is determined by its U-fixed identity value, translated by representatives.
- 148–176. For Z¹ recover a primitive at gU as gm−F(g)(gU). The assumed primitive downstairs makes this independent of representative. For H² introduce the section correction t(x,g) in U.
- 177–208. Transport a primitive c of the restricted evaluation by s(x), subtract F(s(x),t) and add F(g,s(g⁻¹x)), evaluated at x. The product rule for t and three cocycle identities cancel to δb=F, proving injectivity.
- 209–238. Any class mapping under Shapiro to a restriction is its constant-function image by injectivity. Summation multiplies by the index. For the projection formula build the invariant function gU↦gw.
- 239–268. Evaluating its symbol at U gives the restricted symbol and summing gives the norm symbol. Zero restriction forces annihilation by the index via β=0. Introduce vanishing for divisible invariants.
- 269–313. On a subgroup fixing r move k from kr to χ by biadditivity, killing the restricted class when kχ vanishes. HoldsCorestrictions requires coboundaries and existence of Shapiro lifts whose sums land in Y.
- 314–343. Swap the two subgroup presentations of an intersection by continuous pullback to transport vanishing. Formulate reduction modulo a subgroup S along normal prime-index steps above W.
- 344–376. For a prime ℓ dividing the order modulo S take a maximal ℓ-subgroup in Γ/W whose preimage kills some α−s. Index annihilation forces ℓ to divide its index, enabling a Sylow enlargement by one power.
- 377–405. Relative index ℓ is the least prime factor in the larger ℓ-group, ensuring normality. Pull back these subgroups and swap restrictions. The step hypothesis contradicts maximality, so the order modulo S is one.
## Lib/ClassField/GaloisCohomology/KummerCyclicClasses.lean | 1–746

- 1–36. ClassSums, ShapiroCorestriction and LocalFields feed semilinear descent, products and cyclic symbol tests on additive field units.
- 37–76. Set explicit continuous degree conventions. Equality on underlying field elements suffices for unit extensionality.
- 77–110. Lift nonzero elements and track action and base embedding. Algebraic closure supplies roots of units for n≠0. Recall Nat.card convention.
- 111–149. Locally constant orbits give unitsModule. Finite sources have finite unit-valued Hom, and algebraic closure gives divisibility. Define the right annihilator for a subgroup.
- 150–180. For ℚ/ℤ-valued pairings right kernel index divides left via finite quotient duality, vacuously for infinite left index. Apply both ways after restricting to L to obtain #L⊥·#L=#B·#(ker b∩L).
- 181–209. Give additive Hom discrete topology. Cartier dual acts by conjugating inputs and outputs. Finitely many input coordinates suffice for continuity.
- 210–238. Equivariant biadditivity and crossed identities yield the continuous cup b(x(g),g y(h)) in H². Specialize to evaluation and state skew symmetry.
- 239–269. Expand b(x(gh),y(gh)). Both cup terms together equal the coboundary of −b(x(g),y(g)), establishing the sign in the quotient.
- 270–300. Use cosets of the preimage of U for semilinear descent. The fixed-scalar fixer hypothesis distinguishes restricted multiplicative characters, so Dedekind independence spans all coefficient tuples by their evaluations.
- 301–324. Send tuples to combinations of translates of y. Evaluation tuples give invariant traces by right invariance and left permutation. The basis tuple at U maps to y, proving span membership.
- 325–360. Normal subgroups give Galois fixed fields by automorphism stability. For n a=x invariant and ξ mod n set up the negative symbol for the Kummer cup.
- 361–391. Multiply fractional carry by n to recover residue addition error. The cochain ξ(g).val·a has coboundary the sum of cup and symbol. Start Hilbert 90 by vanishing on an open normal subgroup.
- 392–423. Twist the semilinear field action by f. Descent places one in the span of invariants, yielding a nonzero fixed x and primitive x⁻¹. State Kummer lifting under trivial modular cyclotomic character.
- 424–456. An nth root’s coboundary is n-torsion, hence fixed. Lift along rootPowHom to obtain a continuous additive character. Different roots differ by fixed torsion and give the same answer.
- 457–492. Identify a closed fixer with the Galois group over the embedded field by tower normality and fixed-field recovery.
- 493–523. For an injective finite character maximize the fractional representative. Adding any nonidentity character value must cause carry. Apply Shapiro H¹ and Hilbert 90 to function-valued cocycles.
- 524–554. For a class vanishing on ker χ factor χ through the finite quotient. Choose γ with maximal carry pattern and record its carry identity.
- 555–584. Shapiro injectivity makes the constant representative δa. Right difference D kills constants, so Da is a crossed cocycle and equals δε by Hilbert 90. The sum of ε is invariant, hence a base unit.
- 585–603. Weight Da by carry and sum by parts. Only two evaluations survive. Reindex the action sum and evaluate δa at γ to give an explicit primitive for the discrepancy from the symbol.
- 604–637. For the converse norm criterion fix a vanishing symbol and reuse the finite quotient, maximal representative, right difference and carry identity.
- 638–669. Given primitive a form z(g)(q)=c(g,g⁻¹q)w−a(g). Hilbert 90 gives z=δη. The identity-supported w minus Dη is invariant with sum w, thus a norm by Shapiro H⁰.
- 670–699. Complete both equivalences. Restriction kills the symbol since χ vanishes on its kernel. A norm gives zero symbol by the projection formula applied to zero.
- 700–727. For finite separable L/K and algebraically closed Ω identify cosets with embeddings of L by injectivity and degree. The sum in additive units is the product computing field norm.
- 728–746. Replace kernel-invariant units by Lˣ via base bijectivity and translate the vanishing criterion to the field norm.
## Lib/ClassField/GaloisCohomology/TateIndexFormula.lean | 1–464

- 1–47. DecompositionCyclotomic supplies cyclotomic fields. Define the rational cokernel/kernel ratio, zero for infinite kernel or cokernel. Outline lattice and prime-order applications.
- 48–82. Compute kernel and quotient sizes for a composite by index towers through im f and ker g. The shared relative index cancels when either map has nonzero ratio.
- 83–109. For an exact sequence factor multiplication on B through the range of (b,a)↦(ℓb−fa,gb). Verify both adjacent exactness relations using injectivity and surjectivity.
- 110–136. Apply the composite formula twice to identify factor ratios with those on A and C. Nonzero A ratio allows multiplication. Commuting scalar maps with any nonzero-index map preserves their ratio.
- 137–167. For finitely generated groups discard finite torsion by this invariance. On the free quotient multiplication by nonzero ℓ has trivial kernel and quotient size ℓ^rank.
- 168–201. With trace of τ equal to identity, averaging maps Hom into invariants and fixes them. Write its matrix using transposed inverse-action matrices tensored with integral lifts of σ(g)τ modulo ℓ.
- 202–230. Induction on powers of projector minus identity identifies the generalized one-eigenspace with invariants. Characteristic polynomial multiplicity counts them. Set up comparison with permutation actions.
- 231–259. Over ℝ both Kronecker sums represent one operator in two bases. Injectivity from ℤ transfers equal characteristic polynomials. State counting under projectivity witness, rank bound and independent permuted real forms.
- 260–287. Lift target matrices entrywise. Descend the action and forms to the free quotient. Independence and rank bound force a finite permuted basis of the real dual.
- 288–310. Descend equivariant maps killing torsion to the quotient. Equal characteristic polynomials give equal invariant counts. Read equivariant maps from the permutation lattice on its basis.
- 311–350. Assume exact C→B→B→C via j, σ−1, s with j injective, sj=ℓ and σ^ℓ=1 for prime ℓ. The norm polynomial kills N=im(σ−1), so transport the cyclotomic association of ℓ with (ζ−1)^(ℓ−1) to N.
- 351–375. For t=(σ−1)|N the composite formula yields q_C=[C:sB]·index(t)≠0. A unit has index one, hence q_N=index(t)^(ℓ−1). Multiply along the short exact sequence to give [C:sB]^(ℓ−1)q_B=q_C^ℓ.
- 376–410. Specialize to stable U in units of a prime-degree Galois extension, V its base preimage. Assume nonzero q_V and lifting of invariant quotient classes. Choose a generator and check norms land in V by conjugate products.
- 411–439. Restrict norm and inclusion. Generator-fixed elements descend to the base by cyclicity. The norm kills generator differences. Plan the reverse inclusion by Hilbert 90.
- 440–464. For norm-one y obtain z with y=z/gz. Its class is fixed, so the lifting hypothesis gives x from the base with x/z in U and generator difference y. Norm on base is degree multiplication, completing Tate’s hypotheses.
## Lib/ClassField/LocalDuality/KummerFiniteness.lean | 1–388

- 1–40. Combine KummerCyclicClasses with Tate index arithmetic. Count n-killed continuous unit cocycles via the local power index and a near-one root lemma.
- 41–71. In the algebraic closure suppose all roots of a−X^ℓ farther than r from one. Each logarithmic derivative summand is strictly below r⁻¹, contradicting the given bound on |a−1|. The case a=1 already supplies a root.
- 72–99. For 0<r<|ℓ| the chosen root z is a unit. Stability keeps each conjugate close, so gz/z is an ℓth root closer than |ℓ| to one. Separation forces invariance and descent.
- 100–132. A nonzero principal ideal is a maximal-ideal power with finite quotient. Pull root separation back through the embedding. Set up integer order on any additive copy of field units.
- 133–166. Powers of a uniformiser determine exponents uniquely, hence order is additive and onto. Split the power-index computation into the order part and a deep unit subgroup.
- 167–197. Choose π. On the kernel of order define V=1+ℓπO and check closure by dividing elements of value one. The strict bound |ℓπ|<|ℓ| lets all such perturbations define units.
- 198–229. Reduction modulo ℓπ shows finite index, and root separation gives trivial ℓ-kernel on V. The defect of (a−1)/(ℓπ) is divisible by ℓ, defining an additive surjection onto O/ℓ.
- 230–259. Its kernel is ℓV by near-one lifting at radius |ℓπ|. Finite-index invariance transfers the ratio to all integral units. Multiplicativity with ℤ gives nonzero ℓ·#(O/ℓ).
- 260–293. Set c to the cardinality of n-torsion in Z¹(Γ,Ωˣ) for n≠0. This counts actual cocycles. Plan to compute by Hilbert 90 and index multiplication.
- 294–325. Coboundary is onto with invariant kernel. Units and their cocycle quotient are divisible, and Ω has n roots of unity. Thus 1/n=n·#(O/n)/c forces positivity and c=n²·#(O/n).
- 326–354. Extract finiteness and exact count. For a finite module plan to record coset values together with all character compositions on a subgroup.
- 355–388. Choose open U fixing Cartier dual so those compositions are U-cocycles killed by #M. The Kummer count over the fixed field makes their choices finite. Character separation recovers subgroup values and the cocycle relation recovers the whole map.
## Lib/ClassField/Local/InvariantMap.lean | 1–352

- 1–42. KummerFiniteness feeds the inverse local invariant. Cancel the nonzero factor ℓ c^ℓ in the prime-degree equation, then use injectivity of the positive (ℓ−1)st power.
- 43–78. For V normal of prime index choose a character with kernel V. The cyclic class theorem represents both split classes by symbols from base units.
- 79–108. Factor symbols through the norm quotient. Local unit ratios and quotient counts give ℓc and ℓc^ℓ, so Tate’s formula makes the quotient prime order ℓ. Any nonzero symbol generates the split classes.
- 109–145. For general open normal V assume β split there with order divisible by the index. In a prime step W≤U multiply β restricted to U by [W:V]. This dies on W and is nonzero, else a smaller positive integer kills β.
- 146–179. Over U use prime-index generation to adjust the multiple and apply the reduction lemma. Start the invariant map with a uniformiser and prescribed unramified characters. A vanishing unramified symbol is a norm of an inertia-fixed element of integral order.
- 180–208. Stability makes that norm order divisible by the kernel index. Character uniqueness gives additivity and testing order one gives injectivity. Split-class generation expresses (χ,w) by the uniformiser, with coefficient congruent to ord(w) modulo the annihilating index.
- 209–241. Transfer normalization to the chosen classOfInvariant. For compatible embeddings with pulled-back ring, prescribed unit order change e and residue exponent f, represent r by a Frobenius value.
- 242–264. Pullback preserves unramifiedness. The new Frobenius maps to the fth power modulo inertia. Mapping carry cocycles transports the invariant unit, so normalization multiplies r by ef.
- 265–306. Package the two order hypotheses together. For open subgroup restriction apply finite-extension data with a base uniformiser to obtain multiplication by the index, hence splitting for index-torsion.
- 307–330. For surjectivity choose open normal W making a given cocycle independent of the second argument there. The image of 1/[Γ:W] splits on W and has exact order the index by injectivity.
- 331–352. The restricted cocycle is the coboundary of its constant identity value. Generation by the reciprocal-index class gives surjectivity. Divisibility of ℚ/ℤ gives surjective restriction.
## Lib/General/Algebra/CartanMap.lean | 1–640

- 1–46. ContinuousCocycles provides discrete modules. Set up a Cartan-map consequence for nonnegative rational functions using dévissage and affine hyperplanes.
- 47–77. Higman projectivity asks for an additive map whose conjugates over chosen coset representatives sum to identity. Trivial action of Q makes this independent of representatives. Commutation with Q is absent from the definition.
- 78–116. Define finite function modules with separate actions and package finiteness, exponent bound, trivial Q-action and injective ρ(z)−m. These pass to submodules by injection.
- 117–154. Pass to quotients by converting injectivity into surjectivity on finite modules. A Bézout coefficient gives a scalar Higman witness for exponent coprime to index.
- 155–189. Induct on module length with normal P whose elements have ℓ-power powers in Q. The trivial module is immediate. P acts through an ℓ-group since Q acts trivially.
- 190–223. The fixed-point congruence and Cauchy supply nonzero P-fixed ℓ-torsion. Its full submodule is stable by normality, meets base hypotheses and leaves a shorter quotient. Pull back a Sylow subgroup for a coprime-index open subgroup.
- 224–256. Obtain diagonal permutation modules by restriction. If z is central modulo U, remove the ℓ-part of its image order by powering to generate a normal prime-to-ℓ subgroup S.
- 257–281. For sets acted on through (G/U)/S, a z-fixed function has values fixed by z^(ℓ^j). On ℓ-killed coefficients subtracting identity gives a power of ρ(z)−1, injective, so all values vanish.
- 282–307. A scalar function with trace one yields a Higman witness by multiplying pointwise by its value divided by #S. Each quotient translation occurs #S times, invertible mod ℓ.
- 308–342. Package the choice of S for all modules and finite sets. Define orbit complements. Reduce values on transitive sets using products with a fixed-point-bearing set X.
- 343–371. Induct on K and then cardinality. Move a point over the base coset so its stabilizer is ≤K. Orbit multiplication makes every value over Δ/K a power of f(Δ/K). A fixed point in X forces a positive exponent and nonnegativity gives one.
- 372–414. Split functions into orbit and complement via an explicit equivalence. Extension by zero and restriction are exact and intertwine on both pieces, including pulled-back actions.
- 415–449. A difference-preserving permutation is translation and its nth power trivial on n-killed groups. Express translation of function inputs on a sum hyperplane by recentering at e.
- 450–476. Subtraction removes the affine shift. Summing translates of evaluation at one recovers the sum of e. Define multiplicativity on short exact sequences.
- 477–520. Value one on Higman modules gives isomorphism invariance via the zero kernel. Dévissage shows restrictions along maps agreeing modulo a normal exponent-ℓ subgroup have equal values, assuming both restrictions qualify.
- 521–549. Compare additive and affine actions sharing the same linear part on a finite ℓ-killed group. Build continuous permutation homomorphisms through the discrete quotient.
- 550–573. Both actions give sections into the group of pairs with prescribed linear part. Their discrepancy lies in the normal translation kernel killed by ℓ. Apply restriction invariance to the common function module.
- 574–609. State the multiplicative criterion and take Δ=(G/U)/S. Apply φ to diagonal function modules. Empty functions satisfy Higman, and the orbit sequence gives multiplication.
- 610–640. Curry functions on the zero-sum hyperplane times Δ/K. Replace by the sum-one affine action where evaluation has trace one, giving Higman and value one. The fixed zero point yields all orbit values one, including the original module at Δ/⊤.
## Lib/ClassField/LocalDuality/DualityInequality.lean | 1–373

- 1–34. InvariantMap and CartanMap support an inequality for orthogonal groups of continuous cocycles and descent from a largest orthogonal pair over an open subgroup.
- 35–60. The kernel index kills each character value, so the corresponding invariant class splits there and is a symbol with a base unit. If every such symbol vanishes, injectivity forces zero character.
- 61–99. Assume index invertible on M and both groups hold corestrictions. Pair z with a Shapiro lift F of a subgroup cocycle. Its H² Shapiro evaluation equals the restricted cup.
- 100–139. Sum the cup to get zero by orthogonality. Lift its Shapiro image via surjective restriction. Index multiplication and injectivity force that image zero. Lift the restricted z back, compare with its constant lift by H¹ and sum. Subtract a coboundary and invert the index.
- 140–175. For trivial ℓ-killed M evaluate dual cocycles on an 𝔽ℓ basis. Each coordinate is a Kummer cocycle and the coordinates determine the map, bounding size by #M^(2+d) for #(O/ℓ)=ℓ^d.
- 176–210. To detect y pair with Kummer differences twisted by each scalar coordinate. The negative symbol identity and character detection kill every coordinate, yielding zero on the M side for trivial action.
- 211–246. Under ℓ-power exponent and ℓ-power action modulo Q reduce by dévissage to this trivial case and extensions. The annihilator count via ℚ/ℤ, zero kernel and coordinate bound give the base inequality.
- 247–282. Dual maps reverse a short exact sequence with left injectivity and middle exactness via extension of maps killing the kernel. Adjunction on cup representatives pairs preimages with opposite images orthogonally.
- 283–312. Multiply induction bounds after splitting each subgroup count by preimage and actual image. Repackage using bundled finiteness. The result is numerical and does not establish perfectness.
- 313–349. For coprime index assume a maximum-product orthogonal pair over U with corestrictions in X,W. Invert the index on M. Finiteness and maximality force mutual annihilators over U.
- 350–373. The same inverse works on the dual. Descend both annihilator containments, using skew symmetry for the reverse direction. The left kernel lies in X, so two annihilator counts give #L⊥·#L dividing #W·#X.
## Lib/PadicHodge/Crystalline/Basic.lean | 1–695

- 1–42. Import DecompositionCompletion and DeRhamPeriods. Work over ℤ_p using Bmax and filters to distinguish global and potential crystalline periods.
- 43–83. OverGp supplies a homomorphism with open image. It need not be injective and no topology on Γ is required. Also provide a bundled group.
- 84–109. Define tensor action on both factors and eventual fixed periods. Admissibility asks that their Bmax-span be everything. The top filter gives crystalline.
- 110–142. crysCocycles consists of functions becoming coboundaries after tensoring. Scalar closure acts on the second factor. The definition does not impose continuity separately. Weil pairs use inverse arithmetic Frobenius, inertia at zero.
- 143–180. Pull back the cyclotomic character and identity-neighborhood filter. Each algebraic scalar is fixed eventually. Define Dpcris and potential crystallinity, global Hodge–Tate tensor weights with χ^(−u), and matrix actions.
- 181–214. For each x impose eventual twisted equivariance on γ-semilinear maps. Algebraic scalars act since eventually fixed. Jumps count finrank over ℚ̄_p, zero if infinite, matched against a multiset.
- 215–244. Choose a Bmax-linear Frobenius agreeing with φ^m s on the period factor and ρ(s) on T for Dpcris vectors. Specification requires existence. Spanning gives uniqueness.
- 245–278. Base-change scalar multiplication to define coefficients. IsKilledBy packages potential crystallinity with vanishing polynomial evaluation, without building a Weil-pair check into the predicate.
- 279–311. Flatness follows by passing through ℚ_p. For an open embedding nearOne is the identity neighborhood filter. Define the fixed local field and its membership test.
- 312–342. Localize a ℤ_p-algebra embedding of ℚ̄_p into ℂ_p and restrict by normality to get a Galois element. Open image recovers identity neighborhoods after pushing nearOne.
- 343–389. Provide linear order instance for tilt ideals. Extend bilinear pairings and transfer compatibility with multiplicative coefficient maps and intertwined operators by two tensor inductions.
- 390–431. Introduce admissibility transfer. Restrict coefficients to ℤ_p. Rational base change ensures Bmax tensor freeness and torsion-freeness. Define periodTensorMap along a coefficient algebra map.
- 432–460. Tensor induction gives semilinearity, commutation with intertwined maps under compatible algebra actions and composition of tensor actions.
- 461–494. To prove spanning test 1⊗x. Eventual intertwining carries fixed periods to fixed periods. Identify p as a unit of Bmax.
- 495–520. For a Tate twist χ^c use τ^(−c) from the imported t-period, a unit after base change because associated to μp.
- 521–548. Iterate Frobenius on the translate of τ to obtain factor p^nχ(g). On pure tensors the twist cancels the cyclotomic factor leaving p^(−nc). Zero iteration recovers the plain group action.
- 549–584. Multiplication by the twist unit at n=0 transports fixed vectors and preserves spanning. Admissibility passes to finer filters by inclusion.
- 585–620. Equivariant tensor images lie in the target period span. Crystalline implies potentially crystalline. Cyclotomic powers twist the trivial case. Pullback admissibility reads as admissibility on the image filter.
- 621–645. For injective toGp and open composite image obtain exact nearOne image equality by push and pull. Potential crystallinity needs only the one-sided inequality and open composite image.
- 646–695. In a finite ℤ_p-basis apply the Galois action coordinatewise then the representation matrix. Fixed entries give multiplication, and semilinear basis expansion matches tensor action.
## Lib/ClassField/Places/TameInertia.lean | 1–534

- 1–43. KummerCyclicClasses and Crystalline.Basic support finite-level tame inertia, p-adic cyclotomic image and degrees of Weil pairs.
- 44–82. For a valuation unit w, inertia makes sw/w congruent to one. If w^n is fixed and n is a unit, root separation forces the ratio to be one.
- 83–112. Ratios of nth roots of a common base unit in kˣ are roots of unity, so inertia multiplies all those roots by the same factor. Iterate to get powers of the ratio.
- 113–137. For nonzero y take the product of inertia conjugates. It is fixed by inertia, so its integral normalized order gives the stabilizer-index power of A(y) as an integral uniformiser power.
- 138–169. If A(x)^n is the uniformiser value then exponent injectivity implies n divides the orbit size. A containing set of size at most n must coincide with the orbit.
- 170–202. Apply to all nth roots of a uniformiser for n>0, obtaining transitivity even without tameness. Introduce an open kernel of index dividing n^M and a deeper root y₁.
- 203–228. If r fixes y₁ but moves a kernel-fixed x, the orbit index of rx−x divides n^(M+1). Normalize by a power of y₁ to get a unit w. Summing inertia errors r^iw/w−1 telescopes to −n since r^n fixes x, impossible for unit n.
- 229–259. Conjugation by Frobenius preserves inertia. If the root stabilizer lies in a kernel, equality of action ratios with a power implies equality of images with that power. Set up the required containment.
- 260–287. Finite image killed by n has size dividing some n^M. For r fixing y lift its ratio on y₁ to an nth root and realize that by t in inertia using transitivity. Then t^n and r agree on y₁, forcing f(r)=1.
- 288–326. A primitive ratio generates every ratio, so its image generates the image. Frobenius conjugation raises the ratio and hence the homomorphism value to the qth power.
- 327–357. Package the stabilizer, generation and conjugation clauses under unit n, open kernel and exponent n. This is a finite-level assertion without an inverse-limit construction.
- 358–394. Over ℚ_ℓ norm discreteness makes ℓ a uniformiser. Integers prime to ℓ are valuation units, so the modular character gives Frobenius action on corresponding roots.
- 395–427. For each prime-to-ℓ root, the condition of being moved by some ℓ-power exponent is closed in the group. Verify on dense Frobenius powers times inertia. Introduce a closed-subset criterion.
- 428–463. Congruences on primitive roots approximate a prescribed natural value in the closed cyclotomic image. For numbers prime to p use inertia transitivity on ξ−1 via its totient power valuation and the bound on primitive roots.
- 464–503. Weil pair degrees add under products and scale under powers by inverse Frobenius rules. Compare cyclotomic values at a larger prime to force q=p^m for the same inverse.
- 504–534. Inertia fixes roots of order prime to p by the q=1 case. For positive f, p^f−1 is nonzero and prime to p.
## Lib/GaloisRep/Main/Defs.lean | 1–324

- 1–39. Chebotarev and SplitHecke support weights, spherical eigenforms and a filter detecting dense geometric Frobenius data.
- 40–77. Encode weights by column counts and determinant powers at infinite places. The jth eigenvalue enters degree N−j with sign (−1)^j and q^(j choose 2). Require maximal compact invariance and all Hecke eigenrelations.
- 78–104. IsEigenform requires nonzero and eventual splitting with prescribed polynomials for prime norm. IsSphericalOff includes level invariance and tests split places away from S and its conjugate. Labels use reduction-kernel invariance and a nonzero weighted sum.
- 105–144. At embedding σ compute jumps by determinant exponent, tail column sum and shift, reflecting about (N−1)/2 on the chosen CM type. Extract polynomial coefficients by the single matching index.
- 145–179. Zeroth Hecke acts identically on spherical vectors, forcing leading coefficient one for nonzero f. Nonnegative tail sums decrease weakly and the index shift decreases strictly, giving distinct jumps.
- 180–218. Bundle prime norm place, valuation above it and geometric Frobenius with arithmetic inverse. Each nonempty open set must admit a nonempty open part where all matching data satisfy the condition outside finitely many places.
- 219–260. Shrink twice to prove intersection closure. Refine by proximity to g for continuous limits. The place projection tends to cofinite, transferring eventual assertions.
- 261–291. For an open embedding push a suitable open part forward and exclude the finite image of bad places. If the open set misses the range the lifting requirement is vacuous.
- 292–324. Chebotarev on the inverse open part gives an arithmetic Frobenius outside exceptions, proving density for the geometric property. All neighborhood refinements are therefore nontrivial.
## Lib/PadicHodge/BlochKato.lean | 1–898

- 1–45. FixedRatios and HodgeTateJumps support lattice Bloch–Kato cocycles. Outline admissible extensions, reduction with corestrictions, ranks and special vanishing.
- 46–88. Work with Z_f as functions becoming Bmax coboundaries. An equivariant ℤ_p-linear map transports their period witness by tensoring.
- 89–130. Ordinary coboundaries use witness 1⊗x. For free T tensor injectivity reflects the crossed equation. Nonzero ℤ_p scalars invert in Bmax and are fixed, yielding saturation by division.
- 131–168. Seek Hodge coordinates for finite free potentially crystalline T, changing the action to coordinatewise Galois action and the positive period lattice to filtration steps −k_i.
- 169–199. For a near-one fixed vector choose an open subgroup fixing it through toGp. Semilinear descent over algebraic scalars puts it in the span of global invariants. Imported potential spanning thus gives global spanning over BdR.
- 200–236. Choose an invariant invertible matrix and adapt to Hodge form W diag(t^k). Reduction identifies jumps. The inverse matrix intertwines the action and carries the positive lattice to the indicated filtration by invertibility of W over BdR⁺.
- 237–278. Define the triangular extension T×C from a linear family of crystalline cocycles. For each 1⊗(l,x) subtract the included 1⊗l plus period witness for x. The remainder is fixed and the inclusion already lands in the admissible span.
- 279–305. Restriction to T injects Hodge–Tate forms in nonzero weight. A form vanishing there has values fixed under a nontrivial twist near one, hence zero by Tate’s theorem and open image.
- 306–346. Take a Hodge–Tate frame of the extension by one trivial coordinate. Its final column formulas for c(g) are continuous near identity and vanish there in the T rows. Simultaneous coordinate norm bounds give p^m divisibility.
- 347–384. For finite free T compute [T:p^mT]=(p^m)^rank by quotient base change and ℤ_p reduction.
- 385–424. Define the root map from ℤ_p/(p^m). Any additive map with p-power-killed image in units intertwines the cyclotomic scalar and Galois action. For open embedding j the near-one bound makes such bounded-exponent reductions locally constant by the crossed relation.
- 425–469. Equivariant q with kernel p^mT gives a reduction into continuous Z¹. Choose pointwise quotients for zero reduction. Saturation upgrades them to a crystalline cocycle, identifying the kernel with p^m Z_f.
- 470–498. For compact Γ and surjective q lift coboundaries directly. Normalize coset representatives s and build the Shapiro lift of y on U by s(x) acting on y(s(x)⁻¹ g s(g⁻¹x)).
- 499–525. The correction factor obeys the product rule and evaluates to g on U at its own coset. Sum translated period witnesses and reindex to realize a crystalline lift of the sum, proving HoldsCorestrictions.
- 526–558. Rank of a preimage adds kernel rank to rank of the target intersection with the image. Submodules differing by a torsion quotient have equal rank.
- 559–592. Apply θ to a BdR⁺ coboundary with rational entries. Integral action matrices and isometries uniformly bound coordinates, so one p-power clears all denominators. Separation and torsion-freeness upgrade finite rank of Z_f to finite generation.
- 593–620. Frobenius fixes ℤ_p. Entries fixed by Frobenius in Bmax and represented by a BdR⁺ coboundary are rational p-adic numbers by the period result, then uniformly integral after scaling.
- 621–651. In coordinates D is the Bmax coboundary. Its preimage of lattice-valued functions has rank rk Z_f+rk ker D by coordinate compatibility and injectivity. Introduce the second comparison via Frobenius and filtration.
- 652–681. Write Φ(y)=(φy−y,Ny mod P) with P the transformed positive lattice. The imported fundamental exact sequence applied coordinatewise gives surjectivity and kernel ℚ_p^ι.
- 682–710. Modulo P the fixed field coordinates retain precisely negative jumps. Compare kernels with projection onto those indices and compute the preimage rank. Choose a Hodge basis for the main rank formula.
- 711–746. Compare A of integral coboundaries with B requiring invariant φy−y and Hodge coordinates over the fixed field modulo P. Coordinate descent gives fixed-field representatives modulo filtration. Frobenius commutes with D.
- 747–770. Integral entries give A≤B. Conversely remove the fixed-field part to express Dy over BdR⁺ as a coboundary. Frobenius fixes its entries, so bounded denominators put a nonzero multiple in A.
- 771–799. Embed ker D into fixed-field coordinates using zero filtration submodule, ensuring finite rank for cancellation. The equal ranks yield rk Z_f=d+[Gp:im j]·#negative jumps with multiplicity. Transfer finite generation to R.
- 800–835. Strictly positive jumps exclude invariant vectors by the jump of a trivial line. Coboundaries then inject and have full rank since no negative jumps occur, so each crystalline cocycle is torsion modulo coboundaries.
- 836–867. For action χ^(−a) and a=0 test scalar forms. The witness y has invariant φy−y. Use a scaled Witt representative and solve φx−x in Ainf. Invariance modulo BdR⁺ writes y as an integral period plus an algebraic scalar.
- 868–898. The scaled y minus x is Frobenius-fixed and in BdR⁺, hence rational. Inertia acts trivially on Witt residues, forcing scalar cocycle values zero there. For a>0 positive jumps and torsion-freeness force vanishing wherever the action is identity.
## Lib/ClassField/LocalDuality/CrystallineDuality.lean | 1–856

- 1–31. Combine representation definitions, test category, BlochKato and regularity for lattice classes, pairings and an index bound.
- 32–70. Recall period filters, inertia and jump multiplicities. Local Tate duality enters as an inequality for ℓ-power actions and a divisibility by descent given a maximal orthogonal pair. Neither perfect cohomological duality nor Euler characteristics are invoked.
- 71–111. Bundle free finite O-modules with compatible ℤ_p action and representation. Define Tate dual via the cyclotomic action on O.
- 112–147. InClass requires admissibility for nearOne ⊔ F, allowed nonzero jumps per embedding and polynomial annihilation conditional on K and inertia. Restrict filter to infer potential crystallinity. Tensor uses diagonal action.
- 148–179. Pairing records an O-linear ψ on Y⊗L with coboundary p^m c for crystalline c. Compose with a ℤ_p-functional and reduce. Cup uses a(g), g·c(h) and the root map into units, testing membership in B².
- 180–216. cupOrthogonal tests arbitrary functions against crystalline cocycles of every allowed Y and every pairing. Scalar closure moves scalars across the tensor. Relative length zero means full inclusion. The exponent property is monotone.
- 217–253. For the extension by the twisted dual, p^m λ+oψ transforms equivariantly by the coboundary identity. Evaluate at (0,1) and reduce to prove cyclotomic equivariance modulo p^m.
- 254–280. Finite coefficients give finite lattices over ℤ_p. Cyclotomic powers χ^c satisfy the class with sole allowed jump −c and empty K. Duality reflects jumps by u↦−u−1.
- 281–318. Over a domain descend class conditions via jointly injective equivariant maps to a finite family. Evaluation gives dual admissibility with inverted inertia argument and reflected jump sets.
- 319–351. Transfer admissibility through the spanning bilinear tensor map. Multiply Hodge–Tate row identities via Kronecker products to put jumps in the sum set, initially dropping polynomial constraints.
- 352–378. For monic q,r over ℤ_p killing inertia on each factor form multiplication by the tensor of roots on AdjoinRoot q⊗AdjoinRoot r. Its characteristic polynomial has the required degree bound. Duality inverts s.
- 379–405. On pure tensors evaluate remainders at linear Frobenius on each side. Compatibility of powers transports Cayley–Hamilton to annihilation on periods. Switch to the local ℓ-adic setting.
- 406–444. The ℤ_ℓ-dual D of the integer ring R is finite torsion-free over R by divisibility of a nonzero base scalar by each nonzero ring element. Tower ranks give D≃R. A generator pairs the R-dual perfectly with L via an explicit inverse.
- 445–474. For a perfect twisted ℤ_ℓ-pairing b the dual jump multiset is reflected by u↦−u−1. Exactly one member of each pair is negative.
- 475–506. Apply both crystalline rank formulas to obtain product of indices (ℓ^m)^(d(2+n)) for d the ℤ_ℓ-rank and n the image index. Descend the pairing along q using roots of unity.
- 507–529. The dual reduction kernel consists of forms divisible pointwise by ℓ^m. Injective multiplication gives a linear quotient form. Count characters using enough roots of unity to get surjectivity.
- 530–564. Extend the root map along multiplication by nonzero l by divisibility of the target. Its image is killed by ℓ^(v(l)+m). IsCupOrthogonal requires a continuous cocycle and some function lift whose cups against H are coboundaries.
- 565–605. Twist by opposite powers ±N of χ preserving b. N=(a+1)#Perm(V) preserves q and shifts all dual jumps over U above zero by the bound a.
- 606–636. Positive dual jumps make l c a coboundary of y for some nonzero l. Division via E makes g↦E(b(y,w(g))) a continuous cochain with the desired cup as differential under open embedding.
- 637–669. The kernels of reduced crystalline cocycles turn the product of indices into a product of range sizes. The local integers modulo ℓ have cardinality ℓ^n by the fixed field degree.
- 670–702. Factor the kernel intersection index to bound range cardinality by divisibility. Test dual reduction on q(g y) and use cyclotomic equivariance of roots to obtain Cartier dual equivariance.
- 703–738. For arbitrary dual cocycle subgroup Y seek #Y⊥·#Y dividing #V^(2+n). Choose open normal Q fixing V, then open Sylow preimage U of ℓ-coprime index. Twist while preserving both reductions.
- 739–769. Over U the two twisted crystalline images pair trivially by positivity. The imported bound for ℓ-power action and the exact range product prove maximality among orthogonal pairs.
- 770–801. Descend by coprime index with both HoldsCorestrictions witnesses, then substitute the global range product. State the relative index bound conditional on orthogonality for both S and the crystalline image A.
- 802–830. Reduce H intersected with dual crystalline cocycles to Y. For either subgroup a lift giving trivial cups annihilates Y by equivariance and cup flip up to sign. Hence A⊔S maps into the annihilator in the ambient function space.
- 831–856. Express # (A⊔S) as #A times [S:S∩A]. Annihilator divisibility and the dual image index bound sandwich the product. Cancel nonzero #A·#Y to conclude [S:S∩A] divides [Z_f(L′):H∩Z_f(L′)].
