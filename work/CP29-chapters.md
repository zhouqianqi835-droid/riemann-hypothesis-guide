## 257 · Who has to agree on a twist?

Chapter 256 put a representation beside each lift index j and each system of readings p that occurs on the good part of Wₘ. A twist multiplies the action by a scalar character. The jth lift uses its jth power. Choosing a new character whenever p changes would leave us with different lifts when we needed a single projection on the whole space.

Fix a prime ℓ and a way ι to read complex numbers in the algebraic closure of the ℓ-adic field. Put those representations in list A. List B holds the representations for the main pairs, built from the trivial representation of rank one with the required normalization. Keep a tag on each entry so it remembers its list and its own dimension. Lean writes this combined index type as A ⊕ B.

$$
\exists\tau\ \forall j\le m,\ j\ge1\Rightarrow\ \forall i\in A\sqcup B,\ P(i,\tau^j)
$$

Here P requires a small group of possible errors for the twisted representation. There are also tests on special values of L-functions. All tests use the same twist. Even for entry (k,p) in A, the theorem checks every power j. At the end the proof takes k = j. It can afford to prove more than the projection needs.

Chapters 258–261 explain what the error tests measure. Chapters 262–264 explain how special values enter the same choice. Chapter 265 identifies exactly where the common witness comes from, and chapter 266 returns to the volume argument.

Still assumed are occurrence, the attached representations, and the arithmetic estimates to be fed into the twist theorem. The prime and ι stay fixed until chapter 266.

## 258 · How much can a projection cost?

One route from a representation back to the forms needs an integral comparison. At a chosen place the proof singles out a type, meaning a prescribed part of the local group action. The projector onto it has an average over a finite group in its formula. Even the average of two integer coordinates can introduce a half.

For the chosen types, multiplying by the size H of the relevant finite group clears the averaging denominator. The character values contribute algebraic integers. Projectors at different places commute, so the tuple of choices can be imposed together. The image is fixed by the projector, and operators commuting with it preserve that condition.

$$
e^2=e,\qquad eL\subseteq H^{-1}L
$$

Here L denotes integral forms in the averaging picture. The file constructs a base level, a space of forms on which the level subgroup acts through the prescribed character and the tuple projector acts as identity. This makes it possible to control representations from the ambient space too. At a twist place outside the old bad set, an inertia matrix M for a normalized representation satisfies a two-factor constraint with local scalar ψ(g).

$$
(M-\psi(g)I)(M-I)=0
$$

This polynomial condition alone is weaker than specifying two different eigenvalues. If ψ(g) = 1, a nonzero shear N with N² = 0 still allows M = I + N. Retaining the polynomial condition avoids an unwarranted diagonalization. This chapter feeds the later denominator estimate. It does not select the common character.

Still assumed are the local descriptions of the representations. The denominator theorem that uses this information remains a separate input.

## 259 · When do two errors count as one?

Think of adding a translation z(g) to a linear action ρ(g) on a lattice of rank d. Applying h and then g must agree with applying gh. This forces the cocycle rule. Moving the origin by b adds a special cocycle called a coboundary.

$$
\begin{gathered}z(gh)=z(g)+\rho(g)z(h)\\ \delta b(g)=(\rho(g)-I)b\end{gathered}
$$

A Selmer group counts classes of cocycles subject to local conditions. At places over ℓ a specified module of allowed local maps contains the coboundaries. Here the crystalline condition on the representation supplies the relevant local maps. At finite precision we have to account for relations among those maps as well.

Lean can work with actual cocycles when a special element γ acts by ζI and ζ² − 1 is a unit. Each factor of a unit in this ring is a unit. To get a representative vanishing at γ, subtract the coboundary of the following b.

$$
b=(\zeta-1)^{-1}z(\gamma)
$$

This is unique because multiplication by ζ − 1 is invertible. For this representative the cocycle rule gives z(gγg⁻¹γ⁻¹) = (1 − ζ)z(g). A commutator can therefore recover the value at g. The proof needs the stronger unit condition elsewhere even though this one calculation needs only ζ − 1.

Still assumed are the scalar element, the local modules and compatibility with the quotient being used. The scalar element γ and the chosen tame generator g₀ in the next chapter have different jobs.

## 260 · What does a short Selmer group buy?

For a finite ℓ-group, order ℓⁿ means n factors of size ℓ. Module length plays that role for the coefficient ring O. Normalizing the length keeps a change of coefficient field from changing the cost. The argument bounds how many errors could survive the local tests, even if the answer is positive.

The global cost uses an element g acting by a scalar α with cyclotomic reading a power of a prime. Comparing two scalar actions gives a nonzero difference Δ. Here Δ kills equivariant maps to a conjugate dual. This bounds the length of that space of maps. Using the normalizing γ of chapter 259 here would be a mistake. Its cyclotomic reading is one and the difference would vanish.

The local cost counts restrictions of global errors. It can be bounded by allowing all appropriate local errors. At ℓ the count of negative jumps in chapter 253 controls the ranks. Away from ℓ the argument charges at most 4f copies of the basic cost, where f is the number of infinite places. Two determinant estimates at the chosen g₀ add two more. With one global copy the common ceiling for ranks d ≤ r becomes

$$
c=(4f+3)r\,v_\ell(H).
$$

Here H is the chosen group order, a common multiple of the projector group sizes. Each datum has its own raw allowance β. Its normalized value is at most c. The proof chooses one large coefficient ring for the finite list and leaves extra precision beyond c so a bound at finite level can later control a divisible group.

Still assumed are the local length and determinant estimates, the scalar actions, and the comparison between finite and divisible groups. This is a bound on the allowed cost before a successful twist is found.

## 261 · Can one new prime control two readings?

At a split auxiliary prime v we can look at inertia, which acts trivially on the residue field, and at a lift of Frobenius, which acts by raising residue elements to a power. A Frobenius lift can be multiplied by inertia without changing that residue action.

Read a prime character λᵥ additively modulo ℓᴺ. The chosen tame generator reads 1. Let a be the reading on the initial Frobenius lift. Adjust the Frobenius lift by a power of that generator to make its reading zero. In Lean the target sometimes uses multiplicative notation, so the group identity written 1 then corresponds to additive zero.

$$
\lambda_v(\phi_v\gamma_v^{-a})=a-a=0
$$

The proof chooses primes away from forbidden places and their conjugates. It can ask Frobenius to satisfy specific tests in a permitted neighbourhood using a density theorem. It cannot prescribe an arbitrary element without checking the required subgroup and compatibility conditions.

In the tied construction the first prime is special. A later Frobenius reads 1 in the first character and zero in the other prescribed coordinates. A tied cocycle has to obey a relation between inertia and Frobenius, with the actual slope depending on the system and the prime. Both conjugate places matter.

$$
z(\gamma_v)=s_{v,i}\,z(\phi_v)
$$

At the first prime the slope is zero. This forces the inertia value to vanish and leaves the Frobenius value free in this equation. Later the proof must count the solutions that survive all such ties.

Still assumed are the class field and prime existence results and the subsequent counting argument. The simple change of lift illustrates the normalization alone.

## 262 · Why replace an L-value by a finite sum?

For each ramified critical pair and sign we need the inverse of an L-value ratio to have controlled size. A large positive valuation means a very small number in the ℓ-adic metric, hence an expensive inverse. We want to keep the valuation of the ratio R from getting too large.

A class sum F is a finite weighted sum of character values. Its coefficients are integral away from NQ after a fixed clearing step. At genuine twists the formula has the following shape, with NQ the size of the auxiliary modulus and F₀ the nonzero starting value at empty modulus.

$$
F(\xi)=F_0\,(NQ)^a\,R^{a+1}
$$

For critical parameter z above one the construction uses the single index z and a = 0. At z = 1 a rank-two period and its squared norm supply a different formula. The indices are 0 and 1 and a = 1. Treating this case as a single unsquared ratio would lose both the power and the extra modulus factor.

Since ℓ does not divide NQ, that factor contributes zero valuation. For nonzero values we can subtract the starting valuation. The bounded evaluation in chapter 263 also excludes zero. An allowed excess b gives

$$
(a+1)v_\ell(R)\le b.
$$

If the ratio has negative valuation, it already meets a nonnegative upper bound. The Lean check below isolates what happens when a valuation is clipped at zero. A negative starting valuation could hide a positive cost, which is why the integrality input matters.

Still assumed are the period formulas, nonvanishing at the starting point, and the construction of a twist with the required bounded evaluation.

## 263 · How does the same character test a second condition?

Store the coefficients from chapter 262 in a group ring. The symbol [g] keeps track of a norm-one idele class. Write ψ(g) for the reading on its Galois lift. Evaluating at a character replaces each [g] by ψ(g). This turns a single stored sum into a function of the character.

$$
\Theta_Q=\sum_g c_g[g],\qquad \Theta_Q(\psi)=\sum_g c_g\psi(g)
$$

As the modulus grows the sums must fit together. Enlarge the auxiliary modulus by a permitted prime at which the old character is unramified and keep that character. The value changes by Euler factors, one pair for each index e. For a Frobenius reading u including the fixed character contribution, the pair looks like

$$
(1-u q^{-e})(1-u^{-1}q^{-e}).
$$

Reversing the Frobenius convention exchanges the two factors. Keeping just one would make this convention matter. The compatible collection of group ring elements is called a Stickelberger system here.

Each system Y receives an allowance. Besides the starting valuation it includes twice the number of indices times the valuation of the fixed character’s deviation from one at g₀. There are at most two indices for the systems built here. The excess over the starting cost is bounded by 4vℓ(q₀ − 1), with q₀ the chosen residue size. An additional loss b thus gives

$$
v_\ell(R)\le 4v_\ell(q_0-1)+b.
$$

A zero evaluation has infinite valuation and fails any finite ceiling. We now have two lists of tests on one character, the lengths for T and evaluations for Y. The next problem is how to satisfy them together.

Still assumed are the class sum identities, control of the chosen generator, and the theorem constructing small evaluations simultaneously with the Selmer bounds.

## 264 · How can different witnesses become one point?

For arbitrary functions, a good point for each function gives no common point. Here we have integral polynomials Pᵢ, points xᵢ whose coordinates have valuation at least ρ > 0, and a finite upper bound β on the sum of the witness valuations. The goal is one tuple of roots of unity ζ for which every test suffers only a small loss.

$$
v(P_i(\zeta-1))\le v(P_i(x_i))+\varepsilon
$$

First move one coordinate. A polynomial factors over the algebraic closure. Its value can get much smaller if the new point lands unusually close to one of its roots. Valuations measure closeness, so the dangerous case is a large valuation of the difference. A primitive root of unity of order ℓʰ with h ≥ 1 gives a known radius.

$$
v_\ell(\zeta-1)=1/\varphi(\ell^h)
$$

At unequal radii the valuation of a difference is the lesser one. Only equal radii require a closer look. A counting argument across many possible orders, using the harmonic sum, finds a level where those coincidences are affordable. Averaging over primitive roots at that level controls the sum of distances measured by valuations clipped at one.

Why clip? A single exact hit would give infinity. Once the selected sum is strictly below one, even one clipped term equal to one is impossible. Every term is then its true value. A small total alone could hide a change from (0,2) to (2,0). The proof uses the smallest coefficient valuation of each one-variable polynomial as a lower bound at both old and new inputs. For the product it bounds the sum of the new excesses above those individual lower bounds. Each excess is nonnegative, so each one fits within the allowance. Move through the coordinates, spending only a fraction of ε at each step.

The uniformity is essential. A maximum number of variables and the budgets determine a level h₀ before the individual polynomials are supplied. This lets the proof ask for enough precision when constructing the polynomials themselves.

Still assumed are the witness bound and the construction of the polynomials encoding our two lists. The root choice alone gives no arithmetic interpretation of their evaluations.

## 265 · Why do all the powers still work?

The twisting theorem invokes a general result whose input consists of the T and Y families, a common bad set and g₀. It asks for a single character ψ and tests all powers from one through m. An anticyclotomic character changes to its inverse under conjugation. Its realization through the norm-one group lets the proof convert it to the inverse Galois character of a tame twist τ.

$$
\psi^j=(\tau^j)_{\rm inv},\qquad 1\le j\le m
$$

There is a trap. A character of order three can ramify at a prime and yet its cube is trivial there. The general theorem supplies ramification for each required power. Getting the first power right would leave the rest of the argument exposed.

The same result bounds the normalized length for each datum by its normalized β plus ε. Here ε is the reciprocal of two to the power ℓ. Chapter 260 bounds the first term by c. For Y the argument in chapter 263 subtracts the starting valuation. The length, the ratio valuation and the auxiliary inertia cost each fit separately within the prescribed twist error.

$$
\operatorname{length}_{\rm norm}\le c+2^{-\ell}
$$

The source link to the general theorem marks the unresolved step in this reading. Chapter 264 makes the simultaneous choice plausible once the right polynomials exist. The substitution X ↦ (1 + X)ʲ − 1 lets the test list include all powers. Constructing the polynomials and connecting small valuations to short groups is a substantial additional argument.

Still assumed are the general twisting theorem, its counting and polynomial inputs, and the comparison with divisible Selmer groups. The next chapter uses its conclusion.

## 266 · Where does the twist enter the volume bound?

For the fixed prime and identification, take the one twist from chapter 265. In list A keep the entry (j,p) at power j. The denominator estimate then applies to every good reading p needed at once. It controls the projection onto the range of the good lift. In list B use the main pair at j to control the line of the trivial lift and hence an inner product.

The second route needs an extra class count. Write C for the number of classes at the chosen level in rank one. Both routes fit under the same local cost, with Bℓ denoting the clearing allowance.

$$
(B_\ell+v_\ell(C))\log\ell
$$

Now vary κ = (ℓ,ι). Choosing one witness for each κ gives the family θ used in the long forms argument. It may change with κ. The allowance at a prime works for every ι there, so the height calculation can sum over distinct primes.

$$
\sum_{\ell\in S}v_\ell(C)\log\ell\le\log C
$$

This inequality just says the selected prime powers multiply to a divisor of C. The proof also sums the clearing and twist errors. It gets the denominator bounds and the height bound on inverse ratios required for a regular family. Chapters 63–64 explain why paying for denominators is part of estimating volume.

We have followed the use of a common choice back to its precise existence claim. The next reading opens that claim by counting which errors a new prime can remove.

Still assumed are the imported denominator theorem and the general twist construction. The regular family supplies one input to the long forms estimate.
