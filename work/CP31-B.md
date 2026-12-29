## Lib/General/Algebra/FittingIdealsAndLengths.lean | 1–720

- 1–45. The file converts equations on functions into module lengths and determinant ideals. The eventual cost of adjoining relations is measured on an image of linear forms.
- 46–72. A DVR is a domain here. The p-adic integer ring adds characteristic zero, finite freeness and finite quotients by nonzero ideals.
- 73–106. Sum finitely supported matrix actions to evaluate a relation. Obedience is a kernel intersection. Relative length measures the first module modulo its intersection with the second, equivalently its image in the quotient.
- 107–130. The quotient by an intersection embeds in the product of individual quotients. The inclusion and projection exact sequence splits total length into relative and intersection lengths.
- 131–158. Multiples of a kill O/a. Coordinatewise linear maps commute with relation evaluation, so reductions of members of Z obey all its relations.
- 159–172. Three singleton terms encode the cocycle identity, with the action on the second argument. Evaluation proves the equivalence both ways.
- 173–201. Quotient by the actual preimage in S to compare relative lengths by surjection and injection. Enlarging S or shrinking T increases the bound. Images cannot increase length.
- 202–230. For nonempty coordinates fix row i. Its evaluations on Z define a map into the dual. Projecting to that row shows every obedient function factors through the kernel quotient, and matrix units recover all entries.
- 231–247. This quotient has a basis from the image in the dual. Maps from it into B cost at most rank Z copies of B. Cyclic quotient lengths and valuations of products give the scalar rules.
- 248–270. Smith form puts each transformed kernel coordinate in a cyclic torsion subgroup of O/p. Send a product of O/aᵢ onto a space covering the kernel by undoing the input basis change.
- 271–297. Summing elementary divisor valuations bounds the kernel by the determinant valuation. A detecting family with annihilated evaluations embeds in such a diagonal kernel.
- 298–324. For a lattice containing aOⁿ with a nonzero use full rank to write it as the column range of M with NM=aI. Taking determinants makes N injective.
- 325–344. The image of Nᵀ modulo a pairs trivially with that range. Testing single coordinates forces a to divide Nv, and cancellation of N gives the converse.
- 345–359. Split total length under Nᵀ and bound the kernel. Cancel the finite valuation of det N to control the determinant of the row matrix Mᵀ by the image length.
- 360–390. Over p-adic integers, map two modules into the quotient by a third. Filtering by the intersection of the images gives the triangle inequality without nestedness.
- 391–424. A quotient killed by p has length equal to residue field dimension. Lift m+1 putatively independent classes and reduce the supplied relation, contradicting its coefficient one.
- 425–454. Filter by T of elements killed modulo L′ by p. Apply the relation hypothesis to p times the inputs for the induction above T, and use the one-layer estimate below T to get tm.
- 455–490. The Fitting ideal uses square determinants of relation rows. Split each enlarged row and reduce modulo I to obtain containment in the old ideal plus I.
- 491–510. A determinant with rows in N or equal to v needs only one factor r if rv lies in N. Repeated exceptional rows give zero and a single one can absorb r.
- 511–538. Expand arbitrary enlarged rows by multilinearity with finite supports. Every summand satisfies the preceding rule so r sends the entire enlarged Fitting ideal into the original.
- 539–570. Adjoin vectors in increasing order by induction removing the largest index. Annihilation modulo earlier vectors lets the product of the step factors pay for all additions.
- 571–612. Pull O/p-valued forms killing Φ⁻¹N back along z, storing scalar values as one-coordinate vectors. Increasing N shrinks the image of this family.
- 613–641. Apply lattice orthogonality to Φ⁻¹N to detect membership by all forms. Factoring p up to a unit gives a pair of successive uniformizer powers straddling membership.
- 642–670. If the two images modulo V agreed, every old form could be matched to a new one differing by a form whose pullback lies in V. They agree at v, contradicting dual detection of a newly admitted multiple.
- 671–697. Noetherian induction on relation modules seeks an enlargement containing all vectors forced by the V tests. If they already belong, the scalar one costs zero.
- 698–720. Adjoin the last missing multiple, killed modulo N by one uniformizer. Strict inclusion of quotient images pays at least one length unit by height. Multiply the inductive scalar by that uniformizer to return to the old Fitting ideal.

## Lib/General/Algebra/SharpMinors.lean | 1–275

- 1–35. The objective is a sharp determinant certificate after specialization, with finitely many columns and potentially infinitely many relations.
- 36–59. Append aI to A when selecting maximal minors. Row repetitions are legal and give zero. Determinants and row selections commute with coefficient homomorphisms.
- 60–82. The kernel tests every original row, while a times every vector lies in the enlarged row span. Values on the basis classes determine a map from the quotient to O/a.
- 83–99. Those values satisfy the original equations. Conversely a solution defines a linear combination killing the original and modulus rows, hence descending to the quotient.
- 100–121. Write a=dc nonzero. Multiples of multiplication by c map O/d to O/a. Testing at one and cancelling c identifies the parameter kernel as dO.
- 122–132. Any map sends one to a class killed by d. Cancelling d forces the representative divisible by c, proving surjectivity and the cyclic length identity.
- 133–154. Decompose a finitely generated module killed by a into cyclic factors. Testing a on each basis class gives divisibility by the factor modulus in the sense dᵢ divides a. Sum their dual lengths.
- 155–174. Membership in the rows of U diag(d) V amounts to divisibility of the coordinates after right multiplication by V⁻¹. Undo U to recover row coefficients.
- 175–202. Smith form identifies the square row quotient with a product of cyclic quotients via a surjection. Both invertible determinant factors have valuation zero.
- 203–217. The appended modulus ensures full rank by scalar injection. Choose a lattice basis and stack it as a square matrix.
- 218–231. Multilinearity expands a determinant of linear combinations into finitely many minors with coefficients. Every common divisor persists.
- 232–257. Each selected row span gives a larger quotient length. A minor minimizing valuation divides the basis determinant and attains the opposite bound. Modulus rows ensure a nonempty selection family.
- 258–275. When ev(a) is nonzero, the specialized quotient is killed by it. Duality and the image identity transport the attained minimum to the kernel length.

## Lib/General/Algebra/BlockFittingBound.lean | 1–181

- 1–42. A surjection onto the matrix algebra and a length bound b strictly below v(p) are the key hypotheses for lifting a determinant certificate to block relations.
- 43–65. Sum rows in each block and adjoin p multiples to form a lattice. Preimages of diagonal matrix units isolate individual rows, so the dual space from lattice orthogonality embeds in Z after regrouping coordinates.
- 66–82. Each certificate row agrees with a row sum modulo p. Preimages of matrices with one row of ones pack these sums into block rows in N. The determinant difference has valuation above b, preserving the certificate.
- 83–104. Define K/O and the linear division map O/a to it by descending multiplication by the inverse in K. The definition also handles zero.
- 105–125. For nonzero a, integrality of t/a means a divides t. Conversely an a-killed class has a representative whose a-multiple is integral. Clearing denominators shows all classes are torsion.
- 126–151. If a misses some torsion element, its annihilator generator is ac by total divisibility with c nonzero. Scaling by c gives exact annihilator aO and embeds O/a in the a-torsion.
- 152–181. For finite b take p of valuation b+1. Coordinatewise division injects the preimage of Z into Z and commutes with matrix sums. Apply the strict finite-level estimate.

## Lib/General/NumberTheory/GaussValuation.lean | 1–507

- 1–43. Work in the integral subring because ellVal clips negative values. The rational radius is a lower bound on the valuation of the input.
- 44–64. Only zero has infinite valuation. For nonzero integral arguments the negative logarithms are nonnegative, so passing to extended nonnegative reals preserves the product formula.
- 65–100. Divisibility supplies the ultrametric inequality and hence an additive valuation. Negation preserves norms and unequal valuations give exact minima for sums and differences.
- 101–122. A common lower bound survives finite sums. Dividing one detects valuation zero. Induction gives additivity on multisets and finite products.
- 123–151. Algebraic closure gives splitting and integral closure brings monic roots into the ring. A denominator-th root of ℓ raised to the numerator realizes any nonnegative rational valuation.
- 152–162. Lift a monic irreducible from the residue field preserving degree. Reducing an integral root proves algebraic closure downstairs.
- 163–198. The infimum of coefficient valuations plus degree times radius increases with radius. Bound evaluation termwise, including the constant term at zero. A unit coefficient at degree d caps the infimum at ρd.
- 199–228. Scaling X by an element of valuation ρ reduces to radius zero. Divide a nonzero polynomial by a coefficient of least valuation to get a unit coefficient. Zero uses scalar zero times one.
- 229–241. Finitely many nonzero reductions exclude finitely many residues. Lift a remaining residue from the infinite field for simultaneous unit values.
- 242–263. Scale the variables together and coefficients individually. Multiply the common lift by the radius element so all evaluations attain their Gauss valuations.
- 264–287. Use one point for f, g and fg to get multiplicativity in additive notation. Induct on a finite product and specialize the point theorem to a singleton.
- 288–314. For X−α the two coefficients give upper bounds and the ultrametric inequality at an attaining point gives the reverse. Sum min(v(α),ρ) with multiplicity.
- 315–343. A nonzero polynomial with no integral roots has all roots of norm above one. Factoring in the field makes its evaluation norm constant on integral inputs. Zero is separate.
- 344–368. Remove integral linear factors. The remaining factor contributes v₀(g) everywhere by attainment at zero radius. Adding the truncated root contributions computes vρ.
- 369–380. Evaluating the same factorization at y replaces truncated contributions with actual valuations of y−α, allowing infinite values.
- 381–411. The j shifted roots of (X+1)ʲ−(1+x) have valuations summing to v(x) by the constant term. The largest is at least ρ/m when 1 ≤ j ≤ m and v(x) ≥ ρ.
- 412–437. Break the geometric sum of length ℓⁿ into n factors of length ℓ. Each is congruent to ℓ modulo α−1, contributing at least ρ when ρ ≤ 1 and v(α−1) ≥ ρ.
- 438–470. A primitive ℓ-power root has distance valuation reciprocal to the totient by the imported norm identity. Removing the ℓ-part of j scales that valuation by ℓᵗ when the powered order remains nontrivial.
- 471–492. Finite distance valuation excludes order one. The bound ρ/m with ρ < 1 forces m below the totient of the actual order, which can be smaller than the given exponent bound.
- 493–507. The ℓ-part divides j and hence is at most m, strictly below the order. The primitive power formula applies and gives v(ζʲ−1) ≤ ρ.

## Lib/General/NumberTheory/CoefficientInclusion.lean | 1–104

- 1–31. Coefficient rings share an ambient integral closure. Normalization compares lengths despite different uniformizers.
- 32–57. Restrict the inclusion using the norm bound. The inclusions compose literally. Divisibility in either ring is detected by the same valuation inequality, so the inclusion reflects it.
- 58–68. Push a polynomial evaluation over a larger ring through the inclusion. Normalized determinant valuation agrees with the ambient value on mapped coefficients and coordinates.
- 69–81. Each integral coordinate eventually lies in the directed coefficient rings. Finiteness allows simultaneous membership and hence lifts for every sufficiently large ring.
- 82–104. For a divisibility-reflecting map the geometric sum estimate v ≥ Nr ≥ M pulls back to divisibility by ℓᴹ when r ≤ 1 and the image of α−1 has valuation at least r.

## Lib/GaloisRep/Main/SelmerModules.lean | 1–315

- 1–45. Several related constructions share this file, including general Selmer functions, cyclotomic components and local facts for Gauss sums. The component decomposition itself belongs elsewhere.
- 46–82. The stronger CM class adds a primitive root of order 5040. Define the truncated logarithmic valuation, choose complex conjugation and collect the finite set of places over ℓ.
- 83–105. Conjugation squares to one and acts on the CM field as star by comparison in a complex embedding. Thus cgc again fixes E and defines a group homomorphism.
- 106–122. IsFromU1 requires local constancy and an idele character trivial on principals and the designated congruence subgroup. The Galois value at Artin x is read on x divided by its conjugate.
- 123–148. Twist a mapped matrix representation by scalar character values. Selmer functions obey the cocycle, inertia outside S and extra L relations and are locally constant. This definition retains coboundaries.
- 149–178. The one-dimensional Tate representation uses the inverse cyclotomic character to power e. The local test at ℓ uses inertia for e=0 and the decomposition subgroup with cyclotomic value one otherwise.
- 179–209. Add vanishing on that local set and oddness under conjugation when e is nonzero. Verify closure under addition and scalar action and unpack membership.
- 210–242. Over the rationals combine the cyclotomic power with a Dirichlet character read on roots of unity. A character action and prescribed vanishing define a submodule of locally constant cocycles.
- 243–260. Inertia off the specified primes is restricted to the cyclotomic subgroup. The component for Υ uses Υ⁻¹, vanishing on conjugation and the restricted inertia or local tests with exponent one.
- 261–293. Write units additively and single out principal units. A place where q is a nonunit lies above the rational prime of norm q and q has order one by uniformizer normalization.
- 294–315. The congruence q ≡ 1 modulo m makes m a unit there. Inertia and a Frobenius then fix the m-th roots, giving the whole decomposition group inclusion.

## Lib/GaloisRep/Main/DivisibleSelmerModules.lean | 1–171

- 1–47. The comparison concerns Selmer cocycles with fixed equations and local constancy. It can be made directly on values before imposing stronger field hypotheses.
- 48–66. An injective linear map reflects zero after evaluation of every relation. Its coordinatewise injection also reflects local constancy. Both conditions are preserved forward.
- 67–89. Restrict pointwise composition to these submodules. Evaluating equality at each group element and coordinate proves injectivity.
- 90–114. All images from O/a are killed by a. For the reverse direction lift each coordinate of an a-killed cocycle and use reflection to ensure the lift still satisfies the Selmer conditions.
- 115–134. Equivalence with the range gives equality of lengths with the torsion submodule. Specialize using division by nonzero a into K/O.
- 135–145. Inclusion of a-torsion bounds finite-level length by the full divisible-coefficient length. Equality with the entire module would require more.
- 146–171. The named divisibleSelmerLength wrapper assumes the CM field with the 5040th roots. Its inequality is the earlier general comparison.

## Lib/Cyclotomic/Stickelberger.lean | 1–416

- 1–44. Prime-field Gauss sums are indexed by orders modulo integers. Multiplication of algebraic units is written as addition. The Jacobi distribution identity will hold only up to finite order.
- 45–74. Define the odd difference of floors. Permute residues by multiplication by a unit and translation by the integer part of rx. Expand the four fractional-part sums using coprimality so their common constant cancels.
- 75–90. Membership in every valuation ring gives integrality. All embeddings of the field generated by the element extend, so the imported Kronecker theorem gives finite order.
- 91–121. The Galois action scales indices by the cyclotomic character modulo r and shifts the additive character modulo p. The inverse multiplicative character at this latter unit gives an additive correction in the index.
- 122–144. A p-th root reduces to one above p since a primitive one in the residue domain would force p nonzero. State the weak order parametrization with primitive character hypotheses.
- 145–161. Inertia fixes r-th roots and the correction cancels in the Gauss quotient for a+b versus a and b. Its order is integral, making the Gauss orders additive modulo integers.
- 162–193. For nontrivial multiplicative character the sum reduces to zero. The complementary Gauss sum has positive order too and the product is p, so the order lies strictly between zero and one. The trivial case has order zero. Primitivity gives injectivity.
- 194–222. For r dividing M with c coprime to r form the distribution quotient on M-torsion. Apply the finite-order criterion. Away from p the factors are units.
- 223–239. Conjugate any place above p to B. The cyclotomic multiplier stays a unit modulo r, so the floor identity gives zero order. Absolute values one multiply as required.
- 240–265. The family record combines distribution, equivariance, units away from p, the specified order and complex norms. It also requires congruence for translations by q-torsion when q divides p−1.
- 266–286. A primitive additive character gives Gauss sums dividing p by the complementary product or trivial case. Integrality then forces unit values off p.
- 287–299. Factor an injection from residues through the canonical torsion parametrization. The induced finite self-injection is onto, giving preimages that preserve the smaller torsion level.
- 300–327. Primitive roots of orders p and p−1 provide the character families. Translating by a q-killed index leaves Gauss sums unchanged in residue characteristic q by reduction of character values.
- 328–357. Use all p−1 indices and the order embedding S. Form j(t)=G(t)ᶜ/G(ct) and extend j(t)/j(−t) from the image of S, obtaining one J before choosing M.
- 358–379. Lift M-torsion and compare cyclotomic actions on an injective root parametrization. The correction cancels in j. Gauss units give units away from p and the order computation subtracts the two floors.
- 380–396. Under any embedding, conjugation takes j(t) to j(−t), giving quotient norm one. These four facts now supply distribution.
- 397–416. Lift q-torsion separately. Since q differs from p, congruent Gauss sums are units there and their ratios are principal units. Pass through scaling, quotient and negation to get the last field.

## New/Congruences/Selmer/OneSystem.lean | 1–473

- 1–47. One finite quotient and one matrix are sought for all evaluations. A chosen polynomial will be sharp at a specified point and bound the lengths at every specialization.
- 48–83. Reduction preserves the matrix action modulo a. The universal expression multiplies (1+Xⱼ) to chosen residue exponents. At ζ−1 for q-th roots it gives pointChar.
- 84–108. N nonzero ensures additive one has representative one. Anticyclotomic invariance under inverse conjugation and a single surviving exponent isolate one variable.
- 109–136. At a nonfirst Frobenius the surviving variable belongs to P₀. At tame inertia it belongs to the same prime as the generator. Both rules cover the reflected element.
- 137–166. Give the finite quotient coefficients the discrete topology. Divisibility by a makes the action factor through the locally constant reduction. Imported finiteness of unramified cocycles bounds the Selmer subset.
- 167–189. Entrywise coefficient mapping preserves singleton relations, respects composition and maps the three-term cocycle family onto the specialized family.
- 190–217. Push relation matrices along π by summing over each fibre. Induction by addition and singleton terms identifies a row applied to w with the corresponding coordinate of the pulled-back relation.
- 218–240. The matrix kernel therefore expresses obedience. Characters to ℤ/m separate m-killed groups by the factorization of rational-mod-one characters.
- 241–255. A finite intersection of constant neighborhoods on an open subgroup contains an open normal subgroup of the ambient profinite group.
- 256–284. On the open subgroup use the trivial ℤ/m action and places over S in its fixed field. Their finiteness gives a finite family of scalar cocycles and one subgroup of constancy.
- 285–299. For an arbitrary m-killed target, compose the additive restriction with every scalar character. The unramified condition descends, so each composite vanishes on the common subgroup. Separation gives vanishing itself.
- 300–328. Take the resulting finite quotient before choosing a specialization and coefficient module. Use columns indexed by quotient elements and coordinates and rows from all three families of relations.
- 329–351. Trivial action on the open subgroup implies additivity there. The cocycle identity extends vanishing to right-coset invariance. Pullbacks are automatically locally constant and membership is exactly the matrix test.
- 352–364. Surjectivity of π makes pullback injective. Choosing representatives recovers every Selmer function by invariance and yields the linear equivalence.
- 365–389. Arbitrary point evaluations can fail multiplicativity. Nonetheless, on the common character and reduction kernels the scalar is one and the coefficient map transports the identity action modulo ℓᴹ.
- 390–419. Define Selmer equations at each point using mapped relations. Intersect finitely many open character kernels with the reduction kernel to get the required open subgroup.
- 420–433. Apply the general matrix construction to polynomial matrices and constant relations. Evaluation gives exactly the point twist and the triviality just established.
- 434–452. Adjoin ℓᴹ times the identity and take maximal minors. Characteristic zero keeps the specialized modulus nonzero, so SharpMinors identifies the least valuation with length.
- 453–473. Choose an attaining polynomial at x₀. Its membership in the same set bounds lengths over every allowed ring and point, with equality guaranteed only at x₀.

## New/Congruences/Selmer/Untied.lean | 1–578

- 1–49. Measure the loss from imposing slope ties by the kernels of shifted Frobenius actions. The distinguished prime is handled at the origin.
- 50–81. Iterate the cocycle’s affine action when its linear part is scalar. The translation accumulates a geometric sum. Vanishing of that sum also forces the linear power to equal one.
- 82–104. Local constancy and trivial linear inertia near one give locally trivial affine inertia. Tame conjugation acts by the norm power, which is one modulo the exponent. Thus the affine images commute.
- 105–128. Evaluate commutation at zero to get the two difference actions. Multiplying by minus inverse Frobenius and commuting scalar inertia gives the inverse version.
- 129–151. Combine the geometric sum and commutation lemmas for either Frobenius orientation, assuming the exponent is a local unit.
- 152–181. On the line for i the first coordinate is y regardless of its tie slope, and every other coordinate is the mapped slope times y. Use these values in the finite-level Selmer system.
- 182–207. Evaluation of the shifted determinant gives det((1+y)A−I). Its rank-degree coefficient is det A. Multiply such polynomials over primes and both orientations.
- 208–230. At the zero point the universal factor is one. The identity coefficient map preserves relations, recovering the original Selmer module on every line.
- 231–251. Equal reductions act equally after changing coefficients modulo ℓᴹ. If y divides all coordinates then reducing the product modulo y makes the universal scalar one.
- 252–280. When all shifted coordinates are q-th roots modulo ℓᴹ, pointChar in the quotient gives a genuine representation with the same action, scalar wherever the base reduction is trivial.
- 281–310. Use the local relation at the auxiliary place and at its conjugate. At the latter the inverse of the chosen element is Frobenius and inverse conjugation preserves the inertia requirement.
- 311–347. The geometric sum divisibility for all scalars congruent to one modulo y ensures the shifted coordinates have ℓᴺ-th power one after reduction. Construct the quotient representation.
- 348–363. Its inertia outside S₀ is scalar, locally trivial near one by character constancy and satisfies the geometric sum condition. Apply the two-place relation and transfer back to the point action.
- 364–390. The desired kernel controls the difference z(γ)−s z(φ) on either side of a prime, with the first prime allowed only when y=0.
- 391–417. Evaluate the two universal factors as 1+sy and 1+y using the tied prime pattern or vanishing at zero. Unramified reduction makes the base inertia action trivial.
- 418–431. Affine commutation yields sy times z(φ). This equals s times the shifted Frobenius difference applied to z(φ), trivially for zero slope and otherwise by the V condition. Subtract to obtain annihilation.
- 432–459. For any eligible subset I of primes, seek a relative length bound by summing kernel lengths over both orientations. The first-prime restriction passes to all members.
- 460–475. Form linear differences of evaluation maps. Vanishing in their common kernel makes a Selmer function obey all additional relations after coefficient mapping.
- 476–489. Subadditivity for kernel intersections bounds the quotient by individual image lengths. Each image lands in the preceding matrix kernel.
- 490–526. Erase P₀ so the origin restriction disappears. Apply the determinant bound to each kernel and turn the sum into the valuation of the evaluated tie polynomial.
- 527–553. At the first prime the tie slope is zero and the calculation uses y=0. Only α=1 needs testing, so M ≤ N gives the required geometric divisibility.
- 554–578. Matching the two reduced first Frobenius actions with those of g₀ and its inverse conjugate gives kernel inclusions. Apply the determinant bound to the latter matrices, without asserting equality of determinant valuations.

## New/Congruences/Selmer/StickelbergerLine.lean | 1–539

- 1–40. Restrict the group ring polynomial to the first coordinate axis. Its norm relation will give a congruence after clearing inverse powers, with separate costs for the singleton and other primes.
- 41–58. Factor pointChar into characters of cyclic quotients. Trivial roots need no idele hypothesis and all active factors inherit IsFromU1, which survives multiplication.
- 59–82. Polynomial evaluation at ζ−1 followed by inclusion is linear over the integral ring. Pass it through groupRingEval to obtain evaluation by the actual product character.
- 83–115. Norm comparison gives the ultrametric lower bound and equality when a perturbation has strictly larger valuation. Inversion preserves distances between units, extending the power bound to negative integers.
- 116–143. Expand ac−b into a(c−1)+(a−b). If both errors exceed v(b−1), the factor 1−ac has this same valuation. Apply also to the inverses for the paired bound.
- 144–168. Induct over the exponent list with the total allowance strictly below precision M. A nonempty list supplies the strict individual comparison. Use subadditivity on products for the clipped valuation.
- 169–194. Clear one inverse ζ with a factor ζ. The two resulting linear polynomials have unit linear coefficients, bounding their combined Gauss valuation by 2ρ.
- 195–218. Multiply the polynomials for the whole list. Each exponent adds one clearing power and another allowance of 2ρ, starting from the constant one.
- 219–239. A primitive q-th root gives q distinct shifted powers. A remainder modulo the monic degree-q polynomial vanishing on all of them must vanish, proving divisibility over the integral ring.
- 240–271. The specialized modulus has valuation at least Nρ by the geometric sum estimate. At a point attaining the comparison polynomial’s Gauss value strictly below this threshold, the congruence preserves that value. Dropping the clearing factor can only lower it.
- 272–305. Restrict to one nonzero coordinate. All other factors evaluate to one and linearity identifies the group ring evaluation with the single-variable lineChar polynomial.
- 306–335. Commute evaluation and inclusion through the group ring extension. At a shifted root obtain the corresponding cyclic character, and at zero the trivial character.
- 336–363. Norm congruence gives valuation at least N for q−1 and makes q a unit when N is positive. Continuity gives a neighborhood matching the system character at g₀ to any fixed precision.
- 364–400. The first-prime character has singleton level and evaluates to ζ on all other chosen Frobenii. Apply the supplied norm relation to the disjoint union to factor the value on J.
- 401–428. Multiply Euler polynomials over the remaining primes. Add their Gauss costs and reduce the desired polynomial congruence to testing shifted roots.
- 429–443. At each such root the extra powers combine to ζ raised to list length times remaining prime count. The norm relation then makes the difference zero.
- 444–468. For the singleton apply the insertion relation from the empty set at the trivial character. β < M ≤ N ensures positive precision and the required norm congruence.
- 469–476. Match the first character value to ϑ(g₀) to precision M. The Euler estimate plus the empty valuation yields the singleton bound β.
- 477–503. With β+1 < M ≤ Nρ and s₀ρ < 1 derive ρ ≤ 1 and M ≤ N. Use the first-axis congruence with singleton polynomial R₀ and remaining product R₁.
- 504–523. Bound R₀ by evaluation at zero. Counting twice the exponent list length per remaining prime bounds R₁ by s₀ρ. Their Gauss sum is strictly below Nρ.
- 524–539. Transfer through the congruence and fill every coordinate except the first with zero, whose infinite valuation meets the lower bound. This gives a point for this particular system.

## New/Congruences/Selmer/Descent.lean | 1–704

- 1–52. Descend on the sum over all data and all uniformizer levels. Distinguish primes where ramification is allowed from those where the slope equation is imposed. Paired evaluation includes inverse conjugation.
- 53–83. Let C′ be the sum of tilted kernels in C. Each contributing vector has Frobenius value equal to a scalar multiple of its inertia value, so the Frobenius image of C′ lies in its inertia image.
- 84–102. Lift this latter image to a free submodule of Oᵐ. Projectivity lifts inertia through σ and Frobenius through U. Exclude residual roots of the characteristic polynomial, at most the target rank, to make aI−U invertible.
- 103–126. The tilted image on C′ then contains the inertia image. Compare the two image and kernel decompositions, cancelling a finite image length. The chosen tilted kernel lies in C′ and the inertia kernel there satisfies the extra image condition.
- 127–161. For b=ac nonzero, multiplication by c embeds O/a onto a-torsion in O/b by two cancellations. A coordinate surviving multiplication by the penultimate uniformizer power must be a unit.
- 162–196. Take the least uniformizer exponent annihilating the level-k module. The torsion comparison identifies the corresponding smaller level with the whole original module in length.
- 197–207. At a positive least exponent choose a cocycle surviving the preceding power and lift it through the coefficient injection. Some coordinate survives and is a unit.
- 208–235. Reserve zero alongside the forbidden residues to find an admissible unit. To get strict comparison of sums isolate a strictly decreasing term and use finiteness of the remaining lengths.
- 236–264. Exclude all places dividing norms from S₀. The given inertia element meets the auxiliary existence hypothesis for this larger finite set, yielding a first Frobenius in W.
- 265–282. Primality of the new norm and the exclusion set prevent any S₀ prime from dividing it. Distinct conjugates and zero slopes give the singleton configuration.
- 283–310. A divisor of ℓᴹ is nonzero and the corresponding tied group is finite by OneSystem. Prepare to remove auxiliary primes by testing paired inertia.
- 311–332. For each removed place choose its relevant conjugation side. The base action is unramified and the coefficient exponent divides ℓᴹ, so tame detection upgrades vanishing of that generator to full inertia vanishing.
- 333–361. If all slopes are zero the two evaluations at each prime vanish. Remove all auxiliary ramification and retain the class relations to bound this module by the original one.
- 362–383. Apply removal just to a newly allowed prime, keeping the old ties. The kernel of the paired tame evaluation inside the relaxed module lies in the old group.
- 384–410. Updating the data leaves old relations intact. A newly tied cocycle therefore belongs to the relaxed group and satisfies the new pair of equations.
- 411–440. Tilt the two paired maps on the relaxed group. At most twice the rank many residues of u are excluded. With slope u⁻¹ the new length is bounded by the old group intersected with the paired image condition.
- 441–468. For a unit-valued witness satisfying the image condition at every eligible prime, Count supplies A,R and a bound by dual length plus local cost. Mirror applies to these very A,R and that witness to bound the dual by globalTerm.
- 469–499. Pass to the least exponent with unchanged length. The zero level has zero length. Otherwise the assumed image inclusion at every level supplies the condition at the level possessing a unit coordinate.
- 500–533. Sum all positive levels up to e for all data. A single failed inclusion for one datum and one level is enough to seek strict descent of this sum.
- 534–548. Each level costs at most twice the selected rank in excluded residues. Avoid their union and zero once under the strict field-size hypothesis. Use the same inverse unit slope at every level.
- 549–570. The other data receive slope zero and return to the old group by removal. The selected row never grows. At the failed inclusion its intersection has positive relative codimension in length, giving a strict drop since all old lengths are finite.
- 571–599. Minimize the total length among configurations with the same first prime whose cardinality plus total length stays within the initial budget. The initial configuration witnesses nonemptiness.
- 600–613. Any failure adds one prime but saves at least one integral length unit, keeping the candidate admissible and contradicting minimality. Thus the exponent argument bounds every final datum.
- 614–646. Sum the finite lengths without auxiliary primes to get a natural number b independent of N and of the chosen primes. All-zero slopes make every starting term at most its counterpart in that sum.
- 647–682. The final statement places the prime-count bound before quantification over N > M. The field-size test uses the unnormalized valuation of ℓᴹ and the length conclusion here still includes all ties.
- 683–704. Replace ℓᴹ by an associated uniformizer power, fix V to mean trivial reduction and choose 1+b. For each N start with the singleton and minimize. Equality of the principal ideals transfers the length result back.

## New/Congruences/Selmer/Line.lean | 1–686

- 1–54. Combine descent with the two line arguments. Datum points follow slopes and system points follow the first coordinate axis. Their eventual simultaneous replacement is left to GeneralTheorem.
- 55–80. Local constancy on the compact Galois group gives finitely many values. Multiply nonzero denominators of all coordinates to annihilate a given K/O-valued Selmer cocycle.
- 81–97. The O/a module has the length of the a-torsion. If the latter were proper in the torsion module it would contain a copy of O/a. Strict length below v(a) therefore bounds the entire divisible-coefficient module.
- 98–135. Define the finite and divisible twists with the same mapped class relations, including the chosen vanishing condition, and allow ramification over J and its conjugates in addition to the datum places.
- 136–155. TwistedLengthLe requires a lift of the character and a normalized bound over every sufficiently large coefficient ring. Reuse each lift for larger bounds.
- 156–178. Ties respect union of prime sets. BoundsSelmer quantifies over every characteristic-zero DVR specialization and all points, including evaluations without a character.
- 179–214. Evaluation after line restriction substitutes the scaled coordinates. Each shifted determinant has a unit coefficient in the rank degree by invertibility. Sum Gauss costs over both orientations for at most s₀r.
- 215–238. At shifted roots the character twist agrees with the point twist. Outside S₀ the original reduction is trivial by containment of the datum places.
- 239–271. Split off the singleton ties, keeping ramification allowed at the first prime. Their release costs firstPrimeTerm. Add the all-tied bound for the intersection to recover the unscaled β.
- 272–307. A single polynomial on the line is sought before extending coefficients. The global polynomial for the equations without ties may depend on the chosen extension and y. Its evaluation must divide the product at that point.
- 308–323. Apply OneSystem to the equations retaining all nonfirst ties. Choose G sharp at the origin, restrict to the slope line and use the released bound on its constant coefficient.
- 324–346. At the given line point take a second polynomial P sharp for the untied equations. Reflected geometric divisibility permits Untied to control the relative length. The intersection is bounded by G, giving divisibility of values in the DVR and hence in the integral closure.
- 347–370. At roots of unity P bounds the finite-level character twist. Strict comparison with the valuation of ℓᴹ promotes this estimate to divisible coefficients.
- 371–398. The datum goal pairs a universal bound over all specializations with one small evaluation over the integral closure, normalizing β before adding s₀r.
- 399–418. The constant term controls the first Gauss valuation and the rank count controls the second. Choose y attaining both, then enlarge the coefficient ring to contain it.
- 419–432. Use the divisibility result with this lift to select P. All coordinates are multiples of y. The valuation of P at that point is bounded by the sum of the two Gauss valuations.
- 433–465. Lift all roots simultaneously in every sufficiently large coefficient ring. The normalized valuation of ℓᴹ is M, so the strict comparison transfers to ordinary valuations. Apply the divisible bound and map the character back.
- 466–499. Continuity of inverse conjugation and local constancy of reduction allow both first Frobenius tests near g₀. IsTorsionLevel uses normalized β for precision and unscaled length for the residue-field size.
- 500–527. TwistPolynomials records the common auxiliary set with twice its size bounded, singleton-level characters taking additive one on inertia, and two families of polynomials and individual test points.
- 528–554. Coordinates have valuation at least r and each evaluation costs at most β+s₀r in normalized units. At shifted roots the system identity is exact, whereas the datum bound requires valuation strictly below normalized β+1.
- 555–588. Use M for the lattice equations and M′ for system precision. A common c bounds ranks and exponent list lengths. N exceeds M and Nr covers both precisions.
- 589–607. Release the first prime for every datum and use the slope-line estimates. For systems apply the axis result. The chosen tame generators witness the required inertia values.
- 608–628. Choose the separate witnesses and package them on J. Map datum polynomials into the integral ring. The datum threshold implies the strict comparison with M, while system evaluation commutes with specialization.
- 629–650. The existence theorem fixes a positive s₀ before the rational radius r. For every admissible r all sufficiently large N have a package.
- 651–666. Bound the finite ranks and list lengths by c at least one and choose M′ above the finite system ceilings. Intersect all first-prime tests in one neighborhood W.
- 667–686. Descent gives s independent of N, already counting P₀. Take s₀=2c(1+s) for positivity. Positive r eventually makes Nr large enough for both levels. Apply the package construction with the selected first Frobenius in W.

## New/Congruences/Selmer/GeneralTheorem.lean | 1–456

- 1–46. The final assembly joins the line construction and roots theorem for finite lists of Galois lattices and systems. Lengths here are normalized to give O/ℓ length one.
- 47–76. A small twist must come from the idele quotient, have ℓ-power order, ramify throughout Q and pass all length and evaluation bounds. The last budget sums over Q and its conjugates for arbitrary tame generators.
- 77–98. Enlarging ε preserves the qualitative fields and relaxes all three inequalities. Specialize the universal sum to the canonical generators over chosen places.
- 99–121. Move the inertial element to the generator’s place by conjugation, invisible to a commutative target. Local constancy near one and the unit exponent hypothesis let tame generation express its image as a power.
- 122–144. Polynomial evaluation commutes with substitution because constants survive evaluation. Finite lengths stay finite under normalization. A sufficiently small reciprocal integer supplies the rational error scale.
- 145–180. Evaluate prime characters as exponents modulo ℓᴺ in a product. Commuting powers through the factors gives both the power identity and the common order bound.
- 181–208. Enlarge each singleton level to Q for the idele property. At the chosen inertia witness with additive value one all other coordinates vanish since Q avoids conjugate pairs.
- 209–221. Exponents read modulo ℓᴺ still yield the desired root. Inverse conjugation gives the same value on inertia over the opposite prime.
- 222–251. Both places avoid ℓ, so this root is a power of the tame generator image. The norm of a unit’s power minus one can only decrease, hence the generator’s valuation is bounded above by the root’s distance valuation.
- 252–279. Charge each place to its underlying prime, with cost at most r. The union has size at most twice the prime count, bounded by s₀.
- 280–307. Finite valuation of each root minus one rules out triviality. The inertia witnesses therefore certify ramification alongside the idele and order conditions.
- 308–317. Finiteness of normalized β and ε below one activate the strict datum threshold. System evaluation is exact and the tame sum uses s₀r ≤ ε.
- 318–344. Pair indices with exponents 1 through m and sum the repeated finite ceilings into B. The imported selection bound at r/m gives h₀ before any variables or polynomials are chosen.
- 345–357. Substitute (1+X)ʲ−1 in every coordinate. Imported preimages may depend on the index and power, retain valuation at least r/m and recover each original evaluation exactly.
- 358–366. One application to the whole product family gives a shared tuple ζ. Evaluating at ζ−1 cancels the shift to give ζʲ−1 for each test. Separate witnesses would lose the common character.
- 367–396. The CM, place, inertia, torsion level and finite family hypotheses precede one existential Q and ψ. All positive exponents through m must pass with this same pair.
- 397–416. For ε at least one use the half-unit result and monotonicity. Otherwise choose s₀ then r costing at most ε/2. Both finite lists use ceilings β+1, giving h₀ before selecting an eventual level N ≥ h₀.
- 417–435. Join the polynomial and point families by disjoint sum. The prime count and point bounds meet the selection hypotheses. Promote the selected order bound by divisibility of ℓᴺ by ℓʰ⁰.
- 436–456. The point cost and substitution loss sum to ε. Since s₀ ≥ 1 gives r < 1, the imported power estimate upgrades r/m to r for each powered root. Commuting powers with twisting finishes all clauses.
