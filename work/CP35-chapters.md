## 335 · Why are there two ways to measure smallness?

Chapter 327 needed a precise bargain. A lift had to look constant through A terms in a local variable. The proof was allowed to multiply it by a power of p. If those were the same kind of precision, the bargain would be easy.

Consider the series p⁴ + t⁶. Its constant coefficient is small in the p-adic sense. Its order in t is zero. If we remove the constant, the order jumps to six. Multiplying the original series by another power of p never does that in a field of coefficients.

$$
\operatorname{ord}_t(p^4+t^6)=0
$$

This is the difficulty behind chapter 318. A lattice records denominators in p. A second set of coordinates measures orders at a special point, where a period t vanishes. We want a common family of vectors that we can use with both measurements. A frame is such a family with precise spanning and divisibility properties.

Follow the construction in three parts. Chapters 336–342 find the orders, called jumps when they describe the weights of a representation. Chapters 343–348 build a ring of coordinates and show how to recognize constants. Chapters 349–356 build the frame and return to the lift. For the shorter route to the vanishing of the pairing in chapter 324, follow chapters 345 and 346.

Still assumed are the local representation and the desired weight bounds. We are checking how those inputs give the tools used in the last reading.

## 336 · Which constants survive completion?

Start with the p-adic numbers, adjoin all algebraic roots and then include limits of Cauchy sequences. The result is called Cₚ. A group J of symmetries acts on the algebraic numbers and preserves distances, so it acts on the limits too. Could the limits introduce a fixed point we cannot approximate by fixed algebraic numbers?

Ax’s theorem says no. The bar on the right below means closure. The superscript J means fixed by every member of J.

$$
\mathbf C_p^J=\overline{(\overline{\mathbf Q}_p)^J}
$$

Suppose a fixed x stays at least ε away from every fixed algebraic number. A set with one member preserved by J then stays at least ε away. The proof extends the estimate to finite sets preserved as a whole. This is a real change of quantifier. The group may permute the points.

For at most 2ᵏ⁺¹ distinct points take the subset T at the same distance from x as a chosen point. The group permutes T. The roots of the following polynomial give another preserved set with at most 2ᵏ distinct points.

$$
\sum_{u\in T}(X-u)^{2^k}
$$

Apply the earlier bound to those roots, then estimate the value at x from its factors and from the sum. The leading coefficient is the size of T and its p-adic norm enters the loss. The proof chooses radii that stay at least ε/16 through every step. But we can approximate x more closely by an algebraic number and take all its conjugates. That contradicts the finite-set bound.

When J is open, the fixed algebraic field is finite over the p-adic numbers and already closed. A number fixed near the identity is therefore algebraic. Without openness the closure in the formula matters.

Still assumed are the extension of the action by isometries, the fixed-field correspondence and completeness of finite extensions.

## 337 · What does evaluation forget?

The ring A_inf from chapter 318 keeps track of compatible p-th roots. First record a sequence in the integers of Cₚ modulo p, with each entry the p-th power of the next. This is an element of the tilt. Witt vectors over the tilt restore arithmetic with powers of p. A bracket [x] gives the multiplicative lift of x to the Witt ring.

The map θ evaluates in the ordinary integers of Cₚ. Frobenius φ sends [x] to [xᵖ]. Pick a compatible sequence ε of p-power roots of unity beginning with 1 and a primitive p-th root. Set w = [ε¹ᐟᵖ].

$$
\begin{gathered}\tau=w-1,\quad\mu=w^p-1\\ \xi=1+w+\cdots+w^{p-1}\\ \xi\tau=\mu=\varphi(\tau)\end{gathered}
$$

Under θ, w becomes a primitive p-th root. So θ kills ξ but keeps τ nonzero. One tempting shortcut would be to use θτ ≠ 0 to deduce that p cannot divide τ. But p itself has nonzero image. The proof reduces τ modulo p first. If that reduction were zero, the chosen root in the tilt would equal 1 and so θτ would vanish. Separately, every element killed by θ is a multiple of ξ. This last statement needs the structure of the ring. The geometric sum alone gives only one direction.

Which evaluations vanish matters. Vanishing after every nonnegative iterate of Frobenius forces divisibility by μ. If the tests start at one, apply the first assertion to φx, use μ = φτ and undo the bijection φ.

$$
\begin{gathered}(\forall j\ge0,\ \theta(\varphi^j x)=0)\\ \Longrightarrow\mu\mid x\\[4pt](\forall j\ge1,\ \theta(\varphi^j x)=0)\\ \Longrightarrow\tau\mid x\end{gathered}
$$

Take x = τ. It passes every positive test but fails at zero. It cannot be divisible by μ because θ kills μ. This is why the proof keeps several similar looking factors.

Still assumed are the Witt vector operations and the basic facts about complete valuation rings. The argument about all iterates uses separation to rule out a nonzero coefficient divisible by every power of a nonunit.

## 338 · Why introduce the fraction ξ/p?

The proof wants to turn a factor of ξ into a factor of p while keeping track of integrality. Adjoin a variable X with pX = ξ and take limits in powers of p. This gives A_max. A separate argument checks that multiplying by p stays injective there. Only then is it safe to regard A_max as sitting inside the ring obtained by inverting p.

$$
\begin{gathered}B^+=A_{\max}[1/p]\\ B_{\max}=B^+[1/\mu]\\ B_{\rm dR}^+=\widehat{B^+}_{\,(\xi)}\end{gathered}
$$

The last two lines describe two routes out of B⁺. One allows powers of μ downstairs and retains Frobenius. The other takes limits in powers of ξ. In the latter ring every nonzero element is a power of ξ times a unit. This is where order becomes a precise measurement.

Here is the gain from the relation pX = ξ. Let V be a subset of the image of A_max inside B⁺. Fix u in A_inf and a natural number n. Assume that for every v in V we can find another member w satisfying

$$
\xi^n v=u\varphi(w).
$$

The proof approximates pⁿ⁺¹v by elements of A_inf. It starts an induction with an error divisible by τⁿ⁺¹. Use the approximation for w and apply Frobenius. Each τ brings a ξ along because φτ = ξτ. Matching the equation spends n copies of ξ. One remains, and ξ = pX improves the error by a power of p.

Completeness turns these approximations into exact membership of pⁿ⁺¹v in the image of A_inf. The witness w may change at each step. That is why the premise concerns every member of V.

Still assumed are the divisibility and completeness lemmas for A_inf. Cancelling ξ in B⁺ alone would not justify returning to the smaller ring.

## 339 · How does a period record a weight?

A period is an element of a larger ring with a useful transformation law. For a group element g let χ(g) describe how g acts on the compatible roots of unity. We want a variable t on which the action is exactly multiplication by χ(g).

The candidate μ gets the rule right through first order. The difference gμ − χ(g)μ is divisible by μ². The source corrects the candidate by solving an equation in A_max. Write φξ = pu with u a unit, and pu − p = μw.

$$
\begin{gathered}c-pu^2\varphi(c)=w\\ t=\mu(p+\mu c)\end{gathered}
$$

Successive corrections converge because of the p in the first equation. Substitution gives φt = pt. For the other law put d = gt − χ(g)t. The first-order congruence gives μ² dividing d. Each application of Frobenius contributes two factors of p from μ², while φd = pd uses only one. Thus d is divisible by arbitrarily high powers of p and must vanish. In the completed de Rham ring t differs from ξ by a unit, so it measures the same order.

$$
\begin{gathered}g(t^n)=\chi(g)^n t^n\\ F^n=t^n B_{\rm dR}^+\end{gathered}
$$

This explains the integer weights. Pulling out a power of t changes how the remaining coefficient must transform. Negative powers live in the fraction field B_dR and describe poles.

A second result solves two requirements on one y in B_max. Prescribe φy − y and prescribe y up to an element of B_dR⁺. First match the required pole terms, then repair the Frobenius difference with an element having no pole. Chapter 347 identifies the ambiguity left by these two tests.

Still assumed are the convergent correction argument in A_max and the embeddings of the period rings. The finite twist in chapter 324 has a separate argument in chapter 346.

## 340 · When is an almost fixed reading a constant?

In chapter 319 the proof went from a statement about every difference gx − x to one constant a working for all g. Here is the precise step. Let K be the algebraic field fixed by the open image of the group Γ. Let S be a B_dR⁺ submodule of B_dR, for example the terms of order at least three.

$$
\begin{gathered}(\forall g\in\Gamma,\ gx-x\in S)\\ \Longrightarrow\exists a\in K,\ x-a\in S\end{gathered}
$$

Suppose every a fails. Factor each nonzero difference x − a as tⁿu with u a unit. Then gx − x equals tⁿ times the bracket below. If the bracket were a unit for even one g, closure of S under multiplication by integral elements would put tⁿu in S.

$$
\chi(g)^n g(u)-u
$$

So every bracket has zero residue. The residue of u is nonzero and transforms with weight −n. Tate’s vanishing theorem rules this out unless n = 0. Ax’s theorem now places that residue in K.

Apply the conclusion first at a = 0. We learn that x is a unit with residue b in K. Apply it again at a = b. It would say x − b is a unit too, even though it has zero residue. This contradiction produces the constant.

Why trust the vanishing step? In the global character calculation the normalized trace of a difference γw − w is zero. A uniform trace bound keeps these differences away from 1. A nonzero twisted invariant y would make products yw such differences for suitable γ. Approximating 1/y via chapter 336 would then violate the bound. The source also reduces the near-identity version to that calculation.

Still assumed are the trace estimates and the open-image hypothesis. The constant can depend on the reading. The statement does not choose one constant for all readings at once.

## 341 · Can different weights imitate each other?

A form takes a vector to a number in Cₚ. A coefficient embedding γ specifies how scalars are read. For a form of weight u the rule near the identity is

$$
f(\rho(g)x)=\chi(g)^{-u}g(f(x)).
$$

Suppose f is a Cₚ-linear combination of known forms fᵢ with weights kᵢ. Keep an independent subfamily spanning the same space. Its coefficients cᵢ are now unique. Compute f on a transformed vector in two ways, once using its own rule and once using the rules of the selected forms.

$$
\chi(g)^{k_i-u}g(c_i)=c_i
$$

The selection is essential. If the list includes two copies of the same form, changing one coefficient and compensating with the other leaves the sum unchanged. With independence we can equate each coefficient.

Chapter 340 forces the coefficient to vanish when the weights differ. When the weights agree, chapter 336 makes it algebraic. Thus the space at weight u is already spanned over the algebraic numbers by the selected forms of weight u.

Its dimension over that smaller field is the multiplicity of u. A jump occurring three times has three independent directions. A set recording only allowed weights loses that information, which chapter 332 needed for the length estimate.

Still assumed are finite generation and an open image in the local Galois group. The argument compares actions sufficiently close to the identity.

## 342 · How do the weights emerge from a matrix?

Take an invertible matrix U of periods whose columns are invariant under the combined action on vectors and scalars. Try to pull a power of t out of each column, leaving an integral matrix W. We need W to remain invertible after evaluating at t = 0. Merely choosing the largest power possible for each original column can fail.

$$
\begin{pmatrix}1&1\\0&t\end{pmatrix}
$$

Neither column has a common factor t, but their residues agree. Subtracting the first column from the second exposes t. Dividing the second column by it leaves the identity. This example exhibits orders zero and one. To interpret orders as weights we also need the invariant action.

The proof allows a change of columns Y with algebraic integral entries, fixed under the specified action and of determinant one. Among the allowed decompositions choose one minimizing divisibility of det W by t.

$$
UY=W\,\operatorname{diag}(t^{k_i})
$$

If W has singular reduction, its reduced kernel is stable under the twisted action. Take a nonzero relation using as few columns as possible. Divide by a coefficient of largest p-adic norm. This sets that coefficient to one while keeping all the others integral. The same weight argument as in chapter 341 forces its support onto a single weight and gives fixed algebraic coefficients. Restricting to one weight makes the column operation compatible with the displayed diagonal matrix. Dividing the new column by t contradicts minimality.

The inverse of the resulting residue matrix gives the forms as rows. Their weights count up to the rank. The sign convention is worth tracking. Twisting the action by χᶜ moves u to u − c. A perfect pairing with character χᶜ sends the opposite weight to −u − c. This accounts for the minus one in chapter 333 when c = 1.

Still assumed are the invariant columns, obtained in the application from potential crystallinity, and the minimal-support lemma for a stable subspace.

## 343 · What is a chart doing here?

We have a huge ring and an evaluation θ. A chart chooses one variable z and a manageable coefficient ring Λ inside it. Here Λ is the Witt ring of a finite field with pᶠ elements. The power series ring S = Λ⟦z⟧ embeds into A_inf. Its special series E is ξ times a unit, so E and ξ give the same divisibility test in A_inf.

$$
\begin{gathered}E=z^e V+p,\quad V\text{ a unit}\\ E_n=\varphi^n(E)=z^{ep^n}\varphi^n(V)+p\end{gathered}
$$

Weierstrass division lets us replace any series in S modulo Eₙ by a unique polynomial of degree strictly below epⁿ. For example, when V = 1 each block of epⁿ powers of z can be replaced by −p. The same degree bound holds for general V by the division theorem.

To recognize divisibility in the larger ring, move backwards n times under Frobenius before evaluating.

$$
E_n\mid x\iff\theta(\varphi^{-n}x)=0
$$

Why backwards? We want to send Eₙ back to E. The direction changes the conclusion dramatically. In chapter 337 every forward evaluation killed μ. Here if every backward evaluation vanishes, x itself is zero. They read all the components of the reduction modulo p. Divide out p and repeat.

Still assumed are the power series division theorem and the existence of the special coordinate. Chapter 345 constructs a chart with the right group action.

## 344 · Which scalars can pass through every coordinate map?

A coordinate map G can be linear over S without respecting multiplication by every element of B⁺. Yet soon we will apply G to an equation whose coefficients lie outside S. Which coefficients are safe to move through G?

The source defines a ring called the bicommutant, written S_B here. A scalar y qualifies if for every S-linear endomorphism G of B⁺ preserving the image of A_max, and every x, we have

$$
G(yx)=yG(x).
$$

Think of projecting a polynomial onto its constant term. Multiplying by an ordinary constant commutes with projection. Multiplying by z and projecting gives zero, while projecting first and multiplying by z can give z. In this analogy the base scalars are just numbers. In the actual chart even z belongs to S, so the allowed G already commute with z.

There is a second description of the same ring. Clear a single p denominator, then approximate to any precision by polynomials in E/p with coefficients in S. Here y is in B⁺ and the error belongs to the indicated integral image.

$$
\begin{gathered}\exists m\ \forall n\ \exists s\in S[E/p]\\ p^m y-s\in p^n A_{\max}\end{gathered}
$$

The proof extends the chart coordinate that reads the coefficient of the basis element 1. It sends integral polynomial approximations into S[E/p] and fixes the commuting scalars. Conversely, on a limit of those approximations it changes the result by a multiple of every power of p in the integral image. Separation makes the change zero. The range of this coordinate already lies in the bicommutant.

The order of the quantifiers matters because increasing m with n could hide every error.

A useful cancellation rule follows from the definition. If v and vu pass every test, compare vG(ux) with vuG(x). Both equal G(vux). To conclude G(ux) = uG(x) we need multiplication by v to be injective. Here v ≠ 0 suffices because B⁺ is a domain.

Still assumed are the topological basis of A_inf over S and the extension of the coordinate maps.

## 345 · How can the value of z stay fixed while z moves?

A symmetry can fix the value θ(z), called π, without fixing z. The element z remembers a whole compatible choice of roots of π. A symmetry may preserve π while changing those roots. This distinction supplies the movements used in chapters 321 and 327.

Start with a homomorphism j from Γ to the local Galois group with open image. In its fixed field choose a uniformizer π, an element generating the maximal ideal. There is a unit v with πᵉv = −p. Lifting π and v produces the chart relation of chapter 343. Transitivity on the roots of π gives the following freedom.

$$
\forall l\in\mathbf N\ \exists g\in\Gamma',\quad gz=[\varepsilon]^l z
$$

Applying θ hides the multiplier because θ([ε]) = 1. For a given l the conditions at the successive root levels form nested nonempty closed sets in the compact Galois image. Their intersection gives one symmetry working at all those levels. The construction uses the freedom to choose g for each l. It does not demand a single symmetry doing all the jobs.

Keep two indices separate. For the chart built for this field the residue degree f and ramification index e satisfy ef = [Gₚ : j(Γ)]. By contrast the subgroup index used in the transfer argument of chapter 324 is [Γ : Γ′]. In this existence proof Γ′ is all of Γ. The general chart definition also permits a proper subgroup of index prime to p.

$$
\gcd([\Gamma:\Gamma'],p)=1
$$

Still assumed are the local field ramification and root transitivity results. The chart construction also gives E = z + p and e = 1 when the image contains inertia.

## 346 · When does a small difference identify a unique constant?

Chapter 324 constructed F(g) with a small Frobenius difference. The goal was an actual cochain with values in a finite twist T. As an additive group T is the p-adic integers modulo pᵐ. The twist specifies the group action. Extend scalars to the Witt ring of the fraction field of the tilt. Call the resulting module D.

Small has an exact meaning here. Take the Witt vectors whose coordinates all reduce to zero in the residue field of the tilt. Their multiples of 1 ⊗ 1 give a submodule S of D.

$$
\begin{gathered}\varphi d-d\in S\Rightarrow\\ \exists k\in T,\ d-1\otimes k\in S\\ 1\otimes k\in S\Rightarrow k=0\end{gathered}
$$

The first implication supplies a representative. For uniqueness subtract any two representatives and apply the second implication. The source proves existence by solving Frobenius difference equations for a small error and for a multiple of pᵐ. What remains is fixed. Reducing the auxiliary solution also gives a fixed residue, which contributes to the constant.

Apply this to each F(g). The constant is unique, so an identity up to a small error becomes an exact identity of constants. This is how the proof reads off a coboundary. A separate estimate near the identity handles continuity, under a divisibility assumption on the action of the source representation.

Still assumed are the finite twist, the action near the identity and the four moves plus residual pairing estimate from chapters 323–324. Solving φy − y alone does not prove that a cup product vanishes.

## 347 · When is a fraction already in the ring?

Chapter 339 gave a way to prescribe a Frobenius difference and the pole terms of a period y in B_max. Two solutions differ by an element fixed by Frobenius with no pole. That difference is a p-adic number. Indeed all its Frobenius iterates have no pole. This puts the difference in B⁺. Clear p denominators and use the contraction of chapter 338 to reach A_inf, where Frobenius fixes just the p-adic integers.

Now change the question. Suppose a and b lie in B_max, b is nonzero, and a/b is fixed by Galois elements near the identity. The ring may not contain 1/b. Lean therefore states the premise by cross multiplication.

$$
b\,g(a)=g(b)\,a
$$

The equality alone would place a/b in the fixed field inside B_dR by chapter 340. We need more. The proof chooses a chart for an open subgroup fixing the ratio and clears a common power of μ. It selects a chart coordinate that keeps the denominator nonzero. A divisibility result for separable algebraic elements allows that coordinate to preserve the relation. Removing powers of z and reading the constant term gives

$$
p^n a=w b,\qquad w\in W(\mathbf F_{p^f}).
$$

Since p is already invertible in B_max, w/pⁿ is an allowed quotient there. This is a descent from a bigger field to a smaller ring. The denominator b need never be a unit.

Still assumed are openness for the fixed ratio and b ≠ 0. Dropping the latter makes the cross-multiplied equation automatic even for a = 1.

## 348 · Why does a spanning condition give a fixed basis?

The crystalline condition says fixed vectors span after extending scalars to B_max. Potential crystallinity allows invariance near the identity. A basis chosen from those vectors is valuable because it gives the invariant columns needed in chapter 349.

Over a field one might simply select a maximal independent family. Over a ring this is risky. In the integers, the singleton {2} is already a maximal independent subset of {2,3}. Both numbers together span all integers, yet 2 alone misses 3.

Let xᵢ be a maximal independent family of fixed vectors. A remaining fixed vector y satisfies a relation with b nonzero.

$$
b y=\sum_i w_i x_i
$$

Apply g and compare after cross multiplication. Independence now gives the fixed-ratio condition for each coefficient separately. Chapter 347 yields wᵢ = b aᵢ inside B_max. Cancel b in the torsion-free setting to get the actual spanning relation.

$$
y=\sum_i a_i x_i
$$

The file also explains a separate descent used in the tame branch of chapter 333. Inertia consists of symmetries invisible on the residue field. If a potentially crystalline representation has trivial linear action on its periods for every inertia element in the stated test, the proof enlarges a small open group by inertia and uses descent to obtain crystallinity. A condition on the periods is what matters here.

Still assumed are admissibility for the chosen invariance condition and the module hypotheses needed for cancellation. Arbitrary generating lists over arbitrary rings do not acquire a basis by this argument.

## 349 · Why does the height double?

Choose a basis of fixed periods for a crystalline representation. Put its vectors into the columns of an invertible matrix M over B_max. We want matrix entries in B⁺, where poles in μ have to be removed. The weights lie between −a and b with a and b nonnegative. These endpoints control different matrices.

Chapter 342 separates the powers of t. The inverse matrix reverses their signs. The same weight bounds apply in the required Frobenius comparisons. Combining these facts with the pole test of chapter 347 brings both matrices below into B⁺. Write D = Eτ, a unit multiple of μ.

$$
\begin{gathered}U=D^a M,\qquad U'=D^b M^{-1}\\ UU'=D^{a+b}I\end{gathered}
$$

The height h of this period matrix is a + b. If the jumps are bounded in absolute value by j, using a = b = j gives h = 2j. The comparison between the lattices in chapter 318 used j. Chapter 356 explains where that factor of two goes.

Three more properties are needed. Choose the unit v₀ so that Dv₀ = μ. Frobenius contributes the unit v = v₀ᵃ together with a transition matrix F with entries in S_B and a left inverse over B⁺. A symmetry fixing the chart constants and θ(z) can be compensated by an integral matrix. Finally, divisibility of Uy by Eʰ survives application of the extended coordinate maps to y.

$$
\varphi(U)=vUF
$$

These conditions couple the weight bound, the symmetries and the coordinates. A matrix with only the displayed partial inverse would leave most of the construction unproved.

Still assumed are the chart condition, the crystalline hypothesis and the jump interval. Here M denotes a matrix, distinct from the module called M in chapter 318.

## 350 · Where do the integral columns come from?

Keep U and its height h. Look for integral vectors x whose multiples Eʰx can be produced using U with coefficients y in the ring S_B of chapter 344. These vectors form an S-module P.

$$
P=\{x\in A_{\inf}^d:\exists y\in S_B^d,\ Uy=E^h x\}
$$

Each x has a unique y because U has a partial inverse with a nonzero scalar. Relations over A_inf among selected x vectors agree with relations among their partners y. Coordinate maps use this agreement to bound the rank over S by d.

There is a further condition behind freeness. If zx = pb for vectors in P, primality of p and the fact that p does not divide z give x = pw component by component in A_inf. Why is w still in P? Divide its partner by p in S_B, where 1/p is available. Thus multiplication by z is injective on P modulo pP.

Together with separation, bounded rank and absence of p torsion, this permits the freeness lemma. Put a spanning list into a square matrix Q and the partners into Z, padding the list if necessary.

$$
UZ=E^h Q
$$

It still takes work to prove the columns independent. An approximation argument transfers divisibility of a row times Q to that row tested against more general solutions. If a row annihilates Q, every power of z must divide its pairing with τʰx for every x. Separation forces all those pairings to vanish. The row was zero. In particular det Q is nonzero.

Still assumed are the freeness criterion and the hypotheses on U. Chapter 351 strengthens the determinant conclusion, which is needed to remove an actual denominator.

## 351 · Why is a nonzero determinant still insufficient?

Take the equation Qx = y over the integers. For Q = diag(2,1) and y = (1,0), the determinant is nonzero. Yet the only rational solution has first coordinate 1/2. The question is whether the numerators obtained by elimination contain the denominator we need to cancel.

In chapter 350 the row test transfers divisibility by δ from a row times Q to the row paired with an eligible target y. There is a restriction. It works when p does not divide δ. For a row of the adjugate matrix, the divisor we want is det Q.

$$
\operatorname{adj}(Q)Q=(\det Q)I
$$

The source proves p does not divide det Q by contradiction. Otherwise the reduction of Q modulo p has a kernel vector. Choose one of minimal support, normalized to have a coordinate one. A symmetry fixing S carries that vector to another relation. Subtraction eliminates the normalized coordinate, so minimality forces equality.

The fixed vector can now be approximated component by component from S. The proof propagates the relation with Frobenius and tests it with separating coordinate maps. This forces every component of a product of two known nonzero determinants in the tilt to vanish. That is impossible.

Now the row test applies to the adjugate. It gives the required numerator divisibility for every target arising from the period equation. The resulting frame has partial inverses L and Z′, a Frobenius matrix B over S and, for each permitted g, an integral action matrix G.

$$
\begin{gathered}QL=\tau^h I,\quad Z'Z=E^h I\\ \varphi Q=vQB,\quad gZ=ZG\end{gathered}
$$

Still assumed are the period matrix conditions and chart approximation theorem. Being nonzero modulo p is weaker than being a unit in A_inf. The row test supplies the extra divisibility.

## 352 · Which level sees a zero?

The frame still has to respect the order tests used in chapter 319. At level a, send r in A_inf to B_dR by applying inverse Frobenius a times first. Write this map as ιₐ. Chapter 343 identified the kernel after evaluation. In the language of orders that says

$$
\iota_a(r)\in F^1\iff E_a\mid r.
$$

At the matching level ιₐ(Eₐ) is E and has order one. At every other level Eₐ has order zero. Indeed, for a < b, Eₐ divides φᵇτ while Eᵦ does not. Both divisors are prime, so they cannot divide each other. This is what lets one factor adjust the order at just one level.

The coefficient field at level a is generated over the local fixed field by S_B and ιₐ(S). For vᵢ from that field and any B_dR⁺ submodule W, an S-linear map f from A_inf to S preserves the following test.

$$
\begin{gathered}\sum_i\iota_a(r_i)v_i\in W\\ \Longrightarrow\sum_i\iota_a(f(r_i))v_i\in W\end{gathered}
$$

The scope matters. The map f acts on the coefficients rᵢ. It has no declared action on arbitrary elements of B_dR. The proof clears a common denominator of the vᵢ and uses the chart structure to preserve the relation. This is how the coordinate arguments reach order tests.

There is also a bound on the derivative used to control ramification in chapter 321. Take zᵉ minus its remainder modulo E. This gives a monic polynomial P of degree e. In the integers of Cₚ the source proves θ(P′(z)) divides pᵐ. For e = 1 the derivative is 1 and m = 0. For e > 1 choose m = vₚ(e) + 1. If the reverse divisibility held, uniqueness of remainders would force pᵐ to divide the leading coefficient e of P′. That contradicts the choice of m. Divisibility in this valuation ring is totally ordered, giving the claimed direction.

Still assumed are the chart conditions, prime divisors, Weierstrass division and the specified value field.

## 353 · Where does the exponent 4δ come from?

The radius lemma links the p-adic cost in chapter 335 to precision in E. Set N = pˡ and require 3e ≤ N. Use the frame relation gZ = ZG with a symmetry moving z to [ε]z. The proof first chooses a constant matrix normalizing Z to the identity modulo z. The controlled movement of Z then gives a power series expansion after l Frobenius steps in the variable zᴺ/p².

Why does the expansion work despite divisions by p? In the step from coefficient n to n + 1 the proof needs vₚ(n + 1) + 1 powers of p. Put dₙ = n − vₚ(n!). The factorial counts the cumulative valuation as in chapter 332. The exponents balance because

$$
d_n+2=d_{n+1}+v_p(n+1)+1.
$$

Lean uses natural subtraction here. If the factorial valuation exceeded its argument, that subtraction would stop at zero and ordinary cancellation could fail. The bounds vₚ(n!) ≤ n and vₚ((n + 1)!) ≤ n + 1 keep both subtractions exact.

For a chosen nonnegative b this yields a factorization. C is fixed by symmetries fixing Λ. V and V⁻¹ arise by evaluating mutually inverse power series matrices over S. This extra information makes the next estimate possible. Invertibility over A_max alone would not supply the series.

$$
\varphi^l(Z)=E_l^b\, C V
$$

Request accuracy modulo Eᴬ. Choose δ with eA ≤ Nδ. Truncating a series in zᴺ/p² after δ terms costs p^(2δ) to clear the denominators. The remaining tail contains z^(Nδ). Since E is a unit multiple of ξ and ξ = pX in A_max, the relation E = zᵉ times a unit plus p makes zᵉ a multiple of p there. The numerical condition eA ≤ Nδ therefore makes the tail divisible by pᴬ, which allows a coordinate projection to recover an approximation in S modulo Eᴬ.

Apply the approximation twice, to V⁻¹ and to V. Write q = p^(2δ). This produces matrices M and M′ over S satisfying the following congruences modulo Eᴬ.

$$
\begin{gathered}M\equiv qV^{-1},\quad M'\equiv qV\\ VM\equiv qI,\quad V(q^2I-MM')\equiv0\end{gathered}
$$

Call a column good if applying V gives natural-number entries modulo Eᴬ. Both M and the residual matrix q²I − MM′ have good columns. Reassemble any vector x over S exactly.

$$
q^2x=(q^2I-MM')x+M(M'x)
$$

So p^(4δ)x belongs to the S-span of good columns. It may take several such columns. Their span can be larger than the set itself. Chapter 356 shows why this precise conclusion suffices.

Still assumed are the three relations on Z, the special symmetry and the numerical bounds. The exponent is sufficient. The argument makes no claim of optimality.

## 354 · Why are there letters on a circle?

A coefficient ring comes with a root of unity ζ whose q-th power is one, where q = pᶠ − 1. A letter i is a nonzero element of the residue field with pᶠ elements. Write ω(i) for its multiplicative lift. Let Z denote the operator that multiplies the lattice factor by ζ.

To keep only the part where Z acts like ω(i), first rescale Z by the inverse of ω(i). Average the first q powers of this new operator.

$$
P_i=\frac1q\sum_{n=0}^{q-1}(\omega(i)^{-1}Z)^n
$$

On a matching vector every term acts as the identity. On another letter the geometric sum vanishes. Division by q is allowed over the p-adic integers because q is one less than a power of p. Summing over all letters returns the original vector, by cancellation of the nontrivial characters. Some of the projectors can be zero.

Frobenius moves the label from i to iᵖ. This permutation splits the letters into cycles. Following a cycle backwards by a steps tells us which earlier letter supplies the jumps used at level a. The cycles can have different lengths. The spacing test in chapter 329 works on each orbit, including visits that wrap around.

Still assumed are the chart, the coefficient root and the lattice with its prescribed sets of allowed jumps. The definition does not require a distinct nonzero component for every letter.

## 355 · Which vectors belong to the Kisin module?

Return to chapter 318. Start with the A_inf-span T of the given lattice in the ambient Witt module. To define the larger-coordinate module M, first allow denominators that are powers of τ. Then require all positive Frobenius readings to have no pole, for every allowed equivariant form λ.

$$
\begin{gathered}\exists m\ge0,\ \tau^m x\in T\\ \forall n\ge1\ \forall\lambda,\quad\lambda(\varphi^n x)\in F^0\end{gathered}
$$

The power m can depend on x. One denominator must clear the whole vector. The tests begin at one. Chapter 337 shows how including zero can change a divisibility condition.

For N, the Kisin module over S, impose a different test at level zero. The unshifted values must belong to the field of chapter 352. Field membership allows poles.

$$
N=\{x\in M:\forall\lambda,\ \lambda(x)\in\mathcal K_0\}
$$

To get the localized version used in chapter 321, first permit a finite product of shifted factors Eₐ to carry the vector into M. Then impose the value field test. This is why the depth argument names its domain so carefully.

Where does the count in chapter 320 come from? At letter i a form of type u has order at least −u on the projected lattice. Multiply the reading by tᵘ and take its residue. The resulting leading terms are Hodge–Tate forms of weight u. Choose a basis of these leading terms from the forms. The coordinates of any other leading term in that basis are unique. All have the same weight, so acting by Γ′ leaves the coordinates fixed. They lift to fixed algebraic constants. Subtracting the corresponding combination of forms preserves equivariance and cancels the leading term. The difference has type u − 1. The required number of generators modulo that lower type is bounded by the sum of the multiplicities over embeddings belonging to i. This uses the coefficient argument of chapter 341 with invariance under the whole chart subgroup.

Still assumed are crystallinity over the chart subgroup and the allowed jump sets. The clauses defining M and N do not by themselves give a common basis.

## 356 · How does the frame pay for the long gap?

We can now reconstruct the two numerical conclusions used earlier. Let j bound the absolute values of the jumps. The matrix calculation in chapters 349–351 gives Q with integral entries and a partial inverse Q′. The actual frame vectors are its columns divided by τʲ.

$$
\begin{gathered}QQ'=\tau^{2j}I\\ R=\tau^{-j}Q\\ \tau^j R=Q,\quad RQ'=\tau^j I\end{gathered}
$$

Use the spanning proof from chapter 318 to identify M with the A_inf-span of R in the chosen coordinates. The first identity involving R places τʲM inside T. The second places τʲT inside M. The same columns span N over S. This explains the single j on both sides, even though the original product needed 2j.

Now take the level l module obtained by applying φˡ to M and requiring the value field test at zero. Under 3e ≤ pˡ and eA ≤ pˡδ the radius argument of chapter 353 gives enough good columns after scaling by p^(4δ). In frame coordinates their readings split into a fixed term and an error of order at least A. The fixed term drops out on taking a group difference.

$$
g\lambda(y)-\lambda(y)\in F^A
$$

The conclusion concerns generators y satisfying this test for every form and group element in scope. A general scaled vector lies in their S-span. Coefficients in S can move under g, so one must keep the distinction between a good generator and its arbitrary linear combination.

Chapter 327 uses these generators to extract the coefficient of degree below A. That improves a lift at the sign change. Chapters 323–324 turn the resulting safe moves into a coboundary, with the finite constants justified by chapter 346. Chapter 334 then puts the cost back into the projection bound.

Still assumed are the actual weight and gap hypotheses, the underlying local field and duality results and the global projection inputs. The calculation explains the local frame estimates used there.
