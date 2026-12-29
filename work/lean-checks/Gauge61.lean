/- BorderedDeterminant 747–778. Clear a positive denominator d.
   If D is the discriminant norm and B = N^f m, the two numerators
   to compare are max (d*D) B and max D B. -/
namespace Gauge61

theorem special (D B d : Nat) (h : D = 0 ∨ d = 1) :
    max (d * D) B = max D B := by
  rcases h with h | h <;> simp [h]

-- Even D ≤ B is insufficient without the cell condition.
theorem failsGenerally :
    let D := 3
    let B := 4
    let d := 2
    D ≤ B ∧ max (d * D) B ≠ max D B := by
  decide

-- With positive d, the same equality holds whenever both
-- numerators lie under B. The cell condition is sufficient.
theorem underCap {D B d : Nat} (hd : 1 ≤ d) (h : d * D ≤ B) :
    max (d * D) B = max D B := by
  have hD : D ≤ B := Nat.le_trans (Nat.le_mul_of_pos_left D hd) h
  omega

#print axioms special
#print axioms failsGenerally
#print axioms underCap
end Gauge61
