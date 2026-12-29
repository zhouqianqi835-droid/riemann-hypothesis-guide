import Std

/- Local/ArtinMap.lean, IsLocalArtin.exists_frob_of_isUniformiser.
   Only the algebraic correction after separation by characters is tested.
   Write the target additively. The required inertia image is −p(φ) − a.
   The source operation need not commute. -/
namespace ArtinLiftCheck

theorem correctLift {G A : Type} (mul : G → G → G)
    (add : A → A → A) (neg : A → A) (p : G → A)

    (cancel : ∀ x z, add x (add (neg x) z) = z)
    (doubleNeg : ∀ z, neg (neg z) = z)
    (mapMul : ∀ g h, p (mul g h) = add (p g) (p h))
    (frob inertia : G → Prop)
    (stable : ∀ g h, frob g → inertia h → frob (mul g h))
    (φ : G) (a : A) (hφ : frob φ)
    (image : ∃ t, inertia t ∧ p t = add (neg (p φ)) (neg a)) :
    ∃ g, frob g ∧ a = neg (p g) := by
  obtain ⟨t, ht, hpt⟩ := image
  refine ⟨mul φ t, stable φ t hφ ht, ?_⟩
  rw [mapMul, hpt, cancel, doubleNeg]

-- Identity projection on ℤ, arithmetic lifts odd, inertia even, φ = 1.
-- The proposed target 0 would need the missing correction −1.
theorem missingInertiaImage :
    (∀ g t : Int, g % 2 = 1 → t % 2 = 0 → (g+t) % 2 = 1) ∧
    (1 : Int) % 2 = 1 ∧
    (¬ ∃ t : Int, t % 2 = 0 ∧ t = -1 + -0) ∧
    (¬ ∃ g : Int, g % 2 = 1 ∧ 0 = -g) := by
  refine ⟨?_, rfl, ?_, ?_⟩
  · intro g t hg ht
    omega
  · rintro ⟨t, ht, h⟩
    omega
  · rintro ⟨g, hg, h⟩
    omega

#print axioms correctLift
#print axioms missingInertiaImage
end ArtinLiftCheck
