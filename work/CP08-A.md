## Lib/CM/ChowlaSelberg.lean | 1–757

- 1–38. Import analytic, CM, isogeny, Euler and valuation facts for prime d ≡ 7 mod 8. The normalized curve has discriminant a₁⁴−64 and the target exponent is γ−Re L′/L at one.
- 39–75. Separate odd class number, zeta factorization, geometric mean and CM translation claims. The finite adele has no asserted reciprocity or unit property.
- 76–98. If (p)=C² then C divides the different. Square, use the explicit different and take norms to deduce p divides d, hence equality.
- 99–120. Reduce bijectivity of squaring on the finite class group to trivial kernel. For I²=(α), change sign if necessary so J=(conj α+N I)I is nonzero.
- 121–133. Write N J=s²r with r squarefree. The identity α conj α=(N I)² gives J²=(s)²(r), so (s) divides J.
- 134–155. Cancel (s)². For p dividing r the ideals (p) and (r/p) are coprime, forcing (p) a square and p=d. Thus (r) has a principal square root using √−d, and cancelling the principal factor of J recovers principal I.
- 156–172. For an inert prime the norm p² forces character −1. Multiply the opposite-sign factors to get the single Euler denominator.
- 173–186. At d, distinct primes would split a square into coprime factors and force a prime ideal square. Else two norm-p primes must be distinct and the character equals one.
- 187–213. For real s>1 express the nontrivial twist by its series. Index the convergent product over places by residue characteristic and compare with the product of the two rational Euler products.
- 214–238. Use the imported prime classification and the twist evaluated modulo one to match each finite fibre, where the set discards repetitions. Uniqueness gives ζ_K=ζL.
- 239–255. Fix the twisted translation convention and coefficientwise action at zero. The chosen conjugate lattice comes from σa₁.
- 256–269. Write D=v𝔞. Choose a square root class represented by an integral ideal 𝔠, then absorb the principal quotient 𝔠²/𝔞 into the new scalar w.
- 270–291. For original lattice Ω₀𝓞 and conjugate between Ωe𝓞 and Ω/e times 𝓞 seek a single finite adele β. The neighborhood of βx can vary with x.
- 292–306. Apply the simultaneous translation result of chapter 40 to each finite S. Write its one period as Ω b(S) with b=a/e. Compactness of e⁻¹Ô gives a cluster point of the net ordered by inclusion.
- 307–317. Clear x with nonzero m. Pick a neighborhood whose rational-field points differ by multiples of 2me in 𝓞. Continuity and clustering supply S containing x with b(S)x also in it.
- 318–328. Since mx is integral, m b(S)xΩ is a period. The imported translation congruence now replaces x′ by b(S)x, where the simultaneous identity applies.
- 329–353. Bundle the nonzero ideal, membership formula, area, positive period multiple and local Taylor identity into CM data.
- 354–380. For D=w𝔠² set n=N𝔠 and Ω=wn. Nonzero n permits the rewritten description Ω𝔠²/n.
- 381–396. Since n² belongs to 𝔠², Ωn is a period. The reverse bound uses denominator n, so the adele lemma applies. The ideal norm cancels into |Ω|² in the area.
- 397–420. For a general number field and one representative 𝔟 per class, map y∈𝔟 to the integral ideal (y)/𝔟. Its norm is the exact quotient in the summand.
- 421–437. The zero fibre contributes zero by assumption. For I nonzero only the inverse class can contribute and its chosen principal generator lies in 𝔟 and is nonzero.
- 438–449. The generators are a free orbit under units. Group the assumed sums by fibres, with Nat.card and the constant tsum convention allowing infinite units.
- 450–473. Build the p-integral subalgebra. Imported isogeny integrality puts each scaled module there, so the product lies there too. Membership of one in the ideal product isolates the scalar product.
- 474–504. Invertible module multiplication reverses the containment test by moving the inverse across. With lattice equality and ideal product one, bound both the product of p-adic norms and its inverse to force equality.
- 505–522. For each ideal element y, promote the lattice map by uy to an isogeny and conjugate it. Since σ fixes K the new multiplier is σ(u)y.
- 523–535. Conjugate also the inverse containment to transport a scaled lattice equality in both directions.
- 536–559. With k=2/√d, reindex by ideal elements. In |uy|²/(k area) the scale disappears, leaving |N y|/N𝔞.
- 560–576. Apply the fibre sum to (s−1)r^(−s), whose value at zero is zero here. Cast to complex and use uniqueness with the ideal Euler series to identify the sum with regularized ζ times unit count times L.
- 577–602. Choose the Kronecker functions for each class. Their sum agrees on (1,2) with Z=ζ₁ U L, enough for right limits at one.
- 603–617. Sum their right derivatives and apply the product rule to Z. Continuity transfers equality to one, giving U L(1)=hπk for class number h.
- 618–630. Uniqueness of the right derivative yields γ U L+U L′=πk S for S the sum of constant terms. The value proves the denominator nonzero and gives S=h(2γ−chowlaSelbergConst).
- 631–643. From arbitrary representatives b(C) take b(C²)/b(C). This still represents C and the permutation by squaring makes the ideal product exactly one.
- 644–673. For lattices D(C)=μ(C)𝔠(C)Λ and a common 12h-th root u of the product of μ¹²disc, transport their area ratios by σ. The extra ideal norms multiply to one.
- 674–691. Conjugate the root identity before taking norms. Comparing sixth powers of nonnegative quantities turns the product of area times |disc|^(1/6) into (area(Λ^σ)|σu|²)^h.
- 692–715. Choose representatives, normalized lattices and one complex root before varying p or σ. Imported discriminant units and the scalar product norm make u a unit at every p-adic place.
- 716–726. After conjugation the representatives shift by one fixed class and still exhaust the classes once. Apply the summed Kronecker formula independently of the translation adele.
- 727–739. Put B=area(Λ^σ)|σu|². Positive areas and nonvanishing discriminants allow the product to become a sum of logs equal to h log B.
- 740–757. Expand the area logarithms and cancel h to obtain log B=γ−Re L′/L+log(2/√d)+2 log π. The defining root has nonzero product, giving B>0 and permitting exponentiation.

## Lib/CM/KroneckerLimit.lean | 1–396

- 1–29. For a complex lattice use row integrals and errors, needing only real s in (1,2) and the derivative from above at one.
- 30–40. Take real parts of the positive-integer zeta series for s>1 and separate its pole from the entire remainder ζ₀.
- 41–63. For a>2 and |a−b|≤1 the segment lies above a/2>1. Bound the derivative of t^(−2s) by 4(a/2)^(−3) uniformly for 1≤s≤2 and apply the mean value estimate.
- 64–86. Define the Gamma quotient G times y^(1−2s). At one G=π/y and the Euler terms cancel in G′=−2π(log 2+log y)/y.
- 87–111. Since |q|<1, dominate the doubly indexed series q^((m+1)(j+1))/(m+1), swap sums, apply the negative log expansion and exponentiate to recover the eta product without a logarithm branch choice for the whole product.
- 112–130. Imported Eisenstein bounds give summability of lattice norm powers below −2, taking the origin term as zero. Define shifted positive-row terms and their differences from unit interval means.
- 131–150. Positive imaginary part keeps each shifted norm nonzero. Obtain continuity and a summable inverse-cube majorant on the unshifted half lattice.
- 151–173. The majorant tends to zero off finite sets, ensuring distance above two eventually. A shift changes the norm by at most one. Integrating the uniform derivative bound gives uniform convergence and continuity of the summed errors on [1,2].
- 174–193. Convert the positive row integral to a nonnegative integral for s>1/2. The imported formula at imaginary part my separates into G(s)m^(1−2s).
- 194–216. Its positive value implies integrability in Lean. Partition the line into integer intervals, add the summable row errors and recover the row series.
- 217–237. At one pair opposite nonzero integers after removing the central term. The imaginary part of each cotangent partial fraction is −(m+1)y times that pair.
- 238–257. Equate the partial fractions and q-series. The central term and integral cancel against their counterparts, leaving 2π/y times the real part of the positive geometric tail divided by m+1.
- 258–272. Sum rows using both summability facts. Taking the norm of the exponential yields total error −2π log|P|/y for P the eta product without its initial q-power.
- 273–294. Package the continuous remainder T from the errors, horizontal row and ζ₀ terms. At one use ζ(2)=π²/6, ζ₀(1)=γ and the error formula.
- 295–311. For 1<s<2 use absolute summability to separate the zero row. Its origin vanishes and the rest contributes twice ζ(2s).
- 312–327. Positive rows sum to the errors plus G(s)ζ(2s−1). Negating both indices pairs opposite rows, cancelling the factor two in the pole and leaving (s−1)T+G after regularization.
- 328–356. Write L=a(ℤτ+ℤ) with Im τ=y>0. For k>0 take F=((s−1)T+G)(ky)^s and evaluate F(1)=πk.
- 357–369. The right difference quotient for (s−1)T is T itself, so continuity suffices. Differentiate the scale factor and insert the value involving nonzero P.
- 370–386. Imported discriminant and area identities express log|Δ| and log(A/(kπ²)) through a,y,P. In the product rule these yield F′₊(1)/F(1)=2γ−log(A/(kπ²))−log|Δ|/6.
- 387–396. Reindex the absolutely convergent lattice sum. The scale |a|² cancels in the quotient, leaving (ky)^s exactly as in F.

## Lib/CM/FiniteLattices.lean | 1–189

- 1–35. For fixed prime d ≡ 7 mod 8 seek finiteness of underlying normalized lattices and a bound for translated theta values independent of the marked representative.
- 36–61. Express the two inverse fourth-power sums by indicators on ℂ translated to their centers. Congruent centers after scaling give matching support, and the substitution by nonzero c contributes c⁻⁴.
- 62–75. The differential identity and the chosen g₂ imply six times the sum at t equals two.
- 76–90. A homothety carries t to a half-period. Neither ω nor its conjugate annihilates it, so both take the difference with the target mark to a period. Their sum is one.
- 91–102. Apply fourth-power homogeneity at these marks. Equal nonzero normalizations force c⁴=1.
- 103–116. Same ideal class gives a homothety. Cancel the scalar in the ideal membership test to obtain the required equivalence and hence a fourth root of unity.
- 117–139. Starting with one existing CM lattice choose one per ideal class. The finite image of pairs of fourth roots and classes contains every lattice module.
- 140–161. Equal modules have equal areas and the identity gives a degree-one isogeny. Both theta functions lie in the same one-dimensional section space and value one at zero fixes their scalar.
- 162–176. The imported compact range of the shifted theta modulus depends only on the module by the two equalities just proved.
- 177–189. Pick one representative per module. Their finitely many compact ranges have bounded union, giving one upper bound for all shifts and all CM lattices with this d.

## New/Derivatives/Field/ChosenPlaces.lean | 1–455

- 1–35. Start with admissible data. Select prime divisors of the conjugated level generator, prescribe weights and tame parts, and compare the different with the root discriminant.
- 36–61. The characters are adelic norm-one characters trivial on rational points. Their weight formula applies on integral finite parts.
- 62–84. Define π_M as the conjugate of the image of π̄_M and chosen places by membership in their prime ideals. Compatibility of conjugation gives π_M π̄_M=p₀p₁.
- 85–103. Nonzero primes ensure nonzero generators. At either prime the other index gives a coprime cofactor by injectivity.
- 104–129. Primality puts every chosen place above some pᵢ. The congruence yields norm pᵢ for any place above it. Finitely many ideals divide the nonzero generator.
- 130–152. As q₂² divides pᵢ−1, a residue character of exact order q₂² exists at each chosen place. Choose such a root.
- 153–170. Take the q₂-th power on chosen places and the trivial character elsewhere. The gcd order formula gives exact order q₂ on the support.
- 171–196. The local character kills q₁-th roots because q₁ divides q₂ and the character itself is a q₂-th power. Off support use that the input is a unit. Where ψ is trivial, q₂ kills the twist ωⁿψ.
- 197–223. An integral norm-one element is a power of ζ by imported torsion results. The lifted weights w₀ agree modulo q₁ with halfGap, so the weighted product is a power of the relative norm of ζ, hence one.
- 224–245. Invoke the imported character extension criterion with finite chosen support. On integral rational points the infinite formula with weight −aw₀ is trivial by the weighted product.
- 246–267. The reductions are units of order dividing q₁, so all finite factors are one as well. Specialize (a,n) to (1,0) and (0,1) for χ₀ and χ_M.
- 268–292. A critical pair records the character, negative weight data c, supported tame part and integer z with 1≤z≤t and z≤c(v)≤4b.
- 293–313. Map pairs into finite data by bounding natural weights by the floor of 4b, bounding z and restricting the tame part to the finite support.
- 314–340. Recover the full tame part by triviality elsewhere. Each fibre injects into the imported finite set of characters with that weight and tame part, since the remaining fields are proofs.
- 341–363. At each infinite place the tower power of ζ is a primitive q₀-th root ξ. Let A be the absolute derivative of the q₀ cyclotomic polynomial at ξ.
- 364–382. Apply the chain rule to the expanded polynomial and use unit modulus. Thus |δ_E|=A towerDeg √d, with A positive by nonvanishing and |log A| bounded by the parameter sum.
- 383–408. Each logarithm differs from log(towerDeg √d) by at most constantBound. The product identity gives the same estimate for the mean log root discriminant, hence twice that bound for their difference.
- 409–431. For admissible data write A=exp(log A) and combine logarithmic bounds on the factors with the scale inequalities to get x¹⁰≤|δ_E|≤x¹².
- 432–455. Multiply the local estimates and compare positive f-th powers using the product identity. Package the root discriminant interval as lower and upper log bounds.

## New/Derivatives/Field/PrimeDecomposition.lean | 1–878

- 1–35. Fix K and E=K(ζ) with ζ of order q₁. Plan the different, Frobenius decomposition away from q₁d and pullback action on finite places.
- 36–65. Multiplication by the place of σ∘Φ(1) permutes the infinite places. Uniqueness of the embedding over K at that place and the product formula for Φ identify σ∘Φ(v).
- 66–92. Regard the primitive root as an integer retaining its order and set up integral quadratic generators.
- 93–125. Transport √−d into E. Conjugation negates it, powers of ζ invert under conjugation, and the square relation gives divisibility of d and the mapped different of K.
- 126–144. Transfer β(1−β)=(d+1)/4 and derive conjugation β↦1−β. Since 5040 divides q₁, powering ζ supplies the required primitive root.
- 145–159. Differentiate X^q₁−1=fQ for the cyclotomic f at a primitive z. Multiplying by z gives f′(z) dividing q₁.
- 160–185. In ℚ(z) the primitive generator has cyclotomic minimal polynomial and generates all integers. The conductor is therefore the unit ideal and the imported conductor formula gives the extended different generated by f′(z).
- 186–203. Coprimality of q₁,d descends to f′(z),√−d and their principal ideals. Apply the different divisibility theorem to the two subfields.
- 204–229. Use generation of E over K by z and its cyclotomic relation in the imported derivative criterion to get equality of the relative different and generation of integers over 𝓞_K.
- 230–250. Combine with 𝓞_K=ℤ[β] for two generators over ℤ and bundle the three assertions for any primitive z.
- 251–268. Specialize to ζ, naming the relative generator and deducing nonvanishing by its divisibility of q₁.
- 269–282. Transitivity gives the absolute different generated by f′(ζ)√−d, hence containing q₁d.
- 283–302. Factor f′(ζ) as the product of ζ−a over the remaining primitive roots. Seek a unit adjusting each factor to a real element.
- 303–316. Since q₁ is even write a=ζ^(2e+1). A square root i of −1 gives i conj(ζ)^(e+1) of unit norm, making the adjusted difference i(conj(ζ)^e−ζ^e) fixed by conjugation.
- 317–331. Multiply the selected units and their fixed factors to make the full derivative real.
- 332–349. Fix the phase by choice. Its conjugate is an inverse and the adjusted relative generator is fixed.
- 350–369. Multiply the adjusted derivative by √−d to obtain δ_E. This is imaginary and generates the same absolute different since the phase is a unit.
- 370–384. Square the nonnegative product over infinite places to get the absolute norm, hence the absolute discriminant. This yields rootDisc^f before squaring.
- 385–403. The phase has norm one under each chosen embedding. Thus |δ_E|_v=|f′(ζ)|_v √d.
- 404–429. Begin prime decomposition by restricting the automorphism attached to an infinite place to integral elements.
- 430–451. The action v•w is pullback, so test membership after applying σ_v. Encode Frobenius by the pair (place(χ(p)p),χ(p)).
- 452–476. Pair identity or conjugation c with sign e=±1. Equality of maps from 𝓞_E follows by testing ζ and β.
- 477–501. Excluding p dividing q₁ gives p odd and prime to q₀. Compare reduction of σ_v with the pⁿ power after c for a general target of characteristic p.
- 502–515. Both maps are ring maps. At ζ the target exponent is epⁿ because conjugation inverts ζ, and coprimality gives the corresponding place.
- 516–528. At β the imported quadratic Frobenius law uses √−d. The relative automorphism fixes it while c multiplies it by e, giving the χ(p)ⁿe condition.
- 529–556. Off d, character powers are signs. In a domain of characteristic prime to q₁, reduced ζ remains primitive by its cyclotomic equation, distinguishing all the places by their exponents.
- 557–581. Exclude p dividing q₁d. The reduced square root is nonzero and the signs stay distinct, forcing e=χ(p)ⁿ.
- 582–588. The two tests now say exactly that (v,e) is the n-th Frobenius power.
- 589–611. Equality of the pullback ideals lets σ_v∘c⁻¹ descend to a residue field endomorphism. Imported finite-field theory represents it by a Frobenius power.
- 612–632. Translate equality of pullbacks to the pair condition. Conversely a positive power vanishes exactly when the residue itself vanishes, recovering equal ideals.
- 633–647. Specialize to identity or conjugation for fixing w or sending it to its conjugate.
- 648–664. The residue degree and order of the pair have identical multiples by testing when all residues are fixed. Thus q_w is p raised to that order.
- 665–682. Membership of p in w² would make w divide the different containing q₁d. This contradiction gives multiplicity one and valuation exp(−1) off q₁d.
- 683–696. Any two primes over p contract to the same ideal of ℤ, so Galois transitivity supplies a rational automorphism relating them.
- 697–722. Compose that automorphism with Φ(1). The resulting embedding is either the chosen embedding of its place or its conjugate, giving the relative orbit up to conjugation.
- 723–742. Inertia in K excludes primes dividing q₁ and d by their character values. The sign of Frobenius is −1, so fixing w corresponds to even powers of place(−p).
- 743–759. Sending w to its conjugate corresponds to odd powers. Seek the odd-exponent congruence modulo the whole ideal (p).
- 760–775. Work in 𝓞_E/(p), which need only have characteristic p. The two-generator criterion applied to the conjugated input yields y^(pⁿ)≡σ_(−pⁿ)(conj y).
- 776–795. A self-conjugate prime cannot contain β conj β since then both factors belong and add to one. This rules out primes dividing q₁ via (d+1)/4.
- 796–820. For a self-conjugate place over d apply the induced residue map only to ζ. Its primitivity would force dⁿ≡−1 modulo q₀, excluded by parameter arithmetic.
- 821–840. The split case cannot supply sign −1. In the inert case an odd power of −p becomes one, forcing −p=1 modulo 2^(s+1) since the unit group has order 2^s.
- 841–859. For inert p the residue degree is lcm(order(place(−p)),2). For p≡1 modulo q₁d, χ(p)=1 and p avoids the modulus.
- 860–878. Both Frobenius coordinates are then one. No power has negative sign, so no relative place action carries w to its conjugate.

## New/Derivatives/Field/WeilData.lean | 1–545

- 1–37. Import splitting characters, algebraic values and prime decomposition. Seek the selected split places, Weil data and conjugate magnitudes of a complex root s₀.
- 38–71. At p≡1 modulo q₁d trivial Frobenius gives both trivial stabilizer and residue norm p.
- 72–88. If a conj a=pc with c coprime to p, primality forces at least one factor in w. Both would force either p in w² or c in w, impossible.
- 89–106. At a divisor of a above p the conjugate and c are units. Thus a has the unramified valuation exp(−1).
- 107–121. Comparing translates by u⁻¹v reduces a collision up to conjugation to the stabilizer or conjugate case. Only equality of indices is possible.
- 122–147. Fix w over p and choose from each v•w and its conjugate the unique place containing a. Both members still lie above p.
- 148–169. Equal selections force equality of indices by the four cases. Galois transitivity up to conjugation gives surjectivity, hence a bijection with infinite places.
- 170–196. Use the idempotent of a set S of finite places to construct a multiplicative map sending x to e_S x+(1−e_S).
- 197–228. Compute the two component cases. Any injective ring endomorphism sends the relative generator to a derivative at another primitive root and therefore preserves its principal ideal and valuations.
- 229–251. In particular conjugate places give the same valuation. Each prime dividing the derivative divides β or conj β since q₁ divides a sufficiently high power of (d+1)/4.
- 252–274. Define α by placing the inverse derivative at primes dividing β and one elsewhere. Its inverse uses the derivative on the same set.
- 275–299. Hence α⁻¹ is integral. Compute valuations of α and its conjugate with the respective supports β and conj β.
- 300–322. The supports cannot overlap since β+conj β=1. On either support one factor cancels the derivative valuation, and elsewhere the derivative is a unit. Thus α conj α f′(ζ) is locally a unit.
- 323–339. Factoring q₁ by the derivative shows q₁α is integral componentwise.
- 340–365. Since 12 divides q₁ it exceeds two and has at least two prime divisors. Use cyclotomic irreducibility and evaluation at one to get relative norm one for ζ powers and ζ−1.
- 366–381. Write a root of unity y as ζ^k. With q₁=4m put η=ζ^m(ζ−1). Its integral norm is one, making it a unit.
- 382–394. The square of ζ^m is −1 and conjugation negates it. Hence ζ conj η=η, so δ=η^k gives y=δ/conj δ and product over the chosen embeddings one.
- 395–417. Combine the absolute different generator with the finite unit calculation. For j=−1/√−d, jα conj α has multiplicative valuation exp(m_w), the inverse different convention.
- 418–430. The norm-one unit representation supplies a splitting character by the imported existence theorem. Bundle j, α, self-duality, integral trace-one element and imported uniformizer condition.
- 431–455. The chosen embeddings send j to i/√d and the trace-one element equals β. Restate the inverse different condition in the Weil structure.
- 456–478. Define s₀ by the principal complex f-th root of (χFin α)⁻¹ and recover its f-th power since f is nonzero.
- 479–494. An imported power identity for χFin α becomes a norm to K. Taking the inverse shows a positive multiple of f as exponent sends s₀ into K.
- 495–512. Compare squares using conjugation invariance of the idele norm and the product formula for the diagonal derivative. With finite components units, |α| equals the product of archimedean derivative sizes.
- 513–527. Every σ fixing K fixes a positive power of s₀. Injectivity of positive integer powers on nonnegative reals yields equality of norms without assuming σ continuous.
- 528–545. Raise the squared norm to f, cancel the circle character, substitute the idele norm and replace the derivative by δ_E divided in size by √d. The product identity gives ‖σs₀‖²=rootDisc/√d.

## New/Reduction/Data/AdmissibleData.lean | 1–362

- 1–39. Import integral vacuum and prime error results. Distinguish the varying data from the fixed pair q₀,d. Eventual construction of exact scales for large integers is announced here and must be supplied elsewhere.
- 40–63. Collect the vacuum bound, elementary constants, Chowla–Selberg term and absolute derivative logarithms into one fixed bound. Sparsity forbids two ordered short powers of each small prime from a common base after removing its primary part of q₁. The signs vary independently and places can repeat.
- 64–76. Define log N₋ as m times the mean log weight plus (m−1) log(M rd_E/(2π)) minus (15/2) log b. Thus the entire weight distribution affects the required interval for N.
- 77–106. Supply natural scales x,x₁,b and real logarithms with exponential identities. Require log log b large relative to the fixed bound, log x ≥ 100 log log b, successive factors of a million on logarithms and log b ≥ (log x₁)⁶.
- 107–124. Require m a positive power of two near √x and r a positive power of three near x⁵. Couple the field index s to m by 2^s=m²², bound s by 32 log x and require q₁ x₁ to divide b.
- 125–138. Select b-places over −1 modulo q₀ of cardinality at least towerDeg/log b and sparse through (r+1−m)5r. Their weight is b. Elsewhere use the natural quotient xb/x₁.
- 139–152. Assume two distinct primes pᵢ in [b¹⁰,b¹¹] congruent to one modulo q₂² and one integer of K with norm their product. No individual principal prime generator is required.
- 153–166. Assume a third prime N with that congruence in the log interval of width √log b above log N₋ and an integer of E with π_N conj π_N=N. Splitting alone would not supply this last equation.
- 167–198. Name the real scales, field and infinite places, modulus q₁, place count f, cyclotomic conductor q₁d and root discriminant.
- 199–231. Set k=r+1−m, t=5r, half gap r⁸ and reduced half gap r⁸−(t+1)/2. Name the long order a=xb, off weight and place map with identity fallback. Ranks n_j=k+j(t+1) and positive counts k+j−1 use natural arithmetic.
- 232–247. Define M=p₀p₁ and the a-places by reduction to one modulo q₀. Shift by (i+1) half gaps, so even indices give the lift weights.
- 248–266. Sum Λ(ν)(1−χ_K(ν)) times the positive part of y/ν−κ(−νσ) through a. Define loss unit fa log³ b, jet cost log j!+j log(M/Ω) and direction amount as the sum of jet cost less prime sum at each local weight. The divisibility interpretation needs separate proof.
- 267–297. A nonzero integral discriminant gives root discriminant at least one. If the different contains nonzero natural c its norm divides c to the field degree, giving upper bound c after taking roots.
- 298–310. On a nonempty finite index set bound each weight logarithm in [0,L] from weights in [1,exp L], then sum and divide by positive cardinality.
- 311–330. For L≥7 use 1≤2π≤exp L to put log(MR/(2π)) between 19L and 23L given M between exp(20L) and exp(22L) and R between one and exp L.
- 331–362. Imported membership of q₁d in the different and the explicit conductor bound allow R=rd_E. For m≥2 the two log bounds absorb the subtraction of 15L/2 and yield mL≤log N₋≤24mL without assuming N exists.

## New/Reduction/Data/FieldsAndPlaces.lean | 1–526

- 1–52. Import cyclotomic decomposition and quadratic field theory. Plan the group of places, chosen embeddings and norm formulas. Integer generation and finer finite-place statements belong to other files.
- 53–88. Require 18480∣q₀, prime d and q₀∣2(d+1) but q₀∤d+1. Equivalently d+1 is an odd multiple of q₀/2 since q₀ is nonzero and even. In particular d≡7 modulo eight.
- 89–115. Use the floor logarithm to get 27s<l₀=3^(⌊log₃s⌋+4)≤81s with the upper bound only for s positive. Set towerDeg=3l₀2^s and q₁=q₀ towerDeg. Both two and three already divide q₀.
- 116–140. Every prime divisor p of q₁ divides q₀ and hence 8((d+1)/4). The quotient is even so p divides it even when p=2. The divisibility by 18480 forces d>64.
- 141–167. Reduce the Jacobi symbol (p/d) at the denominator 4p−1, multiply the numerator by four and reduce to one. All primes below thirteen divide 18480 so any prime with χ_K(p)≠1 is at least thirteen.
- 168–192. Set K=ℚ(√−d), q₂=(q₀d)^(s+6). Bound ⌊log₃s⌋ by s and use 6∣q₀d to obtain q₁d∣q₂. The vanishing χ_K(d) excludes d∣q₁.
- 193–207. Define E as a cyclotomic field over K, the place type and Ω=exp(chowlaSelbergConst)2π/rd_E.
- 208–233. Over ℚ(ζ_d) adjoining a primitive q₁-th root gives total degree at least φ(d)φ(q₁) by coprimality. Its minimal polynomial divides the cyclotomic and already has full degree. Descend irreducibility to K via the imported Gauss sum embedding.
- 234–249. Use complementary powers of a primitive q₁d-th root to embed K and split the q₁ cyclotomic. The resulting embedding of E yields abelian Galois extensions over ℚ and K. Total complexity follows from K.
- 250–275. Two embeddings over K at one place cannot be complex conjugates since K is imaginary. Injectivity and transitivity above its sole infinite place give a bijection from Gal(E/K) using composition with a fixed lift. Surjectivity inverts the acting automorphism.
- 276–313. Transport the group law and identify places with units modulo q₁ by the cyclotomic action. Name integers by this inverse correspondence with identity for nonunits, and reduce classes at divisors. Every chosen CM embedding fixes K.
- 314–350. Inductively substitute X^(p^k) in the N-th cyclotomic for p∣N. Apply this for two and three to identify the q₁ polynomial with the towerDeg expansion of the q₀ polynomial.
- 351–372. Comparing degrees gives f=towerDeg φ(q₀). Surjectivity of unit reduction gives kernel index φ(q₀), hence exactly towerDeg places of class one. Record primitivity of ζ.
- 373–403. Place multiplication corresponds to composition on the right. Complex modulus one gives conj ζ=ζ⁻¹, and σ_v uses the exponent naming v. Also 2^(s+1) divides q₁. Integer naming respects powers including the zero exponent and nonunits.
- 404–432. Coprimality with q₀ suffices for a unit modulo q₁ since no new primes occur. Reduction recovers ν at every divisor and the action is ζ↦ζ^ν even for negative exponents by periodicity.
- 433–452. Oddness and 2(d+1)=0 modulo q₀ give d²=1. Neither d nor one can equal −1 since d+1 is nonzero, excluding every power by two-step induction.
- 453–473. Class −1 for the place of ν is equivalent to ν≡−1 modulo q₀. The identity fallback cannot give that class, and the congruence itself ensures coprimality.
- 474–495. The embedding in the even-conductor cyclotomic field bounds the order of every torsion element y by divisibility into q₁d. If y^q₁≠1 it is a primitive d-th root.
- 496–510. That would force φ(d)φ(q₁)≤[E:ℚ]=2φ(q₁), contradicting d>64. Thus every y is a power of ζ. Its generator has relative norm one by irreducibility and q₁>2.
- 511–526. Reindex the relative Galois norm by places. Applying Φ(1) fixes K and takes each conjugate to the corresponding chosen embedding, giving the desired complex product.

## New/Reduction/Data/LevelAndTwists.lean | 1–395

- 1–54. Import split tame characters and chosen places. Plan weight and level bounds, then characters for individual lifts and a chain. Weight identities use inputs with integral finite part.
- 55–76. Exact casts give either endpoint of [a/x₁,a/x]. Register the weaker lower bound b/x₁ and the upper bound b. Since x⁴²≤b there is room for that increment below 2b.
- 77–95. All lift weights exceed the base by at least a half gap. For i≤4m the increment is at most (4m+1)r⁸≤x⁴² by the size estimates.
- 96–106. Strengthen this to x⁴²≤κ/x. Positivity and 1+1/x≤exp(1/x) bound the increase of the logarithm by 1/x.
- 107–138. Substitute i=2j for j≤2m to transfer the additive, 2b and logarithmic bounds. Register an upper estimate at zero and inherit any base lower bound at every j.
- 139–179. The first k−1 integer row entries descend from k/2−1. For i≥k−1 the natural difference i+1−k is exact and the negative odd-index shift equals halfGap−κ_j with j=i+2−k, starting at j=1.
- 180–191. Use the fixed constant bound to absorb the absolute Chowla–Selberg term plus six into log x. With 1≤2π≤exp 6 and x¹⁰≤rd_E≤x¹² obtain x⁻¹³≤Ω≤1.
- 192–218. The log target is definitionally the lower level expression. Apply its earlier bound with m≥2, 1≤κ≤b and the M and conductor estimates.
- 219–239. The q₂² congruence implies N≡1 modulo q₁d. Read the log interval directly from data and absorb its width into 6m log b to bound log N between m log b and 30m log b.
- 240–254. Register bounds for log N between √x log b and exp(32)√x log b. Use the lower estimate to obtain N≥b¹⁰¹. Primality comes from the data.
- 255–302. A tame character has weight zero and tame support contained in finite Q disjoint from its conjugate with norm product coprime to MN. A twist requires support exactly Q. The empty support gives the trivial twist.
- 303–330. Form μ_j⁰=χ₀(υ^(−Δ)χ_M)^j. The imported splitting character power and χ_M give step weight −Δ and tame part ω. Add weights and multiply tame parts to get −κ_j and ω^j.
- 331–352. Multiplying by a tame character preserves this weight and gives local product ω^jψ. The lift index ranges from one through m.
- 353–375. Natural powers keep Q and remain tame even when support shrinks. The extra m-fold condition excludes this shrinkage at every allowed positive power, equivalently requiring each local order on Q to exceed m.
- 376–395. A chain uses the same character raised to j at step j, coupling all twists. Empty Q works vacuously and any m-fold twist yields genuine twists at all lift indices. No nonempty support is constructed here.

## New/Reduction/Data/Magnitudes.lean | 1–612

- 1–52. The Boolean bound class yields an exponent by instance search. Upper means |F|≤exp l, lower means exp l≤F. Data supply context for deriving the inequalities. Only a lower exponent guarantees positivity.
- 53–85. Nonnegative vacuum and absolute terms give constantBound≥q₀+2d+6, dominating 64,q₀,d,φ(q₀). Bundle the five scale assumptions. Together these force log x, log x₁ and log b positive.
- 86–117. Cast a=xb. Since q₁x₁ divides b it divides a, so the natural quotient offWeight casts exactly to a/x₁. At a b-place cancel positive x in a/x.
- 118–140. Bound each weight by the sum of the two possible values. Both are multiples of q₁, including after division by x₁, giving the shared residue used by the character construction. Expand the lift weight as κ+jΔ+Δ/2.
- 141–165. Reduce the pᵢ congruences to q₁d and express the full condition as q₂²∣pᵢ−1 using positivity. The prime-power hypotheses give odd r and even m.
- 166–185. Unpack the two class specializations as equivalences and use strict positivity of the exponential for the lower case.
- 186–213. For G≤F≤H inherit weaker exponents from a lower bound on G and an absolute upper bound on H. The lower bound makes |F|=F for this argument. Degenerate intervals give weakening for one quantity.
- 214–234. Nonzero naturals and numerals at least two have coarse exponents zero below and their own value above by 1+A≤exp A. One and exponentials get exact exponents.
- 235–257. Multiply exponents by natural powers and halve them under square roots. The upper rules use |F^A|=|F|^A and monotonicity of the nonnegative real square root from F≤|F|.
- 258–296. Products add exponents, using positivity below and multiplicativity of absolute value above. Sums use the larger lower exponent, and the larger upper exponent plus one by the triangle inequality and 2≤exp 1.
- 297–320. Inversion swaps and negates exponents. Turning an upper exponent into a reciprocal lower exponent also requires positivity supplied by a lower bound. Use multiplication for quotients and transport through casts of natural products, sums and powers.
- 321–339. A natural ceiling inherits a lower bound and is at most |F|+1 including the zero case. Register exact exponents of log b and log x₁ and bound s≤32 log x≤log x₁.
- 340–356. Transfer absolute upper estimates by domination, using nonnegativity for a plain order comparison. Absolute values retain the bound and differences use the sum rule on absolute values.
- 357–383. For positive F bracket log F by its two exponents. Bound its magnitude by their signed maximum H and then by 99 log b+exp(H−99 log b) to fit the arithmetic rules. Add monotone transfer for naturals above and reals below.
- 384–414. Default comparison clears unrelated hypotheses and proves a strict exponent inequality from scale data. Monotonicity of exp and F≤|F| give real strict and weak order, with cast reflection for naturals. Even the weak comparison here uses a strict exponent gap.
- 415–434. Register π between one and exp 4, m and r from their prescribed ranges with upper exponent allowances two and three, and constantBound≤log b.
- 435–459. The scale bounds force m≥10000 and m≤r/2. Natural subtraction is exact in r+1=k+m and r/2≤k≤r. Register k and t=5r on the x⁵ scale.
- 460–484. Replace 2^s by m²² to get the x¹¹ scale. Bound 3^⌊log₃s⌋ by s+1 and absorb this and fixed factors using 6 log log x₁≤log log b. Thus x¹¹≤towerDeg≤x¹¹(log b)^(1/5).
- 485–501. The formula f=towerDeg φ(q₀) adds at most constantBound to the upper exponent and preserves the lower one. Place subsets inherit the upper bound. Expanding n_m gives x^5.5≤n_m≤exp(12)x^5.5.
- 502–518. Register the stated prime ranges and multiply the two endpoint bounds to obtain b²⁰≤M≤b²², also as exponent instances.
- 519–543. Eighth powers give the x⁴⁰ scale for half gap and gap with upper allowances 25 and 27. The casts yield exact exponents log b+log x for a, log b for b and log b−log x₁+log x for offWeight.
- 544–568. Bound finite sums by cardinality times a uniform absolute bound. Transfer upper estimates to logarithms of products even with zero factors under Lean’s log convention, to powers by log(F^A)=A log F and to factorials by A!≤A^A and nonnegative log A!.
- 569–591. Derive k≥100m and positivity by exponent comparison. Monotonicity of n follows from its linear expression, and k is even by r+1=k+m. Register the gap, t and lift formula for automation.
- 592–612. Odd r makes t odd. The positive exponent of three gives r≥3 and r+6≤5r. Comparison gives k+t+1≤r⁸, in particular making the reduced half gap subtraction exact.

## New/Reduction/Data/Sizes.lean | 1–239

- 1–43. The opening table combines earlier bounds with those proved below. Its degree column summarizes scale choices. The actual estimates use explicit intervals and depend on the data hypotheses.
- 44–66. Exponentiate successive log comparisons to recover x^1000000≤x₁ and x₁^1000000≤b. Positivity permits the converse log comparison proving (log x₁)⁶≤log b and (log b)¹⁰⁰≤x.
- 67–84. Square the endpoints of the m interval to get x≤m²≤4x. Its positive power-of-two exponent gives s≠0 independently.
- 85–95. Thus l₀≤81s. Reduce x₁^(3l₀²)≤√b to 3l₀² log x₁≤(log b)/2 and use the bound on s and sixth-power separation of the logs.
- 96–112. Even k and odd t imply all n_j even, as mentioned in the comment. The displayed proofs derive r≤2k from k≥100m and k+m=r+1, and m²²=2^s from the common exponent.
- 113–120. Raising m²² to power 27 yields m^594=2^(27s)≤2^l₀ by the strict lower bound on l₀.
- 121–142. Compare f=towerDeg φ(q₀) with m²² and q₁ using 1≤φ(q₀)≤q₀. Its factor 2^s makes f even. The magnitude rules bound q₁ by x¹².
- 143–158. Absorb six into log x so s+6≤33 log x. Replace q₀d by exp(q₀d) above to obtain q₂≤x^(33q₀d), with exponent depending on the fixed parameters.
- 159–173. Substitute degree 2f and |discr E|=(rd_E^f)² in the imported class number bound (2^(2f)|discr E|)^(2f+1). Take logs using positivity and apply the field and logarithmic size rules for log h_E≤x³⁰.
- 174–196. Write the off weight as exp(log x+log b−log x₁). Linear comparison of these positive logarithms gives x^999≤a/x₁≤b/x^999, separating it from the b weight.
- 197–217. Strict magnitude comparisons give b²<pᵢ<N, establishing distinctness of N from both principal level factors. The imported upper exponent zero gives Ω≤1.
- 218–228. Since 0<Ω≤1 and 1/Ω≤x¹³, sandwich M/Ω between b²⁰ and b²³ before taking logs.
- 229–239. The analogous quotient M rd_E/(2π) lies between one and b²³. Its logarithm is nonnegative so its absolute value is at most 23 log b.

