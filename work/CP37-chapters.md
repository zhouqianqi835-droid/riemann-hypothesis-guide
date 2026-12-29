## 379 · Can one local rule determine a global extension?

Chapter 368 attached a fraction to a local pairing. Chapter 372 needed global symmetries that look a certain way at a prime. This time we will go further. Given a rule χ at one prime w, can we build an extension of fields that realizes the rule there while satisfying conditions elsewhere?

A character turns multiplication into addition of fractions modulo one. The source also writes the same values multiplicatively. In this chapter use addition, so a trivial value is zero. We want a prime degree p, and our nonzero local character is killed by p.

$$
p\chi=0,\qquad \chi\ne0
$$

Here is the apparent contradiction in the target. At w the proof wants a global character ν to give zero on every local input. Yet the field it constructs from ν must detect χ at w. The key is which character defines that field.

$$
\nu_w=0,\qquad(\nu+\nu^c)_w=\chi
$$

Conjugation c exchanges w with a different place. Chapters 380–390 explain which collections of local readings can come from a global character. Chapters 391–395 place the information at the conjugate prime. Chapters 396–398 check that the extra structures needed for the next argument survive.

Still assumed are a CM field with the specified Weil data, a split place w and the local power condition in chapter 394. These restrictions matter to the construction.

## 380 · What is an idele, and why use one?

A rational number can carry instructions at several primes. For 75/2 the orders at 2, 3 and 5 are −1, 1 and 2. Every other order is zero. In a number field, a finite idele lets us choose a separate nonzero local number at every finite place, subject to the same finiteness rule on orders.

$$
\operatorname{ord}_v(a_v)=0\quad\text{for almost all }v
$$

A local unit has order zero. It can still differ from one. A principal idele comes from a single global number repeated everywhere. Another important tuple places a local number at w and one everywhere else. This lets us ask what a global character reads at w.

There is an additive cousin, the adele. For a totally complex field, strong approximation here says that diagonal field elements together with arbitrary additive changes at a nonempty set of finite places have dense sum in the full adeles. The proof separates a hypothetical missing point on a quotient and uses Fourier analysis to rule it out.

For multiplicative characters the key argument is different. An open kernel contains a neighborhood of one. Outside finitely many places that neighborhood allows arbitrary local units placed individually there. Hence the character ignores those units, even though it may detect uniformizers at infinitely many places.

Still assumed is the restricted product topology. A finite idele omits the infinite places. It may have infinitely many components different from one.

## 381 · Which way does volume change?

At a place with q residues, multiplication by a uniformizer π sends the local integers onto one out of q equal residue classes. The volume of the image is divided by q. The index of that image is q. The two conventions run in opposite directions.

$$
\frac{\mathrm{vol}(\pi O)}{\mathrm{vol}(O)}=\frac1q,\quad [O:\pi O]=q
$$

For two lattices where neither contains the other, compare both to their intersection. This defines a ratio of indices. The matrix version reduces to diagonal scaling by integral changes of basis. The determinant records the resulting factor.

For a finite idele the generalized index is the inverse finite absolute value. In the full product formula the infinite places restore balance for a principal tuple. Omitting them can leave a nontrivial factor. This is one reason the statement of reciprocity must specify which places it includes.

A field norm gives another conversion. If a place upstairs has residue degree f over the place below, a local element of order k upstairs has norm of order fk downstairs. One upstairs residue digit has as many possibilities as f downstairs digits.

$$
\operatorname{ord}_v(Ny)=f\,\operatorname{ord}_w(y)
$$

Still assumed are the indicated valuation and measure normalizations. The determinant calculation is background. The norm compatibility in chapter 383 also needs the Galois action.

## 382 · How can finitely many places control the rest?

Choose a finite set T. Write U for ideles that are units outside T and P for the principal ideles. A principal tuple in U comes from a T-unit, a global number allowed to have nonzero orders only in T.

$$
P\cap U\simeq\mathcal O_{K,T}^{\times}
$$

We can enlarge T until every idele is a product of a principal tuple and a member of U. The obstruction to matching a list of orders by a global number is an ideal class. There are finitely many classes. Include the places needed by representatives of those classes, and the remaining mismatch can be absorbed inside T.

The T-units form a finitely generated group. Their order map to the integer coordinates indexed by T has ordinary units as kernel. Its image has full rank since a power of each prime ideal is principal. If s counts the infinite places, the rank is

$$
r=|T|+s-1.
$$

Modulo pth powers each free generator now contributes p choices. The finite torsion subgroup can also contribute. Chapter 392 needs only finiteness, because it can then deal with one offending class at a time.

Still assumed are finiteness of the ideal class group and the unit theorem for ordinary units. The principal factor and the factor in U need not be unique.

## 383 · Why does a uniformizer give inverse Frobenius?

An Artin map turns a local nonzero number into a symmetry, observed through the abelian quotient where commutators disappear. Use an additive character ξ to read it. Chapter 368 supplies the coordinate for the resulting symbol. For a nonzero local input x the rule reads the negative of the invariant of the local cyclic class. When x comes from the global field, the proof also identifies that class by restricting the global symbol.

$$
\xi(\mathrm{Art}_v(x))=-\mathrm{inv}_v(\xi,x)
$$

An unramified character with value r at arithmetic Frobenius gives invariant r on a uniformizer. So the Artin reading must be −r. Start with any Frobenius φ. Unramified characters cannot detect the discrepancy between its inverse and the desired symbol. Character separation places this discrepancy in the image of inertia. Multiplying φ by the correcting inertia element preserves its residue action and makes its inverse represent the symbol exactly. Units map into the image of inertia.

$$
\xi(\mathrm{Art}_v(\pi^k u))=-kr
$$

The last formula assumes ξ kills inertia. The unit u can matter for a ramified character. When changing fields, taking the norm of a local number downstairs matches mapping its Artin symbol from the smaller Galois subgroup into the larger group. Both sides can be compared character by character.

Still assumed are the local invariant theorem and the comparison of the decomposition group with the group of the completion. All these equalities of symbols take place after abelianization.

## 384 · Did a choice operator assume the map exists?

In the local Artin file the global map appears as Classical.epsilon applied to a desired property. This operator can select an object of the right type even when the property is impossible. The definition alone gives no permission to use the product formula.

The next file proves that for a finite idele a and every continuous character ξ the required value makes sense. Almost every component is a unit, and almost everywhere the character kills inertia. Outside the union of the two finite exceptional sets the factor is one.

$$
\xi(\mathrm{Art}(a))=\prod_v \xi(\mathrm{Art}_v(a_v))
$$

Use multiplicative notation here. The finite product respects multiplication of ideles and addition of characters, the latter becoming multiplication of values. Duality for the profinite group therefore realizes these simultaneous answers by an actual homomorphism into the topological abelianization.

Now the existence premise of the earlier conditional lemma is satisfied. Only at this point can the chosen map be used with that formula. This is a useful place to audit the apparent shortcut by following the proof of existence across the two files.

Still assumed is character duality. The exceptional places can depend on both the idele and the character. There is no single universal finite list.

## 385 · How can averaging over primes force an exact bound?

Let L/K be a finite Galois extension of degree d. Take an open subgroup W of the finite ideles containing the norms from L and all totally positive principal tuples. Let h count its cosets. We want to know whether every coset is represented by a uniformizer at some prime of prime norm.

Sum all the characters of the finite quotient on a uniformizer. At the identity coset they all give one. Everywhere else they cancel. Thus the sum is an indicator multiplied by h. Separately, the number of places upstairs with the same norm as the place below has prime mean one and is at most d. Outside finitely many exceptions such a place makes the downstairs uniformizer a norm up to a unit, putting it in W.

The analytic input gives the trivial character mean one. Each other character has mean minus a nonnegative integer. Averaging the comparison above gives

$$
0<h\le d\Big(1-\sum_\xi m_\xi\Big).
$$

Even a single loss of one would make the right side nonpositive. Hence every loss vanishes and h is at most d. Translating the character sum to any coset gives positive mean for its indicator, so we can avoid any finite list of primes.

Still assumed are the analytic prime means. The integral size of the possible losses is essential to the conclusion that they all vanish.

## 386 · How can separate local zeros give one global zero?

Chapter 365 equated a zero cyclic class with being a norm. Locally we could have a different norm witness at every place. There is no reason those witnesses should be the components of one global element. Instead the proof compares two subgroups.

First consider the prime degree l case, with the infinite places under control. Choose S large enough to include ramification, the support of the element and the ideal-class data. Inside the S-units E let N be the norms of elements upstairs that are units outside the places over S. Let C be the elements whose tuple of local symbols at S is trivial.

$$
N\subseteq C\subseteq E
$$

The norm index formula of chapter 366 and the count of possible local symbol tuples give a factor l. Explicitly, on all ideles that are units outside S, the local symbol image has size l times the index of N in E. Restricting to principal S-units loses at most a factor l by chapter 385. Therefore

$$
[E:N]\le [E:C]\le [E:N].
$$

Finite index and containment now force equality of the subgroups. The proof reduces the general statement about vanishing of a class in H² to prime steps by passing to a normal core and using prime-index arguments. This is the local-to-global implication needed for reciprocity.

Still assumed for the general statement is that the class also vanishes on an open subgroup containing all complex conjugations. Checking only finite places would omit a hypothesis.

## 387 · How does one character handle every troublesome prime?

The goal is a product of local readings equal to one for a principal tuple. The local readings of a character ξ on x come from one cyclic class α. Almost all of them are trivial. Write nᵥ for the order of the reading at v. Restriction multiplies a local invariant by the local degree. A degree divisible by nᵥ makes that reading disappear.

$$
n_v\mid d_v\ \Longrightarrow\ d_v\,\mathrm{inv}_v(\alpha)=0
$$

We need a single auxiliary character χ already satisfying reciprocity, whose field has all those degree factors. The proof starts from cyclotomic characters. Doubling one in additive notation makes it trivial on principal tuples because the norm of a square is positive. At each relevant v and each prime l dividing nᵥ it excludes the subgroup where some multiplier prime to l kills nᵥ times the Frobenius reading. Escaping that subgroup supplies enough l-power order. For example, if nᵥ is twelve and l is two, a Frobenius value of order four fails because twelve already kills it. Order eight survives every odd multiple of twelve. The test asks for more divisibility than is strictly necessary.

Why can one choice avoid all these subgroups? The cyclotomic construction gives each forbidden subgroup infinite index. A finite union of such subgroups cannot cover the group of available characters. Choosing separately for each prime would leave this simultaneous requirement unresolved.

Over the kernel of χ the local invariants now vanish. Chapter 386 kills the restricted global class. Chapter 365 then rewrites the original α as a symbol for χ with a new input y. Equal classes give identical local readings, so the product for ξ and x equals the known product for χ and y.

Still assumed is the condition on complex conjugations in chapter 386. In particular, totally positive x satisfies the required condition. For a totally complex base field there are no real signs to check.

## 388 · What does a trivial global reading tell us?

The global Artin map is onto. Its image is closed because finitely many translates of the compact image of the unit ideles cover it. If it missed a point, a character could detect the point while killing that image. Then every prime would split completely in the extension defined by the character. The prime count forces that extension to have degree one.

Fix a character ξ cutting out a cyclic extension L/K. The kernel of its idele reading therefore has index equal to the degree. It contains the totally positive principal tuples P⁺ by reciprocity and the idele norms by compatibility. To use chapter 385 we need openness. Near one, ξ kills every local symbol of a tuple of units. The local norm test gives lifts, which are units by the order formula. Compactness makes the norm image of the unit tuples closed, so the separate lifts suffice for the whole tuple. The product subgroup is therefore open, and chapter 385 bounds its index by the same degree.

$$
\ker(\xi\circ\mathrm{Art})=P^+\,N_{L/K}(I_L)
$$

Here I denotes finite ideles. The conclusion factors a tuple as a positive principal tuple times a norm tuple. A related theorem concerns a single global number x. For a cyclic extension, if x is totally positive and is in the indicated local closures of norms at every finite place, a single global element has norm x.

These are different conclusions. The tuple identity leaves a free principal factor. The statement about one number uses the global vanishing of its cyclic class.

Still assumed is cyclicity in the norm theorem for numbers. Replacing the extension by an arbitrary one would require a separate argument.

## 389 · Why can we ask for a prime with a particular action?

Choose a nonempty open set W in a Galois group Γ and a finite list of places to avoid. Inside W choose a coset gU for an open normal subgroup U. We want a prime where arithmetic Frobenius lands in this coset. Artin symbols see only abelian information, while the quotient by U might be noncommutative.

$$
H=\langle g\rangle U,\qquad H/U\text{ cyclic}
$$

Change the base to the field fixed by H. In this smaller group a single character with kernel U can distinguish all cosets. By surjectivity take an idele representing g in the abelian quotient of H. Apply chapter 385 to find a uniformizer representing its inverse modulo the character kernel. The inverse compensates for the sign in chapter 383.

Choose the place upstairs of prime norm outside the exclusions. Its residue field then has prime size, so the field below has the same residue field. The arithmetic power remains the same on descending. The proof arranges that every Frobenius lift at the chosen place of the closure lies in W.

Chapter 372 applies this result to an inverse open set to obtain geometric Frobenius elements. Chapter 261 uses the freedom to avoid finitely many places when choosing auxiliary primes. Chapter 392 will ask for a prime that detects a missing root.

Still assumed are the prime-mean inputs to chapter 385. The theorem gives existence with exclusions. It supplies no numerical estimate for the first suitable prime.

## 390 · When does a character come from Galois symmetries?

We can now read a Galois character on ideles. Going in reverse is harder. Two ideles with the same Artin symbol must receive the same value. Equivalently the proposed character θ must vanish on the kernel of the Artin map.

$$
\ker(\mathrm{Art})\subseteq\ker\theta
$$

For a totally complex field the existence theorem shows that continuity and triviality on principal tuples suffice, for a target group with a T₁ topology, meaning single points are closed. First consider a character killed by a positive integer n when the field contains the nth roots of unity. Choose S large enough for chapter 382, the primes above n and the ramified places. Extracting nth roots of S-units gives Kummer characters.

There is an exact size comparison here. S-units modulo nth powers inject into the characters of a quotient of ideles. The quotient forgets principal tuples and tuples that are nth powers on S and units away from S. A separate index estimate bounds its size by the number of S-unit classes. Thus the Kummer characters exhaust its dual. An idele with trivial Artin symbol must be trivial in that quotient, so θ kills it.

If roots are missing, pass to an intermediate cyclic extension in the field of roots of unity. Pull the character up by the norm and induct on the remaining degree. The resulting character is invariant under conjugation. The proof uses this and the cyclic quotient to control commutators on descent. After quotienting out commutators with the normal subgroup, that subgroup becomes central. Every element is now a central element times a power of one chosen lift, so any pair commutes. Finally fraction-valued characters separate the remaining points.

Still assumed are the index bounds and the continuity hypotheses. The direction of the kernel inclusion is crucial. A character of a quotient must ignore everything forgotten by the quotient.

## 391 · What part of a local prescription can we keep?

Over a totally complex field, start with a finite idele character ψ killed by a prime p and with open kernel. It may fail on principal tuples. Grunwald’s theorem here keeps the prescribed readings at every place in a finite set S, and also on units at all places whose residue field size is not prime.

We are free to change the remaining readings. Enlarge S to T as in chapter 382. Inside the tuples U that are units outside T we seek an open subgroup B. Write P for the principal tuples. The two conditions are

$$
U^p\subseteq B,\qquad \psi|_{P\cap B}=1.
$$

The overlap condition means that on PB the prescription θ(ab) = ψ(b) for a in P and b in B is unambiguous. A different factorization changes b by an element of the overlap. Divisibility of the group of fractions modulo one allows extension to the entire idele group. The open part of the old kernel inside B keeps the extension continuous.

An extension might acquire larger order. But every tuple is a product of a principal tuple and an element of U. Its pth power therefore has trivial θ value, by the first condition and the original p-power rule. Explicitly, for u in U we have θ(u)ᵖ = θ(uᵖ) = ψ(uᵖ) = ψ(u)ᵖ = 1. This uses the original ψ on u itself, even if u lies outside B. Chapter 390 then realizes the extension as a Galois character.

Try to weaken that premise. In the additive group modulo four let B consist of zero and two. Assign two the value 1/2 modulo one. This reading on B is killed by two. Extending it forces the value at one to be 1/4 or 3/4, both of order four. The original ψ prevents precisely this failure.

Still assumed is the construction of B with the promised local inclusions. The next chapter removes precisely the principal classes that could spoil it.

## 392 · How does an extra prime remove a bad class?

Look at a T-unit x whose principal tuple has a forbidden nontrivial value under ψ. Since ψ is killed by p, x cannot be a pth power. Choose a pth root r of x. We need a symmetry that fixes the pth roots of unity yet moves r.

$$
r^p=x,\qquad g(r)\ne r
$$

If none existed, r would lie in the field obtained by adjoining the pth roots of unity. Its degree d divides p−1. Taking norms would make xᵈ a pth power. Since d and p are coprime, an integer combination of them equals one, making x itself a pth power. This contradicts the bad reading.

The required symmetries form a nonempty open set. Chapter 389 finds a prime of prime norm outside T with such a Frobenius. If x had a local pth root there, all its roots would be that root times roots of unity. A decomposition symmetry fixing those roots of unity could not move r. Thus this prime detects the failure.

Choose a detecting prime for each bad class of T-units modulo pth powers. Require B to consist of elements of U that are local pth powers at these finitely many primes. Changing the representative by a global pth power cannot fool the test. Every promised local insertion in chapter 391 has component one at the detecting primes.

Still assumed are the finiteness in chapter 382 and the prime choice theorem. Distinct bad classes need not have distinct detecting primes.

## 393 · Why send the rule to the other prime?

Return to the apparent contradiction in chapter 379. A CM field has complex conjugation c, which the code calls star. At a split place w, conjugation takes w to a distinct place. Define a prescription ψ on finite ideles b by conjugating first and then reading the w component.

$$
\psi(b)=\chi((c b)_w)
$$

If b is supported at w, then its conjugate has component one at w. Hence ψ is trivial there. Conjugate b first before feeding it to ψ and the two conjugations cancel. We get precisely χ on that same local input.

Ask chapter 391 to preserve both w and its conjugate, together with the places above p. The resulting global character ν is trivial on inputs at w. Its symmetrization σ adds the value at the conjugate symmetry. Under Artin, the sum of two fractions becomes a product of values.

$$
\begin{gathered}\sigma=\nu+\nu^c\\\sigma_b=\nu_b\,\nu_{c b}\end{gathered}
$$

The last line writes ν with subscript b for its multiplicative value on the Artin symbol of b, and likewise for σ. For b supported at w it gives one times the desired answer. This is the reason the code can demand a trivial and a nontrivial local reading in consecutive lines.

Still assumed is compatibility of Artin with conjugation. If the two places coincided, this separation of the prescriptions would fail.

## 394 · Why do the exceptional places stay unramified?

At a place u fixed by conjugation, this construction needs the character to ignore every unit. The exceptional places used for corrections had prime norm. A field hypothesis now earns its keep. In this CM setting with a primitive 5040th root of unity, a conjugation-fixed place has square norm. Thus it is outside that list.

At a place over p we already asked for agreement on all inputs. The only possible issue is the conjugate of w, where the local rule may be nontrivial. If w lies over p, the hypotheses on a unit x give

$$
\chi(x)^p=1,\qquad \chi(x)^{q-1}=1.
$$

Here q is the residue field size at w. Since p divides q, the two exponents are coprime. Therefore the unit reading is trivial. The rule may still see a uniformizer. This explains the exact role of the condition called tame in the source.

The set of places fixed by conjugation or above p is stable under conjugation. Thus both terms of the symmetrization kill local units there. By local reciprocity this is precisely the condition that inertia is in the kernel.

Still assumed is the root-of-unity hypothesis supplied by the Weil data. Prime norm alone need not imply splitting for an arbitrary CM field.

## 395 · How can the prime be split and still have only one place above it?

Let F be the field fixed by the kernel of σ, the symmetrized character of chapter 393. The character is killed by p. Its local value χ is nontrivial, so its image is a nontrivial subgroup of the p fractions killed by p. Since p is prime the image has order p.

$$
[F:E]=|\mathrm{im}\,\sigma|=p
$$

Let D be the group preserving a chosen place above w. Its image under σ contains a nontrivial value, by the comparison of local and decomposition group readings. That already forces its image to have order p. The remaining factor counts the places above w.

$$
\#\{u\mid w\}\,|\sigma(D)|=p
$$

There is only one u over w in F/E. But the split condition asks whether conjugation moves u. It must, because conjugation already moves w below it. The word split refers here to the relation with the maximal real subfield. These are two different extensions in the same sentence.

There is a third condition nearby called matched. It requires every nonidentity automorphism of F over E to move each place above w, with residue size unchanged and trivial local μ. In a nontrivial extension a unique place above w cannot meet that motion requirement. The construction here asks for a split place, and never calls this particular prime matched.

To see that F itself is CM, the proof checks that conjugation preserves the kernel of σ and provides a conjugate for each element that works under every complex embedding. This invokes the CM criterion from the supporting file.

Still assumed is the nonzero local witness. A character merely killed by p could be zero and give degree one.

## 396 · Where does the sign at a fixed prime come from?

The field still needs a splitting character υ to support the Weil data used in chapter 45. This is a character on full ideles, including infinite components. On tuples that are units at all finite places, it multiplies the complex phases at the chosen embeddings.

$$
\upsilon(x)=\prod_\tau\frac{x_\tau}{|x_\tau|}
$$

To build one in the original field, the phase rule must give one whenever such a tuple is also a principal element times b times its conjugate. Once this overlap is checked the circle group allows extension. The key unit hypothesis writes every root of unity as δ divided by its conjugate for an integral unit δ, with product of the chosen embeddings of δ equal to one. That correction makes the relevant global factor real, so a sign calculation applies.

On conjugation-fixed tuples υ equals its own inverse, which leaves two signs. The proof identifies its kernel there with the real principal elements times norms. This identifies the sign with the quadratic character for the CM field over its real subfield.

$$
\upsilon(\pi_w)=-1\quad(cw=w)
$$

An arbitrary uniformizer at a fixed place need not itself be fixed. First find a conjugation-fixed tuple supported there with negative sign. Its reading is a power of the uniformizer reading. Since the latter squares to one, it must be negative. Raising it to an integer power therefore records the parity of its order. The local factor formula combines that finite sign with the phases at infinity.

Still assumed for the construction are the special unit property and field hypotheses. Chapter 397 uses an existing splitting character downstairs to obtain one upstairs.

## 397 · Why does dividing an order by two require a choice?

The Weil data include a self-duality equation at every place. The different is an ideal measuring the integral correction in trace duality. Moving to F changes this ideal. Keep the old scalar j, compose the splitting character with the norm, and choose a new finite idele β to correct the orders.

Write t for the order at u left by j and a finite idele with the same local orders as the different. The same order occurs at the conjugate place. We need integers b at these places satisfying

$$
b_u+b_{cu}=-t.
$$

If the places are distinct, give one the floor of −t/2 and the other the ceiling. The code introduces an order on places just to decide which gets the larger share. If conjugation fixes the place, we have only one unknown. An odd t would be impossible.

$$
cu=u\ \Longrightarrow\ 2b_u=-t
$$

Chapter 394 excludes ramification at fixed places. The relative different contributes nothing there, so the tower formula and the old self-duality equation give even order. The prescribed halves vanish away from finitely many places and so give an idele. Chapter 396 supplies the required sign.

Still assumed are the Weil data downstairs and a compatible choice of complex embeddings upstairs. The source uses the logarithm of a multiplicative valuation, with signs reversed from ordinary additive orders.

## 398 · What exactly has the field construction delivered?

We started in chapter 379 with a local character χ. We now have a prime-degree CM extension F/E, a unique place above w moved by conjugation, and Weil data upstairs. There are two more requirements in the definition of a step. One concerns norms and the other concerns integral traces.

Let μ be the complex idele character made from the original ν. The field F was defined using its symmetrization. Evaluating μ on z times its conjugate inserts precisely that symmetrization, so chapter 388 gives

$$
\begin{gathered}\mu(z\,c z)=1\\\iff z\in E^\times N_{F/E}(I_F).\end{gathered}
$$

There must also be an algebraic integer of trace one. The trace of one itself is p. If all integral traces lay in a proper ideal, some prime above p would contain them. Call that prime v and choose a prime P over it. Take x in the inverse ideal of P. For every a in v the product ax is integral, so its trace a·Tr(x) lies in v by assumption. Thus Tr(x) multiplies v into itself. Cancelling that nonzero ideal shows Tr(x) is integral. By the trace definition of the different, P divides the different. This contradicts the absence of ramification from chapter 394. Thus the trace image is the whole ring.

The next application chooses χ to kill a specified local subgroup, uses this field to change the base of an eigenform, and needs to carry information back. The supporting Hecke file separately proves commutation on level-fixed vectors under a local retraction and support conditions. A retraction reads back the chosen local input unchanged. Those operator hypotheses require their own checks. In particular the unique place from chapter 395 cannot substitute for a freely moving family of places.

Still assumed are the starting local character and field data. The linked application in IwahoriCompatibility is a preview. Establishing its base change and descent remains a separate task.
