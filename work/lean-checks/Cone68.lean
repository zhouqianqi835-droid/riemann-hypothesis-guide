/- Periods 493–545. Model the integrated cone estimate
   in common integer units. The analytic bounds are premises. -/
namespace Cone68
theorem survives (mass err realPart : Int)
    (positive : 0 < mass) (small : 2*err ≤ mass)
    (cone : mass ≤ 2*realPart + err) :
    0 < realPart ∧ mass ≤ 4*realPart := by omega
#print axioms survives
end Cone68
