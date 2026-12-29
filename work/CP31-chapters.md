## 277 · Can one polynomial measure all the errors?

Chapter 276 bounded a group with artificial ties at selected primes. The twist we actually need imposes no such ties. Here is the route between them. First turn the equations for cocycles into a matrix whose entries vary with the twist. Then find one point where the group without ties is small. A determinant chosen there will give an upper bound at every other point.

Think of the unknowns as the values of z on group elements. Each cocycle equation relates three values. The local conditions are linear too. On an open subgroup the action is trivial at this precision, so each cocycle is additive there. Only finitely many maps to ℤ/ℓᴹ unramified outside S occur there. Those scalar tests separate values in any abelian group killed by ℓᴹ, so a single open normal subgroup works for every specialization. This gives a matrix with finitely many columns. The rows of equations can still form an infinite family.

$$
\operatorname{Sel}(x)\simeq\ker A(x)\pmod{\ell^M}
$$

For each auxiliary prime v a coordinate Xᵥ stands for the value of a root of unity minus one. Write aᵥ(g) for the chosen integer representative of the prime character’s exponent. The matrix uses the polynomial

$$
U_X(g)=\prod_v(1+X_v)^{a_v(g)}.
$$

For a general x this expression need not respect group multiplication. The powers wrap around modulo ℓᴺ in the exponents. At the final roots that ambiguity disappears. Intermediate points serve to estimate solutions of equations even before we have a genuine character.

Still assumed are local constancy at the chosen precision, a finite set of places and the arithmetic finiteness inputs. We work with actual cocycles satisfying the listed relations.

## 278 · Which determinant gives the right length?

For one equation 2ᵃu = 0 modulo 2ᵉ, there are exactly 2 to the power min(a,e) solutions. Increasing a beyond e makes no further difference. This explains why the matrix used to measure a kernel includes rows from the modulus times the identity.

For a diagonal matrix the two coordinates can make different choices. Take diag(2,8) modulo 4. The first coordinate has two possibilities and the second has four. The length is three. The determinant of the original matrix has valuation four. Using both modulus rows also gives four. Take the first original row and the second modulus row instead.

$$
v_2(2\cdot4)=3=\log_2(2\cdot4)
$$

For a general matrix the rows together with the modulus rows generate a lattice. Its quotient length equals the length of the kernel. The lattice has a finite basis even when the generating list is infinite. Its basis determinant measures that length, and expanding it in the generating rows shows that some maximal minor attains it. Every such minor gives an upper bound.

$$
L(x)=\min_D v(D(x))
$$

At x₀ choose a minor P attaining the minimum. At another point x the minimizing minor might change. We retain the inequality L(x) ≤ v(P(x)). This is exactly the direction needed to apply the simultaneous polynomial estimate of chapter 264.

Still assumed are the discrete valuation ring setting and the matrix representation. The Lean example checks why mixed rows can be essential.

## 279 · How far can finite precision see?

The final group uses coefficients in the fraction field modulo its integer ring O. For nonzero a and u in O, the class of u/a is killed by a. Changing u by a multiple of a leaves the class unchanged. This identifies O/a with precisely the part of the larger coefficient group killed by a.

The same identification works for the cocycles here. A coefficient injection reflects the equations, and a map taking values in its image can be pulled back. Write X for the group with the larger coefficients.

$$
\operatorname{Sel}(O/a)\simeq X[a]
$$

This gives a lower bound for the size of X. To use it as an upper bound we need a strict inequality. If some element survived multiplication by a, it would generate a chain whose part killed by a already has length at least v(a). Each cocycle has bounded torsion because its locally constant image on the compact group is finite.

$$
\operatorname{len}X[a]<v(a)\ \Longrightarrow\ X=X[a]
$$

For example, the group of residues modulo eight has four elements killed by four. That part has length two, exactly the valuation of four. The full group has length three. Equality at the threshold would leave room for hidden growth.

Still assumed are the torsion and local conditions used in this comparison. The final argument reserves precision beyond the polynomial bounds to ensure strictness.

## 280 · How much does dropping an equation cost?

The ties make the solution group smaller. If W is the group satisfying an extra equation inside V, the price of forgetting it is the length of V/W. More generally the code measures the image of V modulo W, so the definition makes sense without first proving containment.

$$
\operatorname{relLen}(V,W)=\operatorname{len}(V/(V\cap W))
$$

For several equations the combined price is at most the sum of the individual prices. Map an error to its list of failures. Two errors with identical failures differ by a solution of all the equations. Overlapping constraints can make this upper bound loose.

A related determinant tool appears in the same source. The Fitting ideal records maximal determinants of relations presenting a quotient. Adding a row x whose multiple by a uniformizer π was already available can enlarge this ideal. Multiplying the new determinants by π puts them back in the old ideal. The induction charges such additions to decreases in the length of a space of tests.

For matrices of blocks the proof uses surjectivity onto the matrix algebra to assemble rows. It compares determinants modulo a. If the valuation of the comparison determinant is strictly below v(a), the difference cannot change that valuation. At equality even zero is possible. This tool will also matter for the denominator estimates.

Still assumed are the finiteness and ring hypotheses for each determinant statement. The immediate use for twisting is the relative length of a group with respect to its tied part.

## 281 · How do we find the unit needed by the mirror?

Chapter 276 required a cocycle with a unit coordinate. At high precision all the errors might have been multiplied by the uniformizer π. The proof therefore keeps track of every precision from one through e, where ℓᴹ generates the same ideal as πᵉ.

At level k choose the smallest i such that πⁱ kills the entire solution group. For i = 0 the group is zero. Otherwise identify coefficients modulo πⁱ with the part killed by πⁱ at level k by multiplying by π to the power k − i.

$$
u\bmod\pi^i\longmapsto \pi^{k-i}u\bmod\pi^k
$$

The group at level i is large enough to account for the old group. By minimality some solution there survives multiplication by π to the power i − 1. One coordinate of one of its values must be a unit. If they were all divisible by π that multiplication would kill it.

Now suppose paired copying succeeds for every new prime and every tied cocycle at every positive level through e. At the selected level i apply chapter 276. Its bound G + P passes back to level k. This explains why checking only the largest modulus would miss the key hypothesis.

Still assumed are the coefficient identification and the mirror estimate. The next chapter handles failure of copying.

## 282 · How can one new prime help every level?

Suppose copying fails at level k for datum i. At that prime allow ramification and compare two maps from the enlarged group, tame evaluation and Frobenius evaluation, each with both conjugate coordinates. We want a slope tying them together. The proof studies the kernel of u times the tame map minus the Frobenius map.

Lift the tame image of the sum of the candidate kernels to a free module. On this module a lifted Frobenius map U gives a test for u. Outside the roots of its residual characteristic polynomial, uI − U is invertible. The target has two copies of d coordinates, where d is the rank, so at most 2d residues are excluded per level. Away from these exceptions the new length is at most the length of the old subgroup that passes the copying test. At the failing level that subgroup is proper. Among e levels, avoid the union of the exceptions and also zero so u is invertible.

$$
|\mathbf k|>2de+1,\qquad s=u^{-1}
$$

Give every other datum slope zero at the new prime. Their inertia readings vanish, so their groups cannot grow. For the chosen datum no level grows and at least one shrinks. The sum of all lengths at all positive levels is a nonnegative integer.

$$
\mathcal L=\sum_i\sum_{k=1}^e L_{i,k}
$$

Each step decreases this sum. The first prime has zero slopes, so initial lengths can be bounded independently of the later character precision N. The argument obtains a bound on the number of primes before N is chosen. The particular primes can still depend on N.

Still assumed are the large residue field, the matrix estimate excluding bad residues and the auxiliary prime construction. We have reached short tied groups. It remains to remove the ties.

## 283 · Why move along a line?

For one datum take a line in the space of twists. Give the first prime the coordinate Y and every later prime the coordinate sᵥY using its selected slope. The other data may use different lines. These lines only have to produce individual good points.

$$
X_0=Y,\qquad X_v=s_vY
$$

At zero the first tie asks the tame reading to vanish on both sides. Dropping that pair costs at most the two determinant valuations at g₀ and its inverse conjugate. Together with G + P from chapter 281 this fits the datum’s allowance β. Choose a minor for the remaining tied problem that is sharp at zero and restrict it to the line. Call it P₀.

At a suitable y on the line and away from the first prime the tame relation gives ((1+y)ρ(φᵥ)−I)z(γᵥ) = sᵥyz(φᵥ) at our precision. If the slope is nonzero, the prime choice forces ρ(φᵥ) to act trivially modulo ℓᴹ. For slope zero the right side already vanishes. Thus the relation places the failure z(γᵥ) − sᵥz(φᵥ) in the kernel of twisted Frobenius minus identity. The determinant bounds that kernel. Taking a product over the remaining places and their conjugates gives a polynomial P₁ bounding the combined cost of removing the remaining ties.

Choose a sharp minor P for the unrestricted problem at this point. With x the point on the line, the divisibility goes in a useful direction.

$$
P(x)\mid P_0(y)P_1(y)
$$

Therefore v(P(x)) is at most the sum of the two costs. Chapter 278 gives the global upper bound for the unrestricted problem at every other point. The next question is how to choose y so the product stays affordable.

Still assumed are the prime conditions, the coefficient inclusion and the required precision relative to the line radius. Arbitrary points on the line need not be character values.

## 284 · Where is a good point on that line?

For a polynomial with integral coefficients aᵢ, evaluate at y with v(y) = r. The ith term has valuation v(aᵢ) + ir. Their minimum is the Gauss valuation at r.

$$
v_r(F)=\min_i\{v(a_i)+ir\}
$$

Cancellation may increase the valuation of the sum. Write y = πu with v(π) = r. For each nonzero polynomial F divide F(πX) by a coefficient of least valuation. Choose the residue of u away from the roots of all these reduced polynomials. The algebraic closure gives room for this choice. A finite collection of coefficients and the chosen point can then be accommodated in a sufficiently large coefficient ring.

The Gauss valuation is additive on products. Choose one y with v(y) ≥ r attaining both Gauss valuations, for P₀ and P₁. For P₀ the constant term already gives a ceiling of β after normalization. For P₁ the determinant factors have controlled degrees and a unit leading coefficient. Their cost is bounded by a multiple of r, counted using the ranks and the number of places.

$$
v(P(x))\le\beta+s_0r
$$

The integer s₀ will also cover the other list of tests. The point x can be different for every datum. We have turned a group length problem into precisely the kind of witness estimate needed in chapter 264.

Still assumed are the determinant estimates on the chosen line and the comparison of valuations under coefficient extension. The second family of polynomials comes from group ring evaluations.

## 285 · Which line tests the special values?

The group ring systems from chapter 263 have their own polynomial. Replace each character evaluation by the universal product from chapter 277. When the variables come from roots of unity this evaluates exactly to the desired group ring value. To obtain an initial witness we can use an easier line than the ones in chapter 283.

Let only the first prime vary. Its exponent character reads additive one on each later Frobenius, so the specialized value there is ζ. The other coordinates are zero. The norm relation that removes an unused prime therefore supplies explicit Euler factors in one variable. Let R₀ encode the first prime alone and R₁ the remaining factors.

$$
\begin{gathered}(1+X)^b P(X,0,\ldots,0)\equiv R_0 R_1\\ \pmod{(1+X)^{\ell^N}-1}\end{gathered}
$$

The power clears inverse factors. This is a congruence. A general point of the line need not kill the modulus. For v(X) ≥ r with 0 < r ≤ 1, the modulus has valuation at least Nr. The power in front has valuation zero. If the product on the right has valuation strictly below Nr, the correction cannot change its valuation.

The first Frobenius was chosen close enough to g₀ to control R₀ at zero. The remaining factors have bounded Gauss cost. By making N sufficiently large, the proof puts the product estimate strictly below Nr. A point attaining the Gauss valuation now gives the required witness for this system.

Still assumed are the group ring norm relation and the character readings at the selected primes. The next chapter distinguishes this input from a similarly named construction.

## 286 · What does the other Stickelberger file do?

The word Stickelberger occurs in two places that are easy to conflate. Chapter 285 starts with compatible elements indexed by auxiliary moduli. A separate cyclotomic file constructs algebraic numbers with prescribed orders using Gauss sums over a prime field. This second calculation is useful in the arithmetic behind later prime tests.

For an index t modulo p − 1, let S(t) be the order of its Gauss sum at the chosen place above p, taken modulo integers. For the character χ indexed by t, compare opposite indices. In multiplicative notation the pattern is

$$
j(t)=\frac{g(\chi)^c}{g(\chi^c)},\qquad J(S(t))=\frac{j(t)}{j(-t)}.
$$

At a chosen place over p the order of J(S(t)) is the difference of two floors, using fractional representatives in the interval from zero inclusive to one exclusive.

$$
\lfloor c\{S(t)\}\rfloor-\lfloor c\{-S(t)\}\rfloor
$$

The Galois action moves the index through the action on roots of unity. A distribution relation compares a product over shifted indices with the value at a multiplied index. Their quotient has finite order. Such a factor contributes zero valuation but can still change the algebraic number. The source writes products as sums in the additive copy of the units.

Still assumed are the prime, character and divisibility hypotheses of the Jacobi family construction. The polynomial selection below uses the compatible systems and their witnesses from chapter 285.

## 287 · How do we select all powers at once?

We now have one polynomial per datum and per system, each with its own good point xᵢ. Chapter 264 can choose one tuple of roots. The conclusion we need concerns all powers from one through m. Enlarge the test list before making that choice.

$$
P_{i,j}(X)=P_i((1+X)^j-1)
$$

Apply the substitution coordinate by coordinate. Each new test needs a point of its own. In the algebraic closure choose a preimage u with (1 + u)ʲ = 1 + xᵢ in each coordinate. The valuation lemma guarantees v(u) ≥ r/m. At this preimage the new test gives exactly the old value.

The enlarged list has a finite total witness bound because there are finitely many systems and powers. The root selection theorem now gives one tuple ζ. Every transformed test controls Pᵢ at ζʲ − 1. The selected roots also obey a separate distance condition.

$$
v(\zeta_v-1)\le r/m\ \Longrightarrow\ v(\zeta_v^j-1)\le r
$$

This last implication uses ℓ-power roots of unity, 1 ≤ j ≤ m and r < 1. If a power became one, the valuation of its difference from one would be infinite. The distance estimate thus protects ramification for all required powers.

Still assumed are the root selection estimates of chapter 264 and the witness bounds. The last chapter checks that the order of these choices is possible.

## 288 · Is there a circle in the choice of precision?

The polynomials depend on N, the precision of the prime characters. The order of the roots we select might seem to depend on those polynomials. We need that order to divide ℓᴺ. Choosing N after seeing the roots could change the polynomials and invalidate the choice.

The proof first fixes the torsion level M with normalized βᵢ + 1 below M and enough residues for chapter 282. It obtains a uniform size bound s₀ that also covers ranks and factor counts. Reduce to a tolerance ε below one. Pick a small positive rational r with s₀r ≤ ε/2. The uniform root lemma now gives h₀ before the actual polynomials are specified.

$$
s_0\ \longrightarrow\ r\ \longrightarrow\ h_0\ \longrightarrow\ N\ge h_0
$$

For sufficiently large N the prime set, polynomial lists and witnesses exist. Apply the uniform result to these specific lists. The original witness costs at most βᵢ + s₀r and the movement to the chosen roots costs at most another ε/2. Thus every required evaluation costs at most βᵢ + ε.

$$
\psi(g)=\prod_{v\in Q}\zeta_v^{a_v(g)}
$$

The roots have order dividing ℓᴺ, so this time the product is a genuine character. At each new prime one inertia element reads its own root, with all other coordinates trivial. Chapter 287 keeps every required power nontrivial there. Inverse conjugation gives the same value above the opposite prime. Every inertia value is a power of the value on any tame generator, so the generator’s distance valuation is at most the root’s. Summing over both sides costs at most 2|Q|r ≤ s₀r.

For a system the polynomial evaluates to its character sum. For a datum the strict threshold in chapter 279 lets the finite length bound reach the divisible group. This proves the common-choice result used in chapter 265 under its stated hypotheses. Return to chapter 266 to see the diagonal specialization.

Still assumed are the input data and their arithmetic properties. The later application also requires a separate denominator theorem. We next follow the local constraints used by that theorem.
