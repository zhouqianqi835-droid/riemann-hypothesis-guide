## Lib/Adelic/TraceFormula/ChangingSigns.lean | 1–411

- 1–37. Import CM splitting characters, eigenvalue, CM and Hecke data. Goal is a permutation on rational orbits with mark and rational matrix fixed at representative level.
- 38–60. Over ℂ, separability and root count supply an embedding of n enumerating roots. Imported numbering then enumerates that multiset. Transport through charpoly_map, and evaluate interpolation at injective nodes.
- 61–88. Ellipticity packages irreducibility, nonzero rational ν, similitude equation and root circles at Φ. HasSignType additionally quantifies over β with finite Gram in F and positivity after multiplication by interpolated signs. No separate positivity assumption on β.
- 89–113. Order roots by σ, diagonalize g using distinct characteristic roots via Eigenvalues. Record injectivity and common norm square ν.
- 114–129. In this eigenbasis conjugate the similitude equation. Multiplying the ij entry by xᵢ and using its circle gives ν(xⱼ−xᵢ)Gᵢⱼ = 0, so all off-diagonal entries vanish.
- 130–137. Semiconjugacy passes to polynomials. Invertible congruence reduces positivity of Bq(g) to positivity of each dᵢq(xᵢ).
- 138–152. Given signs t with dᵢtᵢ positive choose nonzero cᵢ of that squared norm. Scaling columns by tᵢ/cᵢ normalizes Gram to signs and preserves the diagonalization.
- 153–163. From yc(y) = νI, multiply by yᴴβ and cancel ν to obtain βc(y) = yᴴβ.
- 164–188. With identity ordering, multiplying dᵢεᵢ by the positive factor ηᵢδ(rᵢ) preserves and reflects positivity. Map polynomial evaluation and interpolate to change the form and signs together.
- 189–212. Any embedding agrees with Φ or its conjugate, so the circle holds everywhere. An invertible δ(y) commutes with y and cancels on the right in the similitude condition.
- 213–234. Lifts to E[X]/P over Φ indexed by (w,i) determine distinct infinite places. Equal embeddings force equal restrictions and roots, conjugate ones would force a real embedding.
- 235–248. Cayley–Hamilton at the finite adelic matrix converts divisibility of conjugated g composed with c times g minus δ into an evaluated product equality.
- 249–278. For irreducible P and the circle, imported CM theorem gives CM extension. Multiply η over fibers to get signs on its places, total one. Use imported class field existence of x and finite u with prescribed signs and x u ū = 1.
- 279–299. Represent x, conjugate root and u⁻¹ by δ,c,g via quotient and adelic surjectivity. Nonvanishing gives coprimality, singleton fibers give signs, root norm gives Xc ≡ ν for any admissible ν, and the inverse idele relation gives the finite norm congruence.
- 300–327. Evaluate Xc ≡ ν and transport adjointness. Moving g(y)ᴴ past β introduces conjugated coefficients and c(y), so the second congruence identifies the Gram with mapped βδ(y).
- 328–349. Choose one polynomial per P for a total-product-one sign twist. If no elliptic witness exists both predicates fail and one works. Otherwise reuse congruences from one witness for every y with P.
- 350–368. Bézout gives a unit δ(y), hence the norm product implies U = g(y) invertible. Bijection β ↦ βδ(y) identifies type ε at Ux with εη at x by the positivity and Gram identities.
- 369–397. Choose by polynomial and mark. Rational conjugation preserves P and intertwines polynomial evaluations, so the selected U transforms equivariantly.
- 398–411. Left action by U permutes each frame fiber and respects rational action. Pass to quotient by equivalence of orbit relations. Conjugations fixing y give commutation with its rational centralizer.

## Lib/Adelic/TraceFormula/FibreIntegral.lean | 1–586

- 1–55. Import TestFunction and CayleyChart. Compose two-sided translation with diagonal j to act by inverse conjugation in argument. Smoothness pulls back through continuity at one.
- 56–77. Evaluation is linear. Local constancy implies continuity and compact support gives integrability for measures finite on compacts with measurable opens.
- 78–108. Products are tests supported in products of compact sets. Fixing either variable gives a test via continuous projection as retraction and hence integrability.
- 109–121. Compact open indicators are tests by clopenness in Hausdorff spaces.
- 122–138. Thicken compact S within open U by multiplying by a sufficiently small open subgroup, compact since closed in a compact neighborhood.
- 139–154. For a compact open part A of closed C, avoid the closed image of its relative complement when thickening A. This realizes A by restriction.
- 155–182. Each nonzero level of a test on C is compact open. Extend separately by scaled indicators, treat zero trivially, and sum finite levels covering topological support.
- 183–206. Distributions are complex linear, conjugation invariant and kill tests vanishing on C. Invariance passes to compact conjugation averages.
- 207–225. Evaluate the assumed translate sum at (jk)⁻¹x. The sum of evaluations at xj(κᵢ) kills every k-conjugate and therefore its compact mean.
- 226–249. The right stabilizer in the first variable is a subgroup open by local constancy of the whole family of translates, using inverse translation.
- 250–272. Intersect with a given compact open subgroup K to get O. Compact support projects to finitely many points of discrete Γ/O. Take second-variable slices at coset representatives.
- 273–287. Translated indicator selects exactly the coset of g. Right O-invariance gives its value, and outside the projected support the sum and test both vanish.
- 288–308. For a left-invariant linear form on product tests supported on Γ × X in the distribution sense, each indicator translate has Haar integral vol O, finite and nonzero by compact openness.
- 309–325. Integrate the finite tensor sum using integrability, cancel vol O to see slice coefficients sum to zero on X. Left invariance removes translations and vanishing applies.
- 326–352. A slice requires closed H and C, conjugate coverage, exact return condition via H and nearby conjugators near one. Coverage implies C invariant.
- 353–370. Integrate Ψ(gh,h⁻¹yh) over H through j. Image f must take that value at gyg⁻¹ for y in X.
- 371–392. A continuous recovery of h from first coordinate gives local constancy of the whole integrand family and thus integral. A nonzero integral forces a support point mapping to that conjugate.
- 393–416. Images respect scalars. Left translating Ψ corresponds to conjugating f, and H preserving X gives zero image when Ψ vanishes on Γ × X.
- 417–429. Two images agree on C by coverage, so I kills their difference.
- 430–461. Left Haar invariance gives constant integral along the H-orbit. Continuous recovery and closed embedding of H give compact support on H, justifying integrability and addition of images.
- 462–472. Two conjugators into X differ on the right by H by the return condition, hence yield equal integrals.
- 473–503. For arbitrary section g, hold g(x₀) fixed and vary by nearby o. Product local constancy, continuity within invariant C and the slice neighborhood axiom give a suitable o for each nearby point. Independence replaces it by g(x).
- 504–530. Choose a section. Its locally constant integral has support in the closed-subspace pullback of the compact conjugation image of support. Extend this test to the ambient nonarchimedean group.
- 531–538. At any conjugate use its displayed conjugator in place of the section to check the image equation.
- 539–559. Apply I to chosen images. Independence of extension and addition and scaling of images make the resulting Λ linear even without linear choices.
- 560–586. Transport conjugation invariance to left invariance of Λ and use zero image for vanishing on Γ × X. Parameter Haar lemma with compact open K now kills I f from vanishing of Γ-integrals along X.

## Lib/Adelic/TraceFormula/CoprimeFactors.lean | 1–812

- 1–55. Split place descent for invariant distributions on a fixed characteristic polynomial locus imports FibreIntegral and Eigenvalues. Write K for integral GL, H for block group, N for radical.
- 56–75. H centralizes ε. N is exactly 1 plus upper blocks since εY(1−ε) fixes those blocks as a projection.
- 76–86. Commutation with ε for h and inverse preserves upper blocks on both sides, hence H normalizes N.
- 87–101. For h in H, u in N, uε = ε and (1−ε)u = 1−ε. The two diagonal pieces of hu recover h.
- 102–117. With integral ε this recovers integral h from integral hu. Refactor the inverse using normalization to recover integral h⁻¹ too.
- 118–145. KN is right N-stable. For g in KN, gh remains there for h in H exactly when h is integral. Compare two decompositions and apply the preceding recovery.
- 146–157. When εe=e and eε=ε, ε−e is upper and e idempotent. Thus 1+ε−e carries ε to e by conjugation.
- 158–171. Conversely an intertwining u in N has square-zero u−1. Right cancellation recovers ε−e=u−1 and hence u.
- 172–198. Encode column space by all right products. Right units preserve it, left units transport it, and an idempotent fixes a matrix with equal space.
- 199–214. A permutation intertwines coordinate projectors on T and σT by entries, transporting the image.
- 215–229. In characteristic zero 1+ε has inverse 1−ε/2. Square-zero of m−1 for m in N gives conjugacy of m to m².
- 230–240. Replacing zero entries by one supplies a diagonal unit relating a diagonal matrix to its support projector.
- 241–268. Use valuation-pair Smith form and rank invariance to match T to diagonal support by permutation. The left integral unit times that permutation realizes the desired image. Projector rank is |T|.
- 269–289. Conjugate the given idempotent back by that integral unit. Equal images give both absorption identities, so a radical correction yields a conjugator in KN.
- 290–306. Apply to gεg⁻¹ of the same rank. Comparing conjugators gives h in H with gh in KN.
- 307–317. Polynomial induction over an algebraically closed field reduces trace of p(y) to sum over roots with multiplicity using the power identity.
- 318–327. Bézout uA+vB=1 and Cayley–Hamilton make (vB)(y) idempotent when charpoly is AB.
- 328–347. In an algebraic closure vB is one on A roots and zero on B roots. Split the multiset sum and descend the trace deg A by injectivity.
- 348–370. Characteristic zero identifies the rank via trace. Nonzero nonunit factors have positive degrees adding to dimension, giving a proper nonempty T of size deg A.
- 371–401. Coefficients of charpoly are continuous by universal polynomial evaluation, so fixed locus is closed. Completeness gives open embedding of GL into matrices.
- 402–422. For converging idempotents the intertwiner ee₀ + (1−e)(1−e₀) tends to one, hence eventually is a unit in any specified identity neighborhood.
- 423–454. Embed local GL continuously at split w. Factor out the w component leaving an element commuting with that image, so a local conjugation identity giving right multiplication lifts globally.
- 455–494. Define C by charpoly and X by an additional polynomial value ε. Conjugation preserves charpoly and transports this value by semiconjugacy. Polynomial evaluation is continuous.
- 495–514. Take p=vB. Closed centralizer and locus, projector rank and KN conjugator give coverage. Return to X is exactly commutation with ε.
- 515–525. Within C nearby polynomial values are idempotents near ε. The small intertwiner gives the last slice condition.
- 526–547. A compact open cutoff V on g makes φ(gyg⁻¹) into a product-space test. Its support lies in the continuous inverse shear of V times compact support.
- 548–571. For K-conjugation invariant φ define ρ(x) from ε−p(x_w) via radicalHom. Use V=Kρ(tsupport φ), compact open inside KN.
- 572–591. On the slice when g=kr and the value is nonzero, x=ryr⁻¹ is in support by K-invariance and ρ(x)=r by recovery. Thus V gives the KN indicator there. Outside KN or at zeros equality also holds.
- 592–614. Choose h₀ with gh₀ in KN. Left translation on H reduces the indicator integral to the integral over K∩H by integral-projector recovery.
- 615–638. H preserves X. Along each fiber the conjugate stays fixed, so that integral makes vol(K∩H)φ an image.
- 639–648. For closed H the integral subgroup is compact open and contains one, so Haar volume is finite positive.
- 649–663. Conjugacy to the square forces the positive modular value of m in N to be one, hence right multiplication preserves inner regular Haar.
- 664–676. With p(y_w)=ε the radical semiconjugacy lemma applied to the translated matrix gives m in N realizing each right radical translate by conjugation.
- 677–716. Thus for g=ku, the indicator summands at gmᵢ reduce via K-invariance and commuting radical elements to the assumed translate sum at uyu⁻¹. Outside KN they vanish by right stability.
- 717–752. Choose mᵢ for a nonempty finite family. Integral of each translated integrable function is unchanged, so summing and integrating the pointwise zero sum kills cardinality times the original integral. Cancel in ℂ.
- 753–773. Given coprime nonunits, invariant I supported on C, and local cuspidality, an empty C is immediate. Otherwise choose T as above and obtain the translate family from the imported cuspidality lemma.
- 774–789. Average φ by K-conjugation. Compact mean is invariant and retains the needed zero sum. Form the block slice with closed locally compact H.
- 790–812. Construct Ψ giving the volume-scaled mean as image. Its partial tests ensure actual integrability and the translate argument gives zero integrals. Descent kills this image, invariance removes averaging and nonzero volume cancels.

## Lib/Adelic/TraceFormula/IsotropicStabiliser.lean | 1–241

- 1–23. Import first minimum short bases. Goal is to exclude nonzero isotropic stabilizers for irreducible charpoly and preserve charpoly under radical multiplication.
- 24–39. For γA=Ar and sA=0 multiply two block matrices in both orders. Triangular charpolys differ only by γ versus γ+As. Cyclic invariance and cancellation of monic charpoly r give equality.
- 40–57. For γX=Xr, charpoly r evaluated at γ kills X. If X nonzero and charpoly γ irreducible, coprimality is impossible. Equal monic degrees then force equal polynomials, contradicting singular r and invertible γ.
- 58–80. Stabilizer subgroup of isometries uses witnesses r for right multiplication. For inverses use a polynomial for γ⁻¹ from Bézout with the variable, evaluated also at r.
- 81–111. Hermitian symmetry reverses orthogonality. Dilation with scalar one fixes X, preserves pairings on its orthogonal when acting on one argument, and belongs to the span stabilizer.
- 112–138. Frame means hermitian unit J, isotropic X, orthogonal Y and Ye+bXᴴJ=1. Thus Ye fixes the orthogonal of X.
- 139–151. Adjoint of the splitting and cancellation of J give c=bᴴJ with Xc fixing the orthogonal of Y.
- 152–173. Hence stabilization is equivalent to YᴴJγX=0. Inverse stabilization and isometry imply γY remains orthogonal to X.
- 174–191. Nonzero X is singular by isotropy and invertibility of J. The explicit witness r=cγX is then singular, proving non-irreducibility for stabilizers.
- 192–217. For radical ν set N=ν−1. Fixing X gives NγX=0 and image N orthogonal to X. The dilation pairing gives NγY orthogonal to Y. P=1−Ye kills the orthogonal of X.
- 218–229. First add NγP factored through Y, annihilating Y. The result still preserves X. Add NγYe factored through X with right factor annihilating X. Each update preserves charpoly.
- 230–241. The two reconstruction identities remove Ye and Xc from the factorizations where appropriate, so updates total Nγ and the new matrix is νγ.

## Lib/Adelic/TraceFormula/KernelBound.lean | 1–351

- 1–41. Import real convolution, stretch and finite tests. Aim for rational sum bounded polynomially in inverse capped first minimum H(x), uniformly in left point g.
- 42–61. Countably many disjoint measurable translates have equal mass by left invariance. Integrate the comparison on each and sum over their union, pulling out a finite extended-real factor.
- 62–84. Smoothness for two-sided translation gives left and right stabilizing neighborhoods. Choose a common principal level inside them.
- 85–105. For nonempty indices and radius δ≤1 each local matrix norm is ≤2 by triangle inequality, also for inverse by unitary norm identity. Factor the quotient minus identity to bound by 4δ.
- 106–126. Box is product of closed local norm conditions and finite subgroup J. Open J gives measurability.
- 127–153. Imported ball covering bounds positive norm-≤2 volume by (12D)^(2n²) times radius-D⁻¹ volume for D≥1. Take f-place product and multiply by positive J volume, obtaining nonzero v.
- 154–185. Countability via matrix entries. If x⁻¹γx is integral and within 1/((b+1)H²) of identity, subtract identity and retain integrality with denominator one and the given archimedean bound.
- 186–200. Coordinate comparison places γy−y in the moved lattice for lattice vectors of length ≤bH and bounds length by b/((b+1)H)<1/H. First minimum forces zero.
- 201–219. Imported uniform short basis provides b. Fixing all its columns forces γ=1, with c=b+1.
- 220–246. An overlap gives x⁻¹γ′⁻¹γx=z′z⁻¹ integral since J≤standard. Use radius 1/(4cH²) so the quotient satisfies the identity criterion. Left point cancels.
- 247–279. Majorant is absolute finite test times inverse A-th power of product of local norms. Right J-invariance and local norm bounds imply loss at most (2^f)^A on the box, using positivity to invert.
- 280–300. For A>8n² imported real decay gives integrability locally after constant rescaling. Multiply over places and by the integrable compactly supported finite norm.
- 301–324. Choose A=8n²+1, right level, disjointness c, d=2n²f and box-volume v. The scaled integral is finite, and D=cH²≥1.
- 325–336. Apply disjoint summation to get S vol B bounded by that integral times the loss. Hence Sv is bounded by that constant times (12D)^d.
- 337–351. Divide in extended nonnegative reals using v nonzero and finite numerator. Return to real constants and expand 2d=4fn² for the height exponent.

## Lib/Adelic/TraceFormula/Convergence.lean | 1–482

- 1–38. Bring together Cuspidality, isotropic stabilizers and rational majorant bounds. Distinguish pointwise absolute convergence from uniform bounds after summation.
- 39–59. Extended norm comparison controls norm of tsum. For n>0, B≥13n³ leaves 4n³ beyond 8n²+1.
- 60–90. Define weighted term at g⁻¹γx, its diagonal restriction by polynomial set, irreducible special case and partial kernel summed over rational subset Z.
- 91–112. Measurability follows from measurable k and continuous finite test. If ν preserves Z on the left, reindex by νγ to cancel its action on g.
- 113–126. Left level invariance of φ gives right level invariance in g since the finite translate enters inverted.
- 127–142. Real convolution inserts h⁻¹ on the real part. Pull out finite and weight factors and use k*k=k.
- 143–168. Given absolute sum bound uniform in g at fixed x, the integrated sum of norms is finite by integrability of k. Exchange integral and sum to prove partial-kernel reproduction.
- 169–182. Cusp-frame data supply the isotropic frame. For δ≥1, H≤δⁿH.
- 183–195. Product N of local norms is ≥1. Divide decay by N^B and multiply by finite absolute value to compare to the majorant.
- 196–213. Off zeros of φ, if rN≥1 and A+j≤B then N^(−B)≤(rN)^j N^(−A−j). At zeros the majorant comparison holds trivially.
- 214–244. For Z and nonnegative r satisfying this condition on contributing points, apply with A=8n²+1. Bound the weighted norm by C r^j times the crude majorant, also outside Z.
- 245–255. Extract constant in extended sum and use KernelBound, getting a bound proportional to r^j H^d with d=4fn², f the number of places.
- 256–271. At B>8n² take j=0, r=1 for any Z, g and x.
- 272–293. At B≥13n³ finite extended norm sum gives summability for every subset and hence every diagonal polynomial selection.
- 294–318. For nonstabilizers of a cusp frame take j=4n³. Imported pairing estimate uses compact finite support to choose a uniform c.
- 319–337. A mover has a nonzero pairing of a moved isotropic column with a perpendicular column by the stabilizer criterion. Their length product ≤δ gives 1≤(cδ)^f N on support.
- 338–342. Insert r=(cδ)^f and use fj=nd to bound by a constant times (δⁿH)^d.
- 343–373. Imported cusp alternative gives κ=δⁿH. For δ≥1 use height bound, for δ≤1 all irreducible γ move the nonzero isotropic span, yielding a uniform absolute sum from decay alone.
- 374–404. For a cusp kernel and left level J assume radical coverage for the frame. Obtain imported decay scale δ₀ for power nd and restrict Z to stabilizers with charpoly in S.
- 405–424. The rational radical preserves Z by subgroup membership and polynomial invariance. Partial kernel as function of g is bounded by CH^d, of level J, measurable and convolution-fixed. Imported convolution continuity then applies.
- 425–430. Radical invariance and coverage permit decay by (δ/δ₀)^(nd) at x, yielding the same height compensation for the norm of the sum.
- 431–456. Choose a left level for φ and cusp alternative at that level. Take maximum of low-height bound and combined high-cusp bounds, independent of x and S.
- 457–482. For δ≥1 take crude bound. Otherwise split by stabilizer using pointwise summability and use triangle inequality with the covered stabilizer and absolute mover bounds. This controls norm after summing for arbitrary S.

## Lib/Adelic/TraceFormula/ReduciblePolynomials.lean | 1–260

- 1–35. Import Convergence and CoprimeFactors. Decompose quotient integral by characteristic polynomials and impose two finite-test conditions.
- 36–54. A monic unit would be 1, a proper power. Extract maximal positive power Q^i of a monic irreducible divisor. Remainder is coprime and if unit equals one, contradicting either non-irreducibility or no proper power.
- 55–80. Finite component of x⁻¹γx is conjugate by V.xFin times x₂ to the base-changed γ. Evaluate charpoly at w and compose base maps.
- 81–97. Reindex by rational conjugation to preserve the polynomial selector and cancel left translation of x.
- 98–115. Countable sum is measurable. At B≥13n³ a cusp kernel supplies a uniform sum bound, giving integrability for finite quotient measure.
- 116–137. Package quotient integral into a linear form on tests. Additivity uses both integrability and pointwise summability, scalar linearity pulls constants through.
- 138–152. Finite polynomial sets give sums of singleton contributions by finite exchange with integral and tsum and the indicator identity.
- 153–176. Countability of polynomials and eventual membership in finite sets allow the limit. At each x dominate individual summands by norms of full terms, summable there.
- 177–184. Now dominate the already summed functions uniformly by D over the finite quotient. Pass the limit through integral and apply finite decomposition to obtain HasSum.
- 185–203. Conjugating a finite test corresponds to replacing x by x(1,g). Rational invariance and measurability permit the right-translation distribution identity for quotient integrals.
- 204–220. Vanishing of the test on the mapped charpoly fiber at any finite w kills the singleton part termwise, since every selected conjugate lies there.
- 221–245. A nonzero singleton part forces a nonzero test value with mapped polynomial at w′. Monicity descends and imported HasSimpleZero excludes proper powers. If reducible, factor as coprime nonunits.
- 246–260. Map factors to split w, retaining coprimality and nonunits. Singleton distribution is conjugation invariant and supported on this locus, so IsCuspidalAt gives zero by descent. No distinctness of w,w′ is assumed here.

## Lib/Adelic/TraceFormula/OrbitalUnfolding.lean | 1–651

- 1–47. Bring in sign changes, polynomial decomposition and Weil grading. Link trace, conjugacy and cyclic integrals.
- 48–78. For fixed x take full partial kernel at (g,x⁻¹) with level indicator. B>8n² suffices for bounded measurability and reproduction. Rational invariance and finite level furnish a form via imported real convolution.
- 79–95. Invert γ in the sum and conjugate. Kernel inversion gives complex conjugation and the indicator respects inversion. Reindex rational points by embedding into Γ.
- 96–130. FrameClass uses marked triples with trivial mark and finite frames modulo right U(1). Equality means rational z conjugates the second matrix and carries the second frame to the first coset.
- 131–157. Signed classes require polynomial R, multiplier one and finite Gram one. Orbital integral uses the centralizer quotient. Class integral sums individually integrated selected terms on the original quotient.
- 158–176. Compose frames for Gram one and invert them. Injective finite base change identifies finite coset membership with rational isometry between the two forms.
- 177–198. In a fixed space class equality thus means rational unitary conjugacy. Evaluating the adelic embedding at infinity displays conjugation in the frame.
- 199–224. Selecting the point's own polynomial recovers the orbital integrand. Commuting translations cancel inside it, and measurable k plus the finite test give measurability.
- 225–236. If a class contributes nontrivially it has a representative in this space with the selected polynomial, else all terms are zero.
- 237–257. For a kernel form F and level form v, positive level volume gives integrability of its indicator. Integrable translated product times bounded measurable v is integrable.
- 258–274. Unfold the Petersson pairing by Γ-invariance of v, then left translate by g. On K remove the finite component by level invariance. Separate variables and use real convolution to obtain vol K times v(g).
- 275–297. Evaluate the orthonormal expansion of F at g′, conjugate, reverse the inner products and insert the pairing to obtain vol K times Σ bᵢ(g) conjugate(bᵢ(g′)).
- 298–321. For one group element h, the convolved level indicator shifts g to g(1,h). Use the previous expansion, reindexing via injectivity of the rational embedding.
- 322–332. Extend to the group algebra by induction. Addition needs summability of both kernels, scalars commute through sums.
- 333–357. Imported finiteness supplies an orthonormal basis. On the diagonal replace algebra action by T as hypothesized. L² products are integrable, so integrate the finite sum and identify the sum of inner products with trace, retaining vol K.
- 358–379. At B≥13n³ a singleton irreducible polynomial is dominated in absolute sum by all irreducibles, uniformly bounded with finite quotient measure.
- 380–396. With measurable k integrate termwise by that finite norm integral. Group by frame class using fiberwise HasSum.
- 397–427. Simultaneous rational conjugation of δ and translation of x preserve the selected term. The frame fiber is the conjugacy orbit and stabilizer is centralizer. Imported orbit unfolding yields integrability on its quotient and equality to class integral.
- 428–453. Conjugate a commuting t into the diagonal basis. Distinct diagonal entries kill off-diagonal entries. Project row i and multiply back to obtain scalar action on that row.
- 454–474. Nonzero Q stays nonzero under units. For log norms of Qa and Qab use log ratio ≤ ratio and submultiplicativity. Apply again with b⁻¹, of equal norm, to bound absolute change.
- 475–498. On centralizer quotient times two real factors set c=x⁻¹γx. Kernel uses increments y,u,u⁻¹y⁻¹c∞ and φ(c_f). Rotation advances x by real y and cycles the factors leaving the product unchanged.
- 499–511. Left centralizer invariance passes to the triple kernel. Measurability follows from that of e and the test.
- 512–541. Require f measurable, integrable before and after rotation, invariant under left rational centralizer. Factor rotation as a right shift of x and a Haar-preserving substitution in the two real variables depending on shifted x. This substitution is unchanged by centralizer translation.
- 542–551. Integrate rotated function with real pair outside. Remove right shift by quotient distribution identity, then remove substitution by skew-product integration and recombine.
- 552–585. For irreducible γ and cusp e, dominate weights ≤N(y)N(u), N product of local norms. Unfolding applied to measurable N^(−B) gives an integrable orbital factor. Two B+1 moments supply the other factors.
- 586–606. Write c∞=yuz. Submultiplicativity and decay imply |e(z)|≤C(N(y)N(u))^B/N(c∞)^B. With the weight this gives exactly the proposed product majorant.
- 607–618. Measure-preserving substitution on the real pair plus Fubini gives nested integrals for integrable triple functions.
- 619–651. Assuming both weighted products integrable, substitute (u,u⁻¹y) for (y,u) on the side weighted at yu. Each inner integral collapses a different copy of e*e to e, giving equality with the weight at y.

## Lib/Adelic/TraceFormula/TraceComparison.lean | 1–712

- 1–82. Import Landherr, OrbitalUnfolding and FormalDegree. Compare traces by polynomial with off-circle vanishing and elliptic matching. Literature overview supplies context.
- 83–105. If measurable weight a is centralizer invariant and rotates to b, both weighted products integrable, apply rotation identity to a times the invariant triple kernel P. Integrals agree.
- 106–133. Assume irreducibility, cusp kernel of order B≥13n³ and measurable H with controlled right increments, left γ shift ℓ and constant centralizer shifts. Three increments along x, xy, xyu, γx telescope to ℓ.
- 134–145. Norm products ≥1 and right increment bounds make P and its first two weighted versions integrable by the moment argument. The third is the integrable difference using the telescope.
- 146–157. Fubini and idempotence twice identify integral P with the orbital integral. The first two weights combined measure the increment at yu, so the previous convolution identity gives the same integral as the first alone. Thus the second integral is zero.
- 158–174. Constant centralizer shifts cancel in each difference. Rotating sends the first increment to the second and the second to the third by γ-shift. Equal integrals therefore all vanish and ℓ times the orbital integral is zero.
- 175–197. For an off-circle numbered root use separability, the real frame expression and Eigenvalues diagonalization. Take Q equal to the corresponding row projector times the diagonalizer and H the log norm of Q times the w component.
- 198–213. A scalar action on Q by a unit has nonzero scalar and shifts H by its log modulus. The γ scalar is that root, hence shift nonzero. Local log bound extends by the product norm comparison.
- 214–222. The centralizer acts by scalars on the selected row, supplying shifts. Apply the three-increment vanishing and cancel the nonzero complex cast.
- 223–239. Any nonzero class contribution would unfold to such a vanishing orbital integral. Uniqueness of class HasSum kills the singleton geometric term.
- 240–252. For irreducible charpoly with all numbered roots unit, exhaust actual roots by the numbering. The unitary relation gives ellipticity with multiplier one.
- 253–276. Given a conjugation to (t,y) and a finite weight lifting to a counting cutoff for the rational centralizer, insert the cutoff, translate by g and split the product kernel integral over real places and the finite weighted factor.
- 277–298. Assume signs s composed with inverse root ordering. Interpolated positivity in that order gives dᵢsᵢ>0, so choose normalized eigenbases at all places.
- 299–312. Combine eigenbases with the given finite frame into W with form β. Unit multiplier makes y an isometry and the real embedding equals the ordered diagonal torus point.
- 313–337. When frames conjugate all rational matrices commuting with y identically, finite unitarity of each such conjugate transfers rational isometry via the Gram criterion. Both inclusions give equal finite centralizer images.
- 338–344. Inverse group isomorphism transports centralizers back by multiplicativity and injectivity.
- 345–373. Under primitive 5040th root hypothesis choose definite W₀ from the all-positive representative (u,y). Intersect its finite centralizer image with the containing Γf to obtain a counting cutoff β and define the finite weighted integral c.
- 374–390. For matched (x,y), construct W and apply imported Landherr for W,V of same signs. Rational conjugation b gives γ of the same frame class. The finite image of y and centralizer agree with those in W₀ after transport.
- 391–404. Pull β back at the finite component of g⁻¹ times the variable. Reindex the counting sums by the centralizer using injective rational and finite embeddings and the transported equality to get total one.
- 405–418. Conjugation preserves the irreducible polynomial. Combine embedded diagonal and common finite component, unfold the class and apply the cutoff splitting for real product times c.
- 419–445. For two sign systems of total product one use ChangingSigns with trivial mark and ratio ε′⁻¹ε. Obtain an orbit permutation effected by Z(y) with sign equivalence and commutation with every rational centralizer element.
- 446–453. Moving by Z and by its inverse gives the two set inclusions. Commutation yields equality of the conjugation maps required for finite matching.
- 454–463. Each local rearrangement has product equal to the product of s. Even place count raises an integer unit to an even power, yielding total one.
- 464–488. Choose representatives for the all-positive classes and finite factors individually. Define c by their tsum. This construction uses Lean's total tsum and does not separately prove summability of the bare finite factors.
- 489–495. Match all-positive to each ordered sign family by the permutation. Reindex, use matched centralizers and factor the common real product via tsum_mul_left.
- 496–520. Signed membership for an elliptic rational point is equivalent to interpolated positivity for its own form. A different representative gives a rational frame isometry intertwining the matrices and all polynomials, preserving positivity by congruence.
- 521–528. Evaluate the global Gram identity at w for the real signature.
- 529–550. Diagonal Gram in the eigenbasis is congruent to the sign matrix via the real frame. Hermitian and invertible give real nonzero entries, defining their signs ε.
- 551–565. Positivity requires exactly those signs. Normalize and use Eigenvalues Sylvester inertia to write ε=s∘τ. Then s∘σ⁻¹=ε iff τσ fixes s, a bijection with the stabilizer.
- 566–575. Conditions separate by place. The number of ordering families for that class is the product N of stabilizer sizes.
- 576–595. For regular circle embeddings apply FormalDegree 583–590 second conjunct at each place under the gap hypothesis. Common sign (−1)^#oppositePairs times the permutation sum equals stabilizer size times conjugate compact character.
- 596–603. Even place count makes the product of local signs one. Distribute finite product over sums to identify the ordering-family sum with N times the product of conjugate characters.
- 604–630. For an irreducible polynomial on the circles take c from the matched sum and I from actual class integrals. N casts nonzero since identity fixes s. Class HasSum is available by unfolding.
- 631–641. For zero I the repeated indicator identity is automatic. Otherwise recover a rational representative, prove ellipticity and count precisely N appearances.
- 642–654. Summable class restrictions allow summing indicator families over σ. HasSum uniqueness gives N times the geometric term. Replace each family contribution by its real product times c and apply the local-product formula. Cancel N.
- 655–681. Compare two spaces over the same CM field containing a primitive 5040th root with even place count and rank ≥2. Require gaps for both, common level and algebra element acting as the two endomorphisms, split cuspidality and simple-zero condition on nonzero values of a⋆1_K.
- 682–688. Rank gives 13n³≤10n⁵. Imported gap theorem supplies both cusp kernels at B=10n⁵.
- 689–700. For irreducible R with all numbered roots unit take the circle restrictions and a common c. Otherwise the off-circle theorem kills both. Non-irreducibles vanish by the two finite conditions.
- 701–712. Convert traces multiplied by positive common volume to geometric sides, pass through their polynomial HasSum identities, use termwise equality and cancel the volume. CuspidalComparison 97 applies this after a level cut.
