import Std

/- Integer model of the exponent comparison in
New/Reduction/Data/Sizes.lean, lines 180–195.
X, Y, B stand for log x, log x₁, log b. This checks only the linear
arithmetic after taking logs. It assumes no real logarithm identities. -/
namespace OffWeightCheck

def InRange (X Y B : Int) : Prop :=
  999 * X ≤ X + B - Y ∧ X + B - Y ≤ B - 999 * X

theorem exactConditions (X Y B : Int) :
    InRange X Y B ↔ Y + 998 * X ≤ B ∧ 1000 * X ≤ Y := by
  unfold InRange
  omega

theorem scaleImplication (X Y B : Int) (hx : 0 < X)
    (hxy : 1000000 * X ≤ Y) (hyb : 1000000 * Y ≤ B) :
    InRange X Y B := by
  rw [exactConditions]
  omega

-- Positive ordered logs and either one of the two millionfold
-- separations alone do not force both endpoints.
theorem oneSeparationInsufficient :
    (∃ X Y B : Int, 0 < X ∧ X ≤ Y ∧ Y ≤ B ∧ 1000000 * Y ≤ B ∧
      ¬ InRange X Y B) ∧
    (∃ X Y B : Int, 0 < X ∧ X ≤ Y ∧ Y ≤ B ∧ 1000000 * X ≤ Y ∧
      ¬ InRange X Y B) := by
  constructor
  · refine ⟨1, 999, 999000000, ?_⟩
    unfold InRange
    decide
  · refine ⟨1, 1000000, 1000997, ?_⟩
    unfold InRange
    decide

#print axioms exactConditions
#print axioms scaleImplication
#print axioms oneSeparationInsufficient

end OffWeightCheck
