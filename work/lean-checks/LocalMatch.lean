import Std

/- BlockRule.lean 78–84, 109–152, 197–213 and FockDualPair.lean 121–129,
   328–332. Check the common-entry step, with doubled entries and m ≥ n.
   Here m counts rows, n counts columns, a is a row parameter, b a source
   parameter. The column uses −b and the stored shift −δ+m. Distinctness
   and cardinality give exclusion from the block in the source. We assume
   this exclusion and the shifted parity, without modeling the full gap. -/
namespace LocalMatch

def center (a γ n : Int) := a - 2 * γ + n
def inBlock (d x : Int) : Prop :=
  ∃ k : Int, 0 ≤ k ∧ k < d ∧ x = d - 1 - 2*k

theorem columnCenter (b δ m : Int) :
    center (-b) (-δ + m) m = -center b δ m := by
  unfold center
  omega

theorem strictOutside (d x : Int) (parity : (x + d - 1) % 2 = 0)
    (excluded : ¬ inBlock d x) : d < x ∨ x < -d := by
  by_cases h : d < x ∨ x < -d
  · exact h
  · exfalso
    apply excluded
    exact ⟨(d - 1 - x) / 2, by omega⟩

theorem commonPair (m n a b γ δ t s : Int) (order : n ≤ m)
    (rowSign : t = 1 ∨ t = -1) (colSign : s = 1 ∨ s = -1)
    (shared : center a γ n = center b δ m)
    (parity : (center a γ n + (m - n) - 1) % 2 = 0)
    (outside : ¬ inBlock (m - n) (center a γ n)) :
    (center a γ n = -center (-b) (-δ + m) m ∧
      m - n < t * s * center a γ n) ↔
      ((0 < center b δ m → s = t) ∧ (center b δ m < 0 → s = -t)) := by
  have bound := strictOutside _ _ parity outside
  rw [columnCenter, Int.neg_neg, ← shared]
  rcases rowSign with rfl | rfl <;> rcases colSign with rfl | rfl <;>
    simp [Int.neg_mul] <;> omega

-- One column and three rows. For γ=δ=0 the shared value is 5.
theorem exactValues :
    [4, 0, -2].map (fun a => center a 0 1) = [5, 1, -1] ∧
    center 2 0 3 = 5 ∧ center (-2) (-0 + 3) 3 = -5 ∧
    2 < (1 : Int) * 1 * 5 ∧ inBlock 2 1 ∧ inBlock 2 (-1) := by
  exact ⟨by decide, by decide, by decide, by decide,
    ⟨0, by decide⟩, ⟨1, by decide⟩⟩

-- Either omission breaks the opposite-center equality in that example.
theorem wrongColumn :
    center 2 3 3 = -1 ∧ center (-2) 0 3 = 1 ∧
    center 4 0 1 ≠ -center 2 3 3 ∧ center 4 0 1 ≠ -center (-2) 0 3 := by
  decide

-- Without parity a boundary entry is outside but fails strictness.
theorem boundary : ¬ inBlock 2 2 ∧ ¬ ((2 : Int) < 1 * 1 * 2) := by
  unfold inBlock
  omega

-- For a negative common entry, equal signs fail even far outside.
theorem wrongSign :
    center (-6) 0 1 = -5 ∧ center (-8) 0 3 = -5 ∧
    ¬ ((2 : Int) < 1 * 1 * (-5)) ∧ (2 : Int) < 1 * (-1) * (-5) := by
  decide

#print axioms columnCenter
#print axioms strictOutside
#print axioms commonPair
#print axioms exactValues
#print axioms wrongColumn
#print axioms boundary
#print axioms wrongSign
end LocalMatch
