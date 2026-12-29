import Init

/- FibreMeasure.lean, lines 47–62. In the discrete space {b, d}, every
   nonnegative function is lower semicontinuous. Give b mass m and d mass 1.
   A small-open bound can be tested on {b}. We check all four opens here,
   a stronger premise, to show that zero mass at b still defeats the conclusion. -/
namespace Fibre53

def mass (m : Nat) (b d : Bool) : Nat :=
  (if b then m else 0) + (if d then 1 else 0)

def integral (m x y : Nat) (b d : Bool) : Nat :=
  (if b then x * m else 0) + (if d then y else 0)

def meanBound (m x y C : Nat) : Prop :=
  ∀ b d : Bool, integral m x y b d ≤ C * mass m b d

theorem pointBound (m x y C : Nat) (positive : 0 < m)
    (h : meanBound m x y C) : x ≤ C := by
  have hs : x * m ≤ C * m := h true false
  exact Nat.le_of_mul_le_mul_right hs positive

theorem nullPoint :
    0 < mass 0 true true ∧ meanBound 0 7 2 2 ∧ ¬ (7 : Nat) ≤ 2 := by
  refine ⟨by decide, ?_, by decide⟩
  intro b d
  cases b <;> cases d <;> decide

#print axioms pointBound
#print axioms nullPoint

end Fibre53
