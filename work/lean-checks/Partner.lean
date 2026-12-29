import Std

namespace Partner

-- Exchange/TheoremForPartners 686–735. A rational model for the nonempty case.
-- i ranges over characters. L and M model reciprocal L products, u and v
-- model squared moduli of the two scalars, and X models the squared modulus
-- of ξ. The product premise assumes the consequence of swapping the integrals
-- and cancelling the nonzero volume. No theta or analytic claim is checked.
theorem commonRatio {I : Type} (i₀ : I) (r L M u v : I → Rat) (B C X : Rat)
    (forward : ∀ i, B * u i = L i * r i)
    (reverse : ∀ i, C * v i = M i * r i)
    (reciprocal : ∀ i, L i * M i = 1)
    (product : ∀ i, u i * v i = X)
    (sign : ∀ i, 0 ≤ r i) (witness : r i₀ ≠ 0) :
    ∃ R : Rat, R ≠ 0 ∧ ∀ i, r i = R := by
  have square (i : I) : r i * r i = B * C * X := by
    calc
      _ = (L i * M i) * (r i * r i) := by rw [reciprocal, Rat.one_mul]
      _ = (L i * r i) * (M i * r i) := by grind
      _ = (B * u i) * (C * v i) := by rw [forward, reverse]
      _ = B * C * (u i * v i) := by grind
      _ = B * C * X := by rw [product]
  refine ⟨r i₀, witness, fun i => ?_⟩
  have equal := (square i).trans (square i₀).symm
  have strict {a b : Rat} (ha : 0 ≤ a) (hab : a < b) : a * a < b * b := by
    have hb : 0 < b := by grind
    have h₁ := Rat.mul_le_mul_of_nonneg_left (by show a ≤ b; grind) ha
    have h₂ := Rat.mul_lt_mul_of_pos_right hab hb
    grind
  have hi := sign i
  have h₀ := sign i₀
  by_cases h : r i < r i₀
  · have := strict hi h
    grind
  by_cases h' : r i₀ < r i
  · have := strict h₀ h'
    grind
  grind

-- Lines 729–735. Constant nonzero square alone cannot select the sign.
-- This tests just the last inference in isolation.
theorem oppositeSigns :
    let r := fun b : Bool => if b then (3 : Int) else -3
    (∀ i, r i * r i = 9) ∧ r true ≠ 0 ∧ ¬ (∃ R, ∀ i, r i = R) := by
  dsimp
  refine ⟨by decide, by decide, ?_⟩
  rintro ⟨R, h⟩
  exact (by decide : (-3 : Int) ≠ 3) ((h false).trans (h true).symm)

#print axioms commonRatio
#print axioms oppositeSigns
end Partner
