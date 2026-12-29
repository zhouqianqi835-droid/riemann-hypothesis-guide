## 73 · Where do the missing basis vectors come from?

Chapter 72 paid for the change in volume. Go back to chapter 7 and imagine that the given independent vectors fill only n of the d directions. To compute a determinant we need another d − n vectors. A spanning supply lets us select them one at a time outside the current span. But taking arbitrary vectors could spend the entire gain from chapter 72.

LongForms asks for two controls on each extra vector z. Every conjugate must be short in the target metric. For each twist ϑ a common nonzero scale γ(ϑ) must make the lifted vectors integral at the eligible primes. The same scale has to work for all the chosen z. Lines 229–234 also bound the height cost of its inverse squared magnitude so that the scaling cannot consume the volume gain.
$$
\|z\|_\sigma^2\le e^{2x_1^2 b^2},\qquad \gamma(\vartheta)\Theta_\vartheta z\in\mathcal L_\iota\quad (p_\iota\nmid\mathrm{Nm}\,Q).
$$
Here is the plan. Start with forms φ on the outer space Ỹᵐ₀. Descend m steps to Ỹ⁰₀, which is Y₀ with one extra line. Restrict and project to reach every direction on Y₀ by a map r. Test a lift of rφ against another form y′. This measurement is called a period. The first path expresses the measurement as an integral. The last path expresses a related period as a finite calculation whose terms can be bounded.

Draw a square with m steps on each side. Travel from the lower right to the upper left. The path meets the diagonal once because each step decreases the difference of the two coordinates by one. Lean stores both halves pointing inward to that meeting. It swaps the coordinates on the tilde side and reverses the direction of travel on the other side. That is why two columns in the source draw an L here.
$$
L^m U^m\quad\longrightarrow\quad U^m L^m,\qquad LU\longmapsto UL.
$$
Each exchange crosses one new square. A turn away from the diagonal changes one stored half. A turn on the diagonal moves the meeting point and changes both halves. There are m² crossings here, including the diagonal. Chapter 64 counted pairs of distinct stages in a triangle.

Watch the direction of the logic. The shaded set grows from empty to full. The induction uses its complement T and starts at the last path. To prove a property at the first path, it suffices to carry it back across any one turn and record the square just paid for.
$$
P(\Gamma',T)\Longrightarrow P(\Gamma,T\cup\{s\}),\qquad s\notin T.
$$
Still assumed is the mathematical rule for transporting the periods through each turn. The geometry proves that such a rule would suffice. Chapters 74–80 work out exactly what is available at the two ends.

## 74 · What information travels along the path?

A path alone cannot tell us how to lift a form. Each edge gets a rectangular matrix S over a finite residue ring. Think of the columns as specifying where the old coordinate vectors land. The collection S is extended by zero away from the path when summing. A function Ψ assigns one complex weight to the entire collection.

All edges use a common modulus. Write π for the fixed level generator, B for its deep exponent and Q for the product contributed by the twist. The two first columns will see different reductions of the same entries.
$$
\mathfrak m=\pi^B Q\longrightarrow \begin{cases}\pi Q&\text{on the }Y\text{ side},\\ \pi^B&\text{on the tilde side}.\end{cases}
$$
There are four requirements. First, values off the specified edges cannot affect Ψ. Second, changing bases at the nodes must be compensated by the edge characters. For an edge from p to q the rule is
$$
S'_{pq}=g_q^{-1}S_{pq}g_p,\qquad \Psi(S)=\left(\prod_{p\to q}\chi_{pq}\!\left(\frac{\det g_q}{\det g_p}\right)\right)\Psi(S').
$$
The same g appears on every edge meeting that node. At the outer ends it must lie in the designated level subgroup. At paired diagonal nodes the larger change is the smaller one with an extra identity block. This explains why choosing a convenient basis for each edge separately could give an invalid calculation.

Third, if Ψ is nonzero, every vertical edge, the kind carrying the twist, must admit a left inverse. Geometrically we can recover the input from its image. Over a residue ring even a nonzero one by one matrix can lose information.

Fourth, each weight is a sum of at most N roots of unity. This controls the number of pieces after expanding, including after changing the embedding. A bound just on the original absolute value could hide cancellation.
$$
P_\Gamma=\sum_{S\text{ on }\Gamma}\Psi(S)\,I_\Gamma(S),\qquad \#\{S\}\le E^{2m}.
$$
Here E bounds the choices for a single matrix. To get I, move both forms inward along their halves. At meeting index j, embed the smaller variable into the larger space, with the prescribed finite scalar to power j on the extra line, translate at infinity by g and integrate the product. This couples the two halves even when their edge matrices are fixed.

Still assumed are the lift constructions used on an edge. Chapter 78 builds the initial Ψ. First we need to know why integrating against larger forms can see every direction.

## 75 · How can an integral pick out one location?

Suppose a form y on the smaller group is invisible to every allowed test on the larger one. We want to show y(x) is zero at every x. The obstacle is that a test must respect the rational symmetries. A bump placed at x alone need not do that.

The proof adds up translated copies over rational group elements γ. This is a Poincaré series. At finite places a copy contributes only inside a specified congruence subgroup, called the level. At the infinite places a decaying matrix coefficient plays the role of the bump. A deeper level imposes stricter congruences.

Many copies describe the same contribution once we integrate on the smaller group. To distinguish the remaining copies, look at the last column. The smaller group acts on the old coordinates and fixes the extra basis vector e. Hence
$$
\gamma\,\operatorname{diag}(k,1)e=\gamma e,\qquad \gamma e=\gamma'e\ \Longrightarrow\ \gamma^{-1}\gamma'e=e.
$$
Why does fixing e identify the subgroup? A unitary transformation fixing e preserves its orthogonal complement. Thus γ⁻¹γ′ acts only on the old coordinates and belongs to the embedded smaller group. This identifies exactly the repetitions to combine. Unfolding the integral leaves the identity coset contributing the volume V of the smaller group’s finite level times a smoothed value of y at x.

For the other cosets the congruences force distinct contributing columns apart. Let λ be the shortest nonzero lattice length at x capped at one. Let R be a lower bound for the size of the level generator at every infinite place. The separation available is at least Rλ. Choose a working distance d with d² ≤ Rλ.
$$
\left|P_x - V\,(\psi*y)(x)\right|\le V\,C(\alpha,\omega)\,S\,\frac{10}{d},\qquad |y|\le S.
$$
Count separated columns in successive distance ranges and multiply by the decay available there. The sum gives the displayed error. The constant C is the source’s sliceConst and depends on the translations. It still has to be controlled when we average. Even a large R can fail to help at a point where λ is extremely small.

Still assumed are the field condition including a primitive root of order 5040, automorphy, the level and gap hypotheses, d at least ten and at least the number f of infinite places, and decay exponent A ≥ 2f(r+1)+2 and A > 8(r+1)² for smaller rank r. Chapter 76 handles both the small λ problem and the gap between a smoothed value and y(x).

## 76 · How does being invisible force a form to vanish?

Take any global bound S for the absolute value of the invisible form. The proof will produce another global bound S/2. The word “any” does the work. If the argument only improved one initial estimate, positive values could remain.

Split points according to λ from chapter 75. Write H for the large size parameter called m in this local estimate, r for the rank and C for the cusp constant. H is separate from the number of edges in a half path.
$$
\tau=\left(\frac{H^{-2}}{M C^2}\right)^r.
$$
If λ < τ, the point is far into a cusp, a region where the lattice has an exceptionally short vector. A cusp estimate uses cancellation along a subgroup. Nearby translates of the form vary slowly, so they cannot have a large common value and still cancel. This gives the half bound here.

If λ ≥ τ, the level was chosen deep enough for the separation estimate. Orthogonality makes the period in chapter 75 zero. Cancel its positive volume to bound the smoothed value. But a small average by itself would allow large oscillations.

The remedy is to use a whole family of translated tests. Average the convolution estimates against the kernel that reproduces forms of y’s type. The exact average is η times y(x). The factor η is a product of local integrals pairing the two types. A chosen real translation ω gives a lower bound at each place. Here β bounds the local data and N measures the loss in the pairing estimate. This N is separate from the root count in chapter 74. With v the positive volume of the local unit neighbourhood, the proof obtains
$$
|\eta|\ge (v/\beta^N)^f,\qquad 16\beta\,|y(x)|\le 10S,\qquad \beta\ge16.
$$
To see what pays for the constants in the average, take A greater than N and satisfying chapter 75’s inequalities. The gap assumptions use 4A for the smaller type and 2A for the larger type. With L bounding the smaller parameters, the proof requires
$$
\beta\ge\max\{MC^2,2000(r+L+1)^6,f\},\quad H\ge\beta^{20A(f+1)},\quad |\pi^B|_w\ge H^{3r+2}
$$
at every infinite place w. It uses principal level M in the cusp and principal level πᴮ elsewhere. Both are available since π divides each generator. Equality at the threshold goes to the convolution argument.

Begin with boundedness of the form. Each round now applies to the previous global bound at every point.
$$
\forall k\ge0,\quad |y(x)|\le S/2^k\quad\Longrightarrow\quad y(x)=0.
$$
Turn the conclusion around. There exists one g at infinity such that for every nonzero principal form y there exists a larger test φ whose translated restriction pairs nontrivially with y. The test can depend on y. A single test on a space of dimension two already has a blind direction.

Still assumed are the local coefficient and cusp estimates and the data inequalities checked at the application. Chapter 77 converts detection by a whole family into an onto map.

## 77 · Why does the transpose reach every direction?

Chapter 76 used tests on the larger space at the meeting point. We actually need to start at the outer end of the path, m lifts away. Can we still make every test? Write T for the chain of transposed lifts on the tilde side at the trivial twist, and W for the corresponding weighted chain in the opposite direction.

Imagine T misses a direction. In the finite dimensional setting we can choose a nonzero z in the target level perpendicular to its entire image. Now build a test specifically for this z. Conjugate z, lift it with W, then conjugate the result.
$$
U=W(\overline z),\qquad \phi=\overline U,\qquad \|U\|^2=\langle z,T\phi\rangle=0.
$$
The first equality between numbers moves the lifts across the integral. The second needs φ to belong to the permitted deep level. Without this membership, orthogonality tells us nothing about this particular test. Definiteness gives U = 0. The weighted chain is injective by the triangle argument of chapter 70, here applied on the tilde side. Thus z = 0, a contradiction.

Next, restrict Tφ to the smaller group after translating by the g of chapter 76. Represent the resulting measurements by a principal form rφ using Petersson projection. This is where the statement in Lean can be easy to overread.
$$
\langle y,r\phi\rangle=\langle y,\operatorname{Res}_g(T\phi)\rangle\qquad(y\text{ at level }\pi Q).
$$
We get equality against the specified tests for every twist. Equality of the two functions at every point would be stronger. To see that r is onto, take a principal y perpendicular to its image. At the trivial twist it misses every restricted test since T is onto. By chapter 76 it must vanish.

Now move the lower chain across the integral on the Y side. Its transposed output after conjugation has the required invariance at level πQ. The projected rφ can therefore be replaced inside this integral. We have reached the diagonal pairing of the two transposed chains.

Still assumed are the weighted lift identities, the level and projection inputs, and the detection result of chapter 76. The range equality in Lean is written r.range = ⊤. It supplies all directions before we impose any arithmetic bounds.

## 78 · Why count a coset that does nothing?

The two transposed chains in chapter 77 use the standard inclusion at each step. To express them in chapter 74’s common ring, reduce each matrix to its side’s modulus and check that it equals that inclusion. Multiply the indicators on the two columns. Call the resulting zero or one Ψ¹.

That test is tied to a choice of coordinates. Sum its translates over the allowed coset choices x with the character factor of chapter 74. A coset here identifies changes of coordinates that differ by a level symmetry.
$$
\Psi^0(S)=\sum_x\chi(x)\,\Psi^1(S\cdot x).
$$
An admissible change permutes the choices, with the character correcting the weight. A nonzero sum requires at least one nonzero translate. That one witness suffices for the left inverse condition on the twisted column, since the inclusion splits after reduction, the splitting lifts here, and invertible basis changes preserve it. The proof uses only the implication from a nonzero sum to a surviving translate. Each surviving translate costs one root of unity, giving at most E to the power 2m.

At the diagonal the tilde representative is overwritten by the block extension of the other representative. The unused choice still occurs in the sum. When Ψ⁰ is paired with the path integral and the tuples are reindexed, each translate contributes the original period. Thus the entire coset count multiplies the indicator period.
$$
\#X=\prod_{i<m}I_i\,\widetilde G_i,\qquad G_i=\kappa_i I_i.
$$
Here I is the level index on the Y side, G and its tilde counterpart are the group orders in the two chains. The κ factors are independent of ϑ. The chains bring the product of the two group orders. Comparing with the count above leaves just the product of the κ factors. Dividing by the number of translates when defining Ψ⁰ would spoil this comparison.
$$
\int y'\,\mathrm{lowerChain}_\vartheta(r\phi) =\alpha P_{\rm first}(\Psi^0;g,\vartheta,y',\phi),\qquad \alpha=\prod_{i<m}\kappa_i.
$$
Still assumed are the level comparisons and the earlier chain inputs. This is the first endpoint. The same α, map r and real point g work across twists. We next examine the endpoint where the pairing admits a finite description.

## 79 · How can an integral become an integer matrix calculation?

At the last path the two rows end at standard definite spaces whose ranks differ by one. Here a form can be recorded by vectors at finite points. The representation telling us how to move those vectors needs a weight. Think of that weight as a diagram of boxes plus an integer e recording a determinant power.

At one infinite place sort the doubled Harish-Chandra parameters in descending order. For rank r and row indices starting at zero, let bᵢ count columns of height strictly above i and strictly below r. Then the last row has length zero.
$$
\ell_i=2(e+b_i)+r-1-2i,\qquad e=\frac{\ell_{r-1}+r-1}{2},\qquad b_i-b_{i+1}=\frac{\ell_i-\ell_{i+1}}2-1.
$$
Distinct entries of the required parity differ by at least two. Removing the compulsory step of two leaves a nonnegative even difference. Its half tells us how many columns stop there. This also explains the parity condition in Lean. Distinctness alone would allow a fractional column.

For positive rank, if all entries have absolute value at most β, then |e| ≤ β. Each row length is at most β by comparing with the last entry. This gives at most f r β boxes below full height over f places. Full height contributes to a determinant power. Taller columns are invisible at this rank, so they can be prescribed for later stages.

Along each half the proof chooses one column pattern with compatible determinant powers as the ranks grow. The parameters used for the algebraic forms are the negatives of the grid parameters. Above the initial rank, the construction puts columns only at heights equal to later ranks. That choice rules out a column ending strictly between consecutive ranks.

At the meeting let ℓ be the ordinary grid parameter and ℓ′ the negative of the enlarged grid parameter. These are the two interlacing lists. The smaller form actually has parameter −ℓ. The proof first restricts the larger representation to the smaller group and selects the part with parameter ℓ. This step is called branching. It then pairs that part with the smaller form by duality.
$$
V_{\ell'}\xrightarrow{\ b\ } V_\ell,\qquad V_{-\ell}\times V_\ell\xrightarrow{\ A\ }\mathbb C,\qquad B=A b.
$$

An integer matrix B now pairs the two coordinate vectors. Its transformation law records a controlled power on the extra line. If D bounds the larger weight’s box count, its complex estimate is
$$
|v'^{\,t} B v|\le (D^D)^3\|v'\|_{\rm Gram}\|v\|_{\rm Gram}.
$$
The pairing is bilinear. Conjugation has already been handled in the choice of forms. A separate integral identity replaces the archimedean part by a scalar and leaves a finite class integral of this pairing divided by a level index.

Still assumed are the representation and branching results used to produce B. An integer matrix alone cannot guarantee that its inputs are integral or small. Chapter 80 tracks what the inputs must satisfy.

## 80 · Which part of the size bound is still missing?

Fix an edge tuple S on the last path and run two algebraic chains of m lifts. At the end evaluate the smaller vector at h and the larger one at the block extension of h with the prescribed extra line u to power m. Write C for the class integral over h. The finite expression is
$$
\Xi_\vartheta=\sum_S\Psi_\vartheta(S)\,C_h\!\left[v'_S(h)^t B\,v_S(\operatorname{diag}(h,u^m))\right].
$$
Each row comparison contributes a scalar and a ratio of level indices. The branching identity removes the final smaller index. The tilde ratio is independent of the twist. The remaining initial index on the Y side converts to the group order Gₘ from chapter 78 up to a fixed factor.
$$
\forall g\ \exists\beta_g\ \forall\vartheta,y',\phi,\qquad P_{\rm last}=\beta_g\,\Xi_\vartheta/G_m(\vartheta).
$$
This is IsProportional. The scalar must be shared across the triples once g is fixed. The definition permits zero, so we cannot divide by it on this evidence. The identity works for any family Ψ. The estimate below needs more hypotheses.

For the estimate take a valid path datum and forms fixed by the outer levels. The weighted sum is invariant under coordinated level changes. The levels lie inside the chosen level and all ranks are at most 2nₘ. This makes the class stabilizers trivial, so each class enters the sum without a stabilizer divisor. There are m class variables along each side before the meeting and just one shared final variable. The larger endpoint has already been determined by h.
$$
K=L\prod_{j=0}^m c_j\prod_{j=0}^{m-1}\widetilde c_j,\qquad L\le N E^{2m}.
$$
Here c counts classes at a level. The L factor counts terms from matrices and roots of unity. The next input, called IsReached, is a property of vectors at specific points and stages. We may choose it, but we owe three proofs. The initial values satisfy it. Each individual kernel step preserves it. Every pair of qualifying final vectors at matching points obeys the proposed bound after scaling by M and applying σ.

Lean writes the conclusion as membership in a repeated sum of sets. This means a decomposition into K terms. It does not require that the terms be identical.
$$
\Xi_\vartheta=a_1+\cdots+a_K,\qquad |\sigma(Ma_i)|\le R.
$$
For R ≥ 0, the usual triangle inequality gives KR after scaling the sum. An ultrametric absolute value needs only the maximum, at most R. This distinction matters for chapter 7, where we need both ordinary size and integrality.

Return to the two ends. Chapters 77–78 let us test lifts from an onto supply. Chapters 79–80 count what must be bounded at the other end. To complete the basis argument one must transport the data across the squares, track the accumulated scalar, and exhibit a spanning supply satisfying both arithmetic bounds.

Still assumed are that transport, the specific choices and bounds for reached vectors, the passage to auxiliary forms, and the analytic and representation inputs noted above. These endpoints alone establish neither the spanning theorem used in chapter 7 nor the claimed conclusion about zeros.
