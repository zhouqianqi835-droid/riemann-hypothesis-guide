## 170 · How can one polynomial stand in for so many?

In chapter 167 we could replace a whole family of inputs to a lift by changing how we averaged a single one. Imagine recording one sound and mixing its translates with different weights. Why should that recording contain every sound we need? The first clue is that the lift only hears a filtered part of the input.

Work at one infinite place, meaning one choice of how our number field is represented in the real or complex numbers. A polynomial P gives a function v_P. The row group acts by π, the column group by π′. Write e for a kernel that picks out the requested row type, a specified pattern of transformation. Let p be the corresponding weighted integral of row actions. Here is the local target.

$$
\begin{gathered}p\,v=\int e(g)\,\pi(g)v\,dg,\quad z=p\,v_\Phi\\ z\ne0,\qquad \pi'(e')z=z\\ \forall P\ \exists\alpha_P:\quad p\,v_P=\int\alpha_P(h^{-1})\,\pi'(h)z\,dh\end{gathered}
$$

Here π′(e′) means the analogous column integral. Each α is a smooth function supported in a compact region, called a bump. It can have complex values. The middle line checks that the recording survived and has the right partner type. The last line says that changing the mix reaches every filtered polynomial exactly. The two filter equations alone do not explain why translates generate every projected polynomial.

We will build Φ by matching rows to columns, prove it survives, then rule out a missing polynomial by asking what the first missing degree would look like. Chapter 181 puts the places together and returns to the lift. Watch the order of the groups there.

Still assumed here are the parameter match, nonempty ranks, and the analytic results about discrete series kernels. This is a local input to the proposed proof. It gives no conclusion about zeta zeros by itself.

## 171 · A polynomial you can integrate

The variable X can grow without bound. Multiply a polynomial in X by a bell curve and the product decays at infinity. This is the concrete meaning of a polynomial vector in this Fock space, a space of functions carrying the two actions. Positive coordinates are conjugated in the convention used here.

$$
\begin{gathered}v_P(x)=P(\zeta(x))\,e^{-\sum_i |x_i|^2/2}\\ \zeta_i(x)=\begin{cases}\overline{x_i}&\eta_i=+1\\x_i&\eta_i=-1\end{cases}\end{gathered}
$$

This change loses no information. Apply the coordinate change twice and you get x back. The Gaussian never vanishes. More surprisingly, an integral of two such functions becomes an operation on their coefficients. Move one factor of X across the inner product and it becomes differentiation. Repeat until only a constant is left.

$$
\begin{gathered}\langle v_{XP},v_Q\rangle=\langle v_P,v_{\partial Q}\rangle\\ \langle v_{X^a},v_{X^b}\rangle=\begin{cases}a!&a=b\\0&a\ne b\end{cases}\end{gathered}
$$

For several variables multiply the factorials. Lean conjugates the coefficients of P before applying the bilinear Fischer pairing, so the result is conjugate linear on the left. It gives us a way to certify a missing direction by orthogonality in chapter 179. The ambient L¹ norm integrates the absolute value with Lebesgue measure divided by π to the number of variables. The factorial formula describes the separate inner product.

There is a separate approximation argument. Every polynomial vector has finite moments, integrals of its absolute value weighted by (1 + ‖x‖) to each nonnegative integer power. One sequence of polynomials approximates any vector with all these moments in each fixed moment. Applying this to translates of the Gaussian gives density in the ambient space. The small translation estimate at the end of WeightedNorms also feeds the short vector estimate behind chapter 155.

Still assumed are the earlier construction of the function space and its Gaussian integral laws. Density alone would allow approximation. Chapter 170 asks for exact equality after filtering.

## 172 · Why a minus sign can create a constant

Look at one cell of the variable matrix. The names raise and lower refer to weights. On a negative cell the raising operator actually reduces polynomial degree. Write A for raising and B for lowering.

$$
\begin{gathered}(A,B)=\begin{cases}(X,\partial)&\eta=+1\\(-\partial,X)&\eta=-1\end{cases}\\ BA-AB=1,\qquad \partial(XP)=X\partial P+P\end{gathered}
$$

On a positive cell AB sends X to itself. On a negative one AB sends X to −2X. The constant comes from differentiating the extra X. In either convention BA exceeds AB by the identity operator. Operators on distinct cells commute.

For the standard pair, move between rows a and b by adding A in row a times B in row b over the columns. A diagonal term records an additional integer shift. Rewriting the column action with the operators reversed produces one correction per row. With R rows the standard construction stores the second shift plus R. Forget that correction and even the constant polynomial receives the wrong weight.

Why do these formal operations tell us about integrals? The group actions on the Gaussian model are multiplied by integer powers of determinants. Differentiating these powers gives the scalar shifts. Differentiating the remaining action gives the polynomial operators above. The two group actions commute, so a column motion can pass through a row average once integrability is checked.

Still assumed are the underlying Weil action and calculus of the groups. Chapter 166 also used holomorphic data in a special sign and order setting. Its highest weight test has extra hypotheses. Commuting actions alone do not give holomorphicity.

## 173 · Which equal numbers actually match?

Return to the parameter lists in chapter 166. Call the original column space S of size n and the row space T of size m. Their doubled labels are ℓ and ℓ′, with signs s and t. The integers γ and γ′ include the character shifts. Compare the following shifted numbers.

$$
\begin{gathered}u_r=\ell'_r-2\gamma+n\\ v_c=\ell_c-2\gamma'+m,\quad d=|m-n|\\ r\leftrightarrow c\iff u_r=v_c\ \text{and}\ t_rs_c\,u_r>d\end{gathered}
$$

Read that last inequality aloud. For a common positive number the two signs must agree. For a negative one they must differ. In either case the magnitude must exceed d. For instance take m = 3 and n = 1, both shifts zero, rows labelled 4, 0, −2 and the column labelled 2. All signs positive gives 5 against 5 with 1 and −1 left over. Flip just the column sign. The lists are identical to before, but the pairing fails.

Why does the source elsewhere demand opposite numbers? Lift supplies ℓ′ and −ℓ and asks for shifts γ and −γ′. With the extra m in the stored column shift, the centred column number is precisely −v. Opposites in those coordinates mean equality in the displayed ones.

$$
-\ell_c-2(-\gamma'+m)+m=-v_c
$$

The smaller side must all match. An unmatched entry on the larger side must lie strictly inside (−d,d). The gap hypotheses give distinct labels and prescribe their parity. There are exactly d permitted integers in that interval, namely d−1, d−3, …, 1−d. Counting forces every slot to be filled. Conversely the set union in the block rule has the full larger size, so no shared entry can overlap this block. Parity rules out the endpoints. Together with the signs this recovers the strict match. For equal ranks the extra block is empty.

Still assumed are both gap conditions, including separation by at least 500(m+n)³ between opposite signs within each undoubled list. The pairwise test alone does not check the two whole lists.

## 174 · Stack the matches into determinants

A matching tells us where to put weight. It does not yet give a polynomial. Start with the constant polynomial 1, called the vacuum. Its weight on a row is the row shift minus the number of negative cells in that row, by chapter 172. Subtract this from the required lowest compact type Λ. This measures what is left to supply.

$$
\begin{gathered}a_r=\Lambda_r-\operatorname{vac}(r)\\ w_{rc}=\begin{cases}|a_r|&r\leftrightarrow c\\0&\text{otherwise}\end{cases}\end{gathered}
$$

The weight comparison proves that the relative weights at matched ends are opposites. Every nonzero relative weight needs a match. Thus the same height w works from either end. Group the matched cells by the pair of signs and cut their stacks horizontally. Starting at j = 0, at height j keep cells with j strictly below w. The selected rows and columns determine a square submatrix. Use its entire determinant, including the off-diagonal terms. For two cells of the same sign pair with heights 3 and 1 this gives the following product.

$$
\begin{gathered}\Phi=\prod_{\text{layers }L}\det X_{R_L,C_L}\\ (3,1)\ \leadsto\ (X_{11}X_{22}-X_{12}X_{21})\,X_{11}^2\end{gathered}
$$

Why include a subtraction? In a single layer, trying to replace a row by a required more extreme row gives a repeated row, hence zero. The proof checks that such a row is already present, and does the same for columns. This kills the compact raising operations. Counting appearances gives the diagonal weights. Each minor is nonzero by its diagonal term, so their product is nonzero.

The sign grouping also prevents a monomial from using two opposite row signs in one column or opposite column signs in one row. Thus each forbidden mixed derivative vanishes separately. This is termwise harmonicity. The earlier staircase formula in Lift uses the same general result on layers with separately checked size and order constraints.

Still assumed are the match and its gaps. The two-stack illustration shows the determinant construction once the heights are known. The actual heights are derived from the weights.

## 175 · Why prove uniqueness for a weaker test?

Suppose two forbidden mixed derivatives have values 1 and −1. Their sum is zero even though each term is visible. This happens for the polynomial below when the two indicated columns enter the same row Laplacian, the negative of the sum displayed below. Take the standard pair with row signs −,+ and both column signs positive.

$$
\begin{gathered}F=X_{11}X_{21}-X_{12}X_{22}\\ \partial_{11}\partial_{21}F+\partial_{12}\partial_{22}F=1-1=0\end{gathered}
$$

Chapter 174 built a polynomial that passes each test separately. The missing direction in chapter 179 will initially give only sums equal to zero. It will also lack a prescribed column weight. Lean therefore uses a wider class called IsPreJointHarmonic. A candidate is nonzero, is highest with the required row weight, is killed by the compact column raising operators and passes the summed tests on both sides.

Here is the hard fact. Put ones in the matched positions of a matrix M and zeros elsewhere. Every candidate has nonzero value at M. To see the strategy, suppose one vanished there. Look at the first nonzero terms of its expansion around M. Some variable it uses must escape the differential equations that determine a derivative there from the value. The proof then rules out every such escape.

A polarisation is a sum of terms Xᵢ∂ⱼ which move a variable between rows or columns. The weight and harmonic equations exclude some variables entirely. For each remaining possibility the matching inequalities supply an equation with the polynomial as an eigenvector. At M just one coefficient of the relevant sum survives, isolating the chosen derivative. Around M the surviving constant times a derivative produces a term one degree below the first nonzero degree. The other variable times derivative terms preserve degree, so nothing could cancel it. This works even when all first derivatives vanish at M.

$$
\begin{gathered}H=P-\frac{P(M)}{Q(M)}Q\\ H(M)=0\quad\Longrightarrow\quad H=0\end{gathered}
$$

Indeed, if H were nonzero it would pass the same linear tests and could not vanish there. This proves uniqueness up to scale. Lift multiplies the local scalars to compare two choices across places.

Still assumed is a match. The cancellation example isolates one test. It does not claim to satisfy every hypothesis for uniqueness.

## 176 · Could the filter kill our polynomial?

A perfectly good vector can disappear under projection. Even the average of two coordinates kills (1,−1). To rule this out for Φ, the proof measures the overlap between the original and filtered vectors.

$$
\operatorname{Re}\langle v_\Phi,p\,v_\Phi\rangle>0 \quad\Longrightarrow\quad p\,v_\Phi\ne0
$$

There are two different positivity arguments. First take a positive definite group matrix g. For the concrete action the determinant twist is 1 there. The matrix coefficient formula uses termwise harmonicity to write the overlap as a positive factor times a squared length. The factor is the reciprocal of a positive principal minor. The vector being measured comes from an invertible linear substitution in Φ, so it cannot be zero.

Second, p integrates over the group with a kernel. Positivity on the special matrices in the preceding paragraph does not justify integrating a pointwise inequality over the whole group. LocalCorrespondence invokes a discrete series theorem using that positivity, the highest weight, the representation and its derivatives, and a large gap. Its output is precisely the strict real-part inequality above.

The first part explains why chapter 174 paid for individual mixed derivatives to vanish. Uniqueness in chapter 175 could get by with less. Now we have a surviving vector z. Why should the other group recognise it?

Still assumed is the imported theorem re_integratedRep_dsKernel_pos. No claim about the survival of an arbitrary P follows from this calculation.

## 177 · Two ways to compute the same correction

The second group needs a numerical test on z. A Casimir operator combines pairs of infinitesimal motions, summing a move from a to b followed by the return over all indices. It acts by a characteristic number in the situation required here. Subtract each side’s own centre from its diagonal motions first. With m rows and n columns these are the row shift minus n/2 and the stored column shift minus m/2. This gives the centred version.

Let m count rows and n columns. Reorder every product so that raising operators sit to the left of lowering operators. Each interchange in the same cell costs the 1 from chapter 172. The row and column calculations now share the same terms D₄ and D₂, made of four and two operators respectively.

$$
\begin{gathered}C_R=D_4+(m+n)D_2+mn^2/4\\ C_C=D_4+(m+n)D_2+m^2n/4\\ C_C-C_R=mn(m-n)/4\end{gathered}
$$

A number added to an operator means that number times the identity. This is a polynomial operator identity. Does the requested pair of labels predict the same difference? Put δ = m−n. Use u and v for the doubled shifted lists in chapter 173. Signs disappear on squaring. Matched entries cancel, and the extra block contributes with the sign of δ.

$$
\begin{gathered}\sum u^2-\sum v^2=\delta(\delta^2-1)/3\\ c_R=\tfrac14\sum u^2-m(m^2-1)/12\\ c_C=\tfrac14\sum v^2-n(n^2-1)/12\\ c_C-c_R=mn\delta/4\end{gathered}
$$

For the rows 5, 1, −1 and column 5 the extra squares add to 2. The centred values are 19/4 and 25/4. Their difference 3/2 is exactly the operator correction. If the columns are more numerous the sign reverses.

Still assumed are the match for the numerical identity and the oscillator formulas for the operator identity. Equality of squares cannot recover the signs in the match. We use the implication in one direction.

## 178 · Why the other filter gives the same vector

The first kernel gives a Casimir equation after projection. Abbreviate p applied to the vector of P by q(P). Use the row weights to remove the diagonal shift, then apply chapter 177 twice, once to operators and once to their expected values.

$$
\begin{gathered}q(C_R\Phi)=c_R z,\qquad z=q(\Phi)\\ q(C_C\Phi)=(c_R+mn(m-n)/4)z=c_Cz\end{gathered}
$$

Restore the column shift using the known column weight of Φ. The resulting equation is the ordinary column Casimir equation through q. This works because column actions commute with p, and their derivatives can be carried through that bounded map. An equation on the unfiltered vector would be a stronger claim.

The decisive extra input is rigidity. Given the column highest weight, gap, action bounds and the equation just obtained, it makes any suitable weight f that reproduces the column kernel act as the identity on z. Here N counts the variables and the norm is that of the group matrix.

$$
\begin{gathered}\int |f(h)|\,\|h\|^N\,dh<\infty\\ \int f(h)e'(h^{-1}g)\,dh=e'(g)\quad(\text{every }g)\\ \Longrightarrow\quad\pi'(f)z=z\end{gathered}
$$

This is used twice. Take f = e′ using the kernel’s convolution identity to obtain the column type for the lift. Take a compactly supported smooth reproducer to reach z itself by an allowed average in chapter 180. The word reproduces refers to the displayed convolution equation. Having total mass one would be insufficient.

Still assumed are the first kernel’s Casimir theorem, the rigidity theorem integratedRep_fix_of_isKHighest and, for the two uses, the separate existence and integrability results for the weights.

## 179 · What would the first missing polynomial look like?

Suppose G is the linear space of polynomials we know how to reach after filtering. Ignore integration for a moment. Howe’s argument gives five conditions on G which force it to be everything. It must contain Φ and be stable under column derivatives. It must contain three kinds of row outputs. These are compact lowering operations on arbitrary inputs, diagonal operations minus their prescribed weight, and row derivatives of highest vectors whose weight lies outside the permitted cone.

The cone records allowed directions for changing weights from Λ. Think of it as a list of allowed steps and their nonnegative combinations. We will check all five conditions in chapter 180. Here is why they suffice.

$$
\begin{gathered}V_j=\{P:\deg P\le j\},\qquad V_{j-1}\subseteq G,\quad V_j\nsubseteq G\\ 0\ne Q\in V_j,\qquad Q\perp(G\cap V_j)\end{gathered}
$$

At the first failing degree the finite dimensional complement contains a vector highest for the compact column action. Compact operations preserve the degree bound, and taking adjoints preserves the needed stability. Pair Q against the row lowering images and move the operation across the pairing. The corresponding raising operations kill Q. The diagonal differences force its row weight to be Λ.

Why should the second derivative sums vanish? They lower degree by two. The Fischer argument pairs such a lower degree result back against Q. The lower degree terms already belong to G and column stability supplies the required images, so the column Laplacians vanish. On the row side one reduces to a highest output with weight shifted by one root. Outside the cone use the assumed row derivative condition. Inside the cone, testing against the negative row parameter orders the two labels. This order and the gap force one row to lack the variables of a required sign, killing the mixed derivatives in that sum.

Now Q passes exactly the weaker tests of chapter 175. Hence Q is a multiple of Φ and belongs to G. It is orthogonal to itself, impossible for a nonzero polynomial. Induction starts with the zero space in negative degrees. There is no first failure.

Still assumed are the highest vector result for the finite dimensional complement and the five hypotheses on G. A bare assertion that Φ is unique would leave all of the work of getting Q into that uniqueness class undone.

## 180 · Turn the missing direction argument into an integral

Define S(α) by mixing column translates of z with the weight α evaluated at the inverse. We need the polynomials whose filtered vectors can be made this way. In Lean this is a range followed by a comap, meaning take the inverse image of that range.

$$
\begin{gathered}S(\alpha)=\int\alpha(h^{-1})\,\pi'(h)z\,dh\\ G=q^{-1}(\operatorname{range} S)=\{P:\exists\alpha,\ q(P)=S(\alpha)\}\end{gathered}
$$

The reproducing bump from chapter 178 puts Φ in G. For column stability, differentiate the same orbit in two ways. On the polynomial side we get q of a column derivative. On the integral side differentiation moves to the smooth bump. Its derivative is another allowed bump. This extends from real group directions to complex matrices by linearity.

The three row conditions have a different answer. The zero bump works for all of them. Outside the cone the row kernel kills a whole orbit of the highest vector, so differentiating gives zero too. For the other two use integration by parts. Moving the derivative to the kernel generator introduces a minus sign. The generator uses the negated parameter, so compact lowering becomes a raising operation that kills it. Its diagonal weight is −Λ, so moving the derivative back gives Λ and the diagonal difference disappears.

$$
\begin{gathered}G=\text{all polynomials}\\ \Longrightarrow \forall P\ \exists\alpha_P,\quad q(P)=S(\alpha_P)\end{gathered}
$$

This is exact equality. The bump can depend on P. Two vectors can differ by something invisible to p, so replacing q(P) by v_P would change the theorem. Neither density nor a single universal choice of α gives the statement above.

Still assumed are the kernel’s orbit annihilation, integration by parts, reproducing bump and differentiability results. The algebraic implication in chapter 179 explains how these local facts cover every polynomial.

## 181 · Put the places back together

Return to the table from chapter 158. At each infinite place we have a nonzero overlap from chapter 176. Pairing the tensor product separates into a product of these local numbers. The normalising kernel value at the identity is nonzero. Thus the required global real-place test is nonzero. A product of complex numbers with positive real parts need not have positive real part.

The column kernel fixes each filtered factor by chapter 178. Passing that equality through the lift integral shows that real convolution fixes the lift. To call the result a form, Lift also uses continuity, left invariance and the stated open level condition. Now change the input polynomial.

$$
\begin{gathered}P=\sum_a b_a X^a,\qquad X^a=\prod_w X_w^{a_w}\\ k_P(h)=\sum_a b_a\prod_w\alpha_{a,w}(h_w^{-1})\\ L_P y=\operatorname{realConv}(k_P,L_\Phi y)\end{gathered}
$$

Each monomial splits across places. Choose the bumps of chapter 180 for those local factors and then add with the original coefficients. This order matters. The weight depends on P but works uniformly for the admissible remaining data in the lift. Chapter 167 can now use the chosen joint vector in place of the whole family.

One last sign check. The general half edge starts from the negative of the row label and goes to the column label. Our standard ordered pair carries (ℓ′,−ℓ). Swap it to get the forward half from ℓ to ℓ′. In the original order it gives −ℓ′ to −ℓ, exactly the conjugated reverse half. This supplies the edge used earlier. The adjoint identity of chapter 169 is a separate integral calculation.

Still assumed are the discrete series kernel results and the lift hypotheses in chapters 166–169. The next question is why the analytic rigidity invoked in chapter 178 holds. This checkpoint establishes the route through the local correspondence conditional on those inputs.
