## 490 · How can geometry turn a form into matrices?

A sphere and a torus can have the same number of points and still have different holes. Cohomology assigns vector spaces to a geometric object so that maps of the object give linear maps going the other way. For our arithmetic objects field symmetries also act on these spaces. That gives matrices, but at first we have many more matrices than we want.

We want the readings θ of one form. The proof puts Hecke operators T on the geometric spaces and forces each operator to act by the scalar read on the form. In a quotient this means imposing the relations

$$
[T_s v]=\theta_s[v].
$$

There are two dangers. All vectors might become zero. Even if some survive, the resulting Frobenius matrices might have nothing to do with the prescribed polynomial.

Two counts answer these questions. A count after reduction gives a polynomial equation. A count of complex fixed points protects the desired weights from disappearing. They must use the same operators. We will construct the common space, follow the first count to an equation and then return to the possible zero quotient.

Still assumed are the special odd-rank form and the field hypotheses of chapter 451. This construction does not yet determine the dimension.

## 491 · Which primes must the level avoid?

The geometric input is called PEL data. A polarization supplies a pairing, endomorphisms give extra arithmetic actions and level structure labels torsion points. A deeper level keeps more labels. But a prime dividing the level can be lost for comparison.

Write w for a place of E and u for the prime below it in the imaginary quadratic field. Besides a splitting and coprimality test at u, safety asks that the level avoid w and every place over the conjugate of u. Checking only the conjugate of w can miss another such place.

The construction first chooses an integer N avoiding a prescribed finite set B. A large factorial s is divisible by each residue field size for places in B. Taking r = s+1 keeps r coprime to s. The order of an auxiliary dual torsion group is also proved coprime to s. With j the degree bound for the PEL data, these factors make N.

$$
N=r^{j+1}\lvert T\rvert,\qquad N\mid\mathfrak N
$$

For every nonzero level divisible by N the construction supplies data good at every place safe for that level. Chapter 452 can now deepen the level while arranging exactly which further primes divide it. The proof also chooses the distinguished embedding so that the required weight can later be recognised.

Still assumed are the CM field, the quadratic subfield, the root of unity hypothesis and nonzero rank. Goodness is conditional on safety for the final level.

## 492 · How can a large prime remove hidden symmetries?

The source calls a level neat when a rational matrix y preserving the specified frame data and level, including the reflection, can only be the identity. For a stabilizer at level divisible by a large prime ideal I, set t equal to the trace of y minus n.

The congruence puts t in I. The frame conditions force the eigenvalues at each complex embedding to have absolute value one. Hence every conjugate of t is bounded by 2n. For d the degree of E, the field norm is a product of d such numbers.

$$
\begin{gathered}\mathrm N(I)\mid\mathrm N(t)\\|\mathrm N(t)|\le(2n)^d<\mathrm N(I)\end{gathered}
$$

This forces t = 0. Trace n alone would still allow a shear with ones on the diagonal. At another infinite place y preserves a positive definite form. In orthonormal coordinates the sum of squared distances from the basis vectors to their images is twice n minus twice the real trace. Zero total distance means every vector is fixed.

The caller chooses the extra prime away from the comparison places. This is how the later count can use trivial stabilizers.

Still assumed are the signed frame conditions and a second infinite place providing positivity.

## 493 · How do separate complex tori become a family?

Think of describing a varying torus by recording the positions of labelled points in projective coordinates. Theta functions supply these coordinates. Rescaling an entire coordinate list by a common nonzero number leaves the point unchanged.

$$
[x_0:x_1]=[a x_0:a x_1]\quad(a\ne0)
$$

The proof takes the reduced closure of these records in a product of projective spaces. Closure supplies a candidate base over the arithmetic ring R. It can add special fibres. Simply knowing the original complex tori would not tell us what lives on those fibres.

Here an imported construction extends the data to a family of abelian varieties. It uses good reduction along valuation rings, which let one follow a generic point to a special point. In particular the proof checks that the coordinates still span the required sections there. This prevents losing part of the coordinate system during the passage.

The ring R in chapter 452 is obtained by inverting elements avoiding all safe places. The proof checks the contraction of each maximal ideal before using the family theorem.

Still assumed are the theta construction from points and the good reduction results. Smoothness of the base needs another check.

## 494 · Why is the dimension exactly n−1?

Start with an analytic parameter ball of dimension n−1. The parameter map must detect every first-order motion. If a direction leaves the base still to first order, follow torsion points obtained by dividing lattice vectors by k. Their k-fold multiples are the zero section, and over the complex numbers multiplication by k detects an infinitesimal motion.

Let k grow. Differentiating the uniformisation near zero forces the infinitesimal change of periods to respect multiplication by i. The rigidity property of this parameter space then forces the original direction to vanish. This gives the immersion on the generic side.

$$
\begin{gathered}\dim B=n-1\\\dim T_{\rm special}\le n-1\end{gathered}
$$

On the special side a deformation theorem bounds the tangent space from above. An arc through a suitable generic parameter ties these two statements together. A smoothness criterion using this arc produces a smooth neighbourhood. The neighbourhoods cover the base.

Here n−1 is the dimension of the parameter base. Adding marked points changes the geometric dimension. Neither number determines the rank of the Galois representation.

Still assumed are the deformation bound, the criterion along arcs and the required good reduction. A comparison of two bare dimensions would be insufficient.

## 495 · Why build a tower of covers?

A complex point is described using a frame x, a reflection J picking a line and a list P of marked vectors. A fibre power lets the marks vary on one abelian variety. Different descriptions can represent the same point. At the base the criterion is an isomorphism respecting the prescribed level.

For a finite list of translations g, record the starting point together with its translated points. Take the reduced closure of this graph, with extra level labels. Its projections to the base Z are called legs. The identity leg π forgets the extra information. Lean gives a map for every coset. At this level it guarantees the translation identities only for the specified indices.

$$
\begin{gathered}W_i\xrightarrow{\ p_g\ }Z\\W_i\xrightarrow{\ \pi=p_1\ }Z\end{gathered}
$$

A list can be enlarged to include each translation needed by a finite calculation. This is what the word tower buys us. At a sufficiently deep level a translation followed by a leg can be read as a single leg.

Could closure insert complex points outside the description? An arc argument uses the projection to the original point, extends the models and matches the marked vectors at the centre. This supplies surjectivity. Over characteristic zero the finite group of changes of labels acts freely and transitively in each fibre of π.

Still assumed are the extension and rigidity results for the families. The same freedom of the group action in every residue characteristic is not required.

## 496 · Why does the sum come from downstairs?

At a safe place w the neighbours are indexed by subspaces A of an n-dimensional residue vector space. To apply operator j, sum the pullbacks for subspaces of dimension j. The desired equation is

$$
\pi^*T_{w,j}v=\sum_{\dim A=j}p_{g_A}^*v.
$$

Changing the labels upstairs permutes the cosets with their coefficients. The whole sum is fixed even if a single summand moves. The descent theorem says that such invariant classes are in the image of π*. Its injectivity makes the answer unique.

To compare two orders of application, move both calculations to one deeper cover. Products are computed there by words in the translations. The local Hecke operators commute on level-fixed vectors, including the central factors from chapter 452. Pullback injectivity brings the equality back down.

All legs are defined over the base ring. Their pullbacks respect Galois symmetries, so the same injectivity argument gives commutation with Galois. We will need this for the quotient.

Still assumed are the transfer and descent theorems on cohomology. Injectivity alone only gives uniqueness.

## 497 · What does a subspace mean geometrically?

Write k_w for the residue field with q elements at the prime w. A w-torsion point is killed by every element of the prime ideal. The proof constructs an injective labelling σ of the adelic w-torsion by vectors in k_wⁿ.

For the neighbour indexed by A, a specific integral matrix acts on torsion labels. At w its reduction has kernel A. The level structure identifies these labels with torsion sections, so the isogeny ψ to the neighbour has the following test on them.

$$
\psi_A(\sigma v)=0\ \Longleftrightarrow\ v\in A
$$

A section specifies a point throughout the family. Labels distinct before reduction can meet at the special fibre. This is the source of the cancellation we need. The first problem is to show that at least one nonzero label reduces to zero.

Still assumed are the full level identification and safety at w. The displayed test describes the w-part of the kernel.

## 498 · How can an infinitesimal point force a collision?

Take a geometric point over an algebraically closed field k containing the residue field k_w. Use dual numbers k[ε] with ε² = 0. Forgetting ε sends a tangent vector at the origin to the origin. The Lie line in the source gives a particular nonzero tangent vector z killed by w.

Now count the torsion sections reducing to zero. Call their number m. The local equation theorem gives a parameter u at z with two properties in this case.

$$
u^m=0,\qquad u=0\ \Longrightarrow\ z=0
$$

Why a power? The sections through a point supply vanishing factors. The source proves divisibility using distinct section maps before reduction and a function detecting tangent directions. At the common reduction those factors give a power of a single parameter. Counting distinct reduced values would lose the exponent.

If zero were the only section, m would equal one. Then u itself would vanish and so would z, a contradiction. Thus some nonzero t reduces to zero. Every scalar from k_w lifts to an integer of E acting on the torsion. All multiples of t therefore reduce to zero. Its line W is invisible for this reduction.

Still assumed are goodness at w, the Lie line and the local equation theorem. The contradiction proves existence without choosing one t that works at every point.

## 499 · Why twist a neighbour by the missing dimension?

For a subspace A of dimension r let Φ be reduction on its labels. Each point in its image has the same number of preimages because the fibres of a homomorphism are translates of its kernel. Multiply that number by the size of the Frobenius power.

$$
\begin{gathered}|\Phi^{-1}(a)|=q^r/|\Phi(A)|\\q^{n-r}|\Phi^{-1}(a)|=q^n/|\Phi(A)|\end{gathered}
$$

Outside the image both counts are zero. Adding W to A preserves the image, so the weighted counts agree even when the dimensions differ. If q = pᶠ the twist uses f(n−r) iterations of p-power Frobenius.

Equal counts alone do not identify geometric objects. The local equations turn the matching exponents into factorizations of the reduced maps. Using the coprime conjugate factors and rigidity, the proof identifies the targets and checks the marked points. The twisted output v(A) now depends only on A+W.

This explains a coupled choice. Changing the exponent would change both the comparison of kernel multiplicities and the exponent in the later polynomial.

Still assumed are the rigidity and factorization results, and that W reduces to zero for this point.

## 500 · Why do the subspace coefficients cancel?

For each A of dimension r use the Möbius weight of the subspace lattice. Group the terms according to B = A+W.

$$
\begin{gathered}\mu(A)=(-1)^r q^{r(r-1)/2}\\F(B)=\sum_{A+W=B}\mu(A)\end{gathered}
$$

Instead of finding the individual fibres first, sum F over all subspaces inside B. If W is outside B the sum is empty. If W lies inside B this simply sums μ over every subspace of B. The finite field binomial identity gives a product with first factor 1−1 because B contains the nonzero W.

Every cumulative sum is zero. Subtract the sums for smaller subspaces, in increasing order of dimension, to get F(B)=0 for each B. Chapter 499 says all terms in this fibre give the same twisted point. Grouping further by that point preserves zero.

In a plane with W a line, the zero subspace and W cancel together. The other q lines contribute −q to the plane and the plane contributes q. This is the pointwise congruence relation promised by the tower.

Still assumed is the finite field binomial formula. The line can depend on the geometric point because cancellation is tested point by point.

## 501 · How does a point count become a matrix equation?

First work at a safe place away from ℓ. Write g for a symmetry acting on the residue field by the q-th power. Using smooth base change, lift a cohomology class over the valuation ring. Proper base change lets us detect the desired zero by restriction to the special fibre.

Absolute Frobenius on that fibre acts trivially on the cohomology used here. In the proof it can be moved to the coefficients, where fixing prime ideals leaves the relevant functions unchanged. The residue action of g is a different operation. Composing the power map with the inverse residue action restores the original coefficient map. Properness lets the proof use coincidences at geometric points to show that restriction to the cancellation locus detects cohomology.

Thus the twist for dimension j produces the power n−j of geometric Frobenius F = g⁻¹. Group the legs by j and use the injective pullback from chapter 496.

$$
\sum_{j=0}^n(-1)^j q^{\binom j2}T_j F^{n-j}=0
$$

For n = 2 the result reads F² − T₁F + qT₂ = 0 with the identity as the zeroth operator. The zero subspace has no central correction and its local representative is integral and invertible, so at a safe place its coset acts trivially. Over ℓ the proof uses a separate crystalline comparison on periods to get the corresponding relation.

Still assumed are the base change theorems and the crystalline comparison. The point count alone cannot replace them.

## 502 · Why take a quotient instead of picking eigenvectors?

Take the sum of cohomology spaces through twice the dimension of the base of the tower, with coefficients extended to the algebraic closure of the ℓ-adics. Call it V. Identify two vectors if their difference lies in the span of the errors below.

$$
Q=V\big/\langle T_s v-\theta_s v\rangle_{s,v}
$$

Since every T commutes with Galois, a symmetry carries each error to another error. Its action passes to Q. Every linear map satisfying the scalar equations kills these errors, hence factors through Q. This makes Q the largest such quotient.

A two-dimensional example shows the difference from a subspace. Let T send e₁ to 2e₁ and e₂ to 2e₂+e₁. At θ = 2 the eigenvectors span e₁. The quotient kills e₁ and keeps the class of e₂. The obvious map from the eigenline to the quotient is zero.

The images of the original spaces span Q. Chapter 501 can therefore be checked on those images, where each Hecke operator becomes the required scalar. This gives annihilation by the polynomial.

Still assumed are continuity of the original actions and the local comparison hypotheses. A zero quotient satisfies every annihilating equation. We need a way to keep each requested weight.

## 503 · What would certify a missing weight?

Look at the linear forms of weight h on the original spaces, with the coefficient embedding understood. If there were a nonzero family transforming by the required Hecke readings, it would factor through Q by chapter 502. The resulting weight-h form would contradict disappearance.

The commuting operators on this finite-dimensional space of forms therefore lack that joint eigenvalue system. A separation lemma gives a finite linear combination p of words in the operators. At the requested system it evaluates to one. On the space being excluded it vanishes.

$$
p(\theta)=1,\qquad p(T)|_{h}=0
$$

For a single diagonal operator with available values 2 and 3 and desired value 5, use (X−2)(X−3)/6. Its normalization is possible precisely because 5 is different from both available values.

Passing from forms to vectors costs work. Pair with a basis of forms of known weights. Those of weight h are killed after moving the operator onto them. For the other weights a vanishing theorem for distinct cyclotomic powers kills the pairing. The actual evaluation at θ includes the coefficient conjugation dictated by the embedding.

Still assumed are the separation lemma, the period basis and the vanishing theorem. We now have to contradict the existence of this p.

## 504 · What does “occurs in weight h” actually say?

Write Nullₕ for the following conditional test. If an operator is regular, its marked count must have the required finite support and the weighted sum for coefficient h must vanish for every allowed list of multipliers. Regularity tests every invertible matrix y over E and every adelic frame x. Whenever the Hecke coefficient at x⁻¹y⁻¹xK is nonzero, the characteristic polynomial of y must have distinct roots over the splitting field. This test comes before the sign restriction in the count.

Lean writes occurrence as the negation of universal nullity after each normalized p. In ordinary classical language this becomes

$$
\begin{gathered}\forall p\ \text{with }p(\theta)=1,\\\exists b,\quad\neg\mathrm{Null}_h(bp).\end{gathered}
$$

The extra multiplier b may depend on p. A nonregular product automatically passes the conditional null test. So a witness against it must be regular. Once finite support is available, a nonzero weighted sum witnesses failure.

Why does this contradict chapter 503? The comparison carries annihilation of weight-h vectors to a vanishing in geometry. On sufficiently deep covers the words in p act together. In every product bp the operator p acts first and kills the relevant vectors. The Lefschetz formula then gives nullity for every b.

Still assumed are the cohomological comparison and the fixed point formula. The next chapters explain the marked count and prove occurrence for our form.

## 505 · Why mark one root at a fixed point?

A coincidence means that translating the datum and multiplying its marked vectors by the chosen factors gives something isomorphic to the original. Record the frame coset xK and an invertible matrix y over E implementing the isomorphism. Neatness removes ambiguity from automorphisms.

The geometry also remembers a reflection. It acts by +1 on one line and −1 on a complement. For a contributing regular term, y has distinct eigenvalues at the distinguished embedding. A commuting reflection keeps each eigenline stable. Which one has the plus sign? Record its index μ. This completes the triple.

$$
J=2P_\mu-I
$$

Here P is the projection onto the chosen line along the other eigenlines. Lagrange interpolation produces it as a polynomial in y by taking value one at the selected root and zero at the others.

Changing the rational coordinates changes the representative. The count assigns one term per orbit of triples. Its Hecke factor reads the inverse matrix in the frame x. The weight depends on the characteristic polynomial and the marked root, so it survives the change of representative.

Still assumed are regularity and neatness. With a repeated eigenvalue the marked index might fail to identify a line.

## 506 · Where does the fixed point denominator go?

For each vector P the coincidence condition becomes a lattice congruence. Write Λ for the frame lattice. The multiplier is deliberately doubled in the nullity test.

$$
(I-2\alpha y)P\in\Lambda,\qquad P\bmod\Lambda
$$

Think first of a circle, with Λ the integers. If 1−2αy equals −5, exactly five distinct points modulo one solve the equation. The higher-dimensional count is a lattice index. In an integral basis of the lattice the matrix of I−2αy is the identity modulo 2. Its determinant is odd, hence nonzero. This is why the factor two was useful. The index is computed by multiplying that determinant over the embeddings.

Multiply these counts for the separate vectors. Each base choice also has as many lifts as the order of the group Δ of label changes. So a triple with solution count L accounts for L times |Δ| coincidences.

The local tangent expression has the corresponding denominator L. Summing over the fibre cancels it. The common nonzero factor |Δ| can be removed in the complex vanishing test. This explains why chapter 504 can use the orbit count without losing the geometry.

Still assumed are the tangent polynomial identification, the fixed point formula and finiteness at the chosen level.

## 507 · Why choose two auxiliary places?

Call the form φ. Since it has eigenvalues θ, the equation p(θ)=1 gives pφ=φ. At the first place a character average b₀ keeps the desired type. Its normalization works because the character is trivial on the part of the level fixing the nonzero form.

At a second place b₁ uses a strictly dominant diagonal, whose entries have strictly ordered valuations. The resulting operator on vectors fixed by the chosen pro-p Iwahori subgroup is injective up to an invertible central translation. The dominance condition also ensures regularity for the relevant positive powers.

$$
b=b_1 b_0,\qquad (bp)^k\varphi\ne0
$$

The terms of b₀p act trivially in the relevant component at the second place. This support condition lets them pass the second operation in the induction. Each step stays in the fixed space where injectivity applies. Every positive power is regular and has the required type at the first place.

We need the entire sequence of powers because a single zero trace is compatible with a surviving vector.

Still assumed are the two local conditions on a test eigenform and the injectivity result for the local operator.

## 508 · Why do reducible terms vanish?

Regularity guarantees distinct roots, but the polynomial may factor over E. Separate two nonempty coprime factors. A polynomial in the local matrix g gives an idempotent e selecting one part, by taking residues one and zero on the two factors. Neither e nor I−e vanishes.

Look at shears I+eY(I−e). The added part squares to zero. The cuspidal condition at the first place supplies one such element j on which the character is nontrivial. The splitting argument realizes jg by conjugating g with another shear.

Translation by this shear permutes a block of triples, multiplying every summand by the same factor. The block sum S obeys

$$
S=\chi(j)^{-1}S,\qquad\chi(j)\ne1.
$$

Thus S is zero. A separate counting lemma uses finite support in a block and trivial stabilizers at contributing points to pass to the orbit sum. This works with either choice of signs.

Still assumed are the local conjugation lemma, the cuspidal type and neatness. Reducibility alone gives no cancellation.

## 509 · Where exactly is odd rank needed?

At the distinguished infinite place the mark contributes one plus sign and n−1 minus signs. At the other places all signs are positive. The product across roots and places is

$$
(+1)(-1)^{n-1}=1\quad(n\ \text{odd}).
$$

This is the compatibility condition for a sign change theorem. On the contributing irreducible classes it supplies a permutation that changes the frame x to Ux with the required signs. The adelic matrix U commutes with the image of y. Thus the argument fed to the Hecke function stays fixed.

$$
(Ux)^{-1}y^{-1}(Ux)=x^{-1}y^{-1}x
$$

The polynomial and the mark are also unchanged. Matching terms after this permutation gives equality of the irreducible sums. Both reducible parts vanished in chapter 508. To combine the sums we need finite support on both sides with weight one. On the marked side this comes from the nullity assumption. On the definite side a separate finiteness theorem applies. We can now read the geometric count on the definite side.

Still assumed is the sign change theorem for irreducible polynomials. In even rank its product requirement fails here. This explains one reason for the odd-rank starting point of chapter 462.

## 510 · How can a single coefficient measure a trace?

At the distinguished embedding multiply only the marked root by X. At the conjugate embedding multiply every root except the complex conjugate of the marked root. At each other selected embedding multiply all n roots. If the selected root is r, its Lagrange factor from chapter 505 is evaluated at rX.

The nullity condition covered every list of multipliers. This matters here. A polynomial spanning argument converts vanishing on the resulting products of linear factors into vanishing for the Schur and determinant polynomials describing the character. The tower uses one more marked vector than the sum of the polynomial degrees over all embeddings. This bounds every individual degree and supplies the positive number of marks needed in the construction.

After summing over marks the interpolation identity gives the character value times a sum of powers of X. Write d for the number of infinite places and m for the determinant exponent. The conjugate and the other selected embeddings give a common shift D. The marked calculation supplies the exponents lⱼ.

$$
\begin{gathered}D=m(n-1+n(d-1))\\\mathrm{tr}(\xi(y^{-1}))\sum_j X^{D+l_j}\end{gathered}
$$

Taking the coefficient at D+lⱼ multiplies the character by the number of indices with that same exponent. This count includes j and is nonzero over the complex numbers. The definite trace formula and chapter 509 therefore turn nullity at this weight into trace zero.

Still assumed are the polynomial spanning and character identities and the definite trace formula. A zero trace for one operator is only the beginning.

## 511 · Why test every positive power?

Fix a normalized p. Suppose bp is null in the requested weight for every multiplier b. Choose b by chapter 507 and let A be the action of bp on the finite-dimensional space of definite forms.

The point of allowing every left multiplier is that each positive power is again covered by the assumption. No commutation between p and b is needed.

$$
(bp)^{k+1}=\big((bp)^k b\big)p
$$

Each positive power is regular and has the character type needed in chapter 510. Hence every positive power of A has trace zero. Both A⁰ and the zeroth power of the zero operator are the identity on the same space, so their traces agree too.

By the trace identities the characteristic polynomial is the one of the zero operator. All its roots are zero, so A is nilpotent. Some power must kill every vector. But chapter 507 kept the original form nonzero under every power. This contradiction proves occurrence for this weight.

Still assumed are finite dimensionality and the character comparison. The contradiction proves that some test works for each normalized p. It need not produce a preferred test.

## 512 · What reaches the original form?

The original jumps z can be negative. The coefficient construction chooses a large common determinant twist m so the relevant exponents lⱼ = z+m are nonnegative, with the index order adjusted for conjugate embeddings. With d infinite places set μ = mnd. Now the degree D+lⱼ from chapter 510 is exactly

$$
m(nd-1)+(z+m)=z+\mu.
$$

At the selected embedding the caller requests precisely the shifted list when its restriction to the quadratic field matches the specified embedding. Otherwise that list is empty. On the matching branch the auxiliary CM type picks no other embedding above the same quadratic embedding. This lets chapter 511 prove occurrence. When the place induced by the chosen embedding and the ℓ-adic identification is safe, chapters 503–504 rule out a missing jump in the quotient.

The same quotient satisfies the Frobenius equation. The caller twists by a character to remove μ and the scalar correction in the Hecke readings, as in chapters 452 and 484. We have now accounted for both promises from the geometry.

What is still missing? If a matrix satisfies a polynomial, two copies of that matrix satisfy it too. And requiring a weight to occur says nothing about the number of copies. This is exactly why chapter 453 removes duplicates before chapters 454–457 try to recover the rank.

Still assumed are the stated local comparisons, the character twist and the earlier geometric inputs. This step by itself neither computes the rank nor proves the final statement about zeros.
