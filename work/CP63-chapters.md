## 867 · What is the pair estimate estimating?

Chapter 866 bounded products of orbit sizes. To see why anyone wants that sum, go back one expansion. If two functions overlap, their inner product measures that overlap. Make a function Pₐ for each label a=(class, coordinate). Translate one of them by an integral finite motion k₀ with reduction s. The identity we want is

$$
\langle k_0 P_{c',i'},P_{c,i}\rangle = v_J A_{cs c'}(i,i').
$$

Here J is the principal level, the group of allowed finite changes invisible under reduction. Its volume is vⱼ. A is the full amplitude sum from the earlier block calculation. Taking the squared modulus of an entry of A produces the ordered pairs we just studied. Thus the estimate controls part of a calculation about overlaps between functions.

Why these functions? A second identity will say that a linear combination of them represents a period, an integral over a smaller group. The same object can then be studied by counting pairs or by testing it against other forms.

First check that the numerical assumptions used to count pairs actually hold for the data. Then build the functions, derive the overlap identity in chapter 878 and identify the period in chapter 883.

Still assumed are the underlying data D and their imported constructions. The two identities have different hypotheses. Neither by itself says that the functions span the target.

## 868 · How do the two coordinate systems agree?

The block calculation uses a specially arranged lattice. The period lives on the space Y₀. To pass from one to the other, the proof must preserve the level test as well as the form.

The desired basis change scales a string of coordinates by u and leaves the positive space X₀ alone. Scale everything by u, then undo it just on X₀. Write ι for the inclusion of motions on X₀. With B the filling basis, the finite frame has the shape

$$
u\,\iota(u^{-1})B\,q,\qquad q\equiv1.
$$

The last factor q is integral and invertible and reduces to the identity at the chosen places. It disappears from the reduction test. The overall scalar disappears under conjugation. The inverse scalar on X₀, called η, survives and will return when we take coordinates of a source form.

This is one part of Fits. The other parts match the ordered basis, identify the local Bessel systems and supply a kernel that acts as a projection. Fits transports rational, finite and infinite coordinates. IsAdmissible separately supplies the size and level hypotheses used by the estimates.

Still assumed are the constructed frame of Y₀, the type of each local system and the properties of the kernel. Centrality lets η commute with the source motions.

## 869 · How many changes survive reduction?

Chapter 863 paid once for the order of the reduced Bessel group. It has a triangular part U and a part H acting on X₀. Count the triangular choices first. Along the diagonal sit ϱ singleton blocks, a middle block of size k+1, then ϱ more singletons. Entries inside a diagonal block are fixed.

A free entry connects two distinct blocks in the forward direction. Choose two singletons or connect a singleton to one of the middle coordinates. This gives

$$
e={2\varrho\choose2}+2\varrho(k+1).
$$

At a selected place with p residue values there are pᵉ possible lists. To lift a list, the proof pairs a chosen place with its conjugate. The inverse adjoint supplies the latter component. Local choices can be combined because the selected places and their conjugates do not overlap. Combining f places over each level prime gives U₀=M^(fe) triangular reductions.

The reduced H is a product of general linear groups. The two parts intersect trivially and H normalizes U, so multiplication gives unique coordinates. Write H₀ for the size of the reduced H. The count used earlier is H₀U₀.

Still assumed are the chosen split places and the lifting results. Surjectivity for the entire reduction map is a separate assertion, proved for D by transporting a lift through chapter 868.

## 870 · Why does the class count contain a minus one?

Return to the averaging step of chapter 849. An integral unitary motion of X₀, included in Y₀, preserves the required lattice precisely when its distinguished row agrees with the corresponding unit row at the places dividing π. The proof expresses a row condition as a stabilizer of a vector under inverse transpose.

An invertible change of basis moves that vector to any nonzero vector and can never send it to zero. Thus there are Nᵏ−1 positions at one place. Cosets of a product subgroup correspond to tuples of cosets, so the f independent factors multiply. The exact index is I=(Nᵏ−1)ᶠ.

$$
C=H_0\,I\,m_k.
$$

Here C is the number of classes and mₖ is the rank k mass, a class count weighted by reciprocal stabilizer sizes. Passing to the principal level costs the additional index H₀ from chapter 869. At the source level the class stabilizers are trivial, turning the resulting mass into a count.

This supplies the lower bound left in chapter 849. The size assumptions give Nᵏ/b≤Nᵏ−1. Raising both sides to f gives the required number of positions.

Still assumed are the mass formula, freeness at the source level and simultaneous lifting of the local residues. The index I counts positions before the additional refinement by H₀.

## 871 · What converts frame volumes into a moment?

The class count brought in mass at rank k. The target space has rank r=k+2ϱ+1. To compare the two, insert the sphere factor for each intervening dimension. At an infinite place v the frame mass is

$$
F_v=N^k\prod_{j=k+1}^r s_j(v).
$$

The factor sⱼ(v) is (2π)ʲ divided by (j−1)! and by the absolute value of the local different generator raised to j−½. The factorial is important. Its logarithm also appears in the estimate for the degree of the Bessel system.

Write F for the product of the Fᵥ and Q=Nᵏ. The mass comparison includes the cost of deleting the zero vector in chapter 870 twice.

$$
F m_r\left(\frac Q{Q-1}\right)^{2f} \le (1+b^{-9})Q^f m_k.
$$

To see where the correction goes, write d for the total number of Bessel coordinates and g for the product of the local discrete-series formal degrees. The main moment is (Cd)²/(g mᵣ). Substitution of C from chapter 870 bounds H₀CFd²/g by 1+b⁻⁹ times that moment. An exact identity with the open cell constant also converts the frame comparison into the scaled Siegel bound.

Still assumed are the earlier mass estimates and bounds on the field data. The coordinate count d here is unrelated to the lattice discriminant of chapter 861.

## 872 · Can the two moment comparisons hold together?

Chapter 832 needed the main moment to be large, while chapter 865 needed it to be small enough. Divide it by the positive identity moment and call the result R. After cancelling one source dimension and then H₀ using the class formula we get

$$
R=\frac{d\,I\,m_k}{g\,m_r\,U_0}.
$$

Measure logarithms in units of kf log b. Put L=log M/log b. The degree and mass calculations put the logarithm of R in those units at L−7½ plus a correction from d times ((k−1)!)ᶠ and an error of at most ¼. The correction lies between 0 and 1¼.

At the low end L≥19 gives at least 11¼. At the high end the correction and error together cost at most 1½, leaving L−6. Round the lower bound down and exponentiate.

$$
b^{11kf}\le R\le (M/b^6)^{kf}.
$$

This interval supplies both comparisons. The final IsAdmissible instance also collects the level equality, surjectivity, local size bounds, coordinate count, index estimate and scaled Siegel bound. It discharges the filling assumptions used in the pair argument for this D.

Still assumed are the parameter inequalities and imported construction of D. Selecting reductions with the required meeting properties is a different problem.

## 873 · What is a coordinate of a source form?

With admissibility available we can return to chapter 867. A source form takes vector values. Choose one representative of each class. A stabilizer could force its vector to lie in a proper subspace, since two ways of returning to the same point must agree. Here all the class stabilizers are trivial.

So arbitrary values on the representatives extend uniquely. The local representation identifications change each value into a list of Bessel coordinates. Flatten the resulting table into a single vector indexed by pairs.

$$
\dim V_{\rm src}=C\,d.
$$

For the actual map the proof first translates the source form by the central scale u from chapter 868. The function used to represent the period later translates by η=u⁻¹. Keeping both operations visible explains the cancellation in chapter 883.

We now have two questions. Which source vectors remain available if we impose local cancellation? And what function should receive one entry of this table? Chapters 874–875 answer the first. Chapter 876 returns to the second.

Still assumed are the free level and the equivalences of the local weight representations. The coordinate map is a linear equivalence. This dimension calculation alone gives no assertion about the rank of the map to the target.

## 874 · Why impose a zero sum by taking differences?

For each place dividing π, a chosen scalar acts on the source space by a translation T with Tᵐ=1, where m=N−1. The generator has exact order m in the residue field and its m-th power passes the level test, which proves the relation on forms. The local condition says that the sum of the m translates of a vector v is zero.

$$
\sum_{i=0}^{m-1}T^iv=0 \iff v=(1-T)w\ \text{for some }w.
$$

One direction telescopes. For the other, sum (1−Tⁱ)v. The assumed cancellation leaves mv. Each term is a difference because 1−T divides 1−Tⁱ. We can divide by m over the complex numbers.

For several places the translations commute. The same polynomial construction of w preserves cancellation at the other places. This is why the intersection of all the kernels is the image of a single product of differences. In the source this space is called ramifiedSourceForms.

Still assumed are the local generator construction and the central action. For unrelated linear maps the image of a product need not equal the intersection of the images.

## 875 · How many manageable vectors survive?

A difference 1−T kills exactly the fixed vectors. Those vectors are forms at a larger level containing the scalar generator. Its index over the old level is at least N−1. Freeness at the two levels makes the dimension fall by the index, so a single difference loses at most a fraction 1/(N−1).

The kernel dimension of a composite is at most the sum of the two kernel dimensions. Applying this to the f places gives

$$
\dim V_{\rm ram}\ge \left(1-\frac f{N-1}\right)\dim V_{\rm src}.
$$

There is a second requirement. A short form is integral in every p-adic gauge and has squared norm at most B for every conjugate of every value. Subtracting an integral translate preserves integrality. For each complex field automorphism the Weyl norm of a value can double, hence the squared bound can quadruple.

Start with spanning forms supported on individual classes and controlled weight vectors obtained from short lattice bases and evaluations at roots of unity. The size estimate allows the starting bound exp(errorUnit)/4ᶠ. Applying all f differences gives a spanning set for the ramified space with bound exp(errorUnit). It need not be a basis.

Still assumed are the short weight vectors, the free levels and the numerical size bounds. The next construction works on all source coordinates, so this restriction can be used separately.

## 876 · How does one coordinate become a function?

Pick an entry a=(c,i) of the table in chapter 873. At the finite places require membership in the coset h꜀J, where h꜀ is the class point. At the infinite places take coordinate i of the full Bessel function W and multiply by the class weight β꜀. Call the result Bₐ, extended by zero outside the coset.

The weight is a cutoff in the sense of a partition of unity. Adding its translates under the rational unipotent subgroup U꜀ gives one. Conjugating by the class representative puts the finite motion in the principal level. Its character is one, so the full coordinate agrees on these translates. This uses the class congruence, before the phase comparison in chapter 879. Thus summing Bₐ over U꜀ recovers the full coordinate wherever the finite test passes.

Now translate by every rational point of the ambient group and combine entries using coefficients φₐ.

$$
P_\phi(x)=\sum_a\phi_a \sum_{\gamma\in\Gamma}B_a(\gamma x).
$$

Left multiplication of x by a rational point just permutes the inner list. Right multiplication by J preserves the finite test. These are the desired symmetries, provided the series makes sense.

Still assumed are the class cutoff identity and character compatibility. The seed uses the full Bessel function. The word cut in cutBessel refers to the class weight and finite support here.

## 877 · Why is the infinite sum legitimate?

Fix x. If no rational motion meets the finite test, every term is zero. Otherwise choose one passing motion δ. Write any other motion uniquely as γ⁻¹δ. If this passes too, comparing the two finite conditions puts γ in the earlier block (c,1,c).

Chapter 876 now has a familiar majorant. At the shifted real point δx, apply the earlier uniform bound on the sum of class weights times products of local norms for that block. For each label a this gives a finite constant Kₐ independent of x.

$$
\sum_{\gamma\in\Gamma}|B_a(\gamma x)| \le K_a.
$$

The measurable orbit sum is bounded on a quotient of finite volume. Integrating it gives integrability of the seed before unfolding against a form. To verify the required real type, group the series by U꜀. Chapter 876 recovers the full Bessel function on each surviving coset. Convolution by the type kernel reproduces it, and countability and the idempotent kernel allow these fixed pieces to be assembled into a form of the same type.

The resulting linear map sends each coordinate basis vector to the corresponding level form Pₐ. Its value as a function is exactly the displayed series of chapter 876.

Still assumed are the earlier absolute estimates, the kernel identity and the hypotheses guaranteeing integrability. Merely writing an infinite sum in Lean would give none of these guarantees.

## 878 · Where does the old amplitude reappear?

Test Pφ against a level form y. The translates in the sum tile the ambient group when the integral over the rational quotient is unfolded. The finite support h꜀J lets us evaluate y at h꜀ and take out the volume vⱼ. The remaining real integral for class c has integrand

$$
\beta_c(x)\sum_i\phi_{ci}W_i(x)\,y(x,h_c).
$$

Now take one coordinate (c,i). As test function use the conjugate of the translated series from (c′,i′). The translating element is integral and normalizes J. Write the rational term in the second series as γ⁻¹. Then the finite condition is exactly that γ belongs to the block (c,s,c′), where s is the reduction of the translating element.

This proves the identity promised in chapter 867. In Lean the translated form occupies the first slot of the inner product and gets conjugated. The amplitude here includes all rational terms and the full Bessel function. The earlier cutoff and error estimates explain how the tractable pieces approximate that expression.

This also tells us what remains. We can compute overlaps of the series, yet still need to show that the series represents the period. Keep y general again and focus on the sum of coordinates inside the integral.

Still assumed are the level and type of the test and the specified lift of the reduction. The amplitude identity does not say that every reduction passes the separate agreement test.

## 879 · What function belongs inside the period?

A period integrates over a smaller group R modulo its rational points. Write a point of R as ua, with u triangular and a acting on the positive part. A source form ψ knows how to evaluate a. To extend it across u we need a phase χ.

The grading supplies that phase. For two increments of degree at least two, the product of the increments has degree at least four. The degree-two part of the product of the motions therefore adds. Applying the additive character to the trace selected by the shift turns this sum into a product of phases.

$$
\mathcal W(ua)=\chi(u)\, t\big(\rho(a_\infty)^{-1}\psi(a_f)\big).
$$

Here ρ is the conjugate weight action and t is a linear functional, turning the vector into one number. The proof checks continuity and rational invariance. Odd string length puts every triangular increment in degree at least two, giving the required character rule. For this length, an equivariant function with these same values on the positive part is determined everywhere.

The remaining question is why this phase matches the one in W of chapter 878. The source checks the shift matrix and requires the product of the Weil scalar and the generic constant to be −1/(Mϖ).

Still assumed are the grading and character data. Dropping the sign or taking only the absolute value of the generic constant would not establish equality of characters.

## 880 · How can the Bessel coordinate become an integral?

At each infinite place the Bessel system gives a local integral. Multiply these integrals and contract the list of coordinates with a vector. The result is one integral over a product of local groups. The real Bessel group is identified with that product. Changing Haar measure introduces a fixed scalar.

The local test vectors combine into one tensor. The normalization factors and the product of nonzero formal degrees enter the linear functional t. Thus one point g₀ and one functional work for all input vectors. After inverting the integration variable and using chapter 879, the coordinate sum at class c becomes

$$
\int_{R_\infty} \overline{K(g_0^{-1}s^{-1}x)}\,\mathcal W_c(s)\,ds.
$$

Here K is the type kernel. The function 𝒲꜀ evaluates chapter 879 on the section (s,h꜀), with η acting on the source form ψ. The inversion uses right as well as left invariance of Haar measure.

Substituting this into chapter 878 produces a double integral over x and s. The weight β꜀ still sits on x. To recognize a period we must explain why the section over s should carry this weight instead.

Still assumed are the local integral formulas, integrability, the character normalization and the chosen comparison of measures. The contraction of coordinates is bilinear. The complex conjugation is on the kernel.

## 881 · Why does the period have exactly these classes?

Split a point of R into infinite and finite parts. Write J′ for the intersection of J with the finite Bessel group. By a rational change, the finite part can be placed in some h꜀J′. If two such descriptions represent the same point modulo rational motions and J′, the class labels agree. The remaining ambiguity on the infinite part is exactly U꜀.

This is where freeness matters. The positive part of a rational stabilizer must be trivial. The remaining triangular ambiguity was precisely the reason for using β꜀ in chapter 876. Summing the class weights counts each orbit once.

For an integrable, measurable F invariant on the left by rational points and on the right by J′, put F꜀(s)=F(s,h꜀). With the fixed measure factor v′ the period is

$$
\int_{[R]}F=v'\sum_c \int_{R_\infty}\beta_c(s)F_c(s)\,ds.
$$

The scalar is independent of F and nonzero. It comes from comparing product Haar measures and integrating the indicator of a finite coset. It need not equal the ambient volume vⱼ in chapter 878.

Still assumed are admissibility, rational approximation and the measure comparison. In the application the source and test form together must satisfy these invariances.

## 882 · Why can the cutoff move between variables?

After inserting chapter 880, the integrand before the cutoff is a function F(s,x). Simultaneously translating s and x by the same u in U꜀ leaves s⁻¹x unchanged. The other factors are invariant by the class relation, rational invariance and the level test.

Insert a second partition of unity by summing β꜀(us) over u. Change both variables by u in each summand. The inserted weight becomes β꜀(s), and the original weights sum to one on x. In shorthand, integrating over both variables gives

$$
\iint\beta_c(x)F(s,x)= \iint\beta_c(s)F(s,x).
$$

This is an equality of integrals. The two weights can be quite different at a particular pair of points. Integrability follows from the bounded test form, the integrable kernel and the weighted source integral.

Now the x integral has no cutoff. The conjugate kernel reproduces the conjugate-type test y at (sg₀,h꜀). We are left with precisely the class sum in chapter 881 for the product of 𝒲 and the shifted test.

Still assumed are simultaneous invariance and the partition identity. For example, in a two-by-two array with rows (1,2) and (5,1), selecting the first row gives 3 and selecting the first column gives 6. The simultaneous flip fails to preserve the array.

## 883 · Why does agreement of integrals identify the map?

The series pairing in chapter 878 is vⱼ times the class sum of chapter 882. The period in chapter 881 is v′ times that same sum. Since v′ is nonzero, multiply the functional t by vⱼ/v′. Linearity absorbs the discrepancy once for every source vector and every test. We divide by the measure factor alone. Even a vanishing class sum presents no problem.

For the constructed data, the coordinate map first translates the input by u. The period formula translates it back by η=u⁻¹. With these two changes cancelled, pairing the period representative and pairing the coordinate series against any target vector give the same result.

Why is that enough? If two vectors have the same pairings against every y, choose their difference for y. The squared norm of that difference is zero. Thus the vectors agree for every input, giving equality of linear maps.

$$
P_{\rm period}=P_{\rm series}\circ{\rm coords}.
$$

The point and functional are chosen once, before the input varies. Now chapter 878 computes entries for the very map defined by the period. Chapters 794 and 866 control parts of the resulting squared overlaps. SpanningTheorem uses the map identity and the overlap formula together at lines 172–177. It scales each series by 1/√(vⱼν), where ν is the unipotent covolume. Both slots are scaled, so vⱼA becomes A/ν. This is the normalization in the earlier block calculation. Return to chapters 791 and 804 for the estimates behind the dimension argument of chapter 6.

Still assumed are the imported representation of the period by a form and the previous analytic identities. The equality does not assert that every choice of point and functional works.
