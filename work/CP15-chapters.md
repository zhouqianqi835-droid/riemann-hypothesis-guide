## 98 · Why is a self-dual lattice enough?

Chapter 92 used a surprising shortcut. It checked special Fourier coefficients where the lattice came with an especially good basis. Chapters 96–97 used another shortcut, removing a whole plane by taking an average. Both depend on what survives an average. First finish the argument about special coefficients. Then follow a different average all the way to the nonzero volume in chapter 97.

A lattice is the collection of integral combinations of a basis. Its dual consists of vectors that pair integrally with the entire lattice. In the chosen basis write C for the matrix of the pairing. In this proof the change of frame γ and the normalization δ enter as
$$
C=\delta^{-1}\gamma^*T\gamma .
$$
Here T is an invertible Fourier index. Integrality of C puts the lattice inside its dual. To make the two equal we also need an integral inverse. In one dimension with pairing 3xy, the ordinary integer lattice has dual consisting of thirds. Knowing that 3 is an integer misses the obstruction completely.

Suppose a coefficient that ought to vanish survives. A previous Fourier result gives a nonzero shifted average. The extra plane lets us choose coordinates with a block diagonal action on the relevant frames. The point must still fix the specified frame outside the selected places. The source calls such a configuration a straight point. Among all surviving configurations choose one minimizing a natural number, the denominator index of the inverse determinant on the selected places.

Here is the key use of minimality. Write φ⁺ and φ⁻ for the shifted averages using the two opposite lines of the plane. If a nonzero value occurred outside the appropriate scaled lattice, straightening the shifted point would produce a strictly smaller index. Exchanging the lines preserves the zero criterion, so the same minimum controls both supports.

A column x of the inverse matrix satisfies Cx equal to a basis vector. That integrality makes the corresponding phase trivial on the support of φ⁻. The Fourier relation turns this into a period a of φ⁺. Pick any nonzero value of φ⁺. Both it and its translate then lie in the permitted support.
$$
\phi^+(u+a)=\phi^+(u)\ne0\quad\Longrightarrow\quad a=(u+a)-u\ \text{belongs to the scaled lattice}.
$$
Undoing the scales gives integrality of x. This works for every column. The minimal witness therefore has a unimodular pairing. The proof recovers a nonzero coefficient at a shifted point with this frame action, precisely where the vanishing hypothesis applies.

Chapter 92 uses this argument away from the ramified places and their conjugates. It uses shears for the nonempty conjugate ramification set. At the ramified places it already has a primitive normalized index. Hermitian symmetry handles the conjugates. The proof glues both matrices and their inverses, then chooses an integral orthonormal basis. This is how the two local conditions meet the special test.

Still assumed are the level condition, an adapted extra plane, shear invariance on both sides for a nonempty set of places, the shifted Fourier identities and the orthonormal basis theorem. The argument concerns the specified frame stabilizer and invertible indices.

## 99 · What remains after averaging along the new line?

Return to chapter 96. Add one hyperbolic plane to each of W and V, obtaining W′ and V′. A hyperbolic plane contains nonzero vectors of length squared zero. Such vectors are called isotropic. This makes an important difference to what frequency zero can mean.

Expand the theta kernel into slices indexed by rational vectors v of V′. Moving along the centre of the averaging group multiplies a term by a phase whose frequency is the value of the form on v. The normalized mean of that character is
$$
\int\psi\big((v^*Jv)t\big)\,dt=\mathbf 1_{v^*Jv=0}.
$$
A nontrivial character averages to zero because translating the integral preserves its value while multiplying it by a phase different from one. Thus every anisotropic vector disappears. There is also an average in the remaining coordinates of the group. An isotropic vector has only passed the first test.

Here the large-side standard row test kills the zero-vector slice itself. On that slice the stacked matrix would annihilate a nonzero column of the added plane. The test only accepts invertible stacks. This is why the calculation differs from the small side of chapter 96, where the zero slice was exactly the contribution we wanted.

Group the remaining vectors by the rational isotropic line they span. Isometries relate those lines. Unfolding exchanges a sum over lines for an integral modulo the transformations preserving one chosen line. On that line the nonzero vectors are ξ times a fixed generator, for nonzero field elements ξ.
$$
\sum_{\text{isotropic lines }L}\ \sum_{0\ne v\in L}\quad\leadsto\quad \int_{\text{modulo the line stabilizer}}\ \sum_{\xi\in E^\times}.
$$
This diagram suppresses the kernel and measures. In the new coordinates the scale a along the line contributes a measure factor. Write r and n for the lower ranks of V and W. At the evaluation point with extra scale one, the ordinary kernel action contributes the inverse half-rank power. With N the positive size of a, the net power is
$$
N^{r+1}N^{-n/2}=N^{e+1},\qquad e=r-n/2.
$$
The original average used the source group. The extra power comes from the target line stabilizer. In its unipotent part the column contributes Nʳ and the Hermitian centre contributes N. We now know which exponent must be evaluated. The next question is whether it is safe to evaluate there.

Still assumed are the kernel growth bounds, rational orbit and integration theorems, adapted splittings and even n. Unfolding requires integrability of the new expression. Chapters 100–102 explain where that comes from.

## 100 · How does the exponent become 1−x?

The line calculation can be performed in two coordinate models. In the first take a slice on the line and then a zero term. In the second translate along the opposite direction and take two zero terms. Lean labels these choices true and false. The two functions of the line coordinate need not agree.

Why should their sums agree? First remove the common part of the two planes. One plane of variables remains. Slicing its theta value in either model computes that very same number. This is the Poisson summation step. At this stage both sums include the rational point zero.

A sum over nonzero scalars is what chapter 99 needs. The zero-vector slice from that chapter cannot settle this issue. The step identifying a vector on the line with its line term changes variables by ξ and requires ξ nonzero. The proof checks that the line value at zero vanishes separately on both sides for the factored standard datum. This follows from the finite unit conditions in chapter 101. Without such control, deleting a term from each sum could change their equality.

Let S₊ and S₋ be the two sums over nonzero scalars after moving the line by a scale a. Here a is an idele, a compatible collection of nonzero local scalars. Write N(a) for its multiplicative size. The transformation laws give
$$
N(a)S_+(a)=S_-(\bar a^{-1}),\qquad N(\bar a^{-1})=N(a)^{-1}.
$$
The character reads the ratio of a to its conjugate. Replacing a by the inverse conjugate keeps that ratio unchanged. Now multiply the displayed identity by the appropriate power.
$$
N(a)^{1-x}S_+(a)=N(\bar a^{-1})^x S_-(\bar a^{-1}).
$$
The one in 1−x came from the single size factor in the summation formula. The minus sign came from inverting the variable. So a Tate integral Z evaluated at 1−x can be studied with a power x on the other side. No functional equation for L was used to get this far.

Still assumed are the theta slice expansion, the line action formulas and the zero conditions. Next we need the actual local factors and convergence before turning this identity into a product of integrals.

## 101 · Why does a half-power of the prime size appear?

Chapter 89 stacked rows and tested a determinant. In coordinates adapted to the two lines, the stack becomes triangular after the specified changes of basis. Its determinant separates into the lower stack and scalar factors. A unit change of frame can contribute a phase, but its magnitude is one.

Write S for the finite set of ramified places, χ for the local character and π for a collection of uniformizers, one local prime element at each place. After removing the fixed scale, the surviving scalar a must be integral away from S and its conjugate. At S the test requires both a and π times its conjugate to be units. Using additive orders, with a uniformizer assigned one, this means
$$
v_w(a)=0,\qquad 1+v_{\bar w}(a)=0\quad(w\in S).
$$
Thus a zero input cannot contribute. On this support the character factor is χ(a)⁻¹χ(πā). All but one of the elementary local integrations give one. The remaining oscillatory integral gives a normalized Gauss sum G. Let Q be the product of the residue field sizes.
$$
Q=\prod_{w\in S}q_w,\qquad |G|^2=Q^{-1}.
$$
This calculation uses a different Gauss sum from the matrix cancellation in chapter 92. Here the magnitude survives. The translation uses a finite scale c supported at the conjugate places. The size of its inverse is Q. Removing the uniformizers from the test therefore contributes Q raised to the integration exponent. Combining the magnitudes gives
$$
Q^x|G|=Q^{x-1/2}.
$$
The proof keeps the phase of G times the square root of Q in a complex constant. The proof fixes the magnitude across characters and allows the phase to vary.

After translation, the finite test controls valuations, cancels the character on units and depends on the required local coordinates. Those are the hypotheses used to identify the finite integral with the partial Hecke L-value times the volume of the unit group. The partial L-function omits the ramified places and their conjugates. This integral calculation is for x strictly greater than one.

Still assumed are the local slice and Gauss integral formulas, tame ramification at split places and the finite Tate integral theorem. The endpoint x equal to one needs a separate argument.

## 102 · How can an integral be analytic through the gap?

We have a finite integral when x exceeds one. The other part averages over the adelic maximal compact group and nonzero complex scalings at the infinite places. For the integral standard parameter, the finite compact action cancels against the character. Only the real action moves the vector. This is the cone integral of chapter 96. Its angular factor has magnitude one. To control its size, the proof estimates weighted norms of the test, which measure decay and regularity.

For positive x the size factor damps small radii. At large radii the Schwartz estimates absorb any fixed power. To see the common bound, use t equal to the logarithm of a radius. Multiplicative measure becomes ordinary length in t up to normalization and angular variables. After allocating enough decay, each coordinate is bounded by a constant times
$$
\frac{1}{1+t^2},\qquad \int_{\mathbb R}\frac{dt}{1+t^2}<\infty.
$$
The proof obtains integrability of all the required norms and a Schwartz vector after integration. A further estimate bounds the smaller theta kernel by a weighted norm. This justifies integrating that kernel together with the cone variables.

There is still a sum over ξ and an integral over scales modulo multiplication by rational scalars. These scalars form a discrete subgroup. Summing over them and integrating over the quotient recovers the full integral, just as translating a unit interval by every integer covers the real line. Now the finite and infinite parts separate.

Write Z for the resulting Tate integral including the fixed unfolding constant. Let I₊ and I₋ be the lower theta integrals on the two cone tests, α the size of the fixed scale and L the partial L-function. For x greater than one we get both formulas
$$
\begin{gathered}Z(x)=\varepsilon_+\alpha^x Q^{x-1/2} L(x)I_+(x)\\ Z(1-x)=\varepsilon_-\alpha^x Q^{x-1/2} L(x)I_-(x).\end{gathered}
$$
Here and below a displayed pair describes the two evaluations of the same Z. The two ε factors have positive magnitudes fixed across characters for the given data. The estimates justifying the equalities also give integrability on the two outer ranges. What happens between them?

Before separation the integrand has the form T(p)N(p)ˢ with N positive. For any real target s choose R equal to |s|+2. The direct calculation gives integrability at R and the reflected one gives it at 1−R. In between, the larger endpoint power bounds the integrand where N is large, and the smaller endpoint power works where N is small.
$$
1-R<s<R,\qquad N^s\le N^{1-R}+N^R.
$$
That bound explains convergence. An imported Mellin theorem gives the stronger conclusion of real analyticity in the open interval. Since s was arbitrary, Z is real analytic on the entire real line. Continuity of Z, the cone measurements and L from the right then gives both product identities at x equal to one. This does not assert absolute convergence of the finite Euler product there.

Still assumed are the moment and kernel estimates, Haar measure results, the Mellin theorem and continuity of the partial L-function at one. The function just proved analytic on the whole real line is Z.

## 103 · When can we avoid continuing L?

The original constant term is Z(e+1). Our two product formulas require an input x at least one. Since the lower source rank n is even, e is an integer. Every possible value falls into one of two cases.
$$
\begin{gathered}e\ge0:\ x=e+1,\quad Z(e+1)=Z(x)\\ e<0:\ x=-e,\quad Z(e+1)=Z(1-x).\end{gathered}
$$
For instance e equal to −3 asks for Z at −2. Use x equal to 3 in the second formula. The lower vector is now a dual cone test. This is sufficient in chapter 96 because that step can use whichever large-side vector the calculation produces.

The cost of each step must fit the normalization used throughout the exchange. Write L♯ for the magnitude of L with the local power included and γ for the multiplier of the lower theta integral. Absorb the fixed scale and the magnitude of ε into C.
$$
L^\sharp(x)=|L(x)|Q^{x-1/2},\qquad |\gamma|=C L^\sharp(x),\qquad C>0.
$$
The underlying nonvanishing theorem for a character of nonzero weight applies at x at least one, including the endpoint. Hence γ can be cancelled. C is fixed across characters for this step. The two branches need not have the same C.

The ratio of consecutive L-products is the same square in both cases. For positive indices this follows by taking the last factor. For negative indices the definition takes reciprocals. For example, going from −3 to −2 replaces the reciprocal of the first three factors by the reciprocal of the first two. Their ratio is the third factor.
$$
\frac{L_*(e+1)}{L_*(e)}=L^\sharp(x)^2,\qquad |\gamma|^2 L_*(e)=C^2 L_*(e+1).
$$
This supplies exactly the condition on γ in chapter 96. With κ the small-side vacuum factor, the multiplier c becomes cκ/γ and its real normalization A becomes AC²/|κ|². Yet it leaves chapter 97 unfinished. There the chosen upper test realizes a prescribed lower value on the ordinary cone for every positive x. Replacing the cone by the dual one would change the measurement. To keep that prescribed value, we need to continue the ordinary product.

Still assumed are the hypotheses on the two splittings and the positive-side L-function. The comparison uses the extra Levi scale equal to one. The source allows arbitrary scale when the lower ranks agree.

## 104 · Can we choose a test that reveals L itself?

A quotient can hide a serious gap. If we divide Z by a measurement that could vanish, we might only replace one unknown zero by another. The proof therefore runs chapter 102 on a specially chosen pair, one hyperbolic plane on each side. Removing those planes leaves two zero-dimensional spaces. There is only one empty matrix.

At each infinite place choose m equal to the positive character weight there. The test is a polynomial times the vacuum. Both diagonal variables of the plane occur to power m. An explicit frame calculation gives the same scalar on the two line models, involving the conjugate of the complex coordinate a raised to power 2m. Compact rotations preserve the chosen vector for this action.

Write a as a radius r times a phase. The phase already present in the cone integral cancels the phase of the polynomial.
$$
a=r e^{i\theta},\qquad (a/|a|)^{2m}\bar a^{2m}=r^{2m}.
$$
The empty-space vacuum measurement supplies a nonzero volume. The remaining integral G is real and positive on its convergence interval. Here G denotes the archimedean integral, separate from the Gauss sum in chapter 101. Multiplying over the infinite places gives
$$
G(x)=\int\prod_w e^{-|a_w|^2}|a_w|^{2(m_w+x)}\,d^\times a .
$$
At infinity the Gaussian wins. Near zero a single radial factor behaves like r raised to 2(m+x) against dr/r. This explains the strict condition. If k is a nonnegative integer at most every m, then x greater than −k makes every m+x positive. As a boundary illustration, at equality a place with m=k would leave the divergent integral of dr/r near zero. The Lean result makes no endpoint claim.

The proof establishes positivity and real analyticity on this interval directly. No evaluation in terms of classical Gamma functions is required. Both cone measurements of chapter 102 now equal κG(x) for the same nonzero κ in the product formulas. This is what makes division safe.

Still assumed are the real model formulas, Mellin analyticity and the volume results. This special test constructs the continuation of L. The vector used to descend a prescribed value in chapter 97 is a different construction.

## 105 · Which zeros did we actually rule out?

Use the special test of chapter 104 and put all factors except L into F. The numerator Z is real analytic everywhere. Every factor of F is analytic and nonzero for x greater than −k. The quotient therefore gives the continuation on that interval.
$$
\begin{gathered}F(x)=\varepsilon_+\alpha^x Q^{x-1/2}G(x)\kappa\\ \Lambda(x)=Z(x)/F(x),\qquad \Lambda(x)=L(x)\ \ (x\ge1).\end{gathered}
$$
The reflected product evaluates the numerator at 1−z using L at z. Dividing by F at 1−z and taking magnitudes cancels the volume. With a₊ and a₋ the magnitudes of the two ε factors, the result for 1≤z<k+1 is
$$
|\Lambda(1-z)|Q^{1-z-1/2} =\frac{a_-\alpha^z G(z)}{a_+\alpha^{1-z}G(1-z)}\,L^\sharp(z).
$$
All factors on the right are positive. The strict upper bound on z keeps 1−z inside the interval of safe division. Now pick any integer j greater than −k. If j is positive it is at least one, so the original nonvanishing theorem applies. If j is zero or negative, reflect it.
$$
-k<j\le0\quad\Longrightarrow\quad 1\le 1-j<k+1\quad\Longrightarrow\quad \Lambda(j)\ne0 .
$$
Why emphasize integers? There is no integer strictly between zero and one. A real point like 0.4 reflects to 0.6. Neither is in the range where the positive-side theorem applies. Even a symmetric polynomial such as (x−0.4)(x−0.6) can be positive on both outer ranges and vanish twice inside.

Return to the general upper vector of chapter 97. One upper vector works for every positive x with ordinary measurement B(x)I. Its Tate integral agrees near 2 with the following product.
$$
\varepsilon_+\alpha^x Q^{x-1/2}\Lambda(x) B(x) I.
$$
This expression keeps I fixed and avoids evaluating a cone at a negative exponent. By uniqueness of real analytic continuation they agree down to every point strictly above −k. The evaluation j=e+1 remains inside, even at the bottom e=−k. The new theorem certifies precisely the factor we need to cancel there. Universal vanishing would now force the vacuum volume to vanish.

Still assumed are the imported positive-side nonvanishing and analytic theorems, as well as the cone image and tower hypotheses of chapter 97. This argument is about a partial Hecke L-function at real arguments. It gives no zero exclusion inside the critical strip for the Riemann zeta function.
