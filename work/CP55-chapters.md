## 729 · What must survive one integration?

Chapter 727 bounded a particular overlap using an existing system. Here we are still building the system. Write W for the full function, F for its cut and δ for the formal degree. We need a list of forms J₀ through Jₙ. At the top we compare two vectors of orbital integrals of F. At the bottom we need a small number.

$$
|J_0(p,q)|\le(1+b^{-10})/\delta.
$$

Between them, replace entry i of both lists p and q by the same complex parameter c. Write p[c] and q[c] for those updates, with the source’s convention at zero. Integrating out that one entry must give the next lower form.

$$
\int_{\mathbb C}J_{i+1}(p[c],q[c])\,dc=J_i(p,q).
$$

A second test inserts a rotating phase. Then we want a bound that improves at high frequency. The shared parameter couples the two sides. Two independent integrations would be a different problem.

Still assumed are the cut pair, symmetry and numerical hypotheses from chapter 728. We will first control where the integrals can be large, then return to these identities.

## 730 · Why measure a class of vectors?

At the real place here the coordinates are complex. A gauge gives a scale L and rules for measuring size. An entry of size i has magnitude at most Lⁱ. Multiplication adds indices. A sum of at most r+1 terms costs one extra index because L is large enough.

At a point g measure a vector after applying g⁻¹. At floor a we can change it by any combination of the earlier frame columns. Its induced Euclidean length is

$$
\inf_{v'\equiv v}\|g^{-1}v'\|_2.
$$

The abstract size test instead asks for a representative with every transformed coordinate small. Lean encodes agreement by equality at indices of level at least a. Exactly the earlier columns are free to differ here. Orthogonality to those columns is another condition, imposed on the partner coordinates.

Still assumed is the relevant floor range. The entrywise size test and Euclidean length need comparison estimates when passing between them.

## 731 · How does a dual vector find the missing coordinate?

Suppose ω′ and ω agree after forgetting directions through a. Their difference has a coefficient c on eₐ and some earlier terms. Choose a dual ζ that pairs to one with eₐ and to zero with those earlier terms. Let ζ′ differ from ζ only by earlier columns. If ω is orthogonal through a, then

$$
\langle\zeta',\omega'\rangle-\langle\zeta,\omega\rangle=c.
$$

All the unwanted pairings vanish. A dual pairing to two would report twice the coefficient. Subtract c times a short lift of eₐ from ω′. Now the two vectors agree even when eₐ is visible again.

The comparison goes from g to g′. It asks for a lift whose transformed difference, divided by the level unit, has controlled size. Short lifts at both points and a compatible short dual let us step back one floor. With size index C for those witnesses, each step adds 4C+12 to the comparison allowance.

Still assumed are the orthogonality and congruence conditions. The Lean model isolates coefficient recovery, before the size estimates.

## 732 · Why test every prefix of a list?

Call the first j entries a head. In this application the entries are nonzero. Let Pₗ be the product of the first l entries. The condition called IsHead bounds the inverse of each prefix product.

$$
|P_l|^{-1}\le L\qquad(0\le l\le j).
$$

This gives a lower bound on |Pₗ|. An upper bound comes from a different argument. Nearness means a permitted triangular motion puts the point into a prescribed box. For two related points in such boxes the relevant leading minors are bounded. For the swap with scales p those minors are precisely the prefix products.

At the cut radius ρ, a prefix larger than ρ to the power 9n on either side rules out every contributing point. For the rest, choose one L at least ρ and large enough for all inverse prefixes of both lists. The head weights pay for enlarging L. A tiny entry followed by its reciprocal could escape a test of the final product alone.

Still assumed are the two nearness conditions for the upper estimate. The inverse bounds come from the choice of scale.

## 733 · Which variables are already averaged out?

Write ϱ=n−1 for the number of hyperbolic pairs. At each floor below ϱ the measure θ combines an inverse scaled swap and a shear. At ϱ the chart sends c to the inverse of the chart matrix, keeping the original density. That measure is convolved with the compact unitary measure H. At ϱ+1 the floor measure is H again. The definition returns a point mass at the identity beyond these stages.

For the quotient integral from floor l onward, multiply independent choices in descending order. With Q standing for that measure, this gives

$$
Q_l=Q_{l+1}*\theta_l.
$$

The full group measure also inserts a shear measure at each floor. The proof moves those extra shears to the front in ascending order and proves right invariance of the resulting group measure. This takes a change of variables, since the matrix factors do not generally commute.

Still assumed are the laws of the orbit charts and their measures. The quotient formula describes an order of integration. Its normalization remains to be checked.

## 734 · Where could cancellation be lost?

For a kernel K measuring a pair of values, let Cₗ(g,y) be the average of K(xg,xy) over Qₗ. Both inputs move by the same x. Absolute integrability and the measure identity give

$$
C_l(g,y)=\int C_{l+1}(\sigma g,\sigma y)\,d\theta_l(\sigma).
$$

The code next introduces pivotL1Norm. It moves the absolute value inside this one integral. The result bounds the original magnitude above, but opposite phases that used to cancel are now both counted.

For a position z put the inputs at g and gz. A second quantity, weightedSquare, keeps the square of the next correlation and weights it by inverse powers of depths from earlier floors. The recursive sum integrates that term and continues. Later estimates need this extra information because repeatedly replacing an average by absolute values can be costly.

Still assumed are the kernel’s phase law, support restriction and uniform finite absolute integrals. The weighted gain estimates used later come from additional files.

## 735 · Why does the dimension appear only once?

The ascending shear measures have the chosen normalization. The product integrates a particular Gaussian to one. The shear Haar measure gives the same value when the Gaussian is evaluated on the inverse. Together with translation invariance and support this identifies the measures. On the whole group the proof keeps a positive finite factor h. At floor zero the same factor converts the integral of a shear-invariant nonnegative function to the usual quotient integral.

Take the cut vector F with d coordinates. For fixed v, chapter 719 bounded the integrated square of its inner product with F by ‖v‖². Apply this with v=F(x), then integrate x. The two changes of measure each cost h.

$$
\begin{gathered}\iint|\langle F(x),F(y)\rangle|^2\\{}\cdot dQ_0(y)\,dQ_0(x)\le h^2d.\end{gathered}
$$

Bounding the two norms separately would give h²d². Compact symmetry is what saves a factor of d. The later normalization constant divides the unitary volume ratio Vₖ/Vᵣ by (hd)². We also know hVₖ/Vᵣ≤1, which will control the remaining factor at the bottom.

Still assumed are the cut energy and scalar commutant hypotheses. The quotient conversion applies to invariant integrands.

## 736 · What does one extra complex direction buy?

Set aside two blocks for solving quadratic constraints, as in chapter 706. At this place each uses two coordinates. Of the remaining s+1+3n coordinates, at most 3n independent linear conditions force the required common directions. At most n original rows must vanish. At most n further equations at each of the two positions ensure that J fixes the transported vector. Choose s+1 orthonormal solutions as columns of O.

For a variable u let q=‖O*u‖², where the star denotes the adjoint. The proof controls both an inverse area and a set of allowed scalars with one function. For positive q the pairing image contains a disc of radius √q/2. Testing on its edge confines admissible scalars to a disc of radius 2/√q. Both the reciprocal area of the first and the area of the second are bounded by 36/q. We need its s-th power to be integrable on bounded boxes.

In s+1 complex dimensions the volume of a ball of squared radius q scales like q to the power s+1. The density therefore contributes q to the power s. Ignoring constants, the radial calculation near zero becomes

$$
\int_0^1 q^{-s}q^s\,dq=1.
$$

Losing one complex dimension would leave an integral of 1/q. The singularity is real. The extra dimension is what makes this particular bound work.

Still assumed are the rank and scale inequalities of RealPlaceSizes. The proof uses extended nonnegative integrals and controls the singular set by integration.

## 737 · Why is depth the reciprocal of an area?

At floor a compare g and gx. A stable class has representatives at these points whose squared lengths add to less than one. Take all the values c obtained by pairing such a class with eₐ. Depth is defined as the inverse volume of that set.

Take the infimum D of the sum of the two squared induced lengths over classes pairing to one. The representatives may differ by earlier directions, but the class is shared. Scaling by c multiplies that cost by |c|².

$$
\begin{gathered}\text{stable values}=\{c:|c|^2D<1\}\\\text{depth}=D/\pi.\end{gathered}
$$

For D>0 the set is an open disc of area π/D. The strict inequality lets us use an infimum without assuming a minimizer. Zero is handled separately when scaling back by c. The proof also treats D=0, when the entire plane qualifies and the inverse area is zero.

Still assumed is the complex close-pair condition. The same abstract depth definition has a different interpretation at finite places.

## 738 · Why must a distant contribution have a deep direction?

Fix a position x, a prefix length j and a common gauge L for p and q. Call y active when the cut values at y and yx have a nonzero inner product and the two prescribed scaled swaps meet their nearness tests. The cut then supplies motions placing y and yx in the box.

Take T≥L to the power 11n. Suppose every remaining floor a≥j has shared cost Dₐ below T². By chapter 737 the single value 1/T belongs to every corresponding disc.

$$
D_a<T^2\ \Longrightarrow\ |1/T|^2D_a<1.
$$

The comparison theorem for stable products uses these witnesses and the box data to bound every entry of x−I by T to the power 99n. This is exactly membership in the position ball. Outside it, each active y must therefore have some Dₐ≥T².

The index a may depend on y. If there are no remaining indices the conclusion rules out active y outside the ball. The proof never needs one direction that works for every y.

Still assumed is the imported comparison theorem that turns stable products into a matrix bound. Chapters 730–732 explain its size conditions.

## 739 · How do infinitely many shells fit in a finite bound?

Give x the first height H in 1,2,4,… large enough to cover every entry of x−I in magnitude. Positions at one height form a shell. In this complex model a single enlarged gauge of scale LH covers that shell. The cost of enlarging the gauge grows with H.

Why take the first height? If H≥2 and every entry were bounded by H/2, the previous shell would already have worked. At H=1 the condition 2·T^(99n)≤H is impossible for T≥1. Thus a sufficiently high shell really is outside the smaller ball. This is what permits the use of chapter 738.

For moderate heights the fixed allowance absorbs that cost. Farther out the proof takes a gain at most τ, chosen so that τ to the power 800n² equals 1/H. The deep direction in chapter 738 supplies this option via a weighted estimate. A large exponent lets the proof pay the growing cost and still keep one inverse height.

$$
\sum_{i=0}^{\infty}\frac{1}{2^i}=2.
$$

This is why a bound uniform in the shell number would fall short. Keeping a factor that shrinks geometrically makes a sum over the entire group possible. The abstract summation only needs a cover of the support.

Still assumed are the imported estimates for weighted correlations, a floor mass bound and enough free dimensions to afford the exponent loss.

## 740 · Why do two different oscillations get the same bound?

One test inserts a wave of frequency ν into the next diagonal entry of a Gram table. A second compares two unequal entries of the lists. In the second case the relevant number is the difference of their reciprocals.

$$
\nu=p_i^{-1}-q_i^{-1}.
$$

The local estimates for these two tests are distinct. Each gives a squared bound with a factor from Fourier cancellation in the free coordinates. The shell argument uses the scale max(1,ρ²⁴|ν|) and turns either input into the same decay function. For u=1/|ν| and K=k−n⁷ it is

$$
u^K\min(1,u)^6.
$$

High frequencies give K+6 powers of decay. The full bound also has a large scale constant and both head weights from chapter 732. It can be weak for a small nonzero frequency. If ν=0 the displayed reciprocal is not the route to the conclusion.

Still assumed are both local cancellation estimates and the size inequalities. For the wave we need i≤ϱ. For the inverse difference we bound J at i+1 and require i+1≤ϱ. Both estimates require ν≠0.

## 741 · How do the top two forms connect?

For the cut F choose a representative of the last column using a chart. Let Ξ(p) be its normalized vector of orbital integrals. The top form is a Gram matrix entry.

$$
J_n(p,q)=\langle\Xi(p),\Xi(q)\rangle.
$$

Any finite matrix of these entries is positive semidefinite because its quadratic form is a squared norm. When the two lists have the same last entry and a compatible group element is given, compact rotations give the same inner product. If the entry has modulus at most one the normalization vanishes on both sides.

Now integrate over a common replacement c for that last entry. Lean writes unitOrOne c because the lists require nonzero entries. At zero it supplies one. The chart integral is identified almost everywhere, and a single point has zero complex area. This convention leaves the integral unchanged.

The chart density and normalization convert the integral to a weighted floor form. At earlier floors a different descent lemma gives the same pattern. Frequency zero makes the weight identically one. That is the exact recurrence. The nonzero case uses chapter 740.

Still assumed are the chart and descent theorems. Continuity of the top vector also uses local uniform compact support.

## 742 · How can the full function control the cut?

Let Rₓ denote right translation and write C(A,B)=⟨A,RₓB⟩ on the quotient. Change one argument at a time. With Δ=F−W,

$$
\begin{gathered}C(F,F)-C(W,W)\\=C(\Delta,F)+C(W,\Delta).\end{gathered}
$$

Cauchy–Schwarz and chapter 718 bound the magnitude of this difference by 2d times b to the power −r³f. This uniform error alone gives no finite integral estimate on a group of unbounded volume. Inside a large position ball a volume estimate makes the error affordable. Outside, the shell bound of chapter 739 controls the cut directly.

At floor zero the head product is empty. The quantity called formIntegrandL1Norm at weight one equals h² times the squared correlation magnitude. The group measure contributes another h. Chapter 735 supplies the normalization that absorbs these factors and d². After multiplying by δ the two allowances combine as

$$
\begin{gathered}\delta|J_0|\le(1+b^{-12})^2+b^{-12}\\{}\le1+b^{-10}.\end{gathered}
$$

For the last step, multiply the excess above one by b¹². It becomes 3+b⁻¹², at most 4, and b²≥4.

Still assumed are the full coefficient estimate, the ball volume bound, the degree comparison and f≥4000n. Small pointwise error alone would leave the tail uncontrolled.

## 743 · Which theorem can chapter 728 now use?

Set n equal to the number of hyperbolic pairs plus one. For i<n define Jᵢ by the normalized floor form of the cut F with constant weight one. At n take the Gram form of Ξ. The code defines J on all natural indices and reuses the top formula above n. Only the stated range enters the descent.

$$
\begin{gathered}J_n\ \text{positive semidefinite}\\J_n\to J_{n-1}\to\cdots\to J_0\\|J_0|\le(1+b^{-10})/\delta\end{gathered}
$$

Chapter 741 links the two definitions at the join. The estimates of chapter 740 include a factor d on the left. Since the value space is nonempty, d≥1, so dropping it weakens the estimate in a valid direction. The theorem also matches the top to the prescribed orbital integrals under the last-entry condition.

Chapter 728 supplies the full W, cut F, coefficient and volume bounds. The result just constructed fills the local bounds field of its Bessel system. Chapter 727 then uses systems as inputs. This order keeps the construction separate from the later estimate of overlaps.

Still assumed are imported frame comparison, gain and descent results. This closes the local construction subject to those inputs. The global second moment remains a separate obligation.
