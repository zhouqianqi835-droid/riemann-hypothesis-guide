## New/Spanning/Unfolding/Setup.lean | 1–761

- 1–31. The split space has ϱ hyperbolic pairs and z of norm −N. The block carries two class labels and a residue tuple, and the amplitude sum still needs division by the covolume.
- 32–57. Bessel coordinates vary with the place. The discriminant subtracts N² times the squared penultimate minor from the squared last minor. Filling fixes the primes and different.
- 58–86. A free source level, local systems and a finite idele of norm N enter as data. At nonunit places the conjugate component is a unit and the residue norm is N.
- 87–111. Prime bounds, injectivity and exclusion of conjugates are explicit. The simultaneous zero test on r and its conjugate is assumed equivalent to M divisibility. The imaginary generator spans the different.
- 112–138. Size hypotheses include 1000(2ϱ+2)⁹ ≤ k ≤ f, the degree constraint and b dominating the thousandth power involving the root discriminant.
- 139–165. M lies between b¹⁹ and b²³, N ≥ 5 and n⁷ ≤ k. The standard middle form uses −N at z.
- 166–190. Separate the rational and lattice bases, with a change at k₀. ResidueGL multiplies all chosen factors and the classes are definite double cosets.
- 191–216. Frame products pair fixed and moved columns. Intersect with integral GL for K, map the reduction kernel back into GFin for K(M), and reduce only integral parts of subgroups.
- 217–243. Infinite scales on dual pairs are reciprocal. Entrywise maps preserve the standard split Gram. The finite character shifts by −1/ϖ.
- 244–271. Nonzero different gives ϖ ≠ 0. Λ multiplies squared scales to k+2(ϱ−a). Covolume uses d = Σ(2a+k+1), while the Siegel constant includes (k−1)!.
- 272–299. Restrict scales to the frame. Conjugation shows MΦ(ϖ)/(2πi) real, primality gives nonvanishing and the even exponent gives positive scale squares.
- 300–324. Positive factors give Λ > 0. Diagonal conjugation cancels scales on dual pairs and normalizes −N to −1.
- 325–351. The lattice basis gives the finite unitary isomorphism via ππ̄=N. At infinity evaluate then rescale each factor, and at finite places project before changing basis.
- 352–378. Compose both maps with the rational embedding. Definite classes are finite by finite type and representatives enter the translate as h_c⁻¹γh_c′.
- 379–402. A term requires the translate in K with reduction s. The class unipotent subgroup pulls back K(M), with the frame fixer cut out separately. Box radius is b^(37n).
- 403–428. A residue domain is measurable with unique translates modulo M𝓞 and bound b²⁶. Rational triangular coordinates undo the scale ratio. The indicator uses an epsilon choice.
- 429–452. The partition requires support at b²⁷ times Bessel length, fixer invariance, a unit bound and normalization against every weight summing to one per fixer coset.
- 453–477. Multiply local coordinates then tensor with the conjugate at γ⁻¹y. Positive degrees multiply, and the main moment divides squared source dimension by degree times mass.
- 478–501. The reduced Bessel image enters both the scaled Siegel constant and identity moment. τ is b^(kf/4). Additional assumptions are packaged separately in IsAdmissible.
- 502–526. Admissibility requires the level pullback, surjectivity, scale and N bounds, moment comparisons, a coordinate cap and relative index at least (N^k/b)^f inside standard level.
- 527–551. The scaled Siegel inequality is another input. Infinite conjugation multiplies entry ij by scale j divided by scale i, also on rational images.
- 552–580. The finite image is conjugation by the lattice basis. For compact projected archimedean data reconstruct an adelic entry using a finite integral matrix conjugated back by the class and basis.
- 581–606. Compact adelic images contain finitely many rational entries. Recombine their rescalings by finite products. Full matrices distinguish elements of the subgroup image.
- 607–630. Continuity and finite preimages of compacts give discreteness for every subgroup image, permitting a counting measure cutoff.
- 631–650. Injectivity follows entrywise from the embeddings. Reindex the cutoff sum by the subgroup equivalence and use the counting integral. Class cutoff multiplies the fixer cutoff by the reduced indicator.
- 651–677. The choice specification gives normalization for the fixer factor. The vector amplitude integrates the real cutoff product, while its majorant keeps extended nonnegative values.
- 678–700. Sum over T intersected with the block. Taking norms recovers |κ_v| and expanding the frame product gives a scale factor for each row and column.
- 701–727. In a principal determinant the permutation preserves the exponent sum, yielding one 1/N per selected index. Nonzero discriminant, volume and positive Λ give positive covolume.
- 728–745. M defines an idele via primality. Agreement of s tests character values on integral unipotents with reductions intertwined by s.
- 746–761. Stability tests both rational unipotent actions. The link fibre additionally requires nonzero term discriminant.

## New/Spanning/Unfolding/BesselLevelStructure.lean | 1–949

- 1–29. The finite group is in lattice coordinates. Root sums refer to adjacent frame entries. The claimed approximation route uses rational unipotents to realize integral reductions.
- 30–58. Character matching is conditional on equal reduction, and lifting general Bessel reductions allows a new terminal class. Principal level and the source pullback play distinct roles.
- 59–89. Mapping blocks gives the lattice Gram identity and entrywise maps preserve prescribed identity entries for the triangular subgroup.
- 90–111. N is invertible in E. The rational middle form is hermitian with unit determinant. Both lattice changes are block triangular, preserving unipotence in both directions.
- 112–137. Undo the lattice change and use injectivity of the finite embedding to reflect unipotence. Direct block multiplication places the definite inclusion inside H.
- 138–163. The reverse inclusion fixes columns outside κ even in rational coordinates. Split off the definite part using ππ̄=N. Rational inclusion commutes with finite embedding, giving B_c=B h_c.
- 164–192. Translates have matrix B_c⁻¹γB_c′. Class representatives normalize unipotents. Multiplying integral witnesses cancels the matching middle class.
- 193–222. Inversion switches classes and inverts reduction. Splitting off the last frame index shows the finite basis change preserves each simple root entry. Rational embedding distributes over their sum.
- 223–252. Archimedean diagonal rescaling preserves identity patterns. Adjacent powers differ by one so each root entry gains κ_v⁻¹, giving the factor −2πi on −σ/(Mϖ).
- 253–275. Set z=−σ/(Mϖ). Move the inverse factors through the rational embedding to identify the finite character exactly with ψ_f(z_f).
- 276–302. Expanding c−c̄ gives the archimedean trace factor. Cancel the nonzero circle value. On rational z the global character is one so the product is the conjugate finite character.
- 303–333. Diagonal conjugation retains local unipotence, allowing the full or cut transformation law at every place. Multiply coordinates and convert the rational character to the inverse.
- 334–361. The finite head weight vanishes for any nonintegral initial product. Otherwise each contributes a Kth power of the square root of its generalized index.
- 362–387. The lattice middle inverse replaces N by zero then adds N at k₀. Integral entries in both directions and conjugation symmetry prove unimodularity. Frame combinations have zero dual coordinates.
- 388–415. Column selection commutes with matrix action. Inverting J represents a prescribed row as vᴴJ. Eichler data require trace one, support below a and vanishing pairings there.
- 416–442. The last coefficient vanishes, so x pairs only with dual coordinates. The support dichotomy forces h(v,x)=h(x,x)=0, and hermitian symmetry verifies the trace correction.
- 443–472. The Eichler isometry has identity entries on and below each block by the same support test. Summing adjacent entries gives r times the row paired against the shifted coefficients.
- 473–501. Natural N satisfies the unimodularity hypotheses in every subring. A trivial involution yields symmetry, enabling J⁻¹s⁻ᵀJ as an automorphism.
- 502–530. A Boolean selects reduction with or without conjugation. Lift K elements to integral unitary points using the integral GL witness and injectivity of the inclusion.
- 531–555. In the conjugate case choose the integral lift and transpose AᴴJ=JA⁻¹ before reduction. Symmetry and compatibility of J give the reduced product equality.
- 556–581. Cancel J to identify the conjugate reduction with inverse adjoint. For self-duality, absorb −1/ϖ into a and cancel it against multiples of the different generator.
- 582–608. The standard annihilator test becomes integrality of all integer multiples, detected by one. For integral r, M⁻¹r is integral precisely by both Boolean zero tests via M_dvd_iff.
- 609–638. Inverse adjoint reflects identity. Check k−1 entrywise at both reductions to get M⁻¹(k−1) integral, then identify principal level with unitaryLevel in both directions.
- 639–668. Approximation uses the rational half as trace-one finite adele. Continuity of Heisenberg parametrization reduces through the closed embedding into matrices.
- 669–696. Every skew β is the skew part of τβ. Density follows from the rational embedding, and polynomial expansion shows Heisenberg elements commute with it.
- 697–725. Map the hermitian unit structure and induct over floors inside the closure subgroup. High floors are trivial and lower ones use dense vector and skew parameters.
- 726–756. Continuous Heisenberg images lie in the closure since rational parameters yield rational unipotents. The pulled-back congruence neighbourhood is open by integral GL and matrix openness.
- 757–785. It contains x in standard coordinates, so density supplies rational approximation modulo a conjugate of K(M). For character comparison put k=u⁻¹h⁻¹vh in the Bessel group.
- 786–809. Additivity applied to vh=huk cancels h. The k contribution is trivial by integrality of σ(k)/M. Equal reduction is equivalent to belonging to the coset kK(M).
- 810–837. Rational wave products thus match conjugate finite values for equal class endpoints. Under admissibility decompose a rational Bessel element into unipotent and definite factors.
- 838–864. The definite part separately lies at principal level. The source pullback and freeness force identical classes and trivial definite factor, leaving a class unipotent.
- 865–887. Approximate h_c u h_c⁻¹ and apply character comparison. This lifts every reduced integral unipotent over c to c, with the reverse implication by normalization.
- 888–917. Split h_c k, approximate its unipotent part relative to the definite factor, and decompose that factor by double cosets. The approximation error and inverse source level both lie in K(M).
- 918–949. The rank ≤ k freeness lemma assumes a primitive 5040th root. For one prime family, (2·rank)² < p_i and f chosen places beat the degree power needed by the reduction criterion.

## New/Spanning/RemainingTerms/Box.lean | 1–341

- 1–31. Boxed points have rational triangular entries above the diagonal reduced modulo M𝓞 and each Bessel length bounded by b^(6n+2). The intended radius is b^(37n).
- 32–56. Embed the standard Borel space measurably into ℝ. Countably many measurable comparisons select the minimum on each finite nonempty intersection.
- 57–81. Translate by the difference of two candidate minimizers. Injectivity and additive cancellation give uniqueness. Integral-vector packing requires injectivity only on the counted set.
- 82–110. Embed all coordinates and places in the sup norm. A difference smaller than one vanishes by integrality, so packing in real dimension 2f|ι| bounds cardinality.
- 111–138. Choose integral representatives of level multiples. Their translates in the radius r box yield an injection into integral scalars bounded by r+‖w‖, giving finiteness.
- 139–162. Countability follows from the integer ring. Approximate −w/M at infinity with zero finite target using the different, which ensures the approximant is integral.
- 163–194. Multiplying back costs M(2f)²|Φϖ| ≤ b²⁶ by admissibility. Finite intersections give the measurable selector. Frame fixers preserve the triangular data exactly.
- 195–216. The chosen domain and local cuts define boxedPoints. A nonzero reduced indicator supplies the first condition only.
- 217–239. Frame-fixing unipotents preserve both reduction and Bessel length. Below the diagonal the rational triangle is zero and the diagonal scale quotients are one.
- 240–266. Measurable entry maps give reduction by intersections. The ratio of later to earlier frame scale has norm at most one since |κ_v| ≥ 1.
- 267–291. Reverse the rational scaling. The domain bound gives b²⁶ above the diagonal and the identity entries handle the other two cases.
- 292–312. Each orthogonal vector has length bounded by Bessel length. Sum the frame expansion with n ≤ b terms to get b²⁷ times that length.
- 313–341. Domain existence justifies epsilon selection. Combine the cut and reduction bounds via 27+6n+2 ≤ 37n and intersect their measurable conditions.

## New/Spanning/RemainingTerms/SiegelLemma.lean | 1–685

- 1–29. Subspace height uses points made integral by u⁻¹ in the standard genus. The sum targets inverse discriminants to k+1 by assigning short defining vectors.
- 30–58. The Siegel lemma comparison specifies the primitive-root hypothesis. finAdeleMatrix applies the finite embedding entrywise.
- 59–88. Adjoint and scalar operations commute with embedding. Column containment in a kernel yields a zero product. Kernel extensions record independent spanning columns and the dimension of the intersection.
- 89–114. Choose y spanning L∩ker A with left inverse l. Invertibility of Ax makes C=(Ax)⁻¹A and l−lxC recover the two coordinate blocks.
- 115–141. Subtract xCv to put the remainder in the kernel inside L. Applying the second coordinate map proves independence modulo x. Sublattice construction assumes a left inverse for H.
- 142–170. Compose left inverses for H and a rational basis y. A preimage lattice basis a makes Hya primitive. The chosen m retains this certificate.
- 171–191. The discriminant is √[det(mᴴm)]. The index is [YHmÔ^s : K∩YHmÔ^s], with zero convention for infinite index.
- 192–215. Express x=yB by span containment. Nonzero Gram determinant forces det B ≠ 0, so xw=mA with A=a⁻¹Bw invertible adelically.
- 216–240. Taking Gram determinants of xw=mA and using conjugation invariance gives δ²[det A]²=[det xᴴx][det w]². Even nonunits have nonnegative generalized index.
- 241–266. With w=1, vanishing δ would contradict the absolute norm of det xᴴx. The index bound further requires Hxw integral and YHxw columns in K.
- 267–289. The integral left inverse of Hm recovers A from Hxw. Its column lattice has positive finite index [det A] in integral coordinates.
- 290–318. YHm carries that lattice into K, so the requested relative index divides [det A]. This yields positivity and the squared inequality before specializing to moved standard lattices.
- 319–348. The adjoint of a left inverse proves surjectivity of xᴴ. Rank-nullity gives s, and the adjoint splitting identity recovers span x as the orthogonal of yBᵀ for invertible B.
- 349–378. Require complementary column counts and both primitive bases after u⁻¹. Unitarity removes u from all Gram products and rational orthogonality transfers to the adelic bases.
- 379–402. The integral left inverse forces preimage index one. Jacobi with zero extra columns and identity correction gives equal Gram indices, then factor a out and use the rational norm.
- 403–432. Orthonormalization yields ‖det r_v‖²‖Φ_v(det yᴴy)‖=1. Multiply over places and cancel the finite idele absolute value against the generalized index to obtain equality in the lower bound.
- 433–460. The isometry y_v r_v transports the norm of r_v⁻¹Φ_v(c) to the length of y_vΦ_v(c), matching the sum over all archimedean coordinates.
- 461–487. Expand frameLength at the inverse tuple. Integrality of u⁻¹yBᵀ puts each y(B i) in the base lattice. The first minimum bounds nonzero lengths below by one.
- 488–514. Minkowski supplies independent rational rows, hence nonzero determinant, integral a⁻¹Bᵀ and the idele-weighted product estimate with constant (2fs rd)^(fs).
- 515–540. The desired s rows cut out T by hermitian orthogonality. Decompose its chosen primitive lattice basis as xb to start the construction.
- 541–564. Build ya on ker xᴴ, apply Jacobi, and orthonormalize y separately at infinity. Minkowski for (r,a) now controls vectors y(B i) defining T.
- 565–581. Multiply integral factors to prove lattice membership. The left inverse of y excludes zero rows by det B ≠ 0. Substitute discriminant for inverse idele size and enlarge 2 to 8.
- 582–608. For n=f(k+1), assign weight (8fk rd)^n times inverse length to 2n. The product P of selected lengths is at least one.
- 609–635. Raise Siegel to k+1 and use s ≤ k before rearranging by positive P^(2n). The resulting product dominates each height summand.
- 636–661. Differences of distinct lattice points have length at least one. Since 2n exceeds real dimension by 2f, packing contributes 5^(2n), changing 8 to 200.
- 662–685. Recover T from its tuple by the kernel identity. Inject into all tuples and bound their extended sum by the s-fold product of single sums, yielding (200fk rd)^(f(k+1)s).

## New/Spanning/Unfolding/Terms.lean | 1–628

- 1–30. Nearness requires one boxed witness with boxed inverse translate. The flag and norm analysis addresses rational terms, with integrality obtained separately from the finite block.
- 31–60. The signed difference of two squared leading minors defines the term discriminant. The two z pairing rows act on distinct copies of the middle space.
- 61–86. commonLink projects the simultaneous links intersected with both z kernels to the first κ coordinates. Flag occurrence restricts support through a, with a common norm-one leading ratio for all a ≥ j.
- 87–109. classCoord inverts the full class basis. The X₀ map includes the inverse definite representative. Pair count scale divides reduced Bessel order times class count by N^(kf).
- 110–137. HasCellRank requires the flag condition, D_j ≠ 0 and top rank iff nonzero discriminant. CharsAgree tests rational intertwined unipotents, distinct from residue agreement.
- 138–163. Frame images multiply by the left matrix. Right multiplication by a frame-fixing unipotent leaves the columns unchanged.
- 164–190. Cancel an invertible matrix to test equal frames by their quotient. Unitarity preserves the form on every frame combination.
- 191–219. Only z contributes in the frame span. Cancel N to equate coefficient norms and read the Gram product as supported at z. Without z the middle form is anisotropic by embedding.
- 220–241. For products supported at the last index, the isotropic rows force all dual coordinates to vanish. The last row gives −N times the z coordinate.
- 242–263. Drop hyperbolic contributions in the embedded unitary equality. Substitute |D| for N times the moved z norm to get N‖t_X‖²=|D|²−N²|y_z|².
- 264–291. Nonpositivity at even one place kills all definite coordinates termwise. With zero dual part the remaining vector is its frame restriction extended by zero.
- 292–317. Cramer supplies a last-column solution with D=det Z and last coefficient D_ϱ even for singular Z. The preceding identity gives nonnegative real discriminant at each embedding.
- 318–344. At top rank the flag requirement is empty. If det Z vanished, nonnegativity would force zero discriminant. Injectivity gives strict positivity everywhere for nonzero discriminant.
- 345–369. Rescale both final minors by products of squared frame scales. The last 1/N recovers the N² correction in the rational discriminant after squaring.
- 370–393. Both identity patterns defining the fixer survive archimedean embedding. In the rescaled frame expansion cancel each intermediate scale against the coefficient normalization.
- 394–417. Take the leading index as reference scale so its quotient is one. Rescale both flag vectors to retain their common image, terminal zeros and embedded norm-one coefficient.
- 418–447. Integral witnesses supply integral translates. Inverting the class basis transports split forms, and the right basis fixes the frame so only the left class enters translated frame columns.
- 448–474. The adjoint identity on frame rows gives the embedded rational Gram in lattice coordinates. Moving the boxed witness on the left proves two-sided fixer invariance of nearness.
- 475–500. Frame fixing implies Bessel membership. The lower bound on k absorbs b^e into τ through e ≤ 10⁵n⁹f, and real powers give τ⁴=b^(kf).
- 501–529. Admissibility supplies τ⁴⁴ times identity moment below the main moment. Primality, positive mass and cardinalities yield the basic lower bounds and pair scale positivity.
- 530–552. Large n absorbs Cn² into n³ for C ≤ 10⁵. For near terms both frame vectors entering the archimedean Gram estimate lie in the radius b^(37n) box.
- 553–580. Discard the scale power using |κ_v| ≥ 1 and pay N ≤ b^(60n), giving b^(134n). Bound l! by l^l and l by n ≤ b for squared minors ≤ b^(270n²).
- 581–605. Same initial class and same frame give equal translated frames. The integral quotient fixes the frame, placing r⁻¹r′ in the reduced Bessel subgroup. Equal residues strengthen this.
- 606–628. Freeness at trivial reduction identifies terminal classes. Restrict the fixed frame again to obtain classUnipotent₀ membership. Multiplying integral lattice Gram and translate yields algebraic integral frame products.

## New/Spanning/Unfolding/Link.lean | 1–944

- 1–28. The link records middle coordinates on (A+γA)⊥ before and after γ⁻¹. Exchanging z coordinates gives a graph for the positive form, while on the big cell one can read off the middle isometry directly.
- 29–59. The two final leading minors enter frameDisc. The flag condition uses the same norm-one coefficient at all later indices. Orthogonality is tested on both dual blocks.
- 60–82. The split Gram reverses hyperbolic blocks and applies T in the middle. Expanding the two rows of linkMatrix extracts the required middle blocks.
- 83–109. Move γᴴ through the form as γ⁻¹ to read the paired isotropic constraints as zero dual coordinates. The first block of γ⁻¹t is free.
- 110–137. Conversely applying γ to the candidate blocks recovers a perpendicular lift. Invert a shared-vector equality and scale by c̄ to reverse the norm-one flag condition.
- 138–164. Descending induction matches arbitrary coefficients from j onward. A shared pair with second coefficient one at j corrects the current discrepancy without changing higher entries.
- 165–191. Apply the extension to norm-one occurrence. For left unipotent multiplication act by the unitriangular frame matrix on the first coefficients.
- 192–213. All off-diagonal summands at indices ≥ a vanish by triangularity or support. Thus the leading data persist. Zero dual part also makes the last two blocks unchanged under U.
- 214–234. Transport a perpendicular witness by v for vg w⁻¹. Both middle blocks survive unchanged, and the same inclusion for inverse unipotents proves equality of links.
- 235–266. Leading-minor invariance includes the determinant, so frameDisc is unchanged. Inversion and left multiplication provide the two-sided flag equivalence and thus stable rank cells.
- 267–291. With σ fixing hyperbolic pairs, the big-cell frame Gram is diagonal. Final minors dt and d give d d̄(t t̄−N²).
- 292–320. For a Weyl product choose zero free block. The link requires first member equal to the middle block acting on the second, so equality can be tested on every graph pair.
- 321–349. Equality of middle blocks determines the floor elements by cancelling a common Weyl factor. Conversely the graph is independent of the Weyl parameters. The rank argument next uses adjoints.
- 350–379. The semilinear star equivalence transports the column span without changing dimension. Transposition preserves rank. Splitting and joining coefficient tuples proves the concatenated span formula.
- 380–403. Define A∩γA and (A+γA)⊥ separately. With positive z weight N, source takes the first κ block with second z, and target takes the complementary coordinates.
- 404–428. The two projections determine every pair by cases on the four blocks. Expanding the positive and rational forms shows the opposite signs on the N term.
- 429–452. Embed once and use positive weights to prove anisotropy of the positive form. The link is exactly the image of the dual-coordinate kernel.
- 453–480. Every link pair has a perpendicular lift. Its source uses y_X with (γ⁻¹y)_z and its target uses (γ⁻¹y)_X with y_z.
- 481–504. Both dual blocks vanish for each of two lifts. Consequently full split products reduce to middle products on both sides.
- 505–526. Move the z terms across the unitary equality to equate positive pairings. If one projection vanishes, anisotropy kills the other and hence the pair.
- 527–555. A consists exactly of vectors supported on the first block. Its image under γ is the moved isotropic span, detected by applying γ⁻¹.
- 556–580. The common isotropic space is the kernel of linkMatrix on the perpendicular. Inverse rows give the moved span dimension ϱ. Concatenation spans A+γA.
- 581–606. The span rank plus intersection dimension is 2ϱ. Adjoint rank and invertible Gram give span rank plus perpendicular dimension equal to the ambient dimension.
- 607–635. Rank-nullity on the perpendicular cancels the common isotropic dimension, leaving k+1 for the link. Injectivity to the middle coordinates now implies bijectivity.
- 636–659. Apply this to both exchanged projections. Composing inverse source with target defines Υ_γ on the positive space.
- 660–682. The composition sends every link source to its target. Lift arbitrary arguments by source surjectivity to prove preservation of positive pairings.
- 683–713. Restrict source after linkMatrix to the perpendicular. Source injectivity on the link identifies its kernel exactly with the common isotropic submodule.
- 714–741. Lift first through source and then through linkMatrix for surjectivity. A candidate graph pair equals its link lift because source and target both agree.
- 742–772. Equality of links and equality of Υ are equivalent by the graph test and surjectivity. Unipotent invariance follows. Expand the doubled form as source pairing minus target pairing.
- 773–795. For the converse orthogonality test choose a link target equal to Υ(source p)−target p. Its norm vanishes by isometry and orthogonality, forcing graph membership.
- 796–818. A moved frame combination with products supported at z has inverse image in the frame and z coordinate −c′/N. It gives Υ(y_X,c_z)=(0,−c′/N).
- 819–841. Evaluate both positive norms, conjugate the quotient and clear nonzero N. This proves N⟨y_X,y_X⟩=c′c̄′−N²c_z c̄_z over E.
- 842–870. With zero dual coordinates, shared frame membership is equivalent to zero definite component. For a kernel coefficient Υ maps the source to zero, ensuring membership.
- 871–897. When det Z=0 take a nonzero kernel coefficient and use total positivity or zero. Otherwise test the last adjugate column, whose definite part vanishes exactly at zero discriminant by anisotropy.
- 898–924. This column is nonzero. Conversely every nonzero shared coefficient is its nonzero multiple by invertibility of Z. Independence of the moved frame follows by cancelling γ and selecting the original coordinates.
- 925–944. Turn the shared coefficient criterion into a nontrivial intersection of frame column spans using that independence in both directions.

## New/Spanning/RemainingTerms/Discriminants.lean | 1–734

- 1–32. The direct rank induction assumes principal finite-index ideals. submoduleZeta sums inverse natural indices to s in extended nonnegative reals, excluding cardQuot zero.
- 33–59. Pullback computes the relative index in the range. Each inverse index is ≤1 so the sum decreases in s. Pull finite-index submodules in the range back to the domain.
- 60–79. Mapping back recovers submodules contained in the range, giving an injective weight-preserving comparison. Surjectivity gives the corresponding bound for the entire codomain.
- 80–109. Adjoin the second summand and factor the index through the projection. When the projected ideal is generated by g, subtract multiples of one lift (g,n) to recover the remaining submodule.
- 110–137. Summing constant inverse powers over quotient classes removes one power. Encode each submodule using its principal projection, second intersection and a class of lifts.
- 138–167. Both indices are finite by their product. Replacing the lift by a quotient representative preserves membership. Reconstruction gives injection, and summing data yields ζ_R(s+1)ζ_N(s).
- 168–189. Rank zero has only the full module. Split off a coordinate via Fin.consLinearEquiv and use the product bound and antitonicity to get ζ_R(μ)^r at r+μ.
- 190–218. A column lattice of a product is an image. Containment supplies an integral coefficient matrix column by column, and conversely such coefficients imply containment.
- 219–245. Coercion from R^n has range the integral vectors, so column lattices are linear images. For valuation pairs clear the second block of (0|Y) by integral column operations.
- 246–262. Blocks of V and V⁻¹ express the surviving square matrix D in terms of Y and vice versa. Both are integral transitions, giving equal spans.
- 263–287. For two generators the valuation-pair idempotent produces a−e(a−b) dividing both and belonging to their ideal. This proves the Bézout property.
- 288–317. Rank r requires a rational independent matrix x and adelic GL factor a. Discriminant defaults to zero outside this predicate. A left inverse of xa comes from a⁻¹ times the embedded inverse on the left.
- 318–342. Equal column lattices give integral transition matrices U,V. Cancel B by its left inverse to prove UV=1, so Gram conjugation leaves generalized index unchanged.
- 343–374. Replace the chosen basis by any valid xa. Mapping a left inverse through a complex embedding preserves injectivity for the rational Gram determinant test.
- 375–394. Positive definiteness rules out zero rational Gram determinant. Its finite image is a unit, and conjugation by a contributes a positive square, proving positive discriminant.
- 395–423. Append representatives of the finite quotient to C. Every vector differs from its representative by a vector in the old span, proving generation of the larger module.
- 424–450. A finite-index M inside integral vectors contains its index times every coordinate vector. That scalar is adelically invertible and its matrix has finite-index span by determinant positivity.
- 451–468. Append representatives, reduce to square D, and use DU=C invertible to make D a basis. Right GL multiplication scales the square root of Gram index by [det A].
- 469–495. Pull M back by B. The left inverse forces integral coefficients and relative index is preserved. Choose a square basis A there and push forward to get BA with index [det A].
- 496–526. Passing to a finite-index submodule preserves the rational columns and changes a to aA. Consequently its rank stays r and its discriminant multiplies by the index once.
- 527–557. Both conclusions require containment and nonzero relative index. Containment in a preimage lattice is equivalent to integrality of HB. Rational η transports xa to (ηx)a.
- 558–588. Compose left inverses for rank preservation. When ηᴴη=1 its finite image cancels inside the Gram calculation, preserving discriminant as well.
- 589–619. Saturation is the column lattice of the chosen subspace basis. Its primitive H image certifies containment in the preimage lattice and its rational decomposition gives rank dim V.
- 620–647. Basis independence identifies saturated discriminant with sublatticeDiscriminant. Positivity makes the determinant a unit. The stronger lower bound one requires H-integrality to imply Gram integrality.
- 648–677. For an H-integral rank r lattice choose W=span x of dimension r. Express x in the chosen rational basis y of W to compare against the saturation.
- 678–704. A=b⁻¹Ta compares xa with yb and is integral by an integral left inverse of Hyb. Discriminants differ by [det A]. Finite-index ideals contain their index, descend to finitely generated ideals, then are principal by Bézout.
- 705–734. Pull submodules of a column lattice back to integral r-tuples and apply rank induction. For rank r lattices this bounds the sum at r+μ by idealZeta(μ)^r without claiming equality or finiteness for all μ.

## New/Spanning/RemainingTerms/Data.lean | 1–153

- 1–27. Terms retain two endpoint classes. The isotropic quotient uses min(ϱ,j). The common link in X₀ imposes both z conditions before projection.
- 28–51. classLatticeX₀ is the integral preimage. termLattice further requires the translated middle pairing to lie in M times the lattice of adjoint isotropic Gram rows.
- 52–74. commonPart intersects saturation with one term lattice, pairLattice with both. Pair discriminant uses dim commonLink, whereas linkCorank is measured in k+1. levelGauge includes M^(2 min(ϱ,j)f).
- 75–98. The bound is b^(n³f). Epsilon selection alone gives no rank certificate, so both near representatives must have it and share an agreeing reduction. termSize uses maxGauge directly.
- 99–122. nearRepresentativesOver also imposes T membership. Given any rank witness epsilon specification and uniqueness force the chosen cellRank to equal it.
- 123–153. Insert the class-coordinate Gram identity into mᴴm′. Integral class images and lattice form yield integral products, supplying the extra condition for latticeDisc ≥ 1.

## New/Spanning/RemainingTerms/OrthogonalLifts.lean | 1–505

- 1–31. Lifts over (0|v) require orthogonality to both isotropic spans. The corrected lists adjoin two positive N directions. The row indices compare products while torsion measures saturation of isotropic columns.
- 32–58. IndexNotBelow selects isotropic b ≥ j, eStarCols picks their dual vectors and lastPair selects z and γz from the two frames.
- 59–81. Lift equations prescribe zero isotropic products, link image (0|v) and dual products (1|0). The needed correction lies in A∩γA with prescribed higher coordinates.
- 82–103. Apply inverse flag interpolation to (d,0). Equal last norms kill the other z coefficient. Above ϱ the prescription is empty, so zero suffices.
- 104–127. Solve all three equations by columns. A link preimage gives the first two conditions, then choose the intersection vector for target minus current isotropic coordinates.
- 128–149. Adding the correction keeps dual coordinates zero on both sides and contributes zero middle blocks. The dual pairing now reads the prescribed coordinates.
- 150–175. Assemble solutions by a single matrix product, then split its rows to recover the lift certificates. Higher isotropic rows read exactly (1|0).
- 176–197. Restrict to the first columns. Their link and paired isotropic products vanish, killing the middle and dual blocks so the columns lie in A.
- 198–220. The z-row product vanishes through linkMatrix. This and the zero middle block annihilate the adjoint isotropic rows, proving orthogonality to both full frames.
- 221–243. The first columns pair trivially with the lift because all dual rows vanish. For the second columns retain both the perpendicular and image identities.
- 244–264. Apply the mixed link Gram formula at coefficients ½ and −½, then add the two last-vector products weighted by 1/N. This realizes linkMetric on v. listPair selects isotropic indices below j.
- 265–287. Add N only at z and γz. Define the restricted cross matrix C and match the disjoint isotropic and final indices to subframeIndices.
- 288–313. Reindex to get det C=subframeMinor. Order columns by list and swap the row halves. The added N cancels the self pairings, leaving diagonal blocks Cᴴ,C.
- 314–338. Absolute norm removes the row sign, giving squared absolute norm of the subframe minor. The next divisibility needs only inclusion of P columns in the adelic span of M.
- 339–361. Factor P through M so integral vectors in its span have lifts in the preimage lattice. Pairing isotropic lists against the moved frame yields adjoint rows for k and a zero block.
- 362–387. Pairing against the original frame gives zero and adjoint rows for k⁻¹. Torsion comparison assumes integral isotropic columns and an orthogonal quotient kernel generated inside their lattice.
- 388–414. Decompose vectors into integral kernel corrections and quotient representatives. B sends the projected lattice back into the original and covers its saturation modulo corrections, yielding torsion divisibility.
- 415–446. Require integral full frames, orthogonality to ι and adelic spanning by the selected classes. The chain enlarges selected classes first on the fixed side, then on the moved side, then saturates.
- 447–468. Orthogonality allows frame pairings on quotient classes. Pair against the moved frame to kill moved columns and project the first inclusion to selected versus full adjoint k rows.
- 469–488. The original frame instead kills fixed columns and realizes the k⁻¹ row index on the second inclusion. The earlier torsion comparison handles saturation.
- 489–505. Integrality of q and the isotropic columns supplies the last containment. Multiply relative indices along the chain. The product of both row indices and torsion divides the coefficient preimage index.

## New/Spanning/RemainingTerms/LinkLattice.lean | 1–842

- 1–32. The integral lift lattice uses the unimodular quotient by I plus two positive directions. Level lifts further require divisibility of the first isotropic coordinates by M.
- 33–61. Dual columns pair to identity with u₁ and self orthogonality puts u₁ inside the pairing kernel. This gives the hypotheses for extension there.
- 62–87. Extend u₁ by y and conjugate the dual identity to obtain a right inverse of the pairing. Rank-nullity gives the quotient dimension count.
- 88–116. classOf applies q after class conversion. Orthogonality survives arbitrary adelic changes a on u₁ by the class-coordinate Gram formula.
- 117–146. Quotient coordinates preserve products of perpendicular vectors. Restrict lift equations to the second part, the isotropic pair and last pair. Class conversion sends selected columns to the translated list.
- 147–171. Decompose t into kernel correction plus Bqt. Combining lifts with coefficients (−alt,1) realizes Bqt and leaves the link image v unchanged.
- 172–198. Integral class-coordinate kernel columns still have only first-block entries. Use those integral entries and zero moved coefficients for an isotropic-pair combination.
- 199–220. This gives kernel containment for any finite k. In quotient coordinates the positive correction is N⁻¹J₀ppᴴJ₀ for p the two last classes.
- 221–241. Factor the correction through the last classes and apply the quotient Gram formula three times. This transfers the rational corrected Gram identity to finite adeles.
- 242–267. Jacobi requires primitive lift classes after e, integral translated frame pair and the quotient dimension equation. Its index is that of integral coefficients inside the preimage lattice of the selected classes F.
- 268–293. Transfer all list products to quotient coordinates. The corrected determinant index equals (N^(2f) minorNorm)² by the subframe identity and is nonzero. The quotient form is unimodular.
- 294–315. Jacobi gives both span and determinant conclusions. Factor out e and cancel [N]²=N^(4f), leaving linkDiscSq times the squared preimage index equal to minorNorm².
- 316–340. All isotropic classes pair trivially with the scaled lift classes and thus belong to span F. The next estimate replaces the preimage index by its three-factor divisor.
- 341–367. For an integral block and cell rank choose an orthogonal lift and extend its kernel columns. Class conversion preserves a left inverse via the class basis.
- 368–392. Transport orthogonality to get an integral quotient basis. Lift representatives preserve v, so its left inverse supplies one on the classes. Choose e by the preimage lattice to make them primitive.
- 393–419. Count link columns and complementary index sets to verify Jacobi dimension. Obtain the three-factor divisor by frame orthogonality and kernel containment. Positive minorNorm excludes zero preimage index.
- 420–439. The divisor w is therefore nonzero and bounded by that index. Combining quotient representatives with e gives integral lifts and linkDiscSq·w² ≤ minorNorm².
- 440–468. Choosing any rational link basis removes basis dependence from the finiteness argument. Nonzero product implies each forward and inverse row index is positive.
- 469–490. Torsion is also positive. In maxGauge divide the maximum containing positive N^f minorNorm by the two positive row indices only.
- 491–514. HasLevelLifts adds integrality of the first class-coordinate rows after M⁻¹ scaling to the perpendicular lift conditions. Forgetting this yields integral lifts.
- 515–540. Multiply adelic coefficients on the right by integral V to preserve both integrality conditions. Column selection restricts the same witnesses.
- 541–566. For L′≤L of nonzero finite index compare level-scaled chains. Scaling by the idele preserves relative index, and integrality keeps each scaled lattice inside its original.
- 567–589. Factor the same total index along both chains and cancel [L:L′]. The intersection index formula removes a redundant containment, then comap converts the index into an image index.
- 590–613. For the adjoint isotropic-row span use the finite-index sublattice generated by a<j, justified by row index positivity.
- 614–642. Multiplication by M on integral coefficient tuples has index M^(2 min(ϱ,j)f). Mapping by selected rows gives divisibility for their span, unchanged on the full row lattice.
- 643–670. Subtract u₁ times the higher rows of a kernel vector. The residual vanishes there and retains zero adjoint products, so padded leading rows give the same zeros.
- 671–696. The adjoint inverse of the padded matrix restricts to a left inverse, forcing zero residual. Thus matching products modulo M allows correction in the intersection.
- 697–723. Choose integral ω per column with matching products. The first block minus Mω lies in the adjoint kernel, hence is a combination of u₁, supported in the class isotropic block.
- 724–749. Append u₁ to the rational columns and subtract those coefficients. The new first block is Mω, other blocks remain integral, and the link image is unchanged.
- 750–774. For integral m impose Pmx ∈ M colLattice P on integral x. Its index equals the relative index on the image and divides the level power by row-span containment.
- 775–801. Nonzero M makes that index finite. Choose integral B generating the kernel of this congruence and identify [det B] with its index. The sought discriminant estimate retains squared torsion.
- 802–822. Start with integral lifts and apply B to their first rows. The column criterion produces level lifts for eB, with linkDiscSq multiplied by [det B]².
- 823–842. Bound [det B] by G=M^(2 min(ϱ,j)f), divide by the nonzero row product squared and insert the original estimate. This yields torsion² linkDiscSq ≤ (G minorGauge/N^f)².

## New/Spanning/RemainingTerms/FramesOverLattice.lean | 1–608

- 1–31. With rank and frame Gram fixed the sorting data are a lift of a small lattice, definite coordinates and isotropic coordinates. Shared vectors use the padded leading adjugate.
- 32–60. Convert cardinality to the sum of constant one. Colour by a map with bounded range or by families of vectors in K′ modulo K, requiring finite relative index.
- 61–91. The family costs [K′:K′∩K]^|ι|. Absorb packing radii by increasing powers of b. A move fixes the frame and composes as a term over trivial reduction.
- 92–122. Cell stability preserves rank under moves. IsFrameSet fixes the first class, allows varying residue and terminal class and requires separation after any two moves. Subsets inherit this.
- 123–153. A block witness gives integral products. Pack the flattened n² entries bounded by b^(134n) at each embedding to obtain b^(270n³f) product matrices.
- 154–183. There are ≤ b^(2f) ranks. For shared-vector integrality use the subring cut out by finite integrality and the integral padded leading matrix.
- 184–209. Class conversion leaves isotropic rows fixed, hence integral. Multiply by the integral adjugate or take zero. Pack shared entries of size b^(182n²).
- 210–230. The dimension 2ϱnf and enlarged radius b^(183n²) give b^(366n⁴f) shared matrices. The last move needs equal products, shared data and X₀ parts.
- 231–261. First rows of the translated difference equal the embedded rational difference ξ. Congruence modulo the nonzero frame modulus yields integrality of its inverse times ξ.
- 262–289. Invoke frame matching on that quotient. For a nonempty family with one moved X₀ part choose a reference term to obtain integral Z and the nonzero minor.
- 290–313. Moves preserve products, shared vectors and block integrality. Congruent moved rows allow another move matching frames. Separation then identifies the terms.
- 314–343. Each row colour has at most one term per full tuple, costing [d]^(nϱ) with d=M det(YYᴴ). Dropping fixed shared vectors requires the packing factor.
- 344–369. Colour by shared matrices and apply the row bound on each fibre. The definite round adds [Mδ]^(ln) when moved pairings with r independent columns agree and r+l=k.
- 370–394. The padded determinant gives integral Mδ. Equal pairings force X₀ differences perpendicular to y, and equal moved Gram plus block membership gives complement-lattice membership.
- 395–422. Its index modulo Mδ is [Mδ]^l. Colour n columns, then use containment in the class lattice and rank-preserving moves to align each X₀ part to one reference.
- 423–447. Compose the moves and apply the isotropic estimate. For an underlying lattice ya require inclusion in both the class lattice and every term lattice.
- 448–474. Choose lifts and colour their integral rows modulo the transposed Gram lattice. The index is positive disc(L)². Congruence lets a move reproduce the reference pairing with y.
- 475–501. Feed the aligned pairings into the definite bound. For fixed rank and products, disc(L) ≤ b^(n³f) implies its square is bounded by b^(2n³f).
- 502–527. Nonzero minor and M define both principal ideles. Nearness bounds both indices by the same b^(2n³f), yielding exponent (366n⁴+2n³(ϱ+ln+nϱ))f.
- 528–554. Choose a rank for each member and a rational-adelic basis for L. Within one rank colour by frame products and invoke the fixed-matrix estimate.
- 555–581. Multiply rank and product counts into the three-round estimate and dominate the exponent by 2000n⁶(l+1)f. The specialization fixes a label in the reduced Bessel image.
- 582–608. Extract nearness, block and rank witnesses from IsNearTermAt. Its fixed-label uniqueness after moves supplies separation and hence the frame-set bound for all such pairs containing L.

## New/Spanning/RemainingTerms/LatticesOfCorank.lean | 1–828

- 1–31. Sum disc(L)^−k under rank and size constraints. Here the prose calls piN π̄, unlike Setup’s π. The formal modulus throughout is S.piN itself.
- 32–58. Each class occurs among translates for some base point, making its weight finite. Lift to nonnegative reals and form the double-coset invariant defect b−f.
- 59–83. Openness gives smoothness. The translate sum of the defect is nonnegative, and class-integral translation invariance plus the source-level sum formula bounds the class mean.
- 84–112. Test congruence of inverse k₀ rows on integral columns of y′. This puts y⁻¹y′ in the pullback of the lattice stabilizer, detecting equality of cosets.
- 113–142. Count bounded rank r lattices inside uÔ^κ, described by integrality under u⁻¹. The plan is to average vanishing rows before summing finite-index sublattices and saturations.
- 143–166. RowVanishesModPiN tests the k₀ entry of y⁻¹u⁻¹ on every lattice vector. Gate the inverse-discriminant weight by this test and index rows by the standard-level quotient.
- 167–191. If c.out=ηuy, the inverse rational action H moves L. Factor class coordinates as middle inclusion after y⁻¹u⁻¹H.
- 192–219. Middle inclusion integrality gives both integral vectors and divisibility at k₀. Undo integral y⁻¹ for unimodular containment. The weight comparison uses H unitary.
- 220–241. A left inverse makes the lattice map injective. Rank, discriminant and cutoff are preserved, with the indicator equal to one, so enlarge to the whole unimodular sum.
- 242–262. Decompose the chosen translate representative via double cosets. The source-level factor maps into K(M), hence K, allowing it to be absorbed into y without leaving φ.
- 263–286. Squaring and using ππ̄=N with star invariance gives [piN]=N^f by positivity. Membership in d times integral vectors is checked by d⁻¹ scaling.
- 287–311. For z=d⁻¹(v−w), cancel invertible A to see z on the first basis columns is integral. Complementary congruence controls the rest. Multiply by integral U⁻¹ to recover z.
- 312–338. Extend primitive m to an integral basis U. Divide row values on mA by d and record complementary values, both integral by the vanishing and basis assumptions.
- 339–362. Colour divided values modulo rows of A, costing [det A]. Within each class the remaining l values modulo d cost [d]^l. Joint congruence forces equality by hypothesis.
- 363–386. Specialize to inverse k₀ rows of representatives and the primitive matrix u⁻¹m of a saturation. The tested lattice has basis mA with A integral and adelically invertible.
- 387–406. Evaluate vanishing on individual columns and assemble a divisible vector. Congruent rows give equal cosets. The form count is [det A](N^f)^l.
- 407–436. For any lattice in the unimodular one, choose V and integral A in its saturated coordinates. Its discriminant is that of V times [det A].
- 437–465. Primitivity gives a left inverse and identifies [det A] with finite index i. For d,i ≥ 1, di ≤ H and r ≤ k, exchange i(di)^−k for H^(μ+2)d^(−k−1)i^(−r−μ) as an upper bound.
- 466–491. Unitarity gives integral Gram matrices of vectors made integral by u⁻¹, hence d ≥ 1. subspaceDiscWeight vanishes outside codimension l.
- 492–518. Rewrite the finite indicator sum as the count of vanishing cosets times disc(L)^−k. The per-lattice comparison selects a saturation and splits the weight by its index.
- 519–543. Use at most i(N^f)^l rows and di ≤ discriminantBound. The lower bounds on d and i justify the exponent comparison at r=dim V.
- 544–562. Move nonnegative products under ofReal and convert the positive natural index inverse to extended reals. The codimension equation activates the subspace weight.
- 563–583. At μ=2ϱ+4 the degree constraint bounds ideal zeta by two. Rank ≤ k and the finite-index sum lemma give total sublattice weight ≤2^k per saturation.
- 584–607. The target sum over forms and lattices includes H^(2ϱ+6), (N^f)^l and the separate height and index factors. Sort using the saturation chosen for each lattice.
- 608–635. The dependent pair (V,M) retains the original lattice as second component, hence sorting is injective. Exchange finite and extended sums and enlarge to all such pairs.
- 636–665. Sum first over sublattices at cost 2^k. Restrict the remaining weight to codimension l and use the Siegel height sum. Positivity of b yields nonnegative τ.
- 666–694. Bound 2+n³(2ϱ+6) by 8n⁹ then 10⁵n⁹. As k ≤ f and b ≥ 2, the factor 2^k costs at most b^f.
- 695–719. Thus b^f H^(2ϱ+6)2^k ≤ τ. For the remaining factor compare thousandth powers and use large k to get 60000n+k+1 ≤ 250k.
- 720–746. Apply N ≤ b^(60n) and (200fk rd)^1000 ≤ b to obtain N^f(200fk rd)^(f(k+1)) ≤ τ. Combine with the size factor for each l.
- 747–773. Clear positive b^f and regroup as one copy of the cutoff estimate and l copies of the root-discriminant estimate. The resulting translate sum bound is τ^(l+1)/b^f.
- 774–799. The admissible relative-index lower bound (N^k/b)^f is positive, giving a finite quotient. Apply the translate mean lemma with representatives and choose η,y per coset.
- 800–828. Move each lattice sum into the row-restricted unimodular sum, apply the combined bound and extract (N^k/b)^f. Comparison to the coset count gives #Classes·τ^(l+1)/N^(kf).

## New/Spanning/RemainingTerms/LinkVectors.lean | 1–466

- 1–25. The two positive-space vectors test both z directions. Their dual integrality for the integral lift image also applies to level lifts. Proportionality at zero discriminant assumes a cell rank.
- 26–55. Order linkVectors as z⁺, Υ⁻¹z⁺ and lastFramePair as kz,z. The exchanged order reflects the source projection.
- 56–81. Pairing the first column reads N times the z coordinate. Applying Υ to both arguments for the second reads N times the transformed z coordinate.
- 82–109. Their joint kernel is the included linkedX₀. Move γ across the split Gram to see that full-frame orthogonality kills the dual and z coordinates after γ⁻¹.
- 110–138. The target z value is the lift’s original z coordinate. Because the rational z weight is −N, the link pairings are negatives of the γz,z pairings in that order.
- 139–161. Integral k and unimodular lattice Gram make both last-frame forms integral. A block witness supplies such k for an integral perpendicular lift.
- 162–184. Transport the last two products through the class coordinates to obtain integral positive pairings. Integrality of a+v splits into integral isotropic coefficients and v in classLatticeX₀.
- 185–210. A rational level lift mapping to (v,0) with v linked has vanishing original z by the target condition, while perpendicularity removes both dual blocks.
- 211–231. Recover a+v directly. Conversely full moved-frame orthogonality gives zero inverse z and dual part. M-divisibility ensures a integral and the original zero z gives linked membership.
- 232–255. With cell rank and zero discriminant, linkedX₀ is all X₀. Pairing against every coordinate kills the definite part of Υ⁻¹z⁺, proving proportionality.
- 256–281. Its scalar has norm one by isometry, giving the zero branch of the discriminant identity. The nonzero branch forces top rank.
- 282–310. The last adjugate column and frame image formula give z component u=−ND_ϱ/det Z. Substitution yields termDisc=|D_j|²(1−ūu). Gram computation uses the same component.
- 311–342. Diagonals N and off-diagonals Nu,Nū give det Gram·|D_j|²=N²termDisc. Take absolute values at each embedding and divide by the nonvanishing minor.
- 343–368. Nonzero discriminant gives invertible Gram and independent vectors. For the product over embeddings the top-rank row indices disappear.
- 369–393. Express minorGauge as the product of squared minor moduli divided by N^f. Multiplication gives Gram determinant product N^f termDiscNorm/minorGauge for any classes.
- 394–415. zFormIndex reverses the two indices injectively. Invert the source equivalence on the negatives to produce two actual link columns.
- 416–441. For link arguments linkMetric reduces to the source form, yielding the negative reindexed positive pairing. Column-span inclusion places each test column in the link.
- 442–466. Substitute Υ(source)=target and check both cases to obtain the z-row block matrix. Applying the same pairing identity to the distinguished columns cancels both negatives and reindexes the Gram.

## New/Spanning/RemainingTerms/Cut.lean | 1–707

- 1–30. Split the level lift lattice first along the link intersection, then along both z kernels. The z cut costs a principal Gram minor. Mixed linkForm/M integrality concerns terms in the same residue block.
- 31–55. linkDiscSq combines the rational metric Gram and adelic basis. For the z test compare rational combinations with their class images at the translated isometry.
- 56–78. Both z rows come from the last columns of the frame pair, so class transport preserves their products. Restricting to the isotropic pair transfers zero products as well.
- 79–103. The first link half is the middle block of tw. If its z entry vanishes, block diagonal class conversion acts on the remaining p by classCoordX₀.
- 104–130. For orthogonal rational families m,y, choose integral GL change V making fV upper block triangular via primitivity of the transformed inverse problem.
- 131–150. The blocks ma and mz+yv inherit level lifts. The shear contributes nothing to the determinant. Integral V has index one, and orthogonality factors the Gram determinant and thus linkDiscSq.
- 151–177. A selected minor of z products must be an adelic unit. For x ≤ meetNorm with x ≠ 1 both rows must occur bijectively. Represent the values on integral class lifts.
- 178–197. Identify selected rows inside full frame products. For x=1 integrality gives index at least one. Otherwise zero isotropic products and agreement give the stronger meeting-place divisibility estimate.
- 198–225. For r ≤ 1+(j−ϱ) using truncated subtraction, the empty Gram minor is one and a singleton gives N, of absolute norm N^(2f).
- 226–243. At rank two the selection is bijective and j is top. Multiplying the full Gram norm by minorNorm² gives termDiscNorm² via cancellation of nonzero leading minor factors.
- 244–264. On a family y in the link require the z matrix left invertible and matching z values on integrally liftable w. The bound compares x² minorNorm² against linkDiscSq times the squared maximum.
- 265–290. Choose nondegenerately pairing rows by independence, with no repeats by the determinant test. The corresponding linkVectorPairs represent these rows and have a reindexed positive Gram.
- 291–310. The unit-conditional index estimate feeds determinant Liouville with adelic factors 1,v. Multiply by minorNorm² and apply the principal-minor bound using nonnegativity.
- 311–330. Compute the term lattice index inside the saturation by comap to the frame pairing image, relative to M times the adjoint isotropic-row lattice.
- 331–352. With both z forms zero the first half remains z-free after adelic multiplication. Isotropy equates the two reduced Grams so the link metric becomes the ordinary first κ Gram.
- 353–383. For independent m in this kernel the projected matrix p has nonzero Gram determinant, hence a left inverse. The desired lattice intersects the saturation of span p with the term lattice.
- 384–406. Rewrite linkDiscSq using the projected Gram. Class lifts transfer isotropic products and z values, giving class-coordinate integrality of pa from the middle rows.
- 407–430. Vanishing z products makes the middle pairing equal to the negative first-block contribution. Divide that block by M integrally to witness membership in the scaled row lattice.
- 431–454. The discriminant-index bound gives finite index in the saturation and hence full rank. Multiplying the saturated discriminant by this index yields the claimed squared upper bound. LinkSplitting stores a complement.
- 455–483. Require independence modulo the intersection, joint spanning, lifts after a shear and a full commonPart. The bound includes torsion, its common discriminant, x and the complement’s squared discriminant.
- 484–513. The linkedX₀ dimension estimate bounds the intersection excess over commonLink by one below top or two at top. At top and zero link corank, containment forces excess exactly two.
- 514–542. Kernel extension column counts equal span dimension. The splitting theorem permits x ≠ 1 only at top with zero link corank, under agreement and x ≤ meetNorm.
- 543–565. Choose m spanning the common z kernel, then extend orthogonally by u to the intersection and by y to the first link, using nondegenerate restricted Grams.
- 566–590. Apply the level lift estimate and split twice. Projection of m gives commonLink, so its lattice controls commonPart. The dimension equations identify the width of y with linkCorank.
- 591–618. The z rows are injective on u modulo m and ignore its shear. Its width is two for x ≠ 1. Apply the z bound and retain the sheared y lifts in the splitting.
- 619–638. Multiply through by positive minorNorm². Bound the common and z pieces, recombine both discriminant products and insert the level estimate. Gauge formulas cancel the normalization.
- 639–663. For equal block terms write k for the translated γγ′⁻¹ and n,n′ for integral lifts. The required form is the doubled difference divided by M.
- 664–685. The quotient term has trivial reduction, so (k−1)/M is integral. The rational mixed Gram splits into two terms. Class conversion transports the form and conjugates γγ′⁻¹ to k.
- 686–707. Embed and multiply by the lift coefficients to obtain −nᴴJ((k−1)/M)n′. All factors are integral, without requiring level lifts or character agreement.

## New/Spanning/RemainingTerms/Gain.lean | 1–921

- 1–29. The gain separates the congruence on link complements, the common z cut and the cost of intersecting term lattices. The last step spends the other term’s torsion index.
- 30–55. The residue s is fixed after class translation. Both commonLink and linkCorank are symmetric by swapping the infimum of the two links.
- 56–80. Both links have dimension k+1, so zero corank forces their equality. Compare linkedX₀ against the intersection to bound commonLink codimension by corank plus the top-rank indicator.
- 81–110. Equal links force equal linkedX₀ dimensions and hence equivalent termDisc vanishing under both cell assumptions. A scalar of constant modulus r scales the determinant norm by r^(2if).
- 111–138. At each place positiveGram is positive definite since N is positive. For equal Grams of b,b′, subtract the difference Gram from four times the common Gram to get the sum Gram.
- 139–159. Both new Grams are semidefinite. Ostrowski–Taussky bounds the determinant at each place by 2^i times that of twice the Gram. Squared moduli and scaling give 4^(2if).
- 160–184. sourceCols combines the first X₀ coordinate with the second z scalar. For columns in one link the entrywise pairing identifies its linkMetric Gram with this positive source Gram.
- 185–205. For mixed links, transport the second target back by the first isometry. Subtracting this pullback from the second source converts linkForm products into positiveGram products.
- 206–231. Assume nonsingular mixed pairing and integrality after dividing by M with both adelic bases. Pulling b back through the relative link isometry preserves its whole Gram.
- 232–251. Pair a/M with b−ub. The scaled determinant stays nonzero since M is prime. The integral determinant index and positive form allow the Liouville lower bound.
- 252–267. Substitute both linkMetric identities, the M⁻² scaling of the first Gram and the difference bound for the second. The resulting factor is (2/M)^(4if) against both squared discriminants.
- 268–296. A right kernel vector would produce y′t orthogonal to y and to the intersection columns m by isotropy. Self-orthogonality of the spanned link then forces membership in both, contradicting quotient independence.
- 297–320. Move adelic coefficients outside the embedded scaled Gram. The congruence estimate applies to opposite splittings of equal width over a single residue block, independently of x and x′.
- 321–344. All three terms involving common columns vanish in the expanded sheared pairing by link isotropy. Integral lifts give integrality of the remaining scaled product and the complement determinant test applies.
- 345–372. Prime M and positive maxGauge give positive levelGauge. The next estimate keeps both torsion indices multiplying the commonPart discriminants and allows the meet factor only at equal top links.
- 373–397. Set X=x for top j and zero corank and one otherwise. The latter is always within meetNorm. If X differs from one, the two links must coincide.
- 398–421. Transfer nonvanishing to j′ and reverse corank by symmetry. Choose both splittings with X and a single complement width, then apply the common-block congruence lower bound.
- 422–445. Square the proposed bound using gauge positivity, insert the complement lower bound, and regroup to use each splitting estimate. For the index proof separate isotropic and middle contributions to frame products.
- 446–469. splitGram sends (a,m,0) to (0,Tm,a), yielding the adjoint row and middle terms. For v common seek (γ′γ⁻¹−1)t in the second isotropic pair span under first-frame orthogonality.
- 470–491. Dual and z vanishing put t in framePerp. Lift v there for γ′ as well. The two inverse images have equal X₀ parts by agreement of the link isometries on v.
- 492–510. Both t′−t and γ⁻¹t−γ′⁻¹t′ lie in A by coordinate tests. Their sum after moving the latter by γ′ proves the claimed span membership.
- 511–530. For P built from A and common columns, take Q the first frame pairing matrix. Resolving identity as ye+bQ with y a kernel basis isolates the columns needing the span test.
- 531–556. Each Py column has the required shape and vanishing Q product. Factor its displacement through the second frame pair. Multiplication by e and addition of the residual Q term give W,Z.
- 557–579. Same-class translation intertwines classCoord with the rational action by cancellation. Seek the adelic span statement for a saturated common vector with first-frame orthogonality in class coordinates.
- 580–601. Use a rational basis p with adelic coefficient matrix e for the saturation. Writing y in the resulting P coordinates makes its coefficient vector annihilated by the embedded Q.
- 602–620. Intertwining moves the displacement across P. The ZQ term drops out, and class transport of the second isotropic frame pair supplies an explicit preimage.
- 621–645. The image of commonPart under the second middle pairing is bounded by the sum of M-scaled products from the integral saturated second pair span and the adjoint isotropic rows.
- 646–667. The first lattice product condition gives integral a realizing those products. Subtract Ma in the first block to form integral y orthogonal to the first translated frame.
- 668–687. The relative element m reduces to one and takes the first frame to the second isometrically. Thus my is orthogonal there and w=−(m−1)y/M is integral in the second pair span.
- 688–711. Products of Mw equal those of y on that frame. Restoring Ma establishes the sum containment. Reassociate intersections to write pairLattice as commonPart intersected with the second term lattice.
- 712–733. Reduce the index by the pairing comap using containment in the class preimage lattice. The image bound enables divisibility once pair columns satisfy the scaled row condition, immediate for the e columns.
- 734–755. The moved isotropic columns pair to zero with their own frame by isometry. Thus the pair index divides the opposite torsion index. Fullness also needs finite index and a full commonPart.
- 756–779. At x=1 the splitting gives commonPart full rank. Positive opposite torsion makes the dividing index nonzero and bounded, so the finite-index discriminant identity gives the one-sided estimate.
- 780–804. For agreeing blocks and both cell ranks, the full pair lattice sits inside the class preimage lattice. Its saturated discriminant and integral basis-change index are each at least one.
- 805–825. Pair lattice and discriminant are symmetric. The gain is stated squared, keeping x on the left at top and zero corank, so x=0 also makes sense without division.
- 826–856. Apply both one-sided bounds and symmetry. Pair discriminant nonnegativity licenses multiplication. Rearranging the exchanged torsion factors recovers the congruence-and-cut bound with X².
- 857–883. For a near term under admissibility, multiply the pointwise squared leading-minor bounds over the f places. Dividing by the normalizing power of N cannot increase the bound b^(270n²f).
- 884–900. Both row indices are at least one. Use N ≤ b^(60n) and the termDiscNorm estimate to bound the larger numerator, then drop the index denominator.
- 901–921. The M bound adds at most 46nf to the exponent. Together with 60nf and 270n²f this fits n³f by the admissible 376n² inequality, proving the levelGauge cap.

## New/Spanning/RemainingTerms/Count.lean | 1–214

- 1–26. Sort chosen near pairs over agreeing blocks by the reduced Bessel component and the actual common lattice. Its corank l is measured inside X₀, distinct from linkCorank.
- 27–48. Choose one equal-weight related target per index. Regroup the nonnegative extended sum by choice fibres and bound each constant-weight fibre by the larger relation fibre’s encard.
- 49–75. For l ≤ n³, replace l+1 by 2n³ to absorb the doubled exponent into 10⁵n⁹f. IsLabelledPair records both term conditions, common lattice containments and exact rank.
- 76–98. Extract s and take its subgroup component. Both terms witness this same label, infimum projections give the three inclusions, and agreement with both cell witnesses gives rank.
- 99–124. Restrict separately to bounded class lattices of rank r and to bounded near pairs with common dimension plus l equal to k. The proposed sum uses inverse kth powers.
- 125–148. Encode a dependent pair by two terms both carrying c′, preserving injectivity. Replace the outer finite class sum by a sigma tsum and relate pairs to products of two term sets.
- 149–166. Rank cancellation lets the actual pair lattice witness equal weight for its chosen label. For an arbitrary target, apply the single-term bound with its prescribed rank, containment and discriminant.
- 167–186. Injectivity bounds the fibre by the product cardinality. Absorb twice the exponent into tailScale and sum the target weights over the finite labels. The final count sums over c too.
- 187–214. Above k the rank equation makes the sets empty. Otherwise take r=k−l, apply the class lattice sum and combine the extra tailScale with its l+1 power, retaining the N^(kf) denominator.

## New/Spanning/RemainingTerms/Denominators.lean | 1–246

- 1–32. The selected subframe includes z_N even below top rank. The overview cites subframeMinor_ne_zero for perfect pairing. This file directly establishes quotient independence and spanning, stopping short of that separate determinant result.
- 33–59. Rewrite a supported column combination by restricting the finite sum. The quotient criterion assumes I inside the full span, trivial supported relations modulo I, and arbitrary omitted coefficients attainable in I.
- 60–79. Extend a quotient relation by zero to invoke triviality. Conversely subtract a combination landing in I with identical omitted coordinates. The remainder lies in the selected column span.
- 80–100. For a shared frame vector the first j products vanish. At top, nonzero termDisc forces disjoint frame spans. Below top all possible products are supported at the final index.
- 101–116. If the coefficients vanish from j onward and the products vanish before j, paddedLeading annihilates the vector. Its determinant is the assumed nonzero leading minor.
- 117–140. Membership in A ∩ γA provides both shared coordinates and a representation with zero top coefficient. Injectivity of frameImage γ forces that coefficient to vanish, completing the padded test.
- 141–170. At top there are no omitted indices. Otherwise termDisc vanishes, so the assumed flag decomposition lets one clear the top coordinate and subtract a flag combination preserving all omitted entries.
- 171–184. Applying γ⁻¹ to the identity-frame combination interchanges the two isotropic conditions for γ and γ⁻¹. The coefficient list is unchanged.
- 185–200. Apply the general quotient criterion with the moved flag sum and supported relation test. The γ-frame basis needs only the cell hypothesis beyond the base field and shape data.
- 201–221. For the identity frame, obtain independence using the inverse cell theorem and transport of common isotropic membership. This invocation uses the primitive 5040th root assumption. Use the identity flag sum for spanning.
- 222–246. Combine both basis statements under the root assumption. Each asserts linear independence after mkQ and equality of the selected span joined with commonIsotropic to the corresponding full frame span.
