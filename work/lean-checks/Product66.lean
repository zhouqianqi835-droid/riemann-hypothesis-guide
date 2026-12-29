/- ThetaInvariance 574–630. Find the auxiliary vector before
   cancelling. No claim that every product is nonzero is needed. -/
namespace Product66

theorem descend {X Y S : Type} (zero : S) (mul : S → S → S)
    (ann : ∀ s, mul zero s = zero)
    (cancel : ∀ a b c, a ≠ zero → mul a b = mul a c → b = c)
    (F : X → Y → S) (theta : X → S) (g : X → X)
    (split : ∀ x y, F (g x) y = F x y)
    (line : ∀ y, ∃ a, ∀ x, F x y = mul a (theta x))
    (witness : ∃ x y, F x y ≠ zero) : ∀ x, theta (g x) = theta x := by
  obtain ⟨x₀, y, h⟩ := witness
  obtain ⟨a, ha⟩ := line y
  have nz : a ≠ zero := by
    intro e
    apply h
    rw [ha, e, ann]
  intro x
  apply cancel a _ _ nz
  rw [← ha, ← ha, split]

#print axioms descend
end Product66
