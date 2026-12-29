## 757 · What replaces distance at a finite place?

At infinity the proof tested how large the entries of a matrix could be. At a finite place, think of a single prime and ask how many powers of it are needed to clear the denominators. The actual calculation can handle a finite collection of places together. The local numbers form a ring A and the integral ones form a subring R.

Write K for the group of form-preserving matrices whose entries and inverse entries are integral. A level g is integral and invertible in A. The smaller group K(g) imposes an extra condition.

$$
K(g)=\{x\in K:(x-I)/g\text{ integral}\}.
$$

This distinction matters. For example, 3 has an inverse among 3-adic numbers but its inverse is outside the 3-adic integers. Dividing by 3 in the ambient field makes the congruence test meaningful. It does not make every integral matrix pass.

The bottom estimate will single out K(g). The top estimate will average vectors with the same last entry. Both calculations need the volume of the congruence classes and the same choice of test vector.

Still assumed are the integral form, a compatible basis and the hypotheses on the level. StandardLevel constructs ordinary lattice data. The extra rank, ideal sum, trace and group hypotheses for large data enter separately. The rings themselves may be infinite.

## 758 · Can changing an earlier floor hide a bad entry?

One floor translation has a vector v and a central coordinate β. Call its matrix h(v,β). The question is whether some motion u from a subgroup of earlier translations can put this matrix into K(g).

$$
\begin{gathered}\exists u\in S:\ u h(v,\beta)\in K(g)\\ \iff v/g\text{ and }\beta/g\text{ are integral}.\end{gathered}
$$

The forward direction is the interesting one. Earlier motions leave the decisive entries visible. Reading the vector entries gives v=gw for an integral w. The central entry also contains a quadratic correction in v. Once v is divisible by g, that correction divided by g is integral, so the central entry detects β/g.

In the reverse direction both coordinates already pass. The matrix itself lies in the level group and one can choose the identity for u. This turns a set defined by an existential quantifier into a product of boxes whose measure can be computed.

Still assumed are that S lies below this floor and that g is fixed by the involution. Allowing motions that change the tested entries would break the inference.

## 759 · Which volume are we actually computing?

Let U be the group built from the translating floors. Write L for K(g). Chapter 758 computes the mass of one level box even in the presence of earlier translations. Integrate the floors in succession. At every step a nonempty translated box costs the same as the original.

$$
m_U=\operatorname{vol}_U(U\cap L)=\prod_{a<\varrho}m_a(g).
$$

Each vector entry contributes the modulus |g|. The skew central entry contributes its square root. Together they give the floor factor mₐ(g). This number measures translations inside L. The ambient group has its own measure μ. Its value μ(L) includes directions outside U. Treating the two as interchangeable would give the wrong normalization later.

Why may we use Haar measure on the whole group? The constructed measure is right invariant. Compare it with a two-sided Haar measure. The scalar is nonzero by the construction and finite because K has finite constructed mass and positive Haar mass. This gives the required Haar property.

Still assumed are unimodularity and the lattice bounds. The normalization assigning mass one to K under the last stabilizer measure is a third statement.

## 760 · Why turn one character into a vector?

Choose a subgroup Z between L=K(g) and K. On a product uℓ with u in U and ℓ in L, use χ(uℓ)=ψ(σ(u)/g), where σ sums the specified entries just above the diagonal. Set it to zero outside UL. This works because changing the decomposition changes u by a motion on which the character is trivial.

For each class Lz in Z take one coordinate. The extended character χ is unchanged by multiplication on the right by L, so the representative of Lz does not matter.

$$
W(y)_{Lz}=\chi(yz^{-1}).
$$

The inner product at y and yx now uses matching coordinates. If it is nonzero at least one class contributes on both sides. This gives motions putting the two points into the integral box with their relative position in L. It supplies the closeness needed in chapter 748.

Averaging over U counts each contributing class with the mass mᵤ of chapter 759. On the quotient this gives mᵤ times the integrated squared norm equal to μ(Z). The integral of the squared pairing, multiplied by mᵤ, is at most

$$
B_Z=\mu(Z)\mu(L)/m_U^2.
$$

Still assumed are the large lattice hypotheses and the character law. Only the implication from a nonzero inner product to a common coordinate is needed here.

## 761 · How does depth become a count?

At infinity, depth was the reciprocal of a disc area. Here the stable pairings are closed under addition and integral scaling. They contain a neighborhood of zero and are bounded. The proof puts a vector and the difference of its two lifts into one lattice. It orders the coordinates so that the relevant pairing is the leading one after the forbidden coordinates vanish. The possible leading values form cR for some c invertible in A.

Nearness at the next floor ensures cR lies inside R. It is now an ideal I of R. Since R has volume one and is partitioned into equally large translates of I, the volume of one piece is the reciprocal of the number of pieces.

$$
d_a=\frac{1}{\operatorname{vol}(I)}=\#(R/I).
$$

The quotient counts classes. The ideal itself may be infinite. For example, multiples of 9 in the 3-adic integers occupy one of nine classes. Their depth is nine. The generator 9 is invertible in the field even though it cannot be inverted inside the integers.

The same counting device will measure how bad the denominators of an entire matrix are. We must keep that second ideal separate from the one belonging to a single floor.

Still assumed are the local structure of the integral ring and the nearness hypothesis for the index interpretation.

## 762 · Why must one of the floor ideals be small?

Let J consist of integral scalars clearing every entry of (x−I)/g. It is a principal ideal cR. A high index means few scalars succeed. We want to apply chapter 748 in reverse, but its inverse-size tests must all use the same scale.

First look where the majorant is nonzero. The leading products of each list are integral. This need not hold entry by entry. The list 3, 1/3 has integral products 3 and 1. Common multiples of the two families of products, their conjugates and g give one scale α fitting both lists.

Suppose every remaining stable set at an active point had volume greater than σ², with 0<σ<1. Choose a generator for each and a common multiple C fixed by conjugation. The construction gives |C|≥σ^(4n), where bars denote the local volume multiplier. In the enlarged scale α to the power 10n times C, all the inverse tests pass.

Chapter 748 now makes the following scalar clear the whole matrix.

$$
(\alpha^{10n}C)^{99n}\in J.
$$

If J has sufficiently high index, divisibility by c forces X=|C| to the power 99n to satisfy X≤σ to the power 400n². Yet X is at least σ to the power 396n². The strict gap is impossible. So each active point has some remaining floor of depth at least 1/σ².

Still assumed are the size allowance in FiniteDepth 483–494 and the large lattice conditions. The chosen floor may depend on the point.

## 763 · Why is one shell allowed many gauges?

Group positions by the least power H of two covering the index N of their denominator ideal. For N=1 use H=1. Otherwise the previous power fails. In either case

$$
N\le H\le 2N.
$$

An index alone does not specify an ideal in a product of local rings. Several ideals can land in the same shell. The proof assigns a gauge to each ideal, using its generator times its conjugate as scale. Its loss is at most the original loss times H².

To count the gauges, use the assumed bound on the sum of inverse powers of ideal indices. Each ideal of index at most H contributes at least H to the power −m. A sum at most two therefore permits at most 2Hᵐ ideals.

Chapter 762 supplies depth on high shells and chapter 752 turns it into a saving. The rank margin pays for the gauges and their number. The resulting shell estimate with gain parameter one proves that the majorant has finite integral. This supplies exactly the convergence used for earlier descent in chapter 755.

Still assumed are the ideal sum bound and the rank requirement k≥r+10⁸n⁴ for the shell estimate. For finiteness alone the caller takes r=0.

## 764 · When can we replace a frequency?

For an inserted character we test ξ only on a bounded set of entries z. With β the power of α defining that set, βz is integral. Choose an invertible η of the form ξ+cβ with c integral and with the additional divisibility properties needed for the bound.

$$
\psi(\eta z)=\psi(\xi z)\psi(c\beta z)=\psi(\xi z).
$$

The character is trivial on those integral products. This gives freedom to improve the representative. The other branch compares head entries. Chapter 754 requires the exact level-scaled difference of inverses there, so the proof keeps η=ξ.

In both branches an integral multiplier w makes ξw integral. This connects the estimate for η back to the denominator index D of ξ. Twelve powers of the square-root saving pay for D to the power −6, alongside the gauge costs. The remaining factor is the square root of the generalized index of ξ raised to t. It need not be small at every input.

Still assumed are a unit ξ and the large rank and exponent margins in FiniteShells 477–490. No division by a zero frequency is needed for descent.

## 765 · What survives the average over Z?

With L=K(g), integrate over Z without dividing by its volume. The mass is

$$
\mathcal M(Z)=\int_G\left|\int_Z\chi(yxy^{-1})\,dy\right|^2dx.
$$

For x inside L, conjugating by an integral isometry keeps x inside L. The character there is one. The inner integral equals μ(Z), so the contribution is exactly μ(Z)²μ(L). This is also a lower bound for the total.

Outside L, assume every integral element invertible in A whose inverse leaves R has modulus at most 1/Q. If every stable set at one active point were larger than that, all floors would supply witnesses with integral inverses. Chapter 748 at scale one would then put x back inside L.

Depth and shell summation bound the outside contribution. Spare powers of Q absorb a power of two since Q≥2. Restoring the factors from chapter 760 gives

$$
\mathcal M(Z)\le\mu(Z)\mu(L)\big(\mu(Z)+Q^{-t}\big).
$$

Still assumed are the nonunit bound and k≥t+2·10⁹n⁴. The exact contribution is from the level group even when Z is larger.

## 766 · Why does fixing one vector help?

The sieve specifies nonzero vectors at selected places. At a selected place above the first level prime p the reduction map reaches the required finite linear action. A fixed nonzero vector can be moved to any of pʳ−1 nonzero vectors. The subgroup fixing that vector has precisely this index. The proof transfers the index to a subgroup Z of K containing the level group.

Thus μ(Z)=μ(K)/(pʳ−1). Compare the upper bound of chapter 765 for Z with the inside contribution for K. At the chosen places the nonunits have sufficiently small volume, and the index and error estimates together give

$$
\frac{\mathcal M(Z)}{\mu(Z)}b^{6k}\le\frac{\mathcal M(K)}{\mu(K)}.
$$

For several places, group each selected place with its conjugate and keep a residual block. The residual block uses K and contributes factor one. The group measure becomes a scalar times a product measure. For a finite positive scalar c the mass scales by c³ because the inner integral is squared. Both sides of the cross-multiplied comparison acquire the same fourth power. Lean retains the common factor on each side without dividing it out.

So s selected places give a factor b to the power 6ks. This settles a bottom estimate. It tells us nothing yet about positivity at the top.

The resulting Z contains the local images of simultaneous fixers. Membership in Z alone does not assert the reverse implication.

Still assumed are an admissible filling, the reduction and size hypotheses and integrality of the inverse level away from the places in use. The index uses the stabilizer of a vector. Fixing just its span could allow more symmetries.

## 767 · What is the vector at the top?

Chapter 760 gave a vector W indexed by level classes. For a head p and top floor motion ℓ, pair W(y) with W(ℓwₚ⁻¹y) in all ordered pairs of coordinates. Integrate in y and multiply by the one-head density. The resulting array Aₚ(ℓ) is another vector. Here wₚ is the move prescribed by p.

For a fixed head the array vanishes outside a compact set of floor motions. Indeed when it contributes there are two bounded points y and y′ with y′=ℓwₚ⁻¹y. Solving gives ℓ=y′y⁻¹wₚ. Small changes of head and motion preserve the array because the level subgroup is open and the contributing inputs lie in a common compact set.

After unfolding the inner product, the weighted form on floor ϱ becomes

$$
\int\phi(\ell^{-1})\langle A_p(\ell),A_q(\ell)\rangle\,d\nu(\ell).
$$

The inverse matters. The phase φ reads the last Gram entry of the inverse motion. The measure ν combines the last floor and its stabilizer. We can now ask if the entire integral can be sorted by the image of the last vector.

TopCorrelation proves joint integrability of the unfolded pairing and equality of the two distributions under substitution. Compact support of the final array alone would not justify every interchange.

Still assumed are the large lattice data and the measure laws for the group and the quotient.

## 768 · Does the choice of a lift affect the answer?

Put e=ℓ⁻¹z, where z is the last frame vector. A lift is any floor motion giving this e. Two lifts ℓ and ℓ′ differ by left multiplication by a member of H, the group fixing z inside this floor.

$$
\ell^{-1}z=(\ell')^{-1}z\ \Longrightarrow\ \ell' \ell^{-1}\in H.
$$

For a chosen lift average the paired arrays from chapter 767 over all hℓ with h in H. Call the result Fₚq(e). A different lift changes the integration variable by right multiplication inside H. Right invariance gives exactly the same answer. Where there is no lift the definition returns zero.

This justifies the code choosing an arbitrary witness of existence. It does not show that the choice itself varies continuously. The proof constructs small motions lifting nearby points on the quadric. Local constancy of the arrays makes the averaged value unchanged there.

The result agrees on the quadric with a compactly supported step function. This will let us use the coordinate formula for the last entry without making a global continuous choice of lift.

Still assumed are openness of the units for the local construction, the stabilizer measure and the compact support estimates.

## 769 · When can we add the contributions of several lifts?

Take a positive semidefinite matrix R of coefficients for a finite collection of heads. At a fixed motion, read one coordinate x from every array A and put those readings into a column vₓ. The whole weighted pairing is a sum of nonnegative numbers.

$$
\sum_x v_x^* R v_x\ge 0.
$$

This makes it safe to keep just part of the integral over H. A single lift gives a whole congruence class in H on which its contribution is constant. But two lifts might describe the very same class.

To add the contributions, require that ℓᵢℓⱼ⁻¹ in L implies i=j. If two translated indicators were both on at h, taking the inverse of one product times the other would cancel h and violate this condition. So at most one is on at a time.

The sum of the sampled values times the stabilizer measure of L is therefore bounded by the weighted fiber pairing. Equality would require more information about what happens off the sampled classes. This is the comparison used when bounding a sum of individual links.

Still assumed are a common orbit point and the separation test. Positivity controls omission, while separation controls duplication.

## 770 · Which vectors have the prescribed last entry?

Let z have squared form value −N and write t for its pairing with e. In coordinates perpendicular to z, write e as x minus a multiple of z. The pairing determines that multiple. Requiring e to have the same form value as z then determines the sphere for x.

$$
\begin{gathered}e=x-(t/N)z,\quad x\perp z\\ \langle e,e\rangle=x^*x-t\bar t/N\\ x^*x=t\bar t/N-N.\end{gathered}
$$

A sphere here means a level set of a quadratic form. Its measure comes from splitting volume according to the form value. Taking ordinary ambient volume of a thin level set would miss the conditional measure.

There is a scale factor too. Choose an element π with π times its conjugate equal to N. This π is a local scalar. In the normalized basis the last direction uses z/π, so its coefficient is −t divided by the conjugate of π. The last entry t is a pairing, which can differ from the last coordinate. The change to the variable t contributes the inverse of the local modulus of π.

Thus integration over the quadric becomes integration first over each sphere, then over t with that factor. The formula is proved on continuous compactly supported tests, which explains the step extension in chapter 768.

Still assumed are the lattice Gram model, the factorization of N and at least two coordinates perpendicular to z in the middle block for the sphere chart.

## 771 · Why must the last entry be shared?

Call the sphere integral of Fₚq from chapter 768, including the inverse modulus factor, D(p,q). The definition selects the sphere using the last entry of p. If every list has the same last entry t, all terms can be integrated against one measure on the same sphere.

$$
\sum_{a,b}R_{ab}D(p_a,p_b)\ge0\quad(R\succeq0).
$$

The proof moves the sum inside and applies chapter 769’s nonnegative quadratic form at each point. With different last entries this particular argument would mix measures. There is no claim of positivity for arbitrary mixed entries.

Continuity has a different proof. Nearby heads give the same arrays. A sufficiently small translation also leaves the step extension unchanged. The sphere still moves. Its measure varies continuously when integrated against a fixed continuous compactly supported test.

Finally update both lists at the last slot by the same t. Denote the resulting density by Dₜ. The sphere formula and the orbit integral of chapter 767 give

$$
\int\psi(\xi t)D_t\,dt=\mathcal I_{\varrho}[\psi(\xi G_{\rm last})].
$$

Here G denotes the last Gram entry. At ξ=0 this is exact descent. The code supplies one at nonunit inputs to keep the lists unit-valued. Almost every t in the ambient ring is a unit there.

TopFloor proves integrability of this weighted density for any ambient ξ. Equality almost everywhere suffices, so the fallback function need not be continuous.

Still assumed are open units, the factorization of N and the lattice hypotheses. Nonunits of the integral subring can have positive mass even when ambient nonunits have measure zero.

## 772 · How do the two ends meet?

The finite sieve caller chooses a single subgroup Z meeting the prescribed symmetry conditions. Use the constant-weight floor forms up to ϱ and the last-entry density above it. Divide both pieces by the same positive mass ratio B from chapter 760.

$$
\begin{gathered}J_j=\mathcal I_j[1]/B\quad(j\le\varrho)\\ J_{\varrho+1}=D/B.\end{gathered}
$$

Below ϱ the caller uses the shared-entry formula of chapter 755. Its finite-integral hypothesis is supplied by chapter 763. At ϱ the measure changes and chapter 771 gives the new formula. The same normalization on both sides preserves the equality. For unit frequencies chapter 764 supplies the two kinds of decay.

The bottom bound uses the subgroup comparison of chapter 766 together with an additional normalization estimate in the caller. The top uses positivity on a common last entry. The disjoint-class estimate of chapter 769 has a different destination, a bound for a sum of amplitudes.

This is why the two branches fit together even though the top calculation did not use the bottom saving. They give properties of the same family. Their separate uses in a global estimate still need to be checked.

Still assumed are the admissible filling and the caller’s normalization and rank estimates. The linked caller excerpts are previews. Their files have not yet received the full two-reader review.
