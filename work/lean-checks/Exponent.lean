import Std

/- At the ramified prime π² = -p. The degree two equation in
Exponent.lean 446–487 reduces to 2x = λ when [z²]Y² = 1.
Test integer residues modulo an odd p. This covers only the
integer calculation, with no hypothesis that the actual quotient
of the valuation ring is a field. -/
namespace ExponentCheck

theorem double_cancel (p x y : Int) (odd : ∃ k : Int, p = 2 * k + 1)
    (h : p ∣ 2 * x - 2 * y) : p ∣ x - y := by
  obtain ⟨k, hk⟩ := odd
  have key : p * (x - y) - k * (2 * x - 2 * y) = x - y := by
    rw [Int.mul_sub k, ← Int.mul_assoc, ← Int.mul_assoc, ← Int.mul_sub,
      Int.mul_comm k 2, ← Int.sub_mul, hk]
    omega
  rw [← key]
  exact Int.dvd_sub (Int.dvd_mul_right p (x - y)) (Int.dvd_mul_of_dvd_right h)

theorem ramified_degree_two (p x l half : Int) (odd : ∃ k : Int, p = 2 * k + 1)
    (eqn : p ∣ 2 * x - l) (inv : p ∣ 2 * half - 1) :
    p ∣ x - l * (1 - half) := by
  apply double_cancel p _ _ odd
  have correction : p ∣ 2 * x - l + l * (2 * half - 1) :=
    Int.dvd_add eqn (Int.dvd_mul_of_dvd_right inv)
  rw [Int.mul_sub l, Int.mul_one, Int.mul_left_comm l 2 half] at correction
  rw [Int.mul_sub l, Int.mul_one, Int.mul_sub]
  rw [show 2 * x - (2 * l - 2 * (l * half)) = 2 * x - l + (2 * (l * half) - l) by omega]
  exact correction

-- At p = d = 7, x = 4 and λ = 1 solve the doubled equation.
-- Omitting the subtraction of λ/2 would give the wrong residue.
theorem uncorrected_fails :
    (7 : Int) ∣ 2 * 4 - 1 ∧ (7 : Int) ∣ 4 - 1 * (1 - 4) ∧ ¬ (7 : Int) ∣ 4 - 1 := by
  decide

#print axioms double_cancel
#print axioms ramified_degree_two
#print axioms uncorrected_fails

end ExponentCheck
