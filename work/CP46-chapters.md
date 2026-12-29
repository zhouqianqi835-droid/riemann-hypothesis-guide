## 549 · Why might two sections survive reduction but their product disappear?

Take two lists of sizes on two points. Let the first be (1,0) and the second (0,1). Each reaches one, yet the pointwise product vanishes. For theta functions we take the supremum over torsion points after the normalization in chapter 523. We need equality in the following bound.

$$
\sup_x\phi(x)\psi(x)\le(\sup\phi)(\sup\psi)
$$

Why care about equality? At the chosen scale, size strictly below one means that a value disappears on reduction. To count independent products and choose coordinates that survive together, chapter 525 needed control of this loss.

The proof tackles a simpler looking question about one function at a time. How much smaller can the best product of two values of that function become when we insist their arguments differ by a prescribed shift?

Still assumed are the normalized sizes and boundedness of chapter 523. The example is a warning about arbitrary lists. It is not a pair of theta functions satisfying the good reduction hypotheses.

## 550 · Why must the error shrink strictly?

Write S for the supremum of one size φ and T for the supremum of φ(x)φ(x+w). The target is S² ≤ T. For the canonical multiplier the proof averages translated functions over a finite kernel. The average acts by a scalar μ whose eighth power is a determinant to the eighth power. Chapter 524 supplied the fourth-power reality calculation used to control that phase.

Choose conjugate multiplications c and d such that the determinant for d has valuation one. Then μ also has size one. Bézout supplies a shift g with dg congruent to w modulo L and cg in L. Comparing translations by dq and dg+dq for kernel representatives q introduces the desired shift. Translating the identity introduces roots of unity of p-power order. Subtract the unshifted identity. Each discrepancy contains a factor ζ−1, of size bounded by some ρ below one since v(p)<1.

$$
\begin{gathered}S\le\max(\sqrt T,\rho S)\\0\le\rho<1\ \Longrightarrow\ S^2\le T\end{gathered}
$$

Here the maximum comes from the ultrametric inequality. If the shifted value dominates the original one, their product bounds the square of the original value. Otherwise the error bounds the original by ρS. When S is positive, that second option alone cannot account for the supremum. No maximizer is needed.

Still assumed are the coprimality, congruence, positivity and determinant conditions on the chosen multiplications. This first bound covers their specified kernel shifts.

## 551 · Why does the proof need a second prime?

The argument needs multiplications that expand in every complex direction while their conjugates have unit determinant at the valuation being tested. The good prime hypothesis supplies another prime ideal over p, containing the same β−b. Take a generator a of a suitable power of that ideal, large at every complex embedding, and use c equal to its conjugate.

The second prime is distinct from the centre of the valuation. This lets an element of that ideal be a unit at the centre. Coprimality of β−b and its conjugate controls the other determinant factors. A further power of c can enforce congruences on the dual lattice.

$$
\begin{gathered}\phi(y)^2\le C\sup_x\phi(x)\phi(x+w)\\D\le\sqrt D\end{gathered}
$$

Here is what the last line means. Small inverses give fine lattices of kernel points. Finite-dimensionality lets evaluation at zero be expressed using finitely many suitable evaluations. Their coefficients give some bound for a fixed shift. Splitting a pullback by characters of the kernel then controls the loss when doubling the degree.

First the doubling argument gives a constant independent of degree and shift. Apply it again to all degrees. If D is the least admissible constant, testing a squared size gives a bound with √D. Minimality forces D≤1.

Still assumed are the arithmetic existence of the large generator and the good prime conditions. The second prime comes from those conditions. There is no freedom to pick any unrelated prime.

## 552 · How can a finite cycle force equality?

Choose any x and y and set w=y−x. Compare the two functions after shifting only the second by k copies of w. Let Rₖ be the resulting best product. Since w is torsion modulo L and the sizes are L-periodic, the sequence eventually returns to its starting value.

$$
\begin{gathered}R_k=\sup_z\phi(z)\psi(z+kw)\\R_{k+1}^2\le R_kR_{k+2}\end{gathered}
$$

Apply chapter 551 to the single product function defining Rₖ₊₁. Pair its values at z and z+w. Regroup the four factors by swapping which ψ goes with which φ. The new offsets are k and k+2. That gives the inequality.

If R₁ exceeded R₀, the inequality would force R₂ to exceed R₁ and so on. A strict rise cannot go all the way around a finite cycle. Therefore φ(x)ψ(y)≤R₁≤R₀. Taking the two independent suprema gives the missing reverse inequality of chapter 549.

Still assumed is the shift bound for the combined degree. This proves multiplicativity under the arithmetic hypotheses of chapter 551. It does not require either supremum to be attained.

## 553 · Why must three labels survive together?

At the origin let M be the largest size among the finitely many theta constants. Given a label s, pick u to make the weaker of the two readings at −u and s−u as large as possible.

$$
\begin{gathered}a_i=v(\theta_i(0))\\B=\max_u\min(a_{-u},a_{s-u})\\B=M\end{gathered}
$$

The last line is the theorem. Riemann’s theta relation compares two degree r products. If o gives a largest constant, compare the product with labels ro−s, s and r−2 copies of zero with the product having every label o. The two totals are ro, so the relation applies.

Every term in the resulting shift sum contains the paired constraint measured by B. The ultrametric inequality bounds the sum by its largest term. By multiplicativity, the other side has full product norm. Cancelling the common positive factors gives M≤B. The opposite inequality is automatic.

Negation preserves the size at zero. Thus u, −u and s−u all attain M. After scaling the coordinate list, the three entries are units simultaneously. The choice of u can depend on s and on the point of the base.

Still assumed are the theta relation, r at least three and invertibility of the label count. This argument guarantees a suitable triple for each s, not a single chart for every s.

## 554 · Why does a strict inequality mean vanishing?

Take a homogeneous polynomial F of degree m=rʲ with integral coefficients. Substitute the theta coordinates. Its norm is at most the norm of one coordinate raised to m, by chapter 525. Call F small when the inequality is strict.

$$
\|F(\theta)\|_v<\|\theta_c\|_v^m
$$

Over a valuation ring, an integral value has zero residue exactly when its size is strictly below one. Normalize the entries of each theta vector together so that at least one is a unit. Homogeneity scales every monomial by the same factor. The norm ball test turns smallness into vanishing on the reduced samples representing the dual lattice in that degree.

What if the chart only sees points with coordinate c nonzero? Multiply F by a positive power of the chart variable to reach the next degree rʲ⁺¹. Outside the chart the product now vanishes automatically. Inside the chart the extra factor is invertible. Multiplicativity scales the norm and comparison radius equally, so the strict test has exactly the same answer.

Quotienting the ball by the smaller values gives the rank in every power degree. The finite level list represents the required dual classes through the cutoff. This supplies precisely the two different ranges of tests in chapter 526.

Still assumed are good reduction, integral representatives and a surjection onto the residue field. A bound allowing equality would include the coordinate power itself.

## 555 · How does the theta relation manufacture addition?

Start with products whose factors are theta functions at aᵢz+bᵢw. Choosing the coefficients together lets the whole product transform in z like a degree r function. The second equality below removes the mixed contribution involving w.

$$
\sum_i\bar a_i a_i=r,\qquad\sum_i\bar a_i b_i=0
$$

For two such products with the same weighted total of labels, the translation operators of chapter 520 give an identity. A product evaluated at z times a reference value at zero becomes a sum over shifted labels with the roles of the products exchanged. This is Riemann’s theta relation. Here the name refers to an identity of theta functions.

The proof uses extra factors to meet the two constraints. It chooses one side whose required maps are only projections and zero. On the other side the arguments include z+w, w−z and scalar multiples of z by generators of the arithmetic ring.

The charts from chapter 553 allow regular coefficients locally. Each list is expressed from the other. One direction constructs sections, the reverse rules out a common zero. The resulting projective map lands in the required product by chapter 539. Taking its separate components gives the new operations.

Still assumed are the padding data, the unit label count and separation on pairs. The identity produces candidate maps. Their group laws must still be checked.

## 556 · When do the operations give a smooth group?

Associativity compares two maps on three copies of the family over the same base. Each side is now an actual morphism. On triples from a single complex fibre they agree because vector addition is associative.

$$
(x+y)+z=x+(y+z)
$$

The product separation lemma uses flatness, reducedness and the density hypotheses to pass from the sample to pairs and then triples. Thus this equality holds over the base. The same method proves the other laws. Multiplication by a positive integer reaches each complex sample by dividing a vector, and properness makes its image closed.

For smoothness choose a specialization with reduced geometric fibre. Over its algebraically closed field the smooth locus is dense. Now the group law earns its keep. Translations carry a nonempty smooth open across the group. Flatness and the fibre criterion give smoothness at the special point. Openness takes it back to the point we started from.

The proof then checks the other theta family data, including the labelled sections and the separation of base points using the given projective embedding of their lists.

Still assumed are the reduced specializations and other inputs listed in the construction. Smoothness of the group over its base does not settle smoothness of the base over the arithmetic ring.

## 557 · Why does moving one line give n−1 parameters?

The reflection of chapter 505 chooses a positive line in a complex vector space of dimension n. Split off one positive vector. Its orthogonal complement is negative definite. A nearby positive line has a unique representative with first coordinate one.

$$
\begin{gathered}u=(1,b),\qquad b\in\mathbb C^{n-1}\\H(u,u)>0\end{gathered}
$$

With the elementary diagonal form this becomes 1−‖b‖²>0. The source uses the actual Hermitian form. Its period map depends affinely on b in these coordinates. A local Poincaré series supplies a common nonzero scale making the theta coordinates analytic in the parameter and the fibre variable together.

Why can the period calculation detect a motion? Test a direction v on the distinguished line. One component of the derivative is −v and changes antilinearly with the vector being tested. If it also behaved complex linearly, testing multiplication by i would give opposite answers. Hence v=0.

This is the rigidity input used when a motion invisible in the base is shown to give a complex linear period variation. The chosen positive line will return in the local determinant calculation.

Still assumed are the form of the signed frame and the argument relating stationary base data to complex linearity. The parameter count alone proves no immersion.

## 558 · How do the labels recover a torus model?

A torus model records a uniformization by a vector space V, the periods, the functions giving the projective coordinates and their compatibility with the arithmetic action. Start with an object over ℂ carrying full torsion data. Lift the labelled half-periods and double the lifts. Those vectors give an initial map Q into V.

$$
2z_j\in L,\qquad z_j\bmod L=e_j/2
$$

The right side denotes the labelled half-period class. The proof uses rational span and dimension to make the real period map invertible. The signature law singles out the eigenline needed for chapter 557. The pairing on the full torsion system determines the polarization with its prescribed unit factor. Nondegeneracy supplies an invertible frame.

There is also a check on the model constructed from samples. Lift its parametrization through another uniformization. The pairing identifies the alternating forms. Testing translated bundles forces a vector dual to the image periods to pair integrally with the entire lattice. Dualizing again rules out an extra kernel.

With models in hand a compatible linear homomorphism with nonzero class multiplier lifts to a matrix over E. In the converse the matrix k obtained by changing frames must be integral. The scalar frame condition applies to its inverse. The reflection and multiplier tests also enter. This is where the next extension argument enters.

Still assumed are the full level structure for the reverse construction and the specified base embedding. A few labelled points alone do not recover the whole system.

## 559 · What is the difference between extending a point and a map?

First take an existing object over a valuation ring O with fraction field ℂ. Properness extends its generic points uniquely to sections. The proof transports the generic uniformization through this bijection. This is how chapter 543 gets its model over O.

$$
\begin{gathered}A(O)\simeq A(\mathbb C)\\z\longmapsto (u(z),u'(Fz))\end{gathered}
$$

The second line is a different task. A compatible matrix induces a complex linear map F respecting the lattices. We want its graph to come from a morphism. In the product use an embedding adjusted by a power k so the new degree μ+k is a unit. One of k=1,2 works. The two coordinate systems now have matching type.

A common scale makes the proposed coordinates sections. A translation argument first excludes their vanishing on an entire orbit. If they all vanished at one point, an identity on the closure of the generic graph would propagate that vanishing to the whole orbit. Therefore they define a projective map everywhere.

Chapter 539 then gives a section of the projection of the product onto the source. Its other component is the desired morphism. Agreement on dense pairs supplies additivity.

Still assumed are the theta coordinate and translation lift hypotheses, the bundle identities and the matrix compatibility conditions. The first bijection alone cannot guarantee a regular family of values.

## 560 · Why multiply a lifted torsion point before measuring it?

Let 𝔭 be the ideal of arithmetic scalars that become zero in the residue field k. A point y killed by 𝔭 can have values in a local k-algebra C. Lift y to a point Y over the deformation, where the new error terms have square zero. Choose a suitable nonzero c in 𝔭.

$$
\begin{gathered}c y=0,\qquad cY\equiv0\\f_C(y)(l)=\omega(cY)_{\rm error}(l)\end{gathered}
$$

The lift itself need not lie near the identity. Multiplying it by c puts it there, so the tangent coordinate ω can read its error. In the source this is called a logarithm. It is additive on infinitesimal points. The error component is a linear function on the space M of proposed directions, and l is one direction in M.

Two lifts differ by an infinitesimal point. On its logarithm multiplication by c acts through the residue of c, which is zero. Hence the reading is independent of the chosen lift. It also commutes with changing C. A separate subtraction of a constant lift shows the reading vanishes on pure tangent inputs y at the origin.

Still assumed are the tangent coordinate supplied by the signature law and smooth lifting of points. The reading being well defined does not yet make it sensitive to every l.

## 561 · How does an invisible motion become a constant family?

Restrict to the dual numbers in direction l. Compare the resulting object z with the constant deformation z₀. They agree modulo ε. Write a for the conjugate of β minus the residue integer b. The lifting lemma first gives a map G from the constant group to the moving one reducing to multiplication by ac.

Why this product? The scalar ac kills the infinitesimal ambiguity in choosing a lift. Multiply local representatives by it and use the descent argument of chapter 540. The proof now wants to remove c.

$$
\ker[c]\subseteq\ker G\ \Longrightarrow\ G=g\circ[c]
$$

On a finite local test of this kernel, an auxiliary scalar t with t≡1 modulo 𝔭 and t𝔭 contained in (c) brings the input into the 𝔭-torsion tests. The reading vanishes there by assumption. After restricting to direction l, the full logarithm vanishes. This implies annihilation by a. This kills the image under G and justifies factorization through [c].

The map g reduces to multiplication by a. Factor multiplication by a on the constant group through g to get a map back reducing to the identity. Factor the identity on the moving group through this map to return in the desired direction. These comparisons use coprimality with β−b and require checks on the pairing and levels. Rigidity from chapter 534 gives z=z₀. By the chosen independence of directions, l=0.

Still assumed are the good ideal conditions, spanning on the special object and the hypothesis that only the zero direction produces a constant deformation. Dividing a homomorphism by c here means proving a kernel inclusion.

## 562 · Why do only powers of q need to be recorded?

Let q be the size of the residue field of the arithmetic ideal 𝔭. Work over its algebraically closed extension k. Near the origin of the torsion scheme a universal point over a finite local algebra represents the varying part. Its maximal ideal is generated by one nilpotent parameter τ.

Suppose the reading on that point has lowest nonzero term of degree i. Rescaling the tangent parameter by a multiplies its leading coefficient by aⁱ. Additivity and compatibility with arithmetic scalars then force a ↦ aⁱ to be linear over the field with q elements, on all of k.

$$
\begin{gathered}P(X)=X^{qi}-X\\\#\{P=0\}=qi=q^s\end{gathered}
$$

The roots are the fixed vectors of the linear map a ↦ (aⁱ)ᵠ, with exponent q times i. They form a finite vector space. The polynomial splits and has derivative −1, so it has precisely qi distinct roots. This forces i to be a power of q.

The possibility i=1 is ruled out because the readings vanish on pure tangent inputs. Thus if all the positive q-power coefficients vanish, there is no possible lowest term. Higher terms were never individually assumed to have those degrees.

Still assumed are the construction of the local parameter and the scalar compatibility of the readings. Testing powers only on the finite field itself would give a weaker condition.

## 563 · Where does the missing dimension go?

There are qⁿ labelled 𝔭-torsion sections before reduction. Suppose their images form a space of dimension e over the field with q elements. The reduction map is onto the field-valued torsion. Each fibre then has qⁿ⁻ᵉ labels, including the fibre over zero.

$$
\begin{gathered}\tau^{q^{n-e}}=0\\1\le j<n-e\end{gathered}
$$

The local parameter theorem bounds nilpotence by that fibre size. The image of τ under the tangent test is nonzero, so n−e is at least one. Hence chapter 562 leaves at most n−e−1 coefficient readings, at exponents qʲ. The omitted j=0 would be the pure tangent term. The field-valued points contribute e more readings by linearity.

For each surviving power τⁱ, choose a linear functional sending τⁱb to the residue of b. It can be arbitrary outside that ideal, subject to linearity. It detects a putative first nonzero coefficient without requiring a canonical expansion.

Any finite local test point is a constant point plus one obtained from the universal point at zero. If all the recorded values vanish, no leading term can survive there either. Chapter 561 therefore makes the resulting map out of M injective.

$$
\dim_k M\le e+(n-e-1)=n-1
$$

This supplies the special-fibre bound for chapter 544. Chapter 557 gives the complex parameter calculation. The arc criterion of chapter 545 uses them together to obtain smooth neighbourhoods of the base.

Still assumed are the earlier count of torsion sections, the local parameter bound and the immersion and specialization hypotheses of the arc criterion. The estimate is on the rank of the space of directions under test.

## 564 · Which agreements between two maps can we count?

Take two maps u and c from W to Y. Look where the pair lands on the diagonal of Y × Y. If c is the identity, this is the familiar fixed point problem. In the tower we need the more general comparison.

$$
\begin{gathered}u(w)=c(w)\\(du_w-dc_w)v=0\end{gathered}
$$

The first equation finds a point. The second asks whether the agreement persists after moving it by εv, with ε²=0. We want only v=0. For instance x²=0 has just one field point but every infinitesimal motion at zero satisfies it.

Why does the tangent test give a finite set? Separatedness makes agreement a closed condition on each affine chart. Over the algebraically closed field each of its finitely many irreducible components has a rational point. The absence of tangent directions isolates that point, so the component consists of it alone. Finitely many charts cover the coincidences. The result also accounts for points over larger fields.

Still assumed are those charts, separatedness and the tangent test. Chapter 568 will supply the test from the polynomial in the fixed point formula.

## 565 · What does the fraction in a local symbol mean?

Start with d coordinates T on affine space. Away from their common zero they generate the unit ideal locally. A row r witnessing this satisfies r · T = 1. For one coordinate this really does give the inverse where that coordinate is a unit.

$$
\left[\frac{dT_1\wedge\cdots\wedge dT_d}{T_1,\ldots,T_d}\right]
$$

The brackets denote a relative cohomology class. Lean uses d witness rows, takes their determinant and multiplies by the volume form. The alternating sum on one more row vanishes by a determinant identity. This gives a cocycle, a representative whose boundary in the cochain complex is zero. The relative construction keeps track of support at the common zero.

To change equations compare two lists with ordinary parts v and g and first-order parts ω and η. Write I for the ideal generated by v.

$$
\begin{gathered}v=Mg,\quad\omega\equiv N\eta\bmod I\\\det N\equiv a\det M\bmod I\end{gathered}
$$

Under the support and coordinate conditions in the transformation law, the first pulled-back symbol is a times the second. The determinant condition is written as a product equality modulo the ideal. Only when the relevant determinant is invertible may we compute a by division.

Still assumed are the relative complex, its coefficient theory and the coordinate hypotheses. Witnesses exist on the complement. The formula never evaluates a reciprocal at the origin.

## 566 · How do local equations describe one diagonal?

Around a point of Y choose d étale coordinates z. On a pair of points the obvious equations are

$$
v_i=z_i(y_1)-z_i(y_2).
$$

The issue from chapter 546 returns. Two different sheets can have the same coordinates. For example the squaring map away from zero in characteristic zero sends 2 and −2 to the same value. Invert the extra function supplied by the chart lemma. This retains every diagonal pair in the chart and makes equality of coordinates equivalent to equality of points there.

Use the symbol of chapter 565 for these differences. Changes of coordinates transform equations and differentials compatibly along the diagonal, giving multiplier one. On overlaps the local classes agree. Vanishing of the lower relative cohomology groups used in the gluing argument lets the proof assemble them into one class δ supported on the diagonal.

Still assumed are a finite atlas in dimension d, characteristic zero and the local vanishing results. The construction only claims this coordinate description on suitable neighbourhoods.

## 567 · Why remove one eigenvalue and divide by it?

At a marked agreement the positive line is an eigenline for the matrix z, with eigenvalue μ at the distinguished embedding. In conjugate coordinates adapted to that line the map splits into a scalar and a complementary block N. Preservation of the form up to scale keeps the complement invariant.

$$
\begin{gathered}(1,b)\mapsto(\bar\mu,Nb)\\ b\mapsto N b/\bar\mu\end{gathered}
$$

A line has many representatives. Restoring first coordinate 1 divides the other coordinates by the same nonzero scalar. Thus the spectrum of N omits one copy of the conjugate of μ and the remaining eigenvalues are rescaled. Simply deleting a root would miss the normalization.

With marked fibre points, the full tangent operator B also includes blocks involving their scalars α and the other embeddings. Multiplying the block determinants identifies the local polynomial P used in the tower.

$$
P(t)=P(0)\det(I-tB)
$$

Still assumed are the marked reflection, separability, the common root norm and the chart identification. The line calculation alone gives only the base block.

## 568 · What changes when the graph is scaled?

For a square-zero extension, scale (a,m) to (a,tm) before applying u. Leave the input to c alone. This changes the motion while keeping all ordinary coincidences in place. In particular t=0 does not send every point to the origin.

$$
\begin{gathered}du=dc\circ B\\t\,du-dc=dc\circ(tB-I)\end{gathered}
$$

The tangent polynomial hypothesis includes injectivity of dc and the description of the tangent vectors. Since P(1) is nonzero, I−B is invertible. Thus du−dc has zero kernel, exactly the test needed in chapter 564.

Compare the changed difference with the original one in chart coordinates. Their determinant ratio is

$$
\frac{\det(I-tB)}{\det(I-B)}=\frac{P(t)}{P(1)}.
$$

The two signs cancel in the same dimension, as does P(0). The denominator is fixed before varying t. A zero numerator is allowed.

Still assumed are the tangent polynomial data at each coincidence and P(1) ≠ 0. A direction fixed by B would break this argument.

## 569 · How does one class become a sum over points?

Pull the supported diagonal of chapter 566 back along the scaled graph. Outside the ordinary coincidence set the two images differ, so the class is supported on the same finite set for every t.

Near w the ordinary differences cut out that point. Take those differences themselves as equations for the point class. Scaling keeps the ordinary equations unchanged, so M is the identity. The first-order differences have the changed Jacobian from chapter 568. Their determinant ratio supplies exactly the scalar a required by chapter 565, modulo the point ideal.

$$
G_t^*\delta=\sum_{w\in s}\frac{P_w(t)}{P_w(1)}[w]
$$

Excision lets us inspect one point at a time by excluding the others. The proof first obtains a relative class with these local descriptions, then forgets supports to get the displayed equality in ordinary cohomology. Here δ also denotes the class after base change and forgetting supports.

Still assumed are the separated chart-covered source, the target atlas and the reduced coincidence set. No independence of the point classes was needed for this equality.

## 570 · How can we separate the two maps?

After forgetting supports, δ is an ordinary degree d class on Y × Y. A cross product takes a class from each copy of Y, pulls them back along the projections and multiplies them. Künneth expresses δ as a finite sum of such products.

$$
\begin{gathered}\delta=\sum_r x_r\times y_r\\\deg x_r+\deg y_r=d\end{gathered}
$$

Lean says membership in the additive submonoid generated by products. This lets it prove a linear vanishing statement on generators and extend by zero and addition. Using this statement requires no basis or unique expansion. Its proof uses homogeneous bases internally.

The proof replaces Y on the test objects by a subfunctor built from charts and locally covering it. Descent lets this replacement compute the same classes. A product argument using Leray–Hirsch in each variable gives the finite decomposition there and transports it back.

On the scaled graph the first factor uses u and scaling, while the second uses c alone. Thus when u varies over the family, the second factor stays fixed. This is the reason for doing the decomposition.

Still assumed are the characteristic-zero atlas and the product and descent results. The two degrees summing to d are cohomological degrees. The next step splits a different index, the weight.

## 571 · How does scaling pick out a weight?

Write λⱼ for the weight j Hodge–Tate map. Scaling the infinitesimal input by t multiplies the weight j output by tʲ. On a product the weight d formula pairs j on the first side with d−j on the second.

$$
\lambda_j(s_t^*z)=t^j\lambda_j(z)
$$

For first degree q the factor in the cup formula is a binomial coefficient times a sign. It is the same for every family index i. The c side also stays fixed. Taking the coefficient of tʰ and summing with weights bᵢ therefore leaves a fixed linear operation on

$$
\sum_i b_i\lambda_h(u_i^*x)=0.
$$

This is precisely the assumed vanishing for every degree q ≤ d when h ≤ d. If h exceeds d there is no such power to select.

There is a type issue. The graph calculation produces functions of t. Over the infinite field, evaluation identifies polynomials with a subspace of functions. Lean extends coefficient extraction linearly from that subspace. Its arbitrary values elsewhere do no work. Another linear functional sends each distinct point class after the Hodge–Tate map to 1, using an imported independence theorem.

Still assumed are the scaling and cup formulas, the point class result and the weighted vanishing hypothesis. The vanishing concerns a weighted sum at one weight.

## 572 · What does Woods Hole give back to the tower?

Fix an admissible comparison map c. For each map uᵢ with nonzero weight bᵢ take its coincidences sᵢ with c. At each such w supply a tangent polynomial P with indices i,w with nonzero value at 1. Write L with those same indices for the local contribution.

$$
\begin{gathered}L_{iw}=\frac{[t^h]P_{iw}(t)}{P_{iw}(1)}\\\sum_i b_i\sum_{w\in s_i}L_{iw}=0\end{gathered}
$$

Chapter 564 makes the indexing set finite. In the local calculation the point functional turns each point class into 1. Coefficient extraction gives the displayed numerator because the denominator is constant in t. In the global calculation the same weighted expression vanishes by chapters 570 and 571.

This is the null family condition used in chapter 504. The tower supplies particular comparisons, groups the agreements by their marked roots and accounts for the fibre counts in chapters 505 and 506. A nonzero resulting sum would contradict the original weight relation. We have proved the implication that makes this test meaningful.

Still assumed are the atlases, proper target, projective embedding, field and comparison hypotheses and the weight relation. The next dependency worth examining is why a single functional can assign 1 to the point classes. The formula alone does not establish the Riemann hypothesis.
