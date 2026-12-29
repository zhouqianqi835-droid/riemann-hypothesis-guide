## Lib/PadicHodge/Kisin/FrameTheorem.lean | 1–1062

- 1–47. Over a Kummer chart write M=kisinAinf and N=kisinModule. Imported period and radius results supply a comparison with Ainf⊗L for L crystalline over Γ′. The target is one direction of Frobenius stability.
- 48–96. Equivariance tests 1⊗L. M imposes τ denominators and Fil⁰ for all positive Frobenius iterates and forms. N adds valueField 0 at iterate zero. Letter sets play no direct role.
- 97–145. Extend a ℤₚ-linear map by prescribing its value at 1 in a nonzero BdR tensor product. For invariant invertible columns A cancel gA to test equivariance on rows. Agreement on a basis extends on fracSpan.
- 146–173. Powers of τ are regular, placing M in fracSpan. Ambient torsion freeness permits cancellation. latticeVec parametrizes the comparison lattice.
- 174–235. With a=jumpBound the imported frame has height 2a. QQ′=τ²ᵃ, UZ=E²ᵃQ, YZ=E²ᵃ and φQ=vᵃQB. Divide columns by τᵃ in the ambient Witt module since p does not divide τ.
- 236–290. A combination of φᵐnᵢ multiplied by φᵐ(τᵃ) has coordinates φᵐ(Q)t. Map invariant period columns through φᵐ to BdR. Fixed row coordinates lie in Fil⁰ and valueField 0.
- 291–330. Compare UZ to the lattice calculation and cancel the image of φᵐ((Eτ)ᵃ). Evaluations scaled by φᵐ(Eᵃ) pair the fixed row with φᵐ(Z)t. Single columns follow.
- 331–366. At positive iterate the scaling factor leaves Fil⁰ membership unchanged since φᵐE is prime to E. For all iterates use Frobenius stability of the bicommutant and divide in the value field.
- 367–405. Extend rows of φᵐ of the inverse period matrix as crystalline forms. Their coordinates are unit rows. Combine with φᵐY to detect φᵐ(E²ᵃ)tᵢ in any BPlus-submodule containing every crystalline evaluation.
- 406–443. Q′ expresses τᵃ times a lattice vector. Clear denominators of a relation after applying any S-linear Ainf→S to coefficients. The imported value-field lemma kills evaluations, detection at zero kills coefficients and torsion freeness clears scaling.
- 444–480. Divisible coefficients factor out. Frobenius acts semilinearly. If all positive iterates test in Fil¹ then θ kills each corresponding coefficient since θ(φᵐE)≠0 there. The imported τ criterion gives divisibility.
- 481–515. Strip τ powers inductively on M using E dividing each positive iterate of τ and the Fil⁰ tests. This upgrades the comparison lattice calculation to Ainf-spanning.
- 516–556. Include −x in a relation on φˡ columns and project coefficients with coord₀ fixing 1. This yields S-spanning on value-field points and N at l=0. Detection gives Ainf-independence.
- 557–599. For 3e≤pˡ and eA≤pˡδ the radius lemma gives p⁴ᵟ times any coefficient vector in a span with transformed coordinates natural modulo Eᴬ. Separate fixed terms from errors in Filᴬ, stable under Γ′.
- 600–623. For crystalline forms fixed Bmax coordinates lift to the bicommutant. Combine with Z and S coefficients to place Eᵃ times evaluations there.
- 624–650. Suppose d dividing Eᵐr in BPlus forces d dividing r in Ainf for every m,r. Given one n working for all crystalline evaluations on x∈M, detect coefficients and apply cancellation twice to remove 2a and n.
- 651–681. τᵃ carries M and the comparison lattice each into the other. The factors vᵃ cancel via φτ=Eτv to give Eᵃφ on N with coordinates Bφ(c).
- 682–730. Nine frame properties collect descent of relations, scaled spanning, base extension, values, detection, both inclusions, stability and a common independent family.
- 731–771. Assemble using one frame and span transitivity. No converse finite-height theorem follows here. Expose spanning and scaled crystalline evaluations.
- 772–820. Export divisibility, comparison and simultaneous generators. Since φ preserves S, φˡ columns span exactly the S-span of φˡN.
- 821–854. Restrict scalars for freeness. The mutual inclusions after τᵃ identify saturations.
- 855–888. Within that saturation M is detected by one E exponent bringing all crystalline values to BPlus. Forward take a, backward test τᴺx for τᴺ divisibility inside M and cancel.
- 889–933. For n working in the bicommutant on a combination of N vectors, rewrite its scaled value in BPlus after another Eᵃ. The extended coordinate fixes this sum and passes through the bicommutant factors, killing the evaluation of the coefficient difference.
- 934–985. The stronger bicommutant test detects N. First recover M. The difference after projection is zero by testing d=0, valid by injectivity and E≠0. Projected coefficients are in S.
- 986–1033. If d divides each Galois difference on the bicommutant and F=Eᵐ brings x there, write F=v(gF). Cross multiplication controls F²(gx−x), accounting for the doubled exponent.
- 1034–1062. For gΓ′g⁻¹⊆Γ′ conjugate forms remain equivariant. Associated τ controls denominators and commuting actions preserve all Fil⁰ tests on M. ExponentLattices uses this comparison and stability.

## Lib/General/LinearAlgebra/MatrixNormBounds.lean | 1–162

- 1–43. For a compact separating family of linear forms on a finite-dimensional space, assume continuity after embedding the scalars into a normed field. Seek simultaneous coordinate forms and unit bounds.
- 44–67. Separation gives dual spanning, so multilinearity rules out all determinants vanishing. Maximize the continuous image norm on the finite product and dualize the selected basis.
- 68–80. Replace one selected form and use Cramer's identity. Cancel the strictly positive maximum.
- 81–103. Ultrametric summation bounds each row by c times the sup norm without dimension loss. Both variants require c≥0 even for empty indices. Used in HodgeExpansion.
- 104–138. For complex Weyl Gram norms after σ, pull the normalized Gram row back by σ⁻¹. The algebraic dot product identity needs no continuity of σ.
- 139–162. Positive definite Cauchy–Schwarz bounds the functional. Evaluation attains the norm including the zero case with total division. Apply duality and scalar triangle inequality for finite sums.

## Lib/General/Algebra/IntegralPowerSeries.lean | 1–285

- 1–52. Formal series over the valuation ring map coefficientwise into ℂₚ series and respect scalar multiplication. Analytic convergence is separate.
- 53–94. In one variable use the unique singleton exponent to lift each coefficient of norm ≤1. Partial derivatives commute with ring maps. Units have norm one and linear forms have zero constant term.
- 95–132. Coefficientwise continuity of derivatives and admissible substitution allows polynomial density for discrete coefficients. With finite input variables prove the chain rule by constants, addition and Leibniz on multiplication by a variable.
- 133–166. A linear substitution M preserves the constant term. Induct on the jet polynomial. Differentiation in coordinate k contributes column k, hence the transposed substitution on that polynomial.
- 167–190. Define exponential by formal substitution. With zero constant term only degree zero survives at the origin.
- 191–222. Check the universal two-variable exponential identity coefficientwise via binomials and factorials. Compose with two admissible series and induct over a finite sum.
- 223–248. For n<pᴷ the digit sum lies between 0 and K(p−1). Legendre and positive p−1 yield real bounds n/(p−1)−K≤vₚ(n!)≤n/(p−1).
- 249–268. Negating the upper valuation bound gives ‖n!‖≥p^(−n/(p−1)). CupOrthogonalityBounds uses factorial estimates. Rescaling commutes with substitution by scaling the argument.
- 269–285. Simultaneous injective variable renaming preserves jets by transporting monomial exponents and extending additively.

## New/Congruences/Lifting/ExponentLattices.lean | 1–1184

- 1–66. Use pₐ=φᵃE and δ=zτ. Orders bound μ(φ⁻ᵃx) directly for every jump and typed form at the preceding letter. Depth bounds the error after subtracting a local constant.
- 67–100. Cost is vₚ(n)+d+3a with vₚ(0)=0. Negative exponents differ from absolute powers in the subtraction formula by a unit. Cancelling E shows δ divides ω−1 when gE=Eω.
- 101–131. Choose g translating z by the Teichmüller power pᵃ. Write gz−z=Ew by geometric sum. Expand F(z)=EG, cancel E before θ, and use the derivative different bound and fixed θG to get θ(ω−1) dividing p^(d+a)θδ.
- 132–164. Binomial expansion of (1+θτ)ᵖ gives pθrθz dividing (θr)ᵖ for δ|r. Comparing θδ with θφ⁻ᵃδ costs at most 2a via p² when a>0.
- 165–205. For n≠0 seek t acting trivially on S modulo pₐ with t pₐ=ω′pₐ. Divide φᵃ(ωⁿ−1) by δ and invoke lifting the exponent on |n|.
- 206–232. Cancel nonzero θφ⁻ᵃδ to bound the image of X, lift the quotient and twist it by φᵃ. Then υX≡p^cost modulo pₐ. Fixing coefficients and z modulo pₐ suffices.
- 233–269. Expose all four conditions together. Identify the primitive pᵃ-th root by rational denominator and cancel a nonzero factor in geometric sums.
- 270–313. At n=0 sum p^(d+3a) translates. Expand S modulo pₐ in degrees below pᵃe. Multiples of pᵃ give fixed terms and all other degrees sum to zero. There is no division by the number of translates.
- 314–349. withOrders intersects the localized Ainf span and letter part with filtration conditions. Standard bounds are zero before l and −u thereafter, further intersected with kisinLoc for stdOrdersPart.
- 350–389. Saturation cancels divisors of pₐ. Induct on localization using the value-field condition. Integer powers of pₐ act invertibly there.
- 390–431. Lattice maps preserve both localizations. Γ′ stabilizes the Ainf version by the frame and divisibility of translated denominators.
- 432–477. Unpack order membership. For any replacement only strictly increased bounds need proof, and comparisons concern actual jump sets.
- 478–506. Pull φ⁻ᵃx onto its earlier letter to extend the −u estimate from generators. Pullback along a lattice map preserves types, so orders pass when target jump sets are subsets.
- 507–545. For x already in the localized span, cancel a scalar avoiding every pₐ. An integer power of p_b changes only the b bound since the other prime factors are distinct.
- 546–587. Apply the inverse exponent for equivalence and induct on finite products to shift several bounds exactly, preserving localization.
- 588–623. Saturation lies in fracSpan. Commuting φ with g gives equivariant evaluations of differences and preservation of orders for gx−x.
- 624–644. Frame detection with d=δ and the doubled E exponent shows gx−x∈δM for x∈N. This uses the imported bicommutant congruence.
- 645–674. Extend the quotient to kisinLoc with values in kisinLocAinf by cancelling pₐ after subtracting the error Er·gy coming from gpₐ−pₐ.
- 675–721. Eʰφ stability extends after localization since φ shifts each denominator forward. The Ainf-span equals the saturation by applying the inverse-pₐ linear map on generators.
- 722–760. Transfer coefficient relations and τʰ comparison from the frame. Clear denominators of φ⁻ᵃx and expand a multiple over kisinLoc.
- 761–787. After returning by φᵃ, choose a coordinate nonzero on the multiplier. Descend this relation to S and divide after evaluation to place the value in valueField a.
- 788–824. Factor the coefficient projection through the surjection Ainf⊗ₛkisinLoc→kisinLocAinf. Preserved relations kill its kernel. coordRetract is S-linear.
- 825–854. Retraction applies coord₀ to each coefficient, fixes localized points and commutes with lattice maps by expansion.
- 855–888. Gap rule for arbitrary type u uses all jumps ≤u. Failure forces the form to have every lower type by downward induction. A lattice multiple then evaluates in every filtration step, hence vanishes by adic separatedness.
- 889–932. Division of differences by δ preserves orders by localization and avoidance of all pₐ. Define the ℤₚ intersection with Q and invariants modulo Q by testing every g−1.
- 933–972. Unramified cost ≤3a assumes p|n implies n=0. improvedOrders takes hi for positive lo and min(hi,0) otherwise. Imported BdR descent produces a local constant modulo a fixed step.
- 973–1013. Local constants are fixed. Subtracting them and using Galois stability gives the converse and equivalence for localized Ainf vectors in a letter. Constants may depend on a,u,μ.
- 1014–1045. The constant in Fil^min(lo,hi) vanishes when both orders are positive. This yields improvedOrders even without lo≤hi. Trivial action on S modulo pₐ fixes integral value-field elements modulo Fil¹.
- 1046–1076. Divide by the image of pₐ to power n and apply the integral result. Restoring the power, t acts on the graded term by the image of ωⁿ, also for negative n.
- 1077–1116. Define p^cost plus a finite sum of scaled differences divided by δ. For n≠0 choose a singleton and the negative of the approximate inverse υ. The input must belong to kisinLoc.
- 1117–1141. On the error y from a constant, the divided difference evaluates to Xy modulo Fil^(n+1) since δ is cancellable there. The residual factor υX−p^cost gives the extra step.
- 1142–1184. For nonzero n scale the old constant. For zero take coefficient δ to realize the unnormalized sum, invariant modulo Fil¹, and descend to a new constant. The operator works uniformly for all x and μ. HodgeExpansion develops projection back to localized points.

## New/Congruences/Lifting/HodgeExpansion.lean | 1–774

- 1–68. Study order tables by changing basis, shifting levels and pairing lattices. The eventual length estimate concerns a sum of two submodules.
- 69–108. Extend O-bilinear b over Witt tensors, define full equivariance and move the left letter projector to the output on generators. Saturation denominators multiply.
- 109–140. Shifts insert n before level l. To bound arbitrary evaluations in fracSpan reduce to products Dμ·νx where the coefficient functional shifts by κ and respects Galois action and ν has type κ.
- 141–184. Imported Hodge basis P diag(t^κ) gives D by columns and ν by extending inverse rows. Their product expansion holds on fracSpan. Invariance and integral P,P⁻¹ give the required equivariance and opposite filtration shifts.
- 185–229. Adjoin −v with coefficient 1 in a localized expansion and apply coord₀ to preserve congruences to value-field elements. Commutation with ζ keeps the letter, so retraction preserves all orders.
- 230–263. Positive φ iterates of localized vectors evaluate integrally because shifted denominators avoid E. Thus φˡ inserts zeros at a<l and reindexes a≥l by a−l, advancing the letter.
- 264–305. For standard orders and a≥l, expand coordinate evaluations. Terms have orders at least κ and −κ by the gap rule. Thus all coordinates of rpₐx in the lattice lie in the kernel modulo Fil¹, giving divisibility by pₐ.
- 306–343. In saturation induction absorb a<l denominators into φˡτ and cancel the rest by the coordinate test. Undo φˡ to recover the τ denominator condition.
- 344–374. Shift further by n+1. At level l the orders are now zero and invariant coefficients integral, proving positive-iterate integrality. Conversely cancel τ in lattice estimates to get −u, then shift.
- 375–415. Standard orders identify φˡM in a letter. Intersecting with kisinLoc adds the value-field condition and identifies the S-span of φˡN. Finite products of p_b powers adjust these bounds exactly.
- 416–460. Project using sums of ζ iterates, preserving the relevant value-field condition by composition. If all jump-set entries are ≤n then Eⁿ raises level zero enough to send M into φM.
- 461–505. Expand the second input of a paired evaluation. Equivariance makes the coefficient a form on the first, of type u−κ when the output has type u. The second input needs fracSpan.
- 506–532. Pure tensors give lattice stability. Saturate by τ and test products on positive Frobenius iterates for kisinAinf stability.
- 533–570. For localized orders at the same letter, apply the gap rule twice through multiplication preimages. Require the output bound ≤ sum of inputs for every jump pair whose sum is ≤ the output jump, including strict inequality.
- 571–620. Distinguish one entry from a whole level increment. Apply Auerbach to coordinate forms on the reduced column space, lifting integral entries via θ to express rows modulo ker θBdR by at most the column count.
- 621–646. Choose type-u generators modulo predecessor type bounded in number by jumpMultiplicity. Strictly larger exponents on lower jumps allow division by t^o. Select rows and twist coefficients by φᵇ.
- 647–669. The selected leading terms cancel, gaining one step. The remainder of any form already gains it by the strict lower-jump condition and the gap rule.
- 670–700. For d≤n, fn+1 vectors in d copies of Witt constants exceed ℤₚ rank. Divide by a nonzero least-valuation coefficient for a primitive relation. Unramified e=1 gives constant remainders modulo E.
- 701–735. For fn+1 localized points with multiplicity ≤n, reduce projected coefficients modulo E and choose such a relation on the remainders.
- 736–774. Retraction preserves the single gain, E multiples raise level zero, and interchanging sums cancels the remainder. The primitive combination lies in their sum. CupProductBound imports these order and pairing tools.

## New/Congruences/Lifting/CupProductBound.lean | 1–1248

- 1–57. Separate the path criterion for a scaled cup coboundary from estimates for lifting constants through an extension. Pairing modulus, scaling exponent and chart ramification play different roles.
- 58–102. Each side includes kernel Y, parameters C, a linear family of crystalline cocycles and 0 in every jump set. The extension uses trivial quotient C. Nonzero jumps come from Y. Projection to C is equivariant.
- 103–138. Projection to Y is only linear. Form the sumset for Y⊗Y′ and dualize by u↦−u−1, adding 0 for the third side with parameter 1 giving the pairing cocycle.
- 139–178. Safety means the scaled pairing lands in smallPart. A first move tests against the stationary difference. A second move pairs the stationary difference with the translated movement. The path alternates twice.
- 179–207. Scale the second cocycle and quantify over topologies with open embedding. On pure tensors the first projection picks up an extension cocycle term. The modular pairing itself is equivariant.
- 208–247. For descent from the chart subgroup, near-one divisibility of cocycles and coboundaries makes the modular cup locally constant. Map into discrete algebraic units and use both cocycle identities.
- 248–276. A subgroup primitive vanishing near one is locally constant by its coboundary equation. Corestriction kills the class by the subgroup index, coprime to the annihilator pᵐ. This gives a continuous primitive in units on Γ.
- 277–298. Near one the cyclotomic character acts trivially modulo pᵐ by applying divisibility to a lifted coboundary. Invoke the Tate twist estimate for small differences.
- 299–329. For same-parameter lifts x,w and x′,w′, set B to the scaled pairing. Correct f by ny−y with (φ−1)y=B(w,φx′−w′)+B(x,w′−x′) on projected components. Commute g with φ.
- 330–344. Expanding the extension actions makes (φ−1)f(g) a signed sum of all four path tests, hence small.
- 345–383. Separately require safety of every h x′−x′ at x. Expand the scaled cup as this test plus the coboundary of f. The exponent adds both lift scalings to the safety cost.
- 384–404. Replacing f by constants κ modulo smallPart gives a small constant error, hence zero. Multiply the resulting equation by the excess factor r.
- 405–448. For total e≥e₁+e₂+e₃ solve the correction equation by imported Tate twist surjectivity. Being φ-fixed modulo smallPart supplies κ. The scaled subgroup cup has primitive rκ.
- 449–475. Near one the cocycle terms vanish modulo pᵐ. Both remaining differences are small so κ vanishes there. Descend to Γ. A safe path alone omits the extra cocycle safety premise.
- 476–505. For weighted lifts budget c+n+vₚ(n!) where c covers J letters. Require 8e≤p^(J+1) and κ≥2Jdω′+(2J+4)ω′/(p−1)+8eω/p^(J+1).
- 506–530. Legendre bounds c and vₚ(n!)≤n. From (p−1)a≤e(ω+κ) absorb a/pᴶ into 2eω/p^(J+1)+κ/4. Doubling n leaves κ/2 for the weight threshold.
- 531–570. For action χᶜ, c natural, height ≤c and τᶜ clears standard level-zero denominators. For trivial action fixed evaluations put every constant in N.
- 571–601. Project into letters and retract coefficients to obtain the reverse span inclusion for trivial N. In a colon ideal the binomial exponent n+κ suffices given sEⁿ and q^(κ+1) in I.
- 602–638. Define J_l(i) as modulus plus the colon for lifting projected constants. Membership gives one correction t for all parameters and parameter-dependent lifts. KillsCokernel uses modulus and level zero for p^κEˢ.
- 639–668. The modulus belongs automatically. Frobenius advances constants. Multiplying lifts by Eⁿ takes level zero to one for jumps ≤n at that letter.
- 669–688. If pᶜ belongs modulo p^(c+1), apply Nakayama to the principal ideal (pᶜ), using adic completeness for the radical, to remove the modulus.
- 689–732. Constants satisfy standard orders at every level. Frobenius transports ideal membership both ways by changing all witnesses, sending zᵃ to z^(pa) at level one.
- 733–765. For f∈S in the ideal, the trivial standard part lies in its comparison lattice. Lift the exact multiplier and retract, obtaining one correction in S for all localized standard points.
- 766–798. At level one the evaluation at level zero is integral and in the value field. Trivial action on S modulo E gives an extra order on the difference, enough for division by E.
- 799–838. If d acts injectively and divides differences of chart scalars and standard lifts with preserved bounds, then ds=α(gf−f) sends f∈S in the ideal to s in it. Correct by the quotient of gt−t.
- 839–860. Apply with d=zτ at all levels and subtract any βf in the ideal.
- 861–893. At level one d=zτE works too by spending the extra order at zero. The unit in the ambient Witt ring gives regularity.
- 894–932. Descend pᶜzⁿ by lowering to z^(pa) at cost vₚ(n!)−vₚ((pa)!) via the translation gz=[ε]z and the level-one division, then undo Frobenius.
- 933–969. For pᶜzᵃE^(n+1) at level one choose a depth step at index zero. Express gE=ωE and the zᵃ correction as a multiple of τE.
- 970–990. The multiplier zυ trades E for z up to cost d+vₚ(n+1), absorbing errors in βf. Iterate to remove n factors at cost dn+vₚ(n!).
- 991–1023. At level zero only zτ division is available. E≡p modulo z adds one to the cost vₚ(n) of lowering zⁿ.
- 1024–1063. Iterate with budget c+n+vₚ(n!). Moving back a letter goes up via E^ω, trades to z, then descends to floor((n+ω)/p) with no extra factorial cost between consecutive multiples of p.
- 1064–1090. Frame comparison lifts τʰ times each projected constant. The intersection with modulus p^κ contains powers of p and τ so the radical argument gives a uniform power of z.
- 1091–1123. Minimize a modulo p^(κ+1). From zᵉ∈(E,p) lift z^(a+e(ω+κ)) at level one. Descending forces (p−1)a≤e(ω+κ).
- 1124–1154. If eω≤p−2 take κ=0 to force a=0 and remove the modulus. For unramified p≥5 and ω=(p−3)(s+t), choose κ=s+t instead.
- 1155–1185. Legendre gives b+vₚ(b!)≤s+t for the uniform power b. Lower max(b,m) to m for each monomial p^(s+t−m)zᵐ. The m=0 case removes the modulus. Expand pˢ(z+p)ᵗ.
- 1186–1213. Iterate over successor letters 1 through J with local upper bound ω. Pay at most J(dω+vₚ(ω!)) and retain z exponent ≤a/pᴶ+ω/(p−1).
- 1214–1248. Use global ω for the starting power, local ω′ for iteration, the opening budget for removal, then Nakayama. This proves KillsCokernel i κ 0. SidePoints and TameCharts import this file.

## New/Congruences/Lifting/TameCharts.lean | 1–638

- 1–49. A polynomial on the linear inertia operator will bound expensive steps in lowering the power of z. The chart construction later requires a surjection onto Gₚ.
- 50–80. A tame chart adds normal Γ′, p∤e, a fixed e-th root of p and an inertia element s whose powers fix Λ and multiply z by ξᵏ. Primitivity concerns reduction of ξ.
- 81–103. Normality preserves form equivariance and conjugating the Bmax lift gives crystalline conjugates.
- 104–144. Extend the conjugate lifts to Bmax-linear ℓ(g), checking the action identity on tensors. Normality makes them constant on right Γ′ cosets.
- 145–174. Test on spanning vectors fixed near one. Their ℓ-values are fixed near one and hence by inertia. Apply q(β)=0 for β=linearFrob(s,0) and transfer the row relation to M via fracSpan.
- 175–219. For x in N, subtract the vanishing relation to express crystalline evaluations of q(s)x as sums of differences. Clear doubled E denominators and use frame detection for z. The quotient belongs to M.
- 220–260. On the extension β−1 maps into the kernel by exactness after tensoring and triviality on the quotient. The inclusion intertwines β, so q(X)(X−1) annihilates the extension.
- 261–284. For monic Q the reduction is nonzero. Among k<ν≤e the powers are distinct, so at most deg Q give zero constant coefficient of Q(ξᵏ).
- 285–332. Given pᵗz^(k+1) in the lift ideal, lift with correction w+zv. Applying Q(s) kills w via Q(1)=0, extracting z times the reduced multiplier up to a common correction.
- 333–366. Apply z-divisibility on N, project the quotient onto the letter and cancel z in the ambient Witt module. The new ideal member is Q(ξ^(k+1))pᵗzᵏ.
- 367–407. For jumps ≤n, n+κ+2<p, the initial power ν modulo p^(κ+1) satisfies ν<e. Count bad indices through ν including zero for Q=q(X)(X−1), overestimating cost by design.
- 408–440. If e≤pᵐ then each positive bad k<e costs vₚ(k)+1≤m. Otherwise a unit cancels for free. A budget m(deg q+1)≤κ suffices to remove all powers and apply Nakayama.
- 441–478. For positive f, p∤f, e|N=pᶠ−1, intersect the open roots fixer V with the stabilizer of ϖ. Every conjugate differs by an N-th root, proving normality.
- 479–510. Iterating gives gᶠ∈V and V powers N in the intersection U. The finite quotient has order dividing a power of fN, hence prime to p.
- 511–537. Imported chart construction realizes the specified untilt. Inertia transitivity on roots of a uniformizer transfers to towers and inertia fixes Λ.
- 538–569. Multiply the tilt by a residue e-th root of unity and lift its inertia translator. Powers act by corresponding powers since constants are fixed. The chosen algebraic ϖ is integral by norms.
- 570–603. Choose primitive residue root and ϖ, identify U with FixesThetaZ, and lift all Kummer translations along Γ→Gₚ surjective using θ[ε]=1.
- 604–638. Pull U back to Γ preserving index and normality. Lift the tame translator and package a chart of exponent e for CupOrthogonalityBounds. The public existence statement returns e equality only.

## New/Congruences/Lifting/SidePoints.lean | 1–845

- 1–45. Introduces jump windows, cost estimates and points of the extension. Safety is measured on kernel components modulo the pairing power.
- 46–75. FitsWindows permits low [−η,η] or signed far [b,b+W]. NoMultipleNear excludes nonzero multiples in closed neighborhoods of 0 and ±b. raisedOrdersAtZero adds t at a=0 to −u.
- 76–95. Inject multiples in [c−n,c+n] into integers 0 through floor(2n/q) by translating and dividing by q>0.
- 96–127. For prime p, n≤pm and |c|+n≤H count valuations by divisibility through logₚ H. Exchange sums and bound the geometric part by 4m. Counting zero only overestimates since its valuation here is zero.
- 128–146. Sum the two interval bounds and add at most (4n+2)d for constant cost. Overlap is harmless.
- 147–180. Fix the letter, form and localized order conventions. The cyclotomic target O(1) has singleton jump −1.
- 181–201. With depth −u, pole allowance t at E can shrink to h₀≥0 if no jump lies in [−t,−h₀). Below −t positivity forces the full order.
- 202–237. Define kernel inclusion and localized projection. deepElements asks for some projected constant and invariance modulo o. kerWithOrders imposes projection zero and orders o.
- 238–261. An additive operator costs e if Ax−pᵉx has kernel orders o for every point deep for o over a constant. pointsOver separately specifies localization, projection pᵉc, orders and depth.
- 262–281. standardDepth adds t at zero and η below l. plainDepth also adds h₀ at l. stopOrders takes a maximum. ruleBound demands 1 below l, t−s at l and −s above.
- 282–310. Standard points allow pole η at zero. Stops take identical orders and depth. LiesOver retains just letter and projection.
- 311–347. Tensor induction gives a left inverse to kernel inclusion and ζ balance. Distinct Teichmüller values differ by a unit, forcing off-letter pairings to vanish.
- 348–369. Expand the double sum and keep diagonal terms only. Closure of smallPart under sums gives global safety.
- 370–403. Extend an invariant kernel form to Bmax tensors. Evaluate a crystalline coboundary witness and subtract a local constant by BdR descent to obtain a primitive in the prescribed submodule W.
- 404–452. Choose primitives on a parameter basis and extend ℤₚ-linearly. Adding this form on the quotient cancels the extension action term while keeping W bounds.
- 453–489. Kernel points with given orders are deep for them. Operators preserve every such depth and submodules containing the kernel corrections on deep inputs. Composition adds costs.
- 490–517. Reflect localization in the Ainf span under inclusion by projecting denominators and extending all forms. Reflect letter membership via projectors.
- 518–543. Extend the form after projecting to the earlier letter, taking W=Fil^(−u). The restriction agrees on φ⁻ᵃy, proving order reflection.
- 544–568. Naturality of retraction reflects kisinLoc. Tensor exactness therefore represents ordered kernel vectors by kernel-lattice elements with the same bounds and optional localization.
- 569–592. Lift p^κEˢ times the constant, divide by Eˢ to obtain a point with both orders and depth lowered by s at zero.
- 593–630. Retract υ(g−1)x/(zτ) to a localized additive operator. Division and retraction keep difference orders. Fixed projected constants imply zero projection.
- 631–662. Add the sum of these kernel corrections to p^cost times identity. This realizes the depth operator cost for every input depth.
- 663–680. Transfer the improved local-constant congruence through retraction and translate it back to differences for all g.
- 681–707. Compose once per distinct pair (a,n) in a finite cover of every interval [o,o′). Remove a maximal n for induction. Empty cover needs only weakening.
- 708–726. Temporarily lower targets n+1 at a. If the removed step were still needed then n+1 would also be covered, contradicting maximality. Apply that final step simultaneously to affected types.
- 727–761. Spend slack by scaling first. The operator keeps orders by the depth they already imply. New depth improves these orders and the projection records the total exponent exactly.
- 762–780. Divided differences have kernel orders given by depth. Two points over the same constant differ in the kernel with pointwise minimum orders.
- 781–806. Frobenius moves a point l letters forward. Insert zeros for orders and ones for depth below l, since φˡ(zτ) contains each earlier pₐ.
- 807–845. The projected Tate constant 1 acts as the letter projector. On pure tensors the extension form pᵐλ+oψ reduces to the projected modular pairing. LongGap and SafeMoves use this point calculus.

## New/Congruences/Lifting/LongGap.lean | 1–477

- 1–57. The long gap argument takes one coefficient of a scaled lift over an unramified chart. Its degree must be strictly below the desired extra order A.
- 58–95. Shift standard orders at E alone. Constants modulo Eᴬ are localized standard vectors whose Galois differences have the shifted bound A. Multiplication by Eᵐ adds m and pointwise weakening preserves membership.
- 96–117. Witt constants preserve these vectors since Γ′ fixes them. Lattice maps preserve them when target jump sets are contained in the source sets.
- 118–141. For l>0 the standard bound at E is zero. From ξ+Ey with extra bound o obtain min(1,o) for ξ. Invariance improves positive entries to A.
- 142–176. For o≤A subtract the constant term, divide by E and iterate on o−1. The N-th coefficient gains A exactly where the argument gives N<o, with a standard remainder allowed.
- 177–205. Project a value-field point of φˡM fixed on all evaluations modulo Filᴬ. Compose forms with the projector to test the only new level, a=0.
- 206–225. In ramification index one repeated E division gives one sequence of Witt remainders valid for every finite truncation.
- 226–258. With 3≤pˡ and A≤pˡδ apply the frame radius estimate to p^(4δ)x. Project a finite S expansion to obtain coefficients multiplying constants modulo Eᴬ.
- 259–277. Expand those scalars, interchange finite sums, and keep the remainder in stdOrdersPart. No limiting argument is needed.
- 278–307. Since E=z+p, φᵃE=(E−p)^(pᵃ)+p. The monic f(E)=Eˢ∏_{a<l}(φᵃE)ᵍ has degree N=s+g∑_{a<l}pᵃ and gives orders g−u below l, −u thereafter.
- 308–348. Project an expansion and subtract the polynomial times the projected constant. Its coefficients are constants modulo Eᴬ because the quotient jump 0 is included. Extract degree N<A from this zero expansion and use leading coefficient 1.
- 349–364. Transport the earlier letter's p^κ multiplier by φˡ to lift every projected standard point scaled by p^κ at level l.
- 365–401. Start with an Eˢ multiplier at i. A lift with pole s times f(E) has standard bounds by u≤g at all l relevant letters, and extra min(A,g−u) at E.
- 402–418. Extract coefficient N from the expansion through degree N. For u<−N the extra bound exceeds N and gives A. Projection agrees with p^(4δ)c up to order A at E.
- 419–449. The long gap theorem recovers l>0 from 3≤pˡ. The projection error w lies in the localization by subtraction.
- 450–477. Lift p^κ E^(−A)w with standard bounds using the earlier multiplier. Subtract Eᴬ times this lift from p^κξ. The projection is now exact at κ+4δ, preserving the extra order for u<−N and depth for all jumps. CutExponentBounds uses this point.

## New/Congruences/Lifting/SafeMoves.lean | 1–826

- 1–51. Converts bounds to safe moves and then a path along each Frobenius orbit. Literature context is commentary. CutExponentBounds supplies cut choices.
- 52–94. Collect projection by the Tate dual constant 1 and the extension pairing reduction. Inserting a constant below l and shifting levels preserves antitonicity in the jump.
- 95–114. As a nonunit Teichmüller lift z belongs to W(𝔪♭). On the Tate lattice, reduction after multiplying by z lands in smallPart by testing generators.
- 115–149. Represent both kernel vectors via strictness and advance the Tate dual point by φˡ. For a tensor jump v≥u+u′ antitonicity at −v−1 converts strict positivity for every pair to order ≥1 minus the shifted dual order.
- 150–171. Apply order addition again at Tate jump −1 to get standard order 1. Then τ clears denominators and z gives smallness. Projection of the dual point contributes p^κ, with zτ movable to either input.
- 172–193. For a first-side move use the quotient of the stationary Galois difference by zτ. Its orders are the stationary depth.
- 194–220. For a second-side move use the analogous first-side quotient and prove gy retains kernel orders by adding gy−y back to y. The translation is needed for this orientation.
- 221–246. Point membership implies letter membership. Strictly previous cut distance is 1 when the predecessor is a cut, otherwise one plus its distance. Both directions use minimality.
- 247–267. LiesOver follows from points and their Frobenius translates. Summing letter projections recovers the whole scaled constant.
- 268–306. Weaken order and depth on jump sets separately. The empty interval [−t,−h₀) in the jumps and depth at least −u improve the pole while preserving the original depth.
- 307–323. Orders at least stopOrders suffice to form a stop since Galois differences retain those orders.
- 324–341. For s=u+u′ the shifted dual order is 0, s+1−t, s+1 below, at and above l. Adding ruleBound gives exactly 1. The order is antitone in the jump.
- 342–383. Lift 1 on the dual side via p^κEᵗ at the letter l steps back. For either orientation the rule on move orders plus stationary depth then implies strict positivity, hence safety.
- 384–405. Taking the minimum of endpoint orders suffices on approach to the stop with the previous cut's shifted depth, and on departure with current standard depth. The positive distances ensure the η contribution.
- 406–432. Assume standard points and dual multipliers at both cuts and a stop on either side allowing the opposite full move. Advance previous points and distinguish which side leads.
- 433–453. A first-side stop gives intermediate pair (q,x′) with zero final move. A second-side stop gives (φˡx₀,q′) with zero initial move. Apply the previous rule on approach and current rule on departure.
- 454–478. The separate cocycle test uses both shifted standard depths at any distance d. The second difference projects to zero, and the rule for d applies to it as a move.
- 479–514. Zero moves suffice for a stationary path. Differences and translations remain in their letters, so orthogonality permits summing each orientation of safe moves.
- 515–560. Sum the cocycle tests and the four path tests independently. Given Frobenius compatibility of both sums and common projections, the pairing lemma yields a scaled coboundary at any N≥e+e′+κ.
- 561–595. The walk assumes a strict previous cut at every letter. Only cut letters require standard points, dual multipliers, and one stop with the other move safe.
- 596–619. Use inclusive distance d=0 on cuts and l elsewhere. Reindex by inverse Frobenius. Since l(i)=d(i.stepBack 1)+1, applying φ to the inclusive sum gives the strict sum.
- 620–640. At cuts choose the path through a stop, elsewhere the stationary path. Check cocycle safety at every letter from the inclusive source before summing.
- 641–670. Marking every letter sets l=1. With common t, only the current letter occurs below this level.
- 671–689. On the down side all jumps below l satisfy u≤η. Nonnegative standard depth there and improvedOrders upgrade the standard point to a stop.
- 690–700. On the moving up side require u≥−η below l. The minimum of current and shifted previous orders plus plainDepth meets ruleBound at shift zero. The extra η₀ at l covers the old pole.
- 701–746. For either orientation subtract points over the same scaled parameter to obtain kernel orders by the minimum. The current dual multiplier and stationary plain depth suffice.
- 747–790. Plain depth implies standard depth. Take the down point itself as stop and apply the up move. Both orientations allow distinct η₀ and η for the moving endpoints.
- 791–826. Dropping the sign gives three possible intervals. A negative far window or one ending within η makes a side down. A positive one or the same size bound makes it up. DeepPoints also imports these tests.

## New/Congruences/Lifting/DeepPoints.lean | 1–411

- 1–64. The depth argument here spends steps only at level zero. Separate a jump gap on both sides from an unramified nonpositive second side.
- 65–88. NoMultipleNear forces valuations to vanish including at zero by convention. Count four intervals including the repeated central one to bound cost by (8n+4)d for the three neighborhoods.
- 89–122. Cover the half-open depth increments using pairs (0,y). The finite operator theorem gives improvedOrders and increases scaling by any covering cost, in particular this bound.
- 123–152. Lift from p^κEᵃ and cover [−u−a,a+η−u) for each jump to obtain plainDepth a η 1 0. Absence of jumps in [−a,0) then removes the initial pole.
- 153–177. Assume common multipliers on both sides and Tate dual, opposite windows, gap on both sides and one step budget per letter. Required exponent is 3κ+2 stepCost or more.
- 178–211. Choose both points without poles at all letters. Allow current margin η but retain previous pole zero. The sign determines the down side, which supplies the stop for the all-letter walk.
- 212–230. In the unramified case d=0, so covered level-zero steps are free under NoMultipleNear. Weaken improved orders as needed.
- 231–257. For windows of width W, n≥a+t+η+W covers the steps to plainDepth a t 1 0, and t≥a allows the requested pole.
- 258–281. If every jump of the side lies in [−η,0], the small-jump criterion gives multiplier 1 at every letter. Deepen freely with n≥a+t+η and retain zero pole.
- 282–311. Advance that earlier point by φ to supply level-one depth. Restore level-zero depth freely from 1. Since η≤t, improved orders suffice for stopOrders t 1.
- 312–349. In the nonpositive branch set t=a+η. Obtain first points at cost κ and second points at zero. Together with dual cost κ this requires only H≥2κ.
- 350–368. If the first far window is negative take its current point as stop. Otherwise construct the deeper second stop by advancing the preceding point, compensating for a possible first-side pole at level one.
- 369–393. The combined criterion requires the three multipliers, opposite windows and NoMultipleNear at radius n=6(a+η+W), plus either gap or unramified nonpositive case. Use H≥3(κ+(8n+4)d).
- 394–411. Check interval coverage for low and both far possibilities. The common bound dominates each branch's cost. FewLowJumps uses these deep point constructions.

## New/Congruences/Lifting/FewLowJumps.lean | 1–1030

- 1–64. On an unramified chart count loss in ℤₚ-length to achieve cup exponent zero. Depth concerns differences under Γ′ and order concerns the point itself. Relative length uses intersection.
- 65–105. Project points of order t−u at level zero and −u above, subject to depth c and lying over constants. Positive far sign takes depth 2a+η−u at zero. Negative sign uses b+W+a+η there and W+1−u plus 2a on low lines at level one.
- 106–135. E=z+p yields E^(p^a)≡φᵃE mod p. Apply the finite operator from one increment at level zero to N, using the union over jumps of open intervals free of p-multiples. All covered costs vanish.
- 136–169. For the division lemma take N=p^a and a kernel correction w already raised at zero. Aw has the old raised orders and the new depth. Since zero is excluded from each open interval, improvedOrders permits w′=Aw/E^N with orders c.
- 170–206. Write E^N=φᵃE+pr and m=rw′−(Ax−x) in the kernel with orders c. Then p(x−m)=A(px−w)+φᵃE w′ has the desired raised depth. Cancel p on each difference via nondivisibility by the Frobenius primes.
- 207–241. A singleton step raises c(a,u) at cost k.cost a (c a u). For a primitive relation assume strict separation from smaller jumps, the open interval condition for every integer v and a splitting of each pxⱼ.
- 242–264. Pull the kernel terms back to the sublattice. For f times the multiplicity plus one inputs the imported relation gives β with a unit coordinate equal to one and a sum w+z raised respectively at zero and at (a,u). Reinclude, absorb z into the deeper sum and divide by p.
- 265–308. Assuming c≥−v on jumps, kernel corrections preserve absence of poles. Compare projected constants via comap. The operator kills the quotient by p to the step cost and the primitive relation bounds its p-torsion dimension. Multiply cost by f times multiplicity.
- 309–354. For a target antitone on jumps at level a and no larger elsewhere, induct by erasing pairs (u,n) with c(a,u)≤n<c′(a,u). If unfinished, the least unfinished u has strict order separation since smaller lines already reached their targets.
- 355–372. Raising one coordinate preserves the open interval condition since at a=0 the interval has length one and otherwise level zero is unchanged. Apply relative length transitivity to the removed step and the remainder.
- 373–408. Group costs by jump at the preceding letter i.stepBack a. With bounds r on total and n on low multiplicities weighted by f, charge costAll·r+costLow·n using intersection with [−η,η].
- 409–455. Require p≥5, NoMultipleNear at radius 6(a+η+W) and a global jump ceiling (p−3)(κ+s). Lift using p^κ E^s and deepen by free near steps. Under window bounds one may take scaling s, pole a−s truncated in ℕ and target 2a+η.
- 456–484. Any weaker order t gives p^s times the constant in deepConstants. The extra lower bound on b is unused in this implication.
- 485–531. For t<0 and t<s, suppose p^a kills the loss to t+1. The extension adds no multiplicity at t. A primitive relation raising just line t and improvedOrders yield t+1 on all lines, costing at most a f times the multiplicity at t.
- 532–576. Large b excludes jumps in [−a,−η), so all constants start with pole η. Scaling by p^a gives every required intermediate bound. Induct up to zero and charge at most a n(i).
- 577–597. Unramified level-zero costs through N sum to vₚ(N!) with zero cost at zero. Legendre bounds this by m for N≤(p−1)m.
- 598–624. Round β+W+a+η up to the multiple t of p and exclude t from the steps. Low lines cost at most a+1 by the factorial bound. A far-line multiple would lie at most at t−p and near β, hence costs zero.
- 625–646. At level one, W+1 steps plus 2a on low lines are all near the relevant centers. Cost at most three each, independent of the current letter’s window start.
- 647–695. For negative sign first replace depth at zero by constant qp rounded up as above. Decreasing coordinates cost nothing. The open interval for level zero is empty of integers, giving loss at most (a+1)n(i).
- 696–728. At preceding letter m the gap makes the level-one target antitone even with the extra low margin. No multiple lies strictly between qp and qp+p. Reduce level zero and pay 3(W+1)r(m)+6a n(m) for level one.
- 729–758. Add pole removal and bound either sign by (2a+1)n(i)+3(W+1)r(m)+6a n(m). The positive case needs only pole removal. When depths cross, the formal relative length always takes the intersection in the denominator.
- 759–787. Opposite windows put dual jumps 0 or −(v+w)−1 near zero or ±β, with the Tate shift included. Gap and top bounds imply the dual ceiling (p−3)a.
- 788–823. At level one, check strict positivity of dual order plus move order plus resting depth. Low resting lines supply 2a, far resting with low moving improves dual order, and two far lines give |u+v|≤W and move order at least −u.
- 824–865. For η≥1 take the previous Tate dual point with depth raised by a at zero, using the dual ceiling and near steps. The moving points have depth raised by 2a+η at zero. Only depth of the resting point matters.
- 866–889. Dual orders are antitone. In the shifted rule, resting depth exceeds the current pole at zero, the preceding inequality handles level one, and standard orders sum to one higher up.
- 890–924. Intersect preimages under constantAt. Relative length is subadditive and stepBack 1 permutes letters. Thus the loss is bounded by 11 times the sum of n(i)(a+1)+r(i)(W+1).
- 925–966. Choose this ℤₚ-submodule V before the opposite side T, pairing and parameter. The conclusion is an unscaled cup coboundary for every d in V.
- 967–998. Membership gives pole-free S points. Choose T points without scaling, bound their pole by η via the gap and weaken to plain depth. Eᵃ suffices on the dual.
- 999–1030. Both signs supply standard S points. Use the all-letter walk from SafeMoves. For positive S sign stop T and move S. For negative sign stop S and use the special first move. CupOrthogonalityBounds imports the resulting uniform V.

## New/Congruences/Lifting/CutExponentBounds.lean | 1–1052

- 1–73. Combine LongGap with SafeMoves. Two sides have opposite far windows of width V and low interval [−η,η]. The estimates bound a scaling exponent independently of rank. Literature remarks supply context.
- 74–111. Nearest means least strictly positive backward distance l. Uniform sign ignores small windows. A long gap requires unramified p≥5, previous shift zero and pivot t with t+J+1=l. Its start exceeds s₀+ω∑₀ᴶpᵃ. Earlier intervening windows end by ω.
- 112–133. A thin-successor cut excludes thick letters in the next J positions. If a thick position r fails this condition, any thick among the J preceding it would complete a forbidden triple with gaps J+1−n and t. Thus r+J+1 is a cut.
- 134–170. Either use shift zero with next J bounds G or unramified p≥5 with s<β and s₀≤κ+s. CutSizes imposes κ>12((J+1)X+δ), both ramification bounds, shifted ceiling 2b, thin ceiling (p−1)n and a conditional ceiling (p−3)s₀.
- 171–203. Standard point orders improve the initial pole s by depth through level l. Long-gap depth is r at pivot, one elsewhere below l, then −u. Candidate steps have levels 0 through 2J+1 and centers 0 and −σβ, adding s to radius W only at zero.
- 204–232. W≥4 and s+W≤pn enable the two-window estimate. Extra width contributes no different or level term because s or d vanishes at zero. Each level costs ≤30X and κ+4δ plus all steps is ≤25κ.
- 233–279. With jumps bounded by β+W use 2b globally and G on next J. In the weighted cokernel bound dG and G/(p−1) are each ≤X, and 2be/p^(J+1)≤δ. Thus p^κ suffices at a thin-successor cut.
- 280–316. For the other kind of cut, (p−3)(κ+s) bounds every jump. Apply the unramified multiplier. The general depth step lemma permits any orders weaker than improvedOrders at sufficient scaling.
- 317–343. Lift from the cut multiplier with initial pole s. Steps through l≤2J+1 stay near −u and fall within the candidate windows using V+4η≤W. This gives cutOrders and standard depth with exponent 25κ.
- 344–368. Since s=0 or s<β, no jump lies in [−s,−η). Reduce the pole to η and weaken depth to plainDepth with η also at the last level.
- 369–407. For a long gap choose the side negative at the pivot and up elsewhere. Multipliers p^κ at the previous cut and E^s₀ at the pivot apply. The pivot and J preceding letters have jumps bounded above by ω.
- 408–436. LongGap gives pivot depth 2b for κ+4δ. Advance by φᵗ and pay only for steps (a,0) with t<a<l. The pivot excludes jumps from −N through just below −η for N=s₀+ω∑₀ᴶpᵃ. Elsewhere the up condition allows stop orders.
- 437–451. Add long-gap depth to the minimum of current and shifted previous orders with previous shift zero. For u≤η away from the pivot below l and u<η+r at it, meet ruleBound l 0 for every partner v.
- 452–488. Opposite signs or small windows give the required up and down bounds. At the pivot the 2b ceiling and η≥1 give strict inequality. Obtain the stop and pointwise rule together.
- 489–533. Split on the sign at the pivot. The negative side rests and the previous dual multiplier makes the opposite move safe. Its orders follow by subtracting points over the same scaled parameter.
- 534–568. With uniform sign up to small windows the plain depth stop lemmas apply in either orientation. Here the current dual multiplier suffices.
- 569–591. For the dual jump −(u+u′)−1 at most one paired jump can fall below −η. Together with zero and both individual bounds this gives a common upper bound β+W.
- 592–629. Require a strict cut within 2J+1 of every letter and the sign or gap alternative at nearest distances. Nat.find supplies least positive distances. Apply the cut multiplier to the Tate dual.
- 630–659. Choose both families on cuts with both cut and plain bounds. Use the stop walk with exponent ≥25κ+25κ+κ. In the long-gap branch rewrite the earlier multiplier and point orders by its zero shift.
- 660–694. For zero shifts replace b by b+W, use n=G=2W, s₀=⌊(b+2W)/(p−3)⌋+1 and κ=12((J+1)X+δ)+1. The division bound is needed only for p≥5. Unramified p≥3 gives 8e≤p².
- 695–727. Suppose only r=0 or r+J+1=l can be thick below l and thin windows end by η. Failure of the current sign yields an opposite thick pivot at the second position. This excludes the constant-sign branch.
- 728–750. For unramified p≥7 and b≥10pᴶη use ∑₀ᴶpᵃ≤2pᴶ and p−3≥4 to obtain the strict gap with ω=η and s₀=⌊(b+10η)/(p−3)⌋+1.
- 751–769. Test distance J+1. If it fails, a thick r lies in [1,J]. Either r is a cut or r+J+1 is, giving the strict bound 2J+1. Sparsity concerns positions along an orbit and allows repeated letters in the test.
- 770–791. For nearest l a positive thick r<l has l−r>J by thin successors. It is no cut, so r+J+1 is a cut and minimality gives equality. The standalone CutCheck model also tests sharpness with thick positions 0,1 modulo three for J=1.
- 792–831. For sparse thick letters assume J≥1 and G+V≤η. Use zero shifts, W=5η and the given depth and X estimates. The constant-sign branch explicitly requires 8e≤p^(J+1), obtained automatically in the other branch.
- 832–849. Cut where all J successors are thin, bounding β+5η by 10η there. Apply the nearest position lemma and sign dichotomy. The positive cost budget makes 1000(δ+(J+1)X) dominate 51κ.
- 850–893. For arbitrary patterns set J=1 in the unramified case p≥7. Assume b<Kp², 2G<Kp and W≤K. With shifts ≤⌊b/p⌋−7K truncated, use X=3K+logₚ(2(b+W)) rounded down, δ=4K and s₀=⌊b/p⌋+12K. Bound ⌊b/p⌋<Kp to check the ceiling.
- 894–924. For distance two, opposite signs and G+7K≤⌊b/p⌋, the pivot at zero satisfies s₀+(G+W)(1+p)<b by the division bounds. Previous shift at distance two must vanish.
- 925–965. If all thick letters and all letters with thin successor are cuts, either the first or the second predecessor is a cut by Frobenius cancellation. Thus nearest l≤2.
- 966–984. At l=2 with signs differing, the predecessor is thin and current letter thick. Noncut gives 0<G≤s there, removing the truncation ambiguity. The earlier shift vanishes, giving a long gap. All other cases have uniform sign.
- 985–1017. Require 0<G≤b and η≥1. Assign shift ⌊b/p⌋−7K only before a thick successor and cut where s<β. Check s+W≤pK with natural subtraction.
- 1018–1052. For a thick successor use s₀≤s+19K and the unramified multiplier, otherwise the thin criterion. Thick letters and those with thin successor are cuts. Apply the dichotomy and bound 51κ by 10000(K+⌊logₚ(2(b+W))⌋). Both schemes feed CupOrthogonalityBounds.

## New/Congruences/Lifting/CupOrthogonalityBounds.lean | 1–600

- 1–60. Pass from paired sides to lattice orthogonality, defect lengths and exponents. Imports include IntegralPowerSeries, CutExponentBounds, FewLowJumps and TameCharts. Literature paragraphs describe applications and context.
- 61–84. IsTameType asks that K allow Xᵉ−1 with e the lcm over pⁱ−1 for 1≤i≤r and the image of a monic ℤₚ polynomial of degree ≤N. Letter jumps unite zero with U(g) over embeddings matching ζ under θ.
- 85–117. The universal side uses all crystalline cocycles with trivial action and identity parameter map. Potential crystallinity supplies finite generation. Transfer the class to the chart subgroup via the filter inequality. Embedding windows pass to the union.
- 118–139. For η≤b, opposite signs bound −(v+v′)−1 by b+W+η. At η=b both values may equal −b via the low window, so the comment about simultaneous interval membership needs qualification. The proved inequality uses that at most one value is strictly below −η. Include zero separately.
- 140–158. Distinct Teichmüller lifts differ by a unit even after θ. Embeddings over distinct letters are disjoint, so their summed cardinality is at most rank over ℤₚ.
- 159–173. Length over O of O/p times residue degree equals ℤₚ-rank of O by restricting scalars and computing dimension after reduction.
- 174–194. Potential crystallinity supplies a multiset of jumps with total count rank, bounding every finite subsum. The positive product of pⁱ−1 bounds the lcm and is ≤p^(r²), including r=0.
- 195–225. Interchange sums to transfer bounds per embedding to each letter times its embedding count. For an open embedding of Γ, scaled coboundaries for every test lattice, pairing and cocycle imply membership in cupOrthogonal.
- 226–263. Assume unramified p≥5, height b+W+η≤(p−3)a, strict separation beyond 6(a+η+W), NoMultipleNear there and opposite windows. The height bound gives Eᵃ on both sides and the dual.
- 264–278. Pass avoidance of [−a,0) on both sides or containment of U′ in [−η,0] to letters. The inserted zero is harmless. Apply DeepPoints with κ=d=0 for full orthogonality.
- 279–314. For η≥1 and at most m low jumps per embedding, multiply by the finite positive residue degree to compare lengths over ℤₚ. At i weight each embedding count d(i) by chart degree f.
- 315–339. Invoke FewLowJumps with f d(i)m and f d(i)rank L. Its ℤₚ-submodule lies in the restricted orthogonal submodule by the universal test. Monotonicity and ∑d(i)≤rank over ℤₚ of O complete the bound.
- 340–371. Combine vanishing under the two alternatives and the independent bound 11f(m(a+1)+rank L·(W+1)) times length over O of O/p. A bound with m=0 alone still contains a rank term.
- 372–392. Transfer the arbitrary pattern exponent 10000(K+⌊logₚ(2(b+M))⌋) with unramified p≥7, η≥1, V+4η≤M≤K, 0<G≤b, b<Kp² and 2G<Kp.
- 393–424. Transfer the sparse exponent 1000(δ+(J+1)M) with G+V≤η, J≥1, both cost inequalities and the full no-triple condition. Retain the unramified large-b or constant-sign ramification alternatives.
- 425–435. For injective Γ→Gₚ, restriction to the open chart subgroup preserves Dpcris by the near-one filter identity, hence preserves linearFrob.
- 436–465. For bijective Γ→Gₚ transport inertia to Γ. Potential crystallinity gives a homomorphism with open kernel. Annihilation by Xᵉ−1 gives exponent dividing e. Tame inertia theory puts the stabilizer of the chosen root inside the kernel, covering subgroup inertia.
- 466–488. For a surjective open embedding, trivial inertia on restricted periods implies subgroup crystallinity. Transfer admissibility back to the subgroup filter and keep the jumps while dropping polynomial tests.
- 489–505. Since r<p, r! is prime to p and each pⁱ−1 divides p^(r!)−1. Choose the tame chart with lcm index. Its different bound is ≤1. If b+n<q then a q-multiple in the indicated neighborhoods is zero.
- 506–521. Without any η≤b requirement, bound individual jumps by b+W+η and the negative sum across opposite windows by b+W+2η.
- 522–551. For each inertia element require tame type and give L the inverse-indexed tests. Assume p>b+6(W+η)+κ+2 with κ=r²(N+1)². Thus r<p, the lcm chart exists and e≤p^(r²).
- 552–569. Pick polynomials at the tame generator and its inverse, respecting the tests on Y and L. Descend both, choose ζ=1 and apply the universal test. The tensor Tate dual annihilator has degree bounded by the product, hence ≤N².
- 570–586. Global opposite windows pass to letters and bound all three jump sets by b+6(W+η). Degree costs fit κ and the strict prime bound ensures NoMultipleNear.
- 587–600. Apply TameCharts on all three sides and DeepPoints at a=0, making [−a,0) empty. With different bound ≤1 the exponent 3κ+150(η+W+1) suffices. CrystallineCocycles imports this file.
