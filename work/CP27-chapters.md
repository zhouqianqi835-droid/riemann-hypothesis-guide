## 235 · Can a trace count one kind of form?

Imagine two rooms of instruments. Each instrument gives two readings. One room contains the pairs (1,1) and (−1,−1). The other contains (1,−1) and (−1,1). The first readings agree as lists, as do the second readings. Yet only one room has an instrument giving (1,1). Multiply the readings on each instrument before summing and the totals are 2 and −2.

$$
\operatorname{tr}(XY)=\sum_i x_i y_i
$$

Here X and Y are diagonal in the same basis, with entries xᵢ and yᵢ. A joint eigensystem records the readings together. In this part of the proof each reading comes from a Hecke operator, a sum of translations. The multiplicity we want is the dimension of the space of good forms that give a specified set of readings. The word good refers to a selection by finite group representations, explained in chapters 243–244.

The plan is to build a test P that gives one on the desired joint eigenspace and zero on every other one. In a basis adapted to this splitting its diagonal is a list of ones and zeros. Its trace counts the ones.

$$
\operatorname{tr}P=\dim\operatorname{im}P
$$

Why can we compare that trace on two spaces? Chapter 234 had two entry conditions for the finite test. It had to have zero sums along certain shears at one place and a simple zero after reduction at another specified place. Our desired test has no obvious reason to satisfy either.

Chapters 236–241 remove the simple zero requirement by temporarily changing the space. Chapters 242–244 supply the zero sums by choosing good forms. Chapters 245–246 construct one P for the two spaces together. The last two chapters follow a second use of these traces back to the volume calculation of chapter 64.

Still assumed are the common field and parameter, both gap conditions and the other global hypotheses in chapter 234. Different vector spaces can have the same dimension without any particular identification of their vectors.

## 236 · Change the level without losing the old space

Take a level K, the subgroup whose translations fix all the forms under consideration. Let a be a finite linear combination of translations preserving that condition in every representation. Suppose the test a ∗ 1_K already has the zero sums at a split place w. A split place lets the proof work with ordinary invertible matrices in one local coordinate, with a paired coordinate at the conjugate place.

Find another split place v away from w and its conjugate. There are infinitely many candidates. Openness of K ensures it contains the full local integral group at all but finitely many places. Each of the finitely many translations in a is integral with integral inverse outside another finite set. We can require both conditions at the same v.

Let J be the subgroup of local integral invertible matrices preserving one chosen line after reduction at v. Replace K by the smaller group K′ imposing this extra condition. Fewer symmetries to satisfy means more vectors are allowed. Write B for the enlarged space and B₀ for the original one.

$$
\begin{gathered}K'\subseteq K,\qquad B_0\subseteq B\\ B_0\xrightarrow{\ i\ } B\xrightarrow{\ m\ }B_0\\ mi=I,\quad e=im,\quad e^2=e\end{gathered}
$$

Here i includes the old vectors. The map m averages over lifts of all invertible matrices of the residue field. Two lifts differ by an element acting trivially on these vectors of level K′. The average is fixed by the whole local integral group, and it fixes every old vector. Thus e projects onto the old space.

Remove the components at v and its conjugate from each translation in a and call the resulting action on B the operator A. On B₀ the deleted part already acts trivially. This step uses preservation of level for every representation, since the argument also applies a to the representation with the local action removed. The local operators at v now commute with A. If T is the old action, Ai = iT. Cyclicity of trace for rectangular maps gives

$$
\operatorname{tr}_B(Ae)=\operatorname{tr}_{B_0}(mAi)=\operatorname{tr}_{B_0}T.
$$

Still assumed are unitarity and finite dimension at the new level. The earlier lemma on open levels comes from covering the compact part outside an open subgroup by finitely many tests on coordinates. It gives no universal choice of v for all possible a.

## 237 · Manufacture a simple zero

At v write q for the residue field size, n for the rank and π for a uniformiser, a generator of the maximal ideal in the local ring. Put the chosen line first. Take t = diag(π,1,…,1), which is invertible over the local field. Define R to be the sum of translations by one representative of each coset gJ in JtJ. This is the raising operator T⁺ in the source.

A matrix in J reduces to a block upper triangular matrix with a nonzero first diagonal entry and an invertible lower diagonal block. A matrix in JtJ therefore reduces to this shape with D invertible.

$$
\begin{gathered}\overline g=\begin{pmatrix}0&*\\0&D\end{pmatrix}\\ \det(XI-\overline g)=X\det(XI-D)\end{gathered}
$$

The second factor is nonzero at X = 0. Multiplying two such reduced matrices multiplies their D blocks, so the same argument works for every positive power of R. Right multiplication by J also preserves the shape. This last fact matters because convolution with the indicator of K′ fills out whole cosets. Power zero would permit the identity, which lacks the required root.

What happened to the shear sums at w? Removing the v part of a and cutting the level multiplies the old test by the indicator that the v component belongs to J. Right translations at w leave this indicator unchanged. Every shear sum is therefore the old zero sum or a sum of zeros. Left convolution preserves that property by linearity.

Use at least one copy of the modified a to keep the shear cancellation, and at least one R to force the simple zero. The other factors act by left convolution. Chapter 234 now gives the same numbers on the two enlarged spaces for every pair of positive integers j,k.

$$
M_{jk}=\operatorname{tr}_B(A^j R^k),\qquad j,k\ge1
$$

Still assumed are the conditions for choosing v in chapter 236. The desired expression is tr(Ae). We still have to recover that from the Mⱼₖ, which contain no visible e.

## 238 · Count lines and hyperplanes

Introduce L, the lowering operator formed just like R with t⁻¹ in place of t. On the space B of vectors fixed at the new level, unitarity makes L the adjoint R*. Inverting the double coset exchanges the two operators. The proof checks the coset counts on both sides because each coset carries weight one.

Write u for the first basis vector over the residue field. A hyperplane avoiding u has a unique defining linear form ξ normalised by ξ(u) = 1. A line outside the coordinate hyperplane has one generator with first coordinate one. Both choices therefore have qⁿ⁻¹ possibilities. The source represents them by replacing one row or column of the identity and lifting to integral matrices. Conjugating by t exchanges the relevant stabilisers.

For y in B let y[z] be the translate taking u to the nonzero vector z after reduction. It depends only on the line of z since y is fixed by J. In particular y[au] = y for a ≠ 0. In the product RL the factors t and t⁻¹ meet and cancel. The row change turns the condition on the first coordinate into ξ(z) = 1. The result is a concrete double sum.

$$
RLy=\sum_{\xi(u)=1}\ \sum_{\xi(z)=1} y[z]
$$

Fix z and count its occurrences. If z = u there is only one independent equation on ξ, so there are qⁿ⁻¹ solutions. For another multiple of u the equations conflict. Off the line, u and z are independent, leaving qⁿ⁻² solutions. This is the entire count behind the operator identity.

$$
RLy=q^{n-2}\left(y+\sum_{z\ne0}y[z]\right)
$$

Check the coefficient of y. Inside the parentheses the line already supplies q−1 copies from its nonzero vectors. The extra y brings that count to q, and the outside factor brings it to qⁿ⁻¹.

Still assumed are the double coset parametrisations and the checked adjoint normalisation. The count distinguishes individual vectors before gathering those that give the same translation.

## 239 · Read a dimension from a determinant

The sum of all y[z] is unchanged by the integral group, which permutes the nonzero residue vectors. Averaging this sum does nothing. But each term separately averages to ey, since translating before averaging leaves the mean unchanged. There are qⁿ−1 terms. Chapter 238 now gives the line relation.

$$
\begin{gathered}RR^*=d(I+ce)\\ d=q^{n-2},\qquad c=q^n-1\end{gathered}
$$

Let b be the dimension of B and r the dimension of the image of e. An idempotent is the identity on its image and zero on its kernel. These spaces sum directly to B, so I + ce has r eigenvalues 1+c and b−r eigenvalues one. Taking determinants gives

$$
|\det R|^2=d^b(1+c)^r.
$$

There are two payoffs. First, d > 0 and c > 0 imply R is invertible. Second, if we know the characteristic polynomial of R, its degree gives b and its constant term gives the determinant up to sign. Now r is uniquely determined because 1+c > 1.

We need this argument separately on pieces of B. The operator A commutes with R and R* because they work at different places. The displayed relation expresses e in terms of RR*, so A also commutes with e. Every generalised eigenspace of A is preserved by all three. The adjoint pairing still holds when both vectors are restricted to that space.

Still assumed are the same constants d,c for the two spaces and the relation in chapter 238. If c were zero the determinant would contain no information about r.

## 240 · Recover what positive powers can see

Fix k and let j vary in the mixed traces of chapter 237. Decompose B into generalised eigenspaces Bα of A. On Bα, A is αI plus a nilpotent N, meaning some power of N vanishes. The operator R commutes with N there. Each term containing a positive power of N in the expansion of AʲRᵏ is then nilpotent and has trace zero.

$$
\begin{gathered}M_{jk}=\sum_\alpha\alpha^j b_{\alpha,k}\\ b_{\alpha,k}=\operatorname{tr}_{B_\alpha}(R^k)\end{gathered}
$$

For two distinct nonzero eigenvalues 2 and 3, the first two readings are 2b₂ + 3b₃ and 4b₂ + 9b₃. Subtract twice the first from the second to get 3b₃. Then recover b₂. The proof uses the same uniqueness for any finite set of distinct eigenvalues.

More precisely, Lean uses linear independence of the functions j ↦ αʲ on nonnegative integers. Each preserves addition as multiplication. To use that result when our readings start at power one, move one α into the coefficient. We recover αbα,ₖ and can divide by α exactly when it is nonzero. Use the union of the two spectra, assigning a missing block trace zero.

Now fix a nonzero α and vary k. We know all positive power traces of R on Bα. Apply the same independence argument to R. Each coefficient is now a generalised eigenspace dimension. This time no zero eigenvalue is missing, because chapter 239 proved R invertible on the block. We obtain the whole characteristic polynomial there.

Still assumed are finite dimensionality over the complex numbers and commutation. No diagonalisation of A was needed. A zero eigenvalue of A remains invisible, a limitation the next step must respect.

## 241 · Return to the original trace

For each α ≠ 0 the two restricted characteristic polynomials from chapter 240 agree. The determinant calculation of chapter 239 therefore gives the same rank rα of e on Bα. The product Ae is easy to trace on that block. Write A = αI + N again. Since e commutes with N, the product Ne is nilpotent and its trace vanishes.

$$
\operatorname{tr}_B(Ae)=\sum_{\alpha\ne0}\alpha r_\alpha
$$

This explains why the missing block was harmless. A zero eigenvalue may have any multiplicity in the enlarged space. Even a large nilpotent block contributes zero to this particular trace.

By chapter 236 the sum is exactly the trace on the original level. Thus we have proved equality of the original traces using a family of comparisons on a different level. We never had to claim that the original test had a simple zero.

$$
\operatorname{tr}_{B_0}T=\operatorname{tr}_{B'_0}T'
$$

Still assumed are the shared hypotheses of chapter 234 except for the simple zero requirement. The test must preserve level in every representation and still have the right shear sums at a split place. We next construct tests for which both demands hold.

## 242 · What does the shear test actually ask?

We return to the condition at w in chapter 228. Pick a nonempty proper set of coordinates. Let E be projection onto them and Z any matrix over the residue field. In coordinates with the chosen ones first, E Z(I−E) keeps just the upper right rectangle.

$$
\begin{gathered}U_Z=I+EZ(I-E)\\ U_ZU_W=U_{Z+W},\qquad U_Z^{-1}=U_{-Z}\end{gathered}
$$

The two rectangles multiply to zero because (I−E)E = 0. This also explains a trick in chapter 228. Suppose g has a polynomial projector p(g) onto the chosen coordinates, with Ep(g) = p(g) and p(g)E = E. If x differs from g by an upper right rectangle, then D = p(x)−p(g) is another such rectangle. To see this, g preserves the chosen subspace, so multiplying a rectangle on either side by g leaves it in that rectangle space. Expand the polynomial difference.

Commuting each polynomial with its own matrix gives gD − Dx = x−g. Indeed, with Z = x−g, the right side of that calculation is p(g)Z − Zp(g) − ZD. The three products are Z, zero and zero. Thus (I+D)x = g(I+D), giving the conjugating shear used earlier.

For the test function φ the actual condition ranges over every choice of coordinates, every invertible residue matrix t, every left starting point g and every choice of integral lifts of the matrices U_Z t. Write a tilde for a lift inserted at w.

$$
\sum_Z\varphi(g\,\widetilde{U_Zt})=0
$$

The sum runs over whole matrices Z even though many give the same rectangle. Every rectangle has equally many preimages. With a fixed lift for each rectangle, this repeats the sum a common positive number of times. The actual requirement is stronger. Even matrices giving the same rectangle may be assigned different lifts. To obtain the translates in chapter 228 the proof chooses one lifted shear for each matrix parameter, then multiplies all of them on the right by an arbitrary integral invertible matrix k. The residue matrix t is the reduction of k. The same family of shears works for every k.

Still assumed are the availability of the local lifts and the split place embedding. A zero sum at just one starting point would fall short. We need a representation theoretic reason why all the translates vanish.

## 243 · Turn a polynomial label into a projector

At each chosen place work in the finite group G = GLₙ(k) over the residue field k. A label c is a monic squarefree polynomial of degree n with nonzero constant term. It indexes a class function χ_c from Green’s character theory. This label has a different job from the characteristic polynomial in chapter 222. It selects a representation of a finite group.

The source builds χ_c from the irreducible factors of c. In an inner product a factor can be moved to the other side as an operation that removes the matching factor there and gives zero if it is missing. Squarefreeness prevents a repeated choice. Repeating this comparison gives orthonormality for labels of the same degree.

$$
\frac1{|G|}\sum_{g\in G}\overline{\chi_c(g)}\chi_b(g)=\mathbf1_{c=b}
$$

Why does norm one give a character? The proof first establishes that the class function is a virtual character, an integer combination of irreducible characters, via a lift built from the factors. Its squared norm is the sum of squares of those integer coefficients. One coefficient must be ±1 and the others zero. The degree estimate at the identity rules out the negative sign. Without integrality the norm argument would fail.

Use χ_c to form a weighted sum of group elements. Acting by this sum retains the component belonging to the character. The character convolution identity gives orthogonal idempotents.

$$
\begin{gathered}e_c=\frac{\chi_c(1)}{|G|}\sum_{g\in G}\overline{\chi_c(g)}\,g\\ e_ce_b=\mathbf1_{c=b}\,e_c\end{gathered}
$$

Two meanings of irreducible are easy to mix up. A valid squarefree label may factor and its character can still be irreducible. For the shear test we will require that the polynomial itself be irreducible at a chosen place. That gives a further vanishing property.

Still assumed are the Green character constructions, the lift and the identities for removing factors. LabelCharacters also proves that twisting by a determinant character scales the roots of the label. This separate identity is not needed for the next trace comparison.

## 244 · Why one place can select good forms

The principal level here requires translations to reduce to the identity at the chosen places over the two level primes. The corresponding forms carry an action of the product of finite general linear groups. For a tuple c of labels take the product of their projectors, denoted E_c. Distinct tuples differ at some place, so their product vanishes there. Summing over the designated good families gives a projector e₀.

$$
e_0=\sum_{c\ \mathrm{good}}E_c,\qquad e_0^2=e_0
$$

The good forms are its image. For each good family the proof picks a place above the first prime with a primitive polynomial. Primitivity includes irreducibility and a condition on the order of a root. Only the label conditions and irreducibility are used for the shear sum. The chosen place may depend on the family.

Here is the link to chapter 242. For an irreducible polynomial, Green’s cuspidality identity gives zero mean of χ_c on the shears U_Z. Both blocks must have positive size. In a representation with that character, averaging over the shears projects onto the vectors they all fix. Its trace is the character mean, so the projector has rank zero and is the zero operator. Multiplying this zero operator by any representation matrix still gives zero. Taking traces gives the vanishing for translated characters.

$$
\begin{gathered}P_U=\operatorname{avg}_Z\rho(U_Z),\qquad P_U=0\\ \operatorname{avg}_Z\chi_c(yU_Zt)=\operatorname{tr}(\rho(y)P_U\rho(t))=0\end{gathered}
$$

A general matrix of trace zero need not vanish. The projection property is crucial. In Lean the step uses orthogonality to the trivial representation. Conjugating and scaling gives the same cancellation for the coefficients of e_c. In the tuple all other factors are fixed during the shear sum. After lifting and convolving with the principal level indicator the test reads off these coefficients on the integral group and is zero outside it.

Let T be a spherical Hecke operator away from the chosen places, meaning it comes from one combination of translations trivial there and preserving principal level in every representation. It commutes with the lifted finite action because their places are disjoint. Thus T preserves the good forms. Left multiplication by T keeps the shear cancellation for each tuple. Both factors preserve level universally, so chapter 241 compares every term on the right below.

$$
\operatorname{tr}_{\mathrm{good}}T=\operatorname{tr}(Te_0)=\sum_{c\ \mathrm{good}}\operatorname{tr}(TE_c)
$$

On the image of e₀, Te₀ acts as T. On the kernel it vanishes. This proves the first equality and explains how we obtained equal traces for a whole algebra of operators on the good forms.

Still assumed are the defining conditions for the good families, the imported cuspidality identity, separation of the chosen places and the rank and gap inequalities supplied by the data.

## 245 · How many joint readings must we separate?

A family of Hecke operators in this proof has one common description for all the spaces. This matters because chapter 244 compares the actions of the same element. For an index x = (w,i) the operator Tₓ is the prescribed Hecke sum at a split place away from the level. At excluded places the definition assigns zero. A joint eigensystem p is a function recording all the scalar readings.

$$
B_p(V)=\bigcap_x\ker(T_x(V)-p(x)I)
$$

On a nonzero joint eigenvector an excluded coordinate must read zero. Lean uses all functions p as possible labels, even functions that never occur. Their spaces are zero. The intersection above is taken in the whole principal space, before restricting to good forms.

There are infinitely many indices x. Why can finitely many tests suffice? The principal space is finite dimensional. The relevant split Hecke operators preserve it, and the spectral theorem for the commuting normal operators gives a spanning set of joint eigenvectors. Distinct joint eigenspaces are independent. Consequently the number of nonzero spaces is bounded by the dimension.

A related calculation for smooth forms in HeckeEigenforms illustrates where finiteness can come from. A form is determined by its values at representatives of the double cosets Γ∖G/K, since its left and right transformation laws determine the other values. With finitely many classes and values in W this gives a dimension bound. At a free level the stabilisers are trivial, so the proof constructs forms supported on one class and obtains equality.

$$
\dim\mathcal F\le\#(\Gamma\backslash G/K)\dim W
$$

For a nontrivial stabiliser the chosen value has to obey a compatibility equation. Assigning arbitrary values could overcount. The free-level equality is a separate result. The joint decomposition here uses the available finite dimensionality of the principal forms and unitarity of the action.

Still assumed are the spectral theorem, stability and spherical conditions at the split places, and the level finiteness result for these parameters. One operator with a repeated eigenvalue might fail to separate two joint eigensystems.

## 246 · Build the same selector on both spaces

Fix a target eigensystem p. Take F to be the finite union of all eigensystems occurring on either principal space. For each rival d in F choose one index x at which d and p differ. The index can depend on d. This is exactly the step where Lean turns inequality of two functions into existence of a differing input.

$$
\begin{gathered}d\ne p\ \Longrightarrow\ \exists x_d,\ d(x_d)\ne p(x_d)\\ L_d=\frac{T_{x_d}-d(x_d)I}{p(x_d)-d(x_d)}\end{gathered}
$$

On the target space L_d acts by one. On the rival it acts by zero. It can do something quite different on any other eigenspace. Multiply all these factors. The source builds the product one rival at a time, checking that earlier zero values remain zero and the target value stays one.

$$
P_p=\prod_{d\in F,\ d\ne p}L_d
$$

For example take p = (1,1), with rivals (1,−1) and (−1,1). The first coordinate misses the first rival and the second misses the second. Together the two factors (I+X)/2 and (I+Y)/2 work. Choosing rivals from just one space could leave unwanted survivors in the other.

Because the joint spaces span, the image lies in the p part. This operator belongs to the algebra of chapter 244, so it preserves good forms as well. There it projects onto the intersection of the good forms with the p part. Write G_V for the good forms on V. Equality of traces becomes equality of multiplicities.

$$
\begin{gathered}\dim(G_V\cap B_p(V))=\operatorname{tr}_{G_V}P_p\\ =\operatorname{tr}_{G_{V'}}P_p=\dim(G_{V'}\cap B_p(V'))\end{gathered}
$$

If p occurs on neither space, every actual eigenspace is killed. If it is missing on just one good space, equality forces it to be missing on the other too. FitTwistsExist uses this implication backwards. Given a nonzero good vector with these readings on Wⱼ, assuming absence on Wₘ would force that vector to be zero. This proves occurrence on Wₘ without choosing a way to transport vectors. That later call is a preview.

Still assumed are the joint spanning theorem and the comparison for every member of the common algebra. The construction selects a joint eigenspace, which can have dimension greater than one.

## 247 · Can an infinite series be one Hecke operator?

The volume argument needs the determinant of an operator given by a series, called the Rallis operator. Chapter 244 compares algebra elements built from finite combinations. Why should the series qualify? The proof only needs one element that has the correct action on the two chosen spaces together.

A term is a scalar times a matrix coefficient ⟨z,γy⟩. The representative γ is trivial at the chosen places. Let K now denote the integral subgroup away from those places. Average kγ over representatives of K modulo H = K ∩ γKγ⁻¹. There are finitely many since K is compact and H is open. The resulting operator preserves K-fixed vectors because translating the average permutes the cosets. On pairs of fixed vectors the coefficient is unchanged.

$$
\langle z,k\gamma y\rangle=\langle k^{-1}z,\gamma y\rangle=\langle z,\gamma y\rangle
$$

The scalar includes the vacuum coefficient from the lift and division by the finite number N of matrices modulo the twist modulus. Thus each series term comes from a common Hecke operator. To pass to the limit, evaluate the algebra on V and V′ simultaneously. The image is a linear subspace of a finite-dimensional product of endomorphism spaces.

$$
p\longmapsto(p(V),p(V'))
$$

The source then takes all matrix coefficients of these pairs, with the prescribed scalar factors. The resulting subspace of pairs of functions is still finite dimensional and therefore closed. Partial sums belong to it. The assumed convergence for every pair of vectors gives convergence in the product topology, so the pair of sums belongs to it as well.

Recover an algebra element from that image and multiply by N to undo the normalisation. Equality of all matrix coefficients identifies the two desired operators. This constructs one common representative for the chosen pair. It gives no convergence theorem for infinite sums in the abstract Hecke algebra.

Still assumed are the convergence statements for the Rallis series, the support of its representatives, unitarity and finite dimensionality. The argument does not require finding a single representative for all pairs of spaces at once.

## 248 · Return to the dimension and the chain volume

Chapter 244 compares traces for every common Hecke operator on good forms. Taking the identity gives equality of dimensions. Taking powers of one operator gives equality of every power trace, this time including power zero. Thus even the multiplicity of the zero eigenvalue is recorded. The same power argument as in chapter 240 gives equal characteristic polynomials and hence equal determinants.

$$
\begin{gathered}\operatorname{tr}(T_V^j)=\operatorname{tr}(T_{V'}^j)\quad(j\ge0)\\ \det T_V=\det T_{V'}\end{gathered}
$$

Follow the identity case back to chapter 6. The target dimension D is defined using good forms on Y₀. It equals the dimension of good forms on Wⱼ for every lift index j. At the last index the proof bounds it by the dimension of the entire principal space there. That is where the formal degree calculation from chapter 220 enters.

Now take the common operator from chapter 247. Its restrictions to the good forms have equal determinants. In chapter 63 the squared volume of a single good lift uⱼ is computed on Wⱼ. Its adjoint product is represented in the pairing by a scalar Aⱼ times a twist factor cⱼ times the Rallis operator. Extracting the scalar raises it to the dimension. Both the dimension and the remaining determinant can now be read on Y₀.

$$
\|\det u_j\|_{\mathrm{vol}}^2=(A_jc_j)^D\det R_j(Y_0)
$$

Here the left side denotes the Gram determinant det(uⱼ* uⱼ), even for a map between spaces of different dimensions. Rⱼ denotes the restricted Rallis operator. No inverse determinant was taken. A separate argument is needed to prove nonvanishing.

This closes two earlier questions. The dimension bound and the volume formula can use different spaces because the same family of traces controls both. The finer multiplicity theorem in chapter 246 explains which joint readings occur equally often. The two calls above use the identity and determinant consequences directly. Chapter 64 still needs its own argument for composing lifts.

Still assumed are the single-lift adjoint formula, the principal dimension calculation and the global hypotheses of the trace comparison. These identities alone give no conclusion about the zeros of the zeta function.
