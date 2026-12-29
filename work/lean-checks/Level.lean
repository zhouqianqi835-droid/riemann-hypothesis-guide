import Std

/- Independent arithmetic check for New/UpperBound/Divisibility/ColengthAtLevel.lean.
Lines 102–114 give the degree bound. Lines 248–263 pay once initially,
then once per application of Up. Lines 273–288 use a parameter estimate
and positive k. Here i stands for ϱ+1. All quantities below are natural
numbers, so the two real inequalities after casting are used in their
natural-number versions. This does not verify the lattice comparisons. -/
namespace Level

theorem colengthBudget (k ℓ dim f a i m b : Nat) (positive : 0 < k)
    (degree : k * ℓ ≤ dim * (f * a))
    (size : (i + 1) * a ≤ m * b * k) :
    ℓ * (i + 1) ≤ m * f * b * dim := by
  apply Nat.le_of_mul_le_mul_left _ positive
  calc
    k * (ℓ * (i + 1)) = k * ℓ * (i + 1) := (Nat.mul_assoc ..).symm
    _ ≤ dim * (f * a) * (i + 1) := Nat.mul_le_mul_right _ degree
    _ = dim * f * ((i + 1) * a) := by ac_rfl
    _ ≤ dim * f * (m * b * k) := Nat.mul_le_mul_left _ size
    _ = k * (m * f * b * dim) := by ac_rfl

/- Lines 253–259. A rank-one example over the integers, with standard and
dual modules both ℤ and diagonal module 3ℤ. Up is the identity. At i=0
the preimage still requires a multiple of 3. A determinant dividing
3^0 cannot send the singleton family [1] into that module. -/
theorem initialCharge :
    (∃ d : Int, d ∣ (3 : Int)^1 ∧ (3 : Int) ∣ d * 1) ∧
    ¬ (∃ d : Int, d ∣ (3 : Int)^0 ∧ (3 : Int) ∣ d * 1) := by
  constructor
  · exact ⟨3, by decide, by decide⟩
  · rintro ⟨d, hunit, hdiag⟩
    rw [Int.mul_one] at hdiag
    have h : (3 : Int) ∣ (3 : Int)^0 := Int.dvd_trans hdiag hunit
    exact (by decide : ¬ (3 : Int) ∣ (3 : Int)^0) h

#print axioms colengthBudget
#print axioms initialCharge

end Level
