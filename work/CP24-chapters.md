## 196 · Why does a change of coordinates need a price?

Chapter 184 changed variables in a matrix integral. Chapter 187 averaged over rotations, and chapter 189 needed a bound far from the identity. All three steps use a measure, a rule assigning volume to sets of matrices. They need different properties of it. Start with a circle where we can see the distinction.

On the ordinary unit circle equal arcs should have equal mass. If we want an average, a full turn should have mass one. A real coordinate y can describe the angle θ by the following formulas.

$$
\begin{gathered}\theta=2\arctan(y/2)\\ \frac{d\theta}{2\pi}=\frac{1}{2\pi}\frac{dy}{1+y^2/4}\end{gathered}
$$

One step in y near zero sweeps out a much longer arc than the same step far away. The variable factor compensates for that stretching. The constant 1/(2π) sets the total mass. Doubling the whole measure would preserve rotation invariance and break the normalisation.

In higher rank the group G consists of complex matrices g satisfying g*Jg = J, where the star denotes conjugate transpose. Take J diagonal with entries +1 and −1. It satisfies J* = J and J² = I. The subgroup K also preserves ordinary lengths. We need probability measure for compact averages and an invariant volume on G even when G is noncompact. Chapters 197–201 construct both the coordinates and the scale. Chapter 202 returns to decay. Chapters 203–208 explain which functions the compact average recognises.

Still assumed are ordinary real and complex integration and the matrix topology. The circle illustrates the exact rank-one formula with J = 1. A group with both signs can have infinite total mass.

## 197 · Turn real coordinates into a motion

Near the identity an allowed velocity X satisfies X*J + JX = 0, obtained by differentiating g*Jg = J. So JX is skew-Hermitian, meaning its adjoint is its negative. The diagonal entries are purely imaginary. The lower half is determined by the upper half. This leaves n² real coordinates for size n.

The source writes those coordinates in a real matrix y. For one pair of off-diagonal positions set a = yᵢⱼ and b = yⱼᵢ. The skew-Hermitian matrix S uses the following entry.

$$
S_{ij}=\frac{a-b}{\sqrt2}+i\frac{a+b}{\sqrt2}
$$

The sum of the two new squares is a²+b². This small calculation matters for a volume formula. A change of coordinates preserving the quadratic form preserves the normalised Gaussian integral. Two translation-invariant Lebesgue measures on the same space differ by a constant, and the same Gaussian integrating to one pins that constant down.

The Cayley chart turns a velocity into an actual motion. Write D for its denominator, unrelated to the formal degree in chapter 190.

$$
\begin{gathered}X=\tfrac12 J^{-1}S,\quad D=I-X\\ g=2D^{-1}-I=(I+X)(I-X)^{-1}\end{gathered}
$$

The last equality requires invertibility. Expanding (I+X)*J(I+X) and the corresponding expression with minus signs gives the same matrix because the cross term is zero. That proves g preserves J. The chart entry in Lean has a value even when D is singular. The matrix inverse there is zero, so the first formula returns −I. The definition of the measure explicitly restricts to det D ≠ 0. All uses of the inverse chart and its Jacobian keep that restriction.

Still assumed are uniqueness of additive Haar measure up to scale and the Gaussian evaluations on the coordinate spaces. Defining a value at an exceptional point never by itself justifies a change of variables there.

## 198 · What about the point the chart misses?

Return to the circle in chapter 196. As y goes to infinity the chart approaches −1 without ever hitting it. In matrix language we can recover the coordinate when g + I is invertible. The chart misses matrices with eigenvalue −1. We must account for that when changing variables.

First compute the price per unit of coordinate volume. Reading the derivative in skew-Hermitian coordinates gives a transformation of the form S ↦ C*SC with C = D⁻¹. More precisely this is g*J dg on a coordinate increment whose skew matrix is S. On that real space its absolute determinant is |det C| raised to 2n. One way to see the exponent is to split a complex matrix into two skew-Hermitian matrices, one multiplied by i. The determinant on the full real space is the square of the one we want.

$$
\begin{gathered}w(y)=|\det D|^{-2n}\\ dg=\frac{w(y)}{V_n}\,dy,\qquad V_n=\prod_{j=1}^{n}\frac{2\pi^j}{(j-1)!}\end{gathered}
$$

Here |det J| = 1. The chart formula defines the measure by integration on its regular domain. It remains to prove that translating the resulting measure leaves it unchanged.

Multiply a matrix by a common phase exp(it). Only finitely many phases in one turn can rotate one of its eigenvalues to −1. For each point the exceptional angles have zero length. Exchanging the two integrations shows that almost every angle works for almost every point of the parametrisation. This is weaker than finding an angle that works for every point. On a whole circle every rotation misses some point.

For an injective parametrisation of a piece of the group, this gives an integral inequality for nonnegative tests. For an equivalence g ↦ agb with a and b invertible and b*(εJ)b equal to the target form for a nonzero real ε, using a good rotation and its reverse yields one inequality. Applying the argument to the inverse equivalence gives equality. Left and right translations follow. In FlagDensities 382–413 the proof needs the inequality for a piece, with the additional triangular factor of chapter 184.

Still assumed are differentiability, injectivity on the specified measurable domain and the real change of variables theorem. Invariance settles which regions have equal volume. The constant V_n still needs checking.

## 199 · Separate the shape of a frame from its orientation

Take a square matrix Y whose columns form a basis. Its Gram matrix T records all their pairings with respect to J. A left motion g in G cannot change those measurements. Conversely, if two bases have the same measurements, the linear map sending one to the other preserves J.

$$
\begin{gathered}T=Y^*JY,\qquad (gY)^*J(gY)=T\\ Y=g\,\sigma(T),\qquad g=Y\,\sigma(T)^{-1}\end{gathered}
$$

Here σ chooses one reference basis for each nearby T. Such a choice is called a section. Why does a continuously differentiable choice exist near J? Perturb the identity by JH/2 with H Hermitian. The Gram matrix changes by H to first order. The derivative in these coordinates is the identity, so the inverse function theorem gives the required local choice.

Write t for the n² real coordinates of T, and y for the n² chart coordinates of g. Together they match the 2n² real entries in Y. Dimension counting alone cannot determine the volume factor. In the differential Y*J dY, changing g contributes only to the skew part. The Hermitian part is dT/2. The Jacobian is therefore computed from two diagonal blocks.

$$
\begin{gathered}dY=2^{-n}w(y)\,dt\,dy\\ =\frac{V_n}{2^n}\,dt\,dg\end{gathered}
$$

How did the determinant of the reference basis disappear? The factor |det σ| raised to 2n occurs twice. Once it comes from changing skew coordinates by σ* S σ. The other time it comes from multiplying the differential by Y*J. These cancel. The remaining 2⁻ⁿ comes from the real coordinate conversion for S + H/2. Counting a separate half for all n² entries would overlook the paired off-diagonal coordinates.

Still assumed are a section with invertible values on an open set and the almost-everywhere chart argument. To handle the chart exception for a fixed Y, almost every motion works. Exchanging integrals gives a single volume-preserving motion that works for almost every Y. The integral formula is local in the Gram variable. It does not provide a smooth choice of basis for every possible matrix T.

## 200 · Why the compact group has mass one

Take J = I. We can now measure the same set of matrices in two ways. Choose a small open region S of Gram coordinates around the identity, of positive finite volume. Chapter 199 gives the first answer for the volume of all Y with Gram coordinates in S.

$$
\frac{V_n}{2^n}\,|S|\,\operatorname{mass}(U(n))
$$

To compute it a second way, peel off one column v. Set r = ‖v‖² and m = n−1. The remaining columns contribute a smaller Gram matrix and a list of complex pairings with v. Separating each column into its component along v and its perpendicular part costs a factor 1/r for each complex pairing. The smaller Gram matrix must be corrected by the outer product of those pairings divided by r.

The squared radius of v has density proportional to r to the power m. It cancels all m factors of 1/r. In these coordinates the step from size m to size m+1 multiplies the density by a constant.

$$
\frac{\pi^{m+1}r^m}{m!}\,r^{-m} =\frac{\pi^{m+1}}{m!}
$$

Starting with the single empty matrix, multiply these constants. Their product is V_n/2ⁿ. The second calculation therefore gives (V_n/2ⁿ)|S|. Cancelling this finite positive number in the first calculation forces mass one. The source takes S inside the intersection of the neighbourhoods where both computations apply.

For mixed signs, the compact rotations split into ordinary unitary groups on the two sign blocks. The product of their probability measures gives the compact average by uniqueness of invariant probability. The code supplies a separate probability instance for the compact subgroup in MaximalCompactMinors 150–153. Scaling both calculations together would have missed the independent check supplied by the column computation.

Still assumed are the spherical integration and coordinate measure results. Only the ordinary compact unitary group is being normalised to mass one by this argument.

## 201 · What if we prescribe only some columns?

A full basis fixes the group motion uniquely. A partial list may leave many motions indistinguishable. For instance, a rotation or reflection in the plane is not determined by its first column alone. The collection of lists with one prescribed Gram matrix is called a fibre.

The source introduces a comparison called LeGramFibre. Push a measure m on group motions forward by recording the columns gE. The desired assertion is a bound by the fibre measure over the Gram matrix of E. At a full standard basis the special scale from chapter 199 reappears.

$$
E=I:\qquad m\le \frac{V_n}{2^n}\,dg
$$

This direction is proved for a measure satisfying the fibre condition, and the displayed upper bound itself satisfies that condition. The argument for extending a partial frame uses a second measure supported, up to a null set, on motions that fix the old columns. The new columns must have the right pairings with each other and with the old ones. These are separate constraints. Matching their lengths alone would allow too much.

Combine the motions in order. First the inner motion adds the new columns while keeping the old ones fixed. Then the outer motion moves the entire list together. The law of the product is a convolution of measures. The append lemma carries the bound to the combined list. A special case inserts one standard column at a time.

This is a branch from the Gram calculation. Bessel/FrameFibre uses the full basis comparison and the extension argument. Chapter 189 gets its decay estimate by the separate covering argument in chapter 202. You can follow that path without a frame-extension claim.

Still assumed are the general fibre measure comparisons and the required bounds on each added block. The later applications to Bessel integrals remain outside this checkpoint.

## 202 · How much volume can escape to infinity?

Chapter 189 had a function bounded by a power of 2/‖g‖. To decide whether its integral converges we need to know how much space there is at large norm. Exact volumes are unnecessary. We can cover the region ‖g‖ ≤ R with translated copies of one fixed neighbourhood of the identity.

Take n ≥ 1 and a natural number c. For J a Hermitian involution, g⁻¹ = Jg*J, so ‖g⁻¹‖ = ‖g‖. Suppose two group matrices g and h have norm at most R. Being within 1/R in the ambient matrix space gives the following comparison.

$$
\|gh^{-1}-I\|\le\|g-h\|\,\|h^{-1}\|\le 1
$$

Choose a maximal collection with separation at least 1/R. By maximality every other point is close to a chosen point. By the displayed inequality each is in a right translate of the fixed neighbourhood. Right invariance makes those translates equally expensive. The packing argument takes place in the ambient space of dimension 2n² over the reals.

$$
\begin{gathered}\#\text{centres}\le (1+2R^2)^{2n^2}\\ \le(3R^2)^{2n^2}\qquad(R\ge1)\end{gathered}
$$

The resulting upper bound grows like R to the power 4n². For intuition, double the radius repeatedly. The volume estimate gains a factor 2 raised to 4n² each time, while the decay estimate loses a factor 2 raised to c. The geometric bound shrinks once c exceeds 4n². The source integrates by layers and assumes the stronger c > 8n² to control the constants as well. In particular c ≤ 3(c−4n²), so the layer estimate contributes at most a factor of three.

$$
\int_G(2/\|g\|)^c\,dg\le16^c\, \operatorname{vol}\{g:\|g-I\|\le1\}
$$

This is the identity-map case of a theorem for proper group maps and right-invariant measures finite on compact sets. SquareIntegrability 511 keeps the integrability conclusion. Chapter 189 reserves extra powers for representation growth before applying it.

Still assumed are the finite dimensional packing and layer integration lemmas. The number 8n² is a sufficient condition for this statement. The estimate does not give a divergence threshold.

## 203 · Which determinant is the weight measuring?

We have controlled the volume. Now we need the decay of the function being integrated. Chapter 183 used a product of minors indexed by all integers. A principal minor Δ_S takes rows and columns from the same set S. The empty minor is one. For an invertible matrix x with weights wᵢ between integers a and b, the whole product reduces to

$$
m_w(x)=(\det x)^a\prod_{a<t\le b}\Delta_{\{i:w_i\ge t\}}(x).
$$

For w = (2,−1) the three levels 0, 1 and 2 all select the first row and column. The answer is the cube of the upper left entry divided by the full determinant. This illustrates why negative weights require invertibility. Multiplying all the weight levels together does not mean taking powers of the entries independently.

To negate the weights change t to 1−t. With integer weights the selected set becomes the complement, including the correct treatment of the endpoint. Jacobi’s complementary minor identity then changes the matrix to its inverse.

$$
\begin{gathered}\Delta_S(x^{-1})=\Delta_{S^c}(x)/\det x\\ m_{-w}(x)=m_w(x^{-1})\end{gathered}
$$

For g preserving the sign form, g⁻¹ = Jg*J. In a principal minor the same signs occur on the rows and the columns, so they cancel. The inverse minor is the conjugate of the original. Complementary minors therefore have the same absolute value because |det g| = 1. This is the substitution used in the estimate behind chapter 189.

Still assumed are the integer weight definition and the determinant identities. Inverting the matrix here is essential. For a general matrix the reciprocal of one minor need not be the corresponding minor of its inverse.

## 204 · How a large gap controls a determinant

Return to a positive definite group element g and its sign-block diagonal part a. For a threshold t, raise every weight μᵢ by j, where j is at most the stipulated gap. The index set splits into three pieces.

$$
\begin{gathered}P=\{i:\mu_i\ge t\}\\ B=\{i:\mu_i<t\le\mu_i+j\}\\ Q=\{i:\mu_i+j<t\}\end{gathered}
$$

Only B enters the selected minor when we raise the weights. Its entries lie in an interval of width j with one endpoint excluded. The original gap separates opposite signs in λ, and passing to μ = λ+ρ preserves that separation because the rank counts increase in the same order. All indices in B must have the same sign. Consequently the B submatrices of a and g agree.

For a positive semidefinite matrix, Fischer’s determinant inequality bounds a combined principal minor by the product on two disjoint pieces. In size two it just says ad−|b|² ≤ ad. For the next calculation write Δ for the absolute value of a minor.

$$
\begin{aligned} \Delta_{P\cup B}(a)&\le\Delta_P(a)\Delta_B(a)\\ &=\Delta_P(a)\Delta_{P\cup Q}(g)\\ &\le\Delta_P(a)\Delta_P(g)\Delta_Q(g). \end{aligned}
$$

The middle equality is where both the sign condition and the complement identity in chapter 203 are needed. Multiply over thresholds. Adding j to each weight supplies a whole determinant to power j. The common factors on a can be cancelled because it is positive definite. This gives the denominator estimate used in chapter 189.

$$
|\det a|^j\le |m_{-\mu}(g)|^2
$$

For a general motion g, split off its rotation as in chapter 205. Apply the inequality above to the positive stretch after conjugating by a compact rotation. This bounds the denominator of the coefficient integral from below. In the numerator use 2|uv| ≤ |u|² + |v|². The two squares have the same integral by rotation invariance and that integral cancels the normalising factor. Write a for the block part of the original g. SquareIntegrability 276–303 now gives the following bridge to chapter 202.

$$
\begin{gathered}|c_\lambda(g)|^2 |\det a|^j\le1,\quad (\|g\|/2)^2\le |\det a|\\ |c_\lambda(g)|\le (2/\|g\|)^j\end{gathered}
$$

For the coefficient itself, we can take j = 8n²+1 whenever the gap permits it. For a derived vector multiplied by a norm power C, lines 515–526 first request C+8n²+1 powers of decay. Spending C leaves exactly the same integrable bound up to a constant.

Still assumed are the gap, the positive definite factor and the signed group identity. The gap here controls which indices can enter together. Chapter 193 used the same hypothesis to control the direction of a weight change.

## 205 · Two ways to split the same matrix

How did the proof get a positive definite g in chapter 204? A general element of the signed group can stretch ordinary lengths. Factor it as a rotation k and a positive stretch Z. The delicate part is showing each factor stays in the signed group.

$$
\begin{gathered}P=g^*g,\quad L=\log P,\quad Z=\exp(L/2)\\ Z^2=P,\qquad k=gZ^{-1}\end{gathered}
$$

The positive matrix P has a Hermitian logarithm. Conjugating by J sends P to its inverse. In the logarithm this becomes a minus sign, so L*J + JL = 0. Exponentiation now gives a signed group motion Z. The equation Z² = g*g makes k an ordinary unitary matrix too. Preserving both forms means k commutes with J, which puts k in the compact block group K.

This proves the polar decomposition used in chapter 187. The compact factor is an exponential too. Together the two exponentials supply exactly the two paths used at the end of chapter 194 to propagate the identity.

There is another split in chapter 183. It takes a to be the sign-block diagonal part of g. The following identity explains why the inverse in the coefficient formula is legal.

$$
\begin{gathered}a=(g+JgJ)/2\\ g^{-1}a=\tfrac12(I+g^{-1}(g^{-1})^*)\end{gathered}
$$

The right side is positive definite. In particular a is invertible and a⁻¹g is accretive, meaning its Hermitian part is positive definite. That condition survives small perturbations and invertible congruences. Each principal submatrix is accretive too, hence nonsingular. Every weighted minor used as a denominator in that region is nonzero.

Still assumed are the spectral facts about positive matrices, logarithms and exponentials. The polar rotation k and the block part a play different roles. The block part need not preserve lengths.

## 206 · Why a highest vector gives a complex analytic function

Chapter 186 used a circle average. A rotation is a real motion on a group, yet the proof needs a function analytic inside a complex disc. Where does the extra structure come from? Begin with a highest vector v and a coefficient F(h) obtained by applying a linear test to its translate.

Order the indices by an injective integer list o. Write b for an invertible upper triangular matrix in that order which respects the required sign blocks. Its diagonal supplies the character χ. For a dominant weight w, the product of minors has the transformation law

$$
\begin{gathered}\chi_w(b)=\prod_i b_{ii}^{w_i}\\ m_w(xb)=m_w(x)\chi_w(b).\end{gathered}
$$

Dominance ensures b cannot send a selected column outside the selected rows at a weight threshold. That is what lets the determinant factor. There is a logical subtlety here. HermitianMatrices 240–245 only asks for a sufficient condition. For a one-entry minor take the first row of x to be (1,1,1) and the first column of b to be (1,1,−1). The product entry is 1 + 1 − 1 = 1. It agrees with the product of the first entries even though neither omitted contribution vanishes. The triangular argument gives the stronger term-by-term condition without having to find such cancellations. The source also proves the corresponding left rule for the opposite triangular order. The two rules supplied the powers in the flag calculation in chapter 184.

For the coefficient, define the proposed extension on products where both h and b respect the auxiliary blocks by F̃(hb) = χ_w(b)F(h). If the same product has two decompositions, their discrepancy lies in the group and is triangular. Such a matrix is diagonal with entries on the unit circle. Following its diagonal exponential and using the weights shows that the two proposed values agree.

The remaining issue is differentiability. Near the identity the proof separates a lower part L(Z) from the complementary triangular part. Here L(Z) = N − JN*J, where N keeps only strictly lower entries in the permitted blocks. The highest vector condition uses the parameter −o. The product below has derivative equal to the identity at zero, so it supplies local coordinates.

$$
Z\longmapsto\exp(L(Z))\,(I+Z-L(Z))
$$

The group motion in the first factor is initially real differentiable. Acting on v kills the upper raising terms. What survives is complex linear in the lower entries. The source checks the derivative using real rays with a continuous derivative candidate, then works in the local coordinates and combines the diagonal factors. This produces the holomorphic extension needed for the circle argument.

Still assumed are a compatible continuous coefficient map, the highest vector equations and the specified block and order conditions. Arbitrary smooth functions on a group need not have this extension.

## 207 · Why no negative powers sneak into the disc

Take the diagonal motion D(s) with entries s raised to oᵢ on the unit circle. Individual entries can have negative exponents. Substituting s = 0 in D(s) could therefore be meaningless. The proof first separates the troublesome powers.

Near the identity, write a block matrix x as a lower triangular matrix I+N with ones on the diagonal times an upper triangular matrix b. Here N is strictly lower in the order o. Moving D(s) across I+N changes each potentially nonzero Nᵢⱼ by a strictly positive power.

$$
\begin{gathered}D(s)x=A(s)D(s)b,\quad |s|=1\\ A(s)=I+\sum_{o_i>o_j}s^{o_i-o_j}N_{ij}E_{ij}\end{gathered}
$$

Here Eᵢⱼ has a single one at position (i,j). The lower powers are positive integers. Thus A is a matrix polynomial, defined throughout the disc, with A(0) = I. In the code the exponent is converted to a natural number. That conversion is harmless only because the lower mask makes the entries with the wrong order zero.

The lower factor has diagonal one. The two triangular rules in chapter 206 give m_w(x) = χ_w(b). For x close enough to I the whole curve A(s) stays in the prescribed open neighbourhood for |s| ≤ 1. Compactness of the closed disc lets the proof choose one neighbourhood of x for all s. This keeps the relevant denominators nonzero.

Still assumed are the local factorisation, dominance of w and the allowed block structure. The polynomial A extends to the centre. The original diagonal motion only needs to be evaluated on the boundary.

## 208 · Recover the average used by the kernel

First take a compact group element k sufficiently near the identity. On the unit circle divide its translated coefficient F(D(s)k) by the known diagonal character. Chapter 207 and the extension law turn that quotient into m_w(k) times the extension evaluated along A(s). Multiply by a function q analytic on a neighbourhood of the closed disc. The mean value theorem reads off the centre.

$$
\begin{gathered}\operatorname{mean}_{|s|=1} \frac{F(D(s)k)q(s)}{\chi_w(D(s))}\\ =q(0)\,m_w(k)\,F(I)\end{gathered}
$$

This starts near the identity. Analytic continuation along an allowed path extends the formula to the required k. There is no claim that the same triangular decomposition works globally. PsiKTypes 267–275 applies the continued formula to F(g) = m_ν(kg) at j⁻¹ with order o. The denominator in lines 283–291 uses a separate local factorisation with weight μ, reversed order −o and a single auxiliary block. The test function q contains the factor s raised to the nonnegative exponent N of chapter 186. A positive N forces q(0) = 0. That is the vanishing test outside the cone.

For the second use, assume F continuous and take q constant in s with value the conjugate of m_w(k). The character of the diagonal rotation has absolute value one. Conjugating the translated minor supplies precisely the inverse character in the displayed mean. Left translation preserves the compact measure, so averaging over k gives

$$
\begin{gathered} \int_K F(k)\overline{m_w(k)}\,dk=T_wF(I)\\ T_w=\int_K|m_w(k)|^2\,dk>0. \end{gathered}
$$

Continuity and m_w(I) = 1 give strict positivity on a neighbourhood of positive measure. KernelFixes 99–114 applies this result to the coefficient of a highest vector. In chapter 187 it allows the compact average to move across the integral, producing zero for a forbidden weight and preserving the intended type in the positivity argument.

We have returned to both sides of the integral. Chapter 202 explains the available volume bound, chapter 204 explains the compensating decay, and chapters 205–208 justify the compact tests. Those results feed the reproduction and rigidity argument in chapters 188–195.

Still assumed are the analytic mean value and continuation theorems, the supporting integration lemmas and the global hypotheses of the lift. This closes the local calculations under study here. The conclusion about zeros still depends on the rest of the proposed proof.
