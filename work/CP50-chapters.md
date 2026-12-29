## 635 · Why ask for two conclusions at once?

At a place over p the proof wants two facts about the space V of chapter 621. It wants the action to be crystalline, and it wants a relation among operators involving Frobenius. In this argument crystallinity means that invariant periods span after extending scalars to the period ring Bₘₐₓ. A period here is a vector in the enlarged space.

$$
\operatorname{span}_{B_{\max}}\{Cz\}=B_{\max}\otimes V
$$

The plan is to construct periods Cz from classes z on reduced tests. Make the action on Cz computable by raising the coordinates of the reduced points to powers of p. At exponent zero the power is one, so the point stays put. This is how the proof will find fixed periods. At positive exponents it will move the points and compare the results.

Why does spanning suffice? Two linear operators agreeing on every Cz agree on every linear combination, even if the same vector has several expressions. First we need enough reduced classes. That is where the two root calculations from chapters 633 and 634 meet.

Still assumed are the proper charted model, a compatible place above p and the period comparison. The display is a goal. It makes no independence claim.

## 636 · How does comparison start on a chart with roots?

Write D for a complete p-torsion-free test algebra and 𝔡 for the ideal from chapter 634. On this side a space P is evaluated at D/𝔡(D), while the coefficients still use D with period scalars. The comparison asks for a bijection on cohomology. It starts with Witt vectors of a perfect algebra b because compatible maps out of W(b) lift uniquely across this reduction.

To reach that case, first allow all compatible roots of the chart coordinates. The exponents can now be nonnegative rationals with any positive denominator. After passage to the tilt the corresponding algebra b is perfect. An étale lift T maps to W(b) by κ. The proof needs agreement after p-adic completion.

$$
p^n\mid\kappa(t)\Rightarrow p^n\mid t
$$

Zeroth Witt coordinates give lifting and detection modulo p. If the image is divisible by p, the first step gives t=pu. To continue, cancel p in the target and apply the same argument to u. The target being free of p-torsion is essential. Successive corrections lift outputs to any finite precision as well.

Still assumed are the étale lift, flatness, perfectness and the Witt comparison on the tests used here. We must still remove the added roots.

## 637 · How do both root calculations remove the same choice?

On a chart let t be an invertible coordinate. A compatible root system is represented on the crystalline side by adjoining rational powers of v and imposing t=v after reduction. Before reduction, allow t−v to have divided powers. The basis separates the fractional part a of an exponent from a nonnegative integer n.

$$
\begin{gathered}v^a y_n,\quad 0\leq a<1\\ n!y_n=(t-v)^n\end{gathered}
$$

The twist multiplies v by 1+μ. For a nonzero fractional part, it multiplies vᵃ by a root factor 1+ηₐ. The divisibility calculation supplies pηₐ dividing μ. This is precisely the extra condition for the other columns in chapter 634, with q=μ.

So the fixed classes come from the base and every requested difference is attained. On p-adic tests chapter 633 supplies the analogous calculation with periodic sequences, transported to the period coefficients. Both projections therefore preserve cohomology when the action on the roots is included.

There is one extra step. Chapter 636 first compares the root spaces Y with the action forgotten. Give Y a counter recording a nonnegative number of shifts. Two copies of the resulting free object on Y × ℕ form an exact sequence ending in the free object on Y with its action. Comparison on the copies follows from the calculation without the action. Exactness transfers it to Y with the action.

Now draw a square with roots on top and without roots below. The two vertical pullbacks are invertible by the line calculations. The comparison on top includes the action, so commutativity gives the bottom comparison. Repeat for every coordinate.

Still assumed are the unit coordinates and the chosen period algebra, including p³ dividing μ and μ becoming a unit after scalar extension. These conditions hold at different stages.

## 638 · What changes when we enlarge the scalars?

The comparison has so far used tests over Aₘₐₓ. The classes we want to pull from live over a smaller complete discrete valuation ring S with uniformizer p. The proof must also check that the two ways of giving the reduced test its base-ring structure agree.

For the charted part V, write H for the cohomology over S before extending scalars. The calculation identifies the period side with a scalar extension of the following form.

$$
B_{\max}\otimes A_{\max}\otimes H
$$

The pullbacks include the images of 1⊗1⊗z. A general tensor is a sum of scalar multiples of such elements after passing through the comparison. This proves spanning. A vector assembled with new scalars need not itself be the image of one old class.

Why can the proof move scalars through cohomology? Torsion-freeness over the discrete valuation ring gives flatness. The charting argument establishes the required base change property. Finite generation of period cohomology over Bₘₐₓ in every degree is another explicit input, supplied later by the period isomorphism.

Still assumed are the compatible reductions and the base change hypotheses. The proof does not claim an integral crystalline comparison.

## 639 · Why choose a different prime ideal on each cell?

A field calculation need not detect infinitesimal differences. The proof first factors test points through a common Noetherian algebra. The ideal cutting out the special fibre contains a product of M prime ideals, each containing that same ideal. The aim is to factor locally through one of the resulting domains.

Choose a nonzero nonunit x in the coefficient integers. Arrange that x raised to M+1 divides every image of the ideal on a cell. At least one of the M prime ideals must then have all its values divisible by x.

$$
x^{M+1}\mid r_1\cdots r_M\mid x^M
$$

The display is the impossible alternative. If every prime had a bad value rᵢ, each would divide x by total comparability in a valuation ring. Their product belongs to the given ideal. Cancelling xᴹ would make x a unit.

Different cells can pick different primes. Group the cells by their choice. The indicator functions of the groups are idempotents adding to one. At any maximal ideal at least one indicator lies outside it. Inverting that indicator selects a group on which a single prime works. Killing x there lets the field calculation pass through the domain, using properness to control equality.

Still assumed are the Noetherian factorization, properness and the field-point relation. The choice of x must also satisfy p dividing some power of x.

## 640 · How does the proof arrange for x to vanish?

Suppose p divides xᴺ. The proof changes the map from the Witt ring A_inf into Aₘₐₓ by first applying a power of Frobenius. It takes the larger of N and 3. This choice kills the image of x in the divided power quotient and supplies the p³ divisibility needed in chapter 637.

The reduced base map now factors through the residue ring k. A Weil pair supplies a positive power of Frobenius fixing every element of that domain. Hence all its elements are roots of one nonzero polynomial, so the domain is finite. This exponent serves a different purpose from the earlier choice of max(N,3). The Witt lift from k provides the smaller base ring S required in chapter 638.

Use the period isomorphism of chapter 625 with these coefficients, followed by restriction to the covering charts. Call the composite J. For a crystalline class z, define Cz by requiring its J image to be the ordinary reduced pullback of z. Write Rₐ for the pullback after also raising coordinates to pᵃ.

$$
\begin{gathered}J(Cz)=R_0 z\\ J(T_{a,g}Cz)=R_a z\end{gathered}
$$

For the second equation the pᵃ power must fix k. The twisted map out of W(k) then lifts the same reduction as the original map. Uniqueness of the lift makes them equal. T combines the action on periods and on the representation. At a=0 the right sides agree, so injectivity of J shows that the periods Cz are fixed. Chapter 638 shows that they span. These two facts give crystallinity.

Still assumed are the period map, density of the charted part and the appropriate Frobenius power fixing k. The construction changes the coefficient map while keeping the same geometric input.

## 641 · Why does one call pass an empty list?

For each index i take a map uᵢ from W to Y, an integer mᵢ and an exponent aᵢ. The geometric premise says the signed sum of points after applying the corresponding Frobenius powers cancels. Equal points are grouped and their coefficients must add to zero.

$$
\sum_i m_i [F^{a_i}u_i(w)]=0
$$

Pair each exponent with a symmetry acting by the corresponding inverse power on the residue field. On a fixed generator Cz the linear Frobenius Lᵢ has the action computed in chapter 640. Pull back along uᵢ. By chapter 639 the resulting terms cancel locally, and descent gives zero. Since the generators span, the linear operator itself vanishes.

$$
\sum_i m_i\,u_i^*\circ L_i=0
$$

The theorem returns crystallinity together with this operator relation. In the application at Eigenspace line 746 the proof needs only crystallinity. It supplies an empty family. The signed sum is zero and there are no symmetries to check. The entire proof of fixed spanning periods still applies.

The application at line 674 supplies the actual geometric congruence and takes the second conclusion. Compatibility with Hecke operators and an injective pullback then yield annihilation by the Hecke polynomial at the coefficient prime. Chapter 631 uses crystallinity separately in the argument about weight jumps.

Still assumed are the congruence and Weil pair conditions for the second application and the eigenquotient hypotheses. An annihilating polynomial need not be the characteristic polynomial.

## 642 · How large must the residue field be?

The twisting argument has data for finitely many representations. Beyond some coefficient ring every larger ring carries all the data. Another step wants the residue field to be large compared with the ramification index, the valuation of ℓ in that ring.

$$
\#k_O>c\,v_O(\ell)+1
$$

Merely enlarging O could also raise the right side. Start at a field of degree d. Adjoin a primitive root of unity of order ℓᵏ−1. Its order is prime to ℓ, so its distinct powers stay distinct after reduction. The degree of the extension is at most k, giving the following sufficient test.

$$
\ell^k-1>cdk+1
$$

The exponential eventually wins. The proof only needs a suitable enlargement beyond any prescribed starting point. Lean calls this frequently. It combines that with eventually, meaning that every sufficiently large ring carries the data. Two frequently true conditions alone could hold on disjoint sets.

Still assumed are the local degree and reduction bounds. This is a return to the coefficient choices for Selmer groups, a separate input from crystalline comparison.

## 643 · Why repair the characters of the wrong parity?

Fix N and a positive exponent e. For each character ψ the relevant Bernoulli sum is an eigenvalue up to scaling. A sum can vanish by parity. If even one such character occurs, the uncorrected determinant is zero, useless as a size bound.

The proof clears denominators to obtain integers b(t) from the Bernoulli polynomial. It forms a matrix indexed by invertible residues, with entries depending on the ratio of column to row. The character eigenvalues become

$$
2\sum_t\psi(t)b(t)+(-1)^e+\psi(-1).
$$

For the desired parity the last two terms cancel, preserving the sum up to the factor two. For the other parity the sum vanishes and the correction is ±2. Thus no eigenvalue vanishes. A bound on the Bernoulli polynomial controls the determinant, and extra factors accommodate the allowed choices of c.

Voronoi’s congruence connects this determinant construction to a sum involving the integer part of ca/(Nm). The proof works modulo m² before dividing out m. For each eligible c and ψ it obtains one multiplier valid for every allowed m. The final integer X is nonzero and independent of those m.

Still assumed are the stated parity, coprimality and positive exponent conditions. The later bound uses a separate class-number argument at e=0.

## 644 · What does the word derivative mean here?

Take an ℓⁿ-th root y of each Jacobi quotient at the relevant level. For the chosen γ and a varying symmetry g the ratio below is an ℓⁿ-th root of unity. Record its exponent t relative to the chosen primitive root ζ.

$$
\gamma(y)/(g\gamma g^{-1})(y)=\zeta^t
$$

The Lean code writes the group of nonzero elements additively. Subtraction in that group is division here. Multiplying by ℓⁿ means taking a power. This explains why the equation saying that a difference is killed is the right test for obtaining an exponent.

The derivative is a weighted sum of translates. At each auxiliary prime q, translate the argument by fractions u/q and weight the terms by the chosen additive labels, with a possible constant offset. Compose these finite operators and then sum against aᵉψ(a). With no auxiliary primes the product of operators is the identity and the character sum remains.

Applied to t as the root varies, this produces a function κ(S) of g for each subset S. The proof checks the twisted addition law, local constancy, vanishing at γ and restrictions on inertia. The final ingredient must relate different subsets.

Still assumed are the Jacobi family, prime congruences and the chosen roots. The derivative notation describes finite group operations.

## 645 · How can adding a prime move a reading to inertia?

At a prime q outside S but in the chosen finite set, take a Frobenius element φ. The proof finds an inertia element τ at the same place with

$$
\kappa_{S\cup\{q\}}(\tau)=\kappa_S(\varphi).
$$

The two arguments differ, and so do the two cocycles. The assertion is an existence statement about τ. Choose a unit with additive label one, then choose inertia with the prescribed inverse action. A telescoping calculation compares the exponents after translating. Roots of unity with order prime to the residue characteristic remain distinguishable there.

A separate descent in the caller uses these relations and its local hypotheses to show that the empty-set cocycle kills inertia at the distinguished place. The construction in chapter 644 was designed to convert precisely that fact into vanishing of a scalar times the weighted sum.

The caller checks that this scalar is a unit before cancelling. The congruence of chapter 643 now gives divisibility of a multiple of X. A further divisibility check removes the extra factor. The chosen exponent m is so large that ℓᵐ dividing X would make ℓ a unit in O. Yet ℓ kills the chosen nonzero class. A unit cannot do that.

Still assumed are the descent and unit conditions in the caller. The relation between subsets by itself gives no size bound.

## 646 · When is checking the entries enough?

To belong to the integral general linear group, a matrix over the larger ring must have integral entries and an integral inverse. For example the one by one matrix [2] is invertible over the rationals and has integer entries, but its inverse has entry 1/2.

For the standard unitary group the condition is simpler. Its defining form is the identity, so the inverse is the conjugate transpose. The integral finite adeles are stable under conjugation. Checking just the entries now covers both requirements.

$$
g^*g=I\Rightarrow g^{-1}=g^*
$$

A level is an open subgroup inside the integral group. Finer conditions can require selected rows to agree with the identity modulo a specified module. To check closure under division, subtract the two errors and multiply on the right by an integral inverse. This preserves the row conditions.

At a split place w we may prescribe an arbitrary invertible local matrix. The companion at the conjugate place is then forced to be its inverse conjugate transpose. Taking identity elsewhere gives a unitary element. This is how an ordinary local matrix enters the global group.

Still assumed are the standard form and the split condition for this insertion. Integrality of an arbitrary matrix alone gives no such inverse test.

## 647 · Why correct an already invertible solution?

Let τ be a finite order symmetry of the coefficients. Assume s is unitary, agrees with the identity modulo m and has ordered twisted norm one. The involution must fix m. Hilbert 90 here asks for g with sτ(g)=g. First solve in the general linear group, obtaining k congruent to the identity modulo m. It may fail to preserve the form.

Set H=kᴴk, where the superscript H denotes conjugate transpose. Because s is unitary and sτ(k)=k, applying τ to H gives H back. Find a correcting frame b satisfying

$$
\begin{gathered}\tau(b)=b,\quad b^*Hb=I\\ b=I+W(H-I).\end{gathered}
$$

The source constructs the frame from a polynomial in H−I. The last equation is crucial. Since H agrees with I modulo m, the correction b does too. Now g=kb is unitary, remains at the required level and solves the same equation because τ fixes b.

There is also a scalar version for finite ideles. Descent puts 1 in the span of solutions. The common-divisor argument combines finitely many solutions into a solution dividing 1. That gives a unit c, so uτ(c)=c can be rewritten as u=c/τ(c). The earlier character argument uses this quotient.

Still assumed are the profinite ring, tameness at both levels, the compatibility with the involution and the specified fixed element whose difference from its conjugate is a unit. The idele statement has its own norm hypothesis.

## 648 · How much does a twisted norm determine?

Write N for the ordered product of q successive twists of δ. Conjugate δ by y on one side and τ(y) on the other. In the product each intervening factor cancels the inverse in its neighbour. If τᑫ fixes y, the end factors give

$$
N(y^{-1}\delta\tau(y))=y^{-1}N(\delta)y.
$$

Thus the characteristic polynomial of the norm is unchanged. That makes it a useful label. Equality of labels alone does not show that the test functions agree.

For each relevant invariant polynomial P the matching definition asks for a polynomial z with the norm and determinant properties. The norm condition uses the product of the twists of z. To test a candidate a the proof uses z itself on the selected places, in an equation with the adjoint of the evaluated polynomial. Writing the equation as a product keeps the inverse out of the definition. To divide, one still needs invertibility on the relevant part.

The definition also demands equality of the two readings for the specified representatives and a level condition for every contributing δ with the same norm. The separate splitting assertion asks for a correction in the subgroup, equal to the identity off the selected places. Chapter 647 supplies the local correction used to prove that assertion. The caller proves matching of the indicator functions as a second conclusion.

Still assumed are the support, invariance and polynomial conditions of the relevant matching theorem. This closes the return to chapters 403–405. It is independent of the Frobenius polynomial calculation in chapter 641.
