## 289 · Why are we choosing primes again?

Chapter 288 supplied a character that keeps two families of arithmetic costs small. Chapter 266 still used a separate theorem to turn small arithmetic costs into a bound on the denominators of a projection. We now open that theorem. Its auxiliary places serve another purpose. They let the proof compare forms by applying integral operators and reading one coefficient of the result.

A two-dimensional example shows the problem. In the integer lattice take the lines through (1,0) and (1,d), with d positive. The projection onto the first along the second is easy to write over the rationals.

$$
(x,y)\longmapsto(x-y/d,0)
$$

Both lines have integral generators. Nevertheless the projection can introduce d in the denominator. Modulo a prime dividing d the two generators look identical. This is the kind of problem the congruence argument has to measure.

The source studies systems of Hecke readings, meaning simultaneous eigenvalues of operators on forms. Some systems belong to the desired lift space. An integral operator acts diagonally when it multiplies each system by its own scalar. The goal is to retain the desired component with a multiplier whose valuation we can bound.

Chapters 290–294 build the operator side. Chapters 295–298 explain the arithmetic conditions needed to control its multiplier. The algebraic bridge between the two includes a common Ribet element, a polynomial family with specific vanishing properties.

Still assumed are the base level from chapter 258 and the global comparison between lifts and the systems to be retained. The example illustrates the lattice issue only.

## 290 · Why look for a chain of roots?

For a weak lift the normalized representation u has eigenvalue one at each group element. This is a pointwise test. The eigenvector may depend on the element. For example every rotation of ordinary three-dimensional space has an axis, yet no nonzero vector is fixed by all rotations.

$$
\forall g,\quad\det(I-u(g))=0
$$

At an eligible split place the comparison with the Hecke polynomial turns that root into a particular root X₀, using geometric Frobenius and the inverse normalizing scalar. A unitarity theorem then forces a chain. If t is the difference of the two ranks and q the size of the residue field, its members are

$$
X_0,\ X_0q,\ \ldots,\ X_0q^{t-1}.
$$

The remaining factor matters too. For suitable Frobenius data the proof assumes a coefficientwise congruence with the prescribed chain times S, with the ℓ-adic norm of S(1) at least one. After rescaling, the quotient by the chain divides an integral polynomial H with H(1) = 1. A concrete way to obtain H is to divide the scaled quotient by its value at one. That value has integral inverse.

This conclusion is available on the specified supply of Frobenius data. It does not promise it for an arbitrary prime. The final part of the file explains why checking individual systems can suffice for an entire Hecke-stable subspace, using spanning by eigenforms.

Still assumed are the attached representation, unitarity and the precise congruence and integrality hypotheses. Later we need the chosen auxiliary places to satisfy these tests too.

## 291 · How can a weighted sum detect inertia?

At one auxiliary place a finite group acts on forms. Write N for the sum of its action operators, called the norm here. Translating a complete sum permutes its terms, so N kills the difference between translation and identity.

$$
N=\sum_g\rho(g),\qquad N(\rho(\gamma)-I)=0
$$

Now suppose an additive index sends group elements to residues modulo m and γ to one. Weight each translation by an integer representing its index. Call the resulting sum L. Multiplying on the left by ρ(γ) shifts every weight back by one. Subtracting the original weights leaves minus one everywhere modulo m.

$$
(\rho(\gamma)-I)L\equiv -N\pmod m
$$

This simple identity explains the first-order operator. An ordinary sum erases the difference. The weighted sum recovers the negative of the norm after reduction. The actual construction passes between a line stabilizer and the full matrix group. The scalar by which a matrix acts on the chosen line is its first entry in adapted coordinates. Its group transfer is the determinant.

One caution about the modulus. The code describes reduction modulo m/k by requiring a ring map to kill x whenever kx = my for some y. This is meaningful even if k is not invertible. For a shift by k the proof uses the weight f(x) = x(x + k). Its shifted difference is −2kx. That calculation explains the factor 2k in the reduction instead of assuming division by it.

Still assumed are the index homomorphism, its normalization at the chosen generator and the local group action. The next step translates this finite algebra into traces.

## 292 · What does a trace know about a Hecke operator?

At a fixed system write T for the matrix of a tame generator, F for Frobenius and A for the matrix of another group element. The proof handles a whole family of traces at once. It first shows that the relevant characteristic coefficients and the indicator of a congruence class belong to the Hecke algebra. Their diagonal actions therefore preserve the integral forms.

The trace involving inertia acts through a local translation called a diamond operator on the specified subspace. The trace with a polynomial p of Frobenius also involves a normalized Hecke operator Ũ. Write b for the trace without p.

$$
\begin{gathered} b=\operatorname{tr}((T-I)A)\\ \operatorname{tr}((T-I)A p(F))\,y=b\,p(\widetilde U)y\end{gathered}
$$

This formula suppresses the conversion between scalar fields. The vector y must transform under the line stabilizer through a character ψ of the additive index with ψ(n!) different from one. Taking the difference of weights separated by n! makes the exceptional character terms zero. The quadratic calculation in chapter 291 with k = n! explains the factor 2n! in the reduction. Cancelling b when it is zero would lose the statement.

The chain from chapter 290 supplies another identity. On the systems selected by a Hecke multiplier δ, a polynomial containing the last root factor and the complementary factor gives an operator killed after the norm and δ are applied. That vanishing is one of the ingredients used to construct a local correction.

Still assumed are the local compatibility theorems, off-level conditions, root chain and the specific character hypotheses. A trace identity here does not identify the original matrices.

## 293 · Why take one coefficient from every prime?

Use a formal variable Xⱼ for each place. Write tⱼ for a trace with Tⱼ − I, and rⱼ for the matching trace with (Fⱼ − I)Hⱼ(Fⱼ). In chapter 292 the local operators supplied a norm Nⱼ and a correction Dⱼ with the following two properties. The second is read after reduction.

$$
N_jt_j=0,\qquad D_jt_j\equiv N_jr_j
$$

Now multiply Nⱼ + XⱼDⱼ by the relation tⱼ − Xⱼrⱼ. The constant term is zero. The linear coefficient is the difference of the two sides above. A quadratic term remains, but it cannot contribute to a coefficient with exponent exactly one.

$$
(N+XD)(t-Xr)\equiv -X^2Dr
$$

Operators supported at distinct places commute. Multiply the local factors and extract the coefficient of the product of all variables. Every multiple of a tied relation disappears in that coefficient, since multiplying a polynomial cannot reduce an exponent. The same holds for the modulus times a trace after reduction.

This explains the precise sense of killing the ideal in the source. The entire polynomial need not vanish. An additional operator raised to the number of places makes each coefficient factor through the full norm, which returns to base level. Write c for a common multiple of stabilizer orders and n₀ for the value of the selecting operator on the desired systems. One further power acts on the input. With J the set of auxiliary indices, the proof requires the following divisibility in the coefficient ring.

$
2(n!)\,(n_0c^2)^{|J|+1}\mid\ell^\nu
$

This is what allows the proof to lift the error with enough divisibility to cancel the extra factor over the complex numbers.

Still assumed are the construction of Dⱼ and the specified reduction, with m = ℓ^ν and k = 2n!. The next chapter uses both the coefficient cancellation and the return to base level.

## 294 · What survives on the desired systems?

Chapter 293 gives a way to ignore elements of the tied ideal. What should we multiply by the operator family? The source asks for one polynomial family f that works for a list of functions δᵢ on systems. Each δᵢ vanishes on the desired set. The same f must send all the δᵢ into the tied ideal.

$$
\forall i,\quad f\,\delta_i\in\mathcal J
$$

On the desired set the coefficients of all proper divisors of the product of the variables must vanish. For two variables this removes 1, X and Y. A term X² may still be present. It does not divide XY and cannot contribute to the XY coefficient of a polynomial product.

As a result the coefficient we extract there is the constant operator term, the full norm, times the selected coefficient of f. At a distinguished system π we also need a bound on the valuation of this coefficient. These are the roles of a common Ribet element.

Under the common element hypothesis, the chain, the divisibility requirement and the support and agreement conditions on forms, the file constructs a diagonal multiplier s. If d clears the input form, the resulting integral statement includes another scalar c.

$$
d\,c\,\operatorname{diag}(s)y\ \text{is integral}
$$

The valuation bound is on m times s(π), with m the supplied scaling factor in this theorem. The multiplier can depend on the distinguished system. There is still a separate job of constructing f and passing from such statements to a projection bound.

Still assumed is the common element hypothesis for the specified trace ideals. Chapter 295 opens one arithmetic input to that construction.

## 295 · How can a triangle control a determinant?

The Fitting ideal of chapter 280 records determinants of relation rows. The first-order argument wants an element divisible by a chosen product of variables, with a controlled coefficient at that product. Its input is a triangular rule for functions c satisfying a finite-precision system of equations.

First restrict to functions vanishing on the chosen test set. At an index j in I compare readings on a tame generator and its inverse conjugate. Suppose the earlier tame pairs agree, and earlier Frobenius pairs agree at the required indices. The hypothesis gives an equality after multiplication by C.

$$
C(c(\tau_j)-c(\tau'_j))=0
$$

If C is a nonunit, this allows a nonzero difference. A separate cost bound b measures the loss from restricting the functions and from the surviving part beyond C-torsion. The proof first enlarges the module of relations at a bounded cost, uses the triangular rule to obtain the variable factors, and finally examines constant coefficients.

For I the chosen indices and s the number of generators, the conclusion has the form

$$
\begin{gathered}F\prod_{j\in I}X_j\in\operatorname{Fitt}(N)\\v(F(0))\le b+(|I|+s)v(C).\end{gathered}
$$

The relations must include the two ties at each index. Earlier indices skipped by I have a separate condition making their variable multiples vanish in the quotient. We now need actual primes for which a triangular condition can hold.

Still assumed are the hypotheses on the presentation, the auxiliary test set and the cost. The theorem does not turn arbitrary functions into a triangular system.

## 296 · Where does the next independent test come from?

Return to chapter 273. Let E be the CM field, with maximal real subfield F. A Kummer map in this file comes from a relation over F restricted to the Galois group over E. The cyclotomic character used in defining the module over F is adjusted to be one on complex conjugation.

On the subgroup fixing all roots of unity of order dividing ℓ^ν the Kummer map is additive and odd under complex conjugation. For a map of exponent e, conjugation by g scales its value by the cyclotomic reading to the power e + 1. These facts let the proof separate maps with different exponents.

At one exponent suppose k earlier split places have distinct primes below in F. Chapter 273 gives many reduced relations. The comparison in KummerMaps controls how many distinct reductions remain after restriction. For a suitable exceptional set the conclusion is

$$
\dim_{\mathbf F_\ell}\operatorname{span}\{\text{reduced maps}\}>k.
$$

At most k earlier maps cannot span that space. Choose another outside their span. The strict inequality matters because dimension exactly k would permit the old list to span everything. The argument requires at least four infinite places of E and a positive precision.

Still assumed are the local conditions for the relations and the field hypotheses of the reduction estimate. This supplies a fresh map. It remains to produce a prime with the required readings.

## 297 · Can a new prime leave all earlier tests untouched?

First deal with maps having the desired exponent e. Independence modulo ℓ gives a simultaneous choice of an element on which the earlier maps of that exponent read zero and the new map reads one modulo ℓ^ν. For other exponents the proof combines conjugates to cancel the unwanted readings.

The price is a product of differences. Write u for the cyclotomic reading of the chosen generator. The separating element kills every earlier map and the new map reads

$$
D_e=\prod_{0\le k<t,\ k\ne e}(u^e-u^k).
$$

This resembles polynomial interpolation without dividing by Dₑ. The factors can be nonunits. Keeping the product allows the proof to track its cost even when division is impossible.

A prime existence argument now imposes the desired readings together with the prescribed Frobenius condition W. Earlier maps vanish at the new Frobenius. The construction also asks every even class of exponent e unramified away from ℓ to read twice its value at a chosen test point. The factor two is explicit.

The new map reads twice Dₑ there. At low precision this can even be zero. What matters is the divisibility of the specified multiplier by twice that reading in the residue ring. The new prime must lie over a fresh prime of F and avoid the exceptional sets needed by earlier maps. These requirements make it possible to apply reciprocity to a whole tail of the list.

Still assumed are the availability condition on W, the quantitative divisibility bounds and the prime existence theorem. The last step explains why the order of the list matters.

## 298 · Which equation remains after reciprocity?

Fix index j. Take an even class z of its exponent. Suppose z vanishes at every earlier tame generator and at the earlier Frobenius elements of this same exponent. The first condition removes earlier ramification. The second gives the local vanishing required by the jth Kummer map.

Write ψ for the jth Kummer map and γᵢ for a tame generator normalized over the real subfield F. Extending the even cocycle to F involves doubling it. Reciprocity on the remaining places gives

$
\begin{gathered}\sum_{i\ge j}2\psi(\phi_i)z(\gamma_i)=0\\ \psi(\phi_i)=0\quad(i>j).\end{gathered}
$

Each later Frobenius was chosen to kill ψ. That leaves 2ψ(φⱼ)z(γⱼ) = 0. At the chosen tame generator τⱼ the value is a multiple of z(γⱼ), so the same scalar kills it. Since 2ψ(φⱼ) divides the chosen multiplier n modulo ℓ^ν, we get

$$
n\,z(\tau_j)=0.
$$

Modulo eight, for example, a diagonal coefficient of two allows the reading four. The product vanishes even though the reading survives. This is why the proof keeps the multiplier. A later map need not vanish on earlier Frobenius elements. In the final construction the indices are pairs of a positive exponent below t and a test point, ordered first by exponent. The index set and its order are fixed before the precision ν. The actual places may depend on ν.

Under the numerical hypotheses the triangle uses the loss exponent yh and total allowance y²²h. The place count and the test point count enter that total. When h is zero the weighted cost vanishes without having to deduce a place count from it.

$$
(|J|+|S|+1)\,yh\le y^{22}h
$$

Here S denotes the chosen test points. The same places must satisfy W, which is how the caller can ask for the root chains of chapter 290 as well. We have now traced the local operator construction and the prime selection to their shared application in the denominator proof.

Still assumed are the passage from these even-class tests to the required trace modules, the construction of a common Ribet element and the final denominator estimate. Those are the next steps back to chapter 266.
