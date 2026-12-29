## 1006 · What does a single norm contribute?

Chapter 1005 tells us how to recover an average from theta tests. To use such tests in an estimate we also need to count what they see. Return to the weighted lattice count of chapter 994. Mark a vector of prescribed norm α instead of marking an arbitrary point. How much of the total mass remains?

Start from chapter 991 with one hyperbolic plane. Its isotropic lines consist of one exceptional line and a family indexed by the real subfield. Vary a shear and extract the Fourier coefficient at a nonzero self-adjoint α. The exceptional constant term drops out. On the vector side the phase uses a half-scaled pairing with the difference between the actual and requested norms.

$$
\text{phase frequency}=x^*x-\alpha.
$$

Averaging kills each nonzero difference. The surviving terms count vectors of exactly that norm. On the other side the shear sum unfolds into an integral. A Gaussian test separates this into an explicit real factor and a density at the finite places. This is the class sum used in chapter 781.

Still assumed are rank at least three and, for the explicit class sum, positivity at every infinite place and a nonnegative compactly supported locally constant test invariant under the chosen level.

## 1007 · How do you measure a thin surface?

The finite density in chapter 1006 raises a basic question. An exact equation can cut out a surface of ambient volume zero. Measuring it by that ambient volume would lose the answer. Instead, first allow a small error in the equation.

At a finite place, a character plays the role of a rotating pointer. The simplest model is a congruence test. For a positive integer q and an integer difference a, average q equally spaced frequencies.

$$
\frac1q\sum_{b=0}^{q-1}e^{2\pi i ba/q}=\mathbf1_{q\mid a}.
$$

The source uses a compact set of skew frequencies and a fixed unit to convert the Hermitian norm difference to a skew coordinate. Orthogonality gives the volume of a thin band times the frequency volume. As the band shrinks, these factors normalize one another. Continuity of the fiber averages recovers the reading at the chosen value.

Still assumed are a continuous nonnegative compactly supported test, a character trivial on traces and a self-dual integral ring for that character and a suitable decomposition of volume into fiber measures. Identifying the untruncated Fourier integral also requires integrability.

## 1008 · Why square a sum before bounding it?

Restrict the points in chapter 1007 to a residue class C, a translated copy of g times the integral lattice in n coordinates. Write a for the modulus of g, the factor by which one coordinate volume changes. The volume of C is aⁿ. Taking absolute values inside the quadratic average G would give that same bound at every frequency, too expensive to integrate.

Multiply G by its conjugate and write the two inputs as x and x+h. Subtracting their quadratic phases leaves an expression linear in x plus a term depending only on h. The x average therefore vanishes for most shifts. If the surviving shifts are confined to an extra lattice of index parameter Q in each coordinate, the two volumes give

$$
|G|^2\le a^n(a/Q)^n.
$$

Here Q is the reciprocal modulus of the auxiliary multiplier w. Taking a square root gains a factor Q to the power −n/2. This comes from cancellation before taking absolute values.

Still assumed are a unimodular form and the integral divisibility test for w. We must also count the frequencies that have this cost.

## 1009 · How many frequencies can share a denominator?

Sort the frequencies by the ideal of integral scalars that clear the scaled frequency. Write Q for the size of the quotient by that ideal. The covering sets of frequencies cleared by each ideal can overlap. The set assigned to this ideal has measure at most √Q divided by a. Multiply this by the square-root bound of chapter 1008.

$$
a^n Q^{-n/2}\frac{\sqrt Q}{a}=a^{n-1}Q^{-(n-1)/2}.
$$

The ideal zeta sum at μ adds the weights Q to the power −μ over ideals of finite positive index. The condition n ≥ 2μ+1 is exactly what keeps our exponent large enough. This explains both the rank threshold and the loss of a single power of the scale.

There is a small logical trap in the preceding measure inequality. An infinite upper bound makes it true immediately. In the finite branch one proves integrability and then uses the integral formula. The zeta estimate makes the bound useful by ruling out infinity under its hypotheses.

Still assumed is the ideal zeta bound at most two. The actual application also has to supply a measure on each surface.

## 1010 · Where does the surface measure come from?

Chapter 1009 bounded a measure subject to a rule. That rule, called disintegration, asks for a family of measures on the level surfaces whose integral over the level parameter recovers ambient volume.

For the identity form the proof changes basis to expose a hyperbolic plane. In those coordinates an earlier chart parametrizes the surface. Send the parameter measure through that chart and then through the basis matrix. The change-of-variables lemma verifies the required rule. In dimension r+1, the box where multiplying every coordinate by u gives an integer is the zero residue class at scale u⁻¹.

$$
\ell_t(\text{box})\le Z(\mu)\,|u|^{-r}.
$$

Here |u| denotes the local modulus and Z the ideal sum. Chapter 1009 explains the exponent r. The theorem constructing the kernel asks for r ≥ 2μ+1. For a finite collection of places one can restrict the adeles to integral values elsewhere and project. The pushed measure carries the factor vol(Ô), and the ideal sum for the collection is bounded by the full one.

Still assumed are the normalized place data. The links show where StandardLevel invokes the kernel and where the global sieve restores the measure factor.

## 1011 · Why does marking a unit vector compare two ranks?

Apply chapter 1006 with α equal to one, the standard lattice indicator and rank j+1. Chapter 994 counted precisely this marked mass by fixing the vector and counting its orthogonal complement. That answer was the mass in rank j. The integral formula evaluates the same quantity differently.

$$
M_j=M_{j+1}D^{1/4}\left(\frac{\pi^{j+1}}{j!}\right)^f\,\mathcal D.
$$

D is the absolute discriminant, f counts complex places and 𝒟 is the finite norm density. The real factor is the Gaussian integral after fixing the norm. The global finite estimate uses the conductor calculation of chapter 994. After removing the integral lattice volume, the remaining factor differs from one by at most 2 to the power −(u+1) in the stated range.

Positivity of the masses makes division legitimate. Taking logarithms turns a long product of consecutive ratios into a sum. Under 8f ≤ 2ᵘ and j ≥ 4u+12 the error in one logarithmic increment is at most 2 divided by 2ᵘ. This is the estimate used for the frame comparison in chapter 871.

Still assumed are j ≥ 2 for the exact recurrence and the stronger size hypotheses for the approximation. The finite and real normalizations both enter the ratio.

## 1012 · Can averaging erase a needed coefficient?

A single norm is a one-by-one Gram matrix. In chapter 98 the frequency is a whole matrix T. An average along a line can vanish even when the original function does not. Why is a family of such averages enough there?

Slide the line first. Commuting a shift along the opposite line past this motion inserts a character. The shifted averages are thus Fourier readings in the opposite variable. With a compatible frame and invertible T, every desired rational frequency R occurs.

$$
-Ta_0^*=R,\qquad a_0=-(T^{-1}R)^*.
$$

Fourier uniqueness now recovers the coefficient from the family. More precisely, proportional shifted means give proportional coefficients after both shifts. Taking a zero family kills the original coefficient. Chapter 98 uses the contrapositive to find a surviving shifted mean.

Still assumed is det T nonzero for this recovery. A single zero mean says much less than vanishing for every shift.

## 1013 · What if a new border makes the frequency singular?

Chapter 1012 used an inverse. Appending a zero row and column destroys that option. The new coefficient instead asks for an average at frequency zero in the added variables. The source rewrites this bordered coefficient as another average of the partial mean.

The extra hypothesis is shear invariance. For the prescribed motions on a nonempty set of places, the partial mean at the chosen point stays fixed. Approximation and periodicity extend this to the central motion being averaged. The average of that constant is its value.

$$
C_{\mathrm{border}}(g)=M(g).
$$

To infer invariance under a larger radical motion, the proof asks for shear invariance throughout the designated frame stabilizer. It assumes both the initial and the moved point belong to it. This is the stronger version used when moving a witness in the exchange argument.

Still assumed are the matching frame, automorphy and the indicated shear condition. This argument identifies an average in the extra direction without inverting the enlarged matrix.

## 1014 · Which rows belong with a given set of columns?

The frame changes in the exchange argument leave a choice of completion. Write k for an invertible matrix completing the chosen first columns Y. Take X to be the complementary rows of its inverse. Reading an off-diagonal block of the identity gives XY=0. But orthogonality alone would even allow X=0.

The partner condition insists that nonzero readings come from such completions, and prescribes the relation between the two test functions for every integral invertible k.

$$
\Phi(X)=\chi(\det k)\,\Psi(Y).
$$

Why the determinant? Stack arbitrary test rows above X in the prescribed order and multiply by k. The lower blocks become zero and identity. Taking determinants leaves just the pairing of the test rows with Y on one side and the determinant of k on the other. The test relation itself remains a hypothesis.

Still assumed for lifting matching tests from a residue ring are a surjective local map and compatibility of the characters on units.

## 1015 · Can two short vectors have a nonzero pairing?

The finite lattice condition also constrains size at infinity. Return to the convergence question of chapter 224. Suppose two vectors y and y′ are in the moved base lattice and the product of their archimedean sizes is at most δ. A rational motion γ has finite components, in the moved coordinates, confined to a fixed compact set.

If the pairing of y′ with γy is nonzero, clear denominators uniformly over that compact set. The product of the resulting absolute values cannot be arbitrarily small. At each infinite place bound the pairing by the matrix norm times the vector sizes. With f infinite places and moved matrices gᵥ this forces

$$
1\le(c\delta)^f\prod_v\|g_v\|.
$$

The useful direction is the contrapositive. A right side below one forces a zero pairing. At equality, the estimate alone decides nothing. The constant is chosen before the moving point and vectors.

Still assumed is a common compact constraint on the finite motion. The estimate controls possible terms in the convergence argument, independently of the partner identity.

## 1016 · Can one choice work at every precision?

A second use of compactness appears in the earlier denominator argument. At each finite precision the image of a character in the units modulo a prime power admits a generator after the adjustment below. Choosing a different group element at each precision would be inadequate.

The proof chooses generator lifts at increasing precision and takes a cluster point γ by compactness. A sufficiently deep congruence kernel fits inside each relevant open subgroup. For the compact totally disconnected group in the theorem, the resulting condition is expressed using every closed subgroup H.

$$
\ker\kappa\subseteq H,\quad\gamma\in H\quad\Longrightarrow\quad H=\Gamma.
$$

This means that powers together with the kernel are dense. It does not require every group element to be a literal power. At the prime two the proof uses squares, which lie in the subgroup generated by five. The congruence to one modulo four excludes the unwanted negative unit in the kernel comparison.

Still assumed are continuity of κ, values congruent to one modulo four and the compact group hypotheses. The next local argument concerns a different sequence of powers, this time among roots of a polynomial.

## 1017 · Why can a string of Hecke roots end only high up?

Chapter 290 needed a string of roots of a local polynomial P. Multiplying a root c by the residue size q may give another root. To force this, study the case in which the next root is missing.

The calculation starts with a nonzero vector fixed by the standard compact subgroup and a simultaneous eigenvector for the Hecke operators. A polynomial in a scaled diagonal translation between two pro-Iwahori averages isolates a direction. Adjoint identities and positivity of the invariant pairing give a lower bound at the end of a string.

$$
P(c)=0,\ P(qc)\ne0\quad\Longrightarrow\quad |c|^2\ge q^{N-2}.
$$

Thus a root strictly below that threshold must continue. At the threshold the inequality allows stopping. The same chain lemma includes a separate orthogonality statement after factors have been removed with the specified divisibility condition.

Still assumed are the unitary pairing, eigenvector and polynomial hypotheses. An arbitrary polynomial need not have this property.

## 1018 · How does half a string force the other half?

Suppose the starting size satisfies |c|² qᵏ = qᴺ. The squared size at step i has exponent N−k+2i. Chapter 1017 therefore forces the next root precisely while 2i+2 is strictly below k. This reaches the lower half including the middle when k is odd.

The adjoint exchanges complementary Hecke degrees up to central translation. Comparing coefficients gives the symmetry taking a nonzero root z to q raised to N−1 divided by its conjugate. On the proposed string it acts by

$$
cq^i\longleftrightarrow cq^{k-1-i}.
$$

For k equal to six the size argument supplies indices zero through two. Reflection supplies five through three. The proof handles both parities without assuming a new strict inequality at the center.

Still assumed is the exact starting norm. The conclusion gives a root at every index below k and leaves multiplicities open.

## 1019 · How is a near-surjection measured without picking a basis?

A root string is one of the inputs to controlling local operators. In the lattice argument of chapters 19–24 we also need a precise meaning for how much of a module an operator misses. Let N be its image plus the chosen power of p times the original module M.

Take any finite list of elements of M. Ask for a square matrix A that mixes them into elements of N, with determinant dividing a fixed power of p.

$$
\forall\Phi\ \exists A:\quad A\Phi\subseteq N,\quad\det A\mid p^\ell.
$$

The operator must preserve M and a natural exponent ℓ within the allowance is fixed before the list. The matrix can depend on the list. One determinant controls the cost of the whole family, which is stronger than clearing each entry separately with the same power. Under composition determinants multiply, so exponent allowances add.

For a finitely generated module over a discrete valuation ring the argument turns this into a relative length bound. If p is a uniformizer, one copy of the quotient by p has length one. For a general p the proof retains that length as a factor. This is where the elementary divisor calculation gets its numerical bound.

Still assumed are the specified ring and finiteness conditions for passing to length. The determinant definition itself works more generally.

## 1020 · What keeps a complex period from cancelling?

Chapter 1019 measured how much of an image survives integrally. But that calculation cannot help if the analytic test has already returned zero. Chapters 76 and 716 both relied on a lower bound for a period, an integral of a product of functions over a group. Its factors can have large absolute values while their product rotates around the complex plane.

Write g and h for two motions determined by the same input s. The functions A and B are matrix coefficients, readings of how a vector overlaps a moved vector. The appendix studies

$$
F(s)=A(g)\overline{B(h)}\,e^{-\phi(s)}.
$$

The phase φ is the difference of the two weighted traces of g−I and h−I. It is purely imaginary. Multiplying by its exponential changes direction without changing size. The goal is to line up the large contributions. The first set of weights is zero on a common positive block and strictly decreases between −B and −3B on alternating signs elsewhere. Here B in the weight bounds denotes a positive scale.

Still assumed are compatible weights and motions. First we will see what phase and size estimates would suffice. Then we will construct the motions that satisfy them.

## 1021 · Why take a matrix logarithm?

To separate direction from size in chapter 1020, examine a motion near the identity. A determinant turns products into products. Once written as scalar exponentials, these factors multiply by adding their chosen exponents. The choice of logarithm matters for complex numbers, so the source defines a specific one along a short path.

$$
Z=\int_0^1(I+tX)^{-1}X\,dt,\qquad e^Z=I+X.
$$

When the Frobenius norm of X is at most one half, every matrix on this path is invertible. Differentiating along the path proves the identity and gives det(I+X) equal to the exponential of the trace of Z. For an isometry of the signed form this logarithm satisfies the corresponding infinitesimal symmetry.

This handles full determinants. The coefficients also involve principal minors, determinants after restricting to selected coordinates. Motion can leave those coordinates and return, even if it is invisible at first order.

Still assumed is the small neighborhood. A later step brings all significant motions into it.

## 1022 · Which motion can a minor miss?

Let Q project onto the selected coordinates. For a single exponential eᴬ the first term in the logarithm of its selected minor is the trace of QA. The quadratic correction records a round trip between the selected block and its complement.

$$
\tfrac12\operatorname{tr}\bigl(QA(I-Q)A\bigr).
$$

For example, take a plane rotation by t and select the first coordinate. The minor is cos t. Its linear change vanishes, and its logarithm starts with −t²/2. The off-diagonal entries of the generator supply both steps of that round trip.

For three ordered exponentials there are also ordered cross terms. The proof scales the block-crossing entries together. Changing their common sign is a block conjugation, so the remainder is even in that scale. It vanishes when the blocks separate. An analytic disk estimate therefore gains a squared crossing factor.

Still assumed are small matrices and an orthogonal projection. The improved remainder bound also needs control of the commutators with Q.

## 1023 · Why does a positive square appear in the exponent?

The rotation in chapter 1022 had a negative quadratic correction. The actual minor is taken after changing the matrix. On each side of eᶻ multiply by an exponential that removes a strictly triangular part within equal-sign blocks. The two masks use opposite orders. Their traces vanish, so the full determinant is unchanged. Individual minors can change.

For an initial segment of the chosen order, write Q for its projection and k for a block-preserving unitary change. The resulting conjugated minor has the form

$$
\exp\!\left(\operatorname{tr}(QZ)+\tfrac14\|QZ-ZQ\|^2+r\right).
$$

The coefficient one quarter comes from combining the three crossing contributions with the signed infinitesimal symmetry. The remainder is bounded by 100,000 times the small radius times the sum of squared commutator norms for Z and k. In particular, the error need not be small relative to the Z term alone.

Still assumed are an injective order with the selected coordinates first, Lie algebra condition on Z and radius at most 1/20. The positive square will enter a denominator.

## 1024 · How do all the minors make one Gaussian?

Multiply the minors with the prescribed powers. For an entry connecting coordinates i and j, only cuts separating them contribute to its squared commutator. Summing the consecutive weight differences across those cuts telescopes to the absolute gap between the endpoint weights.

$$
q=\tfrac14\sum_{i,j}|w_i-w_j|\,|Z_{ij}|^2.
$$

Here w is the negative shifted parameter used in the denominator. There the exponential contains positive q, so the quotient contributes exp(−q). This predicts a tall central region and rapid decay where differently weighted coordinates mix. Motions within equal weights do not pay this cost.

After integration over the compact group, divide the coefficient by the exponential of the lowest-weight trace. The proof places the result within one tenth of exp(−q) plus exp(−100T) of that real number. The additive error still matters when the Gaussian is tiny.

Still assumed are the gap and dimension bounds, the logarithmic size bound on T and a radius δ with δT at most 10⁻¹². The phase of the two coefficients must still match.

## 1025 · Why does the same phase work after taking logs?

Chapter 1024 extracted a trace of a logarithm. Chapter 1020 prescribed φ using the difference of weighted traces of the original displacements X=(g−I,h−I). Write P for that linear difference. Why are these compatible?

Under the phase hypothesis, multiplication of group elements adds φ. But multiplying I+X by I+Y introduces X+Y+XY. Comparing the two descriptions kills P(XY). The source iterates the identity on powers. All higher terms in the logarithm disappear under P.

$$
P(\log(I+X))=P(X)=\phi(s).
$$

The source justifies this through the integral for the logarithm. With conjugation on the second coefficient, the factor in chapter 1020 now removes the combined phase exactly. Only the estimates of the two remaining amplitudes are approximate.

Still assumed are the additive phase rule and a small displacement in both components. A large compact rotation might violate that size condition while paying no Gaussian cost.

## 1026 · Can a large rotation hide inside the peak?

Yes. The common zero-weight block of chapter 1020 can rotate freely. Measuring only the part that mixes opposite signs does not directly bound distance from the identity. Fortunately, the integration group contains matching unitary rotations on that common block.

The localization proof chooses one such rotation to correct the first block. The trace relation and the weight inequalities control the remaining entries in both matrices. If the sum of squared noncompact parts is at most r², with 0 < r ≤ 1/6, one obtains another point t with

$$
F(t)=F(s),\;\max(\|g_t-I\|,\|h_t-I\|)\le4r.
$$

This is a pointwise substitution to prove an inequality about a value. It does not replace the integration variable by a possibly many-to-one choice of t. Outside the near region, a separate estimate bounds the original absolute value by exp(−100T).

Still assumed are the common block action and the scale conditions. Both parameters must meet the large-gap condition, including the dimension term 500 times the respective dimension cubed and an additional h ≥ 10³⁰T³, with T ≥ 1 and cutoff rT equal to 10⁻¹³.

## 1027 · How does the local estimate survive integration?

Even a tiny error at every point could accumulate over a group of infinite volume. Combine the near and far bounds with an integrable decay function G. The proof obtains both |F| ≤ G and an inequality putting F close to the region where its real part is at least half its magnitude.

$$
|F|\le2\operatorname{Re}F+6\beta^{-50N}G.
$$

Here N is the square of the sum of the two dimensions. Switch from the near estimate in Frobenius norm to the paired operator norm. On a ball of radius 1/(200β⁵) about the identity, |F| is at least one quarter. Covering bounds the volume of the larger region, where both matrix norms are at most β+1, by β raised to 16N times the small ball volume.

Integrate the displayed inequality. The integrated error is small compared with the mass secured by the ball. Absorbing it gives the large region volume bounded by β raised to 20N times the magnitude of the integral of F. A positive volume therefore forces a nonzero integral.

Still assumed are a proper first projection, continuous second projection, the measure conditions, β at least 10¹², dimension and parameter bounds, and the large gap. We still owe an example satisfying the phase and symmetry assumptions together.

## 1028 · What geometry can force those trace identities?

To build the pair of motions promised in chapter 1027, put a smaller signed space of dimension m inside one of dimension n = m+2d+1. Alongside the embedded space choose d+1 independent columns v₀ through v_d. The first d pair to zero with all the columns. The last has squared signed length plus or minus one. The embedded space is orthogonal to these columns.

A motion g is allowed when Y=g−I sends each column into the span of the earlier ones. This is what lowering a flag means. Its induced motion h on the smaller space is defined modulo the first d columns. With embedding i and initial columns V, the rule is

$$
Yi=i(h-I)+VC.
$$

The correction VC is allowed to be nonzero. Ignoring it would impose a stronger condition. For stationarity, the large diagonal weight must also shift each initial column to its successor and compress to the smaller weight on the embedded space.

Still assumed is existence of these columns. Their construction starts with a polynomial identity.

## 1029 · How can a polynomial build orthogonal columns?

Take L distinct real nodes xᵢ and let p be the monic polynomial with these roots. Interpolate a polynomial F of degree below L from its values at the nodes. Compare the coefficients of degree L−1 on the two sides.

$$
\sum_i\frac{F(x_i)}{p'(x_i)}=[X^{L-1}]F.
$$

At nodes −1, 0, 1 the weights are one half, negative one and one half. They kill constants and linear functions. They give one on the square. This is precisely the pattern of zero pairings and one surviving pairing needed in chapter 1028.

For ordered nodes the signs of the derivatives alternate. A signed inner product can supply those signs, while the magnitudes can be divided between two vectors by taking square roots. A second interpolation identity evaluates away from all nodes to normalize the smaller space.

Still assumed are distinct nodes and the degree cutoff. The source states the leading term version for monic F.

## 1030 · Where do the two sets of weights meet?

Use the decreasing negative weights as the roots xᵢ of p and the increasing nonnegative weights as the roots of q. The sets are disjoint. Write L and L′ for their sizes with L=L′+2d+1. Send a polynomial F to a vector whose entries on the alternating block are

$$
[F]_i=\frac{F(x_i)}{\sqrt{|p'(x_i)q(x_i)|}}.
$$

Take vₐ from Xᵃq. Multiplication by the large weight diagonal advances a to a+1. Pairing two such vectors reduces, up to a fixed sign, to chapter 1029 with the polynomial X raised to a+b times q. Its degree reaches L−1 only when both indices equal d. That last pairing has sign (−1) raised to L′.

For each small root remove its factor from q, evaluate the remaining polynomial and rescale. These columns give the isometry on the alternating block. Use the identity on the shared zero block. The file checks compression of the weights as well as the Gram matrix and bounds the resulting entries using node separation.

Still assumed are the steep signs, opposite ordering, size bounds and exact dimension difference. Constructing the columns solves the geometric part of stationarity.

## 1031 · Why is the leftover phase purely imaginary?

Use the columns from chapter 1030 to define the position group. For each g, record σ(g), the sum of the coefficients one step above the diagonal in the lowering action of g−I. In a product, the mixed term lowers by at least two steps. It cannot affect these coefficients. Thus σ adds under products and negates under inversion.

For an isometry the adjoint relative to the signed form is the inverse. The stationary trace formula counts the forward sum and the conjugate of the adjoint sum. The result is

$$
\phi(g)=\sigma(g)-\overline{\sigma(g)}.
$$

Its real part is zero. The unweighted displacement traces agree as well. Because the embedding acts as the identity on the common zero block, matched rotations are available. These are the conditions needed for chapters 1025 and 1026.

Still assumed for applying the integral result through another group are properness, coverage of the position group and compatibility with the induced action. The next step follows the two applications separately.

## 1032 · Where is the period bound actually spent?

First return to chapter 716. LargeFunction supplies a map onto the position group with the specified lowering and induced actions. Chapter 1027 then bounds a volume in terms of a period. This is why the positive ball in that argument can detect cancellation.

The second use is the adjacent-rank case in chapter 76. Here d=0, so there are no one-step coefficients to sum. The construction completes the isometry with a single vector of positive signed length. Conjugating the ordinary inclusion by this basis change realizes the group. For a suitable y the result has the shape

$$
\begin{gathered}\operatorname{vol}(B_1)\le\beta^{20N}|I_y|,\\ I_y=\int A(g)\overline{B(y^{-1}(g\oplus1)y)}\,dg.\end{gathered}
$$

The same y must make the period large enough and have squared norm at most β. Entry bounds from chapter 1030 pay for that second demand. This supplies a local ingredient in the translated test argument. The global proof still has to combine places and handle the other terms.

Still assumed are even alternating block length for the smaller space, the two signed steepness conditions and the stated size and gap inequalities. These hypotheses tie the choices together.

## 1033 · How do these estimates reach a hypothetical zero?

The period calculations support detection of forms. The lattice calculations control how much volume can be lost. Return to the exact comparison in chapter 8. There are n independent vectors in dimension D. Write M for the common baseline, L for the logarithmic loss, I for the index allowance per dimension and T for the combined prime remainder. The lower bound and the ceiling concern the very same family.

$$
D(M-3L)\le n(M-mT+L)+2DI.
$$

Move nmT to the left. Since n ≤ D and M+L is nonnegative, replace n(M+L) by D(M+L) on the right. The M terms cancel. Thus nmT ≤ D(4L+2I). The construction also gives D ≤ 2n and n positive. This is exactly where keeping many directions matters.

The one-sided estimate then gives the eventual prime remainder bound for each eligible auxiliary prime. At s=1 the proof uses known nonvanishing for nonprincipal characters. For any other suspected zero with real part above one half, choose an exponent strictly between one half and that real part. The criterion of chapter 3 excludes a zero for the induced character. Its L-value is the original value times extra factors. If the product is nonzero, the original value cannot be zero either.

Still assumed are the inequalities and prime criterion proved earlier. The conclusion so far is nonvanishing on the right, with the principal pole excluded.

## 1034 · Which statement does the last line give?

Apply chapter 1033 to a zero in the open strip. The functional equation supplies a reflected zero for the inverse character. The right-half-plane bound applies to both characters. If σ is the first real part, the two inequalities force equality.

$$
\sigma\le\tfrac12,\quad 1-\sigma\le\tfrac12\quad\Longrightarrow\quad \sigma=\tfrac12.
$$

For zeta the source takes a separate route through completed zeta. It excludes zero using the known value there and checks the gamma factor after excluding the negative even integers. Reflection and the character modulo one then give the same pair of inequalities. The exported riemannHypothesis has Mathlib’s RiemannHypothesis as its declared type.

The project also exports the explicit zeta version, Dirichlet nonvanishing on the right, the open-strip Dirichlet statement and its primitive special case. The separate comparison file contains five placeholders for matching these statements. It lies outside the solution import graph.

Still assumed in this reading are the correctness of the underlying Lean development and its library dependencies. The source audit checks the files, imports and statement names. The standalone checks test selected deductions. Neither establishes kernel acceptance of the complete project.
