## 126 · How could the multiplier be zero?

Chapter 125 left two scales on the page. The first, b₀, lets us use the same units for all the first factors. The second, c′, came from the three exchanges. Write Ξ for the series built from the first factor and Fᵢ for the fixed function attached to a choice of rows. All we know so far is
$$
c'_\vartheta\,\Xi_{\vartheta,i}(g)=b_0 F_i(g),\qquad b_0\ne0.
$$
If one Fᵢ takes a nonzero value, this already rules out a zero multiplier. But what supplies such a value? And chapter 63 needs more. The comparison must preserve every direction in the space of good forms.

Imagine trying to hear two notes through a single microphone. Opposite amplitudes can cancel. A second microphone with a different response can separate them. Here the unknown is a good form y on Wⱼ, and a microphone records an integral called a period. Choose i and a vector ζ for each class of the second block V°. Let θ° be the sum of the corresponding theta kernels. Write
$$
T_{i,\zeta}(y)=\int y(g)F_i(g)\,\theta^\circ_\zeta(g)\,dg.
$$
The integral uses the quotient measure modulo rational changes of coordinates. The vector enters conjugate-linearly because the kernel uses its conjugate. Our target is a precise implication about the allowed inputs.
$$
\big(\forall i,\zeta,\ T_{i,\zeta}(y)=0\big)\ \Longrightarrow\ y=0.
$$
This is what we need from the file ProductsSpan. It says that the tests separate good forms. It gives no recipe for expanding an arbitrary function as a sum of these products.

Chapters 127–131 prove separation by following a large value of y. Chapters 132–134 show that the actual lift records exactly these tests, up to known factors. Chapter 135 joins the two arguments. Keep c′ on the multiplying side of every equation until then.

Still assumed are the preceding exchange identities and the construction of the space of good forms. Its positive dimension will matter at the last step.

## 127 · How does an integral recover one value?

The tests average over many points. To learn anything about one point we need a way to extract a value from an average. Start with an ordinary polynomial on a circle. If we want the coefficient of the second power, unwind two turns before averaging.
$$
\int_0^1 e^{-4\pi i t}\sum_k a_k e^{2\pi i kt}\,dt=a_2.
$$
Each other term still makes a whole number of turns and contributes zero. The source proves a version for holomorphic functions on a matrix group. Here a weight u tells how a function H transforms under changes of coordinates. Rₜ rotates diagonal entries at integer speeds chosen by the ordering o. The resulting phase χᵤ has absolute value one.

Let mᵤ be the model function built from determinants of the leading square corners, multiplied over the infinite places. It is normalized to one at the identity. Positive indices come first and weights decrease weakly within each sign block. They can jump at the boundary. Adding a large constant on the positive block makes the full list decreasing. Apply the earlier dominant-weight mean to H times this extra factor and then cancel it. The relevant corner is invertible on the group.
$$
\int_0^1 H(R_t h)\chi_u(t)^{-1}\,dt=m_u(h)H(1).
$$
What should we multiply H by to get its value back? The conjugate of mᵤ supplies the inverse phase when we rotate. Rotation preserves volume. Provided the product is integrable, averaging it and then integrating in h gives
$$
\begin{gathered}I_u=\int |m_u(h)|^2\,dh,\\ \int H(h)\overline{m_u(h)}\,dh=I_u H(1).\end{gathered}
$$
We will need a size bound too. The second half of ModelFunction identifies mᵤ with a discrete series matrix coefficient, an overlap of a vector with its translate. The proof compares them by factoring matrices near the identity and extends the agreement by analyticity. For total local rank n including both signs, the final theorem uses a weight gap strictly larger than 500n³ + A + n + 1 to obtain the large gap parameter A. That opens the way to decay estimates for mᵤ.

Still assumed are the earlier averaging theorem for dominant weights, the analytic continuation results and the discrete series formulas. Integrability must be supplied at each use of reproduction.

## 128 · Where can a large value hide?

The approximation in chapter 129 breaks down when a lattice has very short vectors. Could all the large values occur there? For a bounded nonzero function F write C for the supremum of its absolute value. Call z a peak if
$$
\begin{gathered}C/2<|F(z)|,\\ |F(x)|\le 2|F(z)|\quad\text{for all }x.\end{gathered}
$$
The first inequality defines a peak and implies the second. We can find one by the definition of supremum, even when there is no maximum.

The first minimum λ₁ measures the shortest nonzero vector length, capped at one here. A small λ₁ describes the thin region called a cusp. Suppose the lattice moved to z has a vector shorter than the proposed bound. Its length is less than one. Together with integrality this forces its signed self-pairing to vanish. This is possible because the form has positive and negative directions. Along this vector the proof builds a shear, called a transvection. Rational invariance on one side and the finite congruence condition on the other make the shear a symmetry.

Follow that shear in a complex variable w. The extension is a holomorphic function f on the upper half-plane, periodic with period one, with f(i) = F(z). The weight and shortness bounds control it by e²C and the gap gives decay high in the half-plane. In the coordinate q the repeated strips become one disk.
$$
q=e^{2\pi i w},\qquad q(i)=e^{-2\pi}.
$$
Decay fills in the disk center with zero. Schwarz’s lemma bounds the value by the disk radius at the point times the global bound. This forces
$$
|F(z)|\le C e^{2-2\pi}<C/2.
$$
So a peak cannot be there. For an adelic holomorphic form with a positive-first injective ordering, weights bounded in absolute value by A ≥ 2, gap at least one and the positive imaginary parts of the skew level element bounded by A′ ≥ 1, the result is
$$
\lambda_1(z)\ge (AA')^{-1/2}.
$$
We use this twice. First locate a large value of an auxiliary form, then do the same for the unknown form we want to detect.

Still assumed are the arithmetic of the moved lattice, the prescribed holomorphic extension and the invariances at the stated level. Boundedness alone gives no such restriction on a peak.

## 129 · How do the unwanted terms get small?

A theta kernel sums many lattice contributions. We want one distinguished contribution, a matrix coefficient cₚ. The proof chooses the finite input to the kernel by averaging trace characters, each weighted by a conjugated value at the base point. Think of the elementary filter
$$
\frac1N\sum_{k=0}^{N-1}e^{2\pi i k d/N}=\mathbf1_{N\mid d}.
$$
It keeps every multiple of N. The actual character calculation can leave contributions from nonzero vectors. The finite coordinates divided by α must be integral with zero reduction. This forces the surviving vectors into a sparse set, where decay can do the remaining work.

The points now represent maps from one lattice S to another T. A nonzero map moves at least one vector of a short basis of S to a nonzero vector of T. This gives a lower bound for its size in terms of the product of the two first minima, divided by a basis constant and the two ranks. Clearing the modulus denominators turns that bound into separation m between the surviving real points and from zero.

The Fock coefficient measures overlap after a displacement. For a homogeneous polynomial vector it decays faster than any prescribed inverse power, at a cost depending on degree and power. Packing disjoint small balls bounds the number of points in successive shells. In real coordinates with 2q at least two above the dimension, the bound used is
$$
\sum_{x\ne0}\|x\|^{-2q}\le (5/m)^{2q}.
$$
For ranks at most t and degree at most b√b, the proof specializes this to the level ϖ². Put n★ = 2ft³, where f counts infinite places, and B = b raised to this power. Write L(h) for the maximum operator norm used in the source. When the product of first minima is at least b⁻¹³, a single finite input Ψ works for all real translates.
$$
\begin{gathered}n_* = 2ft^3,\quad B=b^{n_*},\\ |\Theta_\Psi(h',h)-c_P(h',h)|\\ \le B^{-20}\big(L(h')L(h)\big)^{6n_*}|c_P(1,1)|.\end{gathered}
$$
This is a weighted error. Large translates are allowed a large error. The next chapter has to pay for that growth when it integrates.

Still assumed are the theta expansion, trace character orthogonality, packing estimates and size inequalities for the chosen arithmetic data. The elementary filter illustrates only the cancellation step.

## 130 · One target, many approximations

Choose a peak g₁ of the auxiliary carrier form φ once. Its first minimum is at least (5b√b)⁻¹ᐟ². We use the coefficient from chapter 129 with an extra block of coordinates, leaving h unchanged on that block by extending it by the identity. Denote the extension by ιh. The separate flat block supplies the weight of the model function m₁. Define
$$
F_0(h)=\int \varphi(g_1h')\,c_P(h',\iota h)\,m_1(h')\,dh'.
$$
Unitarity bounds the coefficient uniformly, and the weighted model integral below bounds the whole target. Why is it useful? At h = 1 the coefficient factors into a constant times a holomorphic factor and a conjugated model function. The weights of the other factors add up to exactly the weight of that model m₃. Apply chapter 127.
$$
\begin{gathered}J=\int |m_3|^2>0,\\ F_0(1)=\varphi(g_1)c_P(1,1)J\ne0.\end{gathered}
$$
The peak gives the first nonzero factor. The polynomial vector has positive squared norm, which gives the second. Now take any base point g with first minimum at least (5b²⁴)⁻¹ᐟ². Together with g₁ this gives the required product bound after padding. Replace the coefficient inside the integral by the theta kernel. The extra flat kernel and the selected rows express the resulting integral as a finite combination
$$
K_g(h)=\sum_i a_i(g)F_i(gh).
$$
The order matters. Fix F₀ first. For each eligible g choose the coefficients once, then use them for every h. Picking new coefficients for each h would prevent us from taking them outside the next integral.

The weighted integral of the model costs at most BJ. The carrier is bounded by twice its peak. The factors at the identity match those in F₀(1), so the error from chapter 129 becomes
$$
\begin{gathered}|K_g(h)-F_0(h)|\le\delta L(h)^{6n_*},\\ \delta=2B^{-19}|F_0(1)|.\end{gathered}
$$
The size of F₀(1) may be tiny. The error shrinks in the same proportion. This is the point of using the same carrier peak in both integrals.

Still assumed are the carrier construction, the coefficient law used to factor the polynomial contribution, the general theta reproduction theorem behind the expansion in rows and the discrete series estimates.

## 131 · Why freeze one choice before averaging?

Suppose every test of chapter 126 gives zero for a nonzero y. Write F for the complex conjugate of y. Why is F holomorphic of weight u? The proof uses an earlier injective map L, the untwisted single lift on principal forms. In finite dimension L*L is then onto. Express y as a descent using L*L and conjugate to get a sum of holomorphic kernels. This step does not assume injectivity of the period map P.

Choose ζ supported on one class, with value the conjugate of the vector encoding the desired polynomial. This gives the basis kernels needed for a theta reproduction formula. It uses rapid decrease at level ϖ² and a second block of rank greater than twice the rank of Wⱼ. It turns the global zeros into a real integral for every base point x and every fixed combination Kₓ of the translated Fᵢ.
$$
\int \overline{F(xh)}\,K_x(h)\,m_{u'}(h)\,dh=0.
$$
Here u′ is the kernel weight. Choose a peak z of F. Rotating it by Rθ only changes its phase. Every x = zRθ is therefore a peak. Chapter 128 places them all in the region of chapter 130. For each angle θ there is an approximant Kθ with the zero integral above.

Can we average those equations? We have no guarantee that the choices vary measurably with θ. Instead fix K equal to the whole combination chosen at angle zero. It has weight u − u′. The common target F₀ gives a bound that holds separately at every angle.
$$
|K(h)-K_\theta(h)|\le 2\delta L(h)^{6n_*}.
$$
Replacing Kθ by K costs at most this difference times the other factors. One factor of two comes from the difference, another from bounding F by twice the peak. For the two dominant weights with gaps at least 300n★, rank at most t in the data and entries of u bounded by 5b, the weighted integral estimate gives
$$
\int |m_{u'}(h)| L(h)^{6n_*}\,dh\le B I_u.
$$
Now unwind the rotation phase as in chapter 127. The fixed integrand is jointly integrable by the weighted estimate, boundedness of F₀ and the peak bound. The angular mean of the conjugated, phase-corrected F is the conjugate of F(z)mᵤ(h). The product K mᵤ′ has weight u and value K(1) at the identity. Reproduction evaluates the average, while the replacement cost bounds its size.
$$
I_u |K(1)|\,|F(z)|\le 4\delta |F(z)|B I_u.
$$
Cancel the positive factors and pay δ once more to return from K(1) to F₀(1). Set S = |F₀(1)|. Then
$$
\begin{gathered}0<S\le (4B+1)\delta,\\ \delta=2B^{-19}S,\qquad 2(4B+1)<B^2\le B^{19}.\end{gathered}
$$
For B > 10 this forces S strictly below itself. So every nonzero good form must give a nonzero test. We still have to find these tests inside the map from chapter 63.

Still assumed are the real type of good forms, theta reproduction on the second block and the bounds on the weights and level. The averaging argument uses both reproduction formulas in different roles.

## 132 · How do two kernels enter a single lift?

Think backwards from a test. Fᵢ uses the first block V″. The freely chosen vector ζ uses the second block V°. A lift lives on the whole space Vⱼ. To put both vectors there, include the positive and negative letters in their respective blocks and take the Cartan product, which combines the two representations. Evaluating the resulting polynomial gives the product of the two letter polynomials.

At the finite places move the block point by the lattice matrix γ of choice i. The resulting form is supported on the class of diag(h″,h°)γ. To undo that move in the kernel, test a matrix X by
$$
(\varpi\gamma^{-1})X\equiv\varpi\iota\pmod{\varpi^2}.
$$
Here ι is the original inclusion matrix. The parenthesized matrix has integral entries at the chosen places. Cancelling ϖ inside the residue ring would lose information about denominators. The proof checks the extension by zero on nonintegral inputs as well.

In the first block the rows Λ sit above ϖ times the identity as in chapter 122. The vector from chapter 124 enters after the scaling and conjugation of chapter 125. Chapter 123 splits this test into two block conditions after a common correction Y, invertible modulo ϖ² and equal to the identity modulo ϖ. A passing input gets exactly one correction. The block character factors must multiply to the original character. Their determinant contribution agrees because the prescribed square submatrix reduces to the identity at the chosen places and the correction lifts trivially at the twist places. The determinant at a twist place can still vanish. Passing the chosen congruence alone does not ensure a nonzero term.

Write D for normalized descent, U for this correction group and kᵧ for a lifted correction. Suppress the fixed block points and vectors. For the product form v the result reads
$$
\overline{Dv(g)}=c_\gamma\sum_{Y\in U}\theta''(gk_Y)\,\theta^\circ(gk_Y).
$$
Both kernels see the same correction. Summing over independent corrections would introduce extra cross terms. Summing over the first block classes now produces Ξ from chapter 126.

Still assumed are the earlier unique correction lemma for a glued lattice, the action of a finite change of variables in the Weil representation and the block kernel identity.

## 133 · What does gluing cost?

Let ζ contain a vector for each pair of a choice i and a second block class. The map Gϑ called glue adds the product forms of chapter 132 over choices and classes. It multiplies the whole sum by a power of the integer M. Why scale a map we are about to compare?

A changed column may introduce a denominator M, costing ‖M‖ₚ⁻¹ in the p-adic gauge. The proof factors the relevant inverse columns into an integral matrix, a diagonal rescaling and a change of coordinates already accounted for in the input gauge. A column of the diagram must use distinct entries. If only a directions are divided, even a tall column uses at most a such entries.

For the positive diagram count the divided directions a in V″. For the negative diagram use the conjugate embedding and allow every direction of V°, say d of them. Let N⁺ and N⁻ count the columns below the corresponding block ranks at each infinite place τ. The construction ensures the columns fit. A safe exponent is
$$
\ell_1=\sum_\tau(a N^+_\tau+d N^-_\tau).
$$
This can overestimate what an individual filling spends. Multiplication by M raised to this exponent clears the loss for all of them. At a prime away from the twist product, an integral tuple therefore gives an integral glued form. At the trivial twist, counting classes and summands gives a separate bound for every complex field automorphism σ.
$$
\|G_1\zeta\|_\sigma^2\le e^{2fmb(\log b)^2}\|\zeta\|_\sigma^2.
$$
There is a third requirement in chapter 63. A false lift passes certain finite tests but is orthogonal to the genuine lifts. The source imposes the projector condition and a Hecke polynomial condition at a split place off the level. Certain character-weighted sums over matrices fixing a hyperplane kill every vector in the image of the projector. Moving that projector across the inner product also shows the descent is zero by orthogonality. These facts, the rank gap and the spectral condition let the proof invoke the imported class-sum vanishing results. Applied to slices, it kills the second kernel pairing of the adjoint on a false lift. This alone need not kill the entire adjoint. Chapter 134 turns this into orthogonality for the glued period.

Still assumed are the first factor bounds, the class counts and the theorem from PeriodsOfFalseLifts under its rank, support and equivariance conditions. The norm bounds cannot give this vanishing by themselves.

## 134 · Why do all twists give the same map?

The adjoint Gϑ* reads a lifted form back into a tuple. Pair it with ζ. By definition of the adjoint this is equivalent to pairing Gϑζ with the lift Θϑy. Opening the lift integral gives the conjugated descent of chapter 132 multiplied by y.
$$
\langle\zeta,G_\vartheta^*\Theta_\vartheta y\rangle =\langle G_\vartheta\zeta,\Theta_\vartheta y\rangle.
$$
Each correction translates both kernels by the same kᵧ. The good form is invariant under these translations and so is the quotient measure. We translate the whole product. Neither kernel needs to be invariant separately. Thus all terms for that choice give the same integral. The sum over corrections contributes the group size. Uniqueness in chapter 132 counted corrections at one input. Here we integrate over all inputs, so there is no conflict.

Multiply by c′ and use the exchange equation of chapter 126 inside the integral. Write dᵢ for the product of four known nonzero factors, including the lattice scalar for that choice.
$$
\begin{gathered}d_i=M^{\ell_1}c_{\gamma_i}|U|b_0,\\ c'_\vartheta\langle\zeta,G_\vartheta^*\Theta_\vartheta y\rangle =\sum_i d_i T_{i,\zeta_i}(y).\end{gathered}
$$
Nothing on the right depends on the twist. Define P using the trivial twist. Equality of the pairings for every ζ gives equality of the vectors, hence of the maps.
$$
P=c'_1G_1^*\Theta_1=c'_\vartheta G_\vartheta^*\Theta_\vartheta.
$$
This is the seesaw identity. Even if c′ vanished, all steps so far would still be legitimate. For a false lift ξ take ζ = Gϑ*ξ. The second kernel pairings vanish by chapter 133. Moving the adjoint back shows ξ is orthogonal to GϑPy.

Still assumed are good-form invariance, convergence for the finite sums inside the integral, the chosen lattice scalar’s independence of the twist and the earlier exchanges.

## 135 · When is it safe to divide?

Suppose Py = 0. A sum of measurements can vanish by cancellation. But chapter 134 allows every test tuple ζ. Set all copies to zero except the one labelled i. Leave every class vector in that copy free. This gives
$$
0=\langle\zeta,Py\rangle=d_i T_{i,\zeta_i}(y).
$$
Here we cancel dᵢ, whose nonvanishing was established separately. Vary i and its vectors. Every test vanishes, so chapter 131 gives y = 0. By linearity, equal outputs for two inputs force their difference to be zero. That proves injectivity.

There is one last logical trap. The zero map on a zero-dimensional space is injective. The source invokes equality of the dimension of good forms with a target dimension already known to be nonzero. Choose a nonzero y. Then
$$
0\ne Py=c'_\vartheta G_\vartheta^*\Theta_\vartheta y \quad\Longrightarrow\quad c'_\vartheta\ne0.
$$
Now chapter 63 can solve for the adjoint applied to the lift. Its squared size picks up the inverse squared modulus. The formula for that modulus in chapter 121 had a common numerator C. The trivial twist now guarantees C ≠ 0, so it cancels in the ratio of Hecke products Γ.
$$
\begin{gathered}G_\vartheta^*\Theta_\vartheta y=(c'_\vartheta)^{-1}Py,\\ \frac{\Gamma_j(\vartheta)}{\Gamma_j(1)} =\frac{|c'_1|^2}{|c'_\vartheta|^2}.\end{gathered}
$$
The same P measures every twist. Its injectivity makes the common squared norm positive on every nonzero input. This is the positivity that chapter 63 carries into a determinant.

Still assumed are the nonzero target dimension and its identification with the dimension of good forms. The separate use of false lifts in the comparison still depends on the vanishing theorem traced next.
