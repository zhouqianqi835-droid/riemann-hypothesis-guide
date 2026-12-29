/- PositionGroup 93–125. A product lowers the flag an extra
   step, so a first superdiagonal entry has no mixed term. -/
namespace Flag68
theorem adjacent (a b : Nat → Nat → Int)
    (ha : ∀ i j, j ≤ i → a i j = 0)
    (hb : ∀ i j, j ≤ i → b i j = 0)
    (i k : Nat) : a i k * b k (i+1) = 0 := by
  by_cases h : k ≤ i
  · rw [ha i k h, Int.zero_mul]
  · rw [hb k (i+1) (by omega), Int.mul_zero]
#print axioms adjacent
end Flag68
