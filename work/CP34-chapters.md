## 317 · Why do we need a local pairing?

In chapter 302 we tried to count readings that fail the local conditions. A test on the dual lattice can detect a failure only if its pairing can be nonzero. The local proof now asks how many of those tests we can silence. This determines one of the costs in the projection bound of chapter 316.

Write p for the prime called ℓ there. A cocycle a measures a mismatch that adds with a change of coordinates. Given another cocycle b and an allowed pairing P, combine two mismatches by pairing the first with the transported second.

$$
\begin{gathered}a(gh)=a(g)+g\,a(h)\\ B(g,h)=P(a(g),g\,b(h))\end{gathered}
$$

This is the cup product in additive notation. What counts as zero? A table B can have nonzero entries and still represent zero if a single continuous function q explains every entry as a coboundary. On the chart subgroup the required identity has the following shape.

$$
B(g,h)=g\,q(h)-q(gh)+q(g)
$$

There are two ways to limit the cost. Find one exponent k that makes the test vanish in cohomology after multiplying b by pᵏ. Or find a large submodule of choices for b that already pass every test, and count the length lost in restricting to it. Chapters 318–326 build the tools. Chapters 327–334 show why different configurations of weights call for different estimates.

Still assumed are the local duality result in chapter 302 and the underlying period rings. The source ultimately reads the finite twist in the multiplicative group of an algebraic closure. Chapter 324 explains the passage from the displayed identity.

## 318 · Why change coordinates before doing the pairing?

An integral lattice gives coordinates in which we can measure divisibility. The Hodge conditions use other coordinates in which we can measure how many powers of a period occur. The frame theorem relates them, so a calculation in one set of coordinates can give an integral conclusion in the other.

A Kummer chart gives a smaller power series ring S inside a larger ring A called A_inf. It has a variable z, a distinguished element E generating the kernel of the evaluation θ, and a Frobenius operation φ. The index e measures ramification.

$$
E=z^e V+p,\qquad V\ \text{a unit}
$$

Write N for the Kisin module over S, M for its A-span (kisinAinf) and T for the A-span of the original lattice (ainfLattice). One family of vectors spans N over S and M over A and is independent over A. In the construction an initial denominator is cleared by a power of a period τ. The tests on crystalline forms force the coefficients of a scaled combination to be divisible by τ. Removing one factor at a time gives the spanning statement.

For jump bound h and the original extended lattice T the theorem gives both inclusions below. Two lattices can satisfy such comparisons and still be different.

$$
\tau^h M\subseteq T,\quad \tau^h T\subseteq M
$$

There is also a one-way Frobenius statement EʰφN ⊆ N. This controls the denominators introduced by moving forward. The file explicitly distinguishes the further finite-height assertion that a power of E times N lies in the S-span of φN. A later order calculation in HodgeExpansion gives a related result over A. For a nonnegative integer n bounding every listed jump, Eⁿ carries M into the A-span of its Frobenius image. That calculation alone does not settle the inclusion over S.

Still assumed are the imported period matrix frame, radius and module results. The local argument will use specific consequences of this theorem, including a cost of 4δ in chapter 327.

## 319 · How close is a reading to a constant?

A letter i is a nonzero residue field element used to group coefficient embeddings. Frobenius sends i to iᵖ and permutes the letters. At level a the relevant earlier letter j satisfies j raised to pᵃ equals i. This determines which weights u and test forms μ to use.

Read x by applying the a-th power of inverse Frobenius and applying μ. Order at least n means the result lies in the filtration below. Think of t as a local variable. Positive orders force initial coefficients to vanish and negative orders allow poles.

$$
\mu(\varphi^{-a}x)\in F^n,\qquad F^n=t^n B_{\rm dR}^{+}
$$

Depth at least n allows us to subtract a constant first. For example 7 + t³ has order zero and is constant through the terms of degree two. A constant may depend on the level, weight and form.

For x in the specified localized span and letter, the proof turns the existence of those constants into a condition on all the changes of x under the chart subgroup. Below, y stands for the reading and c belongs to the local field.

$$
\begin{gathered}\forall g,\ gx-x\ \text{meets the orders}\\ \Longleftrightarrow\\ \forall y\ \exists c,\ y-c\in F^n\end{gathered}
$$

Subtracting changes removes a fixed constant. The converse uses a local field approximation result to produce one. This explains why a highly invariant element can still have a nonzero constant term. If we already know its order is positive and the requested depth is positive, the constant must vanish.

Still assumed are the period field comparison and the letter restriction. The equivalence uses every specified reading with its own bound n.

## 320 · How many leading coefficients can be independent?

Fix a letter, a level and a weight u. Suppose all lower weights already have strictly higher required orders there. To increase this one order by one, we need only cancel the first remaining coefficients in the forms of type u. The multiplicity n of that weight bounds the number of independent readings.

The proof has to cancel them with integral coefficients. Auerbach’s lemma picks a basis of readings by maximizing the norm of a determinant. Replace one selected row with another candidate. Cramer’s rule gives each new coordinate as a ratio.

$$
|c_i|_p=\frac{|\det M_i|_p}{|\det M|_p}\le 1
$$

This is why an arbitrary independent selection can be inadequate. In one dimension choosing p as the generator for the list 1, p would require the coefficient 1/p. Maximizing the p-adic norm chooses 1.

On an unramified chart, reduce the coefficients modulo E. The remainders have rank f over the p-adic integers, where f is the residue degree. Among fn + 1 vectors the source finds a combination with one coefficient exactly one. That prevents the relation from disappearing entirely on reduction modulo p.

$$
\sum_j c_j x_j\in M_{\rm all,0}+M_{u,a}
$$

The first summand raises the orders at level zero, the second raises the selected order. A sum of submodules permits splitting the vector into two pieces. Replacing the sum with an intersection would demand both improvements of the same vector. Chapter 332 uses the actual sum to bound a quotient.

Still assumed are the invariant Hodge basis and the spanning result for forms of one type modulo lower types. The compact maximum and the unramified remainder argument do different jobs.

## 321 · What does one more step of depth cost?

The source constructs an operator raising depth from n to n + 1 at level a. It works simultaneously on the relevant readings. The cost is the exponent of p by which it scales the projected constant. Write d = 0 for ramification index one and d = vₚ(e) + 1 otherwise.

$$
C(a,n)=v_p(n)+d+3a
$$

For n nonzero take x in the localized Kisin module kisinLoc. Put y equal to the reading minus its constant. A suitably chosen group element g acts on the leading term by a factor ωⁿ. Write Δ = zτ. The construction supplies X and υ with the following properties.

$$
\begin{gathered}\Delta X=\omega^n-1\\ \upsilon X\equiv p^{C(a,n)}\pmod{\varphi^a(E)}\end{gathered}
$$

The divided difference (gx − x)/Δ has leading error Xy. Subtracting υ times that difference from the scaled vector pᶜx cancels the first error. Here c = C(a,n). The general operator is written with a plus sign. The proof passes in −υ. Divisibility and filtration lemmas justify the division in this setting.

At n = 0 the formula ω⁰ − 1 gives zero. The implementation assigns the valuation term at zero the value zero and uses a separate sum of translates that is invariant to the needed order. Trying the nonzero proof here would lose the correction entirely.

For several lines of weights, collect the pairs (a,n) of steps that are required. A single pair can serve several lines. The cost bound sums over that finite set, counting each pair once.

Still assumed are the Galois action on the chart and the divisibility estimates for Δ. The convention at zero belongs to this cost function.

## 322 · Why does a lift need two kinds of payment?

Build an extension from a family of cocycles α indexed by parameters c in a lattice C. An element has a vector part y and a parameter part c. The group action on a pair is

$$
g(y,c)=(gy+\alpha(c)(g),c).
$$

The parameter is fixed. A point over c means a lift of its letter component with given orders and depth. Subtract two such lifts with the same projection and you get a vector over zero. These differences will be the moves in chapter 323.

The projection from the extension with standard orders may miss some constants. Its cokernel measures what is missed. To say pᵏEˢ kills that cokernel means that every constant at this letter lifts after that multiplication. The lift may depend on the constant. At nonzero modulus r the definition of the lifting ideal asks for a single adjustment t working for all c.

$$
\exists t\ \forall c\ \exists x,\quad \pi x=(b-rt)c_i
$$

Here b is the candidate multiplier and x has the prescribed standard orders. Taking r = 0 and b = pᵏEˢ gives the exact test. Inverting E in the localized module then removes Eˢ at the price of allowing a pole. The power of p remains on the parameter.

One useful case has every jump at most ω and eω ≤ p − 2. The argument finds a nonnegative exponent j with (p − 1)j ≤ eω and zʲ in the lifting ideal modulo p. Then j = 0. A Nakayama argument removes the modulus. In larger ranges the proof trades powers of p against powers of E.

Still assumed are the lattice and cocycle data for each side. The strength of a lift depends on both the multiplier and the orders allowed for its representative.

## 323 · Why move just one side at a time?

Choose two lifts x and x′, one for each cocycle. We want to compare their Frobenius translates with the original pair. If both sides change at once, bilinearity introduces a product of the two changes.

$$
\begin{gathered}P(x+u,y+v)-P(x,y)\\ =P(u,y)+P(x,v)+P(u,v)\end{gathered}
$$

The source breaks the comparison into four moves, changing one side at a time. Each intermediate projection stays fixed on its side. This leaves a difference over zero for the side that moves.

$$
\begin{gathered}(\varphi x,\varphi x')\to(w,\varphi x')\\ \to(w,w')\to(x,w')\to(x,x')\end{gathered}
$$

What is a safe move? Write B for the pairing of the vector parts multiplied by pᵏ, and small for a specified image of Witt vectors with entries in the maximal ideal. A first-side move u while y rests requires the first condition below. A second-side move v while x rests requires the second. Both must hold for every group element g in the chart subgroup.

$$
\begin{gathered}B(u,gy-y)\in\mathrm{small}\\ B(gx-x,gv)\in\mathrm{small}\end{gathered}
$$

Notice the g on v. The second condition is sensitive to the transport in the cup product. Safety means membership in the indicated subgroup. An individual expression may still be nonzero.

Still assumed are a suitable pairing and extension lattices. The four moves are part of the hypotheses of the pairing lemma. It also requires a separate test involving the cocycles themselves.

## 324 · How does a path produce a coboundary?

The goal from chapter 317 was one function explaining the entire table. The pairing lemma constructs it first on the chart subgroup. It takes two terms from the path and solves an equation of the form φy − y = error. Add gy − y to a preliminary function built from the lifts and their translates. Call the result F(g). This correction changes the Frobenius difference while leaving the coboundary alone. Indeed g(hy − y) − (ghy − y) + (gy − y) cancels to zero.

The four move conditions force the Frobenius difference of the corrected function to be small. A theorem about the finite Tate twist now supplies a constant reading q(g) modulo the small part.

$$
\begin{gathered}\varphi F(g)-F(g)\in\mathrm{small}\\ \Longrightarrow F(g)\equiv 1\otimes q(g)\end{gathered}
$$

On expanding the coboundary of F, a remaining pairing of two group differences must also be small. That is the extra cocycle test in chapter 323. The comparison on constants gives the required identity for q after scaling. Estimates near the identity supply local constancy, so this is a continuous cochain.

There are three contributions to the exponent. The lifted parameters have scales pᵃ and pᵇ. Safety costs pᵏ. A larger requested exponent N is allowed because multiplying a coboundary by an integer leaves a coboundary.

$$
a+b+k\le N
$$

Why does the subgroup suffice? After reading the twist in the multiplicative target, restriction gives the zero class. Transferring back kills the original class by the subgroup index. The finite modulus pᵐ also kills it. The two integers are coprime, so a Bézout combination kills the class by one.

Still assumed are solvability of the Frobenius equation, the comparison modulo the small part, and restriction and transfer in continuous cohomology. The arithmetic of two coprime annihilators completes that last step.

## 325 · Turn every move into an inequality

A direct safety test quantifies over all group elements. Chapter 319 lets the proof use the depth of the resting point instead. If its depth is d′ then each of its differences has at least that order. The moving difference already has an order o.

There is a third object here. The pairing gives a Tate dual side built from the tensor product. A lift on that side contributes the last order needed to force the pairing into the small part. Suppose pᵏEᵗ kills its cokernel at the letter l steps back. Put s = u + u′ for a pair of jumps.

$$
R(a)=\begin{cases}1&a<l\\t-s&a=l\\-s&a>l\end{cases}
$$

The sufficient rule is the following inequality for every level a and every relevant pair of weights. The proof uses the order estimate for an equivariant pairing and the factor zτ that makes the resulting vector small.

$$
o(a,u)+d'(a,u')\ge R(a)
$$

The test changes exactly at l because that is where the permitted pole of order t reappears after Frobenius transport. The second side has its own version of the rule, including the translated moving difference. Passing the rule certifies a safe move. Failing it need not prove a move unsafe.

Still assumed is the dual lifting bound. Good estimates for the two original sides alone do not supply this third input.

## 326 · How do local moves fit into a single path?

Draw one Frobenius orbit as a circle. Mark some letters as cuts, where the proof will choose fresh points. Each orbit must have a cut. At a letter i there are two distances worth distinguishing.

The distance d(i) to the last cut including i is zero at a cut. The distance l(i) to the previous cut strictly before i must be positive. If j is the immediate predecessor of i, then

$$
l(i)=d(j)+1.
$$

Carry the last chosen point forward by d(i) Frobenius steps. Applying Frobenius once more to the sum over letters gives the sum obtained by using the strictly previous cuts. This follows by reindexing with the predecessor permutation. Away from a cut the two prescriptions agree exactly.

At a cut a point called a stop lets one side rest while the other moves. Two of the moves are justified by the rules at the previous and current cuts. The stop hypothesis supplies the crossing move. A zero move fills the remaining slot of the four-step path.

Different letters pair to zero because a difference of their lifted labels is a unit. Thus all the individual paths can be added. The proof checks the extra cocycle test too. Chapter 324 now applies once to the sum, so the exponent need not be added once per letter.

Still assumed are standard points, a dual lifting bound and a suitable stop at each cut. The next chapters construct them under different restrictions on the weights.

## 327 · What does a long gap buy?

A stop can be easy to find when the significant far windows all have the same sign. A change of sign can demand a stronger lift on the side that has very negative jumps. The long gap lemma obtains that lift by extracting a Taylor coefficient.

Use an unramified chart. Suppose Eˢ clears the projection at this letter and pᵏ clears it l letters earlier. Let g bound the jumps along the intervening segment, including the current letter. Choose a depth A with the strict gap below.

$$
N=s+g\sum_{j=0}^{l-1}p^j<A
$$

Why this degree? A monic polynomial in E of degree N absorbs the pole and the Frobenius contributions from those levels. In a product of that polynomial with a constant, the coefficient at degree N is the constant itself. When N < A the proof determines that coefficient up to an error of order at least A at E. It removes the earlier coefficients one by one using the depth condition.

The actual expansion has coefficients constant only to a prescribed precision. The frame estimate of chapter 318 provides this precision after multiplication by p raised to 4δ when 3 ≤ pˡ and A ≤ pˡδ. On jumps u < −N the chosen coefficient gains order A at E. Its projection has the desired value up to an error divisible by Eᴬ.

The earlier lifting bound removes the error after multiplying by pᵏ. We get an exact projected value at scale

$$
p^{k+4\delta}.
$$

Still assumed are the two distinct lifting bounds, the intervening jump bound and the unramified chart. The strict inequalities matter both for extracting the coefficient and for selecting which lines gain order.

## 328 · Why can a polynomial control ramification?

At a principal level prime the chart can be ramified. The tame chart supplies an inertia element acting on z by a multiplier ξ whose reduction has exact order e. Thus the monomials zʲ carry distinct reduced labels for 0 ≤ j < e.

Suppose a monic polynomial q annihilates the specified linear action of inertia on the periods of the original lattice. The extension also has a trivial quotient. Its contribution adds one factor.

$$
Q(X)=q(X)(X-1)
$$

Start with a power of z in a lifting ideal modulo p raised to k + 1. If n bounds all jumps and n + k + 2 < p, its exponent ν satisfies (p − 1)ν ≤ e(n + k), so ν < e. Lower the exponent one step at a time. If Q(ξʲ) is a unit, that step costs nothing. Otherwise a factor pᵐ suffices when e ≤ pᵐ.

The descent only lowers positive powers, from ν through 1. The proof counts indices from 0 through ν, including an extra root at index zero because Q(1) = 0. This is safe for an upper bound. The costly steps correspond to distinct roots of the reduced polynomial. Monicity keeps the reduction nonzero and bounds their number by the degree. Hence the lifting lemma allows k satisfying

$$
m(\deg q+1)\le k.
$$

For the application the proof takes e to be the least common multiple of pⁱ − 1 for i from 1 to r. It handles polynomials for the generator and its inverse, and also the tensor dual used in chapter 325. This route requires a surjective local group map in addition to the open embedding.

Still assumed are the tame polynomial conditions and the prime size inequality. Repeating labels beyond the specified range would defeat the distinct-root count.

## 329 · How sparse is sparse enough?

Return to the two bands of chapter 303. A thick letter uses the larger far weight b. At a thin letter the smaller window in this case fits inside the low band. The sparse hypothesis forbids three thick visits in succession with both positive gaps at most J. The orbit is cyclic, so the visits can wrap around.

Choose a cut wherever the next J letters are thin. This tests the successors of the cut. The cut itself can be thick. Every letter has such a cut strictly behind it at distance at most

$$
2J+1.
$$

To see why, first try J + 1 steps back. If that fails, a thick letter lies between one and J steps back. Try that thick letter. If it has a nearby thick successor, a nearby thick predecessor would complete a forbidden triple. So the J letters immediately before it are thin. The letter just before those J is a valid cut.

For the nearest such cut at distance l, a thick letter strictly between us and the cut can occur only at distance l − J − 1 behind us. A closer thick letter would leave room for a nearer cut, and an earlier one would violate the J thin successors.

The thin successors give a lifting bound with no E shift at the cut. On the segment to the next cut, either one sign suffices for the significant windows or the proof isolates a pivot with the gap of chapter 327. It uses additional size conditions in the unramified case, or a constant sign and a ramification bound.

Still assumed are the window and numerical hypotheses in the sparse theorem. Sparseness alone proves the distance assertion. The lifting and stop estimates use the other conditions.

## 330 · What if the thick letters cluster?

For an arbitrary pattern the proof pays for the lack of spacing by imposing other size hypotheses. Here the chart is unramified, p ≥ 7, the two starting weights satisfy 0 < G ≤ b, and K bounds the enlarged width. In particular

$$
b<Kp^2,\qquad 2G<Kp.
$$

Use a shift s(i) only if the next letter is thick. In that case use the value below. This is subtraction of natural numbers in Lean, so a negative result becomes zero.

$$
s(i)=\max(0,\lfloor b/p\rfloor-7K)
$$

The cut test is s(i) < β(i), where β is b at a thick letter and G otherwise. Every thick letter is a cut. A letter followed by a thin letter is also a cut because its shift is zero. If the first predecessor is thin, its predecessor is followed by a thin letter. Thus a previous cut always exists within two steps.

The only difficult transition left has two steps. The source verifies the sign or long gap alternative there with a pivot at the current letter. Both pattern arguments then use the same general construction. Each of the two lifted parameters is allowed exponent 25κ and the dual test costs κ.

$$
25\kappa+25\kappa+\kappa=51\kappa
$$

Still assumed are the full size conditions of the cut construction. The bound on the distance between cuts is only one requirement for applying chapter 326.

## 331 · When can the entire cost vanish?

Imagine moving a depth threshold one integer at a time. On an unramified chart at level zero, a step costs only the number of factors of p in that integer. Zero uses the special construction from chapter 321 and costs zero here. Thus long stretches can be free if they miss the nonzero multiples of p.

The condition NoMultipleNear checks every nonzero integer y within a radius R of any of three centers. It includes the endpoints. The source uses R = 6(a + η + W), with a the permitted pole order, η the low window radius and W the far window width.

$$
\begin{gathered}\min(|y|,|y-b|,|y+b|)\le R\\ \Longrightarrow p\nmid y\quad(y\ne 0)\end{gathered}
$$

There is a separate gap condition on the jumps. If both sides avoid the half-open interval below, the initial pole allowance can be removed while gaining the required depth. The left endpoint is excluded from the permitted jumps. Zero is still allowed.

$$
[-a,0)
$$

A different sufficient case asks only that the second side have jumps in [−η,0], with the other window and size hypotheses still in force. The proof constructs the resting points differently. In each case, under the unramified hypotheses, Eᵃ handles the three lifting problems and the required steps cost no powers of p.

An exponent of zero means the multiplier is one. Every crystalline cocycle of the tested lattice is then already orthogonal to the allowed class. Its dual defect vanishes. The cocycles themselves need not vanish.

Still assumed are p ≥ 5, the opposite windows, b + W + η ≤ (p − 3)a and R < b at each letter, as well as the chart and lattice conditions. Avoiding multiples alone gives only the cost estimate for those steps.

## 332 · If a few weights interfere, what is lost?

Instead of multiplying every parameter by the same large power, keep those that already have sufficiently deep lifts. They form a submodule. As the depth requirement goes up, fewer parameters may qualify. We measure the loss by the length of the quotient.

For one step on a weight of multiplicity n, the proof combines two different controls. A power pᶜ kills the relevant intermediate quotient. The primitive relation of chapter 320 bounds the number of independent directions killed by p by fn, where f is the residue degree. There can be at most c layers of that width.

$$
\text{one-step loss}\le cfn
$$

The division step needs a spacing condition. For every weight v, the open interval from the current level-zero depth c(0,v) to c(0,v) + pᵃ must contain no multiple of p, including zero. This lets the proof correct a lift before dividing by p.

Here steps on different weights carry their own multiplicities. Chapter 321 bounded the price of a single operator that acts on many weights together. To add the losses in this argument the proof successively raises the least unfinished weight at a fixed level, preserving the ordering needed for the next step.

The arithmetic behind a level-zero run on the unramified chart is especially simple. A multiple of p contributes one, a multiple of p² contributes another and so on.

$$
\sum_{j=1}^{N}v_p(j)=v_p(N!)=\sum_{i\ge1}\lfloor N/p^i\rfloor
$$

The digit estimate in IntegralPowerSeries gives a way to check the scale of this count. Subtract the sum of the base p digits from N, then divide by p − 1. With N < pᴷ, at most K digits contribute, so the count falls below N/(p − 1) by at most K.

For a negative far window the proof first uses a common level-zero depth that is a multiple of p. The next level requires extra depth on the low weights. This is where counting their multiplicity saves a factor compared with charging the whole rank for that extra depth.

A change of level can also relax some requirements. When two sets of successful parameters U and U′ do not contain one another, the loss from U to U′ is the length of U modulo U ∩ U′. This counts just the old choices that fail the new test.

Finally intersect the conditions on parameters over all letters. The resulting submodule V works against every permitted opposing side and every allowed pairing. Choosing V separately after seeing each opponent could lose much more when the tests are combined.

Still assumed are the unramified chart, the spacing and height conditions and the hypotheses for the individual steps. The bound controls the quotient by V even when V is smaller than the entire space of successful parameters.

## 333 · How does a parameter become a cocycle again?

Until now each side had a parameter c and a map sending it to a cocycle. Take the parameter module to be all crystalline cocycles of L, give it the trivial group action and use the identity map. The parameter now is the cocycle itself. To form the jump sets, take the union over embeddings assigned to the letter and include zero for the trivial quotient.

The required quantifiers are important. For each x we must handle every allowed lattice Y, pairing P and crystalline cocycle y on Y. An exponent k that works throughout gives

$$
p^k x\in\operatorname{cupOrthogonal}(\mathcal Q,L).
$$

The last file packages three sufficient exponents. With sparse thick letters, J controls the gaps and M bounds the cost per level. With unrestricted patterns K is the size parameter and M bounds the enlarged width. Write H = ⌊logₚ(2(b+M))⌋ in this second formula. In the tame case r bounds the indices i in the least common multiple of pⁱ − 1 for 1 ≤ i ≤ r, and N bounds the degrees of the auxiliary monic polynomials. Set D₀ = η + W + 1.

$$
\begin{gathered}k_{\rm sparse}=10^3(\delta+(J+1)M)\\ k_{\rm any}=10^4(K+H)\\ k_{\rm tame}=3r^2(N+1)^2+150D_0\end{gathered}
$$

These formulas come with different hypotheses. In the tame case the tensor dual can require degree N², and all three lifting problems must be covered. The formulas give upper bounds. Choosing the smallest number without checking the corresponding hypotheses would be unwarranted.

Look closely at the bound on the dual jump −(v + v′) − 1. The comment in CupOrthogonalityBounds at line 120 says the two jumps cannot both lie in the negative far interval. Take η = b = 5 and W = 2. Both jumps can be −5 because the low window and the negative interval meet there. The dual jump is 9, still below the bound 12.

What actually suffices? Opposite signs guarantee that at least one jump is at least −η, and the other is at least −(b + W). Lean splits the allowed cases and proves the inequality directly. It never needs the two intervals to be disjoint.

There is also the direct length route of chapter 332. With at most m low jumps counted with multiplicity per embedding and rank r₀, the normalized defect satisfies

$$
D\le 11f\big(m(a+1)+r_0(W+1)\big).
$$

The proof passes through lengths over the p-adic integers and returns to length over the coefficient ring O. Normalization sets the length of O/p to one. The submodule constructed over the p-adic integers is contained in the successful tests, which suffices for the upper bound.

Still assumed are the chart and embedding data and the branch-specific inequalities. The universal choice of parameters allows a theorem about paired sides to answer the original question about lattices.

## 334 · Which estimate reaches the projection?

Return to the actual weights of chapter 303. Let h be half the gap, v the crystalline loss defined there, and Q the threshold for small primes. In the crystalline argument the order of the tests determines which estimate the proof calls.

When p ≤ Q, the arithmetic of the embeddings gives sparse thick letters. The actual far windows start at magnitudes b + δ and G + δ, where δ is the weight offset. The proof widens the low radius to 2G to include the thin windows and applies chapter 329. When p > Q, the chart is unramified and p ≥ 7. If v ≥ h³, the unrestricted pattern estimate of chapter 330 applies.

For p > Q and v < h³ the reasoning changes. If p divided an integer in (b − 30h³, b + 30h³], it would contribute at least h³ to v because the product over that interval is raised to that power. The size inequalities also control the other bands. This gives the no-multiple condition of chapter 331 with

$$
a=2(v+1).
$$

If the few-low-jumps hypotheses hold and v is at least ⌊h/5⌋, chapter 333 gives the direct length bound. Otherwise the stated weight assumptions force the gap or the nonpositive case, giving zero defect. At the two principal level primes there is a separate tame argument. Its surjectivity hypothesis comes from the congruence condition on those primes.

For the branches that give a cup exponent k, chapter 302 multiplies it by a rank bound. At local index d and lattice rank r the resulting inequality is

$$
D\le 2drk.
$$

That is where the estimates rejoin the earlier argument. Chapter 304 adds the local costs, chapter 311 puts them in the valuation of the selected coefficient, and chapter 316 turns the valuation into a lower bound for the determinant of an operator clearing the projection.

Still assumed are the underlying period and cohomology results and the global lift and twist hypotheses. This closes the local estimates used in the projection argument under those inputs.
