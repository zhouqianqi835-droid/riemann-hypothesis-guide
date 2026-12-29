/- RallisSeries 430–464. Natural-number model of the doubled
   supremum inequality. No choice of a maximizing point is needed. -/
namespace Tail67
theorem zeroBound {X : Type} (f : X → Nat) (C : Nat)
    (least : ∀ B, (∀ x, f x ≤ B) → C ≤ B)
    (tail : ∀ x, 2 * f x ≤ C) : ∀ x, f x = 0 := by
  have h := least (C / 2) (by intro x; have := tail x; omega)
  intro x
  have := tail x
  omega

#print axioms zeroBound
end Tail67
