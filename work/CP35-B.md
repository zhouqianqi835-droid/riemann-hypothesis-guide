## Lib/PadicHodge/PeriodRings/AxTheorem.lean | 1–534

- 1–49. Import profinite Galois, integrality and completion results. The fixed-point claim concerns arbitrary subgroups of Gₚ, with a stronger conclusion for points fixed near 1.
- 50–83. Tilt maps reduce ring maps modulo p componentwise. Lift any component through the quotient to verify identity and composition.
- 84–122. Perfect Witt coefficients give finite Teichmüller sums modulo increasing p powers. Separated targets force agreement from these lifts. Compatible roots verify naturality of untilting and hence of θ.
- 123–156. In a complete integrally closed domain divisibility at component zero lifts by removing pⁿ powers. Cancel nonzero components for coherent quotients, or treat the case x = 0 separately.
- 157–186. Divisibility by zero detects zero untilt. Absolute integral closure supplies successive p-th roots of every element, hence surjectivity of untilting and of θ by Teichmüller lifts.
- 187–221. Total divisibility and absence of zero divisors transfer to the tilt of a valuation ring. Introduce Gₚ, O_C and the integers of the algebraic closure.
- 222–251. Compare valuation and norm. The spectral norm is Galois invariant. Extend isometries to the completion and obtain joint continuity using locally constant orbits on a dense subset.
- 252–288. The completed action respects multiplication and restricts to O_C. Use the imported cyclotomic character. Powers of any nonunit become divisible by any specified nonzero integer of O_C since their norms decay.
- 289–319. Invert p to obtain Cₚ by scaling into the unit ball. Identify ideal powers with closed balls for completeness. Integral closedness in algebraically closed Cₚ supplies absolute integral closure.
- 320–359. Divisibility in the unit ball bounds distances of powers from 1. Primitive p-power roots are mutual powers. Evaluate the cyclotomic product at 1 for the common distance raised to the totient.
- 360–397. Factor a split polynomial for a lower bound at points avoiding its roots. The radii start at ε and successive 2ᵏ powers lose a factor 2⁻⁽ᵏ⁺¹⁾.
- 398–429. All radii stay above ε/16. A positive integer ≤m has p-adic norm ≥1/m by p-part divisibility. Filter a stable multiset to the distinct points equidistant with z.
- 430–457. The sum of translated 2ᵏ powers has nonzero leading coefficient equal to the filtered cardinality. Galois permutes this shell, so the root set satisfies the smaller induction bound.
- 458–490. Ultrametricity bounds evaluation above by the common distance to that power. Compare the root and leading coefficient lower bounds for the induction step. A singleton stable set consists of a fixed point.
- 491–513. If every fixed algebraic point were ε away, take an algebraic approximation closer than ε/16. Its finite minimal-polynomial conjugate set violates the inductive estimate, proving closure membership.
- 514–534. Near-identity invariance yields a finite extension by the Krull neighborhood basis. Apply Ax to its fixing subgroup and use closedness of finite-dimensional images to get algebraicity.

## Lib/PadicHodge/PeriodRings/Ainf.lean | 1–1037

- 1–40. AxTheorem supplies tilt functoriality and O_C facts. The program builds Ainf and distinguishes testing every θφʲ from testing only positive powers.
- 41–86. Bound algebraic closure cardinality by that of rational sequences and below by continuum. Define FrobGal, O♭, its fraction field C♭ and their Witt rings.
- 87–132. θ evaluates Teichmüller lifts by untilting. Rational additive characters trivial at 1 take unit values. Divide arguments repeatedly by p to lift characters into the tilt.
- 133–169. Choose an abstract field isomorphism from the complex numbers to the algebraic closure for exp(2πis). Injectivity preserves the denominator as primitive order. Thus ε untilts to 1.
- 170–205. Define τ, μ and geometric sum ξ with ξτ=μ. Seek nearby roots modulo p. Split a linear factor by absolute integral closure of the quotient and lift it to the chosen coordinate.
- 206–232. Total divisibility in the tilt picks the nearer root, giving the evaluation divisibility estimate with exponent degree d. Set up successive choices and coordinate evaluation.
- 233–271. At stage m+1 kill coordinate m. The next displacement dies under dp powers at coordinate m+1, hence under p^(d+1). The diagonal s(n+d+1) gives coherent root coordinates and absolute integral closure.
- 272–304. Put ℤₚ=W(𝔽ₚ) into Witt vectors and lift algebra structures. Compose the Galois tilt map with iterated Frobenius for the product monoid action.
- 305–335. Factor the pair action into φⁿ and g. The factors commute. Untilting inverse Frobenius iterates lifts tilt coordinates.
- 336–365. Witt functoriality fixes ℤₚ by uniqueness of maps out of 𝔽ₚ. Transfer commuting actions through towers. φ on O♭ raises to p.
- 366–401. Extend group actions to fractions and Witt vectors. Localization gives algebraic closedness of C♭. Start the θ-kernel argument by approximation.
- 402–440. Map to Witt vectors of the residue field. Constant coefficients detect units and over perfect rings p divisibility. Solve W(F)−sW(G) equations by lifting mod p solutions via imported approximation.
- 441–465. Absolute integral closure solves the reduced Artin–Schreier equation, giving Witt solutions. Divisibility by pᵐ compares initial coordinates. Membership in (p,c) tests reduction by c₀.
- 466–491. For a p-saturated ideal with c inside generating its reduction, write x=cb+py. Saturation keeps y inside the ideal so successive approximation gives actual divisibility.
- 492–529. Identify φ with Witt Frobenius coordinatewise and compute iterated Teichmüller images. Untilting intertwines product action with Galois followed by pⁿ power. θ itself is Galois equivariant.
- 530–555. Track constant coefficients under iterates. Applying g to divisibility for g⁻¹ proves association of conjugates. Witt functoriality gives faithful ℤₚ action.
- 556–586. The θ-kernel is p-saturated because O_C is a domain of characteristic zero. Any c inside with c₀♯ dividing p generates by reduction. Elements outside (p) become units in W(C♭).
- 587–614. Frobenius-fixed Witt coordinates over a domain lie in 𝔽ₚ since Xᵖ−X splits, giving ℤₚ. Perfection gives bijective φ and absolute integral closure gives surjective θ.
- 615–651. φτ=μ while θτ is nonzero by primitivity. Every θφʲ kills μ. For positive j, θφʲξ=p by geometric summation. At zero θξ=0 by cancellation.
- 652–681. τ is a nonunit since θφ kills it. The residue of ε^(1/p) is 1 so Witt residue kills τ and sends ξ to p.
- 682–709. Write ξ−[ξ₀]=pu. Reduction in Witt residue and cancellation of p show u maps to 1, hence is a unit. Apply θ to deduce ξ₀♯ divides p.
- 710–741. When g⁻¹ induces residue Frobenius of degree n, extend its congruence to Cₚ by closedness. Any coordinate discrepancy for φⁿg in residue would give a Teichmüller difference mapping to a unit under θ, impossible.
- 742–771. Nonzero θτ rules out p dividing τ. Thus μ₀ and ξ₀ are nonzero. Conclude ker θ=(ξ) and transfer divisibility by powers of nonunits to the tilt.
- 772–810. Nilpotent coefficients make one minus weighted shift invertible. Every coordinate of a tilt nonunit is nilpotent by divisibility of some power by μ₀^(pᵏ). This yields separation.
- 811–834. Solve weighted shift equations coordinatewise. Uniqueness makes solutions compatible under p-th powers, hence they define tilt sequences.
- 835–859. Suppose all θφʲ kill a and μ₀=a₀c. Factor a=ξb, cancel p on positive tests and cancel ξ₀ in reduction. Replace a,c by φb,cᵖ repeatedly to get c^(pⁿ) dividing μ₀.
- 860–887. The joint kernel is p-saturated. Failure of μ₀ divisibility gives a nonunit quotient c by total divisibility. Separation then forces μ₀=0, a contradiction. Lift divisibility to μ.
- 888–922. Shift the tests by one and invert φ to obtain τ divisibility. Prove primality of p and that all nonunits belong to the radical of (p,δ) for p∤δ. Solve φ−ξⁿ by Witt lifting.
- 923–957. For such δ, the intersection of (pᵐ,δ) is p-saturated by primality and generated by δ modulo p. Finite generation and radical containment turn arbitrarily good approximations in two nonunits into exact divisibility.
- 958–985. Encode sequences as Witt vectors of sequences to lift shift surjectivity. The domain target of θ and the kernel calculation give primality of ξ.
- 986–1002. Commuting the positive tests past g proves association of gτ with τ. Reduction of φⁿgξ stays divisible by ξ₀, preserving (p,ξ).
- 1003–1037. Imported shift surjectivity criterion supplies precompleteness for two nonunits. A nonzero common infinitesimal pⁿy with p∤y would be divisible by ξy by approximation at zero, contradicting θ(pⁿ)≠0. Specialize to one generator and (p,ξ).

## Lib/PadicHodge/PeriodRings/CrystallineRings.lean | 1–1090

- 1–44. Import Ainf. Plan extensions of θ and actions, a discrete valuation argument and contraction under ξⁿv=uφ(w). The last requires V contained in the integral image.
- 45–84. A completes Ainf[X]/(pX−ξ) at p. Invert p for B⁺ then μ for Bmax. Separately complete B⁺ at ξ for BdR⁺. Comparison with Bcris is explicitly unused.
- 85–109. Set up p completeness, the integral image, X=ξ/p, localization instances and invertibility of p in B⁺.
- 110–149. Natural-number approximations force maps into O_C to respect ℤₚ. The relation pX=ξ holds. Since p is prime and p∤ξ, the polynomial quotient and then completion have no p torsion.
- 150–175. Extend a map into a p-complete ring once a solution of pX=fξ is given. Both generators of (p,ξ) map into (p), hence the power estimate.
- 176–202. Approximate in A by polynomials modulo pⁿ. Multiply by p to the polynomial degree and use scaleRoots to express this approximation over Ainf.
- 203–229. Stability of (p,ξ) provides lifts of FrobGal. Cancellation of p powers on approximants and separation ensure endomorphism uniqueness and therefore an action.
- 230–248. Localize the action at p. The factorization of nonzero p-adic integers as unit times p power extends scalars to ℚₚ.
- 249–266. Write ξ=t+pu with t Teichmüller and u a unit. In A, tᵖ is divisible by p². The remaining factor of φξ after removing p is a unit modulo p and hence a unit.
- 267–305. For e dividing μ, every g e still divides μ using association of gτ. Since φμ=φξ·μ with φξ invertible in B⁺, all translates become units in Bmax. Extend the action.
- 306–348. Lift θ by X↦0 and then invert p into Cₚ. Check restrictions. Clear p denominators and use θ surjectivity on Ainf to lift arbitrary Cₚ values.
- 349–389. To compute reduction, lift the map into (Ainf/(p,ξ))[X], p-complete since p vanishes. The variable survives freely and polynomials reduce coefficientwise.
- 390–418. Approximation modulo p shows the kernel is pA since coefficients vanishing downstairs lie in (p,ξ). Monic polynomials are regular modulo p and thus cancel against divisibility by p powers.
- 419–448. Given ξ−pb=νg divide any z by X−b with Ainf remainder. Polynomial division handles reduction and shift surjectivity on both factors lifts the solution.
- 449–474. Multiply the division by p and substitute p(X−b)=νg. Iteration gives pⁿy=a+νⁿz with a integral over the original base in the sense a∈Ainf. Begin converse ideal estimate.
- 475–506. If pᵐ⁺¹ divides the image of a, θ gives a=ξw+pᵐ⁺¹c. Cancel p and then monic X for pᵐ divisibility of w. Induction puts a in (p,ξ)ᵐ⁺¹.
- 507–542. Regularity embeds A into B⁺ and p powers clear denominators. Geometric summands of ξ are each 1 modulo τ, hence τ divides ξ−p.
- 543–584. A ring killed by pⁿ is p-complete since congruence stabilizes at equality. Therefore ξ≡pb modulo y allows reduction into Ainf/(y,pⁿ) to extend across A.
- 585–612. Prime powers cancel against divisors they do not divide. To descend y divisibility for p∤y and ξ∈(p,y), clear a p denominator in B⁺ and use injectivity on A.
- 613–637. Reduce pᵏa=yw modulo each (y,pⁿ) through the extended maps. Closedness by the Ainf approximation lemma yields actual divisibility, then cancel pᵏ.
- 638–670. For e dividing μ write p²X(X−1)=ξ(ξ−p)=et. If eⁿy comes from A, multiply a cleared representative b of p²ⁿy by (X(X−1))ⁿ to obtain divisibility by the clearing power.
- 671–705. Cancel the monic factor to put p²ⁿy in the integral image. For general y approximate after clearing denominators and split the error twice for τⁿ and ξⁿ at a cost of p²ⁿ.
- 706–735. Combine the errors into μⁿ with arbitrary extra p precision. Iterates respect the Ainf embedding. Any specified family θφ^(s j) kills μ and thus tests the Ainf approximation.
- 736–762. If passing these tests implies ν divisibility in Ainf, both approximation and error have the factor. Cancel the p power. Constant zero index gives ker θ on B⁺.
- 763–785. To exclude divisibility by every (ξ−pa) power, clear denominators and factor off the maximal p power. The remaining c reduces nontrivially and is divisible by all (X−a) powers in B⁺.
- 786–820. Clear each quotient denominator, cancel the monic factor modulo p powers and recover integral quotients. Reduction contradicts the finite root multiplicity of the nonzero polynomial.
- 821–853. Separation in (p,ξ) and the converse ideal estimate give faithful Ainf action on B⁺. Identify B⁺/(ξ) with Cₚ and project from the completion to get θBdR.
- 854–886. Completion detects ξ powers on B⁺ and admits approximations there. Combine with μⁿ approximation to approximate a p multiple in BdR⁺ by Ainf modulo ξⁿ.
- 887–919. Approximate modulo ξ to transfer the θ-kernel description. A lift of the inverse of any nonzero θ value gives an inverse modulo ξ, hence a unit by completeness.
- 920–948. Separate ξ powers to write nonzero elements as a power times a unit. The earlier multiplicity argument embeds B⁺ in BdR⁺, preserving faithfulness. Verify primality of ξ.
- 949–979. Nonzero products stay associated to nonvanishing ξ powers by injectivity on Ainf. Obtain the DVR and domain properties for its subrings, then for localization at nonzero μ.
- 980–1012. Apply imported adic basis existence with generators 0,p over a complete base with maximal (p). Agreement of θ kernels and regularity give descent of ξⁿ divisibility to Ainf.
- 1013–1043. For each v choose y in A lifting it. Approximate pⁿ⁺¹y modulo τⁿ⁺¹pᵏ by Ainf. Start by division, then apply φ to the preceding approximation for w.
- 1044–1066. Multiply by u. The main term gains ξⁿ by hypothesis and the error gains ξⁿ⁺¹ via φτ. Trade one ξ for pX. Descend the common ξⁿ divisor and cancel to improve k.
- 1067–1090. Convert p-adic differences in A to (p,ξ)-adic differences in Ainf. Completeness gives a limit, and the forward estimate plus separation identifies its image with pⁿ⁺¹v.

## Lib/PadicHodge/PeriodRings/DeRhamPeriods.lean | 1–447

- 1–44. Import decomposition cyclotomy and the crystalline rings. Construct t without logarithms, embed Bmax and algebraic constants, and prove the surjectivity portion of the fundamental sequence. Regularity comes later.
- 45–82. Iterated Frobenius raises Teichmüller lifts to pᵐ. Congruence modulo ξ improves to (p,ξ)ᵐ after powering. Since p∤μ², approximate divisibility suffices.
- 83–112. Lift a pᵐ root of 1+μ. Cyclotomic action on its θ value gives a power congruence modulo ξ. Raise back up, compare characters modulo pᵐ and take the binomial linear term to get gμ≡χ(g)μ modulo μ².
- 113–146. For p dividing u, identity minus uφ reduces to identity. Successive approximation solves the resulting additive equation on A.
- 147–182. Write φξ=pu with u a unit and pu−p=μw. Solve c−pu²φc=w. Then t=μ(p+μc) has φt=pt and t/(pμ) is a unit since its expression reduces to u.
- 183–206. The error gt−χ(g)t has Frobenius eigenvalue p. It starts divisible by μ². Applying φ and cancelling p gains a p power at each step since φμ=puμ. Separation forces equality.
- 207–243. Choose one such t without normalization and name its image in BdR⁺. Distinguish the Frobenius ring B from the de Rham field to be constructed.
- 244–278. Extend ℚₚ scalar compatibility by localization. Galois preserves (ξ), so acts on the completion by adic functoriality. Define BdR by fractions.
- 279–306. Extend Galois to fractions. Invert μ to embed Bmax faithfully. Formal étaleness by separability gives a lift of algebraic constants from the residue field to BdR⁺.
- 307–334. Since θ misses zero on τ and p, t becomes associated to ξ. Transport the character equation and verify θ on lifted algebraic constants.
- 335–370. Approximation by Ainf modulo ξ after p scaling gives equivariance of θ. Check equivariance on B by localization. Restrict the action to the normal algebraic closure, then apply θ to identify the restriction.
- 371–392. Write a de Rham fraction with denominator unit times ξᵏ. Approximate its adjusted numerator modulo ξᵏ by B⁺, then invert ξ in B to realize the desired principal part.
- 393–416. Decompose a=e/(pⁿμᵐ)+μw by approximation. Solve φc−ξᵐc=e in Ainf and d−φξ·φd=w in A. The candidate c/(pⁿτᵐ)−μd belongs to B and BdR⁺.
- 417–447. Clear pⁿμᵐ and use φτ=μ to verify φ−1 gives a. First match any prescribed principal part, then correct the Frobenius error by this integral solution.

## Lib/PadicHodge/TateSen.lean | 1–550

- 1–48. Import tame inertia and congruence subgroups. The Tate result here concerns invariants H⁰. The Ax density and algebraicity results come from earlier work.
- 49–77. Bound normalized traces of p-th roots by finiteness. For higher p-power order the conjugates with exponents 1+pi have the same trace by inertia surjectivity and sum to zero.
- 78–103. An element fixed by the stabilizer of ζ lies in ℚₚ(ζ−1). The translated cyclotomic relation spans it by powers below the totient.
- 104–130. For z fixed by ker χ, compactness forces some single primitive p-power root stabilizer to fix z. Otherwise a mover with character 1 would exist.
- 131–155. Let π=ζ−1 and e the totient. Its norm to exponent e is 1/p. Nonzero term norms are distinct because the exponents ev(aᵢ)+i differ modulo e.
- 156–177. Binomial coefficients cost no norm in traces of π powers. Each term is bounded by the sum in norm and ‖π‖ⁱ≥1/p, giving a uniform Cp bound.
- 178–205. For fixed algebraic w under ker χ, normality preserves membership and 1−(γw−w) has normalized trace 1. Use Ax density to extend the resulting norm inequality.
- 206–232. For a nontrivial twist eigenvector y it suffices to bound ‖1−yw‖ below, then approach y⁻¹. Find γ fixing w with χ(γ)ⁿ≠1 by taking positive powers of an element with character p+1.
- 233–259. Set z=yw/(χ(γ)ⁿ−1), fixed by the kernel. Now γz−z=yw, giving the required bound. Choose an open subgroup for the neighborhood variant.
- 260–288. Twist the action so x is fixed on that open subgroup. Imported semilinear descent spans x by whole-group fixed vectors over the algebraic closure, all zero by the preceding result.
- 289–310. Over a commutative ring seek pivots in W∩W′ normalized at one coordinate. Cross multiplication with a vector supported inside the first eliminates a coordinate and strictly reduces support.
- 311–337. Well-founded induction gives a pivot even without proportionality, since any failure would give a smaller vector carrying a pivot. A second induction subtracts pivot multiples and proves inclusion.
- 338–364. For twisted-stable Cₚ subspaces, assume W′ contains all integral fixed pure-weight algebraic vectors with pivot 1 in W. Normalize an eligible vector at a coordinate of maximal norm.
- 365–400. Proportionality of twisted conjugates yields the pivot character on each coordinate. Tate kills the other weights, while Ax gives algebraic fixed coordinates. Maximality gives integrality, supplying the pivot.
- 401–427. An open image makes Γ invariance imply near-identity invariance. Ax then identifies Cₚ invariants with the algebraic fixed field K.
- 428–457. Transfer primality of ξ to t, regard it as a field unit and define Filⁿ=tⁿBdR⁺ for integer n. Multiplication adds indices and the steps decrease.
- 458–493. For integral y, nonnegative steps test ξ divisibility and Fil¹ tests θ vanishing. Nonzero algebraic constants occur exactly at nonpositive indices. Galois scales tᵏ by χᵏ.
- 494–524. Assume every gx−x is in S yet no x−a for a∈K is. Write x−a=utⁿ. The coefficient χⁿgu−u cannot be a unit, since otherwise tⁿ belongs to S.
- 525–550. Reducing yields twisted invariance of the nonzero residue of u, forcing n=0 by Tate and residue in K by Ax. First take a=0, then subtract this residue to contradict invertibility. No stability of S is assumed.

## Lib/PadicHodge/Crystalline/HodgeTateForms.lean | 1–180

- 1–40. Import coefficient rings and TateSen. Weight u uses χ⁻ᵘ on values near 1, with multiplicities given by dimensions over the algebraic closure.
- 41–69. Basis evaluation identifies semilinear forms with Cₚ coordinates. For R algebraic over ℤₚ restrict γ to algebraic values using integral closedness over the algebraic closure.
- 70–100. For such R check the twist on generators. Span induction uses eventual fixation separately for each algebraic scalar. Finite generation of T alone bounds the dimension of all forms by evaluation.
- 101–134. Extract a finite independent generating subfamily. Intersect eventual conditions over finite generators and forms. Compose with surjective ρg to compare coefficients, getting χ^(kᵢ−u)gcᵢ=cᵢ near 1 by open image.
- 135–159. Ax makes matching coefficients algebraic. Tate kills the others. Thus same-weight forms in a Cₚ span descend to a span over the algebraic closure and each weight space is finite.
- 160–180. For a weighted basis, the vectors at v span precisely its weight space over the algebraic closure. Restrict independence and count that fiber to read the multiset of jumps.

## Lib/PadicHodge/Crystalline/HodgeTateJumps.lean | 1–886

- 1–39. A Hodge frame adapts invariant de Rham columns to t powers. The plan derives jumps from its reduction and handles duals, twists and scalar changes. Open image is supplied by OverGp.
- 40–77. Potential crystallinity here means spanning by Bmax periods fixed near 1. Weight u uses χ⁻ᵘ. Set up a compatible coefficient tower and filter F coarser than nearOne.
- 78–104. Define W diag(tᵏ) and the column equation for P. Expand matrix products and commute finite sums to intertwine twisted coordinates with v↦N(gv).
- 105–122. IsHodgeFrame requires W invertible over BdR⁺ and UY=W diag(tᵏ), with Y integral algebraic of determinant 1 and eventually fixed. Also require eventual invariance of the product.
- 123–145. Cancel t^(kℓ) columnwise in the field, returning an equation over BdR⁺. Apply θ and move the character factor to get the inverse exponent on reduced columns.
- 146–173. Clear a common denominator of U using a unit times tᵈ, allowing initially singular reduction. Cramer's rule at a unit pivot gives det W=c det W′ when Wa=cV and column i becomes V.
- 174–200. Replacing column i of identity by a supported on equal weights transforms the product. Factor t^(kᵢ) from the sum and use Wa=tV to raise just kᵢ by one.
- 201–230. Among all factorizations with permissible Y choose W with determinant minimal for strict divisibility. The common denominator construction makes the candidate set nonempty.
- 231–259. Fixedness of Y transports invariance. det W is nonzero since U is invertible. To show it a unit, test the kernel of θ(W), stable under the negative weight twists, by TateSen elimination.
- 260–284. An integral fixed pure-weight pivot there yields Wa=tV. Its column operation preserves determinant one, integrality and eventual fixation of Y. Now det W′ properly divides det W, impossible.
- 285–321. For an invertible Hodge–Tate frame substitute columns of P⁻¹ into the intertwining formula. Cancel both inverse products for P⁻¹N=diag(χ⁻ᵏ)g(P⁻¹).
- 322–350. Independent rows of any such invertible Q give a basis under inverse evaluation. Expand action on basis elements and use the generator criterion and weighted basis count.
- 351–383. Given a coefficient map δ with algebraic values, evaluate Bmax⊗T in BdR coordinates. Eventual equivariance follows by tensor induction since each finite tuple of algebraic coordinates is fixed near 1.
- 384–411. Standard basis vectors come from 1⊗eᵢ. Potential crystallinity thus gives spanning by eventually fixed de Rham vectors. Seek a residue frame with weighted inverse rows.
- 412–431. Factor γ through algebraic values, choose invariant columns forming U and apply determinant minimization. Set P=θ(W) and use the inverse-row criterion.
- 432–461. A finite free basis gives as many jumps counted with multiplicity as the rank at each coefficient map. The sign convention gives χᶜ jump −c.
- 462–489. Define pullback of weighted forms along a semilinear, eventually equivariant map with compatible coefficient embeddings. Composition preserves the weight equation.
- 490–520. If the map takes a basis to a basis, evaluation gives bijectivity on forms. Algebraicity of the target ring permits checking the reverse weight implication on those generators. Equal dimensions follow.
- 521–549. Given a nonzero twist period y of weight v, multiplication by y identifies form spaces of weights u and u+v. Cancel the common nonzero χ⁻ᵛgy to check both directions.
- 550–575. For finite modules vanishing dimension means all forms of the weight vanish. Choose finitely many weighted forms spanning the entire weighted collection over Cₚ. Same-weight descent bounds all jumps by the largest absolute weight chosen.
- 576–600. Under a perfect pairing into χᶜ choose dual bases and a frame P for the potentially crystalline side. Express the transpose of the other action by the pairing matrix M.
- 601–624. M times the original action is χᶜ times identity. Apply this to frame columns to make Pᵀ a row basis of weights −c−kᵢ. Counting gives the reflected multiplicity.
- 625–656. For scalar χᶜ the identity rows give rank copies of −c. Twisting any representation by χᶜ shifts u to u−c by taking y=1, without freeness or finiteness for the shift identity.
- 657–698. Suppose the combined embedded coordinates of basis images are Cₚ-independent. The transpose then spans the evaluation space. Pullbacks of arbitrary target form bases span all source forms.
- 699–727. Potential crystallinity on each target supplies weighted bases. Equivariance pulls these weights back. If all targets lacked u, same-weight descent forces every source weight-u form to vanish.
- 728–749. For finitely many jointly injective linear maps the combined coordinate map has zero kernel. Faithful scalar extension gives the needed independence. Only occurrence of a jump transfers here.
- 750–775. With ℤₚ-linear maps take all embeddings simultaneously. Reindex by g⁻¹ to make the relation space Galois stable. TateSen elimination at weight zero reduces to integral globally fixed algebraic relations.
- 776–810. These coefficients belong to ℤₚ. One injective embedding and joint injectivity reduce the relation to basis independence. Applying this to the identity gives the lower bound matching the standard embedding count.
- 811–845. For a potentially crystalline finite free module over a finite coefficient domain use the tower basis over ℤₚ and the weighted bases for each embedding. Identity maps satisfy the all-embedding independence test.
- 846–886. The pullbacks span with the right cardinality. Counting their weights sums the multiplicities. An eigencondition f(ζt)=wf(t) restricts nonzero coordinates to γζ=w and same-weight descent restricts them to u, bounding the dimension.

## Lib/PadicHodge/Kisin/Charts.lean | 1–829

- 1–43. Charts give S inside Ainf, a coordinate system, Weierstrass remainders and approximation of fixed tilt elements. Extension of linear maps to B⁺ is deferred.
- 44–87. Define the tilt constants as the fixed ring of f-fold Frobenius. X^(pᶠ)−X is separable and splits in C♭. Its roots are integral so already in O♭, giving exactly pᶠ constants.
- 88–126. The finite domain is a field and Λ its Witt vectors. A Chart specifies evaluation, a nonunit Teichmüller variable, exponent e and unit series A with XᵉA+p evaluating to an associate of ξ.
- 127–161. Evaluate at elements of a complete ideal by topological nilpotence. For xᵉv=−p the proposed construction is conditional on a chosen unit series evaluating under θ to v.
- 162–198. Lift x by untilting and evaluate at its nonunit Teichmüller lift using Ainf completeness. The proposed generator lies in ker θ and its reduction untilts to xᵉ times a unit dividing p. The kernel criterion gives association.
- 199–230. Finite Teichmüller lifts span Λ modulo p, hence over ℤₚ by lifting. FrobGal preserves the constant field equation coordinatewise. Residue is injective on Witt constants.
- 231–269. Define S as evaluation range, z and the ideal (p,z). FixesThetaZ fixes constants pointwise and θz. IsChartOf requires this stabilizer to lie inside the group image.
- 270–291. The case e=0 would make the generator a unit modulo p. Thus ξ lies in (p,z), implying p∤z.
- 292–315. Cancel the initial X power of a series evaluating to zero. Witt residue kills z because it is a nonunit Teichmüller lift, but detects constants. Hence the shifted constant term vanishes, proving injectivity.
- 316–345. Identify Λ⟦X⟧ with S. The image E=zᵉA+p is associated to ξ in Ainf and θ kills it. In S, z divides E−p and zᵉ belongs to (E,p).
- 346–368. Split off the constant coefficient leaving a multiple of z. Transport the maximal ideal from power series, where the variable and p generate it.
- 369–390. The Noetherian domain S is separated by Krull intersection. Solve shifts by p coefficientwise and use shift surjectivity for X to obtain completeness before transporting.
- 391–423. Identify the extended ideal powers on Ainf. Radical containment and finite generation put sufficiently high powers inside (p,ξ)ⁿ. The two nonunits give separation on Ainf.
- 424–455. Since 1 survives reduction by (p,z), extend it to an adic basis using regularity of z modulo p and of p in Ainf. Its coordinate recovers any s∈S by the single-term expansion.
- 456–478. Name the basis and coordinate λ₀. Applying the S-linear retraction to b=ax for a,b∈S descends divisibility from Ainf.
- 479–507. Frobenius preserves constants and sends z to zᵖ. Successively peel off constants and approximate by evaluations in zᵖ to obtain φ on S. Name φⁿE.
- 508–532. Restriction agrees with ambient iterates. In particular φⁿz=z^(pⁿ) and z divides φⁿE−p.
- 533–561. If g fixes Λ and d divides gz−z, expand gs−s using a constant and z times a tail. Successive approximation gives d divisibility throughout S. For d=ξ this controls θ values.
- 562–589. Transport division by φⁿE to series. Modulo p the divisor has order N=pⁿe since its leading factor is a unit. Translate remainder congruence to an exact division identity.
- 590–626. Completeness of Λ at (p) allows imported Weierstrass division with uniqueness of the degree <N remainder. Expand in the first N powers of z. Prepare inverse Frobenius evaluations.
- 627–655. Set θₙ=θφ⁻ⁿ using bijectivity on Ainf. Writing a=φb proves by induction that reduction of θₙ reads the nth tilt component of a₀.
- 656–680. The same substitution proves Galois equivariance. Transporting ker θ=(E) through the automorphism φⁿ gives ker θₙ=(φⁿE).
- 681–712. The common kernel is p-saturated with zero reduction, hence zero by Witt lifting. If θₙα divides θₙr lift the quotient and apply any S-linear form to descend the congruence modulo φⁿE.
- 713–744. For a ℚₚ-subalgebra K consider its algebraic part. To force y into K by a stabilizer test, show chart values are algebraic. Weierstrass remainders span each θₙ(S) by finite combinations.
- 745–769. Thus each range is finite over ℤₚ, so its values in K are fixed by the algebraic part's stabilizer. Apply Galois correspondence. For y fixed by the pointwise fixer of S, θ_N[y] is fixed too.
- 770–794. Ax supplies fixed algebraic x within ‖p‖. The θₙ(S) increase via φ. Fixing every range fixes S by joint injectivity, so x lies in the generated ℚₚ-algebra. Clear one denominator into some range.
- 795–829. For each later n both a and ax come from S. Nearness makes x integral, allowing division modulo φⁿE via λ₀. Cancel nonzero a in Cₚ. Reduction realizes the Nth coordinate by an nth coordinate, with s allowed to vary.

## Lib/PadicHodge/Kisin/Bicommutant.lean | 1–579

- 1–41. Inside B⁺ use the integral image A of Amax as the bound on endomorphisms. Plan to extend S-linear maps and identify the resulting scalar ring S_B by approximation.
- 42–69. If y belongs to every pⁿA, lift using n=0 and use injectivity and separation of Amax. Additive maps commute with p powers. Product actions preserve A.
- 70–102. θz divides p, so is nonzero. S_B is the preimage under multiplication of the centralizer of S-linear endomorphisms preserving A. In particular S lies inside.
- 103–131. For S-linear f on Ainf, (p,E)=(p,ξ) after extension, so f preserves divisibility by pⁿ measured in Amax. Pairs (x,z) lifting (a,fa)/pᵈ approximate every first component modulo p.
- 132–167. Cancel common pᵈ to obtain the continuity estimate for the second component. Model these pairs as the p-saturation of the graph and apply imported adic extension to the projections.
- 168–195. Localize the resulting Amax map at p. Graph membership with d=0 verifies agreement on Ainf and construction preserves A. Choose the extension.
- 196–229. Membership in the centralizer makes the extension S_B-linear. Extend each coordinate this way. An additive map preserving A and killing Ainf is zero by approximation, cancelling pᵐ to leave errors in every pⁿA.
- 230–258. If m f maps Ainf into S, test commutation for its extended values against integral w. The additive defect as a function of y satisfies density. Then clear a p denominator for arbitrary w.
- 259–287. In particular extended coordinates land in S_B. For v,vu in S_B with v nonzero, the two commutations force vG(ux)=vuG(x). Cancellation uses the domain property of B⁺. Thus S_B contains 1/p.
- 288–317. The distinguished extended coordinate fixes 1 and hence S_B by linearity. Likewise E/p belongs to S_B by multiplying by p first.
- 318–348. Define closure by one fixed denominator power and approximations at every precision. Write ξ/p as E/p times an Ainf unit via association.
- 349–372. For each monomial pull powers of E/p through the extended projection. What remains in Ainf projects to S, yielding a polynomial in E/p. Use this to compare closure with S_B.
- 373–405. The projection fixes approximated elements after scaling by separation, so cancellation puts them in S_B. Conversely clear a denominator, approximate in Amax by polynomials in ξ/p and project term and error.
- 406–429. For arbitrary y take pᵏy=a+pᵏ⁺ᵐw. Approximate a by large finite subsets of the adic basis with error in (p,ξ)ᵏ⁺ᵐ, hence pᵏ⁺ᵐA. The sum of projected w terms stays integral.
- 430–452. Apply identity minus the finite expansion and cancel pᵏ for precision m. Frobenius preserves S_B because y there is a projected value and φ preserves S.
- 453–490. φE is associated in Amax to p, hence invertible in B⁺ with inverse in S_B. When ξ∈(p,ν), ν∈S, project pᴹb=a+νᴹx to obtain an S term and an S_B remainder.
- 491–518. For y in S_B clear denominators and apply the split at ν=z and M=1. Separate the constant of the S term to write every sufficiently large pᵐy as a Witt constant plus z times an S_B element.
- 519–549. If g fixes constants then z divides gy−y by the split, isometry on untilts giving z∣gz, and cancellation of p powers. All z powers dividing y imply vanishing via ξ−pu associated to zᵉ.
- 550–579. For p∤y, ξ∈(p,y) and θy≠0, descend y∣Eᵏa from B⁺ after replacing E by ξ. Cancel ξ powers by primality and the θ condition. Specialize to z.

## Lib/PadicHodge/Kisin/KummerChartExistence.lean | 1–458

- 1–42. Import charts and Hodge–Tate forms. Aim for a Kummer chart over the fixed field of any open image, adding a subgroup with prescribed motions of z.
- 43–79. Factor θ on finite Witt coefficients into the algebraic closure. Integrality over ℤₚ forces the kernel over zero to vanish. Since Galois permutes constants, fixing a coefficient is equivalent to fixing its algebraic image.
- 80–109. Introduce ℤ×Γ with projections, inclusion and Frobenius element. On the perfect tilt combine integer Frobenius powers with commuting Galois automorphisms.
- 110–141. Compare its generator with Frobenius on tilt, Ainf and W(C♭), using fraction field extensionality. Distinct finite-field Teichmüller lifts differ by a unit.
- 142–181. A map to a field therefore embeds the Teichmüller multiplicative monoid. A primitive root generates all nonzero solutions of X^q=X. Thus fixing the q−1 roots of unity exactly fixes Λ coordinatewise.
- 182–214. Assume a closed subgroup acts transitively on every set of nth roots of π. Two tilt elements whose untilts have eth power π should be matched by a single group element.
- 215–244. Untilts of inverse Frobenius iterates are algebraic pⁿe-th roots. The closed sets of transporters are nested by p-th powering and nonempty by transitivity.
- 245–276. Compactness gives one transporter and reduction yields equality of Teichmüller lifts. A Kummer chart requires prime-to-p subgroup index, exact image equal to the fixer of Λ and θz, near-one inclusion and all [ε]ˡ motions.
- 277–315. Compute θₐ after φᵃ. The different bound is 0 for e=1 and vₚ(e)+1 otherwise. Unramified also asks E=z+p. Since ε untilts to 1, root transitivity provides the prescribed motions.
- 316–348. Imported local valuation normalization gives πᵉ associated to −p. IsChartFor additionally asks whole-image fixation, ef equal to index, unramified behavior under inertia inclusion and a residue Frobenius lift.
- 349–379. Obtain e,f, inertia implications, local structure and Frobenius from finite local Galois theory. Residue cardinality forces f positive. Arrange πᵉv=−p with v=1 when e=1 by changing the uniformizer.
- 380–403. Density of Frobenius powers times inertia gives fixation of all q−1 roots and hence Λ. Evaluate with θz=π, use πᵉ associated to p for separation, and restrict Witt constants to local integers.
- 404–426. Teichmüller constants realize all residue classes. Successive approximation lifts each local integer x to V(x). The corrected lift V(v)−V(1)+1 is a unit by testing against V(v⁻¹) in the local series ring and specializes to 1.
- 427–458. The image fixes chart data. Conversely the fixer fixes every local integer and hence the field by inversion. Imported inertia transitivity gives Kummer motions. Take the whole group as subgroup and check the unramified specialization.

## Lib/PadicHodge/ArtinSchreierSequence.lean | 1–518

- 1–46. Work with W(C♭) and the ideal of Witt vectors of maximal-ideal entries. The Artin–Schreier calculation covers the φ−1 step with twisted coefficients. The Γ step is expressly outside this file.
- 47–78. Define W(𝔪♭) as kernel of Witt residue. Coordinatewise this requires every coefficient to be a nonunit. Teichmüller lifts of nonunits qualify.
- 79–109. Record component multiplication and subtraction. Continuity of the orbit of an untilted root gives distance <‖p‖ nearby, hence locally constant tilt component modulo p.
- 110–147. For a valuation radius represented by c/e pick a nonzero component of c. Local constancy there forces the orbit inside the ball by divisibility. Extend continuity to fractions.
- 148–181. Form (ga−a)d as a Witt vector of continuous functions on Gₚ. Evaluation commutes with its operations. Each coefficient enters the open maximal ideal near 1.
- 182–214. Intersect neighborhoods for the first m coefficients and choose maximal-ideal lifts. Initial equality is congruence modulo pᵐ. Prepare diagonal action on W(C♭)⊗T.
- 215–245. Define DiagTensor with left scalar structures and ℤ×Γ action through both factors, using projection to Γ on T. Base change linear and bilinear maps and define pure tensors.
- 246–275. Induct on sums of pure tensors. The action formula there transfers semilinear scalar compatibility to the entire tensor.
- 276–310. Pairing multiplies Witt coefficients. For T=ℤₚ/pᵐ(1) define smallPart as W(𝔪♭) times 1⊗1, an Ainf submodule.
- 311–333. φ commutes with the product group. Γ stabilizes smallPart by preserving nonunit coefficients and moving the cyclotomic scalar across the tensor.
- 334–361. Given φx−x=a+pᵐw with a small, solve separate Artin–Schreier–Witt equations for a in Ainf and w in W(C♭). The first solution has constant residue. Remove that constant and both corrections to leave another fixed constant.
- 362–387. If a constant agrees with a small vector modulo pᵐ, its first m prime-field coordinates are nonunits and hence zero. Tensor induction shows pᵐ kills the twisted module.
- 388–411. Every element has form x⊗1. Subtraction and φ act on that first factor and constants pass across the tensor.
- 412–436. Use the tensor quotient equivalence to translate smallPart membership to congruence modulo pᵐ. Witt surjectivity gives φ−1 surjectivity on the tensor.
- 437–462. Small Frobenius difference implies congruence to 1⊗k by the constant lemma. Lift k to ℤₚ and apply the initial-coordinate test for uniqueness modulo smallPart.
- 463–488. Assume each coefficient vector is fixed modulo pᵐ near 1. For L Witt-linear and L(1⊗y)=d⊗1, only (gx−x)d remains from the pure-tensor difference. Continuity puts it in smallPart. Add by tensor induction.
- 489–518. Bundle annihilation, solvability, existence and injectivity of constants modulo smallPart, and the eventual assertion on L. The neighborhoods in the last clause may depend on v.

## Lib/PadicHodge/Crystalline/FixedRatios.lean | 1–401

- 1–41. Import bicommutant and Kummer existence. Separate three results on bounded de Rham poles, the kernel of the fundamental sequence and near-invariant fractions.
- 42–64. Assume every φⁿy lies in Fil⁻ᵃ after mapping into BdR. For μ∣ν clear a μ denominator in νᵃy. To remove one factor from the denominator, test the numerator under every θφⁿ.
- 65–83. Each φⁿμ contributes at least one filtration step. With a positive remaining denominator the numerator thus lies in Fil¹ after every iterate. The B⁺ divisibility criterion gives μ and induction cancels it.
- 84–115. A φ-fixed element integral in BdR satisfies the bound with a=0. Clear p powers in B⁺ and apply contraction to a singleton at n=0. One more p gives an Ainf fixed point, hence an integer. Divide back for ℚₚ.
- 116–159. Approximate a separable root to arbitrary order from a first-order approximation. Choose gP′=1 modulo P. The polynomial X−gP fixes the root with zero derivative there, squaring the error ideal each iteration.
- 160–180. For local coefficients and yᵢ in B⁺ seek divisibility of the transformed sum by the original in BdR⁺. Regard S_B as a ℚₚ algebra by scalar compatibility of ℤₚ-linear maps after localization.
- 181–199. Fixing the relevant chart values forces fixation of θ(S), hence of Λ and θz by injectivity on Witt constants. The chart condition now puts local coefficients in θ(S_B) by Galois theory. Newton iteration approximates modulo ξᵐ.
- 200–225. Substitute approximants and exchange ξᵐ in BdR⁺ for Eᵐ in B⁺. S_B-linearity preserves this divisibility. Comparing every power gives the DVR inequality even for a vanishing original sum.
- 226–255. If nonzero algebraic x=zv with v integral over the base ring, x⁻¹v gives an inverse in the integral closure, hence z is a unit downstairs. Apply sum divisibility to 1,−a to preserve B=aC on extended coordinates.
- 256–287. From αw₁=w₀ with nonzero Witt denominator extract pʳ times a unit to clear the ratio. Seek such a relation for a pair in S_B with no common z factor.
- 288–315. Split both pᵐγᵢ into Witt constants plus z multiples. The difference aw₁−w₀ equals z times a B⁺-integral element. If nonzero, algebraicity would force z invertible and contradict the pair condition.
- 316–344. If w₁ vanished so would w₀, forcing a common factor after cancelling pᵐ. For invariant b/b′ apply the BdR fixed point result with S=0 to write b=ab′ for local a.
- 345–369. Clear a common μ denominator into B⁺. Some extended coordinate of the denominator must survive by expansion and separation. Divide both coordinates by a maximal common z power, which exists by z separation.
- 370–401. The checked cancellation step for S_B puts the divided pair back in S_B. Cancel the factor in BdR and apply the Witt ratio calculation. For near-identity invariance choose an open subgroup and its Kummer chart. The degree f can depend on that choice.

## Lib/PadicHodge/Crystalline/Regularity.lean | 1–787

- 1–46. Import fixed ratios. Here admissibility means invariant periods span over Bmax. The polynomial tests concern the single linear Frobenius operator attached to a Weil pair.
- 47–80. Distinguish the all-group and near-one filters. Introduce finite families of targets and eventually equivariant ℤₚ maps with trivial common kernel.
- 81–117. Finite support allows simultaneous fixation in a linear combination. For finite-order X image in characteristic zero, the kernel generator divides a separable Xⁿ−1, so root inclusion transfers annihilation over an algebraically closed field.
- 118–145. Inertia survives inversion. Flatness gives injectivity after base change of the finite product map. Take a ℚₚ-linear left inverse at 1⊗y, then extend Bmax-linearly to retract the family.
- 146–176. With nearOne≤F each invariant fraction equation gives coordinatewise Witt ratios. Cancel p powers to divide by b in Bmax and assemble with finite support. Return to the original F relation and cancel b and gb to obtain a fixed quotient.
- 177–205. On a saturated stable submodule apply support elimination. A minimal vector transforms proportionally. Regularity divides by a nonzero coordinate, saturation keeps the quotient inside, and normalization gives the fixed pivot.
- 206–243. Maximize an independent family of fixed periods. Any additional fixed y has by in its span for some b≠0. Independence makes the coefficient ratio invariant. Regularity and cancellation put y itself in the span, producing a basis.
- 244–265. For a retracted map into finitely many admissible tensors, choose fixed bases in each target. Embed the source into finite-support coordinates of the product.
- 266–294. These coordinates intertwine each vector's action eventually. The retraction makes the image saturated as a kernel. Injectivity reflects fixedness, so saturated elimination gives spanning by source invariants.
- 295–323. Apply the retraction result to jointly injective maps after base change. Introduce Weil pairs with s acting on residue by inverse pᵐ power.
- 324–346. A near-fixed Bmax scalar is a Witt constant after multiplication by pⁿ. φᵐs preserves constants and acts trivially on residue, which detects these Witt vectors. Cancel pⁿ.
- 347–373. Define a Bmax-linear operator by prescribing tensor action on a fixed basis. The coordinates of any Dpcris vector are fixed near 1, hence fixed by φᵐs. This verifies the required prescription on the entire fixed set.
- 374–408. At m=0 recover inertia action on Dpcris. Conjugation preserves nearOne, so the tensor image under another Weil pair remains in Dpcris. Check multiplicativity on this spanning set.
- 409–445. The identity case and multiplication give powers. A map equivariant both near 1 and at s carries fixed periods to fixed periods and intertwines the operator there, hence everywhere by span induction.
- 446–474. Coefficient action commutes by functoriality. For the χ⁻ᵈ twist a period unit carries near-fixed vectors to twisted ones. Its transformation and cancellation give the multiplier p^(md).
- 475–500. For jointly injective semilinear maps recover potential crystallinity by restriction of the filter. Near and at-s equivariance yield linear Frobenius compatibility with each target.
- 501–529. Tensor induction verifies scalar compatibility. Horner induction intertwines the evaluation of Q with that of its coefficient image P. Joint injectivity pulls back annihilation. Crystalline representations have identity inertia operators by testing on globally fixed vectors.
- 530–567. For finite free potentially crystalline T express each 1⊗basis element via finitely many near-fixed periods. Intersect their neighborhoods. On inertia there β fixes these generators, and commutation with R coefficients extends the equality.
- 568–606. Equivariant bilinear products of fixed periods are fixed. Bilinear span propagation handles pure tensors, and surjectivity of the lifted map gives admissibility of the target.
- 607–629. With all three potentially crystalline, test the bilinear compatibility of Frobenius on spanning fixed elements in both slots. Use multiplicativity of the product action on Bmax.
- 630–657. For a perfect pairing into χᶜ the character target is admissible. Evaluating on a basis is jointly injective and retracts after base change. R coefficients can move across the pairing.
- 658–680. Expand basis tensors in fixed vectors. Pairing against these gives eventually equivariant maps into character copies. Recombine and use the original retraction, obtaining admissibility of the twisted dual.
- 681–704. Trivial inertia operators on the character make β at t adjoint to the dual β at t⁻¹. Move powers and coefficients across the pairing and use joint detection to transfer the same annihilating polynomial.
- 705–737. Conversely assume potential crystallinity with all inertia operators identity. For each near-fixed period y aim to descend from the subgroup generated by inertia and a small open subgroup, using algebraic elements of Bmax as scalar field.
- 738–766. Choose V whose members admit lifts fixing y. Inertia is normal so each member of U=I∨V decomposes as iv. Lift v by t. The remaining g/t acts as identity on y by the inertia hypothesis.
- 767–787. For imported descent the stabilizer of the U-fixed scalars must lie in U. It fixes the chart's Witt constants and also θz=−p by the unramified chart. The chart condition supplies the inclusion.

## Lib/PadicHodge/Kisin/PeriodMatrixBasis.lean | 1–1033

- 1–43. Import HodgeTateJumps and Regularity. The targets are period bases Q,Z for abstract U and period matrices U from crystalline lattices with bounded jumps.
- 44–76. Uniform denominators will pass from Amax to Ainf by contraction. If x−1 is a nonunit and p∤m then the geometric sum is congruent to the unit m modulo x−1, hence invertible by completeness.
- 77–103. Strip the prime-to-p part from n. Given v∣x−1 and the displayed p-power divisibility after surjection f, the imported power expansion gives p^vₚ(n)f(x−1) times f(s+vy). The geometric sum s remains a unit after correction.
- 104–131. Divisibility of φb by φτ forces all positive θφ tests on b to vanish, so τ divides b. Lift to powers using regularity. Eτ is associated to μ, and E to each translate via ker θ.
- 132–152. Factor φᵃμ up to association as τ times all φᵇE for 0≤b≤a by repeatedly applying φτ=μ.
- 153–173. For n nonzero the prime-to-p exponent contributes an invertible geometric sum, since the base minus 1 is killed by θ. Thus [ε]ⁿ−1 has the same factors up through vₚ(n).
- 174–193. Positive Frobenius factors each reduce to p modulo z. Hence [ε]ⁿ−1 divides τE times p^vₚ(n)+βz for some β.
- 194–219. A height h matrix U has UW=(Eτ)ʰI, φU=vUF with S_B entries in F and left inverse over B⁺, integral Galois corrections for chart fixers, and stability of Eʰ divisibility under extended coefficient maps.
- 220–246. Density lifts φf′=fφ to extensions because the defect preserves the integral image. The conjugate φ⁻¹fφ on Ainf is S-linear since φ carries S into S.
- 247–265. Clear finitely many denominators of U with pᵏ. When Uy=eʰw, y integral and e∣μ, another p²ʰ suffices to put w in the Amax image.
- 266–291. For the prescribed transformation of solutions under Fφ apply F′ to the equation for Wx′. Descend φτ divisibility to τʰ∣Wx′. Divide and cancel to solve Uy′=Eʰx′.
- 292–314. Suppose the elements of P correspond to S_B vectors with identical Ainf relations. Extended coordinates applied to relations extract S relations. Thus S independence persists over Ainf and rank is at most the matrix size.
- 315–344. IsPeriodBasis demands nonsingular Q over Ainf, Z over S_B, UZ=EʰQ, S spanning for S_B solutions and a row divisibility test even for B⁺ solutions. The scalar inverse relation makes U injective.
- 345–379. For Uy=Eʰx integral and U f̂(y)=Eʰw, first use WU=(Eτ)ʰI to bound denominators of y. Extensions keep integral images. Apply the estimate for U to bound w uniformly.
- 380–412. For Frobenius descent take x′=φ⁻¹(vEʰx). Transform Ua=rx′ using φU=vUF and cancel v and U to get Fφa=φ(r)y.
- 413–437. Solve for y′ and set f′=φ⁻¹fφ. Stability supplies w′. Pass f̂ through F and φ(E)ʰ by S_B-linearity and cancel φ(E)ʰ after applying φ to obtain φw′=vEʰw.
- 438–469. Form V of all pᵐwᵢ using the uniform integral bound. Writing ξ=Eη gives the contraction multiplier ηʰv⁻¹ for this entire set. Contraction yields Ainf lifts after total exponent h+1+m.
- 470–498. Define P by solvability of Uy=Eʰx with y over S_B. Chosen solutions preserve and reflect relations by injectivity of U and Eʰ. Apply the coordinate rank bound.
- 499–521. For za=pb in P cancel z modulo p in each Ainf entry, then divide the solution by p inside S_B. With torsion freeness, separation and bounded rank, imported freeness gives a finite S basis.
- 522–540. Embed the basis indices in d and pad to a square family. Assemble Q from elements and Z from solutions. The original basis gives spanning, with nonsingularity still to prove.
- 541–569. If p∤δ, p factors can be removed from dot-product divisibility. For lQ=δg and a B⁺ solution, set the uniform lifting exponent N and the separate integral loss k.
- 570–596. Apply all extended coordinates to y. Stability and uniform lifting give vectors x′ᵢ over Ainf, represented by Qsᵢ since their scaled solutions are over S_B. Expand y to precision m+k and form the residual vector t.
- 597–618. Divide the expansion error by pᵐ⁺ᵏ using 1/p. Its integrality and the loss estimate give pᵐ divisibility of t in Amax. Pull this back to (p,ξ)ᵐ entrywise for the row error.
- 619–645. The closed divisibility lemma on Ainf now gives δ∣l·pᴺx, and cancellation yields δ∣l·x. Combine with the spanning matrix to seek a period basis.
- 646–671. If lQ=0, choose δ=zⁿ for every n and use Wx as the solution for τʰx. By z separation and τ≠0 all dot products with l vanish. Thus Q has nonzero determinant.
- 672–709. For a lattice basis e define invariant columns by ρ(g)gM=M. IsPeriodMatrixOf packages this, Eτv=μ and U=(Eτ)ᵃM of height a+b with Frobenius factor vᵃ.
- 710–748. Apply actions entrywise. A crystalline basis of fixed periods reindexed to the lattice basis gives invertible M. Commutation with Galois preserves invariance of its Frobenius twists.
- 749–777. Map M into BdR and take a Hodge frame with the whole group filter. Y is globally fixed. Inverse rows after θ on W show every displayed weight occurs as a jump.
- 778–798. A lower bound on the exponents gives filtration membership entrywise after right multiplication by an integral inverse. Bounded poles on all Frobenius iterates clear via Eτ by the fixed ratios file.
- 799–822. Construct a frame separately for each twist. Apply the lower bound −a to M and the negated upper bound −b to the inverse via the inverted frame. This gives B⁺ representatives for both scaled matrices.
- 823–859. The fixed ratio theorem at denominator 1 puts fixed Bmax scalars in S_B after clearing and cancelling p powers. Invariance of M and N makes M⁻¹N fixed, giving the transition matrix there.
- 860–891. In the Hodge frame the inverse Y is the adjugate with entries in the local field by fixation. Row divisibility gives integral multipliers sℓ comparing Y⁻¹y with its transformed counterpart. Test Eⁿ divisibility via ξⁿ in BdR⁺.
- 892–922. Write U=(Eτ)ᵃW diag(tᵏ)Y⁻¹ over BdR. Map row relations into the field to compare U f̂(y) with W diag(s)W⁻¹Uy.
- 923–953. The diagonal matrices commute, giving the claimed vector comparison. The conjugating product has coefficients in BdR⁺, preserving ξⁿ divisibility. This builds the stability input for the period matrix theorem.
- 954–985. Choose v, the inverse w of φE, and invariant M with scaled representatives U,U′. Lift transitions X=M⁻¹φM and X′ in reverse to S_B. Check X′X=1 by injectivity.
- 986–1003. U′ provides the scalar inverse at height a+b. Take F=(φE)ᵃX with left inverse wᵃX′. Since φ(Eτ)=φE·vEτ, the Frobenius relation has factor vᵃ.
- 1004–1033. Every chart fixer lifts to Γ. Multiply its representation matrix by rᵃ with r correcting the conjugate of Eτ. Verify after embedding in Bmax and assemble the four clauses. The stable lattice itself remains for later files.

## Lib/PadicHodge/Kisin/KummerChartDeRham.lean | 1–484

- 1–38. Introduces pₐ = φᵃE, δ = zτ, a bound for the different and a field of values for transporting relations. The filtration comparisons take place after applying inverse Frobenius on Ainf.
- 39–82. The Galois monoid is Γ′ inside ℤ × Γ. Pull p-divisibility of pₐ back to E and hence ξ to rule it out. Both pₐ and δ therefore give Witt units over the fraction tilt.
- 83–111. Weierstrass division supplies R of degree < e representing zᵉ mod E. P = Xᵉ − R vanishes at z mod E. For e = 1 its derivative is one.
- 112–138. For m = vₚ(e)+1 exclude pᵐ dividing θP′(z) by lifting a quotient mod E through coord₀. Remainder uniqueness forces equality P′ = pᵐ rem(x) of polynomials, since both have degree < e.
- 139–165. The leading coefficient e would be divisible by pᵐ in Λ, then in O_C, hence in ℕ by the p-adic norm. Obtain openness for Γ′, pₐ ∤ p and divisibility of φᵇτ by pₐ for b > a.
- 166–198. Primality and the differing behavior on φᵇτ distinguish pₐ from p_b. Galois commutes with Frobenius. The Teichmüller coordinate gives δ ∣ φᵃδ and evaluation after φ⁻ᵃ excludes pₐ ∣ δ.
- 199–234. Reduce δE ∣ gs − s for s ∈ S to zμ ∣ gz − z using fixed constants. The ratio of tilted coordinates has untilt one by cancellation, so every forward Frobenius of its Teichmüller lift minus one dies under θ. This yields the μ factor.
- 235–269. Define φ⁻ᵃ followed by inclusion in BdR and generate 𝒦ₐ over the Γ′ fixed constants by products from S_B and φ⁻ᵃS. The map detects zero and the Galois action preserves Filⁿ by the cyclotomic law.
- 270–307. Establish equivariance. Membership of φ⁻ᵃr in Fil¹ detects pₐ ∣ r. In the complementary case its image comes from a BdR⁺ unit, so multiplication by any integer power preserves and reflects each filtration condition.
- 308–336. The image of pₐ is associated to t, also handling negative powers with the inverse unit. Taking either factor one identifies the product-generated field with the field generated by both images.
- 337–369. The level-zero image of S factors through S_B, giving 𝒦₀ ⊆ 𝒦ₐ. Tate–Sen applied with zero submodule puts Γ′-fixed elements in the constants and hence in Fil⁰ and 𝒦₀.
- 370–400. To transfer a finite relation with coefficients in 𝒦ₐ modulo any BdR⁺-submodule, extract a common inverse denominator. Expand the remaining algebra elements as constant linear combinations of products using multiplicative closure.
- 401–430. Conjugating the S-linear map by φᵃ retains S-linearity since forward Frobenius preserves S. Apply the chart divisibility theorem to the expanded sum indexed by dependent pairs. S_B-linearity of the extension gives an integral multiplier for the whole sum.
- 431–455. Restore the common denominator, preserving the same BdR⁺ multiplier and hence submodule membership. For the Galois congruence, approximate an integral value x by Ainf mod ξ after scaling by pᵉ.
- 456–484. Apply the relation theorem on two terms using coord₀ to replace the approximant by φ⁻ᵃs. Add the assumed congruence on the translates of s to the translated Fil¹ errors, then cancel pᵉ using pₐ ∤ p.

## Lib/PadicHodge/RadiusLemma.lean | 1–542

- 1–37. States the intersection, motion and radius assertions, citing Dwork’s trick in Kisin and Bhatt–Scholze. The factorization needs 3e ≤ pˡ and the specified motion tz = [ε]z.
- 38–62. Prepare the trivial correction for E associated to ξ and the factorial valuation recurrence with natural subtraction. Transfer τ-divisibility of Eʰa in B⁺ to divisibility of a in Ainf via θτ ≠ 0.
- 63–100. Extract each τ factor using the single-factor test, cancel τᵐ in the domain B⁺, then extract each z factor. Specialize to τzⁿ and τᵐ separately.
- 101–132. If Eʰa is in S_B cancel Eʰ by bicommutant saturation and recover a in S from the extended projection and injectivity. Combined with τ extraction this proves Ainf[1/τ] ∩ S_B[1/E] = S in cleared form.
- 133–175. Frobenius restricts to chart Frobenius and raises z to pˡ. Write ty − y = zb for y ∈ S_B. Project a scaled positive Frobenius iterate of y mod E into S. Fixed θS and nonzero θφⁱ⁺¹z force θφⁱ⁺¹b = 0 for all i, giving τ ∣ b.
- 176–204. From p ∣ ξ in Amax and the shape of E obtain pⁿ ∣ zᴺ whenever en ≤ N. Truncate at X = zᴺ/p² by induction, clearing p²ᴰ to leave an S term and a zᴺᴰ tail.
- 205–230. Separation in z shows the extended projection fixes each evaluation when N > 0. Define the S-vectors whose matrix images reduce to natural vectors mod Eᴬ.
- 231–260. For eA ≤ Nδ the tail after δ steps is pᴬ times an Amax element. Projection then approximates p^(2δ) ev(G) by S mod Eᴬ. Encode this approximation entrywise using two quotient matrix maps.
- 261–283. When VM reduces to a natural scalar matrix, all columns of M are generators. Approximate p^(2δ)V⁻¹ and p^(2δ)V by M and M′. The columns of p^(4δ)I − MM′ also qualify, proving the full span bound.
- 284–309. Set up one row step with qYᵢ − zⁿ⁺¹W integral, tY = YG and G ≡ I mod τz. The chart exponent lemma relates [ε]ⁿ⁺¹ − 1 to τE(pᵛ + βz), v = vₚ(n+1). Both motion errors admit τz.
- 310–340. Expand AG − tA for that integral row A, cancel the Y terms and use E − p = zr. Extract τzⁿ⁺¹ inside Ainf. Projection of the quotient gives pᵛ⁺¹Wⱼ ∈ S + zS_B.
- 341–375. Use separation for the ev(X)-adic powers since z divides ev(X). Index approximations by rows with the integrality condition, weighting φˡWⱼ by p to the exponent n − vₚ(n!) + 2. Y = I + zW gives the initial row.
- 376–401. Advance n by one with the previous row lemma, scaling q and correcting A. The factorial recurrence balances the extra p² in φˡz = p² ev(X), making each step an evaluated constant plus ev(X) times the next value.
- 402–432. The radius hypothesis ensures z raised to pˡ is p³T, so p-adic completeness allows evaluation at pT. Form B from scaled constant terms of the projection of p⁻ʰZ′ and construct the prospective remainder W.
- 433–454. The terms of W lie in S_B and B is fixed by all g fixing Λ. Project Z′Z = EʰI, using S_B-linearity against Z and Eʰ − pʰ divisible by z to verify BZ = I + zW.
- 455–486. Package fixedness of C, φˡZ = (φˡE)ᵇ CV and the uniform span assertion. The exponent b is arbitrary and independent of the height h in the left inverse equation.
- 487–511. Build the evaluation and normalize Z by B. Apply τz divisibility to Z′(tZ − Z) and descend through Eʰ to get G ≡ I mod τz in Ainf. The row construction gives F and constant-term tests give two power series units.
- 512–542. Evaluate I + XF as φˡ(BZ) and write φˡE = p ev(ε) for the scalar unit. Absorb εᵇ into the matrix unit to obtain V over Amax. Invert pᵇφˡB for C, check its fixedness by commutation and apply the span bound.

## Lib/PadicHodge/Kisin/PeriodMatrixFrame.lean | 1–508

- 1–46. Frames complete the period basis by partial inverses and action matrices. The introduction distinguishes this matrix existence theorem from finite height or a categorical equivalence. The determinant argument uses reduction π to the tilt.
- 47–69. Maximize the set of selected rows among matrices with determinant surviving a map R. Replacing any missing row by a test row forces zero determinant after R, so the adjugate column annihilates the test set. Separation contradicts the row expansion.
- 70–100. Normalize a minimal-support kernel vector over a valuation domain by an entry dividing all the others. Any endomorphism carrying it into the kernel fixes it since the difference would lose the entry normalized to one.
- 101–130. Compose adic coordinates with rows of Q. The resulting dot products pick out coordinates of Qt, and noninvertibility of z gives separation for the powers of πz in the tilt.
- 131–153. Vanishing of all reduced coordinates forces π(Qt) = 0 via adic approximation, so saturation verifies separation. Select N over S with surviving determinant. Separately, a kernel coordinate mapping to one makes the mapped determinant vanish over even a general commutative target.
- 154–191. Reduction intertwines the Frobenius and Galois actions and transports kernels through a left multiple. Assuming p ∣ det Q gives a normalized vector killed by πQ. The left-multiple condition on the fixer of S forces this vector to be fixed.
- 192–220. Let K = π(det B det N) ≠ 0. Approximate each coordinate of the vector at component M by S at a common later M + n. Iterate QB = ρφQ to produce a twisted product C carrying a raised to pⁿ into the kernel, with Kπ(det C) ∣ K raised to pⁿ.
- 221–245. Match the approximation to show θφ⁻⁽ᴹ⁺ⁿ⁾ kills QCs mod p and transfer vanishing through the chosen coordinates to NCs. Its determinant vanishes in that component since one vector entry is one. Divisibility now kills component M of K for every M, a contradiction.
- 246–276. Transport UZ = EʰQ through a semigroup action with correcting factors for U and E. To show Q divides U, first apply the asserted span for all B⁺ solutions to UU′, obtaining QL = τʰI.
- 277–299. Approximate entries of U over Ainf mod μʰ with one common p-power denominator. Rewrite the approximant as a right multiple of U using UU′ and μ = Eτt. Apply the span property then recover the error via QL and invert p.
- 300–325. If p divided det B the Frobenius equation for Q would inductively force all p-powers to divide det Q by bijectivity on Ainf. This contradicts nonvanishing by separation. State the Frobenius construction from the S_B span.
- 326–347. Apply the action identity with v⁻¹ and E/φE, the latter in S_B. Columns of the resulting solution remain in S_B, so the original span gives QB = v⁻¹φQ with B over S.
- 348–368. For g fixing Λ and θz use the period matrix action and the associate relating gE to E to obtain UgZ = EʰρgQ. This step does not need the Frobenius relation.
- 369–395. If Qs = pw, then Zs/p over S_B solves the equation for w. Write w = Qs′ and cancel Q via nonzero determinant to prove the saturation needed for the reduced determinant.
- 396–421. For the pointwise fixer of S, the action is a permissible S-linear operator preserving the Amax image. Commutation evaluated at one gives gZ = Z. Cancel Eʰ and use injectivity to obtain Q = ρgQ.
- 422–440. With p ∤ det Q available, test each solution column against rows of adj Q via the period basis divisibility property. Divide adj(Q)X by det Q and cancel det Q to obtain QL = X.
- 441–470. State all six frame properties and invoke the period basis, partial inverse of U and Frobenius relation. The S_B span and divisibility for general B⁺ solutions enter separately.
- 471–488. Invert φE and p in S_B. Obtain B, then nonvanishing of π det B, saturation and the Galois relation, proving p ∤ det Q. The strengthened span now gives QL = τʰI.
- 489–508. Factor U = QY and use regularity of the mapped det Q to obtain YZ = EʰI. Apply the same span to the Galois equation to express ρgQ = QG, then cancel U by injectivity to get gZ = ZG.

## Lib/PadicHodge/Kisin/Modules.lean | 1–737

- 1–34. Introduces a Kisin module inside W(C♭) ⊗ L and decomposition by finite-field letters. The last two results bound generators of type u modulo the preceding type and lower the type at missing jumps.
- 35–76. The comparison with Berger and Wach concerns upper bounds at each letter. Trivial Galois action modulo the variable is outside the claim. Fix the semilinear action, tensor, filtration and saturation conventions.
- 77–107. Saturation pulls back the monoid torsion of the quotient. It contains the original submodule and permits cancellation of any divisor of a monoid element by multiplying the witness by the complementary factor.
- 108–139. Prove induction by stripping the generators of the denominator monoid. Letters form the cyclic unit group of the finite field in the tilt, of order pᶠ − 1 invertible in ℤₚ.
- 140–169. Define Frobenius permutation, multiplicative Teichmüller lift into S, and a coefficient ring with chosen ζ satisfying ζᑫ = 1. Exact order q is unnecessary.
- 170–198. JumpLattice packages a representation with InClass over Γ′, embedding jump bounds and the inclusion of each applicable embedding set into its letter set. Define backward Frobenius and orders 0 before l and −u from l onward.
- 199–232. Define the ambient tensor, induced maps, Ainf lattice and Ainf-linear BdR functionals. Invariance is initially tested only on 1 ⊗ L, and the product group acts semilinearly over Ainf.
- 233–262. Intersect the τ-saturated lattice with the Fil⁰ conditions for all forms after every strictly positive Frobenius iterate. Define crystalline forms using Bmax lifts and impose values in 𝒦₀ as a separate S-linear condition.
- 263–293. Form N by applying the field condition. Define the Frobenius image via inverse comap and the localization via saturation by all φᵃE followed by the field condition. Introduce intertwining maps and multiplication by ζ.
- 294–327. Define letter eigenspaces and the cyclic average of ω(i)⁻¹ζ. Type u tests the i projection against Fil⁻ᵘ. Multiplicity sums jumps at embeddings above i. Set up the fraction span and the least symmetric jump bound.
- 328–362. Evaluation at a uses inverse Frobenius before the functional, giving semilinearity for φ⁻ᵃ into BdR. Tensor induction shows extended equivariant maps commute with the product group action.
- 363–394. Extension takes the integral span into its counterpart and pulls invariant forms back. These facts transport both the τ denominator and the filtration conditions, and then the separate value-field condition for N.
- 395–428. Functoriality extends to the Frobenius images. Compute the letter operator powers on pure tensors and identify its fixed part with the ζ eigencondition. Equivariant maps commute with the averages.
- 429–456. An action transporting the inverse Teichmüller scalar transports the projector. Γ′ fixes the scalar and l Frobenius steps permute letters by the pˡ power.
- 457–493. The geometric sum of a q-periodic operator has fixed image. Averaging fixes the eigenpart pointwise, so projector fixedness tests membership. Galois preserves each part and Frobenius membership uses the backward letter.
- 494–518. Identify the level-zero Frobenius module and unit actions. Compute the ℤₚ-rank of Witt constants by identifying the index of p multiples with the size of the residue field.
- 519–548. Evaluate on a chosen ℤₚ-basis whose tensors span the integral lattice. Agreement extends to the fraction span by cancelling a nonzero Ainf scalar in BdR. This only asserts uniqueness there.
- 549–582. Compare an invariant form to its conjugate on basis values to get equivariance on the fraction span. Semilinearity carries the lattice into itself and transports denominator witnesses under the full product group.
- 583–617. Evaluate all integer powers of the Witt unit for φᵇE by reducing inverse powers via surjectivity. Projected generators stay integral, so composing with the projector preserves invariance. Evaluation respects the induced maps.
- 618–644. Character orthogonality follows from cyclicity and reduction of Teichmüller lifts to the zeroth component. In the two sums for all projectors only the constant power remains, yielding the identity after division by q.
- 645–676. Extract the coefficient of t⁻ᵘ in the projected lattice values of a type-u form. Uniqueness before reduction lets θ turn these coefficients into a ℤₚ-semilinear map to ℂₚ.
- 677–699. The leading maps transform by χ⁻ᵘ and send ζ action to θω(i). Choose a basis among them and use the potentially crystalline jump theorem supplied by InClass to bound the dimension by jumpMultiplicity.
- 700–719. Uniqueness of coordinates under the common transformation law makes them Γ′-fixed. Lift them to fixed algebraic constants using the local field theorem. Subtracting that combination preserves invariance and kills the leading coefficient, strengthening filtration by one.
- 720–737. If n lies outside the prescribed letter set, every contributing embedding has zero jump by InClass and the inclusion hypothesis. The spanning family is then empty and every type-n form already has type n − 1.

