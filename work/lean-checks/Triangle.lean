import Std

/-!
Arithmetic model of New/Determinant/Chain/TriangleNorms.lean 406–430 and 442–494.
We use natural numbers and clear denominators. The three pairing equalities are
assumptions. This checks the scalar induction only, with no theta theory.
K and B are the two chain constants, L the shorter Gram constant, C the first one.
G and H model the longer and shorter Gram pairings. X and Y model the pairings
before and after inserting the first operator. ws is the weight at n+1.
-/

namespace TriangleCheck

theorem gram_step (n w0 w1 wn ws K B L C G H X Y : Nat)
    (move : ws * G = K * B * (w0 * w1 * wn) * H)
    (shorter : wn * H = L * (w0 * w1 ^ n) * X)
    (first : w0 * X = C * Y) :
    ws * G = K * B * L * C * (w0 * w1 ^ (n + 1)) * Y := by
  calc
    ws * G = K * B * (w0 * w1 * wn) * H := move
    _ = K * B * (w0 * w1) * (wn * H) := by ac_rfl
    _ = K * B * (w0 * w1) * (L * (w0 * w1 ^ n) * X) := by rw [shorter]
    _ = K * B * L * (w0 * w1 ^ (n + 1)) * (w0 * X) := by
      rw [Nat.pow_succ]
      ac_rfl
    _ = _ := by rw [first]; ac_rfl

/-- Even with positive inputs, counting w1 only once in a two-arrow row fails.
Here n = 1, w0 = 2, w1 = wn = 3, ws = 6 and B = 5. -/
theorem missing_second_weight :
    ∃ G H X Y : Nat,
      6 * G = 1 * 5 * (2 * 3 * 3) * H ∧
      3 * H = 1 * (2 * 3 ^ 1) * X ∧
      2 * X = 1 * Y ∧
      6 * G ≠ 1 * 5 * 1 * 1 * (2 * 3 ^ 1) * Y := by
  exact ⟨30, 2, 1, 2, by decide⟩

#print axioms gram_step
#print axioms missing_second_weight

end TriangleCheck
