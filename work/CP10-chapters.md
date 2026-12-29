## 56 · Why a small multiplier can pay for a large volume

Chapter 7 left us with a change of units. A basis has been lifted using a character called a twist. We need its squared volume back in the original units. For one stage j write Θ for this lift on the space of good forms and Z for its squared volume factor. A subscript 1 means the trivial twist.
$$
Z_\vartheta=\det(\Theta_\vartheta^*\Theta_\vartheta),\qquad \text{conversion factor}=\frac{Z_1}{Z_\vartheta}.
$$
Here is the plan. A second, simpler lift turns special values of an L-function into squared lengths. Chapters 57–59 estimate one ordinary length. Chapters 60–61 find tests that detect the twisted vector even when divisibility makes it hard to see. Chapter 62 combines the estimates. Chapter 63 explains why the resulting inverse ratio is exactly the one the volume calculation needs.

What counts as small? For each prime ℓ and each way ι of reading complex numbers in the algebraic closure of the ℓ-adic numbers, we can have a different number yᵢ. Think of a rational denominator divisible by ℓ as expensive at ℓ. HeightLe asks for one nonzero multiplier H. At ordinary places we measure H alone, under every field automorphism σ. At finite places we measure H times the local number.
$$
|\sigma H|\le e^\alpha,\qquad |\iota(Hy_\iota)|_\ell\le\ell^{h_\ell},\qquad h_\ell\ge0.
$$
The price must fit for every finite set T of primes. There is no rule that α be positive.
$$
\alpha+\sum_{\ell\in T}h_\ell\log\ell\le c.
$$
Take H = 1/2. For the constant family 1 the saving of log 2 at infinity costs log 2 at the prime 2. Change just the value at 2 to 2 and the local product becomes 1. The same H now certifies a negative price. This is how a bound with a minus sign can make sense. No single nonzero rational number is being assigned a negative ordinary logarithmic height.

Our family uses ϑ = θᵢ raised to the j-th power. Regularity asks that the prime ℓ avoid the twist modulus, that for every j, every ramified critical pair and both signs of the twist the inverse ratio already have height at most x₁, and that projections have controlled denominators. Each j gets a function γ of the prime alone, uniform over its embeddings. Its total allowance is B, with the notation of chapter 47.
$$
B=\frac{fa\log^3 b}{mk}.
$$
Still assumed is a family satisfying all three requirements together. The linked definition in FitTwists states the requirements. Its construction lies outside this reading.

## 57 · How an L-value becomes a length

Imagine adding a list of arrows. A character changes the phase of contributions, so the length of the sum can change. The arrows here are functions. The construction starts with the constant function 1 on the rank-one unitary group U(1). That explains the name trivialLift. The character is in the kernel used to build the arrows. The output still remembers the twist.

A critical pair consists of a character ν of weight −c at each infinite place τ and an evaluation point z. The twist has weight zero. For the length formula we need z at least two, rank 2z and row lengths lτ = cτ − z. The raw lift sums kernel forms over classes g, with weights from their stabilizers. Pairing it with a form y reads the descent of y back on the smaller group.
$$
F_\vartheta=\sum_{[g]}\frac{K_\vartheta(g)}{|\mathrm{Stab}(g)|},\quad \langle F_\vartheta,y\rangle=\sum_{[g]}\frac{\mathrm{descent}(y)(1,g)}{|\mathrm{Stab}(g)|}.
$$
The inner product formula for the theta lift of 1 gives a sum of vacuum coefficients. Factoring the sum place by place gives the L-value divided by an Euler product with signs, with special places removed. The level index and the local mean squares contribute explicit factors. What stays fixed includes volumes, the sign product, a product of q−1 at the chosen places, a hook number and a representation dimension.

The sign product agrees with the zeta function of the real subfield at 2z under an extra condition of no ramification at finite places. Here we only need nonvanishing. Look at one twist place of size q in rank n = 2z. Its mean square, the index counting hyperplanes, and the omitted Euler factor multiply as follows.
$$
\frac{q-1}{q}\left(1+q+\cdots+q^{n-1}\right)\frac{1}{1-q^{-n}}=q^{n-1}.
$$
Counting nonzero vectors instead would introduce an extra q−1. This is why the type of object counted at the level matters.

Now rescale F by the vacuum scale to the power 2z and the adjusted jet scale to the sum of the row lengths. Call the result φ. Write Q for the set of twist places and N(Q) for the product of their residue field sizes. The remaining change of level is explicit. Removing it gives the algebraic part A.
$$
A_\vartheta=\frac{\|\phi_\vartheta\|^2}{N(Q)^{2z-1}}=C\,L^{S_\vartheta}(z,\nu\vartheta),\qquad C\ne0.
$$
The superscript means Euler factors at the chosen and twist places and their conjugates are omitted. The norm formula initially uses the inverse character. The source applies L_inv to the partial product, checking trivial tame parts away from those places. This step uses a character identity. Taking absolute values alone would not justify exchanging a character and its inverse.

At the trivial twist N(Q) = 1. Nonzero weight and z ≥ 1 supply nonvanishing for the ratios. Each algebraic part in the length formula is then positive. Divide first to cancel C and take absolute values to get the exact ratio used in the source.
$$
R_\vartheta=\frac{|L^{S_\vartheta}(z,\nu\vartheta)|}{|L^{S_1}(z,\nu)|}=\frac{A_\vartheta}{A_1}.
$$
Still assumed are the underlying theta inner product formula, vacuum sums, local identities and L-function theorems. This rank-one construction serves a different purpose from the good lift Θ of chapter 56.

## 58 · One formula for all the twists

Knowing the value at every character is integral can miss a relation between the values. Try a group with two elements. A list of two integer coefficients a and b gives values u and v at the two characters. Inverting the equations exposes a parity condition.
$$
u=a+b,\quad v=a-b,\qquad a=\frac{u+v}{2},\quad b=\frac{u-v}{2}.
$$
For u = 1 and v = 0 each value is an integer, yet both coefficients are halves. This matters at 2 whenever 2 does not divide N(Q). It illustrates the difference between separate integrality and the stronger shared formula in IsIntegralMeasure.

Fix the actual set Q. The proof clears denominators of a point kernel using the gauge estimate in chapter 53. It then pairs two kernels, so the clearing factor nν occurs twice. The chosen group order g handles the class pairing. Division by a power of N(Q) is harmless at primes away from it.
$$
n_\nu=M^{4fz}(Md)^{\sum_\tau l_\tau},\qquad I_\vartheta=g\,n_\nu^2 A_\vartheta=\sum_a b_a\vartheta(u_a).
$$
Here d is the prime defining the field ℚ(√−d). The same finite list of points and coefficients works for every tame character with this Q. Every coefficient is integral at every allowed embedding. To see where the list comes from, expand a squared norm as a double sum. Conjugating a character value inverts its argument. The two arguments become a quotient, and the coefficient is a scaled kernel pairing. For conjugated coefficients we can test the original coefficient at the embedding composed with conjugation.

There is a separate calculation at the edge of the range. PeriodAtOne studies a determinant kernel period. Keep the character fixed, of weight −c and with tame part trivial outside the old modulus. Inserting a new place v in the modulus forces v to split by disjointness from its conjugate. The new kernel is a weighted sum of translates of the old one. Translating does not change the period, so only the sum of the weights remains. With q the residue field size, n the rank and X the inverse Frobenius value, the multiplier is
$$
\prod_{i=0}^{n-1}(1-q^iX).
$$
In rank two the zero space, q+1 lines and the whole plane contribute 1, −(q+1)X and qX². This explains the product without any infinite series. The separate period identity appears in ClassSums. It does not extend the hypothesis z ≥ 2 in chapter 57 to z = 1.

Still assumed are the kernel pairing bounds from the surrounding theory, the finite Hecke identity and the translation law for class integrals. Only the linked uses in ClassSums have been inspected here.

## 59 · Divide by a reference of the same rank

Suppose two photographs use the same unknown exposure. Relative brightness is available even if absolute brightness is lost. The proof compares the untwisted lift of a main pair p with a flat pair q of exactly the same rank. Flat means every row length is zero. It removes the derivative contribution while keeping the unknown normalization.

First check which weights qualify. A main pair has m < z ≤ r, a prescribed tame part and a narrow interval for the negative of the weight. Lean writes the lower endpoint by adding t on the other side.
$$
w_j+r-t\le c_\tau\le w_j\quad\Longleftrightarrow\quad w_j+r\le c_\tau+t,\quad c_\tau\le w_j.
$$
Over integers this is addition on both sides. With natural numbers 3 − 5 evaluates to 0. That still gives the same lower-bound test against any natural c, since both tests always pass in that case. The danger comes if we later treat the truncated difference as reversible. Adding 5 back gives 5. The additive form keeps all the information. The main-pair bounds put each row in the interval from κτ to κτ + x⁴² used for the derivative witness.

For a fixed rank and a fixed automorphism σ over the base field, the log squared length has a shared term Cσ. The proof tracks conjugates of the untwisted lift, including its scale and the permutation of places. Write J for jetSize from chapter 47.
$$
\log|\sigma(\|\phi_{p,1}\|^2)|=C_\sigma+e_{p,\sigma}+\sum_\tau J(l_\tau),\qquad J(i)=\log(i!)+i\log(M/\Omega).
$$
For this σ the error satisfies eₚ ≥ −4f. The upper estimate e ≤ 4f is supplied for the flat pair. That asymmetry is enough. Subtract the main log from the flat log. The unknown term disappears and the error in that direction is at most 8f. Reversing the quotient would need different bounds.

The source constructs q by removing the weight shift from a weight-zero character, using the inverse z-th power of υ. Rank 2z lies between 4 and t. Use the integral value from chapter 58 in the numerator. The untwisted modulus is empty, so multiplying the main squared length by H produces a number integral at every prime.
$$
H=\frac{I_{q,1}}{\|\phi_{p,1}\|^2},\qquad \log|\sigma H|\le B-\sum_\tau J(\kappa_\tau).
$$
The comparison of jet sizes with zero extra shift gives J(lτ) ≥ J(κτ). The log of the flat clearing factor is at most x³³, and x³³ + 8f ≤ B. If an automorphism acts nontrivially on the quadratic field, composing with complex conjugation makes it fix that field and preserves the absolute value. Thus the constant family of untwisted squared lengths has a height certificate with exactly the saving needed in chapter 62.

Still assumed are the conjugation and analytic estimates behind the shared term, the character data used to build the flat pair and the parameter inequalities. The comparison provides a bound in one direction.

## 60 · A local test with a global guarantee

A large coefficient in chapter 52 belongs to a polynomial. We need a large pairing with the actual lift. Summing the same coefficient over classes could wipe it out. The proof gets to choose a character to weight the sum. On two classes the ordinary mean and the signed mean add back to the first entry.
$$
s(1)=\frac{s(1)+s(g)}2+\frac{s(1)-s(g)}2.
$$
At a finite prime a sum has size at most the largest term. So one of these means must have size at least that of s(1). In general Fourier inversion is the corresponding identity over the class group. The source permits a translation as well as a character ψ. Division by the class count is part of the mean.

The construction divides the 2z coordinates into four blocks. Twelve carry the derivative with the indicator and exponent chosen at this prime. Four carry the twist through a flat pair q₂. The remaining four and 2z − 20 carry auxiliary flat pairs. Their characters must multiply to ψ so the pieces combine to give the required character.
$$
2z=12+4+4+(2z-20),\qquad \psi=\psi_3\psi_1.
$$
How can the product of the two auxiliary sizes be made large at the same time as the mean? Fix ψ. Run over all choices of ψ₁. Then ψ₃ = ψ/ψ₁ runs over the same group once. The product of all the paired values is independent of ψ. Choose a root L of this fixed product with degree the size of the group. At the current embedding, at least one pair has product of sizes at least the size of L. Otherwise multiplying the strict inequalities gives a contradiction.

Let t be the shared nonzero factor from chapter 52. Before choosing any prime, embedding or twist, form a single constant. The flat estimate from AlgebraicPartSize bounds each contributing flat value at every ordinary conjugate.
$$
c_0=t\,I_{q_2,1} L\ne0,\qquad |\sigma c_0|\le \exp(fmb/k+3x^{34})\le e^B.
$$
Only now choose the local data. Combining the block pairings with the class mean restores the scales of φ. Write ρ for the flat ratio of q₂ and Sℓ for localPrimeSumTotal. At every allowed embedding there is an admissible test Ξ with
$$
|\langle\Xi,\phi_\vartheta\rangle|_\iota\ge |c_0\rho|_\iota\,\ell^{-S_\ell}.
$$
The order is crucial. A different c₀ at every prime would give us no common multiplier for chapter 56. A different test at each prime is allowed. That is why the proof goes through the product and its root instead of keeping whichever auxiliary pair won first.

Still assumed are the realization of the four blocks, the theta identities and the auxiliary character constructions. The pairing inequality needs the main-pair conditions and coprimality with N(Q).

## 61 · Why the proof asks for two tests

A test form has two jobs. It must be integral above ℓ, and it must be orthogonal to the unwanted forms singled out by the projector, Hecke and descent conditions. Projection onto the line of φ gives an exact formula. For two tests write P for the product of their measurements and G for the inner product of their projections.
$$
P=\langle\Xi,\phi\rangle\langle\phi,\Xi'\rangle,\qquad G=\langle\operatorname{pr}\Xi,\operatorname{pr}\Xi'\rangle=\frac{P}{\|\phi\|^2}.
$$
Why is the projected pairing controllable? CentralAction shows one mechanism. The normalized scalar translations fix the lift and commute with the relevant Hecke operators. With trivial source stabilizers their class sum sends a vector perpendicular to the lift into the descent kernel. On the test side sum the inverse translates. Each has the same projection onto the line. For h classes the sum multiplies the measured pairing by h.
$$
|hG|_\iota\le e^\beta\quad\Longrightarrow\quad |G|_\iota\le \exp\!\big(\beta+v_\ell(h)\log\ell\big).
$$
Even when the ordinary average looks harmless, dividing by a class count divisible by ℓ costs something. This argument starts with a denominator estimate. The application in TwistedValueHeights uses the projection bound packaged in regularity. Charging the class cost again there would double count it.

The inner product reverses conjugation when we exchange its arguments. A finite-place measurement need not give a complex number and its conjugate the same size. Apply chapter 60 twice, once at ι and once at ι composed with complex conjugation. Keep the very same twist for both calls. The tests may differ. The auxiliary ratio ρ is real because it was defined using absolute values.
$$
|P|_\iota\ge |c_0\overline{c_0}\rho^2|_\iota\,\ell^{-2S_\ell}>0.
$$
This strict inequality licenses division by P. Substitute the projection identity into the inverse length ratio from chapter 57. Insert two compensating powers of ρ so each piece can use its own estimate.
$$
R_\vartheta^{-1}=N(Q)^{2z-1}\,\|\phi_1\|^2\,G\,\rho^{-2}\,\frac{\rho^2}{P}.
$$
The powers of ρ cancel. Then G divided by P is precisely the reciprocal squared length of the twisted lift. The apparently unnecessary factors put the lower bound for P in exactly the form needed to control its reciprocal.

Still assumed is the projection allowance of the regular family. The class argument explains the effect of one symmetry given a denominator bound. Securing that bound for the family remains a separate problem.

## 62 · Four prices, one saving

Read the last formula one factor at a time. Multiplying height certificates multiplies the common multipliers and adds their logarithmic allowances. The power of N(Q) costs zero since it is a unit at the current prime. Write JΣ for the sum of jetSize over the target weights and PΣ for the corresponding sum of primeSum. Their difference D is directionAmount.
$$
D=J_\Sigma-P_\Sigma=\sum_\tau\big(J(\kappa_\tau)-\operatorname{primeSum}(\kappa_\tau,\tau)\big).
$$
The untwisted squared length costs B − JΣ by chapter 59. Projection costs B by the regularity hypothesis. Choose the flat pair q₂ over the character chiM. It is ramified exactly at the chosen places, so the inverse square of its ratio costs 2x₁ by regularity. For the last factor use H = c₀ times its conjugate. Chapter 61 gives the local bound after multiplication by H.
$$
\left|H\,\frac{\rho^2}{P}\right|_\iota\le\ell^{2S_\ell},\qquad 2\sum_{\ell\in T}S_\ell\log\ell\le P_\Sigma.
$$
The two ordinary conjugate factors cost at most 2B together. Add the four prices and use x₁ ≤ B. The minus sign on the jet contribution survives.
$$
(B-J_\Sigma)+B+2x_1+(2B+P_\Sigma)=4B+2x_1-D\le6B-D.
$$
Now put back the other evaluation points. The product for lift j uses three character pairs. Expanding the lower points and regrouping gives a square of ratios, up to an integer power of N(Q). There are k/2 main terms and 5m remaining terms treated as ramified, with the indicated twist or its inverse. The latter count is 7m/2 + m + m/2. Each of those costs x₁.

Call the twisted Hecke product divided by the untwisted product ℛ. Squaring doubles both contributions. This is the estimate for the inverse of the entire product that chapter 63 will raise to a dimension.
$$
\operatorname{HeightLe}\!\left(10mx_1+k(6B-D),\,\mathcal R^{-1}\right).
$$
Still assumed are the finite prime-sum comparison and the regular-family bounds. The calculation supplies an upper bound. The size and sign needed for a contradiction depend on the later parameter comparisons.

## 63 · The determinant puts the ratio in the right direction

Return to the lift Θ in chapter 56. Its image can occupy only part of a much larger space. Acting by an operator U can move a lifted vector out of that image. Project back before taking the determinant. Call this determinant Δ. From here on d is the dimension of the good forms on the source of Θ.
$$
\Delta_\vartheta=\det\!\left(\operatorname{pr}_{\mathrm{im}\Theta_\vartheta}U_\vartheta\big|_{\mathrm{im}\Theta_\vartheta}\right).
$$
Where does U come from? The construction takes the map called glue times its adjoint and scales by the chosen group order and a squared hook factor. A tight frame is a list of vectors whose weighted projections reconstruct a vector up to a known scalar. Expanding with that frame writes U as a sum of rank-one maps. The frame expansion proves integrality term by term. For orthogonality, take a lifted vector. Its entire output is a scalar multiple of glue applied to its period lift. The vanishing of the relevant periods gives orthogonality to false lifts.

Pair lifted vectors through U. The comparison identity gives a single positive definite operator U₀ on the original space, independent of the twist, multiplied by the Hecke ratio ℛ. Positivity makes its determinant C nonzero. The adjoint ignores components perpendicular to the image. In an orthonormal basis of that image the two outer maps contribute precisely the squared volume Z.
$$
\Theta_\vartheta^*U_\vartheta\Theta_\vartheta=\mathcal R\, U_0,\qquad Z_\vartheta\Delta_\vartheta=C\,\mathcal R^d.
$$
A scalar multiplies every column of a d by d matrix. This explains the exponent d. At twist 1 the right side is just C. Divide the two identities using nonvanishing of the Hecke ratio and of both determinants. The compression and the Hecke ratio face opposite ways.
$$
\frac{Z_1}{Z_\vartheta}=\frac{\Delta_\vartheta}{\Delta_1}\,\mathcal R^{-d}.
$$
For the compression quotient take H = Δ₁. At each σ the norm bound for U₁ combines with contraction of the projection on inputs orthogonal to false lifts. Together these bound the eigenvalues of the compression and hence the size of each conjugate of Δ₁. At a finite prime a map Λ clears the denominators of the projected output on eligible inputs. Apply it after compression. Divide each eigenvector by a complex coordinate of largest local size. The new largest local size is one. Preservation of integrality then bounds eigenvalue sizes by one for the cleared operator. Divide its determinant by det Λ, using the lower bound on that determinant.
$$
|\sigma\Delta_1|\le e^{3dfmb\log^2 b},\qquad |\Delta_\vartheta|_\iota\le e^{dr\beta_\ell}.
$$
Summing the projection allowances gives at most drB. Add d copies of the estimate in chapter 62 and use the parameter inequality in LiftVolumeHeight. This is the exact height bound called by LongForms at line 151.
$$
\operatorname{HeightLe}\!\left(dk\big((\log b)B-D\big),\,\frac{Z_1}{Z_\vartheta}\right).
$$
Chapter 7 can now use this bound for one lift. Combining several lifts requires the chain determinant and the extra comparison factors. A bound on a single conversion factor alone says nothing decisive about zeros.

Still assumed are the construction of a regular family, the glue identities and estimates used to build the comparison operator, injectivity, and the remaining chain and parameter arguments.
