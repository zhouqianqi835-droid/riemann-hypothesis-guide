## New/Spanning/Bessel/Average.lean | 1–161

- 1–38. Embed the compact middle group into S. The normalizer property gives conjugation invariance of U in both directions.
- 39–71. Record pairs (g,h) with h⁻¹g in U. Normalization also admits gh⁻¹. This closed second countable subgroup has coordinates (u,h) ↦ (hu,h).
- 72–101. Push du dh through the chart. Right translation conjugates u by h′⁻¹ before multiplying by u′, preserving the product measure.
- 102–137. Left translation instead acts by h-dependent left shifts on U. Swap factors to apply skew product invariance. The first component lies in S.
- 138–161. Integrate the framed coefficient at x⁻¹gy times the wave of the negative simple root sum and the action at h⁻¹ on v. Convergence remains separate.

## New/Spanning/Bessel/Basic.lean | 1–1057

- 1–36. The inverse images of the frame and their unnormalized orthogonalization relate subgroup length to linear algebra. The file also specifies discriminant and cut estimates.
- 37–73. Fix L² operator norms. Length is the infimum over S of ‖sy‖+1. The frame box only bounds the moved frame vectors.
- 74–110. The fixer preserves these vectors. For u in U the old frame is the frame at uy times its frame matrix. Unitary inversion gives the column bound.
- 111–142. Estimate coordinates after sy by its norm. Approximate the infimum within one and remove the compact factor to realize ‖uy‖≤T. Reindex for S invariance.
- 143–181. Submultiplicativity and the lower bound one control length by relative operator norm. Squeeze between the two relative estimates to obtain continuity.
- 182–218. Expand a matrix into rank one column operators. With A=y⁻¹ the identity AJAᴴ=J reduces control of AAᴴ to A(1−J).
- 219–250. Only z and the hyperbolic differences contribute. Sum column norms and cancel ‖A‖≥1 to get ‖y‖+1≤8nM. The form has norm one.
- 251–285. Write frame Gram entries as pairings at y and γ⁻¹y. The fixer acts trivially on each side. For u in U the left correction is the frame adjoint.
- 286–324. Bound entries by the product of frame lengths. Under earlier vector additions the two Gram–Schmidt residuals differ by a vector in the preceding span and its orthogonal complement.
- 325–360. Form the unitriangular coefficient matrix with squared norm denominators. Lift to U and compare expansions inductively to realize the orthogonal frame.
- 361–393. The H factor fixes the frame and U adds earlier terms, proving S invariance. Pair each residual with the original vector for the upper bound.
- 394–428. A unit diagonal coefficient survives applying y. This excludes zero residuals. At a bounded representative obtain reciprocal lower and direct upper bounds, then independence.
- 429–456. Compare expansions in the same independent family to get C(sy) frameMatrix(s)=C(y), stripping off the compact factor.
- 457–494. Nonvanishing denominators give recursive continuity and measurable entries. Start the converse length bound by realizing the orthogonal vectors at uy.
- 495–523. Scale the isotropic part by reciprocal squared norms and apply J. Verify dual pairings and isotropy before lifting these columns by a unipotent.
- 524–554. The inverse correction fixes the frame and makes the dual lengths at most M, yielding 8nM. State the alternative criterion using only triangular pairings.
- 555–589. Pair each residual with V(2ϱ−a). Earlier terms pair to zero and later coefficients vanish, leaving −1. Cauchy–Schwarz yields the required lower bound.
- 590–628. The new middle Gram has a null distinguished vector paired to z by −1. Append the z column to the inclusion and establish the triangular inverse rule.
- 629–666. Extend the middle change by identities, checking both inverse products for unit p. Define the discriminant using the full determinant and penultimate leading minor.
- 667–702. For N=p p̄ the unit identity settles the distinguished Gram entries. Concatenate the frame and its image, then omit both final columns for the isotropic pair.
- 703–740. Use row updates to prove determinant additivity in one row. Split the two affected rows for block matrices with singleton cross terms.
- 741–776. Swapping those rows gives the negative product of diagonal cofactors times c². For self-adjoint N the paired Gram has equal singleton diagonal blocks and adjoint cross blocks.
- 777–803. Factor out the block exchange with determinant (−1)ⁿ. The final diagonal adjugate entry is the minor of order ϱ, giving the signed discriminant without division.
- 804–841. The link is the image of the common orthogonality kernel under the middle-coordinate map on t and γ⁻¹t. The open cell constant uses sphere density and a unitary volume ratio.
- 842–874. Distinguish the π-scaled volume ratio. Scaled length is floored at one and reaches b past half the cut radius when b≥2. Take the real discriminant at N=1.
- 875–904. Define the discriminant-dependent squared bound and tensor with conjugation at γ⁻¹y. Schur tests integrable scalar inputs, measuring the output over the unipotent quotient.
- 905–927. The derivative family obeys the right chain rule for every word, with Schur control through length 2n². Normalize the Weyl-shifted tensor by dimension and explicit powers.
- 928–961. Local bounds require a sieve system and a top inner product only for floor elements with both final entries equal to the prescribed pairing. Separate full and cut.
- 962–994. A common S-invariant majorant absorbs scaled length to power 3r³f and has finite bound a with a∫w≤b^(400r²) times dimension. Require full integrability and squared mass equal to dimension.
- 995–1025. The cut has no larger squared mass, vanishes outside the radius and agrees through half radius. Require squared error at most b^(−2r³f) times dimension and a finite nonempty index.
- 1026–1057. Bundle positive degree, scalar commutant, cut pair and 8r≤b. Schur bounds apply to the full function for every P≥b⁵ and local forms to the cut.

## New/Spanning/Bessel/GramSection.lean | 1–692

- 1–36. Seek an explicit section for invertible Gram matrices with inverse corner of modulus below one and classification modulo two frame fixers.
- 37–75. Separate Z and W as complex variables. IsBoundedInCell controls Z, its inverse and the reciprocal square root of one minus squared inverse corner modulus.
- 76–107. Use last-coordinate scalings and inverses for the correction Y. Construct the image frame and prescribe the complementary action via Y(W,Z).
- 108–147. Adjoint preserves the cell. Cramer’s rule gives discriminant |det Z|²ν² for invertible Z. Handle singular Z separately to identify the open positivity locus.
- 148–180. At W=Zᴴ the complex root is positive real. Independent cell arguments keep its square in the slit plane since the corner product has modulus below one.
- 181–209. Invertibility and the root branch give joint complex differentiability entrywise. Restrict along the real differentiable graph of adjoint.
- 210–248. Two inverse bounds give ‖Y‖≤2+8P². Triangle inequalities bound the root by two and its inverse by 2/ν(Z), asymmetrically.
- 249–281. Estimate the column families separately. Expand in P−8 to absorb contributions into P¹² assuming only cell membership and inverse control for W.
- 282–318. Use adjoint isometry on a product ball to apply a bounded holomorphic increment estimate. Restrict back for derivative norm ≤2P¹²/r.
- 319–345. Package both estimates under a uniform ball assumption. For pointwise T≥4 choose radius T⁻⁶ so the relative perturbation is at most half.
- 346–381. Invert via a small unit correction. The inverse difference identity bounds the inverse by 2T and its displacement by 2T⁻⁴.
- 382–418. The relative loss in ν² is at most 8T⁻² since ν²≥T⁻². This keeps the ball in the cell with bound 2T.
- 419–446. For T≥8 and T≥n an exponential bounds the determinant ratio by 9/8. Retaining 7/8 of ν² preserves half the discriminant.
- 447–480. At T≥4 insert radius T⁻⁶ and bound 2T for T¹⁸ and T²⁵. Multiplying the raw section by frame columns selects the intended frame.
- 481–519. The frame Gram selects and negates the last row while its pairing with the dual columns selects earlier rows. Together they recover Z even outside the cell.
- 520–555. Congruence on orthonormal columns extends by identity. Restrict J to the concatenated frame and complementary columns and introduce two block matrices x and y.
- 556–586. The section acts by yx⁻¹ on those columns. The ν² identity gives equal Grams and invertible x gives isometry on the cell. Set the group section to identity elsewhere.
- 587–615. Piecewise continuity gives measurability. Within the cell the matrix agrees locally with the differentiable expression.
- 616–650. Identify realFrameGram by column selection and recover Z on the cell. The Gram of the pair has adjoint cross blocks and equal diagonal blocks by isometry.
- 651–675. Nonzero discriminant gives left inverses. Witt matches both pairs using their common Gram and the complex skew unit.
- 676–692. Both g and γ_Z⁻¹gγ fix the frame. Decompose each to recover γ with the right factor inverted.

## New/Spanning/Bessel/MeanValue.lean | 1–621

- 1–34. Compare a directly constructed law with a Gram fibre through inequalities. The last dual vector contributes a sphere variable and the earlier vectors use U⁰.
- 35–69. The fixer has convolution measure on G₁. Expand nonnegative measurable integrals at u embedH(h) with h outermost.
- 70–104. Swap to unipotent parameters. Inversion preserves the integral by conjugation and inversion invariance. Hermitian coordinates commute with injective principal selection.
- 105–141. Split off the last column. Form a continuous dual tuple with half the first Gram block, −z and a distinguished positive direction.
- 142–171. Compute coefficients separately. Only the final column uses the positive direction and z, with z coefficient −1.
- 172–209. Hermitian symmetry and nonnegative shifted corner recover the Gram, combining the two halves. Sphere mass is half the density on the positive ray and zero elsewhere.
- 210–246. Continuity of sphere mass is needed at positive levels. For fixed unipotent parameters translate the free isotropic coordinates after the compact rotation.
- 247–282. Apply polar coordinates to x and shift the squared radius by one. Separate the first ϱ columns of a general dual tuple from the last integral.
- 283–315. H fixes the standard first columns, allowing a shared rotation. Unipotent coordinates on the first columns contribute 2^(−ϱ).
- 316–353. Recombine the fixer variables and Hermitian corner coordinates. For general invertible Z use the transformed target Z⁻ᴴTZ⁻¹ for the dual tuple.
- 354–387. The complex right multiplication and Hermitian congruence Jacobians leave |det Z| raised to 2(k−1). At the frame Gram the shifted corner equals ν².
- 388–425. Compare the inverse last row outer product with sectionCoeff. Its earlier rows halve the first columns while its final row is negative last basis.
- 426–458. Compare all four types of coordinates to identify the moved frame. Define the weighted section law on the group restricted to the cell.
- 459–491. The tuple has target Gram coordinates whenever the shifted corner is nonnegative. At positive ν² combine sphere mass and determinant into the discriminant density.
- 492–525. A measure preserving split followed by cell restriction yields an inequality for nonnegative tests. Set up the fibre comparison at the frame Gram.
- 526–554. Almost surely Z lies in the cell. Nonzero density forces the right fibre, and positivity at the base point gives continuity there for almost every parameter.
- 555–579. Swap integrals and use the coordinate estimate. Identify density and point almost everywhere, transfer the weighted law and invoke the fibre criterion.
- 580–602. The mean inequality for two fixer integrals rescales by volU(r)/volU(k) divided by 2ⁿ.
- 603–621. Cancel the finite positive factor, expand the weighted map, and bound its convolution with fixer Haar by scaled group Haar. This gives only the upper inequality.

## New/Spanning/Bessel/SobolevBound.lean | 1–655

- 1–36. Sobolev tracing will turn Schur control on the quotient into an estimate at one section value with bounded right fixer displacement.
- 37–73. The upper entry box uses at most n² discs, each of area at most (2R)². Introduce the unfolding hypotheses.
- 74–109. Choose a nonvanishing orbit point unless the integral is zero. Translate there and split U into U⁰ and lifted entries. Overlap forces the box restriction.
- 110–142. Remove the invariant weight from the orbit integral and apply the U⁰ bound times box volume. Define real coordinate indices and the density-scaled fixer measure.
- 143–180. Restrict the unipotent norm only. Real and imaginary coordinate splitting preserves volume by Gaussian sums of squares, with operator norm cost 2n².
- 181–214. Differentiate the section times k locally. With ‖k‖≤P²⁰ the inverse costs P³⁸ and the derivative P⁴⁷, so the logarithmic derivative costs P⁸⁵.
- 215–246. Two bounded Gram matrices determine the adjoint frame action by a quotient, bounding entries by P². Set up integration over a measurable cell subset Q.
- 247–278. Restrict a U⁰ cutoff of orbit mass one to Gram preimages in Q. Unfold for the upper bound and begin evaluating the same integral over fixer pairs.
- 279–309. The fixer leaves Gram data unchanged and the left weight invariant. Integrate the cutoff, invert the right fixer and replace the discriminant by its lower bound c. Define the local derivative condition.
- 310–337. For a matrix curve of constant derivative choose logarithmic derivatives on the inverse image of the ball. Continuity supplies the required neighbourhood.
- 338–374. With alphabet size times Λ at most P⁴⁴, each coordinate costs at most P²⁷⁵ including unfolding. P≥8r improves the real coordinate bound.
- 375–406. The cube of side P⁻⁸ fits strictly inside the P⁻⁶ ball. Require uniform cell and discriminant control there and quotient square bounds up to word length 2n².
- 407–446. The inverse fixer shift has norm at most P²⁰ on the restricted set. Differentiate coordinate lines and enlarge cube integrals to the ball with unrestricted fixers.
- 447–484. Apply the cube trace across 2n² coordinates for P to power 550n². Convolution letters record the derivative indices and two conjugation indices.
- 485–520. Recursive weights remain measurable. On support, entries of y and its inverse each cost at most R, canceled by R², hence domination by the original weight.
- 521–550. Require integrability of every weight and bounded derivative functions. In the candidate integral derivative, the letter with extra indices c,d has coefficient R²X(d,c).
- 551–578. Expand y⁻¹Xy to match the new weights. The finite sum of integrable weights times uniform bounds justifies local differentiation under the integral.
- 579–617. Specialize to a measurable integrable input supported in norm ≤P²⁰. Unpack Schur data into Bessel functions, exact chain rules and short word estimates.
- 618–655. Dominated weights are integrable and resulting norms S invariant. The r⁴ letters cost at most P⁴⁴ together. Schur adds exponent 4n² to 550n², absorbed by 2000n².

## New/Spanning/Bessel/OpenCellBound.lean | 1–725

- 1–40. The goal is an averaged contraction for full Bessel kernels when two frame boxes overlap and the Gram discriminant is positive.
- 41–79. For sizes at most M, entries bounded by M² give operator norm at most M⁴, hence determinant bounds also for minors.
- 80–114. From discriminant ≥M⁻¹ bound the reciprocal product of determinant modulus and ν by M. Use ν≤1 for the inverse matrix estimate and the determinant upper bound for ν⁻¹.
- 115–146. If M≥8n and P≥M^(9n), use P/2 at the centre to retain half the discriminant on the smaller ball. Expand squared vector norms coordinatewise.
- 147–183. Compute earlier entries of the reversed section coefficient matrix and the last row zeros before the corner. State the expression of inverse dual columns via two frames.
- 184–221. Multiply the section formula by the inverse of γ_Z z. Cancel the unitriangular correction against the changed adjoint Gram inverse and select the dual column.
- 222–259. Move γ_Z z by w to norm ≤M. The new Gram has unchanged discriminant and entries ≤M², giving the needed bound for its inverse.
- 260–293. Sum the two frame contributions to bound each dual column by R⁴ and the operator by R⁵. Introduce separate left shifts on a tensor kernel.
- 294–328. Conjugate integrals rowwise to remove t, then use column invariance to remove s. Positive discriminant is bounded by ρ^(8n) from the determinant estimate.
- 329–360. Thus M=ρ^(9n) divided by discriminant dominates ρ and its reciprocal is at most the discriminant. Set up the mass of the uncut function on a bounded set.
- 361–397. Overlap bounds frame entries by R². Unfold using the fibre bound and exact quotient mass. Compactness makes a bounded measurable test integrable after restriction.
- 398–432. Apply the convolution estimate with each conjugated coordinate times the restricted test. Reassemble squared norms into the density and include the conditioning factor.
- 433–469. If Ω lies in the compact domain of norm ≤P²⁰ then the parameter set lies in the fixer ball. Invoke Sobolev and the full Schur bound at P≥B⁵.
- 470–494. Expand the scale exponent as 93600n⁴+2n²+45n and bound by 10⁵n⁴. Finite nonzero ω permits cancellation when passing to real mass.
- 495–530. Fixer invariance and compact isometry reduce the shifted length criterion to the bound for ‖v⁻¹z‖. Seek measurable shifts for arbitrary γ.
- 531–570. Witt decomposition produces t(h,v)=u′k′h⁻¹v⁻¹ in the fixer. IsOpenCellBound requires probability shifts, finite controlling mass, contraction and simultaneous capture for almost every shift.
- 571–609. Separate the kernel estimate with general maps g,t from measurability and fixation. At the section take g=sγ_Z(vh)⁻¹ and demand capture at scale M.
- 610–644. Put M₀=M^(9n), P=(M₀⁵)ⁿ. Choose a tube of scale M₀⁵ and bound full squared mass via the fibre estimate, retaining the volume of Ω.
- 645–682. Condition the scaled measure on Ω of positive finite volume. Ball stability enables contraction. Cancel Ω in total mass and use the estimate for v⁻¹z to prove capture.
- 683–705. The final hypothesis is a common point y with y and γ⁻¹y in the box at ρ≥B. This gives the dimensional bounds needed to enlarge the scale.
- 706–725. Apply the section result at enlarged M with the measurable shifts. Its mass constant becomes pairingBoundSq, and capture at M implies capture at ρ.

## New/Spanning/Bessel/OpenCellPairing.lean | 1–274

- 1–38. Local contractions across a finite family will control one weighted pairing, allowing a joint test function across places. The difference of full and cut kernels remains an error integral.
- 39–71. Tensor the coordinates at γz against conjugates at z. This is continuous, and nonzero cut kernel forces each γᵥzᵥ inside the length cut.
- 72–107. A bounded measurable test times either shifted kernel is integrable on compact sets. Use discriminant positivity and both frame boxes for each local contraction.
- 108–140. Tensor the contractions and their probability measures. Choose one parameter no worse than the mean satisfying every local capture statement simultaneously.
- 141–177. Reindex pairs of coordinate functions, remove the shift from the invariant weight, and bound by product mass before taking roots. Require the weighted cut supported in boxes.
- 178–208. The fixer preserves frames and the cut controls length. Thus the translated product vanishes off the compact domain. Subtract the difference integral there and enlarge its norm estimate globally.
- 209–239. The desired kernel reverses the roles via an adjoint. Swapping indices and conjugating is real linear and preserves Hilbert–Schmidt norm.
- 240–274. Use γ⁻¹ and witness γ⁻¹y′, conjugating the test. Adjoint Gram preserves the discriminant. Transfer compact support, integral and error through the isometry.

## New/Spanning/Bessel/Orthonormality.lean | 1–217

- 1–35. The full covariance is identity while the cut may give a smaller scalar. Irreducibility means only scalars commute with all representation matrices.
- 36–66. Unipotent phases cancel in each coordinate product. Compact translation preserves its quotient distribution through Haar preserving conjugation and equivariance.
- 67–105. Integrability and boundedness permit expanding the covariance conjugated by a representation matrix under the integral. Translation invariance makes the result equal to the covariance.
- 106–138. Take the trace to determine the scalar for nonempty I. Full squared mass equals dimension and yields orthonormal coordinates. Start proving cut integrability.
- 139–176. Drop the weight ≥1 in the majorant. If its bound vanishes the majorant vanishes, else the product estimate gives finite integral. Cut mass bounds the scalar by one.
- 177–196. Test the cut covariance on any vector under the same commutant assumption. Use cut integrability and essential boundedness to prepare the squared inner product calculation.
- 197–217. Expand the squared inner product with conjugation on v in the first factor. Integrate the finite sums and retain only the diagonal to get c‖v‖²≤‖v‖².

## New/Spanning/Bessel/LargeFunction.lean | 1–771

- 1–37. Connect an abstract Bessel system with discrete series data. The stationary position controls a period, while the large gap separately controls convergence and reproduction.
- 38–74. Strengthen the sign frame to a unitary matrix. Require Weyl degree and mutually inverse changes intertwining the representation with a transposed Schur matrix evaluated on transposes.
- 75–108. Require componentwise kernel reproduction and one common real multiple of an absolutely convergent average. Begin unfolding over the graph.
- 109–142. Product coordinates and unipotent orbits recover Haar after removing compact left translations. The graph acts on the frame by a strict correction recording the simple root sum.
- 143–172. On definite columns only an isotropic correction separates the action from H. Conversely strict flag lowering by g−1 implies g∈S and gives a graph lift.
- 173–205. Map graph elements to the sign group pair by conjugation and compact projection. The first map is proper since the graph is closed and H compact.
- 206–237. The unitary sign frame converts entry bounds to √r times that bound. Require a triangular dual extension through 2ϱ to control the matching isometry.
- 238–267. Orthogonality and the final self-pairing −1 give equal combined Grams. Supply left inverses separately for these possibly degenerate families before applying Witt.
- 268–302. Transport the extended sequence by the sign frame to use the dual length estimate. Recover the initial columns via inverse transport of isotropic columns.
- 303–331. Conjugate the flag and definite-column formulas to the chosen position, retaining both the superdiagonal sum and the induced compact action.
- 332–356. Reverse conjugation for any position-group element. Its strict correction transforms to the standard flag, giving surjectivity onto that group.
- 357–387. The scale hypotheses 3B+a≤b² and 8nr≤b bound the length by b^(5n). Introduce steepness, gaps and coefficient size for the period bound.
- 388–427. With β≥10¹² dominating r+k+L and excess ≥10³⁰((r+k)² log β)³, isolate the one exceptional compact weight. Extend the stationary columns by powers and choose x.
- 428–462. Properness, surjectivity and both action formulas give the imported period inequality. The radius-one ball around identity in the first component qualifies because the second component has norm one.
- 463–493. Express unfolding as a measure preserving product map. The conjugated ball has finite volume by properness and nonzero volume by continuity at identity.
- 494–523. Apply the covering estimate uniformly at x⁻¹y with power 9r². Coefficient decay permits this power plus j up to the excess.
- 524–559. Representation continuity gives joint continuity. For unit v the wave and unitary action leave only the coefficient norm. The finite ball estimate gives absolute integrability.
- 560–598. Substitute ts⁻¹ on the right. Root sum additivity gives the positive wave in the transformation law. Strong measurability and boundedness follow separately.
- 599–630. Specialize the graph law to U and H. Use the idempotent product formula and cancel positive degree to reproduce the coefficient and hence each integrand.
- 631–659. The uniform graph estimate times the integrable inverse kernel licenses Fubini for reproduction. The average norm is bounded by integrated coefficient modulus.
- 660–690. Divide kernel integrability by the nonzero degree and unfold to obtain quotient integrability. State the identity relating squared mass times degree to evaluation at x.
- 691–726. Integrate a conjugated translated kernel times the inner product against v. Move the unitary across the pairing, unfold and use inversion symmetry and reproduction.
- 727–748. Assume the vector coefficient matches u and a nonnegative multiple of the period norm bounds the ball. The identity element forces v to have unit norm.
- 749–771. Conjugating the compact coefficient gives the inverse action. The period equals the evaluation pairing, hence a nonnegative degree times mass. Convert the bound using ball finiteness.

## New/Spanning/Bessel/CutTailBound.lean | 1–465

- 1–40. Transfer the coefficient’s power decay to its graph average, then normalize and bound the error of a continuous length cutoff.
- 41–77. Unitary change of frame preserves operator norm and Haar. With b≥2000 and r+L+1≤b⁴ transport the tail integral estimate for M>8r².
- 78–114. At M=9r² absorb both 2ᴹ and the covering factor 16ᴹ into the exponent 99r². Introduce the corresponding degree-weighted ball bound.
- 115–150. Compare the ball indicator against the decay power times (T/2)ᴹ. For b≥2 and length of x at most b^(5n), the length ratio at y is bounded by ‖x⁻¹sy‖/2.
- 151–181. When scaled length is one use the baseline decay order. Otherwise spend i units of the excess to cancel the weight and retain exponent 9r².
- 182–210. Multiplication by a bounded continuous invariant real function preserves both transformation laws. Normalize finite nonzero mass by a square root.
- 211–243. Clamp a linear cutoff to [0,1]. For positive radius it equals one through half radius and zero from the radius onward. Compose with length.
- 244–279. Both cut and difference are bounded by the full norm. Nonzero cut and nonzero difference imply distinct length conditions. S invariance preserves the Bessel property.
- 280–305. Wherever the cut changes F, scaled length reaches b. Bound the weighted error twice, once by w and once by a, to dominate its square by aw.
- 306–336. With r≥100 and f positive, 400r²+2r³f≤6r³f. Integrate and cancel the finite positive factor for the squared error bound. Right translation gives graph average invariance.
- 337–373. Require 3r³f within the excess and m+99r²≤400r². For normalized cW take |c| times averaged power decay, uniformly bounded via the conjugated ball.
- 374–410. Unfold one factor and bound ball volume using degree times squared mass. Normalization supplies dimension. The full estimate also dominates the cut.
- 411–438. Reproduction against the integrable kernel gives continuous W. Positive ball volume forces nonzero squared mass, finite by integrability and boundedness, so choose the real normalization.
- 439–465. Convolution commutes with scaling. Assemble the cut pair using pointwise domination, support, agreement and the squared tail estimate at line 461.

## New/Spanning/Bessel/SchurBound.lean | 1–323

- 1–35. Reproduction by degree times the coefficient gives derivatives via convolutions. The target Schur estimate applies only through length 2n².
- 36–65. Coefficient boundedness and kernel continuity give bounded measurability. Unitarity of the sign frame keeps conjugated matrix units of norm one.
- 66–99. Choose a reproducing bump as input. Induction on letters applies the twisted unit to the current filtration step, controlling growth by the lowest type and word length.
- 100–133. The product formula at identity gives idempotence. Transport convolution with a pulled back bump through the frame to degree times smearing.
- 134–168. Take real parts of the regular action identity at one for the degree-normalized L² norm. Require integrable derivative kernels fixed by left convolution with the initial one.
- 169–203. Obtain a reproducing bump, differentiate by twisted words and convolve with the idempotent. Integrability and associativity yield the required kernel identities.
- 204–227. Convert the filtration bound to an integrated square bound. Reproduction makes F continuous and removes the initial kernel. Differentiate the remaining smear in conjugated coordinates.
- 228–265. For quotient-integrable reproduced F, the translated inner product integral equals the coefficient times squared mass. Its squared group integral is the mass squared divided by degree.
- 266–298. Integrable right convolution preserves both Bessel laws. The final Schur scale must dominate (r+1)⁴(L+r+1+2n²).
- 299–323. Use the derivative kernels for every word. For short words rewrite the test via the inverse input and apply the imported double convolution estimate with the kernel norm bound.

## New/Spanning/Bessel/FillingData.lean | 1–552

- 1–32. From admissible D construct local systems of specified type, assemble filling data, and compare the source level with the pullback of a principal level including the π condition.
- 33–65. Local Fourier bounds come from imported work. Identify the cardinality of X₀ with k and prepare the stationary construction.
- 66–100. Use the negative sign count and graded Gram comparison for a unitary sign frame. Seek a continuous irreducible compact representation realizing the parameter coefficient.
- 101–136. Factor the positive Weyl Gram as BᴴB and conjugate the Schur action by B. Use Bᴴ for the transpose intertwiner and transport commutation back to the original action.
- 137–175. The transformed highest vector gives the coefficient via ordered principal minors. With entries ≤3a, bound at most r² half differences by b² and the factorial denominator below by one.
- 176–206. Telescope the volume ratio into reciprocal sphere densities bounded via factorials. Absorb the extra π power to bound scaledVolumeRatio by b^(2r²).
- 207–236. The degree polynomial times scaled ratio costs at most b^(4r²). Import the parameter bound from grid data and isolate the exceptional compact weight.
- 237–270. Only height one contributes to the diagram sum, at decreasing position zero. Bound compact parameter entries and use logarithmic comparisons for the local size conditions.
- 271–303. Since k≤r the period and tail costs fit 400r². Bound the weight combination by b² and ranks plus 3a by b³. Excess r⁷ meets the logarithmic threshold.
- 304–341. Kernel inversion and Haar transport through the sign frame identify the convolution coordinate after commuting evaluation and integration. State local system existence.
- 342–379. Identify degree by the imported orbital theorem and normalize the coefficient vector at identity. With β=b³ swap the exceptional index into position and convert the stationary period to the ball estimate.
- 380–418. Build the cut pair with decay index D.f. Reproduction gives Schur control for all P≥b⁵. Feed full coefficient mass, ball volume and size bounds to the imported local theorem for the cut. Package both system and type.
- 419–455. At each unramified level prime divisibility is tested at all places above it, covered by chosen places and their conjugates. Bound log 2 below for the exponential comparison.
- 456–486. Choose the real-place systems noncomputably. Record the source level, prime idele, splitting via valuations, level prime bounds and conjugate separation.
- 487–524. Coprimality converts divisibility by M into two prime tests. Record the generator of the different and the count of chosen places, then discharge size conditions with the logarithmic bounds.
- 525–552. Recover each system’s type from choice. The inclusion lemmas translate lattice stabilization and reduction. Congruence already includes integrality, giving equality of level zero with the comap.
