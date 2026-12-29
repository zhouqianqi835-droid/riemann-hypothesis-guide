## 81 · Why can we change the path at all?

At the first corner we can reach every direction we need. At the last corner we can estimate a sum. We have to show that a measurement made at the first corner can be recovered from the last one. Otherwise chapter 80 might be estimating a completely different number.

Zoom in on one square. The two routes have the same input and output but pass through different spaces. A single lift on one route need not equal anything on the other. The comparison works after summing with carefully matched weights. Chapter 69 introduced the finite rule. Here is what it does for us.

Take an invertible matrix K. Keep the first b columns of K as Y and the last a rows of its inverse as X, where a+b is the size of K. In suitable coordinates these are the two blocks
$$
Y=K\binom{I_b}{0},\qquad X=(0\ I_a)K^{-1},\qquad XY=0.
$$
The image of Y is exactly the kernel of X. Think of Y as giving coordinates inside a direct summand, a part with a complementary set of coordinates and X as measuring what remains after collapsing it. Their shared origin in K is what makes the two descriptions fit. For a fixed multiplicative character χ the matching condition is
$$
\Phi(X)=\chi(\det K)\,\Psi(Y).
$$
This must hold for every completion K, and both functions must vanish off the permitted blocks. Picking a convenient K once would miss a constraint. Even the same Y can arise with several choices of X.

TheoremForPartners passes from the finite ring to the local rings at the primes involved. It needs matched functions there that give back the same theta data. The adjoint construction also reverses the direction of a map, changes the sign of one space and reads the transposed data at the conjugate primes. The comparison absorbs a factor of absolute value one from this conversion.

At the analytic level let W have rank a+b, and let V and V′ have ranks a and b with a=b+2t. The theta integral averages a kernel over one group, leaving a function on the other. For matched inputs, suitable real data and the prescribed splitting characters the exchange reads schematically
$$
I_{W,V}(\Phi)=c_\nu\,I_{V',W}(\Psi).
$$
The same c works for all matched pairs and evaluation points once the tame character data are fixed. Fix the rapidly decreasing real test on the right first. The left test may depend on this input and the weights, and is chosen before the tame character data. Chapter 82 explains why the exchange factor can safely go in a denominator.

Still assumed are the underlying descent and matching theorems, compatible ramification, and the signature and weight conditions. If q counts the negative signs of W, it must equal the combined negative counts of V and V′, with 2q+2 ≤ a+b ≤ 2μ+2q at each infinite place.

## 82 · Where does a genuinely nonzero factor come from?

A statement that two expressions are proportional would have been too weak in chapter 81. To solve for the right side we need c to be nonzero. The proof measures its squared magnitude by comparing with an auxiliary situation of equal ranks.

For the tame character ν let S be the set of ramified places. Write qᵥ for the size of a residue field. The factor L below combines the field sizes and the squared magnitudes of special L-values with the designated Euler factors removed. The source uses the reciprocal for a negative index.
$$
L_*(k)=\left(\prod_{v\in S}q_v\right)^{k^2}\prod_{j=1}^{k}|L^S(j,\nu)|^2,\qquad L_*(-k)=L_*(k)^{-1}.
$$
The preliminary identity gives A times |c|² equal to L at the rank difference divided by two, times a ratio R. This ratio is the squared magnitude of an equal-rank theta integral at the identity, divided by the corresponding positive L factor. It could conceivably vanish or depend on ν.

First fix a character. Take a positive definite space J of rank 2k and enlarge it by a hyperbolic plane H, a pair of opposite signs. The equal-rank ratio here is R = |I(1)|²/L_*(k+1), with I the theta integral on H ⊕ J for the chosen test. The extra one comes from the added plane. Suppose every allowed rapidly decreasing test gave zero ratio. The proof passes this vanishing to a larger theta problem on standard data, then removes planes until it reaches a zero-dimensional partner. There the basic test has integral equal to a nonzero volume. This contradiction gives one test with nonzero ratio for that character.

Why should it work for another character? On the positive definite group, integrate the same kernel in the two possible orders. The two comparisons give factors c₁ and c₂. After cancelling a positive volume their product is a fixed ξ. With the test held fixed, the other constants B and C are also independent of ν.
$$
B|c_1|^2=L_*(k)R,\qquad C|c_2|^2=L_*(-k)R,\qquad R^2=BC|\xi|^2.
$$
The right hand side is constant. Since R is nonnegative its square determines R. Thus one witness for one character works for all. If there are no eligible characters, the universal assertion is vacuous. Adding hyperbolic planes multiplies R by positive constants independent of the character, and a comparison for equal signs reaches the required space.

Now the right side of the preliminary identity is nonzero. Both A and c must therefore be nonzero. For eligible data this gives
$$
A|c_\nu|^2=L_*(t)R\quad\Longrightarrow\quad |c_\nu|^2=C_0 L_*(t)>0.
$$
This determines the magnitude up to a fixed positive factor. It leaves the phase open. Changing the compatible splitting characters multiplies both sides of the exchange by the same determinant character.

Still assumed are positivity of the L product, the vanishing descent, the plane comparison and the analytic inputs to exchange. Chapter 83 introduces a second scalar whose nonvanishing does not follow from this result.

## 83 · Why does the square law go only one way?

Label the side spaces U₁ and U₂. The old route goes down to A′ by a transposed lift and up to U₂. The new route goes up to A by a lift and down to U₂. Apply chapter 81 with W equal to the direct sum of the two side spaces, V equal to A and V′ equal to A′.

The four edges must work together. The ranks of A and A′ differ by 2t. The products of the splitting characters of the spaces at all four corners must give the same inverse base change. A single adjustment ν₀ then fixes the character mismatch on both routes. In the source notation
$$
\nu_0=b_1/b_2,\qquad b_2\nu_0=b_1,\qquad b'_1\nu_0=b'_2.
$$
For point data, replacing X by gX on the new route or Y by Yg on the old one multiplies the corresponding operator by χ(det g), for g invertible of the appropriate size. Feed in a form on U₁ and test the output against the conjugate of a form on U₂. Expand the finite data in point indicators. On the old route the polynomial already factors into the two edge polynomials. On the new route the real test returned by exchange may be a more general rapidly decreasing vector.

For polynomial tests, split into sums of products on the two blocks. Real averaging reduces each product to a scalar times the prescribed lift pairing. Crucially, that scalar works simultaneously for every case j, where j includes the character data, the permitted matrix and both test forms. If ρ records the prescribed pairings, the entire list of answers lies in one line.
$$
(\Lambda_j(P))_j\in\operatorname{span}\{\rho\}.
$$
Approximate the general test by polynomials in weighted integral norms called moments. Rapid decay of the forms absorbs kernel growth. A continuity estimate for each coordinate passes the approximation through its integral. The line is closed, so the limit still has one multiplier κ. This remains true if ρ is identically zero, when the span consists only of zero.

Write O for the old sum against Ψ and U for the new sum against Φ of chapter 81. Integrating exchange and using the comparison just established gives
$$
\kappa U=c_\nu O\qquad\Longrightarrow\qquad O=\frac{\kappa}{c_\nu}U.
$$
The tests determine the output form, so the identity also holds after applying any linear functional to it. This allows the rest of a path to serve as the test. We can divide by c using chapter 82. If κ is zero, all old sums here vanish and the equation puts no constraint on U. This particular argument cannot run in reverse.

Still assumed are the four edge conditions, moment approximation, the averaging formulas and chapter 82’s exchange inputs. The conclusion compares weighted sums on matched data. Chapter 84 constructs the new weight.

## 84 · How does a turn preserve the conditions on the matrices?

Freeze the matrices on every unchanged edge. Stack the two old blocks into Y and combine the new ones into X. Away from the diagonal this is the entire change. If a line is present instead, strip off its column v and leave a place for a new row w. The formula that treats both situations is
$$
\widehat\Psi(Y,w)=\sum_v\psi(\operatorname{tr}(wv))\,\Psi_{\rm old}(Y,v),\qquad \Psi_{\rm new}(X,w)=\operatorname{matchOf}(\widehat\Psi(\cdot,w))(X).
$$
Here ψ turns addition into multiplication by roots of unity. The displayed sum has no averaging divisor. With no extra line the only column is empty, its phase is one and the sum costs nothing. Chapter 85 explains why a line needs this transform.

Recheck the four requirements in chapter 74. Only the preserved edges and the two replacement edges are read. Changing bases moves through the sum by a change of variable. The determinant character at the removed node gives exactly the covariance needed for matching. If h acts at the new node, X changes to h⁻¹X and the matched value picks up χ(det h). This cancels the inverse character in the new edge product. Opposite edges have the same character.

Support takes more work. For a nonzero Fourier sum, an old vertical block gives the stacked Y a left inverse, allowing completion to an invertible matrix in this ring. Conversely, to check the new support, a nonzero new value supplies a completion K and a nonzero Fourier sum. At least one old column must contribute. The old vertical edge therefore has a left inverse. In the complementary blocks of K and its inverse this gives a left inverse on the opposite new block. If we append an extra row to that block, extend the left inverse by a zero column.

Finally each surviving term is an old value times roots of unity. Matching uses the value from a completion multiplied by a character, without summing over all completions. If there are h possible columns, N roots per old value become at most hN per new value.

Away from the diagonal, the initial part of the changed half supplies the input form for the square law. The rest of that half followed by pairing with the unchanged half gives its linear functional. Sum over all the frozen matrices. This is the full path comparison from a local calculation.
$$
P_{\rm old}=\frac{\kappa}{c_{ij}(\vartheta)}P_{\rm new}.
$$
Each denominator has a controlled magnitude. In physical coordinates (i,j) the underlying character uses both stages i+1 and j+1, but the twist is raised to j+1. Lean swaps the stored indices on the tilde side. Interchanging i and j without changing this power could assign the wrong cost.

Still assumed are the finite matching identities and the grid character, rank and type comparisons behind the square law. A diagonal turn also changes the space where the forms meet.

## 85 · What happens when the meeting point moves?

An ordinary turn changes two edges on one side. A diagonal turn moves both ends of the pairing from (j,j) to (j+1,j+1). The larger group at either meeting includes an extra line. Its coordinate was an input column before the turn and is an output row afterwards. A direct swap of the two lifts would leave this coordinate unaccounted for.

There is a common space S just off the diagonal. The two versions of S agree after renumbering their bases. A seesaw identity moves an integration from one group to another by factoring a kernel into two pieces. Here one piece handles the old coordinates and the other handles the line.

On S the line can be reversed. Let v be its column, w a possible row and h the number of possible columns. Up to a fixed change τ of the real polynomial, the column kernel is a Fourier sum of row kernels.
$$
K_{\rm col}(v,p)=d_\vartheta\sum_w\psi_\vartheta(\operatorname{tr}(wv))K_{\rm row}(w,\tau p),\qquad |d_\vartheta|^2h=1.
$$
Substitute this into the period and sum over v first. Precisely the Fourier transform of the old weight in chapter 84 appears. The square law now applies. Write c for its nonzero denominator before accounting for the line.
$$
P_{\rm col}=d_\vartheta\,\frac{\kappa}{c_\vartheta}P_{\rm row}=\frac{\kappa}{c_\vartheta/d_\vartheta}P_{\rm row}.
$$
The actual denominator for this turn is c divided by d. The reciprocal line factor changes the norm power in the size formula. The polynomial map τ is chosen independently of the twist.

Read the implication backwards. Suppose the new path has periods proportional to Ξ at every real point, in the sense of chapter 80. The new-side seesaw gives the same property for the row periods. The calculation above gives it for column periods with Ξ divided by the new denominator. The old-side seesaw then covers every old period because products of polynomials in the two variable blocks span. No universal identification of the old and new real points is required.

Thus we can push the weights forward and pull the proportionality statement back. Each square contributes one nonzero denominator. The off-diagonal root count multiplier is one. To use a uniform induction the proof allows a whole vector count V at every square, including those where it is unnecessary. With E the bound for one edge matrix, chapter 78 starts with at most E to the power 2m roots.
$$
c(\vartheta)=\prod_{i,j<m}c_{ij}(\vartheta),\qquad N_{\rm last}=V^{m^2}E^{2m}.
$$
Here each diagonal cᵢⱼ includes the line adjustment. The exponent m² counts the squares crossed in chapter 73. This is an upper allowance for the number of roots in one value of the weight. Chapter 80 also counts tuples and classes when bounding the entire sum.

Still assumed are the seesaw and line reversal identities and the input comparisons of chapters 81–84. Chapter 86 supplies the two choices of a property preserved along the last path.

## 86 · How can the same last sum control two kinds of size?

Chapter 80 asked us to pick a property of a vector reached after j lifts, check it at the start, propagate it across every edge and bound the final pairing. Use a valid last-path datum and two forms fixed by the outer levels throughout. The proof checks two different properties.

First take a prime p away from the norm of Q and a twist ϑ. The gauge at g checks the largest p-adic coordinate after transporting a vector back to the chosen basis. Gauge at most one means those coordinates are integral. Start with integral inputs. One fixed integer d clears the possible denominators of a single step, allowing for both the finite data and the boxes of the weight.
$$
\operatorname{gauge}_{p,g}(d^j v)\le1\quad\Longrightarrow\quad\operatorname{gauge}_{p,h}(d^{j+1}K_{g,h}v)\le1.
$$
Both halves have m steps. The integer branching matrix pairs integral coordinates, but transporting to the two matching points adds a character on the extra line. A separate integer D clears the inverse character that appears on undoing this transport. Bilinearity and closure under addition give
$$
N=Dd^{2m},\qquad N\Xi_\vartheta\text{ is integral at }p,\qquad N\le\exp(x^{99}b^2).
$$
One nonzero N works for all eligible twists, primes and inputs. Adding arbitrarily many integral terms preserves integrality. This estimate has no need of the exact term count.

For ordinary size, use the root allowance from chapter 85, specialize to the trivial twist and apply a field automorphism σ to the entries. On each half z start with a squared Gram norm at most B indexed by z. A kernel estimate gives the next preserved property.
$$
G=\exp(x^{99}b^2),\qquad \|\sigma v_j\|_{\rm Gram}\le G^j\sqrt{B_z}.
$$
Each of the 2m+1 class counts costs at most G. The two vectors contribute another 2m powers. If C bounds the branching pairing and L accounts for the matrices and roots as in chapter 80, the ordinary triangle inequality costs at most
$$
LCG^{4m+1}\sqrt{B_0B_1}\ \le\ \exp(x^{200}b^2)\sqrt{B_0B_1}.
$$
This explains why chapter 85 could afford a generous allowance. The parameter inequalities absorb the logarithm of the whole count. We need the ordinary estimate only at twist 1, while the integrality statement needs every eligible twist.

Still assumed are the one-step gauge and norm estimates, class number bound, branching estimates and parameter inequalities. These estimates control a period. How do we read one coordinate of a lifted form from it?

## 87 · How can an integral reveal a single coordinate?

Bring the last sum Ξ back to the first path. Let Iϑ be the index of the level at the outer Y endpoint. It equals the group order dividing the last expression in chapter 80. Multiply by this positive index. With r the onto map from chapter 77 and Tϑ the lower chain, the first and last formulas now give
$$
I_\vartheta\int y'\,T_\vartheta(r\phi)=\beta_0\,\Xi_\vartheta(y',\phi)/c(\vartheta).
$$
The same β₀ works for all twists and both forms. Use the allowed conjugate test δₐ(v) supported on the class of a finite point a, with value given there by a dual vector v. The class sum reduces to one term. If A is the duality matrix and h is the dimension of the coordinate representation, the left side becomes
$$
I_\vartheta\int\delta_a(v)\,T_\vartheta(r\phi)=\frac{v^t A\,T_\vartheta(r\phi)(a)}{h}.
$$
The source passes between the analytic form in the integral and its algebraic coordinates on the right. The choice of δ matters for both estimates. The two outer level conditions are checked for δ and φ. If the center a is integral above p and v has integer entries, the delta test has gauge at most one at every point. For ordinary size the delta test’s conjugate squared norm is bounded by that of v.

Move the twist dependence onto the lifted form. Divide by c(1), which is nonzero. Put γ(ϑ)=c(ϑ)/c(1) and β=hβ₀/c(1). Then
$$
v^t A\,[\gamma(\vartheta)T_\vartheta(r\phi)(a)]=\beta\,\Xi_\vartheta(\delta_a(v),\phi).
$$
How much divisibility of these measurements suffices? The source supplies an integer matrix C with CA=H times the identity, where H is a positive integer called the hook number of the dual weight. For a column z, test with row i of C. If all integer tests give H times an integral element, that row gives
$$
H z_i=H a_i,\qquad a_i\text{ integral}\quad\Longrightarrow\quad z_i=a_i.
$$
Cancellation takes place in the field. H need not be a unit at p. Merely knowing that H zᵢ is integral would be weaker. For example 2 times one half is integral at 2, while one half is not.

For ordinary size, suppose each conjugated measurement has magnitude at most K times the norm of the conjugated test. Duality supplies a test representing the Gram functional for the vector being measured. Pull it back by σ inverse before applying the estimate. If the vector has norm u, this gives u² ≤ Ku, hence u² ≤ K² even when u is zero.

Still assumed are the delta evaluation identity, the integral duality and Gram representation results and the earlier inputs. The remaining problem is the uncontrolled common multiplier β.

## 88 · What if the mysterious multiplier is zero?

The proof never needs a bound on β itself. We are free to rescale the whole supply of principal forms by any single nonzero number s, since doing so preserves its span. Choose s so that the measurements in chapter 87 contain exactly the two integer factors needed for integrality.
$$
(s,\varepsilon)=\begin{cases}(HN/\beta,1)&\beta\ne0,\\(1,0)&\beta=0.\end{cases}\qquad s\beta=H\varepsilon N.
$$
H is the hook number and N clears the last period. In the second case the measurements already vanish. Taking s equal to one keeps the input map onto. In neither case does the construction need to divide by a possibly zero number.

For y=s rφ the measurement becomes H times ε times NΞ. With an integral starting form and an integral delta test at an eligible point, chapter 86 puts NΞ in the valuation ring. Chapter 87 then gives integral coordinates of γ(ϑ)Tϑ(y). This holds simultaneously at all allowed primes.

For the size estimate set ϑ=1, so γ(1)=1. Every conjugate of ε has magnitude at most one. The bounds for H, N and Ξ, followed by the dual norm estimate, give a bound for the squared norm at each point if the starting squared norm is bounded by B.
$$
\|\sigma T_1(y)(a)\|_{\rm Gram}^2\le\exp(2x^{201}b^2)\,B.
$$
The short-basis theorem on the outer definite space supplies a spanning set of integral φ with B at most exp(x⁹⁹b²). The proof checks the stabilizer, arithmetic and size hypotheses there and transports this set to the starting forms. The two exponents fit within x²⁰²b². Because r is onto and s is nonzero, their images span all principal forms. We have exhibited good generators. Arbitrary complex linear combinations need not retain their integrality or size.

LongForms projects these generators onto the target by a fixed multiple of a projection. That map is onto and preserves the required integrality. Its extra log cost fits the bound in chapter 73. Normalizing the product of turn factors at the trivial twist removes the unknown fixed magnitude. Each turn ratio is nonnegative and equals one there. For one integer e the result is
$$
|\gamma(\vartheta)|=(\mathrm{Nm}\,Q)^{e/2}\prod_{i,j<m}R_{ij}(\vartheta),\qquad \gamma(1)=1.
$$
Now return to chapter 7. Given n independent vectors in dimension d, whenever their span is proper at least one good generator lies outside it. Add such a generator and repeat. The same γ still works for the entire selection. Under the small-ratio hypothesis the inverse squared scale has height at most 2m²t x₁ ≤ b. With n′=d−n and the near-full dimension assumption, the completion cost is
$$
n'\left(2x_1^2 b^2+b\right)\le db.
$$
That is the second db alongside the chain correction in chapter 72. We now know why a spanning family with joint arithmetic control is enough for this step of the lower bound.

Still assumed are the short-basis and projection estimates, the compatible family of twists and the analytic and representation results identified along the way. The argument here supplies the auxiliary spanning step under those inputs. It does not establish the final claim about zeros by itself.
