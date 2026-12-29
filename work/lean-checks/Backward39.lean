import Std

namespace Backward39

-- A scalar model of LevelModulus 354–366 after applying the multilinear map.
def tailSum (c F : Nat → Int) : Nat → Int
  | 0 => 0
  | d + 1 => tailSum c F d + c (d + 1) * F (d + 1)

theorem descend (c F : Nat → Int) (d : Nat) (unitCoeff : c 0 ≠ 0)
    (relation : c 0 * F 0 + tailSum c F d = 0)
    (positive : ∀ k, 0 < k → F k = 0) : F 0 = 0 := by
  have vanish (n : Nat) : tailSum c F n = 0 := by
    induction n with
    | zero => rfl
    | succ k ih => simp [tailSum, ih, positive _ (Nat.succ_pos k)]
  rw [vanish, Int.add_zero] at relation
  exact (Int.mul_eq_zero.mp relation).resolve_left unitCoeff

-- The singleton product has a zero root. The same example works over Q.
theorem zeroRoot :
    ∃ S T a α : Int, T - a = 0 ∧ a = 0 ∧
      (∀ k : Nat, 0 < k → S * T ^ k - α * a ^ k = 0) ∧ S - α ≠ 0 := by
  refine ⟨1, 0, 0, 0, rfl, rfl, ?_, by decide⟩
  intro k hk
  cases k with
  | zero => omega
  | succ k => simp [Int.pow_succ]

#print axioms descend
#print axioms zeroRoot
end Backward39
