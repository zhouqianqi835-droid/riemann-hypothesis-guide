## 649 · What does a box ask a polynomial to do?

The last path in chapter 79 must pass from one number of rows to one fewer. It calls a theorem which promises an integer matrix, a bound and uniqueness up to scale. We will build those promises separately. First we need coordinates on both sides.

Think of a matrix y of variables. A column of height h in the drawing instructs us to pick h rows and take their determinant in the first h columns of y. Multiply the determinants. Adding an earlier column of y to a later one leaves every factor alone. Scaling column i multiplies each determinant that reaches it once.

$$
\begin{gathered}\lambda_i=\sum_{i<h<n}\kappa(h)\\ f(yb)=f(y)\prod_i b_{ii}^{\lambda_i}\end{gathered}
$$

Here κ counts columns of each height, n is the row count and i starts at zero. The second line packages both rules for an upper triangular b. A product of heights 2 and 1 has weight (2,1). Its first input column gets used twice. Separate colours repeat the rule for different places.

Still assumed is the convention that full height determinants are handled separately. We know these products satisfy the rule. We need the converse to use them as coordinates.

## 650 · Why test a matrix of variables?

Over a finite field two different polynomials can agree at every input. With two elements both zero and one satisfy the equation below. The polynomial on the left still has a coefficient of one at degree two.

$$
t^2-t=0\quad(t\in\mathbb F_2)
$$

Lean defines the permitted polynomials by equating two substitutions into a larger polynomial ring. The triangular entries are variables there. This is why a coefficient taken after another formal substitution is trustworthy even over a small ring.

Now single out one row x. Collect terms according to the powers of the variables in that row. In a two by two determinant with x at the bottom, the second term below loses to the first because the later column is compared first.

$$
a x_1-b x_0
$$

Still assumed is the specified order of the columns. Once we know which exponents can win, we can try to remove x and work with a smaller array.

## 651 · How much of a row can survive at the top?

Let γ count the winning powers in row x. Call two neighbouring columns of one colour v and w. Start with v+Tw and w, then apply the triangular change with diagonal s,T and upper entry −1. Write a and b for the two weights. In a diagram a is at least b.

$$
\begin{gathered}f(sv+sTw,-v)\\=s^a T^b f(v+Tw,w)\end{gathered}
$$

On the left every T comes with an s. On the right take all possible T factors from the winning power in column i. Could another term cancel its contribution? In the coefficient being tested, a competitor has the same powers away from this pair and the same pair total. The coefficient test also forces its first power to be at most γᵢ.

If smaller, its second power is larger, so it would have beaten the winner. If equal, it is the same exponent. This is the narrow step checked in the Lean panel. The surviving coefficient for a nonzero polynomial forces

$$
b+\gamma_i\le a.
$$

The gap a−b counts precisely the columns ending at position i. This is the interlacing condition in the code. The natural number subtraction there stops at zero.

Still assumed for this counting interpretation is a decreasing or constant weight. The zero polynomial is handled separately.

## 652 · How do we put the row back?

For each i shorten γᵢ of the columns of height i+1 by one box. The bound just proved ensures enough columns. The leading coefficient in the remaining rows satisfies the triangular rule for this smaller shape. Proving that requires comparing the leading term after another triangular substitution.

By induction write that coefficient in the smaller basis. Restore each lost box by appending row x at the bottom. Expansion along the last row shows exactly what is gained.

$$
\det\begin{pmatrix}a&b\\x_0&x_1\end{pmatrix}=a x_1-b x_0
$$

The leading coefficient is a itself. Subtract the lifted combination. Either nothing remains or the leading exponent drops. Well founded descent gives spanning. Conversely a nonzero relation would have a largest exponent among its nonzero coefficients, giving a relation in a smaller basis. This gives independence.

Still assumed are finitely many rows and columns in the drawing. One family of fillings works over every commutative ring. Lean then chooses any family satisfying the basis requirements. Later calculations cannot depend on which witness was chosen.

## 653 · Which way does the matrix act?

List the basis polynomials as a column b(y). For square z, expand each polynomial at zy. Its coefficients form a row of S. Evaluating all the expansions at once gives

$$
b(zy)=S(z)b(y).
$$

This explains the convention. Evaluation vectors are columns, and substituting twice gives matrix multiplication in the same order. For one box the evaluation vector is the first column of y up to indexing.

Suppose z has n input rows and more output rows in the sense that it maps n coordinates to a longer vector. Assume the diagram fits the input. Each height n column becomes a full determinant on the input side, omitted from its smaller basis. At one place, writing d for their count and Y for the first n columns of y, the formula becomes

$$
b'(zy)=\det(Y)^d S(z)b(y).
$$

Still assumed is the rank condition excluding intermediate heights above n. Keeping this factor makes sense even for singular Y. Removing it by numerical division would lose those cases.

## 654 · Why does a rational calculation give integers?

List every filling whose rows increase down each column. Use one coordinate per filling. Expanding its product of determinants in our basis gives one row of an integer matrix A. Applying z to every column separately gives a larger matrix M of products of minors. Expanding minors of a product gives the first identity below.

$$
\begin{gathered}A S(z)=M(z) A\\Q A=I\end{gathered}
$$

The second identity is stronger than injectivity. The filling products span over the integers, so express each basis polynomial in them. These expressions give the rows of an integer Q.

If an integer vector v equals Aξ for rational ξ, then ξ=Qv is integral. Compare multiplication by two. It is injective and hits 1 over the rationals, yet misses 1 over the integers. The left inverse is doing essential work.

Still assumed for that recovery is membership in the rational span of the evaluation tensors. Chapter 658 uses Q directly. The product AQ fixes exactly the tensors coming from our coordinates.

## 655 · Where does the norm come from?

For a vector ξ take the ordinary sum of squares of the absolute values of Aξ. Pulling this measurement back gives a matrix G. A nonzero ξ cannot disappear because Q would recover it.

$$
G=A^{\mathsf T}A,\qquad \|\xi\|_G^2=\xi^*G\xi
$$

There is a shortcut on two evaluation vectors b(x) and b(y). Pair their lists of determinants, using ordinary products for the moment. For each column the sum over row choices is a single determinant of a product. Multiply these sums and call the product of leading minors f.

$$
b(y)^{\mathsf T}G b(x)=f(y^{\mathsf T}x)
$$

This is the kernel K. For a Hermitian measurement conjugate the first argument. The polynomial called toPoly sends ξ to the combination of basis polynomials with coefficients Gξ. Substituting ξ=b(y) recovers the kernel.

Still assumed for positivity is the ordered or Hermitian setting. An integer Gram matrix can fail to have an integer inverse.

## 656 · What does the hook number pay for?

Replace each variable in a polynomial p by its derivative operator, apply it to q, and evaluate at zero. Two different monomials pair to zero. A monomial paired with itself gives the product of the factorials of its powers.

$$
H=f(\partial) f(0),\qquad G F=H I
$$

Here the first expression means differentiate before evaluating. The highest polynomial f takes value one at the identity, so at least one coefficient contributes a positive square. F is the matrix of these derivative pairings on the basis. The second equality is the earlier Gram matrix result. For integral polynomial coordinates u, the integer vector Fu therefore represents Hu under toPoly.

Why a cube? With d boxes the determinant expansions give at most d! signed terms on each side. Each pair contributes at most another d! in absolute value. For d at most L we obtain

$$
0<H\le(d!)^3\le(L^L)^3.
$$

Still assumed is the Gram identity. This crude ceiling need not be the smallest multiplier. The proof will save more by changing which boxes count.

## 657 · Can one example cover all inputs at once?

A linear operator commuting with every unitary action must act by a scalar. Here the commutation equations are polynomials in the matrix entries. An analytic continuation argument extends them from unitary matrices to all matrices. The operator preserves a distinguished one dimensional line, and its translates span, carrying that same scalar everywhere.

Using orthogonality and the positive norm, any nonzero vector now has spanning unitary translates. Otherwise a linear form killing the orbit but detecting a missing vector would give a zero integral equal to a nonzero multiple of that detection. Transfer this statement to polynomials. A nonzero product P of selected minors can generate a target Q of the same weight.

$$
Q(Y)=\sum_u c_u P(u^{\mathsf T}Y)
$$

The coefficients are chosen before Y. In the determinant application this is a finite sum that survives substitution into every commutative complex algebra. Fitting a separate coefficient at each sample would give much less.

Chapter 118 also uses a different assertion. If a linear test M on the translates of q always gives t times the determinant character χ, averaging against the inverse character gives t=a M(χ). The scalar a depends on q and the character, independently of M. There is no promise that a is nonzero.

Still assumed in the finite sum application are a strictly smaller minor size and an injective row selection. Return now to the integer question of chapter 656.

## 658 · How do common rows save a factorial?

Remove the first q rows of the drawing. Each column loses up to q boxes. In the reverse direction prepend the fixed leading rows to each smaller filling. Short columns consist entirely of their prescribed initial rows.

At the block array diag(I,y), any filling that skips a required leading row has a zero minor. The others evaluate to exactly the smaller products. So padding the tensor with zeros carries evaluation tensors to evaluation tensors. Let W send smaller coordinates to this padded tensor. The integer projection AQ from chapter 654 fixes W on every integer evaluation vector. Testing linear maps on all these evaluations suffices because polynomial identities can be detected over the infinite integer grid. Thus A(QW)=W and QW gives the desired integer lift. This requires no claim that evaluation vectors generate the whole integer lattice.

Why does this give the right polynomial at a general array? With invertible top block D, eliminate the lower left block C. The later entries become

$$
Y-C D^{-1}B.
$$

The common leading factor, including the short minors, is the same for every lifted filling. Apply the smaller polynomial identity to this new array. To remove the invertibility hypothesis work at the matrix of variables in its fraction field. The top determinant is a nonzero polynomial because it can specialize to one. Injectivity brings the equality back to integer polynomials.

Still assumed is the prescribed leading pattern. The multiplier that works for its product is the hook of the smaller drawing. Arbitrary fillings need their own argument.

## 659 · Which columns lose a box?

At one place write n for the smaller rank. Split the larger columns into two piles. In γ put the distinguished row first, so every positive height uses it. In κ′ put that row last, so no allowed height uses it. The product of those two sets of leading minors is the branching vector, written as a polynomial.

$$
\begin{gathered}\kappa=\gamma+\kappa'\\ \kappa_0(h)=\kappa'(h)+\gamma(h+1)\\0<h<n\end{gathered}
$$

Drop the distinguished row. A height one column in γ vanishes from the shape. Each height n column in κ′ is now a full determinant. That shifts the smaller determinant exponent from e to e+κ′(n).

An extra assumption says κ′ has no columns below height q. In the two smaller kernel factors one row order is rotated. Up to a row renaming and a sign they share the first p rows wherever those rows fit, with p the smaller of q−1 and n−1, truncated at zero. So chapter 658 supplies an integer vector and a positive multiplier c.

$$
\sum_{\tau}\sum_{q\le h<n_\tau}h\kappa_{0,\tau}(h)\le L
$$

This count bounds the remaining boxes from above. It gives c at most the cube of L to the L. Chapter 79 uses q=0, where this refinement discards no positive heights.

Still assumed is the specified split. We have one scaled polynomial value. To use it as a map we need a whole matrix.

## 660 · Why clear a row without dividing?

Use an array of variables with distinguished row entries t₀,t₁,… . Scale the first column by t₀ and simultaneously make the following replacement using the original first column

$$
C_j\longmapsto t_0 C_j-t_j C_0.
$$

The new row vanishes beyond its first entry. This is the pattern where the special preimage works, after substitutions. Triangular transformation adds only a known monomial factor to the kernel. Recover the coefficient at exponent δ by reading exponent μ+δ after multiplication by the monomial of exponent μ.

There is a subtle change of coordinates left. The ordinary coefficients belong to the image of the smaller toPoly with its determinant factor. That image is an additive subgroup U. We need the same membership for the coefficients in the minor basis. A quotient by an additive subgroup need not be a ring.

$$
\begin{gathered}(a,u)(b,v)=(ab,av+bu)\\ a,b\in\mathbb Z,\quad u,v\in R/U\end{gathered}
$$

Place the additive quotient in this auxiliary ring where two pure quotient entries multiply to zero. The basis has integer coefficients. Reducing the expansion gives a relation with quotient entries as coefficients. Independence over every ring forces each class to vanish. Choosing integral preimages now gives the columns of B.

Still assumed is the kernel transformation law. Testing the resulting matrix on evaluation vectors gives the prescribed top row functional and the block action identity in characteristic zero.

## 661 · Why measure the map backwards?

Pair the output Bξ against a test vector w. Move the work to w instead. On a smaller evaluation vector, extend its list of minors by inserting the distinguished row in the prescribed places. Divide by the full determinant factor where it is nonzero. Call the resulting tensor m(y) for an evaluation at y.

The determinant calculation in chapter 655 now runs in reverse. Dot products of extended lists have exactly the two determinant factors that the normalizations remove. With conjugation respected this preserves lengths. Express w as a combination of allowed evaluations, which span. Use the same coefficients on the tensors m(y) to obtain a tensor M of the same norm.

$$
\begin{gathered}|\langle w,B\xi\rangle_G|\\=c\,|\langle M,A\xi\rangle|\\\le c\,\|w\|_G\|\xi\|_G\end{gathered}
$$

Here A lists all the larger fillings and the two G norms use the appropriate ranks. Take w=Bξ. If the output vanishes we are done. Otherwise cancel its length and square. We get the stated squared norm factor c², at most the square of the bound in chapter 659.

Still assumed are the top functional and block identity from chapter 660. No inverse determinant at a singular test is needed.

## 662 · How can one scalar detect an entire matrix?

An intertwiner is a map respecting the two actions. Here the competitors are tested on unitary blocks with last entry one. Cancel the common determinant twist there. The remaining defect is polynomial, so chapter 657 extends its vanishing to all smaller matrices.

Choose an input v whose lower triangular block translates span. Choose an output row x that changes only by a scalar under the smaller triangular action. Measure

$$
\ell(T)=xTv.
$$

If this vanishes, moving a lower triangular action across T shows that xT kills every translate of v. Thus xT is zero. Now move all invertible actions across. The translates of x span the output dual, using the invertible Gram matrix, so T itself vanishes.

The prescribed top polynomial for B is nonzero since c is positive and the minor products are nonzero. Therefore ℓ(B) is nonzero. This is proved inside the argument even though the public theorem has no separate nonzero clause. Apply the zero test to the difference below.

$$
\ell(B)T-\ell(T)B=0
$$

Still assumed are both spanning arguments. The conclusion is proportionality over the complex numbers. It says nothing about an integer ratio.

## 663 · Why take the rows that are missing?

For a two by two matrix the inverse transpose already suggests the answer. An entry uses the opposite entry, a sign and a denominator.

$$
g^{-{\mathsf T}}=\frac1{\det g}\begin{pmatrix}d&-c\\-b&a\end{pmatrix}
$$

For an h row minor take the complementary rows and columns. The new height is n−h. Each nonempty column contributes one inverse determinant. Multiplying all the signs gives a signed permutation on the full list of fillings. Passing back through the integer embeddings produces J from the complementary shape to the original one.

$$
J^{\mathsf T}G_\kappa J=G_{\kappa'}
$$

The code proves two statements here. J has an integer inverse, and J preserves the Gram measurement. The inverse determinant powers stay in the action law on invertible matrices. Transporting the Gram identity of chapter 656 through J lets chapter 124 pay the hook of the complementary shape.

Still assumed is reversal of the height counts at each place. We need to see what happens to this measurement when positive and negative contributions occur together.

## 664 · What makes the product norm exact?

Split the available labels into two disjoint sets. Place the positive vector on one set and the other vector on the second set. The mixed representation has an integer embedding M into the tensor product, using the complementary construction on the second factor. It has an integral left inverse and pulls the tensor Gram matrix back to the mixed Gram matrix.

For the Cartan product at the identity, the proof checks that applying M really gives the pure tensor of the two included vectors. This matters because a projection onto a smaller representation could have shortened a general tensor.

$$
\begin{gathered}M C(y,z)=i_+ y\otimes i_- z\\\|C(y,z)\|^2=\|y\|^2\|z\|^2\end{gathered}
$$

The inclusions preserve the separate norms, and the double sum for a pure tensor factors into two sums. In chapter 133 this equality comes after moving a field embedding through the construction. A separate stabilizer factor is still paid there.

Still assumed are the split of the labels and the two height conditions ensuring that the inclusions fit and require no determinant correction. We can now separate this product calculation from the pairing used in chapter 79.

## 665 · What does the last path actually multiply?

Negating the parameter reverses the order of its entries. The two shapes are complementary, so chapter 663 supplies a change of coordinates J. In the orientation for this pairing, follow it by the Gram matrix on the receiving side. Call the resulting integer matrix P.

$$
\begin{gathered}P=G'J\\(u,v)\longmapsto u^{\mathsf T}P Bv\end{gathered}
$$

First B removes the distinguished row from the action on v. Its smaller block now acts opposite to the action on u. Invariance of P cancels those two actions, leaving the prescribed power of the distinguished scalar. The source calls P by the name A and writes the composite as A times b.

Here is a useful distinction. The change J has an integer inverse. For P the supplied integer matrix D satisfies the weaker guarantee

$$
D P=H' I.
$$

The hook H′ belongs to the receiving shape. The pairing also admits a Hermitian description with a vector of the same norm. This is the part used to control size alongside chapter 661. Chapter 662 supplies uniqueness for the branching factor.

Still assumed are the opposite parameter hypotheses and the interlacing that supplied the split. Return to chapters 79 and 80 for their application. These algebraic results by themselves do not establish the claimed Riemann hypothesis.
