## Lib/Adelic/Witt/WittTheorem.lean | 1–807

- 1–36. The field and integral adelic Witt statements differ in allowable forms and hypotheses. Split Gram matrices pair outer blocks and leave the middle form T.
- 37–73. Separate having a left inverse from primitivity, which requires integrality on both matrices. Column span uses the range of multiplication on vectors.
- 74–110. Star descends through residue surjectivity. The trace identity for σ cancels the rank-one correction in gᴴJg. Acting on a vector exposes the factor σ⁻¹h(v,x).
- 111–146. Over a field a left inverse gives injectivity, and trivial kernel gives a matrix left inverse via linear maps. A nonzero column uses one invertible coordinate.
- 147–183. Solve a row equation through the invertible form for dual columns. Coordinates on a subspace give a frame. An invertible Gram matrix gives an explicit left inverse.
- 184–220. The skew unit provides a nonzero trace preimage even for c=0. Equal norms identify h(y,y−x) with h(x−y,x), the needed nonzero reflection parameter.
- 221–256. Induct on matched columns. Gram equality makes their pairing with the difference zero. If direct reflection fails, dual functionals for gX and Y vanish on the matched set.
- 257–293. Choose a, b or their sum to avoid both kernels. An auxiliary reflection leaves a product of three nonzero factors. Taking H maximal gives field Witt.
- 294–330. The order-5040 hypothesis supplies a skew unit over the integers. Star compatibility carries it to Ô. Seek an orthonormal frame congruent to one modulo b−1.
- 331–366. Specialize the profinite result to trivial automorphism. Lift an adelic unimodular form to integral GL, invert its frame by gᴴB and map back.
- 367–403. For a fixed unit u of valuation one everywhere, scalar orthonormalization gives c*uc=1. Its inverse c*u has norm u. Introduce integral Witt.
- 404–440. Package matrices and their integral left inverses over the subtype by map injectivity. In square size the left inverse already gives integral GL membership.
- 441–476. Test determinant units after reduction at each place. Complement Smith diagonal zeros placewise by an idempotent e, so D+e reduces to an invertible diagonal.
- 477–513. Express that unit as a two-sided multiple after reduction. Correct YL+MᴴXᴴ(1−XL) to a unit while preserving its action on X and adjoint action on Y.
- 514–550. The congruence for a frame T of aᴴa forces TX=X. Map aT back to standard level. Orthonormal integral columns supply their own integral adjoint left inverse.
- 551–586. Frame indices use castSucc for the first block and top for z. Their levels match their positions, and the index map is injective.
- 587–623. Remaining levels are at least ϱ. Restriction gives upper unitriangular frame action. Within besselU the identity frame submatrix implies full frame fixation by level constraints.
- 624–660. Outside dual columns the lower rows are standard. From (g−1)B=0 with bottom block of B identity, recover all missing entries of any such row.
- 661–696. Isometry in dual rows recovers upper rows and gives trivial stabilizer. Expanding frame columns of a product isolates the right frame matrix when that factor belongs to besselU.
- 697–733. Move the left inverse across the form and adjoint a submatrix identity. Frame Gram transforms by left adjoint and right frame factors. Introduce Eichler maps.
- 734–770. Two outer products define the map. Under isotropy, orthogonality and the trace condition, parameters −u and conjugate ς give its inverse and form adjoint without assuming J invertible.
- 771–807. Express Gram via frame images. Hermitian unitarity converts inversion to adjoint. The last adjugate column solves the determinant equation even for singular Z and ends in the leading minor.

## Lib/General/Analysis/MeanValueAndTaylor.lean | 1–268

- 1–33. Distinguish entire determination by Taylor series from algebra on germs. The file also supplies circle averaging, power estimates and real smoothness rules.
- 34–67. Joint measurability and invariant slices permit skew Fubini with an integrable input. Parametrize the circle by 2πt to transfer the closed disc mean value theorem.
- 68–100. Use the absolute supremum as a nonnegative bound. Bounding the supremum by its half in absolute value or c forces every value below c when c≥0.
- 101–134. Unfold factorial-normalized derivatives for constants and prove rescaling by aⁿ inductively via the derivative chain rule, without analyticity for rescaling.
- 135–167. Entire expansion gives uniqueness. Analyticity at zero justifies sum and Leibniz derivatives. Divide by n! to identify the antidiagonal convolution and start Horner induction.
- 168–201. Horner recursion gives polynomial evaluation and then powers. Retain one exponential term at x/exp v and restore l! and exp(lv) to bound nonnegative powers.
- 202–234. A bump supported where the map is analytic gives a globally smooth extension agreeing locally in finite dimension. Conjugation is real linear and continuous.
- 235–268. Check products and adjoints entrywise. Transport analytic operator-norm exponential by a continuous linear identity equivalence for the elementwise norm.

## Lib/Adelic/Witt/SmoothWitt.lean | 1–111

- 1–37. Construct a smooth global map into any neighbourhood using a radial bump times displacement. The intended isometries need carry vectors only near the base point.
- 38–74. The bump vanishes outside the ball. For σ=h(x,x)/2−h(x,y₀), verify the trace identity globally and avoid zeros via the neighbourhood map to get smooth quasi-reflections.
- 75–111. Isotropy gives coefficient one locally. For sign matrices J, Jx₀ is isotropic and pairs nontrivially with nonzero x₀. Compose with the fixed inverse at x₀.

## Lib/General/Analysis/FourierTransforms.lean | 1–346

- 1–34. The compact quotient expansion assumes a specified dual family. The separate Euclidean decay estimate tracks both frequency and a small complex denominator.
- 35–69. Dual characters separate the quotient and only index zero is trivial. The quasi-period convention requires χ(a)=c if cF(x+a)=F(x).
- 70–103. A star-closed separating monoid spans a dense space by passing to its generated star algebra. Unit norm permits cancellation and identifies conjugation with index negation.
- 104–138. Character products preserve periodicity. Compare representatives by subtracting them. Translation forces nontrivial characters to have zero quotient mean.
- 139–173. Norm summability licenses integral interchange, retaining precisely zero frequencies. Translating F divides the positive-index coefficient by χ(a), explaining negative indices in reconstruction.
- 174–207. Place conjugate characters in L². Orthogonality and dense continuous span give a Hilbert basis. Absolute coefficient summability controls the continuous series in sup norm.
- 208–242. Lift the L² identity to pointwise evaluation. A nonzero coefficient would force respect for every quasi-period by cancellation, hence vanishing follows from zero-series inversion.
- 243–276. The imaginary part of the Fourier multiplier dominates 1+‖b‖ even at zero. Differentiate the amplitude times exponential by the real product rule.
- 277–311. Induct over decay order allowing varying proper parameter spaces. Compact bounds times volume give order zero. Enlarge parameters by direction and a, keeping derivative support in K.
- 312–346. View the compactly supported integrand as Schwartz. Transform a(iF+∂ᵥF), absorb the multiplier lower bound and use the induction estimate on the enlarged unit ball.

## Lib/General/Analysis/GaussianIntegral.lean | 1–236

- 1–33. The target Gaussian uses π-normalized volume and strict accretivity. Distinguish the real Jacobian |det|² from the complex determinant in the answer.
- 34–67. Single-entry expansion gives a crude operator norm bound. Unit coordinate vectors bound individual entries. Extract an eigenvector of H⁻¹(2Θ).
- 68–101. Compare real quadratic forms and divide by positive vᴴHv. Multiplying root norms yields the determinant inequality, treating singular H separately.
- 102–134. Positive definite A+Aᴴ forces det A nonzero by the inequality. Restrict scalars for the real determinant and use its reciprocal in pushing Haar forward.
- 135–168. Measurable embedding gives lower integral substitution. Compare sup norm to Euclidean length. Factor A+Aᴴ=BᴴB and conjugate the imaginary part by B⁻¹.
- 169–202. Spectral decomposition yields congruence with diagonal 1/2+iλ. The scalar Gaussian linear coefficients da and −ida have squares summing to zero.
- 203–236. Real two-dimensional integration gives π/d independently of shift. Multiply coordinate integrals after y=Px, cancelling π powers and incorporating |det P|² into det A.

## Lib/General/Measure/IntegralOperators.lean | 1–450

- 1–37. Separate σ-finite product constructions from the arbitrary-measure layer cake estimate. The kernel contraction is tested on bounded measurable inputs.
- 38–75. Compute preimages of coordinate boxes under uncurrying. Compose with reindexing to preserve product volume for regrouping, currying and flipping.
- 76–112. Integrate t^(p−1) on (0,1] for p=A−ed>0. Rewrite reciprocal level sets as sublevels of u at t⁻¹ to match the polynomial volume hypothesis.
- 113–150. Levels above one vanish since u≥1. Layer cake combines the power integral with A≤cp. Finite V and c=A/p ensure integrability.
- 151–187. Nonnegativity identifies the integral with a real conversion of the lower integral. Finite upper bound permits monotonicity. Package the estimate with integrability.
- 188–225. Move values to a compact set by left invariance, giving integrability for finite measures. Product compact sets meet product orbits independently.
- 226–262. Handle empty product spaces via an empty factor. Otherwise induct on coordinate subsets at a fixed background point and integrate each inserted variable separately.
- 263–300. The extended norm estimate remains valid at infinity because toReal gives zero. Joint measurability gives measurable integrals. Contraction distinguishes μ integration from n input norms.
- 301–337. Integrable sections and bounded φ justify Fubini. Applying the first kernel gives a bounded input to the second. Sum and interchange nonnegative squared norms.
- 338–375. Apply the first contraction slicewise to finish. Pull back through index and measure equivalences preserving both input measures. Start induction on Fin N.
- 376–412. Empty products have Dirac laws. Split the initial coordinate, verify tail integrability by product and transport binary contraction via cons equivalences.
- 413–450. Reindex arbitrary finite products by Fin. Padding inserts t then ones. unitOrOne is continuous at units by open embedding, with no continuity assertion at nonunits.

## Lib/General/Analysis/PackingAndSobolev.lean | 1–261

- 1–37. Packing uses real dimension and positive separation. Sobolev trace controls a corner by cube integrals for a finite alphabet of derivatives.
- 38–74. Fit disjoint open m/2 balls into a larger ball and cancel their positive finite Haar volume. Prepare the counting measure sublevel bound.
- 75–111. Sublevels lie within Rr. Apply layer cake and convert integrability to summability. For norms ≥m rescale by m and use Bernoulli with n≥d+2 to obtain (5/m)ⁿ.
- 112–149. Differentiate ‖g(t)‖²(t−ε)/ε and bound by Cauchy–Schwarz with ε≤1. Its image covers an interval of length ‖g(0)‖².
- 150–186. Bound image volume by the derivative integral. Integrate slicewise almost everywhere and swap variables. Squaring the letter sum costs its cardinality.
- 187–223. The derivative condition holds simultaneously for all slices almost surely. Restrict product coordinates to the cube and bound a slice starting at coordinate zero.
- 224–261. Induct on integrated coordinates with the others zero. Both i and l::i fit the old length budget. Summing incurs 2(1+(|L|Λ)²)/ε per coordinate.

## Lib/General/Measure/FibreMeasure.lean | 1–235

- 1–33. LeFibreMeasure formalizes one-sided bounds tested through small open sets. This framework avoids assuming existence of a canonical disintegration.
- 34–67. First countability permits Fatou for neighbourhood liminf. Local finiteness and positivity let one cancel the mass of a small open set where a strict lower bound persists.
- 68–100. Lower semicontinuous tests define the relation. For coordinates assume weighted domination, fibre membership on nonzero weights and almost sure continuity at b.
- 101–134. Use the liminf product inequality. Insert the preimage indicator, splitting zero weights, and enlarge to V to apply domination. Measure-preserving coordinates use weight one.
- 135–167. The comparison survives increasing ambient mass, decreasing candidate mass and changing π almost everywhere. Finite scalar multiplication transfers to the test function.
- 168–201. A base homeomorphism transports open tests. For successive fibres use rectangular neighbourhoods. Continuity of the second map makes the restricted test lower semicontinuous.
- 202–235. Average a pulled-back test over parameters and use Fatou. Commutation turns preimages into cylinders. A single continuous measurable pushforward follows by direct composition.

## Lib/General/Measure/QuadricDisintegration.lean | 1–649

- 1–36. Skew b indexes the hermitian value δ⁻¹b. A chart defines candidate measures, and continuity of compact tests strengthens the uniqueness goal to every parameter.
- 37–72. Trace one is realized by 1/2 in characteristic-zero fields. Place adds Polish locally compact Haar structure, skew data, modulus and character with specified splitting.
- 73–108. Matrix scaling, almost sure units, a locally integrable inverse square-root majorant and a Plancherel kernel are assumptions. Define skew differences and hermitian multiplication.
- 109–144. Skew elements form a closed Polish subspace. Extend inversion measurably from the embedded units. Cancel an inverse scaling factor only when finite and nonzero.
- 145–180. Transfer almost sure comparisons to lower integrals. Continuous compact tests are integrable. Uniform compact support permits continuity via real Bochner integrals.
- 181–216. Bundle finiteness with continuity for skew parameters. Joining vector blocks preserves volume by sum-index equivalence, including the two special plane coordinates.
- 217–252. The hyperbolic plane is off-diagonal. Define the flat chart and pushforward of dt dw dν(a). Its inverse convention at nonunits gives a total map.
- 253–288. Disintegration combines compact-test continuity and finiteness with a measurable joint integral identity. Determinant norm one forces modulus one, and unit moduli are finite positive.
- 289–324. Transport matrix scaling through a one-coordinate equivalence. The inverse skew unit is skew. Recover the first splitting coordinate using trace and δ.
- 325–360. Injectivity of splitting identifies product measures under hermitian scaling. Evaluate on squares to get exponent −1/2. The trace identity rewrites scaling via skewPart.
- 361–396. Joint measurability of the chart uses ring inversion. For hermitian T and invertible t, expand the form and cancel skew contributions to recover δ⁻¹b.
- 397–432. Translate a square of skew sets into the preimage of C for a mass bound. Compact cutoffs show any disintegration has finite mass on compact sets.
- 433–468. Multiply compact tests by base indicators. Equal integrals on finite-measure sets imply almost everywhere equality, then continuity and Haar positivity give equality everywhere.
- 469–504. A left inverse gives a closed embedding preserving compact support under pullback. Start uniform fibre bounds with compact differences and coordinate projections of K.
- 505–540. For unit t the first coordinate has slope t in a. The square-set estimate yields an integrable majorant independent of b. Fibres outside projected supports are empty.
- 541–576. Translate by the quadratic shift, split and scale skew a by t t̄. Inverse conjugate modulus cancels its square-root factor. Swap integrals to recover the chart.
- 577–612. A skew difference recovers a independently of b, giving common compact support for continuity. Bound tests by their supremum times the largest fibre mass.
- 613–649. Dominated convergence over almost surely invertible t proves continuity and finiteness. Reorder s,t,w, substitute at fixed t,w and swap b outward for disintegration.

## Lib/General/Measure/IdempotentKernel.lean | 1–225

- 1–37. The kernel axiom controls every translated convolution. Supporting integration lemmas distinguish order exchange from substitution using left invariance.
- 38–75. Strong measurability and a global norm bound survive measurable precomposition. This gives L∞ for arbitrary measures and integrability against an L¹ weight.
- 76–112. Hölder on square roots yields lower-integral Cauchy–Schwarz without measurability of h. A measure-preserving product map pulls back integrability and the integral.
- 113–150. Assemble jointly measurable preserving slices into a skew product. Fubini yields both integrability of the inner result and equality after reversing integration.
- 151–187. Bounded composition multiplies the integrable product of k and α. Move scalars through the integrals. Left substitution by j(x)⁻¹ places the shift on α.
- 188–225. Combine both identities. Continuous integrable self-adjoint e must satisfy the stronger translated identity with e(1) nonzero. At x=1 the quotient cancels, giving convolution idempotence.

## Lib/DiscreteSeries/Bruhat/FloorFibre.lean | 1–461

- 1–35. Complex frame and dual vector comparisons use half the respective quadric and Heisenberg measures. The floor ordering pairs each e with its dual.
- 36–70. Split inclusion matrices into a sum on disjoint coordinates. Two injective families with complementary ranges provide a candidate parametrization of the linear fibre.
- 71–106. Reindex volume using the combined bijection. Opposite indices exchange pairs involutively. Set skewOfLevel(t)=it/2.
- 107–141. Halving sends dt/2 to ordinary real volume, then multiply by i. The place splitting gives t/2+β with this same half density.
- 142–177. The flat chart realizes t almost surely and depends continuously on it. Disintegration and skew reparametrization integrate the half-density tests to ambient volume.
- 178–212. Apply coordinate comparison then push through the floor basis using its volume and Gram identities. Lower hyperbolic pairings select opposite coordinates.
- 213–248. Earlier opposite coordinates complement the remaining floors. Coordinate comparison therefore gives floorVolume at the zero linear constraints, which the frame vector satisfies.
- 249–283. Compose with the norm comparison. A dual point has form e*+v+μe and norm 2 Re μ+h(v,v), since v occupies strictly higher floors.
- 284–319. Partition into earlier opposite coordinates including e* and free coordinates e plus higher floors. The prescribed base vector is the dual basis column.
- 320–354. Recover dualPoint from the coordinate parametrization. Skew scalars have zero real part. Translate t/2+β by −q(v) in the dual point integral.
- 355–390. Choose q=h(v,v)/2 to impose level t. At zero the parametrization is exactly Heisenberg action on e*. Begin weighted comparison.
- 391–425. Swap v and t, reassemble half-scaled product measure and invoke the translated integral. Compose linear and norm constraints for the dual vector.
- 426–461. Inversion reverses convolution. Embedded Haar inherits inversion invariance. Heisenberg inversion negates v and reflects β around a v-dependent shift. Higher floors give Dirac mass.

## Lib/DiscreteSeries/Bruhat/FloorGroups.lean | 1–1016

- 1–37. The floor descent fixes successive hyperbolic pairs and uses partial unitriangular double cosets to control leading minors. Bessel S also carries an additive root sum.
- 38–75. A floor groups both members of a hyperbolic pair together. z has floor ϱ and κ has floor ϱ+1, despite sharing a level.
- 76–112. orbitPoint uses inverse action. Opposite index is involutive, keeps floor and reflects level around ϱ. Middle and hyperbolic indices satisfy distinct bounds.
- 113–150. Pair entries of J are permutation entries. weylOn exchanges only selected hyperbolic floors with unit parameters. Opposite weights are conjugate reciprocals.
- 151–188. Conjugate parameters give the inverse. Verify form preservation. Specialize to initial segments and single floors. Define fixers and truncated unipotents via collapsed levels.
- 189–225. Q_l prescribes entries for low columns or all columns past n. Its closure follows by splitting the intermediate level. Isometry converts fixed opposite columns into fixed rows.
- 226–263. Fixed rows require hyperbolic indices. State the collapsed and partial level criteria entrywise. Frame floor equals position.
- 264–301. The only new constrained column in H_b intersect Q_{b+1} is f_b. Earlier rows are standard, so membership amounts to fixing this column.
- 302–338. Equal forward images put σ⁻¹τ in the intersection. Truncated unipotents increase inside besselU, equal it from ϱ onward and lie in every Q.
- 339–376. Q and H decrease. H starts full and ends trivial at ϱ+2, where Q is besselU. At the last step fixing z gives H_n.
- 377–413. Fixer and earlier unipotent intersect trivially since remaining indices collapse. Only the current superdiagonal entry can survive. Block triangularity gives normalization.
- 414–451. H_{l+1} normalizes the step. For earlier unipotents it preserves frame superdiagonals by fixed rows and columns below l, and by vanishing otherwise.
- 452–489. Left and right Gram actions both swap hyperbolic coordinates. Inclusion extends by zero. State compatibility of the higher block action with inclusion for l≤ϱ.
- 490–526. Earlier rows vanish on the higher block. For σ in H_b, project the frame column of σs off earlier rows to recover σf_b when s lies in Q_{b+1}.
- 527–564. Unswapped Weyl columns are standard. Single-floor exchange fixes lower floors. Isolate the unique possible nonzero term per row and column for commutation.
- 565–602. Exchanged floors have standard fixer entries. Weyl length zero is identity. Successor factors off the new exchange, and updating p_l leaves length l unchanged.
- 603–639. Star parameters invert Weyl elements. Move Weyl and inverse past fixers. Diagonal frame Gram of στ⁻¹ pairs inverse orbit points by simultaneous translation.
- 640–677. For j≤l, columns of the initial frame block cannot contribute outside the block. Factor the restricted product, whose right unitriangular factor has determinant one.
- 678–714. Convert left action to right by Js⁻¹=sᴴJ. Applying minor invariance twice cancels conjugation. For besselU every order works.
- 715–752. The first j Weyl Gram entries form a diagonal with determinant the parameter product. Vanishing early dual coordinates makes later floor and high level coordinates unchanged.
- 753–790. Read Js=(s⁻¹)ᴴJ by column type. Dual row a is standard except possibly in earlier dual columns. If those vector entries vanish, its coordinate survives.
- 791–827. Define H=H_n and S=Q_n. An invertible hermitian middle block yields an invertible hermitian split form using the split inverse.
- 828–865. Right H factors leave frame images unchanged. H and besselU0 fix the frame. Every frame fixer lies in S since those are its constrained columns.
- 866–903. Equate S membership with earlier-frame changes. Frame constraints and dual row control imply block triangularity, hence S normalizes besselU.
- 904–940. Only the two endpoint indices contribute to each superdiagonal product entry, with unit diagonals. Sum for additivity. Congruence controls scaled differences.
- 941–978. Off-diagonal entries establish divisibility, and the sum vanishes on H. Entries of h match uh or identity. Normalization provides the corresponding inverse dichotomy.
- 979–1016. Transfer integrality of both directions and congruence entrywise. Taking a quotient cancels y, and moving u⁻¹ left by conjugation puts h′/h in the level subgroup.

## Lib/DiscreteSeries/Bruhat/FloorMeasures.lean | 1–1138

- 1–37. Floor measures connect Eichler coordinates and ordered unipotent factors with hyperbolic bases, quadric disintegration and a place-dependent Fourier inequality.
- 38–75. Define ν(v,β) by the Eichler map with −v extended from higher floors and parameter τh(v,v)−β, assuming hermitian invertible split form.
- 76–113. Trace one and skew β supply the required trace. Acting on w adds its dual coordinate times v and a correction along e_a.
- 114–151. Entry constraints give membership in the single floor group. Moving a higher fixer past ν changes v by its upper-floor block while preserving β.
- 152–189. Expand composition on vectors. The cocycle is skewPart(τh(v′,v)) in this order. Decompose a normalized isotropic vector as e*+v+de.
- 190–227. Isotropy determines the trace of d. Choose β from its skew correction. Normalized pair columns automatically satisfy the constraints. Equal dual columns give a fixed dual vector.
- 228–265. The remaining columns are fixed by partial conditions. Match the dual column by ν, leaving a higher fixer. Above the hyperbolic range use the identity factor.
- 266–303. Iterate this decomposition to write Q_j as a fixer times a truncated unipotent. Normalization reverses the order to obtain S=UH.
- 304–341. Conjugation retains identity frame block for U0. Induct through truncated groups by adjoining one step on the left. Start existence of Heisenberg parameters.
- 342–379. The residual element lies in both higher fixer and truncated unipotent, hence is trivial. The dual column is isotropic with required support and pairing.
- 380–417. Equal columns imply trivial quotient, and the explicit isotropic lift gives surjectivity. Ordered products belong to truncated groups. Factor u⁻¹ for the uniqueness induction.
- 418–455. Append γ⁻¹ on the right. Comparing products puts the cross term in a trivial intersection, determining prefix and final factor. Specialize to besselU.
- 456–493. Inverse parameters negate v and subtract β from the diagonal skew correction. Frame vectors have zero dual coordinate, leaving only row a altered.
- 494–531. Conjugation gives the negative pairing with the next inverse orbit vector. Define floorVolume by zero extension. HyperbolicBasis assumes Gram, size and determinant modulus conditions.
- 532–569. Weyl law uses inverse Weyl action with a modulus power. Coordinate reindexing preserves volume, and inclusion pulls Gram to a submatrix. Any exact floor enumeration works.
- 570–606. Extend the middle basis by zeros and adjoin surviving pairs. A column permutation places the first plane separately, with the other pairs surrounding orthonormal columns.
- 607–644. Check six column types and use block multiplication to compute the Gram. Reindex the middle basis to square size and square its Gram.
- 645–682. Gram square one implies determinant invertibility. Taking modulus with md(det T)=1 gives unit scaling. Reorder, split, change middle coordinates and include for floorVolume.
- 683–720. Heisenberg measure pushes forward vector and skew Haar, becoming Dirac beyond the pairs. Fixed-entry groups are measurable. Closed matrix embedding detects measurability.
- 721–758. Weyl products vary continuously on unit parameters. Single-floor Weyl is piecewise measurable on all scalars. Eichler entries are continuous. Prepare block determinant comparison.
- 759–796. Triangularity identifies the higher determinant with a unitary determinant. Heisenberg mass is concentrated on its step. For translations decompose the translating element.
- 797–834. Translate skew variables first, then vectors to prove both invariances. Higher fixers commute with the measure by block volume preservation. Define descending convolution.
- 835–872. Ascending convolution appends on the right. Dirac translation identities give a two-sided substitution, and swapping integration expresses convolution mass via translated sets.
- 873–910. Subgroup concentration passes to convolution. Almost sure Dirac commutation suffices for measure commutation. Split descending products by associativity. Nonzero mass supplies a witness.
- 911–948. Push chart measures through the floor basis. Gram square one supplies the left inverse required to transport disintegration. State orbit factorization for invariant observables.
- 949–986. Equal orbit points force equal values. Extend the measurable factor from the image using nonempty standard Borel target. Descending products remain in the starting fixer.
- 987–1024. Higher fixer Diracs commute through ascending products. Thus the latest measure can move to the front. Begin invariance by induction using separate absorption of factors.
- 1025–1062. Finish both sides and prove concentration. For damped Plancherel expand the squared transform into two variables with difference character, dominated by an integrable product.
- 1063–1100. Factor the character and damping coordinatewise. Cauchy–Schwarz controls correlation at fixed difference. Positivity allows norm exchange before Fubini and product Tonelli.
- 1101–1138. Use the assumed kernel G with G(0)=1. Rescale by units, cancelling matching modulus factors. Fatou and density of units at zero yield the undamped inequality.

## Lib/DiscreteSeries/Bessel/Basic.lean | 1–679

- 1–37. The general split group contains an embedded unitary block on κ. At the complex place set N=1 and seek explicit unipotent coordinates and Bessel transformation laws.
- 38–75. Extend a κ matrix by identity in all other blocks. Block multiplication supplies a monoid map, then restrict its unitary image.
- 76–113. The embedding fixes outside columns. Conversely, when N is a unit, pairing with z kills the remaining z entries and the κ block is unitary.
- 114–150. Factor S via UH. Construct a single strictly upper frame row by choosing negative conjugates in dual coordinates and dividing the last contribution by N.
- 151–188. Evaluate pairings with z and hyperbolic columns separately to realize the row. Truncate leading rows to identity to build any upper unitriangular matrix.
- 189–226. Each descending step multiplies on the right by one row correction. The untouched column is standard, so earlier work persists. Start at the identity last row.
- 227–264. Define G₁, J₁ and column families. The dual frame ends with a distinguished positive basis vector, whereas the original frame ends with z.
- 265–301. Unipotent parameters are a complex rectangle and real square. frameVector uses inverse columns. freeEntries records selected complex entries and imaginary dual diagonals.
- 302–339. Frame-fixing free entries omit e and z. General entries also include earlier-to-later frame positions. Define actOnCols and continuous unitriangular reconstruction.
- 340–377. J₁ squares to identity and is hermitian. Closed-form coordinates will use orthogonality of disjoint ordinary basis columns.
- 378–414. Injective inclusions have identity Gram and cancel through right-associated products. Bounding their squared operator norm via the Gram gives at most one.
- 415–452. Expand J₁ in column products. The skew block minus aaᴴ/2 yields an explicit isometry. Embedded H preserves ordinary operator norm. Start a lift using last column v.
- 453–490. The initial block has determinant one, making adjugate its inverse. Verify the lift by orthogonality. Identify embedH with actOnCols and verify unipotentOf fixes the frame.
- 491–528. Both factors stabilize the frame. Read off the lift's frame matrix. Use partial unitriangularity to control dual rows without expanding the adjugate.
- 529–565. Finish middle entries. Pull dual columns back by s⁻¹. Duality fixes dual and z rows, isotropy fixes the hermitian part, leaving skew and definite coordinates free.
- 566–603. Correct a frame fixer to fix dual columns too, producing embedded H. Equal middle levels make its intersection with U0 trivial.
- 604–641. Apply correction to the inverse to exhaust U0. Push forward parameter volume for U0 and upper-entry volume times U0 under u·lift for U. Define cutoff quotient measure.
- 642–679. Right convolution weights F(ya) by x(a⁻¹). Bessel functions are bounded strongly measurable with left wave and unitary laws. Transport the representation to Euclidean operators.

## Lib/DiscreteSeries/Bessel/SchurBound.lean | 1–672

- 1–37. Abstract Schur bounds use right translates and a reproducing idempotent. For Bessel applications the relevant quotient norms are invariant under left S.
- 38–74. A fixed trace matrix selects both frame superdiagonals and Gram-weighted dual entries. Use Ju=(u⁻¹)ᴴJ to prepare the inverse contribution.
- 75–112. Interchanging finite sums recovers σ(u)+star σ(u⁻¹). Only on S is inversion known to negate σ. Set up quotient cutoff and Haar hypotheses.
- 113–149. L¹ and L∞ justify squared norm conversion. Invert variables for kernel orthogonality. Conjugating a reproducing relation switches convolution sides. Skew substitution gives integrability.
- 150–186. L¹ translation paired against bounded F gives continuity of convolution. A direct integral estimate bounds its supremum. Measurable pullback suffices for weighted translates.
- 187–224. Associativity uses the convolution identity on translated bounded F. Unit-modulus covariance makes norms invariant and their laws unchanged by right translation on the quotient.
- 225–261. Those laws ensure joint integrability against an L¹ kernel. Bound an inner product by the test supremum before exchanging convolution and pairing via Fubini.
- 262–298. Translate both arguments to obtain k(s⁻¹t). This bounded coefficient has conjugate inversion symmetry. Reproduction on the right then supplies reproduction on the left.
- 299–336. Collapse both reproductions using minimality to get k(g)=ψ(g)k(1)/d. Express weighted convolution via evaluation at one. Compute orbit distances from continuous inner products.
- 337–373. Apply quotient orthogonality with trivial subgroup to conjugate inverse x. Boundedness follows from ψ*x=x and bounded ψ. Abstract orbit vectors need only prescribed pairings.
- 374–410. The pairing sets each squared norm equal to q. Integrating it reproduces x(a⁻¹g) with factor q/d. Pair the average against itself for the norm identity.
- 411–448. Inversion finishes the squared norm integral. Span induction gives integrable coefficients. Products are integrable by boundedness of the second coefficient.
- 449–485. On generators use scalar translate orthogonality. Sesquilinear induction handles sums and scalar multiples. Extend a finite test bound to the closure by continuity.
- 486–522. Cancel the self-norm factor separately at zero. For Schur's estimate pair the weighted average with span vectors and specialize orthogonality to repeated arguments.
- 523–560. Lower-integral Cauchy–Schwarz gives the desired test bound. Double orthogonal membership places V in the closure. Kernel value at identity equals the nonnegative square integral.
- 561–597. Lift translates into quotient L² using invariance of norm laws. Their Gram satisfies the abstract formula. Define Z=x*(z∘inv) and establish F*Z belongs to L².
- 598–634. The abstract bound contributes two factors d⁻¹. Fubini equates the self-pairing of Φ with its pairing against the orbit average. Cauchy–Schwarz transfers the estimate.
- 635–672. Factor s as u·embedH(h). Pull the wave and isometry outside weighted integration, preserving norm. Dirac mass at one gives pointwise norm invariance.

## Lib/DiscreteSeries/Bessel/UnipotentHaarMeasure.lean | 1–949

- 1–37. Injectivity and Lebesgue pushforward for free entries lead to Haar normalization on U0 and U. Weighted balls on U0 are used to construct tubes.
- 38–75. Frame fixation plus agreement on and below the level diagonal describes U0. The strategy combines right coordinate action with conjugation invariance.
- 76–113. IsUnimodularHaar includes cutoff and σ-finiteness. The diagonal dilation has exponents ϱ−level, whose paired sums vanish, preserving J.
- 114–151. Nonidentity entries shrink by at least a factor T for T≥1. Entry bounds control operator norm. Introduce the positive Haar scaling character on the normalizer.
- 152–189. Dilations preserve prescribed identity entries. Taking T=‖u‖ represents each scale by a bounded conjugator. The supremum of scaled ball masses is finite, positive and invariant.
- 190–227. Cancel that supremum for conjugation invariance. Right translation on coordinates has a complex unitriangular linear part and a real fibre translation, both volume preserving.
- 228–265. Identify each nonzero summand of (u−1)(g−1) with a free position using strict levels. This recovers both coordinate types after the affine shift.
- 266–303. Conjugation makes reference Haar right invariant. Coordinate injectivity transfers right invariance to ν. Haar uniqueness gives a scalar and Gaussian mass one rules out zero and infinity.
- 304–341. Properness gives cutoff. Both explicit parametrizations are continuous. Free entries lie strictly between paired levels, omitting frame columns for U0.
- 342–379. Separate definite columns from paired off-diagonal contributions in finite sums. Construct the linear free-coordinate map extracting definite entries, skew entries and the real diagonal.
- 380–417. Each paired real contribution equals a complex square norm. Zero kernel and equal real dimensions yield an equivalence. Gaussian normalization identifies the volume law.
- 418–455. Apply the inverse equivalence at second parameter zero. Definite entries recover the first parameter, while the quadratic correction shifts only the second continuously.
- 456–493. Exhaust U0 by unipotentOf, cancel the shear and linear equivalence for injectivity, and use translation in each fibre for exact Lebesgue pushforward.
- 494–531. Apply the Haar criterion to U0. For U move both points by the same right inverse. Their quotient has identity coordinates and therefore fixes the frame.
- 532–569. Restrict coordinates to U0 for quotient triviality. Partition the full complex indices into strict upper frame positions and U0 positions by a bijection.
- 570–607. Regroup by product volume equivalences. For a fixed upper lift, the right action preserves the distribution of U0 coordinates even in the product parametrization.
- 608–645. Frame multiplicativity recovers the upper parameter. Skew product plus regrouping yields Lebesgue law and the Haar criterion for U. Introduce Eichler block coordinates.
- 646–683. The only surviving quadratic cross term is ωᴴω′. For parameters (a,b) one gets ω=aᴴ, μ=aaᴴ/2−skewOfReal(b). Both are continuous block projections.
- 684–721. Extract both blocks by column orthogonality, reconstruct every U0 matrix and express products. Balls bound their operator norms by ρ and ρ² respectively.
- 722–759. Continuity gives closedness. The mixed term costs at most ρρ′, so radii add. On parameters the dilation is linear with weights one and two.
- 760–797. Positive radius gives surjectivity. The determinant scales mass with exponent 2ϱ(k+ϱ). Balls are neighbourhoods of identity. Contractions onto blocks give norm containment.
- 798–835. Summing four Eichler terms bounds the norm by (1+ρ)² and proves compactness. The homogeneous exponent is at most r², enabling a uniform enlargement estimate.
- 836–873. The exponential estimate limits mass growth to three. From uy=u₁g and bounded y,g infer u lies in radius ρ+T². Define compact tubes and finite positive bases.
- 874–911. Slice control gives an indicator integral bound. For T≥8r take base radius r²T² and multiply by the ambient T-sublevel, ensuring compactness.
- 912–949. Bound the product norm by T¹⁰. Recenter each nonempty slice at a bounded representative and use right invariance plus enlargement. Record ambient Haar σ-finiteness.

## Lib/DiscreteSeries/Bessel/FrameFibre.lean | 1–326

- 1–36. Compare Gram fibre mass with compact-dual-normalized Haar. Distinguish completing all nondefinite columns by H from completing only the frame by U0H.
- 37–72. Definite columns are orthonormal and fixed by J₁. embedH acts there by h. A measurable image of pointwise tuple fixers fixes that tuple almost surely.
- 73–108. Pull back Gram along definiteCols multiplication. Transport the compact U(k) fibre estimate with factor volU(k)/2ᵏ to embedded Haar.
- 109–144. The remaining tuple E is J₁-orthogonal to the definite columns. Compose linear and Gram comparisons and append the definite columns to obtain the identity basis.
- 145–181. Divide by the positive compact factor to bound convolution. Free columns e and x are ordinarily orthonormal and J₁-orthogonal to the frame with complementary count.
- 182–217. Multiply shifted dual columns by unipotentOf. Replace the definite rows by −bᴴ using volume-preserving adjoint and negation. Prepare translation of the upper block.
- 218–253. Translate by −bbᴴ/2 and split into skew and half-hermitian coordinates, costing 2⁻ϱ. Fix frame pairings first by the affine free-column parameter law.
- 254–289. The shifted dual columns have Gram coordinates t. Apply continuous coordinates at zero and compose with the linear fibre comparison. Define fixerHaar by U0 then embedded H.
- 290–326. Enumerate frame, dual and definite basis vectors. Append dual columns using U0 fixation. Undo their 2⁻ϱ normalization to obtain volU(r)/(volU(k)2^(ϱ+1)) as upper factor.

## Lib/DiscreteSeries/Bruhat/BigCell.lean | 1–405

- 1–36. Existence on the big cell needs trace one and nonzero initial minors over a field. Integral versions require subring inverses. Only the first ϱ parameters are recoverable.
- 37–73. The pair fixer contributes the middle block while Weyl contributes two weighted diagonal swaps. The frame Gram becomes diagonal ending with the middle z pairing.
- 74–110. Leading minors through order ϱ are prefix products. All orders require the final entry hypothesis. Weyl elements ignore later parameters. Start the unimodular integrality test.
- 111–147. Extract μ and w from an integral image of e*. Star stability and the integral Gram then make every Heisenberg column integral, giving integral GL membership.
- 148–184. Check Weyl entries using inverses and star stability. Earlier pair fixation leaves only the pivot in the final column of the initial Gram block.
- 185–220. Column expansion supplies an integral inverse for the pivot. Normalize σe_j by that inverse, realize it as an integral Heisenberg dual column and match the first vector.
- 221–257. The discrepancy fixes e_j. A second integral Heisenberg element matches e*_j, leaving a higher fixer. State the integral induction with all factor memberships.
- 258–294. Strip unipotents by minor invariance, extract the unit pivot, split the residual fixer and commute the earlier Weyl factor through. Update only p_j.
- 295–331. Take the entire field as subring to deduce existence. For uniqueness compare e_b columns on both sides. Dual diagonal entries force p_b=q_b.
- 332–368. Opposite triangular constraints force the left discrepancy to fix all dual columns and thus be identity. Equal Weyl elements leave the right discrepancy in a trivial intersection.
- 369–405. Specialize to a fixed middle factor. Integral inverse parameters give inverses of prefix determinants. By uniqueness the existing factors equal those of the integral decomposition.

## Lib/DiscreteSeries/Bruhat/QuadricBlocks.lean | 1–282

- 1–35. For an orthogonal block, exchange which summand is solved on a quadric. An s-finite disintegration of the block with uniform mass control is input.
- 36–70. Coordinate box volume is the power of one-coordinate volume. Complete an injection using the complement and build map kernels from identity times constant kernel.
- 71–105. Reindexing joined vectors preserves volume. IsSolvedIn asks for a complementary enumeration and volume times a kernel with pointwise box bound. Constant kernel handles volume.
- 106–141. Define quadricIndex by skewPart(τδr), equal to δr on hermitian r. Invert the skew parametrization in the measurable disintegration formula.
- 142–176. Comap kernels for measurability. Disintegrate, substitute β−b for b by Haar invariance, swap fibre integrals and recombine. Hermitian symmetry recovers columns from prescribed rows.
- 177–211. Block orthogonality splits the quadratic value. Leaving z free shifts the smaller chart index by minus quadricIndex(z*z).
- 212–246. Joining coordinates uses product swaps and associativity. Complete the block injection, take the remaining hermitian submatrix and prepare its chart kernel.
- 247–282. Comap the supplied kernel by the complementary residual index. Compare lower integrals by exchanging summands and joining chart coordinates. The uniform bound is inherited.

## Lib/DiscreteSeries/Bruhat/FourierKernels.lean | 1–514

- 1–36. Separate the block, inner and outer coordinates of a solved measure. Plancherel is applied in the inner variables, with volume and fibre mass costs elsewhere.
- 37–73. Use Cauchy–Schwarz on the support and bound integration of a base function over a product box by the uniform fibre mass times the base integral.
- 74–110. Apply the support bound inside each fibre. Norm domination gives integrability after fibre integration. Two nonzero witnesses transfer support to the outer variable for another Cauchy–Schwarz estimate.
- 111–146. FourierSqNormLe tests measurable integrable inputs with pointwise support. Constants increase monotonically. A phase identity rewrites each output integral on image measures.
- 147–183. Use restriction on the measurable target and pull back the input support. The unit character preserves norm. Fubini allows partial Plancherel on almost every integrable slice.
- 184–220. Apply partial Plancherel after fibre integration and charge M by Cauchy–Schwarz. The inverse image of a coordinate box under blockChart is precisely the triple product box.
- 221–257. Dominate by K times a base function, remove the inner restriction and use its uniform integral D. Establish measurability of the squared transform for s-finite input.
- 258–293. Introduce a kernel with an extra parameter for joint measurability. Under the assumed three-term phase decomposition, outer Cauchy–Schwarz removes the phase depending on y alone.
- 294–330. By joint injectivity, the other block avoids both the inner and block indices. Identity rows of J ensure exact coordinate evaluation at the selected indices.
- 331–367. Sum after reindexing by the output chart to get the phase decomposition. In a solved chart the inner indices inject into the original free coordinates.
- 368–403. Complete that injection and join outer and inner coordinates preserving volume. Comap the kernel along the join and compare its lower integrals. Count the outer coordinates.
- 404–440. Integrate a function of inner coordinates on a box by first charging M, then the outer volume. The two-chart Fourier theorem requires R′ measurable, ξ a unit and selected identity rows.
- 441–477. Choose both charts and locate output block indices among input outer indices. Absorb output outer coordinates into a twist of φ. Its partial transform gives a measurable majorant after outer Cauchy–Schwarz.
- 478–514. Unit phase preserves integrability and square norm. Partial Plancherel and input fibre control bound H uniformly after inner integration. The output chart contributes M′ and outer box volume.

## Lib/DiscreteSeries/Bruhat/SphereFibres.lean | 1–130

- 1–32. Polar coordinates supply the complex sphere measures. Under r=2t, a factor two from Lebesgue measure compensates the half density.
- 33–65. The real self-pairing is a sum of squares bounded by kR² in a box. For k≥2 take the orbit of a scaled basis vector and a density using the positive part.
- 66–97. Unitary invariance gives the required level at nonnegative r. Positive exponent k−1 kills mass at r≤0. Weight the orbit kernel and use compactness for continuity and finiteness.
- 98–130. Match skew index ti to level 2t and cancel the polar half on the positive ray. For a nonempty orbit preimage the box bounds the level, and Haar probability bounds the mass.

## Lib/DiscreteSeries/CuspKernel.lean | 1–398

- 1–36. Minimal convolution assumptions and the radical in a paired subgroup frame the vanishing theorem. A separate dilation result supplies the uniform scale condition.
- 37–72. Rewrite 2X as the sum of two products with 1−U. Anticommutation and the half bound force X=0. Translated test functions are bounded by their supremum.
- 73–108. Left Haar substitution puts the difference on e, shifted by b⁻¹. Unit circle Lipschitz control turns variation of H into a weighted L¹ estimate with factor |θ|.
- 109–144. Dominated continuity and the sup estimate construct T. Associating the convolution of e twice against a bounded test gives T²=T. Define fixed and invariant inputs.
- 145–180. Conjugation preserves the radical. Paired elements with matching scale differ by a radical element, so small b(y) suffice to bound the one translation U uniformly.
- 181–217. Evaluate T on (χ−χ(y))φ. A strict contraction of the sup norm forces a fixed φ to vanish if T kills χφ. State the shift and nonzero log conditions.
- 218–253. Choose n larger than the phase cost, form S=T after twisting and obtain US=e^(iπ/n)SU. Thus Sⁿ anticommutes with U and vanishes. Injectivity cancels its iterate.
- 254–289. The theorem assumes one common scale per neighbourhood for all conjugates. Build V by intersecting equalizers, put Tf in V by idempotence and start L¹ continuity.
- 290–325. Choose b(y) from a half-radius neighbourhood and specialize at one for a. Vanishing on V gives pointwise zero. Project onto the orthogonal complement of ker B.
- 326–361. Compare columns to finish the projection lemma. For B=(x⁻¹A)ᴴ, p fixes x⁻¹A by adjointing B(p−1)=0 and annihilates Jx⁻¹v for orthogonal v.
- 362–398. Isotropy yields pJp=0. Expand yᴴJy and cancel coefficients. Orthogonality of p and JpJ bounds the norm by a maximum. Check scaling and the surviving pairing separately.
