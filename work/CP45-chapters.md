## 536 · When do complex samples detect an equation?

Suppose two local formulas disagree by a function h. On a dense sample the difference vanishes. Its zero set is closed, so it contains every point. The catch is that a function can vanish at every point and still be a nonzero element of the ring.

$$
\begin{gathered}R=\mathbb C[\varepsilon]/(\varepsilon^2)\\h=\varepsilon\ne0,\qquad h^2=0\end{gathered}
$$

Every map from R to a field kills ε. On an affine chart the elements killed at every prime are precisely the nilpotents. A reduced ring has no nonzero nilpotents. This explains why the source bundles two conditions into the phrase separating family. The sample is dense and the space is reduced.

Chapter 493 deliberately takes the reduced closure of the records. That choice lets us test equality of regular functions on the complex sample. Once the functions agree as sections, they give the same value even when evaluated on a ring containing infinitesimal elements.

Still assumed is regularity of both formulas on the open set in question. This argument cannot recover infinitesimal structure that was discarded when taking the reduced closure.

## 537 · Why does Lean put zero outside a chart?

Imagine one quantity recorded in different units on different open sets. On their overlap a transition factor converts one reading to another. Changing units through a third chart must give the same answer as changing directly.

$$
\begin{gathered}s_i=g_{ij}s_j\\g_{ij}g_{jk}=g_{ik},\quad g_{ii}=1\end{gathered}
$$

In the source, a local reading is stored as a function that accepts every ring-valued point. The section condition asks for regularity within each chart and the conversion rule on overlaps. It says nothing about a slot for a point outside its chart.

That leaves many arrays representing the same section. When forming the module of global sections H⁰, the code fills every unused slot with zero. Equality on the charts now implies equality of the stored functions. No continuity across the boundary is claimed for this zero extension.

A frame is a section whose local values are units wherever they matter. On the spectrum of a local ring one open set of a trivializing cover already contains the closed point and hence the entire space. This is why the class pulled back to that base vanishes in chapter 530.

Still assumed are the chart cover and the transition laws. Triviality after restricting to a local base says nothing by itself about triviality on the total space.

## 538 · When is a nonzero coordinate unusable?

For complex coordinates choose any nonzero entry and divide the list by it. Over a ring the dividing entry must have a multiplicative inverse. The source makes this a test in both directions for a point with homogeneous coordinates v.

$$
\begin{gathered}t\text{ lands in }U_i\iff v_i\in R^\times\\g_{ij}(t)=v_jv_i^{-1}\quad(t\in U_i)\end{gathered}
$$

For instance, modulo six the entry 2 is nonzero but 2 times 3 is zero. It cannot be inverted. Even the pair (2,3) generates the unit ideal since 3−2=1, yet neither entry gives a chart containing the whole ring-valued point. Localizing at different primes can select different entries.

This explains the extra chart hypothesis when comparing two points with the same list. Once one point belongs to a chart, the unit test puts the other there too. All their ratios agree. The separation condition of a projective embedding identifies them if their images on the base agree.

Still assumed is a linear system with these coordinate laws. The code assigns zero to a transition outside its source chart. The quotient formula is used only inside it.

## 539 · How do sample coordinates produce a map?

Suppose X has a finite linear system W and G has a projective embedding M over the same base S, with the same finite index set for both lists. The chart ratios define a map f from X to projective space over S. The embedding gives a map j from G into that space with closed image.

$$
\begin{gathered}X\xrightarrow{f}\mathbb P^r\times S\\G\xrightarrow{j}\mathbb P^r\times S\\f=j\circ d\end{gathered}
$$

Why closed? Separation of points over all test rings makes j a monomorphism. Properness of G over S makes this map into the separated projective target proper. Together those properties give a closed immersion, so the image is defined by equations.

Suppose each sample e of X has the coordinates of its proposed partner p in G. Then f(e)=j(p). Every equation defining the image vanishes after pulling back to the sample. By chapter 536 these equations vanish on X. The map f therefore factors through G, giving d.

The construction pulls the specified charts and transitions of M back to W. Retaining these data matters in chapter 534, where equality of abstract bundle classes alone would leave the coordinate labels unsettled.

Still assumed are the separating sample, matching base points and coordinates, and systems already defined on X and G. An arbitrary function on a dense set need not extend.

## 540 · Why does killing a kernel make a map descend?

Let f be additive and let a representative w describe a point a. We want to assign the value f(w) to a. If w and w′ describe the same point, subtract the two descriptions. Their difference represents zero, so it is enough that f kills every representative of zero.

$$
\begin{gathered}w\sim a,\quad w'\sim a\\w-w'\sim0\Rightarrow f(w)=f(w')\end{gathered}
$$

The relation must survive both subtraction and pulling back to a new test space. The latter lets us compare local choices on an overlap. An fpqc cover is a cover by flat maps with a quasi-compactness condition. Here the sheaf property for that cover glues the matching values to a morphism. To check additivity locally, choose representatives of p+q and q. Their difference represents p. Additivity of f now gives the required identity.

In chapter 532 the relation is simply g′(w)=a and f is the other isogeny g. In chapter 535 a related issue occurs for frames. A frame upstairs descends when its readings agree on every pair of lifts of the same ring-valued point. A trivialization somewhere upstairs alone would give too little.

Still assumed are the cover and existence of local representatives. The kernel test ensures agreement wherever two choices exist.

## 541 · How can finitely many complex points be dense?

An ordinary finite set of points cannot fill a complex ball. Here a complex point means a map from Spec ℂ. Its image in a scheme defined over a smaller ring can be a generic point. For example, evaluating rational polynomials at a transcendental number has kernel zero. The corresponding prime is dense in the affine line over the rationals.

$$
\ker(\mathbb Q[t]\to\mathbb C)=(0)
$$

For finitely many images, the closure of the union is the union of their closures. Each target s is therefore a specialization of some sample. The source then constructs a valuation ring V inside ℂ. Its spectrum gives an arc whose generic point maps to that sample and whose closed point maps to s.

The construction starts with a local ring mapping into ℂ. It arranges a prime minimal over a single element in a Noetherian subring, then finds a valuation with nonnegative real values and the required centre. This extra work gives the kind of valuation used in chapter 523.

In the family application, properness first lets the chosen point specialize over a maximal ideal. The arc targets this specialization, where a separate arithmetic check gives the good prime conditions.

Still assumed are local Noetherianity and a finite dense family for this arc lemma. The arc gives a route to the fibre. Extending the theta model along it is another theorem.

## 542 · Why are high powers easier to span?

A section of the mth power of a bundle looks like a polynomial in ratios on each affine chart. Fix one chart and call its coordinates xᵢ. One coordinate is 1. Write Tₘ for the span of products of exactly m coordinates.

At the original generic point each xⱼ is a field value. If it is zero, take N=1 below. Otherwise its image is a unit and we can move to chart j. Its ratios have denominator xⱼ. Clearing denominators in the formula for a section f gives a test for each j, with an exponent that can depend on the chart.

$$
\forall j\;\exists N,\quad f x_j^N\in T_{m+N}
$$

Why does this put f in Tₘ? Ordinary division might introduce denominators again. Instead the source builds an increasing chain of polynomial ideals measuring when one can lower the degree. Noetherianity makes the chain stabilize. Above that threshold, knowing all f xⱼ lie in Tₘ₊₁ suffices. Inductively lowering the exponents reduces the displayed tests to this case.

The calculation happens at the generic point pulled to the new base. Evaluation there detects whole sections by scheme-theoretic dominance. This proves spanning for every sufficiently large m.

Still assumed are an integral scheme over a field, a finite projective embedding and the indicated Noetherian change of base. There is no conclusion yet for m=1.

## 543 · How do we come back to degree one?

On the abelian variety, pulling back by multiplication by c multiplies the bundle class by c², as in chapter 529. Choose c above the spanning threshold whose image in the residue field is nonzero. Two consecutive integers cannot both vanish there.

For a section σ of the original bundle, write Λσ for its pullback. Every translation by a point killed by c leaves this pullback unchanged. Summing over the labelled c-torsion points therefore gives the same section many times.

$$
\operatorname{Tr}(\Lambda\sigma)=c^{2g}\Lambda\sigma
$$

Here g is the complex torus dimension. There is another calculation of the same sum. The theta model controls traces of sections before changing base. Spanning in degree c², compatibility of the trace with change of base and constancy of global functions let the proof put the sum in the pullback of the degree one coordinate span.

Pullback is injective because multiplication by c is an isogeny. Cancel the pullback, then the unit c²ᵍ. The original section lies in the required span. That is the missing input in the comparison of chapter 533 for fibres carrying this model.

Still assumed are the extended torus model and its trace identity. High-degree spanning alone would leave the degree one question unanswered.

## 544 · How do we count all first-order directions at once?

A tangent vector records the derivative of every local function at a point. The cotangent space is generated by symbols df for these changes, subject to linearity and the product rule. One first-order test can carry all of them by allowing the error term to be a vector.

$$
\begin{gathered}f\mapsto f(t)+df\\d(fg)=f(t)dg+g(t)df\end{gathered}
$$

Declare products of two errors zero. The displayed rule then makes this assignment multiplicative. The proof takes the dual of the cotangent space as its space of directions. In the formula, df is stored in the double dual as the rule that evaluates a direction on df. Testing against a direction reads off its values on all df. If the test looks constant, that functional kills the generators and must be zero.

The assumed deformation bound now limits the cotangent dimension to d. Choose d functions whose differentials span, padding if needed. Relative to these coordinates there is no remaining first-order freedom. This makes the map to affine d-space unramified at the point.

Still assumed is the bound on every such independent family of deformations. An unramified map can land in a smaller closed subset. The next step must rule that out.

## 545 · What rules out a hidden equation?

Imagine the arc of chapter 541 with the special point at one end and a generic complex parameter at the other. Suppose a polynomial Q in the d chosen coordinates vanishes along the arc. At the complex end it vanishes at the generic parameter. By the specialization hypothesis it vanishes at nearby parameters as well.

$$
\begin{gathered}z=(z_1,\ldots,z_d)\\Q(z(w))=0\quad(w\text{ near }w_0)\end{gathered}
$$

Why does z cover an open set? A direction killed by its derivative would be invisible to all functions on the chart, by the unramified property. The holomorphic immersion excludes such a direction. Source and target both have d complex dimensions, so the inverse function theorem applies. A polynomial vanishing on that open set is zero.

Consequently the polynomial ring embeds into the valuation ring. Locally the chart ring was a quotient of a standard étale algebra. Over the integrally closed base, the proof factors its defining polynomial using the minimal polynomial of the chosen root. Inverting the complementary factor kills the extra kernel while retaining the arc.

This gives a smooth neighbourhood of relative dimension d. Chapter 494 uses d=n−1. Such neighbourhoods cover because an open containing a specialization also contains the point that specializes to it.

Still assumed are the immersion, specialization to nearby images in the scheme topology, the deformation bound and the normality and finite type conditions. All parameter values lie over the same injective coefficient map into ℂ. Vanishing at an arbitrary complex point gives no such guarantee.

## 546 · When do equal coordinates miss a second sheet?

Think of two separate copies of a line, both mapping to the same coordinate line. On either copy, an infinitesimal change of coordinate lifts uniquely once the starting point is specified. This is the feature of an étale chart used in the proof. Two different starting points can still share a coordinate.

For two ring maps p and q from the chart ring, the source constructs an extra test e on pairs. On the diagonal its value E is one. When all coordinates agree, the construction gives an equality for every function s on the chart.

$$
\begin{gathered}p(s)E=q(s)E\\E\text{ a unit}\Rightarrow p(s)=q(s)\end{gathered}
$$

The element e comes from the unramified algebra over the polynomial ring of coordinates. Equal coordinate values make the two maps agree on that polynomial ring, which is what allows the identity above. Cancelling E then gives equality on the whole chart ring.

Thus the exact test has two parts. The coordinates agree and E is invertible. The small example below makes the extra condition visible as a test for being on the same sheet.

Still assumed are the étale algebra and the chart inclusion. Its injectivity concerns a full ring map. The shorter list of parameter values has no such automatic guarantee.

## 547 · Why shift each coordinate by either zero or one?

Smoothness gives affine neighbourhoods with étale coordinates. Properness gives the compactness needed to select a finite cover, and separatedness controls overlaps. At a field-valued point, replace each zero coordinate by that coordinate plus one. Leave nonzero entries alone.

$$
\begin{gathered}y_i=x_i+\delta_i,\quad\delta_i\in\{0,1\}\\\prod_i y_i\ne0\end{gathered}
$$

There are at most 2ᵈ choices per chart. In each choice invert the product. Every remaining coordinate is a unit, and shifting preserves the lifting rule because one can subtract the shift before lifting. Each field point survives in at least one piece.

Why all the work? The source handles intersections and finite unions using exact sequences of free abelian group functors. A property that passes through those sequences can then be transferred if it holds on every chart with unit coordinates, including the refinements needed on intersections. The comparison being bijective in every degree is one such property.

This yields a subfunctor that covers locally. An arbitrary ring-valued point may still require several pieces. In the eigenspace argument the atlas supplies one input for passing from fixed points to the cohomology calculation.

Still assumed are a Noetherian coefficient ring, smoothness of fixed relative dimension after base change, properness and the hypotheses of the comparison itself. The chart construction does not compute the cohomology.

## 548 · How can Frobenius fix the points and change the multiplier?

Write q=pᶠ in characteristic p. Absolute Frobenius on the underlying scheme raises functions to the qth power. It can act on the coefficient field too. It fixes each underlying prime ideal because a prime contains a power exactly when it contains its base. A chart is therefore unchanged as an open set, but its transition functions become qth powers.

$$
\begin{gathered}g_{ij}\mapsto g_{ij}^{\,q}\\F^*[L]=q[L]\end{gathered}
$$

For a linear system L take q tensor factors and restrict to constant tuples of chart indices. The resulting transitions are precisely these powers. The bundle class uses additive notation, which explains the q on the second line. In chapter 499 a map with multiplier r acquires multiplier qr under the twist. The multiplier can therefore change even when the topological point stays put.

We can now trace both uses of the family. Spanning in chapter 543 supports the neighbour comparison. The smoothness criterion of chapter 545 feeds the atlas in chapter 547. For the passage from cancellation of points to a cohomological equation in chapter 501, properness also supplies a test for coinciding points and a way to extend points over valuation rings.

Still assumed are the existence and extension of the theta models, good reduction and the deformation bound. The comparison theorems on cohomology are separate inputs. Return to chapter 493 with these remaining questions.
