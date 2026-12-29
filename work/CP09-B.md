## New/Derivatives/Sharpness/BoundAttained.lean | 1–447

- 1–49. A near-weight degree l will have one common nonzero scalar t with bounded conjugates. The prime-specific coefficient and indicator are allowed to vary. The passage from twelve curve series to one indicator uses Fourier inversion.
- 50–68. Embed the variables of each copy with a fixed middle index b. At (x,b,()) all summands of copyExponent outside b vanish by support, recovering α_b.
- 69–95. In the coefficient antidiagonal the tuple of embedded exponents contributes the product of the separate coefficients. Any other nonzero contribution would have every exponent supported on its own copy. Restricting the common sum to each copy forces the same tuple.
- 96–117. Applying ιₚ to the linear form supported in b gives the rename of the mapped one-copy form. Substitution composition with zero constant term carries this equality through the Taylor series.
- 118–145. For nonzero natural factors use the product of norms p^(−v) to sum valuations. Set the definite Hom space to twelve rows and one column, with jet scale conj(piMBar) times jetScale.
- 146–169. The datum uses the Gaussian at infinity, the chosen class indicator at the modulus and vacuum elsewhere. The intermediate vector must simultaneously realize the prescribed product, have integral finite values and have the stated signed translation periods.
- 170–188. Under 3e_bi ≤ c_i write y^e θ^c=(yθ³)^e θ^(c−3e). The section degrees (c−3e,0,e) have the required weight. Match the area and norm M hypotheses of the tight frame construction to obtain F, integrality and periods.
- 189–215. The curve period divided by conj(piMBar) and areaScale cancels the jet normalization down to periodFactor. Translate by zero, expand each monomial section, map substitutions and regroup the product first by copy.
- 216–244. For modulus ideal (piM), linear functional L and vacuum value v at any finVec y, Fourier inversion expands M^(12f) F in translates with piMBar clearing their denominators. The averaging identity bounds each coefficient c_i times v by one in norm.
- 245–263. The cleared lattice condition lets each translated vacuum expand into residue indicators with additive character factors. Apply L and multiply by v, indexing the double sum by Fourier terms and residue classes.
- 264–271. Maximize the mapped norm of L on the finite family of indicators. Character norms are one and |c_i v| ≤ 1, so the ultrametric sum costs no factor for the number of terms.
- 272–299. To transfer a LeastValLE witness require c_i ≥ 3|l| for every frame vector. Seek a multi-index γ whose twelve components at each place sum to l there, with a lower norm bound involving M^(12f) times the integral vacuum value.
- 300–322. Monomial replacement gives e_bi ≤ |l| and permits the construction of F. Use L=vacuumScale¹² times extraction at copyExponent after twelveTaylor. The disjoint coefficient identity gives norm ≥ p^(−r) before scaling. Regroup vacuumScale¹² with the vacuum to apply the indicator bound.
- 323–348. For the Archimedean estimate only the upper degree cutoff is needed. The integral vacuum costs exp(12 constantBound q₁²) under any automorphism. For n=⌈6b/k⌉ each loss product is ≤ (2b+n)^n using lτ ≤ 2b.
- 349–368. M^(12f) and the squared loss products contribute at most 12f log M+2fn log(2b+n) to the exponent. The data logarithmic bound absorbs this and the vacuum cost into fmb/k.
- 369–401. Choose a nonzero integral vacuum value c₀ and set t=M^(12f)c₀∏Bτ². All factors are nonzero. Its conjugate bound precedes the quantifiers over modulus with the prescribed ideal, prime and embedding.
- 402–418. Encode l as ν and choose the unit frame form at p. Since |ν| ≤ 2fb, the frame multiplicities ≥ 6fb suffice. Apply the twelve-copy estimate at r=Sₚ+2∑v(Bτ)−v(l!) and extract γ and the indicator y₀.
- 419–447. Factor t as the nonzero scaled vacuum times (∏Bτ)². Multiplying the bound by ‖l!‖ and dividing by ‖t‖ cancels both loss terms, the factorial correction and scaled vacuum norm. The remaining lower bound p^(−Sₚ) is on the normalized coefficient.

## New/Derivatives/Sharpness/Cases.lean | 1–690

- 1–53. Assume a tight frame with multiplicities c at level M and a form with unit coefficients. For κτ ≤ lτ ≤ κτ+x^42 the aim is a twelve-copy valuation allowance Sₚ+2∑v(Bτ) after restoring l!. The hypotheses used differ by splitting type.
- 54–75. If Ny is algebraically integral with p∤N, N has valuation norm one at every place above p, so y is integral there. Multiplying the forms by s rescales the theta series by s through linear substitution.
- 76–104. Write β=piMBar with ββ̄=M, hence β≠0. Use u_i=w_i/β and scale 𝔰=ιₚ(periodFactor β̄). The original resolution forms multiply the conjugate embeddings of w_i by periodFactor before mapping.
- 105–121. The squared complex norm of β̄ jetScale is M/Ω by the product formula for β and the jetScale norm. Every chosen embedding restricts identically on K, giving Φτ(u_i)=Φτ(w_i)/β.
- 122–152. Divide the frame Gram sum by M to obtain the identity resolution. The conjugated denominator β̄ in the dagger forms cancels against 𝔰, recovering the resolution forms entrywise.
- 153–176. Nonsplitting rules out divisibility of q₁ and either level prime because such primes split. Thus q₁M is available as a denominator prime to p.
- 177–191. q₁α and the finite frame image α⁻¹w_i are integral, so q₁w_i is an algebraic integer. Verify q₁M u_i=q₁w_i β̄ after a faithful embedding, giving integrality above p.
- 192–216. When p∤q₁M the two integral factors β and β̄ have product of mapped norms one, forcing each norm one. The period factor also has unit norm away from q₁, making 𝔰 a unit at every nonsplit prime.
- 217–236. At inert p take the integral coefficients c_i ιₚ(Φτ(u_i)). The resolution expresses 𝔰 times each coordinate in the span of the forms. The six-copy span criterion gives cost zero in arbitrary degree.
- 237–266. Apply the imported normal form to the integral resolution with scalar 1. Rescaling by 𝔰 multiplies λ(e,j) by 𝔰^((p^e+1)p^j), preserving odd leading units. The valuation of ϖ remains ρ.
- 267–280. Integrality of every resolution form follows directly from the finite frame image and period factor, including at primes outside the nonsplit argument.
- 281–324. Divide primes into split, large inert and small nonsplit. Near weights imply lτ ≤ 2b. For p>k and m=⌈6b/k⌉ the quotient iτ=⌊(lτ−m)₊/p⌋ is ≤ 2b/k ≤ m.
- 325–340. Inertness puts exponent one in the restricted sum and gives v(π)=1. Nonnegative summability therefore bounds (κτ/p−κpartner)⁺ by the local prediction.
- 341–360. For large inert p remove the m terminal factors at cost v(Bτ). One Legendre step leaves iτ+v(iτ!). Since iτ ≤ m the latter factorial divides m! and costs at most a second v(Bτ).
- 361–371. The allowance x^42 ≤ m implies iτ ≤ κτ/p. Subtracting jτ=min(iτ,lpartner) leaves (iτ−lpartner)⁺ bounded by the exponent-one prediction.
- 372–390. For p ≥ 3 and l=ν′+ν″+η sum the three-part multinomial estimate at all places. The total error for replacing v(l!) by split factorial valuations is ≤ 3f(log b+2).
- 391–420. For p ≤ k suppose each near exponent agrees with eτ and jτ is its quotient. Since γ ≤ 1, using l in place of κ costs ≤ x^42 per place. The partner-minimum identity and v(π) ≤ 1 bound the difference γ|κ|−Sₚ by ∑Rτ.
- 421–436. The near contribution κτ/p^e is ≤ jτ+1 by the floor inequality. The bound for Rτ and the loss product absorb 3(log b+2)+x^42+Rτ−jτ at each place. Sum to get the comparison with one ∑v(Bτ).
- 437–455. Any competing odd exponent ≤ eτ reaching the selected end from a selected start itself defines a near pair. Shared-end uniqueness therefore gives the coupling family criterion.
- 456–478. With jτ=⌊lτ/p^eτ⌋ a near start has no incoming degree and its powered degree fits by Euclidean division. A place outside the starts with no incoming pair has both degrees zero.
- 479–494. End uniqueness reduces the incoming sum to one jτ. Since p^eτ ≥ 2 and lτ ≤ 2b, jτ ≤ b, which fits the b-place at the end.
- 495–521. Fixed-exponent partners permute the places by group multiplication. In the large-prime case every t receives from a unique τ. The outgoing degree pj_t ≤ (l_t−m)₊ and incoming degree jτ ≤ min(m,l_t) jointly fit even if both occur.
- 522–539. At a split prime the exponent set is empty and γ=0. The unit form gives cost −v(l!) in six copies for any l. Six more at degree zero preserve it.
- 540–557. Large inert primes satisfy p ≥ 13. Choose all places with exponent one and jτ the truncated minimum. An odd competitor ≤ 1 must equal 1 and partner injectivity forces the same start.
- 558–579. Split off the coupled degree using the large-prime fit. Apply the normal form and first coupling estimate at cost −∑jτ, then the zero-cost span bound to the residual η. Sum the local factorial comparisons to pay two loss products per place.
- 580–613. A nonsplit prime distinct from d is inert. For small nonsplit p>2 an empty selected family gives degree zero, including at d. Otherwise a single near pair forces inertness and the second coupling estimate retains both factorial corrections.
- 614–641. For p ≤ k nonsplit, again p ≥ 13. Select all near starts, choose their exponents and set j to the quotient there and zero elsewhere. Exponent uniqueness proves the comparison hypotheses for every near pair.
- 642–659. Complete ν′+ν″ to l by η. Add the near-pair witness and the six-copy unit-form witness at η. Since j vanishes off the selected starts the resulting cost is γ|l|−∑j−v(ν′!ν″!η!).
- 660–668. Pay the multinomial error to recover v(l!). The small-prime comparison already includes that error and needs only one ∑v(Bτ).
- 669–690. Use nonnegative losses to weaken the split and small-prime bounds to the common two-loss statement. The remaining nonsplit p>k exceeds d by the parameter bounds, so the large inert proof exhausts the cases.

## New/Derivatives/Sharpness/Couplings.lean | 1–623

- 1–48. Separate powered and linear variables in two copies to isolate the valuation gain from differentiating the exponential. The exact coefficient calculation precedes transfer to six independent theta factors.
- 49–68. A family selects odd eτ and requires any odd a ≤ eτ reaching the same partner from a selected start to have the same start and exponent. This implies distinct selected starts have distinct partners by ordering exponents.
- 69–92. ν′ has multiplicity p^eτ jτ on selected starts and zero elsewhere. ν″ sums jτ over each partner fiber. Total degrees sum the corresponding multiplicities even before imposing uniqueness.
- 93–122. For F=W exp(κΞ), invertible integral W gives ∂W=WB with B integral. Since Ξ has zero constant coefficient, formal differentiation yields ∂F=(κ∂Ξ+B)F.
- 123–143. With ‖κ‖>1, κ⁻¹ is integral and reduces to zero. Rewrite ∂(gG)=κg′G where g′=gA+κ⁻¹(∂g+gB) for ∂G=(κA+B)G. Only gA survives reduction.
- 144–166. Iterate on a finite index set, allowing repeated differentiation variables. A single integral g works for all remaining test polynomials f, contributing κ^#T and reducing to the product of the A_i.
- 167–194. Encode the two exponents on disjoint copies. Projection adds them while their factorial product splits by injectivity on each copy. Even a common underlying coordinate introduces no multinomial here.
- 195–223. Reduce the derivative of the coupling sum at the selected partner and zero all unselected variables. Any competing nonzero term through degree p^eτ must be a pure power from another selected start with odd exponent ≤ eτ. The family condition forces the specified monomial.
- 224–250. A constant term one gives lowest term one under total degree. For g reducing to the product of partner derivatives, the aim is a unit at ν′ after multiplying by any integral U with this constant term.
- 251–271. The residue of each l(eτ,0) is nonzero by the unit hypothesis. Multiply the lowest terms after zeroing outside variables, then include U. The nonzero resulting coefficient forces the original residue nonzero, equivalent to norm one.
- 272–303. couplingSubst sends copy zero to z′+z″ when δ₀=1 and all others to δ_c z′. Integral δ gives integral substitution. The z″ derivative kills every other factor, so the logarithmic derivative is that of the first evaluated at z′+z″.
- 304–323. Uniform rescaling multiplies the chosen coefficient by ϖ^total degree. Multiplying the z′ differential monomial by one z″ variable per indexed partner occurrence gives exactly the paired monomial.
- 324–347. Apply the iterated derivative lemma to the substituted product G. Setting z″=0 after reduction removes the extra copy from each substituted derivative, yielding the product of the original ∂Ξ factors.
- 348–378. For the exact norm identity assume the rescaled product at z″=0 is integral U with constant term one. The needed unit W and odd-index units l(a,0) concern the given normal form of F.
- 379–398. Index derivatives by pairs (τ,i) with i<jτ, giving J=∑jτ factors κ. After restricting to z″=0 the remaining ν′ coefficient of gG has norm one by the reduced lowest-term argument.
- 399–415. Expand both monomial jets. Cancel ν′! using characteristic zero, leaving ‖ν″!‖ times the paired coefficient norm equal to ‖κ‖^J. The cancellation needs nonvanishing alone.
- 416–449. At inert primes ρ(p+1)=1/(p−1), so κ=ϖ^(p+1)/p has norm p^(1−1/(p−1)) when v(ϖ)=ρ. The strict inequality needed for residue elimination uses p>2.
- 450–464. Compare constant terms in Θ(ϖz)=W exp(κΞ). Both Θ and the exponential start at 1, so integral W is automatically a unit.
- 465–490. Use the six scales with δ₀=1 for which the product belongs to multiSeriesRing. Integral μ and v(ϖ) ≥ ρ give an ordinary integral lift U after uniform scaling. Rescalings commute and preserve constant term 1.
- 491–516. For inert p>2 assume integral μ, exact scaling valuation ρ, the normal form and odd leading units. The intermediate cost keeps the partner factorial and the exact scaling correction.
- 517–540. Rewrite the allowed exponents as odd, extract W, prove it a unit and select U. Apply the paired norm equality to Θ(ϖz) using the strict norm bound.
- 541–565. Undo scaling with paired degree |ν′+ν″|. Solving the norm identity gives cost J/(p−1)−J−ρ|ν|−v(ν″!). Since couplingSubst is integral, the copy lemma transfers this to six copies with all H=1.
- 566–603. Both stated estimates weaken the same witness by monotonicity. Track |ν|=|ν′|+J and keep the two factorial valuations separate.
- 604–623. Odd exponents are positive so |ν′| ≥ pJ. Hence ρ|ν| ≥ J/(p−1) and cost ≤ −J. Alternatively apply Legendre to ν′ coordinatewise and expand γ to obtain cost ≤ γ|ν|−J−v(ν′!)−v(ν″!).

## New/Derivatives/Sharpness/LeastValuation.lean | 1–613

- 1–53. Θ is the product of theta powers in the forms μ. The multipliers H come from integral series in the substituted y. Integrality here is relative to those generators, with separate rescaling needed for ordinary coefficients.
- 54–83. IsLowestTerm requires agreement with one monomial throughout the closed weight cutoff, allowing its coefficient to vanish. In each convolution split, excess weight in one factor forces strictly lower weight and hence zero in the other. Otherwise replace both coefficients directly.
- 84–102. Induct on finite products, starting with the unit. Powers multiply the leading exponent by the natural power and raise the leading coefficient accordingly.
- 103–132. copySubst replaces each x by ∑ aₖ X(x,k) using the same coefficients. The forms have zero constant terms. Differentiating in (x,k) leaves only the x summand and contributes aₖ.
- 133–153. Coefficient mapping commutes with substitution. Killing all copies except k reduces each linear form to aₖX and termwise comparison identifies the result with uniform rescaling.
- 154–183. Both orders of rescaling and substitution yield coefficients raₖ. Collapsing copy indices sums exponents separately for each x. The collapsed factorial equals the split factorial times a product of multinomials.
- 184–207. Use a matrix supported at matching first indices to express the substitution. Applying its chain rule to the differential monomial γ gives the collapsed monomial with coefficient ∏ aₖ^γ(x,k). This proves the factorial-weighted identity over a commutative ring.
- 208–235. A characteristic-zero domain permits cancellation of the nonzero factorial product. The remaining scalar is a multinomial product times powers of a. Integral a gives a norm contraction on each coefficient.
- 236–250. The continuous four-square map on compact ℤₚ⁴ has closed image. Lagrange supplies every natural number, hence density supplies every p-adic integer.
- 251–277. LeastValLE explicitly witnesses H_c and exponent vectors α_c summing to ν with product of norms ≥ p^(−r). It needs no infimum construction. Θ has constant term 1 and total-degree lowest term 1.
- 278–307. Raising r weakens the threshold. All H=1 at degree zero give cost zero for any copy count. Append two witnesses to add degrees, copy counts and valuation costs using multiplicativity of p powers.
- 308–337. Expand a coefficient after integral copy substitutions over the exponent antidiagonal. A positive lower bound excludes an empty sum. Ultrametricity selects a single sufficiently large product, then collapse copies and remove the integral scalar losses to get the original witness.
- 338–356. Specialize to one target copy indexed by Unit. Embedding ν there and projecting back is identity, and killCompl identifies the coefficient test with integral rescaling of each source factor.
- 357–385. For each α_c maximize the coefficient with Θ fixed over integral substitutions. Choose the dominating monomial in the y forms of degree ≤ |α_c| ≤ |ν|. Product comparison preserves the lower norm bound.
- 386–407. Write g=−log θ with zero constant term. By continuity and density of naturals each p-adic pair (δ,δ²) belongs to normPairClosure. Mapping the zero square sum to ℂₚ preserves it.
- 408–419. Combine the exponentials of −g(δ_c z), insert ∑ δ_c²g(z)=0, then separate again. Each corrected exponential belongs to the integral series ring by the norm-pair criterion.
- 420–447. scaledThetaProd multiplies rescaled copies and has constant term one. Commute the rescaling through each linear form and exchange products to obtain ∏ u(μ_j z)^m_j with u the one-variable scaled theta product.
- 448–465. With prime d ≡ 7 mod 8 and zero square sum, substitute the integral u into each form and use ring closure to put the full product in multiSeriesRing.
- 466–484. Invert u in the one-variable integral ring using its unit constant coefficient. Substitute each inverse and multiply the indicated powers to construct the inverse inside the smaller generated ring.
- 485–502. Choose six scales consisting of 1, four p-adic integers representing −1 as a square sum, and 0. The zero square sum gives integrality and inverse while the first copy stays unchanged.
- 503–529. If one form has all unit coefficients choose a Katz witness g at degree |ν|. Put g(μᵢ₀ z) times the scaled product inverse in copy zero and 1 elsewhere. Since δ₀=1 the rescaled product is exactly g(μᵢ₀ z).
- 530–542. The coefficient norm is the derivative norm times p^v(ν!) since the form contributes only units. Integral rescaling therefore gives cost γ|ν|−∑v((ν x)!).
- 543–563. Under an integral left combination of the forms equal to s times identity with |s|=1, form G_x by the same combinations of y(μᵢ z). Valuation-ring constants and substituted generators guarantee membership.
- 564–581. Degree zero vanishes and degree one equals s z_x since y starts with z. The product of G_x powers times Θ thus has unit coefficient at ν. One copy already suffices and five zero-degree copies pad it to six.
- 582–613. For integral μ and v(ϖ) ≥ ρ lift y(ϖz) to a valuation-ring series. Substitute the lifted integral forms to get Y_i with zero constant term. The representing series g substituted at Y maps by composition to the desired rescaled H.

## New/Derivatives/Sharpness/NearPairs.lean | 1–472

- 1–58. Partners use −(p^e)τ. The allowed positive exponents are odd at inert primes, all positive at d and empty at split primes. A near pair uses two b-places before the strict half-l₀ cutoff. Other partner contributions will be charged to consecutive factorial factors.
- 59–73. Equality of classes modulo q₀ would at p=d give −d^e=1 after canceling the place unit. Coprimality permits reduction and d_pow_ne_neg_one excludes the result.
- 74–88. For any real y the nonnegative weight gives (y/p^e−κ)⁺ ≤ |y/p^e|. Compare with the absolute sum of the restricted geometric sequence.
- 89–108. Nonsplitting excludes p dividing q₁ at level zero. Modulo the prime-to-p part of q₁ the orbit ratios at i,j are (−1)^i p^i and (−1)^j p^j. Sparseness forbids three b-occurrences for 0<i<j<l₀ even if places repeat.
- 109–155. The near-pair structure records exponent membership, 2e<l₀ and both endpoints. Common b-class excludes d. Thus χ=−1 and e is odd and positive, permitting −(p^e) to be rewritten as (−p)^e.
- 156–167. For nonsplit p ≤ k, distinct exponents from one start can be ordered and would give the forbidden triple at 0,e,e′.
- 168–186. For a shared end and e<e′, cancel (−p)^e to locate the first start e′−e steps from the second. The triple at 0,e′−e,e′ is forbidden. Equal exponents then force equal starts.
- 187–201. A shared end and start would give the triple at 0,e,e+e′. Both strict half bounds are needed to keep the sum below l₀. This also excludes a loop.
- 202–223. Valuation is monotone under divisibility with nonzero target. One step of Legendre leaves ⌊n/p⌋ plus its factorial valuation, hence v(n!) ≥ n/p−1.
- 224–254. Set m=⌈6b/k⌉ and r=(l−m)₊. The positive product B=(r+1)…(r+m) is divisible by m!. Since l! divides r! B, the factorial valuation loss is ≤ v(B) even when l<m.
- 255–277. Parameter bounds give x^42 ≤ m. For n ≤ 2b and p ≥ 3 compare with exp(1+log b) to show n < p^(⌈log b⌉+1). The base-p digit bound loses at most log b+2 from n/(p−1).
- 278–301. For three summands totaling ≤ 2b use one upper and three lower factorial estimates. Linear terms cancel, costing 3(log b+2). Separately B covers m/p−1 by divisibility.
- 302–329. Define Rτ by summing the minimum of κτ/p^e and partner weight over allowed exponents, zero elsewhere. Each term lies between zero and κτ/p^e.
- 330–350. Subtract the summable positive-part series from the restricted geometric sum via y−(y−z)⁺=min(y,z). Multiply by the positive π valuation and sum over places to get γ|κ|−Sₚ=v(π)∑Rτ.
- 351–380. Weights are a/x₁ off the b-set and a/x=b on it. Every shifted term at n+e is ≤ b/(p^n 2^e), proving summability and a tail estimate.
- 381–399. If 2n ≥ l₀ then n exceeds the tower exponent s, giving k ≤ 2^s ≤ p^(n−1). Sum the geometric majorant to obtain tail ≤ 2b/(kp).
- 400–416. For 2e<l₀ a permitted exponent failing nearness has at least one endpoint of weight a/x₁. Taking the minimum and p^e ≥ 1 suffices.
- 417–445. Split at ⌈l₀/2⌉. Assume every near exponent equals e₀ and κτ/p^e ≤ c+1 there. Sum one possible surcharge c+1 with at most l₀ small weights and add the tail, valid also without a near term.
- 446–472. For p ≤ k the log estimates absorb 3(log b+2)+x^42+1 into one small weight and (l₀+1) such weights into b/(kp), using l₀ ≤ 81s. This last ratio is ≥ 1. Including the tail costs ≤ 3b/(kp) ≤ m/p−1 ≤ v(B).

## New/Derivatives/Sharpness/OneCurve.lean | 1–354

- 1–40. For CM lattice parameter y from translatedY, integral means a valuation-ring series in y. Write q=primeNorm, ρ=1/(e(q−1)), γ=1/(p−1)−ρ. Maximizing the derivative norm minimizes its valuation.
- 41–58. Fix multiplier s and desired coefficient α. The finite set of monomials of degree ≤ |α| contains the constant monomial, so choose a largest norm contribution before choosing any integral series G.
- 59–75. Truncating both factors through degree |α| preserves the target coefficient. Vanishing constant terms allow truncating G before substitution. The finite expansion has integral coefficients of norm ≤ 1, so ultrametricity gives the chosen bound.
- 76–100. For a submultiplicative c in [0,1] with c(0)=1, iterate to bound c(nk) by c(n)^k. For n positive and k=⌊q/n⌋ discard the remainder factor ≤ 1. At any good q, b^(n(k+1)) ≤ b^q ≤ c(n)^k for 0<b≤1.
- 101–113. If c(n)/bⁿ < 1, pick a power below bⁿ. Arbitrarily large good q force a still higher power ≥ bⁿ by the preceding inequality, a contradiction. Order zero follows separately.
- 114–137. Legendre gives (p−1)vₚ((n+1)!) ≤ n by strict inequality before rounding. Exponentiate its negative for a norm lower bound. Mixed differentiation of g(z₀+z₁) cancels the binomial denominators with m!n!.
- 138–154. For g(z₀)h(z₁), every convolution split except (m,0)+(0,n) puts a positive power on a missing variable, killing its contribution.
- 155–184. Define maxDerivNorm by supremum. Apply the finite monomial lemma with one variable and multiplier 1 to find an actual power of y dominating all coefficients, then multiply by ‖n!‖. Membership of that power gives attainment.
- 185–221. The greatest element bounds all derivative norms, including zero. With d prime ≡ 7 mod 8, derivative closure and the integral constant term give the upper bound 1 by induction, attained at order zero by 1.
- 222–255. Apply monomial maximization to arbitrary finite linear forms. The integral addition law puts y(z₀+z₁)^j in the ring generated by the two separate parameters, so the mixed coefficient is dominated by that of some y(z₀)^a y(z₁)^b.
- 256–275. Choose j maximizing order m+n. Convert to mixed derivatives and split the dominating coefficient, distributing m! and n! to their respective powers. This proves submultiplicativity of maxima, equivalently superadditivity of least valuations.
- 276–289. A valuation-ring element congruent to 1 modulo πₚ has norm one because the error is strictly smaller. Here πₚ uses √−d at p=d and p elsewhere.
- 290–309. At n+1=q^j the coefficient of the integral series formalParam(ϖz)/ϖ is 1 modulo πₚ. Cancel one nonzero ϖ in the rescaling identity to obtain coefficient norm p^(nρ).
- 310–324. Multiply by the factorial lower bound and use formalParam membership. At order n+1=q^j the maximum is at least bⁿ for b=p^(−γ).
- 325–354. Nonnegative γ makes b ≤ 1, so the bound implies b^(n+1) at these special orders. Powers q^M exceed M. Apply the sequence lemma and then attainment, allowing a different witnessing series for every order.

## New/UpperBound/Kernels/DefiniteKernelSize.lean | 1–374

- 1–44. Fix two finite index sets for definite standard spaces. The kernel uses a finite residue function and a Fock polynomial with one matrix of variables per CM place. IntegralAbove tests both a matrix and its inverse.
- 45–75. Rational inverses remove the left translations of both finite points by rational invariance of pairTheta. The price is the real pair x,y coming from γ⁻¹,γ′⁻¹. This argument works for every Schwartz vector.
- 76–90. Definiteness turns every required minor into the full determinant or 1. The real action substitutes the transposes of Φ(γ′⁻¹) on the left and Φ(γ) on the right. Pull out the product of det γ′ to weight −e and det γ to e′ before commuting integration with finite translation.
- 91–115. Test local integrality blockwise, including the inverses. Rational finite embedding respects the four blocks entrywise, hence multiplicativity gives the criterion on translated products without needing each factor integral separately.
- 116–130. Write m=|N×L|, k=2·#∞·m and δ=M². The nonzero scale is δᵏ vacuumScaleᵐ (δ P.d jetScale)ᵈ. The prime P.d and the homogeneous degree d have different roles.
- 131–153. Commute the finite Weil action with Fock integration to identify the kernel with θ of the integrated translated vacuum. Scaling the datum contributes s by linearity and the degree d jet contributes tᵈ by homogeneity.
- 154–180. Require qδ in the ideal, Ψ integral away from q, p coprime to q and Q lifted coefficientwise from the chosen valuation ring. The first two scale factors put the vacuum datum into standardData at level δ.
- 181–188. Both integral finite actions preserve standardData under the weight assumptions. Its jet at conjugate(δ) P.d jetScale equals the scaled kernel since δ is rational. Rewrite Q by its lift to apply the unit norm bound.
- 189–206. For t positive rescale z by σ⁻¹(t⁻¹). Homogeneity after evaluation divides the mapped value by tᵈ and every mapped coordinate by t. This avoids assuming an arbitrary field automorphism fixes real radii.
- 207–219. σ fixes M²P.d. Positivity of Ω permits increasing d to M, after which the data logarithmic bound supplies T(2d+2) ≤ M⁸ for T=|σ(M²P.d)|²/Ω.
- 220–245. Each coordinate square is at most the sum bounded by R T(2d+2). Use R ≤ exp(R)² from 1+R ≤ exp R, then the preceding estimate. Taking square roots and scaling with t=exp R gives conjugate growth B exp(dR) with free exponent zero.
- 246–267. For M² in the ideal bound the residue function count by δᵏ via the ring cardinality raised to m. Express each occurrence of δᵏ as exp(2k log M).
- 268–275. Charge this logarithm twice for the denominator and matrix count. Add the jet exponent with place count times log(2d+2), replace constantBound by its absolute value and the ranks by gap. The parameter bound absorbs the sum into x₁.
- 276–297. The Archimedean estimate allows arbitrary finite translates. A natural A must cover Ψ under every automorphism, while the polynomial bound B is for the selected σ and its radius M⁴ polydisc.
- 298–320. Leave δᵏ outside the jet of the vacuum scaled by vacuumScaleᵐ. Obtain B ≥ 0 at zero and use the vacuum combination with coefficient mass at most matrix count times A. Regroup the three controlled factors, leaving exp(x₁) A B.
- 321–341. The first field of IsModKernelScale quantifies over characters, moduli and p-adic choices for fixed dimensions, data and degree. Neither the gap nor degree cap is needed for this implication.
- 342–356. The second field imposes both dimension caps, d ≤ M and M² in the ideal. This last condition implies qM² membership for all q by ideal closure. The converse can fail at primes dividing q.
- 357–374. Instantiate both fields with one explicit constant independent of characters and input. Nonvanishing is a separate conjunct in the existential and permits subsequent cancellation.

## New/UpperBound/Kernels/JetConjugatesAndBounds.lean | 1–896

- 1–53. Work over the cyclotomic extension of K. Separate the period scale for jets from the real Ω governing their estimates. The proposed Galois map acts on Schwartz data, with its identities restricted to the span of finite translations.
- 54–89. IsJetConjugation requires |t|²=Ω⁻¹, preservation of finitePart with x sent to bx, the additive character law with b b̄ and a coefficientwise jet comparison at jetScale and t. The inverse place permutation renames the new series.
- 90–116. Recover the character law in rank one from all translated jets. Local constancy on a common neighborhood and compactness of {1,b} give N ≠ 0 fixing F by translation N and F′ by Nb. The finite adele N is a unit, so write z=Nx.
- 117–137. Compare translation by 2x after N with translation by 2x+N. Jet uniqueness at nonzero source scale and norm invariance prevent the translated series vanishing. Cancel it in the Heisenberg relation, leaving phases with arguments Nx and b b̄ Nx after canceling the half.
- 138–161. Standardness fixes all signs to +1. The imported generator theorem provides a common B across ranks and a spanning orbit of F, matched under σ with translates of F′ at scale t.
- 162–179. Compose the coefficientwise semilinear jet with a linear left inverse of the renamed target jet restricted to finitePart. Ω positive forces t nonzero, so invertible renaming and jet uniqueness kill the kernel. The composition sends each spanning translate to its prescribed target.
- 180–206. Reuse B in rank one with nonvanishing from the theta value to deduce the phase law. Span induction extends translation covariance via the Heisenberg product and separately extends the jet comparison by semilinearity. The subtype inclusion restores the ambient codomain.
- 207–230. The multiplier ratio squared has norm one by the weighted character formula, giving norm one by nonnegativity. If Lf vanishes on the standard finite part then each conjugated source coefficient is zero, so jetScale nonzero gives f=0.
- 231–250. Apply jet conjugation to a finite translate and take constant coefficients. Renaming disappears and translation covariance identifies σ(f(finVec x)) with (Lf)(finVec bx).
- 251–276. For R disjoint from its conjugate the translation theorem supplies one unitary scalar adele u and c for the vacuum and every Schrödinger operator above R with Ψ replaced by σ∘Ψ. If c=0 injectivity kills the unit vacuum.
- 277–297. The imaginary part of each image of j is 1/√d. Rearranging the double coordinate sum identifies the Gaussian exponent as −π‖archCoords γ‖²/√d. The finite factor has modulus zero or one.
- 298–327. Set h=γ*Jγ and write its finite part as a sum of coordinate norms. Factor each term times the relative different generator into αᾱ times that generator and a norm of a coordinate divided by α. Both factors are integral at all finite places.
- 328–338. The inverse different criterion makes Tr to K of h integral. Summing over CM places identifies its complex image with the squared Archimedean length, hence a real quadratic-field integer fixed by conjugation and thus in ℤ.
- 339–360. Subtraction preserves the integral support. A zero Archimedean difference at even one place forces equal rational vectors. The squared distance is therefore a positive integer and the distance at least one.
- 361–380. Complete the square with (t/2−aD)² and (π−1/4)t² for a positive. This converts Gaussian decay to exp(aD²−tD). For δ ≤ 2M and natural d use √d ≤ d and expand the difference to absorb √d(δ+1)²+3δ.
- 381–403. Move the point by g and restrict to integral support. The separation estimate in real dimension δ gives a summable majorant exp(−(δ+1)‖archCoords‖) of total mass at most 3^δ exp δ by packing.
- 404–425. Translate the moved vacuum by y. Its matrix coefficient changes only by a phase, vanishes off support and satisfies the completed-square estimate on support. Sum the extended majorant against the theta square identity and use 3 ≤ exp 2.
- 426–435. Bound δ by twice q₁ times rank using the totient bound. The exponent comparison for the squared norm followed by square root yields exp((2d+6)(q₁ rank+1)²) uniformly in g,y.
- 436–465. Take R empty and express L of the integral vacuum as a unit vacuum moved by u times a=σ(vacuumScale^rank)c. The scaled vacuum belongs to finitePart.
- 466–477. Multiplication by b is surjective, so the conjugate value estimate covers all finite arguments. The self inner product bounds |a|² by the squared value bound. Use rank ≤ rank² to absorb rank·q₁² into (q₁ rank+1)².
- 478–494. Commute L past translation and finite Weil action, discarding norm-one phases. Apply the moved vacuum bound at y+finVec(bx) and combine the scalar exponent with 2d+6 under constantBound.
- 495–529. Exchange row and column sums in each diagram. A height k below the upper rank contributes k copies when it fits the lower rank. FitsRanks makes the multiplicity zero for the other heights in this range, giving the box count.
- 530–559. Growth bounds the mapped evaluation whenever mapped square mass is at most T(2L+2)R. For T positive, homogeneous degree L and automorphism σ, scaling by √T gives the stated Gaussian reformulation. Normalized Gaussian mass is a^dimension for a positive, so its nonzero integral supplies integrability for domination.
- 560–578. The vacuum norm contributes exp(−|y|²/2). Expand Q into monomials to transfer a multiplicative scale c from jetSeries to substitution cX inside Q, with no homogeneity requirement.
- 579–608. Map the jet algebraically and transfer the inverse place renaming from the series to a forward renaming on mapped coefficients. The theta integration identity and the positive signs evaluate the polynomial at tȳ. No continuity of σ under integration is required.
- 609–632. For a finite translate of a moved integral vacuum, finitePart membership permits choosing Λ,t,b. Transfer c to Q first. The bound uses T ≥ |σc|²/Ω and a nonnegative growth constant A.
- 633–654. Take z=c σ⁻¹(tȳ permuted). Then the mapped square mass equals |σc|² N/Ω with N=∑|y|². Put R=N/(2L+2), giving LR−N/2=−R. The ΛF factor contributes the uniform exponential exp M.
- 655–683. Integrate the remaining Gaussian to pay (2L+2) per complex coordinate. IsVacuumCombination requires a single finite expansion with coefficient norm sum ≤ B under every automorphism. An admissible expansion with the bound flag true suffices after forgetting support and denominators.
- 684–710. A single normalized translation has coefficient mass one. jetSizeBound encodes the coefficient mass times the vacuum exponential, free exponent w and Gaussian volume using log(2L+2), legitimate even at L=0.
- 711–742. Weight hypotheses control the conjugated determinant twist on finite points. The combination theorem allows arbitrary σ, one scale comparison and one growth estimate for Q on the standard Hom space.
- 743–769. Replace σ by a K-automorphism with equal norms everywhere, preserving both hypotheses. Move each translation through the finite Weil operator k, changing x to kx. The finite-order scalar and character twist both retain norm one, so the single translate estimate applies.
- 770–778. Expand by linearity and use the triangle inequality with the common single-term bound. The coefficient norm sum for the original σ supplies B.
- 779–807. For L positive put v=u+1/L. Bound each ρˡ by l! exp(lv+ρ exp(−v)). The total tail is ≤ 2LR since exp(1/L) ≥ 1+1/L. Multiplication and square root halve the exponent.
- 808–835. Insert the row lengths l from heights strictly below the upper rank into half the sum of l/L+log(l!)+lu. Test a Schur coefficient against a covector of conjugate dual norm ≤ 1, assuming lift weight and positive integer L.
- 836–855. The Schur norm lemma supplies nonnegative row factors ρ controlling every vector with total ≤ mapped matrix square mass. Map the Schur action through σ using FitsRanks, then combine duality, square root of the operator bound and the product estimate.
- 856–875. The target Gram norm estimate concerns the conjugate of the full Schur jet applied to ξ. Its input norm is measured on σ∘ξ and the free growth exponent uses log(|σc|²/Ω).
- 876–896. Reduce by duality to scalar jets using the dot product identity. Take T=exp(log(|σc|²/Ω)) via le_exp_log. This upper bound also covers c=0 where replacing the inequality by equality would fail.

## New/UpperBound/Kernels/ThetaLiftGauge.lean | 1–562

- 1–46. The gauge measures the p-adic sup norm after the inverse weight action. Standard data are valuation-ring spans of integral-vacuum translates whose vectors become integral above p after multiplication by δ. The two estimates track gauge change and expansion size separately.
- 47–81. Map vector addition through ιₚ and inverse matrix action to apply ultrametricity. Define raises by the bound from gd to hd′ for all g,h,ξ with factor max(c,0). This admits zero even for negative c and gives additive closure without increasing c.
- 82–115. Scalar multiplication contributes ‖ιₚ z‖, which distributes over max with zero. Translating the datum by (g₀,h₀) and shifting base points to g₀d,h₀d′ preserves membership in both directions by bijective right multiplication of test points.
- 116–140. diagonalWeight multiplies determinant norms to integer weights with the diagonal norm of every filling entry. It is nonnegative for comparison and exactly one for the identity family.
- 141–171. The pair character has unit p-adic norm by the two determinant rules. Integral inputs induce an integral finite action on Hom, so the valuation-ring scalar and Weil operator both preserve the standard span.
- 172–203. Require d diagonal after each extended conjugate weight embedding, x,y integral above p and a row-weighted bound B for every Schur entry on every standard datum. The translated datum ω(1,xdy)Ψ should then raise by max(B,0).
- 204–218. Weak approximation chooses rational γ,ε making g₀=γg, g₁=εg′xd and dg₁d⁻¹ integral above p. Thus Ψ′=ω(g₀,g₁y)Ψ remains standard and η is ξ transformed by γ.
- 219–244. Form the matrix A by scaling the mapped jet rows with determinant and filling products. Rational equivariance followed by right multiplication by the integral quotient x/(dg₁d⁻¹) reduces the output gauge to d⁻¹. The inverse action therefore uses d. Entrywise control bounds the sup norm with no dimension cost and γ recovers the original input gauge.
- 245–277. A sufficient hypothesis quantifies over all integral auxiliary columns w, bounding the jet along the product of minors selected by the same output filling. The bound still uses the output diagonal weight.
- 278–287. For each mapped series and pair of indices choose a witnessing w from FitsRanks. Commutation with mapping and nonnegative row weight let this one minor-product bound dominate the corresponding Schur entry.
- 288–313. Set x=d=y=1 to remove the translation and weights. For δ ≠ 0 the claimed factor is (‖ιₚ c‖/‖ιₚ(δ̄ P.d)‖)^L with L counting boxes below the target rank cutoff.
- 314–326. Build the Schur polynomial over embValRing. Mapping recovers the complex entry and injectivity reflects degree L homogeneity. The scaled homogeneous jet bound now applies.
- 327–355. With χK(p) ≠ 1, integral c and standard level one, use the minor criterion at identity. The gain in the p exponent is predictedDivisibility less fN³(1+logₚ(max(L,1))) with f the place count and N the target rank.
- 356–383. Factor M=d(N P.d)^L q. Apply the general bound to d • f standard at nonzero N. The middle power cancels the denominator and both c and the remaining natural q have p-adic norm ≤ 1. No division by d is needed.
- 384–411. The principal ideal (k) has norm k^(2f) by the CM degree formula. Membership k∈𝔪 implies 𝔪 divides (k), so for positive k its residue cardinality is bounded by that power.
- 412–438. Lift Ψ by reduction where integral and zero elsewhere. Fourier inversion for Nq in the ideal and Ψ integral away from q produces an admissible combination with denominator Norm((N))^rank and size flag false.
- 439–447. A prime above l coprime to q excludes q. Each allowed translate therefore belongs to the level N span at l. Rewrite the denominator as N^(2f rank) and clear coefficients there.
- 448–474. Scaling vacuumDatum by vacuumScale to the matrix dimension moves the factor into the Schrödinger operator as intVacuum. Pass from vectors to matrices and commute qN to apply the preceding result.
- 475–509. For the conjugate mass estimate use q=0. No prime is coprime to zero, making integrality vacuous. Projection fixes intVacuum. Apply Fourier inversion with the size flag true and enlarge the support to all vectors using singleton combinations of cost one.
- 510–540. A pointwise bound M gives total mass at most the number of residue matrices times M by summation. Forget the extra admissibility fields to obtain IsVacuumCombination with this same cost.
- 541–562. A single matrix indicator has cost one. Only its vectorization can survive the sum, by the two inverse vector and matrix identities, and all conjugates of 1 have norm one.
