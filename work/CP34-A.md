## Lib/PadicHodge/Kisin/FrameTheorem.lean | 1–1062

- 1–54. The chart has E=z^e V+p generating ker θ and τ=φ⁻¹([ε]−1). The period matrix and frame existence are inputs. Beware the height convention. With symmetric jump bound a the matrix height is 2a, although the module comparison uses a.
- 55–97. For a crystalline jump lattice over Γ′ set N=kisinModule, M=kisinAinf inside W(C♭)⊗L. M requires τ denominators and filtration zero tests at all positive Frobenius powers. N adds the value field condition.
- 98–145. Extend any ℤp-linear row on L via the nonzero unit vector of BdR⊗Ainf W(C♭). For invertible A with ρ(g)gA=A, cancel gA to test equivariance on basis rows times A. Equality on the fractional span suffices.
- 146–173. M lies in that span and the ambient module is Ainf-torsion-free. Introduce lattice coordinates and φ^m followed by passage to BdR.
- 174–235. Package M₀ over Bmax, U=(Eτ)^a M₀ after mapping, QQ′=τ^(2a)I, UZ=E^(2a)Q, YZ=E^(2a)I and φQ=v^a QB with B over S. Z has bicommutant entries and Galois transformation law. The imported frame and invertibility of τ over WittCFlat give nᵢ=τ^(−a)Qᵢ.
- 236–264. Multiplying the combination of φ^m nᵢ by φ^m(τ^a) recovers lattice coordinates φ^m(Q)t. The coefficients t themselves are unshifted.
- 265–291. For invariant forms the row times φ^m M₀ is Γ′-fixed entrywise by the cocycle. The fixed element lemma places each coordinate in Fil⁰ and the value field.
- 292–330. Evaluate the combination by UZ and cancel φ^m((Eτ)^a) in BdR. Multiplying the value by φ^m(E)^a leaves the invariant row dotted with φ^m(Z)t. Specialize to one column.
- 331–366. For positive m the factor at shift m does not affect Fil⁰ at zero, proving nᵢ∈M. At all m use Frobenius stability of the bicommutant and field division for the shifted value test.
- 367–406. Extend rows of φ^m(M₀⁻¹) to crystalline forms. Their normalized coordinates are unit rows. If every such evaluation belongs to a BPlus-submodule W, multiplication by φ^m Y recovers φ^m(E)^(2a)tᵢ in W.
- 407–443. Q′ expresses τ^a times any lattice vector in the frame. Clear denominators on the proposed transformed relation, apply the imported scalar relation lemma for each form and use W=0. Torsion-freeness removes the factors.
- 444–481. Common divisibility of coefficients factors through combinations. If every positive shifted crystalline evaluation is in Fil¹, the coefficient test and θ(φ^m E)≠0 for m>0 imply θ(φ^m tᵢ)=0. The imported τ criterion gives τ∣tᵢ.
- 482–515. For x∈M strip powers of τ inductively. Each extra τ contributes Fil¹ after positive shift. Start with τ^(a+N)x when τ^N x is integral to get spanning.
- 516–556. Apply coord₀ to the relation including −x to descend the shifted span to S. The zero coefficient test gives independence. Shift zero recovers N.
- 557–600. If 3e≤p^l and eA≤p^l δ the imported radius lemma factors φ^l Z through fixed D and V. After p^(4δ) the coefficient vector is in the span of y with Vy natural modulo E^A. Their evaluations have fixed leading term and error in Fil^A, hence Galois differences there. The conclusion is a span.
- 601–623. Crystalline forms lift to Bmax on L. Fixed coordinates then lift through the bicommutant, as does E^a times the value on N.
- 624–650. If d dividing E^m r in BPlus always implies d∣r in Ainf, a common n giving E^n times all crystalline values in BPlus·d detects dM inside M. Remove both E powers using the hypothesis twice.
- 651–681. The Q and Q′ formulas carry M and the lattice into one another after τ^a. Cancel τ^a and v^a using φτ=Eτv to obtain E^a φN⊆N via B.
- 682–730. FrameProperties collects relation descent, the radius bound, scalar extension, lifted values, divisibility, both τ inclusions, Frobenius and a common independent spanning family indexed by ℤp-rank.
- 731–754. Assemble the fields, collapsing nested spans for scalar extension. There is no reverse finite-height assertion E^n N⊆SφN.
- 755–804. Export the scalar extension, crystalline evaluation and divisibility tests, τ bounds and basis witness for downstream use.
- 805–839. Shifted value-field points equal the S-span of φ^l N by semilinearity. Restrict independence to S to prove freeness of N.
- 840–888. The two τ bounds identify saturations. Membership in M is saturation plus one uniform E power lifting every crystalline value to BPlus. Expand forward with exponent a. In reverse use divisibility by τ^N inside M then cancel.
- 889–933. If the scaled values of a combination of N-vectors lift to the bicommutant, the extended first coordinate fixes the whole scaled sum and passes through its bicommutant factors. Cancel E^(a+n) to see that replacing coefficients by coord₀ preserves each crystalline value.
- 934–985. For N replace BPlus in the membership criterion by the bicommutant. First get M, then the coefficient replacement error in M is zero by the divisibility test with d=0, admissible by injectivity and E≠0.
- 986–1033. Write F=E^m, Fx=s in the bicommutant and F=(gF)v. If d divides all differences there, gF−F=dr and gs−s=dt give F²(gx−x)=v(Ft−rs)d.
- 1034–1062. The one-sided inclusion gΓ′g⁻¹⊆Γ′ gives equivariance of the conjugated form. Associates of τ preserve saturation and commutation with φ preserves the filtration tests, giving gM⊆M. ExponentLattices imports these comparisons.

## Lib/General/LinearAlgebra/MatrixNormBounds.lean | 1–162

- 1–37. Separate compact selection, ultrametric matrix bounds used in HodgeExpansion and Weyl Gram norms.
- 38–54. Pointwise continuity after a field map suffices. Separation in finite dimension makes the range span the dual, so the alternating determinant cannot vanish on every tuple.
- 55–80. Maximize the mapped determinant norm on the compact product. A positive maximum gives a dual basis and replacing one form via Cramer bounds each evaluation by one.
- 81–103. Each product is bounded by c times the sup norm. Ultrametric summation gives the same bound regardless of dimension. Both variants require c≥0, including empty index types.
- 104–129. Dual control of all bounded dot products after an arbitrary complex automorphism implies the Weyl Gram norm bound.
- 130–149. Pull the normalized Gram row back by σ⁻¹. Positive definite Cauchy–Schwarz gives boundedness and self-evaluation attains the norm, including totalized division at zero.
- 150–162. Distribute each test functional over the finite sum and invoke ordinary norm subadditivity then duality.

## Lib/General/Algebra/IntegralPowerSeries.lean | 1–285

- 1–53. Include integral multivariate series coefficientwise over ℂp, compatibly with integral scalar action. The jet pairing weights matching coefficients by factorials.
- 54–94. For one variable lift precisely when all coefficient norms are ≤1. Maps commute with partial derivatives, integral units have norm one and linear series have zero constant.
- 95–109. Partial differentiation is continuous coefficientwise by a coefficient shift times a fixed natural scalar.
- 110–132. For a finite source family satisfying HasSubst use discrete coefficient topology, polynomial density and closedness. Polynomial induction proves the chain rule by Leibniz.
- 133–166. For linear M the constant term survives since all positive monomials vanish at zero. Multiplication by X_k in a jet acts by ∂_k, so induction transfers substitution to P(Mᵀx).
- 167–190. Define formal exponential by substitution. Zero constant of the argument ensures substitution preserves the outer constant.
- 191–222. Compare two-variable coefficients using the binomial identity, then substitute two zero-constant series. Induct on finite sets for exponential of a sum. No analytic convergence is needed.
- 223–248. The norm of nonzero naturals is p^(−v_p). Legendre's digit sum identity and n<p^K bound n/(p−1)−v_p(n!) between 0 and K.
- 249–268. Negating the valuation upper bound gives ‖n!‖≥p^(−n/(p−1)), used in CupOrthogonalityBounds. Composition moves rescaling into the argument under HasSubst.
- 269–285. Monomial and addition induction show simultaneous injective renaming preserves the jet, including its factorial weights.

## New/Congruences/Lifting/ExponentLattices.lean | 1–1184

- 1–68. At p_a=φ^a E test μ(φ^(−a)x) at the letter j whose p^a power is i. Orders impose filtration membership, depth permits subtraction of a fixed-field constant. Jump sets may overestimate actual jumps.
- 69–91. Cost is v_p(n)+d+3a with v_p(0)=0. Negative and absolute powers minus one are associates. From gE=Eω cancel E to get δ=zτ dividing ω−1.
- 92–132. Choose gz=[ε]^(p^a)z and write gz−z=Ew by geometric summation. Taylor-expand F(z)=EG at gz. Cancel E before applying θ to get θ(ω−1)θG=θF′θw. The imported derivative bound yields θ(ω−1)∣p^(d+a)θδ.
- 133–164. The pth root identity for θτ gives p θr θz∣(θr)^p for δ∣r. Also θδ∣p^(2a)θφ^(−a)δ by the p² estimate for a positive.
- 165–202. A depth step for n≠0 requires a multiplier on p_a, trivial action on S mod p_a and an approximate inverse of X=(ω_step^n−1)/δ. Use ω_step=φ^a ω, carrying divisibility forward.
- 203–232. Lifting the exponent, Taylor and the 2a bound combine. Cancel nonzero θφ^(−a)δ and lift the quotient to get υX≡p^cost mod p_a. Congruence on z extends to S since coefficients are fixed.
- 233–269. Export the four fields. The shifted image of [ε] is primitive of order p^a. Geometric sums over complete cycles vanish for powers with exponent outside p^aℕ.
- 270–313. At n=0 take p^(d+3a) translates. Express s modulo p_a in powers of z below ep^a. Terms divisible in degree by p^a are fixed after evaluation, all others sum to zero.
- 314–349. withOrders intersects localized Ainf-span, letter and all jump tests. stdOrdersPart additionally requires localized S membership, with bounds zero for a<l and −u thereafter.
- 350–389. Saturation cancels divisors of p_a. Localized S induction starts on N and strips p_a. Division in the value field gives stability under all integer powers.
- 390–431. Witt maps commute with localization via clearing denominators. Γ′ preserves M by conjugation and its localization by divisibility of twisted p_a into p_a.
- 432–477. Project out the three membership clauses. Only strict increases at tested jumps require a fresh bound since Fil is antitone.
- 478–506. On integral lattice vectors at i, projection after φ^(−a) gives order −u. Witt maps preserve orders when target jump sets are contained in source jump sets, by pulling forms back.
- 507–520. A factor divisible by no p_a can be removed from the tests and letter constraint provided the unscaled vector already belongs to the localized Ainf-span.
- 521–553. Multiplying by p_b^m for signed m preserves localization and letter, adding m to orders only at a=b. Other tests see a filtration unit.
- 554–587. Apply exponent −m for the converse. Finite product induction shifts each selected row by its own exponent and preserves localized S membership.
- 588–613. Localization stays fractional. Equivariance there and commutation with φ carry differences through evaluations. Hence gx−x retains the orders of x.
- 614–644. For x∈N the difference gx−x lies in δM. Use crystalline evaluations in the bicommutant after E^n, double the exponent for the difference and apply the frame divisibility test.
- 645–674. Extend division of gx−x by δ to localized S inputs. The product rule introduces Er·gy in the localized Ainf-span, so subtract that term and cancel p_a.
- 675–721. Frobenius preserves the localization since it sends denominators to the next shift and E^hφN⊆N. Its Ainf-span equals the saturation since multiplication by p_a⁻¹ preserves the span.
- 722–745. Apply frame relation descent to localized S vectors via fractional membership and value fields. Recall the τ bound into M.
- 746–787. Clear φ^(−a)x into the lattice and multiply by τ^h. Expand, shift forward and use an S-coordinate nonzero on the resulting denominator. Solving the descended relation places every evaluation in valueField a.
- 788–824. The map a⊗x↦coord₀(a)x kills the kernel of the tensor-to-span surjection by relation descent. Factor it to define an S-linear retraction.
- 825–854. Expansion computes the retraction termwise, proves identity on localized S vectors and commutation with Witt maps.
- 855–888. Gap rule for any type u. If a value misses W containing the bounds at jumps ≤u, descend through all smaller types because no jump can intervene. A nonzero integralizing multiple then lies in every filtration step and vanishes by separatedness.
- 889–932. Since δ avoids every p_a, dividing a localized S input's difference by δ retains its orders. Define the ℤp-submodules of localized inputs in Q and ambient inputs with all differences in Q.
- 933–955. Unramified cost is ≤3a for n=0 or p∤n. Improved orders equal hi where lo>0 and min(hi,0) otherwise.
- 956–992. The imported fixed-mod-filtration result gives a local constant for each nearly fixed value. Conversely Γ′ fixes such constants, so subtraction controls the difference.
- 993–1013. For localized Ainf vectors in the given letter, invariance modulo the order lattice is exactly depth at all tested jumps. The constant can depend on a,u,μ.
- 1014–1036. The constant belongs to Fil^min(lo,hi). It vanishes when both are positive. Otherwise its automatic Fil⁰ bound suffices for improvedOrders.
- 1037–1076. If t acts trivially on S modulo p_a it fixes integral elements of valueField a modulo Fil¹. Divide a Filⁿ element by the nth power of the uniformizer and multiply back to obtain action by ω^n modulo Fil^(n+1).
- 1077–1114. Define p^e x plus υ times a finite sum of divided differences. For n≠0 choose one translator and the NEGATIVE of the approximate inverse from the depth step.
- 1115–1141. With y the error from the constant and w=(tx−x)/δ, cancel δ to see value(w)≡Xy. The two errors from this approximation and υX−p^cost both reach Fil^(n+1).
- 1142–1184. The same operator works for all localized S inputs and equivariant forms at fixed a,n. For n≠0 it scales the constant by p^cost. For n=0 take υ=δ so the operator sums translates. The value-field lemma gives invariance modulo Fil¹ and a new constant. HodgeExpansion imports the order and retraction machinery.

## New/Congruences/Lifting/HodgeExpansion.lean | 1–774

- 1–73. Standard orders should recover φ^l M at a letter. A separate unramified dimension argument bounds the loss for one raised exponent.
- 74–108. Extend O-bilinear maps over WittCFlat via ℤp. Left letter projection moves to the output by tensor induction. Products of clearing factors pass pairings through saturations.
- 109–127. Define padded shifts of orders, and filtration shift and Galois compatibility for linear functionals on the space of forms.
- 128–164. Take the imported invariant Hodge matrix P diag(t^κ), extend its inverse rows to forms ν and define D by the corresponding columns. On fractional vectors μx=Σ D_m μ·ν_m x by basis comparison.
- 165–185. Inverse rows have type κ and are invariant by the unit-row criterion. Columns shift filtration by κ and respect Galois action. Thus checking these products suffices.
- 186–217. Expand a localized Ainf vector over localized S vectors, including a term −v with coefficient 1. For v in the shifted value field, coord₀ preserves the filtration congruence, in particular for v=0.
- 218–245. Commutation with multiplication by ζ preserves the letter after retraction. Positive Frobenius sends all localized denominators to factors prime to E, so shifted evaluations are integral.
- 246–262. Applying φ^l shifts the letter forward and pads the first l rows with zero order, then uses the original rows with index a−l.
- 263–293. For standard orders and a≥l, extend each lattice coordinate. In the Hodge expansion its coefficients have order ≥κ while the gap rule gives values of order ≥−κ.
- 294–305. Therefore coordinates of integral r p_a x have order ≥1 at a and are divisible by p_a. Cancel to recover integral rx.
- 306–325. Induct through the localization to clear with powers of φ^lτ alone. It absorbs τ and p_a for a<l. For a≥l use coordinate cancellation.
- 326–364. Write the standard-order vector as φ^l x. Pull back the denominator. Shift forward a further n+1 and test row l, where orders are zero. Fixed Hodge coefficients are integral, giving every positive shifted test for x.
- 365–387. Conversely clear x∈M with τ, prime to every p_a, and shift orders −u forward. This identifies standard orders with φ^l M in the given letter. The S version adds value-field membership.
- 388–415. Products of signed powers shift only the prescribed rows. Including localized S membership identifies the unscaled vector with the S-span of φ^l N at the letter.
- 416–439. The letter projector is a combination of ζ powers preserving φ^l M. Precompose forms to preserve the value-field clause as well.
- 440–462. If all listed jumps ≤n with n natural, split into letters and raise row zero from −u to n−u≥0. This gives E^n M⊆φM at Ainf level.
- 463–505. For equivariant b move the group action to both inputs and expand the fractional second input. If the output form has type u, composing its pairing with the column map of shift κ gives a first-input form of type u−κ.
- 506–532. Pure tensors and bilinearity give lattice closure. Multiply clearing factors and test positive shifts by products of integral evaluations to preserve M.
- 533–570. At a common letter use localization, projection and the two successive gap rules through multiplication preimages. Output order c″(a,v) must be ≤c′(a,u)+c(a,u′) whenever u+u′≤v, including strict inequality.
- 571–595. Distinguish raising one entry and raising all lines at a fixed level.
- 596–620. Apply Auerbach to row evaluations on the column space after θ. Lift the integral basis entries to Ainf to generate every row modulo ker θ from d≤r selected rows.
- 621–647. If all smaller jumps have strictly higher orders, normalize leading values on generators of type u modulo u−1. At most the jump multiplicity many selected points suffice. Twist coefficients by φ^b to compensate inverse evaluation.
- 648–669. Leading cancellation raises the generator tests by one, and the strict hypothesis already gives that gain for type u−1 by the gap rule. Recombine over algebraic constants.
- 670–691. For d≤n, fn+1 vectors in W(𝔽_q)^d are dependent over ℤp by rank. Divide by a nonzero coefficient of least valuation to get a coefficient exactly one.
- 692–720. In an unramified chart the remainder modulo E is a Witt constant. The primitive gain theorem applies to fn+1 localized S inputs with multiplicity ≤n and the strict lower-line condition.
- 721–745. Project the selected coefficients by coord₀, divide by E with constant remainders and find the primitive relation on these remainders. Retraction fixes inputs and projects coefficients termwise.
- 746–774. Cancel constant contributions. The E multiple raises every line at zero and the retracted error raises (b,u). Their sum belongs to a supremum, with neither simultaneous gain nor gain on each input required. CupProductBound imports the pairing and order results.

## New/Congruences/Lifting/CupProductBound.lean | 1–1248

- 1–57. The pairing is modulo p^m. Distinguish the scaling exponent e of the cup statement from chart ramification in the later ideal estimates.
- 58–97. A side consists of kernel Y with jump sets containing zero, parameters C and a linear family of crystalline cocycles. The extension Y×C has trivial quotient action and adds jump zero using the imported extension theorem.
- 98–122. Project equivariantly to C. First-component projection is merely Witt-linear. Tensor kernel lattices have sums of jump sets.
- 123–147. The third side uses the Tate dual of the tensor, jumps −u−u′−1 with zero added at letters, and parameter 1 giving the pairing defect cocycle. Extend the mod-p^m pairing over Witt vectors.
- 148–178. Safety means p^e times the first-component pairing lies in smallPart. Test a first move against gx′−x′ and a second against gx−x with the move itself acted on by g. The path alternates first, second, first, second.
- 179–207. Scaled cup triviality in algebraic units quantifies over topologies making Γ→G_p an open embedding. First components acquire the cocycle of the parameter under action. The extended mod pairing itself is equivariant.
- 208–236. Start from a subgroup cochain κ zero near 1 giving the twisted cup as its coboundary. Crystalline cocycles are eventually divisible by p^m and the chart subgroup is open.
- 237–262. Read the cup in discrete units. Near-one divisibility, including a coboundary term, gives local constancy. The cocycle equations give the 2-cocycle law. κ(gh)=κ(g) for h close to one gives continuity after mapping.
- 263–276. Restriction to Γ′ vanishes, so corestriction kills the global class by the index. It is also killed by p^m, coprime to that index.
- 277–298. The cyclotomic action is trivial mod p^m near 1 by divisibility of coboundaries. Hence each twisted tensor changes by a small term there.
- 299–330. Choose equal scaled parameter lifts x,w and x′,w′. With B the scaled pairing, solve (φ−1)y=B(w,φx′−w′)+B(x,w′−x′). Correct the cochain by gy−y and commute g with φ.
- 331–344. Bilinearity and cancellation of equal parameter terms write (φ−1)f(g) as second start minus first start minus first end plus second end. All four terms are small.
- 345–384. Separately assume safety for every pair of cocycle differences. Expand p^(e₁+e₂+e₃) cup as B(gx−x,g(hx′−x′))+g f(h)−f(gh)+f(g). The correction has zero coboundary.
- 385–404. Replacing f by 1⊗κ modulo small terms changes the identity by a small coboundary. The extra pairing is small by the separate hypothesis. A small constant vanishes. Scale by the remaining factor r.
- 405–448. For e≥e₁+e₂+e₃ solve the Frobenius equation by the imported Tate twist result. The four moves give φ-fixedness modulo small terms, permitting constant representatives κ. The subgroup equation uses rκ.
- 449–475. Near one, p^m kills cocycle terms and the remaining differences are small, forcing κ to vanish. Invoke global descent. CupCheck tests the two algebraic identities. Zero scalar lift components and unit cocycle values leave the extra term one despite zero path terms, only a scalar counterexample.
- 476–505. The ideal argument will divide Galois differences by zτ and at level one also E. Its arithmetic lemma targets c+n+v_p(n!)≤κ under explicit descent and ramification bounds.
- 506–532. Use Legendre for ω′, v_p(n!)≤n and pa≤2e(ω+κ). When 8e≤p^(J+1), a/p^J≤2eω/p^(J+1)+κ/4. Doubling the remainder estimate gives the stated κ threshold.
- 533–551. For action χ^c with natural c the jump bound is ≤c. The frame puts τ^c times standard level-zero vectors into the lattice.
- 552–589. Trivial action puts pure constants in N by fixed values. Height zero gives integrality letterwise and retraction gives the reverse containment in their S-span.
- 590–607. In the colon by s, use the ideal power bound to deduce s(uE+vq)^(n+κ)∈I from sE^n and q^(κ+1) in I.
- 608–638. Project 1⊗c to constantAt i. The ideal J_l(i) is (r) plus the colon of projected standard lifts by the projected integral lattice. One t works for every c in the lift of (s−rt)constantAt, with individual lifts. KillsCokernel uses r=l=0 and s=p^κE^t.
- 639–667. Modulus powers belong automatically, and Frobenius transports constants. A local jump bound n raises level zero to one after multiplying by E^n.
- 668–688. If p^c belongs modulo p^(c+1), apply Nakayama to the principal ideal (p^c), with p in the Jacobson radical. This removes the modulus from the entire ideal.
- 689–732. Trivial projected constants have every standard level. Frobenius bijects level-zero and shifted lift conditions with forward letter shift, replacing z^a by z^(pa) in one step.
- 733–765. For f∈S in the ideal, split f=rt+s. Trivial standard vectors are integral, hence s times them lifts. Retract to S compatibly with projection, replacing t by coord₀t.
- 766–798. At level one, row-zero values of localized S points are integral in valueField 0 and g fixes S modulo E. The difference gains one there, enough for division by E.
- 799–838. If d acts injectively, divides differences on S and divides differences of standard lifts inside the required order lattice, ds=α(gf−f) transfers ideal membership from f∈S to s. The correction uses (gt−t)/d.
- 839–860. Take d=zτ at any level using divided-difference closure. Subtract an arbitrary multiple βf inside the ideal.
- 861–893. At level one take d=zτE. Division by zτ preserves the new row-zero gain and E spends it.
- 894–932. At level one reduce z degree n to pa by derivation using tz=[ε]z, paying v_p(j) for each removed degree j. Telescope factorial valuations, then undo Frobenius at the preceding letter.
- 933–970. To trade E^(n+1) use a depth step at zero with exponent n+1. The changes of E and z contribute ω^(n+1) and a correction 1+τEv b₂.
- 971–990. Choose multiplier zυ and absorb correction terms into βf. One E becomes z at cost d+v_p(n+1). Iteration costs dn+v_p(n!) for n factors.
- 991–1023. Level zero lacks division by E. Substitute E≡p modulo z, so lowering z^n costs one more p than at level one for n>0.
- 1024–1041. Iterate down to m≤n by preserving the budget c+n+v_p(n!)≤κ+m+v_p(m!).
- 1042–1063. With jumps ≤ω at σj, raise by E^ω then trade to z. Returning to j gives floor((n+ω)/p) and costs dω+v_p(ω!). The discarded remainder contains no multiple of p.
- 1064–1090. Frame lifts of projected τ^h(1⊗(0,c)) and the modulus put powers of τ and p in the common ideal. The imported radical criterion supplies a common z power.
- 1091–1123. Minimize that power a mod p^(κ+1). Since z^e∈(E,p), level one admits degree a+e(ω+κ). Descend and use minimality to get (p−1)a≤e(ω+κ).
- 1124–1139. If eω≤p−2 take κ=0. The bound forces a=0 and Nakayama gives exact lifts.
- 1140–1169. For unramified p≥5 and jumps ≤(p−3)(s+t), take κ=s+t. The z degree b obeys (p−1)b≤(p−2)κ, hence b+v_p(b!)≤κ by Legendre.
- 1170–1185. Lower max(b,m) to m to get p^(κ−m)z^m. The m=0 case removes the modulus. Expand p^s(z+p)^t to obtain the requested killer.
- 1186–1213. Induct back J letters assuming bounds ω′ at forward shifts 1 through J. The p cost is ≤J(dω′+v_p(ω′!)), residual degree ≤a/p^J+ω′/(p−1).
- 1214–1248. With global bound ω, 8e≤p^(J+1) and κ≥2Jdω′+(2J+4)ω′/(p−1)+8eω/p^(J+1), the arithmetic lemma funds complete removal of z. Nakayama gives p^κ exact killing. SidePoints and TameCharts import these tools.


## New/Congruences/Lifting/TameCharts.lean | 1–638

- 1–49. CupProductBound supplies the lift ideal and a starting z power. Tame inertia supplies a polynomial test for the cost of lowering its exponent. Letters index eigenspaces for the coefficient root ζ.
- 50–84. A tame chart adds normal Γ′, p∤e, a Γ′-fixed e-th root of p and inertia s with powers fixing Λ and scaling z by powers of ξ. Primitivity is required on the residue of ξ.
- 85–116. Normality preserves equivariance of conjugated forms. Conjugating the Bmax-valued lift preserves crystallinity. Seek the q-weighted relation for conjugates when q kills linearFrob β at (s,0).
- 117–143. Base change conjugated lifts to Bmax-linear ℓ(g). Tensor action converts ℓ(g′) to g acting on ℓ(g′g), and equivariance makes ℓ constant on right Γ′ cosets.
- 144–174. Test on spanning vectors fixed near one. Their ℓ values are fixed near one, so inertia fixes the values by the imported Weil pair lemma. Apply ℓ(1) to q(β), transfer via basis values to the fractional span.
- 175–219. For x in the Kisin module subtract that zero relation from μ(q(s)x). The differences under s^k gain z after clearing E^(2n) by the common crystalline denominator. The crystalline test then gives q(s)x∈zM.
- 220–260. On the extension β−1 has image in the base change of Y by exactness and trivial quotient. Inclusion intertwines powers and q kills there. Thus Q=q(X)(X−1) kills on the extension.
- 261–284. The first ν≤e powers of the residue of ξ are distinct. A monic Q reduces to a nonzero polynomial, hence at most deg Q bad indices with zero evaluation modulo p.
- 285–331. Lift (p^t z^(k+1)−ru)c with u=w+zv over the chart. Applying Q(s) kills the constant correction since Q(1)=0. The sum factors as z times Q(ξ^(k+1))p^t z^k with a new multiple of r subtracted.
- 332–366. Lift projected constants, divide the transformed lift in M by z, project to the letter and cancel z in W(C♭). Inertia fixes constants and respects the letter, yielding the ideal step.
- 367–403. Assume jumps ≤n at all letters, n+κ+2<p, e≤p^m and m(deg q+1)≤κ for monic annihilator q. Modulo p^(κ+1), the common exponent ν has (p−1)ν≤e(n+κ), hence ν<e. Count bad indices including zero.
- 404–440. Induct down with t plus m times remaining bad count ≤κ. Good evaluations are units. A bad degree j costs 1+v_p(j)≤m by the general descent. At zero Nakayama removes the modulus.
- 441–478. Assume p∤f and e divides N=p^f−1. Intersect fixer V of N-th roots with stabilizer of ϖ, ϖ^e=p. This open U is normal since every conjugate differs by an N-th root.
- 479–510. Every g^f lies in V by Frobenius on roots and V elements raised to N fix ϖ. The finite quotient has exponent dividing fN, so order dividing a power thereof and prime to p. Root fixation equals fixation of Λ.
- 511–537. Choose chart untilting to the desired integral root. Imported inertia transitivity for uniformizer roots extends to towers and Teichmüller lifts. Inertia fixes Λ.
- 538–569. Multiply the tilt by an e-th root a to get inertia scaling by [a], then iterate since [a] is fixed. Norm ensures the chosen algebraic root lies in OC.
- 570–593. For surjective Γ→G_p choose primitive a, ϖ, U and matching chart. U fixes exactly the required chart data Λ and θ(z).
- 594–613. Lift inertia moving the tower by ε^l. Since θ([ε])=1 the lifts lie over U. Pull U back to Γ with unchanged index and the near-one condition.
- 614–638. Lift the scaling inertia for [a], verify power and normality conditions. The existence conclusion specifies e, leaving f implicit in the chosen chart. CupOrthogonalityBounds uses this construction.

## New/Congruences/Lifting/SidePoints.lean | 1–845

- 1–45. CupProductBound supplies two lattice extensions and the mod p^m pairing. A point carries orders and depth separately, and safety concerns first components modulo the Witt maximal-ideal condition.
- 46–75. Jumps fit [−η,η] or ε[b,b+W]. Raised orders add t to −u at row zero. NoMultipleNear excludes nonzero multiples of p in radius n about 0, b and −b.
- 76–95. Floor division after translating the left endpoint injects multiples of positive q into [0,⌊2n/q⌋].
- 96–127. For prime p, n≤pm, |c|+n≤H, bound v_p(k) by the count of dividing p powers through log_p H, allowing v_p(0)=0. Sum by powers and use the geometric bound 4m plus one per power.
- 128–146. Union of windows at 0 and c costs at most 8m+2⌊log_p H⌋+(4n+2)d for v_p+d, allowing overlap.
- 147–200. Tate lattice has jump −1. Given depth −u and initial order −t−u at row zero, improvement gives −h₀−u or better when h₀≥0 and [−t,−h₀) has no jumps. Positive orders on lower jumps improve fully.
- 201–236. Include Y equivariantly. Deep elements in the localized Kisin module project to constants and have differences of specified orders. kerWithOrders asks for the orders themselves and projection zero.
- 237–260. An additive operator of cost e acts like p^e modulo that ordered kernel on every deep input. pointsOver specifies localization, projection p^e c, orders and invariance modulo depth.
- 261–310. Standard depth adds t at zero and η below l to −u, plain adds h₀ at l. Standard orders here allow an η pole at zero. Stops use max(stdOrders l,−u−η below l or −u elsewhere) also as depth. Rule threshold is 1 below l, t−s at l, −s above. LiesOver only fixes letter and projection.
- 311–347. First projection splits kernel inclusion. Balancing ζ and subtracting distinct Teichmüller eigenvalues, whose difference is a unit, forces cross-letter orthogonality.
- 348–369. Expand sums and discard cross terms. Letterwise safety suffices since the scaled diagonal values add inside the target.
- 370–403. Extend μ to Bmax, apply it to a period witnessing crystallinity of the cocycle. Differences lie in W. The BdR fixed-value result permits subtracting a local constant, yielding a primitive in W.
- 404–426. Choose primitives on a ℤp basis of C. Span induction gives a linear family with the same range and coboundary.
- 427–452. Sum μ on Y with the new functional on C. Its coboundary accounts for the extension action, yielding an invariant extension with lattice values still in W.
- 453–488. Cost operators preserve submodules containing the input and ordered kernel. In particular they preserve depth, so composition adds costs by splitting the error into two kernel terms.
- 489–517. Reflect localized Ainf membership through inclusion by first projection on lattice data and extension of forms on values. Recover the letter by commuting projections.
- 518–543. Extend a form after projecting to the letter a steps back with W=Fil^(−u). The inverse Frobenius vector is in exactly that letter, so the order test reflects through inclusion.
- 544–568. Retraction commutes with inclusion and first projection cancels it. Tensor exactness now represents every ordered kernel element by a Y vector with the same orders and localization if given.
- 569–592. A cokernel killer p^κ E^s gives a lift. Divide by E^s for a point at exponent κ with orders and depth reduced by s at zero.
- 593–639. Retract υ(gx−x)/(zτ). Division and retraction preserve the depth bounds as orders, and the projected difference vanishes over constants.
- 640–679. At row a compose p^cost times identity additively with a sum of these corrections. Imported depth step raises fixedness modulo Fil^n by one at cost v_p(n)+differentBound+3a. Retraction preserves the improved constant approximation.
- 680–726. For finite steps remove one with maximal n and lower targets n+1 at its row. Any further required step there contradicts maximality. Compose to restore targets, preserving the other depths. Steps count once across jumps.
- 727–761. Scale by unused budget before applying the operator. Original orders imply their own depth and thus survive. Apply improvedOrders using new depth, and compute projection from the cost congruence.
- 762–779. Divided differences land in the ordered kernel at the depth. Equal-projection points differ in that kernel at the minimum of their orders.
- 780–806. Frobenius^l shifts the point forward l letters, filling earlier rows with order zero and depth one because φ^l(zτ) vanishes there.
- 807–845. Dual constant one acts as letter projector. On pure tensors the extension form p^m λ+oψ reduces through toZp to the pairing scaled on the first input by the projected dual vector. Used in SafeMoves, while LongGap uses the point machinery.

## New/Congruences/Lifting/LongGap.lean | 1–477

- 1–58. LongGap uses SidePoints on unramified charts E=z+p, e=1. Seek high order at very negative jumps using a monic multiplier and a Taylor coefficient.
- 59–95. Shift standard level l orders at E only. Constants modulo E^A are localized standard vectors whose Galois differences gain A there. Shifts weaken monotonically and multiplication by E^m adds m.
- 96–117. Γ′ fixes Witt constants, so their scalars preserve this submodule. Equivariant lattice maps preserve it given jump containment of target in source.
- 118–141. With l>0, if ξ+Ey has shift o with y standard and ξ constant modulo E^A, then ξ has shift min(1,o). Improved orders give shift A where o>0 and zero elsewhere.
- 142–176. For o≤A peel off the resulting constant term, divide by E and lower o by one. Induction gives shift A for coefficient N wherever o>N.
- 177–205. Project a value-field point in the l-th Frobenius module with all form differences in Fil^A. Only row zero needs extra testing, by composing the form with the projection.
- 206–225. Since e=1, division by E has a Witt remainder. Iterated quotients give one digit sequence for all finite truncations.
- 226–257. Assume l>0, p^l≥3 and A≤p^lδ. The frame theorem writes p^(4δ)x in the S-span of almost fixed vectors. Project to the chosen letter to get constants modulo E^A.
- 258–277. Expand each S coefficient and interchange finite sums. Witt combinations remain constants, and remainder vectors retain standard orders.
- 278–307. Multiplying by E^s∏_{a<l}(φ^a E)^g removes the initial pole s then adds g below l. Since φ^a E=(E−p)^(p^a)+p the multiplier is monic in E of degree N=s+g∑_{a<l}p^a.
- 308–349. Compare the projected coefficients with p^e times the polynomial coefficients times c. Their differences expand zero, and 0 belongs to every jump set. For N<A monicity gives projection of coefficient N equal to p^e c up to shift A.
- 350–364. Transport a p^κ killer from the letter l steps back by Frobenius to lift all standard trivial vectors at level l after scaling.
- 365–401. Use the E^s killer at i to start. Jumps ≤g at letters a steps back for a<l ensure the multiplied vector is standard with extra shift min(A,g−u) at zero.
- 402–418. Take coefficient N of the expansion after scaling by p^(4δ). If u<−N and N<A then both A and g−u exceed N, hence shift A. The projection error has shift A everywhere.
- 419–448. The numerical hypotheses imply l>0. The projection error w also belongs to the localized Kisin module, allowing division by E^A.
- 449–477. Lift p^κ E^(−A)w to x. Then p^κ ξ−E^A x projects exactly to p^(κ+4δ)c, retains the jump-dependent gains and has uniform depth gain A at zero. Used in CutExponentBounds.

## New/Congruences/Lifting/SafeMoves.lean | 1–826

- 1–69. SafeMoves uses SidePoints to pass from order inequalities through safe paths to cup coboundaries. Literature references concern related exactness, extensions and torsion bounds.
- 70–102. Recall the dual projector and reduction identities. Shifted orders remain antitone in jumps. Nonunit Teichmüller z belongs to W(𝔪^♭).
- 103–132. On Tate lattice generators z makes the reduction small. To test safety take a dual point above p^κ at the letter l steps back, with antitone orders, and two ordered kernel vectors.
- 133–157. Recover the underlying vectors by strictness. Write D for shifted dual orders. Strict positivity of D(−u−u′−1)+o(u)+o′(u′) yields tensor orders ≥1−D(−v−1) at v≥u+u′. Pair again using antitonicity and Tate jump −1 for order one.
- 158–171. Multiplication by τ makes the Tate value integral. Reduction yields p^κ times the original pairing, so zτ on either input gives safety.
- 172–193. For a first move w apply this to w and (gy−y)/(zτ), using the depth of y for its divided difference.
- 194–220. For a second move y the pair is (gx−x,gy). Stability of the ordered kernel supplies the transformed y while depth controls the divided first difference.
- 221–246. Points have the requested letter. The least positive distance to a cut is one if the predecessor is cut, otherwise its distance plus one by minimality.
- 247–267. Points and their Frobenius translates satisfy LiesOver. Summing projections recovers p^e(1⊗c) since the letter projectors sum to one.
- 268–306. Weaken orders and depth independently. For depth ≥−u apply the jump gap lemma to lower a pole t to h₀≥0 without reducing depth if [−t,−h₀) has no jumps.
- 307–341. Stop orders imply their own depth. Shifted dual pole orders at −u−u′−1 plus ruleBound equal one. Pole orders are antitone in the jump.
- 342–383. A p^κ E^t dual killer at the preceding letter l steps back yields a dual point. Thus move order plus resting depth ≥ruleBound suffices in each direction, swapping the jump arguments for the second.
- 384–405. Check the arrival at a stop against the previous cut rule and departure against the current rule by row cases. Positive previous and current distances supply the respective depth margins.
- 406–432. At a cut assume both dual killers and standard pairs, plus one stop where the other move is safe. Translate previous points by φ^l with orders filled by zero and depth by one.
- 433–453. If first side leads use middle pair (q,x′) and zero final move. If second leads use (φ^l x₀,q′) and zero initial move. Differences use minimum orders.
- 454–478. A translated second cocycle lies in the kernel at shifted depth. The sum of both shifted depths meets the rule, proving cocycle safety for every translation distance.
- 479–514. Constant paths work. Galois transforms and differences preserve letters, so orthogonality makes both types of safe moves additive across letters.
- 515–541. Given projected vectors and Frobenius identities for sums, sum the cocycle safety conditions separately. Safe paths alone are insufficient input here.
- 542–560. Sum each of four moves and substitute Frobenius endpoints. Apply the CupProductBound path theorem using total projections and N≥e+e′+κ.
- 561–595. Walk assumptions demand a strictly earlier cut for each letter, dual killer at every cut, standard point pairs and a stop permitting the other move. The conclusion scales the second cocycle by p^N.
- 596–618. Use distance d zero on cuts and l elsewhere. Reindex by inverse letter Frobenius and l(i)=1+d(previous) to identify translated sums. All terms lie over their constants.
- 619–640. At cuts choose the path through the stop, elsewhere a constant path. Use translated cocycle safety from the most recent cut and apply the summed theorem.
- 641–670. With every letter cut choose distance one and uniform t. Testing rows below one amounts to testing the current letter.
- 671–700. When jumps ≤η below l, depth ≥0 there improves a standard point to a stop. On a moving side with jumps ≥−η the plain resting depth, including η₀ at row l, covers the minimum orders under the current rule.
- 701–746. In each orientation compare the current point to the translated one with previous pole η₀. The move lies in the ordered kernel and is safe under the current dual killer and plain resting depth.
- 747–790. Plain depth dominates standard depth. Use the current point of the side with jumps ≤η as the actual stop in both orientations.
- 791–826. Forget the sign for a three-way jump classification. Negative far windows imply jumps ≤η, positive imply jumps ≥−η, and far endpoint ≤η gives both. Used by DeepPoints and CutExponentBounds.

## New/Congruences/Lifting/DeepPoints.lean | 1–411

- 1–58. DeepPoints uses SafeMoves at all letters. Distinguish the excluded jump interval [−a,0) from the arithmetic exclusion of nonzero p multiples near three centers.
- 59–88. In the arithmetic gap every row-zero step in the union costs d=differentBound, including y=0 by the valuation convention. Counting the central interval twice gives ≤(8n+4)d.
- 89–122. Apply the finite operator on pairs (0,y). A covering set of total cost ≤stepCost gives depth o′ and improved orders at exponent κ+stepCost. Specialize to the three centers.
- 123–152. A p^κ E^a killer starts a point. Cover [−u−a,a+η−u) at each jump to reach plainDepth a η 1 0. Absence of jumps in [−a,0) removes the pole entirely.
- 153–178. With common killers for both sides and dual, opposite windows and both jump gaps, seek H≥3κ+2 stepCost using uniform row-zero step budgets.
- 179–211. Choose pole-free points, weaken current orders by η and keep previous ones pole-free. The sign determines which side supplies the stop. Sum two scaled point exponents and the dual cost.
- 212–230. Unramified charts have d=0, making steps in the arithmetic gap free. Weaken improved orders as needed.
- 231–257. For t≥a, radius n≥a+t+η+W covers the steps from pole a to depth a+t−u at zero by classifying low and far jumps. Retain pole at most t.
- 258–281. With all jumps in [−η,0] the global zero upper bound gives exact lifts. Deepen without pole or p cost using n≥a+t+η.
- 282–311. Frobenius of the preceding pole-free point gives depth one at zero and enough at one. Deepen at zero for free. Since η≤t the resulting stop can absorb the moving side’s earlier pole t.
- 312–349. With unramified chart and second jumps in [−η,0], only first and dual killers are needed. Choose t=a+η, radius 6(t+W), point exponents κ and zero, giving H≥2κ.
- 350–368. If first side has negative far window let it rest against a move from a pole-free point. Otherwise use the special second stop with extra depth t at row one.
- 369–393. Combined criterion assumes all three killers, opposite windows, arithmetic gaps at radius n=6(a+η+W), and either jump exclusion on both sides or the unramified nonpositive second case.
- 394–411. Classify windows to cover every required step in the first branch. H≥3(κ+(8n+4)d) suffices for both branches. FewLowJumps imports these estimates.

## New/Congruences/Lifting/FewLowJumps.lean | 1–1030

- 1–60. FewLowJumps uses DeepPoints on unramified charts to trade uniform scaling for a submodule of bounded colength. Relative length compares the first module to its intersection with the second.
- 61–106. Project localized points of shift t and depth c to deepConstants. Positive far sign uses depth shift 2a+η. Negative uses constant b+W+a+η at zero and W+1−u at one with 2a extra on low lines.
- 107–136. Modulo p, E^(p^a)≡φ^a E. A free operator raises all row-zero depths from c+1 to c+N when the open intervals (c₀(v),c₀(v)+N) avoid multiples of p for every v.
- 137–169. For px−w deeper at (a,u) and w ordered one higher at zero, apply that operator A with N=p^a. Since zero is also excluded in the intervals, improvement permits division Aw=E^(p^a)w′ with orders c on w′.
- 170–206. Write E^(p^a)=φ^a E+pr. For m=rw′−(Ax−x) in the ordered kernel, p(x−m)=A(px−w)+φ^a E w′ has the raised depth. Cancel p on differences using localization and nondivisibility by all shifted primes.
- 207–240. A singleton step raises one depth. For a primitive relation assume c(a,u)<c(a,v) on lower jumps and the free intervals. Take f times the jump multiplicity plus one points x_j with px_j splitting into deeper point and ordered kernel.
- 241–265. Strictness recovers Y vectors for kernel terms. Imported primitive dependence splits a combination with one coefficient one into a row-zero raised vector and one raised at (a,u). Absorb the latter into the deeper sum and use division by p.
- 266–295. For c≥−v compare projected pole-free points via preimages, enlarging the deeper module by the kernel at c, itself pole-free. Invoke the length criterion by relations.
- 296–309. Step operator gives annihilation by p^cost, while primitive dependence bounds p-torsion generators. Result is cost times f times multiplicity.
- 310–347. Raising one line deletes one pair from the finite step set. Induct with target antitone on the row and no increases elsewhere. Empty steps give containment and zero loss.
- 348–372. Least unfinished jump has strictly smaller current depth than each lower jump by antitonicity of target. Free intervals persist since row zero is unchanged or interval length one. Add the removed step by relative length transitivity.
- 373–408. Group steps by line, allowing surcharge only on [−η,η]. With f-weighted multiplicity bounds r on all jumps and n on low ones, loss ≤costAll·r+costLow·n at the letter a steps back.
- 409–432. For p≥5 and global upper bound (p−3)(κ+s), get a p^κ E^s killer and deepen at zero for free when all steps are in the arithmetic gap.
- 433–455. Assume b+W+η≤(p−3)a and exclusion at radius 6(a+η+W). Take p^s E^(a−s) using truncated subtraction. Window classification reaches shift 2a+η even for s>a.
- 456–484. Weaker shift t gives membership of projected p^s constants in deepConstants. Strict far separation is carried here unused.
- 485–509. For shift t<0 below depth shift s, assume p^a constants at t+1. Bound extension multiplicity at t by that of Y since the trivial quotient adds only jump zero.
- 510–531. Dependence raises the (0,t) order in one primitive combination. Depth then improves all orders to shift t+1. The resulting loss is ≤af times multiplicity at t.
- 532–567. With b>6(a+η+W), no jumps in [−a,−η). All constants reach shift −η and p^a constants reach every nonpositive shift at depth shift 2a+η.
- 568–597. Induct from −η to zero for pole removal loss ≤an(i). Separately row-zero costs from 0 through N sum to v_p(N!), ≤m for N≤(p−1)m.
- 598–624. For negative far window let t be the least p multiple ≥β+W+a+η. From 2a+η−u to t low lines cost ≤a+1 by factorial bound. Far lines cost zero since a multiple below t lies at most at t−p, hence in the excluded window if reached.
- 625–646. Row one starts at −u and takes W+1 steps plus 2a on low lines. Gap ensures cost ≤3 each, using the previous letter’s windows.
- 647–695. First reach constant row-zero depth qp by the preceding multiple argument, costing ≤(a+1)n(i). Decreases cost nothing under relative length.
- 696–728. At preceding letter m, separation keeps row-one target antitone despite the low surcharge. No p multiple lies strictly between qp and qp+p, and row zero can weaken. Add 3(W+1)r(m)+6an(m).
- 729–758. Include pole removal for either sign. Loss ≤(2a+1)n(i)+3(W+1)r(m)+6an(m), using only the pole bound for positive sign.
- 759–787. Dual jumps are zero or −v−w−1. Opposite far signs cancel up to width W. Low and mixed cases keep jumps near 0 or ±β and bounded above by (p−3)a.
- 788–823. Row-one safety splits by resting jump low, only moving jump low, or both far. Extra 2a absorbs both losses in the first case, dual improvement offsets a in the second, and |u+v|≤W with full moving order handles the third.
- 824–865. Assume η≥1. Construct the previous dual point at exponent zero from E^a killing, reaching shift a by free near steps. Moving points retain improved orders from pole a to depth shift 2a+η.
- 866–889. Improved dual orders are antitone. For first-side move against negative-window depth use constant depth at zero, the special inequality at one and standard orders summing to one above.
- 890–924. Pull back the constant submodules and intersect over letters. Relative lengths add as an upper bound, and predecessor permutes letters. Obtain ≤11∑ᵢ(n(i)(a+1)+r(i)(W+1)).
- 925–966. Fix this ℤp-submodule V before quantifying over opposite sides T, pairings P or parameters c. For d∈V seek continuous coboundary with exponent zero.
- 967–998. Membership gives pole-free points on S. Choose improved points on T and dual killers E^a. Separation reduces T poles to η while retaining plain depth.
- 999–1030. S points are standard for either sign. For positive sign T rests using previous pole-free S. For negative sign S rests by special safety. Walk at all letters gives the unscaled result used by CupOrthogonalityBounds.

## New/Congruences/Lifting/CutExponentBounds.lean | 1–1052

- 1–65. CutExponentBounds combines LongGap and SafeMoves for opposite jump windows with V+4η≤W. Goal is a rank-independent exponent in sparse and unrestricted two-size patterns.
- 66–111. A nearest cut has least positive backward distance l. Plain intervals share sign except windows ending ≤η. Long gaps assume unramified p≥5, preceding shift zero, pivot t with t+J+1=l and β there above s₀+ω∑_{a≤J}p^a. Other signs differ or windows are small, with pre-pivot ends ≤ω.
- 112–142. Under no three thick letters at two successive spacings in [1,J], a thick letter with thick successor within J has J thin predecessors. Killing cuts use zero shift with bounded successors or unramified s<β and κ+s≥s₀.
- 143–171. CutSizes requires X≥n+log_p(2b)+(J+1+d)W+dG, κ>12((J+1)X+δ), e·2b≤p^(J+1)δ, 8e≤p^(J+1), β+s+W≤2b, G≤(p−1)n and for p≥5 also β+W≤(p−3)s₀. A nonzero cut shift forces d=0.
- 172–191. Improve pole s using standard depth through row l inclusive. Long-gap resting depth r at pivot, one elsewhere below l, −u above and at l. Step sets use radii W plus s at zero around 0 and the opposite signed window start.
- 192–231. Assume W≥4, s+W≤pn and s or d zero. Shift expansion occurs only where overhead d+3a vanishes. Two-window valuation estimate with height 2b bounds each row by 30X. Over 2J+2 rows, κ+4δ plus all steps ≤25κ.
- 232–260. Jumps in windows are ≤β+W when V+η≤W. For zero shift and thin successors use global bound 2b and next J bound G.
- 261–279. In the weighted killer bound replace dG and G/(p−1) by X and e·2b/p^(J+1) by δ. The sum ≤(4J+4)X+8δ fits κ.
- 280–316. The other cut uses the unramified killer with global bound (p−3)(κ+s). Record a step-cost lemma allowing output orders below the improved ones.
- 317–343. For η≥1 and l≤2J+1, start from the cut killer, cover the steps around −u through row l and obtain improved cut orders at exponent 25κ.
- 344–368. Since s=0 or s<β, no jump lies in [−s,−η). Reduce pole to η, retaining plain depth with extra η at l.
- 369–391. For a long gap choose the side negative at the pivot, with jumps ≥−η elsewhere below l. The killing-cut input at line 385 is at the preceding letter, even though the prose leaves its location implicit.
- 392–417. Take p^κ killer at the preceding cut and E^s₀ at pivot. Pivot jumps ≤η and earlier ones ≤ω. LongGap applies with length J+1 and N<β(pivot)≤2b=A, giving exponent κ+4δ.
- 418–436. Translate by φ^t. Only steps (a,0) for t<a<l remain. Negative far jumps at the pivot have u<−N, giving enough order there. Elsewhere below l the up bound suffices. Stop exponent is 25κ.
- 437–451. Minimum of current and shifted previous cut orders plus longGapDepth meets the preceding rule of shift zero when moving jumps ≤η away from pivot below l and <η+r at pivot.
- 452–488. Opposite signs or small windows give those away-from-pivot bounds and the required resting side inequalities. Shifted size bound gives strict pivot inequality for r=2b.
- 489–533. Split by pivot sign for the leading side. Apply the rule using the preceding dual killer and difference of points in the other ordered kernel. Second moves use the transformed move under the definition of safety.
- 534–568. For plain intervals the common sign determines down and up sides. Use current dual killer and plain depth η extra at l to accommodate the previous pole.
- 569–591. Dual jumps are zero or −u−u′−1. Opposite signs prevent both jumps falling below −η. Case split gives common upper bound β+W for all three sides.
- 592–629. Given killing cuts within 2J+1 steps and the sign-or-long-gap alternatives, use Nat.find for the nearest distance at each letter and obtain dual killers there.
- 630–659. Choose both point families with improved orders and plain bounds. Use the selected stop lemma, rewriting preceding shift to zero for long gaps. Walk needs 25κ+25κ+κ=51κ.
- 660–694. For zero shifts and β≤max(b,W), replace b by b+W, take n=G=2W, κ=12((J+1)X+δ)+1 and s₀=⌊(b+2W)/(p−3)⌋+1. Use X≥4(J+1+d)W+log_p(2(b+W)). Unramified p≥3 ensures 8e≤p².
- 695–724. Suppose only current and pivot can be thick, with thin ends ≤η. Failure of the current sign test forces a distinct thick pivot and excludes constant sign, leaving unramified p≥7 and b≥10p^Jη.
- 725–750. Other interior letters are thin. Bound the geometric sum by 2p^J and denominator p−3 by four from below. Then s₀+η∑_{a≤J}p^a<b for W=5η.
- 751–769. Try the letter J+1 back. If it has a thick successor within J, use that successor or the letter J+1 before the successor for a cut within 2J+1.
- 770–791. A thick interior letter must follow the nearest cut by more than J and cannot follow by more than J+1 since that would produce a closer cut.
- 792–816. Sparse theorem assumes J≥1, G+V≤η, no three thick at consecutive short gaps, and the unramified separated case or constant sign with 8e≤p^(J+1). Require 2e(b+5η)≤p^(J+1)δ and X≥20(J+1+d)η+log_p(2(b+5η)).
- 817–849. Cut before J thin letters with zero shift and W=5η. Verify sizes and preceding alternatives. The exponent 10³(δ+(J+1)X) covers 51κ.
- 850–883. Unramified p≥7, J=1, b<Kp², 2G<Kp, W≤K. For β≤b and s≤⌊b/p⌋−7K truncated, use X=3K+log_p(2(b+W)), δ=4K, n=K and successor bound G+W.
- 884–894. Since ⌊b/p⌋<Kp and remainder <p, s₀=⌊b/p⌋+12K covers β+W after multiplying by p−3.
- 895–924. For current thick pivot with opposite thin predecessor and G+7K≤⌊b/p⌋, derive s₀+(G+W)(1+p)<b. With zero shift two back this gives a long gap of length two.
- 925–940. Frobenius advances the backward index. If thick letters and letters before thin ones are cuts, one of the two preceding letters is a cut.
- 941–984. For nearest cut s<β distance at most two, differing signs at distance two force a thin noncut predecessor followed by a thick pivot. Since G>0, failed cut implies G+7K≤⌊b/p⌋ despite truncation. Otherwise the current sign works.
- 985–1017. Arbitrary pattern requires 0<G≤b and the size assumptions above. Use shift ⌊b/p⌋−7K before thick letters and zero elsewhere. Then s+W≤pK.
- 1018–1052. A cut before thick has κ+s≥s₀, otherwise successor thin gives the zero shift criterion. All thick and pre-thin letters are cuts. Apply the two-step alternatives and cover 51κ by 10⁴(K+log_p(2(b+W))). CupOrthogonalityBounds imports both cases.

## New/Congruences/Lifting/CupOrthogonalityBounds.lean | 1–600

- 1–61. IntegralPowerSeries, CutExponentBounds, FewLowJumps and TameCharts feed the passage from sides to lattice orthogonality. Literature comparisons distinguish tame inertia bounds from unramified defect bounds.
- 62–84. IsTameType requires K on X^e−1 for e=lcm_{1≤i≤r}(p^i−1) and on some monic ℤp polynomial of degree ≤N mapped into O. Letter jumps insert zero into the union over embeddings sending ζ to θ([i]).
- 85–110. When the subgroup filter lies below F, InClass F ⊥ gives a universal side by restricting admissibility and taking all crystalline cocycles as trivial parameter lattice. Potential crystallinity gives finiteness.
- 111–139. Uniform embedding windows pass to letters. Opposite signs and η≤b imply −v−v′−1≤b+W+η. At equality b=η both entries may equal −b via the low window despite the informal exclusion at line 120. The inequality still holds by cases.
- 140–158. Distinct Teichmüller lifts differ by a unit preserved by θ. Hence embedding fibers are disjoint and their total cardinality ≤rank over ℤp.
- 159–183. Restriction of scalars gives length_O(O/p) times residue degree equal to ℤp rank of O. At each embedding the full jump multiset has cardinality rank_O L, bounding multiplicities over any finite subset.
- 184–208. Bound the lcm by a positive product ≤q^(r²), including empty range. Exchange sums to bound letter multiplicity by embedding count times the per-embedding bound.
- 209–225. With open embedding Γ→G_p, universal scaled cup coboundaries for all tested lattices, pairings and crystalline cocycles give p^e x in cupOrthogonal.
- 226–258. For unramified p≥5, b+W+η≤(p−3)a, separation b>6(a+η+W) and arithmetic gap, E^a kills whenever jumps ≤b+W+η.
- 259–278. Opposite windows bound dual jumps. Exclusion of [−a,0) on both sets or U′⊆[−η,0] passes through inserted zero. DeepPoints with κ=d=0 gives full orthogonality.
- 279–308. For η≥1 and ≤m low jumps per embedding, compare defect over ℤp after multiplying by positive finite residue degree. Convert the O/p length factor to rank.
- 309–338. Use FewLowJumps with bounds f·d(i)·m and f·d(i)·rank_O L, where d(i) counts embeddings. Its V lies in the restricted orthogonal part, so quotient length is bounded by V’s colength. Sum the disjoint fiber counts.
- 339–371. Combine zero criterion and bound 11f(m(a+1)+rank_O L·(W+1)) length_O(O/p). The latter needs actual jump multiplicities, beyond window membership.
- 372–392. For unramified p≥7, η≥1, V+4η≤M≤K, 0<G≤b<Kp² and 2G<Kp, universal sides give exponent 10⁴(K+log_p(2(b+M))) with any thick pattern.
- 393–424. For sparse thick patterns, G+V≤η, J≥1 and the separation or constant-sign alternative, pass the depth and cost bounds of CutExponentBounds through unchanged for exponent 10³(δ+(J+1)M).
- 425–446. Injectivity preserves near-one periods under subgroup restriction by the open image property, hence linearFrob. For bijective structure map seek trivial inertia on the chart subgroup from annihilation by X^e−1.
- 447–465. Transport linearFrob to an inertia homomorphism. Potential crystallinity gives open kernel and annihilation gives exponent dividing e. Tame inertia places the stabilizer of ϖ in the kernel.
- 466–488. For surjective open embedding, restricting to the subgroup makes inertia trivial, hence the lattice crystalline there. Preserve jumps and use empty polynomial relation.
- 489–521. If r<p choose f=r!, prime to p, so the required lcm divides p^f−1. Tameness bounds d≤1. If b+n<p the arithmetic gap follows. Without η≤b use weaker −v−v′≤b+W+2η.
- 522–551. Suppose K is tame at every inertia element, L uses K at inverses and embedding windows have opposite fixed signs. With κ=r²(N+1)² and b+6(W+η)+κ+2<p get r<p and a chart of e≤p^(r²).
- 552–569. Choose degree ≤N annihilators from K(s) and K(s⁻¹), descend both classes, take ζ=1. For the dual tensor use the imported polynomial theorem at inverse generator with the two roles reversed to get degree ≤N².
- 570–589. All three jump bounds fit b+6(W+η). The monic degree budget r²(degree+1)≤κ covers each and the arithmetic gap holds. With a=0 the forbidden jump interval is empty.
- 590–600. Apply tame killing three times and d≤1 in the DeepPoints estimate for exponent 3κ+150(η+W+1). LocalLoss/CrystallineCocycles imports these results.
