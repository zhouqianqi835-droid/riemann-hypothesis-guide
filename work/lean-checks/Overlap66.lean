/- FiniteMultiplier 483 and 897–913. The two inclusion witnesses
   and the inverse decomposition identify the full intersection. -/
namespace Overlap66

theorem characterize {X : Type} (L : X → Prop) (g u inv : X → X)
    (first : ∀ y, L y → L (u y)) (second : ∀ y, L y → L (g (u y)))
    (decomp : ∀ x, L x → L (g x) → L (inv x))
    (cancel : ∀ x, u (inv x) = x) (x : X) :
    (∃ y, L y ∧ u y = x) ↔ L x ∧ L (g x) := by
  constructor
  · rintro ⟨y, hy, rfl⟩
    exact ⟨first y hy, second y hy⟩
  · rintro ⟨hx, hg⟩
    exact ⟨inv x, decomp x hx hg, cancel x⟩

#print axioms characterize
end Overlap66
