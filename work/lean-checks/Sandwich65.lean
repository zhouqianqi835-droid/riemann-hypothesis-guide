/- Sandwich 144–164. Abstract the scalar multiplications and the
   string map as monotone operations on sets. -/
namespace Sandwich65

theorem propagate {X Y : Type} (Q : X → X) (T : X → Y) (R A : Y → Y)
    (P U : X → Prop) (L V : Y → Prop)
    (dual : ∀ x, P x → U (Q x))
    (onto : ∀ y, L y → ∃ x, P x ∧ T x = A y)
    (freq : ∀ x, U x → V (R (T x)))
    (step : Y → Y) (law : ∀ x y, T x = A y → R (T (Q x)) = step y) :
    ∀ y, L y → V (step y) := by
  intro y hy
  obtain ⟨x, hx, he⟩ := onto y hy
  rw [← law x y he]
  exact freq _ (dual x hx)

#print axioms propagate
end Sandwich65
