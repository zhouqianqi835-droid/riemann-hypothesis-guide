## 267 · How much does one prime tell us?

Chapter 261 tied together two readings of the same error z. We now open the existence argument behind chapter 265. Its difficulty is that the readings at different primes must all come from a single global cocycle. First work at finite precision, with values in a finite module M. Write λ for its length, a measure of size that adds in exact sequences.

At a new prime away from ℓ, the representation is unramified. If z vanishes on the chosen tame generator, the tame detection lemma makes it vanish on inertia. Its remaining local behaviour is then determined by one Frobenius value. This uses continuity and the fact that the coefficient group is killed by a power of ℓ.

$$
z(\phi)=0\ \Longrightarrow\ z(\gamma)=s\,z(\phi)=0
$$

Why start with Frobenius? For tied cocycles a zero there forces both readings to vanish, hence kills the whole local restriction. Apply this to the difference of any two cocycles with the same Frobenius reading. The possible restrictions therefore fit into one copy of M. The proof does the same at the conjugate place using inverse conjugates.

At older places inertia can act. Evaluating first at a tame generator costs at most λ. In the kernel the Frobenius reading must lie in the fixed space of an inertia element u. Under the local lemma’s exponent and continuity hypotheses this gives the more flexible bound

$$
L_{\rm loc}\le\lambda+\operatorname{len}\ker(\rho(u)-I).
$$

Still assumed are the local Galois structure and the specified tameness conditions. One copy per new place is a local estimate. We still need the global restrictions.

## 268 · What makes a local assignment global?

Imagine sending a list of proposed inertia readings to a referee. The referee can reject a list if some global unit produces a nonzero weighted sum. Where do the weights come from? Choose split primes indexed by i. Their Frobenius elements lie in a subgroup U fixing the coefficient data and the required roots of unity.

A unit y here may have zeros or poles only at the level places. Take an mth root r of y. Since Frobenius fixes y, it moves r by an mth root of unity. With a fixed primitive root ξ the exponent bᵢ(y) records that movement.

$$
\phi_i(r)/r=\xi^{b_i(y)}
$$

The Lean file writes the units additively, so this quotient appears as a difference. Replacing r by r times an mth root of unity changes nothing because Frobenius fixes that multiplier. The exponent is determined modulo m.

Even when there are infinitely many units, their group in the fixed number field is finitely generated. A version of Dirichlet’s unit theorem supplies independent logarithmic measurements indexed by orbits of level and infinite places. It includes an extra integer coordinate. That count of measurements will control the size calculation in chapter 270.

Still assumed are the large level conditions, root choices and the arithmetic behind the unit theorem. The next chapter specifies exactly which readings those weights constrain.

## 269 · Does passing the unit tests suffice?

The count first includes a witness f for local triviality. At every place x in the designated set, f(x) specifies a change of origin. A trivialised cocycle is a pair (f,z) obeying the following rule, together with continuity and inertia conditions.

$$
\rho(g)f(x)=f(gx)+z(g)
$$

If g fixes x, the right rearrangement says z(g) is the coboundary of f(x) there. The same z must work everywhere. If all selected tame values vanish then z vanishes on U. This leaves open its values outside U and the choice of f.

Write aᵢ for the value at tame generator i. Every unit gives a test. The actual sum includes all cosets g of U. Moving the unit forward requires moving the reading back.

$$
\sum_{i,g}b_i(gy)\,\rho(g^{-1})a_i=0
$$

The converse in the source has a specific form. In a totally complex fixed field, take scalar weights wᵢ,g satisfying the unit equations with the transported readings replaced by wᵢ,g. For any chosen vector a in the coefficient module the proof constructs a pair with readings equal to the following sums.

$$
a_i=\sum_g\rho(g)(w_{i,g}a)
$$

This realizes a family of compatible assignments. It would take an extra argument to claim every arbitrary vector list could be lifted. The next count tracks the image explicitly.

Still assumed are the hypotheses on the split places and the field and the underlying reciprocity results. The single equation in the example shows just one of the possible tests.

## 270 · Why does counting force a lift?

Suppose a coefficient module B contains A and has quotient C. A pair for B gives one for C by reduction. For each reachable pair downstairs, subtract one lift. The other choices then correspond to pairs for A. If their number is a and the image has size r, the number upstairs is exactly ar.

$$
b=ar\le ac\le AC
$$

Here c counts all target pairs and A,C in the inequality denote the numerical ceilings for the two end counts. If b reaches the last ceiling and the counts are positive, there is no room for a missing target. Equality of the two end counts with their own ceilings alone does not give this.

Where do the ceilings come from? For a module V killed by ℓ with a suitable equivariant splitting, the proof counts the same finite data two ways. On one side appear maps on units that kill torsion and an image of tame readings. On the other appear all corresponding maps and the kernel of the unit tests. The size of the coboundary image occurs in both products. Inclusion gives the upper bound. The converse in chapter 269 helps give equality with additional hypotheses.

$$
1\le\#\{\text{pairs}\}\le |V|^{k+1}
$$

Here k counts the chosen split primes. To go beyond the splitting case the proof works over a subgroup controlling the ℓ-part of the finite quotient. Equality forces lifting there. A transfer back to the full group uses an index prime to ℓ. Finally a filtration by layers killed by ℓ gives the upper bound for prime-power torsion.

Still assumed are the centrality, root detection and injectivity conditions in the final counting theorem, together with the representation-theoretic inputs. The Lean model checks the inference from an attained ceiling.

## 271 · How can more errors mean more equations?

Let Z be the allowed global cocycles before opening extra primes. Allow ramification at k chosen primes and call the larger group Z′. Evaluate at their tame generators to obtain a list in Mᵏ. Every old cocycle gives the zero list. A large old group thus leaves fewer distinct lists for a fixed size of Z′.

A character on a finite additive group takes values in rational numbers modulo one. A tuple of characters νᵢ is an equation if it sums to zero on every attainable list. Such equations form the annihilator F of the image.

$$
|F|\,|\operatorname{im}(\mathrm{ev})|=|M|^k
$$

For instance, over three residues, the lists (u,u) allow every equation with coefficients (a,−a). If every pair becomes possible only the zero equation survives. What matters is independence of the readings.

The proof combines this identity with chapter 270. For S the old local places, r₂ the number of infinite places in the totally complex case, and Aᵥ the allowed local cocycles, the resulting count is

$$
|Z|\,|M|^{|S|+r_2}\le |F|\,|M|\prod_{v\in S}|A_v|.
$$

The list F depends on the selected primes. Chapter 272 explains how to turn its equations into objects that can test other primes too.

Still assumed are finite coefficients, allowed local spaces containing coboundaries, the split prime data and the preceding bound on trivialised pairs.

## 272 · How can an equation follow us to a new prime?

An equation on one list of primes does not automatically know what to do at a new prime. The construction chooses its original primes so their Frobenius elements encode a finite quotient. It then turns the coefficient list ν into a function y on the Galois group.

On U, y is additive under multiplication of group elements. It is extended by zero elsewhere. Conjugating an input also changes the character by a cyclotomic factor and an inverse action. The proof establishes these laws using cocycles with three prescribed contributions. In the simplest case φᵢ acts like φⱼφₖ on the relevant roots. The three contributions are a, −a and −a at i, j and k, adding contributions when indices coincide. Their weighted sum vanishes, forcing νᵢ(a) = νⱼ(a) + νₖ(a).

$$
y(gh)=y(g)+y(h)\qquad(g,h\in U)
$$

One subtlety matters for counting. The choice of Frobenius in the indicated coset is guaranteed for indices represented in U. For a general index i the proof compares i, the coset of its Frobenius, and the identity. This recovers the original coefficient even in the missing case.

$$
y(\phi_i)=\nu_i
$$

Recovery makes the assignment injective. Thus chapter 271 can replace |F| by the size of the relation space D off some finite exceptional set T. The new relation pairs Frobenius readings with tame values at any distinct eligible split primes outside T. The original primes lie inside T, so this last rule alone could never prove recovery.

Still assumed are the prime choice and the central element hypotheses of the counting theorem. D encodes the properties needed from dual cocycles. The proof need not reconstruct all global dual cocycles.

## 273 · What survives reduction modulo ℓ?

A related argument will help choose test primes for the denominator estimate. This branch counts distinct reductions of the relations themselves. It has different hypotheses from the central case used in chapter 272.

For two characters differing by ℓ times another character, any point killed by ℓ gives identical readings. In additive notation,

$$
(\chi-\chi')(a)=\eta(\ell a)=0.
$$

The proof can therefore test reduced characters on the ℓ-torsion. Under the special assumptions here that torsion has size ℓ. The argument adds two primes and accounts for a cost of three powers in the count. At least four infinite places leave a gain of one. With k the number of local primes away from ℓ, for a suitable T this gives

$$
|\operatorname{red}_\ell D_T|\ge\ell^{k+1}.
$$

Where will such tests matter? An even class here is a cocycle invariant under complex conjugation, with a specified cyclotomic action and local restrictions. The source tests values in its coefficient group by additive maps into the cyclic group of order ℓᵛ. All these maps respect the relevant scalar action. Characters separate points, so vanishing under every such test forces a value to vanish.

The prime triangle used later asks for a Frobenius reading equal to twice a chosen test value. Doubling may lose information at ℓ = 2. Keep that factor visible. We return now to the main count.

Still assumed are the character and local conditions in the reduction theorem. The existence of a prime triangle and the use of these tests in the denominator proof are separate steps.

## 274 · Which costs cancel when we impose the ties?

Take the local places of the datum and add the tied primes and their conjugates, except for the first pair. Its slope is zero, so chapter 267 already ensures the required absence of ramification there. Let d count the resulting local places plus the infinite places. Use λ for the coefficient length and Z for the global cocycles with the allowed local restrictions. Each restriction may have its own global witness. Vanishing at the normalizing element is imposed on the tied group X.

The count in chapter 272 becomes a length inequality. Multiplication of finite sizes becomes addition of lengths over the same coefficient ring. Write D for the dual relation space and L for the sum of local lengths.

$$
\operatorname{len}Z+d\lambda\le \operatorname{len}D+\lambda+L
$$

Chapter 267 pays at most λ at each new place. The old places contribute a possible excess P, the places term. Together the bounds give L ≤ dλ + P. Meanwhile evaluation at the scalar element of chapter 259 maps Z onto M because coboundaries realize every value. The normalized tied group X lies in its kernel.

$$
\lambda+\operatorname{len}X\le \operatorname{len}Z
$$

Insert both estimates and cancel the common finite quantity (d + 1)λ. The result is the first half of our goal.

$$
\operatorname{len}X\le\operatorname{len}D+P
$$

Still assumed are the old local estimates and the reduction and divisibility hypotheses. The theorem supplies some choices of places above the local primes and some exceptional set. The next bound must work for those choices.

## 275 · Why look in a mirror?

Suppose a tied error z is exceptionally hard to remove. At every eligible new prime its two Frobenius readings, one on the inverse conjugate, can be copied by the two tame readings of a single cocycle allowed to ramify at that new pair. The copying cocycle may change with the prime. Using two unrelated witnesses at the two places would weaken the hypothesis.

Take any dual relation y from chapter 274. Choose the new pair outside the exceptional set with both Frobenius elements in U. Apply the zero-sum law using the copying cocycle and a common tame multiplier for both places. The inverse contributes a minus sign because the conjugate Frobenius acts trivially at this precision. This suggests comparing a reading with its reflected partner. Write c for conjugation, t for a coefficient and h,k for inputs in the subgroup H used for the scalar argument.

$$
\begin{aligned}\Psi_t(h,k)={}&y(k)(t z(h))\\&-y(h^c)(t z(k^c)).\end{aligned}
$$

The first prime lets us shift h by its tame generator without changing the diagonal reading. This puts the target in the right region for choosing a new Frobenius. Local constancy preserves the value there, and the paired test gives Ψₜ(h,h) = 0. Expanding the diagonal at a product then gives antisymmetry.

$$
\Psi_t(h,k)+\Psi_t(k,h)=0
$$

Antisymmetry still allows a nonzero off-diagonal entry. Conjugate one input by the normalizing element γ from chapter 259 and rescale the test coefficient. The swapped term stays the same while the first term gains ζ² in its coefficient. Subtract the original equation.

$$
\Psi_{(\zeta^2-1)t}(h,k)=0
$$

Since ζ² − 1 is a unit, this covers every coefficient. This is where the stronger unit assumption pays for itself.

Still assumed are the simultaneous paired copying condition at every eligible new prime and the scalar properties on H. Chapter 276 uses the result for a cocycle with a unit coordinate.

## 276 · What if no new prime exposes the error?

Suppose one value of z has a unit coordinate. Normalization gives a unit coordinate among the values z(h) with h in H. Their span is stable under the representation. The datum requires the action matrices to span all matrices, so we can move that coordinate to any position and obtain all of M. For each dual relation y try to define a linear map η on these vectors by the rule

$$
\eta_y(z(h))=y(h^c).
$$

A spanning list may have many dependencies. Why should this work? If a linear combination of the z(h) vanishes, test the corresponding combination of characters against every scalar multiple of each reflected spanning vector. The mirror identity moves each coefficient back to its z(h). The resulting test is zero. The characters are additive, so we need those scalar multiples. The reflected vectors span too, so the combination of characters vanishes.

The map respects the required conjugate dual action. If it is zero, y vanishes on H, and the separate detection lemma forces y to vanish everywhere. Thus y ↦ ηᵧ is injective. The global term G from chapter 260 bounds the length of the space of such maps.

$$
\operatorname{len}D\le G,\qquad\operatorname{len}X\le G+P
$$

Here the order of choices matters again. Chapter 274 supplies some local choices and exceptional set. The mirror estimate works for every such choice, so the bounds can be combined. The inequality is conditional on one unit-bearing z passing every new-prime test.

Read this backwards. If the tied group is too large and we have such a unit coordinate, some new prime must defeat the copying condition. Chapter 277 begins the machinery that turns this alternative into a construction.

Still assumed are the datum hypotheses. The construction still has to handle all precisions and systems at once.
