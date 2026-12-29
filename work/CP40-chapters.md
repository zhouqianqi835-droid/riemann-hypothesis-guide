## 435 · What must the label tell us about inertia?

The two calls previewed in chapter 434 address a promise used in chapter 251. At a chosen place, detecting a finite character on an eigenform limits the possible actions of inertia on its attached representation R. Inertia fixes the residue field. It can still move a root z of a uniformiser. The ratio σ(z)/z measures that movement.

Put q equal to the residue field size. A uniformiser π is an element with the smallest positive order of vanishing here. At positive level g choose z with the displayed power. The map ρ extends the residue map and sends the prime ideal at this place to zero. Apply ρ to the ratio and read the result through the faithful character T. The exponent a records the resulting rotation.

$$
\begin{gathered}N=q^g-1,\quad z^N=\pi\\T(\rho(\sigma z/z))=e^{2\pi i a/N}\end{gathered}
$$

For each root x of the full label D, use that same a. Count repeated roots. Away from ℓ the promise includes the following matrix equation, with ι transporting the complex values to the ℓ-adic side.

$$
\begin{gathered}Q_a(X)=\prod_{D(x)=0}(X-\iota(T(x)^a))\\Q_a(R(\sigma))=0\end{gathered}
$$

Take R(σ) equal to the two-dimensional identity. Both X²−1 and (X−1)² kill it. Only the second is its characteristic polynomial. Above ℓ the source asks for annihilation on periods for the relevant Weil pairs, so this elementary matrix picture has a boundary.

Still assumed are an attached representation, an eigenform at a split place and a product label. We need to see how that label is detected before we can prove the promise.

## 436 · What counts as detecting a label?

Start with the simplest test. For a group of order two with generator h, applying 1−h to a vector erases the part fixed by h and doubles the part on which h acts by −1. A nonzero result witnesses a component with the desired sign.

For the finite matrix group G the analogous test uses a function Ξ constant on conjugacy classes. The principal congruence subgroup must fix f so reduction makes this finite action possible. The second condition is

$$
b_\Xi f\ne0,\qquad b_\Xi=\sum_{g\in G}\overline{\Xi(g)}\,g
$$

Why did chapter 433 work to obtain an actual character? An actual character is a trace of a representation. Its irreducible multiplicities are natural numbers. For a virtual difference the two signs can cancel in a trace even when the operator acts nontrivially.

The character file gets its tests by splitting the complex group algebra into matrix blocks. For example, if a norm-one class function has even one nonzero integral coefficient in an orthonormal character expansion, its square uses the entire norm. The sign at the identity selects the positive choice. Later we will also need to recover an operator from the blocks on which it acts.

Still assumed is that Ξ comes from the polynomial and the prescribed blocks. We next unpack what multiplying those labels means.

## 437 · Why does multiplying labels involve subspaces?

The product label assigns different pieces to different dimensions. To use a rank-one label twice on a plane, we must decide which line carries the first copy. A matrix g acts on a line W and the quotient by W precisely when it preserves W.

$$
(F*H)(g)=\sum_{gW\subseteq W}F(g|_W)H(g_{V/W})
$$

This Hall product sums over all choices. The functions are defined on similarity classes, so no basis has to be chosen permanently. If both factors equal one in rank one and zero elsewhere, the answer on a plane is the number of invariant lines. A scalar over the field with q elements preserves q+1. A single Jordan block, with the same value on both diagonal entries and a 1 above them, preserves just one.

Three factors amount to a nested pair of subspaces. Either order of inserting parentheses counts the same flags. The unit for this multiplication lives only in rank zero. The function U equal to one in every rank counts every admissible choice and has a separate inverse μ.

Still assumed is a finite field. To pick one irreducible polynomial factor back out of this sum, we need an operation that can undo the mixing.

## 438 · How can we remove one factor from a product?

If we fix the actions A on W and B on the quotient, there is still an unknown block Z. Average a function C over every possible Z. A cuspidal function has average zero whenever both diagonal blocks have positive size.

$$
\delta C(A,B)=\underset{Z}{\mathrm{mean}}\ C\!\begin{pmatrix}A&Z\\0&B\end{pmatrix}
$$

This is cancellation across extensions. Individual terms can survive. To test for a rank d factor C inside F, keep A fixed and pair δF(A,B) with C(B) by averaging against its complex conjugate over invertible B of size d. Call this operation D.

The block counting formula sorts stable subspaces by intersection and image. After adjunction, a split of the tested d dimensions between F and H with both shares positive pairs against a zero block average of C. For positive d only two endpoints remain.

$$
D(F*H)=D(F)*H+F*D(H)
$$

At d=0 the two endpoints coincide and this argument would count the same term twice. This explains the explicit nonzero rank hypothesis in Lean.

Still assumed is cuspidality of the factor being removed. We now have to build such a factor from the roots.

## 439 · How can an eigenvalue sum acquire that cancellation?

Given a function η on possible eigenvalues, add its values over all characteristic roots with multiplicity. Call the result β. On a block triangular matrix the two diagonal lists concatenate, so β adds across the blocks. That alone gives no reason for an average to vanish.

The inverse μ from chapter 437 supplies a correction. First multiply β by μ pointwise. Then take the Hall product with the constant U. Compare the two multiplication signs carefully.

$$
\mu*U=1,\qquad C_\eta=(\beta\cdot\mu)*U
$$

Why does the weight work? Averaging μ on the blocks gives the product of their μ values. To check this, multiply by U in each variable. Both expressions reduce to the rank-zero unit on both sides, and U is invertible. The eigenvalue sum is already independent of the off-diagonal block. So when the block formula expands this average, β contributes either from the left or from the right. The other side contains a sum of μ over stable subspaces. This is μ*U on that side. It vanishes in every positive dimension. If both sides have positive size, both contributions disappear.

In a scalar plane over the field of two elements, μ on the zero space is 1 and on each of the three lines is −1. Its value on the plane must be 2 to make the total zero. This cancellation is what the inverse encodes.

Still assumed is the block counting formula from chapter 438. We can now ask on which individual matrices the resulting function can survive.

## 440 · Where could a cuspidal function still be nonzero?

Suppose g has two distinct eigenvalues in the field on a plane. Keeping those diagonal entries fixed, any upper right entry can be removed by changing basis. The whole average therefore repeats the same value. If the average vanishes, that value must vanish too.

The proof needs this even when the eigenvalues live in a larger field. In positive rank pick an irreducible factor P of the characteristic polynomial. For large N take the stable space W shown below. It contains the portion belonging to P.

$$
W=\ker(P(g)^N)
$$

Why is W nonzero? Over the field, evaluating a polynomial z gives an invertible matrix exactly when z and the characteristic polynomial are coprime. One direction evaluates a Bézout identity. For the converse the characteristic polynomial of z(g) has invertible constant term, and composing it with z produces a multiple of the characteristic polynomial of g. Take z=P to rule out invertibility.

On W the operator P(g) is nilpotent. On the complementary image it is invertible. This separation lets a change of basis remove every off-diagonal coupling. If the cuspidal value survives, the quotient must be empty. Consequently the characteristic polynomial is a power of P.

Still assumed is a nonzero value. A single irreducible factor permits survival without guaranteeing it. We need a way to distinguish different factors.

## 441 · How can a polynomial name a character?

For an irreducible monic P of degree d with nonzero constant term, take a root x in the field of Q = qᵈ elements. Write its T-value as a rotation with exponent j. Use that exponent to define a character on units.

$$
T(x)=e^{2\pi i j/(Q-1)},\qquad \theta_x=T^j
$$

Lean chooses j before proving the equation. The choice only carries this guarantee after checking Q ≥ 2 and the root-of-unity condition. On the finite field the correspondence is reversible. The unit naming a character χ is the x whose θ restricts to χ.

Use η = θₓ in chapter 439. Keep only rank d and insert the sign. In the product below P runs through the monic irreducible factors of the squarefree label c. Choosing another root of P merely applies a power of Frobenius, which permutes the eigenvalue list in the sum.

$$
\tau_P=(-1)^d(C_{\theta_x})_d,\qquad \Xi_c=\mathop{*}_{P\mid c}\tau_P
$$

To compare factors, the μ-weighted pairing becomes an average over extension-field units acting by multiplication. Orthogonality there and the root counts give inner product one for equal factors and zero for different ones. Chapter 438 can now remove one matching factor at a time from a squarefree product. This supplies the norm calculation used in chapter 433.

Still assumed are faithfulness of T and a squarefree label c. Transporting the product to a larger field also requires a witness for the twisted norm.

## 442 · Who supplies the norm witness?

Return to chapter 431. A rule saying how a character behaves at a twisted root would be useless at an element with no such root. In a finite commutative algebra the construction needs a fixed unit x to be a norm. For an action σ of period p write

$$
N(z)=z\,\sigma(z)\cdots\sigma^{p-1}(z)
$$

Work in the finite group H of units congruent to one modulo m. The map z ↦ z/σ(z) has the fixed units as its kernel and lands in the norm-one units by telescoping. Hilbert 90 gives the reverse inclusion, with the congruence preserved. Counting then gives

$$
|\ker N|=\frac{|H|}{|H^\sigma|},\qquad |\mathrm{im}\,N|=|H^\sigma|
$$

Every norm is fixed. Equal sizes now give every fixed unit a preimage. In the actual coset construction the algebra is built from a cyclic group and the level is 1, so the congruence imposes no restriction. Fixed invertible matrices also have to come from the smaller field. Both their entries and the entries of their inverses are fixed.

Still assumed are the hypotheses on σ, including the trace-one condition modulo m and the restriction on shorter powers. The matrix version solves cσ(k)=k. The finite unit count is the part used for this witness.

## 443 · How does a finite field identity reach a local operator?

The finite lift from chapter 434 provides one character S with two jobs. Its restriction to the ordinary matrix group upstairs gives the new label. Its values on a Frobenius coset compare with the old label downstairs. The local transfer theorem needs functions on matrices over completions.

On integral invertible matrices reduce the entries, apply the finite function and conjugate the complex value. Extend by zero outside that group. For a matrix a upstairs let b be its reduction. Reduction changes the field symmetry σ into residue Frobenius φ. Semidirect multiplication gives

$$
\begin{gathered}(b,\varphi)^m=(\overline{N_m(a)},\varphi^m)\\N_m(a)=a\,\sigma(a)\cdots\sigma^{m-1}(a)\end{gathered}
$$

For m equal to the extension degree the second coordinate disappears. Also, replacing b by x⁻¹bφ(x) is ordinary conjugacy of the pair. A class function on the larger group therefore has precisely the invariance the twisted comparison needs.

Matching the integral subgroups supplies compatible support and roots for the comparison. Within the support the power identity allows the finite descent rule to compare the values. Outside it the zero extensions agree.

Still assumed are the local matching data for the integral subgroups and a prime-degree step inert at this place. Equality of test values leaves a separate question about nonzero forms.

## 444 · Why does a transferred form retain the new label?

Downstairs we know the test bΞ acts nontrivially on f. Transfer requires a nonzero trace on a relevant invariant space containing f. If the trace vanished, the finite character pairing would be zero. For a genuine character that forces the whole test operator to vanish there, contradicting chapter 436.

The transfer theorem now gives a nonzero eigenform x in the image of the coset operator a. But the desired upstairs label tests x with another operator b, built from the restriction of S. Why should b see an output of a?

In every representation block where b vanishes, a vanishes too. Indeed the restriction records every constituent on which the coset trace can contribute. The group algebra calculation converts this containment into a factorisation for some c.

$$
a=cba,\qquad x=ay\ \Longrightarrow\ x=cbx
$$

Thus bx=0 would force x=0. This is why the two parts of the common lift need to come from the same character. There is no need for b to act as the identity on x.

Still assumed is the weak base change theorem for matching functions. Here the step has a unique place of full residue degree above the chosen one. Both places split over their respective real subfields. The character μ is trivial on the local Artin image, and the upper field contains a primitive 5040th root of unity. We have transported the label. To finish chapter 435 we must decide how far to transport it.

## 445 · When can the label be read without changing fields?

Write the full polynomial as a squarefree part c of degree d and extra blocks named by units xₗ. The distinctness test uses each extra name once. The final polynomial instead uses its prescribed block size tₗ.

$$
\begin{gathered}c\prod_l(X-x_l)\ \text{separable}\\D=c\prod_l(X-x_l)^{t_l}\end{gathered}
$$

For the level-one argument assume every root x of c satisfies the equation below. This puts every root in the residue field.

$$
x^{q-1}=1
$$

Each root names a character by chapter 441. Its rank-one label is a determinant character. Chapter 430 turns the nonzero test into a sorted eigenvector with those unit characters once each and the extra characters repeated according to block size.

To compare with inertia, choose a local unit u whose Artin symbol gives the class of σ. The tame symbol identifies its residue with the reduced rotation raised to (qᵍ−1)/(q−1). Substituting this in the character formula cancels that ratio in the exponent and gives

$$
\chi(\bar u)=T(x_\chi)^a
$$

At g=1 this rewrites the sorted eigencharacter polynomial as exactly Qₐ from chapter 435. The earlier local comparison supplies the annihilation equation, finite type and the prescribed jumps. Sorting may move a name to another position. The product only needs the count.

Still assumed are the Artin and sorted eigencharacter comparisons. A root outside the residue field cannot yet play the role of a unit name.

## 446 · How far must the residue field grow?

A degree-two irreducible factor needs a quadratic field and a degree-three factor needs a cubic field. Both split over the extension of degree six. The proof wants a single safe level even before it knows how c factors.

Each root x of c has minimal degree e between 1 and d. It is nonzero because c has nonzero constant term. Its field has qᵉ elements. Since e divides d!, we get

$$
x^{q^e-1}=1\quad\Longrightarrow\quad x^{q^{d!}-1}=1
$$

The extra names already belong to the ground field, so their multiplicities never enter d!. Even d=0 gives level one.

For a level pg with p prime, the source uses an unramified local character of order p, trivial on units and nontrivial on a uniformiser. A global existence theorem supplies a field step where this place stays inert. The new residue size is qᵖ. Thus

$$
(q^p)^g-1=q^{pg}-1
$$

The same powering test now has smaller level. Because the step is unramified, the uniformiser still works and inertia fixes the new field. A compatible tower of residue maps keeps the very same exponent a.

Still assumed is existence of the global step at the split place. Keeping the exponent does not by itself transport an eigenform.

## 447 · Why does the answer upstairs apply downstairs?

Start one prime step with the same σ and a as in chapter 446. Apply chapter 434 to c and transport each extra character by mapping its name through the residue inclusion j. The lift respects Hall products, so the entire test travels together. A separate lift to itself certifies the original test is a genuine character.

Now chapter 444 supplies a new eigenform with the transported label and weak base change. The source obtains an attached representation upstairs from spherical compatibility. Apply the induction hypothesis there at the smaller level. The polynomial is still the one we want because the coefficient map gives

$$
D'=j(D),\qquad \mathrm{Roots}_K(D')=\mathrm{Roots}_K(D)
$$

Both lists are taken in the same field K with multiplicities. The common exponent gives the same Qₐ. We still need permission to descend its equation for this σ.

Lean checks membership in the step kernel with two proofs. Inertia kills the symmetrised character by unramifiedness. The original global character μ is trivial on the local Artin image. This gives the second kernel condition on the decomposition group containing σ. Keep μ separate from the local character η of chapter 446, which was nontrivial on a uniformiser. The descent theorem now carries back finite type, the jumps and the polynomial equation.

Still assumed are spherical attachment and descent for weak base change. The result so far has all three conclusions inside a conditional statement.

## 448 · Why must one actual inertia element be exhibited?

Chapter 447 proved a conditional. For each σ and a, let E mean that this pair has the required tame exponent. Write F for finite type, J for the jumps of the weight and K for the polynomial condition. Away from ℓ, finite type means inertia has finite image. Above ℓ, it asks for potential crystallinity. The jumps record how many times each Hodge–Tate weight occurs. Only K depends on the pair among the conclusions.

$$
\forall \sigma,a,\quad E(\sigma,a)\Rightarrow F\land J\land K(\sigma,a)
$$

If no pair qualifies, the entire statement is true even when F is false. This really occurs as a logical possibility in the induction. At level zero the definition requires the impossible condition 0 ≠ 0, so that branch closes immediately.

At the actual level d! the proof constructs an inertia element with exponent one using a primitive rotation and a suitable power of the tame generator. Apply the conditional to that witness once for F and J. Keep it for every qualifying pair to get the last clause.

$$
F\land J\land\bigl(\forall\sigma,a,\ E(\sigma,a)\Rightarrow K(\sigma,a)\bigr)
$$

Return to chapter 251. At a chosen place the caller uses finite type and jumps directly and keeps the polynomial restriction for the representation type. At a twist place another caller chooses an exponent for each inertia element and uses the allowed roots to obtain a quadratic constraint. Neither use requires equality of characteristic polynomials.

Still assumed are the local and global inputs named along the way. This accounts for the label compatibility call in the arithmetic argument. It leaves the overall claim about zeros open.
