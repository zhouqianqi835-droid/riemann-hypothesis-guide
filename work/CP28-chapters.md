## 249 · Which information survives a change of space?

Chapter 246 counted the good forms with a prescribed joint Hecke reading p. A later argument starts with a nonzero good eigenform on Wⱼ but needs arithmetic information on the last space Wₘ. Why can it move there? If the p part on Wₘ were zero, equality of dimensions would make the original p part zero too.

$$
\dim G_p(W_m)=\dim G_p(W_j)>0
$$

This gives a new nonzero vector z with the same readings. It leaves the choice of vector open. In particular it supplies no rule sending each vector on Wⱼ to a particular one on Wₘ. The advantage is that Wₘ has a definite form, so the proof can use its description by algebraic forms.

Chapter 244 wrote the good projector e₀ as a sum of projectors E_c indexed by good tuples of polynomial labels. Since z is good,

$$
0\ne z=e_0z=\sum_c E_cz.
$$

Choose one c with E_c z ≠ 0. Every individual label projector in this product must act nontrivially on z because the factors at different places commute. We need only one such tuple. The proof keeps z itself when it passes to its algebraic form Lz. The map L is injective and respects translation, hence preserves the Hecke readings and detects the nonzero local actions.

Why keep these two kinds of data? The readings describe translations away from the level. The chosen labels control behaviour at the level primes, the very places where the readings alone say little. We will need both kinds for one and the same representation.

Still assumed are the good eigensystem’s occurrence, the identification with algebraic forms and the commutation at disjoint places. The next chapters fix a coefficient prime ℓ, a lift index j and a reading p occurring on Wₘ.

## 250 · What does attached mean here?

Think of a Galois representation R as assigning each symmetry g of the algebraic closure fixing the field E an invertible matrix, with R(gh) = R(g)R(h). Its entries are ℓ-adic numbers. Their notion of closeness is governed by divisibility by ℓ. The aim is to read traces of these matrices from the Hecke data p of chapter 249.

At an unramified place w one can observe a symmetry through its action on the residue field. Raising to the q-th power, where q is the residue field size, is arithmetic Frobenius. The data used for the trace limit require prime q, a choice of place above w and a lift s whose inverse acts that way. That inverse convention matters for the powers in chapter 254.

Write H_w for the polynomial constructed from p at w. At split places away from the level it is a degree r Hecke polynomial. At excluded places the operators of chapter 245 are zero, so this degree claim need not hold. The proof invokes sphericalCompat_std to obtain a representation R attached to the polynomials. This is a substantial imported theorem. Its conclusion includes continuity and nondegeneracy of the trace pairing. Its approximation condition compares coefficients after a fixed field isomorphism ι from the complex numbers to the algebraic closure of the ℓ-adic field.

$$
\begin{gathered}[X^{r-1}]\det(XI-R(g))=-\operatorname{tr}R(g)\\ p(w,1)=-[X^{r-1}]H_w\end{gathered}
$$

The first formula is ordinary linear algebra. The second comes from the definition of the Hecke polynomial. The notation in brackets means take the coefficient of that power. Applying the attachment limit to this coefficient gives

$$
\iota(p(w,1))\longrightarrow\operatorname{tr}(R(g))
$$

as the specified Frobenius data tend to g. Chapter 255 explains exactly what counts as tending to g. This is already an ℓ-adic limit. No assumption that ι carries ordinary complex limits to ℓ-adic limits is needed.

Still assumed are the imported attachment theorem, its local compatibility results and the chosen field isomorphism. The definition of attachment gives estimates to every precision on a specified collection of data. It does not demand literal equality of all coefficients at every prime.

## 251 · What do the labels control?

Frobenius describes what a symmetry does after reduction. Inertia is the group of local symmetries that act trivially on the residue field itself. Such a symmetry may still have a nontrivial matrix in R. At a chosen place the finite label from chapter 249 restricts which matrices can appear.

The local compatibility result converts the nonzero label component into a polynomial annihilating an inertia action. Away from ℓ one can read this as P(R(s)) = 0. The roots used for P are obtained from the residue label through a multiplicative character, the relevant tame exponent and the map ι. This is a multiplicative encoding of roots. It is not a field embedding from positive characteristic into characteristic zero.

$$
\begin{gathered}Mv=\lambda v,\quad v\ne0\\ P(M)=0\implies P(\lambda)=0\end{gathered}
$$

Indeed applying P(M) to v gives P(λ)v. An annihilating polynomial gives possible eigenvalues. Some allowed roots could be absent, and their multiplicities in the characteristic polynomial require further work. A related distinction occurs for the larger representation of a lift, where the label is completed by a power of X−1. For our starting rank r the extra exponent is zero.

The source checks three regions. At a chosen place it uses the label compatibility theorem. At its conjugate it transfers the local conditions using conjugate self-duality. Elsewhere the vector is fixed by the full integral subgroup and spherical compatibility applies. The self-duality statement itself uses traces. With C the inverse cyclotomic character and c denoting conjugation, it reads in rank r

$$
\operatorname{tr}R(g^c)=C(g)^{r-1}\operatorname{tr}R(g^{-1}).
$$

The proof compares coefficients at conjugate places, then takes limits. It also requires continuity and nondegeneracy of the trace pairing on the span of the image. Calling this an empty extra level still permits special local behaviour at the two level primes and at ℓ.

Still assumed are the local compatibility theorems and their separate interpretation at ℓ. A polynomial killing an ordinary matrix away from ℓ is only one clause of the formal local condition.

## 252 · Why the proof needs a primitive label

The representation will be multiplied by a character, a scalar depending multiplicatively on g. The label roots scale with it. Admissibility ensures that none of the scaled labels has root one. At each of the two distinct level primes a good tuple supplies a primitive label, so at least one such place lies away from ℓ. This is a stronger use of primitivity than shear cancellation in chapter 244.

At a level prime p away from ℓ the source bounds the orders of the possible inertia eigenvalues. For a residue root of degree d at most r its order divides pᵈ−1. Since d divides r!, a common exponent is N = p raised to r! minus one. Finite local type and the annihilating relation allow the passage from roots to the matrix identity.

$$
N=p^{r!}-1,\qquad R_{\rm sc}(s)^N=I
$$

Here R_sc is the scaled representation. The proof also chooses a specific inertia element, the tame generator at a chosen place, whose allowed roots avoid one, and bounds the ℓ-adic valuations of the determinants after subtracting I for it and its conjugate inverse. This exclusion cannot apply to every inertia element, since the identity is in inertia.

At the selected primitive place the proof needs two apparently opposite behaviours. For one root ξ the conjugates ξ, ξᑫ, … through r terms must remain distinct even after each is raised to the same ℓ-power. Yet there must be another exponent e sending every root to one common value y. For a primitive label the product of its roots supplies y. Scaling retains primitivity using a character of order dividing Q with Q² dividing q−1. For separation the source uses r a positive power of three and 9 dividing q−1. These are special hypotheses of this construction.

$$
\begin{gathered}\xi_a=\xi^{q^a},\quad 0\le a<r\\ \xi_a^{\ell^u}\ne\xi_b^{\ell^u}\ (a\ne b)\\ \xi_a^e=y\end{gathered}
$$

Why both? Here the proof takes an inertia element s of tame exponent one and an actual eigenvalue τ(ξ) of M = R_sc(s). The encoding τ is the faithful multiplicative character followed by ι. A local arithmetic Frobenius F then satisfies FMF⁻¹ = Mᑫ. A single eigenvalue produces an orbit of r distinct values. Their differences are ℓ-adic units. Intuitively this lets one isolate the eigenlines by interpolation, while Frobenius moves between them. The imported lattice lemma gives the precise result. For every sufficiently large coefficient ring and every stable lattice there, the span of the image is the entire matrix algebra and Fʳ acts by a scalar with prescribed cyclotomic value.

A different scalar comes from the common power. The polynomial Xᵉ−τ(y) annihilates M, with the same multiplicative encoding. Thus Mᵉ = τ(y)I. An order argument shows that τ(y) raised to ℓᵃh still differs from one by a unit for every a ≥ 0 and 1 ≤ h ≤ 4r+2.

Still assumed are the numerical restrictions on the rank, level primes and allowed characters, the local inertia theorem and the integral matrix lemma. A single root being different from one would give much less than this uniform unit condition.

## 253 · Keep one normalisation across all places

Let n be the larger rank of a lift, r the starting rank and t = n−r the difference. The chosen data make r and t odd. Thus a = (r−t)/2 is an integer, even if the difference is negative. The character used to rescale R is built from the inverse of the untwisted descent character with this integer shift. Write θ for its ℓ-adic version, called an avatar in the files.

$$
T(g)=\theta(g)R(g)
$$

Multiplying every matrix by a scalar changes more than its trace. Chapter 252 used the scaled roots. At the infinite embeddings one also has to adjust the integers called Hodge–Tate jumps, the degrees in a local filtration. These two adjustments come from the same character. They cannot be selected independently.

For the descent pair the resulting jump in position i at an embedding σ can be written using the target parameter bᵢ, the lift weight wⱼ and a sign εσ distinguishing the two embeddings above the infinite place.

$$
u_{\sigma,i}=\lfloor t/2\rfloor-\varepsilon_\sigma(b_i+w_j)
$$

Replacing σ by its conjugate reverses the sign. The two jumps sum to twice the integer part of t/2. This is nonnegative, so at most one member of each pair can be negative. Across r positions the total negative count is at most r.

Number positions from zero. For the last m positions, indexed by i+1 ≥ k with r+1 = k+m, the expression bᵢ+wⱼ is a half-integer multiple of the gap Δ. Its distance from zero pays for the shift by the integer part of t/2. Their absolute jumps are between Δ/4 and 2mΔ. The other positions lie near a signed lift weight. With the specified threshold B = 2(Δ/2)² satisfying 2mΔ ≤ B and B+t < wⱼ, exactly m jumps have absolute value at most B.

Still assumed are the parameter formulas and size inequalities in the data. Together with the local arguments these checks give IsMainSummandLike. Its name marks a real distinction. The trace identity for compatible lifts is still to be proved.

## 254 · Take just the linear term

Now vary the tame twist while keeping T from chapter 253. Suppose a nonzero eigenform y on the larger space has the stipulated lift relation with the original readings. At a split place away from the exceptional places where y has its Hecke polynomial, there are two ways to evaluate its Hecke polynomial. Both scalar expressions multiply y. Since y is nonzero the scalars must agree.

Use the polynomial convention with the constant term first. Let B(X) begin with 1−b₁X, where b₁ = p(w,1), and let the larger polynomial begin with 1−s₁X. With q the residue field size and ν_W, ν_V the local character values, the lift gives

$$
\begin{gathered}\alpha=\nu_W,\qquad\beta=q^t\nu_W/\nu_V\\ S(X)=B(\beta X)\prod_{i=0}^{t-1}(1-q^i\alpha X)\end{gathered}
$$

Why is the smaller constant term one? The larger polynomial has constant term one in this convention by monicity in the reversed convention. Evaluating the product identity at zero forces B(0) = 1. Without it the added contribution below would still carry B(0).

To make a term of degree one, pick the linear term of exactly one factor and the constant terms of all the rest. Lean takes the negative derivative at zero. That gives exactly the same operation.

$$
\begin{gathered}s_1=\beta b_1+\alpha\sum_{i=0}^{t-1}q^i\\ s_1/\nu_W=(q^t/\nu_V)b_1+\sum_{i=0}^{t-1}q^i\end{gathered}
$$

Division is legitimate because the character values used here are nonzero. This step explains where the apparently extra string of powers comes from. It is the contribution of the new factors in the lift.

Still assumed are the lift polynomial identity and an actual nonzero eigenform. A zero vector would make any two scalar actions agree on it, giving no polynomial identity.

## 255 · How can most Frobenius data suffice?

Take a compatible lift with attached representation S. Multiply S by the normalising character built from the inverse of the rank r character on the smaller space and write U for the result. The source calls that character charW before inversion. The smaller representation T was twisted separately using the inverse of the descent character u1Char. Write ψ for the ℓ-adic avatar of the inverse tame twist. Recall that T already includes the fixed normalisation θ and C is the inverse cyclotomic character.

At a suitable Frobenius datum the factors in chapter 254 have a precise interpretation. The factor qᵗ/ν_V maps under ι to the product ψ(s)θ(s), using compatibility of the two descent characters. The value q maps to C(s) because the datum uses inverse Frobenius. The left side becomes a normalised polynomial coefficient, whose limit gives the trace of U.

What is hidden in the word most? The source uses a filter, a collection of conditions that may be imposed together. Inside every nonempty open region of the Galois group there must be a smaller nonempty open region where the condition holds for all eligible data outside finitely many places. Two such conditions can be met by shrinking twice and combining the finite exceptions.

Now fix any g and also require s to be arbitrarily near g. An imported density argument using Chebotarev ensures this refined filter is nontrivial. Without that fact, an impossible condition could make every proposed limit hold vacuously.

Along this one filter the two sides of the coefficient equation agree eventually. Attachment gives the two coefficient limits. Continuity gives the limits of the characters and their finite sum. Uniqueness of the limit yields the promised identity for every g.

$$
\begin{gathered}\operatorname{tr}U(g)=\psi(g)\operatorname{tr}T(g)\\ {}+\sum_{i=0}^{t-1}C(g)^i\end{gathered}
$$

At the identity all character values are one and the equation reads n = r+t. At a general g the added powers need not be equal. The formal definition HasLiftTrace asks for this trace equation. It provides no explicit basis turning U into a direct sum.

Still assumed are the nontriviality of the Frobenius filters, continuity, attachment on both sides and compatibility of the lift character. The trace statement is conditional on a lift and attached representation satisfying these requirements.

## 256 · Which choice comes first?

The result of RowsFromEigensystems has an important order of choices. Fix ℓ and the field isomorphism. For each lift index j and each occurring system p on the last space, the proof gives one rank r representation T. The same T supplies the trace formula for every compatible tame twist and lift of that system.

$$
\begin{gathered}\forall(j,p)\quad\exists T_{j,p}\\ \forall\text{ compatible lifts, trace identity}\end{gathered}
$$

The construction actually picks T before introducing the twist and the larger representation in the proof. This is stronger than allowing a different T for every twist. It is also weaker than demanding one matrix representation for every p and j at once.

Why care? Chapter 245 made the list of occurring systems finite. Together with the finite index set of lifts, this gives a finite family of representations that can be fixed before searching for one twist that works for them all. FitTwistsExist also chooses another family for the rank-one main pairs. The caller is a preview. The second construction and the common twist theorem still await full readings.

There is a distinct quantitative demand. Selmer conditions constrain certain functions on the Galois group called cocycles. A cocycle for an action ρ obeys the following addition rule.

$$
f(gh)=f(g)+\rho(g)f(h)
$$

The source puts extra local conditions on these functions, including a vanishing condition at a selected group element. Its length bound asks for suitable integral models over every sufficiently large coefficient ring, with bounded normalised length of the crystalline Selmer module with divisible coefficients Frac(O)/O for the chosen lattice over O. The scalar and span properties prepared in chapters 252–253 are inputs to later arguments. They alone do not prove a length bound.

Still assumed are the imported arithmetic compatibility statements and all the data hypotheses. We stop at the construction of the family indexed by j and p. The application to denominators is a preview, with no reading credit for the caller.
