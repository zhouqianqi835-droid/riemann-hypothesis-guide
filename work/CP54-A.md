## New/Spanning/Bessel/Average.lean | 1–161

- 1–38. The middle unitary group H embeds in S and normalizes U. This supplies the conjugation equivalence needed for the period subgroup in the product.
- 39–71. Require h⁻¹g in U, equivalently gh⁻¹ in U. The division test conjugates the unipotent quotient by the second H factor. The closed second countable graph has chart (u,h) ↦ (hu,h).
- 72–101. Push forward unipotent Haar times volume. Positivity on opens and compact finiteness transfer. Right multiplication in coordinates combines a measure preserving conjugation with two right translations.
- 102–131. For left multiplication the unipotent translation depends on h. Swap factors, apply the skew product lemma and swap back. This completes the Haar instance.
- 132–161. The first projection belongs to S. Weight the framed coefficient at x⁻¹gy by the negative simple root wave and act by rep at h⁻¹. The integral definition alone gives no convergence.

## New/Spanning/Bessel/Basic.lean | 1–1057

- 1–35. The Euclidean lengths use the auxiliary orthonormal basis despite hyperbolic pairings for the preserved form. The plan relates S reduction, a lattice change and the cut pair.
- 36–69. Fix the L² operator norm. Taking the infimum of ‖sy‖+1 over S gives a nonnegative length with slack for choosing a representative.
- 70–99. The frame box bounds each inverse image. The fixer preserves them since its inverse still fixes each column. For u in U expand the old frame in the new via frameMatrix u.
- 100–130. Inverse and forward norms agree. Applying sy to a linear combination of moved vectors bounds each entry of the corresponding combination of s columns. Each S translate bounds the infimum.
- 131–168. Choose an approximant below T+1 and split its inverse to remove the compact factor without norm cost. Reindex for S invariance. Comparison by ‖x⁻¹y‖ in both directions squeezes the length to continuity.
- 169–200. The form matrix J has operator norm one. Rewrite a matrix norm via the sum of rank one maps built from its columns against coordinate vectors.
- 201–232. With A=y⁻¹ use AJA*=J. Only doubled z and differences of hyperbolic partners contribute to A(1−J), giving (4ϱ+2)M under the frame and dual bounds.
- 233–264. Expand AA* with this correction, cancel ‖A‖≥1 and absorb constants for M≥1. Pairing against J satisfies Cauchy–Schwarz. Moving both frames by y⁻¹ preserves their cross Gram entries.
- 265–293. Fixers on either side leave the cross Gram unchanged. For u in U the old Gram is frameMatrix(u)ᴴ times the translated Gram. Each entry is bounded by the two moved lengths.
- 294–324. For triangular changes prove Gram–Schmidt invariance inductively. At each step the difference of residuals belongs both to the earlier span and to its orthogonal complement.
- 325–360. Use unnormalized orthogonal vectors and projection coefficients in an upper unitriangular matrix. Lift that matrix to U and compare expansions inductively to realize the orthogonal frame.
- 361–393. Split S into U and a frame fixer. Only earlier terms survive in the difference, so the orthogonal frame is invariant. Pair with the original vector to get contraction.
- 394–428. The inverse triangular change has diagonal one. Read this coordinate after applying y to obtain the lower bound. A small U representative gives lengths in [1/M,M]. Nonzero orthogonal vectors are independent.
- 429–456. Expand both ways in this same independent family. Interchange the sums and identify coefficients to get C(sy) frameMatrix(s)=C(y) for the Gram–Schmidt matrix C.
- 457–489. Recursion with nonzero divisors proves continuity of the vectors, hence continuity and entry measurability of C. For the converse length bound first realize the orthogonal frame by U.
- 490–520. Divide the first ϱ vectors by their squared norms. Euclidean duality and isotropy show that applying J gives columns satisfying the two matrix identities for a hyperbolic dual.
- 521–541. A frame fixing unipotent adjustment realizes these dual columns. Their norms are at most the reciprocals of the original lengths. The frame box estimate gives length at most 8(ϱ+1)M.
- 542–574. Alternatively assume bounded V through index 2ϱ with triangular pairings. Pair the orthogonal vector at a against V(2ϱ−a). Earlier terms vanish by hypothesis and later by triangularity. The surviving −1 gives the reciprocal bound.
- 575–606. Over a commutative star ring the lattice middle block has v isotropic and paired to z by −1. The old distinguished vector has new coordinates p̄ at v and −p⁻¹ at z.
- 607–636. Append z to form a lower block triangular matrix. Two scalar identities verify a product is identity, and adjoining the unchanged outer blocks preserves that product.
- 637–666. Use both product orders to construct the invertible basis replacing x at k₀ by x/p̄+z/(pp̄). The discriminant subtracts N² times the starred norm product of the order ϱ minor from that of the determinant.
- 667–702. Substitute N=pp̄ and cancel inverse units in the middle block congruence. The outer hyperbolic blocks stay fixed. Juxtapose the two frames and select their isotropic parts separately.
- 703–729. Row replacement reduces determinant additivity to a single row. Replacing by zero kills the determinant and replacing by the scaled coordinate row gives c times the diagonal adjugate.
- 730–751. Split the two special rows in succession. One triangular determinant vanishes. Swapping the remaining two rows accounts for the negative sign of the c² correction.
- 752–776. Self-adjoint N makes the form hermitian. The paired frame Gram has two equal diagonal blocks supported only at the last entry −N and mutually adjoint cross blocks.
- 777–803. Exchanging the two blocks contributes (−1)ⁿ by a triangular factorization. Identify the final adjugate entry with the leading minor to obtain the signed discriminant over the ring.
- 804–834. Restrict the map taking middle coordinates of t and γ⁻¹t to the kernel of the paired isotropic rows against the form. Its image defines a relation on two middle spaces.
- 835–870. The positive open cell constant and scaled ratio share volU(k)/volU(r). With b≥2 exceeding half the cut radius forces scaled length max(1,length/b^(6n)) at least b.
- 871–897. Define the real discriminant, squared pairing bound and coordinate orbital tensor with conjugation on the translated second factor. SchurLe tests all integrable scalar functions with an extended nonnegative right side.
- 898–927. The Bessel and curve derivative rules hold at every word, the Schur estimate only through 2n² letters. Normalize the Weyl shifted orbital tensor with dimension divisor, square roots and earlier pivot powers.
- 928–961. Local bounds require a sieve system with specified decay and weights. Its top form is a tensor inner product only under the floor group condition and matching final entries h(z,σz). Introduce the two function selectors.
- 962–989. One measurable S invariant majorant dominates both norms weighted by scaled length to 3r³f. Its finite upper bound times its quotient integral costs at most b^(400r²) times dimension.
- 990–1017. A cut pair requires full integrability, exact full squared mass and cut mass at most dimension. Changes lie beyond half radius, nonzero cut inside full radius. The squared error has the squared b^(−r³f) factor.
- 1018–1057. Package a nonempty finite index type, positive degree, type with scalar commutant and cut pair. Require Schur for the full function at all P≥b⁵, b≥8r and local forms for the cut. These fields require later construction.

## New/Spanning/Bessel/GramSection.lean | 1–692

- 1–36. The frame Gram map is inverted explicitly on Ω using the frame and the dual columns ending in x at k₀. Witt will identify the remaining freedom on both sides.
- 37–75. Require invertibility and |ξ|<1 for the final inverse corner ξ. Cell boundedness by P controls ‖Z‖, ‖Z⁻¹‖ and 1/ν where ν²=1−|ξ|².
- 76–107. Treat W as independent of Z. Use a halved product of inverse entries with final column adjustment in sectionCoeff. Extend the prescribed frame image by a second correction on the dual columns involving the reciprocal square root.
- 108–137. Adjoint conjugates ξ. Cramer gives g=|det Z|²ν² for invertible Z. Handle det Z=0 separately to prove Ω exactly the positive discriminant locus.
- 138–170. The determinant expression gives continuity and openness. At W=Zᴴ the root is positive real ν. With independent arguments in Ω the product of corners has modulus below one, avoiding the branch cut.
- 171–201. Both inverse matrices are defined at units and the root is nonzero, giving entrywise holomorphy on Ω×Ω. Restrict scalars and compose with the real differentiable adjoint graph.
- 202–229. Estimate the final diagonal modification by 1+|s|. Inverse bounds P on both arguments then give coefficient norm at most 2+8P².
- 230–259. The root has modulus at most two and its inverse at most 2/ν(Z) by reverse triangle inequality. Only W membership and its inverse bound accompany full control of Z.
- 260–290. Bound the frame and dual corrections by matrix products with inclusion norms at most one. Expanding at P=8+t gives the P¹² bound, inherited on taking W=Zᴴ.
- 291–318. On the product ball the adjoint of the second coordinate returns to the original ball. Apply the bounded holomorphic difference estimate and restrict to the graph for real derivative bound 2P¹²/r.
- 319–352. Bundle value and derivative on a uniformly controlled ball. Given just T≥4 at the center, factor a perturbation of radius T⁻⁶ through a unit within one of identity.
- 353–389. Absorb the term involving ‖Y⁻¹‖/2 to get ‖Y⁻¹‖≤2T and inverse error ≤2T⁻⁴. Compare squared corners and exploit ν(Z)²≥T⁻² for a relative loss at most 8/T².
- 390–418. This loss leaves ν(Y)²≥(2T)⁻². Together with triangle and inverse estimates this gives cell control by 2T throughout the ball. Discriminant comparison strengthens T to at least 8 and n.
- 419–446. Bound the determinant of the factor taking Y to Z via (1+x)ⁿ≤exp(nx)≤9/8. The remaining ν² fraction is at least 7/8, sufficient to keep half the discriminant.
- 447–480. Cell control at one point with T≥4 now gives value and derivative bounds T¹⁸ and T²⁵ by the radius and doubled constant. Multiplying the raw matrix by frame columns extracts sectionFrame.
- 481–519. Inclusion matrices select submatrices. The two diagonal Gram blocks against F and F′ select complementary rows, so FᴴJMF=Z even outside Ω for the raw matrix M.
- 520–548. Acting on orthonormal columns and fixing their complement respects congruence. On C=(F|F′) construct two block arrays x,y using inverse Z and reciprocal ν.
- 549–577. Verify CᴴC=1 and express M by yx⁻¹ on these columns. Expanding using ν²=1−|ξ|² gives equal J Grams of y and x. Cancel invertible x to prove isometry.
- 578–608. Define the group valued section by identity outside Ω. Continuity on Ω and piecewise measurability suffice globally through the pullback σ-algebra. The explicit formula applies inside.
- 609–640. Openness gives eventual agreement with the explicit matrix, useful for derivatives. Rewrite realFrameGram by column selection to recover Z on Ω. Assemble the paired frame as adjacent blocks.
- 641–671. Hermitian symmetry and isometry determine the full paired Gram from Z. Positive discriminant makes the signed Gram determinant nonzero and supplies the left inverses needed by Witt.
- 672–692. Witt transports both halves from γ to the section s. Thus g and s⁻¹gγ fix F. Resolving them into unipotent and middle factors gives γ=(u k)s(u′ l)⁻¹ without claiming uniqueness.

## New/Spanning/Bessel/MeanValue.lean | 1–621

- 1–33. Distinguish the frame fixer U⁰H from the period group UH. The argument computes a candidate lower measure by coordinates and uses a comparison with the fibre, without dividing two fibre laws.
- 34–69. The free columns are isotropic and positive basis vectors. Expand fixerHaar as a convolution to integrate at u h with compact probability on the outside.
- 70–104. Swap the order for Lebesgue unipotent parameters. Inversion preserves fixer integrals by inverting both factors and conjugating U⁰. Hermitian coordinates respect injective principal restrictions.
- 105–141. Split off the last column by a finite equivalence. Form the continuous dual tuple from standard dual columns corrected by half the upper block and a final vector with −z, full cross entries and one square root.
- 142–171. Read off isotropic, dual and z coefficients. The positive subspace contributes only at the distinguished basis vector in the last column.
- 172–205. Expand pairings. Hermitian symmetry recombines the halves and a nonnegative radicand recovers the corner. Sphere mass is half sphereDensity at positive squared radius and zero elsewhere.
- 206–236. Mass continuity is used only at positive arguments. For fixed unipotent parameters, H rotates the positive part x of the last column and U⁰ translates the isotropic part by a linear function of that rotation.
- 237–266. Split and translate the free variables before polar integration. Shift the squared radius by one for the −z term and reorder the compact average. The next change of variables includes the earlier columns.
- 267–302. Split dual tuples into the first ϱ columns and the remaining vector. Since H fixes the canonical first columns, the last vector formula now moves the full tuple by u h.
- 303–332. Unipotent coordinates for the first columns supply 2⁻ϱ. Reorder and recombine fixer Haar. A volume preserving hermitian corner parametrization assembles the real Gram coordinates.
- 333–359. For invertible Z factor a tuple as a dual tuple times Z. The auxiliary Gram is Z⁻ᴴ T Z⁻¹. The distinguished index ensures k≥1 in the determinant exponent subtraction.
- 360–387. Right multiplication on the free matrix costs |det Z|^(2(ϱ+k)), hermitian congruence removes exponent 2(ϱ+1). At the standard Gram the transformed matrix is minus the last inverse row outer product, giving squared radius ν².
- 388–413. The inverse row product is halved before the final column. The diagonal multiplier doubles that column, while the last row of sectionCoeff keeps only −1.
- 414–445. Compare four row types to identify the transformed canonical tuple times Z with the section image of F on Ω. The positive component uses the real square root identity.
- 446–473. Push forward the weighted product law by (Z,s) ↦ sγ_Z and register s-finiteness. Invertible Z and nonnegative squared radius recover the prescribed Gram coordinates after arbitrary left isometry.
- 474–506. On Ω combine the determinant power with sphere mass to obtain sphereDensity(k,1)g^(k−1)/2^(ϱ+1). Orthogonal coordinate splitting preserves volume, then restricting Z gives an upper bound by the full tuple integral.
- 507–537. LeGramFibre tests lower semicontinuous functions controlled on open sets near the reference Gram. Set up a varying tuple and density over restricted matrix volume times fixer Haar.
- 538–565. Nonzero density forces positive squared radius and hence the right fibre almost everywhere. Continuity at the reference follows from ν²>0. Tonelli and the fixed Z substitutions give the integrated comparison.
- 566–594. Identify the reference density and image almost everywhere. Absolute continuity transfers the point identity to the weighted law. The coordinates criterion yields the fibre inequality needed for a second fixer integration.
- 595–621. Multiply the desired estimate by the positive finite volU(r)/volU(k)/2^(ϱ+1). The resulting integral is convolution with fixer Haar. The fibre comparison bounds it by this ratio times Haar mass for measurable nonnegative tests.

## New/Spanning/Bessel/SobolevBound.lean | 1–655

- 1–36. The proof passes from quotient Schur estimates to evaluation at a single Gram matrix by averaging over real matrix coordinates. It retains integration over a bounded part of the fixer.
- 37–66. Upper triangular entries parametrize U⁰ backslash U. Bound the product of complex discs by (2R)^(2j²) using π≤4, at most j² entries and R≥1.
- 67–99. Assume orbit integral ≤K for φ on U⁰ and bounded frame entries whenever two support points are U related. If the orbit intersects support choose a base point. The lift outside the box forces φ to vanish.
- 100–128. Translate Haar to that point and split off U⁰. This costs K times box volume. Pull the S invariant weight out of the U integral to reach the quotient. Real frame coordinates carry a binary component.
- 129–156. The fixer measure scales H times U⁰ by c_G c^(k−1). Its measurable ball only tests the unipotent norm. Group matrix entries have a separate index set.
- 157–180. The real and imaginary standard basis preserves the sum of entry squares, hence volume by Gaussian comparison. Translation preserves volume. Entry bounds imply ‖e x‖≤2n²‖x‖.
- 181–214. Differentiate γ_{p(t)}k locally by the explicit section. With speed bounded by P²/4 and ‖k‖≤P²⁰ the inverse and derivative cost P³⁸ and P⁴⁷, giving logarithmic derivative ≤P⁸⁵.
- 215–246. For two P controlled Grams related by U, their quotient recovers the frame adjoint and bounds each entry by P². The target average assumes positive discriminant lower bound c on measurable Q.
- 247–276. Take a measurable cutoff of U⁰ orbit mass one and restrict to the Gram preimage of Q. Its orbit mass only decreases. Unfold using the P² overlap bound and compare to double fixer integration.
- 277–309. Fixers preserve the Gram on both sides. Left averaging removes the cutoff by S invariance, right inversion restores the required shift. Compare densities then use MeanValue. HasDerivWords requires curve control in a neighborhood.
- 310–337. Along constant speed matrix lines choose logarithmic derivatives where the curve lies in the ball. Continuity supplies this eventually and yields the derivative bound with multiplier ΛP⁸⁵.
- 338–366. For 0≤NΛ≤P⁴⁴, one coordinate costs at most P²⁷⁵ including unfolding. Choose coordinates based at Z for P≥8r, targeting a one-sided cube of side P⁻⁸.
- 367–394. The bound 16n²≤P² controls coordinate speeds and puts the entire cube strictly inside radius P⁻⁶. The trace estimate assumes uniform cell and discriminant bounds throughout that ball.
- 395–420. Require measurable word functions with invariant norms and quotient squared mass ≤K only through length 2n². Translate the section family over the cube by the inverse fixer.
- 421–446. Each coordinate update differentiates along a line. Compact multiplication preserves the shift norm. Enlarge the cube and fixer region for integrated estimates and apply the preceding quotient comparison to each squared norm.
- 447–478. Evaluate at the cube origin by Sobolev trace. Combining all 2n² costs gives P^(550n²)K. For convolutions one derivative letter records four matrix indices, two for the differentiated function and two for the weight.
- 479–512. Recursively multiply the weight by inverse and direct matrix entries divided by R². Measurability follows by induction and support within R makes each added factor contractive where the original weight is nonzero.
- 513–544. Assume bounded measurable derivative functions with a curve rule and integrable weights satisfying the recursion. Project each letter to its first pair in the convolution. The other indices select the reversed entry of R²X.
- 545–578. The translated logarithmic derivative is y⁻¹Xy. Expand entries to recover the next weights, then dominate locally by a finite sum of integrable absolute weights times uniform bounds. Differentiate inside and integrate termwise.
- 579–605. For measurable integrable φ supported at norm ≤P²⁰ and Schur control at P, seek the squared mass on the fixer ball with the same radius. The cell and density hypotheses still cover the whole smaller matrix ball.
- 606–631. Extract the word family. The new weights are integrable by domination, the convolutions satisfy HasDerivWords with Λ=P⁴⁰ and Bessel transformation preserves their norms on the left.
- 632–655. With r⁴ letters the product is at most P⁴⁴. Schur on short projected words costs at most P^(4n²)D times the squared test mass. Combine with trace and relax the exponent to 2000n².

## New/Spanning/Bessel/OpenCellBound.lean | 1–725

- 1–34. The goal is an averaged contraction at γ for full functions with an explicit mass bound. A witness putting two moved frames in boxes supplies estimates on Z.
- 35–65. Distinguish ambient rank r from frame size n. Summing entry estimates bounds operator norm by M⁴ for size at most M and entries bounded by M². The corner defect is at most one.
- 66–89. Use M≥n≥1 and g≥1/M to enter Ω and infer 1/(|det Z|ν)≤M. Minor determinants of order l cost at most M^(4l).
- 90–115. Cramer bounds the inverse by M^(3+4ϱ). The determinant upper bound gives 1/ν≤M^(4n+1). Both fit M^(8n), leaving room to perturb.
- 116–146. For M≥8n and P≥M^(9n), control Z by P/2 and enlarge the perturbation ball to use GramSection. Nearby matrices retain half g and bounds P. Record Euclidean squared norms as coordinate sums.
- 147–176. In sectionCoeff Zᴴ Z the upper block has a negative half product of inverse entries and the last row vanishes in earlier columns. These determine dual columns after translation.
- 177–209. Write V=z⁻¹, N=Vγ_Z⁻¹ and L=Nw⁻¹. Expand V=Nγ_Z using the section formula. The unitriangular frame action cancels against the change from Zᴴ to the translated Gram adjoint.
- 210–237. At e* the frame term drops out and the dual projection selects its column. This expresses the inverse column as two sums of moved frame vectors with controlled coefficients.
- 238–259. Small Bessel length permits w in U with ‖wγ_Zz‖≤M. The translated Gram has unchanged discriminant and entries bounded by M² using both frames, hence inverse norm at most R.
- 260–278. For R≥M^(9n) also bounding ‖Z⁻¹‖, sum the n linear and ϱ quadratic coefficient contributions to get R⁴ for every dual column. The box estimate gives ‖z‖≤R⁵.
- 279–315. For integrable ψ and independent left S shifts use Bessel invariance of vector integral norms in coordinates. Conjugate each row to remove the second shift, then sum by columns to remove the first.
- 316–346. Bound positive g by ρ^(8n) under the matrix entry and dimension bounds. Thus M=ρ^(9n)/g dominates ρ and has reciprocal at most g.
- 347–375. On a norm R set two supported translates force frame entries ≤R². A U⁰ fibre mass bound K and full quotient normalization give restricted squared mass ≤K(2R²)^(2n²) times dimension.
- 376–404. For bounded measurable tests truncate to compact A and multiply by conjugate W coordinates. Boundedness ensures integrability. The two shift identity expresses the squared kernel integral by these column tests.
- 405–432. Apply the assumed bound separately on each column. Summing squares yields density 1_A‖W‖² against volume and conditioning contributes the inverse parameter mass. Specialize to the section with P≥B⁵.
- 433–469. Restrict the fixer average to v in Ω contained in A, here a unipotent set. Its norm bound and the support of each test allow the Sobolev estimate. Invoke the column contraction.
- 470–494. Substitute M₀=M^(9n), P=(M₀⁵)ⁿ to cap the total exponent by 10⁵n⁴. A separate extended real lemma cancels an auxiliary volume only when finite and nonzero.
- 495–515. The inverse fixer shift preserves the frame box. Remove s by length invariance and h by norm invariance. The earlier dual column estimate then bounds ‖v⁻¹z‖ by R⁵.
- 516–539. Apply the two fixer decomposition to choose a constant left s and measurable t(h,v) in the fixer, arranged so γt=sγ_Z(vh)⁻¹.
- 540–570. IsOpenCellBound requires a probability on shifts and a finite controlling measure with real mass ≤pairingBoundSq. Compact A must work for almost every shift simultaneously for every point satisfying the two size conditions.
- 571–596. IsKernelBound replaces γt by an arbitrary family g and the radius and mass by M,C. It keeps the contraction and almost sure containment but omits the shift measurability and fixer fields.
- 597–627. For the section specialize g to sγ_Z(vh)⁻¹, requiring t merely S valued here. The system scale below M ensures M≥8n and the discriminant hypothesis gives a positive half value.
- 628–652. Choose the tube at M₀⁵ and bound its norm by P²⁰. Unfold its full squared mass retaining Haar volume of Ω. Conditioning mass equals that volume times c_G(g/2)^(k−1), finite and positive.
- 653–682. The tube contains Ω and the scale meets Schur. Normalize the weighted measure, prove finiteness and cancel the Ω volume in its real mass. Almost surely v lies in Ω, so the bound on v⁻¹z puts z in the tube.
- 683–706. Return to positive discriminant for γ and ρ≥B. The two boxed frames imply entries ≤ρ². The conclusion needs only a single witness for these bounds.
- 707–725. Use M=ρ^(9n)/g and the measurable right shift. The section estimate gives precisely pairingBoundSq. Weaken its containment requirement back to points at radius ρ.

## New/Spanning/Bessel/OpenCellPairing.lean | 1–274

- 1–38. The scalar weight can couple places. Multiply local contractions for the full functions and retain an additive integral of the full minus cut discrepancy.
- 39–71. piKernel takes the first vector at γz and conjugates the second at z. Its continuity is coordinatewise. One zero local first vector kills every product, so nonzero cut kernel forces all γz components inside the cuts.
- 72–100. After a common translation either kernel times a measurable unit bounded scalar is integrable on compact sets. For the full estimate assume positive local discriminants, box witnesses, radii ≥b and left fixer invariance.
- 101–128. Choose local compact domains, finite controls, shift probabilities and maps. Define the summed squared norm with one pair of indices per place. Product contraction applies directly to φ without a product assumption.
- 129–155. Select a parameter no worse than its mean satisfying every local containment condition. Reindex to a pair of index families and remove the shift from φ by invariance. Bound the squared integral by the product of finite masses.
- 156–183. Strengthen the radius to cover b^(6n+2) and assume the weighted cut support lies in frame boxes. Since b≥1 locally the previous full estimate supplies A and t.
- 184–208. Fixer invariance of moved vectors and cut support at γtz force the translated integrand to vanish outside A. Translate back for compact support. Subtract the two integrals on A and bound the error over all space.
- 209–239. pairKernel puts the first vector at y and the second at γ⁻¹y. Swapping indices and conjugating is a real linear isometry, the needed adjoint operation.
- 240–274. Apply the preceding result to γ⁻¹, witness γ⁻¹y′ and conjugated φ. Inversion preserves the discriminant by adjoint minors. Commute the isometry with integration and subtraction, retaining the extended error term used in RemainingTerms/Size.

## New/Spanning/Bessel/Orthonormality.lean | 1–217

- 1–36. The quotient matrix integral for an irreducible type is determined by trace. Distinguish exact orthonormality for the full function from a scalar upper bound for its cut.
- 37–66. Products of coordinates with conjugates lose the unipotent phase. Conjugation by embedded H preserves unipotent Haar and intertwines the orbit actions, giving equal quotient integrals.
- 67–99. Assume a nonempty index set, quotient integrability and scalar commutant. Boundedness makes every product integrable. Expand the H transformed coordinates to compare the matrix integral with its unitary conjugate.
- 100–128. Pass the finite sums under the integral for commutation. Trace integrates the squared norm, fixing the scalar by dimension. The exact full mass of a system now yields the identity matrix used in AmplitudeSums.
- 129–153. The scaled weight is at least one. For majorant bound a=0 the majorant vanishes, otherwise its integral is finite by the product estimate. This gives cut integrability.
- 154–175. Use the scalar commutant assumption separately for a cut pair. Positivity and the cut squared mass bound put its diagonal scalar in [0,1].
- 176–198. Test the cut against any vector. Integrability and essential boundedness of its coordinates justify all pair products in the subsequent expansion.
- 199–217. Expand the squared inner product as a double sum weighted by conjugate and direct vector entries. Only diagonal terms remain after integration. Convert c‖v‖² back to the extended inequality used in RealShells.

## New/Spanning/Bessel/LargeFunction.lean | 1–771

- 1–37. This construction connects discrete series coefficients to an abstract Bessel system. The graph tracks the compact image as well as the group element. Large gaps refer to opposite signs in the half parameter.
- 38–74. UnitarySignFrame additionally preserves the auxiliary norm. IsDiscreteSeriesBessel fixes the degree to the Weyl polynomial and requires a two-sided invertible intertwiner with the transposed Schur action evaluated on transposes.
- 75–104. The full function must reproduce coordinatewise under the sign group kernel and be one common real multiple of an absolutely convergent average at fixed x,v. Next seek a stationary point geometrically.
- 105–133. In graph coordinates h u, integrate u against quotient representatives to unfold to G₁. Haar invariance removes the left shift and h, whose total mass is one. Extract the strict triangular matrix on the frame.
- 134–155. The first rows of frameMatrix(u)−1 supply the flag change with the prescribed superdiagonal sum. On the positive columns only an isotropic correction accompanies the compact action.
- 156–187. Conversely the strict flag rule places an isometry in S and yields a graph lift. Conjugate the first component by x and transport to signs. Closedness and compactness of H give properness.
- 188–218. In subOnePair the first difference is conjugated by xp and the second is h−1. Unitarity of p carries an entry bound M into vector length ≤√r M.
- 219–253. For a position with final self pairing −1 and a bounded triangular dual continuation, compare the joined positive and frame Grams. Orthogonality eliminates both mixed blocks.
- 254–286. Transport a left inverse through p and use the standard columns' adjoint on the other side. Witt produces x. The sequence p w has the required frame and triangular pairings, giving length ≤8n√r M.
- 287–314. Recover the initial columns by applying (xp)⁻¹ to the isotropic columns. Conjugating the strict triangular equation preserves its coefficients and hence its simple root sum.
- 315–344. Conjugate the positive column equation to obtain InducesOn modulo the initial columns. To cover the position group, transport a given member back to G₁ and undo x conjugation.
- 345–372. The transported difference acts strictly triangularly on the frame, yielding a graph preimage. If 3B+a≤b² and 8nr≤b, the resulting length with M=(3B+a)^(2n) is ≤b^(5n).
- 373–404. Require steep l, compact lowest weight a on one coordinate and zero elsewhere, bounded entries and both gaps. The excess dominates 10³⁰((r+k)² log β)³ with β≥10¹² and β≥r+k+L. The conclusion compares ball volume with a period.
- 405–427. Convert the single exceptional coordinate to Fin 1, invoke stationary position existence and extend by powers of the weight matrix. Its pairing and entry estimates supply the Witt and length hypotheses.
- 428–448. Apply the imported period bound using properness, surjectivity, flag lowering and induced action. The unit difference ball lies inside the two norm bounds β+1 since the second component is unitary.
- 449–480. Upgrade graph unfolding to a measure preserving product map by testing measurable nonnegative functions. Define the ball volume via the conjugated first component minus identity in sign coordinates.
- 481–510. Properness makes the ball finite and continuity gives positive measure around identity. A covering estimate for the same homomorphism controls the 9r² decay integral uniformly in y by 16^(9r²) times this volume.
- 511–538. The gap permits exponent j+9r² for j≤excess. Continuous rep gives joint continuity of the integrand. With unit v the wave and representation leave only the coefficient norm.
- 539–566. Use j=0 and the covering bound for a finite uniform integral of the norm. Joint continuity now supplies absolute convergence. The next claim is equivariance for the whole graph.
- 567–603. Right translate by s⁻¹. Additivity of the simple root sum produces the positive wave and the representation acts outside the integral. Specializing the chart to either factor yields Bessel transformation, with boundedness from the covering estimate.
- 604–630. The idempotent kernel product identity at identity reproduces the coefficient after cancellation of nonzero formal degree. Consequently integration in the convolution variable reproduces each fixed graph integrand.
- 631–659. Covering gives a uniform graph bound times an integrable inverted kernel, justifying the double integral exchange. This proves reproduction. Unit v also gives an average norm estimate by integrated absolute coefficient.
- 660–688. Divide the integrable kernel by positive degree and unfold the absolute coefficient estimate to deduce quotient integrability. The target norm relation pairs the average at x against v.
- 689–720. Multiply the conjugated shifted kernel by the bounded pairing to form integrable Φ. Moving the unitary action to the opposite slot gives graph integral deg‖W(y)‖². The product pushforward unfolds this to Haar.
- 721–748. Translate by x and use kernel inversion and reproduction to obtain ⟪v,W(x)⟫. To convert a period bound, require the compact coefficient identity at every k. Evaluating at identity forces unit v.
- 749–771. The inverse compact action conjugates the coefficient and the negative wave matches the period. Substitute the nonnegative degree times squared norm and use ball finiteness to recover the extended volume inequality.

## New/Spanning/Bessel/CutTailBound.lean | 1–465

- 1–40. Starting with an average reproduced by degree times coefficient, the aim is a normalized continuous full function and a continuous cut. Length decay will control their quotient squared difference.
- 41–69. Unitary change of frame preserves operator norm. Apply the sign group tail estimate with exponent M>8r², entry bound L, b≥2000 and r+L+1≤b⁴.
- 70–102. Transport volume and replace the nonnegative integral by its extended version for the b^(50r²+1)2^M bound. At M=9r² absorb the covering factor 16^M for a total cost b^(99r²).
- 103–135. On the norm ball of radius T≥1 the decay weight times (T/2)^M dominates degree. Integrate and enlarge to all space to bound degree times volume by T^(9r²)b^(99r²).
- 136–165. Use length invariance and comparison from x with length ≤b^(5n). For b≥2 the ratio length(y)/b^(6n) is ≤‖x⁻¹sy‖/2, allowing extra coefficient decay to offset its powers.
- 166–201. Choose extra exponent zero below the scaled threshold and i≤A above it. This leaves the 9r² integrand. Bounded continuous S invariant real multipliers preserve the Bessel transformation and boundedness.
- 202–232. Normalize finite nonzero squared mass q by √(k/q.toReal). Clamp the linear ramp 2−2t/R to [0,1]. For positive radius it equals one through half radius and vanishes from R onward. Compose with length.
- 233–258. Continuity gives a continuous cut. Since the multiplier and its difference from one have absolute value at most one, both cut and error are bounded pointwise by the full norm.
- 259–288. Positive b ensures nonzero cut lies inside the radius and any change lies beyond half radius. Invariance of length preserves Bessel type. For the squared error add b≥2, r≥100 and f nonzero.
- 289–321. Where the cut changes, scaled length is at least b. Bound one weighted difference by w and the other by a. Integrate and absorb 400r² using 100r²≤r³f to leave the squared factor b^(−2r³f).
- 322–351. Lift each S multiplier to the graph and right translate to prove invariance of the integrated weight. The majorant construction assumes the ball volume estimate, normalized scalar and enough excess for exponent 3r³f.
- 352–380. Take Φ as the graph integral of decay at exponent 9r². The majorant is |c|Φ with finite bound |c|16^(9r²) times ball volume. Unfold its quotient integral to a full group tail.
- 381–410. Substitute the assumed ball bound, combine the normalization with degree weighted decay and use m+99r²≤400r². Pointwise cut contraction shares the majorant. Building the cut pair additionally requires continuous type, large rank and positive f.
- 411–437. Reproduction by an integrable kernel yields continuity of the bounded average. Quotient integrability and boundedness make its squared mass finite, and the positive ball rules out zero via the assumed inequality.
- 438–465. Normalize by a real constant and commute scaling with convolution. Supply both Bessel functions, exact full mass, cut mass inequality, support and change thresholds, integrated error and the common majorant.

## New/Spanning/Bessel/SchurBound.lean | 1–323

- 1–35. For an integrable quotient Bessel function reproduced by the coefficient idempotent, construct right derivatives through smooth compactly supported bumps. Schur costs are needed only through order 2n².
- 36–65. The large gap coefficient bound and continuity give a bounded measurable idempotent. Conjugating matrix units by the unitary sign frame preserves norm one.
- 66–99. Induct on a word acting on a reproducing bump. The generator starts at filtration zero. The twisted matrix unit advances the filtration with the Casimir and lowest weight estimate. Dominate every factor by the final length bound.
- 100–133. Kernel translation at identity and cancellation of its nonzero value give self convolution. Transport a bump by the frame and use preservation of Haar to identify convolution with degree times smear.
- 134–159. At identity the right regular matrix coefficient gives module norm squared equal to degree times function squared mass. This normalization explains the degree divisor in the derivative kernel estimates.
- 160–190. Seek one kernel family working for all bounded measurable fixed functions. Pick a bump reproducing the generator and pull back its twisted word derivatives smeared against the coefficient, multiplied by degree.
- 191–218. The kernels are convolutions of the idempotent with integrable bumps, hence integrable and fixed on the left. Convert filtration bounds to squared integral estimates. For fixed F reassociate to remove the idempotent and obtain continuous smear.
- 219–244. Differentiate along the conjugated curve and expand the twisted generator in matrix units, prepending a letter. The separate translated coefficient identity assumes quotient integrability of F and reproduction.
- 245–278. A quotient translation identity reduces its coefficient to c_λ times squared quotient mass. Haar transport gives coefficient squared mass 1/deg. Right convolution with any integrable kernel retains both Bessel transformations.
- 279–303. Under the entry bound L require B≥(r+1)⁴(L+r+1+2n²). Use convolution with the derivative kernels to define all words, starting at F.
- 304–323. Short lengths bound the kernel squared mass divided by degree by B^(2|w|). Invert the scalar test to match convolution convention and apply imported double convolution orthogonality with both reproduction equations.

## New/Spanning/Bessel/FillingData.lean | 1–552

- 1–32. Admissible data will supply a local system of prescribed type at each infinite place and finite level data. Keep π of norm N separate from the element selecting places at p₀,p₁.
- 33–63. The local band estimates come from imported work. The construction uses stationary positions and identifies the size of X₀ with k.
- 64–97. Match the sign count and identify graded and split forms entrywise to obtain the unitary frame. Seek a compact representation intertwining the transpose Schur action and having scalar commutant.
- 98–123. Factor the positive Weyl Gram as B*B with B invertible. Conjugation by B takes the Schur matrices preserving this Gram to unitary matrices and preserves multiplication.
- 124–150. The intertwiner is B*. Pull commuting matrices back through conjugation to invoke Schur's lemma. The transformed highest vector realizes the compact coefficient by matching ordered principal minors.
- 151–175. Entry size ≤3a bounds each halved difference by b². With at most r² factors and factorial denominator ≥1 the dimension polynomial is ≤b^(2r²).
- 176–206. Write the volume ratio as inverse sphere densities from k through r−1. Bound factorials by r^r and then b^r. The extra π power puts the scaled ratio below b^(2r²).
- 207–236. Combine the two estimates for b^(4r²) and obtain the large group parameter bound from the grid. The compact parameter is indexed by the column counts.
- 237–262. Select the greatest compact parameter by decreasing position. Only height one contributes to the diagram weight, so all other lowest weights vanish and entries are bounded by 3a.
- 263–287. The rank margin supplies RealPlaceSizes at radius b^(6n+2) and exponent k−(3n+6). Since k≤r the period and decay losses fit 400r². Three lift weights plus the exceptional column count fit b².
- 288–320. The logarithmic comparisons permit β=b³ and excess r⁷. For a reproduced Bessel function identify the inverted framed kernel with dsKernel on the sign group.
- 321–347. Change variables by the frame and commute coordinate evaluation with integration. This gives the coordinate reproduction needed alongside the abstract system at each place v.
- 348–379. Use the gap and imported degree theorem for paramW. The compact Schur coefficient forces a unit vector. Swap the exceptional coordinate into position, apply steep stationarity and convert the period estimate to a volume versus squared mass bound.
- 380–409. Obtain the normalized reproduced full function and cut pair. Full mass fixes the Schur constant for P≥b⁵. Feed the quotient coefficient mass, volume estimates, size constraints and irreducibility into the imported local bounds theorem for the cut.
- 410–439. Assemble the system and type including the explicit intertwiner, convergent average and kernel identities. For the finite level start with unramified divisibility as reduction to zero at all places above the prime.
- 440–471. Each place or its conjugate is chosen, so test both valuations per chosen place. A rational lower bound on log 2 gives the exponential size instance. Set the source level to levelX 0 and choose the local systems.
- 472–499. Split squarefree valuations verify the π conditions. The two distinct primes are coprime after casting, so product divisibility reduces to both tests over chosen places and conjugates. Supply the different via deltaE.
- 500–524. Discharge filling size fields by logarithmic comparisons, rewriting the field rank through the infinite places and the shape rank through X₀. These rely on the admissible data hypotheses.
- 525–552. Choice retains the specified discrete series type. Under inclHFin the principal level reduces to the congruence and chosen reductions. Congruence includes integrality, yielding equality with levelX 0 as used in FillingAdmissible.
