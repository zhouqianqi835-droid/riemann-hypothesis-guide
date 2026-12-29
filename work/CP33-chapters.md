## 299 · What would pay for the projection?

In chapter 289 two integral lines coincided modulo a prime. To recover a coordinate we divided by the distance between them. Here the directions are systems of Hecke eigenvalues. Fix the space Z we want to keep and project orthogonally onto it. If we could act by d on one desired system and zero everywhere else, applying that operator to an integral input would give d times its projected component.

$$
A y=d\,P_Z y\quad\text{in the one-system model}
$$

Two changes matter in the real problem. The multiplier may vary across systems, so its total size is measured by a determinant. And some competing lifts can pass the same tests. The input must already be orthogonal to the false lifts specified in the theorem.

The operator of chapter 293 reads a single polynomial coefficient. We need that coefficient to survive on the chosen system, with controlled divisibility, while the other contributions disappear. Congruences make those two demands compete. Ribet’s method measures the competition by counting possible cocycles, functions with the addition law below.

$$
c(gh)=c(g)+\rho(g)c(h)
$$

We follow the cost first. Chapters 300–304 measure failures of local conditions. Chapters 305–307 pay for the character summands left by the prime triangle. Chapters 308–311 turn these lengths into one coefficient. Chapters 312–316 apply the operator and return to the two uses of the theorem in FitTwistsExist.

Still assumed are the descent data and a spanning condition on Z. The conclusion gives an operator on Z for the specified test inputs.

## 300 · Which information survives a change of lattice?

To count congruences modulo powers of ℓ, choose integral coordinates. A lattice is a full set of integral directions stable under the group. At a place above ℓ we restrict to the subgroup preserving that place. We need to know which conditions on the original representation are still available there.

Imagine identifying a smaller system r with a subspace of a larger one r′. On a neighborhood of the identity the inclusion P intertwines the two actions after a change of group φ. A left inverse Q lets us recover a vector from its image.

$$
r'(g)P=P r(\varphi g),\qquad QP=1
$$

A polynomial killing the larger action also kills its restriction, for the elements covered by the intertwining. In the ℓ-adic case this uses a comparison of actions on periods, where the polynomial is actually tested. Finite type also descends. A prescribed relation on jump multiplicities is more delicate. Jumps record the weights with their multiplicities. An extra direction could add a copy of a weight. The bundled lemma asks for PQ = 1 as well for this clause.

LocalLattices separately embeds a lattice into the original representation after extending scalars. The equal dimensions let the jump calculation go through. The lattice inherits the allowed weights and inertia polynomials. These are part of the common local conditions used to compare different systems.

Still assumed are the open embedding and place compatibilities in the transfer, and the given local properties of the representations.

## 301 · Why does a list of relations produce a lattice?

Put all the matrix differences for a group element side by side in U(g). A Ribet cocycle with values modulo a = ℓᵐ must pass every linear test passed by these differences. This is an implication for every finite set of coefficients.

$$
\begin{gathered} U(g)=(u_x(g)-1)_x\\ \sum b_gU(g)=0\\ \Longrightarrow\ \sum b_gc(g)=0 \end{gathered}
$$

Now assign U(g) the value c(g) and extend by linearity. Two ways of writing the same vector give the same value because subtracting them gives exactly such a test. This produces a graph of pairs whose first coordinate determines the second. The cocycle law makes the graph stable since left multiplication takes U(h) to U(gh) − U(g).

The proof enlarges the domain by all sufficiently deep multiples of the ambient matrices, assigning those multiples zero. Why is that consistent? If I is the original span and V the ambient module, Artin–Rees gives a depth k with the following property.

$$
I\cap a^k V\subseteq a I
$$

On the overlap the old value is already zero modulo a. The enlarged graph is torsion free because it injects into V. Its matrix columns put it in the allowed local class. In this graph the pair (U(g),c(g)) becomes a coboundary after multiplication by aᵏ, using the point over aᵏ times the identity. Saturation of crystalline cocycles removes that factor in the lattice. Reading the second coordinate recovers c.

Still assumed are Artin–Rees and the crystalline saturation result. The crystalline cocycle just constructed lives on the graph. Its image need not lift on the particular target lattice.

## 302 · How many wrong local readings can survive?

Chapter 301 provided a lift on some permitted lattice. What we want are the linear relations satisfied by crystalline cocycles of one fixed lattice L. Think of a space of possible readings N and a smaller space of accepted readings B. The cost counts the part of N that remains distinguishable after we ignore B.

$$
\begin{gathered}\operatorname{relLength}(N,B)\\=\operatorname{length}\bigl(N/(N\cap B)\bigr)\end{gathered}
$$

First take B to be reductions of crystalline cocycles on L. Local Tate duality gives tests from the Tate dual of L. Some dual cocycles pair trivially with crystalline cocycles from every lattice in the class. They cannot distinguish any of our readings. The dual defect is the length of the crystalline dual cocycles modulo those whose cup products are coboundaries for every allowed pairing. It bounds the cost above. To see why a reading from another lattice qualifies, lift its map into the quotient to a linear map into L. The failure to commute with the action is divisible by ℓᵐ. After division, the corresponding pairing gives a cocycle whose multiple is a coboundary. Saturation makes it crystalline, as required by the dual test.

A reduction automatically obeys the required relations. Enlarging B to all readings obeying the relations can only lower the cost. This direction matters because we never need to lift every solution of a modular system of equations.

If multiplying all crystalline dual cocycles by ℓᵏ makes them pair trivially, the quotient is covered by at most k layers per free generator. Normalizing length so that O/ℓ has length one gives the estimate below, with d the local index and r the lattice rank.

$$
\mathrm{defect}_{\rm norm}\le k\,\mathrm{rk}(Z_f)\le 2drk
$$

Still assumed are local duality and the rank formula for crystalline cocycles. The latter counts the lattice rank plus negative jumps over the relevant embeddings.

## 303 · Why is a jump reflected across minus one half?

The Tate dual both reverses a weight and twists it. In this convention the jump u goes to −u−1. In particular zero becomes negative, and −1 becomes zero. Reversing the sign alone would change the rank count from chapter 302.

$$
u\longmapsto -u-1,\qquad -u-1<0\ \Longleftrightarrow\ u\ge0
$$

The weights come in two bands. Some are near zero, others near a large signed lift weight. Allowing a margin on each side keeps the reflected band inside the opposite window. The main summand limits how many jumps can be small. Each character contributes a single jump. The signs also have to fit together along local embeddings.

Here the conductor is the modulus defining a cyclotomic field containing E. Away from its prime divisors a root of unity used as a label determines the embedding in the local chart. At a divisor the embeddings over the designated b-places have a common sign. For small ℓ the sparseness condition rules out three b-labels in a short run of successive powers. These facts supply hypotheses of the local estimate.

The proof measures divisibility with h equal to half the gap and b the large weight. With P the product of the positive integers in the indicated interval, the loss is

$$
\begin{gathered} b-30h^3<j\le b+30h^3\\ V_\ell=v_\ell\big((2b)!\,P^{h^3}\big). \end{gathered}
$$

For small primes or large V the argument uses a power that kills the pairing. In the remaining case the absence of nearby multiples permits a sharper estimate using the jump restrictions. At either principal level prime there is a separate tame estimate using the inertia polynomials. With M the product of the two level primes, and m and k fixed parameters of the data, the bound B used below is

$$
B=10^6(m/k)\big(b\,v_\ell(M)+V_\ell\big).
$$

Still assumed are the imported bounds for cup products, the pairings behind chapter 302. The window calculation checks when those bounds apply.

## 304 · Why do many characters cost so little together?

Write r′ for the actual main rank, t′ for the number of characters and t for the allowed maximum. At a place v let dᵥ be the index of its local group and B the bound called defectBound. The proof allows dᵥr′B for the main block. Each rank-one character gets only dᵥB/t.

$$
d_v B(r'+t'/t)\le 2d_v r' B
$$

This is where the separate jump estimates matter. Paying a full B for every character would leave a potentially large t′ in the answer. With the actual estimate the entire string costs at most one more copy of B per unit of local degree.

Each local index counts embeddings belonging to that place. Different places use disjoint sets, out of 2f complex embeddings. A failure of simultaneous local tests is detected by the tuple of individual failures. Bounding its length by their sum therefore works even if those failures are correlated.

$$
\begin{gathered} \sum_v d_v\le 2f\\ \text{total local cost}\le r'\,(4fB) \end{gathered}
$$

The source calls 4fB the local defect bound. It builds a common class at each place for the whole family and the chosen summands, using the block description at the chosen lift. This ensures that the dual tests really do apply to the graph in chapter 301.

Still assumed are the main weight hypotheses and sufficiently large coefficient rings. The bound accounts for missing local relations. Cocycles that pass all those tests can still contribute globally.

## 305 · Killing a group and counting its size

Suppose a group is killed by 3. That tells you how far any one element can go under addition. It leaves open how many independent elements there are. The examples below all have exponent three for positive n.

$$
A=(\mathbf Z/3)^n,\qquad |A|=3^n
$$

For a positive twist exponent e the proof studies one odd character component at a time. Write X for its Stickelberger bound, an integer controlling certain weighted sums. At specially split primes, reciprocity with a Jacobi sum forces a multiple of the Frobenius reading to vanish. If 4X² failed to kill the component, Chebotarev would provide a prime contradicting that restriction. The factor of two from complex conjugation matters here.

There is a second argument for ℓ greater than N + e + 3, where N is the cyclotomic modulus. It finds m group elements whose readings determine a cocycle.

$$
m=v_\ell(X)+1
$$

Assume every choice misses a nonzero cocycle. One can arrange a nonzero witness killed by ℓ that is invisible above the chosen auxiliary primes. Reciprocity limits the ramification of a linked family of Kolyvagin cocycles indexed by subsets of primes. Descent makes the cocycle for the empty subset vanish on inertia at the auxiliary prime. Its value formula kills the floor difference sum modulo ℓᵐ. This forces ℓᵐ to divide X in the coefficient ring. Since m exceeds the valuation by one, this would make ℓ a unit there, impossible with a nonzero witness killed by ℓ.

Still assumed are the imported constructions of the special sums and the Kolyvagin family. Detection bounds the number of readings needed. Annihilation bounds how much each reading can carry.

## 306 · Can a single integer cover every prime?

A cocycle determined by s values embeds into the space of those values. If each is killed by Y in O/ℓⁿ, its possible values have length at most the valuation of Y in O. Hence the cost is bounded even as n increases.

$$
\mathrm{length}\le s\,v_O(Y)=v_O(Y^s)
$$

OddSha applies this principle to a concrete module of odd cocycles. For positive e it builds character components and controls the cost of recovering the original cocycle. The annihilator used after recombination includes 4φ(N) on top of 4X². One cannot freely divide by a character group order at primes dividing that order.

Set T = N + t + 3. For ℓ ≤ T² the detecting points come from ray classes, which keep track of residue conditions in addition to ordinary ideal classes. For ℓ > T² the proof uses chapter 305. At e = 0 the relevant cocycles are everywhere unramified homomorphisms and the class number h of E pays for them.

The argument takes the product of the positive-exponent annihilators for e below t, raises it to T²⁰ and multiplies by h. The resulting integer A satisfies

$$
\begin{gathered} 0<A\le 2^{4T^{27}}h\\ \mathrm{length}_O(\mathrm{shaOdd}_{e,n})\le v_O(A). \end{gathered}
$$

Still assumed are enough roots of unity in O and the cyclotomic containment of E. The theorem bounds this particular cocycle module. Identifying it with a classical Tate–Shafarevich group would require a further comparison.

## 307 · How does agreement become a zero test?

The triangle in chapter 298 tests even classes. The rows in chapter 295 compare two readings of a cocycle z. Write c for conjugation on group elements. For the designated inertia and Frobenius elements g the character acts trivially at the working precision, so inversion negates the reading. This turns equality into the following test.

$$
\begin{gathered} z(g)=z(c(g)^{-1})\\ \Longleftrightarrow\quad(z+z\circ c)(g)=0 \end{gathered}
$$

For a positive exponent the sum is an even class after imposing the local vanishing conditions. Those conditions follow from the crystalline relations. The triangle needs zeros at every earlier τᵢ and at earlier φᵢ only for the same exponent. The corresponding equalities give exactly those zeros. It bounds the next difference up to multiplication by ℓʰ.

There is still a cost for classes surviving all the tests. On the residual submodule, killing both sets of tame generators removes the extra ramification. Send z to the odd difference z ∘ c − z. In its kernel z is even. The even sum is then 2z and the Frobenius test reads twice that sum at a test point i.

$$
0=(z+z\circ c)(\varphi_j)=4z(i)
$$

At the distinguished point g₀ a character difference d kills the reading. Detection gives 4dz = 0. The triangle gives the stronger divisibility 4d² ∣ ℓʰ, so ℓʰz = 0. Thus the kernel costs nothing after ignoring ℓʰ-torsion. The image costs at most the odd length from chapter 306. The zero exponent has its own direct odd-module case.

Still assumed are the prime triangle and the condition at g₀. The cost for a character is bounded by the missing crystalline relations plus the odd length. No division by two was needed.

## 308 · How do lengths turn into determinants?

Choose finitely many group differences yᵢ = gᵢ − 1 that give coordinates for all the matrix differences. A row b represents the expression Σ bᵢyᵢ. It is tied if this expression belongs to a specified left ideal. Among its generators are relations linking the inertia reading τ to the Frobenius reading φ at each new place.

$$
\tau-1-X_j H_j(\varphi)(\varphi-1)
$$

The ideal also includes common kernel relations, precision multiples of the augmentation ideal and a normalizing term. Setting every X to zero leaves the inertia test. On the main block the resulting rows give a square matrix whose determinant valuation is at most the allowed length of cocycles vanishing at the specified elements.

Think of two independent constraints given by the rows (3,0) and (0,9). The quotient has one layer in the first direction and two in the second. The determinant records their sum.

$$
v_3(3\cdot9)=1+2
$$

On a character the argument goes the other way first. A linear functional that kills the indicated rows gives a cocycle, so chapter 307 limits the possible functionals. A Fitting ideal packages determinants of square selections of rows. Membership can give a weighted sum of several determinants. Expecting just one minor to equal the desired polynomial would be too strong.

Still assumed are the spanning and scalar conditions on the main block, the detecting set, and the matrix and Fitting results used to turn length bounds into rows.

## 309 · Why does a determinant annihilate a relation?

Over a commutative ring, if By is zero modulo an ideal, multiplying on the left by the adjugate shows that det(B) kills every entry of y modulo that ideal. The source needs a version where entries need not commute and a term remains on the right.

$$
By\equiv B_1 y\rho_0\pmod{\mathfrak a}
$$

Introduce a new variable T that acts by right multiplication by ρ₀. Left multiplication commutes with this operation. The ideal is two-sided, so multiplying representatives on the right also gives a well-defined operation on the quotient. Now B − TB₁ kills the column in the quotient. This use of T is separate from the variables X attached to primes.

Apply the representation and flatten the blocks to obtain an ordinary matrix. The characteristic polynomial argument keeps its coefficients in the required algebra. Cayley–Hamilton supplies an adjugate identity there. The representation kernel lies in the two-sided ideal, so the identity gives a polynomial P with two useful properties.

$$
\begin{gathered} P(0)\ \text{maps to}\ \det(\rho(B))\\ zP(\rho_0)\in\mathfrak a\qquad(z\in I) \end{gathered}
$$

Here I is the left ideal generated by the entries of y. The proof takes the two-sided ideal defined by testing traces against all multipliers. A further trace with a selector ρ₁ gives f. For each allowed combination of differences, its determinant times f now lies in the prescribed trace module. Indeed, multiplying the combination on the left by a lifted adjugate keeps it in I and makes its image the scalar determinant. Cyclicity of trace is what makes the trace ideal two-sided, and the scalar determinant now scales the final trace.

Still assumed are the characteristic polynomial hypotheses and the tied row relation. The side on which ρ₀ acts matters even when the final answer is a scalar.

## 310 · One multiplier for every determinant

The main rows and the character rows are good in different places. An element k acts as zero on the selected main blocks and one on the characters. For each selection i of the character matrices form a single matrix.

$$
B_i=(1-k)B_0+kM_i
$$

It has tied rows because the allowed rows are closed under left multiplication and addition. On a selected system its determinant splits across the blocks. A selector singles out character zero with a scale C. Taking a weighted sum over all choices then produces one f that works for every combination of group differences.

For character e write dₑ for its weighted sum of determinants on the reduced character matrices. The correction ζₑ has a precise guarantee. Multiplying it by the variables of all earlier types pushes it into the ideal of monomials with a repeated variable.

$$
d_e+\zeta_e=\Gamma_e\prod_{\mathrm{type}(j)=e}X_j
$$

Process the characters in order. Once the earlier variables are in place, each correction is invisible to every coefficient dividing the full product. For example a correction X in the second factor can affect that factor by itself, yet X times X is invisible when we read divisors of XY.

Restoring the old tame rows and separating the characters gives an extra factor c₀ for each character. Write s for the set of detecting points, oᵥ for the old tame polynomials and D(x) for the main determinant. At a selected system this gives

$$
\begin{gathered}c_0=C^{|s|}\prod_v o_v(1)\\ f(x)=C D(x)c_0^{t\prime}\prod_e d_e.\end{gathered}
$$

Each character pays |s| times the valuation of C twice, once in c₀ and again in the bound for Γₑ. The leading C pays for the selector. On selected systems the proper divisor coefficients of f therefore vanish. The full coefficient comes from constant terms of the remaining factors. Separately, the trivial character block makes every determinant of a combination of differences zero on these systems. A zero product by itself would never establish both claims.

Still assumed are the block decomposition and the separation of characters up to C. The scale C contributes to the valuation and cannot simply be discarded.

## 311 · Where does the price of the coefficient come from?

The main block uses cocycles with divisible coefficients, allowing every finite denominator depth. The proof bounds their length using a uniform finite-level loss and the crystalline Selmer length. For the characters we have the triangle costs. Both estimates must hold for the very same integral models.

TraceRelations uses nondegeneracy of the trace pairing and the spanning hypothesis to realize the chosen block models. RibetElement takes one sufficiently large coefficient ring for the polynomials, lattices, local estimates and odd bound. At the distinguished system π it chooses the lattice carrying the Selmer bound. Elsewhere the lattice hypotheses suffice.

Write N for the chosen group order, s for the Selmer allowance at π, a for the twist ramification allowance, L for the local defect bound and E for denominatorError. The coefficient d at π satisfies

$$
\begin{gathered} v_\ell(d)+2v_\ell(N)\\ \le s+2t'a+r'L+E . \end{gathered}
$$

The valuation here is normalized by vℓ(ℓ) = 1. The source uses ellVal, truncating negative values at zero. E includes the odd class bound, old level costs, a reserve for clearing operators and costs of separating characters. Two powers of N are already on the left. Chapter 315 will spend them.

Taking a combination supported on one group element with the appropriate sign gives the particular family needed in chapter 294.

$$
\delta_g(x)=\det(1-u_x(g))
$$

Still assumed are the auxiliary twist, prime triangle, trace relations, type data and finite Selmer bound. The coefficient only becomes useful after constructing an operator that can read it.

## 312 · How can finitely many tests handle every g?

Being a weak lift says that every normalized matrix has eigenvalue one. To fail, it is enough to find one g with nonzero δ. There are finitely many base systems. For each failing system k choose a witness gₖ and put aₖ equal to its own nonzero determinant reading there.

$$
D(x)=\prod_k\big(a_k-\delta_{g_k}(x)\big)
$$

A failing system makes its own factor zero. On a weak lift every δ vanishes, so D takes the same nonzero value A, the product of the aₖ. With no failing systems the empty product gives one. Even when A is nonzero it can be highly divisible by ℓ.

The witnesses need not agree. Consider two failing systems whose readings at two elements are (3,0) and (0,5). Neither test alone flags both. The product of the two translated tests gives zero on each, and 15 on a weak lift.

This selects weak lifts. Some weak lifts might still lie outside the desired space Z. Chapter 314 explains why an orthogonality condition is part of the theorem.

Still assumed are the finite base level and integrality of the characteristic polynomial coefficients, obtained here from continuity.

## 313 · Is the choice of precision circular?

Chapter 293 needs enough precision to absorb a product depending on the number of new places. Chapter 298 needs a precision before it supplies actual places. The order of the quantifiers in DenominatorBound resolves the apparent circle.

First fix an index set J and the types of its members with an existence statement for places at every positive precision. The actual places can vary. With A from chapter 312, group order N and ambient rank n, choose ν so that

$$
2(n!)\,(A N^2)^{|J|+1}\mid \ell^{\nu+1}.
$$

The left side is nonzero in the valuation ring. After choosing ν, request the actual triangle at precision ν + 1. Its places must avoid the old level and the bad places. They must also give root chains for the weak base systems congruent to the distinguished one. The proof uses a common polynomial per place, normalized to take value one at one.

Now chapter 311 supplies the multiplier for the tied trace relations at this same precision. The coefficient calculation in chapter 293 produces a diagonal operator with the desired valuation bound after scaling by N². The divisibility above absorbs the auxiliary selection cost in that calculation.

Still assumed are the hypotheses on the representations at every eligible auxiliary level. A result with a new, uncontrolled size of J at each precision would leave a gap in this choice.

## 314 · Which part of the input may we replace?

Let P be orthogonal projection to Z and T the projector onto a chosen type. The diagonal operator needs to compare Ty and TPy. The latter is supported on the selected systems by the spanning hypothesis. To compare their weak components, examine the difference.

$$
u=T(y-Py)\in U=\mathrm{im}(T)\cap Z^\perp
$$

This uses symmetry of T and stability of Z. A split place gives one Hecke polynomial operator H that kills the weak base systems. The last root of the chain supplies the evaluation point after reversal of the polynomial. Put K equal to the part of U killed by H.

$$
K=U\cap\ker H
$$

The type range lies in the image of the specified group algebra element. Together with the two conditions defining K, this makes every vector of K a false lift for this test. The allowed input y is orthogonal to K, as is Py because K is perpendicular to Z. Moving T across the inner product shows that u is also perpendicular to K.

In the invariant space U ∩ Kᗮ, a nonzero single-system vector detected by a test supported on weak base systems would belong to K. It would be perpendicular to itself. Decomposition into systems rules that out, giving the agreement required by chapter 313.

Still assumed are the stability and type conditions verified for the lift generators. Equality under the specified diagonal tests is sufficient. The full vectors Ty and TPy may differ.

## 315 · Why does one operator work for a whole basis?

Start with one nonzero lift generator v. Its type and its system specify where the valuation must be small. Apply the type projection, pass to algebraic forms, apply the diagonal operation from chapter 313 and multiply by N². Chapter 314 gives exactly the support and agreement needed to make the result integral on allowed projections.

Choose a basis of Z from the generators. For each basis vector we now have a map good at that coordinate and diagonal on the entire basis. Every one of these maps takes the allowed projections into the lattice. This property survives sums with coefficients of ℓ-adic norm at most one.

Simply adding them could cancel a good coordinate. If the two lists of diagonal entries are (1,1) and (−1,1), their sum loses the first direction. The combination lemma chooses integral coefficients so the resulting diagonal entries μ satisfy

$$
|\mu_i|_\ell\ge |G_i(i)|_\ell
$$

Here Gᵢ(i) denotes the entry controlled by the i-th construction. Larger norm means smaller valuation. The resulting map Λ respects Hecke eigenspaces because the basis diagonalizes the relevant Hecke actions too. We have one map for all the allowed inputs, with every eigenvalue under control.

Still assumed is the imported simultaneous choice lemma for diagonal entries. The existence of a good combination is stronger than the statement that every direction has some good map.

## 316 · What does the bound actually buy?

One more factor N clears the automorphism denominators in the inner product. Write Λ₀ for the operator of chapter 315 and Λ = NΛ₀. Use the twist allowance a₀ for both the Selmer length and ramification. With L and E as in chapter 311 the source defines

$$
\beta_\ell=L+(1+2t)a_0+E+v_\ell(N).
$$

The actual rank r′ is positive in the nonzero case and t′ ≤ t. The valuation of each scaled eigenvalue is at most r′βℓ. Multiplying their norms, with multiplicity, gives a lower bound for the determinant where m is the dimension of Z.

$$
|\det\Lambda|_\ell\ge\ell^{-m r'\beta_\ell}
$$

Thus the operator cannot erase a direction to make integrality easy. For integral y orthogonal to the specified false lifts, ΛPy is integral at the chosen place. Pairing it with a form integral at every place over ℓ gives a value of norm at most one. When Z is zero the identity suffices and its empty determinant is one.

This is the DenominatorLe statement used in chapter 266, with exponent βℓ log ℓ. FitTwistsExist applies it to the range of the good lift for clearing and to the single line of the trivial lift for an inner product estimate. The latter carries its own additional class count.

Still assumed are an auxiliary twist satisfying the allowance and a space spanned by the specified lift generators with their Selmer bounds. The argument closes this projection estimate under those hypotheses. The imported local pairing estimates and the rest of the claimed proof remain separate parts of the review.
