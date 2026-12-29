## Lib/General/Groups/IndexOfProduct.lean | 1–25

- 1–25. For finitely many possibly different groups, identify tuples of left cosets with cosets of the product by matching the quotient relations. Nat.card_pi gives the index product with infinite index counted as zero.

## New/UpperBound/Size/ShortColumns.lean | 1–1017

- 1–30. The file separates requested local divisibility from shortness. The latter supports spanning at free level, then on the simultaneous zero-mean subspace for scaling at primes of π.
- 31–60. Gauge uses inverse weight action and the p-adic supremum, norm uses the Gram matrix. Places reduce modulo q₀ with a-places of class 1 and chosen b-places of class −1.
- 61–83. Sum positive excess y/p^e above shifted weight over partner exponents, with half valuation at d. Gain multiplies the a-place contribution plus k times the total at native weights by m.
- 84–107. Small nonsplit requires p<x₁. The loss f a(log b)²/p gets factor m in the ±1 classes. Transfer uses r f(n_m+r) with r the ceiling log, collision exponent rounds 2mfa/p up.
- 108–131. Exceptional requires inert character, neither ±1 class and odd order of the reduced −p place at most r. Collisions sum a/p^e when both partner a-places avoid ev.
- 132–157. The planned kernel cost is #s/(N−1) of dimension. B-short requires gauge ≤1 for every prime and p-adic place and squared norm ≤B at every complex automorphism and argument.
- 158–184. Right translation by standard level preserves the gauge. Submodule subtraction and the parallelogram identity with nonnegative sum norm give 4B for the difference.
- 185–208. Integral polynomial evaluation of the integer minor basis bounds p-adic Weyl coordinates. Multiplying a weighted action by an untwisted one extracts determinant powers times Schur of the product.
- 209–232. For integral y, assume g⁻¹Y₀ and (g^eτ)⁻¹Yτ integral adelically. The claimed unit bound combines inverse g action with determinant-scaled Y₀ evaluation.
- 233–252. Commute integer powers and determinants through the place embeddings. Each det Yτ times det(g⁻¹)^eτ comes from the determinant of the corresponding integral product.
- 253–270. Entry bounds for g⁻¹Y₀ contract the Schur action. Reassociate matrix actions and combine the determinant product bound with integral Weyl evaluation.
- 271–298. For nonempty rank n≤R and complex entries bounded by R, express Y₀ acting on unit-bounded evaluation as Schur of Y₀ times the square frame applied to permutation evaluation.
- 299–329. Squared entries sum to at most n⁴R²≤R⁶, bounding each spectral parameter. Determinants cost (R⁶)^(nf), diagram weights cost (R⁶)^boxes, and nf+boxes≤M gives R^(6M)≤B.
- 330–358. The delta form inherits the gauge bound by the trivial character’s finite order. Freeness makes the stabilizer cardinal one, removing its square from the conjugate norm estimate.
- 359–381. For a free level and nonzero natural N in the different, reduce spanning to one delta per class. Choose short bases for every lattice with constant 6N(fn)².
- 382–409. Build A from the class basis action and determinants of bases for class powers. Evaluation commutes with field maps, so integral coordinates and the conjugate short basis estimates give both bounds.
- 410–429. Complex roots of unity form an infinite evaluation set and stay norm one. Evaluation extensionality kills the composite into the quotient by short forms, and surjectivity of A cancels it.
- 430–451. Scalar translation commutes with level action, defining a representation on the character subspace. For T^r=1 and r nonzero in ℂ the zero-sum criterion seeks a difference ψ−Tψ.
- 452–467. Factor ∑(1−T^i) through 1−T and divide its action by r on a zero-sum vector. Conversely the geometric sum times 1−T vanishes.
- 468–487. For finitely many commuting generators, express simultaneous mean kernels by group algebra sums σw and the desired image by the product of differences.
- 488–512. Inductively ∏(r−σw) acts there by r^#s. Factor out ∏(1−yw) and cancel the scalar. Conversely each σw kills the product by its matching factor.
- 513–539. Free class counts scale dimension by relative index. Mapping a spanning set through the range restriction yields a spanning subset of the image satisfying any preserved target predicate.
- 540–559. Both w above N and its conjugate have norm N. Any chosen place has smaller norm, excluding both.
- 560–586. Chosen level supplies integrality. Convert last-row divisibility of k−1 by π into local valuation bounds ≤exp(−1) at every π-place to characterize levelX.
- 587–608. Integral elements supported over N and conjugates lie in chosen level by disjointness. A scaling is norm one, integral and trivial off the conjugate pair.
- 609–630. Lift a generator of residue units to a local unit and divide its idele by its conjugate. Splitting preserves the w component, so reduction of the ith power is one exactly for (N−1)∣i.
- 631–647. Choose one scaling per π-place and project the support and order properties from its existence proof. The order condition is on reduction.
- 648–665. Entrywise integrality and identity away from the pair put any scaling matrix, in particular the chosen one, in the supported maximal compact.
- 666–687. Support implies chosen level for every power. For levelX reduce to the row test, translating valuation <1 into ≤exp(−1).
- 688–713. The last diagonal entry detects divisibility by N−1 at w. All other π-places avoid its conjugate and see identity. Source forms inherit central translation.
- 714–737. Power N−1 lies in the level, so the induced operator raised to that power fixes every level form, also at stage zero.
- 738–761. Intersect kernels of the N−1 term power sums. Primality gives the nonzero scalar, so the group algebra argument identifies this ramified space with the full ramifying product image.
- 762–787. Apply the single operator criterion at arbitrary stage and coerce the subtype sums and differences to obtain a witness ψ at the same level.
- 788–816. Specialize a ramified source to one kernel for its difference decomposition. At rank k only height one contributes below rank, giving at most a boxes per place.
- 817–839. Compactness and openness force some positive power within the relative index to return to levelX, giving index ≥N−1. Start the fixed-space comparison using right stabilizers.
- 840–865. A scalar-fixed source is fixed by the join of its cyclic group and levelX. Use this join K to bound the kernel of the corresponding difference.
- 866–896. K is open and inside chosen level, hence free by the rank estimate. Its fixed dimension bounds the kernel, and multiplying by the index recovers source dimension, giving the fraction 1/(N−1).
- 897–916. View the kernel of fg as the preimage of ker f under g and apply the rank bound. Empty ramifying product is identity and adjoining w left-multiplies by its difference.
- 917–940. Finset induction adds at most one source dimension divided by N−1 per prime using the composition kernel inequality.
- 941–960. Rank-nullity with f primes leaves at least proportion 1−f/(N−1). Log bounds give f≤b and N−1≥b⁹, so loss is ≤b⁻⁸.
- 961–984. Supported compact scalings belong to standard level. Iterating subtraction costs 4^#s in squared norm. Total boxes are bounded by fa for source spanning.
- 985–997. Use conductor q₁d in the different and rank k. The log bound pays for the basis constant to power 6(kf+fa) and 4^f, giving spanning at exp(errorUnit)/4^f.
- 998–1017. Map that spanning set through all f differences. The shortness cost cancels the reserved denominator and the range result gives ramified spanning at exp(errorUnit).

## New/Spanning/Unfolding/ReducedGroups.lean | 1–631

- 1–27. Reduced images come from intersection with the lattice stabilizer. The targets are local descriptions of Ū and H̄, their product R̄ and the admissible source index.
- 28–55. Identity entries survive ring maps. Two surjections with common kernel identify targets via the quotient, carrying f(a) to g(a).
- 56–81. Free entries have strictly increasing levels. Fill the rest with identity entries, use determinant one for invertibility and split the entry comparison for the two inverse laws.
- 82–109. The resulting bijection counts q^#free matrices. Jointly surjective scalar maps lift families by independent free entries while fixed entries commute with reduction.
- 110–139. Low rows see later lows and both remaining blocks, middle rows see all highs, high rows see earlier high indices. Two choose sums and cross terms give C(2ϱ,2)+2ϱ|μ|.
- 140–161. For e idempotent orthogonal to its conjugate, expand the glued matrix’s hermitian product. Mixed terms vanish and uᴴJu′=J plus its adjoint cancel the corrections.
- 162–178. Split Gram entries vanish unless levels sum to 2ϱ. Check paired outer indices by inequality, middle by contradiction and six zero blocks directly.
- 179–195. In the double sum for J′ZᴴJ both surviving Gram factors force the transposed entry of strictly upper Z to vanish whenever output levels fail to increase.
- 196–216. Invert the middle block to invert J and take 1+J⁻¹(u⁻¹−1)ᴴJ. Matrix cancellation proves the inverse adjoint identity and the strict upper lemma gives fixed entries.
- 217–239. Form the integral adele indicator of the image of a subset P of chosen places. Disjointness excludes each chosen place from the conjugate support.
- 240–265. Check orthogonality componentwise and use indexing injectivity for reduction. The gluing target prescribes reduction of u on P, identity elsewhere and common fixed entries globally.
- 266–289. Glue by the indicator and its star, map the integral unitary point to the stabilizer and reduce entries by cases. Congruence with identity at one entry also descends.
- 290–316. Ū membership implies local unitriangularity. For the converse lift all free entries by simultaneous reduction, construct a unitriangular inverse adjoint and glue over the entire chosen set.
- 317–336. Substitute middle size k+1 and separate ϱ=0 to handle truncated subtraction, obtaining d=ϱ(2k+2ϱ+1).
- 337–356. Identify Ū with a dependent product. Each level prime gives f copies of size p_i^d, hence order M^(fd).
- 357–379. For groups defined by fixed identity entries, reduce reconstruction from local projections to constructing single-component elements twice, first by prime then by place.
- 380–402. Lift a local witness to an integral unitary, its own inverse adjoint. Glue at a singleton, preserving required entries and obtaining identity at every other component.
- 403–427. Specialize local membership to R̄. To include supported integral definite points in the lattice stabilizer it remains to divide row k₀ of k−1 by π_N.
- 428–449. A unit π_N component needs only integrality. At norm N neither place nor conjugate is chosen, so the row vanishes there. Record distinctness and separation of chosen places.
- 450–477. Restrict definite integral points to those preserving the enlarged lattice. Their map to H̄ is onto by the range description of inclHFin and integrality forced by preservation.
- 478–500. Direct reduction onto the product of GL groups uses a lift supported on chosen pairs. Comparison of identity reductions before and after inclusion identifies the two kernels.
- 501–520. The common-kernel equivalence identifies H̄ with the product of GL_κ over residue fields. Its component on an included reduction is the original definite reduction.
- 521–539. Package that compatibility as existence of an equivalence. Within the stabilizer, principal membership is reduction to identity by subtype injectivity.
- 540–562. On the stabilizer pullback, reduction after inclusion has kernel the principal pullback and image H̄ by the range of inclusion. The kernel index gives its cardinality.
- 563–582. Admissibility identifies the principal pullback with sourceLevel. Equal reductions of u and h put u⁻¹h in principal level, forcing h itself there and proving disjointness.
- 583–602. For an integral Bessel product uh, the unitary level test forces h integral and cancellation gives integral u. Reduce factors or multiply their lifts for both directions.
- 603–631. Conjugation lifts to Bessel normalization of U. Multiplication Ū×H̄→R̄ is injective by disjointness and onto by factorization, yielding |H̄| times unipotentOrder.

## New/Spanning/Unfolding/FrameMass.lean | 1–354

- 1–30. Frame masses combine local sphere factors with N^k. Consecutive genus masses give an approximate comparison, while Siegel and open-cell constants enter an exact product identity.
- 31–52. For k positive and N prime, apply log t≤t−1 to N^k/(N^k−1). Since N^k≥N≥2 the resulting reciprocal is ≤2/N.
- 53–77. Sum the constant errors over [k,r), reserving 4f/N from log(1+b⁻⁹) by a log lower bound. Conditions 8f≤2^ϱ and 4ϱ+12≤k allow the consecutive mass estimate.
- 78–107. Triangle inequality sums absolute mass errors. From 2≤w=|ϖ|_v≤b, inversion and 1≤√w≤b place both 2/w and 1/√w in [1/b,1].
- 108–127. Define sphere mass (2π)^l divided by w^(l−1/2)(l−1)! and frame mass N^k times sphere masses k+1 through r. Nonzero different and prime N give positivity.
- 128–149. For l≥1 use 2π≤√w and l/2≤l−1/2 to get inverse mass ≥1. The separate upper bound includes l=0, where sphere mass is √w.
- 150–174. Dropping (2π)^l and bounding factorial by r^l gives inverse mass ≤(wr)^l≤x^(18l) for l≤r. Rank identities give interval length 2ϱ+1.
- 175–199. Each factor is ≥x^(−18r). Compare 18r(2ϱ+1) with 36(ϱ+1)r, use x³⁶≤b and N^k≥1 for frame mass ≥b^(−(ϱ+1)r).
- 200–226. Product of different sizes equals rd^f. Expanding log sphere product gives the negative main term of the consecutive mass log ratio, with error ≤2/2^ϱ for i≥k.
- 227–250. Establish positivity for both nested products, then commute place and rank products to factor out N^(kf). The target retains the correction (N^k/(N^k−1))^(2f).
- 251–275. Telescope the log masses, bound each discrepancy and spend the reserved 4f/N on the correction. Log monotonicity and multiplication by N^(kf) give the frame inequality with factor 1+b⁻⁹.
- 276–305. Shift to a range sum to obtain ∑i=(2ϱ+1)(k+ϱ). Expand frame logs, collecting factorials and the coefficients of log(2π) and log rd.
- 306–325. Split vol U(r) at k, cancel vol U(k) and expand the remaining inverse sphere-density product with the k-density. The same interval sums give log openCellConst.
- 326–354. Replace the fourth root of absolute discriminant by √(rd^f) and volÔ by (2/rd)^f. Log injectivity and ring collection identify frame product times c_G^f |disc|^(ϱ/2) with c_S N^(2kf) volÔ^(ϱ+1+2ϱ(ϱ+k)).

## New/Spanning/Unfolding/PoincareSeries.lean | 1–1027

- 1–31. Fitting identifies rational, infinite and finite groups for the series. Coordinates index class-supported cutoff functions and later identify the free source space.
- 32–62. The series uses full local Bessel functions weighted by class cutoffs summing to one over rational class unipotents. TermsOver prescribes a finite residue between representatives.
- 63–91. Fits assumes local discrete series type, standard grading indices, kernel idempotence, a finite point factorization ending in an integral principal matrix and central η. Define standard principal level.
- 92–121. Without the primitive root instance, compare graded and rational Gram blocks using the index equality. Transport the rational group to Γ by the injective rational embedding.
- 122–149. Compose rational coordinates with Gram identification for adelicEquiv. The rational conjugations cancel, and evaluating the Gram point identity at infinity gives the sign matrix.
- 150–177. At infinity use the frame equivalence and left multiplication by d_v⁻¹x_v p⁻¹. Gram identities justify the multiplier and matrix cancellation intertwines left translation.
- 178–197. Finite equivalence conjugates by xFin, changes to lattice basis and conjugates by ι(η)⁻¹. Projection of rational coordinates proves the finite compatibility.
- 198–214. Substitute the finite point factorization to leave conjugation by an integral x reducing to identity. Cancelling x and its inverse identifies lattice stabilization with standard integrality.
- 215–239. Apply reduction to the integral conjugacy componentwise. Both x factors disappear, so existence of a stabilizer witness reducing to s matches standard reduction to the uncurried family.
- 240–258. Specialize to identity to identify principal levels. cutBessel multiplies the full coordinate by the real cutoff when the shifted finite component belongs to standard principal level, vanishing otherwise.
- 259–280. For rational translation, y becomes γ∞y. Conjugating the finite component and cancelling η factors reduces the support test to h_c⁻¹γ_f ι(η)ψ(g_f) in principal level.
- 281–300. Bound each local coordinate by the vector norm and take products. The extended norm of the real cutoff action is bounded by the original cutoff, with zero off support.
- 301–329. Define the finite linear combination of Γ sums. Under admissibility the open finite support test yields measurability and the next sum over class unipotents targets the full coordinate on support.
- 330–357. Cancel the conjugated unipotent in the level, use Bessel invariance and sum cutoff translates to one. Obtain a uniform majorant M over terms with both classes c and residue one.
- 358–382. If support is empty the sum is zero. Otherwise fix δ in support, reindex by γ⁻¹δ and use both principal conditions to restrict γ to those terms. Apply M at δ∞y.
- 383–405. Integrate the nonnegative orbit sum over the finite quotient to deduce adelic integrability. A Γ-invariant multiplier passes through the translated series.
- 406–430. A bounded measurable automorphic form y preserves integrability. Its rational invariance allows quotient summation and unfolding to the adelic integral of y times cutBessel.
- 431–454. Expand y times the series by coordinates. Finite sums of integrable scalar multiples justify integration termwise and application of the one-coordinate formula.
- 455–478. Package integrability and unfolding together. For real convolution the homeomorphism converts right multiplication into right multiplication by the inverse frame equivalence.
- 479–509. Factor the integral over infinite places, applying the local discrete series identity to each. A translated class-unipotent sum is therefore fixed by convolution since its finite indicator stays constant.
- 510–532. Group the absolutely summable Γ series by cosets of classUnipotent using cosetProdEquiv. The grouped norms still sum to ≤M and each group is convolution-fixed using q.out⁻¹.
- 533–556. Right principal invariance follows by cancellation in the support test. Countability, kernel idempotence and uniform bounds give a level form. Choose one per basis index to define a linear map.
- 557–584. Expand poincareMap in the coordinate basis. Linear evaluation at g distributes through the sum and the chosen forms’ defining values recover poincareSeries.
- 585–611. The real homeomorphism preserves volume by local frame and translation invariance. Writing x_c=ψ⁻¹(ι(η)⁻¹h_c) separates the finite indicator on x_cJ.
- 612–633. For z itself at principal level J, unfold and separate classes. Define the archimedean factor with cutoff, weighted coordinates and z evaluated at finite point x_c.
- 634–652. On x_cJ level invariance replaces z’s finite argument by x_c, elsewhere both sides vanish. Integrate the coordinate sum and split the product integral. Left invariance supplies vol J.
- 653–681. Normality of the reduction kernel preserves principal level under right translation by integral k. The finite support test for the inverse γ term compares h_c′⁻¹γ_f⁻¹xk with principal level.
- 682–701. Write m=h_c⁻¹x with trivial reduction and t=h_c⁻¹γ_f h_c′. If n=t⁻¹mk is principal then mkn⁻¹ witnesses reduction s for t, and conversely t⁻¹mk reduces to one.
- 702–723. The amplitude majorant bounds the sum of norm integrals for any rational subset T. Apply the coordinate integration theorem to pass the sum over T∩termsOver inside.
- 724–745. For k reducing to s the Petersson product places the translated (c′,i′) series in the conjugated slot. The target is vol J times the (i,i′) amplitude with residue s.
- 746–765. Let z denote that translate. Its conjugate retains principal level. At x_c use finite reduction compatibility and the inverse γ support criterion to read the surviving terms.
- 766–787. Reindex by inversion and rational equivalence and restrict the sum to termsOver. Fold against the conjugated translate, with the basis vector selecting exactly class c and coordinate i.
- 788–817. Change the amplitude integral by the volume-preserving real map. Conjugation through the sum gives the kernel product termwise. Reindex the definite block by comparing string entries.
- 818–842. Distribute products over sums for Kronecker action on product vectors. Standard indexing and the four index cases give grade 2(ϱ−level).
- 843–869. Negative grade order matches level order, identifying unipotents. Checking which nonnegative string columns impose identity entries also identifies the Bessel groups.
- 870–893. Reindex inclX to a single κ block. Finite projection yields inclHFin, and centrality of η cancels the extra conjugation in finiteEquiv.
- 894–913. Specialize to an adelic point with trivial infinite part. The finite embedding now transports both standard integrality and principal membership to their lattice counterparts.
- 914–939. Scaling is one on κ, so the infinite inclusion is toBesselH at every place. Seek a Weyl coordinate change intertwining Schur of transposes with right action on Bessel coordinates.
- 940–961. Choose mutually inverse local intertwiners from the discrete series hypothesis. Reindex global Weyl indices as tuples, expressing the transposed global Schur matrix by a Kronecker product.
- 962–989. Multiply local intertwining relations and inverses using Kronecker multiplication. Row multiplication and transpose convert the resulting matrix equality to the chosen equivalence’s action formula.
- 990–1005. Evaluate freely at class representatives, change each value to dual Bessel coordinates and uncurry into Euclidean space. The equivalence gives sourceDim as class count times weight dimension.
- 1006–1027. For weight (kw,0), trivial stabilizers give the same dimension by the free level formula. Both indexing types are nonempty, so sourceDim is positive.

## Lib/Weil/Periods/Equivariant.lean | 1–421

- 1–29. The grading splits a definite block and a string. A shift lowering grades by two defines the character on degree ≥2 unipotents. Odd string length makes this all of U.
- 30–57. Choose the continuous Levi projection R→H from the existing splitting. Removing the included projection on the right leaves a unipotent.
- 58–84. The projection retracts inclusion, has kernel U and preserves rationality. Multiplicativity then reads off a from u inclX(a).
- 85–104. Project rational-coordinate identity entries to show the finite part alone remains unipotent. Compare blocks via the grading indices to commute finite truncation with inclusion.
- 105–130. For a real r the inverse unipotent factor has the same finite part as its included Levi component. Kernel and retraction force this component’s finite part to be one. Define additive degree projection.
- 131–148. Entries below a degree lower bound vanish under projection. The identity contributes only in degree zero by its diagonal support.
- 149–166. Expand the matrix product using differences from identity. Their product has degree ≥4 and identity has degree zero, leaving addition in degree two.
- 167–193. Shift survives only between consecutive string indices, hence lowers grade by two. In the trace of shift times A all other A entries drop out.
- 194–213. The definite action commutes with shift by block multiplication. Conjugation by R preserves the degree bound on u−1 because both conjugating matrices have degree ≥0.
- 214–245. Compose the continuous rational-coordinate trace with multiplication by j/2 and the standard additive character. Degree-two trace additivity gives multiplicativity for both differences of degree ≥2.
- 246–270. On all rational points the argument comes from the ground field, so the character equals one. Shift commutation and cyclicity of trace give H-conjugation invariance.
- 271–295. Equivariance requires continuity, rational left invariance and the degree ≥2 character law. sourceFn multiplies the unipotent factor’s character by the Levi coefficient using t and inverse infinite action.
- 296–324. On u inclX(a), remove the Levi factor explicitly. For Gram functionals representation invariance transfers the inverse action on the form value to forward action on the pairing vector.
- 325–351. Restriction to H gives the coefficient since identity is rational. Translation on the right by finite H cancels from the unipotent part and translates the form. Coefficient linearity handles sums and scalars.
- 352–381. Scalar multiplication also passes through t. For odd s the unipotent factors have degree ≥2. In a product the second unipotent factor is conjugated by the first Levi component.
- 382–403. Conjugation invariance and multiplicativity give the factor law. Automorphy handles continuity and rational Levi translation. Degree ≥2 forces trivial projection, giving equivariance and setting up uniqueness.
- 404–421. Factor each r as ua, apply oddness and the equivariance law, then substitute the prescribed restriction to H for uniqueness. Real Bessel points form a closed preimage.

## Lib/Weil/Periods/RealAndFinitePoints.lean | 1–177

- 1–30. Split Bessel points and Haar integration into real and finite components. The auxiliary right-invariance lemma requires both measures nonzero and σ-finite.
- 31–58. Apply product right invariance to measurable rectangles. Choose finite positive measure sets on each side and translate one coordinate at a time to cancel the other measure.
- 59–87. Combine real and finite points by multiplying the two inclusions. Conversely remove the finite component using its known membership to recover the real point.
- 88–105. The pair map and projections are continuous inverse homomorphisms. Product Haar measure therefore pushes to Haar on the adelic Bessel group.
- 106–124. For finite X, adelic unimodularity and uniqueness up to scalar give right invariance of the pushforward. Pull back by the measurable embedding and apply the rectangle lemma to both factors.
- 125–150. For level K compare adelic Haar to the pushed product by a positive scalar c. The finite intersection J is compact open containing identity, so c vol J is finite and nonzero.
- 151–177. Translate by the finite coset representative and pull integrability to the product a(s)1_J(t). A good slice inside positive-measure J gives integrability of a, and product integration gives the claimed multiple.

## New/Spanning/Unfolding/BesselFormula.lean | 1–429

- 1–31. Local Bessel groups are graphs of pairs whose first component times the inverse included second lies in U. Local averages use graph Haar measures and coordinates indexed by a tuple of local indices.
- 32–60. Pair the tensor of integrals with a fixed row. Coordinate integrability, finite product integration and integrability of each weighted product bring the dot product inside one integral.
- 61–89. Identify all-positive sign unitary matrices with the unitary group of the identity matrix by unchanged entries. realCoords is the homomorphism obtained by real inclusion, adelic equivalence and infinite projection.
- 90–117. The left action law normalizes realHomeomorph by right multiplication by its value at one inverted, giving an embedding for realCoords. Diagonal rescaling preserves local unitriangularity.
- 118–139. With trivial finite part the local tests suffice. Undo the nonzero scale ratios separately on and off the diagonal, then use finite rational coordinates at identity.
- 140–168. Removing an included definite element becomes right multiplication by its inverse block locally. Pair realCoords and the Levi components to enter each graph, using projection multiplicativity.
- 169–187. The two projections are realCoords and the Levi component in unit matrix convention. Their continuity gives continuity of the map to the product of graph subgroups.
- 188–214. Lift prescribed first components by the normalized homeomorphism and second components by inverse unitSignEquiv. The quotient has trivial finite part and local unipotent entries, yielding Bessel membership and the specified Levi.
- 215–237. Projection to the first entries already embeds, so surjectivity gives a topological group equivalence. Seek a single real scalar comparing the product integral and its pullback.
- 238–260. Product graph Haar and pushed real Haar are proportional, giving the comparison by measurable change of variables. Define besselChar from −(Mϖ)⁻¹ times the simple-root sum.
- 261–285. For (s,1) the character argument z vanishes finitely. Local root sums equal −2πi z_v, so multiplying the waves of their negatives gives the inverse character by exponential addition.
- 286–306. In the relative argument g⁻¹y the common left frame translation cancels. Conjugating the type kernel yields the formal degree product times the product of framed coefficients.
- 307–335. Unitarity identifies inverse transpose with conjugation, so untwisted conjugate Weyl action becomes right multiplication by the inverse-action Kronecker product. Kernel nonvanishing at identity forces nonzero formal degree product.
- 336–362. Factor the tensor integrand into framed coefficients at the relative translated point, inverse character and inverse-Levi action on the tensor vector, using the coordinate translation and Kronecker identities.
- 363–389. Seek a fixed point g and functional t for every y and Weyl vector. Local discrete series hypotheses provide integrable graph averages for full Bessel functions with constants, points and vectors.
- 390–412. Lift local points by realHomeomorph and pair with the tensor vector w. Scale this functional by the product of local constants times the Haar ratio divided by the formal degree product.
- 413–429. Apply tensor integration and Haar comparison, then compare integrands pointwise. Transfer Kronecker action through the dot product to conjugate Weyl action and cancel the nonzero degree product.

## New/Spanning/Unfolding/FillingAdmissible.lean | 1–785

- 1–31. For data D the aims are a fit to Y₀ and admissibility for its filling. The moment bounds compare two different products to (1+b⁻⁹) times the main moment.
- 32–60. The target parameter changes formula at k−1. The fit uses paramW, columnCount and the inverse scalar of latticeScale 0 as η.
- 61–89. Take the chosen principal correction γ to the graded lattice basis. Scaling just the string equals global scaling by u followed by inverse scaling on X₀, as seen from block multiplication.
- 90–111. Use uū=1 and disjoint string indices to finish the comparison. Local systems, cusp kernel idempotence and scalar commutation give Fits. Included standard integrality becomes the row congruence modulo π.
- 112–136. Pulling chosen level back gives levelX 0. Source coordinates first translate centrally by latticeScale 0. goodProjTranslate applies the chosen residue action then e₀ into its image, scaled by group order.
- 137–161. For the local coordinate count the inverse Schur comparison matrices identify the dimension with a Weyl basis. Only height one occurs strictly below full rank.
- 162–182. Since k>1, use the one-row equivalence with monomials of degree a′≤a. Counting gives C(k+a′−1,a′), bounded by (k+a)^k via symmetry and the power bound.
- 183–202. Apply k+a≤b² at each place and multiply cardinalities of the dependent family to get b^(2kf) tensor coordinates.
- 203–220. For the sharper combined bound use (k−1)!≤k^k and (k+a)k≤b^(5/4). Tensor dimension times ((k−1)!)^f costs at most b^(5kf/4).
- 221–245. Strict decrease of integer parameters gives gaps ≥1, the two formulas bound them by the later lift weight. Expand the local degree using the Weyl dimension product and exp sums.
- 246–262. Reindex by basisNumber to group pairs by later index l. Below k−1 each gap is l−i, preparing cancellation with l!.
- 263–286. Reflect the product below k−1 to recover l!, then cancel exp and log on positive remaining gaps and factorials. Adding back factorial logs leaves gap sums to estimate.
- 287–309. For the lower bound retain k−1 gaps at least weight v, discarding nonnegative logs. For the upper bound each log is ≤log(weight v)+1/x by the lift-weight estimate, with fewer than r terms.
- 310–334. There are m later indices. Summing both estimates over indices and places bounds the corrected log degree for use in the second moment ratio.
- 335–357. Define each H_w as the inverse-transpose pullback of the unit vector stabilizer. Translate the lattice pullback condition into integrality and divisibility of row k₀ after subtracting identity.
- 358–378. Divisibility becomes vanishing reduction at all π-places, exactly the stabilizer tests. Separation permits reduction onto the product. Multiply the f vector orbit indices to obtain (N^k−1)^f.
- 379–403. Freeness identifies class count with index times mass_k. Split the index through the stabilizer pullback and use the principal pullback index |H̄|, giving |H̄|(N^k−1)^f mass_k.
- 404–429. Local frame factors times squared dimensions divided by degrees multiply to Q=(∏fr_v)d²/deg. Cancelling positive sphere masses in the second product leaves N^(kf)Q.
- 430–458. Substitute the class count into mainSecondMoment to obtain (|H̄|(N^k−1)^f mass_k d)²/(deg mass_r). Prime N and positive k ensure the subtracted power is positive.
- 459–479. Multiply the frame inequality by mainSecondMoment/(N^(kf)mass_k), nonnegative by positivity. Clearing denominators gives the |H̄|² mass_k N^(kf)Q comparison.
- 480–508. The class-count version differs by (N^k−1)^f in place of N^(kf). Positivity of the other factors lets the preceding bound dominate it.
- 509–525. Package both mean estimates with common upper bound (1+b⁻⁹) times the main moment, retaining the sphere factors in the second expression.
- 526–548. Complete the pair of inequalities. For the scaled Siegel bound take scale equal to deg c_G^f/volÔ^n times (covolume·Λ/d)².
- 549–570. Compute the rank sum ϱ(ϱ+k) by induction and regroup the M powers as unipotentOrder. Cancelling positive Λ in covolume times Λ leaves the discriminant, volume, N and order factors.
- 571–597. Solve the frame identity for c_S. Substitute |R̄|=|H̄||Ū| and the covolume expression to get the first mean times scale. Lift prescribed residues in standard level and transport by the fit to prove surjectivity.
- 598–621. Cancel positive source dimension in main/identity and then |H̄| via the class count. The exact ratio is d(N^k−1)^f mass_k/(deg mass_r |Ū|).
- 622–648. Target a log error ≤fk log b/4 around fk(log M−(15/2)log b)+log(d((k−1)!)^f). Establish positivity and expand |Ū| as a power of M.
- 649–669. Use the target interval for log N and the 2/N correction for the subtracted power. Combine degree and mass log estimates whose factorial ranges differ at k−1 alone.
- 670–687. The numerical log hypothesis controls the residual after allowing for mass, degree and level errors. Telescope the masses, evaluate rank sums, substitute m=2ϱ+2 and combine both inequalities linearly.
- 688–708. Check ratio positivity from the exact formula. The remaining dimension-factorial log is nonnegative and bounded by (5/4)fk log b via the fourth-root estimate.
- 709–730. With M≥b¹⁹, compare logs to place the ratio between b^(11kf) and (M/b⁶)^(kf). The upper log N estimate separately gives N≤b^(60n).
- 731–756. Since b and N^k are at least two, N^k/b≤N^k−1. Establish positive identity moment and rewrite the embedding norm and |realM| as w and Mw/(2π).
- 757–785. Assemble IsAdmissible for D.filling using the pullback, onto reduction, size bounds, ratio bounds cleared by positive identity moment, coordinate count, powered index estimate and scaled Siegel inequality.

## New/Spanning/Unfolding/SeriesPeriod.lean | 1–755

- 1–28. The strategy pairs against a conjugate-type form, unfolds by classes and moves the rational unipotent quotient to the real Bessel variable. Reproduction leaves class integrals to compare with the period.
- 29–58. Quotients use translated cutoff weights. Character matching will require j genericConst=−(Mϖ)⁻¹. The finite class point includes the shift η⁻¹ and sourceFn uses inverse infinite action.
- 59–87. Rational unipotent equations ascend along the diagonal map. Rational Bessel membership descends by its injectivity. Simple-root addition on Bessel elements gives multiplicativity of besselChar.
- 88–110. Compare graded inclusion and the definite middle block entry by entry. The simple-root sum on H vanishes, so its character is one.
- 111–135. Removing an H factor leaves the character unchanged. Identify shift with genericConst times the character matrix, separating the vanishing one-vector string case from the block calculation.
- 136–163. Trace becomes c(σ−σ̄) for root sum σ. Since j is imaginary and c fixed, multiplication by j/2 gives the averaged argument of jcσ. Character invariance under averaging and the normalization identify ψ_U.
- 164–192. Apply the character equality to the unipotent factor of r to express sourceFn by besselChar times the Levi coefficient. Centrality identifies classPoint with inclXFin(c.out η⁻¹), in finite R.
- 193–218. Transfer the class coset test to lattice coordinates and send class unipotents into R. Define classSection by pairing real s with h_c and project the rational class group homomorphically to real points.
- 219–246. Real translation compatibility gives cutoff sum one. For u in U_c the finite conjugate h_c⁻¹u_f h_c lies in the finite Bessel principal intersection, correcting the real translation to rational multiplication.
- 247–260. For the η-translated algebraic form the desired section formula evaluates the original form at c.out with inverse real Levi action and the real Bessel character.
- 261–280. Split the section into a real point and included finite representative. Real Levi projection has trivial finite part, so right translation cancels η⁻¹. Insert this expression into the real integral formula.
- 281–301. Invert the real Bessel variable using unimodularity. Projection respects inverse and character multiplicativity removes the outer inverse, giving kernel argument g₀⁻¹s⁻¹x with the translated source function.
- 302–322. The quotient transfer assumes a continuous integrable kernel, principal-level form of that type and measurable U_c-invariant W integrable with cutoff. It moves β_c from x to s.
- 323–351. The two-variable integrand is diagonally invariant by the principal correction and rational invariance. Bound it using bounded y and the integrability assumptions. Kernel reproduction after translation and cutoff exchange yield y(sg₀,h_c).
- 352–379. Finite projection in lattice basis preserves U. Decompose a finite Bessel principal point via the finite Levi part and unipotent remainder. Conjugating by η⁻¹ preserves U by normalization.
- 380–398. Extract the included H factor at principal level by the unitary level lemma, hence its preimage lies at source level. The residual finite character equals one and the real component is trivial.
- 399–423. Centrality commutes source level action past η. The unipotent remainder has trivial projection and character, so right translation by the finite Bessel principal intersection fixes the translated source function.
- 424–446. Factor r=na and decompose a_fη=δ c.out k. Approximate n by a rational unipotent u modulo the conjugated principal level. The included inverse δ times u⁻¹ gives a rational Bessel mover.
- 447–476. The moved finite test becomes included k times inverse approximation error. Conversely two coset conditions give principal membership between representatives for a rational Bessel element, forcing equal classes and a class unipotent.
- 477–501. Weight each class by β_c on its finite coset and zero elsewhere. Openness gives measurability, and the sum is to be a cutoff for the rational Bessel action.
- 502–515. Reindex the orbit sum by right multiplication to assume the point already lies over d. Embed U_d into the rational Bessel subgroup to parametrize contributing terms.
- 516–537. Injectivity comes from ratEquiv. Nonzero terms force class d and membership in the embedded U_d, while the finite correction keeps every such translate in the coset. The remaining β_d sum is one.
- 538–562. For measurable F rationally left invariant, right invariant by J′ and integrable on [R], choose the common nonzero volume factor from the finite coset integration lemma.
- 563–584. Total cutoff is finite almost everywhere and integrable against F by the orbit formula. Domination gives each weighted term integrable. Right invariance splits the term on a class section times a finite indicator.
- 585–609. Coset integration gives integrability and the volume factor per class. Distribute toReal over the almost everywhere finite sum and integrate termwise. Source coordinates evaluate at c.out then change basis.
- 610–633. With character normalization and admissibility, seek a single g₀,t for all source forms and principal tests of conjugate type. Rescale the functional from the real formula by vol J/vol J′.
- 634–652. Odd length gives equivariance of W. Rational and level invariance plus cocompactness yield integrability on each weighted section. The rational move and its finite correction give U_c invariance there.
- 653–676. Apply the class formula to F(r)=W(r)y(r(g₀,1)). Fold the series, insert the Bessel integral and move each cutoff using the continuous integrable conjugate kernel. The common sum cancels vol J′ and the scale moves into t.
- 677–705. For D, expand the grading to check j genericConst=−(Mϖ)⁻¹ using j≠0. Choose the period witnesses and reduce the map identity by linear extensionality and testing all left inner products.
- 706–728. Translate φ centrally by latticeScale 0 so η undoes it. The conjugated test retains level. The representing inner product equals the period, then the series pairing and finally the poincareMap inner product.
- 729–755. Choose besselPoint and besselForm from the joint existence theorem. Defining poincare by these witnesses gives equality with poincareMap composed with sourceFormCoords for every source form.
