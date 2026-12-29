## 932 · Which part of the weighted sum is still missing?

Chapter 931 turned an integral into a finite sum provided the selected cosets cover every nonzero contribution and the period separates into real and finite factors. We need this at every lift in the lower chain of chapter 884. Start with the period vector Pφ on Y₀. The goal is to compute its image on Yₘ using the shorter descriptions available on the X side.

Keep a point g_j=(ξ_j,y_j) at each stage, separating its infinite and finite coordinates. Write W₀ for the original source function. One step of chapter 920 produces a function U on the full next group. To feed that function to the following step, restrict it to the translated Bessel group.

$$
W_{j+1}(r)=U_{j+1}(r g_{j+1}).
$$

The code calls these unfoldStageOn at j+1 and unfoldStage at j. Changing g at a later index cannot affect the full function already constructed. This is why the proof can replace one point at a time while integrating backwards.

Still assumed are the prescribed source and twisted kernels. The last full function lands on Yₘ. It does not need to start another step.

## 933 · Why do the steps become simpler in pairs?

A single step leaves a new integral involving the previous weight. After two steps the intermediate space appears twice, once as target and once as source. Put the two test functions into one space of maps by reversing the first arrow. This is the paired construction of chapters 907–909.

Let C₁ and C₂ be the two constant terms. Translate each test at its frequency, then join them to make H. The theta product law contributes a nonzero normalization z. In the combined coordinates the two averages become one zero term Z evaluated at zero.

$$
C_1 C_2=z^{-1} Z(H)(0).
$$

This still leaves two Bessel integrals. In the first, the character of W cancels the kernel character. In the second, the remaining dependence on the unipotent motion runs through selected rows of height one. Averaging those rows removes the extra planes. The two row averages of chapter 921 now leave ordinary integrals on X and X′ with one combined theta kernel.

Still assumed are equivariance and the consecutive string data. Dividing by z is justified here. The constants from the two integrations have separate hypotheses.

## 934 · What can be carried unchanged across twists?

The paired kernel of chapter 933 separates into a real vector and a finite tensor. The real vector can be chosen before the tame character ϑ and all the finite points y. Those choices still affect the evaluated tensor. This ordering is what lets one scalar work across a family of tests.

At an even stage, write ψ_i for the X form obtained by i paired lifts. The source function has the same shape as at the start, with a new linear functional ℓ_i.

$$
W_{2i}=\mathrm{sourceFn}(\ell_i,\psi_i).
$$

The induction starts with φ. Apply the two-integral calculation and identify the resulting theta integral with a pair of X lifts. Restricting to the included X group gives the coefficient there. Equivariance extends the description to the Bessel group. Each pair replaces ψ_i by the next lifted form and changes ℓ_i using the real coordinates.

At the final pair only the restricted coefficient is required. Its argument is the block embedding (k,1) from the terminal restriction of chapter 893. The extra coordinate is fixed.

Still assumed are the matching finite evaluation for each pair and the real coefficient identities. The functional may depend on the real points and the initial functional.

## 935 · Why does local splitting kill a contribution here?

Chapter 928 stopped at an alternative. Either we have both lattice bounds or the string has odd length and the lattice splits at a chosen place. In this chain the length at stage j is 2ϱ+1−j before the terminal step. Odd length therefore puts us at an even stage. That is exactly where chapter 934 recovers a chain of paired X lifts.

Splitting permits a particular unitary scalar acting on X. After conjugation by the finite point it lies in the required level. The corresponding action on the last lift fixes the evaluated data. The ramification condition on the input now matters. The input is built from differences that such an invariant chain annihilates. The cancellation has the elementary shape

$$
L(v-sv)=L(v)-L(sv)=0.
$$

The proof first inserts the point into the tuple so that the even-stage identity applies. It then uses the vanishing theorem for the chain and transports the zero back to the original point. A splitting at a graded translate is enough because the assertion covers all the indicated Bessel translates.

Still assumed is membership of φ in the ramified source subspace. The lattice alternative alone says nothing about the value of a general test.

## 936 · Why does every nonzero point meet a cut?

At a stage 1≤j<m, take a nonzero value of U_j at a target point. Somewhere in its defining integral the product of the previous weight and the constant term is nonzero. One such witness suffices. The first factor lets us use induction to find a graded, bounded source representative. The second supplies the frequency inclusion of chapter 924.

At the start y₀ is in the chosen level, so the source bound has exponent zero. At a later step chapter 927 advances the lower bound. The twist scale is a unit at the selected places above N and their conjugates. If the upper bound failed, chapter 935 would force zero, contradicting our starting value.

$$
U_j(g)\ne0\ \Longrightarrow\ \text{a bounded orbit at }j.
$$

In fact every graded representative of this target orbit has both bounds. Existence of a graded representative then gives the orbit statement. Chapters 929–930 supply a finite cut for each positive stage before the endpoint. Its multiplicity on a bounded orbit is nonzero. The norm q of the twist modulus is positive here, so a divisor of a power of q cannot be zero.

Still assumed are the chosen initial level and ramified input. The proof requires a witness to nonvanishing, with no converse or assertion that the integrand has constant sign.

## 937 · Which coordinates are actually summed?

For stage zero take the image of the chosen level modulo the smaller level. This is precisely the list of representatives used to trace the test in chapter 911. Give each weight one. At positive stages use the cuts Ω_j of chapter 936, with multiplicity m_j. Their points are integral away from the twist modulus.

The operation at index j replaces just that coordinate of a tuple c and adds the results.

$$
D_j S(c)=\sum_{x\in\Omega_j}\frac{S(c[j\leftarrow x])}{m_j(x)}.
$$

Start with the identity tuple. For k cuts let the first k coordinates vary and leave the rest at the identity. A term carries the product of its reciprocal multiplicities. With m cuts the last variable is numbered m−1, so y_m remains the identity as required by the final coefficient formula.

These weights introduce no denominator away from q. For the empty twist set the number of choices at a stage is at most the residue matrix count R. Every reciprocal has absolute value at most one, even after applying a field automorphism. This gives the bound Rᵏ after k cuts.

Still assumed is the empty twist set for this size bound. Weighted summation itself is defined for every tame character.

## 938 · How do we use a factorization known only at the top?

Chapter 934 recognizes the coefficient at the endpoint, while the initial integral contains a whole string of lifts. Pair the output with a test and move the last lift across the pairing. This creates a transposed test one stage earlier. In the bilinear integral notation the conjugation has already been included in z.

$$
\int z\,L_j f=\int (L_j^{\,t}z)\,f.
$$

Now suppose the later unfolded period factors as a(ξ)S(y). Insert the next point as a variable. The recursion in chapter 932 says that the earlier Bessel period with the transposed test is exactly the required level index times this factored value. Chapter 936 covers its support. Apply chapter 931. The real integral produces a new function of the remaining real points, while D_j from chapter 937 acts on S.

Repeat downwards. At stage zero the trace of chapter 911 and the normalization of the first lift leave the chosen level index times the simple sum over Ω₀. This also explains why the proof singles out the first cut.

Still assumed is the terminal factorization. The recursion preserves it while removing variables. The real factor is selected independently of the twist, source vector and finite function.

## 939 · When does agreement of integrals give agreement of forms?

At the endpoint chapter 934 gives an X coefficient evaluated on the block (k,1). Integrating it against a conjugate test x on Yₘ gives a constant times the inner product with the restricted X form. This provides exactly the top factorization requested in chapter 938. The constant uses the real functional. The finite part is linear in the evaluated tensor.

Let A_ϑ be the result of the m weighted sums applied to the tensor of all paired evaluations. In Lean this is seesawDatum. Let B(A,φ) denote the X chain using A, followed by restriction. Linearity lets all finite sums pass through the pairing. For every test x the resulting equality reads

$$
\langle x,L_\vartheta P\phi\rangle=c_0\langle x,B(A_\vartheta,\phi)\rangle.
$$

If the two candidate vectors differed, testing against their difference would give a positive squared norm equal to zero. Hence the vectors agree after the indicated scaling. This proves an analytic comparison. There is still an arithmetic problem. A_ϑ is an evaluated tensor and the upper bound needs a controlled list of glued translations as in chapter 897.

Still assumed are the specified restrictions on φ. The same c₀ works for all the indicated ϑ and φ at fixed initial g,t, but this calculation permits c₀=0.

## 940 · Where does the common residue in the two arrows come from?

To recognize A_ϑ, inspect one paired evaluation. The standard lattice changes in a very particular direction. Pick one place from each conjugate pair above N to form P. The neighbour construction uses a vector ρ supported on the two marked rows and having Hermitian norm one. If 1+A is the desired local scaling, the matrix is

$$
G=I+A\rho\rho^*.
$$

It fixes the orthogonal complement and scales ρ by 1+A. This factor is π on P, the inverse of π̄ on the conjugate places and one elsewhere. The reciprocal relation makes the change unitary. The two marked coordinates therefore move together.

In the congruence description, dividing the marked entries by π gives residues c and η̄c modulo integral elements, where η has norm −1. The other entries are integral. The rule tying the rows together is the source of the shared residue in chapter 898. Independent choices for the two rows would admit extra data.

Still assumed are the split squarefree level and the stated support and scaling conditions. The additional row scalings at the auxiliary level act trivially above N.

## 941 · How many choices describe a neighbour modulo integral vectors?

A point in the neighbour lattice can have a fractional component above N. The shared residue of chapter 940 determines a translation with marked rows proportional to ηȳ/N and −ȳ/N. There is exactly one residue tuple y that clears the component at the selected places and their conjugates when the translation is added.

Remove those places from consideration. The remaining discrepancy belongs to a finite quotient H of the lattice away from N. Its cardinality divides the count of residue arrays modulo the auxiliary generator β. Combining the two choices gives representatives r indexed by pairs.

$$
\forall z\in L,\quad\exists!\,(y,h)\quad z-r(y,h)\in L_{\rm std}.
$$

The uniqueness refers to the index of the representative. We can now expand a sum over the neighbour classes as a double sum. The inner residue sum produces the gluing, while the outer quotient controls the possible denominators.

Still assumed are the prime and split-level conditions. The proof keeps the sign used in clearing a residue distinct from the sign in subtracting its representative.

## 942 · Why is this the lattice that the evaluation uses?

The congruences would be irrelevant if the actual zero term used a different lattice. The proof includes the auxiliary row scaling κ and lifts each column of G into the space consisting of the reversed source and the target. The lift contains a correction along an isotropic direction. Two checks have different jobs.

First the lifted columns must be integral in the original frame. This puts the neighbour lattice inside the zero-term lattice. Both are self-dual, so taking duals reverses the inclusion and proves equality. Second the permitted denominators on each nonzero entry of the inclusion must match after row scaling. This keeps the projected translations in the allowed boxes.

For the finite reference vector v, often called the vacuum, the lattice identity and chapter 941 give

$$
Z_{\rm fin}v=c\sum_{y,h} H(r(y,h))v',\qquad c\ne0.
$$

Here H denotes a Heisenberg translation. For an already translated input, the evaluation can instead vanish. In the other case a finite-order phase and a projected translation remain. The proof checks the ordinary pairs and the final pair separately. Length one at the last source requires its own scaling and the factor with norm N from chapter 909.

Still assumed are the explicit standard lattice descriptions. The scalar c here belongs to this vacuum expansion. It was defined independently of the c₀ of chapter 939.

## 943 · How do the two translations become one admissible chain?

First replace the input translation, up to a finite-order phase, by one vanishing above N. For a fixed away class h, commute its projection past the translations above N. The latter add without an extra phase between them. The common residue sum of chapter 942 becomes the joined tensor of two translates, up to a finite-order scalar. Applying the left inverse on the image returns the pair of arrows. Summing over h gives an admissible combination in the sense of chapter 897.

For the actual level, let R be the residue matrix count. The two moved point data and the evaluation together admit denominator R⁴ per pair. There are ϱ+1 pairs and m=2ϱ+2 lifts. Multiplication of denominators gives

$$
(R^4)^{\varrho+1}=R^{2m}.
$$

The common scalar multiplying the reference vectors can be chosen before the twist and the finite tuple. Insert these combinations into the cut sum. The reciprocal multiplicities are integral away from q, so the same denominator works. The empty-twist size bound acquires Rᵐ from chapter 937.

Still assumed are the coprimality and local level conditions on the translated inputs. The cut construction supplies the latter. An arithmetic expansion must also respect the joint action at shared vertices.

## 944 · Why is simultaneous invariance enough?

An internal coordinate belongs to two arrows. Acting on it changes both factors of the tensor. The evaluation intertwines this joint change with translating the corresponding cut variable. That translation permutes the cut and preserves each multiplicity. Relabel the sum.

$$
b A_\vartheta=\sum_c w(c)E(bc)=A_\vartheta.
$$

Here E(c) is the tensor evaluated at the tuple c and w(c) is its product weight. The top component is fixed to the identity. The last pair uses that condition explicitly. Individual tensors need not be invariant, and moving just one arrow is a different operation.

This gives the symmetry required of the glued tensor in IsChainDatum. We still have to replace the denominator R²ᵐ and the arbitrary constants by an allowed coefficient list and an invertible comparison scalar.

Still assumed is the specified tuple action and its endpoint condition. The symmetry is a property of the summed tensor, independent of how its coefficients are presented.

## 945 · How can a possibly zero constant yield a nonzero one?

Combine chapters 939 and 943. Write the analytic multiplier as c₀ and the common scalar in the arithmetic expansion as C. If the coefficients have denominator d=R^(2m), set p=c₀C. We want to multiply the tensor by a unit u so the new coefficients are integral away from q.

$$
u=\begin{cases}d/p&p\ne0,\\1&p=0.\end{cases}
$$

When p is nonzero the new coefficients are d times the old ones. The empty-twist size bound becomes dRᵐ=R^(3m). When p is zero the scaled output tensor is zero and the zero coefficient list works. Both branches give a unit. Replacing translations by supported ones preserves the glued vacuum. Chapter 944 supplies joint invariance.

Thus for fixed g,t the theorem chooses one nonzero c=u⁻¹. For each twist it gives a single admissible list Ψ that works for every ramified input φ.

$$
L_\vartheta P\phi=c\,B_\vartheta(\Psi,\phi).
$$

This closes the comparison posed in chapter 884. ShortAndEnough uses the inverse scalar on the input to remove c. The zero branch explains why the word “nonzero” in the conclusion cannot certify that the lifts have nonzero values. The proof has freedom to choose Ψ.

Still assumed are the construction’s parameters and the admissible source and twist conditions. To understand the machinery underneath the exchange, we now return to two facts used repeatedly above. Why do translations carry phases, and why does the theta evaluation obey the required symmetries?

## 946 · Why is swapping translations expensive?

Chapter 943 moved one translation past another, and chapter 916 used the resulting phase to remove contributions. To see where that phase comes from, go back to the operators acting on the test functions. A translation by x is denoted ρ(x). The rule for composing two of them includes a complex number β(x,y) of absolute value one.

$$
\rho(x)\rho(y)=\beta(x,y)\rho(x+y).
$$

The phase is multiplicative in each input under addition. It equals one on the diagonal. Expand β(x+y,x+y). The two diagonal factors disappear and the two cross factors multiply to one. Reversing the order therefore inverts the phase. Comparing the two orders gives the square β(x,y)².

This is a subtle distinction. If β is −1 the operators commute, even though their product is the negative of the translation by x+y. A proof that needs exact addition must check more than commutation.

Still assumed are continuity, the two multiplicativity laws and the alternating normalization. The finite operators in chapter 943 include a further scalar correction.

## 947 · Which functions can be recovered from their translates?

To build such operators the proof chooses a reference function e, the vacuum, with e(0)=1 and a twisted convolution identity. Think of a family of probes, one copy of e centered at each point, with a phase attached. The model consists of integrable functions v reconstructed exactly by those probes.

$$
v(x)=\int v(y)\beta(y,x)e(x-y)\,dy.
$$

Here the displaced function is ρ(y)v(x)=β(y,x)v(x−y). Substitution verifies chapter 946’s composition rule. The convolution law for e makes it a member of the model. It gives ∫|e|²=1 and |e(x)|≤1. The reconstruction identity then gives |v(x)|≤∫|v|. The latter integral is the L¹ norm used on this model.

In particular the model has a genuine value at each point. Even if two integrable functions initially agree only almost everywhere, their reconstruction integrals agree at every x. The model also carries a pairing with ⟨ρ(x)e,v⟩=v(x).

Still assumed is the vacuum identity for the chosen phase and measure. A general integrable function need not reproduce itself in this way.

## 948 · How can one probe determine a whole operator?

Set P(v) equal to the integral of v(y)ρ(y) over y. Chapter 947 says P(v)e=v. Applying the vacuum weight to any model vector w instead picks out w(0)e. This is a projection onto a single line.

Suppose a continuous linear map T commutes with every ρ(y). It passes through these integrals. In particular Te belongs to the vacuum line because P(e) fixes it. Calling its coefficient λ gives

$$
Tv=T P(v)e=P(v)Te=\lambda v.
$$

This is a concrete reason scalar ambiguities keep appearing. Once a calculation proves that the discrepancy commutes with every translation, a single scalar accounts for it. On a locally compact parameter group a continuous invariant sesquilinear form is determined by its value on the vacuum pair.

Still assumed is commutation with the entire family. Invariance under a few translations, such as a level subgroup, can leave a much larger space of choices.

## 949 · What could prevent changes of coordinates from composing?

A symmetry g of the phase and measure should carry the probe at x to the probe at gx, with the reference vector moved as well. The candidate Weil operator integrates v(y)ρ(gy)e and multiplies by a normalization Δ(g). Already U_gρ(x)=ρ(gx)U_g. The triple product with factors indexed by (gh)⁻¹, g and h therefore commutes with every translation. Chapter 948 makes it scalar. Under the normalization c(g,1)=1 this gives the product rule

$$
U_gU_h=c(g,h)U_{gh}.
$$

Associativity forces c(g,h)c(gh,k)=c(h,k)c(g,hk). This is the cocycle identity. It is compatible with nontrivial phases. The proof uses it to make the set of h satisfying c(g,h)=1 for every g into a subgroup. It will be enough to check generators of that subgroup.

Once the scalar is one throughout, U becomes a representation ω. Covariance let us move a symmetry through a translation. The new fact is that composing two symmetries introduces no extra factor.

Still assumed is the multiplier integral identity defining the candidate action. Proving its finite cocycle trivial is a separate calculation.

## 950 · Why is the finite vacuum more than a box?

The global construction separates the infinite places from the finite places. At infinity the reference function is Gaussian. At the finite places the chosen scale α puts the lattice in standard coordinates. The field element j and α are linked by the different of the field so that the integral lattice L is its own character dual.

$$
x\in L\iff \psi(y^*x)=1\quad\forall y\in L.
$$

Here ψ is the finite additive character after scaling. Integrating it over y in L gives one for x in L and zero otherwise. Outside L a single nontrivial translate forces cancellation, as in chapter 917.

The finite reference function is supported on L. On L it also contains a phase, called semichar, obtained using a trace-one element and the quadratic expression x*x. Its addition formula compensates for the Heisenberg phase. That formula and character orthogonality prove the vacuum identity of chapter 947. Multiplying translations by the same correction explains the finite composition law behind chapter 943.

Still assumed are the arithmetic data in WeilData, including the integrality of the trace-one element. Self-duality of an arbitrary lattice would need proof.

## 951 · How does a lattice intersection set the multiplier’s size?

For a change of coordinates g, a lattice vector x and its image gx must both be integral to contribute to the vacuum overlap. Write L_g=L∩g⁻¹L. The proof looks for an invertible matrix u with u and gu integral and with u⁻¹=l+mg for integral matrices l,m.

The first two conditions give uL inside L_g. Conversely, if x and gx are integral, then u⁻¹x=lx+m(gx) is integral. This proves uL=L_g. A diagonal reduction supplies such a u. A character of its determinant gives the finite multiplier Δ_f(g).

$$
\|\Delta_f(g)\|^2=[L:L_g].
$$

The overlap region therefore has volume the inverse squared magnitude when L has mass one. For a local line, division by a uniformizer leaves only the zero residue class in the overlap. With Q residue classes that calls for a multiplier of magnitude √Q.

Still assumed is the determinant character with its specified normalization. An index determines the magnitude, leaving the phase in chapter 949 to be checked.

## 952 · How can a continuous integral reduce to a finite phase test?

The finite cocycle compares three vacuum factors. Their supports force the variables into lattice intersections. Inside that region the integrand is constant on the classes of a smaller submodule. Quotienting produces a finite module Q and a phase sum G. With Δ denoting the finite multiplier, the comparison is

$$
c(g,s)\Delta(s^{-1})\Delta(gs)=G\,\Delta(g).
$$

Each summand of G is a character value with a quadratic scaling rule. For integral t the identity is ψ(γ(tx))=ψ(t̄tγ(x)). The arguments need only agree modulo the character kernel. If t makes ts⁻¹ integral it kills the quotient. Those two facts locate the part of Q that can contribute when s is supported at one place and its conjugate.

Integral level elements already give cocycle one. For a split pair of places one can reduce to s⁻¹ integral on one side. An idempotent then acts as identity on Q while having norm zero, so every summand is one. The multiplier ratio is nonnegative in this reduction. Together with absolute value one this forces c=1.

Still assumed are the support reduction and the finite module construction. A place fixed by conjugation lacks this pair of complementary sides.

## 953 · Why does counting in fours determine a sign?

Under the primitive 5040th root hypothesis, at a place fixed by conjugation the residue size has the form r² with r congruent to 3 modulo 4. The local multipliers are powers of −r. A change of variables with norm −1 pairs the Gauss sum with its conjugate. The sum is real. Chapter 952’s identity and the unit norm of c now leave two possible signs.

Multiplication by a suitable square root of −1 preserves each summand. Its square sends x to −x. There is no nonzero element killed by two in the relevant quotient. The nonzero classes therefore occur in groups of four, while the zero class contributes one. Write G=1+4Z with Z an algebraic integer.

$$
c(-r)^a=(1+4Z)(-r)^b.
$$

If c were −1, the integer (−r)^a+(−r)^b would be divisible by four. The integrality step uses that a rational algebraic integer is an integer. Both powers are one modulo four, so their sum is two modulo four. The negative sign is impossible.

Still assumed are the arithmetic hypotheses giving these local residue sizes and rotations. Together with the split calculation and the generator argument, the finite Weil operators now compose exactly.

## 954 · What is a theta functional allowed to choose?

The finite action of chapter 953 joins the real action by taking products of the vacuum factors, measures and multipliers. There is now a representation. Extracting a complex number from its vectors still requires a functional. The first symmetry requested is invariance under translations by the additive lattice V.ratVectors in the chosen frame.

A theta functional θ must also give the translated vacuum mean square one on the compact additive quotient.

$$
\operatorname{mean}_x|\theta(\rho(x)e)|^2=1.
$$

Why can anything satisfy both requirements? Summing model pairings over rational translates produces invariant functionals. For suitable translated vacua the diagonal values have mean one, so these functionals cannot all vanish. A summation formula shows that an invariant functional with zero normalizing mean vanishes. A nonzero one can therefore be rescaled.

For uniqueness, choose u with θ(u)=1. Comparing the pairings for another invariant functional ℓ and for θ against the same rational series gives ℓ=ℓ(u)θ. Thus invariance gives a line. The mean square fixes magnitude and leaves a phase.

Still assumed are the arithmetic inputs used to establish the dual character family and summability estimates. Rational translations are the first symmetry. Rational unitary changes of coordinates will require more.

## 955 · What does f(x) actually mean in this proof?

There are two readings of a model vector f. Its underlying integrable function appeared in chapter 947. Once a theta functional has been chosen, the code also treats the vector as a different function by translating first and applying the functional.

$$
f_{\theta}(x)=\theta(\rho(x)f).
$$

In the source, ordinary application f x denotes this theta reading. The expression f.1 x accesses the underlying function. The choice of rawTheta uses a transported product of line functionals when the stated rational transport exists and an existence choice otherwise. At x=0 the theta reading is simply θ(f).

This convention has a useful safeguard. The quotient mean of the product of two theta readings, with the first conjugated, recovers the model pairing. If the theta reading vanishes everywhere, its inner product with itself is zero. Equality of theta readings therefore proves equality of vectors.

Still assumed is the normalization of chapter 954. A theta reading may acquire a phase under a rational shift of its argument even though θ itself is invariant under rational translations of vectors.

## 956 · What does projection at a set of places remove?

A finite translation of the vacuum gives a basic vector. To enforce the integral conditions at places S, average over the full integral lattice. At each vector apply the corrected translation of chapter 950 using only its components at S and its conjugates. Write P_S for the result and H_y for a finite translation.

If f is already fixed by P_S, projecting a translate tests the corresponding coordinates of y for integrality.

$$
P_S H_y f=\mathbf1_{\rm box}(y)\,H_y f.
$$

This follows by moving the translate through the average. A nontrivial character averages to zero. The projections for S and T compose to the projection for their union. The finite part of the model is the span of the finite translates of the vacuum. A vector in this span is fixed by a sufficiently small open neighbourhood of the identity under the finite Weil action.

The same calculation expands the moved vacuum into a sum of translates indexed by the overlap quotient of chapter 951. Its coefficient is Δ_f divided by its squared magnitude. This is the mechanism behind counting lattice representatives in chapter 942.

Still assumed is the fixed-vector hypothesis in the displayed test. A translate of an arbitrary vector can move it into the projected space.

## 957 · How can a local test function specify an operator?

Chapter 956 provided operators indexed by finite vectors. The level calculations use functions on whole regions of those vectors. A Schwartz–Bruhat test here is locally constant, depends only on the selected places and has compact support in those coordinates. A small enough common period makes it a finite sum of indicators of cosets.

For S disjoint from its conjugate, translations and character multiplications generate such tests from the integral box. Let B(c) be the local function built from a coefficient list c, and A(c) the corresponding combination of global translations after projection. The code uses a chosen generalized inverse to pick a list for a function. Why can that choice be trusted?

$$
\|A(c)f\|_{\rm inner}^2=\|B(c)\|_{\rm local}^2\,\|P_S f\|_{\rm inner}^2.
$$

Apply this pairing identity to the difference of two lists representing the same test. The local function vanishes, hence the resulting global vectors agree. For the box itself the named operator is exactly P_S. The freedom to choose a list has disappeared from the action.

Still assumed is membership in the represented class of functions. The generalized inverse alone grants no formula on arbitrary inputs.

## 958 · When can two local descriptions be joined?

The evaluation in chapter 943 combines tests supported at different places and tests living on different spaces. There are two corresponding product rules. On disjoint place sets S and T whose union avoids its conjugate, naming the product of local tests gives the composition of their operators.

$$
A_{S\cup T}(\Psi\Phi)=A_S(\Psi)A_T(\Phi).
$$

On an orthogonal sum of spaces, the product of two model vectors has factored pairings. Block actions carry each component through its own Weil operator because the multipliers factor as well. This is the algebra used to put two arrows in a single space.

Taking a coordinate change can be subtler. The map can act on scalars by σ, and the transported multiplier can differ by a scalar. The intertwining law carries that scalar along. For a finite action supported on S and its conjugates, inverse substitution in the named function comes with the conjugate of the adelic character evaluated on the determinant restricted to S.

Still assumed are the stated support, frame and multiplier compatibilities. We now have names for the tests in the big space. The remaining problem is to obtain a test in the smaller space by removing paired directions.

## 959 · What are the three directions in a slice?

The paired evaluation in chapter 933 removed planes and retained a smaller form. To make that operation precise choose two frames k and l, each with zero internal pairings, and an embedding i of the smaller space. The two frames pair perfectly with each other and are orthogonal to the smaller space. With J the original form,

$$
k^*Jk=l^*Jl=0,\qquad l^*Jk=I.
$$

As a real example, think of the form pairing (a,b) with (c,d) by ad+bc. Each coordinate axis pairs to zero with itself. Pairing with the second axis reads the first coordinate. The general formulas do the same and use the inverse smaller Gram matrix to recover the middle coordinate. The dimension condition guarantees that the three pieces reconstruct every vector.

This also explains why the proof stores two frames even when it plans to average along only k. The dual frame l will label the frequencies of that average. The remaining coordinate carries a vector in the smaller model.

Still assumed is a splitting with these Gram and dimension conditions. Existence of such a splitting with empty middle space is a stronger requirement addressed in chapter 970.

## 960 · Why is the average itself a smaller test vector?

Given f, average its theta reading along the k directions, retaining the smaller variable y. Denote the resulting operation by Z. The integration is over adelic b modulo rational b, with total mass one.

$$
(Zf)(y)=\operatorname{mean}_b f_\theta(iy+kb).
$$

Isotropy and the orthogonality to i ensure periodicity. That gives a number for each y. The harder assertion is that all these numbers are the theta readings of a single vector in the smaller model, depending continuously and linearly on f.

An adapted frame places the paired directions and the smaller space in separate blocks. In these coordinates the mean on a product w⊠v gives a scalar depending on w times θ₀(v). The smaller vector is that scalar times v. Bounds on translated vacua and the reconstruction principle extend the operation. Translating in the smaller block recovers the formula for arbitrary y.

Two compatible splittings can be applied successively. Successive averages give the zero term of the composed splitting. This is the step needed when chapter 933 removes the remaining planes after the first average.

Still assumed are the model and quotient measure properties from the preceding chapters. The zero in zero term refers to frequency, with no claim of a vanishing result.

## 961 · Where do the other frequencies live?

First translate f along l by a parameter x, then apply Z. This defines a slice T_x. Chapter 960 is its value at x=0. The decomposition into three directions gives a rule for translating the input by la+iw+kb.

$$
\begin{gathered}T_x\rho(la+iw+kb)\\=\beta(2x+a,b)\,\rho_0(w)T_{x+a}.\end{gathered}
$$

Here β is the phase on the paired coordinate space and ρ₀ acts on the smaller model. The l component moves the label. The i component moves the answer. The k component supplies a phase involving the sum of the old and new labels, x+(x+a).

For rational x, apply the smaller theta functional to T_x f. Moving the rational l translation across the k translation produces the squared phase from chapter 946. Rational translation invariance then removes the l translation itself. The remaining mean is exactly a Fourier coefficient of the periodic function b ↦ f_θ(kb).

Still assumed are the stated sign and phase conventions. The slice makes sense for adelic x, but interpreting it here as a Fourier coefficient uses rational x.

## 962 · Why is summing all the slices legitimate?

Chapter 961 identifies individual coefficients. To reconstruct the original value we need to sum them. The estimate uses the Gaussian shape derived in chapter 963, initially allowing a zero multiplier. It puts a fixed compact set B and a constant M in control of the total norms along an additive map h.

$$
\sum_\xi\|T_{h(\xi)}f\|\le \#h^{-1}(B)\,M\|f\|.
$$

The source allows infinite values in this bound. For the rational lattice there are only finitely many points in the compact set. Applying a bounded smaller theta functional therefore gives an absolutely summable series. Fourier inversion at zero now yields

$$
\theta(f)=\sum_{\xi\in E^p}\theta_0(T_\xi f).
$$

If Z were the zero map, every slice would vanish since it is Z after a translation. The series would make θ identically zero, contradicting the normalization of chapter 954. This supplies a nonvanishing fact that the transformation argument will actually need.

Still assumed are the dual character family and the analytic estimate. The proof shows Z is a nonzero operator. Particular inputs may still have zero average.

## 963 · Why does a Gaussian appear in the real variable?

Chapter 962 recovered a value from many slices. To compare two possible slice rules it helps to have a vector whose entire family of slices is known. Choose the vacuum in an adapted frame. Projection at the finite places gives an integral box as in chapter 956. At the infinite places the matching calculation gives a Gaussian.

In the corresponding real Fock model a slice of the reference vector e has the form

$$
T_a e=\exp\!\left(-\sum_j|a_j|^2\right)e_0.
$$

For a general family satisfying the mixed law the factor in front of the adelic vacuum profile might be zero. For actual slices a zero factor would kill Z on every translated moved vacuum and hence everywhere. Chapter 962 excludes this. This is where the proof first needs a nonzero factor. The formula involves the squared magnitude of the vacuum function. The square explains why a half in the real Gaussian exponent disappears.

There is another useful way to read real inputs. Divide the theta reading at a real vector by the nonvanishing real vacuum. With positive signs and a vector fixed by real vacuum projection, the resulting function is entire. Integrating a polynomial vector against theta becomes a Gaussian-weighted integral with the polynomial evaluated at conjugate coordinates.

Still assumed are adaptation for the slice computation and the stated projection and sign conditions for holomorphicity. The latter conclusion does not follow from the name entireTheta alone.

## 964 · Can a prescribed smaller vector come from a slice?

The Gaussian in chapter 963 also controls the slices of translates of the vacuum. Decompose the translating vector into the three directions of chapter 959. The result is a phase times a shifted Gaussian times a smaller translated vacuum. Polynomial weights in the slice variable can be paid for by taking higher moments of the original vector.

Consequently a rapidly decreasing Fock vector gives rapidly decreasing smaller vectors. The converse construction prescribes an entire family. For a smooth compactly supported function τ, a smooth permitted unitary family u(x) and a smaller Schwartz vector v, one can construct a larger Schwartz vector Φ with

$$
T_x\Phi=\tau(x)\,\omega_0(u(x))v.
$$

The construction integrates translated Gaussian vectors using Fourier inversion. Decay estimates let it recover the requested family while retaining the moments required for a Schwartz vector. Take u constantly the identity and choose τ equal to one at zero. Then the target zero-term map sends Φ to v.

Still assumed is the adapted target splitting for this application. This gives existence of a preimage on these vectors. It leaves freedom away from the zero slice.

## 965 · How do slices affect the tests used in the lift?

Chapter 964 described the real vector. For an integrated test, slicing in adapted coordinates first slices the real vector at the real component, then integrates that smaller vector against a slice with only the finite component left. At zero the identity takes a particularly simple form. Write I_v for integration against the real vector v and P for the real vacuum projection.

$$
Z I_v f=I_{T^{\rm real}_0v}\,Z(Pf).
$$

In a local named test from chapter 957, the finite part also separates if the input factors in the adapted frame. Coordinates outside the selected places and their conjugates impose an integrality test. The active coordinates give one-dimensional character integrals. For the standard block data the formula becomes a smaller named test with an integrality indicator and a vacuum factor.

The target direction has its own transformation formula. If a real isometry scales the distinguished line by a_w at each infinite place, the smaller action is accompanied by powers of a_w/|a_w| with exponent −2μ(w) and the square root of the idele absolute value raised to the source rank. Both the phase and magnitude matter.

Still assumed are the factorization for the local calculation and the even source rank and target weight equal to half the source rank minus μ(w). A general test need not separate by coordinate.

## 966 · Which local frequencies survive a tame character?

One of the integrals appearing in this type of slice takes the inverse of a tame character χ on the units, extended by zero elsewhere. Pair it with an additive character ψ whose conductor is the integer ring O. Precisely, ψ is trivial on tO if and only if t lies in O. This does not specify every individual point of its kernel.

For the modulus element ϖ and frequency t, the calculation gives

$$
\begin{gathered}\int_O \chi^{-1}_{\rm units}(x)\psi(tx)\,dx\\=\begin{cases}\gamma\chi(\varpi t)&\varpi t\in O^\times,\\0&\text{otherwise}.\end{cases}\end{gathered}
$$

Averaging over residue representatives turns the integral into a finite Gauss sum for a primitive character. The normalized scalar has squared magnitude 1 divided by the size of the residue ring. The support test says more than integrality. The multiple ϖt can be integral and still fail if it is a nonunit in any local factor.

This is an example of how one can check the finite side of a slice by hand. We next need a transformation law for the entire zero term, including its scalar.

Still assumed are the tame local character and exact additive conductor. The conclusion is a local Fourier formula for this particular unit test.

## 967 · How does the proof determine the missing scalar?

Let g preserve the span of k, act on that frame by a, and induce g₀ on the smaller space. Compare Zω(g) with ω₀(g₀)Z. After undoing the smaller action, the transformed family obeys the same mixed translation law as the original slices. On a moved vacuum both families have the shape in chapter 963. The known nonzero vacuum factor permits comparison, and translates determine the maps. This first gives proportionality.

For the block action, called the Levi factor, integrate inner products of slices over the label. Chapter 948 makes that invariant pairing a multiple of the original one. Compare a moved vacuum with itself, with its transform and then the transform with itself. If c is the unknown scalar, the change of variables gives

$$
|c|^2=|\det a|_{\mathbb A}.
$$

That leaves the phase. The mixed pairing supplies cJ times the conjugate multiplier equal to a positive integral I, with J nonnegative. A separate sign calculation for the hyperbolic block fixes the direction of that multiplier. Together these force c to be the inverse adelic character at det a.

Still assumed are the adapted coordinates and multiplier normalization. Knowing the magnitude alone would not justify the inverse character formula.

## 968 · What if the motion also shears the frame?

The group preserving the span of k contains more than the block action of chapter 967. It also contains shears, called radical elements, that act trivially on the frame and on the middle quotient. A matrix decomposition writes any frame-preserving motion as a shear on the left times a Levi factor on the right. The Levi factor acts first on vectors.

The shear acts by some scalar on Z. A group identity expresses its effect through a commutator with a suitable block element. The scalars commute. Comparing the two orders after applying Z shows that inserting the shear has no effect on the image of a certain Weil operator. That operator is onto, giving the claim for every vector.

$$
Z\omega(g)=\chi(\det a)^{-1}\omega_0(g_0)Z.
$$

This statement is about the zero term. At a nonzero label even a central shear with Hermitian parameter z can multiply a slice by the character of −x*zx/2. At x=0 that phase is one.

Still assumed is preservation of the specified frame span. Most rational isometries need not preserve one chosen span.

## 969 · How can one frame suffice for a whole group?

First suppose there is no middle space. For a rational isometry γ preserving the k span, its action on that span has a nonzero rational determinant. The adelic character on that determinant is one by the rational character and product formulas. Chapter 968 therefore leaves the zero term unchanged.

To compare all frequencies, expand the transformed vector using the moved frames γk and γl. Moving the frame and the vector together aligns the slice labels. The zero-term maps agree, so chapter 962 gives the same sum. The subgroup preserving the k span fixes theta.

Repeat with the frames reversed. Write P_k and P_l for the two stabilizers. The matrix calculation proves

$$
\langle P_k,P_l\rangle=U(J).
$$

An element need not lie in either stabilizer individually. A product of elements from them still fixes theta, and those products exhaust the rational group in this split case.

Still assumed is a splitting with empty middle. The next step avoids imposing that condition on the original space.

## 970 · Why does doubling remove the splitting assumption?

Take V together with the same space carrying the negative form. The diagonal vectors (v,v) pair to zero because the two contributions cancel. A scaled antidiagonal provides their dual frame. Together they fill the doubled space W, so chapter 969 applies to the action (γ,1).

Fix a vector y in the negative copy. The functional f ↦ θ_W(f⊠y) is invariant under rational translations in the first variable. Chapter 954 makes it a multiple c_y of θ_V. At least one product has nonzero theta value. Otherwise every translation of the product vacuum would have zero theta reading, impossible by chapter 955 since the vacuum has inner product one with itself.

Choose that y. Now c_y is nonzero. Acting only on the first component gives

$$
c_y\theta_V(\omega(\gamma)f)=c_y\theta_V(f).
$$

Cancel c_y. With the translation rule of chapter 949, rational unitary action on a theta reading is therefore inverse substitution. This supplies the symmetry behind the rational changes of variables used in the period calculation.

Compare chapter 945. There the proof could choose zero coefficients if a multiplier vanished. Here it must cancel a scalar, so it first exhibits a nonzero product. These two arguments justify different conclusions.

Still assumed are the specified spaces, Weil data and rationality of γ. The result gives invariance. The concrete dictionary between the functional and the chosen classical formulas remains a separate issue.
