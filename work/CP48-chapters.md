## 599 · What has to travel from one theory to the other?

Picture a family of projective lines, one above each point of a base. With the tilted coefficients of chapter 590, every class on the product has unique coordinates with respect to 1 and the degree-two class η. For locally constant coefficients modulo a prime ℓ, we want the same pattern.

$$
(a,b)\longmapsto a+\eta b
$$

Here locally constant means that a value is fixed on some neighbourhood of each point. The proof does not identify the two coefficient systems. Instead it asks what would happen if η applied to the unit vanished in even one field test.

It will propagate that vanishing to the generic point, where the tilted calculation gives a contradiction. It must also turn nonvanishing into a basis statement and pass from fields to more general tests. Each of those arrows needs a separate argument.

Still assumed are the hypotheses on the base valuation ring and its embedding into the ℓ-adic field used for comparison. The η terms live in their respective theories.

## 600 · What does proper base change compare?

Start with a valuation ring A. For each nonzero element of its fraction field, either it or its inverse lies in A. The maximal ideal consists of the nonunits. Reducing modulo that ideal gives the residue field k. Restricting a family Y over A to k gives its closed fibre.

$$
H^n(Y,\mathbb F_\ell)\xrightarrow{\sim}H^n(Y_k,\mathbb F_\ell)
$$

This is the claim for the proper functors and special rings of the source. A is an absolutely integrally closed local domain, so each monic polynomial of positive degree has a root there. The prime ℓ must be invertible in A.

Properness of Y over the base functor packages two facts. Equality of two points after a change of ring is expressed by killing an ideal. And one universal point supplies lifts through valuation rings for the eligible algebraically closed field points with compatible base values. The proof will build an auxiliary cover from these lifts.

The comparison preserves classes in all degrees. It says nothing about a bijection of the underlying points. Many different sections can reduce to the same point.

Still assumed are the precise properness and coefficient conditions. The displayed isomorphism is the target of chapters 601–605.

## 601 · What is a place recording?

A place of the auxiliary algebra P picks a prime q and then a valuation ring in its residue field, containing the required base values. Think of first specializing a coordinate and then deciding whether its value is finite in this ring.

For the value t of one coordinate, use one of two pairs.

$$
\begin{cases}[t:1]&t\in O\\{[1:t^{-1}]}&t\notin O\end{cases}
$$

In the second case t is nonzero and its inverse belongs to O. Both entries are integral and at least one is a unit. The pair remains meaningful even if the second entry becomes zero on reduction. Equality is tested by cross multiplication.

Take the product of valuation rings and use the chosen lift. The space of places identifies two descriptions when they induce the same point of Y and agree on all these ratios. Its map to Y forgets the ratios. The proof establishes properness of this space and cohomological density of the chosen cover.

Still assumed are the existence of the lift and the density criterion on valuation-ring points. These ratios are bookkeeping for extensions of points.

## 602 · Why split a ring into two larger rings?

Fix a suitable residue field K. Look at valuation rings in K containing an absolutely integrally closed subring B. If B already decides every nonzero ratio, the proof can compute the corresponding piece directly. Otherwise choose t with neither t nor its inverse in B.

$$
\begin{gathered}B_1=\overline{B[t]},\qquad B_2=\overline{B[t^{-1}]}\\ B_3=\langle B_1,B_2\rangle\end{gathered}
$$

The bars mean integral closure inside K. Every valuation ring under consideration must contain at least one of the first two rings. Containing both means containing the ring they generate. Larger rings therefore describe smaller pieces of the space, and the third piece is the overlap.

The choice of t is constrained. The source secures either a local case or a specific localization case so that the overlap calculation in the next chapter works. The two new rings strictly contain B. That is the progress needed for the induction.

Still assumed are the subring conditions, the base valuation ring and the unit condition on ℓ. A strict increase of rings alone would not prove that this procedure terminates.

## 603 · Why must every overlap value be a difference?

Let Lᵢ be the locally constant functions modulo ℓ on the spectrum of Bᵢ after imposing the base ideal J. Write L for the corresponding functions for B. The required sequence is

$$
0\to L\to L_1\oplus L_2\xrightarrow{f-g} L_3\to0.
$$

The middle condition says matching functions glue. It comes from descending the subsets on which each value occurs. Those subsets are both open and closed and can be represented by idempotents. The last condition says every overlap function can be written as a difference. This stops the connecting map from creating an extra degree-one class.

Why do matching idempotents lift? The two representatives are replaced by 1−(1−xⁿ)ⁿ on each chart. This preserves the residues while making the mismatch divisible by a high power of an element ϖ of the ideal. After an initial correction, the remaining difference is ϖ to the power k+1 times z. Stabilization in a Noetherian module gives a pair with difference ϖ to the power k times z. Subtract ϖ times that pair to remove the mismatch exactly without changing residues.

To prove the last condition, encode values modulo ℓ by powers of one primitive ℓ-th root of unity. Addition becomes multiplication. Split a corrected power into factors coming from the two charts, then read the exponents back, absorbing a constant factor and changing the sign on one side.

In the local case the first correction uses the inverse of ℓ. Matching the remaining errors gives simultaneous equations Xᵢ=Pᵢ(X) with every coefficient of every Pᵢ in the maximal ideal. Modulo that ideal the solution is zero and the Jacobian of X−P is the identity. The multivariable lifting lemma supplies an actual solution. The localization case has a separate argument.

Still assumed are the ideal divisibility and chart conditions in the sequence. This is why the ratio in chapter 602 needed a careful choice.

## 604 · Why can we look for a last counterexample?

Fix a maximal ideal q of the auxiliary ring P and work in its residue field. Impose a prime ideal J of the base. Write W(B) for the places in this piece that kill J and are finite on B. The claim is that only degree zero survives.

$$
\begin{gathered}H^0(W(B))=\mathrm{LC}(\mathrm{Spec}(B/JB))\\H^n(W(B))=0\quad(n>0)\end{gathered}
$$

Here LC means locally constant functions with the fixed residue coefficients. When B is a valuation ring of the field, the quotient is a test ring and represents the relevant functor on tests. This gives the calculation directly.

For the general case track a specific failure of injectivity or surjectivity as B grows. Along a chain the union is again an allowed ring. Continuity from chapter 580 means that an equality or lift at the union would already occur at a stage. This allows a maximal surviving obstruction by Zorn’s lemma.

It cannot occur at a valuation ring. Otherwise the split of chapter 602 applies. The restrictions to larger rings now have the required behaviour. The exact sequence of chapter 603 and the cohomology sequence put the pieces together. For surjectivity the argument also inducts on degree, so the lower-degree overlap calculation is available.

Still assumed are the filtered-limit comparisons for both sides, with the required choices of obstruction. A maximal obstruction need not be a largest ring.

## 605 · When is the closed fibre enough?

First fix q as in chapter 604 and take B to be the image of the base ring in the residue field. Every relevant place is finite on it. Compare J=0 with J the maximal ideal of the base. Both quotients in this calculation are domains. Their spectra are connected, so locally constant functions are constant. The restriction carries a constant to itself.

$$
H^0\cong\mathbb F_\ell,\qquad H^{n>0}=0
$$

This calculation concerns the piece indexed by q. To pass to the whole space of places, use idempotents e. The loci killing e and killing 1−e together give a dense cover. On a piece that can no longer be split in this way, absolute flatness of P makes the corresponding ideal maximal. We have just handled precisely those pieces.

Finally the space of places covers Y in the cohomological sense of chapter 579. It also covers the closed fibre after restriction. The proof inducts on the number of comparison conditions for all proper functors at once. The cover satisfies the full result, and its repeated overlaps require fewer conditions. Čech descent now gives the isomorphism in chapter 600.

Still assumed are continuity, properness of the auxiliary spaces and the cover criteria. Higher cohomology of Y itself need not vanish.

## 606 · Which way does vanishing travel?

Let x be a class over a test ring. If x vanishes at a prime P, first localize there. The local valuation ring has the same residue field, so residue injectivity forces x to vanish over that local ring. By chapter 580 only finitely many denominators outside P are needed. Call their product b.

$$
P\in D(b)=\{Q:b\notin Q\}
$$

The class vanishes throughout this open neighbourhood. The proof also collects all such b in an ideal. If every prime is covered the ideal contains 1, so x itself vanishes. This is the local-to-global part of detection.

A separate argument proves invariance under extending algebraically closed fields. It uses finite stages and points supplied by the Nullstellensatz. So if a field test kills the line class applied to 1, the same is true at the residue field of the prime underneath it.

Over the base valuation domain every nonempty open contains the generic point, the zero ideal. Vanishing therefore reaches that point. The implication in the other direction is not justified by openness.

Still assumed are the properness and unit conditions for the detection theorem. For the line this is applied to locally constant coefficients, as anticipated in chapter 590.

## 607 · What makes a tilted test useful?

For this construction let p denote the prime of the p-adic tests. A cell is a complete valuation ring of the specified kind, with p neither zero nor invertible. A test S is a nonempty product of cells. After inverting p its generic ring is S[1/p]. Its tilt S♭ instead has characteristic p and bijective p-th power.

$$
\theta:W(S^\flat)\twoheadrightarrow S
$$

W denotes Witt vectors, the construction used to lift characteristic-p data. The source identifies the kernel of θ with the ideal generated by ξ and computes the tilt component by component. The element π used below is the reduction of ξ modulo p.

The proof also needs enough tests at once. Given an algebra with points in cells, it uses quotients of a fixed polynomial ring that supply the necessary solutions. Their product gives a test through which the other points factor. This supplies the covers for later descent.

Still assumed are the cell and period-ring inputs. In the application to the constant line formula the test prime here is ℓ. The base ring maps into the completed ℓ-adic field and every nonzero base element becomes a unit in the generic test rings.

## 608 · Why split a divisibility question in two?

Work over the tilted ring of integers O♭ with maximal ideal 𝔪. For a module N killed by π the coefficient on an algebra B is

$$
B\otimes N\otimes\mathfrak m.
$$

The word almost in the source refers to this specific use of the maximal ideal. The proof needs a cover theorem for these coefficients on perfect algebras.

Suppose an obstruction survives. Try to enlarge the divisibility relation on its image while keeping the class nonzero. For a pair f,g, form two charts by imposing f=gX on one and g=fY on the other. Pass to their perfections so Frobenius stays invertible. On the overlap X and Y are reciprocal.

The algebraic exact sequence for these charts, with the tensor and flatness checks in the source, prevents the chosen class from dying on both. At a maximal surviving relation each pair under consideration must already be comparable. This is the key move toward a valuation ring.

Still assumed are the minimal-degree conditions, the exactness arguments and existence of the maximal relation. This is a second two-chart argument, with different rings and coefficients from chapter 602.

## 609 · Why do points in tilts suffice here?

Take a map B → B′ of perfect algebras such that every map from B to a test tilt lifts through B′. The cover claim is that this pointwise property suffices for the particular almost coefficients. Suppose the relative cohomology measuring failure has a nonzero class of least degree.

The proof applies the divisibility argument twice and factors through a perfect valuation ring V where the class survives. It finds a map to a test tilt which, after dividing out its kernel I, is faithfully flat.

$$
V\longrightarrow V/I\longrightarrow S^\flat
$$

Two checks are essential. The chosen quotient retains the class. Faithful flatness then allows descent from the test tilt. The lift through B′ makes the relative class die there, contradicting survival. This proves the cover assertion.

Chapter 607 provides covers by objects where cohomology is already known. Their repeated overlaps are represented by perfect algebras. Induction on comparison conditions now gives acyclicity for every perfect algebra with these coefficients. Positive degrees vanish and degree zero is exactly the value of the coefficient functor.

Still assumed are the valuation factorization, the quotient bound and the flat descent lemmas. The condition πN=0 is used in the cover theorem.

## 610 · How can π survive after reducing modulo π?

Take N=O♭/(π). At the point, the coefficient in chapter 608 becomes the following module.

$$
N\otimes\mathfrak m\simeq\mathfrak m/\pi\mathfrak m
$$

The denominator is π times the maximal ideal. In the larger ring modulo (π), the element π is zero. Here its class in the displayed quotient survives. If π=πa for a in 𝔪, cancelling the nonzero π in the domain gives a=1. A proper ideal cannot contain 1.

Return to chapter 606. If η applied to 1 vanished on any field test, it would vanish generically. The compatibility of the action would kill every product by η on the tilted point, because these tests are over the generic point. Chapter 590 makes this product injective. The nonzero class just found rules that out.

Thus the field calculation can include η in a basis. The source checks that basis on the point and again with a line parameter. Uniqueness in the two expansions reduces the basis to 1 and η. Detection and the represented-test criterion extend the formula to locally constant coefficients.

Still assumed are the comparison identities for η, the basis existence theorem and the embedding hypothesis of chapter 607. Nonvanishing on its own would not prove a two-element basis.

## 611 · What does integration over a line do?

Write a class on a product with the projective line in the unique form a+ηb. Integration here means recovering b. In Lean the proof applies the inverse basis map and then evaluates the resulting two entries at false.

$$
\int_{\mathbb P^1}(a+\eta b)=b
$$

The class pulled up from the base disappears. Multiplying a base class by η and integrating returns the class. Because η has degree two, the operation lowers cohomological degree by two on homogeneous inputs.

If an operation preserves both basis columns, we can apply it before or after integration. This is the payoff for having the line formula in both theories. It allows the same parameter to be removed on both sides of a comparison.

Still assumed are the two basis theorems and compatibility with the products. The integral is a coefficient extraction in cohomology.

## 612 · How does a diagonal move a calculation?

For two line coordinates x and x′ the sum η(x)+η(x′) has a representative supported on the diagonal. On that support the coordinates coincide. Two sections that agree there give the same contribution after multiplication by the supported class.

$$
\prod_{j=1}^d\bigl(\eta(q_j)+\eta(q'_j)\bigr)
$$

Start with the class that encodes evaluation at q. Change the coordinates one at a time. For each change multiply by the corresponding diagonal class. The formula displayed here is what remains of these factors after forgetting supports. At no stage does the proof assert that q and q′ were equal everywhere.

The result can be expanded using the assumed surjectivity of a comparison map. The proof then integrates out the line parameters successively. In one coordinate, the term using the fixed point has no dependence on the new line parameter. The term using the varying point integrates to the input. Repeating recovers the pullback of the input class from the object reduced modulo ℓ.

Still assumed are the supported diagonal lift, the extension to the zero locus and the surjectivity used for the expansion. The next step has to account for the choice of a lift.

## 613 · What can we recover from a point?

Take d projective lines over the base ring. In the affine chart mark the region where a polynomial a is invertible. Also mark tests on which the maximal ideal of the base generates the unit ideal. Form the relative object by setting generators from either marked part equal to zero.

$$
N=\mathbb Z[X]/\mathbb Z[U\cup V]
$$

Here U is the polynomial region and V is the part away from the closed fibre. Call the pair good when its comparison is bijective and its total cohomology with locally constant coefficients is finite. Both requirements matter. A bijection between infinite groups would give no size bound.

Proper base change supplies classes on the closed part. The proof transports their expansion to the relative object using the open region and the ambient product of lines. It needs only surjectivity at this step. What if different expansions could produce different answers?

First lift a class on N to a class x on N/ℓ. This is possible by flatness of N and the coefficient condition. Write π for pullback to N. The calculation in chapter 612 says

$$
\sum_i\rho_i(r_i(x))=\pi(x).
$$

Each term goes through the cohomology of the point object G. A finite product of those finite groups therefore maps onto the group we want. The operations commute with comparison, so surjectivity also passes through.

Injectivity needs more care. A lifted family in the kernel downstairs may compare upstairs to a nonzero class killed by π. Exactness makes that error a connecting class. Use the surjectivity just proved to lift its source and subtract the corresponding connecting family. Its pullback is zero, so the original family downstairs is unchanged. Injectivity at G now kills every corrected contribution. Their sum proves that the original family was zero.

Still assumed are goodness for the relative point and both line formulas. We have handled a polynomial region. A smooth chart can also require choosing a root.

## 614 · Why introduce a second variable beside the root?

Write D(g) for the region where g is a unit. Apply chapter 613 once for g and once for gf. The exact sequence for the nested regions leaves D(g) relative to D(gf) and the part away from the closed fibre.

A standard étale chart describes a root y of a polynomial f where g(y) is a unit and the root is simple. Require g(x) to be a unit too. Simplicity means the derivative at y is a unit. Introduce a variable x and factor the difference.

$$
\begin{gathered}f(x)=(x-y)u(x,y)\\u(y,y)=f'(y)\end{gathered}
$$

This works because f(y)=0. Close to the chosen root the factor u is a unit, so inverting f(x) and inverting x−y remove exactly the same region. At another root u can vanish. Lean builds the unit condition into the pairs it uses.

Forget y to get the polynomial problem, or keep y and record the displacement x−y to get a problem on the chart times a line. Both maps remove the same classes. Off the removed part, local lifting and uniqueness give the comparisons needed for excision, the rule that allows this change of neighbourhood.

Multiplication by the line class followed by integration now returns the original input. That removes the auxiliary line and leaves the desired result for the chart.

Still assumed are the relative point case and the standard étale presentation. Most spaces in the application need several charts.

## 615 · How can an empty list prove vanishing?

Suppose a comparison takes one copy of a group per chosen class, then adds the contributions. Choose no classes. There is still one input, the empty family. Its sum is zero.

$$
\begin{gathered}\bigoplus_{i\in\varnothing}H=0\\(0\to K)\text{ bijective}\iff K=0\end{gathered}
$$

Lean takes K to be total relative cohomology. Every degree injects into that sum. If the comparison is bijective every degree vanishes, and conversely if all vanish the target has just one element. Finiteness comes for free here because the two theories are the same.

Why set it up this way? The chart theorem works for any property P that holds at the point, is stable under the specified exact sequences and is equivalent on each space to goodness of its relative pair. A finite cover by standard étale pieces handles a smooth affine chart. The charting hypothesis combines the charts, and excision passes from the locally covering part to the whole space.

With the empty family, it remains to identify a useful P whose relative criterion is exactly this vanishing. With other families the same chart theorem will compare coefficients.

Still assumed are the closure and relative criterion for P. The empty list alone proves nothing about the target.

## 616 · Which way does smooth base change go?

Let A be the valuation ring in Ω at a place over p. Use coefficients modulo a prime ℓ invertible in A. For a charted Y the desired restriction goes from A to its fraction field Ω. The relative exact sequence says it is bijective in every degree precisely when the relative groups vanish in every degree.

$$
H^n(Y_A)\longrightarrow H^n(Y_\Omega)
$$

Why does the part away from the closed fibre compute the right side? There the maximal ideal generates the unit ideal. For every nonzero a in A each nonunit has a power divisible by a, by the rank one valuation. Thus the radical of the ideal generated by a on the test contains a generating set of the unit ideal. So a becomes invertible. The test acquires a unique Ω structure. Conversely p is invertible over Ω.

At a point both sides give the same constants, with no higher obstruction. Exact sequences give closure. Chapter 615 now proves the restriction is bijective. For a proper model chapter 600 gives a second arrow, to the special fibre s.

$$
H^n(Y_s)\leftarrow H^n(Y_A)\to H^n(Y_\Omega)
$$

To move from right to left, lift through the right arrow and then restrict through the left one. Chapter 501 uses the two arrows in precisely this order.

Still assumed are the charting hypothesis on the smooth side and properness on the closed side. These arrows use ℓ different from the residue prime p.

## 617 · What replaces the empty family at p?

Work over the characteristic zero field Ω, where p is invertible. Compare locally constant functions L with values in the field of p elements to the tilted theory. Choose a basis of the coefficient module M as a vector space over that finite field. For each basis vector take the class that inserts that vector before applying the comparison.

$$
\begin{gathered}M\otimes H^n(X,L)\\\longrightarrow H^n(X,M\otimes L)\end{gathered}
$$

To recognize this as a comparison with one copy per basis vector, we need the displayed arrow to be bijective. A pure tensor m with a class x maps to the result of applying the coefficient map that inserts m into x.

On a represented test, degree zero is evaluation at that test by Yoneda. Positive degrees vanish by projectivity. Flatness keeps exact sequences exact after tensoring, and the cover argument extends the computation to the affinely covered objects in use.

Now expand a tensor in the basis. Each element uses finitely many entries even when the basis is infinite. After the displayed arrow, restrict to the generic points of p-adic tests and apply the primitive coefficient map. On a single entry this composite agrees with the corresponding comparison class. Additivity gives equality on every element.

Still assumed are the flat base change hypotheses and the line formulas for both theories. The basis of M is over the prime field. It need not be a basis over the tilted ring.

## 618 · What does primitive comparison actually give?

For a p-adic test S, locally constant functions on the generic part give elements of the tilt. The basic coefficient map, before the final tensor with M, is

$$
\mathcal O^\flat\otimes L(S[1/p])\to S^\flat.
$$

At a point the locally constant functions on the field are constants. The initial algebras give the same coefficient map, and acyclicity on perfect algebras controls higher degrees. The line formulas from chapters 590 and 610 now let the chart argument carry the comparison and finiteness together to Y over Ω.

For the integral interpretation, start with a point after inverting p. Properness extends it on each valuation ring in the test. Quasi-compactness assembles these extensions on the product, and separatedness checks equality from the component maps. This identifies the points used by the comparison.

All these statements use the cohomology defined on test rings. Identifying it with a different construction of étale cohomology would need a separate argument. Read the theorem as three outputs. Cohomology commutes with flat coefficient extension. Each mod p group is finite. And given a compatible map from the base ring R to the integers of the completed field, the displayed coefficient map tensored with M induces a bijection on cohomology.

Even M=0 is useful. The comparison with zero coefficients says little, but the separate finiteness clause still concerns the original mod p groups. The proof uses precisely this choice next.

Still assumed are properness, charting over the algebraically closed field with its chosen embedding, and acyclicity for the tilted coefficients. Only the third output asks for the compatible integral map.

## 619 · Which residue classes actually need lifts?

Write H for integral p-adic cohomology in one degree and q for reduction into mod p cohomology. Lean uses a function called invFun on the whole finite target. It only needs a genuine preimage for values of the form q(y). Values outside the image can be assigned arbitrarily.

Choose those lifts as the columns of a map f from a finite free module. Subtract the chosen lift of q(y) from y. Exactness makes the difference divisible by p. Repeat on the quotient.

$$
\begin{gathered}H=\operatorname{im}f+pH\\y_j=f(u_j)+p y_{j+1}\end{gathered}
$$

How do infinitely many corrections become one preimage? Derived completeness here means that sending a sequence x to the sequence of differences below is bijective.

$$
(x_j)_j\mapsto(x_j-px_{j+1})_j
$$

Solve for x with differences u in the free module. Then f(x) and y have identical differences. Uniqueness in H forces equality, so f(x₀)=y₀. The proof transfers completeness from coefficients to H using products. Tensoring the resulting finite generating set up to the field gives finite dimension.

Still assumed are the coefficient exact sequence and completeness on both sides. No surjectivity of reduction on cohomology was needed.

## 620 · Why does fixing finitely many numbers control a matrix entry?

Fix a vector and a linear measurement l. Expand the vector into a finite sum of scalar multiples of integral classes t. Work near a chosen symmetry g₀. Absorb its action and the scalar into a linear measurement L on the integral module H.

The image L(H) is compact because H is finitely generated over the p-adic integers. Multiplying that whole image by a sufficiently high power of p puts it in the desired neighbourhood of zero. This chooses k before we know the error.

$$
\begin{gathered}gt-t=p^k y\\L(gt)-L(t)\in p^k L(H)\end{gathered}
$$

Reduce t modulo that power. By the finite stage result of chapter 580 the reduction comes from an algebra generated by finitely many elements of Ω. Symmetries fixing them form an open subgroup. They preserve the reduced class, so exactness gives the first equality.

This proves continuity near g₀ after translation. The finite set can grow when we ask for more digits. One subgroup fixing the full p-adic vector would be a much stronger demand.

Still assumed are the profinite Galois action with open element stabilizers, properness and charting. The statement measures orbits by linear maps to finitely many coordinates over the algebraic closure of the p-adic field.

## 621 · Where do the two comparisons meet the matrices?

Start with the cohomology spaces on which the Hecke operators act. Chapter 619 supplies finite dimension. Chapter 620 supplies continuity of the measured orbits. Look at the call to the eigenquotient construction in the source. It takes precisely that continuity argument alongside compatibility of the Hecke and Galois actions.

$$
[T_s v]=\theta_s[v]
$$

Imposing this relation selects the requested Hecke readings in the quotient. It does not by itself prove that a nonzero vector survives or tell us a Frobenius polynomial.

For the polynomial away from the coefficient prime, return to chapter 501. Lift through smooth restriction, check the geometric identity on the closed fibre and use proper restriction to detect its vanishing upstairs. This is where the two arrows of chapter 616 enter.

The roles of the primes change between applications. At a good place the residue prime is different from the coefficient prime. In the finiteness argument the letter p names the coefficient prime itself. Substituting one use for the other would erase the invertibility condition.

Still assumed are the earlier geometric correspondence, eigenquotient and occurrence arguments. At the coefficient prime the weight and crystalline claims require further comparison results. Continuity alone supplies neither.
