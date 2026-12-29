import Std

/- SplitPrimeReciprocity 98–124 and 238–259.
The caller supplies middle exactness as a cardinality identity and the
bounds for the two ends. A and C stand for the powered module sizes.
This arithmetic check assumes the image size r is positive, as it
contains the zero pair in the finite target. -/
namespace ReciprocityCheck

theorem image_count {a r c b A C : Nat}
    (exactCount : b = a * r) (ha : 0 < a) (hr : 0 < r)
    (leftBound : a ≤ A) (imageBound : r ≤ c) (rightBound : c ≤ C) :
    (0 < b ∧ b ≤ A * C) ∧ (A * C ≤ b → r = c ∧ a = A) := by
  subst b
  have hrc := Nat.le_trans imageBound rightBound
  refine ⟨⟨Nat.mul_pos ha hr, Nat.mul_le_mul leftBound hrc⟩, fun h => ?_⟩
  constructor
  · apply Nat.le_antisymm imageBound
    apply Decidable.byContradiction; intro hlt
    have hsmall : a * r < a * c := Nat.mul_lt_mul_of_pos_left (by omega) ha
    exact Nat.not_lt_of_ge h (Nat.lt_of_lt_of_le hsmall (Nat.mul_le_mul leftBound rightBound))
  · apply Nat.le_antisymm leftBound
    apply Decidable.byContradiction; intro hlt
    have hsmall : a * r < A * r := Nat.mul_lt_mul_of_pos_right (by omega) hr
    exact Nat.not_lt_of_ge h (Nat.lt_of_lt_of_le hsmall (Nat.mul_le_mul_left A hrc))

-- Both end bounds may be sharp while the middle falls short.
-- These are numerical data, with no claimed Galois realization.
theorem strict_image :
    ∃ a r c b A C : Nat, b = a * r ∧ 0 < a ∧ 0 < r ∧
      a = A ∧ c = C ∧ r < c ∧ b < A * C := by
  exact ⟨2, 1, 2, 2, 2, 2, by decide⟩

#print axioms image_count
#print axioms strict_image

end ReciprocityCheck
