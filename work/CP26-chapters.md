## 222 · What is the trace comparing?

Chapter 221 added up different orderings of the same phases. Why would all those orderings ever occur together? To answer that, follow one operator through two ways of calculating its trace.

The trace is the sum of diagonal entries in any basis. Think of it as adding up how much of each input direction comes back to itself. The two spaces in this chapter are spaces of functions called forms. Each is built from a Hermitian space over a CM number field E. At infinity a list of plus and minus signs describes its form. Changing signs can change the group drastically. For example a positive form only allows rotations while a mixed form allows stretches too.

At the finite places, where arithmetic is measured using divisibility by primes, the chosen frames let us apply the same finite linear combination a of translations on both sides. Fix a compact open subgroup K called the level. We work with functions unchanged by right translation by K. Here K lives at the finite places, unlike the rotation group in chapter 221.

The claim is equality of the two traces under the conditions of chapter 234. To compare them, put each rational isometry γ in the collection labelled by its characteristic polynomial R. Write J_V(R) for the total contribution of that polynomial to the calculation for V.

$$
\begin{gathered}\operatorname{vol}(K)\operatorname{tr}T_V=\sum_R J_V(R)\\ J_V(R)=J_{V'}(R)\end{gathered}
$$

The proof takes three paths. A reducible R contributes zero by a finite-place cancellation. An irreducible R with even one complex root off the unit circle contributes zero by a different argument involving the kernel at infinity. For the remaining polynomials the two contributions agree by the sign and permutation calculation. Equality of these traces alone would not identify all the vectors in the two spaces.

Still assumed are the construction of the spaces and a common translation operator acting on the specified level. The labels R range over polynomials over E. Irreducible means over E, before taking complex roots.

## 223 · Turn a diagonal sum into an integral

A finite matrix A has a kernel A(i,j). Its trace is the sum of A(i,i). An integral operator has an analogous function of two points, but evaluating an arbitrary integral kernel along the diagonal can be dangerous. A diagonal can have measure zero. The proof constructs an actual function and proves a pointwise identity for it.

An adelic point x records compatible local matrix coordinates at all places together. Its infinite component x∞ is a tuple of ordinary matrices, and its finite component x_f records arithmetic data. A rational isometry appears in every component at once. Write Γ for these simultaneous copies, G for the group of adelic points and [G] for the quotient by left multiplication by Γ.

Use the product e of chapter 190’s kernels at infinity. At the finite places use φ = a ∗ 1_K, a linear combination of translates of the indicator of K. For z = g⁻¹γx sum over the rational isometries.

$$
\mathcal K(g,x)=\sum_{\gamma\in\Gamma} e(z_\infty)\,\varphi(z_f)
$$

First take the indicator alone. For fixed g, the conjugate of the resulting function in x belongs to the space of forms. Pair it with a form v. The sum over Γ spreads the integral over [G] into one over G. Convolution by e fixes v, while every element of K fixes v and integrating over K gives its volume. Thus the pairing reads off vol(K)v(g).

Expand in an orthonormal basis bᵢ of that finite-dimensional space. A single finite translation shifts the evaluation point, so linearity gives the formula for a.

$$
\begin{gathered}\mathcal K(g,x)=\operatorname{vol}(K)\\ {}\cdot\sum_i(T_V b_i)(g)\overline{b_i(x)}\end{gathered}
$$

Set g = x and integrate. Each term on the right gives a diagonal matrix entry multiplied by vol(K). The left side is now the integral of the rational sum from chapter 222. We still owe an explanation of its convergence and the grouping by R.

Still assumed are finite dimensionality at this level, the reproduction property of e and the quotient measure formula. The independent variable g matters while constructing the kernel. It is set equal to x only at the trace step.

## 224 · Why the rational sum converges at a fixed point

To bound the rational sum, put a small box around each point g⁻¹γx. A box allows a fixed subgroup of translations at finite places and a small displacement from the identity at each infinite place. Translate it to the point by left multiplication. If the boxes are disjoint, integrating over all of them cannot cost more than integrating over the entire group.

Let H be the height of x, a measure of how short lattice vectors can get in these coordinates. Write f for the number of infinite places. The source takes a radius proportional to H⁻². If two boxes overlapped, the quotient of the two rational isometries, expressed in the coordinates of x, would be integral at the finite places and exceptionally close to the identity at infinity. Acting on enough short lattice vectors then forces it to fix a basis.

For y an adelic point define a nonnegative function M. The norm product runs over all infinite places.

$$
\begin{gathered}L(y)=\prod_w\|y_w\|,\quad A=8n^2+1\\ M(y)=|\varphi(y_f)|L(y)^{-A}\end{gathered}
$$

The finite test has compact support. Chapter 202 gives integrability at infinity. Within each box the finite test is unchanged and the norm can grow only by a fixed factor. Thus the value M at its centre times the box volume is bounded by a constant times the integral of M on that box.

The volume lower bound uses exponent 2fn² in the radius. Substituting a radius proportional to H⁻² and dividing by the volume gives

$$
\sum_\gamma M(g^{-1}\gamma x)\le C H^{4fn^2}.
$$

This bound is uniform in g and proves absolute convergence for each fixed x when e decays at least this fast. If x moves far into a thin part of the quotient, called a cusp, H can grow. We need a further argument before integrating in x.

Still assumed are the lattice estimates behind the height, local constancy of φ and the earlier volume bounds. The exponent is an upper bound for this calculation.

## 225 · Two ways to recover a uniform bound

In a cusp some lattice vectors are so short that their pairings must vanish. They give a nonzero isotropic subspace A, meaning every pair of vectors in A has pairing zero. The reduction theorem used here supplies a frame and a size δ such that δⁿH is a fixed constant. Small δ corresponds to large H. Separate the rational motions according to what they do to A.

A motion that moves A must stretch enough to make a certain pairing nonzero. On the support of the finite test the product of the norms at infinity is then large. The estimate spends 4n³ additional powers of decay beyond the 8n²+1 used in chapter 224. The resulting bound for the sum of absolute values changes as follows, with d = 4fn².

$$
C H^d\quad\longrightarrow\quad C'(\delta^n H)^d
$$

A motion preserving A has a reducible characteristic polynomial because A is a proper invariant subspace. For these motions a different argument is needed. Consider the shears ν that act trivially on the three successive pieces A, A⊥/A and the whole space modulo A⊥. They form the unipotent radical used here. Left multiplication by such a shear does not change the diagonal blocks of a motion preserving the flag.

$$
\det(tI-\nu\gamma)=\det(tI-\gamma)
$$

The source proves this by splitting the correction into two additions that preserve the polynomial. Consequently restricting the sum to any chosen set S of polynomials still allows reindexing by the rational shears. Together with reproduction by the cusp kernel and the level condition this permits the imported cusp estimate. It gives the same improved bound for the absolute value of the sum of the preserving terms.

These conclusions differ in strength. For irreducible polynomials there are no preserving terms, so the sum of absolute values is uniformly bounded. For arbitrary S the uniform estimate bounds the absolute value after summing. Cancellations can be essential.

Still assumed are the existence and covering properties of cusp frames, the stretching estimate and the decay theorem for functions fixed by a cusp kernel. A decay order B ≥ 13n³ pays for the powers used here.

## 226 · Why reducible is not enough

Now group the kernel on the diagonal by polynomial. For each fixed x the absolute convergence from chapter 224 allows the selection of any finite collection S. As these collections increase, each term eventually appears. Chapter 225 supplies one bound independent of both x and S. Since the quotient has finite measure, dominated convergence gives the sum of integrated contributions in chapter 222.

Suppose a reducible polynomial R contributes a nonzero amount. Then somewhere the finite test is nonzero on a matrix with characteristic polynomial R after passing to the local field. At a place w′ the hypothesis says that such a matrix has integral entries and its reduction has zero as a root of multiplicity exactly one.

This is compatible with an invertible matrix. An integer such as 5 is nonzero in the field of 5-adic numbers but reduces to zero modulo 5. For diag(5,1) the reduced polynomial is t(t−1). The test is on the reduced characteristic polynomial.

If R were a proper power Qʲ with j > 1, the monic power relation would descend to integral coefficients after normalising the factor. Reducing would make the multiplicity of zero a multiple of j. That is impossible here.

$$
\begin{gathered}R\ne Q^j\quad(j>1)\\ R=A B,\quad \gcd(A,B)=1\\ \deg A>0,\quad\deg B>0\end{gathered}
$$

For the second line we also use reducibility and monicity. Take all copies of one irreducible factor for A and leave the rest in B. The remainder cannot be constant. The condition does allow repeated factors elsewhere. For example the reduced polynomial t(t−1)² has a simple zero and splits into two coprime pieces.

Still assumed are the local integrality lemma and the support condition at w′. The role of this condition is to exclude powers. The cancellation itself takes place at a split place w, where ordinary invertible matrices give the local coordinates.

## 227 · Find the two blocks without choosing roots

At w the two factors remain coprime because the same polynomial identity witnessing coprimality still holds. Write Y for the local matrix. Choose polynomials u,v by the Euclidean algorithm.

$$
\begin{gathered}uA+vB=1,\qquad P=(vB)(Y)\\ P^2-P=-(uv)(Y)R(Y)=0\end{gathered}
$$

Here R(Y) = 0 by Cayley–Hamilton. On the kernel of A(Y), P acts as the identity. On the kernel of B(Y), P acts as zero. Every vector splits into its P and I−P parts. Because P is a polynomial in Y it commutes with Y. In coordinates adapted to P the matrix Y has two diagonal blocks.

How big is the first block? Over an algebraic closure the trace of a polynomial in Y is the sum of its values at the roots counted with multiplicity. The polynomial vB takes value one on the roots of A and zero on the others. By the idempotent trace formula, in characteristic zero the rank is exactly deg A. This works even with repeated roots.

The argument also needs the coordinates to vary locally. If P is close to a fixed projector P₀ then the following matrix is close to the identity.

$$
\begin{gathered}U=PP_0+(I-P)(I-P_0)\\ UP_0=PU\end{gathered}
$$

For P sufficiently close, U is invertible and conjugates the old projector to the new one. The displayed relation is valid even for distant projectors. Invertibility is the part requiring a neighbourhood.

Still assumed are the local field topology and the Smith normal form theorem. For the integral change of coordinates the proof uses Smith normal form over a valuation ring, permutes coordinates and removes the remaining upper block by a shear. It uses the local field topology to pass to nearby projectors. A pointwise block decomposition by itself would leave the local continuity step open.

## 228 · Why the shears cancel

For a fixed R the map sending φ to J_V(R) is linear. Conjugating the finite test does not change its value, by translating the variable of integration. Also, this linear map only sees values on matrices with the required local characteristic polynomial. Such a rule is called an invariant distribution supported on that set.

Put the projector in chapter 227 into standard coordinates. Call the resulting set of representatives X, or the slice. It still contains many representatives for the same matrix. If g and Y give gYg⁻¹, the pairs below all give the same result, with h running through the block diagonal subgroup H.

$$
(g,Y)\longmapsto(gh,h^{-1}Yh)
$$

Conversely, returning to the slice requires preserving the standard projector, precisely the condition h ∈ H. FibreIntegral integrates a test Ψ over these choices to obtain a function on the original set. The local change of coordinates in chapter 227 helps ensure the resulting function is locally constant. The proof extends it to a test function on the ambient group.

The crucial result is that, if the integral of Ψ(g,Y) over the whole local group in g is zero for every Y in X, the invariant distribution kills its image. To see why, pull the distribution back to tests of the pair. It is now left invariant in g. The proof breaks a compactly supported locally constant test into a finite sum of rectangular pieces and uses equal weights for translates of a small compact open subgroup. This is the step that converts an integral condition into a statement about the distribution.

How do we obtain such a test? Average φ over conjugation by the integral invertible matrices. The distribution is unchanged. For Y in the slice, evaluate this averaged test at gYg⁻¹, keeping only g that are products of an integral invertible matrix and an upper block shear. Write g = kr for such a product. Averaging lets us drop k. From the matrix rYr⁻¹ we recover r continuously as I + P₀ − P(rYr⁻¹). Compact support of the averaged test therefore bounds the possible shears in a compact set. This step matters because the whole shear group need not be compact. Decomposing the group into integral, shear and block diagonal factors gives an image equal to the averaged test times the positive volume of the integral subgroup of H.

At the split place w, cuspidality supplies a nonempty finite family of right translates by shears whose values sum to zero. Each needed translate of Y can also be produced by conjugation by a shear. In size two, put Y = diag(a,b) and let u(t) have ones on the diagonal and t in the upper right.

$$
\begin{gathered}(u(t)Yu(t)^{-1})_{12}=(b-a)t\\ (Yu(z))_{12}=az\end{gathered}
$$

Distinct entries let us solve for t. In higher rank the polynomial projector supplies the same mechanism. The shear r commutes with the translating shears, so after removing k the same zero sum applies at rYr⁻¹. Right translation by each of these shears preserves measure. Indeed a shear is conjugate to its square, so its positive volume multiplier satisfies Δ = Δ² and equals one. Integrating the zero sum now gives a positive integer times the same integral equal to zero. The distribution kills the image, and cancelling the positive volume proves J_V(R) = 0.

Still assumed are the precise finite translate condition and the local Haar facts. The shear family used in the calculation is obtained from the finite residue field condition on φ. No individual summand has to vanish.

## 229 · Replace a conjugacy class by one integral

We have removed the reducible polynomials. For an irreducible R, chapter 225 gives enough absolute convergence to integrate term by term and then group those integrals by conjugacy. A single characteristic polynomial may represent several classes. The proof keeps them separate.

Fix a rational isometry γ. Its centraliser Z consists of rational isometries that commute with it. Conjugating γ by all rational motions visits its class. Two motions give the same conjugate precisely when they differ by a centraliser element on the appropriate side. On a finite group this gives the familiar count

$$
|\operatorname{class}(\gamma)|=|\Gamma|/|Z|.
$$

For the actual integral, changing variables for each conjugate turns the copies of the original domain into one larger domain. Summing a class over Γ∖G becomes integrating a single term over Z∖G. This is called unfolding. Define F(x) = e(x∞)φ(x_f).

$$
I_\gamma=\int_{Z\backslash G}F(x^{-1}\gamma x)\,dx
$$

How can classes be compared when the spaces themselves change? The code labels a class by a finite frame u and a rational matrix y, allowing a simultaneous rational change of basis. The finite frame is recorded up to a right unitary motion. Within a fixed space, equality of these labels for its chosen frame is exactly rational conjugacy by its isometries. Across different spaces the same language still makes sense.

Still assumed are the orbit integration formula and the quotient measures. A label with nonzero contribution must actually come from a rational isometry of the space. Other labels can contribute zero.

## 230 · Make an off-circle root force zero

Suppose one root r of the irreducible polynomial has |r| ≠ 1 at an infinite place. The matrix there is invertible so r is nonzero. Choose a left eigenvector q. For a tuple x of infinite components use the selected component x_w to define a real measurement H.

$$
\begin{gathered}H(x)=\log\|q x_w\|\\ H(\gamma x)=H(x)+\ell,\quad \ell=\log|r|\ne0\end{gathered}
$$

Irreducibility in characteristic zero gives distinct roots. A matrix commuting with γ preserves each eigenline, so it changes H by a constant. Differences of H therefore make sense in the centraliser quotient. The code uses a matrix with just the chosen row nonzero, which has the same effect.

Why take differences? The kernel e satisfies e∗e = e. Replace it by a triple convolution. The three factors describe successive steps from x to xy, then xyu, then γx at infinity. Let a₁, a₂, a₃ be the three increments of H along those steps. They add to ℓ at every triple. Write Aᵢ for the integral of the triple kernel weighted by aᵢ.

$$
A_1+A_2+A_3=\ell I_\gamma
$$

Rotating the starting point of the three steps preserves the kernel and the relevant integral. Hence A₁ = A₂ = A₃. That alone would only say the total is split into three equal parts. A second identity comes from collapsing two successive steps by convolution. The integral weighted by the change over the first two steps equals the one weighted by the first step.

$$
A_1+A_2=A_1\quad\Longrightarrow\quad A_2=0
$$

All three vanish. Because ℓ ≠ 0 this forces I_γ = 0. The proof controls the weighted integrals first. Products of operator norms bound the first two changes in the logarithm. The kernel has an integrable moment that pays for those bounds. Subtracting both changes from ℓ gives the third.

Still assumed are the decay and reproduction properties of the real kernel, the distinct-root diagonalisation and the quotient integration rules. On the unit circle ℓ = 0, so this calculation leaves the orbital integral undetermined.

## 231 · How a positivity test records a sign

The remaining irreducible polynomials have all their roots on the unit circle at every infinite place. The proof calls the corresponding isometries elliptic. Number the roots at one place as z₁,…,zₙ. They are distinct. In an eigenbasis the Hermitian form becomes diagonal with real nonzero entries dᵢ.

Why diagonal? An off-diagonal pairing between eigenvectors i and j is multiplied by the conjugate of zᵢ times zⱼ under the isometry. The pairing must be unchanged. For different unit phases that multiplier differs from one, forcing the pairing to vanish.

To prescribe the sign εᵢ of each dᵢ, the source uses interpolation. Choose a polynomial p with p(zᵢ) = εᵢ. For the form matrix B and motion Y, the condition is written as positivity of a single matrix.

$$
\begin{gathered}B\,p(Y)>0\\ \Longleftrightarrow\quad d_i\varepsilon_i>0\quad\text{for all }i\end{gathered}
$$

The first inequality means positive definite. In the eigenbasis the matrix is diagonal with entries dᵢεᵢ. Since dᵢ is real and nonzero and εᵢ is either one or minus one, the scalar inequality says exactly that the requested sign is correct. This is how the proof avoids making an arbitrary eigenbasis part of its definition of a sign type.

There is a second convention worth checking. If coordinate i receives root number σ(i), then root number j sits at coordinate σ⁻¹(j). Its prescribed sign is s(σ⁻¹(j)). The roots are rearranged by σ and the signs by its inverse.

Still assumed are the separability and nondegeneracy just used. For a repeated root, assigning two conflicting signs to the same interpolation node would make the construction fail.

## 232 · Change signs while keeping the finite integral

Chapter 231 tells us which sign belongs to which eigenline. We now need to move between classes with different signs without changing their finite contribution. The required sign changes η satisfy a single product condition over all places and all indices.

$$
\prod_w\prod_i\eta_{wi}=1
$$

Two places may each need an odd number of flips and still pass the test together. For the applications, the signs at each place reorder the same list s. An even number of places makes their total product one. This is the first use of evenness.

Here the argument uses a substantial imported theorem from class field theory. For irreducible R, adjoining a root gives a field. The infinite places above the chosen embeddings correspond to the numbered roots. The theorem supplies an element with the requested signs and compatible finite norm data. The proof represents them by polynomials. Evaluating one polynomial on Y changes the form on the eigenlines. Evaluating another gives an invertible finite matrix U(Y) that compensates for the change in the finite frame.

The important feature of using a polynomial is that U(Y) commutes with every rational matrix a commuting with Y, after embedding at the finite places. For the new frame x = U(Y)u this gives

$$
x^{-1}a_f x=u^{-1}a_f u.
$$

This holds for the motion itself and for its whole centraliser. Using one polynomial for a fixed R also makes the construction compatible with rational changes of basis. The resulting map permutes frame classes.

To separate the integral in chapter 229, the proof chooses a nonnegative function on the finite adelic group whose translates over the embedded centraliser sum to one. This cutoff counts each orbit once with weights. Start with an all-positive reference space, then use equality of the finite centraliser images to transport the same cutoff. A separate local-to-global isometry theorem matches a constructed space of the requested signs to V.

The integral now splits into a product of local orbital integrals at infinity and a finite factor. After matching and summing the reference classes for R, the finite factor is a common number c_R independent of the signs, the ordering and the parameter. Lean defines c_R by a total sum of the finite factors. That definition alone gives no separate summability result for those factors. The argument uses convergence of the full contributions.

Still assumed are the class field existence theorem, the local-to-global isometry theorem and the hypotheses on E, including the primitive 5040th root of unity. The cutoff normalises the quotient by the centraliser. It is unrelated to a bound on the size of the roots.

## 233 · Why the extra copies cancel

Fix an irreducible elliptic R. For each infinite place w choose a permutation σ_w ordering its roots. Let S(σ) be the set of classes with those sign assignments. Chapter 232 gives the sum over that set as a common factor c_R times a product of local integrals. It is tempting to sum over all choices of σ and identify the result with J_V(R). But the sets overlap.

With signs (+,+,−), once the negative root is chosen, either assignment of the two positive roots works. The same class is counted twice at one place and four times at two places. In general, for p plus and q minus signs at each of f places, the count is

$$
N=(p!\,q!)^f.
$$

Sylvester’s law of inertia ensures the signs in an eigenbasis really are a rearrangement of the original signs. Once one permutation works, all the others that work differ from it by a permutation preserving signs. Thus every class with nonzero contribution occurs exactly N times. This leaves a factor N on the left.

On the right, the choices at different places are independent. A sum of products over all choices is the product of the local sums. Chapter 221 evaluates each local sum. It contributes p!q! times the conjugate compact character and a sign (−1) raised to pq. The signs multiply to one because f is even. This is the second use of evenness.

$$
\begin{gathered}N J_V(R)=N c_R\prod_w\overline{\chi_w(z_w)}\\ J_V(R)=c_R\prod_w\overline{\chi_w(z_w)}\end{gathered}
$$

Only N is cancelled. It is nonzero since at least the identity permutation preserves signs. Neither c_R nor any character value needs to be nonzero. The remaining expression has no dependence on V or its signs. This is why the local result had to sum over all permutations.

Still assumed are the matching of the finite factors and the regular local character formula. A single ordering need not give equal values for the two groups.

## 234 · Put the three cases back together

Start with a polynomial R over E. If it fails to be irreducible, chapters 226–228 give zero on both sides. If it is irreducible but has a root off the unit circle at any infinite place, chapters 229–230 give zero on both sides. Otherwise chapter 233 gives the same expression on both sides. The equality is established separately for each R.

$$
\begin{gathered}\operatorname{vol}(K)\operatorname{tr}T_V=\sum_R J_V(R)\\ =\sum_R J_{V'}(R)=\operatorname{vol}(K)\operatorname{tr}T_{V'}\end{gathered}
$$

The common level is compact and open, hence has finite positive volume. Cancelling it gives equality of traces. Notice what had to hold simultaneously. We use the same field E with a primitive 5040th root of unity and an even number of infinite places, the same rank n ≥ 2, the same family of parameters and the same finite test. At every infinite place the gap must work for both sign lists. In the doubled weight convention the entries must be distinct, have parity n−1 and differ by at least 2(500n³ + 10n⁵) in absolute value for every pair of opposite signs. The parameter theorem gives a cusp kernel of order B = 10n⁵, sufficient because B ≥ 13n³ in this rank range.

The test has two requirements too. It must be cuspidal at a split place w, and at every point with nonzero test value the w′ component must have integral entries and the simple reduced zero in the sense of chapter 226. The statement of trace_comparison does not require the two places to be different. Its next caller deliberately chooses a separate auxiliary place.

How does this get back to the dimension argument? The next file, CuspidalComparison, changes the level at an auxiliary place to force the simple zero, applies this comparison and recovers another trace identity. EqualMultiplicities then calls that result with an operator selecting a desired part of the space. Its goal is to compare how often the same data occur on different spaces. These are previews of the next steps. The level change and multiplicity argument have yet to receive full readings.

Still assumed are the global inputs listed above and the specified action of the common operator on both spaces. A single equal trace can hide different spectra. Turning a family of trace comparisons into multiplicity statements requires further work.
