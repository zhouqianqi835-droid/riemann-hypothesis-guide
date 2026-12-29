## Lib/CM/ChowlaSelberg.lean | 1–757

- 1–38. Set up prime d ≡ 7 mod 8, the quadratic character, the normalized CM curve, its theta function, area and the constant γ − Re L′/L(1).
- 39–74. The literature notes distinguish the geometric mean from its unit refinement. The translation law here supplies neither reciprocity nor invertibility of the adele.
- 75–98. If (p)=C² then C divides the different. Compare norms of squares and use positivity of the rank to deduce p=d.
- 99–123. Reduce bijectivity on the finite class group to a trivial kernel. For I²=(α), choose the sign so J=(ᾱ+N I)I is nonzero and split N J=s²r with r squarefree.
- 124–142. Use αᾱ=(N I)² to get J²=(N J), then divide J by (s). If p divides r, coprimality separates (p) as a square, forcing p=d.
- 143–156. Write r as a power of d. The square root of −d gives a principal ideal with square (r). Injectivity of ideal squaring and cancellation make I principal.
- 157–172. Match local Euler factors. The inert prime has norm p², hence character −1, and the opposite signs combine.
- 173–186. At p=d distinct primes would give a square prime ideal, so the finite set counts one factor. Away from d the norm-p pair must be distinct with character +1.
- 187–213. For real s>1 replace the nontrivial twist by its series. Reindex the field Euler product by residue characteristic and multiply the two rational products.
- 214–237. Identify the fibre over p with the finite set from prime decomposition, identify the twist with χ and apply uniqueness of products.
- 238–269. Describe conjugation on coefficients. Write a CM lattice as w𝔠² by lifting a square root of its class and absorbing the principal discrepancy in w.
- 270–291. For a principal source and conjugate lattice containing Ωe inside Ω/e times the integers, seek one adele controlling every x, with a neighborhood allowed to depend on x.
- 292–306. Apply the finite simultaneous translation theorem to each S. Express its period as Ωb(S) with b(S)=a/e. Compactness of e⁻¹Ô gives a cluster point β along finite sets ordered by inclusion.
- 307–319. Clear x by m and shrink about βx so rational points differ by multiples of 2me. Continuity and clustering supply S containing x with b(S)x in the neighborhood.
- 320–328. Since mx is integral, m b(S)xΩ is a period. The congruence lemma replaces the translate at x′Ω by that at b(S)xΩ, where the finite identity applies.
- 329–353. Bundle the nonzero ideal, exact membership, area, period multiple and local Taylor identities. The statement concerns σ on coefficients.
- 354–374. Starting from D=w𝔠² choose Ω=wN𝔠 and e=N𝔠 for the conjugate of the principal source.
- 375–396. Cancel the norm in the membership formula. Its square belongs to 𝔠², giving the required period. Apply the adele result and compute area |Ω|²√d/2 by multiplicativity of ideal norm.
- 397–420. For general ideal class representatives 𝔟, define Φ(y)=(y)/𝔟, integral by containment, of norm |Ny|/N𝔟. Assume the class sums exist and f(0)=0.
- 421–437. Zero contributes nothing. For nonzero I only the inverse class permits I𝔟 to be principal, with nonzero generator z in 𝔟.
- 438–449. The generators form one free unit orbit. Count with Nat.card, zero for infinite units, then regroup existing sums by Φ.
- 450–473. From lattice inclusions obtain integral scaled modules by isogeny integrality. Multiply inside the valuation subalgebra and evaluate at 1 in the product ideal to bound the scalar product.
- 474–503. Move inverse modules across inclusions. With lattice equalities and ideal product one, bound both the scalar product and its inverse, giving product norm one without individual unit claims.
- 504–522. Test conjugated inclusion on individual multipliers. Turn the original action into an isogeny, conjugate it and use that σ fixes the field element.
- 523–535. Apply inclusion in both directions using the inverse scaled ideal to transport lattice equality.
- 536–563. With k=2/√d, dividing |uy|² by k times the area gives |Ny|/N𝔞. Regroup the regularized sums by ideals with unit multiplicity.
- 564–576. Compare the complexified sum with the field Euler series by uniqueness and use factorization to obtain ζ₁(s) times the unit count times L(s).
- 577–605. Choose the Kronecker functions for each representative. On (1,2) their sum agrees with the regularized product Z.
- 606–620. Sum right derivatives using the discriminant formula. Differentiate Z separately. Continuity first identifies values at one, giving U L(1)=hπk, then uniqueness identifies derivatives.
- 621–630. The value is nonzero. Divide through to find L′/L=S/h−γ with S the sum of Kronecker constants and substitute in the claimed identity.
- 631–643. Choose 𝔠(c)=𝔟(c²)/𝔟(c). Its class is c and the numerator product cancels by bijectivity of squaring.
- 644–665. For lattices μ(c)𝔠(c)Λ and a 12h-th root u of the product of μ¹² times discriminants, compare conjugate areas using a scaled ideal for Λ^σ.
- 666–679. Conjugation multiplies the base area by |σμ|²N𝔠. Ideal norms cancel in product, and applying σ before taking norms gives the equation for |σu|.
- 680–691. Raise the nonnegative sides to the sixth power. The discriminant roots disappear and the twelfth powers give the desired product.
- 692–711. Construct a single u before choosing any place or σ, using representatives of product one and normalized CM lattices.
- 712–725. Product integrality in both directions and unit discriminants prove every finite norm is one. For fixed σ the conjugate classes differ by one common class shift, permitting the Kronecker sum.
- 726–739. Take logs of the product identity using positive areas and nonzero discriminants. The mean of log area plus one sixth log absolute discriminant is log B for B=area(Λ^σ)|σu|².
- 740–757. Expand the logarithms and cancel h. Nonvanishing of the root follows from its product equation. Exponentiating gives B=(2π²/√d) exp(γ−Re L′/L(1)).

## Lib/CM/FiniteLattices.lean | 1–189

- 1–35. Finiteness here concerns actual lattice modules for fixed d. The scale restriction comes from normalization of the marked point.
- 36–61. Center the fourth inverse power sum as an indicator sum over ℂ. Congruent centers preserve membership after scaling by c and reindexing gives the factor c⁻⁴.
- 62–75. The second derivative identity and g₂ normalization give six times the sum at t equal to two.
- 76–90. Both ω and its conjugate send c t_C−t_D into D by the two-torsion alternative. Adding uses ω+ω̄=1.
- 91–102. Comparing normalized sums at corresponding points forces c⁴=1 for nonzero c.
- 103–116. Two representatives in a class differ by a scalar. Unpack the module equation into the membership equivalence required for the fourth power test.
- 117–139. Choose a CM lattice in every class starting with one in the principal class. The range lies in a finite image of classes paired with fourth roots of unity.
- 140–161. Equal modules give equal areas, so the identity map is a degree-one isogeny. Both theta functions belong to the same one-dimensional space and value one at zero fixes their ratio.
- 162–189. The shifted norm has compact range for each lattice by the section theorem. Equal areas and theta functions identify the ranges for equal modules. Bound the finite union uniformly in C and u.

## Lib/CM/KroneckerLimit.lean | 1–396

- 1–40. Seek only a real right derivative at one. Take real parts of the positive integer zeta series to separate the pole from ζ₀.
- 41–63. For a>2 and |a−b|≤1 both points lie above a/2. Bound the derivative of t^(−2s) by 4(a/2)⁻³ on this ray for s in [1,2], then use the mean value inequality.
- 64–86. Define G by the beta integral formula. At one G=π/y and G′=−2π(log 2+log y)/y since the two Gamma derivatives cancel the Euler constants.
- 87–111. Positive height puts q powers inside the unit disk. Dominate the double series with terms q^(mj)/m, m,j positive, then interchange sums, use the negative log expansion and exponentiate.
- 112–121. Imported Eisenstein estimates give convergence on integer pairs for exponents below −2, with zero term at the origin.
- 122–140. For positive rows integrate the difference from a real shift u over [0,1]. Positive imaginary part gives joint continuity and continuous errors.
- 141–164. Inverse cubes are summable. Outside finitely many points the unshifted distance exceeds two and the shift changes it by at most one. Integrate the uniform bound.
- 165–173. The uniform limit gives summable errors at each s and continuity of the sum on [1,2].
- 174–193. Convert the real integral to a nonnegative integral, evaluate with the imported formula for s>1/2 and separate (my)^(1−2s).
- 194–216. Positivity of the integral ensures integrability. Partition into unit intervals, add the summable errors and cancel the means to obtain each row.
- 217–241. At s=1 pair positive and negative columns excluding zero. Their sums times minus the row height give imaginary parts in the cotangent partial fractions.
- 242–257. Compare the cotangent q expansion. The zero column cancels and the constant absorbs the integral, leaving a geometric series starting at exponent one.
- 258–272. Sum the rows and take the log of the norm of the exponential product. The error total is −(2π/y) log |P| with P=∏(1−qʲ) over j≥1.
- 273–294. Form the continuous regular part T from errors, ζ(2s) and Gζ₀(2s−1). Evaluate at one using ζ(2)=π²/6 and ζ₀(1)=γ.
- 295–311. For 1<s<2 justify summing by rows and compute the zero row as 2ζ(2s).
- 312–327. Sum positive rows using ζ(2s−1). Negation pairs rows and doubling cancels the 2 in the pole denominator, giving (s−1)T+G after regularization.
- 328–347. State the value πk, right derivative with area and discriminant, and series identity on (1,2) for an arbitrary period pair and k>0.
- 348–365. Write the lattice as a(ℤτ+ℤ) and take F=((s−1)T+G)(ky)^s. Only right continuity of T is needed since the slope of its weighted term is T(s).
- 366–386. Express log |Δ| through 12 log |2π/a|, −2πy and 24 log |P| using the imported modular identity. Combine with area |a|²y and the product derivative.
- 387–396. Reindex the regularized series by integer pairs. Cancelling |a|² leaves the multiplier (ky)^s.

## New/Derivatives/Field/ChosenPlaces.lean | 1–455

- 1–49. Introduce the selected finite primes, characters, critical pairs and estimates for the different and root discriminant. Recall weight and tame evaluation on integral finite parts.
- 50–77. Choose divisors of π_M, the conjugate of the image of the supplied integer. ChosenPlace i also requires lying over pᵢ.
- 78–103. Conjugation commutes with the embedding, giving π_M π̄_M=M and nonvanishing. The other level prime is coprime to pᵢ.
- 104–129. A chosen prime contains one factor of M. Congruences force residue degree one over either level prime, and the nonzero integer has finitely many prime divisors.
- 130–152. Since q₂² divides the residue unit group size, fix a character of exactly that order at each chosen place.
- 153–170. Define ω as its q₂-th power on the support and trivial elsewhere. The order formula reduces q₂² to q₂.
- 171–196. Because q₁ divides q₂, evaluation on q₁-th roots is one. Off support these are units too. Where ψ is trivial, (ωⁿψ) raised to q₂ is trivial for integer n.
- 197–206. An integral norm-one point has finite order by the torsion theorem, hence is a power of ζ.
- 207–223. All w₀ agree modulo q₁ with the half gap. The product of the resulting equal powers over the chosen embeddings is a relative norm, one for powers of ζ.
- 224–245. To extend weight −a w₀ and tame part ωⁿ use the imported character extension criterion with finite support. On integral rational points the infinite product is one by the ζ calculation.
- 246–267. Reduction preserves the q₁ power equation, giving tame compatibility. Specialize (a,n) to (1,0) and (0,1) to choose χZero and χM.
- 268–293. A critical pair records ν, its negative weight c, tame data trivial off chosen primes and z with 1≤z≤t and z≤c(v)≤4b.
- 294–322. Encode c by a floor bound, z by a finite interval and tame data by restriction to a finite set. Equality recovers the entire tame family since omitted entries are trivial.
- 323–340. Each fibre injects by the character into the imported finite set for fixed weight and tame part. Remaining fields are proofs.
- 341–363. Express |δ| at infinity via a primitive q₀ root ξ obtained by raising the embedded ζ to the tower degree N. Set A equal to the absolute cyclotomic derivative there.
- 364–382. Polynomial expansion and the chain rule give relative different size AN. Nonvanishing gives A>0 and |log A| is bounded by the fixed sum. The absolute generator adds √d as a factor.
- 383–399. Center every local log at Q=log(N√d) with error at most constantBound.
- 400–410. The product formula for the generator makes log root discriminant their mean. Bound its deviation from Q and add the two errors for a local comparison.
- 411–431. For admissible data bound exp(log A)N√d by the existing factor estimates and scale inequalities, giving [x¹⁰,x¹²] at every infinite place.
- 432–455. Multiply local bounds and compare positive f-th powers using the exact product identity. Register both bounds for the root discriminant.

## New/Derivatives/Field/PrimeDecomposition.lean | 1–878

- 1–35. Set E=K(ζ) and distinguish places as group elements from the chosen K-embeddings. Frobenius will record both a place and a sign.
- 36–65. Multiplication by the place induced by σ∘Φ₁ permutes infinite places. Uniqueness over K and the embedding product law identify σ∘Φᵥ.
- 66–91. Lift the primitive root ζ to the integers of E without changing its order.
- 92–125. Embed β_K and √−d. The latter is imaginary, squares to −d and generates the extended quadratic different. Conjugation inverts powers of ζ.
- 126–144. Transfer β(1−β)=(d+1)/4 and β̄=1−β. Since 5040 divides q₁ a power of ζ has this order.
- 145–159. Differentiate the factorization of X^q₁−1 and multiply by the primitive root z, obtaining P′(z) dividing q₁.
- 160–185. In ℚ(z) the conductor is the unit ideal by integral generation. Transfer the minimal polynomial derivative formula for the different to E.
- 186–203. Coprimality of q₁ and d makes the two extended differents coprime, so the cyclotomic different divides the relative different over K.
- 204–229. Apply the imported derivative criterion with field generation, vanishing polynomial and divisibility to obtain equality and integral generation simultaneously.
- 230–250. Combine with quadratic generation to obtain ℤ[β,ζ]. Collect the relative results for any primitive root.
- 251–282. Specialize to the chosen root. Its derivative is nonzero by divisibility. Transitivity gives the absolute different generated by P′(ζ)√−d and containing q₁d.
- 283–294. Factor P′(ζ) by isolating the linear factor at ζ in the product over primitive roots.
- 295–316. Each primitive root is ζ^(2e+1). Multiplication by i ζ̄^(e+1) makes its difference from ζ real, since i and ζ̄^e−ζ^e are imaginary. Verify the multiplier has norm one under conjugation.
- 317–349. Choose and multiply the individual corrections, producing a unit c with c̄c=1 and cP′(ζ) fixed by conjugation.
- 350–369. Define δ=cP′(ζ)√−d. It is imaginary and generates the same absolute different.
- 370–384. Squaring the product of local absolute values gives the absolute norm, hence |disc E|. Positivity yields root discriminant to the number of infinite places.
- 385–403. Every embedding gives c norm one, leaving |P′(ζ)|√d for |δ| locally.
- 404–432. Start prime decomposition using the action of Gal(E/K) on integers.
- 433–465. A place acts by pullback. Encode Frobenius as (place(χ(p)p),χ(p)) and pair identity with sign +1 or conjugation with −1.
- 466–487. Ring maps agree if they coincide on ζ and β. For prime p away from q₁, p is odd and prime to q₀.
- 488–509. In characteristic p compare the place action with the n-fold Frobenius after an optional conjugation by testing both generators.
- 510–527. On ζ use exponent e pⁿ for sign e. On β use that the place fixes K and Frobenius acts on √−d by χ(p), giving the second condition.
- 528–556. Away from d powers of χ(p) are signs. In a domain away from q₁ the reduced ζ remains primitive, so its conjugate identifies the place uniquely.
- 557–587. Away from q₁d cancel the nonzero square root and distinguish the signs in odd characteristic. The two tests now say exactly (v,e)=Frobⁿ.
- 588–611. Equality of pullbacks lets the composite with the inverse comparison automorphism descend to the finite residue field. Its endomorphisms are Frobenius powers.
- 612–632. Combine with the two tests. Conversely the residue power identity gives simultaneous vanishing, proving equality of prime ideals.
- 633–646. Specialize to stabilizing w or sending it to its conjugate using the respective signs.
- 647–664. The residue degree and Frobenius order have identical multiples, detected by pⁿ powering fixing all residues. This computes w.q.
- 665–682. Membership of p in the prime square would put q₁d in the prime via the different. Thus the multiplicity is one off q₁d.
- 683–695. Equal contractions to ℤ and Galois transitivity give an automorphism relating the primes over p.
- 696–722. Compare Φ₁ composed with that automorphism to the chosen embedding over K at its place. The possible conjugation yields w′ as a pullback or its conjugate.
- 723–751. Inert p avoids q₁d by the character values there. Even powers of place(−p) fix w and odd powers send w to its conjugate, with converses.
- 752–775. Use the generator tests in the whole quotient modulo (p), which need not be a domain. For odd n apply them to ȳ to identify y^(pⁿ) modulo p.
- 776–795. A self-conjugate prime containing ββ̄ would contain both summands of 1. Thus its rational prime cannot divide q₁.
- 796–820. For p=d use only the ζ residue test to force dⁿ=−1 modulo q₀, excluded by the parameters.
- 821–840. Split primes fail the sign test. For inert primes the reduced class of −p has odd order dividing a power of two, forcing p≡−1 modulo 2^(s+1).
- 841–848. For inert primes the order of the pair is lcm(order of place(−p),2), giving the norm exponent.
- 849–878. Congruence to one modulo q₁d avoids ramification and makes Frobenius trivial. No pullback by a K-automorphism can then send w to its conjugate.

## New/Derivatives/Field/WeilData.lean | 1–545

- 1–54. Prepare the split-prime bijection and Weil data with j=−1/√−d and α formed from the relative different. The target is the absolute size of a vacuum root over K.
- 55–71. For p≡1 modulo q₁d trivial Frobenius gives a trivial stabilizer and residue norm p.
- 72–88. If aā=pc with c prime to p, a prime over p contains one factor by primality. Containing both would force p into its square or c into the prime.
- 89–106. Where a vanishes, ā and c are units, so a has the valuation of p, of order one.
- 107–121. Two pullbacks agreeing up to conjugation have equal indices. Their quotient would have to stabilize or conjugate a prime and only the identity can stabilize.
- 122–147. Fix w above p and send v to whichever of v•w and its conjugate contains a. Both lie over p.
- 148–169. Check the four choices for injectivity. Transitivity up to conjugation and exclusive membership give surjectivity. The resulting equivalence is existential.
- 170–205. The indicator idempotent gives a multiplicative map inserting x on a set of finite places and one elsewhere.
- 206–236. An injective endomorphism preserves primitivity, hence the ideal generated by the cyclotomic derivative R. Deduce equal valuations of R at conjugate places.
- 237–251. Since prime divisors of q₁ divide (d+1)/4, R divides a power of ββ̄. Every divisor prime therefore meets one factor.
- 252–280. Define α by inserting R⁻¹ over divisors of β. Its inverse inserts R and is integral everywhere.
- 281–299. Read valuations of α and its conjugate with the two respective supports. Conjugate places give the same valuation of R.
- 300–322. No prime divides both β and β̄ since their sum is one. On either support one inverse cancels R, and outside both R is a unit. This gives αᾱR local valuation one.
- 323–339. Factor q₁=Rc to prove q₁α integral on and off the support.
- 340–365. The order q₁ is divisible by 12, excluding two and all prime powers. Relative norms of ζ powers and ζ−1 are one via irreducibility and cyclotomic evaluation.
- 366–382. For y=ζᵏ use η=ζ^(q₁/4)(ζ−1), a unit by its relative norm.
- 383–394. The fourth root of unity is imaginary and squares to −1, giving ζη̄=η. Take δ=ηᵏ to get yδ̄=δ and product over embeddings one.
- 395–417. Combine valuations of R and √−d with the local unit identity. Then jαᾱ has order minus the multiplicity of the absolute different.
- 418–430. Supply the root-of-unity result to the imported splitting character existence theorem. Assemble self-duality, positivity, trace integrality and the imported inert value into WeilData.
- 431–455. Evaluate j at every chosen embedding as i/√d. The trace-one element is β and the local inverse different identity is available through the instance.
- 456–478. Define s₀ as the principal f-th root of (χFin α)⁻¹ and verify its power equation using f≠0.
- 479–494. The imported character power result gives a relative norm in K. Raising s₀ to f times that exponent gives an element of K too.
- 495–512. Apply the idele product formula to αᾱR with R diagonal. The finite components are units. Compare nonnegative squares to get |α|=∏ᵥ |R|ᵥ.
- 513–527. A positive power in K forces equal absolute values for all K-conjugates of s₀ without any continuity assumption on σ.
- 528–545. Compare f-th powers. The unitary character drops out of the norm, leaving |α|. Substituting |δ_E|ᵥ=|R|ᵥ√d yields |σs₀|²=rootDiscr(E)/√d.

## New/Reduction/Data/AdmissibleData.lean | 1–362

- 1–45. Distinguish the data with flexible ranges from the later exact constructions. Fix q₀,d and the tower fields and moduli.
- 46–53. Collect the vacuum constant, d and q₀ terms, absolute Chowla–Selberg constant and absolute derivative logs at primitive q₀ roots.
- 54–63. Sparsity forbids a triple, repetitions allowed, giving two independently signed prime powers from a common base after removing the prime part of q₁.
- 64–70. Define log N₋ by the mean log weight times m plus (m−1)log(M rd_E/(2π)) minus 7.5 log b.
- 71–95. Store integer scales x,x₁,b and their real exponential descriptions. Existence of such data is a separate result.
- 96–107. Assume the hierarchy of logs including log log b≥10¹² times the fixed bound and the two millionfold log separations.
- 108–125. Require powers of two and three near √x and x⁵, tower exponent s determined by 2ˢ=m²² and bounded by 32 log x, and q₁x₁ dividing b.
- 126–139. Require enough b-places in class −1 modulo q₀ with sparsity up to kt. Assign weight b there and xb/x₁ otherwise.
- 140–153. Supply two distinct primes congruent to one modulo q₂² in [b¹⁰,b¹¹] and an integer in K with norm their product.
- 154–166. Supply a prime N with the same congruence, log within √log b above the threshold, and π_N in E with π_Nπ̄_N=N.
- 167–198. Abbreviate real scales, E and its infinite places, q₁, place count f, conductor q₁d and root discriminant.
- 199–219. Define k=r+1−m, t=5r, half gap r⁸, full and reduced gaps, long order a=xb and off weight a/x₁.
- 220–240. Introduce the integer place convention, ranks nⱼ and positive ranks, principal level M and a-places of class +1.
- 241–253. A lift uses shift (2j+1) times half gap. The prime sum weights positive parts of y/ν−κ(place(−ν)σ) up to a by Λ_K.
- 254–267. Set errorUnit=fa log³ b. Jet size combines log factorial with j log(M/Ω). Sum jet size less prime sum at the actual weights to define directionAmount.
- 268–297. Bound root discriminant below by one via the nonzero integer discriminant and above by any positive integer in the different via norm divisibility.
- 298–310. For finitely many weights in [1,exp L] and positive cardinality the mean logarithm lies in [0,L].
- 311–330. For L≥7 bound 2π between one and exp L. With M between exp(20L) and exp(22L) and R between one and exp L, log(MR/(2π)) lies in [19L,23L].
- 331–351. Before choosing N, use q₁d in the different and q₁d≤exp L to control R=rd_E. Apply both mean and scaled log bounds.
- 352–362. Substitute the endpoints with nonnegative coefficients. For m≥2 the lower estimate absorbs the 7.5L loss, giving mL≤log N₋≤24mL.


## New/Reduction/Data/FieldsAndPlaces.lean | 1–526

- 1–42. Outline E=K(ζ) and the chosen K-embeddings. The integer generators, different and fixed primes are separate results.
- 43–81. Fix 18480∣q₀ and prime d with q₀∣2(d+1) and q₀∤d+1. The first divisibility rules out zero and together the two encode d≡q₀/2−1. No scale exponent is required.
- 82–115. Deduce d≡7 modulo 8. Discrete logarithm bounds give 27s<l₀ and l₀≤81s for s positive. Set tower degree T=3l₀2ˢ and q₁=q₀T.
- 116–140. Every prime dividing q₁ divides q₀ since the tower adds only powers of two and three. Each divides (d+1)/4, including two by the residue of d. The modulus lower bound forces d>64.
- 141–167. Reduce the Jacobi denominator to 4p−1. Multiplying the numerator by the square four gives residue one. Thus all primes of q₁ split and any nonsplit prime is at least 13.
- 168–192. Since 6 divides q₀d and log base three of s is bounded by s, q₁d divides q₂=(q₀d)^(s+6). Vanishing of χ at d excludes d from q₁.
- 193–207. Define E as a cyclotomic field over K and Ω=exp(γ−Re L′/L(1))·2π/rd_E.
- 208–232. Over M=ℚ(ζ_d) the field with a primitive q₁ root has rational degree at least φ(d)φ(q₁) by coprimality. The minimal polynomial therefore exhausts the cyclotomic polynomial. Descend irreducibility along the imported Gauss sum embedding of K.
- 233–249. Powers of a primitive q₁d root give both the embedding of K and splitting of the q₁ polynomial. Embedding E in this abelian extension supplies the Galois instances. E inherits total complexity.
- 250–274. Equal places of two K-embeddings imply equality since conjugacy would make K real. Transitivity over the unique place of K gives surjectivity using the inverse automorphism. Transport the group law from Gal(E/K).
- 275–313. Compose the identification with action by unit exponents. Nonunits name the identity. Reduction defines place classes. The CM type uses the same fixed lift as the group law and fixes K.
- 314–350. Iterate substitution X↦Xᵖ for p already dividing the cyclotomic index. Applying it for two and three gives the order q₁ polynomial from the order q₀ polynomial by X↦Xᵀ.
- 351–372. Compare degrees to count Tφ(q₀) places. Surjectivity of unit reduction gives kernel index φ(q₀), hence exactly T places of class one.
- 373–395. Multiplication of places composes the embeddings with automorphisms. Norm one after embedding makes conjugation invert ζ. The automorphism uses its unit exponent and 2^(s+1) divides q₁.
- 396–415. Naming places respects powers even for nonunits by splitting off exponent zero. Coprimality with q₀ suffices to recover the naming residue modulo q₁.
- 416–432. Reduce further to any divisor, and replace the residue exponent on ζ by the original signed integer since ζ^q₁=1.
- 433–452. Oddness gives d²=1 modulo q₀ from 2(d+1)=0. Neither 1 nor d equals −1 since d+1≠0. Two-step induction excludes all powers.
- 453–473. Class −1 is equivalent to the integer congruence without a coprimality premise. The nonunit default cannot give this class and the congruence itself ensures invertibility.
- 474–495. The imported torsion order in the ambient cyclotomic field is q₁d since the modulus is even. A finite-order y with y^q₁≠1 would thus supply a primitive d-th root.
- 496–510. This would force φ(d)φ(q₁)≤2φ(q₁), impossible. Hence y is a power of ζ. Irreducibility and q₁>2 give relative norm one for ζ.
- 511–526. Reindex the Galois norm by places and apply Φ₁. The product uses one embedding over K per place, essential to the later integral character compatibility calculation.

## New/Reduction/Data/LevelAndTwists.lean | 1–395

- 1–54. Set out the weights and levels of given data and distinguish one twist of a lift from successive powers of the same twist in a chain.
- 55–76. The weight is one of the endpoints a/x₁ and a/x=b. Register b/x₁ as a weaker lower bound and use x⁴²≤b to absorb the possible increment.
- 77–95. Subtracting half the gap from a lift leaves κ+jΔ. For shifted index i≤4m bound the added (i+1) half gaps by x⁴².
- 96–106. Since x⁴²≤κ/x, the shifted weight is at most κ(1+1/x)≤κ exp(1/x). Positivity justifies taking logs.
- 107–138. Set i=2j. For j≤2m the lift is at most 2b with log at most log κ+1/x. Lower estimates pass to every lift without the restriction on j.
- 139–179. The first k−1 row entries descend from k/2−1. In the other branch i+1≥k makes natural subtraction exact. Setting j=i+2−k turns the negative half-index weight into Δ/2−κⱼ, beginning at j=1.
- 180–191. Use the fixed bound for the absolute Chowla–Selberg constant plus six, the 2π bounds and rd_E in [x¹⁰,x¹²] to get x⁻¹³≤Ω≤1.
- 192–218. The level target with mean log weight is definitionally the earlier logLevelMin. Its bound [m log b,24m log b] follows by checking the scale, conductor, M and weight hypotheses.
- 219–232. Reduce N≡1 modulo q₂² to the conductor. The narrow range from the target through target+√log b is exactly an input field of the data.
- 233–254. Absorb the window width into 6m log b and use the range of m to register bounds on log N. Primality is supplied. Exponentiation yields N≥b¹⁰¹.
- 255–278. A tame character has weight zero with tame part trivial off Q, Q disjoint from its conjugate and product of norms coprime to MN. Q can exceed the actual support.
- 279–302. A twist makes Q exact by requiring local nontriviality throughout it. The trivial character qualifies with empty Q.
- 303–330. Each step multiplies by υ^(−Δ)χ_M, adding weight −Δ and multiplying the tame part by ω. With χZero at index zero this gives weight −κⱼ and tame part ωʲ using the imported character laws.
- 331–352. Multiplying by a tame character preserves weight and appends its local factors. The lift indices run from one through m.
- 353–375. Powers retain the declared Q and its coprimality and conjugation properties. To keep exact support for all lift indices one needs every local character there to survive each of the powers through m.
- 376–395. The chain character takes matching exponents j in the untwisted step and the auxiliary character. Empty Q satisfies the stronger condition vacuously. A bounded index supplies the proof needed to recover a twist from a power.

## New/Reduction/Data/Magnitudes.lean | 1–612

- 1–52. The Boolean selects |F|≤exp l for true or exp l≤F for false. The data select available estimates and the exponent is an output of instance search. Only the lower direction forces positivity.
- 53–73. Drop nonnegative vacuum, absolute constant and derivative terms. The remaining q₀+2d+6 dominates 64, q₀, d and φ(q₀).
- 74–85. Repackage the five assumed scale inequalities for linear comparisons. The last relates log log x₁ to log log b and matters separately from the two millionfold separations.
- 86–102. Cast a=xb. Divisibility q₁x₁∣b persists after multiplication by x, so dividing a by x₁ commutes with conversion to reals.
- 103–123. Rewrite κ as a divided by x or x₁ according to membership in bPlaces. Either integer value is bounded by their sum.
- 124–140. The product divisibility leaves q₁ dividing even the quotient, so all κ vanish modulo q₁. Expanding κⱼ=κ+jΔ+Δ/2 shows why the index-zero residue is common across places.
- 141–165. Project the two prime congruences to q₁d and extract q₂²∣pᵢ−1 with exact subtraction. Positive powers of three and two give odd r and even m.
- 166–185. Unpack the upper and lower predicates in both directions. A positive exponential below F gives F>0.
- 186–213. Transfer estimates through G≤F≤H and weaken the appropriate exponent. The lower endpoint certifies F positive even for the absolute upper estimate. Set both endpoints equal to F for direct weakening.
- 214–234. Give nonzero naturals and numerals coarse fallback exponents zero and the number itself. For one and exp c the exponents are exact.
- 235–256. Natural powers multiply exponents by the power and square roots halve them. Upper estimates use absolute values and monotonicity of real square root.
- 257–273. Multiply positive lower estimates or absolute upper estimates and add their exponents.
- 274–296. In sums positivity keeps the larger lower bound. For the upper estimate use the triangle inequality and 2≤exp 1, costing one beyond the larger exponent.
- 297–311. Reciprocation negates and reverses exponents. To get a positive lower bound on the inverse from an absolute upper estimate also require a lower estimate on F. Division uses the product rule.
- 312–326. Transfer real bounds back through casts of natural products, sums and powers. A natural ceiling preserves lower bounds and is bounded above by |F|+1, covering negative inputs too.
- 327–339. Positivity from the scale hierarchy identifies exact exponents for log b and log x₁. Bound s by 32 log x and then by log x₁.
- 340–356. Transfer upper bounds by absolute domination or by order and nonnegativity. A difference costs the same upper exponent as the sum of the two absolute values.
- 357–374. Trap log F between the original lower and upper exponents. For y the larger of the upper and negated lower exponent, use y≤99 log b+exp(y−99 log b) to place the absolute log under the sum rule.
- 375–395. Transfer upper bounds down on naturals and lower bounds up on reals. The default proof of strict exponent separation discards extraneous context and invokes the five inequalities.
- 396–414. Chain F≤|F|≤exp l<exp l′≤G. The weak comparison also asks for strict exponent separation. Natural comparisons reflect the real cast.
- 415–432. Register π between exp 0 and exp 4. Transfer the given m and r intervals with upper exponent allowances two and three. Bound the parameter constant by log b.
- 433–454. Comparisons give m≥10000 and m≤r+1 so k+m=r+1 exactly. With m≤r/2 this puts k between r/2 and r, yielding exponents 5 log x−2 and 5 log x+3.
- 455–468. Bound t via 5r. The same witness for m=2^(e+1) and s=22(e+1) lets estimates for m²² control 2ˢ.
- 469–484. Bound the discrete power 3^⌊log₃ s⌋ by s+1. Combining the factors gives x¹¹≤T≤x¹¹(log b)^(1/5). The sixth-power log inequality leaves room for constants in that fifth-root allowance.
- 485–501. Multiply T by φ(q₀) for f, allowing the parameter constant in the upper exponent. Any finite set of places has size at most f. The last rank k+m(t+1) has exponent between 5.5 log x and that plus twelve.
- 502–518. Transfer the given prime intervals. Multiplication gives b²⁰≤M≤b²² both as an interval and as inferred bounds.
- 519–543. Raising r to the eighth power and doubling give upper allowances 25 and 27 above 40 log x. Exact exponents for a, b and the off weight follow by the cast identities.
- 544–556. Bound the absolute sum by the cardinality times a uniform term bound. The instance asks for this bound throughout the index type.
- 557–568. Control the log of a product by absolute logs, including zero via the real log convention. Transfer through powers and use A!≤A^A and nonnegativity to bound log A!.
- 569–587. Exponent comparisons imply 100m≤k and positivity. The rank formula gives monotonicity and the exact relation to r and m gives even k.
- 588–612. Since r≥3 and odd, t=5r is odd and at least r+6. The half gap dominates k+t+1 by size comparison. Register the resulting inequalities and parities for later proofs.

## New/Reduction/Data/Sizes.lean | 1–239

- 1–41. The table collects estimates for given admissible data, including earlier estimates on weights, levels and the root discriminant. The degree column describes scale dependence. The actual bounds retain constants and rounding.
- 42–56. Undo exponential notation for x, x₁ and b. Each millionfold separation of logarithms is equivalent to the stated power separation by strict monotonicity of exp.
- 57–66. Use positivity before taking logarithms. The sixth and hundredth power bounds become precisely the other two supplied log inequalities after expanding log powers.
- 67–77. Square the nonnegative endpoints for m. The square of exp((log x)/2) is x, giving x≤m²≤4x.
- 78–95. The tower witness forces s≠0, hence l₀≤81s. The square-root estimate reduces to 3l₀² log x₁≤(log b)/2. Since s≤log x₁, cubic growth in log x₁ fits inside half its sixth power at the given scales.
- 96–112. The parity discussion recalls imported facts. From r+1=k+m and 100m≤k infer r≤2k. Substitute the common witness to prove m²²=2ˢ in naturals.
- 113–120. Factor 594 as 22·27, then use 27s<l₀ to compare powers of two.
- 121–138. Substitute f=Tφ(q₀). Both the power of three in T and the totient are positive, so m²²≤f. The totient upper bound gives f≤q₁. The factor 2ˢ gives even f.
- 139–158. Round the q₁ estimate up to x¹². For q₂ absorb six into log x to get s+6≤33 log x. Replacing q₀d by exp(q₀d) and regrouping yields x^(33q₀d).
- 159–173. The class number step imports h_E≤(2ⁿ|disc E|)^(n+1). Substitute n=2f and |disc E|=(rd_E^f)², use positivity to take logs and bound the result by x³⁰ through the existing estimates.
- 174–196. Put X=log x, Y=log x₁ and B=log b. Then log(a/x₁)=X+B−Y. The lower estimate x⁹⁹⁹≤a/x₁ requires B≥Y+998X and the upper a/x₁≤b/x⁹⁹⁹ requires Y≥1000X. The two millionfold separations suffice together.
- 197–208. Distinguish earlier splitting results from size estimates. The ranges [b¹⁰,b¹¹] for pᵢ and N≥b¹⁰¹ give the strict inequalities b²<pᵢ<N.
- 209–217. Drop the absolute value from the upper bound with exponent zero to obtain Ω≤1.
- 218–228. Use 0<Ω≤1 for the lower bound M/Ω≥b²⁰. The upper estimate M/Ω≤b²²x¹³≤b²³ also uses the lower bound on Ω. Take logs.
- 229–239. Separately place M rd_E/(2π) between one and b²³. Its logarithm is nonnegative so the same upper estimate 23 log b controls its absolute value.
