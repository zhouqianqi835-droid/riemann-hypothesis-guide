import Std

/- ProductsSpan.lean 855–907 and ThetaKernelEstimates.lean 981–1050.
   Model B = b ^ nStar and X = ‖F₀ 1‖ by rationals. The isolation bound
   uses the same X at every peak. Clear its positive denominator B ^ 19.
   Existence of peaks, approximation, transfer of vanishing to linear
   combinations and analytic isolation are hypotheses below. -/

private theorem square_le_power (B : Rat) (hb : 10 < B) (k : Nat) :
    B ^ 2 ≤ B ^ (2 + k) := by
  induction k with
  | zero => exact Rat.le_refl
  | succ k ih =>
    have step := Rat.mul_le_mul_of_nonneg_left (show (1 : Rat) ≤ B by grind)
      (Rat.pow_nonneg (n := 2 + k) (show 0 ≤ B by grind))
    rw [Rat.mul_one] at step
    rw [← Nat.add_assoc, Rat.pow_succ B (2 + k)]
    exact Rat.le_trans ih step

theorem peakContraction (B X : Rat) (hb : 10 < B) (hx : 0 < X) :
    (4 * B + 1) * 2 * X < B ^ 19 * X := by
  have lower := Rat.mul_lt_mul_of_pos_right hb (show 0 < B by grind)
  have strict : (4 * B + 1) * 2 < B ^ 2 := by
    rw [Rat.pow_succ, Rat.pow_one]
    grind
  have high : B ^ 2 ≤ B ^ 19 := square_le_power B hb 17
  exact Rat.mul_lt_mul_of_pos_right (by grind) hx

theorem peakDetection {Point Test : Type} (peak : Point → Prop)
    (close orth : Point → Test → Prop) (zero blind : Prop)
    (B X : Rat) (hb : 10 < B) (hx : 0 < X)
    (existsPeak : ¬ zero → ∃ p, peak p)
    (approximation : ∀ p, peak p → ∃ k, close p k)
    (transfer : blind → ∀ p k, orth p k)
    (isolation : (∃ p, peak p) →
      (∀ p, peak p → ∃ k, close p k ∧ orth p k) →
      B ^ 19 * X ≤ (4 * B + 1) * 2 * X) :
    blind → zero := by
  intro h
  apply Classical.byContradiction
  intro nz
  apply Rat.not_le.mpr (peakContraction B X hb hx)
  apply isolation (existsPeak nz)
  intro p hp
  obtain ⟨k, hk⟩ := approximation p hp
  exact ⟨k, hk, transfer h p k⟩

/- Two peaks with one test. All tests are orthogonal, but only the first
   peak admits approximation. The conditional bound can still hold even
   though there is a peak and the strict contraction holds. -/
theorem onePeakInsufficient :
    ∃ peak : Bool → Prop, ∃ close orth : Bool → Unit → Prop,
      (∀ p k, orth p k) ∧
      (∃ p, peak p ∧ ∃ k, close p k) ∧
      ((∀ p, peak p → ∃ k, close p k ∧ orth p k) →
        (11 : Rat) ^ 19 * 1 ≤ (4 * 11 + 1) * 2 * 1) := by
  refine ⟨fun _ => True, fun p _ => p = false, fun _ _ => True,
    fun _ _ => trivial, ⟨false, trivial, (), rfl⟩, ?_⟩
  intro h
  obtain ⟨_, bad, _⟩ := h true trivial
  cases bad

/- With X = 0 the alleged contradiction disappears even at B = 11.
   With only one power of B saved it disappears even at X = 1. -/
theorem zeroReference : (11 : Rat) ^ 19 * 0 ≤ (4 * 11 + 1) * 2 * 0 := by grind
theorem onePowerInsufficient : (11 : Rat) ^ 1 * 1 ≤ (4 * 11 + 1) * 2 * 1 := by grind

#print axioms peakContraction
#print axioms peakDetection
#print axioms onePeakInsufficient
#print axioms zeroReference
#print axioms onePowerInsufficient
