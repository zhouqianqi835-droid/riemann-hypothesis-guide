## Lib/Weil/Construction/ThetaJets.lean | 1–296

- 1–28. Rational vectors split into scaled real and finite images. The goals are a Schur jet description, opposite real translation and inverse multipliers.
- 29–55. Recall the pointed Hermitian space, vacuum translates and trace-one element. Schur entries act by polynomial differential operators at zero.
- 56–84. Standardness requires positive signs and identity point. The standard space and Hom between two standard spaces satisfy both.
- 85–113. Scale each integrated monomial theta value by a to its degree over the multifactorial. Polynomial induction cancels the factorials and recovers evaluation on P(az).
- 114–142. Count boxes below a height cutoff and apply jets entrywise to the universal Schur matrix. Conjugation maps coefficients and renames variables by the inverse permutation.
- 143–158. The zero coefficient evaluates theta after real vacuum projection.
- 159–180. Real coordinates use the scaled CM embeddings. Finite images are dense coordinatewise by rational density and invertible scaling.
- 181–202. Intersect an open lattice coset with a locally constant translation fiber for finite data. Standardness splits a rational point into its two images.
- 203–227. Evaluate the finite translate at y by orthogonality. Rational quasi-periodicity at y minus the real image reaches the same adelic point with a real cocycle.
- 228–249. Combine vacuum and shift exponents by expanding dot products, proving the negative real shift. Both rational images respect the corresponding scalar embeddings.
- 250–271. For b given by conjugate trace-one embeddings, write the two Hermitian products as a weighted sum S and its conjugate.
- 272–296. The Riemann exponent is half their difference. Identify the real and finite cocycles and use triviality on the rational pair to obtain inverse multipliers.

## Lib/Weil/Construction/ThetaDictionary.lean | 1–626

- 1–23. The dictionary connects rational twisted shifts, duality and finite values to uniqueness of the vacuum theta function for the principal polarization.
- 24–48. Recall scaled images, self-duality of integral finite vectors and the trace-one semicharacter. The standard point has all signs positive.
- 49–78. Build the continuous Hermitian dot product. Real symmetry gives Appell–Humbert data at zero and one nonzero coordinate ensures positive definiteness.
- 79–108. The scale component is nonzero by its conjugate product. Package real images additively and prove injectivity using any infinite place.
- 109–127. Pull back the standard finite lattice along finiteImage. Integral scalars preserve it and inverse scaling transfers to the test vector.
- 128–157. Define twisted rational shifts, the Riemann pairing and phase. Additivity of real images and Appell–Humbert composition give the half-phase law.
- 158–184. Skew symmetry doubles the phase in the commutator. Splitting the rational adelic cocycle yields product one with the finite character.
- 185–210. The Hermitian difference identifies the inverse real cocycle with the half-phase. Squaring removes the half in the finite character.
- 211–238. The phase is biadditive multiplicatively and conjugate scaling is adjoint. Extend rational annihilation by closedness and density to use finite self-duality.
- 239–260. Substitute γ = δ̄γ₀ and y′ = δy for nonzero δ to identify scaled duals. Weight each rational shift by its semicharacter.
- 261–284. In the semicharacter addition law for lattice elements, the extra trace-one product is integral and the remaining cocycle equals the half-phase.
- 285–310. This addition law makes signed shifts compose on the lattice. Theta functions are entire fixed points and the semicharacter is even.
- 311–333. Negating the rational vector gives the canonical multiplier as inverse semicharacter. The normalized translation is therefore the signed shift.
- 334–358. Pure imaginarity of j and the squared scale norm convert the trace-one imaginary part times a squared real coordinate into π times the embedding norm squared.
- 359–374. Sum the coordinate identity in the Riemann pairing for diagonal b. Inverting the multiplier gives exp of minus πi times the total squared norm.
- 375–396. Pair a lattice vector with its negative to square the semicharacter to one. Exponential periodicity proves integrality and evaluates the sign.
- 397–424. Identify the real image with the full rank trivial class lattice for scalar α using a coordinate permutation and multiplication by the real image of ones.
- 425–446. Package entireTheta linearly. Nonvanishing of the Gaussian and determination by real values give injectivity.
- 447–466. Vacuum normalization prevents its image from vanishing. For standard spaces finite rational translation acts by the opposite rational shift.
- 467–491. Evaluate at zero using the negative rational vector. Approximate finite translations exactly on finite data to get equality of value ranges.
- 492–512. Linearity and evenness identify the normalized finite action with signed translation. Vacuum projection and integral invariance give the theta property.
- 513–532. Express real lattice points by rational representatives and replace normalized shifts by signed ones in both directions of theta space membership.
- 533–553. Symmetry and unit modulus supply two Appell–Humbert conditions. Invert the semicharacter addition law and swap the pairing to get the third.
- 554–576. Positivity gives a common multiple carrying the dual into the lattice. Divide a rational representative by that multiple and apply phase self-duality using integral pairings.
- 577–596. Frobenius gives squared dimension equal to the relative index. Dual containment makes this index one and forces dimension one.
- 597–626. For the diagonal trace-one operator the nonzero vacuum theta function spans the resulting line. Scalar closure supplies the converse.

## Lib/Weil/Construction/FourierInversion.lean | 1–492

- 1–22. For integral δ with δδ̄ = N nonzero, Fourier inversion recovers Nʳ times the datum from signed sums. The integrality assertion allows arbitrary spaces.
- 23–48. Recall shifts, phase and vacuum. The sublattice spanning argument uses finite abelian character orthogonality.
- 49–74. Define representatives by unique congruence in K modulo H. Quotient representatives work even for H outside K by intersecting with K.
- 75–98. Locate the unique zero class and count representatives by a quotient bijection. Translation induces an injective finite reindexing for class functions.
- 99–122. For a character trivial on H, a nontrivial value on K forces the sum to vanish by translation. Nonzero relative index supplies finite representatives.
- 123–150. The index of multiplication by N on a free finite lattice is N to its rank. Opposite shifts cancel and trivial commutators preserve theta conditions.
- 151–171. Signed translates by negated representatives depend only on classes. Reindex the differentiable sum to prove invariance and deduce δ nonzero from its norm.
- 172–202. Integrality places L between δ̄L and δ⁻¹L. Multiplication by δ transports the outer relative index to that of NL in L.
- 203–232. Injective real images identify the rank as 2r. Multiplicativity of relative indices gives N²ʳ as the product of the two orders.
- 233–254. Each factor of the nonzero index product supplies a finite representative system for its quotient.
- 255–280. Apply character orthogonality in both variables. Scaled duality detects δ̄L and phase reversal with self-duality detects L.
- 281–296. Sum the phase pairing in both orders. Each order retains one zero class, proving equal cardinalities.
- 297–315. Their product is N²ʳ by the index computation. Injectivity of squaring on naturals gives both orders Nʳ.
- 316–339. Conjugating a signed shift by a rational shift contributes the phase. Reverse summation and use orthogonality to leave the zero class acting trivially.
- 340–367. Duality ensures each shifted function still satisfies the sublattice law. Its signed sum lies on the vacuum line and undoing shifts gives NʳF.
- 368–391. State the standard-space vector identities with the negative finite shift inside the signed sum and positive shifts of the vacuum in reconstruction.
- 392–419. Injectivity transfers both equations from theta functions. Conversely divide the linear combination of translated vacua by Nʳ to produce a finite datum.
- 420–445. Choose both finite families and coefficients, extracting integrality of δy and γ and the exact number of inner summands.
- 446–471. In arbitrary spaces compose finite actions at x. The semicharacter and two cocycle terms add inside one character multiplying the value at x+aⱼ+b.
- 472–492. Character values have finite order and p-adic norm one. The ultrametric sum bound transfers finite-value integrality to the given vacuum multiple.

## Lib/Weil/Construction/CanonicalTheta.lean | 1–227

- 1–23. Transport from signed lines is independent of the matching group element. The target identities concern coordinate change, moving points and orthogonal products.
- 24–48. Recall rational Heisenberg invariance and quotient mean one for a theta functional. Set up a coordinate change over an isometric complex endomorphism.
- 49–72. With σ involutive, compose the coordinate and Weil maps. Intertwining, rational compatibility and vacuum norm verify the transported theta functional.
- 73–96. Proportionality and both mean normalizations force a scalar of modulus one. Landherr provides a matching group element for equal signs.
- 97–122. Unfold the chosen functional using a transporter g₀ back to the signed space. Its composite with the proposed forward transporter preserves rational vectors.
- 123–142. Apply that composite to basis vectors to check rationality columnwise. Rational invariance cancels the choice, fixing translated vacuum values by rank-one products.
- 143–163. Compare two spaces via the same signed space using p and gp. Evaluate both on the inverse p translate and cancel representation factors.
- 164–185. Moving the point by γ transports theta by ω(γ). Equality of rational coordinate maps permits the identity transporter and yields the vacuum product.
- 186–210. For block points and compatible signs, choose transporters separately. Restrict rational coordinates to the two halves and reassemble the block rationality claim.
- 211–227. Compare both bilinear forms on transformed vacuum translates via block equivariance and reindexed line products. Apply vacuum extensionality twice.

## Lib/Adelic/Adeles/Basic.lean | 1–1215

- 1–28. Outline finite adelic topology, place idempotents, continuous base change and fixed points. Integrality uses multiplicative valuation at most one.
- 29–53. Full adeles use one complex factor per infinite place for totally complex fields. The setup also anticipates conjugate completions and primitive roots.
- 54–83. Choose an embedding inducing each infinite place, with the canonical embedding as low priority default. CMType combines that choice with a CM number field.
- 84–113. Introduce height-one primes and finite adeles. Pair the chosen embeddings with the finite algebra map to embed diagonally in full adeles.
- 114–142. Define local fields, valuation rings and residue fields. The prime ideal norm q exceeds one, giving positivity and nonvanishing.
- 143–170. Choose a nonzero uniformizer of valuation exp(−1) by surjectivity. Evaluation is unital and single-place insertion preserves multiplication and addition.
- 171–197. Single adeles vanish elsewhere. Intersect local preimages to define integral adeles and restrict evaluation for residue reduction. Install Borel structures.
- 198–226. Package a commutative ring involution as star. Completion valuations extend field valuations, taking value one on integers outside the prime.
- 227–255. Surjectivity gives continuity of valuation. Prime divisors of a nonzero natural form a finite set. Define place pullback and equality by dense agreement.
- 256–285. For a place over u, uniform continuity extends the field homomorphism to completions. The completion map on embedded elements recovers the original map.
- 286–313. Dense agreement gives the valuation power law with positive ramification index. Thus local maps preserve and reflect integrality and induce equivalent valuations.
- 314–344. A unit logarithm forces ramification index one, available for surjective field maps. Finite prime divisors of the extended ideal bound each place fiber.
- 345–372. Assemble continuous local maps over the cofinite place pullback into adeleMap. Evaluation proves compatibility with field embeddings and gives extension inclusions.
- 373–402. Conjugation acts on CM integers and commutes with CM embeddings by composing with a complex embedding. Its action on primes defines split places.
- 403–423. The primitive 5040th root hypothesis targets special integral elements and splitting above two. Begin inversion under conjugation by passing to a finite order unit.
- 424–443. Torsion conjugation inverts the root. Powers of the integral primitive root give all divisor orders, including a fourth root squaring to −1 and negated by star.
- 444–462. Negate the Gaussian period with exponents 1, 2, 4 modulo seven. The complementary conjugate and geometric sum yield trace one and norm two.
- 463–483. Combine i and ω. Their product differs from its conjugate by i, whose inverse is −i.
- 484–512. The induced map on conjugate completions preserves valuation by surjectivity. Restriction to E gives the conjugate prime valuation identity.
- 513–536. Residue equality means the difference has valuation below one. This tests prime membership for global integers and strict valuation balls are open.
- 537–560. Approximate a local integer first by a locally integral field element, then by a global integer. The ultrametric inequality combines errors and gives surjective reduction.
- 561–586. The quotient by the prime computes residue cardinality q. Completeness, discrete valuation and finite residue give properness and compact local integers.
- 587–612. Count ideals by norm. The restricted product is locally compact, with integral adeles compact as a product image and open by the defining local conditions.
- 613–636. Evaluation is continuous and single insertion factors through adeles integral outside one place. All finite valuation bounds characterize global integrality.
- 637–660. Nonzero naturals are adelic units. Uniform smallness on a compact module subset and recurrence of natural multiples of one in Ô yield a common shrinking scalar.
- 661–677. Openness under unit scaling gives the converse neighborhood test by NÔ. A finite family has a common denominator by compactness.
- 678–696. In y₀+cÔ, differences of two field elements divided by c are integral. Cancel the adelic unit c to identify the quotient.
- 697–720. Component valuation bounds characterize divisibility by c with integral quotient. Assemble local witnesses using the structure map and restrict the global integer algebra map.
- 721–743. Apply Chinese remainders on finitely supported prime powers. For nonzero a choose exponents from its prime multiplicities and approximate each integral component.
- 744–767. Ultrametric bounds turn glued congruences into divisibility by a. Taking a = N in the neighborhood test proves density of global integers in Ô.
- 768–796. The closed E-span contains Ô, so clearing denominators proves strong approximation. Open cosets give additive decomposition and separability with local completeness yields Polishness.
- 797–824. Extend CM conjugation by adeleMap and prove involutivity by density. Its local description shows continuity, diagonal compatibility and integral stability.
- 825–848. Introduce characteristic idempotents, the unit criterion and the permutation of components and residue norms by conjugation.
- 849–873. Evaluate arithmetic componentwise. Applying the evaluation homomorphism to a unit shows each component is nonzero and inversion is local.
- 874–903. Define the integral characteristic adele. Reduction agrees with global reduction on integers and sends a characteristic adele to its zero or one component.
- 904–927. Idempotence and complementary subtraction hold pointwise. Inverse uniformizer powers with finitely supported exponents are units locally almost everywhere, defining an idele.
- 928–950. Multiplication by an indicator tests integrality on its support. Strict valuation detects zero reduction and divisibility of one detects integral units.
- 951–972. Conjugation restricts to Ô and permutes valuations. A quotient bijection preserves q and indicators pull back along star.
- 973–998. Compare components at and away from the conjugate place to transport a single adele. Further map identities will follow by density.
- 999–1022. Place contraction tests membership after the integer map. Dense agreement proves composition and identity for induced adelic maps.
- 1023–1049. Lying over supplies a nonzero prime upstairs. Galois transitivity on primes above a contraction gives an automorphism realizing the desired pullback.
- 1050–1077. Surjective place contraction and local equivalence reflect integrality. CM conjugation commutes with contraction on integers and with adelic maps by density.
- 1078–1107. Lift each place and use injectivity of local field maps to prove adelic injectivity. The resulting inclusion defines the algebra structure.
- 1108–1135. Linear combination over a field basis recovers embedded elements from their coordinates and is continuous. Introduce a trace-dual integrality test for one coordinate.
- 1136–1150. The test is a closed implication, reducing by density to field coordinates. N times the trace of the integral scaled dual product gives that coordinate.
- 1151–1168. For each closed zero neighborhood choose NÔ inside. Pull back integrality of the dual product to control each coordinate and recover the product topology.
- 1169–1187. A uniformly inducing additive map has complete closed range here. That range contains L densely, yielding a homeomorphism and an adelic basis.
- 1188–1215. Included adeles are Galois fixed. For fixed y expand yc with c of trace one and sum its conjugates to recover y from coefficients weighted by field traces.

## Lib/Adelic/Adeles/AdditiveCharacter.lean | 1–495

- 1–28. Specify the trace character with opposite archimedean exponent, local and finite Haar normalizations and the covolume-one claim for totally complex fields.
- 29–54. A fractional ideal parallelotope supplies the first factor of a product domain. The second factor is an additive subgroup of the finite component.
- 55–75. Assume approximation modulo O, its preimage J and a measure-preserving Minkowski identification. Seek a unique translate and volume scaled by the ideal norm.
- 76–100. Transport the fractional ideal basis and its volume. Subtract an approximant a in the second factor, then choose the unique c in J correcting the first, giving c−a.
- 101–128. Begin the character and measure setup. The Fourier character has integer kernel and the target mass of Ô is 2 raised to the number of complex places, divided by the discriminant square root.
- 129–152. Approximation gives a surjection onto the quotient by Ô. Integral traces kill its kernel, allowing descent of the trace character to define ψf.
- 153–179. Multiply ψf by the Fourier character of the negative sum of twice real parts. Normalize local Haar measure to give local integers mass one.
- 180–208. Scale finite Haar measure by the nonzero volÔ and compute the resulting integral mass. Unfold descent to evaluate ψf on field elements.
- 209–230. The zero class proves triviality on Ô. Obtain the product topology and measure instances, including additive Haar measure on full adeles.
- 231–262. Each embedding is the chosen one or its conjugate. Define rational scalars, vectors and matrices as additive ranges under diagonal inclusion.
- 263–291. Define compact containment of a unit-volume domain and discrete lattices with compact probability quotient. Rational vector and matrix membership is entrywise.
- 292–310. For finite products use powers of the domain, product volume and coordinatewise unique representatives.
- 311–336. Steinhaus puts D−D around zero, while uniqueness excludes other image points there. The compact containing set maps onto the quotient.
- 337–351. The orbit sum of the domain indicator has one nonzero term. Unfolding the quotient integral gives mass one and completes the lattice instance.
- 352–373. With no real places, drop the trivial Minkowski factor and reindex complex places. Choose identity or conjugation at each coordinate.
- 374–386. Each linear step preserves volume. At places with unequal embeddings, conjugation gives exactly the chosen embedding.
- 387–411. Apply the product domain lemma to the unit ideal using global integrality and finite approximation. Its archimedean volume is the inverse finite normalization.
- 412–435. Enclose the bounded domain in a positive closed ball times Ô. Multiply volumes and specialize the Minkowski equivalence to the diagonal lattice.
- 436–457. Finite powers supply vector and matrix lattice instances. Injective maps with discrete image escape compact sets along the cofinite filter.
- 458–478. Apply compact-preimage finiteness to the diagonal embedding and its coordinatewise vector extension by injectivity.
- 479–495. Entrywise injectivity yields the matrix case. Self-adjoint elements form the closed fixed locus of continuous star.

## Lib/General/NumberTheory/EmbeddingsAndDifferent.lean | 1–276

- 1–30. Outline derivative tests for the different, CM trace and norm, discriminants under a primitive root assumption and the decomposition into conjugate embeddings.
- 31–61. Factor the vanishing polynomial by the minimal polynomial. For a field generator, conductor times different divides the derivative ideal, whose assumed divisibility forces equality and unit conductor.
- 62–85. A generator of the different cannot vanish. A prime integer in P² forces P to divide the different. Totally complex degree counts each place twice.
- 86–107. Raise the root discriminant to twice the number of places to recover the absolute discriminant. The maximal real subfield is the fixed field of conjugation.
- 108–133. The relative quadratic Galois group consists of identity and conjugation by cardinality. Sum and product give the trace and norm formulas.
- 134–150. For x in the trace dual, express (y−ȳ)x as the trace of xy minus ȳ times the trace of x. Both terms are integral.
- 151–172. With i² = −1, ī = −i and β of trace one, take y = iβ. The unit y−ȳ belongs to the inverse trace dual, making the different trivial.
- 173–193. The primitive 5040th root supplies i and ω. The tower formula with trivial different and quadratic degree gives the squared real-subfield discriminant.
- 194–220. Express volÔ by the root discriminant and place count. Drop the empty complex factor for the maximal real subfield and index its real places by those of E.
- 221–239. Projection and reindexing preserve volume. Restrict each chosen embedding to identify the real coordinate with its real part.
- 240–263. Totally complex embeddings differ from their conjugates. Group products by infinite place into pairs, also deriving the additive version.
- 264–276. Mapping coefficients by the conjugate embedding conjugates the root multiset via splitting over ℂ.

## Lib/General/NumberTheory/LatticeCovolumes.lean | 1–801

- 1–26. For compact open adelic pairs, relate determinant indices to primitive matrices and orthogonal complements. CM applications concern unipotent arithmetic covolumes.
- 27–51. Recall genIndex as inverse Haar modulus on units and the intersection convention for submodule indices. Strict boxes and skew lattices enter later.
- 52–80. Enlarge K′ to the sum of K and the image, pull the relative index back along P, then use containment of D. Nonzero multiples bound divisors.
- 81–103. Build a block left inverse using P and l−lQP. For orthogonal complementary frames choose left inverses of F and n.
- 104–124. Take P = FᴴJ and Q = J⁻¹rᴴ. Matching cardinalities make the block inverse two-sided. Applying its adjoint annihilates the n term and recovers F coefficients.
- 125–145. Conjugation scales the determinant index quadratically. For mutually inverse integral matrices use nnᴴ and integral inverse lᴴl to show invariance.
- 146–161. Assign weights zero and one to the two blocks. Triangular primitive reduction yields zero lower block and invertible diagonal blocks.
- 162–180. For a left invertible m choose a making ma primitive. Its integral left inverse l gives coordinates lmv for every v with mv integral.
- 181–193. A nonzero generalized determinant index makes the augmented Gram matrix invertible. Its first block column recovers a left inverse of F by row projection.
- 194–210. Integral F gives containment of the standard vectors in the saturated domain. The column lattice ratio and positivity identify that index with the inverse determinant index.
- 211–232. Factor one plus a rectangular product around the modified Gram matrix. Expand blocks and use Hermitian symmetry and PQ = 1 to check the first diagonal block.
- 233–246. The projector 1−QP kills Q. Expand both lower blocks and combine all four equations to verify the triangular factorization.
- 247–268. Jacobi’s formula uses unimodular J, integral left invertible F and primitive orthogonal n of complementary size. Saturate F and choose integral left inverses.
- 269–291. Build integral inverse block matrices from P,Q,n and l. In that basis H = J(1+XY) has determinant equal to the modified form on n.
- 292–310. Swap XY and YX in the determinant. Triangular factors contribute the squared determinant index of a and inverse powers of c, canceled using saturation.
- 311–337. Either a left inverse or a nonzero augmented determinant index suffices. Combine the complement spanning result and Jacobi formula under this disjunction.
- 338–357. Pass to isotropic quotients. Taking conjugate transpose proves symmetry of orthogonality for Hermitian forms.
- 358–381. Quotient representatives B and coordinates q must be integral, satisfy qι = 0 and qB = 1, and decompose orthogonal vectors with integral coefficient maps.
- 382–407. Decompose the second argument and discard its isotropic component. Apply Hermitian symmetry to repeat for the first and identify the induced Gram pairing.
- 408–432. With star-stable R, the integral columns of D = J⁻¹qᴴ are orthogonal to ι and dual to B. Thus qD inverts the quotient Gram matrix integrally.
- 433–454. For a left invertible frame of the expected size, triangular primitive reduction preserves orthogonality while replacing ι₀ by ι₀a and y by ι₀z+ye.
- 455–479. Read coordinate equations off the left inverse. The complement lemma supplies coefficients columnwise, uniquely given by multiplying by that inverse.
- 480–500. Assemble the integral basis and both coordinate blocks. Introduce strict fundamental domains requiring exactly one translating element.
- 501–526. Lift an arbitrary torsion class by y₀ and use the zero-class domain after translation. Cancel scaling and use injectivity of real embedding for uniqueness.
- 527–553. The scaled class lattice has a strict measurable domain from a ℤ-basis. Compute volume by counting adelic translates in its product with Ôⁿ.
- 554–581. Combine diagonal t and finite m into an adelic matrix. Infinite coordinates impose domain membership, finite coordinates prescribe the opposite torsion class, giving exactly one point.
- 582–595. Unfold the count over the rational quotient. Split product volume and determinant modulus to obtain the archimedean squared norms divided by genIndex(det m) and volÔⁿ.
- 596–615. Require injective graded coordinates, elementary lifts preserving other coordinates of no higher degree, and additive translation when lower coordinates vanish.
- 616–643. Correct coordinates in ascending degree. For two solutions write their ratio as δ and use strict domain uniqueness by degree induction to force every coordinate of δ to vanish.
- 644–667. Map skew integers to their scaled imaginary coordinates. A purely imaginary integral square root of −1 allows comparison with the real-subfield lattice.
- 668–684. Divide skew s by the unit ι. The quotient is conjugation fixed, hence an integer of the real subfield. Conversely multiplying by ι produces the desired imaginary coordinates.
- 685–714. Under the primitive root and nonzero scaling assumptions, each embedding of ι is ±i. Transport the real-subfield lattice basis through the volume-preserving map and signed scaling.
- 715–739. The absolute determinant contributes the product of absolute scales. The discriminant square gives the fourth root of the CM discriminant magnitude, and span identification proves strictness.
- 740–764. Product basis domains are products coordinatewise. The complex basis 1,i has unit area by the orthonormal parallelepiped formula.
- 765–784. Given unit reference volume and an integral Euclidean pairing, reindex a lattice basis and take its nonsingular coordinate matrix M.
- 785–801. The determinant of MᵀM is a positive integer, bounding |det M| below by one. Change of basis yields a finite measurable domain of at least that mass.

## Lib/General/Analysis/FiniteFourier.lean | 1–260

- 1–25. Set out finite ring Fourier analysis with primitive additive characters, trace orthogonality, inversion and determinant Gauss sums.
- 26–55. Prove the character sum-to-product law by induction. Self-duality and the stated kernel make ψ(gx) constant on quotient fibers.
- 56–78. Lift representatives to prove additivity. A trivial multiple forces gx into the self-dual subring, so its residue vanishes. Package the two quotient assumptions together.
- 79–96. Define the unnormalized trace transform and require a multiplicative character to detect some unit 1+ca for every nonzero a.
- 97–118. Factor the vector sum into coordinate character sums using primitivity. Vectorizing the transposed coefficient matrix converts trace orthogonality to the dot-product case.
- 119–142. In the iterated transform cyclically reorder the trace, combine characters and exchange sums. Only v = −y survives with matrix cardinality.
- 143–163. Transform the reflected normalized function to obtain expansion coefficients. State inverse determinant covariance under left equivariance, allowing any additive character.
- 164–192. Reindex by invertible left multiplication. At a nonunit a nonzero annihilator yields a rank-one stabilizer with nontrivial determinant character, forcing vanishing. Units follow by inversion.
- 193–211. Conjugation inverts χ and negates the additive argument. With both characters primitive, double transformation at −1 gives the conjugated Gauss sum identity.
- 212–235. Combine the two identities and specialize the proposed constant to the determinant character transform at identity.
- 236–260. Applying inversion to χ composed with determinant yields |γ|² = |R|^(n²). Cancel its nonzero conjugate to get the transform γχ⁻¹(det y)S(1).

## Lib/General/Groups/BesselGroups.lean | 1–307

- 1–30. Describe a hyperbolic split basis, its middle form and the Bessel frame. Levels determine triangular groups and the local Levi and parahoric constructions.
- 31–57. Shape fixes the hyperbolic plane count and a finite middle index set κ with distinguished k₀. Prepare dependent matrix families.
- 58–83. Multiply entries across factors for the Kronecker product. Finite distributivity proves multiplicativity, and identity and scalar maps commute. The wave exponential has unit norm.
- 84–107. Use a three-block disjoint union with κ plus z in the middle. The frame ends at z and has ϱ+1 positions.
- 108–128. Record middle and total ranks. The level increases through the first block, stays at ϱ in the middle, then takes values 2ϱ−i on dual vectors.
- 129–147. Identity off-diagonal blocks pair hyperbolic directions. Append z to the first block for the frame and define the middle form with last entry −N.
- 148–170. Block upper triangular units form a parabolic. In a same-level product all terms through a different level vanish, giving a diagonal-block homomorphism.
- 171–196. For a splitting relation, prove identity agreement survives division. A two-level parabolic forces inverse entries to vanish wherever comparing the numerator rows cannot suffice.
- 197–225. Unitriangularity fixes entries on and below block diagonals. In triangular conjugation all surviving summands there use identity entries by the level inequalities.
- 226–250. Unit diagonal blocks imply determinant one by block triangularity. Define leading principal minors and single-coordinate scaling.
- 251–268. Extract image columns and the Gram pairing against the original frame. Restrict the split-form unitary matrix to frame rows and columns.
- 269–287. Intersect the level unitriangular group with the unitary group to get Bessel U. Fixing frame columns cuts out the subgroup U₀.
- 288–307. Unequal labels force zero entries in the Levi. The parahoric pulls the reverse-order parabolic back by residue reduction.

## Lib/General/LinearAlgebra/IntegralLattices.lean | 1–838

- 1–26. Valuation pairs allow divisibility after splitting by an integral idempotent. Diagonalization supports the transpose double-coset argument and later lattice constructions.
- 27–51. Recall integral GL, Hecke functions and fixed vectors. Commutativity concerns valuation subrings of fields, while valuation pairs also support Hermitian lattice arguments.
- 52–82. Extend a section onto the range to obtain a generalized inverse over a field. Assemble column preimages into a matrix factorization.
- 83–107. The correction 1−bx maps into the kernel of x. Under the kernel containment hypothesis it factors through y, giving ye+bx = 1.
- 108–130. A valuation pair requires an idempotent combination generating both cyclic spans. In a valuation subring ordinary divisibility chooses zero or one.
- 131–158. Pass the property to the top subring. Cutting a matrix by e and filling with identity gives a GL homomorphism, preserving the identity unitary group for self-adjoint e.
- 159–190. Patch both row and column changes using the same integral idempotent. Vanishing mixed products show the resulting pivot span dominates both original spans.
- 191–213. Swaps put any entry at the pivot. Directedness over finitely many swaps supplies a common pivot dividing every transformed entry by linearity.
- 214–232. After subtracting pivot-row multiples, assume the complementary block diagonalizes. Reindex into pivot and complement and construct two triangular invertible factors.
- 233–252. Multiplying the reindexed blocks recovers pivot, row and column directly. The final block adds back the subtracted rank-one term.
- 253–279. Induct on matrix size, choose the divisible pivot, factor the reduced block and undo the initial transformations. No ordering of diagonal divisors is asserted.
- 280–308. Inverse transpose defines a group automorphism preserving integral GL because transpose preserves entrywise integrality in both matrix and inverse.
- 309–336. In a Smith decomposition kdl, take l⁻¹kᵀ to relate gᵀ to g by integral factors. Introduce the invariant semilinear pairing for adjoints.
- 337–361. Inverse transpose sends g into the inverse double coset. Move group elements across the pairing and remove integral factors using the two fixed vectors.
- 362–380. Pull back the representative sum by inverse transpose to prove finite support and the adjoint formula. Double invariance also gives transpose invariance.
- 381–396. For arbitrary K, restrict the convolution to the finite support of its first factor. The Hecke product formula then applies on fixed vectors.
- 397–416. For valuation subrings reduce commutativity to equality of convolutions at x. Choose the integral element b expressing the transpose double-coset relation there.
- 417–435. Reindex cosets by q ↦ xb times inverse transpose of q. Absorb the representative correction in K and use transpose invariance to exchange convolution factors.
- 436–450. Introduce adelic pairs and the matrix parameters for indices, column lattices and unitary levels.
- 451–476. Require integral entries for vectors and matrices. Relative additive index computes the submodule index, and integral matrices admit addition, subtraction and integral scaling.
- 477–504. Transposition, identity, matrix products and action on integral vectors preserve integrality. Membership in the span of a unit is tested by inverse multiplication.
- 505–531. An adelic pair combines star stability, openness, compactness, valuation splitting, skew and trace-one elements and a norm of −1. Define denominator, image and preimage lattices.
- 532–556. Express principal unitary level through integral GL and scaled difference from identity. Separate Hermitian invertibility over A from integral unimodularity over R.
- 557–583. Introduce the congruence criterion for unimodular forms. Integral GL membership gives integrality of both the matrix and its inverse.
- 584–612. Integral changes reflect vector integrality, and star stability preserves adjoints. Conjugating the scaled difference by level-one elements proves normalization.
- 613–639. Unpack Bessel U as entry constraints by levels. Adding hyperbolic planes preserves inverse pairs because the outside blocks swap twice.
- 640–666. Split Gram entries preserve integrality. Level one equals integral isometries. Unimodularity yields integral entries, unit determinant and integral inverse.
- 667–683. For integral level u, recover x from the scaled difference. The isometry identity writes its inverse as J⁻¹xᴴJ, integral by star stability.
- 684–701. Build the split inverse from the inverse middle form. Integral entries and blockwise Hermitian symmetry extend unimodularity across hyperbolic planes.
- 702–726. Pull a matrix function back entrywise through π on integral matrices and extend by zero, obtaining a complex-linear map.
- 727–753. Compute the lift on integral and nonintegral inputs. Integral vectors form an open finite product when R is open. Column combinations establish the lattice containment test.
- 754–779. Multiplying both sides by integral inverses reflects integrality. Hence the lift intertwines left and right changes of basis through a ring homomorphism, including the vanishing case.
- 780–803. Standard basis vectors witness column membership. Introduce the common-vector correction problem for two flags using annihilators.
- 804–822. Form the image of supported coefficient pairs under (u,v) ↦ P′u−Pv. If PX−P′Y lies outside, choose a separating functional.
- 823–838. Represent that functional by a row annihilating both selected column sets, contradicting the hypothesis. Add supported preimages to X and Y to equalize their images.

## Lib/General/LinearAlgebra/GramDeterminant.lean | 1–139

- 1–30. Outline basis extension, squared volume scaling of Gram determinants, an ultrametric determinant bound and positive semidefinite form inequalities.
- 31–50. Lift a basis from images of the spanning set modulo the independent family. Quotient independence combines the families and the dimension formula counts them.
- 51–72. Send a Euclidean orthonormal basis to x via X. Both Gram determinants are squared norm determinants, so equal dimensions permit multiplicativity under composition.
- 73–93. Identify transformed inner products as entries of a matrix product. After embedding in an ultrametric field the determinant expansion stays integral, bounding the product of determinant norms.
- 94–112. Define formGram by Hermitian pairings. Express it as conjugate transpose times G times the column matrix to preserve positive semidefiniteness.
- 113–139. Hadamard bounds the determinant by exp(nh) from diagonal estimates. The joint Gram matrix of two families yields the squared mixed determinant bound via its blocks.

## Lib/Adelic/Witt/IwasawaDecomposition.lean | 1–657

- 1–29. The goals are splittings of rational isotropic frames, parametrization of the radical center and two adelic Iwasawa factorizations with compact or adapted factors.
- 30–53. Recall the signed form and parabolic. Finite Witt extension here uses primitive identity-form frames and a primitive 5040th root. At infinity use the two sign components.
- 54–83. Take the product of compact unitary intersections at infinity with the finite standard level. Compactness follows by products.
- 84–104. Membership in maxCompact is equivalent to orthonormal columns at every infinite place and integral finite entries by evaluating the adelic matrix.
- 105–123. Isotropy rewrites XᴴX using a diagonal supported on either chosen sign. Rank inequalities bound frame rank by that sign count.
- 124–144. Embed the index set into each sign fiber. Disjointness gives a single injection whose finite complement supplies the leftover signed coordinates.
- 145–168. Evaluate the standard-coordinate frame and its left inverse at one infinite place. Full column rank and the transported zero Gram identity give both sign bounds.
- 169–196. Reorder coordinates into hyperbolic signs and a residual signed space. Landherr gives a rational isometry whose column blocks have the Gram relations for a splitting.
- 197–220. Move the entire splitting by Witt extension matching its isotropic frame to k. Then pose the dimension test from spanning the perpendicular by k and i.
- 221–248. Subtract the l component to land in the perpendicular. The three projection terms then sum to identity on all vectors. Cyclic traces give the dimension count.
- 249–276. Given the exact perpendicular and middle isometry, start with J⁻¹Lᴴ dual to k and subtract its middle projection, preserving duality.
- 277–294. Subtract k times half the self-pairing of e. The two cross terms cancel that pairing, leaving an isotropic dual l. Apply the dimension test to assemble the splitting.
- 295–318. Fix dual adelic frames with a middle embedding for the stabilizer, radical and Levi constructions. Begin comparing adapted elements.
- 319–342. For two adapted frames at the same t the standard Gram Q squares to identity. Hence QM′ᴴε inverts M′ and expresses g⁻¹g′ via the other frame.
- 343–367. The hyperbolic block and the adjoint frame remain orthonormal and integral, giving compact membership. Right compact multiplication preserves adaptation by left action on frames.
- 368–384. Parametrize the radical center additively using the scalar −2j. Skew conjugation cancels the normalization to leave 1+k(M−Mᴴ)kᴴε.
- 385–411. The frame relation gk = kc and isometry imply its adjoint counterpart. Conjugation changes M to cMcᴴ and rational matrices give rational radical points.
- 412–441. Establish continuity and define central Fourier coefficients as quotient means. The componentwise Iwasawa lemma assumes triangular normalization and Witt transitivity on normalized isotropic frames.
- 442–459. Normalize k and u⁻¹k by triangular b₁ and bᵤ. A Witt transporter κ gives uκ acting through bᵤb₁⁻¹.
- 460–484. For an orthonormal complex isotropic frame, adding or subtracting the signed Gram identity from the ordinary one proves each sign block has Gram ½.
- 485–507. Apply Witt separately on the two sign blocks. Their reindexed block diagonal is unitary and commutes with the sign matrix, hence is compact.
- 508–530. Sum over sign fibers to check the block matrix sends each row of A to B. Set up the adelic frame action with triangular change of basis.
- 531–559. Use Gram–Schmidt and compact Witt at infinity, primitive reduction and integral Witt at finite places. Glue matrix identities and triangular vanishing componentwise.
- 560–584. To preserve trivial components, choose a support idempotent using the conjugation-stable set of finite places with nonidentity components. Replace the compact element by identity elsewhere.
- 585–603. The new product is the idempotent cut of gκ. Cut b with the same idempotent to retain triangularity and the frame equation.
- 604–624. Decompose the resulting frame stabilizer into radical and Levi. Equality of underlying matrices identifies its Levi GL component with the triangular b.
- 625–642. For an adapted final factor, compactly translate g and an adapted h₁ into the stabilizer. Invert the second frame equation.
- 643–657. Factor the ratio of stabilizing elements into radical and Levi, absorbing κ₁κ⁻¹ into the adapted element by compact stability.

## Lib/SiegelWeil/Formula/StrongApproximation.lean | 1–228

- 1–25. The equal-rank constancy argument assumes automorphy, level on and away from a nonempty place set, and a conditional torus hypothesis. Opposite radicals lead to rational Levi invariance.
- 26–49. Recall the split plane Levi and radical formulas. The conclusion concerns a continuous function under these extra hypotheses, a limited strong approximation statement.
- 50–77. Assume radical invariance for every splitting with this complement. Convert the rational quasi-reflection vector to adelic coordinates, retaining the prescribed norm σ+σ̄.
- 78–103. Compose two opposite radical elements around one ordinary radical element. Scalar identities show action by −jσ on the line and identify the middle block with the reflection.
- 104–126. Restriction to conjugate-closed finite components preserves radical elements, so the Levi component fixes D there. Project the associated stabilizer to the rational middle group.
- 127–146. The projected subgroup contains all quasi-reflections. Witt applied to identity and γ puts each rational isometry in it, giving a torus lift.
- 147–175. For a continuous rationally invariant D impose the two right levels and torus independence on the Levi after radical invariance. Right support implies agreement off S and its conjugates suffices.
- 176–195. Dense radical parameters are rational up to supported additions. Continuity and rational invariance yield full radical invariance. Apply the torus hypothesis and compute the restricted Levi.
- 196–214. Weak approximation on the complement reduces finite restrictions to rational isometries, with the extra torus factor ignored. Approximate in W and decompose the finite remainder by Iwasawa.
- 215–228. A standard-level correction agrees with κ on exceptional components and k⁻¹ elsewhere. Split it across both right levels, remove the radical and invoke the restricted Levi value.

## Lib/SiegelWeil/Formula/WeilRange.lean | 1–826

- 1–25. For split S of rank 2p and T of rank greater than 2p, dyadic Siegel sets and uniform summability of normalized zero terms support the theta mean formula.
- 26–54. Recall complete splittings, Levi and radical actions and mixed evaluation at zero. The convergent-range setting includes finite unimodularity and CM Weil data.
- 55–82. Levi conjugation carries the radical parameter b to abaᴴ. Seek a normal form with compact radical and remainder while preserving the prescribed rational Lagrangian.
- 83–103. Use a compact rational matrix cover and the compact profile basis set. Continuity of the Levi map and maximal compactness give a compact product Ω.
- 104–120. Iwasawa leaves no middle component. Choose a rational basis and translate the conjugated unipotent parameter into its compact cover. Cancellation verifies the new rational frame action.
- 121–142. For nonnegative Siegel exponents invoke Mahler reduction, then preselect isotropic frame coefficients indexed by the omitted columns and the finite Gram possibilities.
- 143–161. Finite unions of continuous images bound frame entries. Choose thresholds forcing sufficiently scaled rational entries to vanish and apply the dual basis criterion at g.
- 162–182. The selected columns are isotropic. Choose a Lagrangian orthogonal to them so dual projection fixes its frame. This witnesses the left inverse and isotropy required of the preselection.
- 183–197. Apply rational Witt to the selected projected frame WDR and use the compact normal form. The inverse rational transporter sends it to k times an invertible y.
- 198–215. A row of y cannot vanish. The compact entry thresholds therefore bound x above. Write −c−x as natural exponents and absorb the fixed torus factor into the compact set.
- 216–244. Sum first over exponent fibers. The growth bound and decay combine into coordinate geometric series with ratio (2^(2|p|)/2^k)^d below one for d nonzero and k > 2|p|.
- 245–265. No transformed frame column vanishes since the dual pairing is identity. Introduce the identification of a moved Lagrangian from an orthogonal frame.
- 266–289. Cancel invertible y to show δk orthogonal to L. Self-orthogonality and maximality give equality, needed for the uniform zero-term bound.
- 290–309. Choose normal forms at identity for all Lagrangians. Compact sets of column entries provide lower thresholds for the torus exponents.
- 310–331. Nonvanishing columns force x = d+t with t natural. Form compact K and bound operator norms, rational differences in K⁻¹K and scaled Hermitian matrix counts.
- 332–342. Recover the rational frame equation by diagonal injectivity. Begin choosing rational unipotent corrections after scaling by t.
- 343–368. The rational correction puts the adjusted element in K. Within a t fiber inject L into the Hermitian part b+bᴴ paired with a rational difference in K⁻¹K, giving the growth bound.
- 369–391. Sum the geometric majorant and pass to real norms. A transported zero term acquires the dyadic determinant factor under the Levi, so the compact estimate gives uniform decay.
- 392–416. Plan to annihilate the difference functional by rank induction, decay along each torus coordinate and a Siegel-set bound in the cusp.
- 417–433. For a splitting along column ι, extract the corresponding dual coordinate row of the Levi identity. It scales by the conjugate inverse dyadic factor.
- 434–462. Compare the smaller theta after the line zero term with full theta uniformly on compact data. In Weil’s range an integrable majorant B controls normalized theta.
- 463–485. Over a compact rational cover and compact data, form the supremum norm of Heisenberg translation errors. Continuity, vanishing at zero and a 2R bound control its product with B.
- 486–503. Dominated convergence gives small integrated modulus near zero. Choose nonzero M by the finite neighborhood basis and let the infinite scalar M/2ʲ tend to zero.
- 504–526. Commute the target action with the zero term and bound the mean by a convex closed ball. Divide representatives by M and shift rationally into the compact cover using periodicity.
- 527–548. Move the translation past both actions and apply B times the modulus. For L missing the chosen column, seek decay on bounded sets with nonzero target rank.
- 549–565. Extend the dual coordinate map from L to kill the omitted vector. This gives an adelic left inverse for its splitting with one zero column on the original frame.
- 566–585. Replace xι by zero without changing the matrix product. The resulting exponent difference gives a denominator growing with xι, proving uniform vanishing.
- 586–609. Assume rational invariance, compact-uniform cusp decay and absolute summability. Seek a bound on the functional minus the sum of vacuum zero-term norms.
- 610–633. Scale compact translates by the reciprocal positive vacuum term. Decay makes the exceptional exponent set finite and its product with the compact remainder gives a uniform bound.
- 634–658. Ignore the rational action on ℓ and reindex the Lagrangians. Outside the exceptional set torus normalization bounds ℓ by a single translated vacuum term, hence by the sum.
- 659–681. Identify complement Lagrangians with those containing the chosen column and compose their zero terms. The induction step compares the two sides along that coordinate.
- 682–708. Apply the complement formula via the equivalence. The contribution through the line, multiplied by quotient mass, equals the smaller theta integral.
- 709–731. Split the discrepancy into the integral difference and the terms missing the line. Dominated convergence with the summable operator bound kills the latter, and the former already tends to zero.
- 732–756. At x = 0 the majorant proves theta integrability. The main theorem in rank above 2p combines norm summability with equality of the theta mean and zero-term sum.
- 757–780. Induct strongly on source rank. Specialize the uniform bound at zero, evaluate the continuous operator series and subtract the strong integral from the mass-weighted sum.
- 781–802. Evaluate ℓ pointwise. The zero-rank case has one Lagrangian. Otherwise split off the nonzero isotropic column chosen for the cusp limit.
- 803–826. The complement inherits a Lagrangian and the induction hypothesis. Target invariance and rational source invariance follow from the theta integral and reindexing. The cusp bound yields ℓ = 0.

## Lib/SiegelWeil/Mass.lean | 1–463

- 1–28. Mass weights definite double cosets by reciprocal automorphism order. Compare consecutive ranks by norm-one counts and control character integrals via finite-index ideals.
- 29–55. Recall the standard definite lattice and the class orbit argument. The finite Gauss calculation groups characters by conductor to bound local densities simultaneously.
- 56–78. Rational unitary points are detected entrywise. Lift entries and use injectivity to recover the unitary matrix. Introduce basis-independent mass comparison.
- 79–97. Reindex by Fin of the rank, identifying rational and integral subgroups. Apply the orbit count on a singleton for the constant class sum.
- 98–123. Mass is positive. Norm-one lattice vectors are rational with integral inverse translate. Their one-column Gram matrices allow Witt transitivity over E.
- 124–146. A primitive 5040th root gives the integral Witt version. Describe the adelic image as intersection of the rational last-vector orbit and the translated integral orbit.
- 147–172. Apply rational Witt to y and integral Witt to g⁻¹y. Conversely last columns of the two orbit representatives give norm one and integrality.
- 173–192. For rank j+1, diagonal injectivity identifies the vector count with that orbit intersection’s cardinality.
- 193–214. Fixing the final basis vector identifies the stabilizer with diag(a,1). Rational and integral subgroups pull back to rank j, giving its mass by the orbit formula.
- 215–239. Define idealZeta by inverse powers of finite positive quotient cardinalities. A positive power bounded by 1+2⁻ᵉ bounds its base by two.
- 240–265. A finite zeta bound forces countably many finite-index ideals. Restrict covering sets to where the pointwise inequality holds, bound each integral by its supremum times measure and sum.
- 266–288. Write the standard lattice as a product. The kernel annihilating all integral arguments is open because it contains the preimage of Ô under multiplication by b.
- 289–313. Intersect the kernel with Ô to form the conductor ideal, of finite index by compactness. Set up the squared Gauss bound for self-adjoint b.
- 314–336. Translate one component by a conjugated integer. A nonzero autocorrelation forces every resulting character factor to be one, restricting differences to the kernel product.
- 337–358. Fubini and translation give the squared integral as integrated autocorrelation. Unit modulus and the kernel volume-index identity bound it by the two product volumes.
- 359–381. For ζ(μ) ≤ 2 and rank at least 2(μ+1), cover each conductor class by codifferent cosets indexed by characters of the finite quotient.
- 382–403. Descend the character modulo the conductor. Equal restrictions differ by the codifferent and each such coset has mass one, bounding total measure by the index.
- 404–418. Square the desired bound to invoke the rank estimate. One power of the index absorbs the coset cost and μ powers remain for zeta summation.
- 419–440. For σ = u+v+4 compare to the trivial Euler product. Contraction of finite-index ideals is injective and preserves index by the quotient bijection.
- 441–463. Dominate by the Euler sum and bound its logarithm. Clearing denominators under n times the field degree ≤ 2ᵛ gives the exponent bound log(1+2⁻ᵘ), proving the nth power estimate.

## Lib/SiegelWeil/NeighbourLattices.lean | 1–696

- 1–24. A one-place pole with integral norm defines a neighbour. A supported reflection takes it into L, reducing the intersection index toward the standard lattice at split or inert places.
- 25–50. Neighbours sharing a residue line are indexed further by polar residues. The squared finite multiplier records the index used for one step.
- 51–75. An adele supported at w needs only its local valuation test. Multiplication by the singleton idempotent extracts that component.
- 76–100. Single integral coordinates lie in L and evaluation expands the Hermitian pairing locally. A neighbour vector has one-place support, at most simple poles, an actual pole and integral norm.
- 101–123. MapsNeighbour tests the integral kernel of pairing with x and x itself. Polar residues reduce uniformizer multiples, restricted for neighbour parameters to supported elements of integral trace.
- 124–148. A simple pole becomes integral after uniformizer multiplication. Discreteness gives vanishing polar residue exactly for integral inputs, and local integral combinations preserve the pole bound.
- 149–177. Apply residue linearity after clearing a pole. Proportional or equal polar residues are equivalent to integrality of the corresponding difference.
- 178–202. At split places the conjugate vanishes at w so only zero residue occurs. If y−ȳ has integral inverse, trace identities recover integral t from integral s+yt and integral traces.
- 203–226. Equal polar residues of s+yt and s′+yt′ force their difference integral using support. Apply the trace argument to differences to recover equal t residues.
- 227–244. A primitive root supplies y with y−ȳ a unit. Choose supported representatives of all admissible residues and reduce y locally.
- 245–265. Inject pairs by adding the first residue to y times the second. Recover the second by the trace argument and cancel it to obtain the square-root bound.
- 266–286. A genuine pole gives a nonzero residue vector defining a projective line. Scaling at w by a local unit preserves all neighbour conditions.
- 287–308. Lift the projective proportionality scalar to a local unit. The polar difference criterion gives congruence modulo L. The pairing b*(x−b) vanishes away from w.
- 309–331. Bound b*z at w for integral z by considering the conjugate place. A genuine pole of x forces congruent integral multiples of x to have equal coefficient residues.
- 332–360. Adding integral t preserves the pole at coordinate k. Patch its local reciprocal with the assumed integral inverse of t elsewhere, obtaining integral c with cx integral.
- 361–388. For P = uuᴴ the relation P² = ⟨u,u⟩P and the scalar trace condition ensure that 1−cP is unitary.
- 389–411. Check support and action of the quasi-reflection entrywise. Begin solving a prescribed trace N with an integral inverse away from its support by adjoining a skew unit.
- 412–437. Take t = c₀N+i with inverse −i off w. For a neighbour, choose y at the conjugate place extracting the pole coordinate at w by pairing.
- 438–460. The norm sum of x and y is self-adjoint and supported at w. Choose its trace preimage t, then invert xₖ+t to produce c satisfying the reflection condition.
- 461–486. Support of x+y gives the required local reflection. Rewrite the images of kernel vectors and of x as integral combinations involving cx and y.
- 487–505. A reflection serving a local unit multiple serves x. Transfer pairing integrality by conjugate scaling and reverse the scaling on x using its support.
- 506–530. For x−b integral, expand the trace of b*(x−b) as a difference of three integral norms. This supplies the parameter for comparing two lifts of the same residue.
- 531–551. Matching polar residues imply b*(x₂−x₁) integral and then x₁*(x₂−x₁) integral. Transfer the kernel condition and add the translated difference to the image of x₁.
- 552–575. Index supported isometries by projective lines and allowed residues. Choose a base neighbour on each occurring line and a dummy zero otherwise.
- 576–597. One reflection serves each occupied pair, identity the others. Normalize x by a local unit to match the base and undo scaling after applying the family property.
- 598–620. Outside standard level choose a nonintegral column and a component of maximal valuation. Scale locally by its inverse times the inverse uniformizer using an integral input z.
- 621–638. Component valuations give the simple pole bound with equality at the maximum. The pole excludes a trivial local action and unitarity gives integral norm.
- 639–660. Define H and K by intersecting L with the inverse images under γ and ργ respectively. Their indices in L are the squared multiplier norms.
- 661–680. Unitarity and the neighbour mapping imply H ≤ K. Index multiplication and nonvanishing give a finite quotient. Lift residues to integral multiples of z inside K.
- 681–696. Equality of quotient classes forces the coefficient residues equal by the pole of γz. Thus K/H has at least q elements and the index tower gives the one-step inequality.

## Lib/SiegelWeil/UnramifiedSeries/VacuumCoefficients.lean | 1–664

- 1–26. Introduce vacuum coefficients, multiplicativity across disjoint supports and a weighted descent through neighbours. Total step weight at most one third controls coefficient mass.
- 27–55. Recall local and global levels, conjugate-closed support, multiplier index, determinant character and the right translation convention.
- 56–82. Integral factors preserve the finite multiplier and disjoint support makes it multiplicative. Invert the determinant character times the Mth multiplier power and choose supported representatives.
- 83–105. The component cut agrees on A, proving representation of the coset. An open local level yields a countable discrete quotient. Define unramifiedness on supported integral elements.
- 106–131. Trivial tame characters on the conjugate closure suffice. Integral bi-invariance of the multiplier and determinant triviality imply coefficient bi-invariance and value one there.
- 132–152. Products with disjoint components have multiplicative coefficients. The Rallis series sums weighted right translates over local-level cosets, defaulting to zero without summability.
- 153–178. For supported points the coset difference is integral precisely for equal local cosets. This supplies the correction between a point and its chosen representative.
- 179–203. Remove the correction with unramifiedness and right level. The norm ignores the circle character, and the multiplier alone is unchanged by the representative correction.
- 204–225. The identity coset coefficient has norm one. Set up a truncated series recurrence assuming injective moves and some weighted descent at each other point.
- 226–252. Choose a decreasing step and inject each nonbase point into the pair of step and image. Bound the truncated terms and sum over the product after separating the base.
- 253–279. A bound B satisfying the recurrence bounds every truncation inductively. Each finite partial sum fits below one height cutoff, controlling the full supremum.
- 280–302. Disjointness of A₂ from the conjugate closure of A₁ implies each supported subgroup is trivial on the other set.
- 303–321. Test local integrality of the inverse product times g separately at the two sets. The factor supported elsewhere disappears at each test.
- 322–349. The product of representatives induces a bijection from paired cosets to union cosets. At every place one component is identity, so coefficients multiply.
- 350–374. Multiply the nonnegative summable norm families and transfer through the coset bijection. The product representative has the correct multiplier because its support lies in the union closure.
- 375–395. Reduce an integral square root of −1 and a primitive cube root with its geometric relation. Their equations will exclude residue sizes two and three.
- 396–420. Use the finite field power identity and characteristic to rule out q = 2,3. A step pairs a projective line and residue, with each weighted by q^(−M/2).
- 421–441. Weights are nonnegative. The projective cardinality formula bounds the line count by q^|n|/(q−1).
- 442–465. For M > 2|n| the denominator absorbs q^|n|√q. The remaining numerator counts residues, at most one at split places.
- 466–490. The general square-root residue bound gives 1/(q−1). At split places q ≥ 4 improves the estimate to one sixth.
- 491–512. Sum over the conjugate pair, counting fixed places once, to get at most one third. Relax the general estimate to 2/q.
- 513–538. Split weights are bounded by 2q^(−3/2). At nonsplit places q is composite, so its least prime factor squared gives a lower bound for q.
- 539–556. Combine summability of the ideal norm power with the bounded inverse-square sum over least factors. Compare separately by splitting type.
- 557–579. Choose a supported family of isometries indexed by neighbour steps at each place. The desired action lowers the representative multiplier square by a residue-field factor.
- 580–604. A nonidentity coset representative is nonintegral. Find its neighbour vector within the allowed support, apply the family and use representative invariance for the index inequality.
- 605–627. Taking positive square roots and inverse powers gives coefficient decay. Target the geometric bound 3/2 when summed place weights are at most one third.
- 628–653. Use the lattice relative index as height and sum step costs fiberwise. Since q exceeds one and multipliers never vanish, the chosen step strictly decreases height and bounds the coefficient.
- 654–664. The identity term is one and the weighted recurrence preserves 3/2. Injective coset actions permit the walk estimate.

## Lib/SiegelWeil/UnramifiedSeries/RallisSeries.lean | 1–670

- 1–22. Introduces the series of weighted right translates on finite cosets. The rank inequality gives absolute summability, while injectivity also needs the determinant character unramified and the input fixed on supported integral points.
- 23–46. Counts neighbour steps to bound the nonidentity contribution by a geometric tail. Single conjugacy orbits and the complement of a finite set each have weight at most one third.
- 47–73. Locates the unramified contribution to the inner product formula and distinguishes the later rank one evaluation. Fixes the finite index types, sign data and character.
- 74–100. States induction from small weight sets and unions disjoint up to conjugation. Summability gives a finite exceptional set with uniformly small complementary weight.
- 101–126. Inducts on that finset, cutting A along the orbit of w. Conjugation stability controls both closure inclusions, so the singleton bound and induction give the two pieces.
- 127–152. Applies the induction to absolute summability using the earlier union lemma and finite extended sum bound. A constant multiple of the summable majorant gives uniform convergence on bounded inputs.
- 153–179. Bounds the series by the coefficient norm sum times the input bound. Uniform limits preserve continuity and associativity gives left translation compatibility even without convergence.
- 180–204. Right translates trivial at A commute with supported coset representatives. To keep a general integral stabilizer the proof separates its supported and trivial factors.
- 205–229. Integrality puts the supported factor in the given level, so the remaining factor fixes y. Unramified coefficient invariance and representative independence reduce the sum to a permutation of cosets.
- 230–256. Preserves subgroups between the supported integral points and local level. For termwise integration, bounded measurability and an integrable scalar weight give integrability of each term.
- 257–285. Sums the integral norms by comparison with the coefficient majorant and uses countability of the quotient. Commuting real and finite translates then moves real convolution through the series.
- 286–306. Takes the scalar weight to be the conjugate of an integrable first argument and the map to be right multiplication. This gives the translated Petersson product as a coset sum.
- 307–332. Proves automorphy via continuity, rational left invariance and the intersection of an existing open level with the local level. States the additional boundedness and convolution requirements for forms.
- 333–358. Uses the norm estimate and real convolution identity to preserve the form type, then packages the resulting function as a form at the same intermediate level.
- 359–379. Sets up multiplicativity for disjoint conjugate supports using the equivalence from pairs of cosets to union cosets and a summable translated majorant.
- 380–400. Replaces the union representative by the product, factors the coefficient and rewrites the product sum as an iterated sum. Introduces the small weight tail estimate.
- 401–420. Converts the extended bound of three halves to a real bound. The trivial coset contributes one, leaving at most one half off that coset.
- 421–444. Sets up injectivity under the small weight hypothesis. Boundedness supplies a finite supremum C for the pointwise norms.
- 445–461. Representative independence identifies the trivial term with y. Its cancellation by the remaining sum gives a pointwise bound C/2, forcing C and y to vanish.
- 462–484. Disjoint support passes the first level through the second series. Defines the induction property uniformly over inputs satisfying the required boundedness and level.
- 485–503. Restricts unramifiedness to both pieces and applies outer injectivity to the bounded inner series, then inner injectivity to the input. Weight induction covers all sets.
- 504–524. Defines vacuumSum by the total coefficient sum. Constants are eigenfunctions with this scalar and restriction preserves unramifiedness.
- 525–546. Compares a supported point to the chosen representative by an integral factor. Existence and uniqueness of representatives give a bijection for reindexing the sum.
- 547–568. Computes the empty sum over places using a single identity representative and deduces multiplicativity of vacuumSum from the series applied to one.
- 569–593. Embeds cosets for A intersected with finite R into the cosets for A. An indicator of the image recovers the smaller vacuum sum by representative invariance.
- 594–615. Takes R large enough to include all nonintegral components. Membership at the place, its conjugate or neither gives eventual coverage and dominated convergence applies.
- 616–640. Assumes a convergent product with trivial factors outside conjugation-stable A and prescribed orbit products inside. Starts induction over finite sets enlarged by their conjugates.
- 641–670. Skips orbits already present and treats new ones by multiplicativity inside A or unit factors outside. Frequent equality along the enlarged sets identifies the two limits.

## Lib/SiegelWeil/RallisInner/Doubling.lean | 1–656

- 1–26. Describes applying Siegel–Weil to the doubled source in rank range 2n < m. Clean data remove boundary Lagrangians before integration against two functions.
- 27–56. Reviews pointed hermitian spaces, zero terms and vacuum projection. The stated setting uses rapid decay with the boundary restriction imposed on the datum.
- 57–79. Chooses the unit phase making theta on the negated source conjugate to the original theta. Forms a continuous doubled product conjugate-linear in the first argument.
- 80–101. Constructs the graph frame from δ and negative identity, with dual using half the inverse form. Block multiplication verifies both isotropies and the identity pairing.
- 102–127. Defines weighted form and Weil coefficients. Cleanness allows either constant signs or a Schrödinger factor with support admitting a left inverse at a specified place.
- 128–155. Sharpness requires nonzero self-pairing, finite part membership, a precise level indicator coefficient and normalized mass. Every integrated real vector must give clean data and the stipulated vacuum invariance.
- 156–184. Factors doubled theta and block Heisenberg action. Writing values as theta of translates introduces the inverse norm-negative-one idele in the conjugated factor.
- 185–208. Records translation of the first factor alone. For a graph zero term constructs an invertible Kronecker change of variables sending rational vectors to the required lattice.
- 209–232. Changes quotient means using periodicity and surjectivity, computes the frame blocks and cancels the idele. Rational Weil action identifies the result as the coefficient at the inverse isometry.
- 233–259. If the second frame block kills c, the induced pairing has zero second block. The corresponding first-factor shift therefore lies along the doubled frame and fixes the zero term.
- 260–279. Uses preservation of the standard form and Kronecker vectorization to commute a Heisenberg shift through the Weil operator, taking coordinates at g to coordinates at one.
- 280–300. Shows why the first frame block must also kill c for nonzero terms. With equal signs its columns after multiplication are isotropic in a definite space and hence vanish.
- 301–320. In the other case the zero term defines an invariant continuous functional. Left-invertible support forces vanishing for a nonzero first block product, excluding that possibility and leading to the graph criterion.
- 321–335. Splits the Lagrangian frame into two blocks of equal dimension, compares their Gram forms and proves second-block multiplication injective via the dual frame. Begins obtaining a right inverse.
- 336–355. Equal dimensions supply a right inverse B and the Gram identity makes −KB unitary. Graph inclusion gives equality by maximality, and the common lower block forces uniqueness of the graph parameter.
- 356–380. Reexpresses the split action using the character modified by source negation. Compatibility with box products and composition of source and target actions yield the conjugate theta product.
- 381–403. Unitarity moves the first translate across the inner product to give the coefficient at g′⁻¹δg. States the volume-weighted doubling formula with only f required clean.
- 404–428. Uses graph support and injectivity to reindex the doubled Siegel–Weil sum by rational points. Next seeks a common absolute bound for the integral and sum.
- 429–455. Combines an integrable theta majorant with summable graph zero-term operator norms. The bilinear operator norm of doubleDatum controls both expressions without a cleanness hypothesis.
- 456–479. Selects rational translates with controlled operator growth and obtains a common power of height bound for the action on any datum.
- 480–504. Rational invariance and a two-sided permutation of the rational group transfer the bound back. Reassociation, orbit measure and translation establish the measure-preserving unfolding map.
- 505–534. Rapid decay cancels the two height powers in a numerical bound. States absolute convergence and the Petersson formula integrating a Weil coefficient against a right translation coefficient.
- 535–563. Defines the theta and unfolded integrands. Automorphy removes the rational translate from y, and counting-measure integration with the decay estimate proves integrability after unfolding.
- 564–593. Establishes the second integrability bound for Fubini. Expands the lift pairing, swaps integrals, applies doubling and unfolds the rational sum to the desired adelic integral.
- 594–614. For a vacuum and a locally integral translate proves that the translated vector remains a vacuum. Identifies the character on a supported finite point using sign independence of the determinant.
- 615–636. Computes the finite multiplier on Hom and projects the supported action to a scalar. Moving the projection across the pairing gives factorization and introduces the integral frame problem for 2n ≤ m.
- 637–656. Embeds two copies of the column indices among the rows. Each column uses one and a norm-negative-one integral element, giving zero Gram matrix and selected identity rows.

## Lib/SiegelWeil/RallisInner/SharpData.lean | 1–984

- 1–25. Outlines the sharp-data formula and edge-based injectivity in rank range m > 2n. Distinguishes the modular construction from the separate rank one evaluation.
- 26–49. Summarizes the principal-level special case, the proposed L-value quotient and the conventions for integrated data, edges, lifted residue functions and sharp mass.
- 50–74. Places the proof in the doubling and nonvanishing literature. The rank one norm formula is assigned to another file, with local sums and product comparison here.
- 75–98. Fixes the pointed spaces, weights and tame characters for reducing the adelic integral to a real one using the support and mass of sharp finite data.
- 99–125. Nonvanishing of the continuous coefficient gives J an open identity neighbourhood. Compactness gives nonzero relative index and integrating the indicator against normalized Haar measure yields the mass.
- 126–154. Splits the integrated coefficient into real Fock and finite factors. A supported translate contributes the vacuum coefficient and sharpness makes the remaining finite factor a level indicator.
- 155–172. Computes the coefficient at k as k times one and as one times k with the real vacuum. If a supported integral k lay outside J the two values would contradict nonvanishing.
- 173–194. Repeats the comparison with membership established. Cancelling the real factor and finite self-pairing forces the vacuum coefficient at k to equal that at one, proving unramifiedness.
- 195–214. For a measurable subgroup with countable quotient partitions the group into disjoint measurable cosets. Left invariance turns their integrals into translated integrals over the subgroup.
- 215–238. Specializes to the sharp coefficient times a right J-invariant function, setting up the evaluation on each coset of points integral off the exceptional set.
- 239–251. On the level intersection removes the right action on P, and elsewhere the indicator vanishes. Integrating gives the mass factor and countability supplies the total sum.
- 252–278. States the real integral formula for two rapidly decreasing functions with y fixed by J. Applies doubling to the clean integrated datum and names the translated pairing P.
- 279–300. Decay gives boundedness and integrability for the series pairing. Almost every finite slice has the same sum by two formulas, and the nonzero mass can be removed from the integrability statement.
- 301–324. For a vanishing lift and integrable real coefficient defines the convolution and its finite series. Establishes bounded automorphy of the convolution and begins checking its level.
- 325–340. Commutation gives the required supported level. Series injectivity reduces the goal to vanishing of a bounded automorphic function z, and the lift formula starts the orthogonality proof.
- 341–357. Orthogonality to rapid functions includes all translates of y. Averaging and summing gives zero Petersson self-pairing of z, so bounded automorphy suffices to conclude.
- 358–378. States the edge result with a nonzero scalar independent of finite choices. The vanishing implication needs y fixed by J while the pairing permits any test form of the source type.
- 379–400. Takes the quotient volume times the nonzero edge integral. Arrow compatibility identifies the lift on forms and real translation scales the pairing by the normalized conjugate type coefficient.
- 401–422. Represents the series by a form z and evaluates the real integral. Testing the vanishing lift against the lift of z kills its self-pairing, after which series injectivity gives y = 0.
- 423–443. Restates the pairing and kernel conclusion using an explicit HasSum over local-level cosets with the real scalar and sharp mass factored into every term.
- 444–463. Obtains the uniform scalar from the previous result. Termwise Petersson pairing uses bounded measurability and integrability and expands the series into cosetTerm.
- 464–489. Introduces a modulus prime to its conjugate and a nonzero matrix function with a level between the principal subgroup and the full integral group.
- 490–513. Requires invariance of the vacuum datum and reductions Ax from J throughout the support. Inverting such a reduction gives a modular left inverse, hence local primitivity.
- 514–537. Overlapping support after translation would put g in J by the principal kernel and the two reductions. Integral Weil action translates the residue argument with inverse determinant character.
- 538–550. For an integral point outside J, disjoint support kills each summand of the finite dot product, forcing the corresponding Weil coefficient to vanish.
- 551–567. For a point integral off the conjugation closure, simultaneous support would imply primitivity before and after multiplication. This forces integrality at modulus places and their conjugates.
- 568–588. Uses that support contradiction to kill the local inner integral under the Schrödinger action. States the sharpness criterion and mass as mean square divided by level index.
- 589–615. Reindexes the finite dot product to compute the norm. Verifies vacuum invariance and the coefficient by cases, then uses a modulus place with primitive support for cleanness when signs need not agree.
- 616–640. For principal level and support satisfying Ax = 1, the identity realizes every required reduction. Trivial tame part off the modulus and trivial reduction make the character action trivial.
- 641–656. Applies the sharpness criterion under the sign or nonempty-place alternative. The principal subgroup index becomes the cardinality of the residue general linear group.
- 657–670. Begins proving triviality of the character on integral norm-one points trivial at infinity and wherever the tame part is nontrivial, by evaluating each residue factor.
- 671–692. Finishes the trivial character evaluation. For a supported unitary point takes a saturating matrix and matching idele c, identifying the multiplier with chiFin c by valuation agreement.
- 693–718. Constructs the unitary determinant times c divided by its conjugate. Saturation proves integrality by comparing conjugate valuations, and support gives identity outside the closure.
- 719–735. Evaluating b on this unit gives the inverse determinant factor as base change. Expanding chiFin and the space character leaves the prescribed power of the square root of the idele norm.
- 736–757. Assigns signs by a well-order of places. Split conjugates have opposite signs, so their linear factors multiply to one minus the square.
- 758–785. Saturates a uniformizer power with the nonnegative part of its negative exponent to compute the multiplier. In rank one local integrality is equivalent to valuation logarithm zero.
- 786–805. States the split coefficient as two powers of normalized base-change values whose exponents select the place according to the sign of z. Sets up the twisted character.
- 806–827. Factors the multiplier at the two disjoint places, with conjugation on the second. The determinant is a local idele divided by its conjugate and unramifiedness evaluates its character.
- 828–848. Separates the signs of z and cancels all splitting-character powers. Introduces the local coset representatives and target product of signed numerator and Hecke denominator factors.
- 849–871. For a fixed place under conjugation unitarity forces valuation zero, giving one coset. Both the coefficient and the ratio of local factors equal one.
- 872–891. For a split place the valuation determines a unique integer representative. The two geometric ratios have norm below one and conjugate base-change values are reciprocal.
- 892–912. Combines the signed numerators and exchanges the two reciprocal denominator factors. Algebra splits the quotient into the nonnegative geometric sum and the strictly negative tail.
- 913–936. Transfers the local sum to vacuumSum for a conjugate orbit. Tame triviality supplies unramifiedness and integrality at one place is equivalent to integrality at both.
- 937–958. States the rank one formula for target dimension 2k with k > 1. Takes the complement of the exceptional conjugation closure and sets up inverse base-change and signed coefficients.
- 959–984. Norm bounds and an exponential expression give convergent Euler products with nonzero denominator. Checks the unit and orbit factors, then applies the vacuum product theorem to get the partial L-value quotient.

## Lib/SiegelWeil/Reproduction.lean | 1–454

- 1–23. Introduces polynomial Fock vectors and their coefficients, holomorphic weights and translates. The goal is a finite reconstruction of convolution values from lifts to a large definite group.
- 24–47. Reviews paired signs, polynomial vectors, character twists and holomorphic minors. The fixed-level reconstruction uses linear duality with coefficients uniform over functions at a given point.
- 48–68. Fixes finite row and column sets. States the scaling of a variable minor when the chosen rows share one sign and the columns enumerate the full source block of that sign.
- 69–84. Computes substitution on entries, reindexes by the injective column map and takes the determinant of the block product after transposition.
- 85–106. Splits the negative principal minor across places and rows. Jacobi’s complementary minor identity changes inverse minors to signed block minors divided by the determinant, grouped by row sign.
- 107–128. States the coefficient for a positive-variable polynomial scaled by two principal-minor powers. The weights in its holomorphic and conjugate factors track both row counts and the source twist.
- 129–153. Mixed derivatives of opposite signs vanish by support. Nonzero scaling factors determine the inverse substitution, allowing the harmonic Fock coefficient formula to reduce to the identity pairing.
- 154–176. Expands all weights using complementary minors and clears nonzero factors. Introduces the repeated positive-column minor with definite target and weights −d and target rank.
- 177–193. Takes d identical determinant layers. Row and column layering supply the joint highest property, and the product criterion gives nonvanishing and holomorphic membership.
- 194–218. For an invertible Y, expresses each row of the transposed definite action as a combination of embedded Y rows. This prepares the span of paired determinant products.
- 219–241. Computes substitution on positive variables, expands determinants by row multilinearity and distributes products over sums. Each remaining Fock vector lies in the specified generating range.
- 242–263. Describes the highest letter polynomial using signed within-block ranks and multiplicities bounded by available columns. States the resulting nonzero vector and staircase weight.
- 264–282. Verifies injectivity of the signed row parameter and vanishing for excessive sizes, then unfolds both sign cases to identify the highest polynomial with the staircase determinant product.
- 283–306. States vanishing of convolution from a zero lift using a dominant integrable minor coefficient, nonzero holomorphic vector, principal modulus with a place and strict target rank bound.
- 307–332. Hermitian symmetry identifies the real coefficient up to the nonzero vector norm. The inclusion indicator gives sharp data at the required level, so convolution vanishing follows by cancelling that norm.
- 333–358. Assumes the real orbit of the chosen vector lies in the span of test vectors at each definite level class. States that zero test lifts there imply the chosen lift vanishes everywhere.
- 359–385. Decomposes a target point into rational, representative, principal-level and real factors. The datum is fixed at the level and the evaluation functional kills the span containing the real translate.
- 386–407. Collects the reproducing hypotheses including both trivial tame parts, holomorphic weight and rank conditions. The desired coefficients may depend on the evaluation point but work for all rapid inputs of that level.
- 408–429. Uses a finite test index and definite class representatives to define lift evaluation linear forms. The reconstruction will follow if their joint kernel lies in the kernel of convolution evaluation.
- 430–454. Boundedness and integrability make convolution evaluation linear. Finite linear duality gives coefficients from kernel inclusion, proved by passing from zero test evaluations to a zero lift and then zero convolution.
