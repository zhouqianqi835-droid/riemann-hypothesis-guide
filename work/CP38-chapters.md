## 399 · Can two different operators give the same answer?

In chapter 292 a calculation on automorphic forms used a matrix coming from Galois symmetries. What makes that legal? The Hecke operator U moves a form between local configurations and adds the results. The matrix F records an inverse Frobenius on a different vector space. They cannot simply be set equal.

Write T for the matrix of a chosen inertia element and put Δ = T − I. Choose a matrix M to test the part where inertia acts. Suppress the conversion between the two coefficient fields. For a suitable vector y and polynomial G the transfer we need is

$$
\begin{gathered}a\,G(U)y=b\,y\\a=\operatorname{tr}(\Delta M)\\b=\operatorname{tr}(G(F)\Delta M).\end{gathered}
$$

If a is nonzero, we can read a scalar action from the two traces. When a vanishes, division would lose the meaning of the statement. The identity is proved in this multiplied form for every M.

Chapter 398 supplied an extension of fields. Chapters 400–410 move a form up to that extension. Chapters 411–416 use the move to simplify a local problem and bring a polynomial back. Chapters 417–418 use inertia to pick the right factor of the polynomial, then return to chapter 292.

Still assumed are the local type, a place away from the coefficient prime, a suitable inertia value of large order and an attached Galois representation. The specific restrictions reappear at the end.

## 400 · What does moving a form to a larger field preserve?

Call the original number field E and the prime-degree extension L. Base change here asks for a new eigenform over L. Its coefficients and symmetries have changed. The useful comparison is a list of local measurements that must agree.

Outside a finite set Z and its conjugates, the definition has two implications. At an unramified step, invariance of the old form under the full integral group at w gives the corresponding invariance upstairs. Such a form is called spherical at that place.

At a matched split place w with a Hecke polynomial downstairs, every place u above w has that same polynomial for the new form. Matching includes equal residue sizes and a free action on the places above w, as in chapter 395.

$$
P_{g,u}(X)=P_{f,w}(X)
$$

But we need a prime with just one place above it. That prime goes in Z. Its comparison comes from a separate local theorem. Chapters 409–410 will obtain an eigencharacter composed with a norm there, alongside weak base change away from it.

Still assumed for existence are the field step, a primitive 5040th root of unity in L and a suitable system of matching tests. The word weak leaves the exceptional places out of the two general implications.

## 401 · Why put a twist inside a trace?

An extension of prime degree p has a cyclic Galois group in our setting. Choose a nonidentity element σ. For an upstairs matrix δ form a product by going once around its conjugates in order.

$$
N_\sigma(\delta)=\delta\,\sigma(\delta)\cdots\sigma^{p-1}(\delta)
$$

If we change the starting coordinates by x, the next set of coordinates is changed by σ(x). Between successive factors the changes cancel. At the end σᵖ(x) is x again.

$$
N_\sigma(x^{-1}\delta\,\sigma(x))=x^{-1}N_\sigma(\delta)x
$$

Thus an upstairs twisted change of coordinates produces an ordinary conjugation on the norm. In the trace formula one inserts an operator t that turns translation by g into translation by σ(g). This inserts just the change of coordinates needed to compare the two lists of terms.

One can see the cancellation without field theory. Put a matrix on each edge of a polygon and change bases at its vertices. The product around the polygon remembers only the basis at the starting vertex. With matrices the order around the polygon matters.

Still assumed is a compatible action of σ on the spaces of forms. The norm calculation alone does not equate the traces.

## 402 · Why was an integer of trace one worth finding?

The comparison happens on forms fixed by an open subgroup called a level. A smaller subgroup imposes fewer symmetries on the form. Start with a congruence level whose pullback fixes the old form. When the pieces are assembled the specified level must be stable under σ. Its pullback is required to fix the form on elements trivial at the exceptional set Z. The tests at Z are handled separately.

There are two levels here. The smaller one must be stable under σ. A possibly larger matching level K has an additional demand on its elements s. A twisted product equal to the identity must come from changing coordinates by an element t inside the same level. For the full matching level used in the trace identity the equation reads

$$
N_\sigma(s)=1\ \Longrightarrow\ s=t\,\sigma(t)^{-1}.
$$

The proof constructs congruence subgroups by imposing divisibility conditions on entries of g − I. At good places it keeps the entire integral group. Elsewhere it chooses one sufficiently divisible modulus. A finite set of exceptional primes is controlled by the norm of a nonzero difference σ(x) − x.

The trace-one element e from chapter 398 gives a sum of conjugates equal to one. This works integrally even at primes dividing p, where an average using 1/p might leave the ring. It supplies one of the tameness conditions used in the calculation of roots and cocycles.

$$
\sum_{i=0}^{p-1}\sigma^i(e)=1
$$

Still assumed are the other tameness and integrality conditions. For a restricted set of places the splitting condition applies on the indicated components.

## 403 · What does it mean for two test functions to match?

A test function assigns a weight to each permitted translation. Its operator adds those translations with the assigned weights. The simplest test is an indicator, equal to one on a subgroup and zero elsewhere. Equality of the two resulting traces needs more than matching one matrix on each side.

For each relevant σ-fixed characteristic polynomial the definition asks for a polynomial z that provides a norm root. Fix an upstairs matrix γ with that polynomial and let a be the root quotient obtained from z as in chapter 404. To compare test values we need γ to be both the embedded downstairs input and the twisted norm of a. The coset test has a separate trigger. Every contributing δ whose twisted norm is γ must lie in aK.

$$
\begin{gathered}N_\sigma(\delta)=\gamma,\quad \varphi(\delta)\ne0\\\Longrightarrow\ a^{-1}\delta\in K\end{gathered}
$$

At matched places one can choose one place upstairs for each pair of conjugate places downstairs. The proof constructs a family of matching pairs beginning with indicators and closed under applying corresponding split Hecke operators. The family supplies all the products needed to detect simultaneous eigenvalues.

The closure step matters. Two operators can have the same trace and very different spectra. Looking at traces after multiplication gives additional equations. Chapter 408 uses this information to isolate a particular system.

Still assumed are twisted invariance, the determinant and polynomial conditions on the roots, and the separate construction at the exceptional prime.

## 404 · How can local polynomial roots be used globally?

For a unitary matrix γ let Z be a polynomial in γ. Its adjoint Z* commutes with Z here. If Z is invertible, the equation for the root quotient a has a unique solution, and the solution is unitary.

$$
aZ^*=Z,\qquad a=Z(Z^*)^{-1}
$$

The matching test gives an adelic polynomial z, with coefficients describing local data. The trace also involves rational matrices over the field upstairs. To connect them, the global root theorem finds a field polynomial w and an adelic polynomial c. In the following expression σ acts on coefficients.

$$
x=w\,z\,\sigma(c)
$$

On adelic unitary matrices killed by the radical of the given characteristic polynomial P, the evaluation of x is invertible and its root quotient also works for c. This compares the quotients without requiring the two evaluated polynomials to be equal. The radical takes each distinct irreducible factor once.

Why factor P? The determinant test covers matrices A of every size with P(A) = 0. In a field obtained by adjoining one root, multiplication by that root has a matrix whose size is the degree of its factor. Applying the test to that matrix supplies the determinant needed for the norm argument. Norm and coboundary arguments make a corrected expression self-adjoint. The proof transports the choices along σ-orbits of the factors, then combines them by the Chinese remainder theorem.

Still assumed are the fixed characteristic polynomial, its unitary realization and the full norm-root condition. Repeated factors cannot be discarded for arbitrary matrices.

## 405 · Why is an invertible solution still insufficient?

The trace comparison involves a unitary group. Suppose the twisted norm of a rational unitary matrix s is one and we already have a solution of the coordinate equation over the finite adeles. Hilbert 90 gives an invertible field matrix g solving the equation. But it need not preserve the chosen Hermitian form.

$$
s=g\,\sigma(g)^{-1},\qquad J=g^*g
$$

Because s is unitary, σ fixes J. It therefore comes from the field below. The finite adelic solution gives local isometries with the standard form, and the construction also handles the infinite places. Landherr’s theorem supplies a single matrix h over the lower field correcting the form.

$$
h^*Jh=I,\qquad(gh)^*(gh)=I
$$

The new matrix gh is unitary. Since σ fixes h, it still solves exactly the original equation. The two demands on the correction are coupled. Normalizing the length at the expense of changing the twisted equation would not work.

This is a field-level argument. Chapter 402 solves a related equation within a specified open subgroup. Both are needed when the trace comparison works backwards from an upstairs term.

Still assumed are the finite adelic solution and the field hypotheses, including a primitive 5040th root of unity downstairs in the Landherr step. The norm-one hypothesis by itself only justified the initial general linear calculation here.

## 406 · What does rotating the factors accomplish?

Each embedding downstairs has several extensions upstairs. In the weight representation each extension contributes a tensor factor. The field symmetry cycles those factors. Ignoring the cycle would give a product of traces.

See what happens for two factors. Write S for the swap of the basis vectors in a pair. A term contributes to the diagonal after the swap exactly when the two outgoing indices were the two incoming ones in reverse order.

$$
\begin{aligned}\operatorname{tr}(S(A\otimes B))&=\sum_{i,j}A_{ij}B_{ji}\\&=\operatorname{tr}(AB).\end{aligned}
$$

For a longer cycle each outgoing index has to feed the next factor. Closing the cycle gives the trace of the ordered product from chapter 401. In Lean the same rotation both intertwines the two actions and evaluates the weight at the twisted norm.

This accounts for the weight attached to one contribution. There can be several choices of representatives giving the same contribution. The trace formula assigns weights to count them correctly.

Still assumed is the equality of the twisted norm with the embedded element downstairs. Chapter 407 explains how to handle the multiplicities.

## 407 · Can the traces agree when the samples have different sizes?

Imagine two lists of representatives, with weights for repeated appearances. Write a and b for their weighted sums of values. A move is a permitted change of representative. Count the moves coming into a destination, weighting each by its source weight. A sample promises a constant count c or d only at destinations whose incoming sources all have nonzero value.

For a contributing upstairs point y the proof finds a downstairs point z. For each allowed downstairs x it pairs moves from x to z with moves from y to the image of x. Outside the allowed set both the downstairs value and the number of moves to z must vanish. For every allowed x, each y moving to its image must have the same value as x. The roots and coordinate changes from chapters 404–405 help construct this pairing.

$$
\begin{gathered}x\longrightarrow z\quad\leftrightarrow\quad y\longrightarrow m(x)\\ b\,c=d\,a\end{gathered}
$$

Sum over x first. Agreement of values along moves lets us use the incoming count c for each contributing y. Sum over y first and we get d for each contributing x. This works even when neither list is a list of distinct orbits.

In the application the trace formula supplies the samples. There is a single nonzero scalar C and a twisting map t on forms, valid across the matching tests at these levels. This uniformity lets the next chapter use many tests together.

$$
\operatorname{tr}(T't)=C\operatorname{tr}(T)
$$

Still assumed are the level and splitting hypotheses. Here T and T′ denote matching operators on forms. The inertia matrix in chapter 399 has a different role.

## 408 · How can a trace find a single eigenform?

A single trace loses too much information. Two eigenvalues 3 and −3 cancel. Instead use products with commuting generators to isolate one list of eigenvalues. The matching relation must survive those products.

The space Y for the chosen list allows generalized eigenvectors. A repeated application of the difference from an eigenvalue can kill a vector even if one application does not.

$$
(H-\lambda I)^m v=0\quad(m\ge1)
$$

The condition HasNonzeroTraceAround follows the original form f into every subrepresentation W containing it. Whenever the intersection with Y is finite dimensional and stable under the distinguished operator, its restricted trace must be nonzero. This lets the proof work inside a smaller level space.

Chapter 407 and the earlier trace lemma now produce an actual common eigenvector upstairs in the image of the distinguished operator. For the operators related by the twist the eigenvalues obey the corresponding equalities. The proof separately records that the vector is nonzero. Lean’s IsHeckeEigenvector alone allows zero.

Still assumed is a matching family with stability, commutation and the required nonvanishing. The next two chapters build it at the exceptional place.

## 409 · How do we control the place that weak base change skipped?

At a split place the local matrix group acts on the global forms by changing one component. The span of the translates keeps the eigenform data at the other relevant places for every nonzero vector in that span. This leaves room to test the chosen place separately.

Use a small subgroup K, the pro-Iwahori. Reduction modulo the local prime gives upper triangular matrices with ones on the diagonal. Test a diagonal t whose entries have strictly decreasing orders, so their absolute values strictly increase. Downstairs use its coordinatewise norm s.

The distinct sizes separate the diagonal roots. Interpolation constructs a polynomial z selecting an upstairs root for each corresponding downstairs root. For a matrix γ with characteristic polynomial P the calculation can be done modulo P.

$$
\begin{gathered}N_\sigma(z)\equiv X\pmod P\\(N_\sigma z)(\gamma)=\gamma\end{gathered}
$$

Here σ acts on polynomial coefficients. If we evaluate first, σ also acts on the entries of γ. Thus for a = z(γ) the same calculation gives a matrix norm of γ when σ fixes γ. Try the example with complex conjugation below to see what changes otherwise.

There are two extra checks. When γ is both the embedded downstairs input and the twisted norm of a, double coset membership has to agree for the input and a. Independently every δ in KtK with twisted norm γ must lie in aK. Finding just one good root would leave the count in chapter 407 undetermined.

Still assumed are the local norm conditions, including the unit lifting statement. Strict order is used for matching. The larger family also includes ties.

## 410 · Where did the size of the double coset go?

One convention sums translations over the cosets gK inside KtK. The eigenvector definition uses a compact average after translation. On K-fixed vectors the conversion factor is the number of cosets.

$$
\begin{gathered}D(t)=\prod_{i<j}|t_j/t_i|\\H_t v=D(t)\,\mathrm{Avg}_K(t v)\end{gathered}
$$

The entries above the diagonal give the independent choices. In rank three with orders (k,0,0) the first row gives two lots of q to the power k choices. The third pair contributes one. Normalized absolute values are preserved under the local norm, so the factors on the two sides agree.

Dominant translates commute here and multiplying a strict translate by a weakly ordered one preserves strictness. On the selected generalized space the strict operator has a single nonzero eigenvalue. Its trace is that value times the dimension, which is positive because f belongs to the space. This supplies chapter 408’s nonvanishing condition.

Cancel the common nonzero degree. The resulting global eigenform has weak base change away from w and its conjugate, plus the following characters at the unique u above w.

$$
\theta'_i(y)=\theta_i(N_{u/w}y)
$$

Still assumed are the prime step hypotheses, a primitive 5040th root of unity upstairs and local triviality of the auxiliary character at w. The next task is to choose a step that makes progress.

## 411 · Which number gets smaller when the field gets bigger?

Fix a local element x of positive order k. Here order counts powers of a uniformizer π, a local element of order one. The symbol of x represents a Galois element s in the abelian quotient, and we require s⁻¹ to act on residues by raising to the power qᵏ. Write ξᵢ for the local characters of the form, sorted by nonincreasing size at x. Ties are allowed.

We want a polynomial that kills the corresponding operator A after converting coefficients. Away from ℓ take the Galois matrix at s. Above ℓ the definition uses a linear Frobenius for the specified Weil data. An annihilating polynomial alone need not give the characteristic polynomial with its multiplicities.

$$
\prod_i(A-\xi_i(x)I)=0
$$

Bundle the absolute value and all the characters together. A local element y belongs to D if one integer m works simultaneously in every coordinate.

$$
\begin{gathered}J(y)=(|y|,(\xi_i(y))_i)\\D=\{y:J(y)=J(x)^m,\ m\in\mathbb Z\}\end{gathered}
$$

For y of order h, the ratio of y to the power k and x to the power h is a unit. The characters kill its (q−1)st power, where q is the residue field size. Thus D contains all k(q−1)st powers and has finite index. Count the cosets of D. This count will fall even if k stays the same.

Still assumed are an attached representation and the Iwahori eigenform hypotheses. The induction also carries finite type and the prescribed Hodge–Tate jumps, with the conditions appropriate at ℓ.

## 412 · Why can a more symmetric vector be found?

When D is the whole group, a uniformizer must have order an integer multiple of k. Thus k = 1. For any unit the required exponent is zero. All the ξᵢ are therefore trivial on units, the unramified case.

A spherical vector is fixed by the whole integral matrix group K. An exponent here is a linear functional L that transforms predictably under suitable diagonal translations. The proof realizes one as an inner product with a nonzero vector u in the span of translates of f. Average u over K to get g.

$$
\begin{gathered}g=\mathrm{Avg}_K(u)\\B(g,y)=B(u,y)=L(y)\quad(y\text{ fixed})\end{gathered}
$$

Could g vanish by cancellation? Then L vanishes on spherical vectors. The proof propagates vanishing through averages over successively smaller subgroups. Swapping two positions reduces the obstruction to an impossible relation for m ≤ j.

$$
\theta_j(\pi)=q\,\theta_m(\pi)
$$

Indeed the later value has at most the earlier magnitude and q is greater than one. At the last subgroup L is invariant, so vanishing on its averages kills L everywhere. That contradicts the nonzero u. Thus g survives and keeps the global eigenform data.

Still assumed are unramified and ordered characters. The spherical vector constructed here can differ from f.

## 413 · Where do the roots of the Hecke polynomial come from?

Write aᵢ = ξᵢ(π). The jth elementary symmetric sum eⱼ adds all products of j distinct slots. For three slots the second sum is ab + ac + bc. Split the choices according to whether they include the first slot.

$$
e_j(a,R)=e_j(R)+a\,e_{j-1}(R)
$$

Counting hyperplanes in the local Hecke calculation gives this recursion after scaling. The proof first varies only a tail R of the coordinates, then restores one coordinate at a time. Applied to a spherical vector through the exponent, the jth operator contributes the scalar below.

$$
\begin{gathered}t_j=e_j/q^{\binom j2}\\\sum_{j=0}^N(-1)^jq^{\binom j2}t_j X^{N-j}\\=\prod_i(X-a_i)\end{gathered}
$$

The Hecke polynomial convention restores the power of q. To pass from the functional to the vector g, use that the jth operator H commutes with its adjoint on spherical vectors. The pairing calculation makes Hg − tⱼg orthogonal both to Hg and to g. Hence it is orthogonal to itself. Positivity forces Hg = tⱼg. Spherical compatibility then gives the required local statement for the attached representation.

Still assumed is the imported spherical compatibility result. This closes the index-one branch of the argument in chapter 411.

## 414 · How do you choose an extension that will help?

Suppose D has more than one coset in the local multiplicative group H. Choose a prime p dividing the index. The finite abelian quotient has a character of order p, so one can label its cosets by pth roots of unity. Pull that label back to H.

$$
\begin{gathered}\chi(D)=\{1\},\quad\chi(x_0)\ne1\\\chi(y)^p=1\quad(y\in H)\end{gathered}
$$

The special element x belongs to D by construction. Its label is one. A different element x₀ with a nontrivial label will certify strict progress. On units the label is killed by the exponent q−1 from chapter 411, just what the global construction requires.

Here chapter 398 pays off. It supplies a global character μ trivial locally at w, whose symmetrization gives χ there. These are two different restrictions. The symmetrized character cuts out the field with one place above w. Triviality of μ itself lets chapter 410 move the form.

Still assumed are the hypotheses of the global character construction. We have arranged a prime degree extension. We still have to show the index drops.

## 415 · Why does the induction return the same polynomial?

Since χ kills x, the local norm theorem makes x a norm. The residue degree e therefore divides its order k. The Galois element s fixes the new field and is killed by μ as well. Upstairs it has the required Frobenius behavior with order k′.

$$
k=e k',\qquad q^k=(q^e)^{k'}
$$

Now choose y upstairs with order k′ and the desired local Artin symbol. The proof only needs Ny and x to have the same order and the same symbol. Their ratio is a unit with trivial symbol. Testing the tame symbol on a (q−1)st root of a uniformizer shows that this ratio reduces to one. The characters are trivial on such units. By chapter 410 the new characters are the old ones composed with N.

$$
\begin{gathered}J(Ny)=J(x)\\D'=N^{-1}(D)\end{gathered}
$$

So the roots and their order agree exactly. The new quotient injects into the old one by taking norms. Its image misses the entire class of x₀ because χ kills all norms and every element of D. This proves strict decrease even if the residue degree is one.

Apply induction upstairs. The descent statement obtained from weak base change carries finite type, jumps and polynomial annihilation back to the original representation.

Still assumed are the norm and descent results used in the step. Equality of the measured data is enough here. The selected y need not be the initial norm witness.

## 416 · How do we get back to order zero?

A unit x has order zero. The finite index argument in chapter 411 used positive k. Instead pair x with every positive power of π. Write S for the operator attached to its symbol and R for the operator of the inverse Frobenius belonging to π. Put αᵢ = ξᵢ(x) and aᵢ = ξᵢ(π).

$$
\begin{gathered}\prod_i(R-a_i I)=0,\quad a_i\ne0\\\prod_i(SR^m-\alpha_i a_i^m I)=0\\(m=1,2,\ldots)\end{gathered}
$$

Now apply a separate algebra lemma to recover the product at m = 0. Think of running a recurrence backwards. For instance if a sequence obeys a two-term recurrence with nonzero last coefficient, two consecutive zeros force the preceding term to vanish too.

The actual lemma asks for all positive powers. It requires S and R to commute with the coefficient scalars. It does not assume they commute with each other. The file applies the lemma once for ordinary matrices away from ℓ and again with coefficient endomorphisms for linear Frobenius above ℓ.

Still assumed is the imported algebra lemma. The recurrence below illustrates why a nonzero last coefficient matters in a simpler setting.

## 417 · How does inertia pick the correct root?

Return to the split place w away from ℓ. Choose a uniformizer π and a unit u whose local Artin symbols are represented by an inverse Frobenius and an inertia element respectively. Write F and T for their matrices. Inertia has finite image here, so T is diagonalizable. The commutator comes from the unit 1. Its only allowed eigenvalue is 1 and it too is diagonalizable, so F commutes with T.

Take y in the attached isotypic space, the part with the specified eigenform data. It is fixed by the pro-Iwahori. Integral matrices stabilizing the first coordinate line after reduction act on y by χ of the top left entry. For the chosen unit this gives the labels ζ,1,…,1 with ζ the converted value of χ(u), assumed nonzero. On the image of Δ = T − I only ζ acts. For a suitable exponent put αᵢ = θᵢ(π), with coefficients converted as before. The shifted tests for all b ≥ 0 say

$$
\begin{gathered}(FT^b-\alpha_0\zeta^b I)Q(FT^b)=0\\Q(X)=\prod_{i>0}(X-\alpha_i).\end{gathered}
$$

Restrict to the image of Δ and cancel the nonzero scalar ζᵇ. The following expression is a polynomial of degree at most N−1 in t that vanishes at t = ζᵇ.

$$
Q(tF)(F-\alpha_0 I)\Delta
$$

Requiring the factorial power ζ^(N!) to differ from one ensures at least N distinct inputs. Interpolate entry by entry. Even the constant term vanishes. Since Q(0) is nonzero, FΔ = α₀Δ. At small order the same wrong root can keep passing the tests by alternating between other slots.

Still assumed are the sorted exponent construction and the parahoric hypotheses that give these labels and tests. The factorial condition is sufficient, and can be stronger than the number of distinct inputs requires.

## 418 · Why does the weighted identity hold even at zero?

Use the operator U of the diagonal (π,1,…,1) and the vector y from chapter 417. Suppose the degree-one identity fails. Allow an extra matrix B on the left of each trace so we can later insert any polynomial in F. Suppress the coefficient conversion. The alleged error is a vector z of the same local type as y.

$$
\begin{gathered}a_B=\operatorname{tr}(B\Delta M)\\z=a_B\,Uy-\operatorname{tr}(BF\Delta M)y\end{gathered}
$$

If z is nonzero, compatibility produces an exponent functional L that detects this particular error. On the forms side the coset factor q to the power N−1 cancels the normalization in the character. On the Galois side chapter 417 picks the same first slot.

$$
\begin{gathered}L(Uy)=\theta_0(\pi)L(y)\\F\Delta=\theta_0(\pi)\Delta\end{gathered}
$$

Substitute both equations and L(z) is zero. That contradicts detection. This proves degree one for every B. Building a polynomial by adding constants and multiplying by X now gives the formula of chapter 399. Multiplying by X uses degree one with the previous polynomial in F inserted as B.

Return to chapter 292. The weighted formula moves the Hecke polynomial across the trace. When the trace weight vanishes the equality still holds but gives no license to divide. Nor does it identify the operators on their entire spaces.

Still assumed are the attached representation, the local type and the order restriction. This resolves one input to the earlier argument and leaves the remaining dependencies visible.
