## Lib/Weil/MixedModel/AdaptedSplitting.lean | 1–337

- 1–29. The overview connects adapted hyperbolic frames to Hom slices and to removal of planes in stages.
- 30–55. Rational and adelic frames use dual coordinate maps. Selecting columns restricts their Gram matrix on both axes by definition.
- 56–78. Take l and k from opposite identity blocks. Block multiplication establishes isotropy and duality, with the empty summand giving the remaining Gram identity.
- 79–106. Base adaptation requires orthonormal columns at infinity and integral finite entries. Identity columns split the hyperbolic sum over V.
- 107–132. The inverse hyperbolic point and identity give the adapted diagonal frame for removePlanes. Fix a source splitting A and target T.
- 133–158. Use (x⁻¹)ᴴ ⊗ 1 for the Hom basis. Kronecker multiplication yields the three coordinate blocks and its inverse adjoint transforms the vectorized slice argument.
- 159–178. Evaluation commutes with adjoints and tensor products, giving Gram product MᴴM ⊗ (BᴴB)ᵀ. Finite integrality survives conjugation and multiplication.
- 179–199. Express the induced frame using a reordering of 1 ⊗ conjugate F. Source signs act on rows, with target and residual signs on columns.
- 200–222. Check all three blocks by entries. Injectivity of the column permutation and adaptation of the diagonal signs finish the Hom argument.
- 223–249. Exchanging k and l permutes columns. State integrality of kAdelic and lCoord over the preimage of integral finite adeles.
- 250–277. Select k columns and conjugate to obtain lCoord up to signs. Reindex both isotropic blocks along Unit ≃ p and use their restricted Gram matrix to preserve adaptation and i.
- 278–305. For n₁ ⊕ q ≃ p regroup the columns into two hyperbolic stages. The nested Gram identity and cardinal equality construct the first splitting.
- 306–319. The q-plane base point changes the middle block and preserves adaptation. Composition with removePlanes recovers reindexed k and unchanged i.
- 320–337. For general composition multiply the outer frame by the diagonal of identity and the inner frame, then permute columns to group the isotropic pairs.

## Lib/Weil/Periods/Grading.lean | 1–940

- 1–30. The grading pairs opposite string indices and leaves X at grade zero. The overview introduces the Bessel projection and the discrete series kernel transported by a frame.
- 31–58. The two adjoint products yield shifts under different assumptions. Background fixes rational points, adelic signs and the large gap normalization of formal degree.
- 59–86. In rational coordinates reindex a block diagonal matrix via the grading equivalences. The Gram matrix has identity on X and antidiagonal ones except −N at the string midpoint.
- 87–110. Conjugation by the point defines the matrix homomorphism. Grading stores the index equivalence, Gram equality and two nonzero conjugation-fixed constants N and c.
- 111–135. Set grades to zero on X and s−1−2a on string index a. Pull back unitriangular matrices for negated grades.
- 136–159. Reindex the unitary direct sum of h and identity to obtain inclX. Bessel membership fixes entries on nonnegative string columns through their grade.
- 160–184. For each intermediate index either the original column condition applies or that index has positive grade and lies on the string. Intersect with Γ for rational Bessel points.
- 185–211. Define degree ≥d by vanishing whenever the target grade is below the source grade plus d.
- 212–235. In a product entry below the sum of degrees, each summand has a zero factor. Conjugation preserves the adelic matrix embedding and rationality tests entries against the range of E.
- 236–257. The standard point gives the usual adelic matrix. Unipotent membership means degree ≥1 for the difference from identity.
- 258–282. Odd s makes every grade even, strengthening the bound to two. A threshold of one on X excludes its columns from the Bessel test. The block inclusion passes the test.
- 283–303. Strict raising gives containment in Bessel. Prescribed continuous entries persist on the closure. The block formula gives continuous inclusion.
- 304–326. Rationality of the X block and the remaining zero or one entries puts rational inclusions in ratBessel. Introduce string reversal.
- 327–350. Reverse the string while fixing X. T annihilates X and preserves the string number where present, with parity and position determining factors of c and −N.
- 351–379. Partial agreement tests lowering entries on positive inputs. Nonnegative rational maps form an additive subgroup. The shift advances one index with factors −Nc at grade zero, −Nc² at one and c elsewhere.
- 380–408. The form adjoint is J⁻¹yᴴJ′. Hermitian symmetry and cancellation of mapped Gram inverses give involutivity.
- 409–431. Taking the form adjoint converts unitary left multiplication to right multiplication by the inverse. Reversal negates grades and selects the sole contributing Gram entry.
- 432–448. Row multiplication also selects the reversed index. Inverting the Gram matrix replaces N by N⁻¹ since the two middle factors multiply to one.
- 449–472. The adjoint entry conjugates y at reversed, exchanged indices and includes both Gram factors. Extend the Bessel test to any pair involving the string with row grade at most column grade.
- 473–493. Apply the original test to g or to g⁻¹ at reversed indices. Taking the adjoint of g⁻¹−1 transfers the latter vanishing back.
- 494–519. A strictly lowering pair cannot lie wholly in X, so Bessel elements have degree ≥0. The restricted Gram matrix gives the standard form used for the X block.
- 520–541. Entries from X to nonpositive string grades vanish. Dual grades are opposite, so string contributions disappear when restricting the unitary equation to X.
- 542–562. In a product through a string index, departure from X requires positive grade and return requires negative grade. This proves multiplicativity for the unitary block projection.
- 563–589. Read the projection by submatrix to obtain continuity and the section identity. The extra condition defining its unipotent kernel is identity on the X block.
- 590–617. Removing the included projection on the right leaves a unipotent. Submatrix entries preserve rationality, completing the continuous split projection statement.
- 618–641. Take that unipotent factor and the projection to write every Bessel element as n inclX(a). Introduce the finite coordinates of the splitting.
- 642–663. Conjugate finite points by x_f. Projection onto finite adeles commutes with the rational coordinate matrix product.
- 664–688. At (1,g) the infinite part reduces to xx⁻¹. Projecting the point Gram identity gives x_fᴴJx_f=1. Pull Bessel back along the finite inclusion.
- 689–707. Take the finite component of inclX. Its rational matrix is diag(h,1), and comparing both components proves compatibility with finite inclusion.
- 708–734. Projecting prescribed entries gives finite Bessel membership. The finite subgroup is closed by continuous preimage. Introduce transport of c_λ to U(J).
- 735–756. A sign frame p satisfies pᴴJp=diag ε. Inverse conjugation gives a topological group isomorphism to the sign group.
- 757–776. Pull back the continuous coefficient by the frame. For a Hermitian involution the form scaling is one, so the Haar measure and integrals transport exactly.
- 777–796. For nonempty indices and large gap pull back the kernel of −l. Measure preservation transfers integrability and convolution, giving formal degree times the desired coefficient.
- 797–820. On strings of lengths s and s−1 equal indices differ by one grade. This gives degree ≥−1 for T and sets up invariance modulo nonnegative maps.
- 821–843. Both ends of every nonzero T entry are string indices. Bessel differences raise there, making (δ−1)T and T(g−1) nonnegative. Multiply the former by degree-zero-or-higher g and add.
- 844–868. Reversal turns matching indices into a=b+1 for T†. Conjugation fixes c and N, so the rational coefficients reduce to parity and midpoint cases.
- 869–897. For T†T multiply the two scalar factors and collapse the block product to the intermediate index b. The last input has no intermediate index and maps to zero.
- 898–922. For TT† substitute the common c and retain b+1 in the sum. The factor identity now uses the shorter length s−1.
- 923–940. Package T†T as the source shift unconditionally for consecutive lengths and TT† as the target shift assuming equal generic constants.

## Lib/Weil/Periods/PointLattice.lean | 1–467

- 1–27. The finite frame gives a self-dual lattice. String intersection and projection are mutual duals. Equal intersections imply an X-unitary relation given a primitive 5040th root.
- 28–51. The background cites lattice duality and Witt extension. A scalar inclusion between submodules reduces to testing each input vector.
- 52–71. For left-invertible P detecting integral coordinates both ways, choose b making Pb primitive. Testing basis vectors and columns of b proves integrality of P and b, so bL left-inverts P.
- 72–97. Define the lattice by integral inverse-frame coordinates and the finite Hermitian form by J. Frame images detect integral vectors and the frame Gram matrix is identity.
- 98–118. The inverse frame recovers J. Write the pairing as a standard coordinate dot product to obtain Hermitian symmetry and transfer conjugated scalars.
- 119–135. Integral coordinates give integral pairings. Testing each frame column proves the converse. Acting by g preserves coordinates when the point changes from x to gx.
- 136–155. Lattice inclusion tests integrality of x⁻¹x′ by columns. Inversion within standard level proves the reverse inclusion and the equality criterion.
- 156–178. Conjugate level membership means mapping the lattice into itself by the rational matrix. The inverse supplies preimages and the frame Gram equations give isometry.
- 179–205. Diagonal maps select one grade or the whole string. Graded lattices contain every grade component. Minus intersects with the string and plus projects onto it.
- 206–225. The lower bound uses conjugated qᵏ on the reference intersection and the upper uses qᵏ on the moving one. Boundedness asks for a graded Bessel translate. Project T to finite entries.
- 226–249. String projection erases X exactly, making it idempotent. Membership in the intersection combines lattice membership with being fixed by the projection.
- 250–274. Each projected vector and every scalar multiple remain on the string. The intersection lies in the projection. Block orthogonality makes projection self-adjoint.
- 275–294. Self-duality transfers the minus test to pairings with plus. Equality against all string vectors determines the projected vector by testing projected coordinate units and using invertibility of J.
- 295–322. The string inclusion S has transpose left inverse and SSᵀ is projection. A valuation-pair basis change makes its frame coordinates primitive without changing its span.
- 323–348. For the converse duality direction choose primitive B with integral left inverse L in frame g. Its columns lie in minus so t=BᴴJz is integral.
- 349–368. The lattice vector gLᴴt has the prescribed pairings since BᴴJgLᴴ=1. Its projection equals z. Transfer scalar inclusions by moving the conjugate scalar across the form.
- 369–389. Duality reverses inclusions of intersections into inclusions of projections. A scalar carrying plus into minus retains this property after conjugation. Consider an isometry fixing the string.
- 390–412. Equal pairings against the fixed string force unchanged projections. Coordinate vectors give identity string rows and columns, hence a block diagonal matrix.
- 413–434. The X block is unitary by restricting the isometry equation. Cancel the finite frame to recover the inclusion. For equal intersections introduce Witt extension under the 5040th root hypothesis.
- 435–447. Using the common intersection, transfer detection of integral coefficients in a primitive basis from x to x′. Transport a left inverse and invoke the primitivity criterion.
- 448–467. Both coordinate matrices have Gram BᴴJB. Integral Witt extension supplies k relating them, so x′kx⁻¹ fixes the string and comes from X. Standard level membership of k gives lattice equality.

## Lib/Weil/Periods/GradedLattice.lean | 1–331

- 1–31. The grade-flag Iwasawa argument uses a Hermite basis, a Witt correction and a unipotent isometry over finite adeles assuming a primitive 5040th root.
- 32–59. Keep entries of equal row and column weight. This part is nonlowering and subtracting it from a nonlowering matrix leaves degree ≥1.
- 60–82. Extraction fixes identity and respects products of nonlowering matrices because an intermediate weight between equal endpoints must coincide. Integrality is inherited.
- 83–111. Adjoint transposition preserves degree and extraction after negating and swapping weights. Distinct columns of integral GL have a left inverse from the matching inverse rows.
- 112–137. Compare left inverses of J to identify ggᴴ with J⁻¹. State integral Gram correction for G=kᴴk when G and its inverse satisfy opposite degree inequalities.
- 138–155. G₀ agrees with G on nonnegative weight sums. Its inverse comes from extracting the corresponding part of G⁻¹. The integral Hermitian unimodular form admits an orthonormal basis m.
- 156–175. Apply Witt to nonnegative-weight columns of m⁻¹ and k. Then n=k⁻¹κm⁻¹ fixes these columns of identity and transforms G to G₀.
- 176–196. For negative input weight expand n−1 as G⁻¹(Gn−G). The inverse degree constraint leaves only rows where Gn equals G₀ and G₀ agrees with G. Introduce Hermite bases.
- 197–218. Reverse grades below a common bound to obtain natural block indices. A primitive triangular change and its parabolic inverse preserve the flag. Gram support pairs opposite grades.
- 219–244. Equal-weight extraction commutes with grade projection by diagonal multiplication. Seek an integral raising correction to b giving its degree-zero Gram matrix.
- 245–270. J and J⁻¹ pair opposite grades. Write k=g⁻¹b in the point frame and use both degree bounds on b and its inverse to control G and G⁻¹.
- 271–294. Apply Gram correction and multiplicativity of extraction. For the resulting basis bn take d and d′ from b and b⁻¹ at degree zero, giving dd′=1.
- 295–315. The Gram equation makes v=bnd′ isometric. Split v−1 into terms containing b−d and n−1 to prove strict raising. Conjugate into the finite group and extend by identity at infinity.
- 316–331. For the inverse translate, membership is integrality after d′ since bn differs from the frame by integral GL. Commuting d′ past grade projections proves gradedness.

## Lib/Weil/Periods/LatticeBounds.lean | 1–225

- 1–30. For invertible q, bounded intersections take finitely many values. Unit valuations away from Q permit representatives supported on Q and conjugates, assuming the Witt root hypothesis.
- 31–55. The finite lattice is open as the preimage of integral vectors under continuous inverse-frame multiplication.
- 56–76. The frame image of the compact product of integral adeles gives compactness. Membership of the T-part tests coordinate valuations only on T.
- 77–103. Local evaluation commutes with inverse-frame multiplication. Equal local points give identical tests, local units cancel, and tests on complementary sets recover global membership.
- 104–129. Modulo the open subgroup U=conjugate(q)ᵏΛ, the compact q⁻ᵏΛ has finite image in a discrete quotient. Unit cancellation controls U intersected with the string.
- 130–144. The lower bound and modular law recover each intersection from its quotient image by pulling back and restricting to the string. The upper bound puts that image in a fixed finite set.
- 145–164. For q locally a unit off Q, compare membership of string vectors before and after truncating the point outside the conjugation closure T.
- 165–184. The truncated point agrees with x on T and identity elsewhere. On the complement both scaling powers are units, so both lattice bounds give equality there.
- 185–206. With q invertible and the 5040th root available, choose a finite subset realizing all bounded intersections for the Bessel and standard level double cosets.
- 207–225. Truncate the chosen points. For a bounded translate match its intersection and use an X-unitary to match the full lattice. Absorb that unitary into Bessel and the residual difference into standard level.

## Lib/Weil/Periods/StringPowers.lean | 1–304

- 1–32. Normalized string vectors model powers modulo 𝔢ˢ. The shift advances powers, opposite powers pair to −N, and the map to a shorter string truncates the expansion.
- 33–54. Define 𝔢ⁱ by its i-th coefficient. Use c raised to i minus half the length rounded down in nonnegative grades and −N times a shifted power in negative grades.
- 55–85. Nonvanishing of c and N ensures invertible coefficients. Each valid power is a single supported vector, and indices beyond the string give zero.
- 86–114. Split the recurrence into grades zero, one, at least two and negative. Crossing from grade one increments the exponent by two, explaining the extra c in the shift factor.
- 115–139. Matrix multiplication on a single column now sends 𝔢ⁱ to 𝔢ⁱ⁺¹ including terminal zero. Reduce pairings to the relevant Gram entry.
- 140–161. Opposite indices cancel the powers of c by conjugation invariance. One coefficient supplies −N except at the midpoint where the Gram entry supplies it. Other pairs vanish.
- 162–186. For odd s the midpoint has coefficient c⁰=1. Singleton support forces every entry outside grade zero to vanish.
- 187–210. The midpoint pairs with itself to −N by the opposite-index formula. For T with common generic constant encode the parity factor as c to exponent zero or one.
- 211–228. Compare positive, zero and negative grades. Add the parity exponent to match the shorter coefficient, introducing −N precisely at the middle transition.
- 229–254. Apply the coefficient identity to a single column to get T𝔢ⁱ=𝔢ⁱ in the shorter space. Finite adelic linear combinations of the powers are fixed by string projection.
- 255–272. Evaluation at b extracts the coefficient times the normalization. Dividing string entries by the nonzero rational normalization expresses every projected vector as a string sum.
- 273–304. Take finite components of the adelic action and distribute through the sum. Terms outside the shorter range vanish, leaving unchanged coefficients through index s−2.

## Lib/Weil/Periods/BesselIntegral.lean | 1–825

- 1–26. The integral reduces to a mean on the definite group. Survival first permits a rational target move to partial agreement with T, then a graded test forces full agreement in negative degrees.
- 27–56. The setup fixes the Eichler formula, Hom phase, grading, rational coordinates and the quotient measure obtained with a Haar cutoff.
- 57–81. For a strictly level-lowering n−1 recursively define rational Z from higher rows, keeping identity on and below the diagonal blocks. Finiteness gives well-founded descent.
- 82–106. Disallowed terms vanish, turning the recursive sum into the entry of (n−1)Z. Choose the recursion to shift each adele into a fixed set A.
- 107–128. Unitriangularity gives determinant one. Expand nZ as Z+(n−1)Z to bound each upper entry in A while retaining identity elsewhere.
- 129–149. Choose compact covers for adeles modulo E and the definite group modulo rational points. Their shifts handle the unipotent and X components separately.
- 150–176. Apply bounded-frame reduction with negated grades. Correct the projected point rationally, extract its unipotent remainder m and reduce m⁻¹ by a rational triangular matrix to obtain an isometry β.
- 177–198. β fixes prescribed entries and is rational Bessel. Its product with the X correction moves the original point into the compact product, proving cocompactness.
- 199–224. For x above max(0,k) and y in grade −k, the reversed-index Gram formula kills every summand pairing x with vectors vanishing on its dual support.
- 225–253. This gives isotropy and orthogonality. Half the Hermitian norm has the required trace. In the resulting Eichler isometry both rank-one corrections vanish unless grade strictly increases.
- 254–275. Cocompactness gives finite Bessel quotient measure and right invariant Haar. Define the row by scaling entries from X to selected grade-one indices by c.
- 276–296. Expanding a product of unipotents produces a degree-two cross term. It vanishes on the row from grade zero to one, giving additivity.
- 297–314. Construct a desired row b using the grade-one indicator and conjugated entries scaled by c⁻¹ on X. Distinct string grades force the row index type to be subsingleton.
- 315–338. On X the indicator pairing vanishes and the other pairing gives c⁻¹b. The row is independent of the last Eichler parameter. Seek continuous translations by these maps.
- 339–364. Verify support in grades one and zero. The rational matrix embedding gives continuity of the chosen Eichler family. Additivity realizes translation by b.
- 365–396. The closed preimage of rational X points inherits a compact cover modulo rational Bessel and hence unimodularity. A translated periodic function minus its quotient mean integrates to zero.
- 397–422. The mean formula requires continuous rationally invariant φ and M, a row expression for φ, and periodic fibers of mean M. One κ works for all such functions.
- 423–448. Choose the split projection and continuous unipotent translations. The closed rational preimage S is unimodular. Quotient measure comparison for the surjection supplies the scalar κ.
- 449–470. Pullback preserves rational invariance. Compactness permits subtracting integrals. Multiply each Eichler translation by the inverse unipotent part of r to get projection one and membership in S.
- 471–496. Haar on S has right translation factor one. Split g in S with its rational X component on the left and remove that component, leaving the translated row b+row n.
- 497–515. The projected mean is unchanged. The translated difference has mean zero, so the distinct averaging and translation factors force zero integral. Turn to rational maps and partial agreement.
- 516–538. Survival for target weights D demands equal Hom phases for T and w whenever the unipotent difference has degree ≥2 and its product on the left by w has degree ≥1.
- 539–557. Under support restrictions on v, wv and the w column dual to k, survival will compare the k coordinates of T†Tv and w†wv.
- 558–582. Test every character parameter t with the Eichler map for v and a scaled dual basis vector incorporating j⁻¹ and J⁻¹. Compare character arguments after adding conjugates.
- 583–609. Trace and norm terms cancel, leaving the mixed pairing. The support restrictions verify both twist degrees. Apply survival and character nondegeneracy to extract the desired coordinate.
- 610–639. For a nonnegative target string index k choose the same source position one grade higher. The corresponding unit of T isolates the k entry of any row vanishing above that grade.
- 640–655. Bessel elements on both sides preserve partial agreement by their degree bounds and the invariance of T modulo nonnegative maps.
- 656–670. For necessity descend in target column grade. Higher entries of δ−1 vanish by induction, and agreement of both maps kills the remaining tested entry times a unit.
- 671–696. Given survival for target grades, induct upwards in target row grade. Any disputed lowering entry must start in nonpositive grade, so its target dual admits the unit-column test.
- 697–717. Apply the adjoint-product comparison to that test column. Earlier rows give the required vanishing. Cancel the unit and apply the adjoint again to recover the disputed entry.
- 718–737. For zero target weights prove injectivity on positive columns by assuming a last nonzero string coefficient of a kernel vector and extending by zero to an adelic vector.
- 738–763. At the next index compare the shift with x†x by survival. The latter kills the vector while the shift multiplies the chosen coefficient by a nonzero scalar.
- 764–790. For rational w surviving at zero weights, restrict w and the rational model of T to positive columns. Express their Gram matrices via J times their adjoint products.
- 791–810. Test positive basis vectors at reversed positive indices, where zero target weights suffice. Multiply by the unique Gram entry and descend equality by injectivity of the diagonal embedding.
- 811–825. T survives trivially. Witt extension on the two injective restrictions gives a rational unitary matching all positive columns, which implies partial agreement.

## Lib/Weil/Periods/ConstantTerm.lean | 1–913

- 1–29. The file links Weil covariance and zero terms to the constant term along positive-degree maps. Its Fourier expansion recovers f at zero with a norm bound.
- 30–53. For consecutive string lengths the unfolded function inherits continuity and rational invariance. Full target equivariance additionally uses equal generic constants. Background fixes the function space and partial agreement.
- 54–81. Vectorization and the Kronecker identity give inverse-frame coordinates x′⁻¹wx. Introduce splittings whose isotropic k frame comprises all positive weights.
- 82–111. The pair acts in rational coordinates by g₀ ⊗ (g⁻¹)ᵀ. Weil covariance carries the Heisenberg parameter w to g₀wg⁻¹.
- 112–142. Determinants survive rational conjugation, equal one for strictly raising differences and pass through inclX. A positive-row matrix factors through k after coordinate conversion.
- 143–166. Specialize to one column for vectors. If the positive span is preserved, the positive block describes action on the frame by this factorization.
- 167–191. Compare the positive columns of g with an auxiliary C whose low entries agree with identity. The weight conditions force the lower-left block to vanish.
- 192–217. The nonpositive block is unitriangular, leaving det C on the positive block. The complement defect factors through k and therefore vanishes under iCoord.
- 218–244. Apply zero-term covariance with the induced complement action and inverse splitting character at det C. Introduce target weights odd under reversal.
- 245–265. Products of rational matrices descend to E. Define the rational parabolic by intersecting Γ with the pullback of block triangular matrices for negated weights.
- 266–292. Average the Heisenberg translate on entries truncated to positive degrees. Evaluate at T after twisted pair action and integrate with W for unfoldStep. Rational classes are countable.
- 293–318. The Hom Gram entry factors into target Gram and reversed source inverse Gram entries. Dual indices negate both weights, forcing opposite degrees for any nonzero pairing.
- 319–342. Positive-degree coordinate columns are isotropic and have transpose left inverse, so they extend to a splitting. Identify the corresponding negative projection.
- 343–366. Keeping negative columns of J gives its positive rows and zero elsewhere. Reconstruct from the inclusion and multiply by J⁻¹ to obtain J⁻¹kkᴴJ.
- 367–392. Restriction to positive coordinates is continuous, surjective and preserves rational vectors. Pull the zero-term mean back along it to identify the constant term with theta at zero.
- 393–415. Package the splitting, negative diagonal projection and mixed-model formula for all data and adelic translation parameters under reversal-odd weights.
- 416–434. For rational parameters exchange Heisenberg translations using invariance of theta under rational maps. The integrand becomes the original value times a squared bicharacter.
- 435–463. Positive entries see only reversed negative entries, proving independence of rational representatives. Partial agreement descends separately under d≤max(target grade,0).
- 464–481. When w−w′ has positive degree it translates along k and leaves the zero term unchanged. The Heisenberg product gives CT(w′)=β(w,w′)CT(w).
- 482–504. Index Fourier terms by sending a rational frame vector a to the class of la. Use P=J⁻¹kkᴴJ to test equality.
- 505–525. Classes agree exactly when negative projections agree. Pl=J⁻¹k has left inverse lᴴJJ, proving injectivity. For surjectivity use kᴴJ on a representative.
- 526–544. In point coordinates the chosen parameter is lAdelic applied to a. Constant terms thus equal theta slices, whose sum gives f(0) after reindexing.
- 545–561. Bound the reindexed sum of extended norms by the theta operator norm times the uniform slice bound times the norm of f.
- 562–583. Combine the Fourier identity and bound. Define agreeingClasses using chosen representatives, interchangeable under the upper restriction on d.
- 584–604. For odd-under-reversal d below the prescribed maximum, express the agreeing sum as a weight-independent mean. Truncate the reverse map y and divide the adjoint translate by the character of j tr(yT).
- 605–631. Lift differences from T to rational entries and mask by the agreement condition to obtain frequency ξ. Its zero set is exactly the agreeing classes. Reversal gives positive degree for y†.
- 632–652. Commuting translations produces the character of j tr(yw), since positive y† does not affect the zero term. Divide by the T character and use cyclic trace to identify frequency ξ.
- 653–677. If the zero term at the origin is invariant under a pair, move the Heisenberg parameter through the pair action. The resulting substitution is δ⁻¹wγ.
- 678–701. For rational Bessel γ and rational parabolic δ the inverse pair acts rationally. Its positive columns have no nonpositive entries by the two nonlowering conditions.
- 702–729. The invertible rational positive block preserves the quotient mean by change of variables. For unipotent substitution record identity entries of δ and γ⁻¹ where grades fail to rise.
- 730–755. The Kronecker entry either has both identity factors or a zero off-diagonal factor. Thus substitution minus identity raises map degree, reducing unipotent covariance to zero-term invariance.
- 756–776. Orthogonality to k eliminates negative rows of i, so the substitution induces identity modulo positive degree. All determinant characters vanish from the formula because the determinants equal one.
- 777–799. Combine rational and unipotent substitutions. For an equivariant W and twists meeting both degree conditions, the weighted integrand acquires the ratio of the T and w phases.
- 800–823. The identity T†T=shift gives the numerator from W. Unipotent substitution moves w to wu and positive translation returns to w with the denominator phase.
- 824–844. For rational Bessel points on both sides, δ is parabolic and δ⁻¹Tγ is rational in the class of T. Substitution and class invariance give invariance of the kernel.
- 845–871. Compose twisted Weil action, Heisenberg translation, zero term and theta weighted by W. Cocompact integrability on each input gives a strong integral functional whose evaluation yields continuity.
- 872–893. Kernel invariance yields left rational Bessel invariance of unfoldStep. With equivariant W and matching constants assemble continuity and rational invariance of the right-translated restriction.
- 894–913. Degree ≥2 of u−1 gives positive degree for uT−T. Substitution cancels the move to uT, and cyclic trace with TT† equal to the target shift gives its character under the integral.

## Lib/Weil/Periods/Unfolding.lean | 1–582

- 1–25. For consecutive strings expand the theta kernel into rational classes. Stable families without survivors integrate to zero, leading to a coset expansion and unfolding against a rapidly decreasing automorphic form.
- 26–48. The overview fixes the analytic inputs and situates the common Bessel and Fourier–Jacobi calculation for unitary hooks with definite complement.
- 49–74. If a translate returns a point to C exactly for elements of S, the translates are indexed by (Λ/S)×C. Equality forces equal cosets, and an inverse transporter proves surjectivity.
- 75–106. Rational Bessel and parabolic pairs act additively by δwγ⁻¹. Nonnegative degree of both factors preserves the subgroup of nonnegative maps.
- 107–128. Descend substitution to a quotient action. Chosen representatives agree modulo the subgroup, and d≤max(target grade,0) transfers partial agreement.
- 129–149. Multiply W by the translated constant term of the representative. Under reversal-odd weights the mixed-model expression proves joint continuity.
- 150–175. Rational covariance and invariance of W permute the class terms. Seek a bound uniform over source points, arbitrary subsets and rational parabolic reductions of h.
- 176–202. Move r rationally into a compact cover and bound the source datum there. Injectivity permits enlarging the transformed sum to all classes. Apply the Fourier norm estimate and operator norm.
- 203–224. At identity reduction finite Bessel measure gives finite integral of the norm sum. Joint continuity supplies measurability for termwise integration.
- 225–242. Negating survival supplies a unipotent satisfying both degree conditions with unequal phases. Their quotient is a nontrivial unit-modulus twist of that term.
- 243–265. Restrict the rational Bessel action to a stable set of nonsurvivors. The subgroup inclusion intertwines action on indices and left translation of the terms.
- 266–289. Write the mapped stabilizer as an intersection to exhibit discreteness. Unfold each orbit to its stabilizer quotient, apply the nontrivial twist there and sum zero by orbit fibers.
- 290–315. For A inside B with stable nonsurviving difference, add the disjoint series for A and the difference. Uniqueness identifies the sum of A integrals with the integral over B.
- 316–341. At d=0 define the union of rational target translates of the agreeing set. Agreement returns exactly under target Bessel elements. The full class sum gives W times theta.
- 342–366. Survival at zero weights would give a rational target move into agreement. Inverting the source action proves stability of the complement, hence only agreeing translates contribute.
- 367–384. At target grades T belongs to the agreeing set and its class is fixed under rational source Bessel. The common Fourier coefficient permits changing the agreeing sum from zero weights to these grades.
- 385–398. Graded survival and agreement force the class of T. Injectivity and fixedness keep its complement stable. The remaining singleton integral equals unfoldStep.
- 399–419. Zero weights impose no parabolic restriction. All rational target points act and those keeping agreement are precisely rational target Bessel.
- 420–439. Apply the block bijection and rational covariance. A coset contributes at q.out⁻¹h, with inversion matching the quotient orientation of the period.
- 440–454. Reindex the summable series over all translates and sum along each agreeing fiber. The resulting series of unfolded values has sum the original Bessel period.
- 455–478. Rational reduction bounds the Weil operator by 2ᴮ times height to B. Rapid decay at the same exponent absorbs this growth uniformly over all class subsets.
- 479–499. Expand each unfolded value into integrals over its agreeing translate. Bring y h inside the integrals and bound the norm of each series by its norm sum.
- 500–523. Merge both indices by the block equivalence, bound integrals by integral norms and apply Tonelli. The uniform bound costs the finite Bessel mass. State the integrated unfolding identity.
- 524–548. Continuity makes the coset summands measurable. Target rational Bessel invariance removes representative choices and automorphy of y gives equivariance. The identity coset yields the unfolded product.
- 549–571. Its stabilizer maps to rational Bessel. The integrated norm bound on the finite-volume quotient permits orbit unfolding with integrability. The all-class bound also controls the product integrand.
- 572–582. Fubini exchanges target and source integrals and constant factors pass through. Composing with orbit unfolding gives the claimed equality and integrability.

## New/UpperBound/Seesaw/LevelIdeles.lean | 1–154

- 1–28. The chosen idele generates the ideal of πM. Divide α by the conjugate of this idele to define a. The file relates these to the grading constant, the point lattice and tame levels.
- 29–55. Factor the ideal into chosen places for absolute norm Mᶠ. Both chosen idele and πM valuations are exponentials of the same negative ideal multiplicity.
- 56–75. Since πM times its conjugate is M, the chosen idele norm has valuation v(M). Substitute α=a times the conjugated chosen idele to compare norms.
- 76–101. For k≤2ϱ+1 the generic constant is −(jMδ_E)⁻¹. The generator δ_E of the different cancels the multiplicity from jαᾱ to give valuation one.
- 102–124. Substitute the norm comparison to obtain v(c)=v(aā). The graded basis description mixes the distinguished X vector with the midpoint for odd length and scales two halves separately for even length.
- 125–154. The existing frame decomposition gives the integral GL witness for lattice spanning. Chosen reductions are trivial by level membership, while identity components on the tame set force the remaining reductions to be trivial.

## New/UpperBound/Seesaw/Frequency.lean | 1–346

- 1–31. Nonvanishing at the string map with b-scaled Heisenberg periods gives a lattice map agreeing in negative degrees with (b̄/α)T. Gradedness extracts the exact homogeneous map.
- 32–60. For a splitting D express the finite isotropic basis in point coordinates as x_f⁻¹k. The desired adjoint uses the Gram matrix in rational coordinates.
- 61–88. The frame identity gives (x_f⁻¹)ᴴ=Jx_f. A degree-e component preserves graded lattices by summing the projected maps from d to d+e over source grades.
- 89–113. Matching string indices force a grade decrease of exactly one. The X columns vanish, so finite T is unchanged after precomposition with string projection.
- 114–141. Its output is also fixed by target string projection. Taking finite components transfers the Bessel nonlowering bound and sets up invariance of congruence to a scalar times T.
- 142–169. Split the transformed difference into the nonlowering transformed error and the scaled Bessel difference of T. Introduce the finite zero term of a pure tensor.
- 170–200. Separate the real Weil factor and use the zero-term factorization after Heisenberg translation. A vanishing finite zero term would kill the full theta value even after character scalars.
- 201–220. Expand the finite Hom frame as a Kronecker product. Cancellations convert the coordinate difference to α⁻¹ times the finite matrix minus the scaled frame transport of l.
- 221–248. Assume nonzero constant term for the integrated vector and invariance under b times standard integral vectors. Choose the splitting giving negative projection and theta evaluation.
- 249–270. Transport the periods to bg by Weil covariance. The dual matrix is (b̄)⁻¹g by unitarity. Finite support yields an integral l matching the frequency modulo the isotropic orthogonal.
- 271–287. Apply J⁻¹k to the orthogonality equation to keep only negative entries. The matrix W in transported frames preserves lattices by integrality of l and equals (b̄/α)T there.
- 288–315. For finite Bessel translates with graded lattices, the claimed inclusion now goes from the projected source lattice to the intersected target lattice.
- 316–333. Replace W by r′Wr⁻¹ in rational coordinates. This transports lattice membership and retains the congruence, so its degree −1 part is exactly the scaled finite string map.
- 334–346. Lift a projected vector to a lattice vector and apply the homogeneous component lemma. The two projection identities remove source dependence on the lift and put the image in the target intersection.

## New/UpperBound/Seesaw/StandardLines.lean | 1–569

- 1–29. The standard graded lattice splits into string lines after intersection or projection. Under split squarefree N the two descriptions differ at most at the midpoint, where a local generator may be needed.
- 30–60. The distinguished vector mixes with the midpoint for odd length. Split squarefreeness separates the places of π from their conjugates. Fix consecutive gradings with distinguished Unit summands.
- 61–85. lineIdele is u for odd s, and u/a or uā on the two even halves. powerIdele is a^(s−i)ā^(−1−i). Record the step in length and expansion of divStar powers.
- 86–107. At scale (a/ā)^⌊(s+2)/2⌋ express each line generator as powerIdele times a power of aā. Match the two exponents separately for odd length and both even halves.
- 108–136. A reversal-fixed index is unique and forces odd length. Since P and its conjugate are disjoint, N=ππ̄ has uniformizer valuation there and is a unit elsewhere, hence integral.
- 137–162. Under v(c)=v(aā), express the valuation of each power coefficient by the matching power of aā, including N in negative grades. Allow an extra arbitrary scalar r.
- 163–184. Cancel the nonzero local valuation of the common idele power to convert integrality tests. On X ⊕ Unit only the odd-length distinguished coordinate receives a π̄⁻¹ scaling.
- 185–215. Each string entry gets its line multiple and the midpoint also gets u/(π̄π) times the distinguished coefficient. Integral GL equivalence with the frame gives coordinates detecting lattice membership.
- 216–235. State the three membership tests on X, the last coordinate and each string line. The midpoint subtracts π⁻¹ times the last coordinate from the normalized string coordinate.
- 236–257. Multiplication by π̄ recovers the last coefficient for odd s. Cancel u and π̄ in the middle contribution to recover every string coefficient after subtraction.
- 258–282. Grade projection keeps or discards both coupled coordinates together because the midpoint and the last coordinate have grade zero. Other tests are independent, proving gradedness.
- 283–305. For the intersection the last coordinate vanishes, leaving the line tests alone. For projection, split squarefreeness permits an extra denominator N at the middle.
- 306–331. Multiply the midpoint difference by N and add the integral last coefficient to prove necessity. Conversely sum normalized midpoint entries to define η, with at most one contributing index.
- 332–347. Set the last coordinate to πη. The required scaled entry is integral by the N test, the midpoint correction cancels and the projection recovers y.
- 348–376. At odd length a zero string projection leaves the midpoint condition π⁻¹y₀ integral along with integral X entries. Multiplying by N gives the remaining last-coordinate condition.
- 377–395. At the specified scale and generic valuations apply the line conversion with r=1. In power coordinates minus allows N⁻¹ times the power ideal exactly in negative grades.
- 396–420. For plus combine the midpoint factor with the negative-grade factor. The extra denominator N now applies to all nonpositive grades, leaving the positive lines unchanged.
- 421–444. With the same c and the two prescribed scales, compare each retained line. Multiplication by a matches the two power ideles and the source positive threshold becomes target nonnegative.
- 445–469. Divide source coefficients by a to obtain a target minus vector. Conversely multiply target coefficients by a and extend by zero. Truncation proves T maps source plus onto a times target minus.
- 470–496. Failure of minus inside plus gives a normalized coordinate of valuation greater than one. Only a midpoint over P or its conjugate can have this pole.
- 497–517. Its fixed index forces odd s. Seek a single place over N where every projected vector differs from an integral multiple of the given one by a local minus vector.
- 518–542. At the pole of y every normalized middle coordinate of z has at most a simple pole. Discreteness gives the valuation inequality for divisibility after restricting z to that place.
- 543–569. Use the integral quotient c to cancel the unique midpoint via idempotence. Other lines are already integral. Combine oddness and the local generation statement, with c allowed to depend on z.

## New/UpperBound/Seesaw/Sandwich.lean | 1–267

- 1–30. The induction passes an upper bound to the next lower bound. Failure to recover both forces odd length and a local splitting, giving extra integral scalings.
- 31–59. Splitting along X at w means that the component cut out by the place idempotent of every projected vector belongs to the string intersection.
- 60–80. Conjugation carries the idempotent to the conjugate place, so duality transfers splitting there. The X scalar adds (z−1) times the complementary projection to y.
- 81–105. At a split place subtract the projected component to retain the X component in the lattice. Where z is one, block evaluation gives the identity in rational coordinates.
- 106–132. For w distinct from its conjugate, decompose z−1 over the two idempotents. Integrality and splitting at both places imply preservation of the lattice, hence conjugate level membership.
- 133–154. Off the pair the conjugate is trivial, completing maxCompactAt membership. To pass bounds onward lift a times a target intersection vector to the source projection via the reference shift equality.
- 155–177. Dualize the source upper bound and apply the moving inclusion scaled by q̄/a. Cancelling a yields the target lower bound with exponent k+1. Set up local splitting from a generator.
- 178–199. Apply generation to qᵏz. The inverse of (q̄q)ᵏ restricted to w is integral. Rescale the lower-bound contribution and add the local multiple of y to obtain splitting.
- 200–219. For split squarefree N and q a unit above N, dualize the lower bound. Failure of the upper bound then yields a moving intersection vector violating the upper inclusion.
- 220–246. Its scaled image in reference plus outside minus forces odd length and generates locally. Conjugate the splitting if needed to reach P. With the Witt root hypothesis a unipotent graded translate realizes bounds assumed for all graded translates.
- 247–267. An integral Bessel translate has the reference lattice and intersection. The standard basis gives gradedness there and both zeroth powers act as identity.

## New/UpperBound/Seesaw/IntegralAsCosetSum.lean | 1–426

- 1–30. The finite set T supplies inverse multiplicity weights for period integrals. The construction controls divisibility on T and on relevant orbits and keeps the normalization of the level index explicit.
- 31–59. Count classes of r in S modulo S∩A with r⁻¹t in T using ncard, zero also for infinite images. Left translation of the counted classes proves orbit invariance.
- 60–83. If all qⁿ-th powers lie in finite-index K, conjugating puts them in its normal core. The finite quotient order divides a power of q, hence so does the index. Introduce an orbit transversal C.
- 84–101. For T saturated from C under S∩A, uniqueness in C identifies counted classes at t in C with the orbit of the identity class under its stabilizer Z. Orbit-stabilizer gives the index of Z∩A in Z.
- 102–125. A nonzero ncard yields a finite family. Each quotient fiber is a measurable left coset of equal mass, proving the measure formula. Specialize to stabilizers in the finite unitary group.
- 126–146. A stabilizer element conjugates back into J. Since J≤A the stabilizer lies inside the compact conjugate of A, giving finite relative index against open A. Apply the power hypothesis.
- 147–165. Assume levels J≤A in a subgroup B, compact D inside B with pointwise power bounds, and W forcing S-orbits to meet D. Seek a stable finite set controlling both types of point.
- 166–189. Choose one coset per orbit meeting the image of D and saturate by S∩A. Compact AD has finite image modulo open J. Changing the saturation variable proves stability and ADJ lies in B.
- 190–209. Membership in T or the W condition supplies an orbit representative from C. Transfer its stabilizer index bound using orbit invariance. Introduce a measure assigning S∩A mass one.
- 210–237. The return set R is measurable and saturated modulo S∩A. For nonzero multiplicity its mass cancels the reciprocal weight. Zero multiplicity gives zero by the NNReal inverse convention.
- 238–260. Normalize standard level to mass one. Each J coset has reciprocal standard index mass under the pushed measure, yielding integrability on finite T.
- 261–284. Push the weighted integral to the discrete quotient and sum singleton masses. Introduce a Bessel orbit cutoff β and a left invariant finite-component measure η.
- 285–312. Exchange nonnegative integrals and substitute (1,u⁻¹)r then r₂u using left invariance. The Bessel action moves into β whose orbit integral is one, leaving the inverse finite translation.
- 313–342. If the weight averages to the indicator of U, the action pushes weighted volume times Haar to restricted volume. Use support, quotient restriction and staged integration to recover the weighted Bessel periods.
- 343–366. Product density separates infinite and finite integrals. The main formula assumes an invariant continuous integrable f, stability of T, nonzero multiplicity on support and a factored period with the level index.
- 367–391. Fix A and a before J and T. Normalize finite Bessel Haar on its compact open intersection with A and integrate the proper-action cutoff there. Integrating a against the resulting density at infinity defines κ.
- 392–409. Multiply the density at infinity by the reciprocal multiplicity indicator of T. Its orbit integral detects nonzero multiplicity. The finite weighted integral equals the inverse level index times the weighted sum.
- 410–426. Apply staged integration on the covered support. The weight vanishes off T so the period factorization holds almost everywhere for that density. Separate the factors and cancel the level index.
