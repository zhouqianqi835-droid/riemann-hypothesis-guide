## 666 · How do we count a whole orbit once?

In this part a period means integrating a product over a subgroup, counting points related by rational symmetry just once. The integral has two jobs. At the infinite places it must produce a map respecting a group action. At the finite places it must count classes with the right weights. We will put them back together in chapter 689. Start with the counting problem.

Picture copies of a point g labelled by rational changes of coordinates γ. A function F unchanged by these changes has the same value at every copy. Counting them all would repeat the value. Give the copies nonnegative weights β adding to one.

$$
\begin{gathered}\sum_{\gamma\in\Gamma}\beta(\gamma g)=1\\ \int_{\Gamma\backslash G} F=\int_G\beta(g)F(g)\,dg\end{gathered}
$$

This is what cutoff means here. One can put the whole weight on a single copy or spread it around. On the right the measure still lives on the original group. It is only for invariant observables that the choice washes out. The code defines a chosen weight even before proving that a suitable one exists. To construct a valid one, cover the space by countably many compact sets. On each discrete orbit take the first set it meets and divide one equally among the points of intersection. Properness makes that count finite.

Still assumed are existence and measurability of the cutoff and the invariant measure hypotheses. For the discrete subgroup used here, properness supplies the cutoff.

## 667 · How does a quotient move across an integral?

Take two bits s and x. Flip them together. There are two orbits, equal bits and different bits. Choosing s=0 keeps one pair of each kind. So does choosing x=0. If F is constant on each orbit, the two totals agree.

$$
F(\gamma s,\gamma x)=F(s,x)
$$

This is weaker than requiring invariance in both variables separately. The proof observes that β(s) and β(x) are both legitimate weights for the same diagonal action. It transfers integrability and uses iterated integration to put each weight beside its own variable.

Multiplying the two cutoffs would keep only (0,0) in the example. That loses the entire unequal orbit. The Lean panel tests the correct move and gives a failure when diagonal invariance is dropped.

Still assumed are the normalization along the acting group, measurability and integrability with the first weight. No independent symmetry in each coordinate is needed.

## 668 · When does translating force zero?

Suppose averaging translates of F multiplies it by a. Translating the measure on a subgroup scales that measure by d. Unfold in stages. If the original integral were nonzero there would be a slice with nonzero integral I. Integrating the translated slice in the two orders gives

$$
a I=d I.
$$

Consequently a mismatch forces the original integral to vanish. The code starts from a nonzero integral because Lean assigns zero to a nonintegrable Bochner integral. Nonzero therefore supplies integrability for the argument. A zero result alone cannot certify convergence.

For a single translation u with F(uy)=cF(y), a nontrivial phase c has modulus one and differs from every nonnegative real scale. To handle a possible failure of u to act on the quotient, the proof constructs a closed group preserving the size of the error in this very equation. It contains both Γ and u. Inside it the averaging argument applies.

Still assumed are continuity and rational left invariance. The trick constructs the subgroup needed for this calculation. It gives no unrestricted right to translate a quotient.

## 669 · Why does unfolding leave a stabilizer?

Imagine six permutations acting on three labels. Two permutations send the first label to any given target. Summing over all six as if they were six different targets would double the answer.

For a label y write S for the elements fixing it. Assume that moving the label and the point together leaves the summand k unchanged. Then

$$
\begin{gathered}\int_{\Gamma\backslash G}\sum_{z\in\Gamma y}k(z,g)\,dg\\=\int_{S\backslash G} k(y,g)\,dg.\end{gathered}
$$

The translates that move y have filled out a larger region of integration. Those that fix y still count as duplicates. The proof first checks nonnegative sums of sizes. It can start from finiteness of the integral of that sum, or from integrability of the representative term on the larger region.

Still assumed are the discrete image, injective group map, measurability and simultaneous symmetry. Ordinary unfolding is the special case with no stabilizer left.

## 670 · What survives after a coordinate disappears?

Write a point as n i(m) k. The first piece lies in a closed subgroup N, the middle comes from a homomorphism and the last lies in a compact group. Existence of such a factorization suffices. The parameters need not give unique addresses.

If F ignores left multiplication by N then n disappears from its value. But conjugating N by i(m) changes its measure. Write w(m) for the multiplier in the integral of a test function composed with that conjugation. The formula keeps this weight.

$$
\begin{gathered}\int_{\Gamma\backslash G}F\\=c\int_{M\times K}w(m)F(i(m)k)\\ d\alpha(m)\,d\kappa(k)\end{gathered}
$$

The code finds one nonzero real c before choosing F. The middle measure α already accounts for the discrete translations there. The constant term calculation checks the subgroup hypotheses before using the formula.

Still assumed are the discrete decomposition, compactness modulo the subgroup inside N, the conjugation law and weighted integrability. A nonzero constant need not be one.

## 671 · Whose coordinates make a point rational?

An adele keeps one coordinate at each place of a number field, integral at almost all finite places. A single field element gives a linked family of coordinates. Choosing a separate field element for every coordinate would miss the link.

The space comes with a Hermitian matrix J over the field and a change of coordinates x. In the new frame the form has the prescribed signs at infinity and is the identity at the finite places. Write D for this standard form.

$$
\begin{gathered}x^*Jx=D\\g\in\Gamma\ \Longleftrightarrow\\xgx^{-1}\text{ has entries in }E\end{gathered}
$$

Here g already preserves D. In the reverse direction recover one field element per entry. Injectivity of the diagonal embedding brings preservation of J back to the field. This explains why entrywise recovery suffices. The group condition was present before the test.

Still assumed is the frame equation. The block map used by the period combines the frames by direct sum and reorders the coordinates. Rational points remain rational under these operations.

## 672 · Why change two places together?

The involution in a Hermitian form exchanges a place w and its conjugate. The component of a unitary matrix at one determines the other. In particular, if one is the identity, so is its partner.

$$
T=S\cup\overline S,\qquad g=g_T g_{T^c}
$$

Keep g on T and replace it by the identity elsewhere. This construction uses a selector that is one on T and zero off it. Closure under conjugation makes the selector compatible with the involution. The complementary factor is obtained by multiplying g by the inverse of the first factor on the left.

At each place one of the factors is the identity. Hence they commute even though arbitrary matrices need not. Both stay integral if g was integral. A fixed place of conjugation contributes only once.

Still assumed is the unitary relation. The construction gives independent regions. Choosing unrelated values inside one conjugate pair would violate that relation.

## 673 · How do we approximate an exact isometry?

Approximating entries independently risks spoiling the form equation. First use a coordinate chart. The key operation takes a matrix to its skew part for J, called u. This is a linear condition over the fixed field.

$$
\begin{gathered}u^*J=-Ju\\C(u)=(I-u)(I+u)^{-1}\end{gathered}
$$

Expanding the two expressions (I±u)*J(I±u) gives equal matrices because the cross terms cancel. When the denominator is invertible the transform preserves J. Applying the transform twice returns the starting point on its domain.

A target could hit the singular part of this chart. A norm one scalar c moves the chart. Given a rational approximation A, take the skew part u of C(cA), then use c⁻¹C(u). The formal definition returns the identity if I+u is singular. The convergence proof works where the actual formula applies. There are only finitely many bad choices at each controlled place, so a common choice works. After rational approximation and transforming back, an extra finite component trivial on the selected set corrects the other places.

Still assumed is the approximation theorem for the underlying entries. The dense family in Lean consists of products of rational points with those extra components. Density of the rational subgroup in the whole adelic group would be a different claim.

## 674 · Why does a level have an index?

Let K₀ be the group of matrices integral at every finite place in our unitary group. A principal level requires every entry of g−I to be divisible by a. Such levels for nonzero integer moduli fit inside arbitrarily small neighbourhoods of the identity. A multiple of the modulus makes the group smaller.

$$
[K_0:K(a)]\le N(a)^{n^2}
$$

The index counts the different reductions achieved. There are n² entries and N(a) possible residues per entry. Counting every matrix gives an upper bound even when many are forbidden.

A second construction takes the inverse image of a subgroup H in a product of residue matrix groups. For a finite list of distinct places with no conjugate on the list, the reduction map is onto. Here the level index equals the index of H exactly. Chapter 672 explains the restriction on the list.

Still assumed for this exact count are the specified independent places. The index will divide the final answer because the volume of K₀ is normalized to one.

## 675 · How can we find a manageable frame?

We need a compact set meeting every relevant orbit. Start with a frame z. Keep the rational vectors whose coordinates after applying its inverse are integral at all finite places. Measure their lengths using the infinite coordinates. This gives a lattice problem.

Choose a shortest nonzero vector. Then choose a shortest one outside its span, and repeat. The lengths grow weakly. If there are f complex places, the adelic Minkowski estimate bounds their product with a determinant correction.

$$
|\det z|_{\mathbb A}\prod_j \ell_j^{2f}\le C(E,n)
$$

The first counting argument compares points in a translated half box. Subtract a chosen point there and the differences fit inside the full box. For the product estimate the proof uses the successive choices to rule out a competing short vector in the rescaled coordinates.

Still assumed is the lattice construction. These columns form a basis over the field. They need not generate the integral lattice. Also a product bound permits a long column if another becomes very short.

## 676 · Why measure the shortest vector upside down?

For the lattice at g take the infimum of all nonzero lengths together with 1. Call this λ. It stays positive by finiteness in bounded balls. Its reciprocal H is at least one and grows when a vector gets short.

$$
\begin{gathered}\lambda=\inf(\{1\}\cup\{\ell(v):v\ne0\})\\H=1/\lambda\end{gathered}
$$

For a definite form a vector shorter than one would have self pairing zero. The pairing is integral and the bounds at infinity force vanishing by the arithmetic norm. A definite form permits no such nonzero vector. Thus λ=1 throughout this case.

To get several short independent vectors, the proof controls the dual lattice, bounds how far any point is from the scaled lattice and deduces that short vectors span. With the required integer N in the different ideal, the resulting basis lengths are bounded by a fixed constant times H. Chapter 115 uses its standard version to choose rows by transposing the basis.

Still assumed is the arithmetic control of the dual via the trace pairing. For mixed signs an isotropic vector, meaning one with self pairing zero, can be nonzero.

## 677 · How can counting empty matrices give volume?

Sort bases by a list x of integer exponents. Dividing the columns by the corresponding powers of two keeps the normalized frames in a fixed compact region. A lower determinant bound prevents singular limits there.

There are infinitely many possible lists. For a fixed list, group the bases by their rational Gram matrices. Two bases with the same Gram matrix differ by a rational isometry. This lets the proof bound an integral of counts by summing over Gram matrices. The bound on their number meets a reciprocal factor in the weight, leaving summable terms of the form

$$
\prod_i q^{-|x_i|},\qquad q>1.
$$

The theorem controls the integral of the number of rational matrices with t columns lying in a transported compact set, under the rank condition 2t less than n for nonempty rank. Take t=0 and the entire space of such matrices. There is exactly one empty matrix. Its count is the constant function one, whose integral is the volume.

Still assumed are the profile estimates and the strict rank condition where applicable. This argument proves finite volume. To get finitely many classes we will also use definiteness.

## 678 · Where does the finite list come from?

For a fixed height ceiling R the short basis lies in a bounded box. Its Gram matrix is rational and lies in a compact adelic set. Discreteness leaves only finitely many possible Gram matrices. Choosing an anchor for each lets a rational isometry bring every such point into a single compact set.

$$
\begin{gathered}H(g)\le R\ \Longrightarrow\\ \exists\gamma\in\Gamma,\ \gamma g\in C_R\end{gathered}
$$

This is the Mahler criterion used here. With equal signs the height is always one, so one compact set meets every orbit. In the all positive case project to the finite part. The right translates of an open level cover that compact image. A finite subcover supplies finitely many double classes.

One other finiteness matters. The intersection of the discrete rational subgroup at the finite places with a conjugate of the compact level is finite. Those intersections measure repeated descriptions of a class.

Still assumed for this projection are the all positive setting and the finite part discreteness statement. We now have both the finite list and its symmetry groups.

## 679 · Why divide by the number of symmetries?

Average F at infinity to get f on the finite adelic group. Here “finite” describes the places. The group itself can still be infinite. Suppose f is unchanged by the level K on the right. Around a representative g, the rational elements carrying the neighbourhood gK back onto itself form a group

$$
A_g=\Gamma_f\cap gKg^{-1}.
$$

If one rational translation reaches a given copy, composing it with each stabilizer element gives exactly the same copy. Unfolding the neighbourhood would count it once per symmetry. Divide out that repetition. With the standard integral subgroup K₀ of volume one, every K neighbourhood also carries the same volume factor.

$$
\int F=\frac{1}{[K_0:K]}\sum_{[g]}\frac{f(g)}{|A_g|}
$$

The two divisions have different jobs. The index concerns the chosen level everywhere. The stabilizer can change from one representative to another. Conjugation preserves its order when the representative changes within a class.

Still assumed are the positive signs, continuity and rational left invariance of F and the K symmetry of its average. The next step handles an average that may need a smaller level.

## 680 · Which level really enters the sum?

Look at the subgroup S of K that actually fixes f on the right. A smooth function here has open stabilizer. The intersection S is open in compact K, hence of finite index. Use the finer classes and compensate for the refinement.

$$
\begin{gathered}S=K\cap\operatorname{Stab}_R(f)\\ I_K(f)=\frac{\operatorname{Sum}_S(f)}{[K:S]}\end{gathered}
$$

The sum already includes the stabilizer weights of chapter 679. Shrinking a fixing subgroup by index r multiplies the weighted sum by r. Double counting the rational elements that transport one coset to another proves this even if some of the finer pieces are identified again.

Lean calls this expression classIntegral. It is defined by finite sums with K assigned volume one. For the original measure divide by the index of K in K₀ as well. Indices multiply down a chain. That is why changing the reference level does not change the period.

Still assumed are finite type and the invariance conditions for these identities. A class integral of the constant one can exceed one.

## 681 · When does a choice of representative disappear?

A vector v at level K is fixed by every element k of K. A right K invariant coefficient f has the same value at g and gk. Those two facts together give

$$
f(gk)\pi(gk)v=f(g)\pi(g)v.
$$

The Hecke operator sums these terms over cosets gK. The definition makes a representative choice. A separate lemma replaces the choices by any list that covers the support once per coset. Left invariance of the coefficient gives control of the output level by permuting the terms.

There is a logical catch. The finite sum notation in Lean has a default value of zero if infinitely many operator summands indexed by cosets gK are nonzero. For the operator of a double coset the proof supplies finiteness under the compact and open hypotheses. A zero returned by the definition alone would tell us little.

Still assumed is the relevant invariance of the vector. The next question is which functions provide these vectors and what extra conditions they satisfy.

## 682 · What has Lean assumed about a form?

In this library automorphic means continuous, unchanged by rational translations on the left, and fixed on the right by some open subgroup of the finite part. A form of type e must also be bounded. The last field in its definition is an implication.

$$
e\in L^1\ \Longrightarrow\ R(e)F=F
$$

Here R(e) averages right translates against e at infinity. If e fails to be integrable, the implication asks nothing. It would be a mistake to apply the fixed point equation from the type label alone. Chapter 683 supplies the premise for the kernels in use.

The finite volume of chapter 677 and boundedness put these functions in the square integrable space. Their Petersson product is

$$
\langle F,H\rangle=\int_{\Gamma\backslash G}\overline{F(g)}H(g)\,dg.
$$

Zero squared norm first gives zero almost everywhere. Rational invariance and the density result for the weighted measure let continuity give equality everywhere.

Still assumed are the specific boundedness and level conditions. Fast decay in the noncompact region will require further work.

## 683 · Why is one convolution enough?

Write R(e) for the operation below. Only the infinite coordinate changes. For an integrable kernel and a bounded measurable input the integral is controlled. Translation continuity of the kernel in the integral norm handles the infinite coordinates. An open right level for the input handles the finite coordinates. Together these give continuity.

$$
\begin{gathered}R(e)F(g)=\int e(x)F(g(x,1))\,dx\\R(e)R(e)F=R(e*e)F\end{gathered}
$$

With the hypotheses on an idempotent kernel, e*e=e. Applying R(e) once thus gives a fixed point. Right level and rational left symmetry pass through. For a countable family of summands, a uniform bound on the sum of their absolute values permits termwise convolution. The symmetry can belong to the whole sum.

For the type kernels in positive rank a large gap condition at each infinite place supplies more. For order B the parameters λ attached to positions with different signature signs must be at least 500n³+B apart. The parameter list stored in the theorem is doubled. The proof obtains an integrable weighted moment, a decay bound and a compactly supported function that reproduces the kernel. These are part of what the source calls a cusp kernel.

Still assumed are the local results entering the product over places. Idempotence explains reproduction. We next need to understand why a particular average is zero.

## 684 · How can an average be fixed and killed?

In a mixed signature space a nonzero subspace can pair to zero with itself. A subgroup of shears associated to such a subspace is called its unipotent radical. Take the mean of the translated function along this subgroup modulo its rational points. Keep the infinite translate variable free and call the result Ψ.

Moving the convolution inside the mean shows it fixes Ψ. Changing variables in the mean also makes Ψ invariant under the real radical. For a cusp kernel the dilation argument kills bounded continuous functions with this invariance.

$$
R(e)\Psi=\Psi,\qquad R(e)\Psi=0
$$

The second statement is the deeper one. The proof measures an isotropic matrix by the logarithm of its size in a moving frame. This local logarithm serves a different purpose from the lattice height in chapter 676. A dilation shifts that logarithm by a constant. Small nontrivial dilations and the kernel moment let it apply the earlier vanishing theorem. The first statement alone would permit many nonzero functions.

Still assumed are nonzero isotropic data at the infinite places, the rational invariance and finite volume of the radical quotient. To use zero mean as a size bound we need a small region containing representatives.

## 685 · How does a short vector constrain an orbit?

A point high in the cusp has a very short lattice vector. Its pairing with some basis vector must be nonzero. Integrality then forces a long basis vector. The product estimate in chapter 675 leaves little room for the other lengths. Pair the remaining ordered lengths from opposite ends. If every paired product were large, multiplying would contradict the small product of the remaining lengths.

Take the initial segments ending at those two opposite positions. Call their column matrices X and Y, taking the smaller length bound first. For rank n=k+1 the paired positions i and k−1−i give ranks i+1 and k−i. Repeating the final column of each segment makes the matrices square without changing either span. The product of their length bounds is below one, so all cross pairings vanish by the arithmetic test of chapter 676. Thus X is isotropic and Y lies in its orthogonal complement. Because one longest column was set aside before pairing, the two segment lengths add up to the original rank. Independence gives exactly the dimension needed for Y to fill the complement. The code expresses spanning with a matrix identity for suitable P and Q.

$$
YP+Q(X^*J)=I
$$

Apply both sides to v with X*Jv=0. The second summand disappears, leaving v=YPv. Conversely the columns of Y are checked orthogonal. This is how the identity certifies the required span.

The reduction argument adjusts each shear by a rational shear so its infinite component lies within δ of the identity and its finite component belongs to the level. It chooses a principal level inside the open subgroup as in chapter 674. Rational and level invariance make both adjustments harmless to the value being estimated.

Still assumed is a sufficiently short minimum relative to the level and δ. The mere existence of an isotropic vector gives no such quantitative cover.

## 686 · Why does one small neighbourhood give every power?

If all the values averaged are within D of a number b and the average is zero, then |b|≤D. Apply that observation to a whole family of infinite translates z. Call the product of their operator norms s(z). To prove order j, track the weighted size

$$
\frac{|F(g(z,1))|}{s(z)^{2j}}.
$$

When δ s(z)² is small, conjugation keeps the shear close. A compactly supported reproducing function makes the oscillation, after dividing by s(z) to power 2j, at most half the current weighted bound. When δ s(z)² is large, the denominator already gives the required saving from the original bound T. Repeated halving stops at that saving.

$$
\begin{gathered}|F(g)|\le T(\delta/\delta_0)^j\\ \delta^n H(g)=\kappa,\qquad j=nA\end{gathered}
$$

At large height this gives a constant times T divided by H to power A. Elsewhere the original bound suffices. The neighbourhood and constant can depend on A and the level. The proof can choose them before choosing F with that kernel and level. This order matters because the next argument will use the same sample points for every F.

Still assumed are the kernel hypotheses and the quantitative cover. Rapid decay supplies a separate bound for every power. It makes no claim that one constant works for all powers.

## 687 · How can finitely many samples detect a function?

Suppose M bounds |F|. Use the first power in the decay theorem. If any point exceeds half the bound, the inequality forces that point into bounded height.

$$
\begin{gathered}|F(g)|H(g)\le M R\\ |F(g)|>M/2\ \Rightarrow\ H(g)<2R\end{gathered}
$$

The Mahler criterion of chapter 678 moves such points into a fixed compact set. Uniform translation control from convolution covers it by finitely many neighbourhoods in which values differ from the centre by at most M/2. If F vanishes at all centres, no point can exceed M/2.

Now repeat with the smaller bound and the very same centres. This time there is no positive floor. Every value is zero. Thus the evaluation map to a finite tuple is injective and linear, which gives finite dimension.

The proof immediately spends this fact. Truncate a possibly unbounded automorphic input by setting large values to zero, convolve, and take a pointwise limit. All the convolved truncations lie in one finite dimensional space, which is closed for pointwise convergence. With integrability at every point the limit is the desired convolution.

Still assumed are a fixed open level and a cusp kernel. The samples are obtained by compactness, with no numerical list or explicit dimension bound promised.

## 688 · How does a scalar function remember a vector?

Return to the standard space, with positive signs and identity frame. At a fixed finite point g a vector φ(g) gives a scalar function by pairing with translates of a highest unit vector v. The compact group at infinity supplies every direction needed to recover the vector.

$$
\begin{gathered}y(x,g)=\langle v,\rho(x^{-1})\phi(g)\rangle\\ \phi(g)=d\int y(x,g)\rho(x)v\,dx\end{gathered}
$$

The d is the dimension of the weight representation. Averaging a rank one measurement uniformly gives one dth of the identity by orthogonality. In the other direction the composition is convolution with the type kernel. It recovers the original function on the specified type. Equivariance preserves the finite level. The Hecke polynomial comparison uses this equivariance at a place distinct from its conjugate, with the auxiliary data called WeilData.

For two algebraic forms with the same finite order level character the two character factors cancel in their Gram pairing. The weighted class sum of that pairing is the Petersson product times d and the level index. These factors have different origins, orthogonality here and volume in chapter 679.

Still assumed are the matching parameter and the standard definite space. The block period uses a different average, with the matrix rank reduced by one.

## 689 · Where does the branching matrix enter the period?

Fix an extra finite coordinate u. Embed h into the larger group as a block next to u, writing the result as j(h,u). The period integrates the smaller form Φ against a scalar coefficient ψₜ of the larger form restricted along j. At infinity the extra coordinate is the identity, so the larger representation R acts through block matrices diag(x,1). Start with the map M of rank at most one sending a vector v to t(v)c, where t is a linear test and c is a fixed vector in the smaller space. Average it with the actions on both sides.

$$
B=\int \rho_0(x)M R(x^{-1})\,dx
$$

Changing variables gives B R(y)=ρ₀(y) B. There is a convention to reconcile first. The actions here use conjugated matrices. Feed the conjugate of the desired unitary matrix into this identity. Conjugating twice restores the original matrix, and the last block stays one. Chapter 662 now does the decisive work. It says every such map is a scalar multiple of the chosen branching matrix A. Hence B=CA. This is the exact point where the algebraic construction reaches the integral.

At a fixed finite point g write the smaller function as Φ(x,g)=L_g(ρ₀(x)c). Let v(g) be the vector of the larger form on the finite block with u. Its scalar coefficient there is t(R(x⁻¹)v(g)). Multiplying these two expressions gives exactly L_g applied to the vector inside the average Bv(g). Thus the inner integral is C times L_g(Av(g)). Chapter 680 now gives

$$
\begin{gathered}\int \Phi(h)\psi_t(j(h,u))\,dh\\=\frac{C}{[K_0:K]} I_K(g\mapsto L_g(A v(g)))\end{gathered}
$$

Here dh means the quotient measure of chapter 666. The source chooses C after t and c but before the two forms, the extra finite point, the family of tests and the level. Nothing here says C is nonzero. In the last path the test uses the dual pairing of chapter 665, so evaluating A really does give the composite seen there.

Still assumed are the branching span, standard space and the stated factorization of the smaller automorphic function. Return to chapter 80 for the size estimate and chapter 87 for the separate detection question.
