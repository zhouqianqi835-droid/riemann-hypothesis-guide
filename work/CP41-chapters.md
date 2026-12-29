## 449 · Where did chapter 447 get its representation?

The transfer in chapter 444 gave an eigenform upstairs. Chapter 447 then wrote down a representation R′ of the Galois group to which the induction hypothesis could apply. A form is a function. A representation assigns a matrix to each field symmetry and respects multiplication. What connects the two?

The polynomial system P is indexed by all finite places. The eigenform hypothesis requires the form to be nonzero and to have the prescribed Hecke polynomial at almost all places of prime norm, where the split and spherical conditions also hold. The representation must give compatible characteristic polynomials when we evaluate it at Frobenius elements. At a place w let S mean that the form is spherical, meaning it is unchanged by the full integral subgroup there. The theorem packages two promises.

$$
\begin{gathered}\exists R,\ \mathrm{Attached}(P,R)\\\forall R,\ \mathrm{Attached}(P,R)\land S_w(f)\\\Longrightarrow\mathrm{Compatible}_w(f,R)\end{gathered}
$$

Chapter 447 calls the first promise only. The second supplies good local behaviour and the jumps of the weight. At a split place it also gives a polynomial killing geometric Frobenius. A form carrying a special label may lack full integral symmetry there. This explains the separate argument in chapters 435–448.

We will build the representation first for special forms of odd rank, then remove the weight and field restrictions. The last obstacle is even rank. The proof handles it by making two larger forms and comparing what they added.

Still assumed are the standard definite unitary space, positive rank, an embedded CM field with Weil data, and the chosen ℓ-adic comparison.

## 450 · How closely must Frobenius match the polynomial?

At a place w write F for a geometric Frobenius element. Its inverse acts on the residue field by raising to the q-th power, where q is the residue field size. After transporting the coefficients by ι, compare the Hecke polynomial with the characteristic polynomial of R(F).

$$
\Delta_w=\det(XI-R(F))-\iota(P_w)
$$

The definition takes each positive tolerance first. For most Frobenius data in the sense below, every coefficient of Δ has ℓ-adic size at most that tolerance. Which data qualify may change with the tolerance. For example, 3ᵐ tends to zero in the 3-adic metric while every term is nonzero.

Here “most” is a condition on open regions of the Galois group. Within each nonempty open region one can pass to a smaller nonempty open region where the test holds outside finitely many exceptional places for the specified degree-one data. This makes comparisons possible near any symmetry g.

Continuity brings the characteristic coefficients near their values at g. The ultrametric inequality bounds the combined error by the larger of the two errors. Two attached representations therefore give the same limits and the same trace at g. For representations on subgroups one also needs the map to the Galois group to be open.

Still assumed in attachment are continuity and a nondegenerate trace pairing on the span of the image. So far we can compare representations if they exist. We still need the first examples.

## 451 · Which special forms give a starting point?

In odd rank the first construction requires a special local symmetry and well separated weights. These constraints let the proof use geometry to obtain matrices and then identify their size. Start with the local one.

At an auxiliary place write π for a uniformiser. On matrices congruent to the identity modulo π, multiplication becomes addition to first order.

$$
(I+\pi A)(I+\pi B)\equiv I+\pi(A+B)\pmod{\pi^2}
$$

Pair the change k−I with a matrix b by taking the trace of b(k−I), then apply an additive character nontrivial at π but trivial on multiples of π². The resulting function θ is a multiplicative character on this subgroup. The source chooses b whose reduction has irreducible characteristic polynomial.

A proper block decomposition gives a family of off-diagonal shears. If the trace test missed every direction in such a family, the corresponding subspace would be invariant under the reduction of b. Irreducibility forbids this. The integral Smith normal form makes the block division explicit and gives a unit entry across the blocks. For each required family the proof chooses a shear that the character detects. The choice may depend on the family. That is the cuspidal type used here.

Still assumed is a form transforming by θ. Constructing θ alone gives no such property for an arbitrary form. Chapter 458 will explain why special forms suffice.

## 452 · What does the geometric construction actually supply?

Fix one complex embedding τ of the field. It determines which list of jumps, the integer weights of a local period decomposition, the construction must see. The geometry gives information for this embedding at a time.

First pass from the form to a function on definite frames with a central character ω. This makes the centre act by scalars. The price is that the Hecke readings acquire a factor and the jumps acquire a shift. The level is chosen to keep the places needed for comparison away from the unwanted ramification.

The source invokes cohomology of a PEL model, a geometric family with a polarisation, endomorphisms and level structure. It obtains a representation and twists it to undo the central change. At a safe place write z for the value of ω on the norm of the uniformiser. The j-th Hecke reading and a shifted jump h are corrected as follows.

$$
\begin{gathered}(t_j z^{-j})z^j=t_j\\(h+\mu)-\mu=h\end{gathered}
$$

For each embedding we now have a representation on which the desired polynomial kills Frobenius at the specified places, and in which the requested jumps for that embedding occur. Occurrence leaves open extra weights and repeated copies. Even the rank still needs proof.

Still assumed are the geometric realisation and the local comparison it provides. The next step has to combine the information from different embeddings without multiplying the rank unnecessarily.

## 453 · How can we keep every jump while discarding copies?

Suppose one embedding produces two copies of a constituent A and another produces A together with B. Taking the direct sum collects all their information, but also repeats A three times. A constituent is a piece with no smaller nonzero invariant subspace.

$$
\begin{gathered}(A\oplus A)\oplus(A\oplus B)\\\longrightarrow A\oplus B\end{gathered}
$$

The source first forms a semisimple representation with the trace of the sum. In its matrix algebra each simple block can be tracked separately. Keep one copy of each distinct block. There are maps into and back from the larger representation whose composite on the smaller one is the identity. A polynomial killing the larger action still kills this smaller action.

Why can no required jump disappear? Maps respecting the action from the smaller representation into the larger one have images spanning the larger space. If a period map of some weight vanished after every such map, it would vanish on a spanning family. So absence of that weight downstairs would imply absence upstairs.

This also supplies a crucial extra fact. In a suitable basis the span of the new image contains every diagonal matrix. We will use the ability to select a single diagonal position in chapter 456.

Still assumed are semisimple trace realisation and passage of the local clauses to the sum. We know which jumps occur, but have yet to count all dimensions.

## 454 · How do the weights reveal hidden dimensions?

Let n be the desired rank. The representation assembled in chapter 453 has some unknown rank b. At a carefully chosen embedding its list of b weights κ already contains the n requested jumps e. The problem is that any of them could occur more than once.

A period basis converts these weights into a formal diagonal matrix D. Its entries are powers of a variable T, with negative exponents allowed.

$$
D(T)=\operatorname{diag}(T^{\kappa_1},\ldots,T^{\kappa_b})
$$

The key permission is precise. A polynomial equation on the matrices of the representation that holds near the identity still holds on this diagonal family after the prescribed change of basis. This is what the source needs from Zariski closure. It does not require D(T) itself to be an actual field symmetry.

To see the mechanism, write the polynomial using a finite list of monomials. The coefficient vectors giving zero on the twisted translates form a stable space. The period argument separates this space by weight. For a single weight all terms pick up the same power of T, so a zero sum stays zero. Adding the weight pieces proves the permission.

Still assumed is the period theorem separating the stable space by weight. We need polynomial equations that can actually detect the unknown b.

## 455 · What equation detects an extra weight?

Flatten each matrix into a column by listing all its entries. Line up the columns for I, M, …, Mⁿ. A monic polynomial of degree n killing M expresses the last column as a combination of the others. Every square determinant of size n+1 chosen from these columns vanishes. The source calls each such determinant a power minor.

For most Frobenius matrices we have exactly that polynomial relation. The condition that all these minors vanish is closed, so density gives it everywhere on the group. Chapter 454 passes it to D(T).

For n=2 try three different diagonal entries u, v, w. The determinant on their three diagonal positions is

$$
\begin{vmatrix}1&u&u^2\\1&v&v^2\\1&w&w^2\end{vmatrix}=(v-u)(w-u)(w-v)
$$

Three distinct powers of the formal variable make this nonzero. In general an extra weight distinct from all n known weights would contradict the same Vandermonde determinant test. Every position must therefore carry one of the n weights.

Still assumed is that the n requested weights are distinct. This argument cannot distinguish a second copy of the same weight. The next calculation has to detect duplicates.

## 456 · Why can no weight occur twice?

Suppose two positions a and b carry the same weight. Chapter 455 tested D(T) alone. The proof can also test D(T)x for each transformed group matrix x by translating the identity near x. This lets the off-diagonal entries participate.

First replace each distinct power by its own variable Xᵢ, using the same variable on repeated positions. This step could fail. With weights 0, 1, 2 the different terms X₁X₃ and X₂² both become T². The source requires different exponent lists of the same total degree up to (n+1)² to have different weighted sums. Every term of a size m minor has degree 0+⋯+(m−1), within this bound for m ≤ n+1.

For the new matrix Y, the vanishing minors give a monic factor p of its characteristic polynomial killing Y, of degree below m. Its constant term is nonzero. Row i of Y carries the variable of its weight, so p(Y)=0 forces every distinct variable to divide that constant term. A total-degree bound from the characteristic polynomial gives

$$
n\leq\deg p<m\leq n+1
$$

Thus the constant term has a nonzero coefficient at the product of all n variables, each used once. Read that coefficient in p(Y)x⁻¹. Terms with two outside copies of Y would need the repeated variable twice in the same block. The linear term contributes a scalar on that block. The remaining term forces the same property on x⁻¹.

Since inverses run through the group too, the entire transformed span would satisfy Mₐᵦ=0 and Mₐₐ=Mᵦᵦ. But it contains every transformed diagonal unit Q Eₜₜ Q⁻¹ from chapter 453. For each t the two equations force Qₐₜ(Q⁻¹)ₜₐ=0. Summing gives 0=1 from QQ⁻¹. No two positions share a weight. The rank is n.

Still assumed are the stated bound on relations and the factor theorem over the polynomial ring. The diagonal units are essential to this last contradiction.

## 457 · When does annihilation become equality?

Now the characteristic polynomial and the given annihilator P are both monic of degree n. That still leaves the example from chapter 435. On the two-dimensional identity both X²−1 and (X−1)² vanish.

Return to the inequality n ≤ deg p < m in chapter 456. If every minor of size n vanished on a nonempty open region, we could translate at a point of that region and repeat the argument with m=n. That would require n<n. Hence every such region contains a smaller open region where some size n minor survives.

At the resulting Frobenius data, the first n powers are independent. Cayley–Hamilton says the characteristic polynomial kills M, so the difference satisfies

$$
\begin{gathered}(\chi_M-P)(M)=0\\\chi_M\ne P\ \Longrightarrow\ \deg(\chi_M-P)<n\end{gathered}
$$

A nonzero difference would contradict independence. Thus the two polynomials agree for most Frobenius data. Knowing the rank also upgrades the jump list. Its n distinct required entries fill all n available positions.

Still assumed are the special type, the free jumps and the splitting conditions of the starting construction. We can now tackle an ordinary eigenform that lacks those advantages.

## 458 · How can special weights approximate an ordinary form?

The form we started with need not have the character of chapter 451 or jumps that separate monomials. The split case chooses auxiliary places above ℓ away from the place u being tested and its conjugate. It keeps the weight at embeddings inducing that pair. Elsewhere the proof can use widely separated weights.

Why do large gaps help? For weights of one sign and a fixed number of terms bounded by B, if one weight exceeds B times every smaller weight in absolute value, changing its multiplicity cannot be hidden by changes among those smaller terms. Repeat at the first differing position. Here B is the bound in chapter 456.

The approximation concerns functions on a compact group. The ℓ-adic model rewrites the value of a form using the matrix action of its weight. Products of minors give matrix coefficients. Multiplication by first-column entries lets the weight vary within the allowed family. The chosen multipliers separate the relevant matrix inputs.

A non-Archimedean approximation theorem then gives uniform approximation on those inputs. Bounded sums over translates turn the approximants back into models of forms. Decomposing each relevant space into eigenforms supplies special forms fᵢ as in chapter 457. In the common model the conclusion has the shape

$$
\left\|f-\sum_i c_i f_i\right\|_\infty<\varepsilon
$$

Still assumed are the splitting hypotheses at ℓ and u. The approximation is by linear combinations. A sum of eigenforms need not be an eigenform.

## 459 · Why does approximating forms give a representation?

Taking a weighted sum of representation matrices would generally break the group law. Instead the proof keeps the target Hecke reading paired with the entire family of readings on the special forms. Multiplying pairs corresponds to composing tests.

The Hecke operators used here do not enlarge the model error. The source builds a closed set of pairs stable under multiplication, with common approximation coefficients at each precision. A product of readings can therefore be treated as another test. This matters because the average of two squares can differ from the square of their average.

At places away from ℓ the chosen normalisation gives negative polynomial coefficients. The one just below the leading term of the characteristic polynomial gives the trace. The source invokes a trace realisation theorem, using completeness of a finite extension containing the target readings, to obtain a continuous representation R.

$$
\operatorname{tr}(M)=-[X^{n-1}]\chi_M
$$

To recover all coefficients it uses traces of powers and Newton identities. For example in rank two,

$$
2\det M=(\operatorname{tr}M)^2-\operatorname{tr}(M^2)
$$

The identities hold on the approximating representations. Uniform control of products gives the coefficient estimates required in chapter 450. The local trace comparison then passes the spherical conclusions to any attached representation, since their traces agree.

Still assumed are the trace realisation and local limit theorems. We have reached odd rank with a suitable quadratic subfield and splitting at the required places.

## 460 · How can we arrange the missing splitting conditions?

We can enlarge the field as in chapter 446, but the goal is different now. There we wanted a larger residue field. Here we need the places under study to split suitably over an imaginary quadratic subfield, while retaining control of the Galois group downstairs.

Choose a positive integer N containing the primes to protect. The construction arranges for −D to be very close to 1 at places over 2N. A local square test ensures that the corresponding decomposition groups fix a chosen square root. The upper field contains

$$
\mathbb Q(\sqrt{-D}),\qquad D\equiv-1\pmod{4N}
$$

A quadratic character χ and its conjugate measure two possible sign changes. The field of the step is cut out by the symmetrised character. The smaller subgroup used to compare representations also requires χ itself to vanish. These two kernels need not agree.

At a new place away from N, −D is a uniformiser. Some inertia element flips its square root. That element and its conjugate supply the two independent sign corrections. Thus multiplying by suitable inertia elements can move any symmetry into the smaller subgroup.

Still assumed are the construction of D and the local square tests. The sign corrections will be useful only if we can make them invisible to the representation.

## 461 · Why use a whole family of quadratic steps?

A single step yields a representation on an open subgroup N₀. A symmetry g outside N₀ can be corrected by chapter 460. But two possible corrections must give the same answer. Knowing only the action on N₀ does not ensure that.

Enlarge the protected list in successive steps to include every place of norm at most T. After a finite threshold, every place needed for the first step’s corrections is protected in all later steps. There the original form is spherical and the place is away from ℓ. The later representations kill the required inertia elements and their conjugates.

Let K be the largest normal subgroup inside all these later kernels. On overlaps, chapter 450 gives equal traces. Nondegeneracy on the normal restrictions lets the source conjugate the representations there. Consequently the initial representation kills K ∩ N₀. Choose any correction k in K with gk in N₀ and put

$$
R(g)=\rho_0(gk)
$$

If gk and gk′ both work their quotient lies in K ∩ N₀. Normality makes multiplication consistent. The resulting map is continuous because it agrees with the initial one on an open subgroup.

Finally every prime-norm Frobenius lies in a suitable later subgroup. On an open piece there the approximations carry over by conjugacy. The local assertion at the original place descends separately from the first step.

Still assumed are weak base change and the comparison on the step kernel. This gives the odd-rank theorem over the original field. We need a way to use it when the desired rank is even.

## 462 · How can odd rank help with even rank?

Suppose n=2. A theta lift takes the form to a larger unitary group. Adding just one dimension would make the rank odd, but the nonvanishing theorem used here requires the new rank to exceed twice the old one. Rank five meets both demands.

$$
t=n+1,\qquad n+t=2n+1>2n
$$

At infinity the weights must correspond. At finite places the proof constructs a test vector. On elements integral away from the chosen exceptional set, its matrix coefficient is constant on the intersection of the chosen level with the standard integral group and zero elsewhere. Where the form is spherical the vector is the standard vacuum. These choices allow an imported inner product formula to prove the lifted form is nonzero.

At a split spherical place where the original form has Hecke polynomial P, the proof computes its Hecke polynomial Q by comparing two expressions for an eigenvalue. A twist rescales all roots by z. After that change the polynomial factors into the old polynomial P and t known linear factors.

$$
\mathrm{scaleRoots}(Q,z)=P\prod_{j=1}^{t}(X-c_j)
$$

The odd-rank theorem now supplies a representation for Q. Twisting by the Galois character corresponding to z gives one for the product. We have gained the right polynomial together with extra factors.

Still assumed are the theta correspondence, the inner product formula and the character comparisons. To recover rank n we must remove every extra contribution.

## 463 · Why make two different lifts of the same form?

A factor X−c in a characteristic polynomial at one element does not exhibit a common one-dimensional invariant space for the whole group. Simply crossing out a factor at each place would leave the existence of a smaller representation unexplained.

The source varies an auxiliary character in the theta construction. It chooses two weights bounded by the original weight, differing at one infinite place by the number of roots of unity in the field. Multiples of this number make the prescribed characters compatible with the relevant units.

Why can their additional readings never coincide across the two lists at a split place? An equality would force the quotient character to be trivial on the ratio of a uniformiser to its conjugate. After taking a power and multiplying by a global element γ to make a finite unit, the weight difference would force one embedding of γ to be a root of unity. Then γ would have zero valuation everywhere. It could not have cancelled the uniformiser at that split place.

$$
\begin{gathered}R_i(X)=\prod_j(X-c_{ij})\\c_{0j}\ne c_{1k}\quad\text{for every }j,k\end{gathered}
$$

This does two jobs. At a given split place the two extra polynomials are coprime. Across Frobenius data the associated Galois characters from different lists are distinct as functions. We use the global distinction first.

Still assumed are the auxiliary character existence results. Within either list repetitions would be harmless for this separation argument.

## 464 · When does subtracting traces give a representation?

For either lifted representation ρᵢ subtract the sum of its added one-dimensional characters ψᵢⱼ from its trace. The next coefficient of a monic product is the sum of the next coefficients. As Frobenius tends to g in the sense of chapter 450, the negative of the coefficient just below the leading term of P approaches both differences.

$$
h_i(g)=\operatorname{tr}\rho_i(g)-\sum_j\psi_{ij}(g)
$$

Thus h₀=h₁. Why should this difference be an actual trace? Think in terms of irreducible multiplicities. If subtracting the first list left a negative count for a character A, the first list must contain A. The second list cannot contain A. Its subtraction would leave the original nonnegative count there, contradicting equality.

For a failure example, remove A+B from 3B and A+C from 2B+C. Both differences are 2B−A. Even though the two lists differ, their shared A leaves a negative count. This is why chapter 463 rules out any overlap.

The source invokes a character cancellation theorem with nondegenerate trace pairings. It supplies a rank n representation with the common trace. The argument still needs continuity and attachment. Continuity comes from the trace under the nondegeneracy hypothesis. Comparing traces at all powers factors the characteristic polynomial of the lift.

Finally cancel the monic extra factor in the coefficient estimate. The Gauss norm, the largest absolute value of a coefficient, is multiplicative here. A monic factor has norm at least one, so a bound on the product also bounds the remaining difference.

Still assumed is the representation-theoretic cancellation theorem. Existence is now accounted for. The local polynomial condition of chapter 449 has its own cancellation problem.

## 465 · How do two longer equations give the short one?

Assume the original form is spherical at w. The lifts preserve this property. The local trace theorem transfers good behaviour and the jumps by taking the trace of each lift with coefficient +1 and its additional characters with coefficient −1. The extra weights are matched in reverse order on the conjugate side when required.

For a split place the transfer also yields two annihilating polynomials. Each has an unwanted factor. The product also kills each added character in that lift because its own linear factor divides Rᵢ. Writing M for the local action, the information has the form

$$
(P R_0)(M)=0,\qquad(P R_1)(M)=0
$$

Dividing by R₀(M) would require it to be invertible. Instead chapter 463 gives polynomials U and V with a Bézout identity. Multiply the identity by P.

$$
\begin{gathered}U R_0+V R_1=1\\P=U(P R_0)+V(P R_1)\end{gathered}
$$

Both terms on the right kill the action. The source uses closure of the local killing condition under sums and polynomial multiples. That also works on periods at ℓ. We have obtained the second promise of chapter 449 for every attached representation under its stated hypotheses.

Still assumed are the local trace comparison and compatibility of the one-dimensional characters. The proof has not divided by an operator that might vanish.

## 466 · When can later chapters use the chosen representation?

Return first to chapter 447. At the new place the eigenform supplies an attached representation by the existence half of chapter 449. Descent uses the comparison on the step kernel from chapter 461. The inertia equation itself came from the label argument. These calls have different hypotheses.

There is another use in the arithmetic comparison. The source groups forms that are spherical with the prescribed readings at all but finitely many split places into an isotypic space x. An operator from the local group algebra commutes with readings away from its place and its conjugate. Changing a vector by such an operator can therefore keep it in x.

Lean defines x.galRep by classical choice before proving that any representation is attached. This is legal even for a zero space. The expression has a value either way. The guarantee requires a witness.

$$
0\ne f\in x\quad\Longrightarrow\quad\mathrm{Attached}(P_x,R_x)
$$

A nonzero form in x supplies the eigenform. The all-ranks theorem then supplies existence. Only now does the choice rule certify the chosen value. Follow the last links to see a caller pass both membership and nonvanishing before taking limits of coefficients.

Still assumed are the field and space hypotheses of the theorem. The geometric, trace and theta inputs used along this route remain separate proof obligations for this study.
