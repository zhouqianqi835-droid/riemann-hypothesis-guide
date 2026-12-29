/- FourierInversion 327–340. Only one class survives. The
   representative of that class need not literally be zero. -/
namespace Filter67
theorem retain {I V : Type} (i₀ : I) (belongs : I → Prop)
    (term : I → V) (zero scaled : V)
    (unique : ∀ i, belongs i ↔ i = i₀)
    (keep : ∀ i, belongs i → term i = scaled)
    (kill : ∀ i, ¬ belongs i → term i = zero) :
    term i₀ = scaled ∧ ∀ i, i ≠ i₀ → term i = zero := by
  constructor
  · exact keep i₀ ((unique i₀).mpr rfl)
  · intro i h
    exact kill i (fun hi => h ((unique i).mp hi))

#print axioms retain
end Filter67
