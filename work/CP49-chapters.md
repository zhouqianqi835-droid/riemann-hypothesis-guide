## 622 · Why must one vector work for many maps?

Suppose a combination of Hecke operators kills every vector of weight h. The argument in chapter 504 wants a corresponding weighted sum on the geometric side to vanish. Each term first pulls the same Hodge class x back along a different map u. Pullback means reading data on Y through a map from W to Y.

The needed bridge has a very particular order of choices. Fix x, h and the spaces. Find a vector v and a way Θ of reading vectors on W. Then, for every u, require

$$
\lambda_h(u^*x)=\Theta(u^*v).
$$

Here λ extracts the contribution of weight h from the Hodge calculation. The right side lets us add operators acting on a single vector. If v could change with u, even the two operators I and −I could give a nonzero sum.

Two problems remain. We need a way to go from cohomology on p-adic tests back to a vector. We also need a reason that the vector transforms with exactly the requested weight. We will build those two parts separately and fit them together in chapter 631.

Still assumed are the geometric and field hypotheses of the weight theorem. The identity permits v=0. The earlier occurrence argument has its own job to do.

## 623 · Why does a bound of three stop halfway through degree one?

Write fₙ for the comparison in degree n. The source calls its progress measure BijectiveUpTo r. It counts separate tests. Start with injectivity in degree zero, then surjectivity in degree zero, then injectivity in degree one.

$$
\begin{gathered}2n<r\Rightarrow f_n\text{ injective}\\2n+1<r\Rightarrow f_n\text{ onto}\end{gathered}
$$

This ordering matches a diagram chase. Picture two exact rows, one above the other, with downward comparisons. In each row a term maps to zero precisely when it came from the preceding term.

$$
C^{n-1}\to A^n\to B^n\to C^n
$$

Try to lift a bottom A element. Lift its B image first. The lift maps to zero in the top C because the rightmost comparison is injective. Exactness gives a top A candidate. Its image below can still differ from our target, but the difference comes from the leftmost C. Lift that difference and correct the candidate.

So surjectivity at A in degree n needs surjectivity on B in degree n, injectivity on the rightmost C and surjectivity one degree earlier on C. This is why the four lemma allows C one fewer test than B. Running the argument for every bound and rotating the rows gives the five lemma used to transfer full comparisons.

Still assumed are exactness and commutation of the squares. At degree zero the missing negative degree is filled with zero.

## 624 · When can the extra ideal disappear?

A period coefficient here combines a characteristic p algebra b with characteristic zero scalars. First use Witt vectors W(b) to lift b. Tensor with a ring S over the common ring of Witt vectors of the tilted integers, complete at p, then extend scalars to K.

$$
b\longmapsto K\otimes_S\widehat{S\otimes W(b)}
$$

There is a mismatch. The almost comparison in chapter 608 includes the maximal ideal 𝔪. The proof deliberately retains it by starting with a Witt vector ideal, the kernel of reduction to Witt vectors of the residue field. Taking zeroth coordinates now gives the expected extra factor modulo p.

Exact reduction and derived completeness lift the comparison to the completed modules. Flat base change moves it to K. The maps between the versions with and without the ideal compose to multiplication by a particular scalar τ. Once τ becomes a unit, dividing the reverse map by τ gives a genuine inverse.

The hypotheses are coupled. The ring S must be p-complete and free of p-torsion, with p dividing the image of ξ. The scalar τ must become invertible in K. The integers of the completed p-adic field and their fraction field give the pair needed here.

Still assumed are perfection and torsion conditions on the input algebras, the mod p comparison and the required base change properties.

## 625 · Where do vectors and test classes meet?

Let Vⁿ(Y) be the geometric p-adic space of chapter 619. In the case we need, extend its scalars to the completed algebraic closure Cₚ. On the other side use points Y(S) on p-adic tests and coefficients T=S[1/p]. Write Hⁿtest for this cohomology.

$$
J_Y:\mathbb C_p\otimes V^n(Y)\to H^n_{\rm test}(Y,T)
$$

How is J built? A point on an integral test gives a generic point after inverting p. Pull a class back along that map of points. On coefficients, lift the locally constant functions by Witt vectors and apply the period version of the primitive map. The proof checks this description on pure tensors.

Why is it bijective? One comparison passes from Witt vectors of locally constant functions to completed coefficients. Reduction modulo p, finiteness and completion justify it. The next uses the primitive comparison with the ideal removed in chapter 624. The outside identifications are isomorphisms.

The proof records two further properties. J commutes with pullback, so changing Y to W leaves a commuting square. It also respects the Galois action with the prescribed twist on tests. To compare the coefficient actions it checks Witt vectors whose individual coordinates are fixed by Frobenius.

Still assumed are properness and charting for the bijection and the compatible base maps. Naturality will let us use J on W without asking for an inverse there.

## 626 · What can you see when a square is zero?

A first order displacement ε can have ε²=0 while ε itself is visible. A polynomial at an ordinary point plus a displacement then remembers its derivative. For example,

$$
(a+b\varepsilon)^2=a^2+2ab\varepsilon.
$$

For a test S write T=S[1/p]. Fontaine’s map θ from Witt vectors, after inverting p, maps onto T. Quotient its source by the square of its kernel to form B. Projection from B still gives T, but now its kernel is a copy of T with zero products. The proof identifies this copy via multiplication by μ.

$$
0\to T\xrightarrow{\mu}B\to T\to0
$$

The first arrow is an additive inclusion into the ideal. It sends 1 to a square-zero element. The proof also lifts the algebraic p-adic scalars uniquely. This lifting property across a square-zero ideal is called formal étaleness. This does not choose a splitting of the entire projection as rings.

Take a free T-module M of directions and pair B with T⊕M, where products of two directions vanish. Keep pairs with the same ordinary value in T. A point of this combined ring can be read either as a Hodge test or, after forgetting the displacements, as an ordinary point.

Still assumed are the kernel and regularity facts about θ and the specified test rings. In particular the exactness proof checks injectivity of the first arrow.

## 627 · Why does consuming a direction raise a degree?

A map of pairs sends a direction to two pieces, a scalar and a new direction. Contraction takes the scalar from one factor of a wedge of directions and transports the others. For two factors, exchanging which one supplies the scalar changes the sign.

$$
D(v\wedge w)=a(v)b(w)-a(w)b(v)
$$

Here a is the scalar part and b carries directions. Under composition, a scalar can be produced at the first step and carried along, or produced at the second step. This chain rule is exactly the cocycle law for D.

$$
D(gf)=G(g)D(f)+D(g)F(f)
$$

Why does Lean call this an extension? Put D in the upper right corner of a matrix with diagonal maps G and F. Matrix multiplication gives the displayed rule. So the matrices define a consistent action on pairs of values. Including the first component and projecting to the second gives a short exact sequence, hence a degree-one Ext class.

Compose that class h times and project the remaining forms to scalars. This is the operation in λₕ. It consumes h exterior factors and adds h to cohomological degree q. Those degrees count different things.

Still assumed are the functoriality of exterior transport and the Ext product. The h operations are composed as extension classes, not repeated application of a single fixed linear functional.

## 628 · Why is there a binomial coefficient and a sign?

Scale every direction by a scalar t. Exactly h factors contribute to the scalar part extracted by λₕ. The result is multiplied by tʰ. This is the algebraic scaling rule we will use for Galois twists.

$$
\lambda_h(\mathrm{scale}_t x)=t^h\lambda_h(x)
$$

For a product with l contractions in total, choose h of the l steps for the first class x. The other l−h act on y. There are as many choices as the binomial coefficient. Their contribution uses λₕ(x) and λₗ₋ₕ(y) with multiplier

$$
\binom{l}{h}(-1)^{(a+h)(l-h)}.
$$

Here a is the original cohomological degree of x. Each step acting on y contributes two signs. Passing the degree-one operation across x gives (−1)ᵃ. Reversing all exterior directions of x gives a further (−1)ʰ by the scaling rule. Together they give (−1)ᵃ⁺ʰ, repeated l−h times. The proof tracks this using the sign rule for connecting classes and induction on l.

For l=2 and a=0 the three multipliers are 1, −2, 1. The middle two choices have the same sign. Counting distributions without tracking degree would reverse that contribution.

Still assumed are the stated flatness and cup product hypotheses. The scaling rule alone does not imply this product formula.

## 629 · Why can the extra directions be forgotten?

Fix a point in a smooth chart with d coordinates. Choose a lift of each coordinate into the ring B of chapter 626. Attach an independent formal direction to each one. This gives a universal lifted point on the pair with module Tᵈ.

Any alternative lift differs in its B component by a multiple of μ with a unique coefficient in T and has a specified module component. Those two pieces tell us where to send each basis direction. The étale chart makes the resulting map determine the lifted point uniquely.

Both the original and the universal lifted test have the same scalar coefficients T. On the pieces in charts this gives the cohomology comparison. Descent extends it because these charts cover locally and the coefficients respect products on both sides.

$$
\begin{gathered}\lambda_h(x)=\mathrm{res}(\xi)\\\deg(\xi)=q+h\end{gathered}
$$

Surjectivity of restriction in that degree produces ξ. Injectivity lets us infer an equality between two ordinary classes from an equality on pairs. We will need those two halves at different moments.

Still assumed are the chart cover of fixed dimension and descent for these coefficients. Individual points can have many lifts even when the class ξ is unique.

## 630 · Why does weight h use a negative exponent?

The cyclotomic character χ records how a symmetry acts on compatible roots of unity. Twisting a test changes its scalar map by g. The underlying ring is unchanged. To express the old element μ in the new coordinates, apply the inverse change.

$$
g^{-1}\mu\equiv\chi(g^{-1})\mu\pmod{\mu^2}
$$

The congruence becomes an equality in the thickening because μ² vanishes there. In the notation of chapter 626, the old displacement with coefficient z is the twisted displacement with coefficient χ(g⁻¹)z.

The class x is defined over a field E fixed by g. The larger field k supplies the scaling factor. The twist therefore acts on the reading by scaling the directions. The h contractions from chapter 628 contribute h copies of the inverse factor.

$$
\chi(g^{-1})^h=\chi(g)^{-h}
$$

At first the proof has equality only after restriction to pairs. Chapter 629 gives injectivity, so the ordinary test class ξ itself transforms by this scalar. The convention in the weight predicate calls that weight h.

Still assumed are the cyclotomic congruence, the fixed field condition and a scalar in k mapping to the required factor. The theorem on pairs explicitly asks for that scalar.

## 631 · Where is the vector chosen just once?

Use properness to identify generic points and integral points on the tests as in chapter 618. Call the resulting cohomology isomorphism Bᵧ. It places ξ and the output of the period map Jᵧ in the same space. Choose v in degree q+h by solving

$$
J_Y v=B_Y\xi.
$$

Surjectivity gives the vector. Equivariance of J and compatibility of B with twisting turn chapter 630 into equality of the J images of gv and χ(g)⁻ʰv. Injectivity of J gives the desired weight. This is a second cancellation, separate from injectivity of restriction to pairs.

On W define the reading by going forward through J, undoing B and restricting to pairs. We need no inverse for J on W.

$$
\begin{gathered}\Theta=\mathrm{res}\circ B_W^{-1}\circ J_W\\\Theta(u^*v)=\lambda_h(u^*x)\end{gathered}
$$

Indeed, move u through each map by naturality. The adjacent B and its inverse cancel. What remains is the restriction of the pullback of ξ. The proof assumes a map ε from the algebraic closure of the p-adic field to k whose composite back is the identity. For a scalar a in that algebraic closure, Θ(aw)=ε(a)Θ(w). This assertion concerns algebraic scalars, even though the vector space has been extended to the completed field.

Now the operator sum from chapter 622 acts on one weight vector. If it kills that vector, the weighted geometric sum vanishes. This proves the required implication toward nullity. Forcing an actual jump in a quotient also uses occurrence and the crystalline input.

Still assumed are smoothness of Y, properness of Y and W, charting over Ω, the compatible embeddings and scalar section, and the Hecke hypotheses when applying the result.

## 632 · How can a whole tower of roots count as a line?

For a unit v choose compatible roots. Lean encodes the choices as a function r on nonnegative rationals. The values at 1/n are the individual roots. The common function makes roots with different denominators agree after taking powers.

$$
\begin{gathered}r(1)=v,\quad r(0)=1\\r(s+t)=r(s)r(t)\end{gathered}
$$

Multiply r by a compatible character whose value at 1 is one. This changes the chosen roots and preserves v. Repeating the operation gives an action by the natural numbers. The proof studies the root choices together with this action.

Here a line means that projection induces a cohomology isomorphism for the specified coefficients. There can be many choices above a single unit. The Wang exact sequence computes what remains after including the action. When the underlying object is acyclic, we need to know the fixed elements of the action and whether every element is a difference.

Choose one root system. The successive twists are periodic at each rational argument. On each cell the character at 1/n has order n. Its value picks out an index modulo n, and a common denominator makes finitely many choices agree. On passing to the tilt the source constructs a representing ring of periodic sequences, where the action is shift. This reduces the next question to a calculation with sequences.

Still assumed are the unit condition, existence of compatible roots on the tests, and acyclicity on perfect algebras for the chosen coefficients.

## 633 · Why may the period have to grow?

Write γs(k)=s(k+1). A fixed sequence is constant. For a desired difference f, try partial sums starting at zero.

$$
\begin{gathered}s(k)=\sum_{i<k}f(i)\\(\gamma-1)s=f\end{gathered}
$$

If f has period m, each trip around the cycle adds the same sum c to s. When c is nonzero we cannot demand that s also have period m. The ring in this argument allows any positive period.

$$
s(k+pm)=s(k)+pc=s(k)
$$

The last equality uses characteristic p. So the solution is still periodic. For example, modulo 3 the constant sequence 1 has period one. Its running sum cycles through 0,1,2. A one-entry table could never have shown this solution.

Evaluation at zero recovers the constant part. Partial sums give a linear right inverse to the difference, and taking differences then summing recovers a sequence minus its initial value. These explicit splittings survive tensoring with the coefficient module. Together with acyclicity they finish the line argument.

Still assumed are the representation by periodic sequences and the acyclicity of chapter 632. A fixed period or characteristic zero could break this argument.

## 634 · How do divided powers replace the periodic sum?

The source now studies a different action γ. Write z=t−v where t is fixed and γ sends v to (1+q)v. Then γ moves z by −qv. To track all orders of this small translation the proof uses divided powers.

$$
n!\,y_n=z^n
$$

Writing this equation avoids pretending that n! is a unit. The construction first adjoins the fractions inside a rational algebra, then completes at p. Maps to the specified complete torsion-free targets extend uniquely when the chosen elements admit the required divided powers.

On the basic column of the resulting basis, send yₙ to −yₙ₊₁. The leading difference is qv times yₙ. The divisibility assumptions control the higher terms, including their factorial denominators. For another column the eigenvalue is 1+η with pη dividing q. Write q=pηc. The corresponding factor pcv lets the proof avoid dividing by a possible nonunit η. Together these operations define S with

$$
(\gamma-1)S=qv(1-pW).
$$

Think of inverting 1−pW by a geometric series. Lean uses the sequence test from chapter 619. Equal outputs give identical successive differences for the sequences of W iterates, so uniqueness gives equal inputs. Every element is already an output modulo p, and successive approximation gives surjectivity. The element v is a unit and q becomes a unit after extending scalars. Thus every requested difference is attained.

To control fixed points too, a second identity writes every element as a base term plus an S term after extension. If the element is fixed, that S term is fixed. Injectivity of the displayed composite forces its input to vanish. Only the base term remains. A coefficient projection checks that the base itself embeds.

Still assumed are the specified completed basis, p³ dividing q and the eigenvalue divisibilities. This proves the one-variable criterion. Applying it to build the crystalline comparison and relate Frobenius to the matrices remains open in this reading.
