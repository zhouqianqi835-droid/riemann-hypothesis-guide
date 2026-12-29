## Lib/General/Algebra/LevelModulus.lean | 1–392

- 1–39. The summary links local reductions to vacuum translates via KernelLaws and separately announces polynomial descent from every positive degree.
- 40–71. Primality and maximality identify containment of a product with occurrence of a place. Absolute norm excludes a zero ideal even with the optional twist omitted.
- 72–96. Divisors come from one of the two families so apartness excludes conjugate divisors. At degree one the Boolean switch distinguishes the sum index from chosen indices.
- 97–121. Nonzero c gives both directions of the support formula by prime containment of powers. This supplies the membership proof for each residue map.
- 122–150. Lift matrix entries to integers. Injectivity of the place family lets membership of their difference in the product be checked at each prime.
- 151–180. Two successive reductions of a level matrix agree entrywise with reduceAt. The lift comparison needs equality of supports alone.
- 181–212. The idempotent cuts integrality down to the specified components. Construct a modulus by intersection, using primality of zero for nonvanishing and the conjugacy exclusion for admissibility.
- 213–231. The lift theorem transfers the Schwartz–Bruhat property to arbitrary residue functions without Weil data.
- 232–257. With Weil data the integrated Gaussian fixes the vacuum and commutes with the finite operator. The proposed expansion uses one indicator for each residue matrix.
- 258–282. Divisibility by star g makes reduction-kernel multiples of star x integral. Applying this to the idempotent minus one gives the lattice correction y and to the generator gives u.
- 283–310. The Heisenberg product introduces a phase alongside the semicharacter. Reduction surjectivity lifts the primitive character so all three factors combine by addition.
- 311–341. Monicity makes the quotient finite and nonzero roots make the class of X a unit. Its tensor across indices therefore admits an annihilator with nonzero constant coefficient.
- 342–366. Evaluation at (T,aᵢ) followed by left multiplication and addition gives linear factors. Ordered multilinear multiplication kills all positive terms of the annihilator, leaving the desired constant term.
- 367–392. Restrict scalars into their image’s centralizer and compare evaluations by inclusion. S and T each commute with scalars, with no mutual commutativity hypothesis.

## Lib/General/LinearAlgebra/BlockEmbeddings.lean | 1–407

- 1–32. The introduction separates a general ring index identity from field orbit counting and gives the sign-form context for properness.
- 33–69. Restricted identity columns are independent. Identify their range with that of the target matrix and extend the equivalence to an ambient automorphism.
- 70–101. Ring maps preserve inclusion matrices. Transpose multiplication selects rows so PᵀP is identity by injectivity of the index map.
- 102–132. The residue function vanishes on failure of simultaneous integrality. Cancellation of PᵀP makes 1+P(g−1)Pᵀ multiplicative by expansion.
- 133–164. Selected columns give Pg and outside rows remain identity. Recovering g on the selected square proves injectivity.
- 165–193. Column stabilization reduces by transpose to xT=T. Splitting rows by membership characterizes extension by zero and fixes the orientation of the proposition order.
- 194–226. Upper triangular membership means xP is supported on selected rows. Inverting before undoing inverse transpose converts this into the opposite zero pattern.
- 227–254. Only selected intermediate indices contribute to product rows for the opposite group. The automorphism preserves index so the stabilizer computation can use the upper group.
- 255–282. Project to the selected block on the span stabilizer. Extension supplies surjectivity and fixing the columns identifies the kernel, giving the relative index.
- 283–317. Invertible multiplication preserves independence and the extension lemma gives transitivity. Reindex families by Fin and use the embedding dimension bound to count.
- 318–344. Check exponent inequalities before casting natural subtraction. Factoring qᴺ and reflecting i to N−i yields the complex interval product.
- 345–374. Concatenation of signs identifies the target form for U.sum composed with inclusion in the first factor.
- 375–389. The block sum map preserves star and products. Injectivity gives a C-star algebra isometry, hence the maximum operator norm.
- 390–407. Projecting to the upper left recovers the closed embedding into matrices. Continuity of both maps lets properness descend from this composite.

## Lib/General/LinearAlgebra/HermiteForm.lean | 1–251

- 1–34. The valuation pair assumption allows idempotent selection of a common generator. Primitive matrices require integrality also for a left inverse.
- 35–66. Both signs of a transvection parameter are integral. Total divisibility supplies the trivial idempotents zero or one over a valuation domain.
- 67–97. Write both entries as multiples of the selected pivot. Idempotence justifies adding (e−ex) times the second row before subtracting z times the new first row.
- 98–122. Finset induction clears additional rows without touching earlier cleared entries and preserves every column zero on the pivot and target rows.
- 123–149. Reduction records permitted pivot rows for each processed column by weight. Induction inserts a column of maximal weight.
- 150–169. Clear the complement of the enlarged pivot set, preserving processed columns. At full support only pivot indices contribute to reconstruction by the inverse.
- 170–194. Append zero rows and pivot there. The original left inverse forces the square factor to be a unit, and the inverse ambient block supplies an integral left inverse after normalization.
- 195–215. Apply Hermite to the transpose and multiply by the transposed inverse to clear unselected columns. This argument gives no uniqueness.
- 216–235. The multiplicative valuation and ultrametric sum bound give the product bound without a dimension multiplier.
- 236–251. Lift integral entries to the valuation ring. Determinant compatibility and the unit criterion supply invertibility over that ring exactly at determinant valuation one.

## Lib/LocalGL/Iwahori/ParahoricStructure.lean | 1–816

- 1–34. ClassSums and HermiteForm underpin fixed-vector means and integral matrix tests. The overview distinguishes open subgroups from the dominant diagonal monoid.
- 35–66. The decomposition is existential. The final conjugacy statement uses a valuation-preserving twist and a pro-p double coset.
- 67–98. Permutations transport the two transvection indices and reorder diagonal factors. Residues zero and one translate into strict valuation bounds.
- 99–131. Compact integers yield a finite residue field. The reduction preimage contains the open congruence subgroup since its residue is identity.
- 132–160. The parahoric imposes strict bounds across reversed blocks. Dominance is monotonicity of multiplicative valuations, and closedness in integral GL supplies compactness.
- 161–186. Pro-p level pulls back the upper unitriangular group. The exponent equation averages before translation and at identity forces invariance of the form.
- 187–216. Eigenvectors are explicitly nonzero, fixed, and averaged after translation. Torus coordinates acquire absolute-value powers indexed by Fin.rev.
- 217–244. Lift the entries and reduce. Unitriangular determinant one downstairs makes the lifted determinant a unit and constructs an invertible matrix upstairs.
- 245–271. Repackage the entry tests and recover membership by units extensionality. Separate estimates on the inverse are unnecessary.
- 272–309. For upper unitriangular elements only entries above the diagonal matter. Lower transvections require strict smallness, and diagonal residues one give valuation one.
- 310–338. Induct upward from lower rows. Lexicographic maximization with reversed index breaks valuation ties to the left, and a zero maximum would force singularity.
- 339–358. Updating one identity column clears above the pivot. In pro-p level the diagonal gives the pivot valuation one, keeping the clearing multipliers integral.
- 359–376. The new row stays intact. Earlier pivot columns already vanish on the new pivot row, so the row additions preserve their zeros.
- 377–402. Nonzero pivots with zeros above imply distinct columns and thus a permutation. Factor with inverse permutation and the pivot values as diagonal.
- 403–426. Divide by pivots after reindexing so earlier columns have strict bound. Within pro-p level pivots are necessarily diagonal, yielding a lower remainder.
- 427–455. Diagonal conjugation contracts each surviving entry under the block condition and fixes diagonal entries, preserving all three membership tests.
- 456–484. Factor off the upper part to conjugate the lower remainder by the inverse dominant diagonal. The forward dominant diagonal contracts the upper part.
- 485–509. Factor each intermediate averaging element. The lower remainder fixes the translated vector while the upper part is absorbed by the outer mean.
- 510–541. Restrict averaged translations to level space and use multiplicativity plus the fixed-vector identity to get a monoid map. Cyclic span uses all translates.
- 542–565. Translation preserves the generating orbit. The quotient by its span kills every translated integrand so also kills its compact mean.
- 566–592. Eventual fixation near identity is linear. Continuity of conjugation gives stability under translation and hence a smooth subrepresentation.
- 593–623. Strict increase is the hypothesis for eventual dominance and twisted conjugacy. The double coset itself uses the same pro-p subgroup on both sides.
- 624–649. Congruence to one already implies diagonal integrality. Equivalent pulled-back valuations preserve and reflect pro-p membership.
- 650–680. Powers of each forward ratio tend to zero. Finite simultaneous bounds give eventual dominance after multiplying by any fixed diagonal. Define integer conjugates and the normalized twist.
- 681–706. Isometry preserves membership in every conjugate by entry valuations. The left double coset factor gives a witness for the initial singleton interval.
- 707–734. Factor the normalized twist as uσ(z) using GL surjectivity. Membership of z one index lower and contraction of u let kz⁻¹ widen the upper bound.
- 735–753. Multiplying k by the first conjugate of its normalized twist shifts the tested interval one step down. Nested induction combines shifting and widening.
- 754–771. A nonzero off-diagonal entry would give an affine integer function bounded above on all integers with nonzero slope. Testing opposite exponents gives a contradiction.
- 772–800. Compactness yields a cluster point of witnesses for symmetric intervals. Continuity of the twist and closedness transfer each eventual membership to that point.
- 801–816. At power zero the diagonal has unit entries congruent to one. All powers together eliminate off-diagonal entries, giving the required diagonal correction.

## Lib/LocalGL/Iwahori/QuadraticRelation.lean | 1–476

- 1–34. The stated injectivity is for some strictly dominant operator. The form equation initially includes averaging on its argument.
- 35–65. Parahoric membership separates integral invertibility from strict bounds below blocks. Identity levels plus diagonal congruences recover pro-p level.
- 66–95. Monomial conjugation preserves determinant and scales permuted entries by a ratio. For nonzero entries logarithms turn strict bounds into a one-step allowance.
- 96–122. Diagonal factors cancel on diagonal entries, transferring any set constraint on those entries together with the parahoric criterion.
- 123–145. Transport a transvection past an inverse permutation to obtain upper integral fixation. Reflection of strict order by the level function gives subgroup containment.
- 146–161. Entry comparison factors a swap times a transvection with nonzero parameter. The diagonal correction has a minus sign on the inverse parameter.
- 162–194. Clear the exceptional entry by an integral column operation using the unit diagonal. Adjacency ensures only that pair crosses the diagonal.
- 195–217. The quadratic identity assumes an invariant map, lower transvection fixation, and constant diagonal-correction values. Its proof sums over residue lifts.
- 218–245. Small parameters pass the swap into the invariant subgroup. Units use the factorization and fixation, while all upper integral translates have identical means.
- 246–271. Clearing shifts the lift parameter by z. Exactly its residue gives the exceptional term and the other q−1 give c, so the constant map lemma computes the mean.
- 272–299. Diagonals of units have constant valuation and thus satisfy the block condition for conjugating every pro-p element.
- 300–322. Multiply inverse-uniformizer tails to obtain strict increase. Multiplicativity reduces injectivity to zero-kernel checks on the individual tails.
- 323–347. A cyclic permutation offsets the valuation jump by an indicator inequality. The adjusted translate y is fixed and its inverse-cycle test vanishes.
- 348–373. Unit conjugation keeps the mean zero, so the quadratic relation propagates vanishing along inversion removal. At identity the mean is y and translation is invertible.
- 374–401. At identity the exponent equation gives mean invariance and hence subgroup invariance. Unit conjugation then removes the mean on arbitrary vectors.
- 402–423. For monomial translates the valuation exception of one step needs ordered blocks. Factor the averaging element into upper and lower pieces.
- 424–445. Upper positions vanish in the lower remainder. At lower positions the two logarithmic bounds put its conjugate in K, leaving the upper piece to contract.
- 446–476. A large power of a strictly dominant element makes the product dominant. Apply the preceding identity twice and cancel its nonzero character value.

## Lib/LocalGL/Iwahori/SortedExponents.lean | 1–918

- 1–27. QuadraticRelation and LiftingGreenCharacters feed reordering and construction. Only the latter invokes unitarity and finite cyclic fixed spaces.
- 28–61. Normalized torus characters contain absolute value powers. The scalar permutation hypothesis concerns permutations preserving the coordinate unit types.
- 62–97. Neighboring reverse indices differ by one. Single-coordinate induction isolates the extra absolute value ratio when exchanging characters.
- 98–128. Rescale transvections across diagonals. The monomial translate lemma applies to a swap when its exceptional gap is at most one.
- 129–160. The step torus inserts the uniformizer before j. Division raises preceding logarithms by one, preserving dominance across a strict adjacent gap.
- 161–178. Upper transvection fixation permits a correction to each averaging element that the swap conjugates into the invariant subgroup.
- 179–198. The quadratic formula retains the diagonal correction κ. Here the translation follows the mean and an additional outside mean enters.
- 199–215. The step has gap one and contracts lower integral transvections into strictly small ones, supplying fixation for quadratic_relation.
- 216–248. Induct on logarithmic gap on ker l. At zero, dominance forces equal valuations so upper fixation removes the mean and the norm ratio is one.
- 249–273. Splitting off w drops the gap and preserves ker l. Zero correction yields the exchanged eigenvalue after division by q, then averaged multiplicativity completes induction.
- 274–300. Nonzero inverse-permuted evaluation determines the transported unit type. The next test assumes a vanished evaluation whose swap survives.
- 301–317. Depending on the permuted order, upper fixation removes the mean or the lower quadratic identity with zero correction proves nonvanishing.
- 318–342. Bubble sorting maintains existence of a form nonzero on the inverse-permuted vector. The target allows ties in root norms.
- 343–375. Precompose S with U w minus ξ(w) to land in ker l, where S has the exchanged eigenvalue. Commutation under the outer mean suffices as modeled in Swap39.
- 376–394. If the candidate vanished and unit types differed, l would kill y while S survived there. Comparison at w forces equal roots, contradicting a strict inversion.
- 395–419. Scalar swap action gives both transvection fixations, tying the correction to ξ(w)s(y). The resulting a=q b contradicts increasing norms. Swap39 tests the failure with free correction.
- 420–454. Vanishing on permuted vectors implies eventual vanishing for each cyclic translate by Iwasawa decomposition, contraction and eventual dominance. Span induction combines bounds.
- 455–478. Strict powers clear every torus denominator. Eigenvector-to-form transfer requires an invariant positive pairing and finite cyclic fixed space.
- 479–494. Pairings with fixed cyclic vectors are stable under dual operators by adjointness. Evaluation at y survives by positivity.
- 495–514. Evaluation carries the required eigenvalues. Dual commutation permits extraction of an eigenform, extended via the mean and adjointness.
- 515–538. The type theorem retains an original exponent nonzero at x and produces a cyclic eigenvector with reordered characters.
- 539–560. Intersect cyclic fixed vectors with all coordinate-unit eigenspaces. The intersection contains x and is stable by commutation, yielding a common eigencharacter.
- 561–579. Strict operator injectivity gives a unit eigenvalue for localization. Recover θ by the torus equivalence, read off unit values, and obtain a pairing exponent.
- 580–604. If B w killed x then any surviving permutation would preserve the type and act by a scalar, impossible. Eventual vanishing on the mean of w contradicts positivity.
- 605–626. The sorted form survives on the averaged inverse-permuted vector in C. Its restriction and commuting Hecke operators give a sorted eigenvector in C.
- 627–647. The determinant version starts from a nonzero Hall-product projection on a principal congruence fixed vector and assumes finite fixed spaces for every cyclic representation.
- 648–671. Sorting the projection from a sigma type realizes ordered blocks of prescribed sizes. Integral lifts survive reindexing.
- 672–692. A section and congruence fixation enter the coset-vector construction targeting block determinant scaling.
- 693–719. Equal reductions act identically on x. Reciprocity via lift_detChar gives a nonzero coset sum and left reindexing yields scalar action.
- 720–747. Strict valuation bounds become triangular zeros under reindexing and reduction. The next lemma refines block action to diagonal entries.
- 748–762. Monovary and injectivity force strict block order to agree with e. Fiberwise grouping and triangular determinants yield the diagonal product.
- 763–781. At pro-p level diagonal residues are all one, so the product acts trivially.
- 782–809. Pull a Fin-indexed matrix back along e, apply triangular reduction, then reindex the product with the chosen extension of residue.
- 810–830. Surjectivity on units and character injectivity distinguish labels. Grouping by fibers also gives polynomial factorization with multiplicities.
- 831–859. The final statement needs distinct characters, congruence fixation and nonvanishing of a conjugate-weighted sum. Its label counts and unit restrictions accompany sortedness.
- 860–884. Construct ordered blocks and a coset vector. Extended residues allow the two triangular tests to furnish fixation and scalar action.
- 885–903. Single coordinate values recover residue characters. Distinctness forces type-preserving permutations to stay inside blocks.
- 904–918. Apply the type theorem using block preservation. Cyclic span containment and bijective label transport preserve the required membership, counts and unit values.

## Lib/LocalGL/Shintani/CosetDescent.lean | 1–829

- 1–28. A common lift uses semidirect characters rank by rank. The goal is virtual lifting of eigenvalue sums via torus induction and recursion.
- 29–57. Hall multiplication means parabolic induction, whereas mulMoebius multiplies values by the Hall inverse of constOne. Coset root choices support descent.
- 58–88. The Galois action applies automorphisms entrywise. DescendsTo tests each automorphism with the specified fixed field and each power landing in embedded GL.
- 89–117. The same virtual character must work over both fields at a given rank. Reindexing is definitionally compatible with Galois action.
- 118–148. Map the power equation through reindexing and use similarity invariance. Pulling back the rank-cardinality witness treats arbitrary finite index types.
- 149–170. Conjugating matrices intertwines the corresponding linear maps. Equality on GL suffices to replace the descent target in that rank.
- 171–188. Dimension vanishing kills the error term after m+1 steps. The Hall inverse identity gives a subtraction recursion starting from zero.
- 189–216. Fixed matrices are exactly scalar extensions from the fixed field. Entrywise semilinearity invokes the root-choice theorem including preservation of containing subalgebras.
- 217–236. Over the extension itself only identity has this fixed field, reducing descent to restriction along inl.
- 237–252. Choose witnesses by rank, extend their restrictions as similarity functions, then assemble by dimension to get one extension-side target.
- 253–269. For trivial Galois group the left projection is multiplicative. Pullback gives both descents using agreement on scalar extensions.
- 270–301. Rank projection uses zero witnesses elsewhere. The trivial character lifts constOne and rank zero lifts the Hall unit. Self-extension restriction recovers virtuality.
- 302–323. Subtraction combines both witness equations over ring coefficients. Parabolic induction will combine block witnesses retaining the common Galois part.
- 324–349. Roots stay triangular because the block condition defines a subalgebra. The preimage is the original parabolic and the product of block pullbacks is a class function.
- 350–378. Coset induction reduces to passing powers through every block map. For binary products, grouping stable subspaces by dimension leaves exactly one rank split per subspace.
- 379–409. Choose lifts on both Boolean fibers. Entrywise action respects triangularity and block multiplication, giving the semidirect subgroup and block homomorphisms.
- 410–427. Pure Galois elements give surjectivity for induced virtuality. Sum the induced functions over all splits and use the block result over both fields.
- 428–449. Lift successive finite approximations to μ by Hall product and subtraction. At each rank use the approximation one step higher.
- 450–471. Multiply witness functions pointwise for mulMoebius. Hall multiplication by constOne and rank projection follow, with odd signs obtained by subtraction.
- 472–496. A norm character multiplies the conjugate values. The semidirect twist merely permutes the factors in the second argument.
- 497–519. The fixed field hypothesis forces generation by σ. Induct on powers in the semidirect product then enumerate the Galois group by powers below its order.
- 520–549. Basis coordinates identify multiplication matrices with left multiplication up to similarity, preparing the torus inner product calculation.
- 550–582. Tensor induction shows first-factor action on coordinates. Fixed coordinates descend individually to reconstruct a nonzero field element giving the original unit.
- 583–608. The torus descent lemma assumes compatibility of multiplication matrices with Galois action and a character already satisfying the norm equation.
- 609–636. Identify fixed units and obtain separate roots in GL and tensor units. The multiplication matrix of an included field unit agrees with scalar extension.
- 637–657. Coset induction uses inner products against arbitrary similarity functions. Real μ transfers across the pairing and the Green identity converts it to a unit average.
- 658–677. For extension-side descent the candidate is characterized by testing every rank pairing against a norm-weighted tensor unit average.
- 678–705. Identity Galois action suffices here, and inl gives the unit roots. Multiplicativity combines conjugate values and similarity identifies the test matrix.
- 706–732. The induced witness is an actual character with base target greenCuspidal times μ and conditional extension target determined by the stated pairings.
- 733–762. The induced basis intertwines first-factor action with entrywise action. Induce the norm character and use both preceding descent criteria.
- 763–780. Build a lift for greenCuspidal times μ. Rank zero uses zero, while each positive rank uses a finite extension and an embedding into the algebraically closed field.
- 781–803. Recursively approximate negative greenCuspidal. Multiplying the previous error by 1−constOne raises its vanishing threshold and expands via the Brauer identity.
- 804–829. Pointwise μ and convolution preserve the improved vanishing. Choose the approximation at m+1 to lift rank m, then convolve the assembled negative Green lift with constOne.

## Lib/LocalGL/Shintani/CosetRootChoice.lean | 1–539

- 1–30. Descent compares all matching powers. Root choice is a separate existence and conjugacy statement. The extension criterion combines a norm identity and a multiplicity congruence.
- 31–60. Irreducibility includes a convolution identity used later for the character test. DescendsOnCoset itself requires no choice map.
- 61–87. Induction counts conjugators only in the kernel with a source kernel index factor. Root choice also controls every kernel conjugator between selected roots.
- 88–105. Reindex conjugators by left and right multiplication. Equal images of the two multipliers preserve the kernel test and transport the conjugacy equation.
- 106–125. Surjectivity gives equal kernel indices. Summing the real count against a conjugated class function yields kernel cardinality times its conjugated value.
- 126–140. Interchange finite sums and cancel the kernel index times cardinality against the target order, yielding the source pairing.
- 141–165. Lift a target conjugator’s image to prove class invariance. Reciprocity transfers character tests to the source, ensuring virtuality over the coefficient semiring.
- 166–182. The root existence theorem assumes semilinearity and an embedding onto the fixed units. It promises containment in every subalgebra containing the original element.
- 183–205. Evaluate the cyclic group algebra of order |G| at each embedded γ. Coefficient action intertwines with the twist and tameness supplies a unit with prescribed norm.
- 206–225. Induct on semidirect powers and specialize at the automorphism order. Polynomial evaluation in jγ transports the chosen unit across conjugacy.
- 226–246. Taking powers gives ordinary conjugation. Comparing with twisted conjugation forces the kernel conjugator to be fixed, hence in range. Subalgebra closure follows termwise.
- 247–265. Split the semidirect mean via the Cartesian product. Replacing values on the identity fiber contributes the difference of means divided by |Γ|.
- 266–294. Use Y extended by zero as the test function. Invariance gives both class conditions and the split formula converts the assumed norm relation into norm one.
- 295–323. Degree positivity comes from the character. Comparing translated convolution identities and cancelling the nonzero pairing shows the relevant test restriction is proportional to Y.
- 324–341. The conjugated proportionality factor equals integral multiplicity N. The split pairing becomes M−Nm by the assumed congruence and remains integral.
- 342–364. The embedded group lies in the kernel by powering. Choose quotient representatives to parametrize conjugated roots and compare the fiber cardinality to the kernel.
- 365–387. A collision forces the representative quotient to lie in the embedded group. Equal representatives give equal roots and thus equal powers. Finite cardinality yields bijection.
- 388–416. Every coset element is a kernel conjugate. Reindex the supported mean by this bijection, removing representative dependence by invariance and evaluating the chosen roots.
- 417–440. Restriction requires the exact preimage and containment of selected roots. Equivariance gives the latter for the centralizer of a prescribed power.
- 441–455. Inside the centralizer a kernel conjugator cannot change that power. Embedding injectivity identifies the index, giving descent for every kernel-invariant function.
- 456–471. Only embedded conjugators contribute to the root count. Equivariance and injectivity identify their condition with ordinary conjugacy in G.
- 472–498. The induction theorem assumes compatible embeddings and a downstairs pairing identity. Kernel conjugation preserves the count separately in each slot and forces coset support.
- 499–518. Pull the count down by the compatible power equation. The source inner product lemma evaluates the induced function, and descent in the first slot replaces s by its selected root.
- 519–539. Summing the count against F gives F γ by class invariance. Conjugating the pairings puts the count in the correct slot for reciprocity.

## Lib/LocalGL/Shintani/LiftingGreenCharacters.lean | 1–744

- 1–31. The file targets true lifts for squarefree labels in prime degree. It also supplies the vanishing criterion used in passing to a parabolic eigenvector.
- 32–61. The source limits its identification to specified Green and determinant characters and disclaims a full character bijection.
- 62–85. The action hypothesis needs composition only at v. Vanishing for the induced function is compared with vanishing for the block product on all translates.
- 86–105. Quotient the left regular module by the kernel of the orbit map. Its stability follows from composition at v, and natural self-lifts give actual characters for reciprocity.
- 106–129. Orthogonality detects zero group-algebra action. Test on each quotient generator and use conjugation invariance to promote the identity case to all translates.
- 130–155. A common root turns degree divisibility over either field into equivalent Frobenius fixation conditions by the field cardinality formula.
- 156–178. For a label dividing an extended irreducible polynomial, seek representative conjugates, the factor count times common degree, and a signed product-field pairing.
- 179–203. Induct by removing irreducible factors. Common-root divisibility identifies each degree with the adjoin rank, and base Frobenius powers provide the new root representative.
- 204–219. Removing greenTau introduces a signed mean over units against a direct sum test function. The cuspidal pairing identifies this mean with the skew operation after μ.
- 220–244. Coordinate concatenation intertwines the direct sum with multiplication by the longer tuple. Reindex the nested averages and cancel the two equal signs.
- 245–269. To enumerate automorphisms, express each Frobenius image of the original root through one representative followed by extension Frobenius conjugacy.
- 270–284. The remainder of the adjusted exponent is the representative index. Its quotient falls within the second index range, giving surjectivity, then dimensions give bijectivity.
- 285–304. The norm comparison assumes this bijection together with compatibility between tensor evaluations and powers of Frobenius.
- 305–320. Group the product by representative. The rank relation gives the needed field size, and thetaChar norm compatibility converts each group to its conjugate-root value.
- 321–345. The torus target over the extension includes both the rank sign and pointwise μ. Apply the label pairing to the whole mapped polynomial.
- 346–369. Degree divisibility embeds L into the adjoin field. Twist that embedding by inverse Frobenius to define χ, whose tensor compatibility uses Frobenius periodicity on L.
- 370–389. Trace-dual coordinates are recovered from conjugate evaluations. This gives injectivity into the product algebra and equal dimensions give an equivalence intertwining multiplication.
- 390–411. Transfer the signed rank pairing to a product mean. Change variables on units using the equivalence and apply the grouped norm formula.
- 412–439. In a twisted self-extension use complex coefficients so class invariance gives character-span membership. Characteristic polynomial transport then compares Brauer sums.
- 440–468. For a structure map acting by powers on roots and preserving irreducibility, induct on labels. Reduce each factor via signed cuspidal ranks to the Brauer comparison.
- 469–492. Surjectivity makes identity’s fixed field the full source. Comparing both descents computes values after applying the structure map.
- 493–513. Twist the self-algebra by σ. Its own Galois group is trivial and Frobenius powers transport roots, so the self-lift gives equivariance of label evaluations.
- 514–533. Matching character names permit a determinant lift by the semidirect norm character. Determinant compatibility gives descent over the base field.
- 534–550. On restriction the conjugate determinant product is the field norm. Its power sum and thetaChar compatibility give the named extension character.
- 551–571. With P(1) nonzero, move μ to the Brauer side and insert convolution by constOne. The signed rank expression reduces the pairing to label norm one.
- 572–596. The same move identifies the extension pairing against arbitrary B. Equivariance and fixed coefficients make the extended label Galois invariant.
- 597–622. Prime degree leaves only top and bottom for the fixed subalgebra. Every nonidentity coset therefore uses the base field in the pairing split.
- 623–648. Identity contributes the restriction pairing. Root-choice isometry gives the common rank pairing for each remaining coset, with multiplicity |Gal|−1.
- 649–669. The non-root-one case reduces to one rank. The intended replacement on the identity coset needs invariance, a norm equation, and a multiplicity congruence.
- 670–687. Take virtual lifts of the Brauer sum and its signed rank transform. Compute the base and extension pairings with the torus witness using both nonvanishing-at-one conditions.
- 688–711. Splitting the mixed pairing gives 1+|Gal|(N−1), and splitting the self-pairing gives the required norm correction. The extension theorem permits replacement while preserving base descent.
- 712–726. Induction and multiplicativity reduce the prime-degree statement for arbitrary labels to one irreducible factor.
- 727–744. A root at one forces the linear trivial determinant case. Otherwise the signed Green formula and torus witness supply the preceding irreducible-case construction.
