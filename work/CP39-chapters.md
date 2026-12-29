## 419 · After sorting, who still hears the original vector?

In chapter 418 we took a possible error x and chose a linear functional L that could detect it. Yet the local polynomial in chapter 411 required the characters to occur in order of size. Rearranging the entries of a list is easy. Keeping track of the vector and its detector is the hard part.

For a local character θᵢ, record its value on a uniformizer π and its values on units ε. The first gives the size used for sorting. The second tells us which position inertia can distinguish.

$$
a_i=\theta_i(\pi),\qquad d_i=\theta_i(\varepsilon)
$$

The proof gives two outputs. In the original order there is a detector with L(x) ≠ 0. In sorted order there is a possibly different eigenvector in the span of translates of x. This is enough because the polynomial uses every pair and the whole pairs move together.

$$
\prod_i(X-a_i d_i^b)
$$

First we finish the missing algebra from chapter 416. Chapters 422–429 then build the detector and carry it through an exchange. Chapters 430–434 explain two ways finite field characters enter this problem.

Still assumed are the local symmetry and finiteness hypotheses. Sorting the sizes alone while leaving the unit labels behind could change the polynomial.

## 420 · How does Lean recover a case outside the hypothesis?

Chapter 416 knew that every positive twist vanished. Calling the expression F(k), we want F(0). For each index the operator T and the scalar aᵢ satisfy the same polynomial q. Write ξ for the class of X after imposing that relation.

$$
\begin{gathered}q(X)=\prod_i(X-a_i)\\R=K[X]/(q),\qquad \xi=[X]\end{gathered}
$$

Think of R as a finite list of coefficients. Once a power of X reaches the degree of q, polynomial division reduces it. Since all the aᵢ are nonzero, q(0) is nonzero. The equation q(ξ) = 0 then expresses a nonzero constant as ξ times another element. So ξ is invertible.

For each factor the same polynomial r can be read at T and at aᵢ. Multiplying the first answer on the left by S and subtracting a scalar multiple of the second is a linear operation.

$$
\begin{gathered}L_i(r)=S\,r(T)-\alpha_i r(a_i)I\\L_i(\xi^k)=ST^k-\alpha_i a_i^k I\end{gathered}
$$

Still assumed is q(T) = 0. It makes evaluation independent of the representative used in R. Multiplication of several such outputs needs another step.

## 421 · Why take a tensor product for a recurrence?

If two factors depend on the same input r, multiplying the outputs usually destroys linearity. Doubling r doubles each factor and quadruples the product. Instead give each factor its own slot. The product is linear in each slot separately, so it defines one linear map L on their tensor product.

$$
\begin{gathered}y=\xi\otimes\cdots\otimes\xi\\L(y^k)=\prod_i(ST^k-\alpha_i a_i^k I)\end{gathered}
$$

The tensor product is finite dimensional and y is a unit. Its powers therefore satisfy a finite relation with a nonzero constant term. One way to see this is to take any nontrivial relation and cancel its lowest power of y.

$$
\begin{gathered}\sum_{k=0}^m c_k y^k=0,\qquad c_0\ne0\\0=\sum_k c_k L(y^k)=c_0 L(1)\end{gathered}
$$

Now all the positive terms vanish by hypothesis. Divide by c₀ to get the desired value at zero. Notice that S stayed on the left throughout. The ring version works in the subring commuting with the coefficients, without requiring ST = TS.

Still assumed are the positive tests and nonzero aᵢ. If S = 1 and T = a₁ = α₁ = 0, every positive test passes but the zero-power test gives 1.

## 422 · What survives reduction to a finite field?

Before following the local vector, recall why the earlier counting chapters used matrices over finite rings. Grouping inputs by residue turns a function constant on each class into a finite sum of indicators. In chapter 52 the denominator condition ensures that translating the vacuum produces such a sum with character values as coefficients.

$$
f(x)=\sum_T f(T)\,\mathbf1_{x\bmod\mathfrak m=T}
$$

When the residue ring is a field of size q, chapter 71 also needs to know which n by r matrices describe ordered independent columns. Fixing the subspace they span leaves a choice of basis inside it. Fixing each column removes those choices.

$$
\#\text{frames}=\prod_{i=0}^{r-1}(q^n-q^i)
$$

After i independent choices, the forbidden span has qⁱ elements. This explains both the count and why the index of the subgroup preserving a subspace must be multiplied by the number of changes of basis. Chapter 423 uses the same distinction between preserving a flag and fixing more of its coordinates.

Still assumed for the frame formula is a finite field with r at most n. The indicator expansion uses the specified modulus and integrality assumptions. These are earlier applications of the files in this reading.

## 423 · Which local changes of basis are invisible?

An integral change of basis must have an integral inverse too. A matrix over the local field belongs to the integral group exactly when its entries are integral and its determinant is a unit. For example diag(π,1) fails the second test. Reduction would erase its first column.

The file on Hermite form shows how integral row operations can confine the columns to chosen rows. Transposing the construction gives column operations that clear all columns outside a chosen set. The local proof also has a separate elimination procedure. It chooses the first pivot among entries of greatest absolute value in each reduced row and records where they occur. This yields

$$
g=u\,t\,P_\sigma k,\qquad k\in I_1.
$$

Here u is upper triangular with ones on the diagonal, t is diagonal and P is a permutation matrix. The subgroup I₁ consists of integral matrices reducing to upper triangular matrices with diagonal ones. For an I₁-fixed x the last factor disappears when acting on x.

There is a second use of this subgroup in chapter 409. If the sizes in t strictly increase, each g in I₁tI₁ can be twisted into the following form with k and the diagonal correction d in I₁.

$$
k^{-1}g\,\sigma(k)=t d
$$

For every finite range of integer powers one can meet the corresponding conjugate subgroup tests. Compactness gives a common solution. A nonzero off-diagonal entry would grow beyond the allowed bound in one direction of the powers.

Still assumed for the twisted result are continuity, valuation preservation and surjectivity on matrices. The σ in that equation acts on entries. The subscript in P denotes a permutation.

## 424 · Why is the average on the opposite side?

Write P for averaging over I₁ and Dₜ for translating by the diagonal t. A dominant t has absolute values in nondecreasing order. There are two formulas that look almost interchangeable.

$$
\begin{aligned}P D_t y&=\xi(t)y\\L(D_t Pz)&=\xi(t)L(z)\end{aligned}
$$

The first is the extra condition that makes a nonzero I₁-fixed vector y an eigenvector. The second defines an exponent functional L on arbitrary vectors z. Setting t equal to the identity in the second formula gives L(Pz) = L(z). On fixed vectors L therefore reads the first operator with the same eigenvalue. This does not require P to commute with Dₜ.

On fixed vectors the averaged operators multiply like the diagonal elements. The proof factors each element inside the intermediate average. One piece fixes the first translate and the other is absorbed by the last average. Thus we have a commuting family.

$$
\begin{gathered}U_t=P D_t\quad\text{on fixed vectors}\\ U_tU_s=U_{ts}=U_sU_t\end{gathered}
$$

Still assumed is dominance for both factors. A single equation for an exponent packs invariance and an eigenvalue rule together. A nonzero value on a particular vector needs further proof.

## 425 · How can an average avoid killing a vector?

Averages can erase information. The argument needs at least one strictly dominant s for which Uₛ is injective on fixed vectors. Build s by multiplying diagonal steps, each with π⁻¹ from one position onward and ones before that.

The calculation for a single step uses an adjacent swap W. Think of the q possible residues for an elementary shear. Averaging translates shifts all the residue parameters by the same amount for each translate. Exactly one then reduces to zero and contributes the original swapped value. For the other q−1 residues a matrix factorization gives the same contribution c under the hypotheses of the quadratic relation.

$$
q\,\varphi(WPz)=\varphi(Wz)+(q-1)c
$$

A cyclic permutation combined with the step preserves the subgroup needed to produce a fixed vector y. If the step average vanished, we would know the mean of one permutation of y vanished. Take φ itself to be the averaging map. Unit diagonals preserve vanishing, so the correction c is zero. The displayed identity then passes vanishing across a swap that removes an inversion.

Keep removing inversions until the permutation is the identity. Then Py = 0. But y is fixed, so y = 0, and undoing the invertible change gives the original vector zero. Each step is injective, hence so is their product.

Still assumed are the shear and invariance conditions in the quadratic relation. Its correction term will matter when the proof sorts the characters themselves.

## 426 · How do we find a detector for this particular vector?

Start with a nonzero I₁-fixed vector x whose diagonal unit actions give prescribed scalars. In the span of all its translates take the fixed part C. Inside C keep those same unit actions. This subspace contains x and the commuting operators preserve it, so finite-dimensional linear algebra gives a common eigenvector y.

Its eigenvalues χ(t) are initially defined on dominant diagonals. Chapter 425 gives a strictly dominant s with χ(s) nonzero. Any diagonal t becomes dominant after enough multiplication by s. This lets the proof extend the character and read off the individual θᵢ.

$$
\chi(t)=\frac{\chi(s^m t)}{\chi(s)^m}
$$

Use the invariant positive pairing B. The functionals B(w,·) with w in C form a finite-dimensional space on the fixed vectors. Evaluation at y is nonzero there since B(y,y) is positive. The dual eigenvector argument produces a nonzero w and the exponent L = B(w,·).

Suppose L(x) = 0. A permutation that L detects on x must preserve every unit label. By hypothesis such a permutation acts by a scalar on x, an impossibility. So L kills every permutation of x. Using chapter 423, large powers of s absorb the upper triangular part of each translate and make its diagonal dominant. The resulting values eventually vanish on each vector in the span.

$$
L(D_{s^m}Pw)=\chi(s)^m B(w,w)\ne0
$$

Apply the vanishing claim to Pw and get a contradiction. This gives the promised L(x) ≠ 0.

Still assumed are unitarity, finite dimension of C and scalar action by every permutation that preserves the unit characters. Having eigenvalues alone would not supply this detection argument.

## 427 · Can we swap two characters just by swapping coordinates?

Suppose two neighboring positions i and j are out of order. The torus character ξ contains both the chosen characters θᵢ and powers of the absolute value. Those powers depend on position. For the transposition w the correction is one whole ratio.

$$
\begin{gathered}\xi(t)=\prod_i\theta_i(t_i)|t_i|^{N-1-i}\\\xi_{\rm new}(t)=\xi(t\circ w)|t_i/t_j|\end{gathered}
$$

Write W for the swap acting on vectors. Try S = LWP as the new detector. For the operators Vₜ = DₜP the proof first gets the new eigenvalue rule only on the kernel of L, using induction on the gap in orders. Each step peels off one diagonal h with a single drop at the chosen positions.

How can we use that restricted rule everywhere? Feed S the difference between an operator and its predicted scalar. Since L has the old eigenvalue, the difference always lands in its kernel.

$$
\begin{gathered}L((V_h-\xi(h)I)z)=0\\L'=S\circ(V_h-\xi(h)I)\end{gathered}
$$

The products of the two V operators agree in either order after applying S by the averaging identity of chapter 424. This gives the exchanged eigenvalue rule for L′ on every vector. One danger remains. It could vanish on the very vector we need.

Still assumed are the adjacent positions, the original exponent and the local averaging identities. Constructing a functional with the right equation is only half of a successful swap.

## 428 · What stops the new detector from vanishing?

Write a and b for the neighboring values at π, with |a| strictly smaller than |b|. Let y be x with the new inverse permutation applied. If the new detector from chapter 427 vanishes there, the old eigenvalue unexpectedly reappears.

$$
S(V_h y)=\xi(h)S(y)
$$

First suppose the two unit labels differ. Comparing the actions of a distinguishing unit forces L(y) = 0. The swap and averaging lemma gives S(y) ≠ 0. Now the kernel rule and the displayed equation evaluate the same number. They force a = b, contradicting the strict inequality.

So the labels agree. If σ records the current ordering, the swap of the original positions σ(i) and σ(j) therefore acts by a scalar on x by the hypothesis of chapter 426. That gives the shear invariances needed to compute the correction in chapter 425. After removing a common nonzero factor the relation becomes

$$
q a=q b+(q-1)a
$$

The last a is essential. Subtracting its contribution gives a = qb, again impossible for |a| smaller than |b|. This proves the new detector survives. A tied pair never needs to be swapped.

Still assumed are the local symmetry conditions. The counterexample below changes only the final scalar equation. It illustrates why treating the correction as independent would invalidate this deduction.

## 429 · Does sorting give a vector or just a functional?

Repeat chapter 428 at each adjacent increase in magnitude. Each swap reduces the number of out-of-order pairs. The invariant is a functional for the current character list that detects the current inverse permutation of x. This is a stronger claim than existence of a sorted list.

$$
\begin{gathered}|a_{\sigma(0)}|\ge\cdots\ge|a_{\sigma(N-1)}|\\L_{\rm sort}(P_{\sigma^{-1}}x)\ne0\end{gathered}
$$

The permuted vector need not be fixed by I₁. Average it. The value of the sorted functional is unchanged by averaging, so its restriction to the fixed part of the cyclic span is nonzero. There it reads all the commuting operators with the sorted eigenvalues.

Finite-dimensional linear algebra now gives a nonzero common eigenvector z in that span. It need not be the averaged permuted vector. Chapter 417 uses the original detector on the alleged error and applies the local polynomial theorem to z. The span retains the global eigenform data.

The product over all positions is unchanged by simultaneous reindexing. Thus the polynomial obtained from z can be used with the original labels, where the distinguished slot still has its original meaning.

Still assumed is the attached representation in the application. This finishes the sorting input of chapter 417. The next chapters trace a separate route that starts with finite field data.

## 430 · How does a finite character specify the unit labels?

Suppose the input is a weighted sum over invertible matrices in the residue field. Combine determinant characters χₐ of prescribed block sizes mₐ by induction from block upper triangular matrices. This operation is called the Hall product. The weights are the complex conjugates of its values. Lift each residue matrix to an integral one and let it act on x. The sum must be nonzero, and the kernel of reduction must fix x.

The proof chooses blocks of the prescribed sizes and extracts a nonzero vector y in the translate span. Matrices reducing to block upper triangular form act on it by the product of the characters of the diagonal block determinants.

$$
\rho(g)y=\left(\prod_a\chi_a(\det\bar g_{aa})\right)y
$$

Upper triangular reduction with ones on the diagonal gives the fixed-vector condition. Diagonal units give the individual labels. Since the characters are distinct, a permutation preserving their values on all units stays within blocks, so it acts by a scalar as required for chapter 426.

After sorting, compose the old assignment with the same reindexing and permutation. Each label still appears exactly mₐ times even if its positions are no longer consecutive.

Still assumed are the nonzero sum, the invariant pairing and the required finite-dimensional fixed spaces. The character choices must be injectively indexed for this block argument.

## 431 · Why does a finite field comparison need a whole coset?

Chapter 430 started with characters of determinants. More general finite field data are indexed by polynomials. To move these data to a larger finite field, form a group E of pairs (g,σ) consisting of a matrix upstairs and a field symmetry. Multiplication lets the first symmetry act on the next matrix.

$$
(g,\sigma)^d=(g\sigma(g)\cdots\sigma^{d-1}(g),1)
$$

Here d is the order of σ. This is the twisted product of chapter 401 inside an ordinary group power. Fix σ and vary g. A function h descends to f when its value on every such pair whose power is the embedded γ equals f(γ).

That conditional definition could look empty if there were no roots. A root choice provides one r(γ) above σ for every γ downstairs. The construction uses a cyclic group algebra, finds a unit whose norm is its generator and evaluates that generator at the embedded γ.

The choices respect conjugation. Conjugating γ downstairs conjugates its chosen root by the embedded matrix upstairs. Conversely, if an element of the kernel H of the projection to field symmetries conjugates one selected root to another, that element must already come from downstairs. This controls how often the coset gets counted.

Still assumed are the finite field action, the fixed subgroup identification and the norm input for the group algebra. The next chapter uses the additional conjugation condition.

## 432 · Why do averages agree across different group sizes?

Write G for the downstairs group and H for the kernel from chapter 431. Choose one representative x from each left coset of the embedded G inside H. Pair it with any γ in G. Map the pair into the slice of E above σ.

$$
(x,\gamma)\longmapsto x\,r(\gamma)\,x^{-1}
$$

If two images coincide, the quotient of their representatives conjugates two chosen roots. By the extra root condition the representatives came from the same coset, so our chosen x is identical. Taking powers and using injectivity recovers γ. Both finite sets have size |H|, hence the map is onto too.

For a conjugation-invariant function the value only depends on γ. Each γ occurs equally often. In a mean over all of E, the slice occupies only one out of [E:H] parts. The index restores the missing factor.

$$
[E:H]\,\mathrm{Avg}_E(\mathbf1_\sigma h)=\mathrm{Avg}_G(f)
$$

Lean applies this to a conjugated product of two functions to compare inner products. It also applies the count to induction of class functions, which allows the proof to combine blocks.

Still assumed are descent and invariance under conjugation by the kernel. This finite counting argument is distinct from the weighted move count of chapter 407.

## 433 · Can a difference of characters become a genuine character?

A finite group character assigns to each group element the trace of its action in a representation. A virtual character permits integer combinations, including subtraction. The definition of a lift asks for a common function in each rank that gives the specified data over both fields. The coefficient type in Lean tells us whether subtraction was allowed.

The product on these families combines ranks by induction from block upper triangular matrices. Chapter 432 lets the lift respect this product. Starting with functions induced from a torus, the proof uses subtraction and recursion to improve agreement one rank at a time. Multiplying an error by a family that vanishes in rank zero pushes its first possible contribution up a rank.

For an irreducible polynomial label other than X − 1 this produces a virtual candidate Φ with the desired values on the nonidentity slices. The proof replaces its restriction on the matrix subgroup H by the desired irreducible upstairs character Y′. In prime degree p all p−1 other slices have the same fixed field. Comparing inner products gives two tests.

$$
\begin{gathered}p\|\Phi\|^2=\|\Phi|_H\|^2+p-1\\\langle Y',\Phi|_H\rangle=1+p m,\quad m\in\mathbb Z\end{gathered}
$$

The first test ensures that replacing the restriction with a norm-one character gives total norm one. The second uses a separate integral pairing. Together with Galois stability and the virtual character hypothesis, the extension theorem proves the patched function is an irreducible character.

Still assumed are the earlier character identities, including the pairings with the torus construction. Norm one alone would not justify the replacement.

## 434 · Where do the two character arguments meet?

For the finite field lift a label c is a monic squarefree polynomial with nonzero constant term and the specified degree. Split it into irreducible factors. For X − 1 use the rank-one trivial character. For every other irreducible factor apply the replacement argument of chapter 433. Multiplication assembles the answer for c.

$$
\Xi_c\ \longrightarrow\ \Xi_{c\ {\rm mapped\ to}\ k'}
$$

Here the lift uses natural number coefficients. This matters because the next application needs characters of actual representations. It combines the polynomial label with prescribed determinant characters on blocks, carrying their names through the residue field inclusion.

There are now two entry points into the local comparison. When only determinant blocks need to be treated, chapter 430 gives sorted characters directly. The more general application can use the finite field lift to move the label to a new place before continuing the argument. The linked calls show where each route enters.

Return to chapter 419. Sorting simultaneously transports the sizes and unit labels. Positive-power descent separately permits a statement about units. These are the two inputs used in chapters 416–418 to extract a scalar from a family of polynomials.

Still assumed are a faithful auxiliary character and a prime-degree finite field extension for this lift. The two links into LabelCompatibility preview the next application. That file is outside this reading.
