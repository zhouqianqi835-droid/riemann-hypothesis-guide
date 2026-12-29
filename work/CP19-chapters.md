## 136 · What can a false lift imitate?

Return to chapter 134. The adjoint of gluing reads a large form through a smaller block. Suppose a form Ξ shares a local signature with the lifts we want, but is orthogonal to every genuine lift in our chosen space. Could it still affect that measurement?

Here a lift starts on a space W of positive rank r and lands on a definite space V of rank n. Descent integrates against a theta kernel in the reverse direction. The proof splits V into two blocks of ranks N and ℓ. Freeze the first block at h₁. On the second block average a scalar coordinate of Ξ against a conjugated theta kernel. Suppressing a fixed allowed finite translation, the target is
$$
\begin{gathered}V=I_N\oplus I_\ell,\quad n=N+\ell,\\ \int_{[U(I_\ell)]}\overline{\theta(g,h_2)}\, Y_\Xi(\operatorname{diag}(h_1,h_2))\,dh_2=0.\end{gathered}
$$
Brackets mean we integrate modulo rational changes of coordinates. A zero average here says nothing by itself about the values at individual points.

In GluingMaps a false lift lies in the selected part cut out by the projector e₀. It is orthogonal to the lifts of good forms and is killed by a Hecke polynomial evaluated at one specified number X at a split prime off the level. Think of that last condition as passing one test built from a weighted sum of neighboring values.
$$
e_0\Xi=\Xi,\quad \Xi\perp\operatorname{im}\Theta,\quad H_w(X)\Xi=0.
$$
The projector supplies cancellation under certain finite symmetries. Moving that same projector across the inner product converts orthogonality to good lifts into vanishing of the normalized descent. The Hecke equation alone gives neither of these cancellations. Only later does the proof use it. It needs all these inputs, along with the rank bound below.
$$
2r+2N+3<n.
$$
Follow the order of the argument. Enlarge the allowed tests on W. Enlarge W itself by N planes. Then isolate the second block by a Fourier coefficient. Each enlargement solves a different problem.

Still assumed are the description of the projector, its compatibility with lifting and the concrete parameter and character conditions checked for the pair in GluingMaps.

## 137 · How does one descent give many tests?

Write M for the chosen places and Q for the extra places of the twist. A place here specifies a local number system. The finite test is zero on nonintegral inputs there. On integral inputs it reads the matrix entries modulo the corresponding primes. At M the original test insists on a particular inclusion matrix. At Q it evaluates a multiplicative character on the determinant of the marked rows.
$$
\Psi_{\rm bl}(Z)=\mathbf1_{Z_M=\iota} \prod_{w\in Q}\chi_w(\det Z_{w,\rm marked}).
$$
Even a matrix passing the first test can give zero at a twist place. Outside these places and their conjugates the data have a prescribed standard component, called the vacuum. Write T for that outside set. Whenever we say all allowed tests, the restriction at T stays in force.

There is also a polynomial component at infinity. The normalized descent uses a specially chosen highest vector. The parameter matching fixes the order within each sign and which column heights fit. This makes its product of minors a joint harmonic vector, the distinguished input needed by an earlier convolution theorem.

Let F be the descent integral with that input for the conjugated highest coefficient of Ξ. Passing from integration to the normalized class sum gives
$$
D\Xi=d\,I_K\,\overline F.
$$
Here d counts the basis indices of the value space and Iₖ is the positive level index. Both are nonzero. So DΞ = 0 gives the zero function F. For any polynomial P the relevant descent is first expressed as a convolution of F with a weight α depending on P.
$$
F_P=\alpha_P*F=0.
$$
A determinant character can then be removed since it acts by a nonzero scalar at each point. We now have every polynomial with the same finite block test. The proof has yet to vary the finite test.

Still assumed are the matching parameters and the convolution theorem for the corresponding representations. The passage from a highest coefficient to arbitrary coefficient vectors occurs after the plane argument.

## 138 · When can a small box use the original test?

Keep P fixed. Let B(Ψ, Ξ) denote the descent pairing at a fixed point with finite test Ψ. Locally constant tests of compact support can be assembled from indicators of small boxes. The proof takes boxes around a matrix Z with successive widths given by multiples of i! at the level places. More prime powers divide i! as i grows, so the boxes shrink.

Put the marked rows A above the remaining rows C. When A is invertible over the local field, changing columns by its inverse gives
$$
\begin{pmatrix}A\\C\end{pmatrix}A^{-1} =\begin{pmatrix}1\\CA^{-1}\end{pmatrix}.
$$
The lower block must be integral at every level place. At a chosen place it must also reduce to zero. For a single column the ratio 3/3 is integral at 3, yet its residue is 1. The same column passes the ratio test at a twist place and fails at a chosen place.

Suppose the conditions hold everywhere. The translated block test Ψ₀ takes value one at Z, hence on a sufficiently small box Cᵢ around Z. Moving the change of columns into the argument of the descent shows B(Ψ₀, Ξ) = 0 by chapter 137.

The indicator of Cᵢ can be much narrower than Ψ₀. Average its translates under the level group with the character adjustment built into the action. There are only finitely many different translates. The pairing stays unchanged. The average is supported where Ψ₀ is nonzero and follows the same transformation law on a single orbit after retaining only the components at M and Q. Its value at Z therefore determines it everywhere.
$$
\begin{gathered}\operatorname{Avg}(\mathbf1_{C_i})=a_i\Psi_0,\\ B(\mathbf1_{C_i},\Xi)=a_i B(\Psi_0,\Xi)=0.\end{gathered}
$$
We never divide by aᵢ. The proof only requires sufficiently small boxes around each Z. The necessary size may vary with the center.

Still assumed are the action on the finite data, the level and character laws, and the reduction to polynomial and locally constant tests. The next case covers the centers that fail the ratio test.

## 139 · How does a failed ratio force cancellation?

Suppose the ratio test fails at just one place. This is enough. The proof finds an integral row L that annihilates the whole matrix there. Its marked part λ remains nonzero on reduction. At a twist place its unmarked part must reduce to zero.
$$
L=(\lambda,\lambda'),\qquad \lambda A+\lambda'C=0.
$$
If A is singular, start with a left null vector of A and extend it by zeros. Otherwise take a row of the lower ratio with a large entry, use it to express a lower row in terms of the upper rows, then divide the relation by a largest marked entry in local absolute value. At a twist place the offending size must strictly exceed one. That strict inequality makes the unmarked part disappear on reduction.

Now for a column v inserted in the marked rows, the matrix 1 + ιvL fixes Z at the offending place. The lift is the identity at the other listed places. Its reduction on the marked block is s = 1 + vλ. Keep just the invertible s. These fix every vector in the hyperplane λx = 0.
$$
(1+\iota v L)Z=Z+\iota v(LZ)=Z.
$$
Each such s lifts to an integral symmetry preserving the small box. Moving the symmetry across the pairing shows that every transformed form RₛΞ gives the same reading. The action R includes the inverse determinant character. At a chosen place the assumed hyperplane sum kills Ξ. At a twist place the sum reduces to cancellation of a nontrivial character. With H the finite group of these s,
$$
\begin{gathered}\sum_{s\in H} R_s\Xi=0,\\ |H|\,B(\mathbf1_C,\Xi)=B\!\left(\mathbf1_C,\sum_sR_s\Xi\right)=0.\end{gathered}
$$
Since H contains the identity and we work over the complex numbers, the reading is zero. This case works for every box size. Together with chapter 138 it yields the precise statement at the bottom of the tower, for the conjugated highest coefficient Y.
$$
\forall\phi,\quad \operatorname{proj}_T\phi=\phi \ \Longrightarrow\ D_{W,\phi}Y=0.
$$
The projection encodes the vacuum at T. This restriction is what lets the Hecke equation transfer later.

Still assumed are the hyperplane sums at M and nontrivial twist characters at Q. The finite character argument can fail for a trivial character.

## 140 · Why add a plane when we want a smaller block?

The missing link is a way to mark the N directions of the first block and then hold them fixed. Each hyperbolic plane contributes one direction to a frame we can use for that purpose. A plane consists of two vectors of self-pairing zero which pair nontrivially with each other. It adds two dimensions.
$$
W_j=W\oplus\mathbb H^j,\qquad m_j=r+2j.
$$
Here j counts planes within one proof. This is a separate index from the sequence of lifts in chapter 63. At floor j the character is multiplied by the j-th power of the fixed character υ.

Assume all allowed descents vanish one floor below. Split off the last plane. In a coordinate system adapted to the splitting, the theta kernel has a zero term θ₀, its average along a family of translations. Taking that term leaves data on the lower floor. The proof factors a general group element into parts so that the compact change preserves the vacuum restriction, the shear acts trivially at zero and the remaining action gives a lower descent times a scalar.
$$
\int \theta_0(g,h)Y(h)\,dh=0.
$$
This is an integrated identity. The zero term itself may be large. Subtract it inside the integral. The remainder has zero mean along the relevant directions. Near the cusp there is a short isotropic vector. A rational change of coordinates aligns it with the split plane, allowing a decay estimate to offset the growth with height. On the definite side the height is one.

For the polynomial and finite tests used in the induction, a constant K depending on the test bounds the remainder after that change, uniformly in h. Boundedness of Y and finite volume give
$$
\begin{gathered}F(g)=\int (\theta-\theta_0)(\gamma g,h)Y(h)\,dh,\\ |F(g)|\le K\,\sup |Y|\,\operatorname{vol}([U(V)]).\end{gathered}
$$
The rational change γ may depend on g. This step gives boundedness of F on the new floor. Turning boundedness into vanishing requires a second argument.

Still assumed are the adapted splitting, the factorization of group elements, the short basis results and the decay theorem for the translated kernel.

## 141 · Why does the rank inequality have a plus three?

Let w be a split test place away from the level and q the size of its residue field. On the large group the Hecke equation is evaluated at the lift root. For the conjugated coefficient take its conjugate X. The absolute value stays the same. Write m = r + 2j for the new rank and k = n − m for the difference.
$$
|X|=(\sqrt q)^{-d},\qquad d=2n-r-2.
$$
The Hecke transfer identity does two things to the equation. It changes the evaluation point and introduces a scalar product of k factors. The vacuum restriction and the unramified character at the conjugate place allow this transfer.
$$
\begin{gathered}\left[\prod_{i=0}^{k-1}(1-q^i X_0)\right] H_{w,m}(X')F=0,\\ |X_0|=(\sqrt q)^m|X|,\quad |X'|=(\sqrt q)^k|X|.\end{gathered}
$$
We need two inequalities. To cancel the bracket it suffices that qᵏ|X₀| ≤ 1, because each exponent inside is strictly smaller than k. To use the next chapter we need q raised to m + 1 times |X′| at most one. In powers of √q the two costs and their margins are
$$
\begin{aligned}d-(m+2k)&=2j-2,\\ d-(2(m+1)+k)&=n-2r-2j-4.\end{aligned}
$$
The first margin reaches zero on the first added plane. The second is smallest at the final plane N. Ranks are integers, so the source’s strict inequality n > 2r + 2N + 3 gives exactly the nonnegative margin we need there. At j = 0 we already have chapter 139. Applying the transfer calculation to that case would leave the first margin negative.

This explains why the three original tests are coupled. The finite tests supply a starting floor. That floor supplies boundedness on the next one. Only now does the root have the size required to force vanishing.

Still assumed are the local Hecke transfer identity, the stated root and the normalized character magnitudes. A negative margin means this sufficient estimate has failed. It does not exhibit a nonzero descent.

## 142 · How does a small root kill a bounded function?

A spherical function is unchanged by the standard integral subgroup at w. For such a function the transferred equation can be written as a finite weighted sum of translates indexed by subspaces U of a vector space over the field with q elements. The zero subspace has coefficient one.
$$
\sum_U c_U F(g t_U)=0,\qquad c_{\{0\}}=1.
$$
Shift the argument by the inverse of the zero subspace representative so its term is F(g). To control the rest, add the absolute values of every coefficient. The finite field version of the binomial formula computes the total exactly.
$$
\begin{gathered}A=\sum_U |c_U|=\prod_{i=0}^{m-1}(1+q^i |X'|),\\ A\le \exp(q^m |X'|)\le e^{1/2}<2.\end{gathered}
$$
The last step uses q ≥ 2 and chapter 141. The remaining coefficients therefore weigh less than one in total. If S is the finite supremum of |F|, isolating the one term gives
$$
|F(g)|\le(A-1)S,\qquad S\le(A-1)S.
$$
So S = 0. The Lean proof keeps the isolated term on both sides and applies a maximum principle to 2|F(g)|. Both forms use exactly the same strict inequality. There need be no point attaining S.

Why spend a chapter proving boundedness? On the integers the equation f(x) = f(x+1)/2 admits the nonzero solution f(x) = 2ˣ. The coefficient is small but the supremum is infinite.

Repeat for each plane. At the top, translates of the highest vector span the coefficient space, so vanishing extends to every coefficient vector. Now we have enough freedom for the tests on the second block.

Still assumed are the Hecke sum formula, the finite field binomial identity, the maximum principle and spanning by translates of the highest vector.

## 143 · Which zero term is actually used?

Two supporting files are easy to misread from their names. Pause here to separate their results from the induction. The direct link from LagrangianZeroTerms is the identity equating a slice at zero with the zero term. Chapter 140 uses that identity when it removes one plane.
$$
\operatorname{slice}_D(0,\phi)=\operatorname{zeroTerm}_D(\phi).
$$
The file goes further. A Lagrangian in a completely split space is a half-dimensional subspace on which all pairings vanish. The zero term along it becomes a number, independent of the choice of complementary directions. The file estimates these numbers under changes of coordinates.

Its final theorem studies a continuous invariant linear functional L on test data. The source has positive even rank and the target has strictly larger rank. L is invariant under the target group and the zero terms over Lagrangians must be summable for every input. Put σ(g) equal to the sum of the absolute values of the vacuum zero terms at g. The hypothesis is that the following difference is bounded above for each test f. The bound may depend on f.
$$
\sup_g\big(|L(g\cdot f)|-\sigma(g)\big)<\infty .
$$
Hecke transfer makes σ large enough to bound its own weighted translates. For each Lagrangian the weighted terms have a common phase, so their absolute values add without cancellation. Applying a maximum principle to the difference gives an upper bound of zero for suitable tests. At the identity this bounds |L(af)| by the same σ(1) for arbitrarily large scalars a. Linearity forces L(f) = 0. This is a separate use of a maximum principle. The plane induction in chapter 142 uses the small-root estimate directly.

The other file, ComplexPlace, works out a volume formula. For one negative coordinate c and k positive coordinates x, the surface with signed squared length −1 satisfies
$$
\|x\|^2=|c|^2-1.
$$
Polar coordinates leave a unitary direction and a density proportional to the positive part of |c|² − 1 raised to k − 1. For k > 1 this assigns zero weight to the whole inner disk. The proof identifies the measure from a matrix parametrization with the one obtained by slicing ambient volume. The plane file imports this module. We found no explicit call there to the top-floor measure theorem. The import alone cannot establish that the formula drives the induction.

Still assumed are the analytic and measure results behind these two supporting arguments. Their conclusions have different hypotheses from the vanishing statement in chapter 142.

## 144 · How do the extra planes find the second block?

We now know a large family of integrals is zero on W plus N planes. Our target from chapter 136 still contains a kernel on W and only integrates over the second block. The trick is to multiply the coefficient by a kernel before applying the result about planes.

Fix the requested second-block test φ, its point g and the first-block point h₁. Choose a companion test φ″ on the first block whose theta value c there is nonzero. Such a choice exists because the transformed vacuum is nonzero somewhere on the real coordinates. A real translation moves that value into the evaluation and preserves the finite restriction.
$$
c=\theta_{\varphi''}(g,h_1)\ne0.
$$
This is a choice for the fixed points. There is no claim that a single kernel is everywhere nonzero. Combine the two tests to form Φ, using b⁻¹ on the first block and b on the second as twists in the W variable, with the same character on both target determinants. Let Y₁ be the conjugated coefficient translated by the permitted finite point. This point is supported at the level and its conjugates. Set
$$
Y_2(h)=\theta_\Phi(g,h)Y_1(h).
$$
First use the product identity on the source side. A kernel on the planes multiplied by the W kernel becomes a kernel on the direct sum. Thus every allowed descent of Y₂ to the planes vanishes by chapter 142. Integral points supported away from the level and its conjugates still fix Y₂.

The next chapter turns this vanishing into a zero integral of Y₂ over the second block. Then use the product identity on the target side.
$$
\theta_\Phi(g,\operatorname{diag}(h_1,h_2)) =c\,\theta_\varphi(g,h_2).
$$
The nonzero c comes outside the integral. Cancel it and conjugate to recover exactly the period of chapter 136. The two factorizations act on different sides of the same kernel.

Still assumed are the kernel product identities, their compatibility with the vacuum projection and the translated coefficient’s invariance. Chapter 145 supplies the step from all plane descents to a single block integral.

## 145 · How can an average isolate one block?

A frame is an ordered list of N vectors. Assemble them as the columns of X. The matrix of pairwise inner products is its Gram matrix. The central Fourier coefficient of a descent selects all rational frames with a specified Gram matrix β.
$$
X^*J_V X=\beta .
$$
Why does it select them? A central translation multiplies each term by a phase determined by its Gram matrix. Averaging against the desired frequency cancels terms with a different phase. For invertible β, Witt’s theorem moves any matching frame to any other by a rational isometry. This turns the sum over frames into one integral modulo the subgroup fixing a reference frame.

Choose the first N coordinate vectors. Their stabilizer acts on the remaining ℓ coordinates. Integrate along that subgroup first. What remains is an integral over the cosets of the second block, with measure ν. The moving period I(g) is the integral we want with a further translation. Write x(g) for the moving frame and w(x) for the squared modulus of the scaled vacuum. Varying the test by allowed translations gives
$$
\forall u,\quad\int \psi_u(x)\,w(x)\,I(g)\,d\nu(g)=0.
$$
One mean could vanish by cancellation. Why are these means enough? The characters ψ ignore the vacuum places T. On frames with nonzero weight the proof finds integral representatives at the finite places. If two such representatives give the same character values, their remaining difference can be absorbed by the level symmetry of Y₂ and by the frame stabilizer. Hence they give the same period.

On this support the conjugate of I is therefore a continuous function of the character values. Compactness and a continuous extension argument justify that assertion. Products and conjugates of the characters are again characters, and their coordinates distinguish the character profiles. Stone–Weierstrass lets their linear combinations approximate the needed function. Substituting it in the integral gives
$$
\int w(x(g))\,|I(g)|^2\,d\nu(g)=0.
$$
The integrand is nonnegative. The proof uses continuity and the quotient measure to get pointwise vanishing. An arbitrary integrable function could still be nonzero at a single point. At g₀ = diag(h₁, 1) the moving frame is the integral reference frame, so its weight is positive. The desired block period vanishes there.

Still assumed are the integrability needed for unfolding, Witt’s theorem, the quotient integration results and the approximation theorem. The level condition is essential to the argument about what the characters can see.

## 146 · Which periods actually vanish?

We have the scalar integral from chapter 136. Gluing uses vector-valued tests and a sum over classes. Let the coordinates of a moving vector η, after the prescribed change at infinity, be scalar multiples of conjugated theta kernels. Each coordinate has its own fixed scalar, point, twist and projected datum, valid simultaneously for all real and finite arguments. A conjugate-linear map C inserts the vector into the larger value space and respects the second block’s real action.

Pair Cη with Ξ using the invariant Hermitian form. The first slot conjugates, which cancels the conjugation of scalars in C. The pairing expands into a sum of scalar integrands from chapter 144. Each integrates to zero. At any level K fixing the resulting function f, the passage to classes reads
$$
0=\int f=I_K^{-1}\operatorname{ClassSum}_K(f).
$$
The class sum includes stabilizer weights. The index Iₖ is nonzero. This is the general result used at GluingMaps line 896. A separate rank-one version derives hyperplane cancellation from a group average and nontrivial characters at the chosen places.

The call at line 935 uses a more concrete theorem. Fix the first vector y, conjugate the second vector and take the Cartan product. Use the divided lattice point and the level determined by the square of the chosen modulus.
$$
C(\eta)=y\mathbin{\odot}\overline{\eta}.
$$
The proof checks equivariance and that the level still fixes Ξ after conjugation by the lattice point. At the small level used in this application the stabilizers are trivial. The weighted sum becomes the ordinary sum of slices in the gluing formula.

Return to chapter 134. The vanishing just proved says the second kernel pairing of each copy of the adjoint on Ξ vanishes. Substituting that tuple into the common period formula gives
$$
\langle\Xi,G_\vartheta P y\rangle =\langle G_\vartheta^*\Xi,P y\rangle=0.
$$
Here y now denotes a good form. The conclusion is orthogonality to the glued periods. It leaves open whether the adjoint itself vanishes on Ξ. Chapter 135 used a different argument about the kernel of P to justify division. These two results serve separate requirements of chapter 63.

Still assumed are the earlier facts that provide the projector, orthogonality to genuine lifts, compatible parameters and the numerical rank bound. The local transfer and decay estimates used in the plane step remain inputs to this reading.
