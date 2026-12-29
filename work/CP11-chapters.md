## 64 · Why multiplying the single volumes misses a factor

Chapter 63 measured one lift on its good forms. Chapter 7 needs the whole sequence on the target forms. If the arrows were square matrices acting on the very same space, the determinant of a product would settle this immediately. The single lifts from Wⱼ to Vⱼ in chapter 63 cannot even be composed with each other. The actual chain runs through a different sequence of growing spaces Y₀ through Yₘ. The next arrow acts on the image of the previous one. Which directions reached it matters.

Try the simplest case. One arrow sends a number x to the vector (x, 0). The next stretches horizontally by 2 and vertically by 3. The chain stretches lengths by 2 and squared lengths by 4. Send x vertically instead. The first arrow still preserves lengths, the second is unchanged, and the answer is now 9. We need information about how the arrows fit together.
$$
(BA)^*(BA)=A^*(B^*B)A.
$$
The middle operator is tested on the image of A. The proof finds that information by comparing two ways around each square in a triangular array of lifts. It produces one correction for each pair of stages. With three stages these are the pairs (1,2), (1,3) and (2,3). Write Pᵢⱼ for the factor from one pair. The quotient of the two stage characters and the twist power both depend on j − i.
$$
\prod_{1\le i<j\le m}P_{ij}=\prod_{h=1}^{m-1} P_{1,1+h}^{\,m-h}.
$$
This regrouping is a way to read the formula. The Lean product runs over pairs. An equal factor occurs again every time another square supplies it. For m = 4 we have three adjacent pairs, two at distance two and one at distance three.

Here is the destination. Write Z for det(Θ*Θ), the squared volume factor of the whole chain, Zⱼ for the single-lift quantity from chapter 63 at the j-th twist power, d for the target dimension and N for the product of the residue field sizes at twist places. For one integer e shared by all twists the proof obtains
$$
\frac{Z(\vartheta)}{Z(1)}=\left(N^{e/2}\prod_{i<j}P_{ij}(\vartheta)\right)^d\prod_{j=1}^m\frac{Z_j(\vartheta)}{Z_j(1)}.
$$
Chapter 7 needs this equation upside down. Chapters 65–67 identify the single-lift factors. Chapters 68–70 derive the pair corrections. Chapters 71–72 put them together and show why inverting the equation fits the height budget.

Still assumed are the common data and the construction of the spaces. The two-dimensional example illustrates the obstacle. It does not derive the special character factors.

## 65 · Run a lift backwards by pairing

Imagine a form Ξ as a list of vectors, one at each class of points. A measurement at a point gives a linear functional. To turn a list of such measurements into a vector you must know the inner product. In an orthonormal basis the coordinates are easy. In the weight representation they come with a Gram matrix G.

At fixed points g and h let bᵢ be the value of conjKernel on the i-th basis vector. The source builds one vector K from these numbers. With an inner product conjugate linear in its first argument, the two conjugations in the next identity locate the complex phases exactly.
$$
K=G^{-1}\overline b,\qquad \langle v,K\rangle_G=\overline v^{\,T}GK=\overline{\sum_i v_i b_i}.
$$
The Gram matrix is positive definite, so this inverse exists. The transformation laws for K let h vary to give a form K(g,·). Pair it with a form Ξ in the larger space. The class sum, with each term divided by its stabilizer order, is the normalized descent at g.
$$
(\mathcal D\Xi)(g)=\langle K(g,\cdot),\Xi\rangle.
$$
There is a particularly useful way to probe a single class. The source constructs an integral matrix A with prescribed independent columns at the chosen places and distinct selected rows at the twist places. A point form supported at the class of hA gives an exact evaluation. Its normalization accounts for the class weights.
$$
\langle\operatorname{pointForm}(v),\phi\rangle=\langle v,\phi(hA)\rangle_G.
$$
Moving A into the finite datum turns the descent of that point form into a conjugated kernel. This is how the proof can design tests with prescribed local behavior.

Let T be the single lift on forms of the required principal level. To move T across the pairing, first convert the class sum to the Petersson product. This costs a level index times the weight dimension. Swapping the kernel arguments and conjugating gives the reversed lift. Its normalization as a descent absorbs that same factor. The integral formula is derived later. The proof checks that the descent belongs to the required level and identifies it with the adjoint T*. Consequently
$$
\mathcal D\Xi=0\quad\Longleftrightarrow\quad \langle Ty,\Xi\rangle=0\quad\text{for every input }y.
$$
The reverse implication uses every y. Once the descent is known to lie in the input space, take y equal to the descent. Its squared norm must be zero. This turns a condition on a function into the geometric exclusion used in chapter 61.

Still assumed are the representation and integration identities for the theta kernel, positivity of the weight pairing and the background theory of forms. An adjoint sends a measurement backwards. It need not undo a lift.

## 66 · Which unwanted directions must a test avoid?

At a split place w away from the level, two tests select candidates for the lift space Z. They must lie in the image of the central projector E and be killed by a specific Hecke polynomial operator A at w. Imagine that both tests also pass a direction perpendicular to all actual lifts. That direction can imitate a lift under these tests. The proof calls it a false lift.
$$
F_w=\operatorname{im}E\cap\ker A_w\cap Z^\perp.
$$
This is an intersection. Being killed by A alone is insufficient. The definition asks for orthogonality to the intersection at every eligible w. For the test forms in chapter 61 the last space is the descent kernel, with the prescribed projector attached to X − 1. Integrality is required at every embedding over the test prime. For the projection in chapter 63 the last space is the orthogonal complement of the good-lift image.

Why worry about projection? Projecting orthogonally decreases length for the inner product used to define that projection. The proof measures the result at other field automorphisms σ as well. A fixed projection can increase length for a different inner product. Take the ordinary projection onto the first coordinate in the plane, and measure a vector by
$$
\|(u,v)\|_s^2=(u+sv)^2+v^2.
$$
For s = 2 the vector (2,−1) has squared length 1. Its projection (2,0) has squared length 4. The example uses a general change of metric to expose the missing inference.

Now assume Z lies in the selected image and kernel for one eligible w. The source uses adjoint laws for E and A. A vector perpendicular to the following sum would lie in the false-lift space. Taking orthogonal complements again puts any eligible y in the sum.
$$
y=z+x,\qquad z\in Z,\quad x\in\ker E+\operatorname{im}A_w.
$$
The projector is self-adjoint. At the σ pairing the adjoint Hecke polynomial uses the conjugate place and parameter σ⁻¹(conj(σX)), where X is its original input. It commutes with the original operator. These facts make both pieces of x orthogonal to Z at every σ. At the original pairing this identifies z as the projection of y. At each conjugate pairing the cross term still vanishes. Pythagoras gives the uniform estimate needed in chapter 63.
$$
\|\operatorname{pr}_Z y\|_\sigma^2=\|z\|_\sigma^2\le\|z\|_\sigma^2+\|x\|_\sigma^2=\|y\|_\sigma^2.
$$
There is a separate arithmetic issue. FitTwists requires a single logarithmic allowance γℓ at each prime for two bounds. A map Λ clears the good-space projection on eligible inputs integral at ι. Its determinant bound uses d = dim Z, equal to the target dimension by injectivity and the dimension comparison. For each main pair, the two projected tests on the character line must also satisfy a pairing bound G as in chapter 61.
$$
|\iota(\det\Lambda)|_\ell\ge e^{-dr\gamma_\ell},\qquad |\iota(G)|_\ell\le e^{\gamma_\ell}.
$$
For each stage j choose γ before the embeddings, so its sum over every finite set of primes is at most B = errorUnit/(mk). The allowance is already logarithmic. The separate definition DenominatorLe in TestedForms also tests pairings of cleared outputs against all forms integral above ℓ. These definitions have different conclusions.

Still assumed are the character and Hecke identities behind the adjoints and the existence of a family satisfying the arithmetic bounds. The ordinary contraction theorem by itself gives no such family.

## 67 · What one stage contributes

Apply the adjoint immediately after the lift. Its effect on a pair of inputs measures exactly how the lift changes their inner product. In the source this operator is a constant times the Rallis operator Rⱼ, a weighted sum of translations indexed by cosets. Its coefficients come from the vacuum vector of the representation.
$$
\langle T_j x,T_j y\rangle=\langle x,T_j^*T_j y\rangle,\qquad T_j^*T_j=A_j c_Q R_j.
$$
Aⱼ is nonzero and independent of the tame twist. Both Rⱼ and the explicit factor c_Q may change with it. To see why this split is possible, look at the squared size of the finite function defining the lift. At a chosen place the inclusion matrix alone contributes. At a twist place the character disappears in absolute square, leaving a test for an invertible r by r block. Each of the t remaining rows is free.

Over a field of size q the first column of an invertible matrix can be any nonzero vector. The second must avoid the line of the first. Continue by avoiding the span already filled. Then account for the free entries.
$$
\#\mathrm{GL}_r(\mathbf F_q)=\prod_{a=0}^{r-1}(q^r-q^a),\qquad \#\text{ contributing matrices}=\#\mathrm{GL}_r(\mathbf F_q)\,q^{tr}.
$$
The count gives the finite mass after division by the matrix count and the chosen level index. The proof also checks the support and invariance conditions called sharpness here. With target rank greater than twice the source rank, they let the Rallis formula detect every nonzero input at the prescribed level, giving injectivity. This use of sharpness concerns a level and a matrix coefficient. Chapter 52 used the same word for attaining a derivative estimate.

Combining the mass with the target level index and extracting the fixed chosen factors leaves the following dependence on the twist places Q.
$$
c_Q=N^{rt}\prod_{w\in Q}\prod_{i=t+1}^{t+r}(1-q_w^{-i}),\qquad N=\prod_{w\in Q}q_w.
$$
For an m-fold twist each power from 1 through m stays nontrivial at all its twist places. Thus each of the m stages sees the same Q. This will let c_Q cancel exactly against the chain contribution.

Still assumed are the Rallis inner product theorem with its rank and level hypotheses, the vacuum coefficient identities and the underlying series theory. The source separately identifies the series on the good forms needed for determinants.

## 68 · The triangle of intervals

Give the m stages consecutive numbers. At position (i,n) keep a common starting space and the n blocks numbered i+1 through i+n. For n = 0 this is a copy of the starting space with signs adjusted. The copies preserve the inner product. An arrow a appends a block on the right. A transposed lift δ removes the block on the left and moves to the next row.
$$
a:(i,n)\to(i,n+1),\qquad \delta:(i,n+1)\to(i+1,n).
$$
Start with blocks [2,3]. Append 4 and remove 2, or remove 2 and append 4. Both paths arrive at [3,4]. The relation between the two outputs includes weights and a scalar. Nonvanishing needs a separate argument. This square compares stage 2 with stage 4. In general the two ends are i+1 and i+n+2.
$$
w_n\,a\delta=\frac{w_{n+2}}{\overline\beta}\,\delta a.
$$
Composition is read right to left. The weights wₙ count invertible matrices over the residue ring at that column. The function β depends on the square and the twist. Chapter 69 explains the correction. Chapter 70 checks when we can actually divide by β.

The source has two triangles. The flag false chooses the twisted chain, with blocks of size t. The other triangle starts with one extra line and has blocks of size t−1. The basic square and injectivity arguments cover both. The additional estimates for the square constants used here are supplied for the twisted one.

A descent δ is chosen at the first edge of each row to give the required adjoint pairing on the copies of the base space. If jᵢ denotes the embedding of that space into row i, the vector that starts the shortened chain is specified by
$$
j_{i+1}x'=\delta a\,j_i x,\qquad \langle x',y\rangle=\langle a j_i x,a j_i y\rangle.
$$
The first lift uses a point datum, the indicator of an inclusion matrix. Its sharpness and the strict inequality between the target rank and twice the source rank allow the Rallis formula to prove injectivity there. The source also checks that the vector represented by this pairing has the right level. If x′ is zero, set y = x. Then the first lift has zero norm, so x is zero. This local implication will prove injectivity of a whole row.

Still assumed are the space and character data of the grid, the existence of the required harmonic polynomials and the underlying Rallis and exchange theorems. Equality of the two destination intervals alone would give no equality of maps.

## 69 · Why the square has a correction

The square has a finite part. One route uses columns of an invertible matrix k, the other uses complementary rows of its inverse. These are tied together because the corresponding off-diagonal block of the identity is zero. The source compares functions supported on such columns and rows. When the inputs come from the same k, the weights must match with a determinant character χ.
$$
\Phi(\mathrm{lastRows}(k^{-1}))=\chi(\det k)\,\Psi(\mathrm{firstCols}(k)).
$$
SquareLaw asks for transformation rules and a sum identity for every matched pair. That condition is stronger than checking one favorite pair of weights. The finite argument uses it to compare two sums with explicit group orders. At the next column a weight p is extended to a bigger block matrix. The lower blocks must be 0 and I. The upper right block s is free.
$$
\operatorname{next}(p)\begin{pmatrix}\eta&s\\0&I\end{pmatrix}=\frac{p(-\eta)}{\#\{s\}}.
$$
This division averages over shears. Each permitted s gives the same comparison because the shear has determinant one. Forgetting the divisor would multiply the contribution by the number of free blocks. Starting with the adjoint datum of chapter 68 and applying this extension recursively makes the descent on one square fit its neighbor.

A second identity handles adjoints. Reverse the left pair and use the Fourier transform of the conjugated datum. For a primitive additive character ψ the transform of the extension before conjugation is
$$
\widehat{\operatorname{next}(p)}\begin{pmatrix}A&B\\C&D\end{pmatrix}=\mathbf1_{C=0}\,\widehat p(-A)\,\psi(\operatorname{tr}D).
$$
Indeed the trace in the exponent is tr(Aη) + tr(Cs) + tr(D). Averaging over s removes every nontrivial character. Primitivity ensures that every nonzero C gives a nontrivial character of s. The other corner still carries a phase. A determinant Gauss sum with a primitive multiplicative character handles it. For the final finite Fourier comparison, with block sizes u and v and finite ring R, the constant satisfies
$$
|\gamma|^2\,|R|^{v(v+2u)}=1.
$$
The Gauss sum supplies the v² in the exponent. The free block count contributes 2uv after squaring. The comparison uses the inverse of the intermediate constant. A translation compensates for the shift when reversing the lift. Moving it through the pairing contributes a phase of absolute value one. A second pairing identity converts the reversed lift back to a descent, without inverting an unproved scalar.

Why is there only one Hecke correction? For the forward square the exchange identity supplies a scalar κ₀/c. The weighted formula in chapter 68 uses β equal to the conjugate of c/κ₀. The rank difference t supplies an L-value product with t evaluation points in the squared size of c. Moduli rewrites it relative to its untwisted value. The square of the ratio appears together with a power of the modulus.
$$
|\beta(\vartheta)|^2=C_1 N(\vartheta)^{t^2}P_{ij}(\vartheta)^2.
$$
In the reversed square the two middle ranks agree. There are zero evaluation points, so the corresponding product is 1. The phase and the finite Fourier correction still enter.

What does the proof remember about these scalars? Its predicate HasAbsUpToNormPower relates a function c to a real function F if there are fixed C and integer k with
$$
|c(\vartheta)|^2=C\,N(\vartheta)^k F(\vartheta)^2.
$$
So when the source records F = 1, the scalar can still vary with N. Even C = 0 is allowed at this stage. The relation multiplies by multiplying constants and adding exponents. The forward square records F = Pᵢⱼ. The additional adjoint square records F = 1. This is why each pair contributes only one copy of its Hecke factor in the norm calculation.

Still assumed are the matched-sum exchange theorem for the kernels and the matrix Gauss sum. The source checks primitivity of the multiplicative character using a nonzero residue and the Chinese remainder theorem.

## 70 · Remove one stage without losing a term

Let Xᵢ,ₙ be the first n arrows of row i, multiplying arrow number k by wₖ starting at k = 0. Picture the top row as a long string of rightward arrows. Move one descent past them using the squares in chapter 68. Each move adds a factor, so β below denotes the product along this row. In the following identities the row embeddings are understood.
$$
X_{i+1,n}x'=\frac{w_{n+1}}{w_1w_0\overline\beta}\,\delta X_{i,n+1}x,\qquad x'=\delta a x.
$$
There is a subtle order to the proof. Lean interprets division by zero as zero. First suppose the long chain kills x. The right side is zero regardless of β. The shortened chain kills x′, and induction forces x′ = 0. The first-edge argument in chapter 68 now gives x = 0. This proves injectivity without canceling β.

Only now suppose the base space has a nonzero vector x. If β vanished, the displayed identity would kill x′ even for this x. Injectivity and the first-edge argument would give x = 0 again, a contradiction. Thus β is nonzero whenever cancellation matters. If every vector is zero, the pairing identity holds directly.

Write Gᵢ,ₙ(x,y) for the inner product of the two weighted chains. The adjoint relation moves the last arrow on the y side to a descent on the x side. Substituting the first displayed identity gives
$$
G_{i,n+1}(x,y)=\kappa\beta\,\frac{w_0w_1w_n}{w_{n+1}}\,G_{i+1,n}(x',y).
$$
The first slot of the pairing conjugates its scalar. This changes the conjugate of β back into β. The adjoint constant κ contributes no additional pair ratio in the sense of chapter 69.

The shorter pairing already carries w₀w₁ⁿ/wₙ. The first-edge formula pays one factor w₀ when replacing the pairing against x′ by the next Rallis operator acting on the other input. The cancellation is
$$
\frac{w_0w_1w_n}{w_{n+1}}\frac{w_0w_1^n}{w_n}\frac1{w_0}=\frac{w_0w_1^{n+1}}{w_{n+1}}.
$$
Each row contributes all pairs with its own first stage and a later stage. The next row accounts for pairs starting one step later. The operators on the remaining input occur in the order R₁(R₂(⋯Rₘ y)). No interchange of these operators is needed.

Still assumed are the triangle and modulus relations just studied, the nonzero group orders and the first-arrow norm identity. The induction is abstract in the spaces and uses the first-edge result only on the embedded base.

## 71 · Cancel the level factors before taking volumes

The weighted chain X and the chain Θ used for algebraic forms are measured with different inner products. Let H be the number of matrices of size (r+t) by r over the level residue ring. The point datum contributes a divisor H in each first-edge formula. After m steps chapter 70 gives
$$
\langle Xx,Xy\rangle=\kappa\,\frac{w_0w_1^m}{w_m H^m}\,\langle x,R_1\cdots R_m y\rangle.
$$
Here κ collects the row constants and its recorded factor is the product over pairs. Changing to the class sum inner product multiplies by a fixed weight dimension and the index of the last level. To count this index the source counts block triangular matrices. The diagonal blocks are invertible, and the free off-diagonal entries supply powers of field sizes. Write δ for gramFactor here and I for the index.
$$
I=C_0 N^l\,\delta^m\frac{w_m}{w_0w_1^m},\qquad \frac{\delta}{H}=\mathrm{chosenFactor}\cdot c_Q.
$$
The w factors cancel. The chosen places and the weight dimension contribute fixed numbers. What remains is the same c_Q from chapter 67 once per stage, a scalar c carrying the pair dependence, and the ordered product of operators.
$$
\Theta^*\Theta=c(\vartheta)c_Q^m R_1\cdots R_m.
$$
We still need care with c. If c(1) is nonzero, divide the squared-size formula by its value at the trivial twist and take the nonnegative square root. All Pᵢⱼ are nonnegative and equal one there. The integer exponent becomes a half-integer exponent. If c(1) is zero, every untwisted output has zero norm. By injectivity the target space itself is zero. The operator identity then allows a new scalar with the required size. This is a separate case in NormOfChain.

The Rallis operators of the single lifts originally act on different spaces. An imported theorem identifies their determinants on the corresponding good forms with those on the common target. Write d for this shared dimension, distinct from the weight dimension in the level conversion. Now both calculations contain exactly the same factors.
$$
Z(\vartheta)=(c(\vartheta)c_Q^m)^d\prod_j\det R_j,\qquad Z_j(\vartheta)=(A_jc_Q)^d\det R_j.
$$
Factor out the nonzero Aⱼ. The proof can rearrange the product directly, without dividing by individual operator determinants. The Gram determinants are squared volumes, so taking absolute values preserves them and removes scalar phases. Dividing by the trivial-twist identity removes the last fixed constant. This proves the formula in chapter 64.

Still assumed are the identification of the Rallis determinants across spaces, the common dimensions and the earlier construction of the chain at the last level. The determinant argument does not identify the underlying spaces point by point.

## 72 · Put the correction into the volume budget

A pair i < j has gap h = j − i. The untwisted characters form a geometric progression, so their quotient depends only on h. Its weight is minus h times the weight gap. Its tame part is nontrivial precisely at the chosen places. This gives a ramified critical pair at point t. The factor Pᵢⱼ multiplies the absolute L-value ratios at all lower points from 1 to t, with twist ϑ to power h.
$$
P_{ij}(\vartheta)=\prod_{z=1}^t R_{h,z}(\vartheta^h).
$$
This R with two indices means the ratio of chapter 57, defined using partial L-values. It is distinct from the Rallis operators in chapter 71. At z = 1 the definition of the ratio still applies. The rank 2z length argument is unnecessary here. Small ratios are an explicit hypothesis for ramified pairs.

Write S for the scalar N to the power e/2 times the product of the Pᵢⱼ. Invert the equation in chapter 64 to return to the direction required for restoring the original volume.
$$
\frac{Z(1)}{Z(\vartheta)}=S(\vartheta)^{-d}\prod_{j=1}^m\frac{Z_j(1)}{Z_j(\vartheta)}.
$$
At the prime of the embedding, N is a unit by coprimality. Its rational power is also a unit. For example the square of the local size of N to the power e/2 is the local size of N to the integer power e, which is one. Chapter 56 measures only the multiplier at infinity, so no ordinary size cost for this varying unit is added.

Each inverse ratio costs at most x₁. There are exactly m(m−1)/2 pairs. Lean takes the simpler upper bound m² and then uses the parameter inequality m²tx₁ ≤ b. Raising the scalar to the dimension costs at most db.
$$
\operatorname{HeightLe}(m^2t x_1,S^{-1})\quad\Longrightarrow\quad\operatorname{HeightLe}(db,S^{-d}).
$$
Let D denote directionAmount as in chapter 62 and L = fa log⁴ b. Each single lift costs at most d(L/m − kD) by chapter 63. Summing m such bounds and the scalar cost gives
$$
db+md(L/m-kD)=d(b+L-mkD).
$$
The term mkD is mainAmount. This is the volume allowance in chapter 7. There the cost for completing the basis contributes up to another db. Absorbing both copies using b ≤ L yields the familiar lower restriction for n independent vectors meeting the dimension threshold, with index allowance Δ and log covolume ceiling c.
$$
d(\mathrm{mainAmount}-3L)\le c+2\Delta.
$$
LongForms invokes a family existence theorem. The same family supplies the small ratios for the extra scalar and the conditions for all m single-lift bounds. Chapter 66 unpacks those conditions.

Still assumed are the existence of that family compatible with the lattice conditions, the auxiliary spanning and index arguments, the parameter inequalities and the imported analytic inputs identified above. This closes the passage from one lift to the chain under those hypotheses. The full conclusion about zeros still depends on the other parts of the study.
