## New/Derivatives/Divisibility/Count.lean | 1–829

- 1–25. Aim for the predicted valuation via one integralizing linear change in the relevant degree. The marked case pays for removed singleton columns with row powers.
- 26–62. Jets evaluate differential operators at zero. Partner exponents include zero only in the ramified case. The normal form after scaling is an input. The literature comments mention smaller dimensional analogues.
- 63–90. Bound each factorial valuation by Legendre using a common degree cutoff. Add over all variables, then apply p to the negative valuation to get an upper norm bound.
- 91–110. Homogeneity restricts the support to one degree. Bound the jet monomial by monomial using integral operator and series coefficients there, then take the ultrametric maximum.
- 111–139. Multiply minors of zτ yτ on filled rows and initial columns for h < N. Use one direction variable per (height, direction, place, row), at most fN³ even for many columns.
- 140–174. Make the substitution sparse in place and row. Its dual sends each variable to a row scale times a direction form. Build the determinant operator in the new variables and commute it with coefficient maps.
- 175–199. Each permutation term has degree h including the empty product. Add signed terms and multiply over all columns to reach the number B of boxes.
- 200–229. Expand a single transformed column entry. Row scales act by a left diagonal and the direction change by g transposed on the right.
- 230–247. Determinant multiplicativity and linear substitution of jets extract one det g per column and one c per box, without assuming invertibility.
- 248–277. For π dividing p, splitting the Frobenius power of the linear form costs a multiple of π. Rearranging the residual double sum reduces coupling divisibility to each paired coefficient.
- 278–306. The only possibly contributing pairs share a row and have partner places. Their coefficient is c^(p^e)c′ times a Frobenius pairing.
- 307–333. Exemptions require source height one and a marked source or a marked singleton target. Some charge exponent must be positive in each affected row. Only occurring heights contribute to the filling sum.
- 334–359. Split on exemption. In that case a p factor comes from a charged row even after Frobenius, elsewhere the direction pairing already supplies π.
- 360–393. Move the integral substitution to Cp with row scales ϖp^w. Taking norms gives ‖ϖ‖^B times p to minus total charge and the multiplicity-weighted determinant product.
- 394–414. Count singletons a, other columns r and their boxes L below N. A formal height-zero column raises r alone. Erasure sets marked singleton multiplicities to zero.
- 415–438. Sum positive parts of a/p^e−a′−r′ and L/p^e−L′ less r/p^e over positive allowed e, weighted by v(π). Ramification also subtracts half the zeroth deduction. The result may be negative.
- 439–466. Expand the unmarked deduction as two minima plus r/p^e. Erasing singletons reproduces marked deductions on the original diagram in both slots.
- 467–500. Sum a+L to recover boxes. Deductions are nonnegative and dominated by the geometric sequence with numerator the sum of a+r+L.
- 501–529. Rewrite each positive part as excess over a minimum. Separate e=0 so the positive-index summand matches discounted boxes plus the zeroth adjustment less deduction.
- 530–560. Sum using the partner geometric identity to get v(π) times all deductions equal to γB minus prediction. Any finite allowed prefix costs at most that amount on the erased diagram.
- 561–584. The finite count assumes nonsplitting, prescribed ϖ norm, normal form, integral y and row coverage for each exempt pair. Its denominator error depends on the number of places and rows.
- 585–617. Select all partner exponents through floor log_p B together. Obtain one direction family with determinant product bounded below, form G by substitution and name its exact chain rule factor.
- 618–644. Invoke normal form integrality up to B with the charged coupling lemma. Apply Legendre, bound the chain factor from below by a positive power of p with real exponent and cancel. Scaling reduces the per-box gain to γ.
- 645–676. The charged conclusion applies the prediction to the erased diagram, adds γ for every removed box and deducts the error computed with the full B. Coverage is required only if both heights occur.
- 677–689. Assign exponent one at all missing heights without changing any charge sum. Weaken the integer logarithm using max(B,1) and replace the finite cost by its series bound.
- 690–720. Empty marks and zero exponents give the ordinary minor bound for every integral y, still conditional on normal form at a nonsplit prime.
- 721–748. To recover a coefficient norm from evaluations, normalize by a largest coefficient, handling the all-zero case separately. Residue independence prevents the normalized polynomial from vanishing identically.
- 749–764. Algebraic closedness gives an infinite residue field. Lift a nonzero evaluation to a unit and multiply back to attain the largest norm.
- 765–793. Under FitsRanks evaluate the row substitution formula. The Schur row expands the minor product against tableau polynomials with the determinant twist for full input height when output rank is larger.
- 794–812. Seek a dominating minor jet for one entry. The twisted tableau family remains independent after reduction by base change and the GL independence lemma.
- 813–829. Choose an integral evaluation for the jet row, move its coefficients to Cp and use jet linearity to identify the sum. The evaluation may depend on the jet.

## New/Derivatives/Divisibility/NormalForm.lean | 1–419

- 1–35. Separate the sufficient normal form criterion and finite degree integrality from later sharpness tests. The partner rule here is arbitrary.
- 36–58. Couple each variable to its partner with exponent p^e on the source. Sum integral multiples of all Frobenius powers over S. The scaled F must factor with an integral W, with no unit requirement.
- 59–87. Use substitution composition for a zero-constant exponential and the substitution homomorphism for couplings. Scaling reads off degree p^e+1, also a lower bound for order.
- 88–113. Growing orders give summability. Continuous constant coefficient and zero-constant substitution maps pass through the sum, yielding zero constant and the substituted series.
- 114–139. Rescaling multiplies λ by α^((p^e+1)p^j). For a truncated π-divisible exponent, compare each scaled coefficient to the exponential bound p^(−1/(p−1)).
- 140–165. An integral exponent congruent to the coupling sum modulo such a π suffices. Lift the exponential of the scaled difference coefficientwise and absorb it into W by the exponential addition law.
- 166–185. Substitute integral zero-constant Z into the normal form. Compose scaling with substitution and map both integral factors into Cp after substitution.
- 186–201. Apply this to αX with integral α. F rescaled by α retains the same ϖ with degree-adjusted λ.
- 202–224. Replace nonzero ϖ by one of equal norm. The quotient and inverse are integral. Compensate for changing the exponential prefactor using the inverse quotient to power p+1.
- 225–257. Substitution and positive powers preserve the order lower bound. In each coefficient through degree B, terms above floor log_p B vanish. For the rest, divisibility of each substituted coupling passes to all its powers and the convergent sum.
- 258–285. Use the exponential threshold and factorization in the coefficient convolution. Each exponential index lies below the requested index, so only degrees through B require integrality.
- 286–315. Define the sum of pure powers over preimages of y. For e positive the derivative of the powered factor vanishes modulo p by Leibniz, leaving exactly the partner sum.
- 316–351. Its indicated coefficients are one, and every surviving index is a singleton of degree p^e. This order estimate ensures only finitely many possible e below each cutoff.
- 352–374. Differentiate the full series continuously and embed the partner sum at j=0. Terms with j>0 vanish modulo p. The remaining derivative calculation requires zero outside S.
- 375–390. Pass the congruence to coefficients by summability and then to the residue field by characteristic p.
- 391–419. Distinct p powers have different degrees. Reading the partner derivative at x^(p^e) retrieves the residue of λ(e,0), and no monomial outside those partner powers can survive.

## New/Derivatives/Divisibility/NullFrames.lean | 1–447

- 1–37. Seek one matrix per place and height satisfying simultaneous twisted pairing congruences. The valuation cost is charged once per column.
- 38–64. Empty dimension uses identity. Otherwise a maximal norm pivot divides all entries. Updating one identity column kills all other values and scales the pivot by α with determinant α.
- 65–86. Induct over a finite collection of forms, left multiplying the previous matrix. Integral row combinations preserve all earlier divisibilities while determinants multiply.
- 87–109. A congruence modulo a p^e-th root of π implies the twisted pairing congruence by raising to p^e and using π dividing p. Exchange dot product sums to express row combinations.
- 110–139. Define the deduction in units of v(π) with marked singletons excluded. Exempt pairs start at height one. Four switches choose entries or one pairing per row on either side.
- 140–172. Distinguish the two sides even for a self-partner. The source uses root exponent e and the partner uses zero.
- 173–194. Weight each source constraint by p^(−e) and partner constraint by one times column multiplicity. Entry constraints cover arbitrary opposite heights, pairing constraints only an opposite singleton.
- 195–216. Index forms by optional coordinates. The extra option counts the one pairing and actual coordinates count h entries on each chosen side.
- 217–245. Always pair nonsingleton source rows with partner direction zero. Compare source singleton entries to partner pairings, then compare nonsingleton entries on either side. Ties choose source.
- 246–273. Compute counts by height cases and expand the two minima to verify exact cost. The first comparison covers nonexempt source singletons, the fixed pairing and second comparison cover the rest.
- 274–303. Index all potential constraints by exponent, starting place, side and form. Use modulus one where inactive. The target norm product counts repeated columns.
- 304–328. Convert root norms to fractional powers. At each place sum the imposed form indicators, with zero weight for mismatched place, then add both side contributions.
- 329–346. Exchange finite sums over places, heights and constraints. Nonnegative powers turn the weighted cost into the product of modulus norms.
- 347–369. New directions are integral combinations of the first h given directions. Demand pairings for all heights and e in a fixed finite set, with determinant budget counting only h below N.
- 370–392. Choose integral roots and congruence plans. Linear forms use original opposite vectors, rooted at source or powered at partner, so none depends on the unknown changed rows. Apply simultaneous elimination.
- 393–419. Recover the two moduli for an imposed form. For partner-side coverage, factor out the singleton source multiple or use divisibility of every partner entry.
- 420–447. For source coverage, apply the rooted form argument against a singleton partner or raise every divisible entry combination to p^e. Determinants divide products of moduli, giving lower bounds on their norms.

## New/Derivatives/Vacuum/Divisibility.lean | 1–275

- 1–40. Distinguish all-prime integrality at adjusted scale from the finer nonsplit count for level one. Both use the theta product expression for standard data.
- 41–66. In a standard space take nonzero integral δ and any polynomial with p-integral coefficients. The first target is a unit norm bound for the derivative at scale conjugate(δ) d jetScale.
- 67–91. Cancel the nonzero lattice area to identify the isogeny degree. Rescale the product and parameter series by d times periodFactor. Integrality of the normalized forms feeds the CM theta derivative lemma after mapping jets.
- 92–118. For homogeneous degree l extract the l-th power of c/(conjugate(δ)d) by rescaling. This step needs a nonzero denominator and works even for c zero.
- 119–155. If p misses q₁ then q₁ is locally a unit. Integrality of q₁α and of α⁻¹y above p therefore gives coordinatewise integrality of y.
- 156–175. For level one, nonsplit p and p-integral c seek normal form with ϖ of valuation 1/(p²−1) inert or 1/(2p−2) ramified.
- 176–197. Nonsplitting excludes divisors of q₁. Use the external normal form for theta products on an integral resolution with N=1, then rescale by c times the locally unit periodFactor.
- 198–227. Specialize to maps between standard spaces. Every product of filled minors with integral directions gets the prediction less fN³(1+log_p max(B,1)). No rank-fit argument is needed here.
- 228–245. For Schur entries add rank compatibility and require charges covering every exempt pair for every partner exponent. The prediction uses the erased shape while γ compensates per removed box.
- 246–275. Map the Schur operator through the embedding, dominate the chosen entry by an integral-direction minor jet and apply the charged count. This wrapper assumes coverage even at absent heights.

## New/Derivatives/Vacuum/IntegralVacuum.lean | 1–656

- 1–32. A rank-one normalization raised to the rank gives the integral vacuum. The construction uses a theta product on repeated cyclotomic directions, also useful for Galois comparison of translates.
- 33–55. Fix the field parameters and distinguish standard spaces by positive signs and identity point. Values mean evaluation through the translated theta functional.
- 56–75. Complex multiplication gives a conjugate lattice and a neighborhood for matching Taylor series. Choose a rational point there by adelic density and compare constants to bound all conjugate torsion values.
- 76–101. For a theta vector with value one and prescribed periods, Fourier inversion forces at least one nonzero coefficient. Averaging gives that multiple of the vacuum as N^(fn) translates.
- 102–129. Define the negative trace coordinate divided by q₁ and check K-linearity. Translate the one-variable theta accordingly and introduce its linear substitution supported on coordinate j.
- 130–157. A theta product records finite-part membership, rational translate values and jets as products with powers q₁, all-prime integrality of finite evaluations and a period condition.
- 158–187. At zero the product has theta value one. Use a repeated tight frame with δ=q₁e and degree-one monomials. Simplify the scale and trace identity to get the defining product formulas.
- 188–211. The CM lattice satisfies the required area and period at level one. The resulting expansion of a vacuum multiple has (q₁²)^(fn) terms with one common preliminary translation.
- 212–237. Bound the rank-one term count by exp(2q₁²) via the place count and q₁ ≤ exp(q₁). Seek a constant independent of s and a separate nonzero scalar at each s.
- 238–264. Evaluate the expansion as a sum with root-of-unity phases. Replace finite evaluations of the product by rational shifts and bound q₁² conjugate torsion factors.
- 265–289. Use integral summands p-adically. The ordinary triangle inequality adds the term-count cost to the conjugate exponent, giving C equal to the rounded torsion bound plus two.
- 290–318. Package nonvanishing, integrality for every p-adic embedding and the conjugate bound into IsVacuumScale. Choose a single scale per level satisfying all three.
- 319–350. Scale the vacuum by that scalar to the rank. The subgroup integralAfter checks each coordinate at selected finite places. Standard data are the p-integral span of corresponding finite Heisenberg translates above p.
- 351–382. Standard signs and point split a finite vacuum evaluation into rank-one scaled factors. Multiplying their estimates retains integrality and raises the conjugate bound to the rank.
- 383–404. K has just one infinite place. An arbitrary complex automorphism or its composition with conjugation fixes K, so absolute values satisfy the same estimate.
- 405–425. Translate rational archimedean components to zero, preserving modulus. Density and continuity extend the bound to all points, then the quotient mean bounds the self-pairing by M².
- 426–448. If every finite evaluation vanished then the unscaled vacuum would have zero self-pairing despite normalization to one. Turn to conjugation of jets using the same theta product.
- 449–464. Establish positivity of bigOmega and nonvanishing of jetScale from the norm identities for vacuumRoot and the Chowla–Selberg unit.
- 465–486. Divide the root discriminant identity by the conjugate area formula. The scale σ(periodFactor) areaScale / Ω has squared modulus 1/bigOmega.
- 487–506. Invert the nonzero coefficient of the translated sum. Composition of finite Heisenberg actions up to scalars puts the whole finite part in the complex span of translates of F.
- 507–531. Both linear series scales simplify to periodFactor/q₁ or its image. Permuting the embeddings identifies the conjugate series up to inverse renaming of places.
- 532–555. For fixed γ choose one a in K approximating β in all frame-coordinate neighborhoods while preserving the translate. Finiteness, continuity, local constancy and density combine here.
- 556–586. Assuming equality after mapping each one-variable Taylor factor, compare products termwise. Zero constant of the linear forms permits composition with the place renaming.
- 587–616. The multiplier B(σ) is to work for all standard spaces. Complex multiplication supplies periods, finite multipliers, area and local neighborhoods before choosing a space.
- 617–638. Choose the original product generating the finite part and the conjugate product at an admissible level. Fix the scale using its area. Joint local constancy reduces arbitrary translates to rational ones.
- 639–656. Replace the conjugate translate by one common rational scalar multiple of γ. Trace-coordinate linearity places every factor in its matching neighborhood, giving conjugate jets for the full product.

## New/Derivatives/Vacuum/JetIntegrality.lean | 1–326

- 1–33. Two separate tasks are closure under partial derivatives for a ring of series along d-integral forms and stability of the standard data module under specified finite operators.
- 34–66. Induct on the operator polynomial while generalizing the input series. Constants use integral evaluation, sums use the ultrametric inequality and multiplying by X moves one partial onto the series.
- 67–99. For prime d congruent to seven modulo eight, write d using two factors of √−d. An endomorphism bound and the quadratic coefficient estimate clear the constant of d(−log θ)″. The remaining translated X series belongs to the parameter ring.
- 100–126. Generate the jet subring from the multivariate parameter ring, substituted theta and first logarithmic derivative with negative sign. Each generator belongs by closure.
- 127–155. Integral scalar multiples and arbitrary products of theta powers stay inside. Check integral constants on the generators using the parameter bound, θ(0)=1 and vanishing linear term of −log θ.
- 156–181. Write μ=dν with integral ν. Induct over subring closure. Parameter derivatives remain in their ring and differentiating theta gives the product with minus the negative log derivative times the corresponding coefficient.
- 182–195. Move d inside the substitution on differentiating the log derivative to use the cleared second derivative. Extend to products by Leibniz.
- 196–217. Arbitrary powers of the theta product times a parameter series therefore have integral jets for every integral polynomial. This concerns derivatives despite possible factorial denominators in Taylor coefficients.
- 218–251. The full integral lattice lies in integralAfter at every integral level. Scalars of p-adic norm at most one preserve standard data, and permitted vacuum translates are generators.
- 252–269. Span induction extends finite Heisenberg stability from generators. Composition adds two permitted points and contributes a phase of norm one.
- 270–287. At each place above p move δ into the vector under matrix multiplication. An integral unitary matrix preserves this local lattice.
- 288–304. Rewrite the finite Weil action on a generator as an inverse multiplier times the transformed translation of a quotient sum of translated vacua.
- 305–326. For g integral above p its inverse is too, giving a unit multiplier. The transformed shifts of integral representatives and original point are allowed. Sum and span induction finish stability.

## New/Derivatives/Vacuum/Scale.lean | 1–154

- 1–38. Separate the homogeneous scaling law from local control of periodFactor and the complex modulus of jetScale. The additional norm-M factor belongs to other statements.
- 39–52. Expand the jet on support over a commutative ring. Every term has degree l so the rescaled coefficient contains exactly the common factor a^l.
- 53–70. Apply the law at scale a times one. The remaining derivative is the theta functional on the integrated Fock polynomial and input vector.
- 71–81. An extended embedding of finite adeles reads the corresponding component. Equivalence of valuations identifies its unit ball with local integrality.
- 82–103. For CM lattices with the same invariant a₁, transport the identity isogeny to get area multiples both ways. Positivity forces the integer factors to be one.
- 104–134. Apply the weight embedding at the selected coordinate to α⁻¹y integral above p. The norm of periodFactor supplies the inverse α norm and the dagger coefficient is the embedded coordinate.
- 135–154. At the identity automorphism the conjugate lattice has matching a₁ and hence matching area. The conjugate period formula gives ‖jetScale‖²=1/bigOmega.

## New/Derivatives/Vacuum/ShortVectors.lean | 1–809

- 1–40. Build a lattice frame of length coprime to q₁ by introducing cross terms with dual vectors. Length is the scalar resolved by the weighted family. Large weights then allow a prescribed level M.
- 41–68. Check the α⁻¹-integrality lattice is closed under sums and integer multiples. Hermitian diagonal sums recover sums of squared norms.
- 69–87. Disjoint union adds frame lengths by splitting the embedding sums. A product index similarly joins a family of multiplicity-one frames.
- 88–113. Replace disjoint pairs by their sums under a scalar cross-term identity. Partition the old frame into selected and complementary indices to compute the changed matrix.
- 114–129. A diagonal entry shows the adjusted integer length is nonnegative even for negative adjustment. Lift to naturals and check sums stay in the lattice.
- 130–162. The conjugation-fixed subfield of K is rational by degree two and exclusion of √−d. A real quadratic integer therefore descends to an ordinary integer by integral closedness.
- 163–187. At places containing β test integrality after multiplying by the different generator, elsewhere directly. Transport valuations along the place automorphism using its preimage place.
- 188–211. Galois action preserves lattice membership because β is fixed and the different generator has invariant valuation at corresponding places. Every CM embedding reads β identically.
- 212–232. Hermitian integrality gives a real quadratic integer for the norm sum. Lift its nonnegative value to a natural ν and define the orbit under rotations and Galois action.
- 233–259. Each orbit stays in the lattice. Power orthogonality removes off-diagonals while translation permutes the infinite places on the diagonal, giving length q₁ν.
- 260–289. With j the ceiling base-two logarithm of q₁, scale the quotient coefficients by conjugate(β)^j divided by the different generator. The quotient by X−ζ is monic of degree φ(q₁)−1.
- 290–317. Identify the cyclotomic polynomial as the minimal polynomial over K. Match its quotient and derivative to the power-basis trace dual formula before scaling.
- 318–346. The dual and power embedding matrices multiply to identity by trace. Equal cardinalities let the order reverse. This gives the diagonal cross term conjugate(β)^j against inverse powers.
- 347–368. Conjugate and transpose for the β^j contribution. Every prime exponent of q₁ is at most j and each such prime divides (d+1)/4, giving divisibility by q₁ after powering.
- 369–398. Check dual vector lattice membership locally. At β primes the different factor cancels directly. Elsewhere multiply by the local unit β^j and use different dividing q₁ dividing the powered norm.
- 399–428. For j positive the integer sum of β^j and its conjugate is coprime to q₁. Modulo a maximal ideal above a putative common prime the bases are zero and one, contradicting a zero sum.
- 429–459. Real integrality supplies the integer t and q₁>1 ensures a positive ceiling logarithm. Combine inverse powers and all scaled dual orbits to realize the multiple of q₁ in dualResolutionFactor.
- 460–483. Select each inverse power and matching unrotated dual vector by an embedding of paired indices into this frame.
- 484–499. Apply the cross-term identities to increase the length by signed t. The rotation by ζ of the final dual vector remains outside the pairs.
- 500–527. Choose natural norm sums and the integer cross term. The resulting length equals dualResolutionFactor and reduces to t modulo q₁, establishing coprimality.
- 528–552. When the embedding prime contains β, its conjugate and ζ are units. Monicity gives the last dual rotation norm as the inverse different norm. Unit linear forms require all scaled CM coefficients to be units.
- 553–580. The decision between one and the last dual rotation depends on the embedding of conjugate(β), independent of τ. In the second case periodFactor cancels the reciprocal different norm.
- 581–602. Reserve R copies of each of the two frames. Above q₁h+R(q₁+h) the remainder is a nonnegative combination of the coprime lengths, giving multiplicities at least R.
- 603–622. Expand the tower cyclotomic from fixed q₀. Every possible nonzero coefficient is bounded by a binomial coefficient from unit roots, hence by 2^q₀.
- 623–644. Division by X−ζ expresses each quotient coefficient as a sum of at most q₁ such coefficients times unit-modulus powers, uniformly in the chosen embedding.
- 645–671. Bound |β| by d from real and imaginary parts. When the different norm is at least one the dual coordinate is bounded by d^j q₁ 2^q₀.
- 672–693. Majorize the explicit tower degree using base two to get j ≤ q₀+3s+10, then specialize to admissible data.
- 694–719. The lower bound on deltaE gives the needed different norm. The data size assumptions absorb d^j within exp(logB/100).
- 720–747. Sum squared coordinate bounds over at most q₁ dual vectors and f places. Bound both cross terms by d^j and use the admissible logarithmic comparison to obtain h ≤ b.
- 748–779. Coprimality with q₁>1 excludes h=0. The short frame together with the powers includes either possible unit witness for any p and embedding.
- 780–809. For M the product of the two level primes, the data bounds meet the length threshold with R=ceil(6fb). One fixed combined frame works, while its selected unit member may vary with p and embedding.

## New/Derivatives/Vacuum/StandardDataProducts.lean | 1–552

- 1–24. Fourier inversion with p-unit denominator, factorization of translates and the one-curve integrality result together place standard data over a common theta product.
- 25–56. Keep separate the finite image α⁻¹x, translation with finite component αx and Heisenberg action with phase. The area-to-period ratio converts Fock to curve coordinates.
- 57–90. Put each w/(bk) into each coordinate separately. For a length b² frame with unit multiplicities, weighting these vectors by k² resolves identity because off-coordinate terms vanish and the diagonal factors cancel.
- 91–102. Repeating powers of ζ exactly q₁ times realizes the square length construction with k=1.
- 103–131. For nonzero quadratic integer δ of norm N and δ-division shifts use multiplication by its conjugate as the isogeny. Apply the single curve result factorwise and multiply substituted integral parameter series.
- 132–169. A denominator coprime to p is nonzero and locally a unit above p. Cancel it from standard lattice membership, in particular for the finite images of normalized frame vectors.
- 170–186. Conversely, a vector integral above p admits a common global clearing integer coprime to p. Remove the maximal p power from an arbitrary denominator using units away from p.
- 187–212. Approximate the permitted adelic shift by a rational one preserving the action on the finite-part vector and differing by an integral point. Clear δγ into the lattice with a prime-to-p multiplier.
- 213–230. Select the ordinary root powers if p misses q₁, otherwise use the coprime frame. Repeat the chosen frame by its length b to get a square length.
- 231–250. If k is a multiple of mb, multiplying the negative period-scaled pairing by kδ gives a period. The crucial integrality is the self-dual pairing of w with mδγ.
- 251–283. Convert a nonzero sum of vacuum evaluations to a vector identity using normalized vacuum values divided by that sum. Composition with a finite Heisenberg operator adds shifts and a p-integral character.
- 284–314. IsVacuumExpansion packages a square-length frame, a finite-part vector, b-cleared shifts, integral coefficients for the vacuum expansion and explicit Taylor products for rational translates at every complex scale.
- 315–343. Assuming theta value one and b-lattice periods, apply Fourier inversion and evaluate. Its scalar M=(b²)^(fn) is a p-unit, so the normalized vacuum values divided by M are integral.
- 344–360. Insert the average for each Fourier coefficient times vacuum. Combine periods and negative point shifts into a double index and absorb the phase into the integral coefficients.
- 361–389. Choose a square frame at the prime. Verify the area identity and invoke the resolution construction with degree-one theta factors. The zero translate has theta value one.
- 390–410. Combine the Fourier expansion with the finite-part and period data. Compare each linear form on and off its coordinate, simplifying the scale and shift to finish the expansion.
- 411–431. For fixed forms μ, scale c and common series Θ, vectors whose mapped jets factor as ΘH form an integral submodule by adding or scaling the parameter factors.
- 432–460. Rewrite the mapped linear substitution with denominator bk and multiplier conjugate(kδ). For k nonzero taking all shifts to periods after multiplication by kδ, target a theta product of multiplicity k² raised to N.
- 461–477. The norm of kδ is k²N. Apply the curve product identity and regroup the powers, commuting mapping with substitution.
- 478–505. Start from one expansion for p and the space. Define submodules indexed by k using the same frame but changing the normalization and product powers.
- 506–519. Each permitted translate belongs for every nonzero multiple of some prime-to-p integer mb by rational approximation and clearing all the pairing shifts.
- 520–536. Translate the vacuum expansion. All x+y_j remain permitted and the finite product of their clearing integers furnishes a common choice. Integral phases preserve membership.
- 537–552. Span induction multiplies denominators for sums and keeps them for scalar multiples. Evaluate at the resulting m itself. The resolution w/(bm) of multiplicities m² may depend on the input.

## New/Derivatives/Vacuum/TightFrames.lean | 1–933

- 1–30. A frame resolves the CM embedding space up to a scalar M. The file links period normalization and Taylor restriction to the construction of vectors from products of sections.
- 31–55. Track the finite image α⁻¹γ versus the finite component αx. The Gaussian-adjusted entire theta, twisted translates and factorial-normalized Fock coefficients are distinct objects.
- 56–80. The literature note places the construction alongside eutactic stars and isogeny formulas. Fourier inversion and torsion integrality enter separately.
- 81–113. Choose the curve with lattice Ω₀ times the unit ideal. The Chowla–Selberg witness is a p-unit everywhere and its conjugate squared modulus times conjugate area has a fixed formula.
- 114–138. Define the area scale √(2π/√d), periodFactor as vacuumRoot divided by that unit and jetScale as periodFactor times area scale over Ω₀. The fractional lattice uses the inverse different.
- 139–167. Multiplying multiplicities multiplies frame length. Approximate α⁻¹ by y in E so αy−1 belongs to p times the integral adeles, using openness and density.
- 168–187. Write αy as one plus p times an integral adele. Its image under the given extension has norm one by unequal ultrametric summands.
- 188–218. Identify the relative trace via CM embeddings and finiteImage via α⁻¹. Integrality after multiplying by the different generator puts an element in the inverse different and hence gives integral trace.
- 219–245. Factor x conjugate(y) times the different generator adelically using α and its conjugate and the two integral finite images. Trace gives the Hermitian sum in the quadratic integers.
- 246–259. Compute the extension of α by its place idempotent. It is the inverse different generator image at β primes and one elsewhere.
- 260–290. Galois invariance of different valuation and the common image of β make the relevant α norms equal across τ. Compare the f-th powers from the finite character and cancel f to obtain the reciprocal norm for vacuumRoot.
- 291–320. Divide conjugated embeddings of inverse-ideal elements by vacuumRoot. All ratios are integral and the approximation lemma supplies a unit ratio, proving equality of spans.
- 321–338. The Chowla–Selberg denominator leaves the local norm unchanged. Evaluating α⁻¹y therefore proves integrality of all period-scaled coefficients for lattice elements.
- 339–369. The inverse-ideal span is integral and contains q₁. Away from q₁ this gives the opposite norm inequality as well, making periodFactor a unit.
- 370–384. Algebraic integers have integral finite image. Agreement on a primitive q₁ root determines the K-embedding via its power basis and hence the infinite place.
- 385–416. Conjugating roots inverts them. Identical embeddings give q₁ and distinct embeddings give a vanishing geometric sum. Repeat roots k times for length kq₁.
- 417–447. For all positive signs prepare the identification of jets with line restrictions. The analytic ingredient computes derivatives of a Gaussian-weighted exponential integral with conjugate-linear form L.
- 448–470. Bound the exponential terms by the operator norm and the theta evaluation bound times a Gaussian. Dominated convergence yields a power series, and factorial cancellation recovers moments.
- 471–495. For a finite-part vector the real projection is fixed. With L(w)=a∑v_p conjugate(w_p), the entire theta on the scaled line equals this exponential integral.
- 496–508. Identify k! times the restricted coefficient as the jet along the kth power of the direction form. The integrated theta formula gives the same moment as differentiation.
- 509–524. If jetSeries vanishes at nonzero scale, analytic uniqueness kills each entire line function. Evaluating at the reciprocal scale gives zero at all real vectors and determines f.
- 525–556. Induct for Taylor series of products of scaled entire functions. Conversely line restrictions determine each homogeneous truncation by polynomial evaluation, hence every coefficient.
- 557–580. At zero the entire theta equals the functional, giving the product of constant values. Seek the analogous product of substituted Taylor series via all lines.
- 581–604. Rescaling and renaming is the line substitution. Each linear form becomes its direction dot product times X, so the one-variable product formula identifies both restrictions.
- 605–633. Bundle theta value and all-scale jet formulas assuming entire products for every scale. Shift to the Fourier realization of frame products.
- 634–666. The chosen period belongs to the CM lattice. Finite additive character values retain norm one under multiplicative maps. Define negative shifts and coordinate-supported continuous forms and verify the dot product expression.
- 667–691. At the real image of γ the area scale cancels its denominator. A pairing of two lattice elements is a quadratic integer, so multiplying any CM period by it preserves the lattice.
- 692–718. A resolution product specifies finite-part membership, entire factors and the twisted product for every rational translate. Evaluating at zero gives its theta value.
- 719–744. In a standard space identify the signs with one and absorb c into the form coefficients. The finite translate remains in the finite part, so the line argument gives the jet product.
- 745–769. For monomial factors of degrees r+2t+3u matching multiplicities assume norm N nonzero and b conjugate(δ) a period. Replace a finite translate by a rational one and reduce integrality to each factor.
- 770–787. Clear the finite image of γ with L. The pairing identity and quadratic multiplication show NL times each shift is a period. Invoke integral torsion values of monomial sections.
- 788–817. The prescribed area yields pullback scalar 1/M. Expand over places and coordinates and apply the tight frame matrix to recover the standard Hermitian form.
- 818–845. When every image of u is a period, the section multipliers multiply to the canonical multiplier of the sum of pullbacks. Normalized translation cancels it exactly.
- 846–869. For a standard space, tight frame, matching monomial degrees and a period a with area |a|²M√d/(2N), seek one product vector at scale a/conjugate(δ) with integral values at every embedding and the required signed periods.
- 870–897. Write a=b conjugate(δ), use the norm equation to verify the isometry and form the pulled-back product. Individual section laws give twisted periodicity and the finite product is entire.
- 898–917. Pairing integrality takes the scaled lattice to periods. The trace-one identity converts normalized to signed translation. Fourier inversion realizes the resulting theta function in the finite part.
- 918–933. Translate by rational vectors using the negative image forms. The product now satisfies the resolution definition, its values are integral by torsion and its entire theta inherits the signed periods.
