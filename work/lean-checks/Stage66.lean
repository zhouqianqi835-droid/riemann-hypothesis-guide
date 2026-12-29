/- UnfoldingStages 1152–1168. An exceptional odd remaining length
   forces exactly the even-stage index used by ramification. -/
namespace Stage66

theorem index (r k : Nat) (hk : k + 1 ≤ 2*r+1)
    (h : ∃ n, 2*r+1-(k+1) = 2*n+1) :
    ∃ j, k = 2*j+1 ∧ j < r := by
  obtain ⟨n, hn⟩ := h
  exact ⟨k/2, by omega⟩

theorem bounds (B split nonzero : Prop)
    (alt : B ∨ split) (kill : split → ¬ nonzero) (value : nonzero) : B :=
  alt.resolve_right (fun h => kill h value)

#print axioms index
#print axioms bounds
end Stage66
