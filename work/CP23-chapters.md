## 182 · Why should reproducing a function fix a vector?

In chapter 178 we applied a filter to a vector z and got z back. That was the missing step between the two Casimir calculations in chapter 177 and the recovery of every projected polynomial in chapter 180. Look closely at the hypothesis we used. It says something about a function e on the group. How can that say anything about z?

$$
\begin{gathered}(f*e)(g)=\int f(y)e(y^{-1}g)\,dy=e(g)\\ \text{Wanted}\qquad \int f(y)\pi(y)z\,dy=z\end{gathered}
$$

One way to recognise a signal is to compare it to shifted copies of itself. Write B for the inner product preserved by the motions π(g). The function g ↦ B(z,π(g)z) records all those comparisons. The proof identifies this function with a particular reference signal C times the squared length of z. The kernel e is a positive constant D times the complex conjugate of C.

$$
B(z,\pi(g)z)=B(z,z)\,C(g)
$$

Once this identity holds, we can test the proposed vector equality against every translate of z. Both sides are made of those translates. That last observation will let us test the error against itself. It also explains why matching just a few readings of the signal would leave a gap.

Chapters 183–187 build C and show which compact motions it detects. Chapters 188–191 make the integrals legitimate. Chapters 192–194 explain the rigidity argument that forces the displayed identity. Chapter 195 uses it twice to finish the calculation in chapter 178.

Still assumed throughout are a nonempty rank, an admissible parameter with the gaps specified below and the representation hypotheses at the relevant step. The vector in this application has a particular weight and Casimir value. An arbitrary z need not have this signal.

## 183 · Three labels and two normalisations

At one place the group G consists of complex matrices preserving a diagonal form with signs + and −. Its compact subgroup K also preserves ordinary length, so it acts separately within the two sign blocks. Think of K as the rotations we can average over with total mass one.

Let n be the matrix size. The file stores ℓ = 2λ. Its entries are distinct and have the parity of n−1. To form 2ρ at position i, count the smaller entries and subtract the number of larger ones. For 2ρ_c make the same count within the sign block. These produce the two weights used in the formula.

$$
\mu=\lambda+\rho,\qquad\Lambda=\mu-2\rho_c
$$

The division in μ is integer division in the code. Parity makes the numerator even, so nothing is rounded away. For two opposite signs with ℓ = (5,−3) we get 2ρ = (1,−1), 2ρ_c = (0,0) and Λ = μ = (3,−2). This small example illustrates the bookkeeping only. The large gap used for integration is much bigger.

Write m_w for the product of principal minors of weight w. At integer height t take the determinant on the indices where wᵢ ≥ t. For t ≤ 0 divide that factor by the whole determinant. On an invertible diagonal matrix the result is just the product of the diagonal entries to the powers wᵢ. Now split g into its sign-block diagonal part a and the remainder Z = a⁻¹g. The reference function is the Flensted–Jensen integral.

$$
\begin{gathered}T=\int_K |m_\Lambda(k)|^2\,dk\\ C(g)=\frac1T\int_K \frac{m_\Lambda(ak)\overline{m_\Lambda(k)}}{m_{-\mu}(k^* Z k)}\,dk\end{gathered}
$$

The star means conjugate transpose. At the identity the numerator integrates to T and the denominator inside the integral equals one. This gives C(1) = 1. Later D is the reciprocal of the integral of |C|² over the whole group G. Using T for both operations would confuse two different measures and two different functions.

Still assumed are the matrix and integration foundations. The formula needs nonzero denominators. The positive compact norm T and the control of the minors have specific proofs and hypotheses. Finiteness of the full group integral will come in chapter 189.

## 184 · Why the moving split can be frozen

Try differentiating chapter 183’s formula. As g moves, a moves too. The next argument would be much simpler if we could keep a fixed near one point. The source proves precisely the independence that allows this. The replacement must still be block diagonal and the remainder must be accretive, meaning its Hermitian part is positive definite.

The calculation changes the way a flag is represented. A flag is a nested list of subspaces spanned by successive columns in a chosen order. Adding earlier columns to later ones and rescaling them leaves these subspaces alone. An invertible upper triangular matrix b does exactly that. It can still change the density in an integral.

$$
F(yb)=\left|\prod_i b_{ii}^{-2\rho_{c,i}}\right|^2 F(y)
$$

This is the rule for the two compact blocks ordered by decreasing ℓ. Order the lower entries by distance from the diagonal. Each transforms by a diagonal ratio plus terms from farther down, so only the ratios affect the determinant. Each complex entry contributes two real dimensions, hence the square. Multiplying the ratios gives the required change of volume. The numerator and denominator weights in the splitting integral have precisely this transformation rule because Λ−μ = −2ρ_c. The blockwise change of variables then allows an invertible block diagonal motion inside the integral even when that motion is outside K.

There is a second issue. The change of variables moves two arguments together. Call the auxiliary integral I(p,r), with the second variable written separately from the first. Invariance under (p,r) ↦ (px,x* r) gives a zero derivative at (p,1) along (pY,Y*). Here Y is block diagonal and g⁻¹p is accretive. How can we move only p?

$$
\begin{gathered}A=dI(pY,0),\qquad B_0=dI(0,Y^*)\\ Y:\ A+B_0=0\\ iY:\ iA-iB_0=0\quad\Longrightarrow\quad A=0\end{gathered}
$$

The adjoint conjugates i. The derivative is complex linear in the two independent arguments. With just real linearity the second equation would lack this justification. Integrate the zero derivative along the segment between the two choices. This works because the Hermitian part of g⁻¹p varies linearly and positive definite matrices form a convex set. The coefficient is independent of the choice. Since strict positivity is open, one splitting works for nearby matrices too.

Still assumed are the chart and change of variables results, including the Haar measure in those charts. The density calculation treats a particular transformation law. It gives no general invariance of an arbitrary integrand.

## 185 · A quadratic test that survives averaging

Freeze a as in chapter 184. For each k the integrand now has a simple response to triangular motions in a basis rotated by k. For a rotated matrix unit k Eᵢⱼ k⁻¹ the triangular condition is ℓᵢ ≤ ℓⱼ. An off-diagonal triangular change has no diagonal factor. A diagonal change reads one entry of μ. Differentiating says that certain infinitesimal moves kill the integrand and the diagonal moves scale it.

Write Eᵢⱼ for the infinitesimal action of the matrix with a single 1 in position (i,j). The full Casimir Ω adds up a move and its reverse composed in pairs. On a vector killed by the raising motions, one order gives zero. To evaluate the other, commute them and keep the diagonal difference.

$$
\begin{gathered}\Omega=\sum_{i,j} E_{ij}E_{ji}\\ E_{ij}E_{ji}-E_{ji}E_{ij}=E_{ii}-E_{jj}\quad(i\ne j)\end{gathered}
$$

The order is reversed here. The integrand is lowest for the original order, or highest for the opposite one. That changes the sign of the ρ term. In the rotated basis the surviving diagonal contributions therefore add up to the same number for every k.

$$
\begin{gathered}\kappa=\sum_i\mu_i(\mu_i-2\rho_i)\\ =\sum_i(\lambda_i^2-\rho_i^2),\qquad \Omega C=\kappa C\end{gathered}
$$

The Casimir is unchanged by a change of basis. The proof works with germs, which identify functions agreeing on some neighbourhood of the point. This lets it use the frozen expression locally. It differentiates a smooth family of functions of k and moves the bounded averaging operation through the derivatives. Each integrand can use a different basis because its Casimir equation is the same.

Still assumed are the local analytic formulas and the derivative action. The compact Casimir used later sums only over pairs of equal signs. The two operators can have different values on the same vector.

## 186 · A circle that eliminates unwanted weights

A compact weight ν prescribes how a highest vector transforms under the diagonal rotations inside K. Test for it by inserting a rotation k between two arbitrary motions x and b. Multiply by the conjugate of its minor function and average.

$$
\begin{gathered}I_\nu(x,b)=\int_K\overline{m_\nu(k)}\,C(xkb)\,dk\\ I_\Lambda(x,b)=T\,C(x)C(b)\\ I_\nu(x,b)=0\quad\text{if }\nu-\Lambda\notin\mathcal C\end{gathered}
$$

The zero statement assumes the required compact dominance in the order −ℓ. The cone 𝒞 from chapter 179 is encoded by tests. For every integer list o strictly reversing the order of ℓ, the dot product of o with a vector in the cone must be at most zero. Being outside means that at least one such test is strictly positive. The proof needs only one witness.

Choose that order and move around the circle by the diagonal entries s raised to oᵢ, with |s| = 1. For ν = Λ the exponent N below is zero. Outside the cone choose o so that it is positive. Near b = 1 a factorisation makes the other terms analytic on the disc. Here is the elementary mechanism inside the longer integral calculation.

$$
\begin{gathered}N=o\cdot(\nu-\Lambda),\qquad q(s)=\sum_{j\ge0}a_js^j\\ \operatorname{mean}_{|s|=1}s^Nq(s)= \begin{cases}a_0&N=0\\0&N>0\end{cases}\end{gathered}
$$

Every nonconstant power averages to zero. The detailed minor calculation evaluates the surviving term and separates x from b. The factorisation first works near the identity uniformly in the compact variables. Analyticity along a path then gives the stated formula for every b.

Still assumed are the analytic circle factorisation and minor identities. This calculation leaves open the other weights inside the cone. Treating every ν different from Λ as absent would overstate the result.

## 187 · Two opposite outcomes from compact averaging

We can now revisit the zero claim in chapter 180. If the image of a highest vector is zero, every translate vanishes. Otherwise its weight ν is dominant because the squared length of each compact lowering equals the corresponding weight difference times the squared length of the image. Its own compact average then reproduces the vector with a positive scalar T_ν. Suppose its weight lies outside Λ plus the cone. Move that same average across an integral pairing it with C. It encounters the zero test from chapter 186. The two evaluations agree, so the original pairing vanishes.

$$
T_\nu\,I=0,\quad T_\nu>0\quad\Longrightarrow\quad I=0
$$

The argument allows any translate of the input. Testing against the projected output itself forces that output to vanish by positive definiteness. This explains why chapter 180 could differentiate an entire zero orbit. Knowing only that the original vector projected to zero would give no such derivative statement.

Now take the intended highest weight Λ and the special vector from chapter 176. Write x for the vector and g = κ₀ Z for the polar decomposition, with κ₀ in K and Z positive definite. The original integrand can have a phase. Average it over k₁⁻¹gk₂. Haar invariance preserves the total integral. Expand C using its polar formula and perform the two compact averages against the highest vector. The remaining integrand, indexed by u in K, is

$$
TD\,\frac{B(x,\pi(u^{-1}Zu)x)} {m_{-\mu}(u^*Zu)}.
$$

All three scalar factors T, D and the reciprocal minor product are positive. The matrix u⁻¹Zu is positive definite. Chapter 176 supplied strict positivity of its coefficient on x. The averaged expression therefore has positive real part. This is how positivity on a restricted set of matrices controls an integral over the whole group.

Still assumed are the highest vector averaging formula, the polar decomposition and the integrability used to change the order of integration. Chapters 188–190 account for the latter and for D.

## 188 · Build a smooth weight that reproduces exactly

For a continuous function F, let S mix its right translates using a smooth function β of compact support. Moving the integration variable puts all dependence on g into β. Follow the order of multiplication.

$$
\begin{gathered}S_\beta F(g)=\int\beta(y^{-1})F(gy)\,dy\\ =\int\beta(u^{-1}g)F(u)\,du,\qquad u=gy\end{gathered}
$$

For continuous F, differentiate the second line along a group curve. Compact support and a local Lipschitz estimate control the difference quotients. When the result already equals a smooth function, comparison along exponentials extends the derivative identity to complex matrix directions. A derivative of the average becomes an average with a differentiated bump. So if one bump produces C, further bumps produce everything generated from C by right differentiation and linear combinations.

Take a smooth cutoff b on matrices, centred at zero, equal to one at the identity and zero outside a large ball. Use the following special weight.

$$
\begin{gathered}\beta(g)=b(gg^*)^2 C(g)\\ S_\beta C(x)=rC(x),\qquad r=\int\beta(y^{-1})C(y)\,dy\end{gathered}
$$

Why does x separate? The cutoff in β(y⁻¹) is unchanged when y is multiplied on the left by a compact rotation. The remaining coefficient has exactly the compact average in chapter 186. Move that average across the integral and cancel T. This gives the second line. In r the integrand becomes a squared cutoff times |C(y)|² because C(y⁻¹) is its complex conjugate. It is continuous and positive at the identity, hence positive on a neighbourhood of positive measure.

Divide β by r to get an exact reproducer. Evaluate the identity at x = g⁻¹, use the inverse law again and multiply by D. The result is the bump equation for e in chapter 178. The weight appearing in that convolution is the normalised bump read at the inverse.

Still assumed are smooth extensions, compact support bounds and Haar integration. Exact recovery uses the special compact type of the weight. Making any bump narrow and giving it mass one would at most suggest approximation.

## 189 · Where the large gap gets spent

An integral over G can fail far from the identity. The representation may grow like a constant times ‖g‖ raised to A in the working norm, even though it preserves the form B. How much decay do we have left after paying for that growth?

Write h for the minimum required separation of λ entries of opposite signs. In a positive definite matrix the proof compares the weighted minors with the determinant of its sign-block diagonal part. In the polar formula of chapter 187 those minors are in the denominator. For every integer j from zero through h the estimate becomes

$$
\begin{gathered}|C(g)|^2|\det a|^j\le 1,\qquad (\|g\|/2)^2\le|\det a|\\ |C(g)|\le(2/\|g\|)^j.\end{gathered}
$$

In the numerator use twice the product of two absolute values bounded by the sum of their squares. Both squares integrate to T. For functions generated by differentiating C use the exact smearing from chapter 188. The bump has compact support and ‖g‖ ≤ ‖gy‖ ‖y⁻¹‖, so each such function has the same decay order with its own constant.

The imported volume bound makes a power j strictly larger than 8n² integrable. To integrate a function with an extra factor ‖g‖ raised to p, reserve that many powers first. The source can even afford p = A + 1.

$$
\begin{gathered}N=8n^2+1,\qquad j=p+N\\ p\le A+1\ \Longrightarrow\ j\le 500n^3+A\end{gathered}
$$

Setting p = 0 gives integrability. Since |C| ≤ 1 this also gives square integrability. Continuity and C(1) = 1 keep the integral of |C|² positive. Thus the reciprocal D exists and is positive. Separately, a derivative estimate gives |C| ≥ 1/2 on an explicit small ball if the labels are bounded. This is used for quantitative tail estimates later in the file.

Still assumed are the matrix norm comparisons and the group volume estimate at their points of use. The threshold 500n³ + A is sufficient. Chapter 193 uses the separation again for a different purpose. Nothing here proves this threshold is optimal.

## 190 · How the normalisation makes a projector

Take C and a translated copy. The same compact averaging that separated x in chapter 188 now applies with weight C(y⁻¹). That weight is integrable by chapter 189. Changing variables also separates the factor on the right. This is Schur orthogonality in the form needed here.

$$
D\int_G C(xya)\overline{C(y)}\,dy=C(x)C(a)
$$

Set x and a to the identity. The left side is D times the integral of |C|² and the right side is one. This is the reason for the reciprocal in chapter 183. Replacing D by twice D would double the kernel, but convolving the doubled kernel with itself would quadruple the result.

$$
\begin{gathered}e(g)=D\overline{C(g)}\\ \int e(y)e(y^{-1}g)\,dy=e(g)\end{gathered}
$$

The same identity gives a reference space with a useful ruler. Send a function w generated by right derivatives of C to √D times w in the space of square integrable functions. Let R(g) shift its argument on the right. In this scaled inner product the reference vector C has length one. Pair it with a shifted w and we can read the value at g.

$$
\langle C,R(g)w\rangle_D=w(g)
$$

For C itself this is the first formula. For w move the smearing from chapter 188 through the pairing. Thus evaluation on this particular space is bounded by the length of w. Point evaluation on arbitrary square integrable functions would not even be well defined on equivalence classes. This distinction will matter in chapter 194.

Still assumed are the compact projection, Haar substitutions and integrability already identified. Applying the kernel twice gives the same kernel. This alone does not tell us that a particular vector is in the image.

## 191 · Move two derivatives across the integral

Chapter 178 started with a row Casimir equation after projection. Here is its origin. Right differentiation along a real group direction Y follows the curve g exp(tY). A function on matrices vanishing on G has zero derivative along that curve. This makes the derivative independent of the chosen extension off G. Splitting a complex matrix into two real group directions then defines the complex linear action.

Take w in the space generated by right derivatives of the coefficient for −ℓ. Use P(w) to mean integration of the group action with weight Dw in a complete normed space. Let ι take the algebraic input v to the space of the group action. Write Yv for its derived action and Yw for the right derivative of the weight. Right invariance gives integration by parts.

$$
P(w)\,\iota(Yv)=-P(Yw)\,\iota(v)
$$

The source differentiates the product w(g)π(g)ι(v). Integrating its derivative along the curve for one unit of time gives the difference at the two endpoints. The two group integrals of those endpoints coincide by right invariance. Integrability of both derivative terms allows the exchange. This supplies the minus sign used to kill the diagonal differences in chapter 180.

Take w to be the generator for −ℓ. Its coefficient is the conjugate of C, so P(w) is exactly the kernel operator p. Move the two factors in each Casimir term across. The two minus signs cancel, and the reversed order disappears after interchanging the two summation indices. Negating ℓ also negates 2ρ and leaves κ unchanged.

$$
p\,\iota(\Omega v)=\kappa\,p\,\iota(v)
$$

This is the first equation used in the transfer of chapter 178. It says what the output does after integration. Cancelling p would require injectivity, which fails for projections with a nonzero kernel.

Still assumed are compatibility of the derived action with ι, continuity, polynomial growth and the moment bounds for all generated weights. The proof never needs an inverse for ι.

## 192 · Compare two vectors by making one error

Return to the signal identity in chapter 182. Write z = ι(v) and L = B(z,z). The source assumes v is compact highest of weight Λ. Its full Casimir equation is required only after applying ι. Even an eigenvalue c at least κ is allowed in the general lemma. Chapter 178 uses equality.

Place the unknown vector and the reference function from chapter 190 in two perpendicular spaces. Let the infinitesimal motions act on both components at once. Form the following two vectors, using the scaled inner product on the second component.

$$
\begin{gathered}u=(z,C),\qquad a=(z,-LC)\\ \langle a,u\rangle=L-L=0\end{gathered}
$$

Both are highest for the compact motions at the same weight. Thus a is also perpendicular to every compact lowering of u. Move the lowering operation across the pairing and its adjoint is a raising operation that kills a. Diagonal motions only rescale. Commuting operations into order extends the argument to the entire compact space generated by u.

Call this space M₀. Enlarge it one step at a time. M_s contains all the directions reached from M₀ using at most s further matrix operations, including ones that cross the sign blocks. The nested list of spaces is called a filtration.

$$
M_{s+1}=M_s+\sum_{i,j} E_{ij}M_s
$$

Why is M₀ finite dimensional when arbitrarily many compact operations are allowed? Each compact lowering reduces the dot product of the weight with ℓ by at least one. The compact Casimir bounds the sum of squares of the resulting weight entries because its quadratic form includes all diagonal squares. Thus the dot product cannot keep decreasing. Only compact lowering words of bounded length can give a nonzero result. These span M₀ by the commutation argument. Arbitrarily long strings of diagonal operations could still act by nonzero scalars. Each later step adds finitely many images of the previous one.

Still assumed are the signed adjoint rule and the full Casimir lower bound on the generated spaces. The signed adjoint rule ensures that moving an input in the kernel of ι keeps it in the kernel. Thus the action descends to the image. The full Casimir scalar c propagates on the subspace generated there by z. On the reference space the scalar is κ. Orthogonality to M₀ alone does not yet cover M₁.

## 193 · Could a new direction first appear at step t?

Suppose a is perpendicular to the earlier steps. To look for a component in step t, apply t matrix operations to a in every possible order, then project back to M₀. Call these tests Jᵢ and add the squared lengths of the answers. By moving adjoints back, a zero sum means that a is also perpendicular to step t.

$$
W_t=\sum_i\|J_i a\|^2,\qquad W_t=0\ \Longrightarrow\ a\perp M_t
$$

Here is the quantitative part. Let k₀ be the compact Casimir value at Λ. The proof shows that a vector of compact Casimir eigenvalue θ, perpendicular to the earlier steps, satisfies the following inequality. Chapter 192’s vector a has θ = k₀.

$$
(k_0+2t)W_t\le\theta W_t
$$

For positive t this forces W_t = 0 for our vector a. The vector itself can still be nonzero. We may cancel W_t only in the branch where a test gives a nonzero result. That branch would force θ ≥ k₀ + 2t. This proves by induction that a is perpendicular to every step.

Where does the gain come from? A highest component newly visible after one operation must cross the sign blocks. Its weight differs from Λ by a single root. Write Δ = ℓᵢ−ℓⱼ in that direction. The full Casimir lower bound gives the first inequality below, and the opposite-sign gap gives the second.

$$
\Delta\ge -n^3-2,\qquad |\Delta|\ge1000n^3
$$

For positive n the negative branch is impossible. In the compact Casimir difference the leading term is Δ and the remaining corrections come from the bounded rank counts in 2ρ. This leaves a gain of at least 4n + 2. A finite dimensional eigenspace argument transfers the estimate from highest vectors to the quadratic form on the new part of M₁.

One cannot multiply this single-step estimate by t. When an operation moves past a test Jᵢ, the commutator EJᵢ−JᵢE contributes errors. The proof keeps a stronger inequality subtracting their squared lengths and tracks the cross terms as it appends one operation. The first-step margin pays for this, leaving the gain of two per level. Dropping the nonnegative error squares from the stronger upper expression gives the displayed comparison.

Still assumed are the large gap and the full Casimir lower bound. The compact Casimir detects the steps. The full Casimir supplies a bound that makes this detection possible. Confusing the two would hide the point of the estimate.

## 194 · Why knowing every derivative works here

On the paired space of chapter 192, measure a difference at g by applying the following linear functional to a pair (y,w). The first entry is in the space built from z, the second in the reference space of functions.

$$
F_g(y,w)=B(z,\pi(g)y)-Lw(g)
$$

At the identity this is pairing with a because the scaled pairing with C evaluates w at 1. Chapter 193 says F₁ vanishes on every step generated by u. Each derivative along a group motion amounts to applying one more matrix operation to the input. Thus we control derivatives of every order at the identity.

Smoothness alone would leave a serious hole. The function exp(−1/t²) for t positive, extended by zero for t ≤ 0, has every derivative zero at the origin but is positive immediately to its right. Here two extra estimates are available. First the functionals are bounded uniformly in g by invariance and chapter 190’s evaluation bound. Second, acting by Y takes a vector v in M_s to M_{s+1} with only linear growth in s. Choose R bounding the absolute entries of Λ.

$$
\begin{gathered}H=(n+1)^4\|Y\|\\ \|Yv\|\le H(R+1+s)\|v\|\end{gathered}
$$

For the second estimate the signed adjoint rule rewrites the sum of the squares of all matrix operations using twice the compact Casimir minus the full one. The first has an upper bound from the weights reachable in s steps. The second has a lower bound by hypothesis.

The source follows g exp(tY) for 0 ≤ t ≤ 1. For every natural number m it bounds the size of the reading on a fixed v by the expression below, with B_v a fixed positive constant. It proves the bounds together by working down from higher steps. At a first possible point of contact the bound on Yv and the next step’s estimate keep the derivative below the derivative of the proposed bound.

$$
\begin{gathered}d(t)=\exp(-\mathrm e(H+1)t)>0\\ |F_{g\exp(tY)}(v)|\le B_v\exp(-m\,d(t))\end{gathered}
$$

This applies when all the readings vanish at the starting point on every step. Fix t = 1 and let m grow. The bound tends to zero. Every group element here is a product of two exponentials, so repeating the argument takes the conclusion from 1 to any g. In particular F_g(u) = 0, exactly the signal identity.

Still assumed are the exponential decomposition and the derived action identities. The bound applies on the generated steps. It gives no general rule that smooth functions are determined by their derivatives.

## 195 · Test the error against itself

We now have the signal identity. Let f reproduce e = D times the conjugate of C under left convolution. Apply that equation at g⁻¹. Since C at an inverse is the conjugate of C, the two inverses give the order gy. Cancel the positive constant D.

$$
\begin{gathered}(f*e)(g^{-1})=e(g^{-1})\\ \int f(y)C(gy)\,dy=C(g)\end{gathered}
$$

Take d to be the error of the claimed vector equality. To avoid conjugating the weight f, put d in the second slot of B. Shift the other motion across the inner product using invariance, then apply the signal formula.

$$
\begin{gathered}d=\int f(y)\pi(y)z\,dy-z\\ B(\pi(g)z,d)\\ =L\left(\int f(y)C(g^{-1}y)\,dy -C(g^{-1})\right)=0\end{gathered}
$$

By conjugate symmetry B(d,π(g)z) also vanishes. Integrate this zero against f and subtract its value at the identity. The result is B(d,d) = 0. Positive definiteness forces d = 0. We did not have to show that all translates of z fill the ambient space. The error itself is a weighted integral of those translates minus z.

Try the square example below. A quarter turn and reflection across the rising diagonal both send (1,0) to (0,1). Subtracting the reflected vector from the rotated one cancels exactly. Reversing the rotation changes the difference to (0,−2). This is why a right reproducer cannot simply replace a left one.

Now return to chapter 178. Chapter 191 supplied the first projected Casimir equation. Chapter 178 used the two corrections of chapter 177 and the known column weight of Φ to transfer that equation to the column group. Apply the result just proved to that group. Choosing f equal to its kernel works by chapter 190 and fixes the lift’s type. Choosing the compact reproducer of chapter 188 puts the seed in the space G of chapter 180. Those are two distinct uses of one theorem.

Still assumed are completeness of the target space, weighted integrability of f, the representation and parameter conditions, and the earlier analytic inputs recorded in these chapters. This resolves the local fixation argument conditional on those inputs. The global lift and the final claim about zeros require separate arguments.
