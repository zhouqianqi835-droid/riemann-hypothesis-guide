## 971 · Who fixes the phase of theta?

Chapter 970 lets us move a rational symmetry past θ. Why does that matter if our goal is an actual number? Two people can choose different coordinates for the same space. If their answers differ by a complex number of absolute value one, they agree about lengths but might cancel when added.

Use a reference space made of signed lines. The definition of θ on V chooses a return map g₀ to those lines. Now take any allowed map g from the lines into V. The round trip gg₀ carries rational vectors of V into rational vectors of V. Test the basis columns after changing coordinates. Every matrix entry is rational, so chapter 970 removes this round trip.

$$
\theta_V(\omega(g)\rho(x)v)=\prod_i\theta_{s_i}(x_i).
$$

Here v is the vacuum, the basic test vector, and ρ(x) translates it. The chosen line values fix the phase. For a map from W to V, first travel from the lines to W and compare the two routes. This gives exact equality of the transported functionals.

Still assumed is compatibility with the rational vectors for these maps. A more general semilinear change of coordinates at the start of the file only promises a phase of norm one.

## 972 · What else can we read from one vacuum?

Split the coordinates of chapter 971 into two blocks. The product of the line values splits too. This checks the product formula on transported translates of the two vacua. To reach arbitrary vectors, fix one input and use the theorem that these tests determine a continuous linear functional. Repeat in the other input. That is why checking the vacuum alone would leave a gap.

There is another way to vary a test. Attach a monomial to the Gaussian and record its theta reading as a coefficient. A jet is a collection of derivatives at one point. In one variable write bₖ for the reading with monomial of degree k. The formal series J keeps the derivative normalization visible.

$$
[z^k]J=\frac{a^k b_k}{k!},\qquad J^{(k)}(0)=a^k b_k.
$$

In several variables use the product of factorials. Applying a polynomial of derivatives is the same as first scaling its variables by a and inserting the polynomial test. The constant term reads θ after projection to the real vacuum component. This is the formal series side of the earlier derivative calculations.

Still assumed for the product identity is a block point with compatible signs. A formal jet identity alone says nothing about convergence of an arbitrary series.

## 973 · How does a finite translation appear in a complex variable?

The jet stores numbers. To compare the functions that produce them, evaluate a test vector f on the real part with finite coordinate zero and divide by the Gaussian. Call the result F. Since that Gaussian never vanishes and the real restriction determines f, the map f ↦ F is injective.

Use the real and finite model coordinates r and z of a rational vector γ. The finite model uses a scale α, so z = α⁻¹γ. The actual finite component of finVec z is αz = γ. Starting at (y−r,0) and adding the rational vector brings us to (y,z). Use the translation law, then divide by the Gaussian. The exponential factors supply exactly the twist in the analytic translation T.

$$
F_{\rho(0,z)f}=T_{-\gamma}F_f.
$$

The minus sign records the starting point. Moving the finite coordinate forward changes where we start on the complex side. For vectors in the finite part, local constancy and finite approximation also let rational shifts at zero recover the range of finite values.

Still assumed for this translation dictionary is a standard space with all signs positive and point equal to the identity.

## 974 · Which translations really count as periods?

The T operators in chapter 973 can acquire a phase when composed. Let L be the rational vectors whose finite images belong to the standard lattice. On L the extra factor in the product rule is a sign. A correction χ, called a semicharacter, has the matching sign in its own product rule. Multiplying the two signs gives one.

$$
S_x=\chi(x)T_x,\qquad S_{x+y}=S_xS_y\quad(x,y\in L).
$$

For the specified data, the sum k of squared embedding lengths of an integral lattice vector is an integer and χ is (−1)ᵏ. If k is odd, being fixed by S means T sends F to −F. Demanding ordinary periodicity would discard that function.

Lean packages two conditions into IsThetaFunction. F is complex differentiable everywhere, and every signed shift in the specified subgroup fixes F. The definition asks for both properties.

Still assumed is lattice membership for the signed composition rule. Arbitrary rational translations retain a commutator phase.

## 975 · Why is there only one basic theta function?

We have a candidate from chapter 974, the function Θ of the vacuum. To show it spans all solutions, test which rational x commute with every lattice shift. Write e(x,y) for the commutator phase. Finite self-duality gives the two directions of a useful translation.

$$
x\in L\iff \forall y\in L,\ e(x,y)=1.
$$

The hard direction rules out extra points. The analytic dual lattice initially lives in a real vector space. An imported lattice result puts a nonzero integer multiple of each dual point in the original lattice. Dividing that rational vector by the integer now makes the phase test applicable.

With this equality of lattices and the positive form, the theta dimension theorem gives dimension one. Injectivity from chapter 973 and the nonzero vacuum give a nonzero vector in this line. Thus every solution for L is cΘ, including the zero function when c is zero.

Still assumed are the analytic dimension theorem and the chosen multiplier. Requiring fewer periods can enlarge the solution space.

## 976 · How many shifts appear when we require fewer periods?

Chapter 28 uses many translates of a single vacuum. Here is why. Take an integral δ with δ times its conjugate equal to a positive integer N. Require periods only in H, the conjugate of δ times L. There are now two finite lists to track.

$$
\Gamma=L/H,\quad Y=\delta^{-1}L/L.
$$

Γ lists the missing periods. Y lists shifts that commute with H, modulo the old lattice. The phase pairing distinguishes the classes on either side. Sum a nontrivial character over a whole list. Translating the list by a class on which the character differs from one leaves the sum unchanged and also multiplies it by that value. So the sum vanishes.

Computing both ways gives equal list sizes. Their product is the index of multiplication by N. With d complex coordinates, there are 2d real lattice directions, giving product N to the power 2d. Each list therefore has N to the power d entries.

Still assumed are the nonzero norm and integrality for these nested lattices. The code uses representative systems, so the actual vectors chosen for each list may vary.

## 977 · How do the two lists reconstruct the function?

For each y in chapter 976, shift F by Tᵧ. Average over missing periods by adding all signed shifts S₋γ without dividing. Translating this sum merely permutes its terms, up to periods already satisfied. It is a full-period function, so chapter 975 writes it as cᵧΘ.

Undo the y shift and sum. To see what survives, commute the outer shift through each signed shift. The resulting factor is e(−γ,y). Summing it over y kills every γ class except the identity.

$$
\sum_{y\in Y} c_yT_{-y}\Theta=|Y|F.
$$

The surviving representative need only belong to H. It could be a nonzero vector. Its signed translation still fixes F. This distinction is precisely what the representative-system proof needs.

Still assumed is that F has the smaller set of periods. To obtain the expansion of F itself one divides by the size of Y.

## 978 · Which part of the expansion preserves integrality?

Go back through chapter 973. The expansion of functions becomes an equality of test vectors because that map is injective. The minus sign reverses again, so a negative analytic shift becomes a positive finite translate. Each cᵧ times the vacuum is itself a finite sum of translated tests.

Evaluate that sum at a finite point x. Its terms are phase factors times values of the original test at possibly different points. In the p-adic absolute value the phases have size one because they are roots of unity and a sum is bounded by its largest term.

$$
|c_y v(x)|_p\le\max_j |f(z_j)|_p\le1.
$$

This is the estimate used in the integral vacuum argument behind chapter 28. It controls a product. To bound cᵧ alone this way, a vacuum value of size one would suffice. Also, dividing the reconstruction by the list size can cost powers of p. For example, dividing by five increases the 5-adic size of one to five.

Still assumed is an integral bound at every finite input and the chosen p-adic embedding. The two operations of forming coefficients and normalizing the expansion have different costs.

## 979 · How can rational inputs be dense and discrete?

Chapter 973 used rational shifts to sample finite inputs. Chapter 978 needs whole families of values, so it matters which approximation is allowed. An adele records a value at every place, with integral values at almost all finite places. Think of the finite coordinates as simultaneous congruence tests with varying precision.

For integral targets the Chinese remainder argument solves any finite collection of such tests. Clear denominators to handle arbitrary finite targets. Even a compact family can be pushed into a prescribed neighborhood of zero by one nonzero integer.

$$
\overline{E}^{\,\mathbb A_f}= \mathbb A_f,\qquad E\subset\mathbb A\text{ is discrete}.
$$

On the left the infinite coordinates are ignored. On the right they are recorded too. Over the rationals, an element integral at every prime is an integer. If its usual absolute value is also less than one it must be zero. This illustrates the difference. For a locally constant finite test, landing inside a sufficiently small neighborhood gives exact equality of values.

Still assumed on the full side is the appropriate infinite embedding. The next step gives the fundamental domain and its size.

## 980 · Why does a whole cell have volume one?

Subtract a rational element to make the finite part integral. Chapter 979 guarantees one exists. Any two choices differ by an algebraic integer. Its trace is integral, so both choices give the same phase exp(2πi Tr a). This defines the finite character. At infinity the sign is reversed. On a diagonal point in the totally complex field the paired embeddings give the same trace, so the phases cancel.

There is still freedom to subtract an algebraic integer. Choose it by putting the infinite part into a fundamental cell for the integers. Write f for the number of complex places and D for the absolute discriminant, the size of the trace determinant.

$$
\frac{\sqrt D}{2^f}\cdot\frac{2^f}{\sqrt D}=1.
$$

These are the infinite cell volume and the prescribed volume of the integral finite adeles. Unique representatives in a measurable domain inside a compact set give discreteness, compact quotient and probability measure. Taking products supplies the vector and matrix versions.

Still assumed are these measure conventions. Changing just one factor would change the constants in later integrals.

## 981 · What happens if only imaginary directions remain?

Chapter 980 paired two real directions at each complex place. In a skew coordinate, conjugation negates the entry. Multiplication by the imaginary unit changes such a coordinate into a real one. To compute its cell volume the proof therefore needs the discriminant of the maximal real subfield.

The arithmetic input is restrictive. An integral imaginary unit and an integral element whose sum with its conjugate is one force the relative different to be the unit ideal. The different measures the defect of integrality in trace duality. Here the 5040th root hypothesis supplies the needed elements. The discriminant formula gives D equal to the square of the real subfield discriminant.

$$
\operatorname{vol}(F_t)=D^{1/4}\prod_w |t_w|.
$$

Take a square root for the real lattice volume after taking a square root to pass to the real discriminant. Each nonzero scale t now acts on one real direction. A complex coordinate instead contributes the squared absolute value.

Still assumed are the special field and nonzero scales. The next calculation keeps track of a finite index as well as real scaling.

## 982 · Why does a missing lattice index appear twice?

Recall the complement calculation of chapter 856. Two frames can span the same space and generate different lattices. The vector (2,0) spans the first axis, yet its integer multiples miss every odd position. Its squared length is four, whereas the primitive perpendicular vector (0,1) has squared length one.

Let I measure the extra allowed coefficients that still give integral vectors under the frame F. In the example, half-integers work, giving I equal to two. In the unperturbed case of the source identity, J is unimodular, B is a primitive complementary frame and g denotes the generalized index.

$$
g(\det(B^*JB))\,I^2=g(\det(F^*JF)).
$$

The two copies come from the frame and its conjugate transpose. The full identity also allows added columns p and a scalar block c. On the complement this replaces J by J plus the correction Jpp*J divided by c, with a separate index factor for c.

Still assumed are integrality, orthogonality and complementary ranks. The code accepts either a left inverse for F or a nonzero augmented determinant index from which it derives one.

## 983 · What if the two frames are only being compared?

Chapter 982 gave an exact index formula under strong lattice hypotheses. For size estimates we also need a bound between frames V and W without a complementary lattice. Form the matrix of all pairings between their columns, using a positive semidefinite Hermitian form G.

$$
|\det(V^*GW)|^2\le \det(V^*GV)\det(W^*GW).
$$

In one column this is Cauchy–Schwarz. With more columns the Gram determinants measure squared volumes. Tilting one frame away from the other can only shrink the measured overlap. The source takes norms of both determinants on the right. Positivity makes their values real and nonnegative.

If every squared length is at most exp(h), the determinant for n columns is at most exp(nh). Dependent columns or directions of zero length can give zero, which is why the inequality should be kept before any division.

Still assumed is positivity for this estimate. The split forms used in the group calculation have isotropic directions and require a different argument.

## 984 · What can move while a frame stays fixed?

To understand the split case, put each vector e beside a partner e* with pairing one. Both have self-pairing zero. The remaining middle block carries its own form. In the Bessel construction the marked frame consists of the first vectors of these pairs together with a distinguished middle vector z.

Order the blocks by level. The subgroup U allows changes strictly above the diagonal blocks, subject also to preserving the form. Its diagonal blocks are identities, so its determinant is one. Now impose another restriction.

$$
U_0=U\cap\{g:ge_i=e_i,\ gz=z\}.
$$

Fixing a span allows basis changes within it. Fixing a frame requires each marked column to equal its original value. Even a triangular transformation can add an earlier column to a later one. The definition asks separately for both conditions.

Still assumed is the chosen shape and form. To compare integral frames one must also specify which basis changes preserve the lattice.

## 985 · Which changes of basis are free?

Chapter 984 fixed certain columns. For a lattice problem the permitted operations instead include changing the integral basis on either side. Write K for invertible matrices whose entries and inverse entries are integral. Multiplying a matrix on either side by K leaves its double coset unchanged.

$$
A=k_1\operatorname{diag}(d_i)k_2,\qquad k_1,k_2\in K.
$$

A pivot must divide the entries it clears. The valuation-pair condition lets an idempotent e select between a and b by forming (1−e)a+eb. At different components it can choose different winners. Repeated selection finds a usable pivot. Clearing its row and column leaves a smaller matrix.

In the local Hecke calculation this diagonal description supplies a bijection q ↦ xb(qᵀ)⁻¹ on cosets, with b in K chosen for x, that reverses the two convolution sums. The operators commute on level-fixed vectors even though the underlying matrices can fail to commute.

Still assumed are the valuation condition for diagonalization and the local Hecke hypotheses for commutation. A determinant character can record basis changes that a double coset ignores.

## 986 · Why does a singular matrix disappear from a Fourier sum?

Chapter 966 used the scalar case. Now sum S(d) against the additive phase of the trace of zd over matrices over a finite commutative ring. If S(gd) equals χ(det g) times S(d) for invertible g, changing the summation variable gives

$$
\chi(\det g)\widehat S(zg)=\widehat S(z).
$$

For noninvertible z, finiteness supplies a nonzero column v killed by z. Choose a nonzero entry vᵢ. The rank-one update g of the identity by c times v in column i fixes z on the right. Its determinant is 1+cvᵢ. Multiplicative primitivity gives a choice with character value neither zero nor one. The first exclusion ensures g is invertible. The second forces the Fourier value to vanish.

At invertible arguments the same relation gives the inverse determinant character. With a primitive additive character too, the transform has a common scalar of squared magnitude equal to the number of square matrices, multiplying the character and S(1).

Still assumed is this strong multiplicative primitivity. Merely being a nonconstant function of the determinant does not justify that stabilizer argument.

## 987 · How do we put a moving frame back into position?

The stabilizer trick needed control over the motion of columns. Return to the split geometry of chapter 984. Given an independent isotropic frame, a splitting completes it by dual partners and a middle space. One version accepts an already chosen isometric middle embedding when it and the frame span the perpendicular space.

For an arbitrary adelic motion g, choose a compact correction κ on the right so that gκ preserves the frame span and acts on it by a block triangular matrix b with prescribed block ordering. Then the stabilizer calculation gives

$$
g\kappa=n(c,z)\,m(b,u).
$$

The first factor is a shear, also called an element of the unipotent radical. The second is a Levi element, acting on the frame by b and on the middle by u, with the dual action forced on the partners. This is the Iwasawa decomposition used here. A related version ends with a factor adapted to the chosen splitting.

Still assumed is a splitting. The compact correction need not fix the original frame point by point.

## 988 · When can invariance force a function to be constant?

Chapter 987 separates the motions. In the exchange argument an automorphic function D already ignores rational moves and right changes supported on a nonempty set of finite places S together with its conjugates. It also ignores integral right changes trivial on S. Approximate the shear parameters by rational ones plus changes on the allowed places and their conjugates. Continuity turns the approximations into exact invariance.

The code asks for a further implication. Once D is invariant under shears, its values on the Levi must be independent of the one-dimensional torus coordinate t.

$$
D(m(t,u))=F(u)\quad\Longrightarrow\quad D(g)=D(1)
$$

This displayed conclusion uses the other hypotheses too. The proof removes the middle motion using rational unitary moves built with quasi-reflections, cuts to finitely many places and uses the integral level elsewhere. LargeTriple supplies the torus step at its own call site.

Still assumed are the supported and off-set level conditions and the stated implication about the torus. General automorphic functions need not be constant. The integral comparison ahead requires an estimate instead.

## 989 · Why must the target be bigger?

We want the integral of theta, eventually to measure the length of a lift as in chapter 57. The Siegel–Weil formula replaces that integral by a sum over Lagrangians, maximal subspaces on which the form vanishes. Each contributes a linear reading called a zero term. First check whether all these readings can be added.

For a split source of dimension 2p and target dimension m, reduction theory sorts the subspaces by a tuple of nonnegative integers. Write r for their sum and f for the number of infinite places. For each tuple, suppress fixed constants and multiply the count bound by the size bound.

$$
2^{2fpr}\cdot 2^{-fmr}=2^{-f(m-2p)r}.
$$

If m exceeds 2p, summing over tuples factors into convergent geometric sums. The bound works uniformly after the normalized diagonal motions used next. At equality the estimate loses its decay. That is a limitation of this argument, not a divergence proof.

Still assumed are a complete splitting, the specified Weil data and reduction results. Absolute convergence allows comparison with the integral but cannot prove equality alone.

## 990 · What survives when one direction stretches?

Subtract the theta integral from the quotient volume times the zero-term sum of chapter 989. Call the resulting functional ℓ. Stretch one isotropic direction by larger and larger powers of two, including the normalization in the source. This is the approach to a cusp, where a frame escapes every fixed compact region.

On the sum side, a subspace that misses the chosen column contributes a term tending to zero. Chapter 989 supplies a summable bound, so all the missing subspaces disappear together. Those containing the column correspond to Lagrangians in a smaller space.

$$
2p\ \longrightarrow\ 2p-2,\qquad \ell(A_x f)\longrightarrow0.
$$

One removes the chosen line and its dual partner. On the integral side a separate estimate gives the smaller theta integral with the zero-term test. Induction identifies the two smaller answers. In dimension zero there is only one Lagrangian. The limit is uniform for the original tests in a compact family as the chosen coordinate grows.

Still assumed are the smaller formula and the integral comparison in this induction step. A function can tend to zero at infinity while staying large near the origin.

## 991 · How does decay become an exact identity?

The warning in chapter 990 matters. The proof writes a general point as a rational motion, a diagonal stretch and an element of a fixed compact set. Rational invariance removes the first factor. Normalize the compact family by a strictly positive vacuum reading. Outside a finite box of stretch parameters chapter 990 controls ℓ, and inside the box compactness supplies a bound.

The resulting statement is quite specific. Subtract the sum of absolute vacuum zero terms from the absolute value of the transported discrepancy. The difference is bounded above. This is the input required by the earlier maximum principle, together with target invariance, summability and the rank inequality.

$$
\int\theta_f(h)\,dh=\operatorname{vol}(T)\sum_L Z_L(f).
$$

Here the volume is that of the target quotient. The cited maximum principle, using a Hecke operator, forces ℓ to vanish. This is the extra argument beyond a limit at infinity. Chapter 143 distinguished that principle from a particular zero slice. Here we can see precisely where it enters.

Still assumed are the hypotheses of chapter 989. To measure a lift we need a product of theta values on the left.

## 992 · Why does doubling leave only graphs?

Use a space S and its negative as in chapter 970. The product rule of chapter 972, with a correcting factor for the negative copy, turns the conjugate of one theta value times another into a single theta value on the double. Chapter 991 now gives a sum, apparently over far too many subspaces.

Write a frame for one contributing Lagrangian in two blocks K and K′. The clean test condition and a nonzero contribution give the first implication below. Together with independence of the whole frame this gives the second.

$$
K'v=0\ \Rightarrow\ (Kv,K'v)=0\ \Rightarrow\ v=0.
$$

Thus the second projection is invertible by dimension. The first coordinate is determined by the second, exactly the graph condition. Isotropy makes the relation an isometry, with the sign fixed by the source convention. Distinct isometries have distinct graphs.

Still assumed is cleanliness of the specified test. It can follow from all source signs being equal or from the specified Schrödinger test with support on matrices admitting a left inverse at one place. The argument only classifies terms that survive.

## 993 · How does a graph sum give an inner product?

For each graph in chapter 992 the zero term becomes a matrix coefficient B, the inner product of one test with a moved test. The sum now runs over rational group elements. Integrate against two rapidly decreasing inputs y′ and y. Translating a fundamental domain by the rational elements covers the group, so the sum and one quotient integral unfold into a group integral.

$$
\langle L'y',Ly\rangle_T=V_T\int B(g)\langle y',R_g y\rangle_S\,dg.
$$

R translates on the right and V is the target quotient volume. This is useful because one can arrange that B is supported on very few motions at chosen places. The source first obtains bounds in terms of height and uses rapid decay to justify rearranging the integrals. It also proves integrability of the displayed integrand.

Still assumed are the rank inequality, a clean test on the required side and rapid decrease of both inputs. We must count the remaining finite motions with the correct weights.

## 994 · Why should a lattice with many symmetries count less?

A single orbit can have many descriptions. A point with a larger stabilizer has fewer distinct images for the same number of group elements. The mass calculation weights lattice classes by reciprocal stabilizer sizes. Mark a unit vector in rank j+1. Its stabilizer acts on the orthogonal complement of rank j. Counting the marked objects gives

$$
\sum_{[L]}\frac{\#\{v\in L:\|v\|^2=1\}}{|\operatorname{Aut} L|}=\operatorname{mass}_j.
$$

This is a companion calculation to the coset count in chapter 993. For an analytic bound the file also sorts characters of the finite adeles with a self-adjoint parameter by their conductor ideal, the largest integral ideal on which the character is trivial. If that ideal has index q, the squared magnitude of the normalized quadratic average in n coordinates is at most q to the power −n. The integrated estimate groups these indices using an ideal zeta sum at μ bounded by two and requires n at least 2(μ+1).

Still assumed are the standard definite lattice data and the root hypothesis for the marked count. The unramified series uses a separate descent, without inserting this mass as its coefficient.

## 995 · How do we get one step closer to the standard lattice?

Let L be the standard finite lattice. For a motion g, count the cosets lost when requiring both z and gz to be integral. Call that positive index H(g). The squared absolute value of the finite multiplier equals H(g).

If g is nonintegral, the proof finds x=gz supported at a place w, with a pole of order one in some coordinate, no worse poles, and integral norm. A neighbor move ρ sends x and the integral vectors pairing integrally with it back into L. Previously admissible vectors still work. Multiples of z now supply at least q distinct quotient classes including zero, where q is the residue field size.

$$
q\,H(\rho g)\le H(g).
$$

To count the available moves, reduce after multiplying by a uniformizer, a generator of the local maximal ideal with multiplicative valuation exp(−1). A projective line records the direction. A further residue distinguishes neighbors with that same line. The number of possible extra residues has square at most q.

Still assumed are the pole and integral norm conditions. We have an available move for each nontrivial coset, with no requirement of a unique path.

## 996 · How can a choice of paths bound an infinite sum?

Each finite coset contributes a coefficient containing the inverse Mth power of the multiplier, times a unit phase. Thus its size is H to the power −M/2. Chapter 995 says the starting weight is at most q to the power −M/2 times the weight after the move.

Group starting points by a move that works. For each fixed move, left multiplication is injective, so its images do not repeat. Different moves can have overlapping images. Charging each move separately gives an upper bound. Write W for the sum of the move costs with their multiplicities.

$$
1+WB\le B\qquad(W\le1/3,\ B=3/2).
$$

One is the identity contribution. First prove the bound for points below an integer height by induction. Then let the height grow. Subtracting W times a potentially infinite total at the outset would be invalid.

Still assumed is the small weight bound on the chosen places and their conjugates. This gives a tail of at most one half after removing the identity.

## 997 · Can all the other terms cancel the identity?

Let R be the Rallis series operator, the weighted sum of right translates indexed by the finite cosets. Suppose Ry is zero everywhere for a bounded input of the correct level. Unramifiedness of the character and level invariance make the identity coset contribution exactly y(g), even if its chosen representative is not the identity.

Move every other term to the opposite side. Write C for the supremum of the absolute values of y. Every translated value is at most C. Chapter 996 bounds the sum of absolute coefficients away from the identity.

$$
|y(g)|\le C/2\quad\text{for all }g,\qquad C\le C/2.
$$

Taking the supremum proves C is zero. No point needs to attain the supremum. This proves injectivity on the specified inputs. It gives no formula here for solving Ry equal to an arbitrary function.

Still assumed is the small weight bound. For a larger set, the next step applies the argument more than once.

## 998 · What if all the places together cost too much?

With M greater than twice the source dimension, the move weights are summable. Remove finitely many places and the remaining tail costs at most one third. Reinsert one conjugacy orbit at a time. Each such orbit has its own small bound from the local count.

Why orbits? Conjugation couples a split place w and its partner. When B misses A and its conjugates, products of representatives index the union cosets and the vacuum coefficients multiply. Absolute convergence then gives

$$
R_{A\cup B}y=R_A(R_B y).
$$

If the left side vanishes, apply chapter 997 or the induction hypothesis to the outer operator. The inner output is still bounded and retains the required level at the disjoint places. Apply injectivity again to recover y. This works even when a single global tail estimate would be too weak.

Still assumed are the strict rank gap, the specified level, boundedness and unramified character on the relevant set. The exceptional places need their own test.

## 999 · How can a test single out one level?

Chapter 998 handles the ordinary places. At the exceptional ones choose a finite test F whose matrix coefficient, for motions integral away from them, is a scaled indicator. With standard compact group K and desired level J, sharpness requires

$$
B_F(g)=\langle F,F\rangle\,\mathbf1_{J\cap K}(g).
$$

A concrete way to force this is to support the residue function Ψ on matrices X with AX equal to the identity for one fixed A. Such X have a left inverse. Two support points related by an integral right motion then force that motion to reduce to the identity. A separate argument excludes nonintegral overlap. The general condition allows AX to be the reduction of a J element.

The constant c divides the nonzero self-pairing by the index of J intersected with K in K. Sharpness also requires vacuum behavior away from the exceptional places and cleanliness after inserting every real test.

Still assumed for the principal-level construction are nonzero norm, the character conditions and either equal signs or a nonempty modulus support. An arbitrary indicator need not be sharp.

## 1000 · If the lift vanishes, what must vanish downstairs?

Combine chapter 993 with the sharp test of chapter 999. The ordinary finite places contribute R, while the infinite places average y against a real matrix coefficient κ. Call the real average Cy. The two operations commute. After cancelling nonzero volume and mass factors, a vanishing lift gives

$$
\langle y',R(Cy)\rangle=0
$$

for every rapidly decreasing test y′. A tempting move is to put y′ equal to R(Cy). The proof has only established boundedness and automorphy of that output at this point. Instead, test against translates of y, which are rapid. Average the resulting zeros, then sum them with the series coefficients. This gives zero self-pairing of R(Cy).

Continuity and the quotient measure now give pointwise zero. Chapter 998 removes R, leaving Cy equal to zero. The conclusion concerns a convolution. Another argument would be needed to conclude y itself vanishes.

Still assumed are the rank and level hypotheses, sharpness, rapid decrease and integrability of the real coefficient. The next two applications use this calculation in different ways.

## 1001 · When is the lift itself injective?

For the forms in chapter 167, an edge includes a nonvanishing real integral Z and a rule for how translation pairs with the specified type. In this case the real integration in chapter 1000 contributes one scalar. For the lift L the result is

$$
\langle Ly',Ly\rangle_T=Cc\,\langle y',Ry\rangle_S.
$$

Here C is the target quotient volume times Z. It is chosen before the finite sharp data. The factor c from chapter 999 depends on those data. If Ly vanishes, test against all y′, including the form Ry, to get Ry equal to zero. Chapter 998 then forces y to vanish.

Expanding R gives the coset-by-coset inner product formula used in the triangle comparison of chapter 68. The level restriction in the theorem is on y. The other input y′ varies through the source form space.

Still assumed is the edge, in particular the nonzero Z. For numerical length comparisons we also need to know what the finite operator does to a constant.

## 1002 · Where does the L-value enter the length calculation?

A constant input is unchanged by every right translation. The Rallis series then multiplies it by the sum of the vacuum coefficients. Chapter 998 suggests evaluating this scalar one conjugacy orbit at a time. In source rank one and target rank 2k the local sums can be evaluated explicitly.

For a split pair put x equal to the inverse kth power of the residue field size. The definition uses a chosen ordering to assign opposite signs to the two places. Switching their names changes neither the product nor the answer.

$$
(1-x)(1+x)=1-x^2.
$$

The character factors in the local denominators give the L-value of the inverse character with the indicated exclusions. The sign factors give a dividing Euler product away from the excluded places and their conjugates. The source proves the global product by passing from finite unions to the limit. This is the vacuum sum substituted in the norm calculation of chapter 57.

Still assumed are k greater than one, the specified weight, tame triviality off the excluded set and the prescribed twist of the character. General inputs from chapter 1000 need a different way to use the real average.

## 1003 · Which real average do the theta tests detect?

Return to chapter 1000 with a specific goal. In chapter 130 we needed access to a weighted average at a point x using theta kernels. The desired weight H is a product of powers of principal minors, called holMinorsPi in the code. We must realize H by the matrix coefficient κ that the lift detects.

Choose a nonzero polynomial Q₀ of the prescribed holomorphic type and let v be its Gaussian test. For this type the translation calculation gives

$$
\kappa(h)=H(h)\langle v,v\rangle.
$$

On the finite side take the indicator of an inclusion matrix modulo the chosen ideal. Its transpose is a left inverse, the special case from chapter 999. Now a zero lift gives zero convolution with κ. Since Q₀ is nonzero, its self-pairing is nonzero, so convolution with H also vanishes.

Still assumed are the dominant weight and ordering, integrable H, strict rank inequality, nonempty principal modulus support, character conditions and rapid inputs of the specified level. We still need to recognize a zero lift from finitely many readings.

## 1004 · Why test just one point in each class?

The lift in chapter 1003 is a whole function. A finite table of its values would usually miss most of it. The definite target allows reduction of the finite component to a class representative p, using rational and level symmetries. The real component still varies.

Move that remaining real motion h from the evaluation point onto the test vector. For each class require a list of polynomials whose vectors cover every such translate by linear combinations.

$$
\omega(1,h)v_0\in\operatorname{span}\{v_{p,i}:i\in I\}.
$$

This is where the span hypothesis earns its place. The coefficients can depend on p and h. If all readings for that list at its class representative vanish, linearity kills the translated test too. The file also shows how substitution in determinant polynomials produces such spans in a concrete case.

Still assumed is coverage of every real translate for every class. Testing the unshifted vector alone generally would not establish this.

## 1005 · How does a vanishing test become a reconstruction formula?

Fix an evaluation point x in the source group. Let Lᵢ read the theta kernel pairings from chapter 1004, combining the class and polynomial into one index. Let ℓ read the real average at x. If every Lᵢ kills an input, chapter 1004 kills its lift and chapter 1003 kills its average. In Lean that implication appears as an inclusion of kernels.

$$
\begin{gathered}\bigcap_i\ker L_i\subseteq\ker\ell\\\Longrightarrow\quad\ell=\sum_i a_i L_i.\end{gathered}
$$

Why does it imply a formula? Two inputs giving the same table differ by something every Lᵢ kills. They therefore have the same average. So the average is a well-defined linear function on the attainable tables. Extend it to the finite coordinate space and read off its coefficients. For example, if the table gives u+v and u−v, the average u is half their sum. A table giving only u+v cannot distinguish (1,0) from (0,1).

The coefficients can depend on x but work simultaneously for every allowed input. This is the reproducing formula used in ProductsSpan. It supplies an exact combination before the approximation argument of chapter 130. The proof neither specifies unique coefficients nor bounds their sizes here.

Still assumed are the hypotheses of chapters 1003 and 1004 and a finite list of tests. This closes the reconstruction argument within the larger proof.
