import Std

namespace Height

-- LiftVolumeHeight.lean, lines 768–779, specialized to positive integral data.
-- Write the Hecke ratio as a/b. Clearing denominators gives the second identity.
-- Compare the two volumes without division, keeping the dimension exponent.
theorem volume_le_iff_compression_le
    {Z₀ Z Δ₀ Δ C a b d : Nat}
    (hZ : 0 < Z) (hΔ₀ : 0 < Δ₀) (ha : 0 < a)
    (hu : Z₀ * Δ₀ = C) (ht : Z * Δ * b ^ d = C * a ^ d) :
    Z₀ ≤ Z ↔ Δ * b ^ d ≤ Δ₀ * a ^ d := by
  have hp : 0 < Δ₀ * a ^ d := Nat.mul_pos hΔ₀ (Nat.pow_pos ha)
  have hc : Z₀ * (Δ₀ * a ^ d) = Z * (Δ * b ^ d) := by
    rw [← Nat.mul_assoc, hu, ← ht, Nat.mul_assoc]
  constructor
  · intro h
    apply Nat.le_of_mul_le_mul_left _ hZ
    rw [← hc]
    exact Nat.mul_le_mul_right _ h
  · intro h
    apply Nat.le_of_mul_le_mul_right _ hp
    rw [hc]
    exact Nat.mul_le_mul_left _ h

-- At dimension two, Z₀=3 and Z=4 give a true volume inequality.
-- Using just the first power of the ratio 2/1 would reject it.
theorem dropping_dimension_can_reverse_comparison :
    ∃ Z₀ Z Δ₀ Δ C a b d : Nat,
      0 < Z₀ ∧ 0 < Z ∧ 0 < Δ₀ ∧ 0 < Δ ∧ 0 < a ∧ 0 < b ∧ d = 2 ∧
      Z₀ * Δ₀ = C ∧ Z * Δ * b ^ d = C * a ^ d ∧
      Z₀ < Z ∧ Δ * b ^ d < Δ₀ * a ^ d ∧ Δ₀ * a < Δ * b := by
  exact ⟨3, 4, 1, 3, 3, 2, 1, 2, by decide⟩

#print axioms volume_le_iff_compression_le
#print axioms dropping_dimension_can_reverse_comparison

end Height
