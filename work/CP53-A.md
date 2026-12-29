## Lib/Adelic/Witt/WittTheorem.lean | 1–807

- 1–36. The field version matches left-invertible frames by quasi-reflections. The integral version specializes to the standard form over finite adeles with the 5040th root hypothesis. Split coordinates distinguish z from the hyperbolic pairs.
- 37–71. frameGram pairs a frame with its image, whereas frameMatrix extracts entries. Primitivity requires integrality both of X and of some left inverse, stronger than having columns spanning a submodule.
- 72–107. Descend star to the residue field and use hermitian symmetry. The trace relation for a unit σ cancels the quadratic term in the rank-one update, giving the stated action on vectors.
- 108–141. For the field theorem require nontrivial involution. A left inverse implies injectivity by composition, and a trivial kernel gives a splitting converted back to a matrix.
- 142–176. One nonzero coordinate splits a single column. Solve against an invertible pairing to isolate any column by a dual row. A dimension equivalence writes a subspace as a column span. A unit Gram matrix supplies an explicit left inverse.
- 177–206. A fixed scalar c admits a unit of trace c by dividing z(c−star z) by z−star z. Equal lengths make h(y,y−x) the required parameter for reflecting x to y when nonzero.
- 207–243. Induct over finite sets of columns under a subgroup containing all quasi-reflections. Gram equality preserves previous matches since the new difference pairs to zero with each earlier column.
- 244–274. In the zero pairing case choose one of two dual rows or their sum to detect both new vectors and kill the matched ones. A preliminary reflection gives a product of nonzero factors for the next reflection.
- 275–307. Specialize to the full unitary group. No nondegeneracy of the common Gram matrix is needed. The integral argument instead draws on an orthonormal frame theorem for profinite rings.
- 308–337. Map a skew difference unit from the integers of E into Ô respecting star. The trivial automorphism case gives a frame congruent to identity in the precise form 1 + W(b−1).
- 338–365. Lift unimodular b to GL over Ô, reflect hermitian symmetry along subtype injection and use gᴴB as integral inverse of g. Mapping back gives the required intGL element.
- 366–400. Unit valuations and fixedness allow a one-by-one frame equation. From star c times u times c equal to one, star c times u is a unit of norm u. The next construction needs an invertible simultaneous transporter.
- 401–437. Subtype injectivity recovers the left inverse equation inside O. For square matrices a one-sided inverse is two-sided, giving the exact equivalence with membership in integral GL.
- 438–472. Detect units via all residue determinants. Smith factors p,D,q and place-dependent idempotents provide the correction p e q, with e picking precisely the zero diagonal positions after reduction.
- 473–501. D+e is invertible modulo every place and is a two-sided multiple of the corrected matrix. Correct YL + MᴴXᴴ(1−XL) using factors that preserve both the forward and adjoint equations.
- 502–529. Lift both primitive frames to Ô and apply the simultaneous transporter a. Since aᴴa fixes X, the special frame T for aᴴa also fixes X. Thus aT descends to the standard level with the desired action.
- 530–559. For orthonormal integral columns the adjoint is already an integral left inverse. The next action concerns split-form unipotents fixing columns whose final row block is identity.
- 560–593. Identify the last frame index with z and the earlier ones with the first hyperbolic block. Frame levels give injectivity and all remaining middle and dual row levels are at least ϱ.
- 594–622. Restriction to the frame yields an upper unitriangular matrix. Within besselU its equality to identity already forces all frame columns fixed because omitted rows are controlled by level.
- 623–657. Outside dual columns, middle and dual rows agree with identity. For any row with that property the equation (g−1)B = 0 recovers missing entries using B's dual block.
- 658–691. Apply the isometry equation in each dual row to recover first rows, proving triviality. Frame-column expansion gives the restricted product law with only the right factor required in besselU.
- 692–729. Move the inverse left factor through the split form as an adjoint, then conjugate-transpose the submatrix rule. This yields the two-sided frameGram transformation with conjugate transpose on the left.
- 730–769. Define the Eichler matrix by two rank-one changes. For hermitian J with x isotropic, u orthogonal and prescribed trace, vector expansions give the inverse using −u and conjugate parameter, and the adjoint relation.
- 770–807. Package unitarity without assuming invertibility of J. Write frameGram as fᴴJγf and under the hermitian unit hypothesis obtain conjugate transpose under inversion. The last adjugate column solves the determinant-scaled final basis equation and its last entry is the leading cofactor.

## Lib/General/Analysis/MeanValueAndTaylor.lean | 1–268

- 1–35. Taylor coefficients are normalized iterated derivatives at zero. The file separates local algebra, global uniqueness and circle integration from the real smoothness of matrix operations.
- 36–66. For an integrable f and jointly measurable preserving family apply skew-product Fubini. Identify the normalized circle integral with the 2π average by substitution and apply the closed-disc mean value result.
- 67–101. Bound the supremum by the maximum of half its absolute value and c. Since c is nonnegative and f bounded above, either branch forces the conclusion. Register analyticity from differentiability.
- 102–137. Constant terms are evaluations. Induction gives dilation of the nth derivative by aⁿ without analyticity. Equality of Taylor series determines entire functions by summing at each point.
- 138–169. Local analyticity enables derivative addition and Leibniz convolution after cancelling factorials. Horner induction extends the rules to evaluating arbitrary complex polynomials.
- 170–200. Evaluate Xⁿ for powers. At nonnegative x isolate (x/exp v)ˡ/l!, bound it by the exponential and absorb the remaining positive factors into its exponent.
- 201–234. In finite dimension place a smooth bump inside the neighbourhood of analytic regularity. Check the product only on its topological support to obtain a global smooth representative. Conjugation is real-linear.
- 235–268. Multiplication and adjoint are smooth entrywise. Transfer analyticity of the matrix exponential under the operator norm to the elementwise norm via a continuous linear identity equivalence.

## Lib/Adelic/Witt/SmoothWitt.lean | 1–111

- 1–37. Seek global smooth matrix entries with a local transport condition on the isotropic cone. Choose a ball in the desired neighbourhood and multiply displacement from the centre by a smooth bump.
- 38–74. Inside the ball the bump contracts, outside it vanishes. The denominator h(x,x)/2−h(x,y₀) has the reflection trace everywhere and is nonzero near x₀. Precompose with the bump map to invert smoothly.
- 75–111. On nearby isotropic vectors the reflection coefficient becomes one. For a sign form J, Jx₀ is isotropic and pairs by the positive squared length for nonzero x₀. Compose with the inverse at x₀ to transport from x₀.

## Lib/General/Analysis/FourierTransforms.lean | 1–346

- 1–37. Fourier inversion uses prescribed characters on a compact quotient with Haar probability. The independent decay estimate treats compactly supported amplitudes carrying a parameter-dependent exponential.
- 38–71. Require multiplicativity in both variables, unit modulus, periodicity, quotient separation and index faithfulness. Quasi-period compatibility tests cF(x+a)=F(x). Set up density for a conjugation-stable monoid.
- 72–101. Its generated star algebra separates points and lies in the linear span by monoid closure. Character nonvanishing gives the zero-index identity and identifies conjugation with index negation.
- 102–134. Products remain continuous periodic. Agreement on representatives forces their difference into B₀. By translation invariance a nonzero mean would force a character trivial and thus its index zero.
- 135–168. Unit modulus and summability permit termwise means in a countable family, retaining exactly zero frequencies. Translation divides a coefficient by χ i a, consistent with the negative-index synthesis convention.
- 169–198. Descend conjugate characters to the quotient. Their L² pairings give Kronecker deltas. Stone–Weierstrass and density of the continuous-function embedding complete the orthonormal family.
- 199–233. Norm summability gives a continuous series identified by its Hilbert basis sum and evaluated pointwise. Cancel any nonzero coefficient against a translated quasi-period to force compatibility, then invert the zero series.
- 234–268. Choose v along b, including v=0 at zero frequency. The extra imaginary unit gives a lower bound 1+‖b‖ without dividing by the frequency in the estimate. Prepare the exponential product rule.
- 269–307. Differentiate the amplitude times exponential. Induct uniformly over proper parameter spaces, bounding order zero by compact volume times a uniform amplitude bound and the supplied exponential bound D. Extend parameters to include v and a.
- 308–346. The derivative vanishes off the compact set. Multiplying iF plus its directional derivative by nonzero a clears the phase denominator. The Fourier multiplier absorbs one decay factor, keeping parameters in the unit ball and retaining D.

## Lib/General/Analysis/GaussianIntegral.lean | 1–236

- 1–40. The integral uses Lebesgue measure divided by π to the dimension and an asymmetric shift in x* A(x−a). Computing a single-entry operator norm starts the determinant estimates.
- 41–74. Sum single-entry matrices for an upper norm bound and test basis vectors for the converse. A root of the characteristic polynomial of H⁻¹(2Θ) has real part at least one by pairing an eigenvector against positive H.
- 75–108. Discard singular H directly. Otherwise multiply eigenvalue norm bounds and expand the determinant for Ostrowski–Taussky. Strict accretivity means positivity of A+Aᴴ.
- 109–144. Apply that inequality to A+Aᴴ to exclude zero determinant. Real restriction of scalars yields Jacobian ‖det u‖², reciprocal for Haar pushforward. The measurable embedding handles arbitrary lower integrals.
- 145–176. Compare squared sup norm with the sum of squared coordinate norms. Factor A+Aᴴ=BᴴB and unitarily diagonalize the imaginary part after inverse congruence, obtaining diagonal real parts 1/2.
- 177–206. Reconstruct A by congruence. In two real coordinates the two complex linear coefficients have squares summing to zero. Thus the shift drops out of the one-variable Gaussian integral π/d.
- 207–236. Change to y=Px, factor the exponential over coordinates and integrate each. The normalization cancels π factors and the inverse Jacobian combines with diagonal reciprocals to give the complex reciprocal determinant.

## Lib/General/Measure/IntegralOperators.lean | 1–450

- 1–36. The file separates coordinate changes on σ-finite powers, growth bounds for general measures, cocompact integrability and tensor products of contractions tested on bounded functions.
- 37–68. Compare inverse currying on rectangular boxes, using the sigma product formula. Reindexing then gives ordinary currying and exchanging finite indices while preserving volume.
- 69–103. Integrate t^(p−1) over (0,1] for p positive via the interval integral. For the layer bound set p=A−ed and M=K^d V, requiring A>ed.
- 104–136. For t≤1 replace the inverse superlevel by u≤1/t, and above one use emptiness. The layer formula and A≤cp absorb the reciprocal p after integration, without assuming finite V.
- 137–170. With finite V choose c=A/(A−ed) to establish integrability. Nonnegativity and a finite upper bound justify monotone real conversion for general admissible c.
- 171–205. Package convergence and estimate together. Cocompactness bounds continuous invariant functions by a compact orbit cover, so a finite ambient measure suffices.
- 206–238. Pull the compact bound to every point by invariance. For product subgroups take products of compact representatives. Begin Tonelli for a possibly dependent family of finite-index products.
- 239–270. Empty factor spaces give zero on both sides. Otherwise fix unused coordinates and induct on marginal integrals, extracting the unchanged factors. At infinity real conversion gives zero in the weighted norm inequality.
- 271–303. Finite weighted norm integral controls integrability after scalar conversion. Joint measurability permits parameter integration with an s-finite measure. IsL2Contraction distinguishes integration measure μ from input norm measure n.
- 304–341. Apply the first operator in one variable and bound its output uniformly in the second using kernel integrability. Fubini factors the action. Apply the second contraction, interchange nonnegative sums and integrals, then use the first.
- 342–373. Transfer along a family index equivalence and measurable equivalences preserving all three measures. For finite powers assume σ-finiteness at each coordinate, joint measurability and row integrability.
- 374–413. The empty product is a Dirac calculation. Separate coordinate zero, prove integrability of the remaining product, combine binary contractions and transport by the finite successor equivalences. State the general finite product result.
- 414–450. Number any finite family by Fin and reindex all three measures and the kernel choices together. padTuple appends t then ones. unitOrOne defaults to identity outside units and retracts the embedding of units. Openness gives continuity at units.

## Lib/General/Analysis/PackingAndSobolev.lean | 1–261

- 1–36. Packing controls both counting and negative powers. The Sobolev argument instead bounds corner evaluation by a hierarchy of word-indexed L² integrals for a finite alphabet.
- 37–67. Compare disjoint balls of radius m/2 with a ball of radius R+m/2. Cancel a positive finite ball measure and use dimension scaling to bound extended cardinality.
- 68–99. Apply counting measure with all sets measurable and radius Rr on each sublevel. For inverse powers normalize by m, using a separate lower bound on lengths and n≥dimension+2.
- 100–132. Remove the factor mⁿ and absorb 1+n/2 by Bernoulli to obtain (5/m)ⁿ. Start trace control by differentiating squared length times (t−ε)/ε.
- 133–166. Use Cauchy–Schwarz and ε≤1 to bound the derivative. The intermediate value interval lies inside the image whose measure is bounded by the derivative integral. Parameter hypotheses hold simultaneously in t almost surely.
- 167–200. Tonelli and the finite sum square inequality produce |L|Λ² times the sum of energies. Cube control assumes integrated bounds only up to word length |D|, with derivatives indexed by prepending letters.
- 201–230. With coordinate d fixed at zero, apply the parameterized trace on the slice, checking updates remain in the cube. Reformulate the full cube by marginals with other coordinates zero.
- 231–261. Remove one coordinate at cost 2(1+(|L|Λ)²)/ε. Measurability permits distributing marginals over sums, and both original and extended words fall within the inductive length allowance.

## Lib/General/Measure/FibreMeasure.lean | 1–235

- 1–37. LeFibreMeasure is a comparison tested by local averages. No disintegration or uniqueness is constructed here. The initial Fatou argument only needs measurability on the parameter space.
- 38–70. First countability permits passing a liminf through the lower integral. For c below A b shrink to a finite positive open neighbourhood where A exceeds c and cancel its mass. The definition tests every sufficiently small open subset.
- 71–102. Assume measurable weighted coordinates dominated in integral on V, continuity at b for almost every parameter and fibre compatibility wherever the weight survives. The product liminf inequality handles extended-valued weights.
- 103–135. Insert the indicator of the inverse image, separate zero weights, enlarge to V and apply domination. Pull back the resulting bound to b. A product parametrization preserving measure works with unit weight and V universal.
- 136–170. Enlarge ambient mass and decrease candidate mass by monotonicity. Changing π almost everywhere for μ suffices. Move finite scalar factors onto the test function. A preserving homeomorphism transports small open sets using injectivity.
- 171–202. For two successive comparisons choose a rectangle inside the controlling neighbourhood. Continuity of π₂ keeps its open restriction lower semicontinuous. The first comparison absorbs the factor ν S before the second bounds the final integral.
- 203–235. With s-finite measures integrate over the parameter first. Fatou preserves lower semicontinuity, and the commutation law makes the restricted domain a product. For a single continuous measurable map pull back the test directly.

## Lib/General/Measure/QuadricDisintegration.lean | 1–649

- 1–35. Index levels by skew b corresponding to hermitian δ⁻¹b. Uniqueness at each level will depend on continuity of compact test integrals. TraceOne chooses a scalar plus its conjugate equal to one.
- 36–70. Characteristic zero fields take 1/2. Place combines a locally compact Polish Borel star ring with Haar volume, a skew unit, skew Haar measure, modulus, additive character and kernel bound.
- 71–106. Assume a normalized split into two skew coordinates, determinant scaling, units almost everywhere and a locally integrable inverse square-root majorant. The kernel condition bounds Fourier L¹ by a possibly infinite constant.
- 107–141. Skew elements form a closed Polish locally compact subspace. The units embedding makes ring inversion extended by zero measurable. Cancelling pushforward scaling requires a finite nonzero constant.
- 142–177. Restrict integral comparisons to a full-measure predicate. Nonnegative compact tests have finite integrals. Joint continuity and common compact support permit real Bochner conversion to prove continuity in parameters.
- 178–212. Combine those assertions for skew parameters and use product reassociation plus the two-coordinate equivalence to join vectors on a disjoint union while preserving volume.
- 213–241. Add a hyperbolic plane to T. In flatChart the first coordinate solves for a prescribed form value using inverse conjugate t and adds t times a free skew element. The formula extends to nonunits.
- 242–277. Push product measure through the chart. IsDisintegration requires continuity and finiteness for compact nonnegative continuous tests plus an integral identity for measurable joint tests. Unit determinant norm implies modulus one.
- 278–308. The modulus of a unit is finite, positive and reciprocal under inversion. Transfer determinant scaling from one-dimensional matrices to scalar multiplication. The inverse skew unit remains skew.
- 309–345. Recover the first skew coordinate by multiplying the trace by δ. Injectivity permits comparing pushforwards through the splitting map. Evaluate the resulting product scaling on squares to get modulus exponent −1/2.
- 346–379. Taking the skew part of τuβ equals uβ for hermitian u by trace one. Register joint chart measurability and convert hermitian levels Γ to skew δΓ.
- 380–416. For invertible t the skew terms cancel in the hyperbolic pairing and the trace equation gives δ⁻¹b. Bound a skew set by translating its square into a scaled splitting preimage.
- 417–445. A compactly supported continuous majorant of each compact gives local finiteness of each disintegrated measure. To compare two candidates test them by compact nonnegative functions integrated over finite-measure base sets.
- 446–478. Insert the base indicator into the joint identity. σ-finiteness gives almost everywhere equality and continuity with Haar support gives equality everywhere. A matrix with continuous left inverse preserves compact support on pullback and transports the form.
- 479–510. For compact K the projected t,w stay in compact sets. Bound a compact image of four copies of K by volume N and integrate the local majorant times √N over the projected box.
- 511–543. Almost every t is a unit. Differences eliminate the affine offset and put the scaled skew differences into that compact image. Outside the projected box the fibre is empty. Start the s substitution by shifting the split coordinates.
- 544–575. Scale the second skew coordinate by t times its conjugate, cancelling the inverse conjugate Jacobian exactly. Swap integrals and apply the form identity. For continuity in b seek a compact bound on a.
- 576–610. Recover a by the skew part of conjugate τ times s/t, independently of b. Continuous integration on the projected support applies. Bound every fibre integral by sup f times the largest support preimage mass.
- 611–649. For hermitian T dominated convergence gives continuity at each b with a common integrable majorant. Reassemble volume in s,t,w coordinates, apply the chart substitution for unit t almost everywhere and interchange b with the other variables.

## Lib/General/Measure/IdempotentKernel.lean | 1–225

- 1–35. The general identities concern preserving maps and skew products on s-finite spaces. Idempotent kernels additionally assume a pointwise convolution relation for every inserted group element.
- 36–66. Require global boundedness and strong measurability. Continuity on a second-countable Borel space suffices given boundedness. Composition retains the property and gives L∞ membership for every measure.
- 67–99. Use L∞ multiplication for integrability. Square-root comparison and Hölder bound a lower integral squared without requiring measurability of h. A preserving map pulls integrability to the product for Fubini.
- 100–134. Jointly measurable T with each slice preserving μ yields a preserving skew product. Integrability transfers before the swap of iterated integrals and removal of T.
- 135–167. Combine both skew-product conclusions. The product of integrable scalar factors times bounded translated F is integrable. On a complete target exchange the two integrations and move scalars back outside.
- 168–198. For left invariant μ substitute (j x)⁻¹g, preserving the measure and cancelling j x in F. The remaining inner coefficient is the convolution evaluated at g. Package both identities.
- 199–225. Assume continuity, integrability, conjugate symmetry under inversion, nonvanishing at identity and the full two-variable convolution law. Specializing x to identity gives self-idempotence by cancellation.

## Lib/DiscreteSeries/Bruhat/FloorFibre.lean | 1–461

- 1–35. At the complex place order the hyperbolic pairs below z and the positive middle basis. Both frame and dual comparisons carry a half from the real quadratic constraint.
- 36–69. A sum-index inclusion acts by adding the two embedded coordinate vectors. Complementary injective parametrizations permit fixing one coordinate block and measuring the remaining block by Lebesgue measure.
- 70–102. The combined map is bijective and its volume-preserving embedding recovers the specified coordinates. Opposite indices are involutive, so ranges of opposite subtypes have an explicit predicate. Set the skew level to it/2.
- 103–134. Pushing dt/2 through t↦t/2 then multiplying by i produces skew Haar measure. Identify hermitian levels via real parts. The split map yields complex volume in coordinates t/2+β.
- 135–165. The flat chart on a hyperbolic plane plus hermitian T realizes the real level for almost every parameter. Dependence on the level is continuous even with the chart's total inverse convention.
- 166–198. Substitute skew levels in the disintegration identity for tests ignoring the first argument. Apply weighted coordinate comparison with constant 1/2. The floor version starts by mapping through the complex basis.
- 199–231. Pull back J₁ along the floor basis and map the comparison to floorVolume. On lower floors pairings read opposite coordinates, so frame constraints first select a complementary coordinate block.
- 232–263. Opposites preserve floor, making the lower coordinates complementary to V_b and their frame values zero. Compose this linear comparison with the quadratic one at the diagonal level. Define the affine dual point.
- 264–296. Expanding its form leaves 2 Re μ and the higher-floor vector's form. Lower-floor pairings plus e_a fix opposite coordinates, leaving e_a and strictly higher floors free.
- 297–325. Check the complementary index ranges case by case. The fixed component gives e*_a. Identify the one-dimensional free factor with μ and transfer volume by sum indexing to obtain the linear comparison.
- 326–356. Skew complex elements have zero real part. For fixed v split μ into t/2+β shifted by −q(v), remove the shift by translation invariance and recover the dualPoint pushforward by Tonelli.
- 357–389. Choose q as half the higher-floor form. The zero slice is the Heisenberg orbit map by orthogonality, and doubling the real part cancels the quadratic term at all levels.
- 390–425. Move the half-density outside the integral, exchange t and v and recognize the shifted coordinate formula. Compose with linear constraints to bound the half-scaled dual-vector measure at zero norm. State the reversal under inversion.
- 426–461. The inverse product rule and Tonelli reverse convolution. Inversion commutes with embedH. At and above ϱ the Heisenberg measure is a point mass at identity. Below ϱ negate v and reflect β about a v-dependent shift, preserving additive Haar.

## Lib/DiscreteSeries/Bruhat/FloorGroups.lean | 1–1016

- 1–35. The descent uses decreasing fixers and partial triangular groups alongside growing unipotent groups. Double-coset invariance concerns leading minors of the pairing matrix, while the additive character reads frame entries.
- 36–72. Levels distinguish the two members of a hyperbolic pair. floorOf instead groups each pair together, with z at ϱ and the remaining middle basis one floor higher.
- 73–105. Define the opposite index by swapping each pair and orbitPoint by applying the inverse to a frame vector. The case split relates level to floor and proves that opposition preserves floor.
- 106–142. Opposite levels sum to 2ϱ. Split Gram entries on hyperbolic rows or columns select the opposite index. Weyl columns exchange only selected pairs with unit parameters.
- 143–172. The inverse matrix uses conjugated parameters, verified entrywise along with form preservation. Prefix exchanges take units everywhere, while a single floor exchange defaults to identity for nonunits or out-of-range floors.
- 173–206. H_l fixes columns below l. The truncated unipotent merges remaining levels at ϱ. A floor step intersects the next truncation with H_l. Q_l imposes column restrictions closed under multiplication by level comparison.
- 207–244. Read the isometry equation in the opposite row of a fixed hyperbolic column to recover fixed rows as well. The row conclusion requires a hyperbolic pair. State the merged-level entry test.
- 245–277. Spell out Q_l membership and the floor of each frame vector. Inverse orbit equality translates to a forward equation. Only the frame index has floor b and level at most b.
- 278–313. For s in H_b the next Q condition exactly fixes the frame column, recovering earlier rows from H_b. Equal forward images under σ,τ thus put σ⁻¹τ in that intersection.
- 314–346. All Q contain besselU, which equals the truncated unipotent from ϱ onwards. Entry comparisons give increasing truncations and decreasing fixers and Q groups.
- 347–375. H_0 is full and H_l is trivial from ϱ+2. There Q becomes besselU. On H_ϱ the preceding Q condition adds fixation of z. Each H_l lies in Q_l.
- 376–411. H_l intersects earlier truncations trivially by fixed rows and columns or merged levels. A single floor step has at most its own frame superdiagonal entry nonzero. The fixer inverse is triangular for truncated levels.
- 412–444. Thus H_(l+1) normalizes the lth step. Conjugating an earlier truncation preserves each superdiagonal by fixed row and column for a<l or vanishing on both sides otherwise.
- 445–478. Multiplication on either side by splitGram exchanges hyperbolic coordinates. Inclusion of indices of floor at least l extends a vector by zero, with explicit subtype evaluation.
- 479–512. For l≤ϱ earlier rows are hyperbolic and fixed. This intertwines the remaining square block action with zero extension. A right factor in Q_(b+1) preserves the projected frame column of a fixer.
- 513–546. Compare terms using lower fixed columns or the restricted column condition. Swapped Weyl columns are supported on the opposite row, all others are identity columns. A floor Weyl element lies in its fixer.
- 547–578. For exchanges below l reduce both matrix products to one summand per entry. Exchanged rows and columns of H_l are fixed, giving commutation. The empty prefix acts trivially.
- 579–609. Separate previously exchanged columns from new ones to factor the successor prefix. Updating the next parameter leaves the current prefix unchanged. Conjugating the parameters implements inverse.
- 610–640. Move the prefix and inverse past H_l. The diagonal pairing for στ⁻¹ equals the pairing of inverse orbit points by applying σ to both. Single-floor exchange recovers the parameter.
- 641–675. For j≤l restrict to the first j frame indices. Outside rows vanish on these columns by level ordering, so restriction commutes with right multiplication. The triangular restricted factor has determinant one.
- 676–707. Move the inverse left action to an adjoint by isometry. Twice apply right invariance and determinant conjugation, yielding both-sided invariance for Q_l up to order l and all orders for besselU.
- 708–739. For j≤l≤ϱ the Weyl frame block is diagonal with first j parameters, giving their product. Only dual indices have levels above the middle, preparing the vector projection rule.
- 740–776. Vanishing of earlier dual coordinates neutralizes the possible changes from truncated unipotents. For Q_j recover the dual row a<j from column a of its inverse using the form equation, except in earlier dual columns.
- 777–809. Thus e*_a coordinates survive whenever earlier dual coordinates vanish. Define H as the fixer at ϱ+1 and S as Q at the same index, leaving the κ block free.
- 810–841. Hermitian invertibility of the middle form passes to splitGram. Right multiplication by an element fixing all non-κ columns leaves every frame image and hence frame matrix unchanged.
- 842–875. Both U₀ and H fix frame columns. Such fixers lie in S. Characterize S by agreement with identity on each frame column at levels at least that column's index.
- 876–908. The restricted columns and derived dual rows force full block upper triangularity, inherited by inversion. Consequently S normalizes besselU. Define the sum of adjacent frame entries.
- 909–937. In an S product only the two endpoint summands can contribute to each adjacent entry and both diagonal factors are one. Principal level membership requires integral GL and scaled difference integrality.
- 938–977. Frame injectivity removes the diagonal term in scaled superdiagonal entries. The sum vanishes on H. Each entry of h agrees with uh or identity. Normalize the inverse product to obtain the corresponding dichotomy for h⁻¹.
- 978–1016. Transfer integrality and congruence entrywise using the dichotomy. Divide two admissible elements to cancel the common right factor y. Regroup by normalization and strip the leading unipotent, placing h′/h in the level subgroup and bounding admissible h by one right coset.

## Lib/DiscreteSeries/Bruhat/FloorMeasures.lean | 1–1138

- 1–34. Floor descent builds Heisenberg coordinates, ordered products, invariant convolutions and floor quadric measures before deriving a Plancherel inequality. Right convolution by a point translates on the right.
- 35–68. Work first with a commutative star ring, trace-one element and hermitian unit split Gram matrix. Extend higher coordinates by zero and add a skew parameter for each hyperbolic floor.
- 69–105. Apply the Eichler construction to e_a and −v. Skewness and trace one supply the parameter trace. Its action adds the dual coordinate times v and corrects along e_a by the pairing and quadratic term.
- 106–141. Only row e_a and column e*_a can differ from identity. Zero extension gives membership in the floor step. A fixer through a acts on higher coordinates by its square block and fixes e_a.
- 142–175. Isometry then preserves the dual coordinate and conjugates by acting on v alone. Multiplying Heisenberg elements adds vectors and corrects the central coordinate by the skew part of τh(v′,v), in that order.
- 176–207. Write an isotropic vector with dual coordinate one as e*_a+v+d e_a. Its trace equation recovers a skew parameter from conjugate τ times d. Apply to suitably scaled columns of the fixer.
- 208–240. A scaled hyperbolic column remains isotropic and vanishes in lower rows. Agreement on e*_a plus quotient membership in Q_(a+1) intersect G_a forces quotient membership in G_(a+1).
- 241–277. Match the dual column to a Heisenberg element and apply to the inverse for the desired product order. For nonhyperbolic floors take the step identity. Induction gives Q_j inside G_j times truncated unipotents.
- 278–308. Conjugate the unipotent factor across H to obtain S=UH. To normalize U₀ first normalize U, then factor s⁻¹ and use multiplicativity on the frame with the H factor invisible.
- 309–340. Build induction over truncations starting at identity, peeling off a left factor lying in both G_j and the next truncation. Prepare a Heisenberg representation of every step element.
- 341–374. The matched quotient lies in a trivial intersection, yielding existence of parameters. For the orbit bijection, the dual column has earlier coordinates zero and is isotropic by form preservation.
- 375–410. The dual row formula gives normalization. Equality of images forces trivial quotient and the previous parametrization gives surjectivity. Ordered products lie in the prescribed truncation. Its zero case has a unique empty tuple.
- 411–443. Factor u⁻¹ and reverse the order to append a final step. Comparing another decomposition places the discrepancy between prefixes in a trivial intersection, fixing the final factor and reducing prefix uniqueness to induction.
- 444–478. Specialize at ϱ for besselU. Inversion negates v and subtracts β from the skew part of τh(v,v). Since frame vectors lack a dual component, the restricted action changes only row a.
- 479–513. Conjugation transports v by the higher block, turning the only contributing adjacent entry into −h(v,s⁻¹f_(a+1)). Define floorVolume as higher-coordinate Haar volume pushed through zero extension.
- 514–547. A middle hyperbolic basis supplies a Gram identity, dimension equality and unit determinant modulus for T. The Weyl law pushes weighted volume through inverse floor exchange. Reindexing by a bijection preserves volume.
- 548–580. An inclusion pulls the form back to a submatrix. Factor any injective enumeration of the floor indices through a bijection to obtain floorVolume, including the middle block at top.
- 581–615. Extend the middle basis columns by zero, append unchanged higher hyperbolic pairs and reorder with the distinguished first pair separated. The explicit list distinguishes middle and exterior pairs.
- 616–648. Compare all six column cases and compute the Gram matrix by inclusion and block multiplication. Reindex the middle basis to a square matrix whose Gram square is identity, giving a unit determinant.
- 649–679. The fourth power of the determinant modulus equals one by the hypothesis on T. Matrix scaling then preserves volume. Compose reordering, middle basis change and inclusion for the floor version.
- 680–711. Heisenberg measure is the parameter pushforward below ϱ and Dirac at identity afterwards. Both are s-finite. Fixers are measurable by entry constraints and the unitary inclusion is a closed embedding.
- 712–748. Use matrix entries to prove continuity for unit-valued Weyl parameters and the polynomial Heisenberg map. The floor Weyl map on all scalars only claims measurability by splitting on unit membership.
- 749–779. Fixed lower columns give a triangular decomposition with identity outside block, so the remaining determinant is unitary and the block preserves volume. Heisenberg measure is concentrated on the corresponding floor step.
- 780–808. In the trivial case the step itself is identity. Otherwise write the translating element in Heisenberg coordinates. Absorb the vector-dependent skew translation first and the vector translation next, on either side.
- 809–843. Moving a higher fixer through the floor measure applies its volume-preserving block to v, leaving β unchanged. Define descending and ascending convolutions with empty product Dirac, inheriting s-finiteness.
- 844–878. Dirac convolution yields left and right substitutions, hence the intertwining integral identity. Reverse convolution integration by Tonelli and compute set masses by sections. Measurable subgroup concentration passes through convolution.
- 879–909. Almost sure commutation of point masses with ν implies commutation of measures by testing lower integrals. Split a descending convolution by length, keeping higher indices on the left. A nonzero integral detects a nonzero point on any conull event.
- 910–939. Push chart measure through floorBasis with default skew level from the frame diagonal. Its Gram square identity produces a left inverse. The volume transformation and disintegration transport give the floor identity.
- 940–975. Left invariance on the stabilizer gives constancy on inverse orbit fibres inside G_b. Standard Borel hypotheses yield a measurable factor extending to all vectors. Descending convolutions remain in the starting fixer almost surely.
- 976–1008. Commute the Dirac mass of a G_j element past each earlier step by induction. Since η_j is concentrated on G_j, it can also move to the front of the ascending convolution.
- 1009–1037. Use truncation induction and both convolution orders to absorb each floor factor on either side. Monotonicity of truncations and closure under multiplication give almost sure membership.
- 1038–1070. For measurable integrable f expand the damped square over two copies, using unit modulus for absolute integrability. Split the additive character over coordinates and apply Cauchy–Schwarz to translates of f.
- 1071–1102. Nonnegative damping identifies the norm with the integrated square. Exchange integration, pass to difference coordinates and use product Tonelli to raise the one-variable Fourier L¹ bound to the coordinate count.
- 1103–1138. Dilate the supplied kernel toward one. For unit dilations matching changes of variables cancel the modulus powers and leave (kernelBound/modulus η)^dimension. Density of units at zero and Fatou remove damping, giving an inequality.

## Lib/DiscreteSeries/Bessel/Basic.lean | 1–679

- 1–35. The middle block is identity on X₀ plus a line of norm −N. Introduce the compact-factor embedding, complex unipotent parameters, pushforward measures and equivariance defining Bessel functions.
- 36–67. H fixes the complement of the κ-indexed basis. Set up extension of the identity-form unitary group over a commutative star ring into the split unitary group.
- 68–100. Block multiplication proves the extension homomorphic and unitary. To go backwards extract the κ block. Orthogonality to z and cancellation by unit N force the extra z-row entries to vanish.
- 101–135. The remaining Gram equations give a unitary κ block and recover H exactly. Under trace one and hermitian invertibility factor S using the embedding. Prepare a lift of one strictly upper row.
- 136–164. Place negative conjugate row entries at dual indices and scale the z coordinate by inverse N before conjugation. Earlier zeros make this a higher vector. The associated Heisenberg frame row realizes the requested change.
- 165–199. Replace rows below the truncation index by identity rows. Multiplication on the right restores the next row since its column is still a basis vector. Start decreasing induction at the identity.
- 200–235. Apply one-row existence to the difference from identity and multiply frame restrictions. Truncation at zero gives full surjectivity. Specialize to the complex group with z of norm −1.
- 236–269. Define columns for the frame, dual frame ending in the distinguished positive vector, isotropic, positive, dual and z blocks. U₀ parameters are a complex rectangular matrix and a real square matrix.
- 270–304. frameVector uses inverse motion in Euclidean coordinates, whereas realFrameGram uses forward motion. Extract selected complex entries and imaginary diagonal dual entries real-linearly. U₀ excludes frame columns.
- 305–340. U free entries also include later first-block columns and every middle column. actOnCols replaces action on orthonormal columns. Complete upper entries continuously to a triangular matrix. Verify J₁ is a hermitian involution.
- 341–377. Promote J₁ to a hermitian unit and set up explicit coordinates with the L² operator norm. Disjoint basis column families have zero ordinary Gram product.
- 378–410. Injective basis inclusions have identity Gram, yielding cancellation in associated products and an operator norm bound of one via the adjoint norm identity.
- 411–443. Expand J₁ into paired isotropic and dual columns and signed middle projections. Orthogonality verifies the skew correction minus aaᴴ/2 in unipotentOf. The embedded positive unitary preserves ordinary operator norms.
- 444–476. Lift the upper matrix using its principal block a and final column v. det a=1 permits adjugate inversion. Expand against J₁ to check unitarity and identify embedH via actOnCols.
- 477–509. Only three off-diagonal blocks can change in unipotentOf, all above the level diagonal and outside frame columns. Products with H fix the frame. The lift restricts to the prescribed upper matrix.
- 510–542. Check the lift first against Q_ϱ. Its forced dual rows bypass direct adjugate expansion. The middle block is explicit and remaining possible violations contradict level order.
- 543–573. Pull candidate dual columns back by s⁻¹. Duality fixes the dual and z rows, while isotropy gives the hermitian part of the first rows. Extract the other coordinates from positive rows and skew part.
- 574–607. Correct a frame fixer on the right to fix the dual columns too, leaving embedded H. An embedded element in U₀ is identity by the equal-level middle block. Apply the correction to u⁻¹.
- 608–641. Thus unipotentOf parametrizes U₀. Define its measure by Lebesgue pushforward and U measure by u₀ times the lift. The quotient uses an orbit cutoff on G₁. Invariance is established separately.
- 642–679. Right convolution integrates x(a⁻¹) acting on F(ya). Bessel functions are bounded strongly measurable with left transformations by wave of the root sum and by the unitary representation. Convert matrices to unitary Euclidean operators.

## Lib/DiscreteSeries/Bessel/SchurBound.lean | 1–672

- 1–36. The trace formula concerns the root sum and the conjugated inverse sum. The analytic argument needs fixed vectors for convolution with an idempotent kernel and unit-modulus equivariance on the quotient.
- 37–69. Build a matrix with one selector for adjacent frame entries and another for dual columns of Ju. Its trace against u uses only the split form and isometry relation.
- 70–102. Exchange finite sums and rewrite Ju by the adjoint inverse to obtain the two sums. On S additivity and vanishing at identity turn the inverse sum into its negative.
- 103–134. Integrable essentially bounded functions have matching extended and real squared integrals. Inversion invariance gives the kernel translate identity. Prepare the adjoint version of ψ*x=x.
- 135–169. Conjugate at y⁻¹ then left translate to reproduce the adjoint function. On a unimodular locally compact Polish group use skew Fubini for integrability and continuous translation in L¹ paired against L∞ for continuity.
- 170–198. A uniform norm integral bounds the convolved function. Bounded measurability controls each translated weighted integrand. Apply the earlier convolution formula to inverted weights for associativity.
- 199–232. For an inversion-invariant subgroup measure admitting a cutoff, unit-modulus transformation implies equal norm distributions under right translation. Combine this with quotient integrability to control translated product sections.
- 233–265. The integrated section norm is constant apart from the weight. A bounded test function then permits Fubini in the inner pairing. The target translate identity additionally assumes F*ψ=F and real ψ(1)=d.
- 266–296. Define the coefficient k by pairing F against right translates. Common left phases cancel, giving dependence only on s⁻¹t. Inversion conjugates k. Boundedness and reproduction on the right give left reproduction by conjugation.
- 297–329. Insert both reproductions, use convolution exchange and the full idempotent identity to obtain k(g)=ψ(g)k(1)/d. Rewrite weighted averages as convolution at one and pass fixed inner products inside.
- 330–359. Express vector distances by the continuous coefficient. For integrable x fixed by bounded ψ, apply the translate identity with the trivial subgroup and conjugate inverse x to derive scalar Schur orthogonality.
- 360–392. For abstract vectors with the stated kernel pairings infer continuity and squared length q from the diagonal. Convolution against x has coefficient q x(a⁻¹g)/d by reproduction.
- 393–424. Pair the convolved vector at identity with itself. Conjugate symmetry and inversion give its squared norm as q times the squared integral of x divided by d. Prepare integrability on the algebraic span.
- 425–455. Span induction carries integrability through addition and conjugate scalar multiplication. Multiplying by a bounded second coefficient remains integrable, allowing two-variable induction for Schur orthogonality.
- 456–489. Reduce pairs of generators to the scalar translate relation and extend sesquilinearly. For V in the span closure extend the test inequality by closedness, handle infinite B separately, then cancel nonzero finite squared length.
- 490–520. Test the z-weighted vector average against elements of the span. Integrability and boundedness hold for their coefficients, whose squared integral is determined by taking equal arguments in orthogonality.
- 521–548. Lower-integral Cauchy–Schwarz gives the required test bound. The orthogonal complement annihilates the average, proving closure membership. Convert bounded integrable functions to L² for quotient applications.
- 549–580. Self-convolution at one identifies real d with the integral of |ψ|². The quotient estimate combines F*ψ=F, ψ*x=x and integrable z. The second convolution uses z composed with inversion.
- 581–609. Realize translated F as L² vectors with the required inner products. For Z=x convolved with inverted z apply the abstract estimate and use d≥0. Fubini equates the self-pairing of F*Z to its pairing with the vector convolution.
- 610–641. Compare norms by Cauchy–Schwarz, convert the L² norm to the lower integral, then use associativity to finish the estimate with two factors of inverse d. Return to the concrete Bessel subgroup.
- 642–672. Decompose s into a unipotent and embedded unitary. The scalar phase and fixed linear isometry commute with weighted translation integration and preserve norm. Dirac measure at identity gives pointwise invariance.

## Lib/DiscreteSeries/Bessel/UnipotentHaarMeasure.lean | 1–949

- 1–35. Free entries are selected complex coordinates plus imaginary dual diagonal entries. The aims include exact Lebesgue normalization on U₀ and U and controlled balls and orbit slices for U₀.
- 36–69. Establish right invariance by coordinate translations and conjugation invariance by dilation. The frame fixer imposes extra identity columns alongside the unitriangular restrictions. No Bessel model existence is asserted.
- 70–101. embedH is continuous by its matrix formula. IsUnimodularHaar bundles both translations, inversion, σ-finiteness and cutoff existence. Seek a level-dependent contracting conjugation for T≥1.
- 102–132. Use diagonal powers T^(ϱ−level), paired exponents cancelling. Above the block diagonal each factor is at most 1/T and elsewhere the difference from identity vanishes. Convert entry bounds with cost r².
- 133–166. On an entry-defined closed subgroup normalized by S use Haar scaling as a positive multiplicative character of its normalizer. Dilations preserve prescribed identity entries, so normalize the subgroup too.
- 167–193. Replace the unipotent component by its bounded conjugate without changing the character. Bound images of the radius-two ball uniformly. Translation fixes the finite positive supremum of scaled masses, forcing character one.
- 194–227. Right multiplication by g in U acts on selected coordinates by an affine map. The complex linear part has determinant one by reversed level triangularity. The real part is a translation over complex coordinates.
- 228–260. Center coordinates at identity. Every nonzero term in (u−1)(g−1) uses a free position by level and prescribed-entry conditions. Reindex those terms bijectively to verify both complex and imaginary outputs.
- 261–294. For a closed S-normalized subgroup of U conjugation invariance gives right invariance of abstract Haar. Injective measurable coordinates let the volume-preserving translation law imply right invariance of the candidate measure.
- 295–326. Compare by Haar uniqueness, using a normalized Gaussian integral to exclude zero and infinite multipliers. Properness gives the cutoff. Verify continuity of explicit unipotents and lifts, then characterize free U columns by level.
- 327–356. Exclude frame columns to recover U₀ positions. Pair the two ordered real off-diagonal entries with each upper dual position, adding diagonals separately for the full square sum.
- 357–389. Read the positive and dual blocks of the linear parameter map. Off-diagonal skewOfReal combines two coordinates with sum and difference divided by √2, preserving their summed squares.
- 390–422. Zero energy forces injectivity and counting complex entries twice gives dimension equality. Gaussian integral normalization proves measure preservation of the equivalence. The nonlinear formula introduces a shear.
- 423–455. Apply the inverse equivalence at second parameter zero. Positive columns show the first parameter unchanged. Affine dependence on the second adds exactly the continuous shift determined by the first.
- 456–483. Parametrize both U₀ elements and cancel the linear equivalence then the common shift. For measure preservation integrate the shear fibrewise by translation before applying the equivalence.
- 484–518. Apply the general Haar criterion to U₀. For two U elements with equal coordinates multiply both on the right by the inverse of the second. Their quotient now has identity coordinates.
- 519–553. Above-diagonal frame entries are free, so the quotient fixes the frame. Restrict to U₀ coordinates to obtain identity. Prepare to regroup U coordinates into frame entries and remaining U₀ coordinates.
- 554–581. Since the smaller member of a strict pair cannot be last it indexes an e row. Together with U₀ positions these pairs enumerate U positions bijectively. Reindex, split and reassociate preserving volume.
- 582–610. For fixed upper frame entries x right multiplication by the chosen lift preserves the distribution of U₀ free coordinates. This yields a preserving skew product with x unchanged.
- 611–644. The frame block recovers exactly x, identifying regrouped coordinates and giving two-sided Haar on U by the criterion. Introduce matrix Eichler coordinates ω,μ with μ+μᴴ=ωᴴω for U₀.
- 645–678. Orthogonality leaves only ωᴴω′ as the quadratic correction in the group law. For explicit parameters ω=aᴴ and μ=aaᴴ/2−sk b. Both are continuous signed block extractions.
- 679–714. Extracting the two blocks recovers the input pair for any Eichler expression. Parametrization then reconstructs every U₀ element and determines its product in these coordinates.
- 715–746. Define closed balls by operator norm bounds ρ and ρ². Submultiplicativity bounds the mixed scalar term by ρρ′, yielding addition of radii by nonnegativity.
- 747–775. For positive radius dilate the rectangular complex parameter linearly and the real square parameter quadratically. The determinant is ρ^(2ϱ(k+ϱ)). Surjectivity and the unit-ball preimage give exact volume scaling.
- 776–806. The identity lies in the interior for positive radius, ensuring positive mass. Coordinate projections are contractions and the group norm is at least one, so an operator norm bound implies ball membership.
- 807–840. Conversely the four Eichler terms bound norm by (1+ρ)², giving compactness. Increasing r²t by t costs at most three in volume since the exponent is at most r² and exp(1)<3.
- 841–874. If uy=u₁g with y,g bounded by T, then u₁⁻¹u has norm at most T². Add radii. A tube needs compactness, a measurable base of positive finite mass and containment of bounded translates.
- 875–909. The remaining slice condition gives an indicator integral estimate. For T≥8r take the homogeneous base of radius r²T² and act on the compact ambient norm ball of radius T.
- 910–949. Bound 1+ρ by T⁴ for the T¹⁰ norm estimate. A nonempty orbit slice translates into the enlarged homogeneous ball, giving the factor three by right invariance. Register σ-finiteness of ambient Haar.

## Lib/DiscreteSeries/Bessel/FrameFibre.lean | 1–326

- 1–36. Compare Gram fibre bounds with ambient Haar normalized by the compact dual. A tuple with definite complement needs H averaging, a frame requires U₀ followed by H. These are upper bounds.
- 37–71. Positive basis columns are orthonormal, fixed by J₁ and intertwine embedH with the original unitary action. A measurable parametrization fixing a tuple everywhere yields almost sure fixation after pushforward.
- 72–104. Transfer the definite Gram comparison through multiplication by definiteCols, preserving Gram coordinates. The Haar probability contribution carries volU(k)/2^k. Prepare to append these columns to their complement.
- 105–135. Assume an enumeration ending with the positive basis. Its earlier columns are ordinarily orthonormal and J₁-orthogonal to that basis. First fix mixed products then compose with the definite Gram comparison.
- 136–167. The joined columns form identity and embedded H fixes the earlier tuple. Append and compare to full Haar. Dividing by the positive constant leaves volU(r)/(volU(k)2^(2ϱ+1)). Define free columns for frame completion.
- 168–198. Frame and free columns separately have ordinary identity Gram, with mixed J₁ products zero and dimensions adding to r. Acting on shifted dual columns introduces the skew part, negative half quadratic term and negative adjoint block.
- 199–228. Split free rows into a and −bᴴ by a volume-preserving map. Translate a by −bbᴴ/2 and separate its skew and hermitian parts. Exchanging variables gives the unipotent coordinate formula with factor 2^(−ϱ).
- 229–263. The fixed frame products select dualCols plus an arbitrary free component. Define a chart using unipotentOf on dual columns shifted by half the hermitian level. Isometry and basis pairing yield Gram coordinates exactly t.
- 264–295. At zero level recover the dual orbit. Apply weighted coordinates and compose with the mixed-product comparison. Define s-finite fixerHaar as convolution of U₀ measure with embedded H probability.
- 296–326. Enumerate frame, dual columns and positive columns in order. Since U₀ fixes the frame append the scaled dual-orbit measure, apply the definite-complement estimate and remove 2^(−ϱ), leaving denominator 2^(ϱ+1).

## Lib/DiscreteSeries/Bruhat/BigCell.lean | 1–405

- 1–36. Over a field with trace one the big cell needs nonzero leading minors through order ϱ. Integral existence uses inverses in a star-stable subring. Weyl parameters are recoverable only below ϱ.
- 37–70. A fixer of all hyperbolic pairs contributes just its middle block to the Weyl product. The two off-diagonal blocks contain parameters and inverse conjugates, so the frame pairing becomes diagonal with final z pairing.
- 71–103. Taking determinants gives prefix products. Including the last minor requires matching the z pairing to the extra unit parameter. The Weyl element itself ignores that last parameter and all subsequent entries.
- 104–136. For a unimodular form integrality of entries implies integral inverse by the level-one criterion. From a single Heisenberg dual image recover integral vector w and combined coefficient μ without requiring the individual trace parameter integral.
- 137–171. Star stability gives integral pairings for every basis column and hence integral Heisenberg matrices. Weyl factors use integrality of selected scalars and inverses. A leading minor inverse will supply an inverse pivot.
- 172–202. The leading block's last column vanishes above the pivot, so multiply the integral preceding determinant by the given minor inverse. Prepare to clear one pair by two integral unipotents and a floor exchange.
- 203–235. Normalize the first column by the inverse pivot, matching it with a Heisenberg dual image. After exchange the discrepancy fixes e_j. Match its integral dual column as well to reach the next fixer.
- 236–269. Induct from the empty prefix. Unipotent invariance transfers the minor inverse to the current Weyl times fixer. Integrality of previous parameters ensures this product integral and constructs the next unit with integral inverse.
- 270–305. Apply the single-floor decomposition, commute the prefix past the correcting factors and update one parameter. Over a field use the whole subring and invert each nonzero minor to get the full decomposition.
- 306–334. Compare columns at e_b after bringing the relative unipotents to opposite sides. Their triangular supports meet at the bth dual index. This identifies p b with q b and forces the corresponding dual column fixed.
- 335–368. Relative left unipotent fixation of all dual columns implies identity. With prefixes now equal the relative right unipotent also fixes every hyperbolic pair, so trivial intersection gives all remaining uniqueness.
- 369–405. Specialize uniqueness to fixed σ and opposite inverse conventions. If inverse parameters are integral their products invert all required minors. Construct an integral decomposition and identify the supplied factors by uniqueness.

## Lib/DiscreteSeries/Bruhat/QuadricBlocks.lean | 1–282

- 1–35. Solving in an orthonormal block leaves ordinary volume in its complement. The bound M is an input on block fibres, while disintegration and skew Haar invariance permit changing which variables solve the equation.
- 36–70. A coordinate box has mass vol(S)^card κ. Extend an injection by indices outside its image to get a sum equivalence. Package pushforwards from a jointly measurable parametrization using identity times a constant kernel.
- 71–102. Reindexing joined columns preserves volume. IsSolvedIn asks for a complementary enumeration, a measure-preserving join from the kernel product, s-finiteness and a bound for every outside vector. Constant volume suffices for ambient volume.
- 103–132. The trace-one element defines a measurable index on arbitrary values, equal to δr on hermitian r. In a disintegration test this recovers b from δ⁻¹b, retaining the position variable.
- 133–164. Comap the kernels by subtraction from β to establish measurability of the inner integrals. Disintegrate the first factor, substitute β−b under skew Haar, exchange nonnegative integrals and recombine using the second disintegration.
- 165–198. Hermitian symmetry upgrades identity rows to identity columns. Reindexing yields diagonal blocks T₂ and 1. Expanding the form in the flat chart adds z* z to the complementary value.
- 199–226. The joined chart subtracts the index of z* z from β. Product permutations and a volume-preserving sum equivalence preserve chart input measure. The block theorem assumes uniform mass bounds.
- 227–254. The selected rows must agree with identity across all columns. Split off this block and define a measurable join. Obtain a kernel from the smaller chart and comap the given block kernel along the residual level.
- 255–282. Test the joined kernel product on measurable nonnegative functions. Switch which component is free, insert the smaller chart and regroup coordinates to recover the full quadric. The uniform bound follows pointwise from the given block bound.

## Lib/DiscreteSeries/Bruhat/FourierKernels.lean | 1–514

- 1–33. Decompose each solved measure into block, inner and outer coordinates. Plancherel is reserved for inner directions, while the block and outer losses arise from bounds on mass and box volume.
- 34–64. Bound the squared integral of a supported function by the mass of its support set times its squared norm integral via nonnegative Cauchy–Schwarz. A base-only integrand on B × V pays at most M for the fibre.
- 65–96. Apply the support estimate within each kernel and enlarge the remaining nonnegative integral to the full fibre. Integrability of the fibre integral follows by norm domination. Prepare the analogous outer estimate.
- 97–128. A nonzero iterated integral has witnesses in both inside variables, so outer support survives Fubini. FourierSqNormLe tests measurable integrable functions supported in S against squared transform on S′ and is monotone in its constant.
- 129–163. Under measurable maps preserving the scaled phase, pull the test back from the image. Measurability of U′ permits restriction before mapping. Preimage inclusions bound the output domain and secure input support. The character has unit norm.
- 164–199. For unit ξ, swap the partial transform norm integrals and apply Plancherel to almost every integrable slice. Taking the transformed function to be a fibre integral gives an additional factor M via Cauchy–Schwarz.
- 200–233. A blockChart joins outer, inner and solved variables. Coordinate boxes pull back exactly to product boxes and are measurable for measurable bases. Set up a pointwise bound independent of the solved variable.
- 234–267. Remove the fibre using its mass bound, extend the inner domain to all space and integrate the uniform estimate over the outer set. Measurability of partial transforms with parameters uses an extended kernel retaining the outer parameter.
- 268–301. Pull the character-weighted test through a measure-preserving chart. Unit norm gives integrability. Cauchy–Schwarz in the outer variable removes its phase and leaves the inner Fourier transform of a modulated fibre integral.
- 302–335. By injectivity a disjoint target block must occur among source outer coordinates. Identity rows on shared inner and target block indices permit splitting the pairing, with inner indices paired in matching order.
- 336–369. Identify each target block contribution with its source outer entry and sum using the chart equivalence. For a solved source measure, lift the inner indices injectively into the free indices and complete the enumeration.
- 370–404. Join the free coordinates and comap the old kernel. Testing the product on nonnegative functions proves preservation, then counting the summands gives the outer dimension. Apply this chart to a box test on inner coordinates.
- 405–438. Remove solved mass and evaluate the constant outer integral to get vol(R)^(|κ|−|ι|−|B|) M. The two-measure Fourier theorem assumes joint injectivity, selected identity rows, unit ξ and measurability of the output base R′.
- 439–475. Obtain both charts and locate the target block in source outer indices. Absorb the target outer phase into f and form H from its partial Fourier transform. Pull back input support and prove measurability of H.
- 476–514. The pairing split supplies outer Cauchy–Schwarz, then fibre Cauchy–Schwarz and Plancherel bound the inner integral of H uniformly. Pull back the output box and multiply both outer volumes, both block bounds and the inner Plancherel factor.

## Lib/DiscreteSeries/Bruhat/SphereFibres.lean | 1–130

- 1–33. Use polar coordinates on ℂ^κ and identify imaginary levels with half the squared radius. The substitution r = 2t contributes the Jacobian 2 to a nonnegative Lebesgue integral.
- 34–65. A coordinate norm bound gives squared norm at most |κ|R². For rank greater than one define the orbit through √r times one basis vector, weighted by the density at the positive part of r.
- 66–98. Unitarity identifies the form for nonnegative levels. Rank greater than one forces zero mass at and below zero. A measurable orbit kernel with finite density is s-finite, and compactness gives continuous finite test integrals.
- 99–130. Split by sign of 2t. At positive levels the substitution cancels the polar density denominator. An empty box intersection contributes zero, otherwise bound the squared radius by |κ|R² and the orbit probability by one.

## Lib/DiscreteSeries/CuspKernel.lean | 1–398

- 1–34. The radical consists of first components paired with 1 in D. Vanishing is for bounded continuous left-invariant tests with extra height and moment hypotheses. The later unitary dilation construction supplies the neighbourhood ingredient.
- 35–68. If U anticommutes with X, express 2X using two factors of the form (1−U)X or X(1−U). The half-norm bound forces X = 0. Integrable kernels remain integrable against bounded translates.
- 69–102. The integral norm is bounded by the product of L¹ and supremum norms. Left invariance transfers a difference of translates to the kernel. Lipschitz control of the circular phase introduces the weighted moment times |θ|.
- 103–136. Dominated continuity and the uniform norm estimate produce a bounded linear operator T on bounded continuous functions. Associativity against bounded measurable translates and e convolved with itself equal to e give T² = T.
- 137–170. Translation by a paired with z preserves the fixed invariant space V by conjugation of its radical. To bound its distance from identity choose b(y) moving e little in L¹ with conjugate paired to that same z.
- 171–204. Radical invariance identifies a y with y b(y) for evaluation, so the translation norm difference is at most half. If T fixes φ but kills its phase twist, the strict weighted moment estimate forces ‖φ‖ = 0.
- 205–238. Suppose the height shifts by minus log scale and T sends invariant functions into V. Choose positive n above the rescaled moment. The twist χ with θ = −π/(n log ‖z‖) preserves invariance and gains exp(iπ/n) under a.
- 239–272. The nth power of S = T after multiplication by χ anticommutes with near-identity U, hence vanishes. Yet the small phase bound gives injectivity and therefore V = 0. The ensuing constant-term theorem is conditional.
- 273–305. The neighbourhood condition chooses one scale working for every conjugator, with the near-identity representative allowed to vary. Apply it to the L¹ continuity neighbourhood. Idempotence and invariance put T f in V, so evaluation gives zero.
- 306–339. Transfer projection onto the orthogonal complement of a matrix kernel from Euclidean space. Equality of kernels extends columnwise. For an isotropic A and hermitian involution J seek operator distance ≤ c with conjugated scale 1+c.
- 340–369. Choose p for the adjoint of X⁻¹A and put q = JpJ. Taking adjoints gives fixation of X⁻¹A. The kernel identity and its adjoint annihilate the relevant orthogonal terms and imply pJp = 0.
- 370–398. Expanding y = 1+c(p−q/(1+c)) gives y*Jy = J by scalar cancellation. Orthogonal projections control distance by c. Fixation and annihilation verify the scale on A and unchanged pairings on its orthogonal complement.
