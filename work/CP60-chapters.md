## 805 · What lets us discard a whole family of terms?

Chapter 804 brought two bounds back to spanning. Both relied on estimating a sum over rational motions after chapter 792 had removed some of them. The difficult case was a family in which every motion γ has its own reason to cancel. We need to expose that cancellation without changing the answer.

Fix classes c and d and a reduction s. A motion belongs to this block when the matrix h_c⁻¹γh_d is integral and reduces to s. For a point y at the infinite places put z=γ⁻¹y. The kernel K compares the vector W at y with the vector at z. One entry is Wᵢ(y) times the conjugate of Wⱼ(z).

$$
A=\sum_{\gamma}\int\beta_c(y)\beta_d(z)K_\gamma(y)\,dy.
$$

Two different operations have been called a cutoff. The cut version of W shortens its range and introduces the error of chapter 795. The factors β are nonnegative weights that distribute one unit among equivalent presentations. Changing those weights under the right conditions will be exact. First we need to know what one unit means when infinitely many labels can represent the same geometry.

Still assumed are the class representatives, reduction homomorphism, Bessel functions and measures. We will justify convergence before rearranging this expression.

## 806 · Why does reduction pick a coset?

A frame is an ordered list of vectors. Its triangular coordinates record how earlier columns enter later ones. For the class c let U_c be the rational unipotent motions satisfying its level condition, and θ their action on the frame. A reduced point has every entry above the diagonal in a chosen set of representatives modulo the level lattice.

A move on y changes its triangle by right multiplication by θ(u)⁻¹. In a three-by-three example write the entries in positions 12, 23 and 13 as (a,b,c). Multiplication by a triangle with entries (x,y,z) gives

$$
(a+x,\ b+y,\ c+z+ay).
$$

Reduce the first two entries before the corner. The corner correction now sees the known cross term ay. In higher dimensions the proof works outwards from the diagonal. It needs both that each elementary level change is available and that every allowed change has level entries. The first comes from an Eichler transformation, a shear with extra terms that preserve the form.

The correcting matrix is unique. If u₀ works, another u works exactly when uu₀⁻¹ fixes the frame. Thus the successful translations are U_c⁰u₀, where U_c⁰ is the frame fixer. The lifts may yield different reduced points. A weight summing to one on the coset counts all of them together once.

Still assumed are the residue domain and the arithmetic supplying the shears. An integral element with trace one enters their construction through the primitive root hypothesis.

## 807 · How can infinitely many motions have bounded total weight?

The reduced indicator from chapter 806 selects one coset. Multiplying by the cutoff for the frame fixer shares a unit within that coset. Consequently the class cutoff β sums to one over the whole group U_c.

Fix a point and a left class. For R≥1, take frames in the box of radius ρ=b³⁷ⁿR with Bessel length at most b⁶ⁿ⁺²R at each place. Suppose the relative motion changes each frame vector by less than 1/(Nρ) at every complex place. The changes of certain integral entries are bounded by Nρ times this displacement. An algebraic integer smaller than one at every embedding must vanish, since a nonzero one has a nonzero integer norm.

First this freezes all frame pairings. The form equations then fix the lower coordinates. A descending row argument with the length and scale bounds freezes the remaining entries. Distinct frame images must therefore be separated. Packing separated points in a ball gives the following count when the differences lie in a real space of dimension d and the box radius is the standard radius times R≥1.

$$
\#\text{images}\le (b^{6n^2}R^2)^d.
$$

For fixed left class and reduction, equal frames force the same right class and a difference in its frame fixer. Distinct pairs of right class and motion map injectively to the translations within a group of equal frames. Weights bounded by X times the class cutoff add up to at most X there. Multiply by the displayed count.

Still assumed are integrality of the terms, the scale inequalities, the relative class comparison and the packing theorem. The strict inequality in the separation test matters.

## 808 · Why does a sum of one integrate to ν?

On the real line a nonnegative measurable function whose integer translates sum to one has integral one. Now choose a function whose translates by multiples of three sum to one. Integrate over an interval of length three. The integral of the function is now three. The group calculation uses one cell of a lattice in place of that interval.

For each row take the free complex entries and the imaginary part of one distinguished entry. The form equations constrain the rest. These coordinates carry the chosen Haar measure to ordinary coordinate volume. Process the last row first and the free entries before the imaginary part in each row. After the earlier coordinates have been fixed, the current coordinate changes by an additive lattice.

The resulting box B contains one point of each set uΓ, where Γ is the class lattice at infinity. Inversion turns B into a domain for the left translations used in the sum. The measure is invariant under inversion here. Unfolding the sum leaves

$$
\int_{U_\infty}\beta_c(uy)\,du=\mathrm{vol}(B)=\nu.
$$

Multiplying the row volumes gives the same ν for every c. Lean also checks finiteness. Its conversion from extended nonnegative numbers sends infinity to real zero, so a strictly positive real volume excludes infinity.

Still assumed are the coordinate measure formula, the lattice volume calculations and admissibility. The box for the full unipotent group uses more coordinates than the frame triangle of chapter 806.

## 809 · Why can the sum and integral be rearranged?

For z=γ⁻¹y multiply the scaled lengths at all complex places to get L≥1. Each factor is at least one, so L≤R controls every factor. By chapter 807 the weight inside this range is at most (KR²)ᵈ. Here d=2nrf counts real coordinates of n frame vectors of size r at f complex places, and K=b to the power 6n².

To see what beats this growth, write each L⁻ⁱ as the integral of i times R⁻ⁱ⁻¹ from L to infinity. At each radius we can now sum the weights already inside. For i>4d this gives

$$
\sum_p w_p L_p^{-i}\le K^d\frac{i}{i-2d}\le 2K^d.
$$

The proof takes i=r³f. The decay bounds supply this power on the z side. On the y side the class cutoff and invariant local bounds integrate using chapter 808. The sum of integrals of norms is finite. This justifies summability even for the full function.

If the kernel changes on cutting, the two length products at y and z multiply to at least b. Spare powers give a further factor b⁻²ⁱ. After the other constants, the integrated difference summed over right classes and motions at fixed c,s is at most

$$
\frac{\nu}{2b^{k^3 f}}.
$$

Still assumed are the local decay bounds and numerical size comparisons. This is the earlier input to the squared error in chapter 795.

## 810 · Which rearrangements leave the answer unchanged?

Let T be a set of rational motions stable under unipotent multiplication on both sides. The variables in chapter 805 move together. Choose u from U_c and v from U_d. Then

$$
(\gamma,y)\mapsto(u\gamma v^{-1},uy).
$$

The second evaluation point z=γ⁻¹y becomes vz. Each class translation leaves its Bessel vector unchanged. So the kernel stays fixed. The discrete labels are permuted and left translation preserves the integration measure.

The old weight β_c(y)β_d(z) adds up to one over the acting pairs because the two sums separate. Replace it by any measurable nonnegative weight φ satisfying the following condition at every point of the block.

$$
\sum_{u,v}\phi(u\gamma v^{-1},uy)=1.
$$

Think of inserting the second sum of one into the first integral, changing variables in each piece, then summing away the first weight. Lean expresses both answers as the same orbit integral. It first transfers a bound on the integral of the norm. Fubini then gives a genuine convergent sum, written HasSum. Counting measure has no nonempty null sets, so the weighted kernel is integrable for every label.

The same change works on the norm of the kernel difference. The cut error bound from chapter 809 survives as well.

Still assumed are stability, measurability, the invariant kernel and the orbit integration theorem. There is no claim of equality separately for each γ.

## 811 · Can we put the whole calculation on the identity?

Take just the Bessel subgroup at reduction one. The class comparison says that different classes give an empty block. When the classes coincide, every eligible γ belongs to U_c. Use chapter 810 with weight β_c(y) at γ=1 and zero elsewhere.

Why is that allowed? For each left translation u, exactly one right translation v=uγ makes uγv⁻¹ equal to one. The remaining sum is precisely the class cutoff sum. The argument requires no vanishing of individual original amplitudes.

At the identity the integrand pairs two coordinates of W at the same point. Their unit phases cancel. Integration along the unipotent group gives ν by chapter 808. Each remaining local integral is an inner product of the full functions, hence one for matching indices and zero otherwise. Their product tests every coordinate at once.

$$
A_{ij}=\nu\,\mathbf1_{c=d}\mathbf1_{i=j}.
$$

Dividing by ν now gives the identity matrix. This explains the normalization in chapter 791.

Still assumed are the class comparison at reduction one and orthonormality of the full Bessel system. We have evaluated the subgroup contribution only.

## 812 · When can one phase kill a whole block?

Use integral unipotent elements u and v at the finite places. Bars here denote reduction. Rational approximation supplies motions with the prescribed reductions and character values. These motions need not be in the level kernels that left each vector unchanged in chapter 810.

Reindex the labels and use the translated class cutoffs as the new weight. The first function contributes an inverse character and the conjugated second function contributes the other character. Suppressing the fixed classes, the result is

$$
A(\bar u s\bar v^{-1})=\chi(u)^{-1}\chi(v)A(s).
$$

If ū s=s v̄, both sides concern the same block. Unequal character values give a multiplier different from one. Subtracting the two expressions forces A(s)=0. Equivalently, a nonzero block implies that every such pair has equal character values. This is the test called Agrees s.

Chapter 792 used a different hypothesis. For each rational γ there may be a pair with uγ=γv and unequal characters. Such a pair need not act on the whole residue block in the way used here.

Still assumed are stability, approximation with the same character and the transformation law for W. Agreement at a reduction is a necessary condition for a nonzero stable block.

## 813 · How can each term have its own translation?

Fix γ and record its coset x=γU_d. This forgets the right translation. Left translations by U_c move x. Choose one representative r of that orbit and a motion a taking x to r. A motion u takes x to r exactly when ua⁻¹ fixes r. Thus all the successful moves have the form ha with h in the stabilizer Hᵣ.

$$
H_x=\{u\in U_c:ux=x\}.
$$

For every x choose a weight φₓ whose sum over Hₓ at any translated point is one. Now use three factors. First, a class cutoff at γ⁻¹ accounts for right translations. Second, keep only chosen cosets. Third, apply φₓ to y.

$$
w(\gamma,y)=\beta_d(\gamma^{-1})\,\mathbf1_{x=r}\,\phi_x(y).
$$

After moving the pair (γ,y), sum over v first. The first factor sees vγ⁻¹u⁻¹ and adds to one. Only u=ha survive the representative test. The sum left over is φᵣ evaluated at hay and summed over h. That too is one.

The first two factors are constant in y for a fixed γ. Chapter 810 has therefore replaced the original sum by a sum of constants times integrals weighted only by φₓ. This is the exact point where the cancellation argument becomes local to a term.

Still assumed are existence of measurable cutoffs for the discrete stabilizers and stability of the family. Rational matrices inside functions at infinity are read through their embeddings.

## 814 · Why can the cancelling pair vary?

For fixed γ, a stabilizer motion h from chapter 813 satisfies γ⁻¹hγ in U_d. Thus translating y by h leaves both Bessel vectors unchanged. The weighted integral is an integral on the quotient by the stabilizer.

If rational characters disagree for γ, choose rational unipotents u and v with uγ=γv and χ(u)≠χ(v). The kernel then satisfies

$$
K_\gamma(uy)=\lambda K_\gamma(y),\quad \lambda=\chi(u)^{-1}\chi(v).
$$

The phase λ has modulus one and differs from one. There is a subtlety in the short explanation of chapter 792. The witness need not preserve the chosen cutoff or even normalize the stabilizer. Chapter 668 handles this by integrating in stages through a closed group containing both. It consists of translations that preserve the distance between K(tuy) and λK(ty) as t varies by left translation. Right translation there scales Haar measure by a nonnegative real d. A unit phase different from one cannot equal d, forcing the integral to vanish.

Apply this argument again with a new pair for the next γ. Every reweighted integral is zero, and uniqueness of the sum in chapter 810 makes the original block zero. This proves the cancellation for a stable family all of whose members disagree. It says nothing about an isolated original amplitude vanishing.

Still assumed are the quotient integration theorem, kernel continuity and existence of the stabilizer cutoffs. The finite sign example below isolates only the order of the choices.

## 815 · What does agreement force on two frames?

Write F for the original frame and G=γF for its image. A flag is the sequence of spans obtained by adding the columns in order. A pair (μ,μ′) occurs at index j if Fx=Gy with both lists zero above j and coefficients μ,μ′ at j. Indices start at zero.

To get the same pair at j+1 we may change all earlier coefficients. Let Lⱼ be the span of the columns of both frames through j. The new coefficients can be completed exactly when

$$
\mu f_{j+1}-\mu' g_{j+1}\in L_j.
$$

A vector lies in Lⱼ exactly when every linear form vanishing on Lⱼ kills it. Apply such a form to the coordinates shifted by one place. All but the last term disappear. To compare the two remaining numbers, build a shear for each frame from the old common vector and the form. The equality Fx=Gy makes the shears satisfy uγ=γv.

Agreement equates their character values. One phase alone would be ambiguous. The construction allows every rational multiplier t in the character. Density and the separating property of the character then force equality of the two numbers. That proves the displayed condition, so the argument can repeat.

Still assumed are the shear construction, finite-dimensional duality and separation by the additive character. The recurrence is conditional on rational character agreement.

## 816 · Why does a norm-one ratio appear?

Take a nonzero common vector and the largest index where either coordinate list is nonzero. Write μ and μ′ for that pair. At least one is nonzero. Chapter 815 produces a common vector at the last index with those very coefficients.

The earlier frame vectors are isotropic, meaning they have zero self-pairing. They are orthogonal to each other and to the last vector z, which has self-pairing −N. Compute the self-pairing of the new common vector in both frames.

$$
-N\mu\bar\mu=-N\mu'\bar\mu'.
$$

Since N is nonzero the two norms agree. The nonzero coordinate has nonzero norm in this field, so now both coordinates are nonzero. Divide both lists by μ′. The resulting leading pair is (ζ,1) with ζ=μ/μ′ and ζζ̄=1.

The same ζ works at every higher index. The common vector witnessing the pair may be different each time. This is the condition called NormOnePairOccursFrom.

Still assumed are the frame form and rational agreement. The conclusion concerns coefficients in the number field. The finite-place argument needs less.

## 817 · What does meeting at a prime actually buy?

At a chosen place use the reduced matrix, and at its conjugate use the inverse adjoint. Each label counts separately. Fixing a nonzero vector of the frame span gives a meeting of the two frame spans. Meeting by itself allows different coordinates on the two sides.

Take the reduction of a lattice stabilizer element. Assume it passes the finite agreement test of chapter 812. Lift residue data at one label while making them zero at the others. Construct two integral shears and test all integral multiples using the self-dual character. This gives the linear-form comparison of chapter 815 modulo the selected place. The climb ends with a pair (μ,μ′) that is not both zero.

Now apply two integral linear forms killing all the earlier columns of both frames. Write a and b for the two-component images of their last columns. At the meeting place we get

$$
\mu a=\mu'b\quad\Rightarrow\quad\det[a\ b]=0.
$$

Thus each meeting label contributes a prime factor. The proof tracks conjugation when returning to the original determinant δ. Reduction modulo δ maps onto the product of all meeting residue fields at once. This is why we can multiply the factors. For the specified test matrix and a determinant invertible in the finite adeles, the product of meeting norms is bounded by the generalized index of that determinant. Invertibility in the adeles allows nontrivial divisibility in the integral subring.

Still assumed are the lift and index comparisons. Turning this divisibility into the full pair bound of chapter 796 also needs the denominator and counting estimates.

## 818 · How does the first shared pair certify a minor?

Assume rational agreement and zero discriminant. The frame spans then share a nonzero vector. Put n=ϱ+1 for the number of columns. Let j be the least starting index from which one norm-one pair occurs at every later index. Starting at n asks for no columns at all. Chapter 816 improves this to j≤ϱ, and every nonzero common vector must reach at least j on both sides.

Let B be the matrix of pairings of the two frames. Suppose its first j rows and columns give a singular matrix. Pad a nonzero kernel vector y by zeros from j onwards. The first j entries of By vanish. The rest require an argument.

The shared pairs from j onwards allow arbitrary tail coordinates in the inverse-frame comparison by triangular elimination. Pairing against those witnesses gives zero because y has zero last coordinate. The earlier rows already vanish. Thus every linear form kills By, so By=0.

$$
By=0\quad\Rightarrow\quad Gy=Fx.
$$

Here the implication uses the geometry of these frames. It produces a nonzero common vector whose second list y stops before j. That contradicts minimality. Hence Δⱼ≠0. Conversely, a pair beginning earlier would put a nonzero vector in the leading kernel. Together these checks identify the cell rank.

Still assumed are the discriminant test and frame-product identities. For nonzero discriminant the cell rank is the separate top case n.

## 819 · How many directions do the two flags share?

Keep agreement and zero discriminant from chapter 818. Leave out the final column of each frame. The first ϱ columns span A and γA. Call their intersection Iγ. Imagine crossing off directions that the other side already supplies. How many columns must we keep?

From j onwards a shared pair has a nonzero coefficient in the current slot and zeros later. Subtract multiples of these shared vectors, starting at the last occupied slot. Every vector of γA is now a sum of something in Iγ and something in the first j columns. The same works for A.

Any overlap of that prefix with Iγ would give a common vector stopping too early, ruled out in chapter 818. The dimensions therefore add. Conversely this equation pins down j because a cell rank exists and satisfies it.

$$
j+\dim I_\gamma=\varrho.
$$

A different count enters chapter 795. Project the vectors perpendicular to both frames to obtain the linked space X₀ᵞ. The kernel is Iγ. For a cell of rank j the dimension rule reads

$$
\dim X_0^\gamma+\max(0,j-\varrho)=k.
$$

Lean subtracts natural numbers here. Every lower cell has all k directions, while the top cell loses one. Even two full domains need not give a full common link. The two maps must send the same input to the same output.

Still assumed are the frame dimensions and link isometries. The top cell has nonzero discriminant and uses a separate dimension argument.

## 820 · Which terms actually reach the estimate?

Write D for the discriminant and C for rational character agreement. The set Γ* sent to the estimates of chapters 793–795 keeps every term with D≠0. When D=0 it keeps precisely the agreeing terms whose two isotropic spans differ.

$$
\begin{gathered}\gamma\in\Gamma^*\iff D\ne0\\ {}\lor(C\land D=0\land A\ne\gamma A).\end{gathered}
$$

Move the frame by allowed unipotent motions on both sides. The intersection is carried to an isomorphic intersection, agreement is preserved and the discriminant test stays the same. This stability lets us split the sum. One fixed norm-one pair (ζ,1) recurring from index zero forces D=0 and equal spans, hence excludes membership even without C. This includes all Bessel subgroup elements.

Now take a term outside Γ* but off the subgroup. If C fails, the entire stable family of such terms has zero sum by chapter 814. If C holds, the spans coincide. Chapter 819 gives j=0 and hence a norm-one pair from zero. The pair (0,0) would occur trivially for every motion. Chapter 792 shows why this off-subgroup possibility would hit an excluded nonidentity scalar coset. For an allowed reduction s there are no such labels in the block.

$$
A_s(R_0^{\,c})=A_s(\Gamma^*).
$$

One discarded family sums to zero. The other is empty in the chosen block. This supplies the exact replacement used before chapter 804 combines the bounds. What remains is to justify the size assigned to each surviving orbit and the count of pairs of orbits.

Still assumed are the admissibility and field hypotheses, the scalar exclusion on Ω with s in Ω, and the later quantitative orbit and denominator estimates.
