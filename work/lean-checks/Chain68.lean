/- SphericalChainLemma 537–618. Integer labels for powers of q.
   Abstract the lower-half root test and adjoint reflection. -/
namespace Chain68
theorem fill (k : Nat) (root : Nat → Prop) (start : root 0)
    (step : ∀ i, 2*i + 2 < k → root i → root (i+1))
    (reflect : ∀ i j, i+j+1=k → root i → root j)
    (i : Nat) (hi : i < k) : root i := by
  have lower : ∀ j, 2*j < k → root j := by
    intro j
    induction j with
    | zero => exact fun _ => start
    | succ j ih =>
      intro hj
      exact step j (by omega) (ih (by omega))
  by_cases h : 2*i < k
  · exact lower i h
  · exact reflect (k-1-i) i (by omega) (lower _ (by omega))
#print axioms fill
end Chain68
