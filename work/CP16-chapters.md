## 106 · Why worry about a single endpoint?

Chapter 105 reflected a nonpositive integer j to 1−j. At j=0 this lands exactly at one, provided k>0 so that −k<j. Chapter 103 also needs the value at one when the lower rank index e is 0 or −1. So a proof covering only s strictly greater than one would leave two gaps in the same argument.

For s above one, the partial Hecke L-function is an exponential of a convergent sum and cannot be zero. But take the much simpler example
$$
h(s)=\exp(\log(s-1))=s-1\qquad(s>1).
$$
Every value on the right is nonzero. The limit is zero. We need both a controlled extension and a reason its value at one survives.

Here is the plan. Replace the product by an integral. Subtract a translated copy in a way that improves convergence without losing the product. This gives a function analytic near one. Then any zero there has a whole-number order m, the number of powers of s−1 that can be removed before reaching a nonzero value.

A second argument reads that order in the average of the character over primes. Apply it to both the character and its square. The two averages are coupled because the second value at each retained prime is the square of the first. That will force
$$
4m_1+m_2\le3,\qquad m_1,m_2\in\mathbb N.
$$
Even the smallest positive m₁ would cost four. To understand why we can use this inequality, first identify the precise character carried over from the line integral.

Still assumed are the choice of field and the split tame character in chapter 101. We are checking a real endpoint for its partial Hecke L-function.

## 107 · Why does squaring preserve the information we need?

A character is a multiplicative rule assigning phases to inputs. The character ν here reads norm-one elements. To apply it to a general idele a, the collection of local scales in chapter 100, feed it a divided by its conjugate. This operation is called base change here.
$$
X(a)=\nu(a/\bar a),\qquad (a/\bar a)\overline{(a/\bar a)}=1.
$$
Two inputs have the same quotient exactly when their ratio is fixed by conjugation. The source proves that every norm-one input occurs. Consequently a character comes from this construction precisely when it ignores the fixed inputs, with the continuity and principal-point conditions in the source. The splitting-character calculation first corrects by a rank-dependent factor to apply that criterion.

At the infinite places ν raises phases to integer weights μ. For one coordinate z of magnitude r and angle θ, dividing by its conjugate doubles the angle. Squaring the character doubles the exponent again. In the algebraic description the two conjugate embeddings have weights μ and −μ. The opposite signs encode the same quotient.
$$
z/\bar z=e^{2i\theta},\qquad X_\infty(z)=e^{2i\mu\theta},\qquad X_\infty(z)^2=e^{4i\mu\theta}.
$$
Why does that tell us about the finite part ψ? For a nonzero field element y used at all places at once, the full character has value one. Write θᵥ(y) for the angles of its chosen embeddings. The two parts must compensate. Here ψ denotes the finite part of the base change, distinct from the original residue characters.
$$
\psi(y)\prod_v e^{2i\mu_v\theta_v(y)}=1.
$$
This is the key condition in IsHeckeOfType, along with an open kernel for the finite character. If ψ² were trivial, the infinite phase with exponents 4μ would have to equal one on all these field elements. The field is dense in the space of infinite coordinates. At a nonzero weight, set one angle to π/(4μ) and all others to zero. Continuity there would give one, while the formula gives −1.

Thus a nonzero weight rules out a trivial square. A character merely known to be nontrivial could take values ±1 and lose all variation when squared. This is the reason the proof checks the weight again at the endpoint. For example, with μ=1 an angle of 45° makes the squared phase −1.

Still assumed are the density theorem for the field in its infinite coordinates and the local and global character constructions. The positive weights of a split tame character give more than the single nonzero component needed here.

## 108 · Which primes enter the product?

Let S be the finite set where the residue characters are nontrivial. These are the ramified places recorded in the split tame data. Their conjugates are disjoint from S. Base change reads a and its conjugate simultaneously, so the omitted set R contains both halves.
$$
R=S\cup\bar S,\qquad a_v=\begin{cases}0&v\in R,\\ \psi(\pi_v)&v\notin R.\end{cases}
$$
A uniformizer πᵥ is a local element with exactly one factor of the prime. It is inserted at v and the other components are one. Away from R the character is trivial on local units, so changing the uniformizer by a unit makes no difference. On a unit idele the two residue factors from chapter 101 cancel the finite character. The inverse scale used there has size equal to the product of the residue sizes over S alone.

Write qᵥ for the size of the residue field. Omitting a prime via a zero coefficient works because the local factor is then one. For s above one the actual product and the expression used to define it agree.
$$
L_R(s)=\prod_v(1-a_vq_v^{-s})^{-1}=\exp\!\left(-\sum_v\log(1-a_vq_v^{-s})\right).
$$
Why do the finite character values have magnitude one? The inputs where the magnitude is one form an open subgroup containing all principal inputs, by the cancellation in chapter 107. A finiteness theorem says there are only finitely many cosets. Some positive power of each input therefore lands in that subgroup. A positive real number with a power equal to one must itself be one. The terms inside the logarithm stay in a disk about one that avoids zero and the negative real axis. The sum of the absolute logarithms converges for s above one by comparison with the sum of qᵥ raised to −s. This justifies the exponential and proves nonvanishing there.

Lean defines eulerProd on all real arguments using extendFrom. At one we must establish the right-hand limit to identify its value. Below one the bare definition supplies no continuation theorem. Chapter 105 obtained its continuation from a separate analytic quotient.

There is also a useful symmetry. Outside R conjugation exchanges prime factors of the character with those of its inverse. Conjugate primes have equal norm. Reindexing therefore gives equal L-functions under the ramification hypothesis, even though the two characters can give different phases at the same prime.

Still assumed are two imported facts. One is the finite-index theorem for the open subgroup above. The other is the nonzero residue of the field’s Dedekind zeta function at one. Lean uses it to find a point of convergence between one and s, then compares terms to get convergence of the ideal series at s. Next we recover the product from an integral that we can modify.

## 109 · How does an integral count ideals?

A finite idele records a local scale at every finite place. Ignore its unit factors and retain the prime exponents. This produces a fractional ideal. If the idele is integral everywhere the exponents are nonnegative. If it is also a unit on R the resulting ideal avoids those primes.

The test f in the finite Tate integral has three jobs. It enforces these support conditions. On units it cancels ψ up to the indicator of an open neighbourhood V of one. And on integral inputs it only reads the coordinates in R. In chapter 101 the translated test takes V to be the whole group. A more restrictive neighbourhood will be useful in chapter 110.

Start on the unit group. The remaining integrand is the indicator of its intersection with V, of positive finite volume κ. Now multiply by a uniformizer at an allowed prime. The test stays unchanged on the integral inputs, the character contributes aᵥ and the size contributes qᵥ raised to −s. Repeating gives the weight of any nonzero integral ideal I.
$$
I=\prod_v\mathfrak p_v^{b_v},\qquad w_s(I)=\prod_{b_v>0}(a_v q_v^{-s})^{b_v}.
$$
Each allowed ideal therefore contributes its weight times the same volume. Multiplicative Haar measure gives every translated unit neighbourhood that volume. At an omitted prime a positive exponent gives zero. To see the product emerge, multiply the sum by a single factor 1−aᵥqᵥ⁻ˢ. This cancels the terms divisible by that prime. Repeat for larger finite sets of primes. Every ideal except the unit ideal eventually disappears. Absolute summability lets the limit pass inside the sum. The surviving weight is one, so the original sum equals the reciprocal product.
$$
\int f(u)\psi(u)|u|^s\,d^\times u=\kappa\sum_{I\ne0}w_s(I)=\kappa L_R(s),\qquad s>1.
$$
A line of Lean may look backwards here. After proving the integral identity with the summable family of ideal contributions, the source deduces integrability from a nonzero integral. In Lean the total integral takes value zero on a nonintegrable function. Since the right side is already known to be nonzero for s greater than one, that fallback is impossible. No endpoint value was used.

Still assumed are the divisor map, translation invariance and the summation and integration results. The equality holds above one. The following construction makes a different integral that reaches farther.

## 110 · Why compare two tents?

Imagine estimating an area by sampling a triangular tent on a grid. Shifting the grid changes the samples. Both estimates should nevertheless be close to one common area when the grid is fine. The proof needs a quantitative version of that idea for a lattice of field elements.

Choose a radius r with 0<r<1. At infinity take a function that peaks at the identity and decreases linearly to zero. At finite places require a congruence near one, with d chosen using the open kernel of ψ. The resulting function at an infinite coordinate t and a finite coordinate u is
$$
B_\rho(t,u)=\max(\rho-\operatorname{dist}(t,1),0)\,\mathbf1_{d(u-1)\in\widehat{\mathcal O}}.
$$
The level d determines a new omitted set T, which can differ from R. At places where the local absolute value of d is greater than one, the finite condition forces the distance from u to one to be strictly less than one. Then u is a unit there. These places form T. At infinity choose r small enough that the character has positive real part throughout the support near one. The weighted tent integral at one then has positive real part. We will divide by it later.

Sum the tent over all multiples of an idele a by nonzero field elements. Write N(a) for the positive size of a. The product formula says multiplying by such a field element preserves this size and simply reorders the sum.
$$
\Theta_\rho(a)=\sum_{\gamma\in K^\times}B_\rho(\gamma a).
$$
For a fixed a only finitely many terms meet the compact support. The hard part is a bound uniform as a varies. A volume argument finds a representative of the same class small enough to control how much the narrow tent changes across each lattice cell. The congruence condition stays fixed across the cell. The wider tent pays for changes even where the narrow tent has just dropped to zero.

Sum the errors over the cells. The reference value is an integral of a slightly lower tent, with volume rescaled by 1/ℓ. Lean takes the radius to be r(1−Rt)/3, where R bounds a fundamental cell and t is a fixed multiple of ℓ raised to the reciprocal of the field degree. For a large ℓ this tent can even be zero. What matters is that the integral depends only on the size ℓ of a. The narrow tent has radius r/3. The error uses the larger radius r and gains a strictly positive power δ of the size.
$$
\forall\ell>0\ \exists i_\ell\ \forall a\text{ with }N(a)=\ell,\qquad |\Theta_{r/3}(a)-i_\ell|\le C\ell^\delta\Theta_r(a).
$$
The order of choices is decisive. If each a had its own approximation, we could always take the approximation to be the sum itself. That would give zero error and tell us nothing about the difference between two translates.

Still assumed are the volume-one fundamental domain, the lattice point principle used to find a small representative and the measure scaling formulas. Chapter 111 uses the shared approximation to cross the endpoint.

## 111 · Can we subtract the main term without losing L?

Suppose two large sums share a leading contribution. Subtracting them can expose a smaller error. But if the two original integrals are equal, subtraction could erase the quantity we wanted to compute. The proof needs a translation that preserves size while changing phase.

Choose a finite idele on which ψ is different from one. Its size might be wrong. Multiply at infinity by a positive real scalar. In a field of degree n this multiplies the size by the nth power of that scalar and leaves all angles unchanged. Choose the scalar that gives an idele c satisfying
$$
N(c)=1,\qquad X(c)\ne1 .
$$
Now a and ca have the same size ℓ. Subtract the two narrow tent sums from chapter 110. The common approximation cancels and the two error bounds add.
$$
|\Theta_{r/3}(a)-\Theta_{r/3}(ca)|\le C\ell^\delta\bigl(|\Theta_r(a)|+|\Theta_r(ca)|\bigr).
$$
The power δ equals the reciprocal of the field degree in the construction. Even a small gain suffices. Choose σ strictly between 1−δ and 1. After weighting by ℓ raised to σ, the bound uses wide tents with exponent σ+δ strictly greater than one. Their integrals already converge there. We have reached a point to the left of one.

Here is the integrand that retains the information. Integrate over ideles modulo the nonzero field elements. Put the same phase in front of both sums.
$$
D_s(a)=X(c)X(a)\bigl(\Theta_{r/3}(a)-\Theta_{r/3}(ca)\bigr)N(a)^s .
$$
For s above one, unfold each sum separately as in chapter 109. In the second term X(c)X(a) is exactly X(ca). After the change of variable it disappears into the usual integrand. In the first term the extra X(c) stays outside. With A the infinite tent integral, κ the finite volume and T the omitted set determined by the level, the result is
$$
F(s)=\int D_s(a)\,da=(X(c)-1)\,\kappa A(s)L_T(s).
$$
This is why equal size and unequal phase must hold for the very same c. To the left of one we keep the difference together. The argument never needed the two separate terms to converge there.

Still assumed is the quotient integration formula. The theta estimate comes from chapter 110. We have a nonzero prefactor at one and a convergence bound to its left. Now we need analyticity.

## 112 · Where is the analytic function hiding?

The integrand in chapter 111 has the form B(a)N(a)ˢ. Its dependence on the exponent is especially simple. Let the exponent be complex for a moment. Since N is positive, its complex power is the exponential of z times the ordinary real logarithm of N.
$$
|B(a)N(a)^z|\le |B(a)|\left(N(a)^\sigma+N(a)^2\right),\qquad \sigma\le\Re z\le2.
$$
When N is small the left endpoint controls the size. When N is large the right endpoint does. The proof has a finite integral of the norm at σ and integrability at 2. The latter also supplies measurability after dividing out the positive power.

Why can the derivative pass through the integral? Take a small complex disk strictly inside the strip. A bound on a holomorphic function throughout that disk bounds its difference quotients near the centre by a fixed multiple of the same majorant. The source uses a Schwarz estimate and dominated differentiation. Restricting to the real axis gives analyticity at one. This is also the integral theorem behind chapter 102.

Apply it to F and separately to the infinite tent integral A. For A the source uses endpoints 0 and 2. Set G(s) equal to (X(c)−1)κA(s). Its three factors are nonzero at one by the choice of c, the positive volume of the units satisfying the level condition and the positive real part on the small tent. Thus F/G gives a local analytic representative for the product omitting T.

Our actual target omits R. Put back the factors omitted at T and remove those at R. For any finite set U use the polynomial in the local powers
$$
P_U(s)=\prod_{v\in U}(1-\psi(\pi_v)q_v^{-s}),\qquad H(s)=\frac{F(s)P_R(s)}{G(s)P_T(s)} .
$$
Every factor of P at one is nonzero because its subtracted term has magnitude 1/qᵥ below one. On an interval just to the right of one, H equals the desired product. The denominator stays nonzero locally by continuity. H is analytic at one, so its value there identifies the right-hand limit in extendFrom.

We have now justified continuity. We have proved that the denominator is safe. We still have no guarantee that the numerator survives. That is the job of the next two chapters.

Still assumed are the underlying complex analysis and measure theory, plus the absolute convergence and finite factor identities of chapter 108.

## 113 · How could the primes detect a zero at one?

The analytic representative H cannot vanish identically near one because it agrees with a nonzero exponential just to the right. It therefore has a finite order m at one.
$$
H(s)=(s-1)^m h(s),\qquad m\in\mathbb N,\qquad h(1)\ne0.
$$
Taking logarithms of magnitudes, a zero of order m contributes m log(s−1). That tends to minus infinity when m is positive. The other factor contributes a bounded term. Can we recognize the coefficient of this growth on the prime side?

For each prime v keep the linear term of the logarithm if the residue size qᵥ is itself a rational prime. Such v have degree one. If qᵥ is a higher power of a prime p, even the linear term is already of size at most 1/p². The source bounds the combined error in both cases by
$$
\left|-\log(1-a_vq_v^{-s})-\mathbf1_{q_v\ {\rm prime}}a_v q_v^{-s}\right|\le 2/p^2.
$$
Here p is the rational prime below v. There are at most the field degree many places above each p. The sum of the error bounds is finite independently of how close s gets to one from above.

Lean keeps a complex logarithm, so a detail matters. Knowing that exp(B) tends to a nonzero c does not by itself bound B. Multiples of 2πi can hide in the exponential. Here B is the continuous logarithmic sum after removing the order of vanishing. The ratio exp(B)/c is close to one and admits a single continuous logarithm there. Subtract that logarithm from B. The difference is continuous and takes values in the discrete set of logarithms of c. It is constant on a connected interval.

Thus the normalized logarithm is bounded. Put back the order of vanishing and compare with the prime sum. Lean calls the following statement HasPrimeDensity with parameter −m.
$$
\sum_{q_v\ {\rm prime}} a_v q_v^{-s}=-m\log\!\frac{1}{s-1}+O(1)\qquad(s\downarrow1).
$$
Here O(1) means a bounded error. This is a weighted average in the limit. It says nothing about an exact fraction among the first hundred primes. A finite set of exceptions changes only the bounded term. The constant family one has mean one by the simple pole of the field’s Dedekind zeta function.

Still assumed are analytic factorization, the nonzero Dedekind zeta residue and the ramification and inertia identity used to bound the number of places above p. The sign is important. A zero contributes a negative mean.

## 114 · Why does a square rule out a zero?

Apply chapter 113 to ψ and to ψ². Chapter 107 supplied the nontriviality of both. Let m₁ and m₂ be the two orders at one. Their respective weighted prime means are −m₁ and −m₂.

At any retained prime put z equal to the value of ψ on the chosen uniformizer. Its magnitude is one. The other character gives exactly z². If x is the real part of z, its imaginary part has square 1−x². So
$$
3+4\Re z+\Re(z^2)=3+4x+(2x^2-1)=2(1+x)^2\ge0 .
$$
This is the coupling the proof needs. Two unrelated unit phases need not obey the inequality. Taking each to be −1 would make the left side −2. If the first phase is −1, its square must instead be +1.

Multiply the prime inequality by the positive weight qᵥ raised to −s, sum over degree-one primes and compare the leading logarithmic terms. If the coefficient of the growing logarithm were negative, a bounded error could never keep the sum nonnegative. The constant term contributes three by the Dedekind zeta calculation.
$$
3-4m_1-m_2\ge0,\qquad m_1,m_2\ge0,\qquad m_1\in\mathbb Z\quad\Longrightarrow\quad m_1=0 .
$$
No assertion that m₂ is zero is needed. If ψ² were trivial, the second analytic argument would fail. Its mean would be +1 instead of the negative of a nonnegative order. The resulting inequality would allow m₁ equal to one. This explains the precise hypothesis of the theorem.

With m₁ zero, the local analytic representative is nonzero at one. It equals the right-hand limit there. Above one we already had an exponential. This completes the input used in chapter 105, including j=0 when k>0, and the nonzero multiplier required by chapter 103. In chapter 97 it is now legitimate, under the other stated hypotheses, to cancel this factor in the descent to a positive volume.

Still assumed are the inputs identified along this chain. The result applies on the real interval from one onward for these partial Hecke L-functions. It leaves the interior of the critical strip untouched.
