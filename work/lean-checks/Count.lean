import Std

/- One positive partner exponent in Count.lean. Clear q = p^e before
taking positive parts. The two Nat subtractions truncate independently.
The last subtraction in the signed prediction is in Int. -/
namespace CountCheck

structure Shape where
  singles : Nat
  otherColumns : Nat
  otherBoxes : Nat

def loss (q : Nat) (s t : Shape) : Nat :=
  min s.singles (q * (t.singles + t.otherColumns)) + s.otherColumns +
    min s.otherBoxes (q * t.otherBoxes)

def prediction (q : Nat) (s t : Shape) : Int :=
  Nat.cast (R := Int) (s.singles - q * (t.singles + t.otherColumns)) +
    Nat.cast (R := Int) (s.otherBoxes - q * t.otherBoxes) - Nat.cast (R := Int) s.otherColumns

theorem count_and_saturation (q : Nat) (s t : Shape) :
    prediction q s t + Nat.cast (R := Int) (loss q s t) =
      Nat.cast (R := Int) (s.singles + s.otherBoxes) ∧
    (prediction q s t = -Nat.cast (R := Int) s.otherColumns ↔
      s.singles ≤ q * (t.singles + t.otherColumns) ∧
      s.otherBoxes ≤ q * t.otherBoxes) := by
  unfold prediction loss
  omega

-- With q = 3, two partners of equal size give opposite signs.
-- Every non-single column in this example has height two.
theorem same_size_counterexample :
    ∃ s t u : Shape,
      t.singles + t.otherBoxes = u.singles + u.otherBoxes ∧
      prediction 3 s t = 1 ∧ prediction 3 s u = -1 := by
  exact ⟨⟨0, 1, 2⟩, ⟨2, 0, 0⟩, ⟨0, 1, 2⟩, by decide⟩

#print axioms count_and_saturation
#print axioms same_size_counterexample

end CountCheck
