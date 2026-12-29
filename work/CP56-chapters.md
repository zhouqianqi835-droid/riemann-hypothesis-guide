## 744 · What does the local argument still owe?

Chapter 743 joined the forms into one family. To justify its estimates, freeze a position x and vary the starting point g. The two lists p and q prescribe how the frames have been moved. Each frame contributes a correlation, an average that compares values of the cut W at paired points.

There are two ways to take absolute values. Call the two floor functions f and h. With a weight of modulus at most one the triangle inequality gives, at each g,

$$
\begin{gathered}\left|\iint\omega(\sigma\tau^{-1})f(\sigma)\overline{h(\tau)}\right|\\ \le \int|f|\int|h|.\end{gathered}
$$

Integrating in g gives the actual size A(x) on the left and the majorant M(x) on the right. The density of the lists comes later. M remembers support but loses cancellation. For a distant x we can use M. To see a frequency saving we must keep the phase inside A.

The distance test concerns active y. Its inner product at y and yx must be nonzero, and undoing the two prescribed moves must make both points near. Chapter 738 promised a deep coordinate for each such y. We need to justify that promise and show how a possibly different coordinate for every y can shrink the integral.

Still assumed are the cut conditions and the floor measures. Both routes will use the same free coordinates.

## 745 · Which coordinates can still move?

A floor vector y lies on a quadric, a surface defined by one quadratic condition. Treating every coordinate as free would count the wrong measure. The floor basis exposes an orthonormal part X′. Pairing with its columns simply reads off a list of entries.

Keep those entries. Set aside two disjoint blocks elsewhere. For a single vector the measure estimate lets us hold the other coordinates fixed and bound the mass inside one block. This is what “solved” buys here. It need not pick a unique solution of the equation.

$$
\int_{\text{size }j}\!\phi(y_{X'})\,d\rho\,\le\Lambda^{99n(j+6)}B
$$

Here B bounds the ordinary integral of the measurable nonnegative function φ over free entries of size j+4. The loss Λ pays for the discarded directions. For a fixed unit c the corresponding estimate uses j+5 and a different cost including |c| to the power −½.

Why reserve two blocks? The next calculation pairs two vectors. It solves for them in different blocks so their common free coordinates can carry the oscillation.

Still assumed are the chart bounds and the dimension inequality that leaves room for both blocks.

## 746 · How does a free coordinate give a power of decay?

A pairing in the exponent turns the average over y into a Fourier transform evaluated at v. Varying a free entry of v tests many different phases against the same input. Plancherel controls the total squared output across those tests. Scaling that frequency variable changes its measure.

$$
\begin{gathered}Tf(v)=\int\psi(\xi\langle v,y\rangle)f(y)\,d\rho(y)\\ \|Tf\|_2^2\le C_{\rm boxes}(K/|\xi|)^r\|f\|_2^2.\end{gathered}
$$

The input measure is on the quadric. The output measure can be either quadric measure or floor volume, restricted to the stated box. The frequency ξ is a unit. Here r counts free coordinates, K is the kernel bound and the bars denote the place modulus. Each free direction contributes one scale factor. The two boxes cost powers of Λ from chapter 745. The bound concerns squared norms. A bound on the norm itself takes a square root.

The correlation is originally a function of a group element. Invariance lets it descend to the orbit vector. The support estimate bounds the vector size. Shifting v by a fixed vector only multiplies the input by a phase. Later the same argument works in Heisenberg coordinates after centering and scaling.

Still assumed are the underlying Fourier inequality, measurability and support hypotheses. The scale factor may exceed one.

## 747 · Why do both a weight and its reciprocal appear?

Write dₐ for depth, the reciprocal volume of stable pairings in chapter 737, and s for the volume exponent. A prefix of length j carries the weight Hⱼ below. Each stable set has positive finite volume here. Dividing successive weights is legitimate.

$$
H_j=\prod_{a<j}d_a^{-s},\qquad\frac{H_a}{H_{a+1}}=d_a^s.
$$

Large depth makes H small. If we use H to make one square cheap, Cauchy–Schwarz charges the other square its reciprocal. We therefore need two integral estimates. Knowing an average of H alone would say little about the average of 1/H.

For the reciprocal, transport the common short vectors of chapter 736. Their pairings belong to the stable set. This bounds depth above by a function of the free coordinates. Integrating on a section and repeating along the head controls the reciprocal on the near set.

For H itself, compare a stable vector with a common vector in the moving coordinates. This time the common bound controls inverse depth. The integral keeps a restriction to the position ball. The two estimates run over different restricted sets.

Still assumed are the common vector bounds and the chart costs. Neither estimate is a uniform pointwise bound.

## 748 · How can several scalar witnesses control a matrix?

At an active y the cut provides two box representatives. We also need their difference divided by the level to have size index at most 2. In the complex application the level is one, so subtracting the two bounded matrices gives this condition. This already controls the last quotient, where earlier coordinates have been discarded. To restore a coordinate, take a stable product c with controlled inverse. Rescale its vector to pair to one. That gives the short dual used in chapter 731.

The last quotient starts at size index 9. With dual cost 5 each restored floor adds 4·5+12. For ϱ pairs and n=ϱ+1 the final index fits inside the matrix allowance.

$$
9+32\varrho\le99n.
$$

Where do all the witnesses come from? Below j the two adapted heads and nearness supply them. For j>0 the inverse level must have size 1 in the smaller gauge S, and every scalar of size 10n in S must have size 1 in the larger gauge. This transfers the inverse sizes. At j=0 this transfer is unnecessary. From j onward the theorem requires witnesses as input.

Now take the complex case outside the ball. If every remaining cost Dₐ were strictly below T², then 1/T would be a witness on each remaining floor. The resulting matrix bound would put x inside. Thus some Dₐ≥T², giving abstract depth at least T²/π. Equality belongs on this side because the stable disc is open.

Still assumed are the short dual lifting estimates and chapter 738’s scale conditions. The size index is an exponent in a gauge.

## 749 · How do we keep every possible floor in one bound?

First take just one frame. Its pivot P is the floor integral of the absolute correlation from higher floors. Write f for that correlation. The kernel condition forces its support into a near set N. If |f|²≤uv with nonnegative factors and u has mass at most K there, Cauchy–Schwarz gives

$$
P^2\le\left(\int_N u\right)\int v\le K\int v.
$$

Taking u=1 spends the mass of the near points. Later we can choose a different factor to exploit depth. We still need a common quantity to pay for the other square, regardless of which pivot was useful.

Let Eₗ(x) collect the integrated weighted squares from floor l onward. Opening its first integral gives an exact recursion. Here Qₗ is the nonnegative integrated contribution at l.

$$
E_l=Q_l+E_{l+1},\qquad E_l\le E_0.
$$

Thus a bound on E₀ pays for any tail. Dropping earlier terms goes in just one direction. We still have to control these totals as the position varies.

Still assumed are the pairing kernel laws and the mass bound on the relevant support.

## 750 · What does infinity times zero do here?

For two points g and y, let m be the measure of lower translations ν for which the position g⁻¹νy lies inside the ball. We want to keep a correlation square R only when these translations have positive mass. Lean writes a measurable switch using extended nonnegative reals.

$$
\min(\infty\cdot m,R)=\begin{cases}0&m=0\\R&m>0.\end{cases}
$$

In this number system ∞·0 is defined to be zero. Positive mass implies that a suitable translation exists. Existence alone would not justify flipping this switch. A single admissible point can have measure zero.

Factor the group measure into lower translations and a remaining measure. At each floor a bound for the cut square moves the calculation up a floor at a controlled cost. Below ϱ the centered estimate uses frequency M⁻¹ and scale M for the level unit M. Their product has modulus one. At ϱ the translation measure is a point mass and the remaining near set has mass at most one. At ϱ+1 the remaining measure is the quotient measure and the kernel needs no more averaging.

After summing at most n floors the integrated total is bounded by n times the product of the floor costs times the double quotient integral of the original kernel square. That is the quantity chapter 735 can normalize.

Still assumed are Haar measure, the kernel conditions and the estimates for each climb. This is a specific convention for extended nonnegative numbers.

## 751 · Why exchange the two denominators?

Write B and B′ for the two sums of weighted squares before integration in g. Each is divided by its own prefix weight, H or H′. To apply Cauchy–Schwarz we can regroup the factors before taking square roots.

$$
\frac{B}{H}\frac{B'}{H'}=\frac{B}{H'}\frac{B'}{H}.
$$

The product is unchanged. The two separate integrals change. Now the translations fixing B can be used to integrate the other reciprocal weight by chapter 747, and conversely. This is where the frames are coupled. Each sum has to be invariant and vanish away from the near set.

With C the common floor allowance and L the product of the inverse head floor moduli, the resulting target for a squared estimate is

$$
\mathcal P(x)=L^2 C^3 E_0(x) E'_j(x).
$$

One C comes from the input bound and two from separating the frames. The first tail was enlarged to E₀ as in chapter 749. If a size f satisfies f²≤e²𝒫, integrating in x and restoring the density costs e times the one-frame bounds. The squared density, L² and the translation factor leave the reciprocal modulus of the q prefix product.

Still assumed are the position ball for integration, the head size conditions and the change of measure for the second kernel.

## 752 · How can different deep floors give one saving?

Imagine two active points. At the first only floor 2 is deep. At the second only floor 3 is deep. Choosing one floor for both would fail. Instead bound the first pivot by a sum over all eligible floors, keeping the correlation at a only where dₐ≥1/σ. The induction keeps a contribution now or passes it upward. Overlaps are affordable because this is an upper bound.

For positive σ the threshold gives 1≤σdₐ. Chapter 747 turns that into a ratio of weights on the retained set.

$$
1\le\sigma^s d_a^s=\sigma^s H_a/H_{a+1}.
$$

The reciprocal is integrated by a mass bound while the weighted square enters chapter 749’s sum. The cost of squaring the sum over possible floors fits into the floor allowance. The second pivot has another job. If nonzero it provides a translate witnessing the two nearness tests. Thus the first pivot really does encounter active points when its kernel contributes.

With floor mass bounded by V≥1, chapter 751 now gives

$$
M(x)^2\le\sigma^s V^2\mathcal P(x).
$$

For σ≥1 the ordinary estimate already suffices. On distant complex shells chapter 748 gives depth at least T²/π, so π/T² is an available σ. The shell proof uses the slightly looser σ=τ² when 1/T≤τ/2, since π<4. A large s gives room to pay for the growing costs in chapter 739.

Still assumed are the cut, adapted head and position hypotheses. This estimates the positive majorant without oscillation.

## 753 · Where does the inserted wave survive?

The diagonal Gram entry at στ⁻¹ is a pairing of two orbit vectors. Move both by the same isometry t. This preserves their pairing and puts the contributing vectors into controlled boxes. Hence their pairing lies in the size range 200n².

On this range only, the theorem requires the inserted character at η to agree with a character at a unit ξ. The frequencies need not be identified as numbers. Outside the range one of the two correlations vanishes almost everywhere it would matter.

$$
\begin{gathered}G(v)=\int\psi(-\xi\langle v,y\rangle)h(y)\,d\rho(y)\\ \text{inner result}=f(\sigma)\overline{G(v)}.\end{gathered}
$$

Here y denotes the moved second orbit vector and v the first. The minus sign reverses under conjugation. Cauchy–Schwarz in σ now leaves a square integral of G. Chapter 746 bounds it. The two original squares fit into chapter 751’s product.

$$
A(x)^2\le(K/|\xi|)^r\mathcal P(x).
$$

Both this pointwise bound and the next require a cut, a permitted position, Haar measure, j≤ϱ and an adapted p. The condition on q appears when restoring the density in chapter 751.

The complex wave caller simply chooses identical characters. The broader local statement explains why the support calculation appears even there.

Still assumed are a unit frequency representative, the support comparison and the pairing kernel estimates.

## 754 · How can a constant weight leave a frequency?

At j=i+1 compare the two newest head entries pᵢ and qᵢ. Conjugating a translation by the ratio of the two frame moves changes its character. Subtract the original phase. With level unit M the relevant frequency is

$$
\xi=M^{-1}(p_i^{-1}-q_i^{-1}).
$$

The translation calculation gives −ξpᵢ. The Heisenberg coordinates in chapter 746 are rescaled by the inverse entry. Write λ=−ξpᵢ and u=pᵢ⁻¹. The bound uses the modulus of the product λu. Its simplification is

$$
(-\xi p_i)p_i^{-1}=-\xi.
$$

The Fourier coefficient in the centered calculation is actually −λ times the conjugate of u. Its modulus is the same. The sign in the section formula needs a separate pairing calculation. Over the complex numbers conjugation is ordinary complex conjugation. In the general formula it is the involution of the ring.

There is a geometric condition too. The contributing translations must keep both the original and moved point near. Pick a center in that set and control differences from it after a common move. The centered square estimate then applies. Expressing the correlation on the section exhibits the same minus sign in the pairing with the next orbit vector.

The first square now comes from floor i, the second sum starts at i+1. Chapter 749 lets the first square use E₀. The result is exactly the multiplier in chapter 753, even though no wave was inserted.

Still assumed is that ξ is a unit. Over a field this means nonzero. For a general ring even distinct units can have a noninvertible difference of inverses. Equal entries give zero and this estimate cannot be invoked.

## 755 · What makes the shared entry an exact descent?

At an earlier floor a put the same c in both lists and multiply the new form by a measurable test φ(c) of modulus at most one. Denote that successor form by J₊(c) and the lower weighted form by Jₐ[·], with the same overall scalar.

$$
\int\phi(c)J_+(c)\,dc=J_a[\phi(G_{aa})].
$$

The floor measure factors as a scaled swap v(c) taken inversely, with its density, followed by a residual translation n. The updated head density accounts for the power of the modulus of c. The proof uses these changes of variables in the two floor integrals.

$$
\tau=v(c)^{-1}n\sigma,\qquad g'=n\sigma g.
$$

The residual motions leave the tested diagonal entry unchanged. So the common variable becomes the diagonal Gram entry Gₐₐ of the relative motion στ⁻¹. The measure identity and integrability let the integrals be rearranged. Finiteness of the majorant from the shell argument is essential here.

With φ=1 this is exact descent. A character gives the wave identity, including frequency zero. The last join to the top Gram form still uses its own chart in chapter 741.

Still assumed are the big cell measure formula, the use of unitOrOne c in both updates and the fact that almost every c is a unit (over the complex numbers only zero needs the fallback) and the finite majorant.

## 756 · Which pieces have to work together?

Return to the cut function W. The proof needs both control of absolute size and an identity preserving the phase. The same integral supports both jobs because absolute values are taken at different stages.

For a distant position, the matrix comparison forces a deep direction for each active point. Summing over possible directions saves a power in the positive majorant. Summing the shells then gives the finite integral needed for the change of variables.

$$
\text{depth}\to\int M<\infty\to\text{descent}.
$$

For a wave or unequal entries, keep the oscillation. The two phase calculations reduce to a squared Fourier estimate with the same number of free coordinates. Both that estimate and the distance estimate use the same product of weighted squares. Integrating it uses the quotient calculation and the head density.

This explains the order in chapter 743. The shared entry links adjacent forms exactly. An unequal entry instead gives a size bound. Neither assertion can replace the other. Together with the separate top and bottom arguments they supply the local family used in chapter 728.

Still assumed are the coefficient and volume inputs of the local construction. A local family alone does not prove the global second moment or the Riemann hypothesis.
