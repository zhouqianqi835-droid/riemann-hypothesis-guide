import Std

/- LValueSystems 274–295, 366–406. Model finite signed valuations
in a common integer scale. The input equality encodes the norm formula
after the auxiliary modulus contributes valuation zero. The base is
integral and nonzero. This model does not construct the measure. -/
namespace ClassSumCheck

def clipped (v : Int) : Int := max v 0

theorem ratioBound (base ratio value allowance : Int) (power : Nat)
    (integral : 0 ≤ base) (positive : 1 ≤ power) (budget : 0 ≤ allowance)
    (formula : value = base + (power : Int) * ratio)
    (control : clipped value ≤ clipped base + allowance) :
    clipped ratio ≤ allowance := by
  unfold clipped at *
  by_cases hr : 0 ≤ ratio
  · have hp : (1 : Int) ≤ power := by omega
    have hm := Int.mul_le_mul_of_nonneg_right hp hr
    rw [Int.one_mul] at hm
    omega
  · omega

-- Nonintegral base cancels a positive valuation before clipping.
theorem missingIntegrality :
    (-2 : Int) + 2 * 1 = 0 ∧ clipped 0 ≤ clipped (-2) + 0 ∧ ¬ (clipped 1 ≤ 0) := by
  decide

-- With exponent zero one cannot recover any information about the ratio.
theorem missingPositivePower :
    (3 : Int) + 0 * 5 = 3 ∧ clipped 3 ≤ clipped 3 + 0 ∧ ¬ (clipped 5 ≤ 0) := by
  decide

#print axioms ratioBound
#print axioms missingIntegrality
#print axioms missingPositivePower
end ClassSumCheck
