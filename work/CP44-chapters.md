## 513 · What has to agree besides the count?

Imagine two lists of labels, each of which hits two points twice. The counts leave room to exchange the points. Even if every fibre size agrees, we still need to know where each individual label goes.

Chapter 499 first used local equations and maps between kernels to get a comparison map j. It then relied on rigidity. Here that means we can recognize the same object in the family and identify its map into the total space. Write x₁ and x₂ for the two objects and i₁ and i₂ for those maps. The conclusion is

$$
x_1=x_2,\qquad i_2\circ j=i_1.
$$

The proof needs a compatible arithmetic action, a pairing and individual level points. It also needs the source coordinates to span after appropriate changes of base. This last condition is why chapter 493 worked so hard to construct its coordinates.

We will first see how a complex torus supplies the coordinates, then what keeps them useful under reduction. Only then can we decide which comparisons force equality.

Still assumed are the earlier factorization argument and the geometric hypotheses on the family. Equal counts by themselves give neither displayed equality.

## 514 · Is this a point on a torus or a point of the base?

A family has a map from a total space A to a base S. An object x over a ring R is a map from the space Spec R to S. This chooses a member of the family over R. A point on that member is an additional choice. The level data give many such choices at once.

$$
A_x=A\times_S\mathrm{Spec}\,R
$$

Here the product keeps only pairs with the same image in S. If we change the coefficient ring again, points and their sums must still agree after projection. The source packages this as a pullback square together with linearity on points over every test space.

Two separation properties matter. The projective coordinates distinguish points within a fibre. The entire list of coordinates at labelled level points, together with the base ring map, distinguishes objects of the family. The second property is an explicit field in the definition of a theta family. We must check it when constructing one.

Still assumed is a theta family with these properties. The final rigidity proof will invoke both separation tests in order.

## 515 · Where does the lattice of periods come from?

The frame g records changes of coordinates at the finite places together. Take a vector y with entries in the number field E. Express it in the frame and keep its fractional part at every finite place. The kernel consists of vectors integral in that frame.

$$
\Lambda_g=\{y\in E^n:g^{-1}y\in\widehat{\mathcal O}^{\,n}\}
$$

The hat collects the local integer rings. Embed these vectors at the chosen complex places to obtain a full lattice in a real vector space. A period map Q carries this lattice into a complex vector space V. The reflection of chapter 505 enters now. Multiplication by i at the distinguished place is adjusted by that reflection before Q turns it into ordinary complex multiplication.

Let L be the image lattice. In the torus V/L two vectors represent the same point exactly when their difference lies in L. Torsion labels come from allowing specified fractional parts as well. This is why one calculation with a matrix on vectors later says something about labelled points.

Still assumed are the signed frame and compatibility of the period map. We will also need the converse description starting with a geometric fibre.

## 516 · How does a small chart reach every complex point?

Near zero use a chart with inverse ψ. Think of making a displacement v by adding n small steps ψ(v/n). Compactness supplies limits along a chosen ultrafilter, a single consistent way of taking limits for all these approximations. Estimates on the addition law make the resulting map e additive with derivative the identity at zero.

The inverse function theorem makes the image open and the kernel discrete. Compactness gives a full period lattice and a finite index m for the image H. Finite index by itself still leaves room for other cosets.

$$
m\,A(\mathbb C)\subseteq H
$$

The definition of abelian scheme used here includes surjectivity of multiplication by every nonzero natural number. Over the algebraically closed field of complex numbers, each point y is therefore mx for some x. The inclusion puts y in H.

This proves surjectivity. Translation carries the local analytic description to every point. In complex dimension d the points killed by multiplication by k greater than zero correspond to the lattice divided by k modulo the lattice itself. There are k to the power 2d of them.

Still assumed are smoothness, the projective embedding and the analytic estimates constructing e. This complex count cannot simply be repeated in the residue field.

## 517 · Why are the coordinates allowed to change?

Projective coordinates describe a point by ratios. Multiplying an entire list by a common nonzero factor leaves these ratios unchanged. We can therefore ask for a weaker condition than periodicity. For each period l, every theta function in the same space obeys the same rule.

$$
\begin{gathered}f(z+l)=a_l(z)f(z)\\a_l(z)=\chi(l)e^{B(l,z)+B(l,l)/2}\end{gathered}
$$

B is real linear in its first input and complex linear in its second. Write E for the imaginary part of B(u,v)−B(v,u) divided by 2π in this calculation. Adding two periods successively must give the factor for their sum. The Appell–Humbert condition supplies exactly the phase correction to χ.

A useful operation shifts the argument by u and divides out the exponential part. For u in the lattice this acts by χ(u). More generally the operation preserves the space when E(u,l) is an integer for every period l. These extra shifts form the dual lattice.

Still assumed are the multiplier identities and a nonvanishing coordinate list at the point. We next ask where such functions come from.

## 518 · What goes wrong when we divide by 2ⁿ−4?

A line bundle records how local scales change from chart to chart. Its parallelogram law relates the bundles at x+y and x−y to those at x and y. On the diagonal this produces a doubling equation for a scale σ on the vector space, with a known factor c and a quadratic correction q to be found.

$$
\sigma(2z)=\sigma(z)^4 e^{q(z,z)}c(z)
$$

A local scale Φ₀ makes the ratio c(z)Φ₀(2z)/Φ₀(z)⁴ analytic and equal to one at zero. Take its logarithm. In the resulting equation the degree n term of the unknown is multiplied by 2ⁿ−4. At degree two the multiplier is zero. The source chooses q to cancel the quadratic term of this logarithm and sets that coefficient of the unknown to zero. Dividing blindly would discard the consistency condition.

For the other degrees division preserves convergence near zero. Repeated halving moves any point into that neighbourhood, and doubling carries the local solution back out. The proof then controls the logarithmic derivatives of the period factors to obtain the rule of chapter 517.

Point separation gives positivity. A nonpositive direction would leave every projective coordinate ratio constant along a line. Projective separation makes the underlying points constant too. Uniqueness of the continuous linear lift then identifies the direction with zero.

Still assumed are the parallelogram law and analytic continuation steps. This constructs coordinates from an existing embedding. The abstract theta space still needs a size calculation.

## 519 · How do we get a first nonzero function?

Start with an exponential and add its translates over the lattice with weights that enforce the rule. This Poincaré series K has two arguments. For fixed x the second argument gives a theta function. Cancellation is the danger. Test it by setting the arguments equal and averaging over a period cell.

$$
\operatorname{mean}_x K(x,x)=\chi(0)^{-1}\ne 0
$$

All nonconstant characters average to zero. Somewhere K(w,w) must survive, so K(w,·) works. The convergence estimate needs a positive real diagonal. The proof first adjusts B by a symmetric complex bilinear form, preserving the alternating pairing, then undoes the adjustment with a nowhere zero exponential.

Finding a function that survives at a prescribed z is harder. In degree m+1, with m positive, take m copies shifted by a and one by −ma. The extra phases cancel. If every choice failed, the entire product f(z+a)ᵐ f(z−ma) would vanish identically in a, impossible for two nonzero entire factors.

Still assumed are positivity of the Riemann form and the multiplier law. The last argument needs degree at least two. We will return to degree one in chapter 525.

## 520 · Why does the dimension come out as a square root?

Write L* for the vectors pairing integrally with L under the alternating form E. Shifts by them preserve the theta space W. Two shifts differing by a period act alike up to scale. Choose one per class in H = L*/L. These are operators on W, so the relevant count is the number of entries of a square matrix.

$$
\begin{gathered}d=\dim W,\quad |H|\le d^2\\d^2\le |H|\end{gathered}
$$

For the first inequality, conjugating one shift by another multiplies it by a phase determined by E. Distinct classes give distinct characters, so the operators are linearly independent.

The other direction needs work even to know d is finite. For n independent functions the proof sends an n-tuple of arbitrary theta functions to one pairing average per class. Suppose all these averages vanish at zero. Conjugation and a bounded entire function argument let us swap the two tuples and evaluate at b−a instead, where a represents a dual class and b is arbitrary. Commuting the shifts introduces exactly the Fourier character for a. Changing the lift adds only a nonzero factor. So every Fourier coefficient vanishes. Fourier uniqueness and independence force the tuple to be zero. This injection first bounds the dimension using n=1, then gives the second inequality using n=d.

So the operators span all matrices. Given any nonzero f and any target, some matrix sends f there. Its expression in shifts shows that the translates of f span W.

Still assumed are the full lattice and positivity hypotheses. Independence of operators gives no such independence of the vectors obtained by applying them to f.

## 521 · Why temporarily enlarge the lattice?

More periods mean more equations for the function. The arithmetic data supply a subgroup Λ of the dual torsion H whose elements pair trivially with one another and which contains every element pairing trivially with all of Λ. This is the Lagrangian condition.

$$
\Lambda^\perp=\Lambda,\qquad L_\Lambda^*=L_\Lambda
$$

Take all lifts of Λ to form an intermediate lattice between L and L*. Testing against this larger lattice amounts to testing against Λ as well as L. Thus its dual corresponds to the perpendicular subgroup, which is Λ itself.

Now apply chapter 520 to the new lattice. The index is one. Its theta functions form a line, so the nonzero generator θ is unique up to a scalar. Forget the additional period conditions and this same θ belongs to the original, larger function space.

Still assumed are the chosen subgroup, the frame identification of torsion and the compatible multiplier on the enlarged lattice. We have fixed a line, with no preferred numerical scale.

## 522 · Why give different names to proportional coordinates?

For each t in H choose a lift and apply a normalized shift to θ. Changing the lift by a period changes the raw translation factor. The normalization cancels it by the integral pairing law. Call the resulting section Xₜ. Its index now has a meaning independent of the lift.

$$
\begin{gathered}U_sX_t=c(s,t)X_{s+t}\\X_\ell=X_0\quad(\ell\in\Lambda)\end{gathered}
$$

Here U is a chosen lift of translation to sections, and c is a phase, multiplicative in each argument. Acting on Xℓ=X₀ gives c(t,ℓ)Xₜ₊ℓ=Xₜ. So the list repeats lines. Keeping all the labels makes every translation into a permutation with known factors.

Negation also acts uniformly. It preserves the seed line, so its single scalar affects the entire list together as t changes to −t. This will constrain an unknown scalar in chapter 534.

Still assumed are the normalization and symmetry laws. The analytic coordinates motivate the abstract theta structure. On a different base the corresponding laws must be supplied there too.

## 523 · Which size can survive a change of representative?

A valuation v measures divisibility here, with integral elements of size at most one. Raw values f(a) vary with the lift of a torsion point. Undo the exponential from translation before evaluating. Take the supremum over all torsion points.

$$
\begin{gathered}s_f(a)=v(e^{-B(a,a)/2}f(a))\\\|f\|_v=\sup_a s_f(a)\end{gathered}
$$

Changing lifts leaves roots of unity from the pairing and finite order multiplier. Their size is one. The supremum still needs a bound. If n kills the multiplier, then f raised to 4n and the function z ↦ f(2z)ⁿ have the same type. Chapter 520 expresses the former in translates of the latter.

Include the point being tested and those shifts in a subgroup finite modulo periods. Its maximum M satisfies M⁴ⁿ ≤ C Mⁿ for a coefficient bound C independent of the point. Large M is impossible. Conversely a nonzero function survives on some torsion point by density and continuity of the original function.

Still assumed are ampleness and the finite order condition. Even finite positive suprema for two functions could occur in different places. Equality of the product norm with the product of norms needs another argument.

## 524 · Why take the fourth power of an average?

In place of the diagonal, feed the adjoint action and the original action of c into the two slots of K. When κ = c−c* is nonzero, regroup the lattice sum by the finite kernel of κ on the torus. Integrating leaves a Gaussian factor and a finite sum S of quadratic phases q.

$$
\begin{gathered}S=\sum_z q(z),\quad q(z)^{N^2}=1\\\overline S^{\,4}=S^4\end{gathered}
$$

Here N counts kernel elements. Conjugation replaces q by its inverse, which is q raised to N²−1. Write that exponent as a sum of four squares. The corresponding quaternion matrix multiplies the sum of four quadratic forms by this exponent, and is invertible on quadruples since the exponent is coprime to N.

Expanding S⁴ is exactly a sum over quadruples. Permuting them by that matrix turns the summands into their conjugates. After the Gaussian calculation, the twisted mean multiplied by the conjugate determinant of the adjoint action also has real fourth power.

Still assumed are the Hermitian action and integral form. A real fourth power permits an imaginary original sum. The use of this identity to establish multiplicative norms lies beyond this reading.

## 525 · How do higher powers rule out a common zero?

Let Ball(g) mean all theta functions of the same type with norm at most that of g. Every coordinate in chapter 522 has the same norm. The span over the valuation ring contains all dual shifts of X₀. A separate integral spanning lemma puts every member of its ball in that span.

$$
\begin{gathered}d=r^j\\\operatorname{span}_{\mathcal O_v}\{X_{t_1}\cdots X_{t_d}\}\\=\operatorname{Ball}(X_0^d)\end{gathered}
$$

The product of balls means sums of products. One inclusion follows by bounding sizes. For the reverse, compare the shift of fʳ by b with fʳ⁻¹ times the shift of f by rb. The extra periods of the seed make the multipliers agree on the larger lattice. This lets the integral spanning argument work there too. The enlarged lattice contains every vector whose r-fold multiple is a period. Iterating the r-fold identity gives the displayed degrees.

Take the trivial valuation. Every nonzero number has size one and the required good reduction conditions are proved here. At any z, chapter 519 gives a degree r function nonzero there. If all coordinates vanished at z then so would every degree r product and hence that function. Thus the degree one list defines a projective point everywhere.

Still assumed for other valuations are the good reduction conditions, including multiplicativity and the specified units. Absence of common zeros alone does not prove separation of points.

## 526 · Where does the finite stopping rule come from?

In a chart, set one coordinate equal to one. After reduction, think of the leading monomial of each nonzero homogeneous relation as a term we can replace by smaller terms. The resulting triangular system lifts because its diagonal entries remain units. The exponents of replaceable terms form an ideal M, closed under adding exponents. Count the remaining monomials of degree rʲ. We want an upper bound σ(j) on this count.

$$
\begin{gathered}a_j=\#\{u:|u|=r^j,\ u\notin M\}\\(\forall j\le d,\ a_j\le\sigma(j))\\\Longrightarrow\forall j,\ a_j\le\sigma(j)\end{gathered}
$$

Why should some d work uniformly? Start with a smaller ideal. If it already meets every bound, all larger ideals do. Otherwise choose one failed degree. Any larger ideal passing that test must remove at least one of the finitely many survivors there.

Branch on which survivor to add. Each branch strictly enlarges the ideal. Noetherian induction rules out endless enlargement, and finite branching lets us take a common bound across the branches.

Still assumed are finitely many variables and fixed target counts. The lemma proves existence of a cutoff. It supplies neither a small numerical value nor a test covering every integer degree.

## 527 · How can sampled values enforce flatness?

Write T for relations valid in every comparison fibre and I₀ for the special fibre ideal. We cannot assume T reduces into I₀. Use only relations in T whose reductions are already in I₀ to define leading terms. The remaining monomials are called standard.

Choose labelled sample points defined over the local base. For each tested degree evaluate the monomials there. In the special fibre, division by leading terms gives spanning by standard monomials. In each tested degree the vanishing test and the prescribed rank σ give a square minor of size σ on standard monomials with nonzero determinant. This determinant lifts to a unit.

$$
\det A\ne 0\bmod\mathfrak m\ \Rightarrow\ \det A\in R^\times
$$

Suppose one more standard monomial were available. Append it and form a relation from cofactors. Its evaluations are larger minors, zero in every comparison fibre and in the special fibre. The vanishing tests put this relation in both required ideals. The unit minor keeps its reduction nonzero. Some term must therefore lead, impossible since every term was standard.

Chapter 526 propagates that upper bound. The assumed ranks in all power degrees force equality, so the spanning lists are bases on the fibres. After division, the coefficients of a remaining relation must vanish in all comparison fibres. The maps jointly detect zero, so those coefficients vanish over the base too. As the chart coordinate equals one, we can pad a polynomial up to a large power degree. These free pieces give flatness, and reduction gives the intended chart ideal.

This is the bridge back to chapter 493. The closure has a projective embedding and the prescribed dense complex samples. Flatness prevents relations from creating extra torsion in the family.

Still assumed are a reduced base, enough specializations meeting the cutoff, the ranks in all power degrees, the finite vanishing tests and the separating comparison family. Flatness by itself does not make every fibre reduced.

## 528 · What can disappear at a point but survive nearby?

In the dual numbers ε is nonzero but ε²=0. Every field image sends ε to zero. A smooth group near its identity has coordinates for displacements in a square-zero ideal. Addition of these tiny displacements becomes ordinary vector addition because every product of two errors is zero.

$$
\begin{gathered}\varepsilon^2=0,\quad m(\varepsilon v)=0\\m\text{ a unit}\ \Rightarrow\ \varepsilon v=0\end{gathered}
$$

One application is analytic. A first jet records a value and a first derivative. Subtracting a constant jet leaves a tiny displacement. Over the complex numbers, if multiplying by a nonzero integer erases this derivative, it was already zero.

Another application is local. Let I cut out where a section killed by the unit m is zero. Vanishing on a nonempty affine test makes I proper. Modulo I² the remaining error lies in I/I², so the calculation kills it. Thus I=I². Finite generation and the local Nakayama lemma give I=0.

Still assumed are the smooth group hypotheses and, in the last step, a local base. If m vanishes in the ring then every first-order displacement is killed by m, so the inference would fail.

## 529 · What exactly is being paired?

Forget the coordinate names of a line bundle and keep its class C. For a point y defined over a test scheme, C(y) means the class pulled back there. Addition of classes means tensor product. Measure how far this assignment is from additive by taking a second difference.

$$
\begin{gathered}\langle y,z\rangle=C(y+z)-C(y)\\{}-C(z)+C(0)\end{gathered}
$$

For the toy rule C(t)=t²+7 the answer is 2yz. The constant disappears. In the geometric proof the parallelogram law gives a recurrence forcing linear growth in integer multiples of one input. Over a local base, where the class at the origin vanishes, multiplication by m pulls C back to m²C.

The family supplies more. Its special endomorphism β can move across the pairing if we replace it by its conjugate. For β−b the proof looks at the difference F(b) between the proposed sides. The recurrence F(b−1)+F(b+1)=2F(b) spreads equality at b=0 and b=1 to every integer in both directions. Repetition handles powers. This is how chapter 533 will move a conjugate factor. A separate reconstruction law gives

$$
C(y)=\langle\beta y,y\rangle+C(0)
$$

That last formula avoids trying to divide by two in a group where doubling might lose information. It becomes decisive when y is the universal point, the identity map from the whole group to itself.

Still assumed are the class laws of this family. The reconstruction formula is an explicit part of those laws. The pairing in this chapter takes values in classes of bundles, unlike the complex phases in chapter 522.

## 530 · When can a translation act on sections?

Pair y with the universal point. On a local base the terms pulled back from y alone and from zero vanish. The remaining difference compares the class before and after translation by y.

$$
\langle y,\mathrm{id}\rangle=t_y^*C-C
$$

Zero difference means there is an identification of bundles. Use it to pull sections back along translation. Such an operator Ψ is called a lift. A lift also gives the class equality, so this is a genuine equivalence.

Two identifications can differ by multiplication by an invertible function. If all global functions come from the base, the ambiguity is one scalar. This is weaker than fixing every coordinate, even though the same scalar affects every section.

Still assumed are the local base for the equivalence and the constant functions condition for proportionality. The conclusion is existence of a lift. A nonzero torsion point can still have one.

## 531 · Why does the number of labels kill a translation?

Put n=|H|. First suppose an operator T carries the translated seed to the corresponding translate of its image. This is the compatibility we need to test.

$$
\begin{gathered}T X'_s=U_s(T X'_0)\\P=\sum_{\ell\in\Lambda}U_{-\ell}\end{gathered}
$$

Apply P to the list in chapter 522. Each repeated line picks up two phases, one from shifting and one from returning to the chosen label. The sum of their squares vanishes off Λ by the theta law. On Λ all entries are X₀. Since the list spans, P sends every section into the span of X₀.

But every summand fixes T X′₀ by compatibility. Their number is a unit, so T X′₀ itself is a multiple of X₀. Compatibility propagates the same scalar to all coordinates, giving equality of linear systems for a lift.

Why does T=Ψⁿ qualify? Both Ψⁿ and (ΨUₛ)ⁿ lift translation by ny, since n kills the labelled shift. They are proportional. Thus Ψⁿ commutes with ΨUₛ. Translation is invertible, so its section lift Ψ is injective. Cancel Ψ and evaluate at X₀. That gives exactly the required compatibility.

The projective embedding now detects translation by ny as the identity. Evaluating at zero gives ny=0.

Still assumed are spanning, the theta laws, constant functions and the embedding. The calculation kills y by n. It leaves a second step before concluding y=0.

## 532 · Which kernel must the comparison kill?

If g factors through g′, two inputs identified by g′ must have the same g-image. For additive maps subtract the inputs. The question becomes whether g kills the kernel of g′.

$$
\begin{gathered}g=j\circ g'\\\Longrightarrow\ker(g')\subseteq\ker(g)\end{gathered}
$$

For the converse we need more than a rule on field points. Here g′ is an isogeny. Its nonzero class multiplier makes the fibres finite, since a power of the embedding bundle becomes trivial on a fibre, making that proper fibre affine. Surjectivity is supplied separately. Flatness is proved near a generic point of the special fibre and spread by translations and descent.

Over the Artinian base the kernel is given by a finite algebra. Localize it at maximal ideals. These Noetherian local test rings are finite as modules over the base. They may have infinitely many elements and can contain nilpotents as in chapter 528. Killing the kernel on every such test makes the vanishing ideal zero globally. Faithfully flat descent now produces j.

Still assumed are the isogeny and the indicated base hypotheses for this converse. Chapter 499 still owes us the actual kernel calculation.

## 533 · Where does the second annihilator come from?

Here is what the word rigid costs in the source. After every pullback of the field object to a Noetherian local ring, global functions on the group must be constant over that base and the named coordinates must span all sections. Only the indicated source object needs this assumption for the vanishing argument.

The pairing vanishes against every test point after base change. In particular it vanishes against the universal point. Chapters 530 and 531 give n y=0, where n=|H| is a unit. In characteristic p, this makes n coprime to p.

$$
\begin{gathered}ny_0=p^m y_0=0\\an+bp^m=1\ \Rightarrow\ y_0=0\end{gathered}
$$

The subscript matters. The lemma needs the p-power equation only after passage to a nonzero test ring. In the neighbour application the kernel hypothesis already gives it on the local test itself, since y is obtained from u by linear maps. In general chapter 528 carries vanishing back to the local section using n.

There is a second coprimality argument in the application. Now both conjugate powers kill g(u). Their ideals generate one, so g(u)=0. Chapter 532 yields the desired factorization.

Still assumed are the kernel power bound, pairing test and spanning condition. One use of coprimality involves integers, the other elements of the arithmetic ring.

## 534 · How does an odd number of labels remove the ambiguity?

Assume j respects the arithmetic action, the pairing on all test schemes and every level point. By chapter 529 the class can be recovered using β. The origins contribute zero over the local base. Thus j pulls back the target class to the source class and has a lift T on sections.

Comparing translation on either side of T only gives proportionality. Bring in inversion J as well. On the spanning list the theta laws give

$$
U_{2s}J U_s=U_s J
$$

Look first at an index t. On the left it moves through t+s, −t−s, then s−t. On the right it moves through −t, then s−t. The character laws make the phases agree too.

Move T past the two operations for s and inversion in opposite orders. The same two unknown scalars occur in both expressions. Evaluating at the target label −s leaves a common unit phase, hence T X′₂ₛ = U₂ₛ(T X′₀). No division by an unknown scalar is needed. Odd order makes doubling onto. Chapter 531 now identifies the entire pulled back linear system.

Finally equal arithmetic base maps and matching coordinates at all level points determine the base object by an explicit separation property of the family. The embedding then identifies the maps into the total space.

Still assumed are separation, a source pulled back from an object with spanning coordinates, and compatibility of j. The proof uses oddness here in addition to invertibility of the order in chapter 531.

## 535 · What did the count actually accomplish?

Follow one pair of neighbours. The earlier section counts determine exponents in local equations. That controls which kernel elements are killed after multiplying by the conjugate factors. Chapters 532 and 533 turn the two comparisons into an additive factor j.

$$
\begin{gathered}g=j\circ g'\\x'=x,\qquad i_x\circ j=i_{x'}\end{gathered}
$$

The second line has extra inputs. To check arithmetic linearity of j, precompose both proposed maps with the surjective flat map g′. They agree because g and g′ are linear. To check the pairing, pull back along that cover and use the equal class multipliers. Here the second variable comes from an integral abelian variety over a field and its maps are additive. The difference class, trivial on the cover, therefore comes from its restriction at zero in the second variable, where both pairings vanish. This extra argument is why the comparison works on arbitrary points.

The base maps and level labels must still agree, and the object on the source side of j must have spanning coordinates. This is the other neighbour from the one used to kill the kernel in chapter 533. With those in place chapter 534 gives the second line. Chapter 495 used the same rigidity argument for complex models to identify their marked points.

Now reread chapter 499. Counts govern the local equations, kernel tests produce a map, and the labelled coordinates determine which object that map reaches. This explains the identification used in counting neighbours before chapter 512 returns to weights.

Still assumed are the earlier local equations and the construction of a family satisfying all these conditions. In particular the general good reduction argument remains open in this reading. This comparison alone gives no conclusion about zeta zeros.
