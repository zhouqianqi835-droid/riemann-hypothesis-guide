## 773 · Which local data can we use together?

We want to bound a sum of squared amplitudes. The plan is to compare it with a sum of top densities, then use the sieve to reduce that sum to the bottom estimate of chapter 766. Both steps must see the same entries, measures and characters.

A place is one way of measuring a number. At a finite place the test is divisibility. A nonzero number t and its inverse are integral except at finitely many places. For a finite list of candidates A take all their exceptions together. Also include those for the inverse level, the lattice basis and its inverse, and 1/N. Add conjugates to obtain a stable set T.

$$
t\in A,\ v\notin T\ \Longrightarrow\ |t|_v=1.
$$

One side of the argument now uses the product of completions at T. The other uses the complex embeddings. FillingLevel constructs the finite lattice data with precisely the required level M and character. Here is one check on signs. Conjugation negates the scaled input to the character. An additive character sends a negative input to the reciprocal value, so the two factors on x and its conjugate multiply to one. At zero both factors are one, which rules out interpreting the second value as the negative of the first.

In particular the large-rank subtraction is checked before using the claimed number of available coordinates.

Still assumed are the admissible filling and the existence results on measures, characters and the lattice. We will see why A is finite in chapter 775.

## 774 · Where does the fixed-vector saving go?

Use the notation of chapters 759–766. Let L be the level subgroup inside K, μ the group measure, m the translation mass and B the ratio for an intermediate subgroup Z. The bottom form I₀ satisfies

$$
\begin{gathered}|I_0|m^2\le\mathcal M(Z),\qquad B=\mu(Z)\mu(L)/m^2,\\ |I_0/B|\le\frac{\mathcal M(Z)}{\mu(Z)\mu(L)}.\end{gathered}
$$

This is why the translation volume disappears. The ratio is finite and positive. The volume estimate for K costs 1+2⁻ⁿ and the tail costs another 2⁻ⁿ. Since n=ϱ+1, the excess is 2⁻ϱ≤b⁻⁶. Choosing Z as in chapter 766 saves a factor b⁶ᵏ for each of s selected places. The same Z contains all the projected fixers needed later.

$$
0\le J_0\le (1+b^{-6})b^{-6ks}.
$$

The code proves nonnegativity separately by writing the bottom as an integral of a real square. Only the bound is used in the bottom clause. Dividing every floor and the last-entry density by B preserves exact descent. For j<ϱ the integral returns an ordinary floor. For j=ϱ it uses the sphere formula instead. At a common last entry t the proof tests the density matrix against each rank-one matrix with entries x̄ᵢxⱼ. Every resulting quadratic form is nonnegative. The two unit-frequency estimates survive too, with a deliberately weakened denominator power that chapter 783 will explain.

Still assumed are the rank bounds and integrality of the inverse level outside T. The estimate for K uses the uniform nonunit bound with Q=2.

## 775 · How can one link supply a finite list of heads?

A link records the relation between the two middle spaces. In the open part of the decomposition, a rational motion is built from a head move wₚ, a middle motion σ and two unipotent translations. The hypothesis asks for nonzero leading minors Δ₀ through Δϱ. The last pairing t is handled separately. Its squared norm exceeds N², so t cannot be zero.

For a contributing cut term the relevant nonzero minors are algebraic integers bounded at every complex embedding. There are finitely many. Consecutive ratios therefore lie in a finite set A, even when a ratio itself is not integral.

$$
p_i=\Delta_{i+1}/\Delta_i,\qquad\Delta_0=1.
$$

Choose one contributing term of a nonzero link sum. It supplies σ, a last entry t and a lift of the residue label. Other contributing terms with that link use the same middle motion. The proof checks uniqueness of the parameters and that the larger indexing sum introduces no extra nonzero terms.

Thus a link amplitude becomes a sum over heads p of coset amplitudes. Each coset amplitude is still a sum over two translations. The square is taken after adding the heads. Moving it inside would lose their interference.

Still assumed are nonvanishing of the required leading minors throughout the block and the conditions outside T. The strict inequality |t|²>N² at each infinite place also uses a nonzero discriminant.

## 776 · Why does a Kloosterman sum appear?

Write U for the unipotent translations and L for the level subgroup. Two translations differing on the right by an element of U∩L have the same character. This lets us sum over classes. For an integral group element s, keep just the pairs satisfying the congruence below.

$$
\begin{gathered}u^{-1}xu'\in sL,\\ \mathrm{Kl}(x,s)=\sum_{\rm kept}\chi(u)\overline{\chi(u')}.\end{gathered}
$$

The conjugate is essential. Two surviving pairs can carry opposite weights. Counting pairs alone would miss the character sum.

Now read coordinate (a,b) of the orbital integral of chapter 760’s vector. If the representatives satisfy s⁻¹ab⁻¹ in L, a right translation makes the integrand constant on level classes. Each class has volume μ(L). The contributing classes correspond to the retained pairs, giving exactly μ(L) times the sum above.

Still assumed are the large lattice and measure laws. The quotient U/(U∩L) need not be finite. In the counting identity Lean assigns zero to both a nonsummable series and its undefined counting integral. That identity alone cannot establish convergence. The proof reindexes the nonzero terms. Chapter 777’s rational comparison has a separate summation proof under its representative hypotheses.

## 777 · How does the same sum occur on both sides?

Lift a translation at T to all finite places by putting the identity elsewhere. Approximation supplies a rational translation with the required congruence at T and integral behavior outside. For each class the proof selects one representative. Every admissible rational translation is then represented uniquely up to the appropriate class subgroup.

In the rational sum the block condition becomes precisely the congruence in chapter 776. The phases match too. Thus for a fixed head p the coset amplitude Cₚ is the same Kloosterman scalar times the infinite orbital vector Vₚ.

$$
C_p=\mathrm{Kl}_p V_p.
$$

Let Aₚ(a,b) be the finite scaled array entry evaluated at the inverse of the translated middle motion. Its density factor is hₚ. At a matching pair of coordinates chapter 776 gives

$$
A_p(a,b)V_p=h_p\mu(L)C_p.
$$

Both sides include the same scalar. The proof never cancels it. If the character sum vanishes the equality still holds, which is important when we add the heads.

Still assumed are integrality of the translated motion and the required inverse head entries away from T, as well as the lift of the residue label.

## 778 · What makes the squared amplitude appear?

Choose real weights ρₚ so that ρₚhₚ is the same number w for every head. Form the Gram matrix R of the infinite vectors ρₚVₚ. For one finite coordinate, put its array values into a column v, one per head. The quadratic form expands to

$$
\begin{gathered}v^*Rv=\left\|\sum_p v_p\rho_p V_p\right\|^2\\ =\mu(L)^2w^2\left\|\sum_p C_p\right\|^2.\end{gathered}
$$

The second equality holds on matched coordinates. The common weight comes out of the sum, so all the cross terms have exactly the right coefficients. Every other coordinate still contributes a nonnegative number by the first equality.

For each residue and each first coset b choose the matching second coset. The pair records b. If two residues produce the same pair, their reductions agree. Injectivity of the residue labels within this group therefore prevents double counting. This yields one copy per b and explains the factor counting cosets in Z.

Still assumed are membership of the chosen lifts in Z and the common weight equation. Constructing weights that meet it is a later obligation.

## 779 · What prevents counting an orbit twice?

Group the terms first by the left class and the middle part of the image of the last vector. Fix the common last pairing t. Inside this group the last vector is determined. For each pair of right class and rational motion take the inverse of its translated motion at T. Call these lifts ℓᵢ.

The condition needed in chapter 769 is

$$
\ell_i\ell_j^{-1}\in L\ \Longrightarrow\ i=j.
$$

Here i and j label distinct pairs, after grouping their residues. The common column and last pairing put the relative rational motion in the last stabilizer. Congruence at T and integrality outside T give a global level condition. The class comparison forces the right classes to agree. The remaining stabilizer motion is forced to be trivial.

At this fixed orbit point, chapter 769 uses the positive semidefinite Gram matrix to bound the sum over separated lifts by one stabilizer integral. Within each lift chapter 778 has already handled the distinct residues. Neither argument alone would cover both kinds of repetition.

Still assumed are injectivity of the original labels, a common Gram matrix for these terms and the class and level results used to identify equal pairs.

## 780 · How can a discrete sum be bounded by a sphere integral?

Keep the common last entry t. Write x for the middle component perpendicular to z. The form equation from chapter 770 becomes

$$
N x^*x=t\bar t-N^2.
$$

The points we must count carry a left class as well as a rational vector x. They are highly special. A general integral cannot bound arbitrary samples, since changing values on finitely many points might leave that integral unchanged.

On the quadric take the real part of the weighted sum of stabilizer integrals and replace any negative value by zero. This extends to a step function Ψ with compact support, invariant under small shifts and the level subgroup in the stabilizer. The extension works even before proving positivity of the matrix. At T rebuild the last vector from x and t and evaluate Ψ on it. Impose integrality elsewhere. A Siegel class-sum formula relates the complete weighted count to a density. Nonnegativity lets us restrict the count to the points we need.

The density splits into two factors. The part away from T is bounded using an ideal sum. At T the proof splits the measure along the norm fibers. This bounds the local density in norm by a sphere integral. When converting the integral to the last-entry density, divide by the local modulus of π, the scale used to rebuild the vector. The resulting coefficient includes 1+b⁻⁶ and the product, over complex places, of the positive gaps |t|²−N² raised to k−1.

Still assumed are the imported class-sum identity, the conditions on the lattice and inverse N outside T, and strict positivity of every gap.

## 781 · Why does the large sphere factor disappear?

Let G be the product of the gap powers in chapter 780. Chapter 778 needed the same weight w for each head. The top bound requires the more precise equation w=r√G, with a common scalar r. Squaring that weight puts G on the amplitude side too.

$$
\begin{gathered}G(B/D)\,Y\le (1+b^{-6})\,C\,G\,Q,\\ Y=\sum_i r^2\left\|\sum_p C_{ip}\right\|^2.\end{gathered}
$$

Here B is the mass ratio, Q is the real part of the contraction of the last-entry densities against the common Gram matrix, and C combines the class count with the Siegel constant. D is the number of reduced Bessel subgroup elements times the unipotent order. Multiplying C by D gives the scaled constant. The covering argument gives B/D ≤ μ_H(L)μ(L)² · #Z.Cosets. Here μ_H measures the level in the stabilizer. An upper bound suffices because replacing the volume factor on the left by a smaller number preserves the inequality.

Since G is positive, cancel it. The right side now uses the density divided by B, exactly the normalization of chapter 774. The proof uses positivity twice. Each coordinate square paid for selected residues in chapter 778. The witness i₀ identifies R with one actual Gram matrix, hence R is positive semidefinite. At the common t the weighted fiber sum is already nonnegative, so taking its positive part changed nothing. This identifies Q with the normalized integral.

Still assumed are the common Gram and weight equations. The bound applies at a fixed t. At a zero gap the displayed inequality alone would give no control over Y.

## 782 · Which sum does the sieve actually reduce?

Multiply the normalized finite forms by the local forms at all infinite places. The product theorem supplies a new family J. A rational entry t is read at T as it stands. At each infinite place v it is embedded and multiplied by a positive scale depending on the slot.

Fix two prefixes p and q of length i. Give them a common next input x. Sum over all prefix pairs from A and call the result Fᵢ(x). At the scaled values xᵢ(t) the sum we need is

$$
D_{i+1}=\sum_{t\in A}\operatorname{Re} F_i(x_i(t)).
$$

Each prefix pair may carry a complex value. The complete sum with a shared next input is real and nonnegative by the sieve-system laws. The proof also obtains integrability and lower semicontinuity at the sampled points, so that an upward spike at a single sample cannot be hidden from nearby values.

At i=0 the prefixes are empty. After removing all the entries we reach D₀, bounded by the product of the local bottom allowances. The next problem is how to replace the displayed samples by an integral with a controlled error.

Still assumed are the imported product and positivity laws for sieve systems and the estimates at infinity. Chapter 781’s Gram matrix must still be matched to those infinite factors in the later application.

## 783 · Why keep just three powers of a denominator?

Chapter 764 provided six inverse powers of a positive denominator index. The finite sieve weakens this to three, using D≥1. To see why three suffice, take a frequency y from the number field and group frequencies by the ideal of all integers clearing y. Write d for its norm, the number of residue classes.

For one such ideal at most d labels are needed so that two frequencies with the same label differ by an algebraic integer. This works even if the ideal has no single generator. Inside each label divide every complex plane into half-unit squares. Two points in the same squares at every embedding differ by less than one everywhere. A nonzero algebraic integer cannot do that, by the norm formula.

Thus the infinite-place weights, a product of max(1,‖Φᵥy‖)⁻⁶, have bounded sum per label. The estimate allows a factor 64 · 38 per complex place. The cost per ideal becomes

$$
d\cdot d^{-3}=d^{-2}.
$$

The remaining ideal sum converges. The product formula and the inequality d ≤ denomIndex for frequencies integral outside T turn the actual decay factors into these weights with explicit scale costs. Call the resulting uniform allowance ε. It bounds sums over finite sets of nonzero frequencies integral outside T.

Still assumed are the ideal sum estimate, the totally complex embeddings and the admissible bounds on the frequency scales.

## 784 · Why do inadmissible frequencies vanish?

Extend the entry function to all places. Read the scaled complex coordinates and the components at T. Set the result to zero unless the remaining components are integral. The extension is unchanged by integral translations supported outside T.

Translate the Fourier integral by one such a. Its value H stays the same, yet the character contributes a scalar χ. Consequently

$$
H=\chi(a)H,\quad H\ne0\ \Longrightarrow\ \chi(a)=1.
$$

This must hold for every allowed translation. With the prescribed character normalization, self-duality of the integral lattice forces the frequency label y to be integral away from T. The actual adelic Fourier argument is y divided by the chosen generator δ of the different, the ideal that enters the trace pairing. Confusing the argument and label would change the test.

A nonzero field element gives a unit at every retained component. Thus the local estimates that require a unit apply. Zero is kept separate, since it gives the ordinary integral. The sampling inequality can now use ε from chapter 783 for the other terms.

Still assumed are the normalized additive character, self-duality and the adelic summation inequality. The translation argument supplies only the support restriction.

## 785 · Why does each step have two errors?

Let Wᵢ be the sum of the allowed head weights for prefixes of length i. Poisson summation bounds the samples by the scale factor Pᵢ times an integral and a Fourier error. The factor divides the integral lattice volume by the product of the squared complex scales.

$$
D_{i+1}\le P_i\left(\int F_i+\varepsilon W_i^2\right).
$$

Exact descent evaluates the integral as the real part of the sum over all pairs of length i. But Dᵢ asks their last entries to agree when i is positive. The pairs with unequal entries t and s still have to be paid for.

For these pairs use y=(1/t−1/s)/M. It is nonzero and integral away from T because both inverse entries and 1/M are. The head estimate uses the same ε, this time on a singleton frequency set. Add over pairs with their weights. This costs at most another εWᵢ².

$$
D_{i+1}\le P_i(D_i+2\varepsilon W_i^2).
$$

At i=0 there is only one empty pair. The second allowance is harmless slack. At later steps dropping it without an estimate would confuse a sum over independent entries with a sum over matching ones.

Still assumed are nonnegative weights, both frequency estimates and the sample regularity from chapter 782.

## 786 · Why count products instead of entries?

Return to the leading products of chapter 775. Keep only heads with nonzero weight. At T the weight forces every prefix product to be integral. Away from T that follows from the choice of entries. The infinite-place cutoff first bounds the scaled products. Removing the known scales gives bounds for the complex embeddings of the original products.

A head of length i can therefore be recorded as i bounded algebraic integers. No information is lost because every product is nonzero. If the list of products is δ₁ through δᵢ, start with δ₀=1 and read off

$$
p_j=\delta_{j+1}/\delta_j.
$$

This bounds how many heads occur. The proof also bounds each weight by combining the local indices and the scaled complex norms. Comparing the square of the sum of weights with the accumulated Poisson factors yields

$$
W_i^2\le\Gamma\prod_{a<i}P_a.
$$

The product on the right is the important detail. Chapter 785 multiplies the previous estimate by the next Pᵢ. These factors put every earlier error on the same scale.

Still assumed are the lattice count for bounded algebraic integers and the quantitative bounds on frame scales. Keeping only the final product would lose the order of the entries.

## 787 · How do the two comparisons meet?

Let P be the product of the first i Poisson factors and let m bound the bottom. By chapter 786 each error in chapter 785 costs at most Γε times P. Starting at the empty head, induction gives

$$
D_i\le\left(\prod_{a<i}P_a\right)(m+2i\Gamma\varepsilon).
$$

The error inside the parentheses grows linearly. In the explicit bound, the head weights cost 400 units in the exponent, the frequency sum costs 2002 and the factor 2n costs at most one more. Each unit means n⁹ times the number of infinite places. This accounts for the coefficient 2403.

The amplitude comparison needs only the last entries that occur. The full prefix sum at each common entry is nonnegative, so extending the final set to all of A is safe. The sieve bounds the resulting sum by the displayed expression with i=n.

Now return to chapter 781. Its right side involves the last-entry density paired with a Gram matrix. The sieve just bounded a sum involving the same density paired with the product of the infinite-place forms. To compose the two inequalities the caller must identify these weights and control the remaining constants. That is the function of EnergyEstimate.

Still assumed are the imported sieve-system rules, the arithmetic class-sum formula and the later comparison of constants. The linked EnergyEstimate lines locate the handoff. That file is outside this reading.
