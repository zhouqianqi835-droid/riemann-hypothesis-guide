## 573 · Can a linear map count points?

Imagine that three points give vectors A, B and C after the Hodge–Tate map. If C equals A+B, assigning 1 to each would force 1=2. A linear functional cannot ignore that relation.

$$
\begin{gathered}C=A+B\\\phi(C)=\phi(A)+\phi(B)\end{gathered}
$$

Now suppose the first two points give the same original class. There is only one prescription on that class. It is perfectly consistent for two copies to contribute 2. In fact, on projective space all rational points have the same point class.

Look closely at the Lean statement. It takes the range of the map sending a point to its class, then asks for the Hodge–Tate images indexed by that set to be linearly independent. Repeated classes have already merged. This is stronger than the compatibility needed to assign 1 everywhere, and it is enough.

Still assumed are the projective embedding, the atlas of dimension d and the algebraically closed field embedded in the chosen p-adic field. We now trace the independence assertion.

## 574 · How can a map isolate one class?

Pick a point z₀ and finitely many competitors T whose classes differ from its class. Write λ for the Hodge–Tate map of weight d. Look for a space O mapping to Y by j, so we can pull a proposed relation back along j.

$$
\begin{gathered}j^*[z]=0\quad(z\in T)\\\lambda(j^*[z_0])\ne0\end{gathered}
$$

An empty fibre kills a point class. So removing the competitors is plausible. The danger is that shrinking the space can also destroy the class we wanted. Even keeping the point would not prove its cohomology survives.

To show survival, build a second map from O to projective space. A carefully chosen fibre of that map consists of points all contributing the desired class. We need two guarantees. The standard point class on projective space has a nonzero image, and pulling it back along this second map preserves nonvanishing.

Still assumed are those two guarantees. We first construct the projection and its injectivity test, then return to nonvanishing on projective space.

## 575 · Which points are allowed to stand in for z₀?

Take projective coordinates g at a generic point of a component through z₀. A generic point records the equations of the component without specializing to a particular numerical solution. A vector v lies on its cone in the sense used here if

$$
F(g)=0\ \Longrightarrow\ F(v)=0
$$

for every homogeneous polynomial F over the base field. Homogeneity means that multiplying the whole vector by a unit cannot change whether F vanishes. The chart construction puts coordinates for z₀ among these solutions.

Why would that identify classes? An earlier criterion tests equality of point classes by agreement of global regular functions. The proof scales the generic coordinates into each valuation ring containing the field, making one coordinate a unit. The value of any global function therefore belongs to every such ring. It is integral over the field and hence belongs to the field since it is algebraically closed.

A universal chart transports this constant to other solutions with the required unit coordinate. The criterion then gives equality of point classes. It does not assert equality of the points.

Still assumed are the embedding, the chart hypotheses and the earlier implication from agreement of global functions to agreement of classes.

## 576 · How do fewer coordinates keep a finite amount of ambiguity?

On the conic XZ=Y², retaining X and Z leaves a monic equation for the missing coordinate. Generically there are two choices. At Y=0 those choices coincide. Keeping only X would leave an entire direction undetermined.

$$
Y^2-XZ=0
$$

Projective Noether normalization looks for linear forms Λ with two features. Their values at the generic point have no nonzero homogeneous relation. The original coordinates of solutions are integral over the retained values, meaning each satisfies a monic equation over the relevant ring.

Start with all coordinates. If there is a relation, change the linear forms so one can be removed without introducing a nonzero common zero on the cone. The list shortens at every step. A valuation argument turns this common-zero condition into the required integrality. The independent forms eventually give projective coordinates on a space of the right dimension.

Still assumed are characteristic zero, a finite coordinate list and a nonzero generic vector. Finite ambiguity alone does not rule out coincident branches.

## 577 · Why choose the target after choosing a chart?

Normalize the first linear form to 1. The remaining forms serve as coordinates on a suitable étale chart U, where specifying first-order changes in these coordinates uniquely specifies the motion of a point. After shrinking, both the original and the new coordinates give bases of the same module of differentials. Comparing the basis sizes identifies their number with d.

$$
Q=[1:q_1:\cdots:q_d]
$$

The order of choice matters. Select Q so that the entire relevant fibre on the cone is in U, even after extending the field. A chart containing just one branch would tell us nothing about a double point on another branch.

Here is how the choice works. Choose a polynomial b whose nonvanishing on this cone guarantees membership in the chart. Find a polynomial relation for b over the projected coordinates with nonzero constant coefficient. Choose q where that coefficient stays nonzero. Then b cannot vanish anywhere over Q, since substituting zero in the relation would leave precisely that coefficient.

Form the graph of the projection. Remove the competitors with a different class and exclude points over Q outside U. The resulting open part O still contains the graph points needed from the cone by chapters 575 and 576. In the fibre over Q all projected coordinates are fixed. The uniqueness of infinitesimal lifts in U leaves no motion. Chapter 564 gives a finite reduced set.

Still assumed are the generic chart and the existence of this étale projection. The projection can have bad fibres elsewhere.

## 578 · Why sum over all choices of a lift?

A single inverse to the projection π would settle injectivity of pullback. But on the conic, choosing one square root coherently is exactly the difficulty. Add the contributions from the entire list of lifts instead. Relabelling the list cannot change a sum.

The proof uses a finite Galois construction, with lifts indexed by a group G. On overlaps they agree up to permutation locally. A transfer map packages the sum. Write α for the map of chains induced by π, ν for the transfer from auxiliary chains and l for their comparison to the target.

$$
\begin{gathered}\alpha\circ\nu=|G|\,l\\\nu^*\alpha^*=|G|\,l^*\end{gathered}
$$

The comparison l induces an isomorphism in cohomology. Multiplication by the positive integer |G| is injective over a characteristic-zero field. If α* killed a class, the second identity would force it to be zero. The group size here need not be the number of distinct points in the selected fibre.

Still assumed are the construction of the finite cover, the local permutation test and the comparison on the p-adic tests. The next chapters unpack why local information can justify these operations.

## 579 · What does dense mean in this calculation?

Think of Y as a rule giving a set of points Y(A) for each test algebra A. A point y in that set gives more than a single observation. Every map A → B transports y to a point over B. This whole family is a map from the represented test h_A to Y.

$$
h_A(B)=\operatorname{Hom}(A,B)
$$

For a subfunctor U of Y, keep the maps for which the transported point lands in U. Cohomological density says that restricting the functor h_A to these maps preserves cohomology in every degree, for every A and y and the specified coefficients. Checking only ordinary field points would miss much of the condition.

The comparison theorem covers Y by represented tests and uses their repeated overlaps, called the Čech construction. The induction asks for one more comparison condition on the cover than on its overlaps. This lets the fibre tests prove that restricting from Y to U gives a bijection globally.

Still assumed are the fibre comparisons. An important example for suitable coefficients splits a test by an idempotent e, using the pieces where e or 1−e becomes zero.

## 580 · When can a class be seen at one stage?

Suppose the rings grow by adjoining data. Maps from the larger rings have to respect more data, so their represented spaces form an inverse system. Pullback reverses the arrows again. For the locally constant coefficients and affine systems under study, continuity means

$$
\varinjlim_i H^q(X_i)\simeq H^q(\varprojlim_i X_i).
$$

Surjectivity means that any one class at the limit comes from some stage. Injectivity means that if two representatives become equal at the limit, they agree after passing to a sufficiently late common stage. The stage can depend on the representatives.

The proof first handles test rings, where higher cohomology vanishes. It builds compatible test rings through which the required maps factor. For a relatively affine cover with cohomologically dense image, each pullback to a represented test is representable. The overlap induction from chapter 579 carries the result to systems affine over the base.

Still assumed are the coefficient and cover hypotheses. This is a supporting result for the étale comparisons. It does not itself prove the transfer identity or the needed proper base change theorem.

## 581 · What is being quotiented out?

Write ℤ[V] for formal finite sums of points with integer coefficients. On the auxiliary cover, identify two descriptions w and w′ of the same base point whenever the lists of lifts differ by a permutation. In algebra this means setting their difference equal to zero.

$$
Q=\mathbb Z[V']/\langle[w]-[w']\rangle
$$

Both the base point and the sum of the lifted points respect this relation. They descend to maps out of Q. Projecting the sum gives the original point once for every list entry, exactly the multiplier in chapter 578.

Showing that Q computes the right cohomology takes more work. The cover image and the locus of permuted pairs must both be cohomologically dense. The first condition kills cokernel generators locally. The second kills kernel differences locally. Together these give the comparison. Here a locally zero section is one killed after the permitted local tests.

A related quotient, ℤ[V] modulo ℤ[U], simply discards an entire region U. It records classes supported on the complement, just what chapter 566 needed for the diagonal. We will need its gluing criterion next.

Still assumed are the two density tests in the transfer theorem. Matching some lists does not ensure that every relevant relation has been accounted for.

## 582 · How does a test remember a derivative?

A Hodge test consists of a base algebra A and a finite free module M of directions. Evaluate the point functor on the enlarged algebra A ⊕ M, where any product of two directions is zero.

$$
(a,u)(b,v)=(ab,av+bu)
$$

For one direction, substituting a+εu into a polynomial keeps precisely the constant value and the linear correction. In d chart coordinates, attach a different basis vector to each coordinate. The étale lifting property gives a unique universal point with those prescribed corrections. Other tangent data are obtained by sending the basis vectors to the desired directions.

The coefficient object is the exterior algebra of M. Alternating products remember oriented collections of directions and vanish on repetitions. The cohomological degree q of an Ext group and the number of directions in a wedge are separate indices. Multiplying every direction by t multiplies a j-fold wedge by tʲ.

Still assumed are the charts and the comparison between this test description and the Hodge–Tate map. The elementary scaling explains why a weight can be selected in chapter 571.

## 583 · What forces every lower degree to vanish?

For a relative class near the diagonal, the support equations are the d coordinate differences. In polynomial coordinates, the change (u,v) ↦ (u−v,−v) is its own inverse. It makes the differences into the first block of ordinary variables. Flatness of the étale chart preserves the needed regularity.

A regular sequence acts one equation at a time. Each next equation acts injectively after quotienting by the preceding ones. In a degree below the length of the sequence, induction on the quotient makes multiplication by the first equation r injective on the cohomology under test. Yet support forces some power of r to kill each class x.

$$
r^m x=0,\quad r\text{ injective}\Rightarrow x=0
$$

Injectivity lets us remove one factor at a time. This proves vanishing below d, leaving degree d available for the diagonal itself. The relative gluing theorem applies to matching degree d classes on a finite cover with the required density and intersection conditions.

Still assumed are the torsion and regularity steps that connect the module induction to supported cohomology. This argument supplies the lower-degree input for gluing. It does not prove nonvanishing in degree d.

## 584 · How do two classes multiply?

If v and w are points on two spaces, the equations cutting out (v,w) are the equations for v together with those for w. The matching operation on classes is an external cup product. It keeps the two spaces separate until we pull back or identify the input on their product.

$$
[(v,w)]=[v]\times[w]
$$

Here a class in degree a is an Ext class, which can be represented in positive degree by a chain of extensions. Splicing two chains adds their lengths. The source puts all degrees into a direct sum called TotalH so this composition can be written without carrying one index through every line.

The product first acts with the second class while retaining the first input, then with the first class while retaining the new second output. Finally a coefficient pairing combines the results. That order explains why the degree condition in Lean reads b+a=n. The naturality theorems say when this recipe commutes with pullback and with changing the tests.

Still assumed are the flatness conditions that keep the tensor operations exact and the point-class product identity used on the particular fibre.

## 585 · What would a basis on the projective line buy us?

Suppose any class on a product with the projective line could be written uniquely as a sum of a class from the base and a second base class multiplied by a fixed degree-two class η. In total degree n this would read

$$
H^n(S)\oplus H^{n-2}(S)\xrightarrow{\sim}H^n(S\times\mathbb P^1).
$$

Take a pair (0,b). If its image is zero, uniqueness forces b=0. So multiplication by η would be injective. Knowing only that every class has some expression would leave room for a nonzero b to disappear.

Leray–Hirsch formalizes this question for any specified family of classes. The proof truncates by total degree, applies the exact sequence comparison at each stage, then recovers the full direct sum. For a finite list and restriction along a functor it suffices to check the map on represented tests.

Still assumed is the actual basis calculation for the coefficient system in question. One branch below proves the full line formula. The point-class argument will use a related injectivity argument with different coefficients.

## 586 · How can one degree-two class work for torsion coefficients?

Flatness means tensoring preserves exact sequences. It can fail for residues modulo ℓ. Multiplying an integer by ℓ is injective, but the same operation on residues sends every input to zero. So we cannot just tensor an arbitrary representative of the desired class.

$$
\mathbb Z\xrightarrow{\times\ell}\mathbb Z\quad\leadsto\quad\mathbb F_\ell\xrightarrow{0}\mathbb F_\ell
$$

Instead start with a degree-two class between functors with flat values. Cover the source by a sum of represented objects. Then cover the kernel of that first map in the same way. This expresses the class using two short exact sequences chosen to stay exact after the required operations, and a map. It yields a compatible class for each new input S. For flat S the result agrees with ordinary tensoring.

The files also distinguish two assumptions on coefficients. Torsion coefficients here have descent and are killed by ℓ. The stronger theory requires extension of classes from closed loci and a local vanishing test for sections. For the line formula it is convenient to work on tests carrying a specified point.

Still assumed are the flat endpoints of the original degree-two class and the hypotheses on the tests. The construction does not make tensoring exact for every sequence.

## 587 · Why do units and roots produce degree two?

A point of the line has many representative rows. When we transport a chosen row and compare it with the row chosen at the destination, they differ by a unit. Across two changes the units multiply. This compatibility is a cocycle giving a degree-one class.

A second ingredient is the Kummer sequence on these tests. Evaluation at 1 takes a homomorphism from the additive rationals into the multiplicative units to a unit. Its kernel is the Tate module 𝕋 used here.

$$
\begin{gathered}\chi(1)=1\\\chi(1/n)^n=1\end{gathered}
$$

The kernel remembers compatible roots of unity for all positive integers n. Absolute integral closure supplies the compatible roots needed for surjectivity of evaluation. The short exact sequence gives another degree-one extension. Compose the row class with this extension to obtain η of degree two.

A chosen compatible generator acts through the Tate module on the torsion coefficients. The proof constructs the inverse at the level of cohomology. Together with chapter 586 this makes the product by η available to the line formula.

Still assumed are the stated local ring and prime hypotheses for the action. The source uses the Tate module for all denominators even when the coefficient group is killed by one prime.

## 588 · Why is one extra point needed when two discs overlap?

Use monomials with nonnegative rational exponents on each disc. On the overlap allow all rational exponents. One chart uses T and the other uses its inverse. We are working with finite sums of monomials here.

Record both the difference on the overlap and one constant value.

$$
(f,g)\mapsto(f(0),f(T^{-1})-g(T))
$$

The difference alone loses a common additive constant. Once f(0)=a is fixed, put the negative powers of the difference into f with exponents reversed. Put the nonnegative powers into g with their signs reversed, then add a to both. This gives a unique inverse, including when the difference has a constant term.

For the specified coefficients the other cohomology on the pieces is controlled by acyclicity. The explicit inverse gives the degree-zero comparison. With the hypotheses in the file, the cokernel of the gluing map has zero cohomology even after tensoring with a flat input.

Still assumed are the coefficient comparisons for the perfect discs and their overlap. The calculation concerns an auxiliary gluing with a point included. It does not say the ordinary projective line lacks a degree-two class.

## 589 · What does Toda cancellation actually cancel?

The proof uses a square of maps. On two discs and on their overlap, twist each monomial of exponent s by a character value χ(s). Subtract this twist from the identity. Doing that before or after gluing gives the same answer.

Combine this square with two compatible short exact sequences. Their product gives a class η. The square supplies another class ω, formed by splitting a map from a pushout into its kernel, image and cokernel sequences. The usable implication in the Lean structure is

$$
j^*(\eta m)=\omega s\ \Rightarrow\ \epsilon^*m=y^*s.
$$

Here j and y are comparison maps produced by the construction, and ε selects the input we want to recover. The implication is available after an exact operation for which the gluing cokernel has vanishing cohomology. In addition, multiplication by ω is onto in that setting.

Set s=0. If the observed product is zero, the selected input is zero. The remaining task is to make the selected input equal the original one. This is the part that differs between the next two applications.

Still assumed are the commuting square, the specified lifts and the exactness and acyclicity conditions. The implication gives no general inverse to η.

## 590 · How does the tilted line split into two parts?

The tilt is the characteristic-p ring used for the disc calculation. With the module coefficients and acyclicity assumption of the tilted theory, the gluing comparison of chapter 588 applies. The compatible roots give the twist in chapter 589.

For a base class b, take m to be its extension by the Tate action. Pulling m back along the chosen generator gives b itself. Thus if multiplication by η kills b, the cancellation implication with s=0 forces b=0.

$$
0\to H(S)\xrightarrow{\eta}H(S\times\mathbb P^1)\xrightarrow{e^*}H(S)\to0
$$

Why is the middle exact? The line class vanishes at the chosen base point e=[1:1]. Lean calls the evaluation at_inf, so the definition of the point matters here. Conversely, the proof uses a comparison on two copies of the line and the surjectivity involving ω to show that a class vanishing at that point lies in the η image. Pulling a base class to the product gives a section of evaluation. The result is the split sequence above in total cohomology.

The file also develops a criterion for passing from field tests to general tests under detection hypotheses. It uses proper base change to establish detection for locally constant coefficients on the line. The final tilted calculation uses the two-disc cancellation directly.

Still assumed are acyclicity on perfect rings and the imported theory inputs. The next calculation changes coefficients and checks the recovery identity again.

## 591 · Where does the symbol dT/T go?

Write R for the ring of a p-adic test, T for R with p inverted and B for a first-order thickening mapping onto T. Its kernel is a square-zero copy of T, written μT. A unit upstairs reducing to 1 is uniquely of the form 1−μt.

$$
\begin{gathered}(1-\mu s)(1-\mu t)=1-\mu(s+t)\\0\to T\to B^\times\to T^\times\to 1\end{gathered}
$$

This is the correction term that the ordinary unit misses. The first map out of T is additive to multiplicative. A unit lifts because an error in a proposed inverse can be corrected in one step when products of errors vanish.

On the punctured affine line the coordinate is invertible. The proof identifies the Hodge–Tate image of the logarithmic differential with the class of this unit extension pulled back by that coordinate. Composing with the boundary of the pair gives the image of the relative symbol of chapter 565. On the projective line this yields a degree-two class supported at [1:0] before forgetting supports.

Still assumed are the period ring construction, the comparison of contraction with the extension and the restriction comparison for the charts. T denotes the ring in the sequence. The differential in the title uses T as a coordinate.

## 592 · Why can the point on the line detect a nonzero input?

A Teichmüller lift chooses a multiplicative representative of a tilted coordinate u in the thickening. Its projection to the ordinary ring stays fixed by the chosen twist. Upstairs the positive torus twist changes the lift by the factor 1+μ. The opposite twist uses its inverse. The correction in chapter 591 exactly reverses it.

$$
(1-\mu)[\epsilon u]=(1-\mu)(1+\mu)[u]=[u]
$$

This verifies one of the compatibility conditions for the square in chapter 589. The proof also matches the relative class with a pullback from the projective line. It can then apply cancellation after tensoring by a flat input. This time the selected point supplies the ordinary multiplicative unit 1.

$$
x\times\eta=0\ \Longrightarrow\ x=0
$$

Indeed the selected pullback multiplies x by 1. That is the recovery identity we needed. Restricting η to the comparison pairs gives the weight-one image of the point class. This argument needs only the displayed injectivity for the permitted inputs.

Still assumed are the lift and restriction identities and the generic-coefficient acyclicity of the disc gluing. The η here belongs to the generic calculation and has a different coefficient object from chapter 590.

## 593 · What weight can a point have?

Compare the identity on a d-dimensional space with the constant map at z. There is just one agreement, z. The constant map has zero derivative. Scaling the identity direction by t makes the determinant of the difference tᵈ. Use the diagonal calculation of chapter 569 directly with this Jacobian.

$$
s_t^*x=t^d[z]
$$

Here x is the ordinary pullback of the diagonal by the identity and the constant map together. Applying the weight h map to the left multiplies its value by tʰ. At t=1 we can identify the image of x with that of the point. At t=2 the two expressions give

$$
(2^h-2^d)\lambda_h([z])=0.
$$

In characteristic zero the scalar is nonzero for h different from d. Thus every other weight vanishes. This already simplifies the cup formula, even though the weight d value could still be zero as far as this test is concerned.

Still assumed are the atlas, the diagonal computation and compatibility of scaling. The direct Jacobian test here avoids needing an injective derivative for the constant map.

## 594 · Can a fibre be designed to split into coordinate points?

Write v for a projective d-dimensional point and [a:b] for a point of the line. Make a map to projective space of dimension d+1 using the following list.

$$
\begin{gathered}F_0=a\sum_{i=0}^d v_i\\F_{i+1}=(b-ia)v_i\end{gathered}
$$

Scaling either representative scales the entire output. To lie over [1:0:…:0] every later coordinate must vanish. Over a local test ring some vⱼ is a unit. Thus b=ja. The pair [a:b] forces a to be a unit too. For i different from j, the factor (j−i)a is invertible because the algebra is over a field of characteristic zero, forcing vᵢ=0.

Only the j-th coordinate survives. The first output is consequently a unit. This also rules out a common zero of the list by testing in fields. The calculation works over dual numbers, so the fibre has no hidden first-order motions.

Each solution is the pair of the j-th coordinate point and [1:j]. Pullback gives the sum of their classes. All point classes on each projective factor agree. Along a line through two points a global function is polynomial in T and also polynomial in 1/T, so it must be constant. Chapter 575 explains the criterion used here.

Still assumed are the projective chart construction and the reduced fibre sum formula. The proof only needs a positive number of terms.

## 595 · Why does survival pass to the next dimension?

Call the point class on projective d-space cᵈ, where d is a label. Pull back the next point class along the map F in chapter 594. If the reduced fibre has n points, the answer is n copies of the same external product.

$$
F^*c^{d+1}=n(c^d\times c^1)
$$

In the weight d+1 formula, chapter 593 leaves only the summand with first weight d. Its binomial factor is d+1. Including the fibre count and the sign gives a scalar of magnitude n(d+1). Both factors are positive integers, so this scalar acts injectively in characteristic zero.

The comparison on pairs lets us lift the lower-dimensional image to a class on tests. Two facts let us detect whether the product vanishes there. Free chains on a pair of spaces identify with the tensor product of the two free chains, and restriction from tests to pairs is injective in this setting. Chapter 592 then recovers the input. Hence vanishing of the higher image would force vanishing one dimension down.

How does the induction start? For d=0 the product map has a section. The same calculation in reverse would turn vanishing in dimension zero into vanishing of the line image. Injectivity of restriction would give η=0. Chapter 592 applied to the identity would now make 1=0 on a nonzero test ring. This rules out the base case of vanishing.

Still assumed are the pair comparison, the product formula and the properties of η. The proof uses a section in dimension zero only.

## 596 · How does the chosen class survive restriction?

Return to the two maps out of O. The projection π to projective space has the finite reduced fibre D over Q. The map j back to Y is injective on points over every test. For y in D its image j(y) has the class of z₀ by chapter 575, and pulling that class back gives the single point class [y].

$$
\begin{gathered}c=j^*[z_0]\\\pi^*[Q]=\sum_{y\in D}[y]=\sum_{y\in D}c\end{gathered}
$$

Suppose λ(c)=0. The entire right-hand side dies under the Hodge–Tate map. On the left, chapter 595 says [Q] has a nonzero image. Represent it by a class on p-adic tests. Its pullback cannot die by the transfer argument in chapter 578, and restriction to the comparison pairs detects this. The two sides cannot agree under the supposition.

Thus λ(c) survives. The competitors with other classes were removed in chapter 577, so they have empty fibres and their classes pull back to zero. This establishes both requirements on the same map j.

Still assumed are the projection and comparison hypotheses. The proof needs no division by the size of D. Every summand has the same image λ(c), so its vanishing would kill the whole sum.

## 597 · Which quantifier makes separation enough?

A linear dependence always uses finitely many terms. Combine repeated original classes first. If a coefficient remains nonzero, solve for its class after applying the Hodge–Tate map. With Cᵢ denoting distinct original point classes the proposed relation now reads

$$
\lambda(C_0)=\sum_{i\in T}a_i\lambda(C_i).
$$

Choose representatives of the competitors in T. Chapter 596 gives j for exactly that target and that finite list. Naturality lets us pull the relation back before or after applying λ. Every term on the right becomes zero. The left stays nonzero. This contradiction proves independence.

Lean phrases the same argument as exclusion from the span of the other images. The map j may depend on the proposed relation. A single map simultaneously separating every point from every other would be far more than the argument uses.

Still assumed are naturality and the separation result for finite competitors. The algebra uses the ability to solve for a nonzero coefficient over a field.

## 598 · Why is every point worth one in Woods Hole?

Write each element in the span of the distinct images as a finite linear combination. Independence makes the coefficients unique after grouping identical classes. Sum those coefficients. This defines a linear functional on that span. Extend it to the ambient vector space. Its values outside the span can vary without changing the point calculation.

$$
\begin{gathered}\phi(\lambda([w]))=1\\\phi\left(\sum_w a_w\lambda([w])\right)=\sum_w a_w\end{gathered}
$$

For example, if two agreements have the same class and contribute 3 and −1, their combined coefficient is 2. The functional gives 2, exactly what we get by adding the individual contributions.

In chapter 569 each coefficient was the polynomial ratio for a point on the scaled graph. This functional removes the class and retains that ratio. The other functional of chapter 571 extracts the coefficient of the desired power of t. Only then does the global weight relation force the weighted sum to vanish.

Still assumed are the comparison hypotheses, the global weight relation and the underlying cohomological inputs. This closes the point-evaluation step in Woods Hole. Proper base change and the construction of the comparison maps remain separate parts of the study.
