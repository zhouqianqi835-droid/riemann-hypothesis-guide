## 115 · Can one number account for a whole twist?

Chapter 63 compared the volumes of two lifts. It needed a single ratio to work for every pair of input vectors. If the ratio changed with the vector, we could never pull the same factor out of every column of a determinant. Where could that much uniformity come from?

Fix one stage j. A twist ϑ changes the character used in a theta sum, so it can change the phase of every term. The strategy is to build a family of measurements indexed by i. Measure at a point g. One formula, called choiceFn, has no twist in it. The other, called thirdExchangeLeftSide, uses the twist. Write them as F and T.
$$
\begin{gathered}\exists C,\ \exists(c_\vartheta)_\vartheta,\quad\forall\vartheta,\\ |c_\vartheta|^2=C/\Gamma_j(\vartheta),\\ \forall i,g,\quad c_\vartheta T_{\vartheta,i}(g)=F_i(g).\end{gathered}
$$
Imagine two scales weighing a whole tray of samples. A single conversion factor should work across the tray. Allow a new factor for each sample and even completely different readings can appear to agree. Try changing just one reading below.

What is a measurement here? A theta kernel is a weighted sum over a lattice, depending on points of two groups. Integrating it against a function on one group gives a function on the other. For definite spaces that integration can often be written as a finite weighted sum over lattice classes. Each class receives weight one divided by the size of its symmetry group.

The fixed measurement integrates a function called the carrier against another theta kernel. A choice i specifies a residue matrix Λ, a lattice class and lists of rows. The class supplies a finite evaluation point. The selected short rows from that class also set the real polynomial in the kernel. The matrix sets a finite phase.
$$
\begin{gathered}F_i(g)=\int_{[U(S)]}\phi^\circ(x)\,K_i(x,g)\,dx,\\ S\text{ has signature }(2m,m).\end{gathered}
$$
The brackets mean that rationally equivalent points count once. The two signature counts tell us how many positive and negative directions there are. Here m is the number of lifts in the chain. The new argument will replace this integral by class sums in three exchanges.

Still assumed are the underlying spaces and measures. The displayed equation by itself allows all F to vanish. Chapters 118 and 125 track why the later comparison needs another argument before it can divide.

## 116 · Which parts of the character must agree?

At a finite prime, a tame character can read the residue of a unit. Call the prime active when that local rule is nontrivial. Let P be the chosen places and Q the additional places in the twist. Write ϖ for a generator of the product of the chosen prime ideals. The proof works with the modulus below, using the same letter Q for the product of the added prime ideals.
$$
\begin{gathered}\mathfrak m=(\varpi)^2 Q,\qquad \chi'=\chi^j\vartheta,\\ \operatorname{supp}_{\rm tame}(\chi')=P\cup Q.\end{gathered}
$$
Why equality? At a chosen prime the original local character has order greater than 8m. Raising it to j with 1≤j≤m cannot kill it. The twist is trivial there. At an added prime the roles reverse. Elsewhere both are trivial. If the sets overlapped, two nontrivial phases could cancel. A general tame character is allowed to be trivial at some listed places. The stronger Twist condition is used here.

Compare chapter 108. The modulus keeps one side of each split pair. The base change in an L-value reads both sides, so it omits the conjugates too. Also, a prime occurring twice in the modulus imposes finer congruences. It still occurs just once in the set of active places.

There is a second constraint at each infinite place τ. A character has an integer weight telling us how it responds to rotation. Write κ for the lift weight at τ, D for the number of determinant factors there, and υ for the splitting character of weight one with trivial tame part. The source fixes an exponent a so that
$$
\begin{gathered}a=j+\left\lfloor\frac{t+k-1}{2}\right\rfloor,\\ D+a=\kappa,\qquad m+a-\kappa=m-D.\end{gathered}
$$
The last expression is exactly the weight required by the real matching formula. The first factor character ν″ is the lift character times υᵃ. The carrier character λ is independent of the twist. Lean proves the following identity of whole characters, a stronger condition than matching their weights alone.
$$
\nu''_\vartheta\,\upsilon^m=\chi'\lambda,\qquad \frac{\chi'\lambda}{\nu''_\vartheta}=\upsilon^m.
$$
The quotient on the right will occur inside the exchange. This explains how the twist can disappear from one kernel while it remains in another.

Still assumed are the initial choice of χ, the disjoint places and the arithmetic of the lift parameters. The order bound and the column count have different jobs. The first protects the local phases and the second fixes the infinite weight.

## 117 · How can two different determinants match?

Chapter 81 used an invertible matrix and its inverse to pair columns with complementary rows. At infinity the exchange has to pair polynomials too. Start with a one-row example. Stack a fixed row η above a variable row X.
$$
\begin{gathered}\eta=(a,b),\quad X=(u,v),\\ \det\begin{pmatrix}a&b\\u&v\end{pmatrix}=av-bu =\eta\binom{v}{-u}.\end{gathered}
$$
The column on the right annihilates X and works for every η. In higher dimension Lean fixes X first and finds a matrix Y and scalar d, common to all η. With p fixed rows and A variable rows, both of width p+A, it obtains
$$
\det\binom{\eta}{X}=d\,\det(\eta Y).
$$
A rank deficiency in X makes every stacked determinant zero. The formula allows d to be zero. It would be unsafe to cancel it. The proof uses this identity to transfer a linear combination at each X.

To see why the determinant is useful, change variables on both sides of the stack. A row transformation C acts just on X. The column transformation G acts on the whole stack. Thus
$$
\det\binom{\eta G^{\mathsf T}}{C^{\mathsf T} X G^{\mathsf T}} =\det C\,\det G\,\det\binom{\eta}{X}.
$$
Every factor contributes the same two scalars. Their exponents count the factors. On the other side the polynomial needs an extra determinant for the negative directions. At one infinite place write n for the full rank, ℓ for the number of negative directions, and D for the number of fixed matrices. Then
$$
\begin{gathered}P(X)=\prod_{q=1}^{D}\det\binom{\eta_q}{X},\\ Q(Y,Z)=\det(Z)^{D+n-2\ell}\prod_{q=1}^{D}\det(\eta_qY).\end{gathered}
$$
Here Y and Z are the positive and negative blocks of the other variables. The rank hypothesis gives n≥2ℓ+2, so the natural-number subtraction is exact. The two polynomials live on different inputs. What needs to agree is the result of applying the corresponding integration rules to them.

Still assumed are the representation laws governing these polynomials times a Gaussian. Chapter 118 explains how the proof passes from one special stack to all these stacks with the same multiplier.

## 118 · What travels through the change of polynomial?

Begin with the frame (I 0). Putting it above X leaves a single minor of X. A circle of rotations acts on the columns with two different speeds. After the compensating scalar is included, averaging removes unwanted frequencies. For an integer frequency h the basic rule is
$$
\frac1{2\pi}\int_0^{2\pi}e^{ih\theta}\,d\theta=\mathbf1_{h=0}.
$$
The source applies the circle calculation to a continuous linear functional invariant under the definite group. The result is its value on the standard stack times a number κ. The same κ works for every such functional once the starting vector is fixed. The starting match has to hold on translates of the special polynomial. Moving the group action from the vector to the argument of the functional then makes the remaining phases cancel for unitary rotations of the frame.

What if the rows in chapter 117 are arbitrary? A polynomial spanning theorem gives a finite list of rotated frames and coefficients. The key word is same. The coefficients have to work on both sides. The formula with d and Y in chapter 117 transports the expansion to the stacks. The extra negative determinant is fixed throughout.
$$
\begin{gathered}P=\sum_r b_rP_r,\quad Q=\sum_r b_rQ_r,\\ \kappa L(P_r)=L'(Q_r)\Rightarrow \kappa L(P)=L'(Q).\end{gathered}
$$
Here L and L′ mean the two linear measurement rules. If the coefficients for Q changed, linearity alone would no longer suffice. This is one place where two separate spanning statements would be too weak.

There is an important asymmetry in the final theorem. Write S for the class sum, I for the integral, and suppress the character factors absorbed into their kernels. The initial exchange from chapter 82 supplies an explicitly nonzero multiplier c₀. The change of real test adds another multiplier c′.
$$
\begin{gathered}c'S=c_0 I,\qquad |c_0|^2=A\,L_*,\\ A>0,\quad A L_*\ne0.\end{gathered}
$$
Lean divides by c₀. Now the Hecke product from chapter 82 appears downstairs. The new numerator can be zero.
$$
cS=I,\qquad c=\frac{c'}{c_0},\qquad |c|^2=\frac{|c'|^2/A}{L_*}.
$$
The constant |c′|²/A is chosen before the character. The resulting c is chosen before the test matrices, matched functions, extra character and evaluation point. A zero c would force I to vanish for all those tests. It would tell us nothing about S.

Still assumed are the spanning theorem for paired determinants and the original exchange theorem with its nonzero coefficient. The circle projection here uses a mean-value formula, density of polynomial vectors and a unitary averaging theorem. The new statement is useful in the direction displayed even before we know whether c vanishes.

## 119 · How does a finite test separate into two pieces?

At the finite places the same exchange wants matched data. Write a row matrix as (X′ X″) and a column matrix as a stack of Y′ above Y″. The double-primed X block and the single-primed Y block are square. Let χ₀ be the multiplicative character on the residue ring. Suppose B is unchanged by an invertible change of columns on the right.

The two tests are
$$
\begin{gathered}\Phi(X)=\chi_0(\det X'')\,B((X'')^{-1}X'),\\ \Psi(Y)=\chi_0(\det Y')\,B(Y'').\end{gathered}
$$
To see the hidden step, take the complementary rows and columns of chapter 81. Their product is zero. When the indicated blocks are invertible this means
$$
\begin{gathered}X'Y'+X''Y''=0\\ \Longrightarrow\quad (X'')^{-1}X'=-Y''(Y')^{-1}.\end{gathered}
$$
Right invariance removes the entire factor −(Y′)⁻¹, including the sign. The determinant weights give the match for the inverse character. If the square block has a nonunit determinant the multiplicative character returns zero. Lean can write an inverse in the formula without using an inverse law on that branch.

Where does invariance come from? Reduce the input modulo ϖ², forgetting the extra twist places. Use the additive trace phase ψ indexed by Λ and sum over all invertible changes of columns in the smaller ring.
$$
\begin{gathered}B_\Lambda(X)=\sum_{A\in G}\psi_\Lambda(\bar X A),\\ G=\mathrm{GL}_{3m}(\mathcal O/(\varpi)^2).\end{gathered}
$$
The bar here means reduction. An invertible right action just permutes the summands. This is an unnormalized sum. Try it for a single column over the field with five elements. Individual phases change, while their sum stays fixed.

The column test is now a product. For a direct sum of spaces the theta kernel splits with it. One kernel gets the determinant character on the square block. The other gets B. This puts the twist where a further exchange can remove it.

Still assumed are the finite block matching law, the direct sum formula and a decay estimate. Wherever Ψ is nonzero, the value of χ₀ on the upper determinant is nonzero. The upper block is therefore invertible, giving a left inverse for the column matrix. This is the support condition used to prove decay and integrability.

## 120 · Why spend two exchanges to get one fixed function?

Return to the carrier φ° from chapter 115. It is the lift of the constant function 1 from a negative definite space of rank m to S. Its finite test is trivial. At infinity each negative determinant occurs to power 2m. This definition uses no twist. Our problem is to recognize that same function inside a twisted calculation.

For the first exchange take a definite space of positive even rank m and compare it with the zero space. What is an integral over a group with only the identity? The source checks the measure, the empty determinant and the kernel. The answer is one. At weight zero use the inverse of χ′. Write S₁ for the resulting weighted sum of square kernels.
$$
\gamma_1 S_1(g)=1,\qquad |\gamma_1|^2=\frac{C_1}{L_*(\chi'\upsilon^{m/2},m/2)}.
$$
Here L*(ν,z) denotes the factor from chapter 82, including the residue sizes and the squared magnitudes of the partial L-values from 1 through z. This time we really do know γ₁ is nonzero. Multiplying by zero could never give one.

Conjugate the identity so it works on the negative definite space. In the second exchange the common space is the direct sum of the definite m-space and S. The partners have ranks 3m and m, so half their difference is m. Split the kernel into the two summands as in chapter 119. Summing over the m-space inserts the constant from the first exchange. Removing the common phase χ′(det x) leaves the lift defining φ°.

The coefficient a below is itself a class sum. The outer sum is over the classes of the definite 3m-space. The superscript w indicates the symmetry weights of chapter 115.
$$
\begin{gathered}\gamma_{12}\sum_h^{w} a_{\chi'}(h)\,\Theta_{\chi'}(x,h)=\phi^\circ(x),\\ |\gamma_{12}|^2=\frac{C_{12}}{L_*(\chi'\upsilon^{m/2},m/2)\,L_*((\chi')^{-1}\upsilon^m,m)}.\end{gathered}
$$
The modulus-one factors from conjugation disappear in the squared magnitude. They still matter in the original equality of complex functions. This class sum also supplies the full level symmetry and rapid decay used in the third exchange.

How do we know the carrier survives? Independently, the source argues that a zero lift would make a certain compact-group integral vanish. Its integrand is the inner product of a nonzero polynomial vector with a transformed copy. The determinant phases cancel, leaving the constant squared norm of that vector. Its integral is positive. Since the carrier is nonzero as a function, γ₁₂ must also be nonzero. This argument works for every positive m, even though the two exchanges above use even m.

Still assumed are the reproduction theorem that relates a zero lift to that integral and the kernel transformation laws. Nonvanishing of the carrier alone does not imply that integrating it against another function gives a nonzero answer.

## 121 · Where does the third factor come from?

To use chapter 120 inside a new exchange we need a square piece of rank 3m and space for the measurement in chapter 115. The proof adds auxiliary coordinates to Wⱼ. If r is its rank, it has m−j negative directions. Adding j negative and 3m−j positive directions gives exactly m negatives. A further definite space of rank 6m+1 supplies the short rows. The enlarged space W′ and its definite partner V″ have the same rank A.
$$
\begin{gathered}A=r+3m+(6m+1)=r+9m+1,\\ z_*=\frac{A-3m}{2}=7\frac m2+\left\lfloor\frac k2\right\rfloor.\end{gathered}
$$
Here k=r+1−m and the data give the required parity. The other partner is S. Their common space has rank n=A+3m. In chapter 117 the negative determinant exponent was D+n−2ℓ. Substituting ℓ=m gives D+A+m, precisely the exponent in the fixed kernel. The positive determinants are formed from coordinate rows for the shorter columns and selected short rows for the tallest ones.

On the finite side use the invariant sum from chapter 119. Each translate of the trace phase contributes the same integral because the carrier is invariant under the full level group and λ has trivial tame part, so it contributes no phase on the lifted matrices. Rapid decay permits termwise integration. This equality holds after integration. Individual phases can differ. With N the size of G from chapter 119 and T the double class sum, the third exchange therefore gives
$$
\gamma_3\gamma_{12}T_{\vartheta,i}(g)=N F_i(g),\qquad c_\vartheta=\gamma_3\gamma_{12}/N.
$$
N is positive because the group contains the identity. Its square belongs in the size formula. With λ from chapter 116, the three factors combine as follows.
$$
\begin{aligned}\Gamma_j(\vartheta)&=L_*(\chi'\upsilon^{m/2},m/2)\\ &\quad{}\cdot L_*((\chi')^{-1}\upsilon^m,m)\\ &\quad{}\cdot L_*((\chi'\lambda)^{-1}\upsilon^{3m+z_*},z_*),\\ |c_\vartheta|^2&=\frac{C_3 C_{12}}{N^2\Gamma_j(\vartheta)} .\end{aligned}
$$
The twist enters the first character directly and the next two inversely. Lean stores three pairs under the indices −1, +1 and none. The last label means the third pair. It still gets a twist. Γ is the product itself. The comparison in chapter 63 forms a ratio only later.

Now look at the order of choices. The constants from the exchange precede the matrices of the test. N is computed modulo ϖ², independent of Q. This gives the same c for every i and g as promised in chapter 115. The expression F=cT is useful even if c is zero. The reverse step T=F/c still needs evidence.

Still assumed are the earlier exchange theorem and its analytic hypotheses. We have an identity for a double sum. Chapter 122 turns it into a single theta series with the right level for the lift.

## 122 · Why do the rows decide which symmetries to keep?

The twist is now isolated in a scalar on the side of the fixed measurement. We still need to recognize the other side as a theta series on Wⱼ. Write its finite input as (X′ Z). The square block Z contains many columns added for the exchange. We would like to leave only the columns belonging to Wⱼ free.

Pick a matrix of rows w modulo ϖ² so that the rows of the choice matrix Λ are linear combinations of them. Write Λ=uw. Consider invertible matrices A that leave the extra columns of the identity untouched and fix w after reduction. They form a subgroup H. Their action also fixes Λ.
$$
w\bar A=w\quad\Longrightarrow\quad \Lambda\bar A=u w\bar A=u w=\Lambda .
$$
Consequently the trace phase is unchanged by this left action. Chapter 119 gave right invariance by summing over a group. This left invariance comes from the particular rows. If Λ uses a direction missing from w, a matrix could fix w and change Λ.

When Z lies in H we can remove Z⁻¹ from the trace test. Expanding the determinant along the fixed identity columns leaves the minor on the free indices e. If σ consists of the free columns and E is the corresponding block of identity columns, the residual column test is
$$
\mathbf1_{w\bar\sigma=w E}\ \chi_0\bigl(\det(\sigma_{e,*})\bigr).
$$
Why may we restrict to H? We cannot simply drop all the other terms. The proof translates the restricted test over the cosets of H. For an invertible Z exactly one coset supplies its term. A nonunit determinant already has weight zero. The class sum at the finer level counts the translates with the proper symmetry weights. It recovers the original full-level sum.

The data now factor by blocks. Expand in polynomial coordinates, interchange the two class sums, and put all auxiliary variables into a vector Υ. Write K for the remaining theta kernel on Wⱼ. Its polynomial depends linearly on this vector.
$$
T_{\vartheta,i}(g)=\sum_{h\ {\rm at\ level}\ H}^{w\!t} K_{\vartheta,w}\bigl(g,h;\Upsilon_{\vartheta,i}(h)\bigr).
$$
The superscript indicates the class weights. For an immediate application take w=Λ and u=I. The more flexible factorization allows additional rows that will control a change of lattice.

Still assumed is the underlying class integral formula. The source uses it to prove the rule for nested levels. The number of cosets cancels the index of the finer level. The transformation law for the stack supplies the needed real invariance. It does not assert equality of the two finite tests on unrestricted inputs.

## 123 · Why raise the modulus to a square?

Chapter 122 made the rows adjustable. Here is a use for that freedom. The original lift tests a single inclusion of columns modulo ϖ. To split a lattice into two blocks, the proof needs two coordinated conditions modulo ϖ². A change of basis γ can have a nonintegral inverse. Here ϖ denotes the finite idele that generates the chosen ideal locally and is one away from the chosen places. The divided lattice comes with an integral multiple of the inverse.
$$
B=\varpi\gamma^{-1},\qquad Bx\equiv\varpi E\pmod{\varpi^2}.
$$
The extra power preserves one full digit of the original condition. Reducing the right side modulo ϖ would turn it into zero. In particular we cannot divide by ϖ inside the ring modulo ϖ².

Write the two blocks of the input as U and V. Fix rows s. The normalized test asks V to be a prescribed inclusion E₂ and checks two precisions on U. Stacking the tests packages both precisions into one equation of the form used in chapter 122.
$$
\begin{gathered}w=\binom{s}{\varpi I},\qquad w U=w E_1\pmod{\varpi^2} \\ \Longleftrightarrow\quad \begin{cases} s U=s E_1\pmod{\varpi^2},\\ U=E_1\pmod{\varpi}. \end{cases}\end{gathered}
$$
The construction replaces w by a square matrix imposing the same row equations. A block matrix subtracts the marked rows of V from U in the prescribed positions. The lower block checks V, with a factor ϖ on its marked rows. Another integral matrix multiplies this block matrix to ϖI. After reordering the basis, this realizes the required reduction of B modulo ϖ². The proof also controls which columns of the inverse can require division after a basis change.

There is one more issue. The marked rows in V need only start as the identity modulo ϖ. Normalize them by multiplying on the right by Y congruent to I modulo ϖ. If they are I+ϖA, then Y=I−ϖA works modulo ϖ². It is the unique inverse. The coarse test is unchanged since ϖY=ϖI.
$$
\mathbf1_{Bx=\varpi E}= \sum_{Y\equiv I\bmod\varpi}\mathbf1_{\text{both blocks of }xY\text{ normalized}} .
$$
The sum runs over the congruence subgroup modulo ϖ². An equivalence with “there exists Y” only says the sum is positive for a hit. The proof needs “there exists exactly one Y” so that the sum equals one. Try weakening the marked row test below.

Still assumed are the integral matrix reduction and the passage from local matrices to the group. This constructs the lattice and its indicator identity. Applying them to the full lift is a further step.

## 124 · What goes into the vector Υ?

To understand the vector in chapter 122, freeze the auxiliary columns z and look at the polynomial in the original positive columns X. A determinant can mix both kinds of variable while still having a simple expansion. Here is the smallest example.
$$
\det\begin{pmatrix}x_1&z_1\\x_2&z_2\end{pmatrix} =x_1 z_2+x_2(-z_1).
$$
The vector (z₂,−z₁) contains everything needed from the extra column. Keep it and we can evaluate at any X later. The minus sign matters. In the proof the functions of X are basis polynomials built from minors. Their labels encode the column heights of the positive partition μ⁺. Here Bλ is the polynomial of the λ-th unit vector in the Weyl module. The coefficient vector ζ(z) uses these polynomials. In the original basis of products of minors the coefficient vector is Gζ(z), where G is the Gram matrix of inner products.
$$
P(X,z)=\sum_\lambda B_\lambda(X)\,\zeta_\lambda(z).
$$
Why does the product belong to that space? For a column of height h below the maximum, the fixed rows in chapter 121 select the surplus positive columns and then padding columns. Expanding along these rows leaves exactly the first h positive columns of variables. For a tallest column the selected short rows lie entirely in the auxiliary block. Each determinant has the required single-column weight. Multiplication adds the weights. This is what justifies reconstructing the polynomial from its coordinates.

The same argument counts the degree in z. A determinant with A variable rows uses h entries from X and A−h from z. Write n(τ,h) for the multiplicity of that height. The source chooses one degree d and one positive integer H before choosing any rows.
$$
\begin{gathered}d=\sum_{\tau,h}(A-h)n_{\tau,h},\\ 0<H\le(d^d)^3,\\ \zeta_\lambda(cz)=c^d\zeta_\lambda(z)\quad(c\ne0).\end{gathered}
$$
The coordinate extraction can introduce denominators. A hook number of the complementary diagram clears them. In precise terms Hζ has coefficients in every subring containing the embedded entries of the chosen short matrix. Those entries need their own local bound.

Now evaluate each coordinate in the theta kernel for the auxiliary positive space. Multiply by the kernel for the negative padding and sum against the carrier coefficients. This produces Υ, one entry per basis label. Because all operations on the polynomial are linear, the remaining kernel can use this single vector in place of all the extra variables.

Still assumed are the polynomial basis and hook number estimates. The small example shows how to extract coefficients. The general proof also controls how they transform when the variables change basis.

## 125 · Which number can we actually divide by?

Three numbers have appeared. The exchange scalar c depends on the twist. The integer H clears denominators of polynomial coordinates. A third number, call it b₀, scales the whole vector Υ. Lean proves that this third number is nonzero and chooses it once per stage j.
$$
\begin{gathered}\exists b_0\ne0,\quad\forall i,\vartheta,h,\\ y_{\vartheta,i}(h)=\overline{b_0\,\Upsilon_{\vartheta,i}(h)}.\end{gathered}
$$
The same b₀ makes all these y satisfy the next two bounds. To get one scale, the source writes the vector as a double class sum of products of three definite kernels. Their three normalization constants, H, two factors of the chosen group order and a fixed conversion constant combine into b₀. Each stabilizer order divides the chosen group order. Each of the two nested class sums uses one copy of that order to clear its symmetry denominators.

At a finite prime p, weak approximation gives rational changes of basis that move the relevant points into integral coordinates. The transformation law transports the estimate back to the lattice at h. The gauge measures the largest p-adic size in those coordinates. If p does not divide the product Norm(Q) of the residue sizes at the added places, integrality of the three factors and the nonarchimedean triangle inequality give
$$
p\nmid \operatorname{Norm}(Q)\quad\Longrightarrow\quad \operatorname{gauge}_{p,h}(y)\le1 .
$$
The conjugation in y matters. The proof reads a conjugated factor at the embedding composed with conjugation. It cannot assume that conjugation fixes the chosen p-adic measurement.

At infinity the restriction changes. The argument for all field automorphisms σ of the complex numbers applies when the extra set Q is empty. Each determinant has a squared norm bound at small inputs. Duality passes the evaluation bound to the vector, and counting classes accounts for the size of the sum. With f infinite places and weight parameter b the conclusion is
$$
\begin{gathered}Q=\varnothing\\ \Longrightarrow\quad \|\sigma y\|_{\rm Weyl}^2\le \exp\!\big(f m b(\log b)^2\big).\end{gathered}
$$
The quantifiers matter twice. A separate b₀ for each vector would hide relative sizes. A finite prime away from Q can still be used when Q is nonempty, even though the displayed bound at infinity then makes no promise.

Return to chapter 63. The twist-free functions F are holomorphic at the required difference of weights. Their products with good forms decrease rapidly at level ϖ². Lean gets both facts by using chapter 122 with the trivial twist. Neither step divides by the exchange scalar. Later the comparison uses the following ratio for the scalar chosen in the gluing construction.
$$
\frac{\Gamma_j(\vartheta)}{\Gamma_j(1)} =\frac{|c'_1|^2}{|c'_\vartheta|^2}.
$$
For scalars c′ with the same inverse dependence as in chapter 121 and a common nonzero numerator, the ratio follows by cancellation. The later proof must show the measurements detect every nonzero good form. If the common period map is injective on a nonzero space, expressing it as c′ times another map forces c′ to be nonzero. This is the missing justification for division. The independent statement b₀≠0 cannot supply it.

Still assumed are the definite kernel estimates, the choice of short bases and the subsequent arguments for separation, gluing and injectivity. The current review reaches the common measurement identity and the bounded first factor. The next reading follows their use in the comparison operator.
