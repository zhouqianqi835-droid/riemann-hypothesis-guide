## 209 · How much does one copy weigh?

Chapter 190 used a number d, the formal degree. We knew how to define it. If C is the distinguished matrix coefficient on the group G preserving the sign matrix J, then C(I) = 1 and

$$
\begin{gathered}d^{-1}=\int_G |C(g)|^2\,dg\\ e(g)=d\,\overline{C(g)}.\end{gathered}
$$

That was enough to make e reproduce itself under convolution. Chapter 6 needs a numerical comparison between a space of forms and a construction using this kernel. An unevaluated integral is a poor way to compare their sizes. The surprising result here is that d equals a dimension on an ordinary compact group, even when G itself is noncompact.

Here is the strategy. On the compact side, an average can be expressed as a finite sum of powers. On the noncompact side, first show that after multiplying by specified factors we also have a finite sum of powers. Then compare the coefficients that are easiest to see. One known coefficient fixes the relative scale of the two answers.

Write n for the number of coordinates and ℓ = 2λ for the integer parameter stored in Lean. Its entries are distinct and have the parity of n−1. For indices with different signs the theorem asks for the following separation.

$$
|\lambda_i-\lambda_j|\ge 500n^3+10n^5
$$

The conclusion also gives a second result about summing the kernel over conjugates. Chapter 221 follows the two results to their separate uses. The measure on G is exactly the one studied in chapters 196–200. If we doubled it, the formula defining d would halve d. The arithmetic expression for the dimension could not adjust.

Still assumed are n ≥ 1, the parameter hypotheses and the earlier construction of the coefficient. The dimension we will calculate belongs to the compact comparison group U(n). The space of the original representation can be infinite dimensional.

## 210 · Why an average remembers the dimension

Imagine projecting onto one axis in a plane. If you choose the first or second axis equally often and average the two projections, you get half the identity. The trace, the sum of diagonal entries, stays at one. Sharing that trace equally between two dimensions forces the factor one half.

To make sense of length in the polynomial model, the code uses a Gram matrix H. In coordinates the pairing is a*Hb. The star means conjugate transpose. The vector obtained by evaluating the basis of polynomials on a permutation frame has squared length one. Evaluating its matrix coefficient gives exactly the product of principal minors from chapter 203, together with the determinant powers included in those weights.

A separate calculation explains the scale of H. Apply the differential operator associated to one basis polynomial to another and evaluate at zero. The resulting matrix F satisfies HF = hI, where h is the hook number of the diagram. For one variable the analogous pairing of xᵐ with itself is m!. The file also constructs integral vectors that reconstruct a vector up to h² and shows how multiplication of polynomials acts on evaluation vectors. We will use the coefficient description below. The reconstruction result serves other calculations.

Let R be a representation, a rule converting each group element into an invertible linear map while respecting products. Average a fixed matrix M after changing its coordinates by R(g). Call the result B.

$$
\begin{gathered}B=\int R(g)M R(g)^{-1}\,dg\\ R(y)B=BR(y)\end{gathered}
$$

Replacing g by yg proves the second line by invariance. For this irreducible complex representation, Schur’s lemma says that every such B is a scalar matrix. For probability measure the trace of B equals the trace of M. With r dimensions we obtain

$$
B=\frac{\operatorname{tr} M}{r}I.
$$

For the rank one map v ↦ ⟨a,v⟩c, the trace is ⟨a,c⟩. Reading off one entry of the average yields the compact orthogonality formula. The next chapter uses the averaging argument directly on the two sign blocks.

Still assumed are the Schur module construction and its scalar commutant theorem. The latter is the statement that only scalars commute with the whole action. Commutation alone, without this theorem, would leave open the possibility of different scalars on different pieces.

## 211 · Turn a single measurement into a trace

Think of a matrix coefficient as one measurement of R(k), made using an input column v and an output row w. For the compact subgroup K preserving both J and ordinary lengths, choose them so that the measurement is the weighted minor m_ν of chapter 203. Here we write the weight as ν. At the identity wv = 1.

$$
\begin{gathered}m_\nu(k)=wR(k)v\\ T_\nu=\int_K|m_\nu(y)|^2\,dy\\ \chi_\nu(k)=T_\nu^{-1}\int_Km_\nu(y^{-1}ky)\,dy\end{gathered}
$$

The last function is the character. It ignores changes of basis by K. To see why it is a trace, use the matrix M = vw in chapter 210. Its average is zI. Take the trace after multiplying that average by R(k). By cycling the factors in the trace, the result is exactly the numerator above.

There is a second way to measure the same average. Put w on the left and v on the right. The integrand becomes m_ν(y)m_ν(y⁻¹), the squared absolute value because y is unitary. Thus z = T_ν, which is positive by chapter 208. Dividing gives

$$
\chi_\nu(k)=\operatorname{tr}R(k).
$$

How does the proof obtain R? The signs split K into two ordinary unitary blocks. Within each block a dominant weight is a weakly decreasing list in the chosen order. Subtract its smallest entry from every entry to obtain a partition, a decreasing list of nonnegative integers. The removed constant becomes a power of the determinant. For example (2,−1) gives the partition (3,0) and one inverse determinant. The two block actions combine by taking a tensor product.

Still assumed are the Schur module identities. The proof explicitly assembles the block rotations. The average is over K. Later we also use the all-positive version on U(n), which can have a different dimension.

## 212 · Evaluate the character where the quotient breaks

A diagonal unitary matrix has entries xᵢ on the unit circle. Together these phases form a torus. On it a character becomes a finite sum of monomials with integer exponents. Negative powers are allowed because every xᵢ is nonzero. This is a Laurent polynomial.

Take the full compact group U(n) and list λ in descending order. Put rᵢ equal to the number of smaller entries, so r = (n−1,…,0). For the compact weight Λ = λ−ρ, with ρᵢ = rᵢ−(n−1)/2, write κ = Λ+r. The character formula multiplies the character by a product V of phase differences.

$$
\begin{gathered}V(x)=\prod_{i<j}(x_i-x_j)\\ V(x)\chi_\Lambda(x)=\det(x_i^{\kappa_j})\\ \kappa_i=(\ell_i+n-1)/2\end{gathered}
$$

The determinant expands as a signed sum over permutations, called an alternant. For mixed signs, the analogous formula uses only differences within the same block and permutations preserving signs. A swap of two equal exponents in one block fixes the term and reverses its sign, so that alternant vanishes.

At the identity the character equals the dimension, yet the displayed equation there just says zero equals zero for n > 1. Take xᵢ = exp(it rᵢ) instead. Transpose the determinant to exchange r and κ. The result is the ordinary Vandermonde product V evaluated at exp(it κᵢ). Divide each difference on both sides by t before taking the limit. Each contributes i times a difference of exponents.

$$
\begin{gathered}\chi_\Lambda(I)=\frac{\prod_{i<j}(\kappa_i-\kappa_j)}{\prod_{i<j}(r_i-r_j)}\\ =\frac{\prod_{i<j}(\lambda_i-\lambda_j)}{\prod_{j=0}^{n-1}j!}=T_\Lambda^{-1}\end{gathered}
$$

The formula uses continuity at the collision. A separate theorem at the end of WeylCharacterFormula handles general invertible matrices with a full set of distinct eigenvalues by diagonalising them. That is where the distinct-root lemma of Eigenvalues enters. The limit above computes the dimension. Diagonalising Hermitian blocks serves a different step in chapter 215, where the proof needs every compact element to be conjugate to a diagonal one.

Still assumed are the character identity for Schur modules and elementary spectral and limit results. We know the compact dimension. We still have to show d equals it.

## 213 · Count copies without guessing the degree

Return to the signed group G. Conjugating exchanges coordinate systems. Fix a compact motion k and change coordinates by g in G. The value C(g⁻¹kg) is a measurement of k in that new system. To detect a compact type ν dominant within its blocks, first integrate against its conjugate character, then integrate over g.

$$
\begin{gathered}R_\nu(g)=\int_K C(g^{-1}kg)\overline{\chi_\nu(k)}\,dk\\ M_\nu=d\int_G R_\nu(g)\,dg\end{gathered}
$$

Why should this be an integer? Chapter 193 built increasing finite spaces of derivatives. Choose a step s at least as large as the excess of the compact Casimir value for ν over the lowest value. The Casimir is the operator used there to distinguish types. Inside step s take the space of highest vectors of weight ν, with orthonormal basis b₁,…,bₘ in the scaled inner product of chapter 190.

A compact average with the single minor defines a linear measurement on these derivative spaces. Differentiating the average shows its representing vector satisfies the highest vector equations. Enlarging the space could change that vector. The difference would be orthogonal to the old space and still have the prescribed Casimir value. The growth result from chapter 193 forces that difference to pair to zero at every step. Chapter 194 then extends agreement on derivatives to the translated coefficient itself. Expanding the representing vector in that one finite basis gives the sum below.

$$
\begin{gathered}T_\nu^{-1}\int_K\overline{m_\nu(k)}\, C(xkx^{-1})\,dk\\ =\sum_{i=1}^m |b_i(x)|^2\end{gathered}
$$

Averaging this identity over x = g⁻¹y with y in K gives the character test. Inversion and translation preserve the required measure. Each square integrates to 1/d by the definition of the scaled inner product. Thus M_ν = m. The proof used d as a normalising number without inserting the dimension formula we seek.

Chapter 186 eliminates types outside the allowed cone of weight changes. At the lowest type the sum is |C(x)|², so the count is exactly one. Inside the cone the proof allows additional zero counts. Belonging to the cone is only a necessary condition for occurrence.

Still assumed are the compact projection identities, the Casimir bound and the established integration results. This argument gives an iterated integral. Interchanging the two integrations indiscriminately would require more justification.

## 214 · What makes the integral converge uniformly?

We would like to integrate over G first. Put x on the diagonal torus and let I(x) denote the integral of C(g⁻¹xg) over g. This is the orbital integral in this proof. At x = I, conjugating does nothing and the integrand is one. On a group of infinite volume we cannot expect an ordinary finite average there.

Write m for the number of pairs with one plus and one minus. Let D be the product of xᵢ−xⱼ for such pairs, oriented with ℓᵢ < ℓⱼ. The letter d still denotes the formal degree. For u in G and z = u⁻¹xu the useful estimate is

$$
(\|u\|/2)^2 |D(x)|\le(2\|z\|)^m.
$$

To see the source of this inequality, take the polynomial with roots the negative block phases and evaluate it on z. In diagonal coordinates this kills every negative coordinate. The determinant on the positive block after conjugation contains all the differences in D and a squared minor of u that controls its norm. Bounding the same determinant by matrix norms gives the other side.

Set N = 4n² and p = N+1. Raise the inequality to p and use the decay from chapter 204 with exponent mp. The powers of ‖z‖ cancel. This leaves

$$
|D(x)^p C(u^{-1}xu)|\le 4^{mp}(2/\|u\|)^{2p}.
$$

The right side is independent of x and 2p > 8n². Chapter 202 proves it integrable. The gap makes mp available. Compact conjugation extends the bound from diagonal x to K. We can now integrate a continuous function of k with values bounded uniformly over K and obtain a continuous function H on K. On the torus it is the integral of the weighted expression above multiplied by d.

Still assumed are the norm estimates for the blocks and the earlier decay theorem. At a regular x, meaning all phases distinct, we can divide out D(x)ᵖ to recover absolute convergence of I(x). At an exceptional x the weighted expression can vanish without saying anything about convergence of the unweighted one.

## 215 · Why only finitely many coefficients survive

A continuous function on a circle can have infinitely many frequencies. Why should H from chapter 214 have only finitely many character components? The proof uses two facts together. Its coefficients are square summable, and each is an integer.

First organise the test functions. Let W be the permutations that only exchange coordinates of the same sign. Write rᶜᵢ for the number of smaller ℓ entries with the same sign. A weight ν labels the exponent ν+rᶜ in the character formula. To handle any exponent γ, sort within each sign block and subtract rᶜ. Keep the sign of the sorting permutation. If two exponents tie inside a block, assign zero. This gives a signed character X_γ, called a virtual character.

Multiply by Dᵖ and a monomial with exponent β shifts the frequency by β. The formal statement, proved by testing the product against these signed characters, has the following shape. Write a_β for the coefficients of Dᵖ and t for the signed counts from chapter 213 after sorting.

$$
\langle X_\gamma,H\rangle=\sum_\beta a_\beta\,t(\gamma-\beta).
$$

This is a finite integer sum. For the ordinary dominant characters the proof establishes orthonormality. Bessel’s inequality bounds the sum of the squared absolute values of their coefficients by the squared norm of H. Every nonzero integer spends at least one unit of that finite amount.

Could H contain a part invisible to every test? Subtract the finite sum of detected characters. The remainder is orthogonal to every signed character. Approximate the restriction of H to the torus by Laurent polynomials and average over W. The character identities convert the approximations to combinations of the tests. Every compact motion is conjugate to a diagonal one, so the approximation works on K. The remainder is then orthogonal to itself. Continuity upgrades equality in square mean to equality everywhere.

Multiply by Vᶜ, the product of differences within sign blocks oriented with ℓᵢ > ℓⱼ. Chapter 212 turns each character into an alternant. The result is a finite Laurent polynomial P. Its coefficient at γ is exactly the inner product displayed above. This follows by testing each character against X_γ, which returns the corresponding coefficient of its alternant. At regular points we can write

$$
P(x)=V_c(x)D(x)^{N+1}d\,I(x).
$$

Still assumed are the density and integration theorems. The original multiplicities need not be finitely supported. The proof gets finiteness for the coefficients after multiplying by Dᵖ. The auxiliary function t need never be summed as a convergent series.

## 216 · Compare the same integral on two groups

We know P is finite but have yet to identify it. The second calculation uses the full flag identity in FlagDensities 527, related to the compact block calculation in chapter 184. Here the order gives the full +2ρ. Let U be the ordinary unitary group U(n), and let B consist of the allowed invertible triangular matrices in the order of ℓ. The open orbit GB is the set of products gb with g in G and b in B. Some ordinary rotations can lie outside it.

Work first where A = Jx is accretive, meaning its Hermitian part is positive definite. For diagonal phases this asks for Re(εᵢxᵢ) > 0 in every coordinate, with εᵢ the sign at i. Put μ = λ+ρ and Λ = λ−ρ. Consider one function of an invertible matrix y.

$$
F(y)=\frac{m_{-\Lambda}(y^*Jy)}{m_{-\mu}(y^*Ay)}
$$

Chapter 205 ensures the denominator cannot vanish. Replacing y by yb multiplies the quotient by the squared modulus of the diagonal character for μ−Λ = 2ρ. This is exactly the transformation law required by the flag integral. With E(A) the integral of F over U outside GB, the change of variables gives

$$
\int_G F=\int_U F-E(A).
$$

On G, expand C as its compact average. The averaging weight is the squared modulus of the minor for the signed lowest type divided by its own compact squared norm. It integrates to one. Absorb the compact translation into the group integral. A constant phase σ with |σ| = 1 remains. On U the full compact character calculation gives T_Λ times χ_Λ. These are the compact norm and character from chapter 212. With the same measures as before,

$$
\sigma I(x)=T_\Lambda\chi_\Lambda(x)-E(Jx).
$$

The error remains in the equation. Discarding the complement just because the orbit is open would invalidate the comparison. Instead we will show that the error cannot affect the particular coefficients we need.

Still assumed are the flag change of variables, compact integration identities and accretivity on this initial region. The phase and the normalising number d have yet to be reconciled.

## 217 · Separate terms that decay at the same rate

List ℓ from largest to smallest. For each i let oᵢ count entries larger than ℓᵢ, so o = (0,1,…,n−1). The level of an exponent γ is the dot product o·γ. What does this measure? On the path below, the monomial becomes a constant times a power of t. The level is exactly that power.

$$
\begin{gathered}x_i=\varepsilon_i\,2^{-e_i}t^{o_i},\quad t=2^{-s}\\ x^\gamma=\varepsilon^\gamma 2^{-e\cdot\gamma}t^{o\cdot\gamma}\end{gathered}
$$

These points generally leave the unit circle. The proof first continues an identity of the form R(x) = Q(x)E(Jx) from an arc to positive real arguments along each integer direction f. Both sides are analytic near the path because the diagonal matrix with entries z raised to fᵢ stays accretive for positive z. Taking f = so+e and z = 1/2 gives the displayed values. It is the polynomial identity involving E that travels along this path.

Why is E smaller relative to the leading power? Outside GB a unitary matrix must have an entry joining opposite signs. Otherwise it is already block diagonal and belongs to G. Compactness of the complement gives a uniform comparison of the numerator with a power of such an entry. The gap h supplies h different minor thresholds separating those two indices. Across them the denominator gains extra powers of two. For each fixed integer vector e the resulting bound for large s is

$$
|E(Jx)|\le C_e\, t^{o\cdot\mu+h}.
$$

The exponent in this bound may be negative. The comparison with the other powers is what matters. Thus R cannot contain a term at a level strictly below o·μ+h+o·β for every exponent β occurring in Q. Suppose it did. Divide by the least power occurring in R and take t to zero. The right side vanishes. On the left only the terms at the least level remain.

Here is the trap. Two different monomials at that level can cancel on one path. The proof varies e over every integer vector. The functions e ↦ 2 raised to −e·γ are distinct multiplicative characters of the additive group of integer vectors. Their linear independence forces each coefficient in the surviving sum to vanish. That contradicts the choice of a least term.

Still assumed are the analytic continuation theorem, the minor estimates and independence of distinct characters. The strict inequality matters. A term exactly at the boundary could survive the rescaling.

## 218 · How far can the wrong permutations reach?

Write A_W(κ) for the alternant of κ over the sign-preserving permutations and A_all(κ) for the one over all permutations. Let δᵢ count the larger entries of ℓ with sign opposite to i. Comparing the two character formulas leads to a particular exponent b and a cutoff L.

$$
\begin{gathered}\kappa=\mu+o,\quad N=4n^2\\ b=\kappa+N\delta,\qquad L=o\cdot b\end{gathered}
$$

Why that exponent? In D each factor is xᵢ−xⱼ with ℓᵢ < ℓⱼ, so oᵢ > oⱼ. Picking xᵢ in every factor gives the unique term of largest level, x to the power δ, with coefficient one. Doing this N times and taking the original ordering of κ gives b.

Now consider permuting κ. Its largest entries start opposite the smallest entries of o, so rearranging can only raise the dot product. The proof needs a quantitative version. Perturb one entry of o by plus one or minus one. Either perturbation preserves the weak reverse ordering because the entries are distinct integers. Apply rearrangement to both and take the stronger conclusion.

$$
o\cdot(\kappa\circ w)-o\cdot\kappa\ge|\kappa_i-\kappa_{w(i)}|
$$

If w moves an index to the opposite sign, the increase is at least h. Could multiplication by Dᴺ bring the term back down? Every exponent of that product has nonnegative level. Even allowing the extra full Vandermonde product for the error comparison, the relevant count contribution is at most n³(1+N), strictly below the stipulated h. Thus through level L the two products below have identical coefficients.

$$
D^N A_{\rm all}(\kappa),\qquad D^N A_W(\kappa)
$$

For example in two coordinates with signs (+,−), D = x₂−x₁ and o = (0,1). The original term has second exponent κ₂. After multiplying by Dᴺ it reaches κ₂+N. The swapped term starts at κ₁. If κ₁−κ₂ = N the two ranges touch. This is why a strict comparison appears in the proof.

Still assumed are the large gap and the count estimates. The bound is sufficient. This example tests one inequality in isolation and does not replace the full hypothesis.

## 219 · Why checking low levels is enough

Two polynomials may agree at every low level and still differ arbitrarily high up. Here each nonzero term can be moved to low level by permuting within signs. This is the additional constraint that makes the comparison work.

Recall the signed counts t from chapter 215. Before multiplying by D to the power N+1, the lowest weight contributes one at a = lowestKType + rᶜ. Separating larger indices into same and opposite signs gives

$$
\begin{gathered}a=\kappa-\delta\\ a+(N+1)\delta=\kappa+N\delta=b.\end{gathered}
$$

Take any nonzero coefficient of P and choose a nonzero summand in its finite convolution formula. Its exponent is γ = β+η. The exponent β comes from D to the power N+1. The signed count at η is nonzero. By the cone restriction in chapter 213, some permutation w within signs takes η to a plus a permitted weight change. Such a change has nonpositive dot product with o.

The same w acts on β. The power Dᴺ⁺¹ is invariant under permutations within signs, so the moved exponent is still in the support of that power. Its level is at most that of (N+1)δ. Add the inequalities to obtain

$$
o\cdot(\gamma\circ w)\le L.
$$

The candidate Q = Dᴺ A_W(κ) has the same property, starting at κ with N factors. Both P and Q change coefficients by the sign of w. If one coefficient disagreed with the proposed multiple, the same disagreement would therefore occur at a low level. This argument needs the support condition for both polynomials since either could supply the nonzero term.

There is also an exact value at b. The gap keeps b strictly ordered like ℓ. Across a large drop, the correction Nδ cannot reverse it. Within a short interval all signs agree, so no new opposite index intervenes. A nonidentity permutation strictly raises the level of b by rearrangement. The bound above forces w to be the identity. Equality then forces the unique highest term of the root product and the count one at the starting exponent. Both polynomials have coefficient one at b.

Still assumed are the precise shifted cone condition and antisymmetry. The word “top” in the source names this distinguished coefficient. It need not be the greatest level of the whole polynomial before permutations.

## 220 · One coefficient fixes the unknown constant

Put the two computations together. The product VᶜD is the full Vandermonde V times the sign s = (−1)ᵐ. The m opposite-sign factors have been reversed. Chapter 216 computed σI(x) on the accretive region. Multiply by the factors that produced P and use Vχ_Λ = A_all(κ).

$$
\begin{gathered}c=d\,T_\Lambda s/\sigma\\ P-cD^N A_{\rm all}(\kappa)\\ =-(ds/\sigma)\,V D^N E(Jx).\end{gathered}
$$

Through level L, chapter 217 makes every coefficient of this difference zero. Indeed the exponents β in VDᴺ satisfy L < o·μ+o·β+h by the bound in chapter 218. Chapter 218 also lets us replace the full alternant on the left by the one using permutations within signs at those levels. Chapter 219 extends that comparison to all coefficients.

$$
P=cQ,\qquad 1=P_b=cQ_b=c.
$$

Taking absolute values removes the two phases because |σ| = |s| = 1. Both d and T_Λ are positive. Thus dT_Λ = 1. Substituting back also gives σ = s. Chapter 212 already evaluated the reciprocal compact norm, so for decreasing λ we have

$$
d=\frac{\prod_{i<j}(\lambda_i-\lambda_j)}{\prod_{j=0}^{n-1}j!}.
$$

For n = 3 take λ = (80000,2,0) and signs (+,−,−). The required gap is 15,930. Both opposite-sign differences clear it. The difference 2 lies within one sign block and is allowed. The product divided by 2 is 6,399,840,000. The large gap is a condition on particular pairs, while every pair contributes to the answer.

In chapter 6 the proof bounds the dimension of the target space of forms. SpanningTheorem 99–101 identifies a product of compact formal degrees with the degree in the Bessel construction. The reason the two expressions can match is now visible. With the same parameter the product formula has no remaining sign dependence. FillingData 352–354 invokes the degree half of the theorem for the signed group.

Still assumed are the earlier measure normalisation and parameter hypotheses. This chapter checks the substitution used in the dimension argument. Constructing the Bessel system in FillingData remains a separate task.

## 221 · Why the second answer is a sum

Chapter 220 fixed the entire polynomial P along with the degree. At a regular torus point x every difference is nonzero. Cancel Dᴺ from P = Dᴺ A_W(κ) and use VᶜD = sV. For a permutation τ of the coordinates the full Vandermonde changes by the sign of τ.

$$
\begin{gathered}s V(x)d\,I(x\circ\tau)\\ =\operatorname{sgn}(\tau) A_W(\kappa)(x\circ\tau).\end{gathered}
$$

Sum over all τ. For each inner permutation in W, relabelling the outer sum gives one copy of the full alternant. Thus there are |W| copies. If there are p plus signs and q minus signs, this count is p!q!. For two plus signs and one minus sign, six outer terms together give two copies of the full alternant.

Cancel V and return to the kernel e = d times the conjugate of C from chapter 190. Write Iₑ(y) for the integral of e(g⁻¹yg). Taking the conjugate yields the second answer.

$$
s\sum_{\tau} I_e(x\circ\tau)=|W|\,\overline{\chi_\Lambda(x)}
$$

This is the stable sum in the theorem. It does not identify each summand with the character. TraceComparison 581–602 uses this equality at each infinite place, one copy of the calculation for each relevant embedding. Independent permutation choices turn the sum of products into a product of sums. The sign s is common. The caller uses an even number of places to make its total contribution one.

The two uses are now separate. Chapter 6 needs the degree for a dimension bound. The trace calculation needs the signed sum for a comparison between groups. Neither follows from the identity e∗e = e alone.

Still assumed are distinct phases for the cancellation and the large gap throughout. We have inspected the indicated calls in TraceComparison and FillingData. Their surrounding proofs remain open, as does the overall conclusion about zeros.
