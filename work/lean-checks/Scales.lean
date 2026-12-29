import Std

/- A discrete model of Existence.lean 319–335 and 857–877. The natural
coordinates stand for log locations. Good is an abstract admissibility
predicate. The prime theorem and class group argument are not assumed proved
by this test. The final start may depend on all the preceding choices. -/
namespace Scales

theorem compatible_windows
    (W L m n q h : Nat) (Good : Nat → Prop)
    (start : (Nat → Nat) → Nat)
    (hw : 0 < W) (hwL : W ≤ L) (hm : 1 ≤ m)
    (hmTop : m ≤ W ^ n) (hq : q ≤ W ^ n) (hL : 24 * L ≤ W ^ 7)
    (hroom : (2 * h + 2) * W ≤ L)
    (windows : q ≤ W ^ (n + 7) → ∀ U, W ≤ U → U ≤ W ^ (n + 7) →
      ∃ p, Good p ∧ U ≤ p ∧ p ≤ U + W)
    (locate : ∀ g : Nat → Nat,
      (∀ i, i ≤ h → Good (g i) ∧ 10 * L ≤ g i ∧ g i ≤ 11 * L) →
      (∀ i j, i < j → j ≤ h → g i < g j) →
      m * L ≤ start g ∧ start g ≤ 24 * m * L) :
    ∃ g : Nat → Nat,
      (∀ i, i ≤ h → Good (g i) ∧ 10 * L ≤ g i ∧ g i ≤ 11 * L) ∧
      (∀ i j, i < j → j ≤ h → g i < g j) ∧
      ∃ p, Good p ∧ start g ≤ p ∧ p ≤ start g + W := by
  have top : 24 * m * L ≤ W ^ (n + 7) := by
    rw [Nat.pow_add, Nat.mul_comm 24 m, Nat.mul_assoc]
    exact Nat.mul_le_mul hmTop hL
  have qtop : q ≤ W ^ (n + 7) := by
    rw [Nat.pow_add]
    exact Nat.le_trans hq (Nat.le_mul_of_pos_right _ (Nat.pow_pos hw))
  have ml : L ≤ m * L := Nat.le_mul_of_pos_left L hm
  rw [Nat.mul_assoc 24 m L] at top
  let U (i : Nat) := 10 * L + 2 * i * W
  have room (i : Nat) (hi : i ≤ h) : U i + W ≤ 11 * L := by
    have less := Nat.mul_le_mul_right W (show 2 * i + 2 ≤ 2 * h + 2 by omega)
    have bound := Nat.le_trans less hroom
    rw [Nat.add_mul] at bound
    unfold U
    omega
  have avail (i : Nat) : ∃ p, Good p ∧ U (min i h) ≤ p ∧ p ≤ U (min i h) + W := by
    have hi := room (min i h) (Nat.min_le_right i h)
    apply windows qtop
    · unfold U
      omega
    · omega
  let g (i : Nat) := Classical.choose (avail i)
  have spec (i : Nat) (hi : i ≤ h) : Good (g i) ∧ U i ≤ g i ∧ g i ≤ U i + W := by
    have e : Good (g i) ∧ U (min i h) ≤ g i ∧ g i ≤ U (min i h) + W :=
      Classical.choose_spec (avail i)
    rw [Nat.min_eq_left hi] at e
    exact e
  have bounds (i : Nat) (hi : i ≤ h) : Good (g i) ∧ 10 * L ≤ g i ∧ g i ≤ 11 * L := by
    obtain ⟨good, lo, up⟩ := spec i hi
    exact ⟨good, Nat.le_trans (Nat.le_add_right _ _) lo, Nat.le_trans up (room i hi)⟩
  have strict (i j : Nat) (hij : i < j) (hj : j ≤ h) : g i < g j := by
    have up := (spec i (by omega)).2.2
    have lo := (spec j hj).2.1
    have gap := Nat.mul_le_mul_right W (show 2 * i + 2 ≤ 2 * j by omega)
    rw [Nat.add_mul] at gap
    unfold U at up lo
    omega
  obtain ⟨lower, upper⟩ := locate g bounds strict
  rw [Nat.mul_assoc 24 m L] at upper
  exact ⟨g, bounds, strict, windows qtop _ (by omega) (Nat.le_trans upper top)⟩

-- Spacing starts by only W permits a single witness at the shared endpoint.
theorem touching_windows (U W : Nat) (hw : 0 < W) :
    ∃ Good : Nat → Prop,
      (∃ p, Good p ∧ U ≤ p ∧ p ≤ U + W) ∧
      (∃ p, Good p ∧ U + W ≤ p ∧ p ≤ U + 2 * W) ∧
      ¬ ∃ p q, Good p ∧ Good q ∧ p ≠ q := by
  refine ⟨fun p => p = U + W, ⟨U + W, rfl, by omega, by omega⟩,
    ⟨U + W, rfl, by omega, by omega⟩, ?_⟩
  rintro ⟨p, q, hp, hq, hne⟩
  exact hne (hp.trans hq.symm)

#print axioms compatible_windows
#print axioms touching_windows

end Scales
