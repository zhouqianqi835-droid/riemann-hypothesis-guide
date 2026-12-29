/- FiniteFourier 161–199. A stabilizer with nontrivial
   character forces vanishing. Cancellation is an explicit input. -/
namespace Stabilizer67
theorem vanish {X G C : Type} (zero one : C) (mul : C → C → C)
    (unit : ∀ z, mul one z = z)
    (cancel : ∀ a b z, z ≠ zero → mul a z = mul b z → a = b)
    (act : X → G → X) (F : X → C) (weight : G → C)
    (shift : ∀ x g, mul (weight g) (F (act x g)) = F x)
    (x : X) (g : G) (fixes : act x g = x) (different : weight g ≠ one) :
    F x = zero := by
  apply Classical.byContradiction
  intro h
  apply different
  apply cancel _ _ (F x) h
  have e := shift x g
  rw [fixes] at e
  exact e.trans (unit _).symm

#print axioms vanish
end Stabilizer67
