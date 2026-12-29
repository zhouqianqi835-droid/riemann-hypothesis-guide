## 884 · What happens to the period vector next?

Chapter 883 gave us a vector Pφ on Y₀ for each source form φ on X₀. The dimension argument of chapter 6 translates this vector and then applies a projection. Let G be the finite group acting on forms of principal level, ρ its action and e₀ the projection element. The map for a chosen s in G is

$$
\phi\longmapsto |G|\,\rho(e_0)\rho(s)P\phi.
$$

Why keep track of the order |G|? Scaling by a nonzero number does not change which vectors land in a subspace. It does change a numerical estimate for their size. The earlier dimension proof could remove this factor. A calculation of actual values must keep it.

Here are two proposed ways to reach the same final space. On the Y route, first use P, apply the prescribed translation and projection when needed, then lift along Y₀,…,Yₘ. Along the other route, lift through X₀,…,Xₘ, then restrict from Xₘ to Yₘ. A lift here takes an input function and integrates it against a kernel to make an output function on a different group.

The rest of this section checks what the projection keeps and why these routes have compatible sizes and weights. Later we will find the precise local identities behind a comparison. Sharing an endpoint alone cannot give equality of the routes.

Still assumed are the constructed data and the choice of period vector from chapter 883. The final comparison of the two routes needs further hypotheses.

## 885 · Which pieces does the projection keep?

The finite group in chapter 884 is a product of matrix groups over residue fields. Think of a label as a polynomial recording the piece selected in one factor. The polynomial must be monic of the prescribed degree r, have no repeated factor and have nonzero constant term.

For a positive exponent a, an allowed label must also avoid every base-field root x with xᵃ=1. A primitive label is irreducible and has a root of order qʳ−1, where q is the field size. Such a root generates the nonzero elements of the extension field.

For each of the two level primes, form a tuple over its selected places w. The test for that tuple is

$$
(\forall w,\ A_w)\ \land\ (\exists w,\ P_w).
$$

Here A means allowed and P means primitive. The actual exponent a is the parameter q₂. The primitive witness can be at a different place for each prime. One witness in the pooled list would be too weak. Requiring every label to be primitive would be too strong.

Sum the mutually orthogonal projection elements for the permitted families. The resulting central projection is e₀. Its image on principal-level forms on Y₀ is precisely the target space.

Still assumed are the earlier polynomial label theory and the projection relations for different labels. The test concerns residue fields, even though the resulting operator acts over the complex numbers.

## 886 · How much does that test discard?

There are qʳ monic polynomials of degree r. A forbidden root leaves a free monic quotient of degree r−1. There are at most 1+a choices of root including zero. A repeated factor instead gives a presentation B²C with B nonconstant. Grouping those presentations by the degree of C adds at most r further lots of q^(r−1).

That counts failures of the first test. For the second, every primitive root has a minimal polynomial and each degree r polynomial accounts for at most r such roots. The proof uses a lower bound for Euler’s totient of qʳ−1 to show that missing every primitive witness becomes unlikely as the tuple grows.

There is a change of measure here. The desired bad share is the real part of the coefficient at the identity in the complementary projection. A lower bound on the weight of each allowed tuple connects polynomial counts to this coefficient. For f places over a single prime the result is

$$
\operatorname{Re}[1-E]_{1}\le f\varepsilon+e^{-L}.
$$

Here E sums the projection elements of all good tuples for this one prime. The first cost grows with f while a larger f permits a larger L. In particular 1<r<q, (1+a+2r)/q≤ε≤1 and 2r(2r log q+1)L≤f are required.

Still assumed are the coefficient and totient estimates. This bound concerns a weighted share. An individual vector can lie entirely in the discarded space.

## 887 · How does a local failure erase a whole contribution?

The estimate in chapter 886 is about size. A different use of the labels gives exact cancellation. Suppose one local factor of a product operator is the special character-weighted sum associated to a nonzero linear functional l. Its kernel is a hyperplane. Let χ be the multiplicative character used in this sum. The matrices h=1+ulᵀ fix the hyperplane pointwise. Keep the invertible ones and weight each h by the reciprocal of χ(det h).

$$
\chi^{q_2}=1,\quad l\ne0 \ \Longrightarrow\ H_{\chi,l}^{(w)}e_0=0.
$$

Here H denotes the full tensor of operators with that special factor at w. Expand e₀ from chapter 885. Every retained tuple passes the allowed test at w. The local annihilation lemma therefore makes one factor of each tensor product zero. The other factors can be arbitrary.

This explains the universal quantifier in the allowed test. If we left one place unchecked, the operator could single out just that place. The existence of a primitive witness somewhere else would not give the stated local argument.

Still assumed is the local hyperplane-sum lemma for allowed labels. This identity applies to the specified weighted sums. It gives no blanket vanishing statement for individual translates.

## 888 · How can two chains of different ranks meet?

We now need to know where to send the projected forms. Write k for the initial X rank, m for the even number of steps and t for the number of new Y coordinates per step. The two ranks are

$$
n_j=k+j(t+1),\qquad r_j=k+m-1+jt.
$$

At stage zero Y has m−1 extra coordinates. They form a string paired in reverse order by the Hermitian form. Each step adds one more coordinate to X than to Y. For j<m, the remaining string has length m−1−j and accounts for the entire rank difference.

At j=m−1 the ranks coincide. The next step puts X ahead by one. Consequently the endpoint Yₘ fits the initial nₘ−1 coordinates of Xₘ, leaving the last coordinate marked. The proof names the marked coordinate separately at every X stage.

This is a place where the natural-number notation in Lean can mislead. Subtraction stops at zero. At j=m the expression m−1−j reads zero and no longer records the reversed rank difference. There is a separate last grading and a restriction map.

Still assumed are m even and at least two, the rank formulas and the chosen endpoint identification. The ranks alone do not match the representations carried by these spaces.

## 889 · What must match when a block is inserted?

A representation comes with an ordered list of parameters and a sign for each entry. The code doubles entries so that half-integers can be tracked by integers. A block of length l about centre c contributes the progression

$$
2c+l-1,\ 2c+l-3,\ \ldots,\ 2c-l+1.
$$

Start with a fixed list called the stem. For a set B of inserted blocks, take the union of the stem and their progressions. Separation ensures no entries have been lost by forming a set. If the stem size and the number of inserted blocks are both odd, subtract one from every doubled entry to correct parity.

For the signs, use the entries before that correction. Each omitted downward centre above the entry counts once. Each omitted upward centre below it counts once. Apart from a common sign, an odd count gives minus and an even count gives plus. Inserting one block removes exactly its contribution to these counts.

That is why the change of signs is tied to the change of parameters. A downward insertion yields the block rule directly. An upward insertion gives it on the negated parameters with adjusted integer offsets.

Still assumed are the parity conditions and separation. The insertion theorem requires a gap at least 500 times the cube of the sum of the adjacent ranks. Small examples illustrate the combinatorics only.

## 890 · Why organize the insertions into two grids?

A pair of indices (i,j) says how many blocks have been inserted from either side. The offset o skips the first o right-hand centres. The left indices are 0 through i−1. The right indices are o through o+j−1. This matters when a step inserts a block at the beginning of the right list.

A switch z, either zero or one, changes both the stem and the lengths. The rank at a node is

$$
r+z+i(t+z)+j(t-z).
$$

On the diagonal i=j, the two changes in block lengths cancel. The second grid has exactly one extra entry there. At the final diagonal node the proof compares the first list with the negated second list by counting entries strictly above every integer threshold. The second count exceeds the first by zero or one. This is the interlacing test.

The proof checks injectivity, sign and gap conditions before applying chapter 889. Moving left uses negated parameters. Moving right uses the complementary choice of weight grid. The two endpoints and their weights are part of a single correspondence statement.

Still assumed are the node bounds and offset restrictions. The ordinary step theorem requires o=0 or no left blocks at the destination. There is a separate theorem for inserting the first right block.

## 891 · Why can one column list serve every X stage?

A weight can be pictured as rows of boxes, together with a common integer shift. Let cₕ count the columns of height h and let eⱼ be the shift at rank nⱼ. The row numbered p from zero receives one box from each column reaching it.

$$
\mu_j(p)=e_j+\sum_{p<h<n_j}c_h.
$$

A full-height column adds one to every row and can instead be recorded as a determinant power. This explains the strict upper endpoint. The lower endpoint is strict because row zero is already the first row.

Besides height one, the possible heights are k and later ranks k+l(t+1). There is no column strictly between consecutive ranks. On moving to the next rank, the old full-height columns can be read in the new diagram. The determinant exponent in the lift condition accounts for their previous role.

This verifies that the weights used in the definite lifts are compatible with a single column prescription. A later restriction must still explain which columns retain their height when one coordinate is removed.

Still assumed are the explicit lift weights and gap inequalities. The shift eⱼ can be negative, so an entire weight is not necessarily a diagram of nonnegative row lengths.

## 892 · Which boxes disappear at the endpoint?

At the last step of chapter 888 we remove a coordinate. The proof specifies Kₕ columns of each height that keep their height. Every other column becomes one box shorter. A shortened column of height one disappears.

For 1≤h<nₘ−1 the number of height h columns in the new diagram has two sources.

$$
c'_h=K_h+(c_{h+1}-K_{h+1}).
$$

Lean proves Kₕ≤cₕ before using natural subtraction. There are no kept columns of height nₘ−1. In rows numbered 0≤p<nₘ−1 the same operation reads μᵧ(p)=μₓ(p+1)+Kₚ₊₁. The shifted next row already counts all taller columns. Adding the kept columns supplies just those that reach this row and no further.

The difference between the sums of the two weights is the branching exponent. Each shortened column contributes one. The common determinant shift contributes once more because the ranks differ by one. The exponent records the action of the omitted scalar coordinate.

Still assumed is the specific choice of kept columns. The row calculation supplies the weight data for branching. Constructing an operator on the representation spaces requires another result.

## 893 · How do boxes produce a restriction of functions?

Chapter 892 tells us how a block diagonal matrix diag(g,z) should act after restriction. For one embedding write b for the branching exponent and B for the matrix acting on values. The required compatibility is

$$
B\rho_X(g\oplus z)=z^b\rho_Y(g)B.
$$

Across all embeddings the factors zᵇ multiply. The construction gives an integer matrix, bounds its squared operator norm by exp(x⁷⁰) and shows that it spans the space of compatible maps for the indicated unitary action with z=1.

To restrict an actual form, evaluate it on the bordered point with final coordinate one, apply B to the result and multiply by the prescribed product of conjugate π powers with exponents −b. Here π is the chosen factor of N. This convention affects numerical comparisons even though the extra factor is fixed.

We now know how to finish the X route. To start it, we must turn each lift between definite spaces into something we can evaluate and bound.

Still assumed are the integral branching theorem and its size estimate, as in chapter 689. Uniqueness up to a scalar does not determine a normalization.

## 894 · How does a theta lift become a matrix calculation?

At a source point g we have a vector φ(g). At a target point h we want a vector of the new weight. The kernel supplies a matrix J for each auxiliary function Φ, called the datum. Move that datum by the paired action ω(g,h), apply the matrix to the source value and integrate over source classes.

$$
L_\Phi\phi(h)=\int J(\omega(g,h)\Phi)\phi(g)\,dg.
$$

In the concrete construction J comes from selected Taylor coefficients of a theta function. This finite list of coefficients is called a jet. The Schur polynomial calculation picks the required weight. Rational changes of representative cancel between the matrix and the vector. An open stabilizer makes the finite-place dependence locally constant.

The analytic lift with the specified harmonic polynomial equals the form associated with this algebraic lift times β divided by the index of K∩K₀ in the standard level K₀, where K is the chosen source level. The denominator appears because the class integral gives the chosen level volume one. The comparison uses one β across the stated characters, levels, finite data and forms for fixed initial parameters.

Still assumed are the weight compatibility of chapter 891, the kernel construction and its nonzero input scale. The comparison permits β=0. Reversing it by division would require more information, as in chapter 70.

## 895 · When can all the integrals become finite sums?

Compose the matrices of chapter 894 at a sequence of representatives. To evaluate the chain at its endpoint, choose one class at each earlier stage. Write c for this tuple and Jⱼ(c) for the matrix seeing the adjacent pair of points.

$$
\sum_c J_{m-1}(c)\cdots J_0(c)\phi(c_0).
$$

For a single invariant choice this is the resulting sum. The actual theorem also allows a weighted combination of choices. The whole combination must be unchanged when a level motion acts simultaneously on the outgoing side of one matrix and the incoming side of its neighbour. The coefficients may be linear maps. The invariance is tested after every linear evaluation of the tensor, with all level motions from stage m onward fixed to the identity. Two terms can even exchange places.

Start with the last integral. The combined integrand is constant on the required cosets. Each class has weight one because the level is free. Fixing its representative turns the last matrix into part of the output functional on a shorter chain. Joint invariance passes to that shorter expression, so the argument repeats.

Still assumed are the input level condition, freeness before the endpoint and joint invariance under every specified test. Invariance of a sum does not license replacing each summand by its own class sum.

## 896 · What keeps the number of class tuples under control?

If the successive class counts are C₀ through Cₘ₋₁, the number of tuples is their product. Bounds on the matrices multiply along each tuple. The triangle inequality then charges for the number of tuples. We need a count even before refining the standard level.

At rank n choose a short rational basis matrix Y for each standard class g. Its Gram matrix is G=Y*Y. The matrix A=g⁻¹Y is integral at the finite places, but its inverse may carry extra information. Choose a bounded rational approximation X to A⁻¹ modulo integral entries. Record the pair (G,GX).

The second record keeps the missing lattice information. The proof checks integrality of both records and reconstructs equality of classes from equality of the pair. Write B=6a(fn)² for the basis bound, where a is a nonzero natural number in the different. This a need not be the split prime N of the lift. Then all conjugates of their entries are bounded by B³. Counting two n by n matrices across 2f real coordinates gives

$$
C_{\rm std}\le(1+2B^3)^{4fn^2}.
$$

Still assumed are the short basis and approximation lemmas with the indicated integer in the different. Here the different is a number-field ideal controlling trace duality. Finer levels have additional index costs.

## 897 · Which coefficients may multiply these matrices?

Chapter 875 bounded the input forms. Chapter 895 also sums over choices of auxiliary functions. If their coefficients were arbitrary, even an excellent input bound could disappear under scaling.

An admissible combination of translates uses a finite coefficient list r. Every nonzero coefficient must occur at an allowed translation. After multiplying by a denominator d, each coefficient must be integral at every prime away from q under the specified embeddings. When the size condition is active, every complex field automorphism σ must also satisfy

$$
\sum_x|\sigma(r_x)|\le B.
$$

Suppose each translated piece itself expands with denominator d′ and bound B′. Flatten the double sum and combine terms that land at the same point. Multiplication clears denominators with dd′. The triangle inequality bounds the new sum by B|B′|. The proof allows any multiple of dd′ and any sufficient upper bound.

This explains how several successive expansions can be used in a quantitative argument. Support, denominators and absolute sizes are checked separately.

Still assumed are the stated local integrality tests. The bound on absolute values is conditional. For the chain data below it is required when the twist set is empty.

## 898 · How do two lifts share one residue vector?

Each X stage has the marked last coordinate of chapter 888. At the selected places over the split prime N, the direct test on an integral matrix T requires the last basis vector e to map to the next marked vector modulo N. The mirror test instead reads a character of the bottom right entry.

For consecutive matrices T and R the bottom right entry of RT is the last row of R dotted with the last column of T. Let χ be the prescribed additive character. Split the calculation according to the intermediate column y.

$$
\chi((RT)_{\rm last,last})=\sum_y {\bf1}_{Te=y}\chi((Ry)_{\rm last}).
$$

The displayed equation uses residue matrices. Before reduction, the functions vanish outside the required integral matrices. Only one summand survives for fixed T. The advantage of writing a sum is that each summand separates into a test on the first lift and a test on the second.

The intermediate vectors live in a product of residue fields. The next step explains why, after lifting a ramified vector, we only have to count those that are nonzero at every selected place.

Still assumed are the split-level identifications and the given character. The product identity is pointwise. Replacing the whole sum by a multiple of one lift needs equivariance and cancellation.

## 899 · Why do some intermediate vectors disappear?

At a selected place w the ramification condition supplies a difference φ=ψ−xψ. The scalar x is a unit and has trivial residue at the other selected places. A linear lift F whose datum is unchanged under this scalar gives

$$
F(\phi)=F(\psi)-F(x\psi)=0.
$$

The equality of the last two values uses the rule moving an integral change between the datum and the input. If y in chapter 898 vanishes at w, scaling there preserves the test Te=y. Its contribution therefore vanishes.

The survivors have at least one nonzero coordinate at each place. Which coordinate works may depend on the place. Integral changes act transitively on these vectors and the changes cancel between the two adjacent lifts. Each surviving term equals the term for the marked vector. The entire sum becomes the number of primitive intermediate vectors times a mirror lift after a direct lift.

Here primitive refers to a vector of residues. It is a separate condition from the primitive polynomial of chapter 885. The difference argument also works on an entire tensor when the specified scalar fixes it at one stage.

Still assumed are the representation laws, scalar invariance of the indicated test and ramification. Chapter 874 provided differences for the source space. The abstract local result states its own difference hypothesis.

## 900 · How does the mirror test turn back into a direct one?

A mirror test records a character of the corner entry. Separate that entry by its residues. The same cancellation as chapter 899 removes every corner that is zero at some selected place. The remaining corners are units in the product ring.

For each vector with unit last entry one can choose an invertible matrix having that vector as both last row and last column. This lets a weighted sum of coordinate changes read the same corner from either side. Follow the sum by D, which divides the last coordinate by N. The resulting operator is called Up.

Write L for the direct lift and L′ for the mirror lift. On a ramified input the two readings give

$$
U_{\rm out}L\phi=D L'\phi =\gamma L U_{\rm in}\phi.
$$

Here D acts through the target representation. The factor γ comes from the lift law for the change of lattices. Combining the two equalities moves Up across a direct lift. The primed symbol here denotes a different datum for the same lift.

Still assumed are the two clauses of LiftLaw, including the exact cost γ. The identity does not divide by γ or assume Up has an inverse.

## 901 · Why does an early scale appear repeatedly?

Each glued pair applies the target change D to the shared-vector sum and multiplies by dᵢ. For a single pair, chapter 899 replaces the sum by a primitive-vector count times a mirror after a direct lift. Chapter 900 converts the mirror and moves Up across the first direct lift. This costs both lift factors γ₁ and γ₀.

At the next pair a new Up moves across four direct lifts to reach the input. The previous Up is already there. Iterating p pairs gives 2p direct lifts on Uᵖφ. If dᵢ is the chosen normalization and Cᵢ the primitive count at the intermediate space of pair i, the multiplier is

$$
\prod_{i=0}^{p-1}\left(d_i C_i\prod_{l<2i+2}\gamma_l\right).
$$

For example, with three pairs γ₀ and γ₁ occur three times, γ₂ and γ₃ twice and the last two factors once. The exponent for a stage l<2p is p−⌊l/2⌋. Treating the inner product as a product over just the two new stages would miss the return trip of Up.

Still assumed are the lift law at each stage and a ramified initial vector. The proof checks preservation of ramification before reusing the single-step calculation.

## 902 · Where does the shared residue come from in the actual data?

The local argument started with matrices modulo N. The actual inputs are functions on finite adelic coordinates. The integral vacuum is the basic function used before translating. To join two stages, sum paired translates with a possible denominator N in a marked column and in the conjugate row.

After projecting to the indicated vacuum components, the function calculation identifies this sum with the test of chapter 898 on scaled matrices. The set S indexing the translations and the set P used for the function model each choose one place of every conjugate pair over N. These choices may agree or differ. In the model on P, let Dₛ multiply the marked coordinate by N on P∩S. In the test the matrices enter as

$$
T D_S,\qquad D_{P\setminus S}R.
$$

The scaling on the first matrix acts on its last column. On the second it acts on its last row. Moving both scalings to the same side would change which entries must be integral.

The proof first checks values of functions. It then passes to tensors of operators, obtaining the sum of the last-column indicators and row characters. This connects the residue computation to the translated data.

Still assumed are both split-level hypotheses and the vacuum projections. The translation sum uses S and the residue sum uses P. The result is an identity of the resulting functions.

## 903 · What exactly is the composite lift?

Given translation coefficients Ψ, form the weighted sum of tensors of translated vacuum functions. Group the m steps into m/2 pairs. In the glued version apply the translation sum of chapter 902 to each pair. This defines the operation before imposing the vacuum projections needed for its formula in the function model. Feed the resulting tensor to the paired chain and restrict the answer by chapter 893.

$$
\phi\longmapsto {\rm Res}\big(L_{\rm chain}(\Psi_{\rm glued},\phi)\big).
$$

A chain datum must be supported above the prescribed primes, satisfy the integrality and conditional size tests of chapter 897, and give a glued tensor invariant under simultaneous level motions with the endpoint fixed. Invariance is imposed after summation.

The weaker condition in the file uses the unglued chain. It permits additional translation denominators above N and drops the requirement of vanishing off the given places. The coefficients themselves still have to be integral away from the twist norm. The change in the translation condition does not extend to the coefficients.

This completes the definition of the route through X. To compare it with the route starting from Pφ we next need the actual Y spaces and the motion of their levels.

Still assumed is a choice of suitable data. Defining a class of admissible tensors does not construct one for the comparison or show that its lift is nonzero.

## 904 · What travels along the Y route?

Start with a principal-level form on Y₀, such as the period vector. For j<m the proof constructs the Yⱼ form matrix from Xⱼ and the string of chapter 888. Its finite basis agrees with the prescribed lattice basis up to an integral change trivial at the chosen places. The final Yₘ is standard and definite.

At each step a real polynomial gives the required change of type, using the parameter correspondence from chapter 890. The finite datum records the inclusion of the old basis into the enlarged one. The construction multiplies the lift by the standard level index for the source Yⱼ. Keep that factor when comparing values.

Suppose the two finite reductions g and g′ respect the inclusion I, so that g′I=Ig. At a single place the character factor in moving the action across a lift is

$$
\chi_j(\det g')/\chi_j(\det g).
$$

For a block upper triangular extension, the determinant of the old block cancels. Only the determinant of the added diagonal block remains. Iterating gives a product of the characters for the new blocks. A translation supported on the first block therefore passes through as the corresponding translation of the input.

Still assumed are the compatibility of the reductions at the indicated places and the kernel transformation laws. The characters can change from step to step.

## 905 · Which motions preserve the joined lattice?

To compare the chains, a motion on X must make sense inside the level on Y. Write h for an integral unitary motion on the marked space. In lattice coordinates its extension differs from the identity by

$$
\iota(h)-1=R^* A R
$$

with R integral. For an even string A=h−1. For odd length the last basis column y was replaced by y/π̄+uz/(ππ̄), where z is the middle string vector. In A divide the last row of h−1 by π and the last column by its conjugate. The corner sees both divisors.

The last-row congruence supplies the first division. Unitarity controls the conjugate column. At a place dividing N, the split condition ensures that at most one of π and its conjugate needs a divisibility check. This is why the corner is still integral. At level places avoiding both sets, the scaling factors are units and a principal congruence is preserved.

The end of the Y chain also has two different tests. At the selected level places the reduction is the identity. At twist places it is block upper triangular and acts through the character product of chapter 904.

Still assumed are the stated lattice basis, the split squarefree condition and the separation of level places. Integrality by itself would give no control over the odd-string denominators.

## 906 · What would justify exchanging the two lifts?

We can now state the comparison problem more carefully. If two integrals arise from the same function of two variables, integrating in opposite orders should agree when the function is absolutely integrable. The seesaw argument uses this principle with a theta kernel and two test forms.

There are two extra issues. The kernels must match after the specified changes of variables and weights. The comparison may also have to start with a different real polynomial. The theory of the two corresponding representations turns a change of polynomial into convolution on the real group. Pairing then relates a lift to the transposed lift up to a scalar.

For families indexed by o, the exchange theorem aims at a proportionality of the form

$$
\sum_i u_{oi}\,{\cal P}_{oi}=\beta c_o.
$$

The same β works across o for the fixed real argument. For each matched polynomial the forward proportionality must already hold for every real translate. These polynomials must span the required polynomial space. Linearity extends the comparison to polynomial vectors. Density and continuity then extend it to the completed Fock space because the set of multiples of c is closed.

Still assumed are the two families of compatible kernels and the spanning hypothesis for matched tests. The conclusion allows β=0. To use it here we need concrete finite data relating the two routes.

## 907 · Why evaluate two adjacent steps together?

Joining the data for two consecutive Y lifts makes the intermediate space the common variable. The outer spaces occur with opposite signs in a single sum. A grading assigns integer degrees to their coordinates. The Gram form pairs a degree only with its negative, so the positive and negative directions have equal dimensions.

The proof splits off those paired directions and studies degree zero. If the first string has odd length s>1, the lengths are s,s−1,s−2. The middle string has no middle vector of degree zero. The two outer middle vectors form a hyperbolic plane that is removed.

$$
(s,s-1,s-2)\to \text{one plane}.
$$

For the last pair the lengths are 1,0,0. There is no second middle vector to form that plane. Instead the remaining vector z, divided by π with π times its conjugate equal to N, supplies the extra final coordinate of Xₘ from chapter 888. The sign reversal of the first space is essential here.

Still assumed are the prescribed consecutive gradings, determinant compatibility and parity of the total outer rank. The code assigns zero to an evaluation index beyond the last pair.

## 908 · What survives taking the zero term?

The split in chapter 907 has an inclusion i of the retained space and an isotropic frame k. Taking a zero term extracts the contribution with zero frequency in the removed directions. For the finite calculation start with the vacuum, the distinguished vector fixed by integral translations.

Which translations w of the retained space can come from integral vectors upstairs? The definition allows an adjustment in the isotropic directions.

$$
L'=\{w:\exists b,\;iw+kb\in L\}.
$$

Nonvanishing after a translation forces a decomposition into a retained vector, an isotropic vector and an integral correction. The last two leave at most a root of unity in this calculation. If the zero term of the vacuum vanished, every translate would therefore have vanishing zero term. These translates span the finite part, contradicting a separate nonzero test.

With L₀ the standard lattice downstairs, take representatives of L′ modulo L′∩L₀. The zero term of the vacuum is a nonzero constant times the sum of the corresponding translated vacua downstairs. The proof checks that this relative index is finite.

Still assumed are the adapted splitting and the self-dual character calculation. For a translated vacuum the formula permits a zero scalar or a root of unity. This alternative alone supplies no example where the image vanishes.

## 909 · How do the two Y data become X data?

The preceding zero term takes one function as input. First combine the two finite Y data into that function. Translate it by the stacked string maps, apply the zero term and separate the result into a tensor of two X data.

Write A for the map joining two X data and Z for the translated zero-term operation. On a joined input F the defining compatibility is

$$
A\,{\rm finEval}(F)=Z(F).
$$

The definition uses a left inverse of A. A left inverse alone guarantees that splitting after joining recovers an input. The displayed equation goes in the opposite direction. It needs the extra fact that the particular zero term lies in the image of the joining map.

The proof then checks how actions of the finite adelic groups pass through the evaluation under the prescribed endpoint embedding. The construction selects the middle or final splitting of chapter 907 and evaluates the moved point data from chapter 904. The result is a concrete candidate for comparing the two chains.

Still assumed are the compatibility of the actions and the zero-term identities for the chosen splitting. This evaluation does not on its own give the spanning hypothesis of chapter 906 or the coefficient bounds of chapter 897.

## 910 · Why is a period a vector at all?

Chapter 883 tested an already named period representative against every target vector. We can now look at its definition. The construction of the Y spaces and the first grading specifies the integral. Before choosing the special point and functional used for the series, take any permitted point g and linear functional t.

Fix φ. Multiply the source function of chapter 879 by the conjugate of the translated test y and integrate over the Bessel quotient. Call this number B(φ,y). It is linear in φ and conjugate-linear in y.

$$
B(\phi,ay)=\bar a\,B(\phi,y).
$$

In finite dimensions every conjugate-linear functional of y has the form ⟨y,v⟩ for a unique v. Lean conjugates the functional to use the linear version of Riesz, then reverses the inner product. Taking the inverse of the resulting linear equivalence makes v depend linearly on φ. This defines poincareAt g t.

Now the choice in chapter 883 has a precise role. Every g,t gives a representative. The argument there found one pair for which all these representatives are also the explicit series. This is what lets the overlap estimates reach the period construction.

Still assumed are finite dimensionality, the type and level of the tests and compactness of the quotient used here. Continuity and rational invariance on that compact quotient give integrability of the product. The zero functional is represented by the zero vector.

## 911 · What if the test has a different level?

The defining identity in chapter 910 accepts a test fixed by the chosen level K. A test z obtained during an exchange may instead be fixed by J. Let Q be the finite set of cosets of J∩K in K. Sum the right translates of z over representatives of Q. This operation is the level trace.

$$
{\rm Tr}\,z(x)=\sum_{q\in Q}z(xq).
$$

Changing a representative does nothing by J invariance. A motion in K permutes the cosets, so the trace is fixed by K. For z of conjugate type, conjugating this trace gives a valid test in chapter 910.

Pair the trace with v=poincareAt g t φ. Each translated integral is the same by a change of variables and K invariance of v. The period side expands into a sum with the finite argument q. Writing 𝒲 for the source function gives

$$
|Q|\int z\,v=\sum_{q\in Q}\int_{[R]}\mathcal W(r)\,z(r(g,q))\,dr.
$$

This is why the level index multiplies the original integral. The proof sums translates without normalizing them. Chapter 883 supplied the series identity at the chosen level. This calculation explains how to use its period representative with a test of another level.

Still assumed are the finite relative index, the stated level and type of z and integrability. Connecting the evaluated pairs of chapter 909 to the full exchange still needs the unfolding and matching arguments.
