## 837 · What would make the cross terms affordable?

Take one of the ordered pairs from chapter 836. Use the same left and right classes c,c′ and the same reduction s for both terms. Reversing the pair usually gives another summand. At cell rank j put i=min(j,ϱ). Multiply the maximum gauge x of chapter 823 by M raised to 2if and call the result G. The gauge-dependent factor in the orbit allowance is G raised to −k/2.

Here is the plan behind chapter 794. Attach a lattice to the pair. Call its discriminant d, a measure of the spacing of its points. Find a positive factor η such that

$$
(d\eta)^2\le G_1G_2.
$$

Then the two allowances together contain a factor at most d⁻ᵏη⁻ᵏ. This splits the work. Count the pairs with weight d⁻ᵏ. Separately, see why two motions over the same residue cannot both have small gauges unless their links match unusually well.

We first need to know what data are shared, what the lattice records and which dimension its count uses. Keep k for the dimension of the positive space X₀, n=ϱ+1 for the frame length and f for the number of complex places. The standing scale is τ=b to the power kf/4.

Still assumed are the admissibility inequalities, the CM field and its primitive 5040th root of unity. The displayed inequality is our target at this point.

## 838 · What does the same block force?

Write g=h_c⁻¹γh_c′ in lattice coordinates at the finite places. Belonging to the block means g preserves the lattice and reduces to s. Thus the quotient of the second such matrix by the first reduces to the identity.

The level is M=p₀p₁. Both primes differ from N. The setup requires that vanishing at the selected places and their conjugates detect divisibility by M. At each prime the stored reduction uses selected places. At their conjugates the unitary equation gives the inverse adjoint. An identity matrix therefore gives identity at both members of every pair.

$$
g_2g_1^{-1}=1+MW.
$$

The entries of W are integral at all finite places. In Lean this is stated by multiplying the difference by the inverse of the finite idele M, the tuple representing M locally. Requiring the result to be integral is exactly the congruence. Outside primes dividing M, division by M is already harmless.

Later we will apply this equation to a vector and divide the displacement by M. Without the integrality conclusion we could leave the lattice.

Still assumed are the chosen split places, level primes and lattice coordinates. The congruence constrains the motions but does not identify them.

## 839 · Why can the finite test use rational motions?

For a reduction s, agreement means that every pair of integral unipotent motions u,v satisfying the reduced equation has matching character values. This is an extra condition on s.

$$
\bar u s=s\bar v\ \Longrightarrow\ \chi(u)=\chi(v).
$$

The character records a sum of certain adjacent entries in triangular coordinates. The finite additive character detects integrality when tested against every integral multiplier. A level change, with the indicated class conjugation, leaves the character value unchanged.

Density of rational unipotent motions then puts a rational choice in the required open congruence class. Its phase is exactly the required one. For rational motions the product of the infinite-place waves is the conjugate of the corresponding finite character. These are the inputs behind the cancellation in chapter 812.

We will need agreement again for the meeting-prime determinant in chapter 817. This is different from asking whether one specified rational γ has compatible characters on its stabilizer.

Still assumed are the self-dual character and the level hypotheses. A passing test does not imply a nonzero amplitude.

## 840 · How does nearness become a finite list?

Nearness means there exists a point y with both y and γ⁻¹y boxed. A box imposes two conditions. The triangular entries have been reduced as in chapter 806, and every local Bessel length lies within the cut.

The proof constructs a measurable choice of residue representatives using bounded translates. The triangular entries then give a bound on the Gram–Schmidt matrix. Combining this with the length test puts the frame in a ball of radius b³⁷ⁿ.

In the original coordinates every entry of the pairing matrix Z has modulus at most b^(134n) at every complex embedding. The block condition makes the entries algebraic integers. Two unequal integral tuples differ by at least one somewhere, since a nonzero algebraic integer has nonzero integral norm.

For m entries of modulus at most R, packing in 2fm real coordinates gives

$$
\#S\le(1+2R)^{2fm}.
$$

This bounds the number of possible matrices Z. It does not count the frames themselves. We still need to control how many different images can give the same pairings.

Still assumed are the field approximation and packing estimates. The exponent counts real coordinates on both axes of each complex place.

## 841 · Why can a difference of squares never be negative?

Write Dₙ for det Z and Dₙ₋₁ for its leading minor one size smaller. At a complex place the discriminant looks like a subtraction that could change sign. Take the last column y of the adjugate of Z. Then Zy has only one possible nonzero entry, Dₙ in the last slot, and y itself ends in Dₙ₋₁.

Apply the moved frame to y and call its positive part u at this place. Computing the form in the two sets of coordinates gives

$$
|D_n|^2-N^2|D_{n-1}|^2=N\|u\|^2.
$$

So every image is nonnegative. If Z is singular, a nonzero kernel vector gives a common vector of the frame spans. If Z is invertible, vanishing of the right side says the adjugate construction has no positive component. The remaining coordinates give a shared vector. In reverse, invertibility forces a shared combination to be proportional to this same column.

Consequently the discriminant vanishes precisely when the full frame spans intersect nontrivially. The isotropic subspaces alone need not have a common nonzero vector.

Still assumed are the frame form with negative entry −N and positivity on X₀. The product of the local absolute values is the D used in chapter 823.

## 842 · How can a relation be a single function?

Take a vector perpendicular to the two isotropic frames. Read its middle coordinates and those after applying γ⁻¹. Write the pair as (a,λ) and (b,μ), with a,b in X₀. All such pairs form the link.

The form gives equal differences of squared lengths. Move each negative term across the equality.

$$
\|a\|^2+N|\mu|^2=\|b\|^2+N|\lambda|^2.
$$

Use (a,μ) as input and (b,λ) as output. If the input is zero, positivity forces the output to be zero too. Subtracting two pairs proves uniqueness for each input.

For existence, count dimensions before projecting. The vectors giving zero on both sides are precisely the shared isotropic directions. Subtracting that kernel from the perpendicular space leaves k+1 dimensions, the full input dimension. The relation is therefore the graph of an isometry Uγ. Two links are equal exactly when the maps agree everywhere.

Still assumed are the rank formula for orthogonal complements and the form identities. The swap of λ and μ is essential to the positive norm argument.

## 843 · Why are there two different coranks?

Let h count missing dimensions in the intersection of two links of dimension k+1. Thus h=0 means equality. Inside the intersection require both z coordinates to vanish. Call the resulting space of positive inputs W. It has dimension k−ℓ. This ℓ is the corank used for counting lattices.

The two coordinate tests on the intersection may be dependent. Let r be their joint rank. Counting before and after the tests gives

$$
k-\ell=k+1-h-r.
$$

Since r≤2 we have ℓ≤h+1. For a lower cell there is at most one independent test, giving ℓ≤h. For identical links the full intersection has dimension k+1. Then ℓ is zero in the lower case and one in the top case by chapter 819.

This one-unit difference matters. The count gets more expensive with ℓ. The saving from distinct links grows with h. The proof uses the inequality to compare these two costs.

Still assumed are the cell-rank hypotheses for the refined bounds. The dimension equation uses ordinary integers. Lean also checks each subtraction on natural numbers.

## 844 · What disappears on passing to a quotient?

Let A be the span of the isotropic frame vectors and let I=A∩γA. In the quotient by I, vectors differing by an element of I are identified. I lies in the intersection of the two full frame spans from chapter 841.

For cell rank j keep the first i=min(j,ϱ) isotropic columns and the final column z. A relation in the quotient would make a combination of these columns land in I. Membership in I first forces the z coefficient to vanish. Pairing with the opposite frame then gives a system with a nonzero leading minor, forcing the other coefficients to vanish too. The shared tail combinations constructed from the padded inverse in chapter 822 express the missing columns modulo I.

$$
\dim((A+Ez)/I)=i+1.
$$

The proof first works on the moved side. Applying the argument to the inverse gives the other side under the field hypothesis. Denominators proves the two basis statements. The nonzero pairing determinant δ* of chapter 822 is a separate result. This explains the denominator that can appear when solving for coordinates.

Still assumed are the cell rank and the field hypotheses for inversion. This is a statement over the field. It does not claim these vectors form an integral lattice basis.

## 845 · Which lattice belongs to a pair?

Take the class lattice in X₀ and restrict it to W. Call the result Λ_W. It contains every available lattice vector in that space, a property called saturation. In the code these conditions are imposed at the finite places together.

A vector v passes the test for γ if it can be corrected by M times an integral isotropic vector so that it becomes perpendicular to the moved frame. In coordinates the frame products of v must belong to M times the lattice of conjugated isotropic rows. This inverse image condition is the definition of the term lattice Lγ.

$$
L_{12}=\Lambda_W\cap L_1\cap L_2.
$$

The correction for one term can differ from the correction for the other. Only the input v must be shared. Write C₁=Λ_W∩L₁ and C₂=Λ_W∩L₂. Their intersection is the pair lattice. For intuition, if two tests on integers require divisibility by four and six, their common inputs are multiples of twelve.

Still assumed at this stage is that the intersection has the full rank of W. Chapter 860 will justify this before using its discriminant.

## 846 · Why take a square root of the Gram determinant?

A basis matrix B has the lattice vectors as columns. Its Gram matrix B*B lists their pairings. In two real dimensions the determinant of the Gram matrix is the square of the area of the basis parallelogram. A basis change by A contributes det A twice in absolute value.

Here the determinant lives at the finite places. The generalized index measures the reciprocal volume scaling of a unit there. The lattice discriminant is the square root of that index applied to det(B*B). Two bases for the same lattice give the same answer.

$$
d(L')=[L:L']\,d(L).
$$

This holds for a finite-index sublattice L′ of a lattice L of the stated rank. In the planar model replacing a basis by columns (2,0),(1,3) changes a unit area to six, while the Gram determinant becomes 36. The count uses the factor six.

The definitions are total. A wrong rank can return zero, and infinite index can also be encoded by zero. Applying the formula requires checking the witnesses and the nonzero index first.

Still assumed are the determinant and Haar scaling laws. The pair discriminant here is separate from the difference of squares in chapter 841.

## 847 · How can short vectors encode a large subspace?

A rank k−ℓ space T needs many basis vectors when k is large. Its orthogonal complement needs only ℓ. Put those normal vectors into the columns of X. Then T is recovered exactly as the kernel of X*.

In a unimodular ambient lattice, a complementary-minor identity compares the discriminants of the saturated lattices in T and its perpendicular. Minkowski’s second theorem supplies independent nonzero lattice normals whose lengths have controlled product. Write a for the saturated discriminant and R for the field root discriminant.

$$
\left(\prod_i\|x_i\|\right)^{2f}\le(8f\ell R)^{f\ell}a.
$$

Invert this inequality and raise it to k+1. Each space can be assigned one tuple. Two different spaces cannot give the same tuple because the kernel recovers T. Enlarge the sum to all tuples of nonzero lattice vectors and separate the product into ℓ sums over single vectors.

This bounds the sum of a⁻⁽ᵏ⁺¹⁾ over spaces of corank ℓ. If ℓ=0 the empty tuple already specifies the whole space.

Still assumed are the geometry of numbers bounds and the field volume normalization. The choice of short normals is existential.

## 848 · What remains after the span is fixed?

Let S be the saturated lattice in the chosen span. Write a=d(S), t=[S:L] and r=k−ℓ for the rank. The finite-index description of a full lattice in its span gives d(L)=at.

Project a submodule onto one coordinate and intersect it with the remaining coordinates. The two quotient sizes multiply to the original index. But the projected generator may lift in several ways. For instance, (1,0) and (1,1) give different extensions of the vertical lattice generated by (0,2). Recording a residue bounds this extra choice.

Iterating the projection comparison gives a bound in terms of a sum over finite-index ideals. With μ=2ϱ+4 the field degree bound gives

$$
\sum_{L\subseteq S}t^{-(r+\mu)}\le 2^k.
$$

Here the sum is restricted to finite index. The weight in the pair problem is d⁻ᵏ. Its exponents do not yet match the two sums we have obtained. The upper bound on d will help bridge that gap.

Still assumed are the ideal sum bound and principality of the finite-index ideals in the ring of integral finite adeles.

## 849 · Where does the missing factor of N come from?

The lattice basis singles out one positive coordinate and mixes it with z. We follow Setup and write π for S.piN, the distinguished element over N. The introduction to LatticesOfCorank calls it π̄. Check the formula in Lean when crossing between files. The row test uses S.piN itself. After transporting to a common unimodular lattice, membership in a class forces one row of the inverse coordinate change to vanish on L modulo π.

Think of a linear functional on a k-dimensional space over a finite field. Vanishing on r independent vectors leaves ℓ=k−r free values. Over a field with q elements this gives q to the power ℓ choices. Here the residue size is Nᶠ and a finite index t can weaken the equations.

$$
\#\text{eligible positions}\le t(N^f)^\ell.
$$

The proof distinguishes cosets by the reduced inverse row and bounds the possible values using the lattice basis. Admissibility supplies at least (Nᵏ/b)ᶠ positions in total. The average over translations of the classes divides by that number. The factor N⁻ᵏᶠ comes from this division.

Still assumed is the lower index bound from the filling data. The actual residue ring calculation allows nontrivial index t and does not assume a vector space over one field.

## 850 · How do the two lattice sums fit together?

Put H=b to the power n³f. Restrict to lattices with discriminant at most H. Then 1≤a,t and at≤H. In addition to the weight (at)⁻ᵏ, the row test in chapter 849 costs t.

$$
\frac{t}{(at)^k}\le\frac{H^{\mu+2}}{a^{k+1}t^{r+\mu}}.
$$

To check this, clear the denominators. It suffices to bound a times t raised to r+μ+1−k by H raised to μ+2. Use r≤k and a,t≤H. This explains why two estimates with apparently mismatched exponents can be used together.

Apply chapter 847 to the a sum and chapter 848 to the t sum. Include the row count and average over classes. The bounds on the field, dimensions and scales absorb the remaining factors into τ raised to ℓ+1. Writing C for the number of classes gives

$$
\sum_c\sum_L d(L)^{-k}\le\frac C{N^{kf}}\tau^{\ell+1}.
$$

Still assumed are the admissibility comparisons and the stated rank, class containment and discriminant restrictions on L.

## 851 · How can a lattice distinguish frames?

Hold the left class c fixed. In the reduced group choose a representative for each coset of the reduced Bessel subgroup. Write a reduction as that representative times t in the subgroup. Fix t as well. The right class can still vary.

For a candidate lattice L, collect the near terms at this position whose term lattices contain L. We use the chosen representatives of chapter 835. If two of their frames agree after permitted moves then the terms coincide. This separation is part of the definition of a frame set.

$$
L\subseteq L_\gamma.
$$

The containment supplies a linear choice of corrections lifting a basis of L to vectors perpendicular to the moved frame. This constrains a whole family of pairings at once. First group the frames by their integral matrices Z, bounded in chapter 840, and by their rank.

The next task is to turn the freedom in choosing a lift into a finite list of residues. Then we can force exact agreement using moves.

Still assumed are the separation proof and existence of linear lifts. We have not required two frames to have the same reduction merely because their t values match.

## 852 · Which residues have to be recorded?

First record each of the ϱ rows of a lift modulo the lattice given by the transposed Gram matrix of L. Its index is d(L)² by chapter 846. Equal residues allow moves making the pairings with the chosen basis agree. The number of lists in this round is at most

$$
(d(L)^2)^\varrho.
$$

The differences of the positive coordinates now lie in a complement of dimension ℓ. Let δ be the leading minor of order j of Z. Equivalently δ=det Y, with the first j rows of Z completed by the last n−j identity rows. For each of n columns take its residue modulo Mδ in that complement. If the residues match, chapter 834 supplies moves aligning the positive coordinates. Writing J for the generalized index of Mδ, this costs at most J to the power ℓn.

Finally record the bounded shared vectors exactly. Record only the moved isotropic rows modulo Mδδ̄. There are nϱ entries, so this last residue count costs at most the generalized index of Mδδ̄ raised to nϱ. Chapter 835 identifies frames once these records agree. Its separation condition gives equality of the selected terms.

This is why the proof can afford a large k. It records residues for the smaller complement after the lift information has removed the other directions.

Still assumed are the existence of the specified integral moves and the index formulas. Each round bounds the number left in one group from the previous round.

## 853 · Why can two frame counts cost just one τ?

The height bounds for Z and the shared records, the two moduli and d(L)≤H turn the product of the counts in chapter 852 into a uniform bound bᴱ per frame set. Here H=b^(n³f) and

$$
E=2000n^6(\ell+1)f.
$$

Both terms in a pair use the same position t and contain the same L. Allow the full Cartesian square of the frame set. Even the two right classes are now allowed to vary separately. Mapping an original pair to its two labelled terms loses no information since each term carries its right class.

If ℓ≤n³ then 2E≤100000n⁹f. The imposed lower bound on k allows b raised to that last exponent to fit inside τ. So the pair list costs at most one τ per fixed left class, position and lattice.

We owe two proofs. Why do near pairs satisfy the cap on ℓ and the bound on d? And why does a larger d lead to a smaller allowance? Both follow from the same determinant comparison.

Still assumed are the dimension inequalities and the bounds on ℓ and d for this count. They will be checked in chapter 862.

## 854 · How do we lift a whole link?

A link vector comes from a vector u perpendicular to both isotropic frames. Projection forgets the common isotropic space I. For a basis of the link, choose one preimage per basis vector. We want a controlled relation between these lifts and the short lists of columns from chapter 844.

For each isotropic index b at least j there is a shared vector with prescribed later coordinates. These vectors pair like the identity with the corresponding dual frame vectors. Add multiples of them to each chosen lift to make all those dual pairings zero. Record the shared vectors themselves as an initial block.

$$
\mathrm{linkMatrix}_\gamma U=(0\mid V).
$$

The zero block maps to zero because it lies in I. The other columns still map to the prescribed link basis V. This arrangement lets us remove I while computing determinants on a quotient. If the top rank leaves no shared isotropic directions, the initial block is empty.

Still assumed are the shared vectors supplied by cell rank. This construction starts over the number field. Integral lifts require another step.

## 855 · Why add N to two diagonal entries?

List the selected columns in the two frames from chapter 844, including z and γz. Each frame has only one nonzero internal pairing, the last self-pairing −N. Add N at both of those diagonal positions. Group the columns by frame. The updated matrix C has the form

$$
C=\begin{pmatrix}0&B\\ B^*&0\end{pmatrix}.
$$

The cross block B has determinant δ*. Swapping row blocks makes the matrix block diagonal, so the absolute field norm of det C is the square of the absolute field norm of δ*. This step explains why the two frames contribute together.

In the quotient calculation the same update is expressed through the two z pairings. With primitive lift classes the resulting positive link discriminant squared times the square of a lattice index equals m², where m is the normalized leading minor from chapter 822. This index measures how far the two selected isotropic lists are from spanning all integral points of their span. It excludes z and γz.

Still assumed are the quotient basis and determinant identities. The updated matrix C is an intermediate calculation. Positivity is used for the separate link metric.

## 856 · Which indices control a lifted lattice?

Use I₁ and I₂ for the row indices of a motion and its inverse from chapter 823. Let T be the index of the lattice generated by the two isotropic frames inside its saturation. This is the torsion index. First take integral lifts. Divisibility comparisons show that the index from chapter 855 contains the product I₁I₂T as a divisor. Nonvanishing proves all three factors are positive.

The level condition is stronger. The initial isotropic coordinates of a lift must be divisible by M. First require that their products with the moved frame match those of an integral isotropic vector multiplied by M. The discrepancy then lies in the shared space I. Subtracting it enforces divisibility without changing the link image. Only i=min(j,ϱ) directions require a restriction, of index at most M²ⁱᶠ. The exponent 2f comes from the degree of the CM field.

Let Q denote the squared discriminant of the chosen link lattice in its positive metric. Write g=Nᶠm/(I₁I₂) for the minor gauge. Restricting the lattice increases Q by the square of its index. Hence

$$
T^2Q\le\left(M^{2if}g/N^f\right)^2.
$$

This proves the row-index positivity used earlier and keeps T in the estimate. We will need the factor T for the opposite motion when passing to the intersection.

Still assumed are the integral quotient basis and finite-index comparisons. The level gauge G from chapter 837 uses the maximum gauge, which may exceed g.

## 857 · When do the two z tests become independent?

Recall the crossed coordinates of chapter 842. The last coordinate of the input is measured by pairing with the positive z direction z⁺, up to its fixed scale. To measure that of the output, pull z⁺ back by the inverse isometry. This gives two vectors.

$$
z^+,\qquad U_\gamma^{-1}z^+.
$$

Below top rank the second is a multiple of the first. At the top they are independent. In this top case the product over complex places of the moduli of their Gram determinant is NᶠD/g, where D is the discriminant norm and g the minor gauge. The greater D becomes relative to g, the larger the area measured by these two tests.

When restricting the tests to the intersection of two links, only their independent rows count. The proof treats zero, one and two rows separately. Only in the last case can it apply the meeting determinant of chapter 817 to obtain a nontrivial factor.

Still assumed are the local form identities and the finite agreement condition for applying the meeting bound. Independence on one link alone does not ensure independence on its intersection with a second.

## 858 · How much of a link is shared?

Within the first link choose a basis in three stages. Start with the common positive part W. Extend to the full intersection of the links, restoring r independent z tests. Extend once more to the first link, adding h directions outside the intersection. The positive metric gives orthogonal choices over the field.

On the lattice side, the change is block triangular. A later column may carry an earlier component so that its lift remains integral. The diagonal blocks determine the determinant. It would be unjustified to assume the original lattice splits as a direct product in these coordinates.

The first block bounds the discriminant of the one-sided lattice C from chapter 845. The middle block compares the minor and maximum gauges using chapter 857. Let X=1 generally. For equal top links we may take a positive integer X up to the product of meeting norms, because r=2 there. Write Qout for the squared discriminant of the last block.

$$
(T\,d(C)\,X)^2Q_{\rm out}\le G^2.
$$

This is the exact information needed from one motion. Repeat the construction with the two links interchanged.

Still assumed are the lift and orthogonal splitting lemmas. A bound on each full link does not by itself remove the two remaining complement factors.

## 859 · Why must different links cost a power of M?

Pair the h outside columns of one link with the h outside columns of the other using the difference of the two original forms. Each full link equals its own perpendicular for this form. If a combination of the second complement pairs to zero with the first complement, it also pairs to zero with the shared directions. It belongs to both links. Independence modulo their intersection forces the combination to be zero.

The resulting square matrix is invertible. Chapter 838 gives integrality of the mixed pairing after division by M for the lifted columns. Adding a common column does not affect this pairing. The determinant therefore carries h factors of M.

At the infinite places compare the two isometric images of the same input. The Gram matrices of their sum and difference add to four times the common Gram matrix. The positive bound on the difference supplies the factor two per direction in the determinant comparison.

$$
Q_1Q_2\ge(M/2)^{4hf}.
$$

The exponent counts the field degree and the use of squared discriminants. For h=0 this is the empty determinant calculation, so it supplies no extra saving.

Still assumed are the mixed determinant inequality and the integral lift comparison. This is where belonging to the same block pays for the directions on which the links differ.

## 860 · What does the second lift condition cost?

For a vector v in C₁ choose a perpendicular lift y=v−Ma. Write m=g₂g₁⁻¹ using chapter 838. Then my is perpendicular to the second frame. The difference between v and my has a factor M.

$$
v=my+M(a+w),\quad w=(1-m)y/M.
$$

The vector w is integral. Because the two link maps agree on the input v, the remaining discrepancy is controlled by the span of the second pair of isotropic frames. An integral vector in that span need not be an integral combination of the frame columns. Its possible residual class is measured by T₂.

The pairing map on C₁ takes values in an image of that finite quotient. Its kernel consists of the vectors passing the second test. Thus [C₁:L₁₂] divides T₂ and may be smaller. Positivity of T₂ makes this index finite. The splitting for the first motion already gives C₁ full rank under agreement and cell rank. Its finite-index sublattice L₁₂ has the same rank, so chapter 846 yields

$$
d(L_{12})\le d(C_1)T_2.
$$

Reverse the two motions to get the other inequality. For the toy lattices 4ℤ and 6ℤ the two indices in their intersection calculation are three and two. Neither equals the other lattice’s full index in ℤ.

Still assumed are the common-input condition and both block memberships. The divisibility requires the shared reduction as well as a common rational space.

## 861 · Why do the torsion indices switch sides?

Write d for the pair discriminant and a₁,a₂ for the one-sided discriminants. Chapter 860 gives d≤a₁T₂ and d≤a₂T₁. Multiply them. Because the discriminant is symmetric in the two terms, their left sides give d².

$$
d^2\le(T_1a_1)(T_2a_2).
$$

The right side now matches chapter 858. Take the square roots of its two nonnegative bounds and multiply. By chapter 859 the two outside factors together cost at least (M/2)²ʰᶠ. No lower bound for either outside factor alone was needed.

$$
\big[dX(M/2)^{hf}\big]^2\le G_1G_2.
$$

This is chapter 837’s target with η=X(M/2)ʰᶠ. When the links differ use X=1. With equal top links the meeting norm may give an extra factor. Equal lower links have no such gain, which will force us to use the smaller second moment instead.

Still assumed are agreement of s and the full block and rank hypotheses. Nearness is used next to bound the possible sizes.

## 862 · Are any pairs outside the counting range?

Take X=1. Chapter 840 bounds frame entries and leading minors at every embedding. The level bounds and positive row indices turn those estimates into G₁,G₂≤H for H=b^(n³f). Separately, the integral positive lattice form gives d≥1 now that the rank was proved in chapter 860.

Since M≥b¹⁹ and b≥2, we have M/2≥b¹⁸. Taking square roots in chapter 861 gives

$$
b^{18hf}d\le H=b^{n^3f}.
$$

First drop the factor at least one in front of d to obtain the required discriminant bound. Next use d≥1, compare exponents and divide by f>0 to get 18h≤n³. Chapter 843 gave ℓ≤h+1. With the standing size of n this implies ℓ≤n³.

Thus every near pair of chosen representatives with the required cell ranks in the same agreeing block lies in a class counted by chapters 850 and 853. We can now use those estimates without discarding any exceptional pairs.

Still assumed are the size bounds in the filling data. This reasoning needs only the basic gain with X=1.

## 863 · How much total weight can one corank carry?

Fix ℓ. For each left class c, put a pair into the group labelled by its lattice L and position t. The two terms have the same reduction, hence the same t. To bound the group size we can include extra pairs. Give every added pair the target weight d(L)⁻ᵏ, even if its own lattice would give a different weight. This only enlarges the sum.

All pairs assigned to L have weight d(L)⁻ᵏ. Chapter 853 gives a multiplicity at most τ. Let R be the order of the reduced Bessel subgroup. Summing over the possible positions contributes R once. Chapter 850 supplies the remaining sum over left classes and lattices.

$$
\sum_{\ell\ {\rm fixed}}d^{-k}\le R\tau\frac C{N^{kf}}\tau^{\ell+1}.
$$

The product RC/Nᵏᶠ is exactly nₚ, the pair scale in chapter 821. There is no additional factor for the residue s. At fixed classes the first term already specifies its reduction.

Still assumed are the class averaging hypotheses and the positivity of the summands. This is a weighted count. It does not give the same bound on the unweighted number of pairs.

## 864 · Where do the six powers of τ come from?

Write D here for an upper bound on both rank-dependent second moments. Use a positive η satisfying chapter 861. Multiply the orbit allowances from chapter 821. Replacing √(G₁G₂) by its lower bound dη gives

$$
w_1w_2\le\frac{\tau^4D}{n_p\eta^k}d^{-k}.
$$

The weights w exclude the common volume ν. Each factor contributes τ². Chapter 863 bounds the sum of d⁻ᵏ by nₚ times τ raised to ℓ+2. Thus the nₚ factors cancel. To cover one corank by B it suffices to check

$$
\tau^{\ell+6}D/\eta^k\le B.
$$

The proof tests this inequality separately for each pair. It can then replace its coefficient by B divided by the common counting factor for that corank. This explains how different choices of D and η can appear in one sum without interchanging a maximum and a sum.

There are at most n³+1 possible coranks. The size assumptions put this number below or equal to τ, so the total is at most τB.

Still assumed is a uniform B≥0 for the family being summed. The next two chapters supply it for the two families of chapter 794.

## 865 · Why can equal links still be an error term?

Consider every pair except those with the same link and both discriminants nonzero. Let Dᵢ denote the identity second moment and Dₘ the main one. We want the same bound B=Dᵢ/τ¹⁰ for each corank in this family.

If the links agree, the two discriminants vanish together or are nonzero together. The latter case was excluded. Both ranks are therefore lower and ℓ=0. Take η=1 and the lower moment Dᵢ/τ¹⁶. Chapter 864 asks for exactly

$$
\tau^6 D_i/\tau^{16}=D_i/\tau^{10}.
$$

For different links h≥1 and ℓ≤h+1. Take η=(M/2)ʰᶠ and D=Dₘ. Each extra missing direction costs at most one τ and returns a factor (2/M)ᵏᶠ. Their product is at most one. Use the first such saving with the assumed comparison Dₘ≤(M/b⁶)ᵏᶠDᵢ. This gives at most τ⁸(2/b⁶)ᵏᶠDᵢ, which fits B.

Summing over coranks costs another τ. The proof relaxes Dᵢ/τ⁹ to Dᵢ/τ⁴=Dᵢ/bᵏᶠ. The equal lower case explains why assigning the same empty label to two terms cannot justify keeping their product in the main estimate.

Still assumed is the upper moment comparison from admissibility. It is a hypothesis on these data, even though chapter 832 used a lower comparison in the other direction.

## 866 · Where does the meeting norm finally pay off?

Take equal links with both discriminants nonzero. Suppose the product of the meeting norms of the reduction is at least a positive integer z. Then h=0, the rank is top and the two z-coordinate tests are independent. Chapter 861 allows X=z. Here z denotes the threshold, separate from the frame vector.

Use η=z and D=Dₘ. Chapter 843 gives ℓ=1, so chapter 864 spends seven powers of τ at fixed corank. The general summation lemma spends one more. Since τ⁴=bᵏᶠ the resulting bound for the products of the two orbit sizes is

$$
\frac{\tau^8 D_m}{z^k}=\left(\frac{b^{2f}}z\right)^kD_m.
$$

Return to chapter 794. For distinct links or equal lower links, chapter 865 bounds the products by Dᵢ/bᵏᶠ in total. For the named pieces with the required meetings we now have the displayed bound. Passing back from orbit sizes to squared amplitudes restores ν². No orthogonality of different links was required.

This explains why the proof tracked three different things about a pair. The common lattice controls multiplicity. A difference of links forces a level factor. When the links agree at the top, the finite meeting test supplies the factor instead.

Still assumed are the earlier single-orbit estimates and the hypotheses on the filling data. Chapter 795 handles restoring the full functions. Applying the argument to the eventual construction requires verifying the data and the chosen reductions.
