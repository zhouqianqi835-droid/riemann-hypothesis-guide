## 690 · Which functions can survive both tests?

Recall the radical in chapter 684. It is a group of shears. Averaging along it makes a function insensitive to those shears. The mean is still fixed by averaging against the kernel e at infinity. Write T for that second operation.

$$
Tf(y)=\int e(g) f(yg)\,dg
$$

Call V the bounded continuous functions which are both fixed by T and invariant under the shears on the left. We want to show V has only the zero function. Even two perfectly good projections can have a common nonzero output. Some geometry has to enter.

Here is the plan. Stretch in one direction and shrink in its partner. On V the resulting translation is close to doing nothing. Now multiply functions by a slowly turning complex phase and project back. Repeating this operation turns a small phase shift into a sign reversal. We will see why these two behaviours are incompatible.

Still assumed are the local kernel and dilation hypotheses. Chapters 691–697 follow this vanishing argument. Chapters 698–712 follow the separate size estimates needed when the remaining directions are integrated.

## 691 · Why can we project back after each turn?

The code asks more of an idempotent kernel than the familiar equation e∗e=e. Besides continuity, integrability, the rule that e(g⁻¹) is the complex conjugate of e(g) and a nonzero value at the identity, it asks for a formula with an inserted translation.

$$
\begin{gathered}\int e(z)e((zx)^{-1}y)\,dz\\=\frac{e(x^{-1})}{e(1)}e(y)\end{gathered}
$$

Put x equal to the identity. Since the denominator is nonzero, this gives e∗e=e. Two applications of T can be combined using absolute integrability for bounded inputs, so T²=T. Also, T acts by right translates. Any symmetry on the left passes through it.

Thus whenever the phase preserves the left symmetry, applying T restores the fixed point condition too. Chapter 190 explains the normalization of the concrete kernel. The local gap theorem supplies the stronger identity by orthogonality, and chapter 683 assembles the places.

Still assumed are the analytic hypotheses on e. Projection alone does not settle whether a nonzero function lies in V.

## 692 · How do you stretch a vector of length zero?

In the form with matrix J an isotropic direction pairs to zero with itself. It can pair to one with another such direction. Multiplying them respectively by a and 1/a for positive real a preserves every pairing in this plane. The ordinary Euclidean size of each vector can change.

In the frame x take the ordinary orthogonal projection p onto the columns of x⁻¹A, where A spans the isotropic directions. Their J images give the other projection q=JpJ. The zero pairings give pq=0. For a=1+c use

$$
b_x=I+c p-\frac{c}{1+c}q.
$$

The two coefficients change the two scales to a and 1/a. On the rest the matrix is the identity. Because the projections are orthogonal, its distance from the identity is at most c. Conjugating back gives g with gA=aA. The definition also requires w*Jgv=w*Jv whenever v and w are both J-orthogonal to the columns of A. This second condition controls what the dilation does away from the chosen directions.

Still assumed are c positive and J Hermitian with J²=I. The same scale works for every x. The small matrix itself is allowed to depend on x.

## 693 · Why does one translation move so little?

Pairs (a,z) in a group D record a transformation and its scale. Scale one describes the radical. Choose a fixed pair with |z|≠1 and let Uf(y)=f(ay). It preserves V because right convolution commutes with left translation and the scale one subgroup is normal in the dilation group.

At y choose a small b with (yby⁻¹,z) in D. The scales cancel in the quotient of those two transformations. Therefore

$$
\begin{gathered}(yby^{-1}a^{-1},1)\in D\\f(ay)=f(yb).\end{gathered}
$$

A bounded continuous function need not change uniformly little under small right shifts. But f=Tf on V. Rewrite the change at y as an integral against the difference of two translates of e. That difference has small integral norm in a neighbourhood of the identity, independently of y.

$$
\|I-U\|\le\tfrac12
$$

Still assumed is the common nontrivial scale available for this neighbourhood. Choosing a different scale at each point would break the cancellation.

## 694 · How do many tiny turns make a minus sign?

At one infinite place measure the logarithm H(y) of the ordinary norm of y⁻¹A. The matrix there must be nonzero. Dilation by z shifts this logarithm by −τ where τ=log|z| is nonzero. This H is separate from the reciprocal lattice minimum of chapter 676.

$$
\begin{gathered}\chi(y)=\exp\!\left(\frac{-i\pi H(y)}{\tau n}\right)\\\chi(ay)=e^{i\pi/n}\chi(y)\end{gathered}
$$

Shears have scale one, so multiplication by χ preserves their invariance. Put Sf=T(χf). Chapter 691 puts Sf back in V. Moving U across S contributes exactly the factor in the second line because T commutes with left translation.

$$
US^n=-S^n U
$$

Here n is a positive integer we may take as large as needed. Each crossing turns through π/n. Their total stays π even as the individual angles shrink.

Still assumed is the logarithmic shift identity. We next need to rule out the possibility that projection simply discarded a nonzero input during those turns.

## 695 · Why can the turn lose no information?

Compare T(χf)(y) with χ(y)Tf(y). Only the change of phase between y and yg matters. This avoids an impossible demand that the logarithm stay bounded over the entire group.

$$
\begin{gathered}|H(yg)-H(y)|\le\ell(g)\\ M=\int |e(g)|\ell(g)\,dg\\\|Sf-\chi f\|_\infty\le\frac{\pi M}{|\tau|n}\|f\|_\infty\end{gathered}
$$

The last inequality uses Tf=f and the fact that the length of a chord is at most its arc length. Chapter 683 supplied the finite weighted integral needed here. Choose n large enough that the multiplier is strictly below one.

If Sf=0 the left hand side is exactly the norm of f. A positive norm cannot be at most a strict fraction of itself. Thus S has zero kernel. This proves injectivity even without an inverse formula.

Still assumed is the uniform increment bound on H. Having norm one for χ by itself only guarantees that the multiplication step is reversible.

## 696 · How does a sign force a whole space to vanish?

Write X=Sⁿ. Expand the right side below. The terms UX and XU cancel because UX=−XU.

$$
\begin{gathered}2X=(I-U)X+X(I-U)\\2\|X\|\le2\|I-U\|\,\|X\|\le\|X\|\end{gathered}
$$

This is possible only for X=0. Thus applying S repeatedly sends every vector to zero. But if S is injective and fixes zero, the only vector that can arrive at zero after one step is zero. Work backwards n times.

$$
S^n f=S^n 0\ \Longrightarrow\ f=0
$$

There is no finite dimension assumption. In particular this proof can be used before chapter 687 proves finite dimension. The small Lean check isolates that backwards argument. Dropping injectivity leaves the constant zero map on a space with two elements as a counterexample.

Still assumed are both operator estimates with the same translation and phase. We have proved the simultaneous fixed space V is zero. The input to the desired integral need not yet be fixed.

## 697 · Which function does the zero theorem kill?

Start with any bounded continuous radical invariant f. Apply T. Right averaging respects left invariance, and T²=T makes the result a fixed point. So Tf belongs to V. The preceding argument gives Tf=0. It does not require f itself to vanish.

For the actual radical mean Ψ the proof has one more fact. The original form is already fixed. Finite mass and the integrability of e permit exchanging the two integrations. Hence

$$
\Psi=T\Psi=0.
$$

Chapter 686 uses this equality to estimate a value by oscillation. The slider shows repeated halving toward a floor c≥0. Lean takes a shortcut. Let s be the supremum of the bounded-above function. Use |s| as its nonnegative upper bound. Each value is at most |s|/2 or at most c. Thus s≤max(|s|/2,c). If s>c, both terms would be strictly below s. Chapter 687 uses the same argument with floor zero.

Still assumed are the finite covolume and rational invariance required for the mean. This completes the vanishing chain. Measuring the surviving directions of a frame is a separate task.

## 698 · What information survives a change of frame?

Imagine two lists of arrows. Record every pairwise inner product in a table, the Gram matrix. If a single isometry moves the first list onto the second, the tables agree. Witt’s theorem supplies the converse under hypotheses.

$$
X^*JX=Y^*JY\ \Longrightarrow\ \exists g\in U(J),\ gX=Y.
$$

Over the field here J is invertible Hermitian, the involution is nontrivial and both lists are independent. The Gram matrix itself can be singular. Drop independence and even a lone zero vector and a nonzero isotropic vector have the same table. An invertible map can never take one to the other.

The integral version for the standard form asks for primitive frames and the stated primitive 5040th root hypothesis. It corrects an invertible map a by a matrix of the form I+W(a* a−I). The correction fixes X because a* a X=X. This preserves the prescribed images while repairing the metric.

Still assumed are the hypotheses of the applicable version of Witt. Existence alone gives no smooth choices or volume estimates. These frame tools support a separate branch of the study.

## 699 · How do we move smoothly near a null vector?

For the sign matrix J a nonzero null vector x₀ satisfies x₀*Jx₀=0. That makes a direct reflection formula risky. Choose a partner y₀=Jx₀ instead. Its pairing with x₀ is ordinary squared length.

$$
x_0^*Jy_0=x_0^*J^2x_0=\|x_0\|^2>0.
$$

The reflection denominator is x*Jx/2−x*Jy₀. At the centre it is strictly negative, so it stays nonzero nearby. Move x₀ to the partner, then the partner to x. A smooth change of inputs keeps the formula in its safe region while agreeing locally with the original input.

The resulting matrix entries are smooth over the reals. The promise that it carries x₀ to x applies only to nearby null targets. ConeImage uses precisely that local promise.

Still assumed is x₀≠0. The origin is a different orbit.

## 700 · How can a thin neighbourhood bound one fibre?

Think of the fibre as the points with π(x)=b. Measure the mass of a nonnegative test K above every open patch S lying sufficiently near b. Compare it with the size of S downstairs.

$$
\begin{gathered}\int_{\pi^{-1}S}K\,d\mu\le C\nu(S)\\\Downarrow\\\int K\,d\ell\le C\end{gathered}
$$

LeFibreMeasure names this implication for every lower semicontinuous K and every C. It is an upper bound. No quotient by the measure of a singleton is taken.

Here is the engine when the fibre integral A varies lower semicontinuously. If C<c<A(b), a whole neighbourhood has A>c. Choose a nonempty open S inside it with finite positive mass. Then cν(S)≤∫ₛ A≤Cν(S), impossible. If {b} has zero mass, a spike at b alone would evade every average. Lower semicontinuity prevents exactly that spike.

Still assumed in this argument are local finiteness and positive mass on nonempty open sets. The Lean check isolates the cancellation step.

## 701 · Which half of a complex coordinate is free?

Write a vector as (s,t,w) with a hyperbolic pair s,t. Their contribution to its Hermitian length is twice the real part of the pairing. In the complex case the equation reads

$$
2\Re(\bar t s)=\delta^{-1}b-w^*Tw.
$$

With t invertible, choose one solution and add ta with a purely imaginary. This leaves the real part unchanged. The chart integrates over t,w and the skew variable a with the chosen measures. Its general formula uses a trace-one element in place of one half.

The ring inverse has a value even at nonunits. The proof uses the chart equations where t is a unit, a set of full measure here. Integrating the resulting slices over b recovers ambient volume. Continuity for compactly supported continuous tests upgrades uniqueness from almost every b to each b.

Still assumed are the local place hypotheses and Hermitian T. The exceptional set in t is different from an exceptional set of target levels.

## 702 · Which constraints are coupled?

A floor groups two partner directions of a hyperbolic plane. Each has zero length and they pair to one. The subgroup at floor b fixes every earlier floor pointwise. The frame selects one member of each pair and a distinguished middle vector.

$$
h(e_i,y)=(Jy)_i,\qquad h(y,y)=y^*Jy.
$$

When adding y, its pairings with earlier directions prescribe coordinates of Jy. Its own length is the remaining quadratic test. For a dual partner we must also prescribe its pairing with the first member on the same floor. Arbitrary independent choices would violate this extra equation.

For both additions the complex estimates place one half of the specified measure under the fibre bound. Replacing that by the whole measure would strengthen the conclusion without justification.

Still assumed are the prescribed target coordinates. The floor index orders pairs. The level index used for triangular entries distinguishes their two sides.

## 703 · How much freedom does a shear have?

Moving a partner into the higher directions by v changes its length. A correction along the null direction cancels that change. Only the trace of the correcting parameter is prescribed.

$$
\begin{gathered}q=\tau h(v,v)-\beta\\\tau+\bar\tau=1,\quad\bar\beta=-\beta\\q+\bar q=h(v,v)\end{gathered}
$$

Over the complex numbers take τ=1/2. The imaginary part can slide freely, just as in chapter 701. The partner e★ moves to e★+v−qe. The Heisenberg element packages this freedom into an isometry that respects the earlier columns.

Every element of the Bessel unipotent group has a unique ordered product of these floor group factors. This permits integrating one factor at a time. It does not allow permuting them.

Still assumed are the trace-one choice and the invertibility and Hermitian symmetry of the split form.

## 704 · Where can elimination get stuck?

Ordinary elimination divides by a pivot. Here the leading minors of the table of pairings between a frame and its image control the pivots. With minors of orders 1 through ρ nonzero over a field, left and right shears expose a swap with scales and a remaining isometry.

$$
\gamma=u^{-1}(w_p\sigma)u'.
$$

The shears u and u′ are in the group from chapter 703. The residual σ fixes the earlier pairs. In the integral theorem the relevant minors must have inverses in the chosen subring, alongside the integrality and unimodularity hypotheses. Being nonzero is too weak there.

On the full cell, equality of factorizations pins down both shears, σ and the used entries of p. Lean indexes p by all natural numbers but proves equality only on the finite range used for swaps.

Still assumed are the pivot hypotheses, a trace-one element and an invertible Hermitian split form. No statement here covers every orbit outside this cell.

## 705 · Can we solve inside a chosen block?

Pick a block whose rows in the form matrix are rows of the identity. It contributes squared length without mixed terms. Freeze the rest. The block z must supply whatever length remains.

$$
\|z\|^2=\text{target}-h_{\rm rest}.
$$

The proof exchanges which variables are integrated on a fibre. A bound M for every residual target inside the block box then works uniformly over the other coordinates. A solved block means a controlled conditional integral, even when there are many solutions.

For the complex identity block the level β=ti gives squared radius 2t. A negative target contributes zero. In complex dimension k≥2 the mass varies like the squared radius to power k−1. If every coordinate has modulus at most R, the squared radius is at most kR².

Still assumed are the disintegration and uniform box bound. The complex sphere construction supplies these under its dimension hypothesis.

## 706 · Where does the Fourier saving come from?

Give each of the two variables its own solved block. Reserve d more coordinates for a Fourier transform. The combined list must be injective, so no index is used twice. Identity rows on the inner coordinates and the solved output block keep the two solved variables from pairing directly.

The remaining phases can be separated. Cauchy–Schwarz pays for the outer input volume and input fibre bound. Integrating over the output gives the other volume and fibre bound. Plancherel controls the squared norm in the inner coordinates, contributing the factor

$$
\left(\frac{K}{\operatorname{mod}(\xi)}\right)^d.
$$

Here K is the local kernel bound and ξ is a unit. This factor helps when the modulus exceeds K. In a separate product lemma, applying a contraction in one variable and then the other proves the product bound under measurability and integrability assumptions.

Still assumed are the disjoint indices, the required rows and measurability of the output coordinate set. Merely finding two individually good blocks does not ensure both can be used together.

## 707 · When can we reconstruct an exact value?

In chapter 380 the periodic function is continuous, the characters form a dual family and the coefficients are summable. With the positive character in the coefficient integral, the inverse uses the opposite index.

$$
\begin{gathered}a_i=\operatorname{mean}_y\,\chi_i(y)F(y)\\F(x)=\sum_i\chi_{-i}(x)a_i\end{gathered}
$$

Summability gives uniform convergence. Continuity lets an equality in squared mean determine values everywhere on this quotient. The estimate in chapter 706 alone would miss changes at a null point.

Chapter 171 has a different exact identity. For A+A* positive definite and complex volume divided by π per coordinate, the Gaussian integral is

$$
\int e^{-x^*A(x-a)}\,dV=\frac1{\det A}.
$$

Only one factor is shifted. Diagonal reduction and the one-variable integral handle this asymmetric expression. Replacing it with a translated squared norm would change the integrand.

Still assumed are the separate hypotheses of each identity. Neither exact evaluation is a premise of the two-block estimate.

## 708 · Why can the size descend to an orbit?

Here a Bessel function is a bounded measurable vector-valued function with two transformation laws. A shear u contributes a complex phase. An embedded compact motion h acts by a unitary matrix.

$$
\begin{gathered}W(uy)=\chi(u)W(y)\\W(hy)=\rho(h)W(y)\end{gathered}
$$

A Bessel subgroup element factors into these motions. Each preserves length, so the norm is constant on a left orbit even when the vector changes direction. This is why integrating size over representatives can make sense.

The same works after integrating β(y)W(gy) in y. For fixed left multiplier s the same isometry acts on every summand. A different multiplier at each y could change cancellation.

Still assumed are the two transformation laws. Constant norm by itself does not imply either law.

## 709 · How much of an orbit lies in a tube?

The free matrix entries carry ordinary product volume under the chosen Haar measure. This follows by regrouping coordinates and accounting for the shear in multiplication. A ball adapted to the different scaling of entries gives a finite positive patch Ω in the frame-fixing unipotent subgroup.

For T≥8r form the compact tube B of all uy with u in Ω and matrix norm of y at most T. Every such y sees at least the base patch. For arbitrary y the slice satisfies

$$
\mu_0\{u:uy\in B\}\le3\mu_0(\Omega).
$$

Thus an integral over the tube has controlled repetition. The construction also bounds matrix norms throughout B by T to the tenth power. Compactness alone would give no uniform factor of three.

Still assumed is the size threshold. The lower inclusion applies only to y in the starting ball.

## 710 · How do we restore the missing columns?

Start with an s-finite measure m on the group. Mapping g to the transformed frame gF must give a measure bounded by the Gram fibre in the sense of chapter 700. Average on the right over the motions that fix those columns. The convolution counts completions without changing the starting frame.

First append the dual partners from chapter 702. The remaining complement is definite, so a compact unitary average supplies the final columns. Write Vⱼ for the chosen unitary volumes. The result is a measure inequality

$$
m*\mu_{\rm fix}\le\frac{V_r}{V_k\,2^{\rho+1}}\,dg.
$$

The intermediate bound has denominator 2 to the power 2ρ+1. The dual-column measure already included a half per partner. Restoring the unscaled fixer contributes 2 to the power ρ. Forgetting this step would claim too small an upper bound.

Still assumed is the starting Gram bound. This comparison is an input to the later Bessel mean-value argument. It does not assert equality of the measures.

## 711 · Which symmetry does the squared norm estimate require?

Return to the special kernel ψ of chapter 691. Suppose F*ψ=F and ψ*x=x. Its real identity value d is the integral of its squared modulus, hence positive by nonvanishing at the identity and the kernel identity.

Let ž(a)=z(a⁻¹). The theorem needs z integrable and allows its squared integral to be infinite. The Schur estimate on the orbit measure ν gives, for finite right-hand norms,

$$
\|(F*x)*\check z\|_{2,\nu}^2\le\frac{\|x\|_2^2\|F\|_{2,\nu}^2\|z\|_2^2}{d^2}.
$$

The two projection identities account for two factors of the normalization in the squared bound. The proof works with translates of F in a Hilbert space and compares their weighted average with the convolution via Fubini.

Watch the hypothesis F(sy)=c(s)F(y) with |c(s)|=1. A unitary matrix in chapter 708 may turn a vector into a different direction. Norm invariance alone cannot supply a scalar. The subgroup and its action must be checked at the application.

Still assumed are the orbit measure conditions, boundedness and integrability in the statement. The estimate controls an integral, leaving point evaluation open.

## 712 · How can an integral control a single corner?

On an interval set φ(t)=‖g(t)‖²(t−ε)/ε. This continuous function runs from −‖g(0)‖² to zero, so its image has length at least ‖g(0)‖². The integral of |φ′| bounds that length above. Estimating the derivative leaves only squared sizes of g and its derivative. On a cube, repeat one coordinate at a time. Each step asks for one more derivative.

Let D count coordinates, L count allowed derivative choices and Λ bound the coupling to the next family of functions. For almost every ω, on every coordinate slice and for every word i, assume the partial derivative of fᵢ has norm at most Λ times the sum of the norms after prefixing each of the L letters. If every word through length D has integrated square at most K on the cube and parameter space, then for side 0<ε≤1,

$$
\int\|f_{\emptyset}(0,\omega)\|^2d\sigma\le\left[\frac{2(1+(L\Lambda)^2)}{\varepsilon}\right]^D K.
$$

This controls the corner while still integrating over ω. It is the local tool for a later Bessel estimate. The same file has a separate tool for counting many samples. Separation m makes open balls of radius m/2 disjoint. Within radius R their count is at most (1+2R/m) to the real dimension. Chapter 129 uses the resulting inverse-power tail bound.

Still assumed are the derivative and uniform integral estimates. Contrast this with chapter 684, where projection and the incompatible sign force an exact zero. The later Bessel applications remain to be read.
