/- SeriesPeriod 695–727. Extract equality of maps once all tests agree.
   The separation of vectors by inner products is an explicit premise. -/
namespace Tests63
theorem recover {A V S : Type} (test : V → V → S)
    (separate : ∀ u v, (∀ y, test y u = test y v) → u = v)
    (P Q : A → V) (period : A → V → S)
    (left : ∀ x y, test y (P x) = period x y)
    (right : ∀ x y, period x y = test y (Q x)) :
    P = Q := by
  funext x
  exact separate _ _ (fun y => (left x y).trans (right x y))

#print axioms recover
end Tests63
