import Std

/- Chapter 202. TotalMass.lean 384–461, specialized to D = 1.
The source uses real radii R ≥ 1, right invariance and an ambient packing
bound. We test its power arithmetic on natural radii and use natural counts.
For the layer step, the analytic implication is an explicit input. Masses
and integrals in the last inequality can represent nonnegative rationals
with a common denominator. No measure theory or convergence is proved. -/
namespace HaarDecay

theorem coveringPower (n R count : Nat) (hR : 1 ≤ R)
    (packed : count ≤ (1 + 2 * R^2)^(2*n^2)) :
    count ≤ 3^(2*n^2) * R^(4*n^2) := by
  have hr : 1 ≤ R^2 := Nat.pow_pos hR
  have base : 1 + 2 * R^2 ≤ 3 * R^2 := by omega
  have h := Nat.le_trans packed (Nat.pow_le_pow_left base (2*n^2))
  rw [Nat.mul_pow, ← Nat.pow_mul, show 2 * (2*n^2) = 4*n^2 by omega] at h
  exact h

theorem layerMargins (n c : Nat) (hc : 8*n^2 < c) :
    4*n^2 < c ∧ c ≤ 3*(c - 4*n^2) ∧ 2*n^2 + 1 ≤ c := by
  omega

theorem constantBound (n c : Nat) (hc : 8*n^2 < c) :
    2^c * (3^(2*n^2) * 3) ≤ 16^c := by
  rw [← Nat.pow_succ]
  have h := Nat.pow_le_pow_right (by decide : 0 < 3) (layerMargins n c hc).2.2
  have k := Nat.mul_le_mul_left (2^c) h
  rw [← Nat.mul_pow] at k
  exact Nat.le_trans k (Nat.pow_le_pow_left (by decide : 2*3 ≤ 16) c)

theorem fromLayers (n c mass raw : Nat) (hc : 8*n^2 < c) (integrable : Prop)
    (layers : 4*n^2 < c → c ≤ 3*(c - 4*n^2) →
      integrable ∧ raw ≤ 3^(2*n^2) * 3 * mass) :
    integrable ∧ 2^c * raw ≤ 16^c * mass := by
  obtain ⟨growth, ratio, _⟩ := layerMargins n c hc
  obtain ⟨ok, bound⟩ := layers growth ratio
  have h := Nat.mul_le_mul_left (2^c) bound
  rw [← Nat.mul_assoc] at h
  exact ⟨ok, Nat.le_trans h (Nat.mul_le_mul_right mass (constantBound n c hc))⟩

-- Dropping the square on R fails even for the numerical packing premise.
theorem missingRadiusPower :
    81 ≤ (1+2*2^2)^(2*1^2) ∧ 3^(2*1^2) * 2^(2*1^2) < 81 := by decide

-- Merely beating the growth exponent need not give the factor 3.
theorem missingLayerMargin :
    4*1^2 < 5 ∧ ¬ 5 ≤ 3*(5-4*1^2) := by decide

-- The source cutoff is sufficient. These arithmetic tests also pass at 6.
theorem belowSourceCutoff :
    ¬ 8*1^2 < 6 ∧ 4*1^2 < 6 ∧ 6 ≤ 3*(6-4*1^2) ∧
    2^6 * (3^(2*1^2) * 3) ≤ 16^6 := by decide

#print axioms coveringPower
#print axioms layerMargins
#print axioms constantBound
#print axioms fromLayers
#print axioms missingRadiusPower
#print axioms missingLayerMargin
#print axioms belowSourceCutoff

end HaarDecay
