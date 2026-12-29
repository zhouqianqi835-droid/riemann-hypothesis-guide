## 147 · What would let a nonzero descent escape?

Return to chapter 140. Adding one plane to the preceding space gives S, still smaller than T. A function Y on the larger definite space T is tested against a kernel K made from a datum f. Think of g as the dial we move and h as the variable we average out. Call the resulting function F.

$$
\begin{gathered} \dim S=m,\quad \dim T=n=m+k\\ F(g)=D_fY(g)\\ =\int_{[T]}K_f(g,h)Y(h)\,dh \end{gathered}
$$

Imagine the equation at each position says its reading is half the reading one step to the right. If all readings share one ceiling, iterate to force every reading to zero. If each one merely has a finite value, the list 1, 2, 4, 8, … works perfectly.

The plane argument has to earn both parts. Chapters 148–152 follow how a local equation for Y becomes a weighted equation for F. Chapters 153–155 show how to get one ceiling even as g runs off to infinity. Each part can fail without the other. Chapters 156–157 then ask how much of that estimate survives when we split the integral into pieces.

Still assumed here are the initial Hecke equation, the vanishing one plane lower and the rank margin from chapter 141. We keep m for the smaller rank throughout. In HeckeTransfer the type named m indexes the larger rank.

## 148 · Replace infinitely many moves by a finite list

At a split prime there are two distinct places w and its partner w̄. In coordinates at w we work with invertible matrices over a local field. Think of integral entries as fractions with no prime in the denominator. Reducing them modulo the prime gives a field of q elements. Write K for the group of integral changes of basis with integral inverse.

One basic move C is integral and its inverse needs at most one power of the prime to clear denominators. If the determinant has order i (multiplicative valuation exp(−i)), exactly i directions disappear on reduction. Keep track of which directions disappear.

$$
\begin{gathered}U=\ker(\bar C),\qquad \dim U=i\\ KC_1=KC_2\iff U_1=U_2\end{gathered}
$$

This equivalence is doing real work. Multiplying on the left by K preserves the kernel. Conversely equality makes both comparison matrices integral by the test in chapter 150. Every such subspace occurs, by changing basis from a diagonal example. We can therefore choose one representative per U.

A spherical vector is fixed by the local compact group. On these vectors the ordinary operator sums the actions of the transposed representatives. The partner operator in the same coordinates sums the inverse representatives. The weighted sum over i is called the Hecke polynomial.

$$
H_w(X)=\sum_{i=0}^{m}(-X)^i q^{\binom i2}T_{w,i}
$$

Still assumed is the local identification at a split place. Switching places comes from the group action. Whether a scalar is complex conjugated depends separately on the pairing.

## 149 · Why three lines make two factors

Over the two-element field a plane contains three lines. Its subspaces are the zero space, those three lines and the plane itself. Give a space of dimension i the coefficient of its Hecke move. Their sum factors.

$$
1-3z+2z^2=(1-z)(1-2z)
$$

Here is why the same pattern works in dimension d. Draw a hyperplane H. Keep each subspace D inside H and group with it all the subspaces U crossing H whose intersection with H is D. Write j for the dimension of D. Pick any vector in W outside H to extend D.

$$
\begin{gathered}\#(W\setminus H)=q^{d-1}(q-1)\\ \#(U\setminus H)=q^j(q-1)\\ \#\text{extensions}=q^{d-1-j}\end{gathered}
$$

Each extension has weight −z times q to the power j times the weight of D. Multiplicity cancels the j dependence. Including D itself gives the same multiplier for every group. Repeat down to dimension zero.

$$
\begin{gathered}P_d(z)=\prod_{a=0}^{d-1}(1-q^a z)\\ =\sum_{U\le W}(-z)^{\dim U}q^{\binom{\dim U}2}\end{gathered}
$$

Still assumed for the transfer is that the allowed moves are precisely the subspaces of one kernel. The later coefficient interpolation in Combinatorics needs algebraic independence and degree bounds. This counting argument uses neither.

## 150 · When is division by a prime harmless?

The vacuum condition says projecting f onto the standard local datum leaves it unchanged. In the matrix model this lets us read its local part as a test for every entry being integral. A move replaces the test matrix y by y times the inverse of C. For a diagonal move dividing column one by the prime, that column must already vanish modulo the prime.

$$
\begin{gathered}yC^{-1}\ \text{integral}\\ \Updownarrow\\ y\ \text{integral and}\ U\subseteq\ker\bar y\end{gathered}
$$

Forward, write y as the product of the result and C. Backward, multiply the inverse by a uniformizer π, a local generator of the prime. The columns of this integral matrix reduce into U since multiplying by C gives π times the identity. Multiplication by y now kills those columns modulo π. Divide by π safely.

Lean defines a residue value even for an entry with a denominator, assigning zero there. Dropping the integrality condition would let a bad fraction pose as a zero. This is why the proof checks the box of integral matrices separately.

On an n by m matrix x the larger side tests the transpose and the smaller partner tests x. The action on functions also supplies a scalar per lost dimension. Denote the normalized character values by α and β. For α the phase is the value at π of the character sending u to a(u/ū) times υ(u) to the power −m. For β use b and −n. Each phase has absolute value one.

$$
\begin{gathered}T,w:\quad y=x^\top,\quad \alpha^i\\ S,\bar w:\quad y=x,\quad \beta^i\\ |\alpha|=q^{m/2},\quad|\beta|=q^{n/2}\end{gathered}
$$

Still assumed are the vacuum and unramified character hypotheses at w. Unramified means here that units contribute no extra character value, so the determinant valuation suffices.

## 151 · The extra directions shift every remaining factor

An integral x with reduction of rank r has m − r invisible input directions. Its transpose has n − r. The two sums from chapter 149 therefore differ in product length by exactly k, regardless of r.

$$
\begin{gathered}n-r=k+(m-r)\\ P_{n-r}(z)=P_k(z)\,P_{m-r}(q^kz)\end{gathered}
$$

For n = 4, m = 2, r = 1 and q = 2 the long product has factors 1 − z, 1 − 2z and 1 − 4z. Peel off two. The remaining length-one product must start at 4z. Keeping z instead would give the wrong answer even though the dimensions add up.

Evaluate the two Hecke polynomials at arguments that absorb the character scalars. The identity holds on every integral matrix, and both local tests vanish elsewhere. Putting the datum back together gives an equality of vectors.

$$
\begin{gathered} H_{T,w}(z/\alpha)f\\ =P_k(z)\,H_{S,\bar w}(q^kz/\beta)f\end{gathered}
$$

Still assumed are the local action formulas in chapter 150. Only α and β have been divided out. The product in front can be zero, so the next step needs a separate check.

## 152 · Move the equation back through the integral

The original equation acts on Y at w. Moving it across the invariant evaluation pairing puts the large operator on the datum at w̄. Apply chapter 151 there, so the smaller operator lands at w again. This evaluation is bilinear. Write α′ and β′ for the character values taken at w̄.

$$
\begin{gathered} z=\alpha' X,\quad X'=q^k z/\beta'\\ D_f(H_{T,w}(X)Y)\\ =P_k(z)\,H_{S,w}(X')F\end{gathered}
$$

The left side vanishes. If the product also vanished, this would say nothing about F. Chapter 141 pays for two separate estimates. The first puts every factor strictly away from zero because its largest index is k − 1 when k is positive. The second keeps the sum of the absolute weights small.

$$
\begin{gathered}q^k|z|\le1,\qquad q^{m+1}|X'|\le1\\ |z|=q^{m/2}|X|,\quad |X'|=q^{k/2}|X|\end{gathered}
$$

Cancel the product. For a subspace U of dimension i write cᵤ for the weight from chapter 149 at X′ and Rᵤ for the embedded transpose representative. Evaluate the surviving equation at a shifted point so that the zero subspace contributes F(g). Move that term across, take absolute values and add its magnitude back to both sides. The shifted points are gᵤ = gR₀⁻¹Rᵤ. The full weight includes that 1. Chapter 149 at a negative real argument computes it. The sum of the increments qʲ|X′| for j below m is at most qᵐ|X′| ≤ 1/2. Bounding each 1 + t by exp(t) keeps the product below 2.

$$
\begin{gathered}2|F(g)|\le\sum_U |c_U|\,|F(g_U)|\\ \sum_U|c_U|=P_m(-|X'|)<2\end{gathered}
$$

If the supremum is finite, it cannot be positive. No point has to attain it. The general maximum principle only proves a real function is nonpositive. In LagrangianZeroTerms it bounds a signed difference by zero. Here the function is already nonnegative, so we get equality.

Still assumed are rapid decay and sphericity of Y, the vacuum and character conditions at w̄, and the finite supremum. Here automorphy on the definite group gives rapid decay. The last assumption is where the induction on planes enters.

## 153 · How far does convergence get us?

Take height H to be the reciprocal of the first lattice minimum, capped at 1 before inversion. If there is no nonzero lattice vector take H = 1. A very short vector signals a point far out in the quotient. A bounded real transformation doubles lengths on the span of vectors shorter than 1. Their mutual pairings vanish by the lattice estimates, so this stretch is compatible with the form. Other lengths shrink by at most a factor of two.

$$
H_{\rm new}\le\max(H/2,2)
$$

Repeat until height is bounded. Roughly log₂ H steps suffice, so multiplying a fixed cost at every step gives a power of H. At bounded height a rational change puts the point in a compact region where the action is bounded. The operator norm estimate is for the adjusted representative. Rational invariance passes the bound to the original scalar kernel.

$$
|K_f(g,h)|\le C\|f\|(H_S(g)H_T(h))^A
$$

A rapid input Y absorbs any chosen power of the height in h. Continuity and finite quotient volume then give an integral for each g. The price can still grow like a power of the height in g. For example, integrating a constant H² over a space of mass one returns H², finite for each H and unbounded collectively.

A second rapid input on the other side can absorb the remaining power. This is how the proof gets absolute integrability before swapping integrals. To bound F itself we have no such second input.

Still assumed are the compactness and representation estimates used in reduction and finite quotient measure. The next ingredient exploits a part of the kernel whose average vanishes.

## 154 · A short shift can only see differences

Add a constant million to a periodic signal. Its differences stay the same. A proof using only small shifts cannot possibly bound that constant. But if we remove the average, the remaining value is itself an average of differences.

$$
\begin{gathered}\bar u=\int u(t)\,dt\\ u(0)-\bar u=\int (u(0)-u(t))\,dt\end{gathered}
$$

Here the shifts run through the adelic points of a totally isotropic space Z, modulo rational shifts. Adelic means we keep real and finite coordinates together. Totally isotropic means every pair in Z has zero pairing, so the Heisenberg shifts compose without an extra phase. Rational invariance makes the signal periodic on a compact quotient with normalized measure.

If Z is spanned by lattice vectors of length at most δ, reduce shift coefficients modulo rational ones. One fixed nonzero integer multiple of every integral finite shift fixes the chosen finite datum. What remains acts on the real vector v by a transformation of size at most a constant times δ. Derivative estimates on the Fock space, the real function model, turn that smallness into powers.

$$
\begin{gathered}L=\Lambda\circ\omega(g)\\ |(\Lambda-\Lambda_0)(\omega(g)f_v)|\\ \le C_l\|L\|\,\delta^l M_l(v)\end{gathered}
$$

Each extra power costs another order of moment M, a weighted size measuring the available regularity. The mean identity alone does not give all those powers. Λ₀ denotes the averaged functional and the norm on the right uses the original Λ.

Still assumed are a fixed finite datum, bounded linear functional with rational invariance, a fixed number of spanning vectors and a finite moment of the requested order.

## 155 · Pay exactly for the growth

Let H measure how far g has escaped and ρ be the other height. Above H = 2 there is a short isotropic direction c on the growing side. Pair it with basis vectors d of length at most a constant times ρ on the other side. The resulting maps are short because lengths multiply. Their span is isotropic if either family has zero mutual pairings.

$$
u\longmapsto d_i\langle c_j,u\rangle,\quad \delta\le C\,\rho/H
$$

The structure IsShortPair also demands rational invariance and a way to remove the average. One route uses a finite support test that forces a nontrivial phase under some shift. In the plane argument the other route applies. The functional θ − θ₀ has zero shift average already, because θ₀ extracts precisely the averaged term.

Suppose the starting bound grows with exponent A. To leave N powers of decay choose moment order l = N + A. Suppressing fixed constants and the moment, the entire bookkeeping is

$$
(\rho H)^A(\rho/H)^{N+A}H^N=\rho^{N+2A}.
$$

For H at most 2 the ordinary norm bound suffices. For the plane argument choose N = 0. On the definite side ρ is exactly 1. Thus one constant works. The order of choices matters.

$$
\exists C\ \forall g\ \exists\gamma\in\Gamma_S\ \forall h: \quad |(K-K_0)(\gamma g,h)|\le C
$$

Witt’s theorem gives a rational change carrying the short direction to the prescribed frame. This change γ can depend on g but must work through the entire h integral. Rational invariance preserves the full lift. Induction one plane lower kills the integral of the zero term against Y. It need not kill the zero term at each h. Integrating the remainder against bounded Y over finite volume gives chapter 152 its finite supremum. That closes the plane step.

Still assumed are the lower vanishing theorem, the identification of the zero term with a mean and the adapted splitting. The plane step uses polynomial real data and a finite test on places disjoint from their conjugates, with vacuum elsewhere. A zero term here means the term with index zero. Its value may be large.

## 156 · Which side gets the saving?

Away from the plane argument one can instead restrict the matrices x where the finite test function is nonzero. After mapping entries to a nontrivial commutative ring, a left inverse guarantees that multiplying a nonzero column by x cannot kill it. Otherwise applying the inverse would say the column itself was zero.

$$
Lx=I,\quad xc=0\quad\Longrightarrow\quad c=0
$$

The rational column remains nonzero because the induced map from its field is injective and the coordinate changes are invertible. This lets a short source vector survive the support test. A full basis on the other side detects it. For a short target vector we need the corresponding test on the transpose. Over a field a tall matrix can have independent columns without having independent rows. Over a general ring keep the explicit inverse requirement.

$$
\begin{gathered} Lx=I:\quad |K|H_S^N\le C_v H_T^B\\ Lx^\top=I:\quad |K|H_T^N\le C_v H_S^B\end{gathered}
$$

Take N = 0 in the second bound. The constant is independent of h and the character phases have modulus one. This is the condition called IsTargetBounded for the local data. The integral over h now makes sense for every g.

Lean extends the linear integral from integrable functions to a linear map on all functions. Only on the integrable subspace is its value prescribed. Agreement with the actual theta integral is asserted for data satisfying the bound. Extending a map cannot establish convergence for an arbitrary new datum.

Still assumed are the support condition at every nonzero reading, the finite-place hypotheses and enough moments of the real vector. We need a further test to integrate a whole series term by term.

## 157 · Turn cancellation off before unfolding

Unfolding a theta integral splits it into terms indexed by matrices x. A bound for the sum can hide cancellation. Even a million pairs of 1 and −1 add to zero. At fixed g the proof needs control of the sum of absolute values as the target point h varies.

For a finite set E of indices, call the readings zₓ. Rotate each to the positive real axis. At zero take phase 1. Freeze these choices and combine the slice functionals with the same phases into one linear functional.

$$
\begin{gathered}u_x=\overline{z_x}/|z_x|\quad(z_x\ne0)\\ \sum_{x\in E}|z_x|=\left|\sum_{x\in E}u_x z_x\right|\end{gathered}
$$

Choosing phases from one reading is allowed. Recomputing them every time the input to the functional changes would destroy linearity. The preliminary growth estimate works for any finite set and unit phases. Chapter 155 with N = 0 and ρ = 1 turns it into one bound independent of h and E for the chosen datum. Here ρ is a comparison parameter. At fixed g one integer clears the finite denominators of the selected columns and their lengths enter the constant.

$$
\sup_{E\ \mathrm{finite}}\sum_{x\in E}|z_x(h)|\le C_g
$$

The full nonnegative sum is the supremum of those partial sums. Finite volume makes it integrable. In the support test one first multiplies the local matrix by the finite coordinates at g of the selected columns of the splitting, then maps entries to the ring and requires a left inverse for the transpose. A rank check on the original matrix alone could miss this restriction.

This supplies a route to the integrability requirement in unfolding. Chapter 145 also has a special definite case. Keep the two uses of averaging separate. In chapter 155 a lower integral vanishes and removes a large component. Here we deliberately prevent cancellation to justify exchanging a sum and an integral.

Still assumed are the splitting, support on those coordinates, the real Schwartz condition and finite volume. These estimates explain two local dependencies of the preceding argument. They leave the wider proof and its imported results to be checked.
