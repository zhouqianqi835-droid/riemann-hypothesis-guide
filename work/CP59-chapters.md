## 788 · Why do the two weights agree?

Chapter 713 asked how much a map overlaps its translates. Chapter 787 gave us a sieve bound, but the counting argument needs a Gram matrix, a table of inner products. Start with one last entry t and all the heads p ending there. At each complex place the top form is the inner product of two scaled orbital integrals. Multiplying over the places gives the Gram matrix of the global vectors ρₚVₚ of chapter 778.

Why should the finite density hₚ undo the dependence on p? For one earlier entry a write H for the product of |Φᵥ(a)| at the complex places. The product formula says the square root of its finite modulus at T is 1/H. There are no missing factors because a and its inverse are integral outside T. For the power m at that slot we get

$$
H^m(1/H)^m=1.
$$

The fixed frame scales survive in a positive normalization r. The last slot has scale 1/N. Its gap leaves exactly the factor in chapter 781, with G the product of the gaps |Φᵥ(t)|²−N² raised to k−1.

$$
\rho_p h_p=r\sqrt G.
$$

This is why the common scalar comes outside the sum before squaring. Distinct class tuples may share one last entry. Keep every square on the left and use one density sum per distinct t on the right. Choose a witness from each such group. This supplies the Gram representation needed in the sphere bound even when the rational middle motion varies.

Still assumed are admissibility, the product formula, local orbital identities, positive gaps and the distinct class labels of chapter 779.

## 789 · Why is the product safe to sample?

Multiplying the local forms gives the value we want. Chapter 785 also needs to integrate that product in a shared entry. The entry has a separate coordinate in each local factor. Fubini splits the integral, so at frequency zero we descend exactly. At a unit frequency each component is a unit and the separate bounds multiply. The estimate for differences of inverse entries is another clause.

For positivity, the product is entry by entry. A product of Gram entries is the inner product of tensor products. On a common last entry the resulting matrix is positive semidefinite. Testing it on the all-ones vector says the complete sum is nonnegative. Integrating the next shared entry carries this conclusion down a floor.

$$
\sum_{p,q}\langle V_p,V_q\rangle=\Big\|\sum_p V_p\Big\|^2
$$

Individual entries can be negative or complex. That distinction matters when chapter 787 enlarges the set of last entries.

At a sample where the heads depend continuously on the input, the top sum is continuous. Below the top, Fatou’s lemma for the nonnegative integrand gives just the inequality we need for the real sum F.

$$
F(x)\le\liminf_{y\to x}F(y).
$$

Still assumed are integrable local updates, continuity at the top and the local bounds. This argument supplies no upper bound for nearby values from the value at x.

## 790 · What exactly did the sieve buy?

Call a reduction s open if at some chosen place above the first level prime every leading minor of size less than n passes the nonzero test. A rational zero would reduce to zero. So this one place supplies all the nonvanishing needed in chapter 775. It says nothing by itself about the last gap. We still restrict to terms with nonzero discriminant.

For each pair of classes and each open s fixing prescribed vectors at a chosen places, collect amplitudes by link. Within a link add the cut amplitudes, then square the norm. Let L be the sum of those squares. Take any finite collection of nonzero blocks. Chapter 775 names each by its two classes, reduction and middle motion. That motion determines the link, so distinct blocks stay distinct.

The sphere bound controls r²L by a constant times the top sum. Chapter 789 allows the sieve to bound the very same sum. The Poisson factors supply r² again. After removing that positive square, the bound for every finite collection gives

$$
L\le(1+b^{-4})b^{-6ka}D_m\nu^2.
$$

Here ν is the unipotent covolume, a volume per lattice cell. Dₘ is the main second moment D² divided by the product of the Bessel degree and the genus mass, with D the source dimension. The degree cancels against the local bottom factors. The proof budgets the frequency error separately at b⁻¹⁰ times the target before collecting the small factors.

Still assumed are the numerical bounds of admissibility, including comparison with the identity moment, and Weil data. The result is for separate links of the cut function. The full overlap in chapter 713 still needs work.

## 791 · What are these amplitudes measuring?

Take a map P with D input coordinates. Each coordinate is a class and an index of the Bessel function. Apply P, translate the result by the group action ρ(s), then use the adjoint P* to compare it with the original columns. A large entry of Pₛ means two such columns overlap strongly.

The hypothesis called HasAmplitudeBlocks identifies each block with the complex conjugate of a full amplitude sum A divided by ν. Squaring magnitudes removes the conjugation. The squared Hilbert–Schmidt norm adds all entry squares. Write β(s) for it.

$$
\begin{gathered}P_s=P^*\rho(s)P,\\ \beta(s)=\sum_{c,c'}\frac{\|A(c,s,c')\|^2}{\nu^2}.\end{gathered}
$$

Chapter 790 instead squared separate link sums. Even two scalar links of size one can give a full square of zero or four. And A uses the full function, including the Bessel subgroup. To isolate its contribution, call the operator obtained using only that subgroup Rₛ. It is zero outside its reduced image H. The remaining blocks give exactly Pₛ−Rₛ.

Still assumed is the block identity. Moments takes it as an input. SpanningTheorem supplies it for the scaled Poincaré map used in chapter 6.

## 792 · Why can some terms be removed exactly?

Write Ω for the reductions being studied and H for the reduced Bessel subgroup. Restrict Ω for now to avoid every translate ζH from a nonidentity integral scalar with ζζ̄=1. Keep all terms with nonzero discriminant. Among zero-discriminant terms keep those moving the specified isotropic space and having compatible unipotent characters. Call this whole set Γ*.

What else is left outside the subgroup? For each γ with disagreeing characters, some pair uγ=γu′ twists its kernel by a scalar different from one. The pair can depend on γ. The imported proof in Climbing adjusts the weights on the stable family so that each contribution contains an integral over a stabilizer quotient. That integral equals its own nontrivial multiple, so it vanishes. The original individual amplitudes need not vanish.

If the characters agree outside Γ*, the imported classification gives matching leading coefficients down the entire frame. The first vector shows the scalar ζ is integral. Dividing it out puts the motion in the Bessel subgroup.

$$
\gamma=\zeta\gamma_0,\qquad s\in\zeta H.
$$

For ζ=1 this contradicts being outside the subgroup. For ζ≠1 it contradicts the choice of Ω. In this case the indexing set is empty. We can now estimate Γ* alone.

Still assumed are the classification of terms and stability under the two translations. Later we must justify the exclusion on each Ω where we use it.

## 793 · How big can one remaining block be?

Use the cut function from chapter 718 so the positions where two copies meet can be controlled. Related motions occur in families under translations on both sides. Counting every presentation as a new orbit could overwhelm the bound.

For nonzero discriminant, an invertible matrix of frame products rules out a nontrivial stabilizer for the indicated left frame-fixing and right translation groups. The box weights then add to one. Choose a near representative whenever available. A nonzero weighted kernel forces one to exist.

At fixed cell rank j compare the discriminant norm with Nᶠ times a minor norm, where f counts the complex places. When the discriminant is strictly larger, use the open-cell integral. On the other side, including equality, a Schur estimate bounds the orbit using sums of absolute values with frame-fixing groups on both sides. The resulting size w uses an inverse power k/2 of the applicable scale, with lattice indices in the minor estimate.

$$
\|A_{\rm cut}\|\le\nu\sum_{\gamma\ {\rm near}} w_\gamma.
$$

This applies block by block to stable subsets of Γ*. The reduction s must pass the finite character test. This differs from testing rational characters for each γ in chapter 792. On the open-cell side the proof chooses one representative in a larger orbit. Including all eligible representatives for the smaller frame-fixing groups gives an upper bound. The estimate allows us to take absolute values selectively, saving cancellation inside the important links.

Still assumed are the Schur estimate, the geometry of the boxes and the cell classification. The nonzero discriminant freeness argument does not cover the entire second branch.

## 794 · Which pairs does the main estimate keep?

Picture three boxes of amplitudes. Two hold terms of distinct links with nonzero discriminant. A third holds every term whose discriminant is zero. Write d for the discriminant. Lean labels a term by some Λ in the first two boxes and by none in the third.

It would be tempting to test whether two labels are equal. That would accept the pair (none, none). The actual condition for the main contribution is

$$
d_\gamma\ne0,\quad d_{\gamma'}\ne0,\quad \Lambda_\gamma=\Lambda_{\gamma'}.
$$

Add the vectors in each box before taking its norm. Bound the norm of the total by the sum of the box norms and square. For each named box its self-product is precisely a square covered by chapter 790 on open reductions. For all other ordered pairs, including the third box paired with itself, use chapter 793 on the two pieces. This gives a bound by products ν²w(γ)w(γ′).

For fixed classes the first representative already determines the reduction s. Forgetting the reduction when bounding the sum therefore introduces no multiplicity. This is an inequality throughout the triangle step. Different links have never been declared orthogonal.

Still assumed are stability of each piece and summability for regrouping the amplitudes. We need a separate count for the enlarged sum of nonnegative products.

## 795 · Why does restoring the full function cost so little?

Write Dᵢ=|H|D for the identity moment. Let Cν² bound the separate nondegenerate link squares over Ω. For open reductions we have C from chapter 790. First estimate all other pairs.

The proof groups near pairs by how much dimension their common link lacks. Within each group the size bound contains an inverse power of a pair discriminant. An imported weighted count pays for its sum. Different links gain a power from the level. When the links agree but the pair still fails chapter 794, both discriminants vanish. The smaller cell-rank bound pays instead. After dividing by ν² the total extra cost is at most Dᵢ divided by b to the power kf.

Since kf≥40 we can use b⁻⁴⁰Dᵢ. Replacing the full function by its cut costs at most that much again in squared norm. Let E be the sum of squared norms of Pₛ−Rₛ over Ω. The triangle inequality on the entire list of blocks gives

$$
\begin{gathered}\sqrt E\le\sqrt{C+b^{-40}D_i}+b^{-20}\sqrt{D_i}\\ \le\sqrt C+b^{-15}\sqrt{D_i}.\end{gathered}
$$

In the last step two copies of b⁻²⁰ fit inside b⁻¹⁵ since b≥1000. This estimate works for any valid C. That flexibility will let us use a second way to bound the same links.

Still assumed are avoidance of nontrivial scalar cosets, the count by common-link dimension, the denominator estimates, the cutoff bounds and the primitive root hypothesis.

## 796 · What replaces openness near the subgroup?

The reduction group has two factors, one for each level prime. Take Ωᵢ to consist of elements matching some member of H on the entire factor i. Members of H fix the first frame vector. Comparing its leading coefficient at every chosen place in that factor forces any competing norm-one scalar to reduce to one there. The scalar rigidity lemma then gives ζ=1. Chapter 795 applies.

Agreement also forces frame intersections at the f chosen places over that prime and their conjugates. The meeting product counts these with prime factors. A lower bound z on this product gives another estimate for the named link squares. The counting argument now uses the gain from these intersections on pairs within the same link.

$$
C=(b^{2f}/z)^k D_m,\qquad z=p_i^{2f}.
$$

Here pᵢ²≥M/b, where M is the product of the two primes. Admissibility gives Dₘ≤(M/b⁶)^(kf) Dᵢ. The M powers cancel and leave b^(−3kf) Dᵢ, small enough to bound C by b⁻³⁰Dᵢ. Chapter 795 now gives

$$
\sum_{s\in\Omega_i}\|P_s-R_s\|_{\rm HS}^2\le b^{-12}D_i.
$$

Still assumed are the meeting and counting estimates and the comparison of the two primes. The final exponent deliberately leaves slack.

## 797 · Why divide by the size of the subgroup?

Chapter 796 gives a total error at most b⁻¹²|H|D. We want the error of P*P itself at scale D. At the identity R₁ is the identity operator. For s in H, the block formulas give

$$
P_s-R_s=(P^*P-I)R_s.
$$

The subgroup matrices multiply like translations and their adjoints are their inverses. Multiplying on the right by such a unitary matrix preserves the sum of squared entry magnitudes. Every s in H therefore reports exactly the same error.

Keep just H in the nonnegative sum over Ωᵢ. Both sides now have a factor |H| and the group contains the identity. Dividing gives

$$
\|P^*P-I\|_{\rm HS}^2\le b^{-12}D.
$$

Two consequences will go in different directions. First, the triangle inequality with the identity, whose squared norm is D, gives β(1)≤2D. Second, the sharper displayed estimate will protect the length left after projection.

Still assumed are the block formula and translation identities. The equal-error argument only uses s in H.

## 798 · Why deliberately look for a large stabilizer sum?

Return to β(s)=‖Pₛ‖². It is nonnegative. It also has positive type, meaning β(a⁻¹b) is the inner product of two vectors indexed by a and b. Here the vectors are the entries of (ρ(a)P)(ρ(a)P)* and its counterpart for b. Unitarity of ρ makes their inner product depend only on a⁻¹b. In particular β(s)≤β(1).

Let Γ be the subgroup fixing a chosen nonzero frame vector at each of a selected places above the first prime. Either the place or its conjugate can be used for each vector. Write m(Γ) for the sum of β over Γ. Maximize Fᵃm(Γ) over all these choices with F=b⁶ᵏ. Choosing no places gives the sum we want to bound.

If a place is unused, try any allowed vector there. Its stabilizer inside Γ is a candidate with one more restriction. Maximality forces

$$
F^{a+1}m(\Gamma')\le F^a m(\Gamma).
$$

So each such stabilizer has at most 1/F of the mass. This will make vanishing minors rare. If all places were used, there is no such argument. Instead, count scalar cosets using β(s)≤2D. On the rest the meeting product is at least p₀ᶠ. Use the general formula for C in chapter 796 with z=p₀ᶠ, since each vector supplies only one of the two possible labels per place. Chapter 795 then pays for the rest. Together they give m(Γ)≤Dₘ/Fᵃ.

Still assumed are the finite choice of vectors, unitarity, the scalar count and the numerical comparisons of admissibility. The all-places case has its own estimate.

## 799 · How does a small stabilizer rule out many zero minors?

Work over the field with q elements at the unused place. A leading minor is the determinant of Z=A₁ᵀπ(s)A₀. The columns of A₀ select the first ℓ frame vectors. Those of A₁ give the linear forms pairing with them. The ambient dimension is r.

If Z is singular, a nonzero row y kills it. All q multiples of that row do too. To detect whether yZ=0, average a primitive additive character over all column vectors v. A nonzero product yZ produces cancellation. If yZ=0 every summand is one.

$$
\mathbb E_v\,\psi(yZv)=\mathbf1_{yZ=0}.
$$

Now sum over y and weight s by β(s). The two axes y=0 and v=0 cost at most twice the total mass m. Away from the axes, use the inner products from chapter 798. Attach an ordinary coordinate vector to each translated vector and a normalized Fourier vector to each translated linear form. Orthogonality within each family makes the two squared lengths equal to the group size times the respective stabilizer masses.

If each mass is at most Y, Cauchy–Schwarz bounds the real part of the mixed sum by √(qʳ)Y after normalization. Summing over y gives

$$
q\,m_{\rm sing}\le 2m+q^\ell\sqrt{q^r}\,Y.
$$

Still assumed are finite-field character orthogonality and the identification of the inverse-transpose action with the conjugate-place test. This is why chapter 798 needs both kinds of vector.

## 800 · How can an estimate contain its own unknown?

Use Y=m/F from chapter 798. Here b¹⁰≤q≤b¹¹. The rank bound gives 11(2ℓ+r)≤12k, so squaring shows the coefficient of Y is at most F. The right side of chapter 799’s estimate is at most 2m+F(m/F)=3m. Dividing by q gives at most 3m/b¹⁰ per minor. A reduction is open if one place passes every required test. Thus a non-open reduction must fail some test at our particular unused place. Adding the bounds over n minors costs at most b⁻⁴m since 3n≤b⁶. Overlaps only enlarge this upper bound.

Put x=b⁻⁴ and T=Dₘ/Fᵃ. Open reductions avoid even the identity scalar coset H. On those reductions Rₛ=0, so chapters 790 and 795 bound the full open mass by (1+4x)T. Together we have

$$
m\le(1+4x)T+xm.
$$

Since x is tiny, divide by 1−x. The factor (1+4x)/(1−x) is at most 1+9x for 0≤x≤4/9. Lean uses x≤1/10. The all-places case from chapter 798 is stronger still. Undo the weighting by comparing with the empty choice.

$$
\sum_s\|P_s\|_{\rm HS}^2\le(1+9b^{-4})D_m.
$$

This gives the overlap estimate sought in chapter 713. It leaves a different question from chapter 6. How much of P survives projection onto the target?

Still assumed are the block identity, unitarity, admissibility and Weil data. The next argument returns to the local error in chapter 796.

## 801 · How much error survives a projection?

A central idempotent x is a weighted sum of group elements which commutes with every group element and satisfies x²=x. In a unitary action it selects a collection of representation types by orthogonal projection. We want to show that the types discarded from either level factor carry little of P.

Vary one factor i, keeping the other equal to the identity. Write t for such an element and Eₜ=Pₜ−Rₜ. A weighted error now appears.

$$
E_x=\sum_t x(t)E_t.
$$

Taking absolute values of every coefficient could be expensive. Instead, make a function on the whole group equal to Eₛ on H times the variable factor and zero elsewhere. Taking the weighted sum of its right translates is an orthogonal projection on this function space. It cannot increase the sum of squared norms.

At every s in H the weighted sum equals RₛEₓ. Each copy has the same norm. Chapter 796 controls the original function because its support matches H on the other factor. Cancel |H| as in chapter 797 to get ‖Eₓ‖²≤b⁻¹²D.

Still assumed are the group algebra contraction and the left translation identity. No smallness of the coefficient x(1) was needed for this part.

## 802 · Why average over conjugates?

For t supported on one level factor the other component is one. The diagonal blocks of Rₜ then give trace Dψ(t), where ψ is the unipotent character read on reductions and extended by zero outside the reduced unipotent subgroup. The trace reads diagonal blocks at t⁻¹. The identity component at the other prime forces the middle motion in a diagonal lift to be trivial. Right translation of the identity block then supplies ψ(t). Without a unipotent lift those diagonal sums are empty.

The coefficient x(t) is constant on conjugacy classes. Conjugating t and relabelling the sum therefore preserves the weighted trace. We may replace ψ inside it by the mean ψ♮ over all conjugates.

$$
\sum_t x(t)\psi(t)=\sum_t x(t)\psi^\natural(t).
$$

This brings back the finite-place mass estimate of chapter 774. Lift each distinct reduction to a lattice symmetry. The integral of the conjugated character over the integral group K equals its volume times the mean. This integral is constant on each level coset. Different reductions give disjoint cosets, so their squared values times one coset volume fit inside the full mass integral.

The volume and tail bounds give at most twice the squared volume of K times that coset volume. Cancel the positive volumes. The sum of |ψ♮|² over the full group is at most two, so the same holds on one embedded factor.

Still assumed are surjectivity of reduction, the character comparison and the large-lattice estimates at the chosen places and their conjugates.

## 803 · Why is a single coefficient enough?

Take the discarded projection x in one factor. The coefficients at t and t⁻¹ are complex conjugates. Looking at the identity coefficient of x²=x therefore gives

$$
\sum_t|x(t)|^2=\operatorname{Re}x(1)\le b^{-8}/2.
$$

The equality follows from the projection property and symmetry. The inequality is a hypothesis on which types get discarded. With the bound two from chapter 802, Cauchy–Schwarz makes the subgroup trace at most b⁻⁴D in real part.

Since x acts as an orthogonal projection, ‖xP‖² is the trace of P*xP. Split that operator into the subgroup term and Eₓ. The error trace has magnitude at most √D times the Hilbert–Schmidt norm in chapter 801. This costs at most b⁻⁶D. Round the combined cost up to 2b⁻⁴D per factor.

Let e be the product of the two kept projections e₀ and e₁. Decompose the discarded part as (1−e₀)P plus e₀(1−e₁)P. These outputs are orthogonal, and e₀ can only shorten the second. Thus

$$
\|(1-e)P\|_{\rm HS}^2\le4b^{-4}D.
$$

Still assumed are central projections with the stated small complement coefficients and a unitary action. The symbol e here denotes the combined target projection.

## 804 · What does almost preserving length actually guarantee?

Choose any subspace U of the D-dimensional source. Write Πᵤ for orthogonal projection onto U. The squared Hilbert–Schmidt norm of PΠᵤ adds the squared output lengths for an orthonormal basis of U. Chapter 797 bounds the deviation of P*P from the identity. Pairing that deviation with Πᵤ costs at most b⁻⁶√D times √dim U, which fits inside b⁻⁴D.

Projecting onto the target costs at most another 4b⁻⁴D by chapter 803. Restricting the discarded map to U can only decrease its squared norm. Subtract both losses.

$$
\|eP\Pi_U\|_{\rm HS}^2\ge\dim U-5b^{-4}D.
$$

Take U to be the kernel of eP. Its left side is zero, so at most 5b⁻⁴D dimensions can disappear. The allowance uses D even for a single line. When the allowance reaches one, losing a whole line is consistent with this bound. Dividing by dim U would give a very different relative error for a small U.

Here the two paths meet. Chapter 800 bounds overlap across translates. This chapter bounds the length left after projection using the near-subgroup estimate. SpanningTheorem supplies the concrete map, compares the target dimension with the degree and mass from chapter 728, and uses both bounds in chapter 6 to find a translate for each proposed target subspace.

Still assumed are the filling and block hypotheses, the two projection conditions and the separate dimension and translation theorems. The count and orbit estimates used in chapters 793–796 still need their own source review.
