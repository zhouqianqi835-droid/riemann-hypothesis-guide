## 357 · How many extra cocycles can pass every test?

Return to chapter 302. A local rule accepts a group A of patterns. Here a pattern is a function on local symmetries, with a consistency law we will write next. A consists of reductions of crystalline cocycles on a lattice L. The trouble is that the proof also needs to control another group S of patterns.

A second lattice L′ supplies tests. Call its crystalline cocycles Z′ and write H for the group of tests we actually have. Suppose both A and S pair to zero with H in the precise sense of chapter 378. How much bigger could the accepted group get if we included S?

$$
\begin{gathered}{}[A+S:A]=[S:S\cap A]\\{}[S:S\cap A]\mid[Z':Z'\cap H]\end{gathered}
$$

The first equality says that two newcomers give the same enlargement coset when their difference was already accepted. The second line is the hard result. If H contains all of Z′, the right side is one, so every newcomer was accepted already. A finite index of four allows one, two or four cosets.

Chapters 358–370 build a ceiling for the product of two orthogonal group sizes. Chapters 371–375 compute an exact product of crystalline sizes. Chapters 376–378 explain why those two numbers can be compared, including a detour to a smaller group of symmetries.

Still assumed are the local Galois setting, a perfect twisted pairing, potential crystallinity and the two vanishing hypotheses. The conclusion is one divisibility.

## 358 · Why count six when there are only two classes?

Think of moving an origin. If g moves the origin by z(g), then in the composite gh the displacement due to h gets transformed by g. This gives the crossed addition law. Continuous solutions form the group Z¹.

$$
z(gh)=z(g)+g\,z(h)
$$

Choosing a new origin changes the record by a coboundary. The group H¹ identifies all records differing this way. Our count keeps the records separate.

$$
b_m(g)=g\,m-m
$$

Take a symmetry s of order two acting by negation modulo six. Any value a at s works, since a plus its negative is zero. A coboundary takes the value −2m at s. The three even residues are attainable. Thus there are six cocycles, three coboundaries and two classes, labelled by parity.

There is a different quotient later. A pairing of two records gives a function of two symmetries. Vanishing there means that this function is a coboundary in degree two. We count actual records in degree one while testing equality of classes in degree two.

Still assumed is continuity throughout. A finite example makes that condition automatic with discrete topologies.

## 359 · Which symmetries are local?

Choose a prime of a number field. In an algebraic closure there can be many places above it. Each choice specifies which elements are integral there, encoded by a valuation ring R. A symmetry preserving R belongs to the decomposition group. A symmetry that moves R compares two different places.

For a finite Galois extension, let g count the places above the prime, f the degree of the residue field extension and e the ramification index, which measures how much finer the valuation steps become. The degree splits into three factors.

$$
[E:K]=g\,e\,f
$$

Passing to one place leaves e and f to account for the local degree. In the infinite setting, an open subgroup U of the profinite Galois group Γ still describes a finite extension. The elements fixed by U form the field upstairs.

$$
[\Omega^U:\Omega^\Gamma]=[\Gamma:U]
$$

This is why the proof can move back and forth between counting cosets and changing fields. The local assumptions require the whole acting group to preserve the chosen ring, whose intersection with the fixed field is a discrete valuation ring with finite residue field.

Still assumed are the Galois action and the indicated valuation hypotheses. Completeness of the fixed field is absent from this local definition.

## 360 · What can the residue field see?

Reduce integral elements modulo the maximal ideal. Some symmetries become invisible. They form inertia I. An arithmetic Frobenius φ acts on the residue field upstairs by raising to q, the size of the residue field downstairs.

$$
\overline{\varphi(x)}=\bar x^q
$$

The products of nonnegative powers of φ with elements of I are dense in Γ. So two continuous characters agreeing on inertia and on φ agree everywhere. Density is enough even if we cannot write a particular symmetry as such a product.

When n is prime to the residue characteristic, distinct nth roots of unity remain distinct after reduction. Inertia fixes them, and Frobenius raises them to q. For an nth root y of a uniformizer, inertia can move y. The ratio s(y)/y is itself an nth root of unity.

$$
f(\varphi s\varphi^{-1})=f(s)^q
$$

The tame inertia proof shows why that ratio detects what an open-kernel homomorphism f on inertia of exponent dividing n can see. The q-power rule then transfers to f. At p-power order in residue characteristic p the argument changes. The file separately constructs inertia elements acting nontrivially on p-power roots.

Still assumed for the tame formula is that n is a unit. Treating all roots of unity as unramified would lose the cyclotomic action used in the pairing.

## 361 · Why does the exponent know the field degree?

The period calculation uses symmetries of an algebraic closure of the p-adic numbers. To use the local results, the proof needs to identify its acting group Γ with an open subgroup of those symmetries. An open embedding supplies this identification with the correct topology. Merely having open image would allow a kernel.

The fixed field k of the image has degree d over the p-adic numbers. The comparison with the decomposition group also checks the residue field size and the choice of uniformizer, an element of smallest positive normalized valuation.

$$
\begin{gathered}d=ef,\qquad q=p^f\\|\mathcal O_k/p\mathcal O_k|=q^e=p^d\end{gathered}
$$

Here is why reduction modulo p can be bigger than the residue field. If π is a uniformizer, p is a unit times π to the power e. To specify a residue modulo p requires e successive digits modulo π. Each has q choices. We only need their number, so no canonical choice of digits is required.

Still assumed is the open embedding in the local duality application. In the source the prime is also written ℓ.

## 362 · Can we prescribe a fraction at Frobenius?

A character here adds values in the rationals modulo integers. We want one that is zero on inertia and takes a chosen value r at Frobenius. Chapter 360 already gives uniqueness. Existence requires an actual continuous character.

Let m be the least positive integer killing r. Watch Frobenius act on the roots of unity of order dividing N, chosen so the action returns after m steps.

$$
N=q^m-1
$$

The order of the image of Frobenius is divisible by m. Indeed, returning after j steps requires N to divide qʲ − 1. Thus assigning r to the generator of that cyclic image respects all its relations. Inertia acts trivially because N is prime to the residue characteristic.

The character extension lemma extends the assignment to the finite abelian group of invertible residues modulo N. Its essential resource is that a fraction modulo one always has a kth part for positive k. Composing with the action gives continuity through a finite quotient. This is the character used in chapter 368.

Still assumed is the local Frobenius theorem. Prescribing a single value determines the character here because we also prescribed its restriction to inertia.

## 363 · How does a proof on a subgroup come back?

Pass to an open subgroup U of index h. A calculation may simplify there, but a class that becomes zero on U could still matter on Γ. The proof uses functions on the h cosets, with values in the coefficient module. Restricting to U and reading the entry at U is called the Shapiro map.

Suppose a function-valued cocycle F gives a coboundary at that entry, witnessed by m. The following recipe reconstructs an origin at every entry.

$$
n(gU)=g\,m-F(g)(gU)
$$

Replacing g by gu adds exactly the correction supplied by the coboundary at U. This is why the formula depends only on the coset. In degree two the proof likewise establishes injectivity on classes. A restricted class can therefore be represented using constant functions, and summing a constant over the cosets multiplies by h.

$$
\operatorname{res}_U\alpha=0\ \Longrightarrow\ h\alpha=0
$$

If h is prime to the order of the torsion being tested, this forces α to vanish. For groups of actual cocycles the return trip has an extra condition. Every upstairs record must admit a function-valued lift whose sum is allowed downstairs. The downstairs group must also contain all coboundaries.

Still assumed for that last conclusion is the explicit corestriction condition. Chapter 373 checks it for the crystalline groups.

## 364 · Where does the minus sign come from?

Represent a fraction modulo one by its unique value in the interval from zero inclusive to one exclusive. Addition of representatives may produce an extra integer. That carry is the error made by pretending the representatives add exactly.

$$
c(x,y)=\{x\}+\{y\}-\{x+y\}
$$

Adding three fractions in either order gives the same total carry. This is the two-cocycle identity. Feed in character values and multiply the carry by a fixed invariant w, writing the coefficient group additively. Its class is the cyclic symbol.

Now choose a root a with na = w. For a character ξ modulo n, write u(g) for its integer residue between zero and n−1. Expand the coboundary of the function u(g)a.

$$
\begin{gathered}\delta(ua)(g,h)=u(h)(ga-a)\\{}+c(u(g)/n,u(h)/n)\,w\end{gathered}
$$

The two terms add to a coboundary. Thus the class of the first is the negative of the cyclic symbol. A second sign rule concerns swapping the two degree-one inputs of a cup product. Again it is a statement about classes, which suffices when testing zero.

Still assumed are the indicated invariance and root hypotheses. The equality of opposite classes does not give pointwise opposite functions.

## 365 · When is a cyclic symbol zero?

Write the coefficient group multiplicatively again. Fix a character χ, and take the field E fixed by its kernel. The class of the symbol built from χ and w vanishes exactly when w is a norm, a product of conjugates of an element of E.

$$
(\chi,w)=0\iff w\in N_{E/k}(E^\times)
$$

The easy direction has a concrete picture. On going once around the cyclic quotient, the carry contributes w. If w is a product of conjugates, those factors can be distributed along the steps, providing the correction that removes the carry.

For the converse, write units additively. The proof subtracts a coboundary witness from the translated carry at each coset. This gives a function-valued cocycle. Shapiro and Hilbert 90 supply an origin η. Start with w at the identity coset and zero elsewhere. Subtract differences between neighboring values of η. The carry identity makes the resulting tuple invariant. The differences sum to zero, so the tuple still sums to w. The formal proof identifies the product indexed by cosets with the product indexed by field embeddings.

There is also a generation statement. Every degree-two class killed by restriction to this particular kernel is a symbol with this χ. This turns a future question about the size of a kernel into a question about the index of a norm subgroup.

Still assumed are the Galois hypotheses for Hilbert 90 and the chosen character. The criterion concerns the field fixed by its kernel.

## 366 · How do we count on an infinite field?

The field has infinitely many nonzero elements. Yet taking nth powers may have a finite kernel and miss only finitely many cosets. Measure both effects together. In additive notation write

$$
I_n(B)=\frac{|B/nB|}{|B[n]|}.
$$

On a finite group the ratio is one by counting fibers. On the integers it is n. The ratio multiplies across the exact sequences used here. Lean defines a rational number even outside the finite regime, using zero for an infinite natural cardinality. The nonzero hypotheses in the proof protect the divisions.

For a cyclic extension of prime degree l let B be the chosen stable group upstairs, C its fixed part downstairs and h the index of the norm image in C. Suppress the subscript l. The Tate formula reads

$$
h^{l-1} I(B)=I(C)^l.
$$

Put N equal to the image of σ−1 for a generator σ. Exactness identifies N with the norm kernel. On N, multiplication by l factors as l−1 copies of the difference operator t restricted to N, up to an automorphism. Thus I(N) is the corresponding power of the ratio for t. Comparing kernels and images gives I(C) equal to h times that ratio. Substitution into I(B) = I(C)I(N) proves the formula.

Still assumed are the fixed-part identification, norm-kernel exactness and the nonzero ratio downstairs. For a stable subgroup B the field theorem assumes every fixed class modulo B comes from downstairs. Hilbert 90 then gives norm-kernel exactness in B. For the full multiplicative group the extra condition is automatic.

## 367 · Where do the two powers of n come from?

Take n positive. For the multiplicative group of the local field, valuation supplies an integer coordinate. On this coordinate raising to n gives index n. On units the calculation through the filtration by congruence subgroups gives the remaining ratio.

$$
I_n(k^\times)=n\,|\mathcal O_k/(n)|
$$

Hilbert 90 says every continuous one-cocycle with values in the multiplicative group of the algebraic closure comes from an origin there. The kernel consists of origins in k. Upstairs every element has an nth root and there are n roots of unity, so the ratio upstairs is 1/n.

Consequently the cocycle group has ratio (1/n) divided by the displayed ratio. Taking nth powers is still surjective there. Its kernel size is therefore the reciprocal.

$$
|Z^1(\Gamma,\Omega^\times)[n]|=n^2|\mathcal O_k/(n)|
$$

For a general finite module M, pass to an open subgroup on which all dual characters are fixed. Evaluate a cocycle against each character there. The resulting records are killed by the order of M and have finitely many choices by this calculation. The characters separate points. Finitely many coset representatives supply the remaining data.

Still assumed are characteristic zero and the local valuation hypotheses. Finiteness alone does not compute the count for an arbitrary action.

## 368 · Why can we measure a pairing by a fraction?

A cup product here lands in a degree-two group with multiplicative coefficients. To count its zeros we want ordinary characters with values in the rationals modulo integers. Lean constructs the identification in the opposite direction.

$$
\begin{gathered}b:\mathbf Q/\mathbf Z\to H^2(\Gamma,\Omega^\times)\\b(r)=(\chi_r,\pi)\end{gathered}
$$

Use the unramified character of chapter 362 and a uniformizer π. If the symbol vanishes, π is a norm. In this unramified situation its valuation must then be divisible by the index of the character kernel. Since the valuation is one, the character is trivial. This gives injectivity.

The normalization sends a symbol with invariant second entry w to the fraction obtained by multiplying the unramified character value at Frobenius by the normalized valuation of w. After a field extension the valuation gains a factor e and the Frobenius value gains a factor f.

$$
\operatorname{res} b(r)=b_{\rm up}(ef\,r)
$$

For surjectivity, continuity makes each class split over some open normal subgroup of index h. The class b(1/h) splits there and has order h. An induction using prime indices shows that every class split there is a multiple of such a class. Now a zero pairing really can be tested by a fraction modulo one.

Still assumed is the local Galois setting. The formula using just the valuation of w requires an unramified character.

## 369 · Can we simplify a nontrivial action?

We know how to count some cocycles with simple coefficients. To reach a general module killed by a power of p, first arrange that the finite group acting on it is a p-group. Choose an open normal subgroup Q acting trivially. In the finite quotient take a Sylow p-subgroup and let U be its inverse image.

$$
p\nmid[\Gamma:U],\quad U/Q\text{ a }p\text{-group}
$$

The first condition will let us return by chapter 363. The second lets us find a small piece of the module. Take the elements killed by p. Their nontrivial orbits have sizes divisible by p. Since zero is fixed and the total size is divisible by p for a nonzero module, at least p elements are fixed.

$$
0\to M'\to M\to M''\to0
$$

Take the fixed p-torsion as M′. The quotient is smaller, so a proof for trivial actions killed by p plus a rule for extensions suffices. The library calls this induction dévissage. Its general extra injectivity test specializes here to injectivity of the identity.

Still assumed is finiteness. The later multiplicativity theorem in the same library file has its own hypotheses. The next chapter uses the induction principle directly.

## 370 · What is the ceiling for an orthogonal pair?

Let W consist of cocycles in M. Let X consist of cocycles in its character dual. Orthogonal means every pair gives zero in degree two. For the p-group action of chapter 369, and local quotient size p to the power d, the proof gives

$$
|X|\,|W|\le |M|^{2+d}.
$$

First take a trivial action killed by p. If a record in W is invisible to every dual cocycle, project it onto a coordinate modulo p. Testing against cocycles from pth roots turns the result into the cyclic symbols of chapter 364. Their simultaneous vanishing forces the coordinate to be zero by the norm criterion and norm index. All coordinates vanish, so the record was zero.

Thus each independent test from W cuts down the dual records by the corresponding factor. The full annihilator of W has size equal to the count of dual records divided by the size of W. Evaluating on a basis injects dual records into tuples of the records counted in chapter 367. This gives the upper bound. Any X inside the annihilator obeys the bound.

For an extension split W into the records coming from M′ and its image in M″. The dual arrows reverse, so pair the image of W with the part of X coming from the dual of M″. Pair the remaining two parts over M′. Evaluation commutes with these arrows, so both smaller pairs are orthogonal. Their bounds multiply.

$$
|M'|^{2+d}|M''|^{2+d}=|M|^{2+d}
$$

Still assumed is the p-power action condition. The image in M″ can be smaller than all its cocycles. No surjectivity of cocycles along a quotient is needed.

## 371 · What makes a record crystalline?

Chapter 358 changed origins inside the original module. Now allow an origin y with coefficients in the larger period ring Bmax built earlier. A function c on Γ with values in the lattice L is called crystalline if one such y accounts for every value.

$$
1\otimes c(g)=g\,y-y
$$

Here g acts both on coefficients and on the lattice. Substituting gh on the right gives the crossed law upstairs. Freeness makes the map from the lattice injective, so the law holds downstairs. The definition starts with functions. The proof earns the cocycle property separately.

Potential crystallinity of the representation asks a different question. Do vectors fixed for g sufficiently close to the identity span after extending coefficients? Each vector can have its own neighborhood. Full crystallinity requires fixed vectors for all g. In the displayed equation for c the same y must work for all g even when the representation is only potentially crystalline.

Still assumed for the class in chapter 302 are additional bounds on jumps and polynomial conditions at specified symmetries. Admissibility is only one part of membership.

## 372 · Which way do the weights run?

The local rank calculation takes a list of integer jumps as input. A separate global definition predicts a list from a highest weight λ at an embedding σ. Number the entries from one to N. The code starts its counter at zero.

$$
\begin{gathered}u_j=\lambda_j+N-j\\J_j=\begin{cases}j-1-\lambda_j&\text{chosen}\\u_j&\text{other}\end{cases}\end{gathered}
$$

The CM type chooses one embedding from a conjugate pair. On its side the formula is N−1−u. The weight entries are weakly decreasing, and the added staircase makes the u values strictly decreasing. Hence no repetitions in either of these lists. The general local calculation in chapter 374 still counts with multiplicity.

The same global file specifies Hecke polynomials and what it means for data at most Frobenius elements to agree. Inside every nonempty open set one can find a smaller nonempty open set where the condition holds for every qualifying datum outside finitely many places. The inverse of the recorded symmetry is arithmetic Frobenius. Chebotarev then gives density.

This differs from asking for a property on a neighborhood of the identity in chapter 371. Density by itself cannot provide that neighborhood. And the reflection N−1−u here depends on dimension. Chapter 375 will use a different reflection for the twisted dual.

Still assumed is the link between a particular global representation and the predicted list. A definition of the target weights supplies no such identification on its own.

## 373 · What survives reduction modulo a power of p?

Let q take L onto V with kernel the multiples of pᵐ. For a crystalline cocycle c, the reduced function q∘c must be continuous to belong to the finite count. Using a period basis for the extension defined by c, the proof shows that c(g) is divisible by pᵐ near the identity. The crossed law then gives local constancy at every g.

The second issue is the exact kernel. If all entries of c vanish after reduction, choose a function b by dividing the entries by pᵐ in L. Why should b itself be crystalline? Divide the single period witness by pᵐ inside Bmax. This is the saturation argument.

$$
\begin{gathered}\ker(\text{reduction})=p^m Z_f(L)\\|A|=p^{m\,\operatorname{rank} Z_f(L)}\end{gathered}
$$

The second line uses finite freeness, with finiteness established by the rank calculation next. There is no claim that all finite cocycles lift.

Finally a coboundary downstairs lifts by lifting its origin. A crystalline cocycle over an open subgroup gives a function-valued lift using coset representatives, with the identity chosen at the trivial coset. Summing the translated period witnesses gives a witness for the transferred record. This supplies both requirements from chapter 363.

Still assumed are equivariance, the specified kernel and the local hypotheses needed for continuity. Lifting every origin also uses surjectivity.

## 374 · Why does only a negative jump add to the rank?

Let r be the lattice rank, d the local field degree and a the number of strictly negative jumps. Use ranks over ℤₚ and jumps for the underlying ℤₚ representation at the standard embedding. Chapter 373 needs the rank of crystalline records. In period coordinates the proof counts possible origins before forgetting which origin produced a given record.

Write D for the map sending an origin to its displacements. One space of origins requires D to take integral lattice values. Its rank is the desired rank plus the rank of the kernel K of D. Another space uses the Frobenius and residue conditions from chapter 339. The first lies in the second. A common denominator for all the displacements of each origin in the second puts a nonzero multiple back in the first.

$$
\begin{gathered}\operatorname{rank} Z_f+\operatorname{rank}K\\=\operatorname{rank}K+d\,a+r\end{gathered}
$$

In Hodge coordinates a jump j gives a filtration threshold −j. A local-field constant contributes a free coordinate modulo that filtration exactly when the threshold is positive. At zero the constants are already in the allowed part. Each surviving coordinate contributes degree d. The r comes from one p-adic scalar per coordinate in the fundamental exact sequence.

The common kernel embeds in a finite-dimensional space of local-field coordinates. Its finite rank can therefore be cancelled. This matters for cardinal arithmetic, where adding one to an infinite cardinal changes nothing. Finite generation also needs separation. A record divisible by every power of p must vanish at each entry. Over the p-adic integers, separation together with finite rank gives finite generation.

Still assumed are potential crystallinity and the actual jump list. The stronger strictly positive condition in chapter 376 has another job beyond eliminating negative jumps.

## 375 · Why is the product independent of the jumps?

A perfect pairing identifies L′ with the linear dual of L and scales by the cyclotomic character under simultaneous action. The twist changes the reflection rule. A jump j on one side pairs with −1−j on the other, with the same multiplicity.

$$
j<0\iff -1-j\ge0
$$

Exactly one of each pair is negative, including the boundary pair zero and −1. So if a of the r entries are negative on L then r−a are negative on L′. Adding the two ranks from chapter 374 gives 2r + dr regardless of a.

Reduce the pairing modulo pᵐ and turn residues into roots of unity. This identifies the reduction of L′ with the character dual of V. For the two images A and A′ of crystalline records, chapter 373 now gives

$$
\begin{gathered}|V|=p^{mr}\\|A|\,|A'|=p^{mr(2+d)}=|V|^{2+d}.\end{gathered}
$$

The number on the right matches the ceiling in chapter 370 wherever its action hypothesis holds. But sizes alone say nothing about whether a pairing vanishes. Two lines in a plane can have the right product of sizes and still pair nontrivially.

Still assumed are the perfect equivariant pairing and potential crystallinity. The next chapter produces an auxiliary pair for which vanishing can be proved.

## 376 · Can we change the jumps and keep the finite problem?

Choose U as in chapter 369. On the original group change the two lattice actions by opposite powers of the cyclotomic character χ. The extra factors cancel in the pairing.

$$
\rho_N=\chi^N\rho,\qquad\rho'_{-N}=\chi^{-N}\rho'
$$

Choose N larger than a bound on the absolute dual jumps over U and divisible by the order of the permutation group of V. The latter makes the extra action invisible on V. The former makes every dual jump over U strictly positive. The finite modules and pairing survive. The groups of crystalline records may change.

Positive jumps exclude any nonzero fixed dual vector, which would introduce a zero jump. The dual coboundary map is therefore injective. Its image has the full crystalline rank by chapter 374, so each dual crystalline c has a nonzero scalar multiple equal to a coboundary.

$$
t\,c(g)=g\,y-y,\qquad t\ne0
$$

Cancelling t after reduction could be invalid. Instead choose a character E into roots of unity with E(tx) equal to the desired residue character at x. For a primal record w, the function sending g to E applied to the pairing of y with w(g) has precisely the required cup product as coboundary. This proves orthogonality over U.

Still assumed are the root construction and the continuity checks. The maximal product upstairs uses the local degree upstairs. We return to the original degree next.

## 377 · How does maximality upstairs give divisibility downstairs?

Over U the auxiliary pair is orthogonal and reaches the largest possible product by chapters 370 and 375. Enlarge either group to the full annihilator of the other, meaning all records pairing to zero with it. Any strict enlargement would increase the product. Thus each already equals the full annihilator upstairs.

Let X and W be the auxiliary dual and primal groups downstairs. Chapter 373 supplies corestrictions. Pair a downstairs record in an annihilator with a function-valued lift of an upstairs test. Summing gives zero downstairs. Write the evaluated cup upstairs as the restriction of a class with invariant s, using chapter 368. By chapter 363 the sum has invariant [Γ:U]s. That same fraction measures the restriction upstairs. Hence the upstairs cup vanishes, even though s itself could be nonzero.

The restricted record now belongs to the opposite group upstairs. Transfer back to recover the index multiple up to a coboundary. The downstairs group contains that coboundary and the index acts invertibly on the finite coefficients. Applying this argument in both directions gives

$$
W^\perp\subseteq X,\qquad X^\perp\subseteq W
$$

For an arbitrary group Y of dual records let K be the kernel on the dual side, invisible to every primal record, and Z the group of all primal records. Counting the characters of chapter 368 gives

$$
|Y^\perp|\,|Y|=|Z|\,|K\cap Y|.
$$

Since K lies in X, the right side divides the corresponding product for X. Since the annihilator of X lies in W, this in turn divides the product of the sizes of W and X. Chapter 375 computes that last product downstairs. Denote it by N.

Still assumed is coprimality of the index with the coefficient order. This argument uses inclusions downstairs and needs no assertion that the original crystalline groups annihilate each other.

## 378 · Which tests can we actually count?

Return to chapter 357. H is a subgroup of functions into L′. Its members need not be cocycles. To say s passes, Lean requires s itself to be a continuous cocycle and asks for one lift a as a function that works against every c in H.

$$
\exists a,\ q\circ a=s\ \land\ \forall c\in H,\quad a\smile c\in B^2
$$

Here the cup notation denotes the explicit paired function modulo pᵐ. Membership in B² asks for a continuous coboundary witness. Requiring a itself to be an integral cocycle would strengthen the premise. The earlier projection argument only needs a function that is correct after reduction.

To use chapter 377, intersect H with the dual crystalline group Z′ and reduce that intersection to Y. Reversing the cup factors changes the class by a sign, so both A and S lie in the annihilator of Y. Put D equal to the index of S ∩ A in S, and h equal to the index of H ∩ Z′ in Z′.

$$
\begin{gathered}|A|\,|Y|\,D\mid N\\N=|A|\,|A'|\mid |A|\,|Y|\,h\\D\mid h\end{gathered}
$$

The first line uses the size of A + S. The second uses the original untwisted count and the fact that reducing a subgroup can only lose coset distinctions. Cancel the positive common factor. If h is infinite, Lean records that index as zero, and the divisibility gives no numerical bound.

Still assumed are both passing conditions from chapter 357. Chapter 302 supplies them in its application, where the index becomes a bound on the length of the excess. This completes the local comparison.
