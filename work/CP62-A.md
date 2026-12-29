## New/Spanning/Unfolding/Setup.lean | 1–761

- 1–25. The split space appends z of norm −N to the isotropic frame. Block amplitudes sum rational terms with class cutoffs before division by the unipotent covolume.
- 26–47. U⁰ fixes the frame inside U. The Bessel system has full and cut functions. The discriminant compares the final two squared leading norms with coefficient N².
- 48–78. Filling supplies a finite idele, level primes, selected finite places and a free definite source level. Trivial class automorphisms are assumed for every representative.
- 79–107. ππ̄=N with π integral and split support. The pᵢ differ from N and lie between b¹⁰ and b¹¹. Vanishing of both reductions of r and its conjugate characterizes M-divisibility at all chosen places together.
- 108–134. The imaginary generator spans the different. Lower bounds on ϱ,k and b constrain dimension, degree and root discriminant, with k≤f and f≤b/1000.
- 135–162. Further hypotheses include b¹⁹≤M≤b²³, N≥5 and the power chain through n⁷≤k. The chosen finite types and level are instances.
- 163–190. Standard and lattice middle forms distinguish G from GFin. ResidueGL uses full GL at selected places. Classes are definite double cosets and Bessel coordinates choose one index per infinite place.
- 191–217. Frame products use rational coordinates. K requires integral invertibility. Reduction on K defines K(M) by its kernel and reduced images by intersecting with K.
- 218–244. realM takes the real part of MΦ(ϖ)/(2πi). Frame scales use inverse scales on duals. Mapping the split form preserves its blocks, and the finite character shifts by −ϖ⁻¹.
- 245–270. Nonzero different gives ϖ≠0. Λ multiplies squared scales with weights k+2(ϱ−a). The covolume divides by Λ and uses d summed over isotropic indices, while the Siegel constant includes (k−1)!.
- 271–299. termDisc applies frameDisc. Imaginarity makes the quotient for realM real. Nonvanishing and even exponents give positive frame squares despite possible signs.
- 300–324. Positive factors give Λ>0. Invertible diagonal rescaling preserves hyperbolic products and replaces −N by −1 at z.
- 325–351. Finite conjugation uses the lattice basis replacing one κ-vector. The diagonal rational map and adelic projections combine with separate conjugations at infinity and finite places.
- 352–379. Restrict the maps to rational points and include H via the lattice basis. Finiteness of definite classes supplies a Fintype. Representatives act by h_c⁻¹γh_c′.
- 380–403. termsOver requires a K witness with prescribed residue. Class unipotents pull K(M) back under conjugation, intersecting U⁰ for the fixer. The box radius is b^(37n).
- 404–428. A residue domain gives unique translates modulo M𝓞 and bounds b²⁶. Rational triangular entries undo basis scaling. The indicator chooses a domain by epsilon without proving existence here.
- 429–452. The box partition requires measurable weights ≤1 with frame bound b²⁷ times length and fixer invariance. The translate sum tests all weights normalized on each fixer coset.
- 453–477. Tensor coordinates multiply local functions and conjugate the γ⁻¹y factor. sourceDim counts class-coordinate pairs. The main moment divides its square by positive degree times mass.
- 478–501. The scaled Siegel constant includes reduced S order, unipotent order and class count. The identity moment uses reduced S order times dimension. τ=b^(kf/4).
- 502–527. Admissibility separately assumes the source pullback, onto reduction, archimedean and N bounds, two moment comparisons and coordinate bound. Its relative index lower bound (N^k/b)^f is inside stdLevel.
- 528–551. Another hypothesis bounds the scaled constant with (1+b⁻⁹) and squared normalized covolume. Infinite matrix entries scale by column scale over row scale.
- 552–576. Finite rational images conjugate by latticeBasis. Countability follows by matrix injection. Compact intersection for projected unipotents will use rational adelic discreteness entrywise.
- 577–595. Undo both basis changes on the compact product with integral GL. Each rational entry belongs to a finite set, hence so do all projected tuples.
- 596–621. Continuous injective matrix coordinates transfer finite compact intersections to discreteness of every subgroup image. This permits a counting cutoff.
- 622–643. Injectivity at infinity identifies the subgroup with its image. Reindex the translate sum and express it as the counting integral equal to one.
- 644–665. classCutoff multiplies the chosen fixer cutoff by reducedIndicator. Its decomposition gives measurability and the fixer sum for the first factor.
- 666–689. Amplitude integrates the kernel with both real cutoff weights. The majorant uses an extended norm integral and amplitudeSum restricts to the block intersection. Taking norms evaluates |realM|.
- 690–715. Each Gram entry gains two scale powers divided by N. Expanding a principal determinant makes the total row and column exponents independent of permutation.
- 716–737. Nonzero discriminant, volumes and positive scales yield positive covolume. The character uses the simple root sum divided by M inside the shifted finite character.
- 738–761. Agrees compares characters for intertwiners modulo M. Stability uses both rational U actions. termsOfLink imposes nonzero discriminant in addition to link equality.

## New/Spanning/Unfolding/BesselLevelStructure.lean | 1–949

- 1–27. The setup tracks Bessel translations, simple roots and U,H amid three coordinate systems. Eichler maps will realize unipotents with controlled character.
- 28–54. The promised approximation concerns U. Reaching a residue in reduced S allows changing the target class. The character normalization includes both M and the different.
- 55–80. The groupoid and character arguments begin with functoriality of the split lattice Gram under entrywise ring maps.
- 81–111. Identity-entry conditions survive mapping. Prime N makes the rational middle form invertible. Both lattice basis changes are block triangular, preserving unitriangular membership in both directions.
- 112–136. Injective E→𝔸f reflects all required identity entries. The finite H inclusion fixes columns outside κ, giving one range containment.
- 137–163. Pulling a fixer back to rational coordinates and using ππ̄=N identifies the full range. Rational H maps compatibly. The class basis equals latticeBasis times classRep.
- 164–183. Class translation has matrix B_c⁻¹γB_c′. Class representatives belong to S and normalize U, so equal-class translation preserves U.
- 184–208. Multiply K witnesses across matching classes or invert to swap classes and invert residues. The finite simple-root sum is the projection of the adelic sum.
- 209–234. Split off the z case to check unchanged superdiagonal entries. Rational embedding commutes with their sum. Character values have unit norm and archimedean scaling preserves identity conditions.
- 235–253. Consecutive frame exponents differ by one. Cancelling √N gives the inverse realM factor, hence −2πi times the infinite coordinate of −σ/(Mϖ).
- 254–275. For z=−σ/(Mϖ) the finite component factors into the shifted character argument using the idele M. The adelic character quotient leaves the infinite contribution.
- 276–302. Express waves as exponentials of twice real parts and sum exponents. Rational z makes the global character trivial, so the product equals the conjugate finite value.
- 303–333. Diagonal conjugation preserves U. Multiply the local Bessel transformation laws for either side and use the rational wave identity to get inverse finite character.
- 334–357. Over general rings the frame uses e and z. finHeadWeight multiplies √genIndex to power K over integral prefixes and vanishes if any prefix fails.
- 358–381. For N fixed under star in the subring, the inverse lattice middle Gram is the N=0 matrix plus N at k₀. Checking both matrices integral proves unimodularity.
- 382–401. The frame combination has only initial isotropic and last z coordinates. Column selection commutes with action. Inverting the Hermitian unit realizes any row as vᴴJ.
- 402–429. The Eichler construction needs TraceOne, j supported below a and v orthogonal there. Thus x=r f j has no z component and xᴴJ reads only dual entries.
- 430–452. At c≤b either j_b or v’s dual c entry vanishes. This yields orthogonality and triangularity. The trace-one scalar supplies the unitary correction.
- 453–475. Reading the superdiagonal including its final z entry gives r times the functional on the shifted coefficients. Subsequent level arguments specialize to finite adeles.
- 476–505. Unimodularity specializes to any subring since N is natural. Trivial involution gives symmetry. The Boolean action selects identity or conjugated inverse transpose.
- 506–530. reduceAboveM optionally conjugates before reduction. An integral GL preimage of a stabilizer element lifts to an integral unitary point by injectivity.
- 531–555. For the conjugated reduction lift the point and transpose AᴴJ=JA⁻¹. Reduction and symmetry give J times reduced conjugate equal to reduced inverse transpose times J.
- 556–581. Cancel J to identify the Boolean action. For self-duality rewrite the character against −a/ϖ, where multiplication by rϖ cancels the generator.
- 582–608. The different-ideal criterion reduces character triviality to all integral multiples of a being integral. M⁻¹r integrality for integral r is equivalent to both reductions vanishing by M_dvd_iff.
- 609–638. Both Boolean automorphisms preserve identity. Applying the divisibility test entrywise to k−1 gives the kernel criterion and identifies principalLevel with unitaryLevel.
- 639–662. Approximation will preserve the character through principal-level congruence. Rational 1/2 supplies trace one on finite adeles.
- 663–686. Polynomial Eichler coordinates give continuity via the closed embedding. Taking skew parts is onto using trace one, so rational skew parts are dense.
- 687–715. Mapping Heisenberg parameters commutes with the rational embedding by expansion. Transfer Hermitian invertibility and use induction reducing density to the separate floor groups.
- 716–739. Floors ≥ϱ are trivial. Each lower element has vector and skew parameters approximated by rational ones. Continuity places its image in the subgroup closure.
- 740–768. Pull the open congruence neighborhood through lattice change and conjugation by arbitrary y. Density gives a rational u with y⁻¹x⁻¹uy in K(M).
- 769–797. For k=u⁻¹h⁻¹vh in K(M), additivity on S applied to vh=huk gives σ(v)=σ(u)+σ(k). Integrality of σ(k)/M removes its character.
- 798–823. Equal reduction means the translate belongs to kK(M) by multiplying witnesses. For a same-class U term this identifies the archimedean wave with the conjugate character at k.
- 824–853. Split a rational S element into U and H. Extract the H level condition and use admissibility to pass to sourceLevel. Double coset equality and freeness force matching classes and trivial rational H part.
- 854–872. Approximate h_c u h_c⁻¹ with conjugator h_c. The resulting rational U term has the required class congruence and equal character.
- 873–897. Under admissibility the same-class rational U reductions equal the reduced U image by approximation and normalization. General S residues require a target class d.
- 898–918. Split h_c k into u and included g. Approximate u relative to g, decompose g by double cosets and absorb the inverse source factor in K(M).
- 919–949. The last freeness lemma assumes a primitive 5040th root and rank ≤k. Each pᵢ exceeds (2 rank)², so the product over f places beats (2 rank)^[E:ℚ] and one chosen set suffices.

## New/Spanning/RemainingTerms/Box.lean | 1–341

- 1–31. Reduction concerns strict upper triangular entries modulo M𝓞. Boxing also bounds Bessel length at every infinite place. The intended uniform frame radius is b^(37n).
- 32–56. For a countable translating subgroup intersect B with measurable comparisons against all translates using a real Borel embedding. Finiteness and nonemptiness supply a minimum per coset.
- 57–81. Add translations to verify minimality and subtract them for the reverse comparison. Injectivity gives uniqueness. The vector counting lemma requires integral coordinates bounded at all chosen embeddings.
- 82–109. A sup distance below one forces all integer differences to vanish. Packing in complex coordinate space gives exponent 2f|ι|. Level multiples are exactly images of Mx.
- 110–138. Encode a translating tuple by one integral element Mx. The triangle inequality bounds conjugates by r+‖w‖, and injectivity plus the packing estimate gives finite intersection.
- 139–162. The group is countable. Approximate −w/M with finite target zero using the different generator, obtaining an integral a with controlled error at all places.
- 163–194. M≤b²³, 2f≤b and |Φϖ|≤b give radius b²⁶. The measurable selection lemma gives D. Frame fixers leave Gram–Schmidt and reduced membership unchanged.
- 195–216. boxedPoints uses the chosen domain together with all local cuts. A nonzero reduced indicator and local cut membership suffice.
- 217–240. U⁰ preserves length by S membership and reduction by fixing the frame. The lower triangle is identity since diagonal scale ratios cancel.
- 241–266. Measurable Gram–Schmidt coordinates give measurable reduced points. For a≤b the later-to-earlier scale ratio has norm ≤1 by |realM|≥1.
- 267–284. Undo rational scaling and use the domain bound above the diagonal. Diagonal and lower entries use identity and zero respectively, yielding a uniform b²⁶ coefficient bound.
- 285–312. Each orthogonal frame vector has norm ≤Bessel length. Summing at most b terms with bounded coefficients gives frame radius b²⁷ times that length.
- 313–341. Domain existence validates epsilon. Applying the cut bounds the exponent by 27+6n+2≤37n. Intersection of measurable reduction and cut conditions gives measurable boxedPoints.

## New/Spanning/RemainingTerms/SiegelLemma.lean | 1–685

- 1–29. The height uses the lattice made integral by u⁻¹. Short vectors cutting out each subspace will control the sum at exponent |κ|+1. Primitivity requires an integral left inverse.
- 30–60. The stated Siegel comparison concerns CM fields with a primitive 5040th root. Entrywise finite embedding commutes with adjoints.
- 61–92. Complex embedding respects adjoints. Column containment in a kernel implies zero product. Kernel extension packages dimension, independence, spanning and annihilation.
- 93–121. With Ax invertible take y spanning L∩ker A. Stack C=(Ax)⁻¹A and l−lxC for a left inverse of (x|y), where ly=1.
- 122–152. Subtract xCv to express the remainder via y. The lower inverse block detects any overlap. For LH=1 choose rational y and a finite adelic change making Hy primitive via the preimage lattice.
- 153–177. sublatticeBasis chooses m=ya with Hm primitive. The projections recover both primitivity and the invertible adelic change from a rational basis.
- 178–203. δ is √genIndex det(mᴴm). The index measures K∩YHmÔ inside YHmÔ and is zero for infinite index. A full-size x in V with nonsingular Gram allows comparison after any invertible w.
- 204–229. Write x=yB. Nonsingular Gram forces B invertible, giving xw=mA with A=a⁻¹Bw. The squared determinant-index relation itself needs only the matrix equality.
- 230–253. Compare conjugated Grams and use nonnegativity including the nonunit case. With w=1 the rational Gram norm is nonzero, proving δ>0.
- 254–276. The index estimate additionally needs Hxw integral and YHxw columns in K. The planned bound compares (δi)² with the Gram index times the squared w index.
- 277–299. The primitive left inverse recovers integral A. The target index divides the positive index of AÔ in Ô, equal to genIndex det A. This proves finiteness and the bound.
- 300–329. The moved definite space has unchanged infinite coordinates. A left inverse of x gives surjectivity of xᴴ by adjunction and hence kernel dimension s.
- 330–348. For y spanning ker xᴴ, remove the invertible Bᵀ from the orthogonality condition. The adjoint splitting of identity recovers colSpan x and yᴴx=0 gives the converse.
- 349–378. The complementary discriminant identity needs both transformed frames primitive and total column count |κ|. Unitary u⁻¹ preserves mixed products, so orthogonality survives.
- 379–402. The integral left inverse makes the preimage index one. Jacobi with zero auxiliary columns and unit padding equates Gram indices. Expanding the y side gives [det a]² times the absolute Gram norm.
- 403–432. Orthonormalization gives |det r_v|²|Φ_v det(yᴴy)|=1. Multiply over CM places and cancel finite idele absolute value against genIndex to attain equality in the volume lower bound.
- 433–452. Local isometries y_v r_v transfer lengths of y c to r_v⁻¹Φ_v c. Summing squares recovers the moved space’s Euclidean norm.
- 453–479. Expanding frameLength gives the same expression. The ith column of integral u⁻¹yBᵀ puts y applied to row i of B in the moved lattice.
- 480–509. First minimum bounds nonzero lengths below by one. Minkowski supplies independent rational rows with a⁻¹Bᵀ integral and idele-weighted product of lengths to power 2f bounded by (2fs rd)^(fs).
- 510–540. Siegel’s lemma assumes codimension s and the root condition. It seeks s nonzero lattice equations for T and starts from the primitive basis m=xb relative to u⁻¹.
- 541–569. Choose primitive ya for the orthogonal, identify discriminants, orthonormalize and apply Minkowski. The rows yB_i cut out T, are integral by factorization and nonzero by left inversion.
- 570–599. Trade idele volume for √Gram index and enlarge 2 to 8. The next estimate distributes the reciprocal discriminant power among individual vector weights.
- 600–624. P≥1 by the minimum bound. Raise the Siegel estimate to k+1 and use s≤k in the base to obtain P^(2f(k+1))≤C^s d^(k+1), then divide.
- 625–654. For n=f(k+1) the weight is C‖x‖^(−2n). Lattice differences give separation one and the exponent exceeds real dimension by at least two.
- 655–685. Packing contributes 5^(2n), changing 8 to 200. Each tuple determines T by its kernel. Enlarge to all tuples and factor the sum to obtain (200fk rd)^(f(k+1)s).

## New/Spanning/Unfolding/Terms.lean | 1–628

- 1–29. Rational terms compare the frame and its image by flags and leading minors. Nearness uses two boxed points. The discriminant norm identity precedes the archimedean size estimates.
- 30–60. The discriminant uses the last two minors and the Bessel fixer is inside U. zRowBlockDiagonal tests the product with z on both middle copies.
- 61–90. commonLink projects the simultaneous links with both z products zero to first κ coordinates. PairOccursAt fixes leading coefficients and kills later ones. From j one norm-one ratio must work throughout.
- 91–121. classCoord inverts the class basis. classCoordX₀ includes the inverse definite representative. pairCountScale is |reduced S|·#classes/N^(kf). Rank j demands the flag condition, D_j≠0 and top rank iff disc≠0.
- 122–151. termDiscNorm multiplies absolute values once per place. Nearness requires boxed y and γ⁻¹y. CharsAgree tests exact rational U intertwiners.
- 152–180. Right U⁰ leaves images unchanged. Cancelling s⁻¹ compares equal frame images with a quotient fixing the frame. Isometry preserves the norm of frame combinations.
- 181–208. A shared vector’s two final coefficients have equal squared norm by cancellation of N. Multiplying the Gram by y leaves only −N x_top in the final position.
- 209–230. One complex embedding shows anisotropy with z zero by a sum of squares. If the product vector is supported at the last index then every dual coordinate vanishes.
- 231–260. The last product is D=−Nt_z. Applying a place to unitarity removes hyperbolic terms and equates the middle norm to −N|y_top|².
- 261–290. Hence N times the κ norm squared is |D|²−N²|y_top|². Nonpositivity at even one place kills κ coordinates, so with duals zero t lies in the original frame span.
- 291–317. Use the adjugate vector giving final product det Z and final coefficient D_ϱ. The norm identity makes the embedded discriminant real nonnegative without preliminary invertibility.
- 318–345. At top the flag condition is vacuous. Vanishing determinant would give a nonpositive discriminant and thus zero. Nonzero discriminant therefore gives top rank and strict positivity everywhere.
- 346–369. Principal minors scale by products of frame squares. The final 1/N factor recovers the N² weight when factoring out the square of the complete product from gramDiscReal.
- 370–394. Rational U⁰ maps into each local U⁰. In a frame combination the inverse coordinate scales cancel the internal column scales, leaving the reference scale divided by the output scale.
- 395–418. Rescale both shared vectors relative to their leading frame position. Its multiplier is one, preserving the embedded norm-one pair and all later zeros.
- 419–448. K witnesses give translated integrality. The inverse class basis pulls lattice Gram back to rational Gram. The right class basis fixes the frame, leaving only the left coordinate change.
- 449–474. The adjoint frame identity and pullback identify translated frame products with finite images. Left-translating the witness y proves nearness stable under both U⁰ actions.
- 475–500. Frame fixers belong to S. The k lower bound makes b^e≤τ up to e=10⁵n⁹f. Real power algebra gives τ⁴=b^(kf).
- 501–529. Admissibility gives τ⁴⁴ times identity moment ≤ main moment. M,b,τ are at least two. Moment nonnegativity uses mass and degree, pair scale positivity uses nonempty groups and classes.
- 530–559. With n≥10⁵ absorb small multiples of n² into n³. For near terms the two box radii and N cost exponents 37n+37n+60n, since |realM|≥1.
- 560–580. Bound l! by l^l in the determinant expansion. Using l≤n≤b gives squared leading minor at most b^(270n²).
- 581–606. For equal images and common source the translated witnesses have equal frames, placing the residue quotient in reduced S. Equal residues give a rational quotient over residue one.
- 607–628. Freeness then identifies the targets. Frame fixation refines the quotient to classUnipotent₀. Integral lattice Gram times integral translate gives algebraically integral frame products.

## New/Spanning/Unfolding/Link.lean | 1–944

- 1–29. Orthogonality to A and γA defines the link via middle coordinates. Exchanging z entries yields a positive isometry graph. Big-cell links determine the middle factor.
- 30–59. The positive isometry will relate the κ part of γ-frame combinations to the last products. The flag condition uses one norm-one scalar for every level ≥j.
- 60–82. splitGram swaps hyperbolic blocks and applies T in the middle. linkMatrix extracts the middle components of t and γ⁻¹t.
- 83–105. Pairing against the two isotropic frames reads their dual coordinates since γᴴJ=Jγ⁻¹. Link membership can therefore be tested with one free initial block.
- 106–137. Decompose γ⁻¹t as (a,p₂,0), or apply γ to construct a lift conversely. For inverse flags exchange witnesses after applying γ⁻¹ and multiply both by the conjugate scalar.
- 138–164. Descending induction realizes any prescribed tail of coefficients on the γ side. At j correct by (y−z)_j times the shared pair with second leading coefficient one.
- 165–191. The norm-one condition supplies the tail construction directly. Left U action keeps the same common scalar through its unitriangular frame matrix.
- 192–213. Off-diagonal terms vanish by triangularity below the diagonal and by support above a. This transports leading coefficients. On dual-zero vectors U fixes middle and dual blocks.
- 214–234. For vg w⁻¹ transport t to vt so the inverse image becomes wg⁻¹t. Both pairs retain their middle coordinates. Apply the inclusion also to inverses.
- 235–261. Both final leading minors are U-invariant, hence so is frameDisc. Inversion and left multiplication supply the right-action flag argument in both directions.
- 262–291. Combine the flag, minor and discriminant equalities for cell stability. On w_pσ the diagonal frame Gram has determinant dt and penultimate minor d, yielding d d̄(t t̄−N²).
- 292–315. For a floor-ϱ factor ρ, taking the free first block zero gives the graph of its middle block mapping second coordinate to first. Weyl parameters drop out.
- 316–344. Test graph equality at every b using (τ_mid b,b). Equal middle blocks determine floor factors by cancelling the same Weyl element. The next construction uses A⊥/A.
- 345–371. Star acts by a semilinear equivalence on column spans, preserving rank before transposition. Concatenating columns spans the sum by splitting the coefficient function.
- 372–398. Define A∩γA and the orthogonal of their sum. positiveGram uses +N at z. linkSource takes first κ coordinates and second z.
- 399–428. linkTarget takes the complementary entries, so both outputs recover the pair. Expanding the two middle forms exhibits opposite signs for the N-weighted term.
- 429–452. An infinite embedding makes positiveGram a sum of positive squares, proving anisotropy. isotropicPerp is the simultaneous dual-zero condition and maps onto the link.
- 453–480. Each link pair admits a perpendicular lift. Source of the lift combines y₀ and (γ⁻¹y)_z, target combines (γ⁻¹y)₀ and y_z.
- 481–512. Dual-zero products reduce to middle products. Lift two link pairs, apply unitarity of γ⁻¹ and transpose the negative z terms to equate positive source and target pairings.
- 513–538. Equal positive norms make both images zero if either vanishes. Joint coordinates then force the pair zero. Membership in A means support only on the first block.
- 539–565. γA is the linear image of A, tested by γ⁻¹. A∩γA equals the kernel of linkMatrix within the perpendicular since both middle and dual blocks must vanish.
- 566–589. Initial rows of γ⁻¹ left-invert the γ isotropic columns. Both spans have dimension ϱ, so paired column rank plus common dimension is 2ϱ.
- 590–612. Gram invertibility and adjoint rank give paired rank plus perpendicular dimension r. Restricted linkMatrix rank-nullity then subtracts the common dimension.
- 613–635. Eliminating paired and common ranks gives link dimension r−2ϱ=k+1. Thus any injective restricted map to middle coordinates is surjective.
- 636–666. The zero tests yield linear equivalences for source and target. Composing inverse source with target defines Υ and evaluates it on any link pair.
- 667–696. Lift arbitrary arguments through source to prove Υ preserves positiveGram. perpToPositive restricts source composed with linkMatrix, with common isotropic subspace in its domain.
- 697–721. Source detects zero on the link, hence the kernel is the common isotropic subspace. Surjectivity follows by lifting a source value to the link and then to the perpendicular.
- 722–749. The quotient description yields graph membership by matching both coordinates with a lifted pair. Equality of graphs and equality of isometries imply each other.
- 750–772. U invariance transfers to Υ. For arbitrary pairs split linkForm into two middle products and regroup as positive source product minus target product.
- 773–795. To show the link is its own orthogonal, lift the discrepancy Υ(source p)−target p as a target. Orthogonality forces its positive norm zero, giving graph membership.
- 796–818. For Zc supported at the last coordinate c′, γfc is perpendicular and has z entry −c′/N. Its inverse image is fc, so Υ sends (y₀,c_top) to (0,−c′/N).
- 819–841. Equate positive norms and clear the nonzero N denominator. This gives the identity N⟨y₀,y₀⟩=c′c̄′−N²c_top c̄_top over E.
- 842–870. With those product constraints membership in the first frame span means vanishing κ part. If Zc=0 then Υ has zero output and injectivity forces this vanishing.
- 871–897. Singular Z gives zero discriminant and a nonzero shared kernel vector. Otherwise the adjugate column makes vanishing discriminant equivalent by positivity to zero κ part.
- 898–924. The adjugate witness is nonzero as det Z≠0. Any nonzero shared coefficients are a nonzero multiple by injectivity of Z. Cancelling γ reduces frame independence to distinct basis coordinates.
- 925–944. Frame injectivity converts nonzero γ-side coefficients into a nonzero intersection vector and conversely. Thus disc=0 exactly for intersecting full frame spans beyond zero.

## New/Spanning/RemainingTerms/Discriminants.lean | 1–734

- 1–32. submoduleZeta sums inverse quotient sizes over finite-index submodules only, excluding zero cardQuot. The intended Hey-type inequality uses rank induction and principality.
- 33–62. Pullback preserves relative index in the range. Inverse powers decrease with exponent. For submodules inside the range pushing forward recovers them, so pullback is injective.
- 63–94. Injective reindexing bounds range and quotient zetas. Split product index through M plus the second factor to obtain projection index times intersection index.
- 95–119. Lift generator g of the first projection to (g,n). Subtraction reduces remaining generators to the second factor. Summing over its finite quotient lowers an inverse exponent by one.
- 120–150. Encode by finite-index ideal, second intersection and class of n. The product index ensures both indices nonzero. Replacing n by its chosen representative preserves membership.
- 151–179. Rebuilding recovers M, so summing over all data gives an upper bound ζ_R(s+1)ζ_N(s). The rank-zero free module contributes just one.
- 180–210. Split off the first coordinate and use antitonicity to bound ζ at r+μ by ζ_R(μ)^r. Column lattice inclusion supplies integral right coefficients by choosing preimages.
- 211–232. Integral right multiplication gives the converse containment. Embedding R-valued coefficients onto integral vectors realizes any column lattice as a linear range.
- 233–261. Under the valuation-pair hypothesis clear extra columns of (0|Y). Blocks of the integral transformation and inverse show the remaining square block spans exactly the original lattice.
- 262–287. The valuation-pair combination a−e(a−b) belongs to the pair ideal and divides both entries in R, giving Bézout for finitely generated ideals.
- 288–317. Rank-r lattices have independent rational columns times adelic GL. Discriminant chooses √Gram index, defaulting to zero outside that rank. The rational left inverse extends after multiplication by a⁻¹.
- 318–342. Equal column lattices give integral U,V with BUV=B. Left cancellation yields inverse matrices, preserving Gram determinant index under conjugation.
- 343–369. Thus any valid basis computes the chosen discriminant. Nonvanishing of a rational independent Gram determinant needs a complex embedding and no root assumption.
- 370–394. The embedded left inverse ensures positive definite Gram. The finite rational determinant is a unit and conjugating by adelic GL gives a positive index, hence positive lattice discriminant.
- 395–423. A finite enlargement of a column lattice is generated by the old columns and finitely many quotient representatives. Each vector differs from its representative by an old combination.
- 424–450. For M of index N in integral vectors, N·1 spans a submodule of M by quotient annihilation. Its determinant has positive index since N is an adelic unit.
- 451–479. Add representatives, reduce to square generators D and use DU=N·1 to see D invertible. Right GL multiplication scales √Gram index by genIndex(det A).
- 480–507. Pull M back through left-invertible B. Cancellation ensures integral coordinates and relative index is preserved. A basis A pushes forward to BA with index [det A], retaining rank.
- 508–534. For M≤L with nonzero relative index, evaluate both discriminants using xa and xaA. Their ratio is the index itself after taking square roots.
- 535–557. Containment in H’s integral preimage is exactly integrality of HB on generators. A rational map η carries the basis xa to (ηx)a.
- 558–588. Compose left inverses to retain rank. For rational ηᴴη=1 the mapped adelic columns have the same Gram, proving discriminant invariance.
- 589–619. Combine rank and discriminant preservation. The saturation of V is generated by the primitive-after-H basis, lies in H’s integral preimage and has rank dim V.
- 620–647. Its discriminant equals sublatticeDiscriminant. A lower bound of one additionally uses Gram integrality whenever Hm is integral. Positivity gives a unit determinant for the index bound.
- 648–674. Any rank-r lattice made integral by H has rational span W of dimension r. Seek an integral change from W’s saturated basis yb to the lattice basis xa.
- 675–704. Write x=yT with T invertible. The primitive left inverse shows b⁻¹Ta integral, yielding the discriminant multiplier. Finite-index ideals contain their index and descend to finitely generated ideals, hence are principal.
- 705–734. Pulling back from a column lattice to Ô^r and applying rank induction yields the finite-index sum ≤idealZeta(μ)^r at r+μ. This upper bound alone does not assert finiteness for every μ.

## New/Spanning/RemainingTerms/Data.lean | 1–153

- 1–27. A class and target determine the translated frame. The common link requires a simultaneous link pair orthogonal to z in both entries. maxGauge compares the minor gauge with the discriminant norm.
- 28–56. classLatticeX₀ is the integral preimage. termLattice additionally requires frame products in M times the adjoint isotropic-row lattice. commonPart intersects that first term lattice with saturated commonLink.
- 57–83. pairLattice imposes both term conditions in that saturation. pairDiscriminant uses commonLink dimension. linkCorank uses the full link intersection. levelGauge multiplies by M^(2 min(ϱ,j)f). cellRank is epsilon.
- 84–110. Near pairs require two chosen representatives with actual ranks over one agreeing residue. termSize uses orbitBound on maxGauge. nearRepresentativesOver also restricts to T.
- 111–140. Given a rank witness epsilon selects a valid rank and uniqueness identifies it. Insert the class-coordinate Gram identity to show products integral when both transformed matrices are integral.
- 141–153. The previous Gram integrality supplies the additional hypothesis giving latticeDisc≥1 for every definite subspace.

## New/Spanning/RemainingTerms/OrthogonalLifts.lean | 1–505

- 1–26. Orthogonal lifts add common isotropic columns to link lifts. Correcting z products realizes the link metric. The row indices measure truncated products while torsion measures saturation.
- 27–57. The lists retain isotropic indices below j. IndexNotBelow labels complementary dual columns and lastPair selects z and kz.
- 58–81. IsOrthogonalLift imposes perpendicularity, link image (0|v) and dual products (1|0). The first step prescribes tail coordinates on the common isotropic space.
- 82–109. Inverse flag sharing with final coefficient zero kills the other z coefficient by equal norms. Above ϱ the tail is empty. Stack the three systems for a columnwise solution.
- 110–140. Lift each desired link column then add a common isotropic vector correcting late entries. Both dual blocks stay zero and the correction maps to zero under linkMatrix.
- 141–158. Pairing with e*_a reads off the corrected entries. Solve all columns together and unpack the stacked identities.
- 159–187. Dual products force identity and zero on the two blocks of late rows. Restricting to first columns preserves orthogonality and gives zero link image.
- 188–208. Zero middle and dual blocks put first columns in A. Their vanishing z products and middle components give annihilation by adjoint isotropic rows.
- 209–230. Adjoint gives orthogonality to the second full frame as well as the first. Dual rows vanish, so first columns pair trivially with the entire lift.
- 231–255. On second columns the two half middle Grams sum to the ambient Gram. lastPair products are z rows of v, so adding their Gram divided by N gives linkMetric.
- 256–286. Select both isotropic lists below j and append the last pair. Add N to their diagonals. C selects the corresponding subframe products.
- 287–316. The chosen indices biject with subframeIndices. Reorder by frame and interchange row halves. The −N entries cancel padding, leaving blocks Cᴴ and C.
- 317–346. Absolute norm discards the sign, giving squared subframe minor norm. For columns P in span M, integral points of span P lift to the integral preimage of M, giving index divisibility.
- 347–374. Pairing with the second frame reads adjoint isotropic rows for k and vanishes on k’s own isotropic columns. The first frame gives the opposite block for k⁻¹ by Gram inversion.
- 375–402. For an orthogonal quotient basis decompose each isotropic combination into representative BP y and an ι correction. For integral combinations the correction belongs to the original lattice by the ι inclusion.
- 403–431. The representative map proves torsion divides the index after quotienting. The stronger claim needs integral full frames, orthogonality of ι to both and spanning by truncated classes.
- 432–455. Start with truncated classes, add all first classes, then all second classes and finally integral saturation. Orthogonality makes frame products well defined on the quotient.
- 456–477. Pair with the second frame to see isotropicRowsIndex j k divides the first enlargement. The first frame isolates inverse rows for the second enlargement.
- 478–505. The inverse index divides the second step and torsion the last. Multiply along the chain and use spanning for divisibility into the coefficient preimage index. This alone allows a zero index.

## New/Spanning/RemainingTerms/LinkLattice.lean | 1–842

- 1–28. Start with all integral perpendicular lifts and then require first coordinates divisible by M. Work in the unimodular quotient by the common isotropic lattice and add two positive N directions.
- 29–55. The first lift block u₁ is to be extended inside the kernel of pairing with u₁. Dual e* columns will give the codimension.
- 56–78. Self-orthogonality gives containment and the dual identity enables kernel extension. Adjoint duality makes the pairing onto, yielding the quotient size by rank-nullity.
- 79–103. classOf applies q after class coordinates. Orthogonality survives the lattice Gram change and arbitrary invertible adelic change on the first block.
- 104–127. For both inputs orthogonal to I, the quotient Gram recovers the rational products after embedding. This includes the second lift block.
- 128–146. Selecting columns gives orthogonality of u₁ to both isotropic lists and both last vectors. Class coordinates carry truncated rational lists into translated finite lists.
- 147–171. Splitting a lift as ιlt+Bqt gives representative Bqt by subtracting the first-block correction. Stacking −alt and identity preserves the link image v.
- 172–203. Integral class coordinates of u₁a remain supported on A. Their own first entries with zero second list coefficients exhibit membership in any paired isotropic lattice.
- 204–230. Expand J₀+N⁻¹J₀ppᴴJ₀ on the lift classes, where p comprises both last classes. Quotient Gram identities and the corrected lift Gram give embedded vᴴ linkMetric v.
- 231–254. Jacobi requires the quotient dimension count, integral frame pair and primitive changed lift classes. The latticeIndex used is the index of integral coefficients in the preimage for F=q·listPair.
- 255–283. Select perpendicular lists, lifts and both last vectors. For the padded rational Gram G, the determinant norm identity gives [det G]=(N^(2f) minorNorm)².
- 284–302. Transfer G to the quotient. F is integral, changed classes primitive and orthogonal, quotient unimodular and Gram index nonzero. Jacobi supplies determinant equality and spanning.
- 303–325. The border computes linkDiscSq after the e change. Cancelling [N]² leaves linkDiscSq·latticeIndex²=minorNorm². Orthogonality puts all isotropic classes in span F.
- 326–350. For a block term with rank and a genuine link basis, the integral-lift bound uses both row indices and torsion multiplicatively. Its conclusion also excludes infinite indices.
- 351–375. Extend u₁, transfer the left inverse and orthogonality into class coordinates and apply quotient basis existence to obtain integral ι and B,q.
- 376–400. The representative formula and a left inverse of v give a left inverse on lift classes. Choose e making these primitive. Link dimension and complementary index counts verify the rank condition.
- 401–424. Apply Jacobi and the three-factor divisibility. Positive minorNorm rules out zero latticeIndex, so its divisor is nonzero and no larger.
- 425–453. The quotient basis times primitive classes gives integral lifts with image ve. Replacing latticeIndex by its divisor bounds the square. Choosing any link basis proves nonvanishing of the product.
- 454–474. Extract positivity separately for the translated row index, inverse row index and torsion. These use the primitive root, block membership and cell rank.
- 475–504. Divide the positive maximum by the positive row product for maxGauge. HasLevelLifts strengthens integral lifting by imposing M⁻¹ integrality on the first rows.
- 505–530. Forgetting first-row divisibility gives integral lifts. Multiplying coefficients on the right by integral V preserves both integrality tests by associativity.
- 531–557. Selecting columns also preserves level lifts. For finite-index L′≤L compare the two chains from ML′ to L to identify their scaling indices.
- 558–581. Simultaneous scaling preserves relative index. Cancelling [L:L′] uses nonzero index. The intersection formula drops a containing factor when the ambient module already lies inside it.
- 582–604. Pullback through a linear map converts relative index to the image index. For adjoint isotropic row lattice L the desired level index divides M^(2 min(ϱ,j) f).
- 605–629. Replace L by its finite-index initial columns using row positivity. Their coefficient lattice has scaling index M^(2if) by cardinality and [M]. Mapping to L_j gives divisibility.
- 630–651. To describe the kernel of the adjoint rows subtract u₁ times the tail of ω. The identity late coordinates imply zero remaining tail.
- 652–680. The difference stays orthogonal. Replacing later rows by identity preserves annihilation. The adjoint padded inverse left-inverts the selected rows and kills the difference.
- 681–703. If integral lifts have first-block products in M times the row lattice, common isotropic corrections can achieve actual divisibility. Choose an orthogonal lift to parameterize those corrections.
- 704–729. Choose integral ω columnwise giving the same products after scaling by M. Express the difference via u₁ and subtract it, leaving the lower blocks unchanged.
- 730–757. The corrected lift is integral and perpendicular with identical link image. For an integral first block m the next lemma seeks integral B with PmB in M colLattice P and bounded determinant index.
- 758–785. Intersect integral vectors with the preimage under Pm. Its index divides the row scaling index and hence a nonzero M power. A basis B has integral columns and determinant index bounded accordingly.
- 786–816. For the rank-j block term apply the coefficient construction to first rows of integral lifts. Translate frame products back to rational coordinates and obtain level lifts for veB.
- 817–842. Changing e to eB multiplies linkDiscSq by [det B]². Divide by both nonzero row indices, retaining torsion² on the left. The right side becomes (M^(2if) minorGauge/N^f)².

## New/Spanning/RemainingTerms/FramesOverLattice.lean | 1–608

- 1–31. After fixing cell and products, count frames modulo class moves through lifts of L, the X₀ part and the isotropic part. sharedVectors uses late columns of the frame times the padded adjugate.
- 32–60. Unit weights turn a sum bound over colors into a cardinality bound. Congruence classes for families in K′ cost the relative index of K there to the family size.
- 61–91. The congruence count requires nonzero index. For b≥3 one extra power absorbs 1+2b^m. A class move is U⁰ and has identity reduction, preserving block membership.
- 92–122. Cell stability preserves rank under moves. Frame sets require nearness, block witnesses at c and separation under independent moves. All pass to subsets.
- 123–153. Block witnesses give integral products. Pack n² entries at radius b^(134n) over the infinite places to count ≤b^(270n³f) product matrices.
- 154–182. The ϱ+2 possible ranks cost ≤b^(2f). For shared-vector integrality use the comap of Ô, in which the padded leading matrix is integral.
- 183–208. Class coordinates leave first rows unchanged, so they are integral. Multiplication by the integral adjugate or assigning zero gives integral shared-vector entries.
- 209–239. At fixed rank the b^(182n²) bound and ϱn entries give ≤b^(366n⁴f) shared matrices. For equal products, shared vectors and X₀ parts the remaining comparison tests first-row congruence.
- 240–263. The translated first-row difference equals embedded ξ. Nonzero frameModulus allows entrywise division by d, giving integral quotient and thus a move matching frames.
- 264–292. At fixed shared vectors with X₀ parts equalized by moves, color by moved first rows modulo d=M det(YYᴴ). Handle the empty set separately and take product integrality from a base point.
- 293–322. Block membership ensures integral moved rows. Shared vectors survive moves, so congruence allows another move. Separation bounds each fiber by one and the total by [d]^(nϱ).
- 323–350. Color first by shared-vector matrix and apply the congruence count on each subset. This multiplies the isotropic factor by b^(366n⁴f).
- 351–376. For r independent columns y with corank l, fixed products against y leave differences of moved X₀ parts to be sorted modulo d=M D_j in the complement lattice.
- 377–401. The padded determinant makes d integral. Orthogonality to y and equal frame products put differences in the complement P. Its scaling index is [d]^l>0.
- 402–425. Color n columns in P/dP. Congruent differences lie in d times the class lattice, enabling a move to match X₀ parts at one representative. Apply the previous isotropic bound.
- 426–451. With ya spanning L inside each term lattice choose rational lifts. This introduces a factor disc(L)^(2ϱ) ahead of the complement and isotropic counts.
- 452–478. The transpose Gram lattice has index disc², positive by the rank hypothesis. Color lift rows modulo it. Moves then equalize products with y to −M times the adjoint rows applied to one lift.
- 479–504. Fix rank and frame products. The discriminant cutoff bounds disc² by b^(2n³f). A base term gives nonzero leading minor, and M is nonzero.
- 505–531. Nearness bounds both principal modulus indices by that same power. Combining the three counts gives exponent (366n⁴+2n³(ϱ+ln+nϱ))f for fixed products and rank.
- 532–554. Choose a rank per term. Within one rank split by frame products, costing b^(270n³f) times the uniform bound from any nonempty product fiber.
- 555–578. Add the rank count and absorb the total exponent in 2000n⁶(l+1)f. The application concerns pairs (c′,γ) of one label containing the given lattice.
- 579–608. Extract nearness, existence of block and rank from IsNearTermAt. Fixed-label frame uniqueness under moves gives separation, so the bound holds without fixing a single residue.

## New/Spanning/RemainingTerms/LatticesOfCorank.lean | 1–828

- 1–29. The class count weights rank-r lattices by disc^(−k). In representative coordinates the distinguished k₀ entry is divisible by piN. The proof will average over these row conditions.
- 30–58. Uniform bounds on sums over a finite nonempty family of translates imply individual finiteness. Lift from extended reals and form the double-coset invariant defect b−f.
- 59–83. The level’s openness gives smooth invariance. Integrate the nonnegative translate sum, use translation invariance and the source-level class sum, then cancel the positive family size.
- 84–112. Congruence of inverse k₀ rows is tested on integral columns of y′, forcing the k₀ row of y⁻¹y′ congruent to identity. Thus their stabilizer cosets agree.
- 113–142. Separate row averaging, finite-index sublattices and saturation. BoundedDiscSublattice requires rank, containment and the discriminant cutoff. The ambient unimodular lattice is uÔ^κ.
- 143–166. A row tests k₀ after y⁻¹u⁻¹ modulo piN. Its indicator weights by inverse discriminant power. Cosets use the pullback of the large lattice stabilizer inside stdLevel.
- 167–191. For c.out=ηuy factor classCoordX₀ as the middle inclusion after y⁻¹u⁻¹η⁻¹. Integrality will give both the unimodular inclusion and the distinguished row condition.
- 192–222. Apply the inclusion criterion columnwise then undo integral y. The map induced by rational η⁻¹ has an adelic left inverse by unitarity.
- 223–250. Moving L preserves rank, discriminant and cutoff. Since the map is injective and the row indicator is one, enlarging to all qualifying unimodular sublattices bounds the sum.
- 251–280. Absorb the right source-level factor into y without changing its stabilizer coset by admissibility. [piN]=N^f follows by squaring. Membership in scaled integral vectors is inverse-scaled integrality.
- 281–311. Test the divided difference against an integral basis U. Cancelling A makes its first entries integral, the rest use the complementary congruence, and U⁻¹ preserves integrality.
- 312–338. For pairwise incongruent integral forms killing mA modulo d, complete primitive m to U. Divide values on mA by d and separately record values on complementary columns.
- 339–362. The row lattice of A has index [det A]. Color by divided values modulo that lattice and remaining values modulo d. The two colors force equality, giving [det A][d]^l.
- 363–388. Apply to inverse k₀ rows of chosen coset representatives. The primitive part is u⁻¹m from saturated V and d is piN.
- 389–406. Columnwise vanishing gives membership of the row evaluations in piN times integral vectors. Congruent rows force equal cosets, giving [det A](N^f)^l as the count bound.
- 407–436. For arbitrary L in uÔ^κ choose V and the integral factor A from saturation. Its determinant index measures the discriminant multiplier.
- 437–465. Primitivity gives m a left inverse, identifying [det A] with the positive sublattice index i. For d,i≥1 and di≤H, trade i(di)^(−k) for H^(μ+2)d^(−k−1)i^(−r−μ) using r≤k.
- 466–490. Unitarity of u⁻¹ gives integral Gram for each integral image, hence saturated d≥1. The weight of a subspace vanishes except at the prescribed codimension.
- 491–515. Summing row indicators gives the count of vanishing rows times disc^(−k). Splitting the weight will permit independent index and subspace sums.
- 516–541. For each bounded lattice take its saturation witness. The positive integer i and d≥1 satisfy di≤H, giving the required exponent trade for arbitrary μ.
- 542–562. Insert the bound i(N^f)^l for the vanishing cosets and transfer products and inverse powers to extended reals using i>0. The rank condition selects the subspace weight.
- 563–583. Choose μ=2ϱ+4. The degree hypothesis bounds idealZeta there by two. Applying the column-lattice estimate to each saturation gives ≤2^dim V≤2^k.
- 584–612. The resulting joint bound carries (N^f)^l H^(2ϱ+6). Set up a dependent family of all finite-index submodules of the saturation of each V.
- 613–641. The chosen pair (V,M) retains L in its second coordinate and thus indexes injectively. Interchange the finite coset sum, enlarge to all such pairs and use the index sum bound.
- 642–665. Restrict the remaining supported sum to codimension l and use the Siegel height bound (200fk rd)^(f(k+1)l). Positivity of b supplies τ≥0.
- 666–695. The fixed exponent 2+n³(2ϱ+6) is ≤8n⁹ by 2ϱ+6≤6n. Since k≤f and b≥2 replace 2^k by b^f.
- 696–719. Consequently b^f H^(2ϱ+6)2^k≤τ. For the corank-dependent factor compare thousandth powers using 60000n+k+1≤250k.
- 720–746. N≤b^(60n) and (200fk rd)^1000≤b make the thousandth power ≤b^(250kf)=τ^1000. This bounds the cost per unit corank.
- 747–772. Multiply through by b^f and regroup fixed and l-dependent costs, getting τ^(l+1)/b^f before averaging. The final theorem sums bounded lattices over all classes.
- 773–798. Admissibility supplies at least (N^k/b)^f stabilizer cosets, proving their index finite under the zero convention. Use their representatives as the family of translates.
- 799–828. Move translated class lattices into uÔ^κ and apply the row sum estimate. Factor τ^(l+1)/b^f using the coset lower bound. Averaging gives #classes·τ^(l+1)/N^(kf).

## New/Spanning/RemainingTerms/LinkVectors.lean | 1–466

- 1–25. The positive vectors z⁺ and Υ⁻¹z⁺ test dual integrality on perpendicular images. Their dependence will distinguish the two discriminant cases, and their negatives represent the z products on the graph.
- 26–55. linkVectors orders z⁺ then its inverse image. lastFramePair orders kz then z, reversing the earlier lastPair order.
- 56–87. Pairing with z⁺ reads N times the last coordinate. Move Υ to the second argument for the inverse image. Both vanish exactly on the positive inclusion of linkedX₀.
- 88–109. Moving γ from the frame to γ⁻¹y reduces full orthogonality to vanishing dual and z coordinates by the split Gram and N≠0.
- 110–138. The target z coordinate of a perpendicular image is y_z. Reading both last products shows the positive pairings equal the negatives of the products with γz and z respectively.
- 139–161. In lattice coordinates the two last functionals are integral for k in the stabilizer. A block term supplies such a k for a rational perpendicular lift integral in the class.
- 162–184. Translate both rational products by classCoord and apply integral functionals to the integral image. For a+v in A⊕X₀ the class lattice condition splits by blocks.
- 185–205. For rational v the claimed equivalence compares a level lift mapping to (v,0) in linkedX₀ with an integral-class v admitting an M-divisible A correction orthogonal to γf.
- 206–231. Vanishing target z and the dual equations force a lift to have shape a+v. Conversely full orthogonality gives the inverse dual and z conditions, and multiplying M back proves a integral.
- 232–255. With rank and zero discriminant, linkedX₀ is all X₀. Testing Υ⁻¹z⁺ against each standard X₀ vector leaves only its z⁺ component.
- 256–278. For w=Υ⁻¹z⁺ and u=w_z the formula is disc=|D_j|²(1−ūu). In the proportional case the norm N implies unit scalar norm.
- 279–297. Nonzero discriminant forces top rank and det Z≠0. Scale the adjugate vector by −N/det Z to read u=−N D_ϱ/det Z and clear denominators.
- 298–326. The two columns have positive Gram diagonals N and off-diagonal Nu and its conjugate. Taking its determinant and multiplying by |D_j|² gives N²disc.
- 327–355. At each place divide by the nonzero embedded minor square. Nonzero discriminant gives nonsingular Gram and hence independent columns via the kernel test.
- 356–380. At top both row indices equal one. Using the CM norm expression for the minor gauge, multiplying local determinant norms gives N^f termDiscNorm/minorGauge.
- 381–408. Combine independence and the product formula under the primitive root assumption. zFormIndex reverses the order and inverse source lifts the negatives to linkVectorPairs.
- 409–437. The source equivalence supplies membership and prescribed source. On the graph linkMetric equals the positive source product, giving the negative reindexed functional.
- 438–466. Apply this identity to each column in a link to get zRowBlockDiagonal. Applying it to the pairs themselves cancels both negative signs and reindexes the positive Gram.

## New/Spanning/RemainingTerms/Cut.lean | 1–707

- 1–24. Cut the level lattice first to the intersection of links, then to the kernel of the two z forms. LinkSplitting records discriminant costs and a possible meeting-place gain.
- 25–49. On a link linkMetric is positive under the graph interpretation. Integral and level lifts are distinct conditions. The block fixes both classes and one reduction.
- 50–78. The two z values agree after conversion to class coordinates by the last frame product identity. Orthogonality to both isotropic lists transfers by the same translation formula.
- 79–103. When the first half of the link image is (p,0), the middle block of the lift in class coordinates equals classCoordX₀ times p by the block structure.
- 104–130. For mutually orthogonal m,y with level lifts after adelic f, choose an integral GL change V making fV upper block triangular with diagonal a,v and shear z.
- 131–150. Integral multiplication and selection give level lifts for ma and mz+yv. Since [det V]=1 and Gram determinant factors, linkDiscSq factors with yv as the projected component.
- 151–177. For an agreeing block, integral lifts and an adelic-unit z minor, seek index ≥x with x≤meetNorm and bijective row selection if x≠1. Translate the two products to lattice coordinates.
- 178–198. The translated isotropic products vanish. At x=1 use integrality of the chosen minor. Otherwise apply the meeting-place determinant estimate to both final rows.
- 199–219. For r≤1+(j−ϱ) the principal minor norm times minorNorm² is bounded by G² where G=max(termDiscNorm,N^f minorNorm). The empty minor contributes one.
- 220–243. One row gives diagonal N of absolute norm N^(2f). Two or more force a bijection and top rank. Multiplying local determinant formulas cancels minorNorm² to leave termDiscNorm².
- 244–268. A left inverse on the z evaluations and equality with evaluations on integrally lifted w suffice. Only r=2 permits x≠1. The target is x²minorNorm²≤linkDiscSq(y,v)G².
- 269–290. Select a nonzero determinant from the z rows by independence. Repeated rows are impossible. The chosen graph pairs e realize this same pairing with y and have the reindexed principal Gram.
- 291–310. A nontrivial x forces bijective row choice, yielding the needed determinant index. Liouville for positive linkMetric bounds x² by linkDiscSq times the Gram norm of e, then apply the minor estimate.
- 311–330. The termLattice index inside the saturation is computed on its frame-product image modulo the M-scaled adjoint isotropic-row lattice by comap and composition.
- 331–354. Vanishing z forms removes the first z coordinate after adelic combinations. Isotropy for linkForm equates the two middle Grams so linkMetric reduces to the first κ Gram.
- 355–383. For independent m in this kernel the projection p to first κ coordinates has nonsingular Gram by link positivity. Thus p also has a left inverse.
- 384–408. The projected dimension is r and rational Gram index with the a factor equals linkDiscSq. Level lift n has integral middle block classCoordX₀ pa and remains perpendicular after translation.
- 409–438. Both z products vanish. Use the negative first rows divided by M as integral coefficients giving the middle products after scaling by M. The sublattice comparison proves a positive index and squared discriminant bound.
- 439–463. Finite index in the saturation gives full rank and multiplies its discriminant. LinkSplitting stores intersection generators, complement basis, adelic lattice and shear.
- 464–487. Complement independence is modulo the intersection. Integral lifting allows a shear by common columns. The squared estimate includes torsion, commonPart discriminant and x before multiplying complement linkDiscSq.
- 488–513. Dimension of the link intersection exceeds commonLink by at most 1+(j−ϱ) via linkedX₀ dimension. Equality with excess two holds for top rank and linkCorank zero.
- 514–541. Kernel extension dimensions follow from independent spanning columns. The splitting theorem limits nonunit x to equal links at top rank and bounds it by meetNorm.
- 542–565. Choose m spanning the intersection killed by both z forms. Extend orthogonally by u to the intersection, then by y to the entire first link using positive Gram determinants.
- 566–590. Take a level lattice for the full basis and split twice. The κ projection of m spans commonLink, giving the commonPart bound. Dimension subtraction identifies the size of y with linkCorank.
- 591–618. The z forms are injective on u by independence modulo m and ignore the shear along m. Its rank is two if x≠1. Apply the lower bound for this piece and assemble the splitting.
- 619–637. Multiply through by positive minorNorm². Combine the common and z estimates and recombine the three discriminants. The full level-lattice estimate and gauge formulas yield levelGauge² after cancellation.
- 638–667. For integral lifts of two terms over the same block, δ=γγ′⁻¹ has translated matrix k at principal level. Thus (k−1)/M is integral without a character condition.
- 668–685. The rational mixed pairing for linkForm/M is a difference of ambient products involving δ. Class coordinates carry the form to J, intertwine δ with k and embed M⁻¹ as ideleM⁻¹.
- 686–707. Applying the adelic coefficients gives −nᴴJ((k−1)/M)n′. All factors are integral. This uses ordinary integral lifts and matching classes and residue.

## New/Spanning/RemainingTerms/Gain.lean | 1–921

- 1–24. The plan combines congruence on complement lattices, cutting to the common subspace of X₀ and division of the final relative index into the other torsion index.
- 25–45. The starting lattice requires divisibility by M in A. Terms reduce to the same s in class coordinates. The setting includes a CM field and a primitive 5040th root.
- 46–67. Commutativity of intersection gives symmetry of commonLink and linkCorank. Both links have dimension k+1, so corank zero implies each equals their intersection and conversely.
- 68–81. The linkedX₀ dimension formula and subspace dimension inequality bound commonLink codimension by linkCorank plus the top rank indicator j−ϱ.
- 82–95. Equal links induce the same isometry and linkedX₀. The latter's dimension detects whether j exceeds ϱ and hence detects vanishing of termDisc for terms with cell ranks.
- 96–116. Scaling an i-square matrix by a scalar of constant archimedean modulus r multiplies the absolute determinant norm by r^(2if). N positive makes positiveGram positive definite at each embedding.
- 117–138. For equal Grams of b and b′, the Gram of b+b′ equals Θ+Θᴴ minus that of b−b′ with Θ twice the original Gram. Expand using Hermitian symmetry.
- 139–158. Both Grams are semidefinite at each place, so Ostrowski–Taussky bounds the difference determinant by 2^i times that of Θ. Multiply squared moduli and scale Θ to get 4^(2if).
- 159–184. sourceCols exchanges z coordinates as in linkSource. Entrywise evaluation identifies the linkMetric Gram on a link with the positiveGram Gram of its source.
- 185–205. For columns in different links, pull the other target back through the first isometry. The mixed linkForm product pairs the first source with the second source minus this pullback.
- 206–226. The complement estimate needs a nonsingular rational mixed matrix and adelic integrality after dividing by M. Set a,b to the source matrices and ub to the transported second source.
- 227–244. The isometries make ub and b have equal Grams. Replacing a by a/M yields exactly the scaled pairing, still nonsingular, and scales its own Gram by M⁻².
- 245–267. Liouville uses integral determinant index at least one. Rewrite both linkDiscSq by source Grams, bound the difference Gram and simplify scalar factors to (2/M)^(4if).
- 268–296. A null vector for the mixed complement pairing makes y′t perpendicular to y and the common generators. The first link is its own perpendicular, so independence modulo intersection forces t=0.
- 297–321. Pull adelic coefficients through the scaled pairing by conjugate transpose. The two splittings must have equal complement size and lie over the same block for the congruence bound.
- 322–344. All three terms involving a common column vanish by isotropy. The remaining complement pairing divided by M is integral by the lift lemma and nonsingular by independence.
- 345–369. Positive maxGauge and M give levelGauge positivity. The combined estimate retains both torsion indices and measures the common parts using their actual commonLink dimensions.
- 370–396. For agreeing s and x≤meetNorm introduce X=x only for top rank and zero linkCorank, otherwise X=1. This keeps the meeting norm bound and both conditions when X≠1.
- 397–414. Equal links transfer top rank via nonvanishing of termDisc. Corank symmetry permits two splittings of the same complement dimension and the same X, giving the congruence lower bound.
- 415–436. Square the desired estimate using positivity of the right side. Multiply by the congruence factor ≥1 and group each common discriminant, torsion and X with its own complementary squared discriminant.
- 437–457. On a vector (a,m,0), splitting the form gives (0,Tm,a). Pairing with the frame image yields the adjoint isotropic rows on a plus the middle product on m.
- 458–481. For v in commonLink and t=(a,v,0,0) orthogonal to γ's frame, both t and γ⁻¹t have zero dual and z coordinates. This places t in framePerp γ.
- 482–510. Choose t′ above v for γ′. Isometries agree there, so t′−t and γ⁻¹t−γ′⁻¹t′ belong to A. Adding the first and γ′ times the second puts (γ′γ⁻¹−1)t in A+γ′A.
- 511–530. Adjoin isotropic generators to columns p in commonLink to form P. For Q the frame products on P choose a kernel basis y and decompose 1=ye+bQ.
- 531–556. Each Py column has middle component in commonLink and vanishing products. Factor (γ′γ⁻¹−1)Py through the paired isotropic columns and multiply the identity decomposition to recover the full matrix.
- 557–579. classCoord intertwines rational action with translation by class representatives. The adelic version of the span assertion takes v in the saturated lattice and frame orthogonality in translated coordinates.
- 580–600. Write v using a rational basis p and adelic coefficients. Express the lifted vector as classCoord times Pξ. Gram and frame translation make Qξ vanish after embedding.
- 601–620. Intertwining transports the rational factorization. The ZQ term kills ξ and the remaining paired isotropic columns translate directly, proving adelic span membership.
- 621–642. The desired image inclusion bounds products of commonPart with the second frame by the sum of M-scaled products of saturated paired vectors and M-scaled adjoint isotropic rows.
- 643–667. Membership for the first term supplies integral a matching the middle products after multiplication by M. The lift with first component −Ma is integral and perpendicular to its frame.
- 668–687. Matching residues force m=γ′γ⁻¹ in translated coordinates to satisfy (m−1)/M integral. It sends the first frame to the second isometrically. Thus my is perpendicular and w=(y−my)/M integral in the required span.
- 688–705. Pairing Mw with the second frame recovers the products of y. Adding back the scaled a products gives the sum inclusion. Intersect commonPart with the other termLattice to obtain pairLattice.
- 706–733. Reduce the relative index via comap using ambient lattice inclusion, then apply index divisibility to the image estimate. The first isotropic columns map to scaled generators of the required row lattice.
- 734–755. The translated isotropic columns have zero products with their own frame by isometry. This finishes divisibility by the other torsion index. Full rank and a numerical inequality require further assumptions.
- 756–779. Agreement gives a splitting at x=1 and a full commonPart lattice. The second term's positive torsion index makes the divisor nonzero and bounded, so pairLattice has full rank and the discriminant scales accordingly.
- 780–804. The pair lattice lies inside the integral class lattice. Its discriminant factors into the ambient subspace discriminant and an integral change of basis index, each at least one.
- 805–825. Symmetry follows from symmetry of commonLink and intersection. The squared gain theorem keeps the corank exponent and only uses a meeting factor for equal links at top rank.
- 826–846. Apply the commonPart bound in both directions and use symmetry to put the same discriminant on the left. Its nonnegativity permits multiplication before invoking the combined torsion bound.
- 847–866. Rearrangement matches the opposite torsion indices, completing the squared inequality. Bounding an individual levelGauge by b^(n³f) additionally calls for nearness and admissibility.
- 867–887. Multiply the archimedean leading minor estimates over f places. N≥1 allows dropping the normalization denominator. The two positive isotropic indices are at least one.
- 888–909. Bound the numerator using N≤b^(60n) then drop the two indices. The total exponent per place is at most 46 min(ϱ,j)+60n+270n²≤376n²≤n³ by the size hypothesis.
- 910–921. Insert M≤b^23 using positive maxGauge. Combine the powers of b and use b≥1 for the discriminantBound comparison.

## New/Spanning/RemainingTerms/Count.lean | 1–214

- 1–26. For fixed first class, use a subgroup component of the block reduction as label and commonLink dimension as the pair lattice rank. Pairs require near chosen representatives on one agreeing block.
- 27–48. For ENNReal weights choose a related equal-weight point for each index. Sum over choice fibres, bound each by the corresponding relation fibre's cardinality and pull out the uniform bound.
- 49–67. Positivity of n and l≤n³ bound l+1 by 2n³, bringing twice the exponent below 10⁵n⁹f. IsLabelledPair starts with two near terms of the same label.
- 68–86. The pair must also supply inclusions in each term lattice and class lattice, and full commonLink rank. Existence is stated for admissible data with a primitive 5040th root.
- 87–104. Choose the subgroup coordinate of s. Intersection gives the inclusions, while agreement and both cell ranks give the rank theorem. Package bounded discriminant class lattices of rank r separately.
- 105–132. boundedDiscNearPairs imposes dim commonLink+l=k and a discriminant cutoff. For r+l=k and l≤n³ the fixed-c sum is compared with the rank-r lattice sum times label count and tailScale.
- 133–158. Inject the class-indexed pair into two class-term tuples. Sum over the sigma type and relate it to label and lattice. Cancelling l identifies the rank so the constructed witness preserves weight exactly.
- 159–175. Bound the preimage via injectivity by the square of the term count over a fixed label and lattice. Double its exponent and absorb it in tailScale. Summation over labels contributes their cardinality.
- 176–197. The global sum over agreeing pairs weights each by inverse k-th power of the bounded discriminant. For l>k the rank equation makes all inner types empty.
- 198–214. Otherwise choose r=k−l and sum over first classes. The class lattice estimate contributes #classes·tailScale^(l+1)/N^(kf). One more tailScale and label count give tailScale^(l+2)·pairCountScale.

## New/Spanning/RemainingTerms/Denominators.lean | 1–246

- 1–31. The quotients by I=A∩γA use the first j frame vectors together with z_N, included once even at top rank. subframeMinor nonvanishing is cited separately from these bases.
- 32–59. Restricting a column combination supported on a finite subset uses a sum over the subtype. The general quotient criterion requires independence modulo I and ability to prescribe every outside coefficient modulo the selected columns.
- 60–79. Extend selected coefficients by zero and use quotient vanishing to get independence. Subtract the combination in I matching outside coefficients to express an arbitrary vector in the selected span plus I.
- 80–100. A shared frame vector pairs trivially with the first j vectors. At top rank nonzero termDisc forces disjoint spans. Otherwise these indices avoid the only possibly nonzero product at z.
- 101–116. Vanishing coefficients at and above j and vanishing products below j give zero under paddedLeading. Its determinant is the nonzero leading minor, so the vector vanishes.
- 117–140. A combination of selected γ columns in I has zero last coefficient by injectivity and membership in γA. Sharing gives the required vanishing products and the remaining upper coefficients vanish by support.
- 141–160. For a matrix M satisfying the flag sum when termDisc vanishes, seek coefficients giving a vector in I while preserving all coefficients outside the selected set. At top rank none are prescribed.
- 161–184. Below top rank remove the last coordinate and subtract the flag component in the given decomposition. For the inverse argument, γ⁻¹ transports membership in I to the corresponding inverse intersection.
- 185–200. Apply the quotient criterion using the γ flag sum and independence already proved. The image frame basis modulo I needs only HasCellRank in the CM setup.
- 201–221. The identity frame uses HasPrimitiveRoot5040 for the inverse cell-rank argument. Transfer independence through γ⁻¹ and use the identity flag decomposition for spanning.
- 222–246. Package both independence and span statements with the root hypothesis. These concern quotient bases, with no new determinant estimate in the combined proof.
