## Lib/Weil/Construction/ThetaJets.lean | 1–296

- 1–28. The finite image rescales rational vectors by α⁻¹. Preview the opposite real translation and reciprocal multiplier attached to this normalization.
- 29–56. Recall pointed Hermitian spaces, integrated Fock vectors and the vacuum span. Column multiplicities index the Schur polynomials used as differential operators.
- 57–84. Standardness fixes all signs and the point to one. Verify both the standard space and its Hom example by unfolding the matrices.
- 85–112. Weight each monomial theta value by a to its degree divided by its multifactorial. Polynomial induction cancels those factorials against differentiation.
- 113–134. Count boxes below a height cutoff. Apply the flipped linear jet map entrywise to the universal Schur matrix.
- 135–159. Define jet conjugacy via coefficient mapping and inverse place renaming. The zero coefficient evaluates theta after projection to the real vacuum.
- 160–179. Define the scaled real coordinates. Density of rational finite images follows coordinatewise from finite adelic density and invertible scaling.
- 180–201. Intersect the open lattice coset with the open translation fiber for finite data. At a standard point the adelic splitting recovers exactly the two images.
- 202–227. Orthogonality removes the mixed cocycle. Rational quasi-periodicity relates the value at y minus the real image to the same adelic evaluation as finite translation.
- 228–249. Expand the Gaussian and cocycle exponents with positive signs to establish the twisted shift. Record scalar multiplication under both images.
- 250–271. Use the trace-one element to compare multipliers. Its weighted sum of squared coordinates and the conjugate sum are the two orders of Hermitian pairing.
- 272–296. The alternating difference gives the real exponent. Identify the finite semicharacter by expanding the dot product and invert the real factor using rational cocycle triviality.

## Lib/Weil/Construction/ThetaDictionary.lean | 1–626

- 1–24. Relate rational translations, finite vector evaluations and uniqueness of vacuum theta under principal polarization. Fix CM embedding conventions.
- 25–48. Recall the self-dual integral lattice, trace-one semicharacter and standardness hypotheses. Introduce the finite coordinate space.
- 49–76. Bundle the Hermitian dot product as a continuous form. Real symmetry gives Appell–Humbert data at zero and a nonzero coordinate proves positivity.
- 77–102. Divide each embedding by the nonvanishing archimedean scale. Package the resulting real image additively.
- 103–129. One embedding detects zero. Pull back the standard lattice and prove integral scalar stability and the inverse rescaling criterion.
- 130–157. Define rational shifts, their alternating form and phase. The zero-lattice shift law supplies the half-phase in composition.
- 158–184. Swapping arguments negates the form and doubles the exponent in the commutator. Split the trivial rational cocycle into real and finite factors.
- 185–210. Use the skew difference of pairings to invert the real cocycle. Squaring the resulting finite character removes the half.
- 211–238. Character additivity and star give biadditivity and adjoint scaling. Extend rational annihilation to the open finite lattice by density and closedness.
- 239–260. Write γ as a conjugate scalar multiple and change variables bijectively to identify the rescaled dual. Twist shifts by the semicharacter.
- 261–284. For integral images the conjugate trace-one cross term is integral and has trivial character. Identify the remaining cocycle by the product formula.
- 285–310. The semicharacter law absorbs the composition phase. Define theta functions by entireness and signed invariance and check evenness of the sign factor.
- 311–333. Negate γ in the multiplier formula. The resulting inverse semicharacter turns the normalized shift into the signed shift.
- 334–358. Pure imaginarity of j computes the imaginary part of the trace-one scalar. The scale norm then converts the weighted coordinate square into π times the embedding norm square.
- 359–379. Sum this coordinate identity in the Riemann form. Inverting the canonical multiplier gives the exponential of minus πi times the sum of squares.
- 380–401. Apply the addition law to opposite lattice vectors. The square is one, so exponential periodicity gives an integral exponent and its parity sign. Define the real lattice.
- 402–426. Identify the image with a trivial torsion class lattice for scalar α via reindexing and multiplication by the real image of one. Transfer full rank.
- 427–454. Linearize entire theta. Since the Gaussian never vanishes, real evaluations prove injectivity and the vacuum inner square rules out zero theta.
- 455–476. Standardness identifies finite rational translation with the negative rational shift. Compare the two ranges of values for finite data.
- 477–498. Evaluate the opposite shift at zero. Rational approximation preserving translation realizes every finite value, while rational images directly supply the converse.
- 499–518. Linearity carries the finite Heisenberg operator to the signed negative shift. Projection and integral invariance make vacuum theta entire and fixed.
- 519–538. Lift real lattice elements to rational representatives to match normalized invariance with signed invariance in both directions.
- 539–561. Unit modulus follows from the exponential. Invert semicharacter addition and reverse the alternating pairing to obtain the Appell–Humbert law.
- 562–581. Positivity supplies a common multiple of dual points lying in the lattice. Divide to recover a rational image and use integral pairings to trivialize its phase.
- 582–601. Frobenius gives squared dimension equal to relative index. Dual containment forces index one, hence dimension one.
- 602–626. Choose the conjugate trace-one diagonal map. Nonzero vacuum theta spans the resulting line, and closure under scalars proves the converse.

## Lib/Weil/Construction/FourierInversion.lean | 1–492

- 1–23. For integral δ of nonzero natural norm N, preview Fourier reconstruction with factor Nʳ and p-adic bounds on signed sums.
- 24–47. Recall the phase, signed shift and vacuum dictionary. The method uses finite character orthogonality for the sublattice problem.
- 48–71. Require unique representatives in K modulo H. Identify congruence with equality in the quotient by their intersection and use quotient lifts.
- 72–98. Uniqueness selects the zero class and identifies the cardinal with relative index. Translating representatives induces an injection, hence a permutation for finite sums.
- 99–122. Translate a nontrivial character sum by an element with value different from one to force vanishing. Nonzero relative index provides finite representatives.
- 123–150. Compute the index of integer multiples in free finite rank. Opposite shifts cancel and commuting rational shifts preserve theta functions.
- 151–171. Signed negative translates depend only on the class by periodicity. Reindexing their sum gives full lattice invariance and differentiability passes through the sum.
- 172–199. Integrality sandwiches the ideal lattice between its conjugate and inverse scalings. Multiplication by δ sends the outer pair to N times the lattice inside itself.
- 200–220. Transfer multiplication by N along the injective real image. Full rank gives twice the complex coordinate count as integer rank.
- 221–250. Multiply the two relative indices to get N²ʳ. Neither vanishes, so both finite representative systems exist.
- 251–280. Apply character orthogonality in each argument. Scaled duality detects conjugate lattice membership and swapping with negation detects ordinary lattice membership.
- 281–306. Sum the phase matrix in both orders. Each order leaves one zero class, yielding equal cardinalities for the two sets.
- 307–332. Use injectivity of squaring on naturals to recover Nʳ. Conjugating signed translation by an ordinary shift contributes precisely the phase.
- 333–360. Swap sums and retain the unique trivial class by orthogonality. Duality makes each shifted function eligible for averaging to a vacuum multiple.
- 361–381. Choose coefficients and undo each shift to reconstruct Nʳ times the function. State the corresponding vector formula with reversed translation signs.
- 382–399. Apply injectivity of entire theta to both vector equalities. Translation covariance and linearity recover the function identities.
- 400–419. Choose both systems and divide the sum of translated vacua by Nʳ. Stability gives finite-part membership and inversion gives the prescribed function.
- 420–445. Package coefficient existence with δ times each y integral in the ideal lattice, γ in that lattice and the γ count fixed to Nʳ.
- 446–471. For arbitrary spaces compose the two finite shifts and evaluation. Combine the semicharacter and two cocycles into one character multiplying each shifted value.
- 472–492. Finite-order character values have p-adic norm one. Apply the ultrametric sum bound to transfer integrality to the given vacuum multiple.

## Lib/Weil/Construction/CanonicalTheta.lean | 1–227

- 1–23. Preview independence of theta transport, exact normalization by the line factors and compatibility with moving the point and taking sums.
- 24–47. Recall rational Heisenberg invariance, unit quotient mean and the Banach model. Fix an isometric coefficient map and coordinate change.
- 48–72. With involutive σ, compose coordinate change and Weil action. Intertwining, rational inclusion and unit vacuum square make the pullback a theta functional.
- 73–96. Uniqueness gives a scalar whose norm is one by comparing means. Landherr supplies rational and adelic matrices transporting spaces of equal signs.
- 97–122. Express raw theta using the chosen element g₀ into the signed model. A second transport g back gives a rational-vector preserving composite.
- 123–141. Test g g₀ on basis vectors to see rational entries after conjugation by the point. Rational invariance cancels the composite and fixes the line product normalization.
- 142–162. Precompose a transport from W to V with one from the signed model to W. Compare both normalized evaluations on the inverse-transformed datum.
- 163–184. Moving the point gives the required rational inclusion directly. When pointed rational vectors match those of the line sum, identity gives the vacuum product.
- 185–206. For block points choose transports separately. Restrict a signed rational vector to each block using sign compatibility and diagonal coordinates.
- 207–227. Reassemble rationality by the block matrix formula. Weil covariance reduces the two evaluations on translated vacua to equal line products, then bilinear extensionality concludes.

## Lib/Adelic/Adeles/Basic.lean | 1–1215

- 1–28. Introduce multiplicative valuations, integral finite adeles, place idempotents, approximation and the basis homeomorphism for extensions.
- 29–53. Full adeles here use complex factors for all infinite places. Preview conjugation on local fields and the additional root of unity hypothesis.
- 54–82. Choose embeddings inducing each place with a low-priority default. Bundle the choice with number field and CM assumptions.
- 83–112. Supply integrality over ℚ and define finite places, finite and full adelic rings and their diagonal embeddings.
- 113–141. Name the completed field, valuation ring and residue field. The prime norm q exceeds one, giving positivity and nonvanishing.
- 142–169. Valuation surjectivity chooses a uniformizer of value exp(−1). Define component evaluation and the nonunital single-place homomorphism.
- 170–196. Single adeles vanish elsewhere. Intersect local integer preimages to define Ô and restrict evaluation before reduction. Equip local fields and adeles with Borel structures.
- 197–218. Package a commutative ring involution as star. The completion valuation agrees on field elements with the prime valuation.
- 219–245. Integral elements outside the prime have value one. Surjectivity gives continuity and finite factorization bounds the primes over a nonzero natural. Define place restriction.
- 246–271. Extend continuous identities from dense sets by Hausdorff closedness. A place lying over another gives uniform continuity and a completion homomorphism.
- 272–301. Check the local map on embedded field elements via completion coercion. Density then extends the valuation power law with positive ramification index.
- 302–325. The power law reflects integrality and gives equivalent valuations. A unit logarithm in the image forces the exponent to divide one.
- 326–350. Surjective embeddings attain such a value. Places over a prime divide its extended ideal, giving finite fibers and hence the restricted product map.
- 351–377. Record the inclusion for extensions, its coordinate formula, continuity and compatibility with diagonal embeddings. Introduce conjugation on CM integers.
- 378–401. Test against a complex embedding to prove CM embeddings commute with star. Conjugate primes by pullback and characterize split places by distinct conjugates.
- 402–426. Assume a primitive 5040th root for subsequent constructions. Conjugation inverts integral primitive roots of nonzero order by torsion of the corresponding units.
- 427–443. Raise the integral root to obtain primitive roots of divisor orders. Order four yields a square root of minus one negated by star.
- 444–460. Form the negative period of seventh roots with exponents 1, 2, 4. Inversion modulo seven computes its conjugate as the complementary negative period.
- 461–483. The geometric sum and seventh power identity give trace one and norm two. Multiplying this period by i yields conjugate difference i, a unit.
- 484–506. Extend conjugation between completions. Surjectivity preserves valuations, hence the valuations of conjugate field elements match at conjugate places.
- 507–536. Residue equality means the difference has value below one. The global integer kernel is the prime and strict valuation balls are open.
- 537–560. First approximate a local integer by a field element integral there, then by a global integer. Ultrametricity combines the errors and order zero gives residue surjectivity.
- 561–586. The kernel quotient identifies residue cardinality with q. Completeness, discrete valuation and finite residue field give properness and compact local integers.
- 587–612. Count field elements via an integral basis and places by norm fibers. The product of compact integer rings maps onto Ô, open by the restricted product topology.
- 613–639. Single-place insertion factors continuously through adeles integral outside one place. Diagonal membership in Ô amounts to integrality over ℤ by all valuations.
- 640–660. Nonzero natural scalars are units. Compactness makes small scalars send a compact module subset uniformly into a zero neighborhood, and multiples of one recur near zero.
- 661–684. Obtain the NÔ neighborhood basis using openness of unit multiplication. Compact finite ranges admit common denominators. Seek congruence control near a finite adele.
- 685–706. In a translate of cÔ cancel c from rational differences after division to prove integrality. Integral divisibility implies componentwise valuation bounds.
- 707–729. Choose local integral quotients and assemble them via the product structure map. Restrict the integer algebra map and apply Chinese remaindering on finite support.
- 730–753. Approximate at the multiplicities of a nonzero principal ideal. Glue local choices and use ultrametric bounds to obtain divisibility of the global difference in Ô.
- 754–781. Approximation modulo every N gives integer density. The closed field span contains Ô and clearing a denominator proves density in all finite adeles.
- 782–805. Open cosets give decomposition into rational and integral terms. Countable density, countable uniformity and completeness yield Polishness. Extend star involutivity by density.
- 806–831. Compute conjugation componentwise via the conjugate place. It is continuous, extends both diagonal maps and preserves integrality by the valuation identity.
- 832–858. Introduce place indicators and local tests for integral units. Addition, subtraction, negation and one evaluate coordinatewise.
- 859–880. Record powers, natural casts and zero componentwise. Evaluation sends an idele to a nonzero element respecting inversion. Define the indicator adele.
- 881–907. Reduction extends the global integer map and preserves the indicator values. Verify integrality, idempotence and the complementary indicator formula.
- 908–933. Assemble inverse uniformizer powers into an idele using finite support. Cutting by an indicator tests integrality just on its set.
- 934–959. Reduction vanishes exactly at valuation below one. Divisibility of one forces every component of an integral unit to have value one and conversely. Restrict star.
- 960–983. Conjugation transports valuations and preserves q by a quotient bijection. Compare components to transfer indicators and single-place adeles.
- 984–1011. Set up functoriality by density. Belonging to a pulled-back prime means that the mapped integer belongs to the original prime.
- 1012–1032. Prove composition and identity by equality on field elements. Lying over lifts every nonzero prime.
- 1033–1054. Galois transitivity on primes supplies an automorphism relating two places with the same restriction. Surjectivity of restriction reflects adelic integrality.
- 1055–1079. Conjugation commutes with place restriction by checking integers and with the adelic map by dense agreement on CM field elements.
- 1080–1107. Lift each place and invoke local injectivity to prove adelic injectivity. Use the inclusion to give extension adeles their base algebra structure.
- 1108–1131. Extend a field basis to a linear combination of finite adeles. It reconstructs rational elements and is continuous by the finite sum formula.
- 1132–1150. For a closed set containing NÔ reduce the coordinate bound to rational tuples by density. Trace duality expresses the coordinate as N times an integral trace.
- 1151–1180. Test closed neighborhoods coordinatewise using multiplication by a divided trace-dual vector. The induced topology gives complete closed range containing dense L, hence a homeomorphism.
- 1181–1198. Package the adelic basis. Functoriality fixes the base image under Galois action. For descent choose a trace-one element and a finite field basis.
- 1199–1215. Expand y times that element, weight coefficients by basis traces and swap sums. Galois invariance of y and trace one recover y from the base adeles.

## Lib/Adelic/Adeles/AdditiveCharacter.lean | 1–495

- 1–25. Set the finite character by trace modulo integral adeles and multiply by the negative archimedean phase. Choose Haar masses targeting unit rational covolume.
- 26–49. Recall chosen complex embeddings and formulate the fractional ideal parallelotope construction for a product of two additive spaces.
- 50–75. Require approximation in the second component with stabilizing ideal J and a volume-preserving first embedding. The proposed product domain has unique translates.
- 76–100. Transport the ideal basis to compute volume. Move the second component into O, then correct uniquely by J using the fundamental parallelotope and first-coordinate injectivity.
- 101–128. Introduce standard measure conventions. Fourier character triviality detects integers and the reciprocal Minkowski volume defines the target mass of Ô.
- 129–152. Every finite coset has a rational representative. Integral traces kill the kernel, allowing the character to descend through the quotient.
- 153–179. Multiply by the character of minus twice the sum of real parts. Set topological instances for unitary groups and normalize local integer mass to one.
- 180–201. The nonzero discriminant ensures a positive scaling. Rescale additive Haar measure on finite adeles and evaluate its mass on Ô.
- 202–226. Unfold the lift on rational elements and the quotient zero class on integral adeles. Install the full product Haar measure and countability instances.
- 227–253. Each embedding agrees with its chosen representative up to conjugation. Begin defining rational subgroups by diagonal images.
- 254–279. Define vector and matrix ranges, compactly contained unit fundamental domains and discrete lattices with compact probability quotient and compact cover. Test vectors coordinatewise.
- 280–310. Test rational matrices entrywise and record diagonal arithmetic. Taking finite powers preserves compactness, unit volume and uniqueness coordinatewise.
- 311–336. Steinhaus makes D minus D a zero neighborhood. Translate uniqueness isolates zero in the range, and the compact cover maps onto the quotient.
- 337–361. Each orbit indicator sums to one against counting measure. Quotient integration gives total mass one. Seek a volume-preserving identification for totally complex fields.
- 362–386. Drop the empty real factor, reindex complex places and apply identity or conjugation coordinatewise. These preserve volume and realize the chosen embeddings.
- 387–410. Use the unit fractional ideal for the diagonal finite map, identifying its pullback of Ô with integral elements. Obtain a bounded archimedean domain.
- 411–435. Enclose it in a closed ball and cancel its volume against the mass of Ô. Apply the chosen Minkowski identification to obtain the rational lattice instance.
- 436–457. Take one or two finite powers for vectors or matrices. An injective additive map with discrete range escapes compact sets along the cofinite filter.
- 458–478. Specialize finite compact preimages to covolume-one lattices and then to diagonal rational elements and vectors using injectivity.
- 479–495. Apply entrywise injectivity to rational matrices in compact sets. Self-adjoint elements form the closed fixed set of continuous star.

## Lib/General/NumberTheory/EmbeddingsAndDifferent.lean | 1–276

- 1–30. Outline a derivative criterion for the different, CM trace and norm identities, relative unramifiedness under a root condition and archimedean comparisons.
- 31–61. Factor f by the minimal polynomial at a field generator. The conductor times different divides the derivative ideal, so reverse divisibility forces equality and trivial conductor.
- 62–84. A generator of the different cannot vanish. If P² contains a rational prime, the ramification bound puts P among the divisors of the different. Count complex places.
- 85–107. Convert the positive root discriminant power to the absolute discriminant using degree twice the place count. Identify the real subfield with the conjugation fixed field.
- 108–133. The quadratic Galois group consists of identity and conjugation by cardinality. Sum and product over them compute relative trace and norm.
- 134–150. For x in the relative trace dual, subtract conjugate y times the trace of x from the trace of xy. The resulting product with y minus its conjugate is integral.
- 151–172. Take y equal to i times a trace-one integer. Its conjugate difference i sends the trace dual into the integers and is a unit in the different.
- 173–192. A primitive 5040th root supplies both integers. The tower discriminant identity with trivial relative different and degree two yields the squared real discriminant.
- 193–216. Rewrite integral adelic mass as the inverse power of half the root discriminant. Set up Minkowski coordinates on the totally real subfield.
- 217–235. Drop the empty complex factor and reindex by restriction of places, preserving volume. The restricted chosen embedding is real, so its real part gives the coordinate.
- 236–257. In a totally complex field no embedding equals its conjugate. Introduce the paired embedding product and additive counterpart.
- 258–276. Group by place fibers of two distinct embeddings. Mapping the split polynomial by complex conjugation transports its root multiset with multiplicities.

## Lib/General/NumberTheory/LatticeCovolumes.lean | 1–801

- 1–29. Set out index invariance, saturation by triangular changes, orthogonal discriminant comparison and a triangular fundamental box construction.
- 30–53. Recall generalized determinant index, integral primitive matrices, column and preimage lattices and class lattices. Set the imaginary integer application.
- 54–80. If P carries D into K and its M-image covers K′ modulo K, compare indices through the sum with K and pullback to M. Nonzero divisibility bounds sizes.
- 81–103. Correct the second left inverse by subtracting lQP to invert the column pair Q and n. Set up a Hermitian orthogonal span argument.
- 104–130. Build Q from the adjoint left inverse and inverse form. Equal counts give a two-sided inverse and the adjoint equation eliminates n. Conjugation scales determinant index quadratically.
- 131–150. For integral mutually inverse matrices, n nᴴ has integral inverse and determinant index one. Cycle the determinant to prove invariance. Begin block saturation.
- 151–174. Two weights force an upper triangular primitive change with invertible diagonal blocks. An integral left inverse of m a identifies the preimage lattice with the columns of a.
- 175–192. A unit determinant of the augmented Gram matrix N gives a left inverse of F by applying N⁻¹ to its first block column and projecting.
- 193–215. Integral F puts the standard lattice inside the preimage. The index ratio and positivity make its index reciprocal to the determinant index of the saturating matrix.
- 216–237. Expand the augmented Gram into four blocks. Hermitian symmetry simplifies the adjoint and PQ equal to identity annihilates Q under the complementary projection.
- 238–261. Compare the remaining blocks to factor identity plus the reversed product. State Jacobi's formula with rank correction, squared saturation index and the power of c.
- 262–286. Saturate F and use unimodularity to build integral dual blocks P and Q. Orthogonality and the rank count make the joined basis and its inverse integral.
- 287–310. In that basis H has triangular determinant given by the corrected complementary form. Swapping determinant factors gives N with scalar corrections canceled by saturation.
- 311–337. Either left invertibility or nonzero generalized determinant suffices. Extract the primitive inverse of n and combine orthogonal spanning with Jacobi's discriminant equality.
- 338–361. Taking conjugate transposes reverses Hermitian orthogonality. Set up integral representatives B and coordinates q for the quotient by an isotropic lattice.
- 362–389. Require q to kill the isotropic columns and invert B. Decomposition by integral coordinate maps lets a perpendicular pairing discard the isotropic summand.
- 390–410. Substitute a representative in the second argument and transpose to repeat for the first. This proves the quotient Gram reproduces the original pairing.
- 411–430. Under star stability the dual columns J⁻¹qᴴ are integral and perpendicular to the isotropic columns. Their coordinates invert the Hermitian quotient Gram.
- 431–452. A block triangular change makes the perpendicular frame primitive while preserving the isotropic first block and orthogonality. Extract integral columns.
- 453–474. The two row blocks of the left inverse recover the required coordinate identities. Orthogonal spanning applied columnwise supplies a decomposition of each perpendicular matrix.
- 475–500. Applying the left inverse determines its coefficients. Bundle the quotient basis and shift to strict fundamental domains over CM fields.
- 501–526. Lift a prescribed finite torsion class to y₀ and translate the real argument. Uniqueness for the zero class, cancellation of unit t and real injectivity give uniqueness for that class.
- 527–553. For the lattice cut out by integrality of m x with real scaling t, choose a measurable strict domain from its integer basis. Plan to compute volume by adelic counting.
- 554–581. Combine diagonal t and finite m into an adelic matrix. Product-domain membership means a real translate and a prescribed negative torsion class, giving count one.
- 582–603. Integrate the count over the rational quotient. Product measure contributes the power of volÔ and the adelic determinant separates into squared complex norms and inverse generalized index.
- 604–631. Assume graded coordinates with independent shifts at each degree. Induct by maximum degree, correcting one coordinate while fixing those already treated.
- 632–658. Write competing translates as differing by δ. Induction on degree forces each shift of δ to vanish by strict uniqueness, then use injectivity. Define scaled imaginary integer coordinates.
- 659–684. Divide skew integers by an imaginary unit squaring to minus one. The quotient is fixed by conjugation, hence integral in the maximal real subfield. Multiply back for the converse.
- 685–710. A primitive 5040th root provides the imaginary unit. Its embeddings have imaginary part of absolute value one, making the nonzero coordinate rescaling invertible.
- 711–732. Map the real subfield basis through a measure-preserving identification and diagonal scaling. The absolute determinant contributes the scale product and the discriminant relation supplies a fourth root.
- 733–758. Match the integer span with the skew lattice to transfer uniqueness. Product basis domains factor coordinatewise, preserving volume one.
- 759–781. The complex unit square has unit area by orthonormality. For a full lattice with integral coordinate pairings reindex an integer basis by the ambient basis.
- 782–801. Express MᵀM as an integer matrix. Its determinant is the positive square of det M and at least one. Basis change and boundedness give the finite volume bound.

## Lib/General/Analysis/FiniteFourier.lean | 1–260

- 1–25. Introduce Fourier analysis for finite commutative rings with primitive additive character. Preview residue descent, trace orthogonality and determinant Gauss sums.
- 26–49. Finset induction turns a character of a sum into a product. Assume a quotient whose kernel is detected by scaled membership in a self-dual subring.
- 50–78. Kernel differences make the scaled character constant on fibers. Lift additivity by surjectivity and pull a trivial multiple back to contradict self-duality and the kernel test.
- 79–100. Define the unnormalized trace transform on rectangular matrices and multiplicative primitivity by a unit with nontrivial character in each nonzero congruence direction.
- 101–125. Separate dot-product sums into primitive single-coordinate sums. Vectorize the transposed matrix to transfer orthogonality to trace pairings. State double transformation.
- 126–153. Cyclicity combines the phases and exchanging sums leaves the term at minus y times the matrix count. Normalize the reflected function to expand in trace characters.
- 154–177. Left multiplication reindexes a determinant-equivariant sum. Over the finite ring a nonunit matrix has a nonzero right annihilator.
- 178–192. A column of the annihilator gives a rank-one modification fixing the matrix with nontrivial determinant character. Thus singular values vanish, while units follow by substitution.
- 193–211. Conjugation inverts the multiplicative character and negates the additive input. Inversion at minus identity evaluates the product with the conjugate Gauss sum.
- 212–235. Pair the inverse determinant transformation law with its value constraint at identity. Seek a single Gauss factor for all equivariant functions.
- 236–260. Apply the constraint to the determinant character itself. Its Gauss factor has squared modulus equal to the matrix count, allowing cancellation for general S.

## Lib/General/Groups/BesselGroups.lean | 1–307

- 1–30. Introduce split Hermitian coordinates with hyperbolic ends and a distinguished middle vector. Preview triangular, Bessel, Levi and parahoric groups.
- 31–55. A shape records the hyperbolic count, finite middle index set κ and a distinguished element. Set up dependent families of matrices.
- 56–82. Define the finite Kronecker product entrywise. Product expansion proves multiplication and it preserves identity and ring maps. The exponential wave has norm one.
- 83–106. Split the indices into the first block, κ plus z, and a dual block. Mark the X₀ coordinates, z and its final frame position.
- 107–134. Record middle and total rank. Levels increase to the common middle and reverse on dual indices. Identity cross blocks pair hyperbolic coordinates.
- 135–157. Append z to the first frame. Define the special middle diagonal with final entry −N and general split form. Package the block upper triangular subgroup.
- 158–182. Diagonal block projection is multiplicative since intermediate levels outside the block contribute zero. Impose identity entries along a relation with a splitting condition.
- 183–209. A two-level parabolic forces inverse entries to vanish where needed. Compare the quotient with identity termwise to get subgroup closure and specialize to unitriangularity.
- 210–237. Triangular level inequalities let every surviving conjugation term replace the unitriangular entry by identity. Block determinant factorization gives determinant one.
- 238–262. Define leading minors, scaling at one index and frame image columns. Restrict split Gram times γ to compute frame pairings and define the unitary group.
- 263–287. Distinguish the raw frame submatrix. Intersect level-unitriangular isometries with the subgroup fixing each frame column to obtain the smaller Bessel subgroup.
- 288–307. The Levi condition zeros entries across labels. Pull back the reversed-level parabolic under residue reduction to require maximal-ideal entries for increasing labels.

## Lib/General/LinearAlgebra/IntegralLattices.lean | 1–838

- 1–26. A valuation pair compares divisibility after splitting by an integral idempotent. Preview diagonalization, spherical Hecke commutation, lattice indices and unitary levels.
- 27–50. Recall integral GL, bi-invariant functions with finite coset support and their operators on fixed vectors. These matrix tools also prepare for Witt and Iwasawa results.
- 51–75. Over a field split the surjection to the range and extend the section to the whole target to obtain a generalized inverse.
- 76–99. Factor a matrix columnwise through a given image. With kernel of x inside the image of y, apply this to identity minus b x for a generalized inverse b.
- 100–122. Define the valuation-pair span condition by a piecewise choice of generator. Introduce its specialization to valuation subrings.
- 123–149. Ordinary valuation divisibility permits idempotent zero or one. Idempotence makes cutting with identity multiplicative and allows patching two invertible matrices.
- 150–173. Self-adjoint cuts preserve the identity unitary form. Seek directedness of possible pivot spans after integral row and column changes.
- 174–198. Patch both changes using the same idempotent. Mixed terms vanish and the selected pivot span contains the original pair. State existence of a common dividing pivot.
- 199–221. Row and column swaps put each original entry at the pivot. Finite directedness gives a common span containing all transformed entries by linearity. Begin elimination.
- 222–244. Separate the pivot index from its complement. Reindex the triangular factors built from the quotients and smaller diagonalization, then reduce equality to four blocks.
- 245–265. The pivot row and column use divisibility directly and the remaining block restores the subtracted product. State diagonalization without a divisibility ordering.
- 266–288. Induct on matrix size, handling the empty case separately. Apply elimination to the smaller block and undo the original pivot changes. Introduce Gelfand's criterion.
- 289–310. Bundle inverse transpose as an automorphism. Transposition preserves both integrality conditions by reversing indices, hence inverse transpose preserves integral GL.
- 311–336. Transpose the Smith factorization. The integral factor l⁻¹kᵀ and its inverse transpose witness the double coset identity. Set up the semilinear adjoint formula.
- 337–361. For fixed vectors remove both integral factors using pairing invariance. Bi-invariance equates the coefficient at the inverse of the transformed representative with the original.
- 362–379. Pull back the coset sum by inverse transpose to prove finite adjoint support and the pairing identity. The double coset formula also gives transpose invariance.
- 380–408. Restrict the convolution finsum to the outer finite support to recover operator composition on fixed vectors. State commutativity for the valuation-subring subgroup.
- 409–434. Reindex the convolution by inverse transpose followed by left translation by x b. The double coset identity and bi-invariance exchange the two coefficients termwise.
- 435–459. Begin the adelic pair abstraction with integral coordinate vectors, a submodule by subring closure.
- 460–487. Define entrywise integral matrices and additive relative indices. Check additive, scalar, transpose and identity operations. Unit-span membership reduces to division into R.
- 488–510. Integral matrix actions and products preserve integrality by finite sums. Require conjugation stability separately and introduce the stronger adelic assumptions.
- 511–531. Require compact openness, valuation-pair divisibility, a skew unit, a trace-one scalar and a norm of minus one. Define denominator index and column and preimage lattices.
- 532–556. Restrict congruence GL to isometries and express level by integrality after division by g. Unimodularity includes an integral inverse, while Hermitian units require ambient invertibility.
- 557–582. Prepare congruence results for hyperbolic extensions. Integral GL membership provides entrywise integrality of the matrix and its inverse.
- 583–612. Integral GL preserves and reflects integral vectors. Star stability preserves conjugate transpose. Conjugating the scaled difference by integral isometries proves normalization of each level.
- 613–639. Read Bessel membership on entries with reversed level inequality. Negation preserves integrality and adding hyperbolic planes preserves right inverses by block multiplication.
- 640–666. Hyperbolic extension introduces only zero and one beyond middle entries. Identify level one with integral isometries and extract determinant invertibility and integral inverse from unimodularity.
- 667–682. For integral level u recover x by multiplying the scaled difference by u and adding identity. The Hermitian inverse formula proves integrality of the inverse.
- 683–710. Split the middle matrix and its inverse together and check conjugate symmetry blockwise. Introduce lifts of functions from reduced matrices.
- 711–737. Define the linear lift by applying π entrywise to integral matrices and extending by zero. Check both evaluation branches.
- 738–763. Integral vectors form an open finite product when R is open. Expand matrix actions by columns to prove lattice inclusion. Inverse changes recover integrality.
- 764–786. For integral matrices commute both ring maps with multiplication in the lift. Otherwise both lifts vanish by reflection of integrality. Coordinate unit vectors recover individual columns.
- 787–813. State the common flag adjustment over a field. Agreement of annihilating rows should yield equal images by changing coefficients only on two prescribed subsets.
- 814–838. Form the image of supported corrections. A separating functional outside it would contradict row agreement by dot-product duality. Add the recovered corrections, preserving all other coordinates.

## Lib/General/LinearAlgebra/GramDeterminant.lean | 1–139

- 1–22. Preview basis completion, volume scaling of Gram determinants, an ultrametric integrality bound and determinant inequalities for semidefinite forms.
- 23–48. Choose independent images of spanning elements in the quotient by the original span. Lift them and apply the quotient dimension formula to verify completeness.
- 49–71. Map an orthonormal basis to the family. Both Gram determinants become squared norm determinants, and matching dimensions permit multiplicativity.
- 72–91. Express transformed pairings as a matrix product. Each determinant summand maps into the valuation ring, giving the product bound on the three determinant norms.
- 92–111. Define the Gram matrix from G by dot products. Rewriting it as a conjugate sandwich proves positive semidefiniteness.
- 112–139. Hadamard bounds the determinant by exp(nh) using nonnegative diagonals. Apply the positive block determinant inequality to the joined families for Cauchy–Schwarz.

## Lib/Adelic/Witt/IwasawaDecomposition.lean | 1–657

- 1–29. Preview maximal compact factors, extending prescribed isotropic frames, central Fourier coefficients and Iwasawa factorization via Witt transport.
- 30–53. Recall pointed adelic groups and rational points. Finite Witt extension uses primitive frames under a root hypothesis, while the infinite argument views isotropic spaces as graphs.
- 54–83. Define the maximal compact as the product of sign-preserving ordinary unitary factors and standard finite level. Compactness follows factorwise.
- 84–110. Identify membership with orthonormal archimedean columns and integral finite entries. Introduce a rank bound for complex isotropic matrices.
- 111–131. Rewrite XᴴX through a shifted sign diagonal supported on the selected sign. Matrix rank bounds give both cardinal inequalities needed for reindexing.
- 132–151. Choose disjoint embeddings into positive and negative indices and enumerate the complement. Apply this setup to a rational left-invertible isotropic frame.
- 152–168. Evaluate the pointed frame and its left inverse at one infinite place. Full rank and preservation of the zero Gram imply the sign bounds.
- 169–187. Split off paired signs and choose a signed residual space with the remaining dimension. Set up the extension of the prescribed frame.
- 188–205. Landherr matches the reindexed hyperbolic sum to V. Construct a splitting from its Gram and move the whole frame by Witt to match k exactly.
- 206–227. Given dual isotropic frames and a perpendicular residual embedding, write a sum of three projections using the inverse residual form and adjoint Gram relations.
- 228–248. The projections sum to identity because removing the l component leaves a vector spanned by k and i. Cyclic traces then count the three ranks.
- 249–269. For prescribed k and i with the exact perpendicular description, derive mutual orthogonality. Remove the i component of the dual supplied by a left inverse of k.
- 270–292. Subtract k times half the dual Gram. The correction preserves duality and removes the self-pairing twice by halves. The dimension lemma completes the splitting.
- 293–324. Introduce radical and Levi coordinates relative to the splitting. Adaptedness at fixed t tests the inverse-transformed frame for archimedean orthonormality and finite integrality.
- 325–354. The frame Gram squares to identity. Use it with the adjoint to invert the second adapted frame and express g⁻¹g′ as an orthonormal integral product.
- 355–376. Right multiplication by compact elements preserves adaptedness through inverse action on frames. Define the central additive parametrization by a rescaled radical element.
- 377–403. The imaginary scalar cancels to give the skew difference M−Mᴴ. Taking the form adjoint of g k = k c proves conjugation changes M to c M cᴴ.
- 404–426. Rational matrix parameters give rational group elements and the map is continuous. Define the central coefficient as the rational quotient mean twisted by the trace character.
- 427–449. Reduce componentwise Iwasawa to triangular normalization into a frame class with compact Witt transitivity. The frame and its inverse translates are left invertible.
- 450–468. Their normalized Grams vanish, so Witt supplies κ. Cancel the first basis change to obtain the parabolic action. Begin the archimedean transitivity proof.
- 469–490. Twice each sign-restricted Gram equals the ordinary Gram plus the signed Gram times that sign. Both restricted families therefore admit unitary transport by Witt.
- 491–519. Assemble the signwise unitaries by block diagonal reindexing. Commutation with the sign matrix preserves the form, and summing only the matching sign gives frame transport.
- 520–538. Normalize at each infinite place by weighted orthonormalization. Apply the compact Witt result and choose a family of compact and triangular factors.
- 539–559. At finite places normalize to primitive integral frames and use Witt over Ô. Combine both components into an adelic triangular matrix acting on the frame.
- 560–584. Require the compact factor to be identity wherever g is. The finite nonidentity support is conjugation stable, allowing an adelic indicator and a cut compact element.
- 585–603. Check the product matrix on infinite and finite components separately. Cutting the triangular action by the same indicator preserves triangularity and the frame equation.
- 604–624. Translate g on the right into the frame stabilizer and invoke its radical times Levi description. Equality of underlying matrices identifies the triangular Levi factor.
- 625–644. Choose an adapted reference and move it and g separately into the stabilizer by compact factors. Compute the inverse frame action for the reference.
- 645–657. Decompose the quotient of these two stabilizer elements. Absorb the remaining compact product into the adapted reference and cancel group factors.

## Lib/SiegelWeil/Formula/StrongApproximation.lean | 1–228

- 1–24. Seek constancy of a continuous rationally invariant function when a hyperbolic plane splits off. Specify support, level and torus hypotheses for the equal-rank period.
- 25–49. Recall Levi and radical actions. The conclusion assumes torus independence on the Levi once radical invariance holds and concerns the function alone.
- 50–71. Assume radical invariance for every splitting with the same complement. For a quasi-reflection seek a compensating torus giving invariance on a conjugation-closed finite-place part.
- 72–94. Put the reflection vector in pointed coordinates and compute its norm. A product of opposite and ordinary radical elements preserves the line by scalar identities, allowing Levi decomposition.
- 95–119. Identify the middle block with the rank-one correction for the reflection. Cutting preserves radical elements, so the cut Levi fixes D. Extend the objective to arbitrary rational isometries.
- 120–143. Project the cut Levi stabilizer onto the middle factor and pull back to rational points. It contains all quasi-reflections, so Witt applied to identity and γ gives membership.
- 144–165. State constancy under nonempty S, right invariance on its conjugate closure and integral level trivial on S, with the conditional torus hypothesis.
- 166–187. Supported right invariance equates values agreeing off that support. Approximate radical parameters by rational plus supported terms and use continuity to obtain every splitting's radical invariance.
- 188–207. Cutting a Levi cuts both blocks. Weak approximation on the complement reduces finite cuts to rational points with a trivial-on-cut factor. Torus independence removes the compensator.
- 208–228. Weak approximation leaves a finite adelic element. Use Iwasawa and eventual integrality to cut to exceptional places via the two right levels, remove the radical and evaluate the cut Levi.

## Lib/SiegelWeil/Formula/WeilRange.lean | 1–826

- 1–25. For a complete splitting of rank 2p and target rank above 2p, introduce dyadic Levi scaling, compact reduction and uniform summability leading to the theta mean formula.
- 26–54. Recall frame actions and zero evaluation in the mixed model. Identify the convergent-range hypotheses and the dependence on Mahler reduction.
- 55–76. Fix the split source and target with Weil data. Conjugation by the Levi sends a radical parameter b to a b aᴴ.
- 77–99. Seek a compact normal form preserving a specified rational Lagrangian. Choose compact matrix representatives and reduced basis profiles and check Levi continuity.
- 100–119. Apply Iwasawa after rational translation, discarding the empty complement. Reduce the Levi basis and shift the conjugated radical parameter rationally to obtain the compact pair and frame action.
- 120–143. To force nonnegative Siegel exponents use Mahler's bounded projected dual bases and finite Gram possibilities. Select candidate isotropic coordinates for each finite choice.
- 144–165. Compact entry sets give thresholds forcing small-exponent rational entries to vanish. Build the final compact image and select Mahler data at the moved point.
- 166–188. Find a Lagrangian perpendicular to the selected isotropic columns, hence fixed by the dual projection. The chosen candidate therefore has full rank and zero Gram, so Witt realizes it rationally.
- 189–214. Apply the normal form to that isometry. Compact bounds on scaled rational entries force an upper bound on each exponent since an invertible matrix has no zero row. Absorb fixed offsets.
- 215–244. Group the weighted series by exponent fibers. Their growth contribution reduces to twice the rank parameter in each coordinate, so the strict rank gap yields convergent geometric factors.
- 245–261. A dual pairing equal to identity excludes zero columns of a transported frame. Set up Lagrangian identification under an invertible frame change.
- 262–279. Cancel the invertible change in the orthogonality equation. Every transported column then belongs to L by self-orthogonality, forcing equality.
- 280–304. Seek a majorant independent of nonnegative torus parameters. Put a rational frame perpendicular to each L and apply compact normal form at identity.
- 305–328. Compactness and nonvanishing rational columns bound exponents below. Shift to natural parameters and collect compact operator bounds and a finite count of rational differences.
- 329–352. Bound scaled Hermitian entries, transfer the frame equation to E and choose rational unipotent corrections putting the normalized point in K. Identify its Lagrangian.
- 353–374. Inject each fiber into pairs of a symmetrized rational parameter and a rational difference in K⁻¹K. The counting estimate makes the reciprocal power majorant summable.
- 375–395. Transport zero terms back to the fixed splitting. The radical preserves their norm and the Levi contributes a determinant power, converting the compact estimate to the operator bound.
- 396–416. Introduce the difference of the formula's two sides. The proof will combine one-coordinate decay by rank induction with Siegel reduction and a vanishing criterion.
- 417–433. For a splitting along one column extract the corresponding dual row from the Levi frame identity. The row scales by the conjugate inverse dyadic factor.
- 434–462. Seek uniform decay of the integrated difference between theta and its one-line zero term on compact data. Use the integrable bound uniform in all torus parameters.
- 463–485. Take the supremum of translation errors over compact rational representatives and test data. It varies continuously, vanishes at zero and is bounded by twice a norm bound.
- 486–508. Dominated convergence controls its weighted integral. Choose a nonzero integer M small at finite places and let M divided by growing dyadic powers shrink at infinity. Commute the target action.
- 509–536. Control the mean by a convex closed ball. Divide a representative by M and translate into the compact cover. Periodicity and Weil covariance reduce the error to the weighted modulus.
- 537–561. For a Lagrangian missing the column extend its dual coordinates to annihilate that column. They remain a left inverse in pointed adelic coordinates.
- 562–585. Replacing the selected exponent by zero leaves the projected frame unchanged. Its lost normalization gives a decaying reciprocal power on bounded data for positive target rank.
- 586–609. Formulate a cusp bound for rationally invariant functionals with uniform coordinate decay. Reduce by Siegel sets to torus parameters and a compact factor.
- 610–633. Divide compact translates by the positive vacuum zero-term size. Uniform decay confines exceptional exponents to a finite box, where compactness bounds the functional.
- 634–658. Remove the rational factor and transport the selected Lagrangian. Outside the exceptional box, parabolic scaling bounds the functional by that single vacuum term and hence the norm sum.
- 659–681. Translate the span containment equivalence to membership of a single column. Zero evaluation on corresponding Lagrangians factors through the one-line zero term. Introduce the rank step.
- 682–705. Assume theta integrability, zero-term summability and the formula for the smaller space. Separate Lagrangians containing the line and identify their sum with the smaller integral.
- 706–731. Subtract integrals and split the series. Dominated convergence handles terms missing the line, while the integrated one-line estimate handles the difference of theta values.
- 732–756. At zero exponents the uniform theta majorant gives integrability for every datum. State the convergent-range identity and operator norm summability.
- 757–777. Induct strongly on source rank. The zero-exponent bound gives absolute operator summability, and continuous evaluation passes the sum to individual data.
- 778–799. Define the discrepancy by subtracting the strong theta integral from the volume-weighted sum. The empty source has one Lagrangian. Otherwise select a nonzero frame column.
- 800–812. Split off the isotropic line and transport a Lagrangian to obtain a complete residual splitting. The smaller rank satisfies the strict inequality, giving coordinate decay by induction.
- 813–826. Verify target invariance and rational source invariance by theta covariance and reindexing Lagrangians. The cusp bound and zero-term vanishing criterion annihilate the discrepancy.

## Lib/SiegelWeil/Mass.lean | 1–463

- 1–27. Define the mass by inverse stabilizer weights. Preview the rank drop for counting norm-one vectors and bounds for integrated Gauss sums sorted by conductor ideal.
- 28–55. Place the rank comparison and local density estimates in the mass formula argument. Introduce the class orbit count and CM data.
- 56–79. A rational matrix lift of every entry is unitary by injectivity. To compare the class sum with the rank-indexed mass, reindex the basis.
- 80–102. The reindexing identifies rational and integral subgroups. Apply orbit counting on a singleton to identify masses, and invoke positivity of the constant class sum.
- 103–123. Define rational norm-one vectors integral after inverse translation. Their one-column Gram is identity, giving transitivity by field Witt extension.
- 124–149. Under the root hypothesis integral Witt moves integral norm-one columns. Express the lattice vector image as an intersection of last-vector orbits and check norm preservation.
- 150–172. Rational Witt realizes y and integral Witt realizes g⁻¹y. Conversely the two last columns supply the norm and integrality conditions.
- 173–192. Use injectivity of diagonal embedding to replace the vector count in rank j+1 by the cardinality of the orbit intersection.
- 193–214. The stabilizer of the last vector is the block embedding of rank j. Its rational and level preimages match the lower rank groups, so orbit counting yields their mass.
- 215–239. Sum inverse quotient sizes over finite-index ideals in extended nonnegative reals. A bound of one plus a dyadic fraction on a positive power implies a bound of two.
- 240–265. Finite zeta forces countably many contributing ideals. Restrict the cover to points satisfying the estimate, bound each integral by a supremum times measure and sum over the union.
- 266–288. Express the standard lattice as a product. Define the subgroup annihilating integral test factors under the scaled character and prove openness via a multiplication preimage.
- 289–310. Intersect the open kernel with Ô to form a finite-index conductor ideal using compactness. State the conductor-weighted squared Gauss bound for self-adjoint b.
- 311–336. Translate the autocorrelation by a conjugated coordinate vector. The resulting character factor and Haar invariance force vanishing outside the product kernel.
- 337–358. Fubini and translation express the squared norm through autocorrelation. Unit modulus and kernel support reduce the bound to volumes, evaluated by the conductor index.
- 359–381. For rank at least twice μ+1, sort self-adjoint parameters by conductor and cover each class by codifferent translates indexed by quotient characters.
- 382–401. Descend the character through the conductor. Its chosen representative differs by the codifferent. Counting quotient characters of unit-mass cosets bounds the covering measure by the index.
- 402–425. Square the desired saving and use the rank bound. One index factor covers the measure, leaving the zeta weight. State a power estimate with degree constraint.
- 426–446. Contract finite-index ideals to global integers. Their quotient sizes are preserved and extension recovers each ideal. Bound the positive series by the trivial Euler product.
- 447–463. Use the Euler product logarithm estimate. The degree constraint after clearing powers of two bounds the exponent by log(1+2⁻ᵘ), yielding the claimed zeta power bound.

## Lib/SiegelWeil/NeighbourLattices.lean | 1–696

- 1–24. A supported simple pole of integral norm defines a neighbour via its integral pairing kernel. Explain the split and inert cases and expected index drop toward a translated lattice.
- 25–50. Preview residue counts, a common family of correcting isometries and extraction of a pole from a nonstandard translate. Recall the finite multiplier index.
- 51–80. Test integrality of supported adeles at one place. Its indicator extracts that component and single integral coordinates give lattice vectors.
- 81–110. Expand local star pairings. Require support at w, at most simple poles with one exact pole and integral norm. A correcting isometry must carry both the pairing kernel and x into L.
- 111–133. Define polar residue by multiplying by the uniformizer and reducing. Neighbour residues come from supported simple-pole bounds and integral trace. Check the product is integral.
- 134–153. Discreteness of the valuation makes zero polar residue equivalent to integrality under the pole bound. Integral linear combinations preserve the bound. Ordinary residue detects units.
- 154–177. Pass local linear combinations through reduction and apply to subtraction. Equality up to an integral scalar in residues amounts to an integral difference.
- 178–202. At split w conjugation removes the supported part, so integral trace forces residue zero. With y−ȳ integrally invertible, a trace combination recovers t from s+y t.
- 203–226. Equal polar residues of two combinations imply their difference is integral by support. Apply the trace argument to both differences to recover equality of the second residues.
- 227–247. A primitive 5040th root supplies y with unit conjugate difference. Lift each neighbour residue and encode a pair by its first value plus reduced y times the second.
- 248–270. Recover the second coordinate by the trace lemma and then the first by subtraction, bounding the squared count by q. An exact pole ensures nonzero vector reduction.
- 271–285. Projectivize the polar residue vector. Local unit scaling preserves support, pole sizes and norm integrality.
- 286–308. Equal projective lines supply a nonzero residue scalar. Lift it to a unit giving an integral vector difference. The pairing with this difference vanishes away from w.
- 309–331. Bound pairing with integral vectors by testing the conjugate place. Congruent multiples of a neighbour vector force equal scalar residues by testing an exact pole.
- 332–353. Adding integral t to a pole coordinate preserves its valuation. Patch the inverse at w with the prescribed inverse away from w and verify integrality.
- 354–379. The patched inverse clears all coordinates by the pole bound. Introduce a supported quasi-reflection whose scalar trace compensates the axis norm.
- 380–400. The rank-one outer product is Hermitian and squares to the axis norm times itself. Expand the isometry relation, then check support and the action on vectors.
- 401–420. Write an integral self-adjoint supported norm as the trace of its trace-one multiple plus i. Off the support the inverse is −i.
- 421–445. Select an exact pole and an integral coordinate vector y supported at the conjugate place whose pairing extracts it. The sum of the two norms is self-adjoint and supported at w.
- 446–468. Lift that sum to the trace of t and invert xₖ+t. The norm of x+y equals the trace of this denominator, giving the reflection identity and required support.
- 469–486. On the pairing kernel the correction is integral since c x and y are. Rewrite the image of x itself as an integral combination of the same two vectors.
- 487–504. Undo scaling by a local unit through its supported inverse and stability of the lattice. The conjugate scalar preserves pairing integrality.
- 505–520. For x congruent to b, the pairing with x−b has integral trace by expanding three norms. Its polar residue is therefore admissible.
- 521–544. If the two pairing residues agree, the difference x₂−x₁ is integral and pairs integrally first with b and then with x₁.
- 545–566. Transfer the kernel condition and the vector condition through this difference. State the existence of a correcting family indexed by projective lines and admissible residues.
- 567–587. Choose a base vector for each occurring line. For each realized residue use one reflection and transfer to the entire class. Use identity for empty classes.
- 588–610. Align an arbitrary vector with its base by unit scaling and undo the scaling after applying the chosen correction. Outside standard level select a column with a pole.
- 611–637. Scale by the inverse of a maximal entry and the inverse uniformizer. The input is integral and the output has maximal pole one, preserves integral norm and occurs at a nontrivial place.
- 638–660. Represent squared multiplier norms by the relative indices of H and K, the lattice intersections for γ and ργ. Aim to find q distinct classes between them.
- 661–679. Pairing invariance gives H inside K. The index tower and nonzero multiplier give a finite quotient. Lift residue scalars and multiply z to produce elements of K.
- 680–696. Equal classes force congruence of multiples of γz, hence equal residues by the exact pole. The resulting injection and index multiplication prove the q-fold decrease.

## Lib/SiegelWeil/UnramifiedSeries/VacuumCoefficients.lean | 1–664

- 1–25. Introduce vacuum coefficients and coset representatives supported on conjugate closures. Preview the walk estimate and step weights when M exceeds twice the rank.
- 26–50. Distinguish local level, standard level, support and triviality. Recall the multiplier index, finite determinant and right invariance conventions.
- 51–76. Transfer integral bi-invariance and disjoint-place multiplicativity from the GL multiplier. Define the reciprocal of the determinant character times the Mth multiplier power.
- 77–99. Cut a chosen quotient lift to the relevant support and check its coset placewise. Openness of local level yields a discrete separable, hence countable quotient.
- 100–124. Unramifiedness requires determinant character triviality on supported integral points. Tame triviality there suffices, giving bi-invariance of the coefficient.
- 125–150. Evaluate the coefficient at supported integral points and factor it on disjoint supports by determinant and multiplier multiplicativity. Introduce the series of right translates.
- 151–168. Define the series by an unconditional sum. Supported representatives of one coset differ by a supported integral factor using the local level test.
- 169–187. Write the chosen representative as u times that factor. Coefficient invariance and the right level of the function prove term independence.
- 188–209. The character has unit modulus. Integral bi-invariance preserves the multiplier on replacing a supported representative, so the trivial coset coefficient has norm one.
- 210–232. Choose a decreasing step off the base point. Recording the step and its image gives an injection because each step is injective.
- 233–252. Bound the truncated summand by the chosen weight times the lower truncation. Split off the base point and enlarge the remaining sum to all step-image pairs.
- 253–279. Induct on the height cutoff using the proposed bound B as a supersolution. Every finite subset lies below one cutoff, so the supremum of finite sums satisfies the bound.
- 280–302. Disjointness from the first conjugate closure forces each supported subgroup to be trivial on the other set, using conjugation involutivity for the reverse direction.
- 303–330. Compare product representatives componentwise on each set. The union coset condition separates into the two local conditions, preparing the product bijection.
- 331–349. Recover both component cosets from a union representative to prove bijectivity. At each place one supported factor is identity, yielding coefficient multiplicativity.
- 350–372. Transfer summability of products of nonnegative norm series through the coset bijection. The product is supported on the union, so replacing it preserves multiplier norms.
- 373–396. A primitive 5040th root gives integral fourth and third roots. Reduce their polynomial relations and use finite-field cardinal powers to constrain q.
- 397–420. The quadratic relations contradict q equal to two or three. Index steps by projective lines and neighbour residues and weight their count by the inverse Mth power of √q.
- 421–441. The step weight is nonnegative. Count nonzero vectors by projective lines to bound the line count by q to the rank divided by q−1.
- 442–465. The rank gap leaves at least one additional √q in the denominator. The split residue count at most one gives the sharper split-place estimate.
- 466–490. The general residue count at most √q gives weight at most 1/(q−1). For split places q at least four improves this to one sixth.
- 491–512. A self-conjugate singleton or two distinct split places have combined weight at most one third. Convert the finite sum to extended reals and derive the general bound 2/q.
- 513–538. At split places use 2q⁻³ᐟ². Else prime residue order would imply splitting, so q is at least the square of its least prime factor.
- 539–557. Dominate by two summable series using the ideal norm power sum and the degree bound for inverse squared least prime factors.
- 558–580. Choose the correcting family at every place to act on local-level cosets. Seek a step reducing squared multiplier norm by at least the residue order.
- 581–604. A nontrivial coset has a nonintegral representative. Extract a neighbour in its support, keep the correction supported there and transfer the index reduction to the next representative.
- 605–627. Take square roots of the multiplier inequality and invert using positivity. This bounds coefficient ratios and suggests a total bound of three halves under the one-third weight hypothesis.
- 628–645. Use the integer lattice index as height. Sum individual costs by place over the finite step fibers to recover total step weight.
- 646–664. Since q exceeds one, descent is strict. The base contribution is one and the weighted remainder at most one half. Injectivity of group translations completes the walk bound.

## Lib/SiegelWeil/UnramifiedSeries/RallisSeries.lean | 1–670

- 1–22. Describe the weighted right translation operator for rank m above twice n. Injectivity needs boundedness, supported integral level and unramified character.
- 23–44. A one-third total step weight leaves nonidentity norm sum at most one half. Single conjugate pairs and the summable tail qualify, so disjoint factorization reaches arbitrary sets.
- 45–64. Recall level and support conventions and the role of this coset series as the unramified contribution in the inner product formula.
- 65–88. Formulate induction on sets of places from the small conjugate-closure weight case and closure under disjoint supported unions.
- 89–110. Summability makes the complement of some finite set small. Induct on that exceptional set by isolating one place together with its conjugate.
- 111–126. Check containment of the two remaining weight sets. Use the singleton bound on the intersection, induction on the difference and disjoint union to recover A.
- 127–152. Apply this induction to absolute coefficient summability. For bounded y multiply the norm majorant by a uniform bound to deduce uniform convergence.
- 153–179. Bound the resulting function by the total absolute coefficient sum times the input bound. Uniform convergence preserves continuity. Left translation commutes termwise.
- 180–202. A right translate trivial on A commutes with each supported representative. Formulate preservation of an individual local-level symmetry under unramifiedness.
- 203–226. Split the symmetry into a supported integral part and a trivial-on-A part. Both fix y, and moving the latter past representatives leaves the former permuting the terms.
- 227–248. Reindex the unconditional sum by that permutation to preserve all intermediate levels. Set up termwise integration against an integrable weight and a measurable group map.
- 249–271. Integrate each weighted translate and dominate its integral norm by the coefficient norm times one common integral. Countability and absolute summability justify the exchange.
- 272–296. Use commutation between infinite and finite factors to pass real convolution through the series. Formulate the corresponding translated Petersson expansion.
- 297–318. Apply termwise integration to the conjugated first argument, integrable by continuity of conjugation. For automorphy use continuity of the uniform limit and rational left invariance.
- 319–337. Intersect an open level of y with local level to find an open level for the series. Begin preservation of automorphic forms of prescribed convolution type.
- 338–357. Boundedness and real convolution invariance pass to the series. Bundle the output as a form of the same type and prescribed intermediate level.
- 358–379. For disjoint supports reindex the union series using the product of coset spaces. The uniform bound on the input and absolute coefficients give summability of terms.
- 380–399. Use supported products as representatives and factor their coefficients. Iterated summation identifies the union operator with composition. Set up a nonidentity tail estimate.
- 400–420. Convert the extended real walk bound to an ordinary sum. Removing the unit contribution leaves at most one half under the one-third weight hypothesis.
- 421–444. To prove injectivity for small weight sets, take the finite supremum C of the input norms. The coefficient tail is absolutely summable with sum at most one half.
- 445–461. The trivial coset contributes y by unramifiedness and level. Vanishing of the series bounds each value by C/2, forcing the supremum to vanish.
- 462–487. A series supported away from a fixed level preserves that symmetry by right commutation. Formulate the zero-kernel property for induction over sets of places.
- 488–510. Restrict unramifiedness and level to each subset. The inner series is bounded with the necessary disjoint level, so injectivity applies successively to both factors. Introduce the scalar vacuum sum.
- 511–532. The series acts on constants by the vacuum sum. Unramifiedness restricts to smaller supports and allows evaluating any supported coset representative.
- 533–555. Unique representation gives a quotient bijection for computing the sum. At empty support every supported point is identity, so the sum is one.
- 556–578. Apply operator factorization to the constant one to get multiplicativity on disjoint supports. State convergence along intersections with increasing finite sets.
- 579–600. Embed the finite-support quotient by its representatives. Rewrite the partial vacuum sum using an indicator of the image and capture the finitely many nonintegral places.
- 601–622. Check exhaustion separately on chosen places, their conjugates and the integral remainder. Dominated convergence gives the limit. Introduce the conditional global product formula.
- 623–646. Close each finite set under star and induct on insertions. A conjugate pair is either already present or disjoint from the previous product.
- 647–670. Inside the stable support apply the pair formula and multiplicativity. Outside it both factors are one. Cofinal equality of partial sums and products identifies their limits.

## Lib/SiegelWeil/RallisInner/Doubling.lean | 1–656

- 1–20. Introduce doubling on the source and integration of the resulting theta identity under the strict inequality 2n < m. Fix the adelic and level conventions.
- 21–43. Describe the role of a clean datum in suppressing boundary orbits. The argument treats rapid decay in Weil's range and cites the doubling literature.
- 44–66. Fix the spaces and extract a modulus-one scalar from compatibility of theta with negation of the source.
- 67–84. Correct conjugation by this phase before taking the box product. The doubling map is conjugate-linear in its first argument. Introduce the graph splitting.
- 85–108. Pair the frame (δ, −1) with (δ, 1) multiplied by half the inverse form. Verify the Gram identities by unitarity. Define a vacuum-weighted inner product of translates.
- 109–128. The Weil coefficient uses the second datum as the left inner argument. Cleanness allows uniform signs or a Schrödinger operator supported on matrices left-invertible at one place.
- 129–155. Sharpness requires a nonzero self-pairing in the finite part, vacuum behavior away from S₀, a prescribed coefficient on points integral off S₀, normalized mass and cleanness after Fock integration.
- 156–172. Expand doubling to factor theta as conjugate times ordinary theta. A Heisenberg operator on two horizontal blocks acts separately on the box factors.
- 173–191. Evaluate via translated theta. The second block is scaled by the inverse norm-minus-one idele before conjugation. A zero second block leaves that factor fixed.
- 192–212. Express the graph term and the coefficient at δ⁻¹ as quotient means. A Kronecker change of variables preserves rationality and is invertible, and the product integrand is periodic.
- 213–232. Compute the two blocks of the graph frame on a vector after the change of variables. Rational Weil action gives the first block and the two idele scalings cancel in the second.
- 233–258. When K′c vanishes, pairing with the frame times c has zero second block. Realize the first-block translation as a shift along the isotropic frame and apply zero-term invariance.
- 259–278. Commuting a Heisenberg shift past the Weil operator changes coordinates at g to those at identity by preservation of the standard form.
- 279–296. For a nonzero term and K′c zero, first handle the definite case. The isotropic frame makes every column of Kc isotropic, hence zero.
- 297–310. Otherwise compose the coefficient functional with doubling and the Weil action. Its shift invariance and injectivity on the Schrödinger support contradict nonvanishing if Kc is nonzero.
- 311–335. Split the Lagrangian frame into equal-sized blocks with equal Gram matrices. The kernel implication and dual frame prove injectivity of multiplication by K′, giving a right inverse by dimension.
- 336–355. For K′B = 1 the matrix −KB preserves the form and its graph lies in the Lagrangian, giving equality by maximality. Equal graphs force the frame change to be identity.
- 356–380. Rewrite the split target action with the character produced by negation. Factor over the box product and compose source and target actions to recover the product of theta kernels.
- 381–401. Unitarity moves the first source translate across the pairing. State doubling with argument g′⁻¹γg, arbitrary f′, clean f and rank m > 2n.
- 402–415. Apply Siegel–Weil to the doubled datum. Restrict the Lagrangian sum to its graph support and reindex first by rational isometries then by their embedded subgroup.
- 416–438. Establish a bound without cleanness. Take the integral of the theta majorant plus the sum of graph functional norms, finite by injectivity and Siegel–Weil summability.
- 439–455. Use the bilinear operator norm of doubling and integrate the majorant. Bound each graph term by its operator norm times the doubled norm.
- 456–479. Replace g and g′ by rational translates chosen with common polynomial control on the Weil operators in terms of height.
- 480–492. Rational invariance preserves theta and a two-sided permutation preserves the coefficient sum. Apply the earlier bound at the chosen translates.
- 493–517. Unfold quotient times counting measure via the orbit map followed by left translation. Regroup height powers with rapidly decreasing factors to bound the weighted product uniformly.
- 518–539. State integrability and equality for the Petersson pairing of lifts. Introduce the theta product and the unfolded integrand Φ containing y at the translated argument.
- 540–563. Choose decay bounds matching the height exponent. Pull Φ back through unfolding, use rational invariance of y, and bound the coefficient sum to prove integrability.
- 564–578. Use the other half of the height bound to justify interchanging the weighted theta integrals. Integrating Φ over the quotient gives the desired integrable coefficient product.
- 579–593. Expand both lifts, combine their integrals, swap by Fubini and apply doubling. Convert the rational sum to counting measure and unfold to recover the adelic integral with target volume.
- 594–614. For a vacuum on A and g integral there, the translated vector remains a vacuum. Compute the character of a finite supported point from its determinant independently of the signs.
- 615–629. Compute the inverse-action multiplier as the m-th power. Projecting the supported translate yields the scalar vacuum coefficient, then move the projection across the inner product.
- 630–656. Under 2n ≤ m embed two copies of the column index among the rows. Use 1 and an integral norm-minus-one element on each pair. Disjoint supports and norm cancellation give isotropy and the first rows recover identity.

## Lib/SiegelWeil/RallisInner/SharpData.lean | 1–984

- 1–17. Outline the sharp finite datum argument in the range m > 2n, the edge condition for injectivity and the subsequent rank-one vacuum sum.
- 18–36. List the finite coset decomposition, form pairing, modular sharp functions and partial Euler quotient. The latter specializes to source rank one and target rank 2k with k > 1.
- 37–54. Explain integrated Fock data, edges, reduction with extension by zero, and normalization by the relative index. Unramified terms remain a convergent coset sum.
- 55–73. Distinguish injectivity via real convolution from the later use of L-values. The local and Euler computations here feed a separate squared-norm theorem.
- 74–97. Set up the passage from the adelic formula to sharp data with prescribed finite coefficient support. Fix spaces, level, weight and tame character parameters.
- 98–112. Intersect the open standard level with the nonvanishing locus of the coefficient. This neighborhood of one lies in J, proving openness. Compactness then ensures nonzero mass.
- 113–136. Integrate the indicator of the level intersection using reciprocal index for volume. For finite F, compatibility of integration with Weil action and pairing separates real and finite coefficients.
- 137–154. For a supported point followed by an integral one, apply vacuum scaling first. Sharpness then gives the real coefficient times the vacuum coefficient times the weighted level indicator.
- 155–171. Evaluate the coefficient with the real vacuum at k·1 and 1·k. Nonvanishing in the first expression forces integral supported k into J by the second.
- 172–193. Repeat the comparison inside J and cancel the nonzero real and finite pairings. The unit multiplier on integral points now gives unramifiedness of the determinant character.
- 194–213. For a measurable subgroup with countable quotient, its translated cosets give a disjoint measurable cover. Left invariance converts each integral to one over the subgroup.
- 214–230. State the finite integral expansion for a right J-invariant factor P assuming integrability of the product. A coset contributes mass times real and vacuum factors times P at its representative.
- 231–250. Rewrite subgroup integration with an indicator. Inside the level intersection use right invariance, elsewhere use vanishing. Invoke countability and the coset integration lemma.
- 251–270. The sharp inner product theorem leaves a real integral paired against the off-S₀ Rallis series. Both forms have rapid decay and only y needs level J.
- 271–285. Apply doubling using cleanness of the integrated datum. Obtain bounded measurability of y and quotient integrability of y′. The translated Petersson factor inherits right J-invariance.
- 286–299. For almost every real point identify the finite integral by uniqueness of the coset sum. Cancel the nonzero mass to get integrability and use Fubini for the equality.
- 300–316. For a vanishing lift and integrable real coefficient κ, aim to annihilate the convolution of y by κ. Introduce its Rallis series z.
- 317–330. Real convolution preserves bounded automorphy and commutes with the supported finite level. Use series injectivity to reduce to z = 0 and establish automorphy of z.
- 331–345. Control z by continuity and the series bound. Move convolution across the series and pairing in the sharp formula. The zero lift forces orthogonality to every rapid test function, including translates of y.
- 346–357. Average those translates and sum the pairings termwise to get zero self-pairing of z. Boundedness gives square integrability so automorphy upgrades vanishing to pointwise equality.
- 358–378. For an edge between types and m > 2n state injectivity on J-fixed forms and the pairing formula with a nonzero constant independent of finite data.
- 379–394. Choose target volume times the nonzero real zeta integral. The edge supplies the arrow identifying form lifts with function lifts and the source type evaluates real translation in the pairing.
- 395–410. The prescribed level and unramifiedness make the series a form z of the original type. Apply the integral identity to rapid forms and extract the real scalar.
- 411–421. Pair a vanishing lift against the lift of z. The nonzero factors force z to have zero norm, then injectivity of the series recovers y = 0.
- 422–443. Restate the theorem as a convergent sum of scaled coset terms, retaining the kernel conclusion and allowing any second form in the source type.
- 444–462. Reuse the previous constant and injectivity. Expand the pairing using bounded measurability and integrability from the form conditions, then multiply the sum by the scalar and mass.
- 463–483. Introduce a modulus prime to its conjugate. A sharp function on residue matrices will use a fixed left factor A to map its support into the reduced level.
- 484–500. Require J between principal and standard levels, Ψ nonzero, and the attached vacuum datum fixed by J. Specify the reduced image condition pointwise on the support.
- 501–513. On the support, multiply A by the inverse reduction of the witnessing level element to get a left inverse. Lift to local primitivity at every modulus place.
- 514–528. If both x and its translate were supported, two witnesses would put their quotient equal to the translating element modulo the principal level, forcing membership in J.
- 529–549. The standard level acts through reduction with an inverse determinant character. Outside J disjoint supports annihilate the finite dot product and hence the Weil coefficient.
- 550–567. For g integral away from the modulus and its conjugate, simultaneous support makes x and xg primitive at all modulus places. Thus g is integral there and at their conjugates by unitarity.
- 568–588. For nonintegral g deduce zero local pairing and invoke Schrödinger covariance. State sharpness with mass given by the mean square divided by the relative index.
- 589–610. Reindex vectors as matrices and evaluate the datum norm by the finite dot product. Verify nonvanishing, vacuum away from the modulus, and the coefficient by separating J, integral outsiders and nonintegral points.
- 611–629. Uniform signs suffice for cleanness. Otherwise choose a modulus place and use the primitive left inverse. Introduce the principal-level special case with Ax = 1 on the support.
- 630–640. Use identity as the reduced witness. Principal-level elements reduce to identity and the tame character hypothesis trivializes their determinant factor.
- 641–659. Nonzero squared norm gives a nonzero modular function. Apply sharpness and substitute the order of the residue general linear group for the principal index. Begin the vacuum coefficient calculation.
- 660–674. A unitary idele trivial at infinity and integral at finite places evaluates to one if each nontrivial tame place sees the identity. Check the residue factors separately.
- 675–692. For a supported γ with saturating denominator y, choose c matching determinant valuations and trivial outside the conjugate closure. Saturation identifies the multiplier with χFin(c).
- 693–712. Form u = det(γ)c/c̄. Expand its components, check identity at infinity and use the conjugate determinant valuation formula to deduce integrality.
- 713–734. Both γ and c are trivial off the conjugate closure. Apply the tame character criterion to u, replace the inverse determinant character by base change, then combine multiplier powers into the space character and absolute value.
- 735–757. Assign signs by well-ordering conjugate places. The norm is bounded by one and opposite signs on split pairs give the numerator 1 − x².
- 758–776. For uniformizer exponent z use denominator exponent max(−z,0). Check local saturation by cases, then substitute the denominator valuation into the local multiplier formula.
- 777–794. In rank one, local integrality is equivalent to determinant order zero. Describe the split coefficient as a power selected by the sign of z.
- 795–814. Separate the split multiplier over the disjoint supports of a single-place point and its conjugate inverse. Use conjugation and the preceding uniformizer formula.
- 815–836. Identify the determinant with an idele divided by its conjugate. Evaluate by unramifiedness and cancel the splitting-character powers separately for positive and negative exponents.
- 837–859. Seek unique supported representatives and their summed vacuum coefficients at a conjugate pair under k > 1 and trivial tame characters there.
- 860–879. At a self-conjugate place unitarity forces order zero, giving a singleton quotient and unit Euler factor. At split places the negative log valuation uniquely selects the exponent.
- 880–900. The two ratios have norm below one. Opposite signs and reciprocal base-change values identify the numerator with one minus their product and the denominator with the two geometric denominators.
- 901–910. Nonvanishing permits clearing denominators. Sum nonnegative exponents starting at zero and negative ones starting at minus one to count the identity once.
- 911–935. Establish pairwise unramifiedness and equality of the one-place and two-place levels. Substitute the supported representatives into the vacuum sum and use their computed sum.
- 936–955. State the rank-one global quotient with inverse-character partial L-value, excluding the conjugate closure D. Check star stability and the tame hypothesis on its complement.
- 956–973. Bound both coefficient families by one and prove the sign Euler product nonzero via its exponential expression. Divide convergent products and simplify factors inside and outside D.
- 974–984. Apply the global vacuum product lemma using unramifiedness off D and rank 2k. Pairwise comparison with the local calculation identifies the quotient.

## Lib/SiegelWeil/Reproduction.lean | 1–454

- 1–23. Plan the reproduction argument by polynomial Fock coefficients, explicit holomorphic vectors and control of definite-group translates. At fixed level the goal is a finite combination of theta values.
- 24–47. Recall the signed polynomial Gaussian model, character twists and products of minor quotients. The basis problem is approached by injectivity and linear duality.
- 48–70. For rows of common sign and columns enumerating that sign block, formulate the substitution law as scaling a variable minor by the matching principal minor.
- 71–83. Compute the substitution entrywise and reindex the projected sum by the injective column enumeration. Transpose and take determinants of the resulting matrix product.
- 84–105. Split the negative principal minor of the pair action over places and rows. Jacobi's complementary minor identity exchanges signs in the inverse and grouping rows gives multiplicities.
- 106–128. For a polynomial supported on positive variables with specified minor scaling, state the coefficient as its identity value times a holomorphic factor and a conjugate factor. Weights include sign counts and the character twist.
- 129–145. Opposite-sign mixed derivatives vanish by support and commutation. Nonvanishing of the principal minors permits inverting the substitution scalar evaluated at the inverse.
- 146–161. Apply the harmonic Fock coefficient formula. Split the negative minor and collect determinant and minor powers using complementarity to match both weight functions.
- 162–179. For positive coordinates ordered first and a definite second space, take d copies per place of the minor on all positive columns. Claim nonvanishing and weights −d and the target rank.
- 180–193. Repeat the chosen row embedding and positive column inclusion in each layer. Verify signs, closure and weights for both orders, then apply the joint highest vector product criterion.
- 194–212. Formulate the span of definite translates using products of determinants with rows of the embedded invertible matrix Y. The action substitutes the transpose of the group matrix.
- 213–230. Invertibility makes each transposed row a combination of rows of Y. Factor out the Weil scalar and identify the substituted positive variable by exchanging finite sums.
- 231–241. Expand each determinant by row multilinearity, extracting the product of coefficients. Distribute products over sums and recognize the paired determinant vectors in the span.
- 242–263. Specify the staircase polynomial from ordered same-sign indices and multiplicities bounded in size by the number of available columns. State its nonvanishing and shifted holomorphic weight.
- 264–281. Verify injectivity of the signed row order and vanishing of oversized multiplicities for either sign. Apply the staircase joint highest vector theorem and unfold both sign cases to match the polynomial.
- 282–302. Introduce the kernel implication for a nonzero holomorphic polynomial. Assume a positive-first order, dominant integrable minor product, a principal modulus with a place, trivial tame part for b and target rank above twice the source.
- 303–316. For the lift using the inclusion-matrix indicator, show the real coefficient is hermitian by unitarity. Holomorphy and dominance identify it with the minor product times the self-pairing.
- 317–332. The transposed inclusion witnesses principal sharpness. Convert level N to the modulus level, invoke convolution vanishing and cancel the nonzero Fock norm.
- 333–355. Assume all real target translates of the initial vector lie in each class's polynomial span. Require the character c to have trivial tame part and the class evaluations of all spanning lifts to vanish.
- 356–372. Decompose any target point into rational, class representative, principal-level and real factors. Triviality of the character and reduction show the principal-level factor fixes the datum.
- 373–385. Define evaluation of the lift at the class as a linear functional of the Fock vector. Rational invariance and equivariance leave only the real translate, which lies in its kernel by the span hypothesis.
- 386–400. State reproduction for a fixed point and all rapid forms of the prescribed level under the combined weight, rank, modulus and spanning hypotheses.
- 401–420. Quantify over a finite index family. The coefficients depend on the point and index pair and express the real convolution by integrals against the modular theta kernels.
- 421–437. Build the evaluation forms and the convolution functional on rapid functions of level N. Boundedness and integrability of the minor product justify linearity under integration.
- 438–454. Containment of the common kernel implies finite span membership by linear duality. Evaluate this identity on ψ. For the containment, deduce the initial lift vanishes and hence the convolution vanishes at x.
