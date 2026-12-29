## 912 · What must pass from one lift to the next?

Chapter 911 let us put a new test inside a period. In the comparison of chapter 906 that test can itself be a lift. A second integral then sits inside the first. The task is to move the period through this lift and give the next space a weight it can use in turn.

Write R for the source Bessel group, [R] for its quotient by rational points, and W for the source weight. At a fixed target point h, focus first on

$$
F(h)=\int_{[R]}W(r)\,\Theta(r,h)\,dr.
$$

The theta kernel adds many terms. Chapters 913–921 explain why this integral can instead be written as a sum of translates of a single new weight. Chapters 922–931 ask how to restrict the finite coordinates when that new weight is used. These are separate operations. The first sum can still be infinite.

Recall the coordinate issue from chapters 907–909. In an adapted splitting, the combined frame of the paired directions and the remainder is orthonormal at infinity and integral at the finite places. With the specified basis change, a tensor product of frames gives an adapted splitting at the identity on the space of maps. One can also reorder and remove planes in stages. Below, when only isotropy is needed to form a constant term, the argument constructs that splitting directly.

Still assumed are compatible group actions, the transformation law of W and suitable test data. The frame calculation alone gives no integral identity.

## 913 · Which changes leave the important entries alone?

Imagine the coordinates ordered by height. One block X has height zero. A string of length s has heights s−1, s−3, …, 1−s. In length five the heights are 4, 2, 0, −2, −4. The form pairs opposite string positions, with value −N at the middle. X has its own identity form.

A matrix has degree at least d if it can send a coordinate of height a only to heights at least a+d. Lean expresses this by locating all the entries that must vanish.

$$
b<a+d\ \Longrightarrow\ M_{ba}=0.
$$

Here a and b label heights, possibly shared by several coordinates. In the Bessel group the part touching the string agrees with the identity wherever the output height is at most the input height. The short initial definition only checks certain columns. Preservation of the form supplies the other entries by reflection.

Reading off the X block gives a group projection. Removing its included copy leaves a unipotent matrix n, meaning that n−1 raises height strictly. This gives r=n·inclX(x). Even when X and a middle string position share height zero, the group does not allow arbitrary mixing there.

Still assumed is the prescribed graded Gram matrix. Triangular shape alone would not supply the reflection argument.

## 914 · How can a map shorten a string without scrambling it?

The next space has a string one position shorter. Its position i sits one unit below the old position i. The map T kills X, pairs up the positions with the same index and drops the old last position. In the original coordinates the nonzero entries carry factors. The vectors called stringPower absorb them.

$$
T e_i=e'_i,\qquad e'_{s-1}=0.
$$

Take a five-position string. The first four coefficients pass to the four new positions unchanged in these bases. The last coefficient disappears. Pairings of opposite normalized vectors are −N. The form adjoint satisfies T†T=shift, which advances one position on the old string. This adjoint uses the graded forms, so the product need not be a projection.

Now insert the group changes of chapter 913 on both sides. In δTg−T every remaining entry has degree at least zero. Any strictly raising correction cancels the one-unit drop, and the free X actions have no string contribution. This is the reason the proof will remember negative-degree entries.

Still assumed for the normalized transport and the reverse product TT†=shift′ is equality of the generic constants. The source product and the nonnegative error estimate have their own weaker hypotheses.

## 915 · How does the theta sum remember just part of a matrix?

Temporarily assign target heights d, either all zero or the actual grades. For a source column of height a and target row j, the entry has degree d(j)−a. Translate the test f by a map w using the Heisenberg action, then average along all strictly positive degree coordinates modulo rational periods. Call the result C_d(f,w).

The form pairs opposite degrees. The positive directions therefore pair to zero among themselves. A splitting along these directions turns the average into a theta value of a zero term, the operation encountered in chapter 908. Two rational maps w and w′ give the same average when w−w′ has degree at least zero. The proof can index terms by classes [w].

$$
\sum_{[w]} C_d(f,w)=f(0).
$$

This is the theta evaluation in the model used here. The slice expansion also bounds the sum of absolute values by a fixed multiple of the test norm. The quotient forgets degree zero as well as positive degrees, even though the average only runs over strictly positive degrees.

A warning about scope matters here. For arbitrary adelic maps differing in positive degree the transformation formula carries a character factor. Dropping it by appealing to the rational class identity would lose the cancellation in the next chapter.

Still assumed is that target weights change sign under string reversal. Both choices above have this property.

## 916 · Which terms can resist a phase change?

Insert the expansion into F(h). Call the term indexed by [w], including W(r), H_w(r). A suitable unipotent translation u changes W by the phase prescribed by T. Moving u through the translated constant term contributes the inverse of the phase prescribed by w.

$$
H_w(ur)=\frac{\chi_T(u)}{\chi_w(u)}H_w(r).
$$

Here χ_w(u) abbreviates the bicharacter evaluated at (wu,w). To use this formula u−1 must raise by at least two and w(u−1) must have degree at least one for the target weights d. The second condition depends on w. Different candidates can face different tests.

Lean calls w a survivor if the two phases agree for every such u. Negating that universal statement supplies a particular u whose ratio c has absolute value one and differs from one. Think of pairing a term with its negative when c=−1.

Still assumed is equivariance of W. Passing every phase test gives a necessary filter. A surviving term can still be zero.

## 917 · Why can we discard an orbit but hesitate over one term?

If translation preserved the integral of H_w, chapter 916 would give I=cI. For c different from one that forces I=0. The subtlety is the space on which I is taken. Changing the rational representative of r can permute the labels w. A single labelled function may fail to descend to [R].

Take a set of failing classes closed under the rational source action. Group it into orbits. Pick a representative o of one orbit and let S_o be the rational subgroup fixing its label. The orbit sum unfolds to a single term on a larger domain.

$$
\int_{[R]}\sum_{w\in O}H_w=\int_{S_o\backslash R}H_o.
$$

On the right the label is well defined. The quotient twist lemma now gives vanishing from the nontrivial phase. This proof does not need one common u that kills every orbit. An absolute norm estimate integrated over the compact Bessel quotient justifies the regrouping.

Still assumed are stability of the discarded set and failure of the survival test for its chosen representatives. The result applies to the combined integral.

## 918 · Why start with a deliberately flat target?

Set d=0. The class then records every entry in the positive source columns. What could survive there? The proof builds special unipotent motions depending on a freely chosen parameter. For an admissible vector v and index k the phases test coordinate k of (w†w−T†T)v. The support conditions at flat weights let us test positive source columns against reversed positive indices. A nonzero difference there would be detected by some additive character evaluation.

Restrict w and T to those positive columns, writing the restrictions as A and B. The tests give equal Gram matrices and a separate argument gives injectivity. This second step matters because the form can vanish on nonzero vectors.

$$
A^*J'A=B^*J'B,\qquad \delta A=B.
$$

The second equality uses Witt extension on the rational spaces. A form-preserving identification on the two column images extends to a rational target isometry δ. After this change w agrees with T wherever the source height is positive and the actual target height is smaller. Call the classes satisfying this last condition the agreeing block.

Chapter 917 therefore discards the complement of the union of rational translates of the block. The source action preserves that complement. Keeping only the original block would already throw away the freedom to choose δ.

Still assumed are rationality and survival for the flat weights in the extension argument. Membership in a translated block does not guarantee survival.

## 919 · How can changing the weights leave the answer unchanged?

In the agreeing block we specified an entry precisely when its source height a was positive and its actual target height b was smaller. Write the two conditions as one.

$$
0<a\ \land\ b<a\iff \max(0,b)<a.
$$

For a=2 and b=3 the flat quotient remembers the entry, but agreement leaves it free. For a=0 and b=−1 only the actual grades remember it. Both quotients see every specified entry. The lists of free entries can differ.

Why can the proof change lists? Summing the agreeing constant terms gives a Fourier coefficient. Its average retains the reverse coordinates y selected by this same inequality and divides the value at zero after Heisenberg translation by y† by the character of j·tr(yT). The expression no longer mentions d. Thus the two sums agree before integration. No correspondence of individual terms has been asserted.

With actual grades, a surviving agreeing w must now match T in every negative degree. A missing entry would have b<a≤0. Reflect the row b to positive height, use a column of T with a unit entry there, and test the adjoint product again. Induction on target height isolates the disputed entry and forces equality.

$$
\deg(w-T)\ge0\iff [w]=[T].
$$

Still assumed are agreement and survival for the actual grading to force the degree bound. The displayed equivalence itself is the definition of equality in the rational quotient. The source action fixes [T] and preserves the block, so chapter 917 removes the rest after integration. Equality of classes allows many different matrices.

## 920 · If only one class remains, why is there still a sum?

Chapter 919 evaluated one block. Chapter 918 retained all its translates. A rational target motion sends an agreeing class back into the block exactly when the motion belongs to the target rational Bessel subgroup R′₀. Thus translates either coincide or are disjoint. They are indexed by left cosets q in Γ′/R′₀.

Write U(h) for the integral over [R] of W times the constant term at T of the twisted test at (r,h). This is unfoldStep. Moving a target translate off a label changes the argument h by the inverse of a chosen representative γ_q. The result is

$$
F(h)=\sum_{q\in\Gamma'/R'_0}U(\gamma_q^{-1}h).
$$

Rational Bessel invariance removes the choice of representative. With matching generic constants, restricting U to target Bessel translates of a point gives the equivariance required of the next weight. The proof has passed the role of W along one step.

Still assumed are the compatible twisted action and the original equivariance. The displayed series is summable. Its index set need not be finite.

## 921 · Where does the outer integral go?

Multiply the series of chapter 920 by the target test y(h) and integrate over the rational target quotient. Automorphy lets y follow each change of variable. The translated domains fit together into the quotient by the smaller rational Bessel subgroup.

$$
\int_{\Gamma'\backslash G'} F\,y=\int_{R'_0\backslash G'}U\,y.
$$

The original iterated integral takes the target integral first and the source period second. Absolute integrability justifies the exchange. Rapid decay controls the sum of absolute values after multiplication by y. The conclusion explicitly includes integrability on the enlarged domain.

Notice the new domain still contains the full target group G′. A later period average along the target Bessel group is another operation. When the dependence on the unipotent part runs through selected grade-one rows, the row-mean lemma reduces such an average to an X integral times a constant, given continuous periodic row functions and continuity and rational invariance of both the period integrand and the resulting mean.

Still assumed are automorphy and rapid decay of y. We have passed through one lift. To use the finite coefficient estimates of chapter 897 we still need to know which finite coordinates can contribute.

## 922 · What information about a finite point can a string see?

The integrand in chapter 921 lives on a large space. To reduce the finite part to a list, we need a way to recognize two points that differ only by a permitted change of coordinates. A finite point x determines a lattice L_x by transporting the standard integral vectors in the chosen frame. Two points give the same lattice exactly when their quotient x⁻¹x′ belongs to the standard level.

Let S be the string subspace and p the projection onto it. There are two ways to get a string vector from a lattice.

$$
L_x^-=L_x\cap S,\qquad L_x^+=p(L_x).
$$

Minus requires a vector already on the string. Plus allows an accompanying X coordinate that we erase. For example, in the integer lattice of pairs (a,b) with a and b of the same parity, projecting gives every b. Requiring a=0 gives only even b.

Here the full lattice is self-dual under the finite Hermitian pairing. Within the string, minus and plus are dual to each other. So a bound on minus also constrains plus in the opposite direction, with the scalar conjugated. This will let a test on the source control the target.

Still assumed are the prescribed frame and Hermitian form. The parity lattice illustrates the distinction between projection and intersection only.

## 923 · Can we inspect one height at a time?

Chapter 922 allowed several coordinates to be linked. To isolate the degree −1 part of a map, we need to know that projecting a lattice vector to a single height stays inside the lattice. This property is called graded. It can be obtained after a finite unipotent motion.

Choose a basis b with b and its inverse of nonnegative degree. Let d be the part of b preserving height. In a product of two nonnegative-degree matrices only degree-zero parts contribute to degree zero. Thus d is invertible. Simply replacing b by d could still change its Gram matrix.

An integral basis change n, with n−1 strictly raising, corrects the discrepancy. With J the form, the proof obtains

$$
(bn)^*J(bn)=d^*Jd.
$$

So v=bn d⁻¹ is an isometry and v−1 raises height. Its inverse takes the lattice to the span of the height-preserving basis. This is a permitted change of the finite point.

Still assumed is the primitive-root hypothesis of order 5040 for this argument. Graded does not mean split into individual lines. X and a middle string vector both have height zero.

## 924 · Why should a nonzero term force a lattice inclusion?

Return to the constant term at T inside U. If that term for the integrated datum is nonzero, its finite zero term cannot vanish. Suppose translations of the original test by b times the standard lattice leave it fixed. These periods restrict its possible frequencies, just as a periodic wave can only use compatible frequencies.

The finite support lemma gives a dual lattice vector up to a component orthogonal to the splitting directions. In rational coordinates this produces a matrix M carrying the source lattice into the target lattice, with M−cT of nonnegative degree. Here c is the conjugate of b divided by the Weil scale α.

Move both points by finite Bessel elements to graded lattices as in chapter 923. The transformed matrix still has degree −1 part cT. Project each source height and then the required target height. Both projections preserve membership, so this part by itself still carries lattice vectors to lattice vectors.

$$
c\,T(L_x^+)\subseteq L_{x'}^-.
$$

We use x and x′ for the moved points. T kills the X component, so the source can be projected. Its output is already on the target string, so the target uses intersection. This explains the different superscripts.

Still assumed are the translation periods and nonvanishing of the specified term. Satisfying the inclusion alone does not make the term nonzero.

## 925 · What should that inclusion look like at the standard point?

To turn chapter 924 into a numerical bound we need a reference scale. A finite idele a records a nonzero local scale at each finite place, a unit almost everywhere. For the concrete spaces Y_k the chosen a and the generic constant have related valuations. At every finite place w the proof checks

$$
v_w(c_{\rm gen})=v_w(a\bar a).
$$

This compares local sizes. The calculation first relates the Weil scale times its conjugate to a times its conjugate with the extra factor M in valuation. The definition of the generic constant accounts for that factor. The chosen level also gives the required reductions when combined with triviality at the tame places.

At the standard point, the actual frame spans the same lattice as an explicit basis. For even length the two halves of the string are scaled separately. For odd length a distinguished X vector y and the middle string vector z enter a single generator y/π̄+uz/N, where ππ̄=N and u is the chosen unitary scale. This is the coupling allowed by chapter 923.

Still assumed are the construction of Y_k and its range k≤2ϱ+1. Equal valuations justify changes of integral generators by units. They do not equate the field elements.

## 926 · Why is the odd middle exactly the right discrepancy?

Write a string vector in the normalized powers of chapter 914. For the coefficient t_i first divide by the local scale a^(s−i) times ā^(−1−i). To test integrality of the result, multiply it by 1 in the early positions and by N elsewhere. The cutoff between these rules differs for minus and plus.

$$
\begin{aligned} L_1^- &: 2i<s\ \text{uses }1,\\ L_1^+ &: 2i+1<s\ \text{uses }1. \end{aligned}
$$

At length five, i=2 still uses 1 for minus but N for plus. The projected coordinate can therefore have an extra denominator at a place dividing N. At even length the tests coincide. The mixed generator of chapter 925 explains exactly where the extra freedom came from.

Now shorten the string. The test 2i+1<s is exactly 2i<s−1. The old coefficient scale is a times the new one. The map T keeps those coefficients and forgets the last. Conversely, extend a target list by zero and apply the scaling. Both inclusions give

$$
T(L_1^+)=a\,{L'}_1^-.
$$

Still assumed are the two standard lattice descriptions, the split squarefree condition, matching generic constants and the valuation comparison. Here a prime on L denotes the next space.

## 927 · How does a bound travel one step?

Suppose qᵏ times the current minus lattice lies in the standard minus lattice. By the duality of chapter 922, q̄ᵏ times the standard plus lattice lies in the current plus lattice. We want a lower bound on the target minus lattice. Start with any y in its standard version.

Chapter 926 gives a standard plus vector z with Tz=ay. The dual bound puts q̄ᵏz in the current plus lattice. When the multiplier in chapter 924 is q̄/a, applying the inclusion gives

$$
\frac{\bar q}{a}T(\bar q^k z)=\bar q^{k+1}y.
$$

Thus the target minus lattice contains q̄ raised to k+1 times the standard target minus lattice. There is one new power from the frequency condition. The equality at the standard point was essential because we had to lift every y.

Still assumed are the incoming upper bound and the stated scaling of the inclusion. The calculation has supplied only the new lower bound. Continuing the argument needs a new upper bound as well.

## 928 · What if the other bound fails?

Work at the new point and rename the exponent k. Assume the lower bound. If the upper bound fails, some y in the current minus lattice has qᵏy outside standard minus. Dualizing the lower bound puts that vector in standard plus, since current minus is contained in current plus.

$$
q^ky\in L_1^+\setminus L_1^-.
$$

By chapter 926 this requires odd length. At a place over the squarefree factor the discrepancy is large enough to generate the local quotient. Concretely, every standard plus vector differs there from an integral multiple of qᵏy by a standard minus vector.

At these places q and its conjugate are units. The lower bound and its dual transfer the generator statement back to the current lattice. Now every projected string component there already lies in current minus. This is local splitting at a selected place, passing to the conjugate place if necessary. It allows certain unitary scalar motions on X to preserve the local lattice.

Still assumed are the standard basis and split squarefree hypotheses and the indicated unit conditions. The theorem gives bounds or an odd split place. Ruling out the exceptional contribution requires a further argument.

## 929 · Why do two bounds leave only finitely many choices?

On the bounded branch, minus lies between two fixed lattices. For an invertible finite idele q we can write

$$
\bar q^k L_1^-\subseteq L_x^-\subseteq q^{-k}L_1^-.
$$

Reduce the compact outer region modulo an open lattice obtained by scaling the full standard lattice by q̄ᵏ. Its image is compact and discrete, hence finite. Taking the preimage of a candidate image and intersecting with the string recovers the original minus lattice by the lower bound. There are only finitely many subsets to try.

Why does remembering only minus suffice? Equal minus lattices allow a motion on X matching the full lattices. Chapter 922 then converts full equality into equality modulo standard level. If q is a unit outside Q, we can replace the point by the identity outside Q ∪ Q̄ without changing minus. Both q and its conjugate are units at every discarded place.

Still assumed is the root hypothesis for matching the full lattices. The result covers orbits admitting a graded, bounded representative. The points themselves can be infinite in number.

## 930 · How often does a finite list count an orbit?

Chapter 929 gives representatives up to standard level. For another level J the proof works with a finite set C of J cosets, called a cut. It must be stable under S∩A, where S is the finite Bessel subgroup and A the reference level. Multiple translates can cover the same point t.

$$
m(t)=\#\{r\bmod S\cap A:r^{-1}t\in C\}.
$$

Here r ranges in S. The count is constant along an orbit. The construction chooses one seed per relevant orbit and closes the seeds under S∩A. For a seed the multiplicity is the index in its stabilizer of the part also in A. A bound on powers of conjugated J elements makes that index divide a power of a specified natural number.

There is a Lean convention worth watching. The set cardinality used here returns zero for an infinite set. To infer a positive count from divisibility, the power on the right must be nonzero. The later integral formula expressly asks for nonzero multiplicity on the support.

Still assumed for the cut construction are compact control of the relevant orbits, the level inclusions and the power bound. The integer controlling divisibility plays a different role from the idele in chapter 929.

## 931 · How does the cut turn an integral into a weighted sum?

Give S∩A mass one. At a covered point of multiplicity m>0, exactly m classes contribute to the orbit average of the indicator of C divided by m. Each contributes 1/m. The total is one. On the remaining orbits the average is zero, harmless if the function vanishes there.

A second cutoff distributes mass along the full Bessel group with orbit integral one. Combining these weights lets the proof integrate the period first. Suppose on C the period equals the standard level index of J times a real-place factor a and a finite factor b. Each J coset has volume the reciprocal of that index. The factors cancel.

$$
\int_{R_0\backslash G} f=\kappa\sum_{t\in C}\frac{b(t)}{m(t)}.
$$

Here R₀ is the rational Bessel subgroup. Lean assigns zero to a reciprocal at zero, so any zero-multiplicity term receives zero weight. With the reference level and a fixed, the same κ works for all admissible choices in the theorem. It comes from integrating a with a density built out of the cutoff. There is no assertion here that κ differs from zero.

This is how chapter 921 can eventually meet the finite sums of chapter 897. Unfolding changes the quotient. Support bounds supply candidates for a finite list. A factored period and the multiplicity correction turn that list into a sum.

Still assumed are continuity, rational invariance, integrability, stability of the cut, coverage of the support and the period factorization. The concrete seesaw argument still has to handle chapter 928’s exceptional branch and supply these inputs.
