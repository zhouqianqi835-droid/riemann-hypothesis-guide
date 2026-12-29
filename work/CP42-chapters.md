## 467 · What must survive when only the traces converge?

A trace is the sum of diagonal entries. Chapter 459 approximated one form by combinations of special forms and aimed to build a representation R for the original form. We can add their traces. Adding their matrices with the same coefficients would rarely give a group action.

Take the group with two elements. Its nonidentity element s squares to the identity. In dimension one we can send s to 1 or −1. Averaging gives a candidate T with

$$
T(1)=1,\quad T(s)=0,\quad T(s)^2\ne T(1)
$$

Here the missing information is already visible in a single product. In larger ranks we must preserve every polynomial identity shared by traces of that rank. The source first arranges simultaneous control of products. It then proves that the identities suffice to construct matrices.

Even after that, chapter 465 needs local weights and equations on those matrices. We will return to the stronger local requirements once we have a representation.

Still assumed are the approximating special forms from chapter 458 and their associated representations.

## 468 · How can we keep an error from growing?

The forms have vector values that change under a change of representative. Measuring raw coordinates could therefore give different answers for the same geometric input. The source first undoes the weight action at g in the ℓ-adic coordinates and takes the largest absolute value. Schematically the gauge is

$$
\|\rho_\kappa(g^{-1})\,\iota(\xi)\|_\infty
$$

Right multiplication by a matrix integral and invertible above ℓ leaves this size unchanged. Its action in the weight representation has integral entries. Every new coordinate is a sum of integral multiples of old ones, so the ultrametric triangle inequality bounds its size by the old maximum. Apply the same argument to the inverse for equality.

The earlier archimedean calculation in chapter 54 needed a different estimate for the same kind of weight action, using a Gram matrix and sizes of minors. The present approximation uses the ℓ-adic bound. Chapter 459 separately checks the normalised Hecke operators act as contractions on its model.

Still assumed is the integrality of the weight matrices and the contraction result for the particular operators. A random linear operator can amplify an error.

## 469 · Why choose one evaluation point before all the tests?

Choose a point z where the target f is nonzero and normalise f(z)=1. At precision ε approximate f by a finite sum of special vectors yᵢ. Apply a contracting operator A for which all these vectors and f are eigenvectors. Evaluation at z gives

$$
\left|\lambda_A-\sum_i c_i\lambda_{A,i}\right|\le\varepsilon
$$

Here cᵢ absorbs the original scalar and the value yᵢ(z). The critical point is the order of choices. Choose one approximation at each positive precision. Then vary A among contractions with f and every chosen vector as simultaneous eigenvectors.

Products of these operators are still contractions with the same eigenvectors. Each product multiplies the eigenvalues term by term. The proof closes this family of paired readings under limits. It calls the result an approximating monoid. A monomial in several readings is now one more product to test.

In particular the approximation to a product uses the sum of matched products. Multiplying two approximate sums by hand would create extra cross terms. Chapter 467 showed the risk.

Still assumed are uniform approximation of the target vector and the simultaneous eigenvector conditions.

## 470 · Why does the candidate obey every trace identity?

Fix a group element g. Consider paired readings approaching it in the sense of chapter 450. Each special coordinate approaches the trace of its own representation at g. At a fixed accuracy there are only finitely many coordinates in the approximating sum. The sum therefore has a limit.

The target coordinate is uniformly close to such sums to any requested accuracy. It is Cauchy and eventually lies in a complete set. Its limit defines T(g). Closedness keeps the resulting tuple of T(g) and all the special traces inside the family of chapter 469.

For any polynomial B involving finitely many group elements we can now use the product tests. Write Tᵢ for the special traces, with the list and weights varying with ε.

$$
B(T)=\lim_{\varepsilon\to0}\sum_i c_i B(T_i)
$$

If every rank n trace satisfies B=0, every term on the right is zero. The limit therefore satisfies that same equation. The proof also gets continuity from uniform convergence of continuous trace combinations.

Still assumed is a nonempty limiting process at each g and completeness where the first readings land. It remains to turn a function obeying identities into a representation.

## 471 · How does an infinite group give a finite algebra?

Allow formal finite linear combinations of group elements. This is the group algebra. Extend T by linearity to t. We can test an element x against another element y by multiplying them before measuring the trace.

$$
I=\{x:\ t(xy)=0\text{ for all }y\}
$$

Because a trace reads xy and yx equally, an invisible element stays invisible after multiplication on either side. The same identity holds for t by chapter 470. We may identify two elements whenever their difference belongs to I. The resulting quotient A retains all the trace tests.

For actual n by n matrices, the linear measurements M ↦ tr(BM) live in a space of dimension n². Every determinant of a table of these measurements of size n²+1 must vanish. Expanding the determinant gives an identity just in traces of products, so it also vanishes for t.

If A had more than n² independent directions, the tests that separate them would produce a nonzero determinant of that forbidden size. Thus A is finite dimensional.

Still assumed is the transfer of polynomial identities to finite linear combinations. We need to show that this algebra carries an ordinary trace with nonnegative multiplicities.

## 472 · What forces the multiplicities to be whole numbers?

Suppose x²=λx in the quotient. Every positive power of x then reduces to a scalar multiple of x. Newton identities express the elementary symmetric functions of eigenvalues through traces of powers. For n eigenvalues the one of order n+1 vanishes identically.

After replacing the higher powers using x²=λx, the resulting trace identity becomes

$$
\prod_{j=0}^{n}\bigl(t(x)-j\lambda\bigr)=0
$$

For an idempotent, x²=x. Its trace must therefore be one of 0,1,…,n. For a square-zero element the same formula forces trace zero.

Now if xgx=0 for every group element g in the quotient, then each xg squares to zero. All its traces vanish and chapter 471 forces x=0. In particular a two-sided ideal whose products are all zero must itself be zero. Individual nilpotent matrices may still exist.

Still assumed are characteristic zero and the rank n trace identities. These two consequences are what the block construction needs.

## 473 · How do we turn the counts into matrices?

Over the algebraically closed coefficient field the structure theorem for finite-dimensional semisimple algebras writes the quotient as a product of matrix algebras. In a block of size d, write Eᵢⱼ for the matrix with a single 1 at position (i,j).

Moving one factor around inside a trace gives t(Eᵢᵢ)=t(Eⱼⱼ) by comparing EᵢⱼEⱼᵢ with EⱼᵢEᵢⱼ. The same rule makes every off-diagonal unit have trace zero. Thus our measurement on that whole block is the ordinary trace times a single count c.

$$
t(A)=\sum_i c_i\operatorname{tr}(A_i),\qquad \sum_i c_i d_i=n
$$

Chapter 472 gives nonnegative integers for the cᵢ. The second equation evaluates at the identity. Repeat the i-th block cᵢ times down the diagonal. Group elements are units, so the resulting matrices are invertible and multiply correctly. Their trace is T.

This also explains the subtraction in chapter 464. A negative count on a block would require an extra character from each list to see the very same primitive diagonal unit. Both characters would then read the same entry on every group element, contrary to disjointness.

Still assumed are the algebra structure theorem and the given trace identities. We have constructed matrices. We still need continuity.

## 474 · How can traces determine individual entries?

The representation from chapter 473 has a nondegenerate trace pairing on the span of its image. For any matrix M in this span, testing against every R(g) detects whether M vanishes.

$$
\bigl[\forall g,\ \operatorname{tr}(MR(g))=0\bigr]\Rightarrow M=0
$$

On a finite-dimensional space, linear tests with no common invisible direction span the dual. Each entry can therefore be written as a fixed linear combination of these tests. When M=R(h) the reading is T(hg), a translate of a continuous function. Every entry is continuous.

The same pairing explains the overlap argument in chapter 461. On the normal restrictions the trace condition persists. Factoring the pair through a common block algebra lets equal traces identify equal multiplicities. An invertible change of basis then matches the actions.

Still assumed is nondegeneracy on the relevant span. Scalar continuity alone would not justify this recovery. This completes the trace existence step of chapter 459.

## 475 · Can all the group matrices fit in one coefficient ring?

One matrix has finitely many entries. A compact group may have infinitely many matrices. The proof needs one basis and one finite extension in which every matrix has integral entries.

First consider the family of linear forms obtained by reading all rows of all the group matrices. A choice of basis adapted to this compact family makes every entry of the conjugated action have norm at most one. The group law matters because translating a row test by another group element stays in the family.

For the field bound, a countable dense family of values gives countably many candidate coefficient rings using finite subsets. Why do the finite subsets suffice? Every automorphism over ℚℓ fixing the dense values fixes their closure by continuity. The fixed field description puts every entry in the field generated by those values, so each uses only finitely many generators. Consequently the closed sets of group elements landing in the candidate rings cover the group. Baire’s theorem gives one with interior. Compactness then gives finitely many translates covering the group. Enlarge the ring to include the inverse translating matrices as well.

$$
P^{-1}R(g)P\in\mathrm{GL}_n(\mathcal O)
$$

This is the lattice used later. Conjugation leaves the characteristic polynomial unchanged. For finitely many approximating representations we can now take the image of the integral group algebra in their product. It is finitely generated as a module, even though its underlying set need not be finite.

Still assumed are continuity and compactness. The choice of integral basis can depend on the representation.

## 476 · What stays fixed when the coefficient ring grows?

Let π be a uniformiser, one step of divisibility in the chosen ring. A finite module of length d has qᵈ elements if the residue field has size q. But the number of steps in ℓ itself can change under ramification. Normalise by assigning ℓ valuation one.

$$
x=u\pi^d\quad\Longrightarrow\quad v_\ell(x)=d\,v_\ell(\pi)
$$

This explains the rescaling in the determinant estimate of chapter 260. In ramification degree e, one π step counts as 1/e. Vanishing modulo every power is stronger than vanishing at one fixed precision. In a separated ring the only element divisible by every power of π is zero.

A separate quantifier involving coefficient fields appeared in chapter 56. If one complex number has bounded ℓ-adic size under every field identification with the algebraic closure of the ℓ-adics, it is algebraic over the rationals. If it were transcendental, evaluation of rational polynomials would embed the same countable ring at that number and at a transcendental target of arbitrarily large norm. An extension theorem would then match the two evaluations, violating the bound.

Still assumed is the universal bound for this last argument. The local trace construction can work with a fixed identification.

## 477 · How does a scalar limit prove a matrix is zero?

Suppose each approximating action satisfies a polynomial equation at s. Let the proposed limit matrix be M=P(R(s)). Taking its trace once would be too weak. Multiply on the right by R(g) for every g before taking traces.

$$
\operatorname{tr}(MR(g))=\sum_j b_j T(s^jg)
$$

If all approximants use the same coefficients bⱼ, this is the limit of combinations of zero readings. The actual theorem permits varying coefficients. It requires uniform convergence of the corresponding coefficient-weighted traces for each j, with one common degree bound. Separate averages of coefficients and traces would not give those products.

The source proves a more flexible statement with integral group algebra inputs that can vary at each stage, provided the target combination is always M. Uniform control handles this variation. Now every translated trace of M is zero, so the pairing in chapter 474 gives M=0.

Still assumed is that M belongs to the image span and the pairing is nondegenerate there. This handles the matrix equation away from ℓ. At ℓ the action on periods requires more work.

## 478 · How do small traces force a matrix to be small?

Write T for the image of the integral group algebra in the target representation. Chapter 475 made this a finite free module over the ℓ-adic integers. For each k we want the matrix of an error to lie in ℓᵏT.

Map each element t of T to the function g ↦ tr(tR(g)). Only zero maps to the zero function. The part of T outside ℓᵏT is compact and its image stays a positive distance from zero. Hence for each k some tolerance ε works in the following implication.

$$
\sup_g|\operatorname{tr}(tR(g))|\le\varepsilon\ \Longrightarrow\ t\in\ell^kT
$$

Choose an approximating family at that precision. If an integral group algebra element y acts by zero on every member, then yg does too for every g. Uniform trace control gives the displayed inequality for its target image. Thus the family detects the target modulo ℓᵏ.

Keep all families chosen through stage k together. Their common kernel can only shrink as k grows. This makes the successive tests compatible.

Still assumed are compactness and nondegeneracy. The tolerance can depend on k. The argument gives no formula for it.

## 479 · What is being tested in the period construction?

In chapter 452 geometric objects were probed by their points over rings. The local files use several kinds of ring. An elementary example of the distinction is the equation (X−a)(X−b)=0. Over a domain every root equals a or b. In a product of two fields one can choose a in one component and b in the other.

The source calls a ring absolutely integrally closed if every monic polynomial of positive degree has a root. Factoring off one root at a time explains a lifting lemma when the target is a domain. The more general test rings in the cohomology file also require reducedness and allow comparison of divisibility after a partition by an idempotent.

$$
e^2=e,\qquad a\mid eb,\quad b\mid(1-e)a
$$

The cohomology construction uses functors on rings. A crystalline test algebra is required to be complete for powers of p and to have injective multiplication by p. A p-adic test instead uses a nonempty family of valuation rings with specified properties and a map to their product. Here p denotes the local prime.

This distinction explains the coefficient settings in the comparison theory. The fixed-vector limit below starts from a period matrix theorem. These definitions alone do not prove that theorem.

Still assumed is the geometric comparison supplying the period data. Return to the approximation in chapter 478 for the next deduction.

## 480 · Why must the denominator be chosen first?

Crystallinity asks for enough invariant vectors after extending scalars to a period ring. Here A is the integral period ring Amax and B is Colmez’s Bmax, where certain denominators become invertible. TraceLimit explicitly leaves the comparison with Fontaine’s Bcris outside this formalization. The claim here is about invariants spanning after extension to Bmax. Imagine invariant columns collected into a matrix U.

The local theorem assumes either a finite set of stages or one common jump list for the approximating family. This gives a uniform bound on their weights. A common Tate twist shifts the relevant range into an interval from 0 to h.

The period bound chooses a single element δ of A, invertible in B, before choosing any crystalline lattice with jumps in that interval. For every such lattice there are matrices satisfying

$$
UU'=\delta I
$$

Thus δ times each basis vector is a combination of invariant columns over A. This avoids choosing an inverse with uncontrolled denominators at each stage. For comparison, multiplying by ℓᵏ modulo ℓᵏ would erase any vector, so evidence obtained after that varying multiplication could be empty.

Still assumed is the period matrix and radius argument producing δ. The bound controls every finite stage. Passing that control to the limit takes a separate proof.

## 481 · How do incompatible lists give compatible coordinates?

At stage k write the scaled vector as a finite combination of vectors fixed in the stage image. A later stage may give another expression entirely. Project both expressions to the earlier stage. Injectivity after extending scalars identifies the resulting tensors. This is stronger than simply knowing that the two sums agree after multiplication.

Read one coordinate s of the coefficients in an adic basis. Call the resulting combination Uₛ(k) and the target map Q. Its target is now N = A ⊗ T over the p-adic integers, with T the lattice from chapter 478 and p = ℓ. The earlier stage kills the difference of the two readings. The kernel estimate from chapter 478 extended to these tensors gives

$$
Q(U_s(m))-Q(U_s(k))\in p^kN,\qquad m\ge k
$$

These are compatible approximations. Completeness supplies a limit for each coordinate. Fixedness follows because its failure would be visible at some finite precision. The proof also checks saturation, so divisibility by powers of p cannot create a spurious invariant.

A span argument reassembles the coordinates. It places δ times the required vector in the span of the target invariants. Now δ is invertible over B. Passing from the group algebra image to the vectors of the representation gives crystallinity, and the common twist is undone.

Still assumed are injectivity of the finite-stage period maps, completeness and the uniform bound. This proves good behaviour at ℓ. We have yet to count the individual jumps.

## 482 · How can a trace count the jumps?

In a basis displaying the weights, mark each position of weight w by one and every other position by zero. This diagonal matrix is a projector. Conjugate it by the change of basis W. Its trace is still the number of marked positions.

$$
m_w=\operatorname{tr}(W E_w W^{-1})
$$

For a finite family the source realises each such multiplicity by a finite combination of trace readings after applying the coefficient embedding. The samples are integral group algebra elements lifting a basis of a common quotient. They can be sums of group elements. Both samples and coefficients may vary with the stage. The coefficients have size at most one apart from a common factor controlled by the period bound.

Uniform convergence of the traces now works even for these changing sample points. In the ultrametric estimate the number of terms does not multiply the error. The same combinations of jump counts converge to the target count.

Lean keeps one implication explicit. To obtain a requested relation on counts, the caller must show that the given relations on the input counts and this convergence imply the output relation. Chapter 453 needed occurrence, while chapter 465 uses a subtraction of counts.

Still assumed are the period projector bound and the appropriate implication on counts. No rounded estimate of a multiplicity is used.

## 483 · How does the polynomial reach the period action?

For a symmetry and a matching Weil exponent, the local condition tests a polynomial on an action involving Frobenius on periods. The action lives in a larger coefficient space. Chapter 477 only handles combinations of group algebra actions on ordinary matrices.

The proof first uses the common period multiplier and a power of ℓ to clear denominators for the finitely many powers in the polynomial. The integral period tensors inject into the larger period space. Consequently the approximating tensors vanish and the target tensor is independent of stage. This is exactly the fixed target needed in chapter 477. Each integral coordinate now gives a group algebra relation. The bound on degrees and uniform convergence of coefficient-weighted traces let chapter 477 pass that relation to the target.

Why can we recombine the answers? A tensor Z here only uses a finite number of vectors in its second factor. Their span is free because that factor is torsion free over a principal ideal domain. Write Z in a basis of the span.

$$
Z=\sum_j u_j\otimes v_j
$$

If every separating coordinate f gives zero, independence forces every f(uⱼ) to vanish. Thus each uⱼ vanishes. Cancel the common multipliers in the larger ring. This proves the period equation and completes the local trace argument used in chapter 465.

Still assumed are the Weil pair condition and the uniform estimates on the traces multiplied by the polynomial coefficients. Ordinary coefficient convergence alone would leave a gap.

## 484 · What does a character change?

A character assigns a nonzero scalar to each group element, compatibly with multiplication. Twisting multiplies each matrix by that scalar. For an ordinary matrix M and a fixed scalar c, the same polynomial test has two descriptions.

$$
Q(cM)=(Q(cX))(M)
$$

Read the hypothesis on the right first. If the old action is killed by the substituted polynomial and the character action is killed by X−c, then the twisted action is killed by Q. For the period action, the second hypothesis supplies the scalar on the character factor. The local twist lemma also combines finite type and goodness when both factors have the corresponding property.

Weights behave additively. Write n(τ) for the exponent of the algebraic character at the embedding τ. Its avatar, the corresponding ℓ-adic character, must have jump −n(τ) in these conventions. Every occurrence of a jump v moves with its multiplicity.

$$
v\longmapsto v-n(\tau)
$$

This sign matters when the larger list is split back into the desired jumps and the extra characters in chapter 465. The shift and the scalar test both depend on knowing precisely which character was used.

Still assumed is that the avatar has the stated local properties. Matching a complex character to its ℓ-adic action at the chosen place takes another argument.

## 485 · Where does the character comparison come from?

Rank one is odd. At a split place w the proof can use the earlier odd-rank construction from chapter 461. It chooses a rank-one eigenform whose character θ₁ agrees in infinity type with θ at every embedding inducing w. Splitting keeps the conjugate requirements apart. In dimension one the determinant reads the action itself.

$$
\theta=\theta_1\cdot(\theta/\theta_1)
$$

The quotient has type zero above w. This local condition is weaker than being the trivial character. Local reciprocity now identifies its values on the relevant symmetries. The group of unit ideles used for inertia is compact and the character kernel is open, so finitely many cosets suffice. Finite inertia image gives the zero jump. Chapter 484 puts the two factors back together.

For a general w under the field hypotheses, chapter 460 supplies a step to a field where the chosen place is split. The decomposition group fixes that field. This keeps the residue size unchanged and lets the proof lift the very symmetry being tested. Taking the local norm brings its character input back down.

Only now does the all-ranks calculation use this comparison for the extra characters. The order is odd rank, character comparison, then removal of extra terms. That closes the local question left by chapter 465.

Still assumed are the CM field and primitive root hypotheses of this step, the rank-one eigenform construction and the preceding odd-rank theorem.

## 486 · Which lists of scalars act integrally?

Group together the forms belonging to the same system of eigenvalues. On each such space x the operator attached to a list t multiplies by the scalar t(x), transported back to the complex numbers. The decomposition into these spaces allows us to define the operator on every form of the chosen level.

Integral forms satisfy a further condition. Evaluate at every allowed point whose components above ℓ are integral. Every coordinate, transported to the ℓ-adic field, must lie in its valuation ring. Call the integral submodule L. The Hecke algebra here is defined by a preservation test.

$$
\mathbb T=\{t:T_t(L)\subseteq L\}
$$

For an analogy, take integer pairs with a ≡ b modulo 3. Scaling the first coordinate by u and the second by v preserves this set exactly when u ≡ v modulo 3, for integers u and v. Necessity follows by testing (1,1). Sufficiency follows by reducing both outputs modulo 3. The individual scalars can be integral while their combination fails.

The actual preservation test is closed under limits. For a fixed form, point and coordinate the output is a finite linear combination of the t(x) with fixed coefficients. Each valuation bound defines a closed set. Intersect them all.

Still assumed are the decomposition of the space of forms and the specified base level. The congruence modulo 3 illustrates a possible coupling only.

## 487 · How do auxiliary places act on the same forms?

At each Taylor–Wiles place j we keep track of a Frobenius element and a residue field of size qⱼ. The places must be distinct even up to conjugation. A common modulus m divides each qⱼ−1. Here m is a power of ℓ. The stabilizer multiple c in chapter 488 is chosen separately. Being off the base level also requires the right eigenvalues there, as well as avoiding the old places, their conjugates and ℓ.

Imposing principal level means asking for invariance under elements reducing to the identity there. A residue matrix acts by lifting it and translating away from the old places. Two lifts differ by a symmetry already fixing the form. Thus one gets an action of a product of finite groups. Being fixed by the entire product recovers the old level inside this space.

A local operator A preserves each system x, on which the Hecke action is scalar. This is why the order can be exchanged on their sum.

$$
A(T_t f)=T_t(Af)
$$

There is a second restriction in chapter 292. Before applying a polynomial in a double-coset operator, the preceding operator must send every input into the space fixed by a particular subgroup, the pro-p Iwahori. The weighted sum in that argument supplies exactly this condition. Commutation alone would leave it unproved.

Still assumed are the place data, the off-level hypotheses and the image condition for that polynomial construction.

## 488 · How much does averaging really cost?

Let Δ be a finite group embedded in the residue group. The base level came with an integer c divisible by the orders of its class stabilizers, the symmetries that leave a class unchanged. The proof wants weights whose sum is c for each point q and whose labels shift correctly when the point moves.

Allow moves in the standard level whose reductions belong to the embedded subgroup Δ. Within each resulting orbit choose one reference point. There can be several ways of moving q to it, because a stabilizer can act afterwards. Reduce the full standard-level stabilizer at the reference point and pull its image back to Δ. The admissible labels form a coset of that subgroup. Write h for its size.

$$
\sum_{d\in\Delta}u(q,d)=h\cdot(c/h)=c
$$

Give each of those h labels weight c/h and every other label weight zero. Why is this integer division exact? Injectivity into the residue group and the divisibility of image orders show that h divides the stabilizer order, which divides c. Choosing the same reference point throughout the orbit makes the weights shift with the labels.

The example uses six labels and a subgroup of order two. A total of four costs two per selected label even though uniform division among six would fail.

Still assumed are the embedding and the common stabilizer multiple. How these weights act on forms remains to be checked.

## 489 · Why does the weighted sum recover the old form?

Define Ψ by multiplying a form at g by the weight of label 1 at the class of g⁻¹. This weight is a natural number. It ignores rational representatives and is unchanged by principal level. Cutting away the old components does not change any auxiliary reduction, so multiplication respects the old type as well.

Conjugating Ψ by the action ρ(d) shifts the label from 1 to d. The two translations cancel on the underlying form. At every point we have precisely the sum computed in chapter 488.

$$
\sum_{d\in\Delta}\rho(d^{-1})\Psi\rho(d)=cI
$$

Now take the full residue group and a form y from the old level. Chapter 487 says that every rightmost action fixes y. Inversion just reorders the sum. Put N equal to the sum of the group actions, called the norm here.

$$
N(\Psi y)=c\,y
$$

This is the step chapter 294 needed. It makes a controlled multiple of an old form the output of an integral sum. The same conjugation formula also works for a line stabilizer in the single-place argument and for the product in chapter 293. Keeping c visible tracks the cost even when it is divisible by ℓ.

Still assumed are the arithmetic identities used with this operator in chapters 292–294. The formula alone gives no permission to divide by c inside the integral module.
