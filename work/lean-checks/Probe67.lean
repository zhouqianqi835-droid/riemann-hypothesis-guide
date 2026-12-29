/- Reproduction 401–452. Abstract the three analytic inputs
   and the finite linear algebra step. One witness works for every test. -/
namespace Probe67
theorem recover {X I C Weights : Type} (L : I → X → C)
    (target lift conv : X → C) (zero : C) (combine : Weights → X → C)
    (samples : ∀ x, (∀ i, L i x = zero) → lift x = zero)
    (detect : ∀ x, lift x = zero → conv x = zero)
    (evalAt : ∀ x, conv x = zero → target x = zero)
    (spanRule : (∀ x, (∀ i, L i x = zero) → target x = zero) →
      ∃ a, ∀ x, target x = combine a x) :
    ∃ a, ∀ x, target x = combine a x := by
  apply spanRule
  intro x h
  exact evalAt x (detect x (samples x h))

#print axioms recover
end Probe67
