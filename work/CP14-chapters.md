## 89 · What would make two theta integrals agree?

In chapter 83 we exchanged two lifts to get around a square. The key input was a comparison of theta integrals in chapter 81. Where did that comparison come from? Imagine trying to compare two measuring devices. You know how to feed one of them an arbitrary signal. You can calculate both answers only on specially prepared signals. You need a reason those calculations determine every answer you want.

Write X for the common space, V and U for the two partners. Their ranks add to the rank of X. For this part of the construction the smaller-side convention uses the opposite sign space when returning to chapter 81. The labels “large” and “small” name the two formulas even when the ranks agree.

At the finite places under study choose an integral rectangular matrix Z. One standard test stacks its rows on top of the variable rows R. The other multiplies it by the variable columns Y. On integral inputs with unit determinant in the indicated square matrix the two weights are
$$
\Phi_Z(R)=\chi^{-1}\!\left(\det\binom ZR\right),\qquad \Psi_Z(Y)=\chi^{-1}(\det ZY).
$$
Elsewhere the respective weight is zero. These functions are matched in the sense of chapter 81. Indeed, multiply the stacked matrix by an integral invertible completion K of Y in the chosen block order whose inverse ends in the rows R. The bottom blocks become zero and the identity. The top-left block is ZY. Taking determinants gives exactly the matching factor.

The proof has three jobs. Establish the comparison for standard tests in a larger space where an integral splits. Remove the added dimensions while preserving the requested real input. Extend from standard tests to every locally constant matched input. The last job also helps with the first one, so we start there.

Keep the real Schwartz tests fixed. For each tame character ν we need one c that works for every integral Z and every evaluation point g. Its size has to satisfy a second equation, with the same real A across characters.
$$
I_{\rm large}(\Phi_Z)=c_\nu I_{\rm small}(\Psi_Z),\qquad A|c_\nu|^2=L_*(e)\,\ell(\nu),\qquad e=\dim V-\tfrac12\dim X.
$$
Here X has even rank. L is the product from chapter 82, extended by reciprocals for negative e. The factor ℓ will be an equal-rank ratio. This intermediate statement allows zero. The final job in chapters 96–97 is to explain the separate argument that finds a nonzero ratio.

Still assumed are the definitions and transformation laws of the theta kernels. The two parts of this comparison feed the square law in chapter 83 and ultimately the common scale in chapter 88.

## 90 · How can the difference depend on only one test?

To prove an equality, subtract its two sides. We would like to treat the difference as a linear function of the column test Ψ alone. But the large integral reads the row test Φ. Why can we forget it?

Let F be the product of the local fields at the ramified places and O their integer rings taken together. A primitive column matrix has entries in O and a left inverse with entries in O. Think of a frame that loses no direction when reduced modulo the primes. A frame invertible on the left over F can still fail this integral test.

Group the changes of column basis into cosets modulo integral invertible changes. For chosen representatives r, the section of Ψ at Y combines the contributions
$$
S_\chi\Psi(Y)=\sum_{r\in {\rm GL}_b(F)/{\rm GL}_b(O)}\chi(\det r)\,\Psi(Yr).
$$
There is an unusual piece of Lean here. It extends the finite-support summation map linearly to all functions. This gives a total definition. The displayed finite-sum rule requires proof that only finitely many terms can contribute. The extension alone says nothing about convergence of an infinite series.

For primitive support and a left-invertible frame, exactly one coset makes Yr primitive. The value there may still be zero. Symmetric representatives also give a uniqueness statement for inverse representatives. The proof normalizes both blocks of a completion K. If g and u normalize the transposed rows and the columns, the adjusted completion J satisfies
$$
\det J\,\det g=\det K\,\det u.
$$
J itself need not be integral. Choose an integral invertible completion with the same inverse bottom rows. Its first columns differ by an integral invertible change of basis because both column frames are primitive. Comparing the two determinants supplies exactly the change in the character. This converts pointwise matching over O into matching of the two sections over F. The section relation is useful because it survives changes of basis that can move a primitive frame outside the integers.

Now cut Φ into finitely many pieces according to which inverse representative makes its transposed rows primitive. Compact support and local constancy justify the cut. Move each piece back by the determinant-weighted transformation law of the large integral. The result only reads the section of the other function. In symbols, for the invariant linear measurement Λ on rows there is a linear T on columns with
$$
\Lambda(\Phi)=T(\Psi)\quad\text{on pairs with matching sections}.
$$
This recovers the measured value. It does not assert that every original row function can be reconstructed uniquely from these measurements. Chapter 91 can now subtract the two integrals using a single input.

Still assumed are the integral frame and coset facts used to choose representatives, and the local transformation laws. The finite-support condition matters every time a section is evaluated as a sum.

## 91 · Why can one standard test generate the others?

Fix c for now. Chapter 90 lets us regard the discrepancy as a linear map on the space M of columns occurring in pairs with matching sections. Its values are functions of the evaluation point.
$$
\mathcal D(\Psi)=I_{\rm large}(\Phi)-c\,I_{\rm small}(\Psi),\qquad P=M\cap\ker\mathcal D.
$$
Both terms transform in the same way under the relevant basis changes. This is equivariance. In particular, moving a zero answer gives another zero answer. M is stable under these changes and so is P. The proof checks the local translations and invariance away from the ramified places separately. A determinant in the integral unit group has absolute value one. Mere integrality would leave an extra scale.

If the comparison holds on all standard tests, choose an integral frame x with integral left inverse s. The associated standard column test belongs to P and has value one at x. The generating argument even works if the test is multiplied by a variable nonnegative integer count r, provided r(x) is nonzero.
$$
p(y)=r(y)\,\Psi_s(y),\qquad sx=I,\qquad r(x)>0.
$$
Why does one such function help? Assume the matched Ψ is locally constant. Compact support gives a common precision at which perturbations leave it unchanged. An auxiliary basis change d fixes x and expands the directions killed by s. A translate of p can now distinguish the small neighbourhood needed for Ψ. Average these translates over integral basis changes k, weighting them by the desired values.
$$
\int \Psi(k^{-1}x)\,p(dky)\,dk=I(x)\,\Psi(y),\qquad I(x)>0.
$$
The character phases cancel on contributing terms. The absolute weight has the same integral along the primitive orbit. Its value at the chosen frame gives positivity on a neighbourhood. Compactness and local constancy make the average a finite linear combination of translates, so it belongs to P. Dividing by the positive coefficient puts Ψ in P too.

There are two uses of this idea. After descent, TheoremForPartners has the full standard identity and uses multiplicity one. Earlier, while proving that identity in the larger space, the source starts with only selected Fourier coefficients. It must first manufacture a suitable p. That is why chapter 92 needs another argument.

Still assumed are tameness of the character, the support conditions and the local action formulas. Vanishing at a single input of an arbitrary linear map would never justify this conclusion.

## 92 · How few Fourier coefficients can suffice?

In the enlarged problem we know how to compare special measurements of the output. A central Fourier coefficient is obtained by translating along a commuting family of directions, multiplying by the prescribed additive character and averaging. It isolates one frequency. The index is a matrix T, with a fixed skew factor in the actual coefficient.

The source tests two sorts of pairs of index and position. In the first, T is the smaller partner’s Gram matrix and the position satisfies a precise finite lattice condition after scaling and a choice of integral basis. In the second, T is invertible but cannot be represented by the prescribed signs at some infinite place. In this second case there is no lattice restriction on the position within the parabolic subgroup. The definition called VanishesAtSelfDual includes both clauses.

Here is how the proof enlarges the range of the tests. An extra hyperbolic plane supplies two directions for shears, changes of coordinates that add one block to another. The proof establishes invariance of partial averages under those shears. An imported reduction then lets the self-dual tests control the required coefficients with primitive local index after the specified rescaling.

Why is primitive enough? Here T in the local calculation denotes a normalized frequency. Dividing a skew-Hermitian index by the specified skew scalar makes it Hermitian. Write S(z) for the standard test sheared by z in the exchanged frame. On a functional with frequency T, shearing multiplies its answer by a phase. Form a weighted sum over residue matrices r, using lifts to the integers and the local uniformizer π.
$$
\Lambda(S(z))=\psi(\operatorname{tr}(Tz))\Lambda(S(0)),\qquad f=\sum_r\eta(\det r)\,S(\pi^{-1}\widetilde r).
$$
At primitive T the initial measurement is zero by hypothesis. For integral nonprimitive T the matrix Gauss sum vanishes. The proof also treats nonintegral frequencies using invariance under integral translations and the conductor of the additive character. These are distinct reasons for getting zero.

Having killed the required measurements, the proof places f in the stable kernel. After rescaling the argument, f is a standard test times a count of surviving terms. In the notation of the source, the rescaling is by −π⁻¹ and the frame is L−πK. The lift of the identity residue is chosen to be the identity itself, so at least this term survives. Chapter 91 now applies. We needed a nonzero count at one frame, even though the selected Fourier measurements were all zero.

This is a property of this family of translated functions. It gives no general principle that a few zero Fourier coefficients force every function to vanish. Next we must actually prove the two sorts of test identities.

Still assumed are the arithmetic reduction to unimodular Gram matrices, the Fourier expansion criterion and the matrix Gauss sum. Chapters 93–94 supply the comparison of the selected coefficients.

## 93 · Where does the comparison constant come from?

Chapter 92 reduces an identity of functions to specific frequencies. Now choose a configuration where those frequencies are especially simple. A hyperbolic plane H contributes two dimensions of opposite sign. Write b for the rank of U and 2j for that of an intermediate space W₁. Use the triple
$$
X=H^b\oplus W_1,\qquad V=U\oplus W_1,\qquad U.
$$
A central Fourier coefficient selects rational frames x with the requested Gram matrix. This is like sorting configurations by all pairwise inner products at once. With J the form on the target, the selection rule is
$$
x^*Jx=T.
$$
No frame means an empty sum. At the special index T equal to the form on U, the large side has the obvious inclusion of U into V. The small side has the identity. Other frames in the same orbit are changes of variables. Integrating their sum amounts to integrating a single term while identifying transformations that fix its frame. This is unfolding.

The inclusion leaves the entire complementary W₁ free to move. The identity leaves nothing free. Unfolding the large integral in stages through the groups of U and W₁ exposes an inner average, or period. The period hypothesis makes that average a weighted copy of the small term times a number I₀. Chapter 95 will arrange for I₀ to be an equal-rank theta value on W₁.

A nonnegative weight ρ nonzero near the identity, together with a finite-place cutoff, gives a positive normalization K independent of the tame character. We only need the magnitude of the resulting multiplier C. At invertible indices outside the allowed real class the small coefficient vanishes. For the large coefficient one needs either support control or the sign argument in chapter 94. With both tests settled, chapters 91–92 give the full standard identity.
$$
|C|=K|I_0|,\qquad e=(b+2j)-(2b+2j)/2=j,\qquad K^{-2}|C|^2=L_*(j)\frac{|I_0|^2}{L_*(j)}.
$$
The normalization removes K. Crucially, the calculation also works for I₀ equal to zero. Chapter 97 uses exactly that case.

Still assumed are the stabilizer integration formulas, the general integrability criterion applied here using full rank on support, the adapted splittings including an extra plane inside W₁ and the period hypothesis itself.

## 94 · Can a frequency disappear when a frame exists?

Suppose U is negative definite. An invertible T that fails to have that sign at some real place cannot occur on the small side. But the larger space has a positive direction. A frame might really exist there. Why would its contribution vanish for an arbitrary test?

Move the frame by an isometry so its span contains a positive coordinate vector. Let q be the number of negative coordinates of W₁. The large space has b+q negative coordinates. The projected frame uses at most b−1 independent directions there because one combination is entirely positive. At any polynomial evaluation point z we can impose q further orthogonality conditions and still find a negative line.
$$
(b+q)-(b-1)-q=1.
$$
The line can depend on z. Rotating it fixes the frame. The extra orthogonality kills the terms that would introduce negative powers of the rotation parameter in the polynomial calculation. Write p for the number of positive signs of W₁ and μ′ for the weight in the local rotation lemma. Here μ′=j−μ and q≤j. Thus p=2j−q≥j and d=p−μ′≥μ>0. The vacuum, the basic vector on which the polynomial is built, contributes this power.

If P gives a vector fixed by the compact stabilizer, then for a suitable direction z′ the following polynomial has constant boundary value P(z).
$$
g(\eta)=\eta^d P(z+(\eta-1)z'),\qquad g(\eta)=P(z)\ \ (|\eta|=1),\qquad g(0)=0.
$$
Averaging a polynomial over the circle keeps just its constant term. So P(z) is zero. This works at every z. The strict inequality matters because a constant polynomial could survive with d equal to zero.

How does a calculation about fixed vectors kill an integral? Averaging inside each finite homogeneous polynomial space produces a fixed vector, hence zero. An invariant continuous linear functional has the same value before and after averaging. Density then extends zero to the full space. The integral supplies just such a functional after taking the compact average at the chosen place.

Still assumed are the local action, density and integrability of the terms. Chapter 95 can choose support directly. The contradiction in chapter 97 needs the sign argument because it must handle every upstairs input.

## 95 · How do we prescribe the input that comes back down?

We need a small-side test upstairs whose slice at zero is a chosen Schwartz vector v downstairs. Here a slice means fixing some variables in a mixed coordinate model. A second given vector v₁ on W₁ supplies the equal-rank period. The two upstairs tests have to work together.

Start at the inclusion frame x₀ of chapter 93. Nearby frames can tilt and stretch. A unitary motion k preserves the form, so it cannot account for every stretch. A separate matrix c changes the columns within the moved span.
$$
y=k(y)x_0c,\qquad y^*Jy=c^*(x_0^*Jx_0)c.
$$
The proof needs k to vary smoothly. For a matrix a near the identity, it extracts an infinitesimal unitary motion L(a) so that a−L(a) preserves the original span. The two first-order changes add back to the input change.
$$
T(a)=\exp(L(a))(a-L(a)),\qquad DT(1)[h]=L(h)+h-L(h)=h.
$$
The inverse function theorem now gives local coordinates. A smooth nonnegative bump equal to one at the base frame and zero outside a small region keeps the construction where the factorization works.

For Λ we take the zero slice in the reversed splitting. This integrates the original slices with the vacuum normalization so as to return v. In the large test Φ the slice uses the frame projection, the bump, a compensating unitary action and the paired data from v and v₁. Wherever that slice survives, the Gram equation above forces the allowed real class. This settles the support alternative of chapter 93. The period calculation then leaves precisely the equal-rank value at the identity.
$$
{\rm slice}_{D^{\rm symm},0}(\Lambda)=v,\qquad I_0=I_{W_1,W_1}(v_1;1).
$$
Still assumed are the transforms between models, their Schwartz estimates and the integration rules. The output is a specially constructed pair. It gives us control of the small-side slice and the comparison factor at the same time.

## 96 · What survives removing a plane?

Return to the desired common space W and partners V and U. Set e equal to the rank of V minus half the rank of W. Add one plane to W and to V, keeping U fixed. Upstairs the index is e+1. Suppose we already have the comparison there.

Take the constant term along the added line, an average retaining frequency zero. On the small side the surviving indices must be isotropic. A nonzero isotropic vector gives a line splitting. Translation along this line leaves the relevant functional unchanged. On the support of the finite test every matrix has full rank, so none can annihilate that nonzero direction. The invariant functional lemma now forces the contribution to vanish. The answer is the zero slice times a nonzero vacuum factor κ. On the large side a separate formula gives a weighted average of slices called a cone integral, with a nonzero multiplier γ.
$$
\gamma I_{\rm large,down}=c_{\rm up}\,\kappa I_{\rm small,down},\qquad c_{\rm down}=c_{\rm up}\kappa/\gamma.
$$
There is a choice hidden in that formula. For e at least zero use the ordinary cone at e+1. For negative e use the dual formula at −e. Both exponents are positive. The size equation for γ is exactly what the comparison needs, with a real factor D independent of the character.
$$
|\gamma|^2L_*(e)=D L_*(e+1),\qquad A_{\rm down}=A_{\rm up}D/|\kappa|^2.
$$
Substitution gives the lower size equation with the very same ℓ. Neither the multiplier c nor the normalization A has to stay fixed.

The tower here requires the negative counts to satisfy neg(U)+neg(W)=b+neg(V). Chapter 81 starts with the small pair in the opposite order. Taking the adjoint and reversing the sign of its partner changes this requirement to neg(W)=neg(V)+neg(original partner). For the resulting pair (W,U), first lift the small input y to w on W₁ equal to W with one plane added. Make the top pair of chapter 95 with small slice w, adding b more planes where b is the rank of U. Removing b+1 planes takes the small slices in stages back to y. The rank and sign constraints ensure the large space can lose the corresponding planes too. Chapter 91 then extends the standard comparison to matched inputs.

Still assumed are the two constant-term formulas, even common rank, the splitting and sign hypotheses and the vacuum calculations. This explains the identity for partners. It leaves the separate nonvanishing question open.

## 97 · How could a zero force a positive volume to vanish?

Fix a character and assume for contradiction that every equal-rank ratio on Y consisting of one plane plus a positive space J of rank 2k is zero. Assume k is at most the weight at every infinite place. The L-product is positive, so the integral itself vanishes at the identity. Equal-rank constancy gives zero at every point. Slicing and acting on the real test preserve Schwartz regularity. The reduction with an arbitrary first factor therefore makes every required period zero. Chapters 93–94 with I₀ equal to zero imply universal vanishing on the enlarged pair.
$$
(W_{\rm top},V_{\rm top})=(H^{2k}\oplus Y,\,(-J)\oplus Y).
$$
Universal means every Schwartz vector, every integral standard parameter and every point. Chapter 96 alone gives an identity on selected vectors. To push universal vanishing down we must reach any requested lower value I.

Given the lower vector v, the cone construction produces one upper vector v′ that works for every positive exponent x. Integration absorbs the unitary motion by a change of variables. The remaining scalar is a weighted average of positive powers of a scale a, with a nonnegative bump ρ. It is positive and analytic for all real x.
$$
I_{\rm down}({\rm cone}_x(v'))=B(x)I_{\rm down}(v),\quad x>0,\qquad B(x)=\int\rho(p)\,a(p)^x\,dp.
$$
This equality concerns measured values. It does not identify the vectors themselves. For x at least one the upper Tate integral Z has a product formula, with ε nonzero, P a positive scale and Λ the continued L-function.
$$
Z(x)=\varepsilon P(x)\Lambda(x)B(x)I.
$$
Both sides are real analytic on the connected interval x greater than −k and agree near 2. Hence they agree throughout that interval. This continues the product identity without asking the cone integral to converge at a negative exponent.

At the integer j=e+1 the left side is the upper constant term, hence zero. The imported theorem gives nonvanishing of Λ at the required integers. We need no assertion about zeros between them.
$$
e\ge -k\ \Longrightarrow\ j=e+1>-k,\qquad 0=\varepsilon P(j)\Lambda(j)B(j)I\ \Longrightarrow\ I=0.
$$
Repeat for 2k+1 planes. The bottom pair is (J,0), exactly e=−k. Here the vacuum integral is a positive volume. The contradiction proves that for this character some equal-rank input works. Chapter 82 uses this witness to fix the sign, and chapter 83 can use the comparison in the exchange square.

Still assumed are the Tate formula, analytic continuation and integer nonvanishing theorem, the adapted tower and the bottom volume calculation. The conclusion is an ingredient of the exchange argument. It does not establish the Riemann hypothesis.
