## Lib/GaloisRep/Main/LocalConditions.lean | 1–529

- 1–44. Imports jumps and regularity. Local clauses use a chosen place of Ω. The period condition concerns the linear Frobenius for a Weil pair.
- 45–81. A matrix homomorphism need not be continuous. The local datum couples a field embedding to an open embedding of decomposition groups. Restrict to column vectors.
- 82–113. Away from ℓ distinguish all inertia from inertia near one. For each local datum distinguish crystalline from potentially crystalline. Test polynomial annihilation on matrices or all corresponding Weil pairs.
- 114–152. Compare multiplicities at the complex embedding using g⁻¹. Occurrence ignores multiplicity beyond positivity. Spherical means goodness, jump relation and killing at every geometric Frobenius above w.
- 153–194. The Frobenius congruence is closed since integers are open and the ultrametric open ball is closed. Extend from the dense embedding and use equivariance.
- 195–233. Specialize q=1 for inertia. Equivariance identifies cyclotomic characters. Multiplication by a split injection has zero kernel.
- 234–273. Surjectivity of c transports decomposition membership. Applying the inertia congruence to cx gives inertia at the pulled back place and one can restrict φ.
- 274–322. The induced local map for e∘c agrees on a dense image with the composite. Its openness gives local data and the near-one filter maps onto its counterpart.
- 323–362. Intertwining on a neighborhood gives eventual local equivariance. Apply imported admissibility descent to the singleton family P with left inverse, then transport filters.
- 363–393. Killing asks for equivariance also at s, so join near-one with pure s and transport the linear Frobenius through the injection.
- 394–425. Both inverses allow a mapped basis. Jump base change and equality of the near-one Hodge–Tate map spaces preserve dimensions. Pullback preserves the unit condition.
- 426–448. Openness of φ lets one test inertia near one through φ. Sandwich r′ by P′ and P there and apply potential crystallinity descent at ℓ.
- 449–471. Compatibility c∘i identifies the restrictions of embeddings. Substitute the jump equality into the prescribed relation.
- 472–495. At s in S polynomial evaluation respects the intertwiner, then P′ cancels P. At ℓ use the corresponding pulled back Weil pair.
- 496–529. Bundle the one-way conclusions. Jump transfer needs PP′=1 and polynomial transfer needs membership in S.

## New/Congruences/LocalLoss/Basic.lean | 1–661

- 1–65. Sets up admissible parameters, chosen CM type and the cocycle relation approach to loss at ℓ.
- 66–100. Require a single lift index across embeddings for the low or high alternative. Bound the small count times k by rm and the negative count over a conjugate pair by r.
- 101–129. Splitting signs turns proximity to high weight into a lower bound on magnitude. Loss is vℓ of (2b)! times the interval product raised to h³. The unit adds b vℓ(M) and scales by 10⁶m/k.
- 130–166. Extend e to the conductor field. Fixing the generating root fixes the extension by a power basis, hence e(E).
- 167–188. The CM sign determines the image of √−d and whether to invert the root of unity for the selected embedding.
- 189–220. Compare the two signed root values using the class k of the place ratio and transport to the local field by g′ι.
- 221–244. Raise to ℓᵃ, use primitivity to obtain exponent divisibility, then cancel ℓᵃ modulo m where coprime. Multiply by the second sign to obtain ss′ℓⁿ.
- 245–278. Two such ratios modulo the prime-to-ℓ part would contradict the data’s sparsity for an intermediate b-place on a short arc when ℓ≤kt.
- 279–321. For ℓ dividing q₁ opposite signs exchange x=(1+√−d)/2 and 1−x. Equal norms and product divisible by ℓ force both below one, impossible since they sum to one.
- 322–342. Otherwise a conductor prime equals d. Opposite signs would imply −dⁿ=1 modulo q₀ because both b-classes are −1, excluded by the parameters.
- 343–384. Ribet cocycles obey the cocycle law and every finite linear dependency among families of matrix differences. Bilinearity closes the submodule.
- 385–420. Write L and C for combinations of differences and values. Thicken the graph by a^(k+1) times all matrices for an Artin–Rees index k. Shifting h to gh minus g gives equivariance.
- 421–440. If the first coordinate vanishes, Artin–Rees puts Lθ in a·range L. Kernel inclusion forces Cθ=0 modulo a. A single generator supplies each required point.
- 441–470. Option indices select the main matrix or a singleton inverse cyclotomic power e, starting at zero.
- 471–514. Choose a chart above v via a valuation pullback. Define the coefficient embedding and the integral local crystalline cocycle module.
- 515–545. Extend local relations by zero and take their union. Colength measures the quotient by the intersection of all local compliance conditions after restriction.
- 546–584. Extend each coefficient embedding algebraically to obtain g. Local twist action is cyclotomic to the power −c by equivariance.
- 585–607. Two embeddings agree iff gg′⁻¹ fixes eE. Inversion identifies left cosets with fibers so the index counts distinct embeddings.
- 608–633. The norm test for place membership is Galois invariant, so equality of complex embeddings forces equality of the underlying finite places.
- 634–661. Disjoint chart ranges turn sums over places into a subsum over all complex embeddings.

## New/Congruences/LocalLoss/CrystallineCocycles.lean | 1–649

- 1–62. Imports cup orthogonality bounds. Use normalized length with O/ℓ of length one and package the matrix lattice.
- 63–96. For potential crystallinity and prescribed jumps choose representatives for coefficient and place embeddings. Restriction to ℤℓ adds the coefficient jump multisets.
- 97–128. Left translation permutes coefficient embeddings and right translation permutes place embeddings. Count their joint sum in two orders, count negatives, apply the imported rank formula and cancel the coefficient degree.
- 129–154. The negative count is at most the rank over ℤℓ. Positive index and rank descent give a cocycle rank at most twice index times lattice rank.
- 155–170. A cup exponent k gives a surjection from reduction modulo ℓᵏ onto the defect quotient. The tensor and basis descriptions cost normalized length k times cocycle rank.
- 171–209. The factorial contributes at least ⌊2b/ℓ⌋ to loss v. A multiple in the extra interval contributes at least h³.
- 210–237. Use log ℓ≥1/2 for integer logarithms. Any nonzero multiple near zero or signed windows must have absolute value ≥ℓ, reducing exclusion to the b interval.
- 238–266. Size hypotheses force separation of Q, h, G and b, and room for the width and shift. Few low jumps bounds negative support away from zero and central multiplicity by μ.
- 267–289. The chart reads thickness and sign on thick embeddings, everywhere for ℓ>Q. It controls degree, ramification, sign alternatives and forbidden triples.
- 290–328. Unite jumps with the same letter and zero. If a thin embedding cannot be read, ℓ≤Q and the wider low interval absorbs both its windows.
- 329–356. Bound the different by a logarithm plus one. The sum of depth costs fits K since h²K exceeds 2(b+δ) and b dominates Gh³.
- 357–393. For small ℓ set J=⌊logℓ h³⌋. Consecutive powers bracketing h³ give both the depth budget 2K and the far-window separation.
- 394–413. Check either unramified separation or constant signs. Translate Frobenius to powers and apply the imported sparse estimate, enlarging to 10⁴K(J+1).
- 414–454. For ℓ>Q and v≥h³ derive depth limits Kℓ² and Kℓ and width ≤K. The arbitrary-pattern estimate has logarithmic overhead absorbed by Km since K≥1.
- 455–468. For v<h³ derive ℓ≥9G. Exclusion near b then excludes multiples near both shifted windows.
- 469–505. The remaining estimate uses an unramified chart, opposite far windows, the gap and either few low jumps or nonpositive low U′.
- 506–536. At length 2(v+1) apply the imported vanishing and length estimates. With few low jumps and v≥⌊h/5⌋, replace width plus one by K and the low cost by 6μv before normalizing.
- 537–546. Otherwise the negative support avoids the short interval or U′ is nonpositive low. The defect vanishes.
- 547–585. State the combined bound, index times y with y at least 10⁵(rank·⌊2v/Q⌋·m+μv), conditional on the chart and jump data.
- 586–620. Extract factorial, interval and floor inequalities. Transfer both signed windows to letters and budget any exponent 10⁴Kx with x≤m.
- 621–649. Use sparsity for small primes and arbitrary patterns for large primes with large loss. Otherwise the interval has no multiple, e=1 gives f=index, and the direct gap estimate applies.

## New/Congruences/LocalLoss/CrystallineDefect.lean | 1–669

- 1–56. Specialize the local estimate to summands. The far window starts at b or offWeight plus iΔ+h−2D.t.
- 57–99. Low jumps and the string fit radius h². High jumps sit inside the far interval with a D.t margin, so duality u↦−u−1 fits the opposite interval with low radius h²+1.
- 100–125. Multiset induction charges each central dual jump once to |u|≤2h². An action on a primitive root determines the action on all roots of the same order.
- 126–149. In an unramified chart equal letters imply the quotient fixes constants and θz=−ℓ, hence belongs to the completion group and yields equal embeddings.
- 150–165. Strip the ℓ-part from a Frobenius-fixed primitive root. On what remains Frobenius raises to ℓᶠ, giving order dividing ℓᶠ−1.
- 166–205. Transfer both letter powers to this stripped root. Each logarithmic spacing is at most 12 times the tower exponent, so the short-arc exclusion applies.
- 206–246. Choose a chart and eventually a primitive letter. Conductor primes are small by the data. Away from them inertia fixes E and the chart is unramified.
- 247–277. Define thick by existence of a b-place witness. Bound e by the embedding count. Choose the sign from any b-place at conductor primes, otherwise from a representative of the letter.
- 278–302. At conductor primes the sign choice is constant. Else primes through seven are excluded. Apply spacing. Congruence ℓ≡1 modulo the conductor makes the completion map onto.
- 303–342. Main jumps have magnitude ≥h/2. At a level prime the valuation of M is at least one, so the b term pays twice the tame exponent even after dividing by D.t.
- 343–378. Relax both floors and use x≤D.t to bound the crystalline cost by 3·10⁵ρmv/(kx), covered by the defect unit times ρ/x.
- 379–415. An adapted class has tame or crystalline data and only realized jumps. The data’s magnitude comparisons imply the size inequalities for i≤m.
- 416–449. Negative allowed jumps come from the main component. Actual dual jumps correspond to −u−1. Separation and the multiset bound give at most ⌊rm/k⌋ low dual jumps.
- 450–486. For a character the dual jump −c−1 is low and negative. The tame estimate uses inverse inertia conditions on the dual and fixed signed windows.
- 487–514. Verify the prime exceeds the required window and degree costs, then use surjectivity and the imported tame cup exponent to bound normalized defect.
- 515–549. State uniform eventual control over adapted classes with divisor x equal to one on the main component and D.t for each character.
- 550–581. Choose Galois lifts of coefficient embeddings to read all jump counts. Form opposite windows and dualize the class using inversion.
- 582–605. At level primes there is one embedding. In the crystalline branch filter the dual window down to actual jumps and transport chart conditions through the chosen lifts.
- 606–621. Invoke the size theorem. Use few low jumps for the main component and the nonpositive interval for the characters. Dual rank is unchanged.
- 622–669. Repackage the class hypotheses separately. The coefficient threshold precedes the choice of lattices, class and component.

## New/Congruences/LocalLoss/LocalLattices.lean | 1–273

- 1–47. Goal is to transfer local clauses to integral lattices and encode tame inertia by polynomial tests.
- 48–85. Lift roots via Teichmüller representatives over an unramified ring of rank a≤r. Multiplying their minimal polynomials gives degree ≤Nr and the lcm exponent also kills all roots.
- 86–117. Restrict to the decomposition group. Compose coefficient inclusion with the conjugating matrix to get a semilinear injection sending standard vectors to a basis and intertwining actions.
- 118–152. Apply singleton joint injectivity to descend admissibility and Weil-pair annihilation. Semilinearity relates Q to its scalar extension.
- 153–176. Outside level, ℓ and M use goodness at a unit to deduce trivial inertia. Fix the complex embedding from the chart.
- 177–197. At places over M take bottom filter and common polynomial tests. Else take top. Define jump support by a chosen coefficient lift.
- 198–219. Base change along the injection identifies all local multiplicities with τ at the corresponding complex embedding.
- 220–255. Over M use potential crystallinity, elsewhere crystallinity. Nonzero counts give support and the universal polynomial condition specializes to R.
- 256–273. Bundle jumps for every g with membership in the chosen lattice class.

## New/Congruences/LocalLoss/TateDualBound.lean | 1–272

- 1–50. Compare reductions of crystalline cocycles with the larger set satisfying all their linear relations. The cost is controlled by cup orthogonality on the Tate dual.
- 51–73. Coming from a class allows any member Y and an equivariant map into the finite target. The reduction kernel is ℓᵐ multiples coordinatewise.
- 74–100. A linear lift equivariant modulo ℓᵐ has difference divisible as a linear map. Evaluate its quotient against the dual. Saturation gives a crystalline cocycle whose multiple is the evaluation coboundary.
- 101–137. Choose a functional making evaluation perfect over ℤℓ. Reduction is onto, has the prescribed kernel and commutes with the action.
- 138–150. Continuity after reduction follows from potential crystallinity. Applying this to a coboundary plus a constant verifies continuity of the action on the discrete target.
- 151–168. Projectivity lifts the equivariant map linearly. Its divided coboundary makes the evaluation form a tested pairing, proving cup orthogonality for every class image.
- 169–181. Both class images and reductions of L satisfy the orthogonality condition. Imported local duality gives relative index divisibility and hence the length inequality.
- 182–209. Restrict the thickened graph from Basic. Injection into matrix families implies torsion freeness, allowing its use as a lattice.
- 210–232. Columns are jointly injective, giving class membership. A scaled identity produces a coboundary equal to the scaled graph cocycle. Saturation and second projection recover the restricted input.
- 233–256. Assume class membership for all source lattices and the target and an open embedding. Test restrictions of global Ribet cocycles.
- 257–272. Pass to the image under restriction. Actual reductions satisfy all relations, so the quotient by compliance costs at most the quotient by reductions, bounded by dual defect.

## Lib/Cyclotomic/Kolyvagin/ReciprocityComponentBounds.lean | 1–1168

- 1–65. Study odd inverse-character cocycles, with separate all-prime annihilation and large-prime detection goals. Reciprocity pairs them with the exponent e+1 character.
- 66–113. Extract local constancy, cocycle rule and zeros. Fixing Nm-th roots makes both character directions trivial on m-torsion.
- 114–153. The zero subgroup is open. Killing a cyclotomic kernel kills commutators, so Sah’s identity constrains visibility. Imported unramified finiteness applies outside Nℓ.
- 154–182. Realize a≡1 mod N by inertia at ℓ and separate the ℓ and prime-to-ℓ parts of N to remove ψ. Off ℓ use the component condition.
- 183–204. The commutator with inverse inertia belongs to the local splitting set. Sah then shows aᵉ−1 kills x on decomposition over the Nm field above ℓ.
- 205–231. Conjugation σ⁻¹φσ contributes uᵉψ(u) for split φ. An involution fixing the roots has value killed by two.
- 232–273. Index the places over a split prime by units modulo Nm. Stabilizers give injectivity and transitivity over the rational prime gives exhaustion.
- 274–301. The weighted Artin law requires y fixed over the cyclotomic field and a unit times an inertia-fixed mth power away from ℓq unless x vanishes there.
- 302–330. Descend y, compare orders using splitting and test the target by every additive character into ℚ/ℤ. Scaling x by 2(aᵉ−1) gives an m-torsion character there.
- 331–356. Two kills archimedean contributions and aᵉ−1 kills those over ℓ. Off ℓ inertia vanishes. Conjugation supplies Frobenius at each indexed place.
- 357–391. Principal idele reciprocity leaves just the weighted orders. For the dual cocycle use Hilbert 90 on coordinates, since both the values and their root images have trivial action over the Nℓ field.
- 392–421. Weighted sums killing a nonzero element lie in the maximal ideal. Summing reconstructed coordinates equates a maximal-ideal multiple of z with φ(Nℓ)z. The difference is a unit.
- 422–457. To force κτ=0 from a nonzero scaled Frobenius value use a basis of O·κτ over the prime field and record inertia on an ℓth root of q.
- 458–479. Extend coordinates to additive maps, choose Hilbert 90 primitives and apply reciprocity to their ℓ multiples. Away from the exceptions inertia fixes the primitives.
- 480–510. Subtract the conjugate primitive from the order times the chosen root. Inertia moves this by a principal unit and an ℓth root, forcing equal coordinates. The extra u supplies exponent e+1.
- 511–554. Two proper subgroup intersections cannot cover the cyclotomic kernel. Imported Chebotarev gives a split Frobenius outside both. Define vanishing above a prime on every decomposition group.
- 555–590. Split the floor sum into units and ℓ-multiples. The latter scale the previous level by ℓᵉψ(ℓ), and remaining terms have zero character.
- 591–635. Oddness and reindexing by negation give twice the unit sum modulo ℓⁿ, with trivial quotient at n=0.
- 636–669. Use a common Stickelberger multiplier at neighboring levels. Since e>0 the lower-level error gains an ℓ and the Euler factor is a unit. The difference sum divides (a^(e+1)−1)X in the quotient.
- 670–696. Nonvanishing of 4X²z would expose 2X²z on a split Frobenius via conjugation and Chebotarev. Choose a with both power differences dividing X as a product.
- 697–724. An imported Jacobi family gives an invariant element that is a unit off p. Its conjugate orders equal the floor differences in Artin reciprocity.
- 725–741. Multiply the weighted relation by the divisibility quotient and remaining factor of X. This kills 2X²z at the selected point, contradicting its choice.
- 742–788. Prime-to-ℓ integers give units. For ℓ>N use totient multiplicativity and CRT with a primitive residue. The stronger threshold ℓ>N+e+3 makes both power differences and two units.
- 789–835. At a split prime inertia vanishes. On ℓ-torsion vanishing at one Frobenius propagates by conjugation, then openness gives every decomposition group there.
- 836–863. Failure of m-point detection supplies a cocycle zero at Frobenii for any ≤m split primes. Its last nonzero ℓ-power multiple has order ℓ and vanishes above them.
- 864–902. If that cocycle is visible above one more split prime, mod-ℓ reciprocity removes that prime from the dual cocycle’s allowed ramification.
- 903–942. Excess divisibility of nonzero X would make ℓ divide its coprime part. Establish finiteness of both spaces and visibility of nonzero components using oddness and invertible two.
- 943–984. Choose one simultaneous Frobenius per eligible pair to get a finite set Q. Unramified dual cocycles vanish on inertia at split primes.
- 985–1028. A tight set permits no new ramification of dual ℓ-torsion. The removal lemma preserves tightness after insertion of a prime detected by the component.
- 1029–1057. Descend in i for |S|≤i with {p}∪S tight. At i=m the coefficients are killed. The induction goal is unramifiedness of ℓⁱκ(S) off ℓ.
- 1058–1084. Nonzero y=ℓ^(i+1)κ(S) would be visible by the unit at γ. Find w zero above {p}∪S and a prime detecting both, necessarily new and preserving tightness.
- 1085–1094. Induction for the enlarged set forces inertia vanishing where the Kolyvagin relation reads y at Frobenius, a contradiction. Tightness now applies at i.
- 1095–1126. Assume detection fails at m=vℓ(X)+1. Choose the auxiliary units, inertia element γ and finite simultaneous detecting set.
- 1127–1152. Choose a split auxiliary p detecting nonzero ℓ-torsion so {p} is tight. Imported Kolyvagin system existence and descent force κ(∅) unramified there.
- 1153–1168. The system’s value relation and unit at γ give zero floor sum. Then ℓᵐ divides X, which would make ℓ a unit killing nonzero torsion.

## Lib/Cyclotomic/OddSha.lean | 1–681

- 1–49. The finite-level object is a module of cocycles. Its comparison with classical Ш and characteristic-ideal equality are outside the result. Separate class-number, annihilation and detection inputs.
- 50–90. Detection will control length. Count places above ℓ via primes over (ℓ), bounded by extension degree.
- 91–115. Degree ≤M and a discriminant bound give a class-number estimate. Together with the imported idele index estimate obtain 2^(M³+5M²+M).
- 116–143. Each generator factor contributes at least two to a dividing product. Add φ(M) coset tests and use M=Nℓ²≤y⁵ to fit y²⁰.
- 144–172. Fixing Mth roots makes the inverse cyclotomic twist trivial on M-torsion. Pass an off-ℓ valuation to E.
- 173–206. Seek detectors independent of coefficient ring, precision and twist. Embed the Galois group of the totally complex Mth cyclotomic field into that of E.
- 207–229. Combine section values with imported detectors for homomorphisms. Induct on a killing ℓ-power, applying induction to Mz to get Mz=0.
- 230–256. Restriction is now additive and unramified away from ℓ. Homomorphism detection kills it, then coset representatives kill the entire cocycle.
- 257–292. Given a generator modulo cyclotomic kernel, keep the kernel part of each test. A closed zero subgroup containing the generator contains all remaining factors.
- 293–344. For twist zero, the local condition gives inertia vanishing also at ℓ. Evaluate everywhere unramified homomorphisms at points with annihilator product dividing the class number.
- 345–368. Compare a conjugation-invariant sum at g and cgc. If it equals φ(N) times the conjugate difference of odd x then 4φ(N)x=0.
- 369–402. For positive exponent conjugated local elements lift to local zeros of x, transporting inertia or the decomposition condition and trivial cyclotomic character.
- 403–444. With enough roots, normalize coset lifts at one and lift conjugates of the commutator cgc⁻¹g⁻¹ into the Galois group of E.
- 445–475. Cyclotomic triviality on these commutators yields an additive difference. The weighted summand depends only on the coset. Permuting cosets proves the inverse-character cocycle rule.
- 476–505. Local vanishing follows by taking differences of conjugate zeros. If odd components vanish all terms are invariant. Orthogonality keeps only t=1 and gives the 4φ(N) conclusion.
- 506–527. Bound each factor 16φ(N)Xₑ² by 2^(4y⁶), then the powered product by 2^(4y²⁷).
- 528–549. Apply character splitting to 4X²z. Component annihilation kills its odd terms so 16φ(N)X² kills z.
- 550–583. Evaluation at ≤k detecting points for m-annihilated cocycles costs at most the valuation of mᵏ. For ℓ≤y² use the y²⁰ detectors above.
- 584–621. For larger primes pull back each odd component’s detectors over all unit representatives. At most y choices each of unit and character and ≤y¹⁸ point slots suffice.
- 622–633. Vanishing at those points gives 4φ(N)z=0. Coprimality with ℓⁿ forces z=0.
- 634–664. Choose imported positive Stickelberger bounds for all positive exponents. Multiply the powered product by the class number for one nonzero integer independent of prime and precision.
- 665–681. At zero use the class number factor. For 0<e<t apply divisibility by the corresponding powered factor and split at y².

## New/Congruences/FirstOrder/TateTwistCocycles.lean | 1–299

- 1–57. Triangle cost asks both for agreement after scaling at each step and for a length bound once the paired tame tests vanish.
- 58–91. For e>0 conjugation preserves twist action, allowed ramification and the cyclotomic kernel at places over ℓ. Adding the conjugate gives an even class.
- 92–115. Inertia acts trivially and φ acts trivially after reduction. Thus inverse conjugate values are negatives at both families.
- 116–155. Conjugate a local element to the chosen chart. Imported crystalline vanishing gives a singleton relation. Apply it and the cocycle identity to return to the original point.
- 156–192. Map S to odd classes by z∘conjGal−z. The even sum minus twice z preserves the Selmer and local conditions.
- 193–216. For even kernel members, test readings force 4z to vanish at test points. Multiply by d=χ⁻ᵉ(g₀)−1 to kill g₀ too. Detection and 4d²∣ℓʰ give the torsion bound.
- 217–249. State the cost for indices matching e. Budget crystalline relative length plus odd length, requiring the g₀ condition on the unramified submodule.
- 250–272. Take the vanishing set shaLocalSet. Paired agreement gives zeros of the even sum, so the prime triangle applies. The singleton relation argument bounds the first cost.
- 273–299. Killing both copies of each tame generator removes auxiliary ramification. For e=0 this puts S directly inside shaOdd. Otherwise paired φ agreement gives the required even-part zeros.

## New/Congruences/FirstOrder/RibetMatrices.lean | 1–1017

- 1–57. Introduce the first-order group algebra over O[Xⱼ] and import the block and Fitting tools for main and character rows.
- 58–93. Extend a matrix representation or character linearly. Algebra maps commute with polynomial evaluation on a group element.
- 94–134. Coordinate rows use scalar multiples of one. At zero group elements act by the original matrices and terms containing a variable vanish.
- 135–169. A row represents the sum of entries times generator differences on the right. Character projection forgets the δ coordinates. Trace tests against every g generate a left ideal.
- 170–199. Define the augmentation ideal I and the tie ideal from common kernels, pI, paired ties and Iρ₀. Record the first two inclusions.
- 200–225. Insert each tie and each right multiple rρ₀ for r in I. Tied rows are the inverse image under row evaluation.
- 226–258. Define the normalizer n+(1−n)(a−1) with n=c₁(γ−1) and its row. The generating list δ,s₀,s should span the matrix differences.
- 259–298. Coordinate actions read matrix combinations, in particular g−1. Every row value augments to zero. Common matrix vanishing suffices for tiedness.
- 299–343. The cocycle difference, generator minus unit row and any combination from a matrix dependency act by zero. Every p multiple is tied by augmentation.
- 344–379. Lift each polynomial tie to coordinates. The discrepancy is a difference of common kernel terms, with one multiplied on the left.
- 380–410. The normalizer row realizes ρ₀ under each representation, making (g−1) times that row tied via Iρ₀ and the common kernel.
- 411–437. A singleton row works for δ when o(X)(X−1) kills its matrices. Trace control on p times group elements puts p in the trace left ideal.
- 438–470. Evaluate the polynomial factor at φ and move coefficient maps through trace. The given two-term trace relation puts each tie in that ideal.
- 471–500. Thus the tie ideal lies in the trace left ideal plus Iρ₀. The normalizer term is still separate.
- 501–531. On the main representation c₁(y−1)=1 makes (γ−1) times the normalizer row specialize to zγ. Coboundaries zero at γ vanish identically.
- 532–561. Ties specialize to the τ rows. Supply these, γ and coordinate relations to the imported spanning-block lemma to get determinant valuation ≤b₀ from divisible cocycle length.
- 562–594. Character forms annihilating the projected tied rows vanish on any coordinates with the same reading off δ.
- 595–611. Apply that observation to the cocycle rule, δ generators, dependencies and the normalizer, which reads (ξg−1)(c₁zγ+za) since ξγ=1.
- 612–638. Character image membership amounts to a row value in the sum of the tie ideal, values of character-kernel rows and values supported on δ.
- 639–674. Split any lift into those pieces. Conversely subtract kernel and δ contributions from the canonical lift to obtain a tied row with unchanged reading.
- 675–705. When ε evaluates to 1+pc, add the tied p multiple pXⱼczφ. The character then reads the exact tie zτ−Xⱼzφ.
- 706–742. Goal for type e is Γ times its variable product in the Fitting ideal after eliminating s₀ and adding the colon ideal for earlier types.
- 743–776. Forms on this quotient meet the triangle hypotheses. Verify p multiples, unit rows and both ties. Monotonicity makes earlier variables either the same type or absorbed by the colon ideal.
- 777–803. Restore δ rows using singleton polynomials. Trivial character values there give a triangular block and determinant factor ∏oᵥ(1).
- 804–847. CharacterRows packages weighted determinant sums, corrections in colon ideals and simultaneous tied matrices. Each multiplier’s valuation cost is bₑ+(number of type e+|s|)v(C).
- 848–884. Apply detection on s to forms using only s₀ coordinates. Obtain individual unit rows on s₀ then common ones for all characters.
- 885–913. Expand a Fitting element as a finite weighted determinant sum and subtract unit rows to lift each row with zero s₀ part and prescribed s part.
- 914–949. Simultaneous construction assumes scaled selectors qₑ, tame annihilators, triviality on γ and δ, congruence for ε, triangle cost and detection.
- 950–979. Choose common units, split each Fitting contribution into genuine determinant sum and colon correction, and obtain row lifts.
- 980–1017. After forgetting δ use selectors to combine chosen character matrices, paying C^|s|. Lift back and append δ rows to recover the common determinant factor.

## New/Congruences/FirstOrder/RibetMethod.lean | 1–563

- 1–43. Flatten matrix blocks by an algebra equivalence. Aim to obtain a polynomial with determinant constant term and a right evaluation controlling a left ideal.
- 44–84. Single rows span. Factor their images as a block column times a row, swap the factors and use characteristic polynomial equality up to X powers. Apply imported Amitsur span closure.
- 85–121. Extend ρ coefficientwise. Constants span over R[X] and their characteristic coefficients descend, hence so do those of all polynomial inputs.
- 122–149. Apply the imported Cayley–Hamilton adjugate construction to flattened blocks. Read the product coefficientwise through ρ and evaluate determinant at zero.
- 150–182. In the quotient let coefficients act on the left and X multiply by ρ₀ on the right. Associativity makes the actions commute. Only coefficient images matter.
- 183–207. Induction evaluates a central polynomial on πr as π(rP(ρ₀)). Each row of B−XB₁ kills the vector in the quotient, so its adjugate product does too.
- 208–242. Expand the I terms of By in the generators to obtain B₁. Construct P for B−XB₁ by the polynomial adjugate lemma.
- 243–274. Kernel containment passes the adjugate identities into the two-sided quotient. Extend generator killing to all of I. Trace descends by characteristic coefficients, and inserting a scalar witness in I gives a trace from the ideal.
- 275–319. Assemble the representations into one over S[G]. Check compatibility by group algebra induction and apply Amitsur to the group-element basis.
- 320–359. Reindex the split representation’s blocks to factor the determinant. For general group algebra elements lift the determinant to S by the family adjugate.
- 360–404. Testing trace against every algebra element defines a two-sided ideal by cyclicity. Induct on both the original span and the second argument to transfer group tests.
- 405–438. Split P into constant plus X times quotient where ρ₁ρ₀ acts by zero. Another adjugate supplies the scalar determinant as a left multiple of w.
- 439–469. Transport the left span through the ring map. In split blocks the selectors give zero product since only character zero can survive ρ₁ and it kills ρ₀.
- 470–500. Seek one f in S sending determinants from the span into the trace module and taking the prescribed block product on the split subset.
- 501–535. Lift rows to S[G] with the two-sided trace ideal containing the kernel. Apply the Ribet polynomial lemma and take f as the trace of ρ₁P(ρ₀).
- 536–563. Multiply by the scalar determinant witness and test the ideal at one. On the split locus substitute P(0), trace μ₀ and the block factorization.

## New/Congruences/FirstOrder/RibetLemma.lean | 1–685

- 1–66. Combine tied matrices for a finite family over a DVR. The desired multiplier serves all determinant combinations and only squarefree divisors are inspected.
- 67–99. Extend the block decomposition entrywise to the polynomial group algebra. Coordinate combinations act as the desired difference sums, so determinants agree.
- 100–141. Split tied values into trace terms and augmentation multiples of ρ₀. Coordinate representatives let the augmentation term be replaced by one in the chosen generator span.
- 142–166. Variables in S give a map of polynomial coefficients into S. Group elements retain their characteristic coefficients as constant polynomials.
- 167–200. Determinant families belong to S by the family lemma. On the split locus the trivial character yields a zero column for every difference combination.
- 201–240. State gluing with k zero on blocks and one on characters and q₀ selecting the trivial character up to μ₀.
- 241–271. Take ρ₁=kq₀ and the tied matrix (1−k)B₀+kMᵢ. The normalizer vanishes on the trivial character. Apply the preceding Ribet construction for each i.
- 272–292. Weight and add the multipliers. Each determinant combination comes from a row in the generator span. The two projections read B₀ and Mᵢ separately.
- 293–316. For each block scale y−γ by the inverse of y−1 and use finite simultaneous separation to obtain k.
- 317–341. Noetherian finite generation gives a finite subset s₀ of group elements spanning all matrix differences. Extend by δ and s and choose coordinates.
- 342–371. Factor out c₀ᵗ from products of character determinants and distribute sums over independent choices to obtain the product of determinant sums.
- 372–398. Type fibers partition J. Adding constant coefficient valuations costs ∑bₑ+(|J|+t|s|)v(C).
- 399–427. An injective coefficient map preserves and reflects the cocycle equations and vanishing of all matrix-dependent combinations.
- 428–463. Finite coordinates express each K/O cocycle value through its values on the generators. Multiply their finitely many denominators to show individual torsion.
- 464–496. Set a=p^(b+1). Lift the a-torsion pointwise through division by a. Injectivity recovers all relations and prescribed zeros.
- 497–521. Uniform finite-level length gives a-torsion length ≤b. If proper, the DVR torsion estimate gives length ≥v(a)≥b+1 since p is a nonzero nonunit.
- 522–550. The common element requires spanning at π, scalar separations, trace relations, divisible length, tame annihilators, and character cost and detection.
- 551–595. Specify ordered types and product divisibilities. The output controls the full squarefree coefficient at π and has one multiplier for every ω.
- 596–621. Choose k and scaled character selectors, finite coordinates and c₁ at π. Produce main and simultaneous character matrices with these same choices.
- 622–650. Glue with products of character weights. On each split point obtain D(x)·C·c₀ᵗ times the product of character determinant sums.
- 651–661. The imported colon identity removes corrections on the tested divisors. Proper divisors vanish. At the full product retain the constant coefficient of the multipliers times the prefactor.
- 662–685. Add the block cost, one selector, t tame products and multiplier costs. The two occurrences of t|s|v(C) give the factor two.

## New/Congruences/FirstOrder/TraceRelations.lean | 1–982

- 1–56. The link from the odd classes and local defects to Ribet’s method concerns torsion cocycles. A defect pays for failure to lift to crystalline cocycles.
- 57–95. Choose the global odd-class integer by the preceding existence theorem. The eventual primitive-root hypothesis supplies one bound uniform in e and ν.
- 96–132. Write N for chosenGroupOrder. Define the local cost 4f·defectBound and the four error terms. The natural cast establishes finiteness before conversion to NNReal in the clearing bound.
- 133–156. One rank unit already pays the global costs since the main rank is positive. Use t′≤D.t for the twist allowance.
- 157–196. Count separation multiples in naturals. The detector cardinality doubles the test count, yielding the coefficient 4·D.t+1 plus the single extra halfGap. Cast and add tame, odd and 2v(N) costs.
- 197–243. A single relation forces vanishing on the common kernel. Injectivity on the Artin–Rees graph makes z depend only on reductions of u modulo bᵏ, giving continuity for the Selmer condition.
- 244–282. Double the generators using conjugate inverses. Self-duality converts the second trace to the original one at g′ with a cyclotomic factor. This factor on τ is exact and on φ is known modulo ℓ^ν.
- 283–323. Expand G=(X−1)H. Each error term is a scalar times ℓ^ν times a trace. Multiply by Xⱼ in the ideal and subtract from the original relation before applying the common factor.
- 324–366. Restrict the algebra to O and transport H by the assumed polynomial equality. Lattice algebra maps preserve trace and evaluation, while characteristic polynomial coefficients agree by base change.
- 367–396. Identify the character blocks entrywise and explicitly reindex the sum of the main coordinate set and Fin t into dependent block coordinates.
- 397–432. For the proposed blocks prove semiprime span. On the main block extend yMy=0 by spanning and test elementary matrices. On each character use the square equation at the identity.
- 433–457. Sum traces across the reindexing. Nondegeneracy on the original image and semiprimeness on the model permit conjugacy. Mapping the integral block matrix realizes the lattice.
- 458–487. Choose these lattices on the specified locus and arbitrary given lattices elsewhere. Membership in the locus controls which witness is returned.
- 488–520. A trivial twist value gives agreement with the untwisted lattice. Outside ℓ, principal level and the conjugate closure of Q both factors are unramified.
- 521–558. Intersect vanishing Ribet cocycles with crystalline relations. Killing both tame copies removes the new places and vanishing at γ persists. Bound the quotient by crystalline colength and the intersection by Selmer length.
- 559–592. Specify character cost on indices of type e with a detector enlarged by both copies of the new generators. The bound includes both crystalline colength and odd-class length.
- 593–625. The q cover and δ zeros remove the remaining tame places. Unramified cocycles kill γ, supplying the g₀ equation. Apply the Tate-twist triangle result and remove w as well when testing detection.
- 626–662. At a principal place over ℓ residue characteristic identifies the level prime. The inertia spectrum bounds root count and orders and supplies annihilators via polynomials vanishing on the roots.
- 663–685. Crystalline conditions form an intersection over places. Bound the relative length by a sum and apply local duality in each common lattice class.
- 686–710. Restrict the main lattice to the decomposition group using agreement there. For a character the cyclotomic jump formula gives a single jump e.
- 711–733. Count complex embeddings corresponding to each local chart to bound the sum of local degrees by 2f.
- 734–756. The t character shares of defectBound divided by D.t together cost at most the main rank contribution. Multiply the two sums to obtain the factor 4f.
- 757–799. State a simultaneous eventual choice of classes and normalized defect control for every compatible model. Intersect the per-place eventual bounds.
- 800–826. Reindex and curry to split uπ equivariantly. Define the local filter, killing condition and allowed jumps using the full type, distinguishing the principal places.
- 827–858. Inclusions put summands in the class. Jointly injective projections show every allowed jump occurs in some summand. Apply the place estimate in the tame or crystalline case and sum.
- 859–891. Away from ℓ, principal inertia roots have orders dividing N. The finite type hypothesis allows replacement of the killing polynomial by Xᴺ−1 using its values on the roots.
- 892–919. Seek a finite tame cover, one polynomial per doubled generator and a bound on the sum of normalized valuations at 1.
- 920–951. Use Q plus principal places off ℓ. Choose ψ′(δ)−X on Q and the N-term geometric sum elsewhere. Check inertia and coverage including conjugates.
- 952–968. Inject the lattice algebra into the ambient matrices. Apply the quadratic relation with reversed sign over Q and the Nth power identity over the level.
- 969–982. Both copies of each q in Q have the same twist cost. At most 4f principal places contribute twice v(N) each, giving 2·ram+8f·v(N).

## New/Congruences/FirstOrder/RibetElement.lean | 1–420

- 1–57. Announce a common multiplier for determinants and control at one lift of the coefficient of the product of the tie variables. Even-class orders do not appear in this bound.
- 58–87. The finite coefficient range lands in every large O. Intersect over the finite family and evaluate mapped polynomials at 1 to retain normalization.
- 88–104. A scalar congruent to 1 modulo ℓ^ν has H-value congruent to 1 by polynomial difference divisibility. Normalized valuation of ℓᵐ is m.
- 105–128. State the conversion from an additive valuation bound to ellVal with an extra 2v(N), keeping the loss, odd-length, detector and test hypotheses explicit.
- 129–145. Normalize sums, bound every odd term by the valuation of the same nonzero integer and use the numerical character estimate of TraceRelations.
- 146–176. Simultaneous models can carry an arbitrary extra property Good for every lift. The output specifies full span and the actual block lattice identity.
- 177–198. Intersect eventual conditions and use unit rescaling to retain full span. Construct block lattices. A single coefficient −1 gives the required determinant with the correct sign.
- 199–238. Seek a natural uniform bound for vanishing cocycles with divisible coefficients and a level-independent main loss sharing the normalized local allowance with finite-level character colengths.
- 239–255. Take lossT to be the sum of the main dual defects. Bound the characters at ν and the main cocycles at every M using the common local classes and the Selmer length.
- 256–267. Finite normalized bounds exclude infinite lengths. The normalized valuation at exponent one excludes ℓ being a unit. Pass the uniform bound to divisible coefficients.
- 268–299. Introduce the lift setting, auxiliary twist and ordered prime triangle, including the explicit separation exponent and point budget.
- 300–324. Specify the type, quadratic inertia, split traces, lattice and trace ideal hypotheses. Only π needs the finite divisible Selmer estimate.
- 325–346. Positive rank difference supplies the trivial character. Choose the Selmer model at π and ordinary models elsewhere. One O accommodates all models, losses, odd lengths and polynomials.
- 347–363. Transfer continuity and ramification to the lattices. Above ℓ the twist is trivial on decomposition groups, allowing application of the common defect bound and the divisible estimate.
- 364–387. Obtain tame annihilators and enlarge the test set by g₀ and both copies of every τ. Bound its size, map the separation product and check the diagonal and triviality identities.
- 388–402. Transfer doubled trace relations to O and verify the factors modulo ℓ^ν. For each character use the triangle estimate with crystalline colength plus odd length.
- 403–420. Apply the common-element lemma to all difference combinations, normalize its bound and specialize to the negative singletons. The same f and coefficient work for every g.

## New/Congruences/FirstOrder/DenominatorBound.lean | 1–1333

- 1–58. The target is a determinant lower bound for an operator clearing projected integral forms orthogonal to false lifts. The chain has length equal to the difference of ranks.
- 59–92. For ℓ above halfGap² choose inertia reducing to a generator of the residue units. It fixes E by conductor coprimality. Its order ℓ−1 forces the required differences to be units.
- 93–119. A chosen place away from ℓ gives Frobenius with cyclotomic value a level prime. Its power differences divide N=chosenGroupOrder and hence its ℓ-part inside the local integers.
- 120–143. Take a generator modulo the cyclotomic kernel using divisibility by four. Generator power differences divide the corresponding differences for any element. Use h=0 for large ℓ and h=v(N) otherwise.
- 144–183. A weak lift has root 1 at every Galois element. The stronger lattice-and-trace condition imposes the finite Selmer allowance only at x₀. Record the four-term lift valuation budget.
- 184–204. Principal places are bad and auxiliary places and their conjugates avoid the bad set. The inverse avatar is consequently trivial on principal inertia.
- 205–243. Seek Frobenius data avoiding the level and bad places, giving root chains under residual congruence and keeping the twisted main characteristic polynomial away from zero at 1.
- 244–264. Choose scalar inertia invisible to twist and cyclotomic character. Vary its power before g to separate the twisted eigenvalues from 1 on a neighborhood.
- 265–278. Intersect the neighborhood restriction with the cofinite conditions and the finitely many eventual weak-system chain statements.
- 279–328. Seek one ordered index set and monotone exponent map before specifying positive precision. The places and common chain-completion polynomials may depend on precision.
- 329–362. Define the near systems by coefficientwise congruence plus weak lifting. Use the Frobenius set W, conductor gap and lower bound on f to apply the prime triangle theorem.
- 363–388. Trace equality on all powers yields the twisted polynomial times the chain at x₀. Apply W and multiply the witnesses over all near systems. Divisibility persists and evaluation at 1 stays 1.
- 389–423. Compactness and continuity supply lattices and integral characteristic coefficients. Failure of root 1 provides a nonzero determinant, integral by evaluating the polynomial.
- 424–446. Index a product by all systems failing the weak condition. For each such system one factor vanishes, whereas every chosen constant is nonzero.
- 447–463. A finite valuation is bounded by some positive integer, giving divisibility into a prime power. The normalizing character takes value one on tame inertia off ℓ.
- 464–506. State the common-element estimate for a finite family of systems with the lifted locus pulled back along sys. The estimate controls N²d.
- 507–518. Choose lift data on that preimage and invoke ribet_columns at the marked system. Use subadditivity of the truncated valuation with the two reserved copies of v(N).
- 519–566. Seek a diagonal operator at an auxiliary level. Require support of y on the lift locus and agreement with l against diagonal tests vanishing on nonweak base systems. Nl integral should give N²·diag(s)y integral.
- 567–583. Obtain coefficient integrality at each admissible level. Form the vanishing product for the finitely many nonweak base systems.
- 584–597. First fix J independently of ν. Choose ν+1 so ℓ^(ν+1) absorbs 2·n!·((∏value)N²)^(|J|+1), then choose places at this precision.
- 598–619. Restrict the normalizing character to integral values, check tame triviality and promote the base witness to the new level. A nonvanishing product forces weakness, so the chain result applies under congruence.
- 620–641. Supply the common Ribet element for each admissible trace ideal at this level. The diagonal operator theorem gives the estimate at x₀ and the vanishing product supplies the agreement test.
- 642–681. Pick a single split off-level place. For every weak base system the last chain root is nonzero. Its reciprocal kills the reversed Hecke polynomial acting on the form.
- 682–709. Put U=range(P)∩Z⊥ for the type projection P and K=U∩ker(H) at the selected Hecke value. The hypothesis sends every nonzero isotypic vector in the range outside M into ker(H).
- 710–726. Commutativity and orthogonal stability make U, K and U∩K⊥ Hecke invariant. An isotypic exception in U∩K⊥ would lie in K and be self-orthogonal, so U∩K⊥ lies in M.
- 727–738. Type symmetry preserves Z⊥. Every u in K is a false lift fixed by P. Move P across the pairing and use orthogonality of both y and its Z-projection to these u.
- 739–770. A lift generator belongs to Z and an admissible type range inside the E image and has lift data with a bounded twisted Selmer length. Enlarge the bound by monotonicity.
- 771–784. Hecke polynomial actions are scalar on lift vectors and therefore preserve their span.
- 785–825. Orthogonality of distinct tuple idempotents forces a surviving generator into the selected type. If no nonzero system contained it, isotypic generation of its invariant line would put that line in the kernel.
- 826–850. Use the nonzero eigenform and its attached representation to obtain the lift trace. Both pairs have the same rank difference by definition.
- 851–904. The generator span is Hecke stable by scalar action and type stable because projection either kills or fixes each generator. Package both statements.
- 905–937. Choose a base level containing the entire type range. A single Hecke test kills weak isotypic exceptions, providing the kernel hypothesis of the projection argument.
- 938–952. Translate the integral gauge to coordinate integrality at integral points and recover the global gauge by the converse integral-point criterion.
- 953–978. For the same system use the marked generator’s bounded Selmer data. For a different system use its own lift data and extract only the lattice.
- 979–1020. A surviving generator at base level determines a system at the larger level. A diagonal test vanishing on generator systems kills the projected generator span by linearity.
- 1021–1048. For one nonzero bounded generator seek a map to smooth forms, scalar on all generators, bounded at the marked one and preserving integrality after projection. The unrestricted generators still span Z.
- 1049–1067. Select its type and system. Form the locus of all systems containing nonzero generators and obtain the diagonal operator using bounded data at the marked system.
- 1068–1089. Compose the type projection, smooth realization and diagonal operator, then scale by N². On the marked nonzero vector the scalar is unique, yielding the valuation bound.
- 1090–1111. The projected part is supported on the locus. For tests zero on nonweak base systems take M to be the kernel after smooth realization and diagonal action. Weak agreement and type integrality give integral output.
- 1112–1144. Diagonalize the Hecke polynomial in the same lift basis. Commutation on basis vectors gives preservation of each eigenspace, including repeated eigenvalues.
- 1145–1187. Choose an independent spanning family among bounded generators and obtain a map for each. All are scalar on every basis vector and each has a controlled diagonal entry at its own index.
- 1188–1205. Move the maps to Z via diagonal matrices and compare after smooth realization on the basis. The property of clearing projections is closed under combinations with integral coefficients.
- 1206–1216. The simultaneous diagonal selection lemma yields one good combination whose coordinate norms dominate the marked norms. Larger norms give smaller valuations on all eigenvalues.
- 1217–1235. Convert a valuation upper bound on Nμ to the norm lower bound ℓ^(−B). Raise it to the dimension and use the determinant estimate for the scaled map.
- 1236–1271. State the stronger determinant, integrality and pairing conclusions. If all generators vanish, Z is zero and the identity has determinant one with zero outputs.
- 1272–1293. A surviving generator supplies rank bounds. The clearing allowance pays one further v(N) on top of the lift valuation budget, so NΛ has the required determinant norm.
- 1294–1306. Integer scaling preserves integrality. Each automorphism count divides N, so the extra factor clears the inner product with a form integral at all places above ℓ.
- 1307–1333. Package the scaled operator, determinant and both integrality conclusions as DenominatorLe at exponent clearingBound·log ℓ for the specified isomorphism.
