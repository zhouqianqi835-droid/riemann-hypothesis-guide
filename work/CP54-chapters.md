## 713 · What has to be small for spanning to work?

Imagine choosing a direction twice. Two unit vectors give two units of squared length even if they coincide. Their inner product detects the duplication. Chapter 6 makes the same comparison for maps. For the scaled map L and the group action π it sums

$$
\sum_s\|L^*\pi(s)L\|_{\rm HS}^2.
$$

The squared Hilbert–Schmidt norm means adding the squared magnitudes of all entries. At an infinite place a related building block compares a vector of functions W(y) with its translate. The entry indexed by i and j is

$$
\int W_i(y)\overline{W_j(\gamma^{-1}y)}\,dy.
$$

First build a W that really has mass. Then control its overlaps when two frames are in a suitable relative position. Chapter 712 will let us hold that position fixed. A separate estimate will pay for shortening W to a bounded range.

Still assumed are the intermediate steps connecting the local estimates to the global sum. Chapter 728 identifies which inputs this reading supplies.

## 714 · What counts as far away?

Write S for the Bessel subgroup, which includes shears U and compact rotations. The operator norm of a raw matrix can change drastically after a shear. Measure the cheapest representative instead.

$$
\ell(y)=\inf_{s\in S}(\|sy\|+1).
$$

Multiplication by a fixed member of S just permutes the choices. The added one buys room. If ℓ(y)≤T, pick a representative with cost below T+1. Its matrix norm is below T. Remove the compact rotation without changing this norm. This produces a shear without ever claiming the infimum is attained.

A second test uses the n moved frame columns after Gram–Schmidt. Lengths between 1/M and M give ℓ(y)≤8nM for M≥1. The lower bound matters because a dual column scales reciprocally. Take a partner of length at most M that pairs to −1 with this column and to zero with all earlier columns. Gram–Schmidt subtracts only earlier columns, so the pairing remains −1 and gives the required lower bound.

Still assumed are the frame and partner relations. Bounding the visible columns from above alone can miss a collapsing direction.

## 715 · Why put an inverse inside the average?

Pair a group element g with a compact rotation h so that h⁻¹g is a shear, writing h also for its embedding. The pairs form a group R. The compact rotation normalizes the shears, so they may be written on either side.

Take a matrix coefficient C, a centre x and a unit vector v. Write χ for the phase and ρ for the unitary action. Average with the inverse of both actions.

$$
W_x(y)=\int_R C(x^{-1}gy)\,\chi(g)^{-1}\rho(h)^{-1}v\,ds.
$$

To evaluate at g₀y, put t=s(g₀,h₀). The old variable is t(g₀,h₀)⁻¹. Right invariance keeps the measure. The inverse weight leaves the forward action outside the integral. Thus Wₓ(g₀y)=χ(g₀)ρ(h₀)Wₓ(y).

The zero function would satisfy the same law. We still need to rule out perfect cancellation.

Still assumed are the representation, gap and integrability hypotheses that justify this average.

## 716 · How do we know the average survives?

Let δ be the positive formal degree and E the integral of ‖Wₓ‖² over U∖G, the quotient by the shears. Expand one copy of Wₓ in that square and combine the subgroup and quotient integrations. The reproducing kernel recovers the value at x.

$$
\delta E=\langle v,W_x(x)\rangle.
$$

This is a strong identity, but zero still fits it. The stationary point argument supplies a centre with ℓ(x)≤b⁵ⁿ and a bound for a ball of positive measure in the group of pairs. With the chosen coefficient of the compact representation, the period in that bound is the very same component.

$$
0<\operatorname{vol}(B_x)\le P\delta E.
$$

Here P is a finite positive cost. Therefore E>0. Matching the two integrals is what turns a period estimate into permission to divide by a norm.

Still assumed are the steepness, weight, size and gap conditions for the stationary point estimate. An arbitrary centre has no such guarantee.

## 717 · Why keep two versions of the same function?

Let d count the coordinates of the value vector. Choose a real c with c²E=d and put W=cWₓ. Scaling preserves the convolution identity. For n frame columns choose the radius R=b to the power 6n+2 and define

$$
\begin{gathered}q(t)=\max(0,\min(1,2-2t/R)),\\W^\flat(y)=q(\ell(y))W(y).\end{gathered}
$$

The cut equals the full function through R/2. It fades continuously to zero at R. Chapter 714 makes the multiplier invariant along the orbit, so both versions obey the same Bessel laws.

The full function has exact energy d and is reproduced by convolution. The cut has energy at most d and vanishes outside the prescribed range of orbit lengths. The system asks for derivatives of the full function. A corner in the cutoff could spoil differentiation.

Still assumed are the kernel hypotheses. Boundedness and integrability on the quotient give finite E. Chapter 716 gives positivity. Support bounded in orbit length does not by itself give compact support on the group.

## 718 · How do we pay for the discarded tail?

Write m=r³f, with r the rank parameter and f the decay parameter. On the region that changes, ℓ>R/2. Dividing by b to the power 6n leaves more than b²/2, at least b when b≥2.

The decay estimate uses one function A that is both integrable and bounded above by a. With Δ=W♭−W, the change is no larger than the original amplitude. Use each bound once.

$$
\begin{gathered}b^{3m}\|\Delta(y)\|\le A(y)\le a\\b^{6m}\|\Delta(y)\|^2\le aA(y).\end{gathered}
$$

The integral of aA costs at most d times b to the power 400r². Since r≥100 and f≥1, we have 400r²≤4m. Dividing leaves

$$
\|\Delta\|_2^2\le d\,b^{-2m}.
$$

This is a squared error. Taking the square root halves the exponent. The large rank condition is doing arithmetic work here.

Still assumed are the gap and size conditions that produce the common majorant. Tapering alone does not imply rapid decay.

## 719 · Why do the coordinates get equal shares?

In each coordinate product the shear phase cancels its conjugate. Make a matrix Q by integrating these products over U∖G. Conjugation by a compact rotation preserves the shear measure. A compact rotation h changes each vector by the same unitary matrix ρ(h). Changing variables in the quotient integral gives

$$
Q=\rho(h)Q\rho(h)^*.
$$

Multiply on the right by ρ(h). Now Q commutes with every representation matrix. The irreducibility hypothesis in the code says exactly that every such matrix is scalar. Hence Q=cI. Its trace is the total energy, so c equals energy divided by d.

For the full function this gives Q=I. For the cut it gives Q=cI with 0≤c≤1. Distinct coordinates remain orthogonal. Their common squared length can drop below one. Testing the cut against any fixed vector v costs at most ‖v‖² in integrated square.

Still assumed is the scalar commutant condition. Equal total mass by itself would permit a diagonal matrix with all the mass in one entry.

## 720 · Which subgroup makes the estimate legal?

The quotient is U∖G. Its subgroup U consists of the shears. The call to the Schur inequality passes the shear transformation law explicitly. The compact rotations that mixed coordinates in chapter 719 have no role in that scalar hypothesis.

Write δ for formal degree. The normalized full W satisfies W∗e=W with e=δC. Its translated inner product equals dC(g). Squaring and integrating gives d²/δ. This exact identity will enter the bound for the cut through a separate argument.

For a word w choose a derivative kernel X(w), with X(empty)=e. Put V(w)=W∗X(w). The identity e∗X(w)=X(w) supplies the other projection in chapter 711. For words of length j≤2n² the estimate on a test φ is

$$
\begin{gathered}T_w(g)=\int\phi(y)V(w)(gy)\,dy\\\|T_w\|_2^2\le P^{2j}\frac d\delta\|\phi\|_2^2.\end{gathered}
$$

The two powers per letter come from squaring. The limit of 2n² letters matches the number of real coordinates of a complex n by n matrix.

Still assumed are the spectral gap and a sufficiently large P. This argument uses reproduction of the full W.

## 721 · Which determinant detects a usable position?

Let F be the n frame columns. Record their pairings with the moved columns γF in Z=F*JγF. Write D for the leading minor of size n−1. The condition is positivity of a difference.

$$
G(Z)=|\det Z|^2-|D|^2>0.
$$

This first excludes singular Z. Only now divide by the determinant. The last diagonal entry ξ of the inverse is D/det Z by the cofactor formula. So the same test becomes

$$
G(Z)=|\det Z|^2(1-|\xi|^2).
$$

Lean’s open cell here means invertible Z with |ξ|<1. In chapter 704 the elimination test concerned a list of leading pivots. Those conditions have different jobs. An invertible matrix can still have G=0.

Still assumed is strict positivity for the position being estimated. Approaching zero will make the resulting bound expensive.

## 722 · How do we turn the table back into a motion?

On the open cell the real number ν below is positive. It is the length available in an extra direction when constructing a dual frame. The construction uses both ν and its reciprocal.

$$
\nu=\sqrt{1-|\xi|^2}.
$$

The code first allows two independent matrix inputs Z and H. It can then estimate derivatives using a complex square root away from its branch cut. Specializing H to Z* gives the real family of motions σ(Z). The proof checks that it preserves J and recovers the table.

$$
F^*J\sigma(Z)F=Z.
$$

Outside the cell Lean defines σ to be the identity. This supplies a measurable function everywhere. The table identity and real differentiable local formula were proved on the cell, so one cannot silently substitute an outside value into them.

Still assumed are the quantitative bounds on Z, its inverse and 1/ν when controlling derivatives.

## 723 · Why are there two frame fixers?

Join F and γF side by side. Their full Gram matrix agrees with the one for F and σF. Its determinant is the signed discriminant from chapter 721, so both combined lists are independent. Witt’s theorem from chapter 698 supplies one motion g carrying both halves at once.

$$
gF=F,\qquad g\gamma F=\sigma F.
$$

The first equality makes g a fixer of F. The second makes h=σ⁻¹gγ another fixer. Rearrange to get

$$
\gamma=g^{-1}\sigma h.
$$

This explains two integrations in the next chapter. Fixing only the first half gives no reason that h fixes F. Even when both conditions hold the two factors need not be unique.

Still assumed is Witt extension for the combined frames. The Lean check starts after that existence step.

## 724 · Where do all the halves go?

For each table Z integrate a nonnegative measurable test h at s′σ(Z)s over two copies of the frame fixer. Each consists of the frame-fixing shears U⁰ and compact rotations. Write k for the positive dimension of the compact unitary factor’s defining space. Call that result H(Z). The mean-value theorem here compares the weighted integral with group volume.

$$
\int_{\Omega} c_G\,G(Z)^{k-1}H(Z)\,dZ\le\int_G h(g)\,dg.
$$

The sphere of chapter 705 contributes a power of ν². The change of frame contributes the same power of |det Z|². Their product gives the power of the discriminant from chapter 721.

There are n−1 partner halves and another half in the sphere mass. The frame completion bound in chapter 710 contains the same 2⁻ⁿ. Cancelling the positive ratio leaves c_G equal to the sphere density at one times the unitary volume ratio Vₖ/Vᵣ.

Still assumed are the prescribed measures. This gives an upper bound. It needs no assertion that the cell accounts for all group volume.

## 725 · How do we freeze one table?

A complex n by n table has 2n² real coordinates. Place a tiny cube with its corner at Z. The proof fits a cube of side P⁻⁸ inside the ball of radius P⁻⁶. Throughout that ball require bounded section data and G≥c>0. Then the weight in chapter 724 has a usable lower bound.

For an invariant norm, a cutoff integrating to one along U⁰ and a volume bound for the remaining triangular coordinates convert the group comparison into a quotient estimate. Apply it to every needed derivative word. Chapter 720 supplies precisely enough orders.

$$
\underbrace{2n^2}_{\text{real directions}}=\underbrace{2n^2}_{\text{word limit}}.
$$

The corner estimate removes the table integration. It leaves an integral over a bounded set of right fixers. For the convolution against φ, the resulting squared bound costs P to the power 2000n² times the Schur constant and the squared norm of φ.

Still assumed are P≥8r, the whole neighbourhood conditions and a measurable integrable φ vanishing above matrix norm P²⁰. The right unipotent factor is restricted to this same norm limit. No individual fixer has been bounded yet.

## 726 · Why randomize a shift that fixes the frame?

For one position γ, use a point y for which both y and γ⁻¹y lie in frame boxes of radius R≥b. This bounds the entries of the cross table by R². The estimates use the scale

$$
M=R^{9n}/G(Z).
$$

The positive discriminant controls the inverse cost. The tube from chapter 709 gives a compact region A and a finite positive patch of shifts. Normalize that patch to a probability. Chapter 723 lets a shift t appear in the pair W(γtz) and W(tz).

Apply the preceding convolution estimate one column at a time and sum the squared entries. For the resulting matrix integral I(t) over A the statement has the form

$$
\mathbb E_t\|I(t)\|^2\le\int|\phi|^2\,d\nu.
$$

The finite measure ν is a multiple of the full energy on the tube. Its mass has an explicit upper bound called pairingBoundSq. At fixed R the bound deteriorates as G tends to zero.

Still assumed are both box tests on the same witness. The compact region captures the required inputs for almost every shift.

## 727 · How does an average give one usable overlap?

Apply the product contraction of chapter 706. For the given test, the squared norm averaged over all shift tuples is at most the product of the local mass bounds Bᵥ. Choose a tuple no worse than the mean that also satisfies the almost-everywhere capture conditions. The choice can depend on the test.

The test φ must be measurable, bounded in magnitude by one and invariant under the fixers. After translation, the cut integrand fits inside the compact product. On that product compare it with the full one, which is the one the contraction controls. Write K for the product of coordinate pairings.

$$
\begin{gathered}\left\|\int\phi K^\flat\right\|\le\sqrt{\prod_v B_v}\\{}+\int|\phi|\,\|K-K^\flat\|.\end{gathered}
$$

The source reverses the order of the two vectors by taking an adjoint. That conjugates the test too. The norm survives. The final term is a genuine error integral. The single-function estimate from chapter 718 does not by itself evaluate it.

Still assumed are the box condition wherever the cut integrand is nonzero, the shared witnesses and positive discriminants at every place and radii at least b to the power 6n+2. The earlier full estimate only required radii at least b.

## 728 · Which parts meet in the spanning argument?

The construction starts from the prescribed parameters at each infinite place. It gets the compact representation, chooses the centre from chapter 716, normalizes and cuts as in chapters 717–718, and proves the full derivative bounds from chapter 720. The squared correlation d²/δ, ball volumes and a degree comparison feed a separate theorem supplying local bounds for the cut.

That theorem is imported from RealBandLimits. Chapter 727 instead consumes an existing system to bound overlaps on the open cell. Using that overlap bound to justify the system itself would reverse the dependency.

The code chooses one system per place, records its type and combines these choices with the finite level data. Pulling back the principal level gives exactly level zero because the congruence already forces the apparent extra integrality condition. In chapter 6 the product δₜ of the formal degrees and a mass μ enter two estimates in opposite positions. With source dimension D, the relevant factors cancel.

$$
(\delta_t\mu)\frac{D^2}{\delta_t\mu}=D^2.
$$

This explains why the degree normalization mattered all the way from chapter 716. It also identifies the remaining work between the local overlap estimate and the global second moment.

Still assumed are the imported local bound theorem and the intermediate global estimates. This reading establishes neither the entire spanning argument nor the Riemann hypothesis.
