import Init

/-!
# Squared cut error

New/Spanning/Bessel/CutTailBound.lean 289–321, used at 461.
Model integration by a finite sum with counting measure. Each sample
records the error norm and the value of the majorant in natural units.
The weighted pointwise gain is an input. The calculation clears inverse
powers and checks the exact exponent threshold. It does not establish the
gain from the cutoff, or the analytic or group theoretic hypotheses.
-/

namespace Tail54

def budget (r f : Nat) : Prop :=
  400 * r ^ 2 + 2 * (r ^ 3 * f) ≤ 6 * (r ^ 3 * f)

theorem budget_iff (r f : Nat) (hr : 0 < r) :
    budget r f ↔ 100 ≤ r * f := by
  have cube : r ^ 3 * f = r ^ 2 * (r * f) := by
    rw [Nat.pow_succ, Nat.mul_assoc]
  have pos : 0 < r ^ 2 := Nat.pow_pos hr
  have split : 400 * r ^ 2 = 4 * (r ^ 2 * 100) := by
    rw [Nat.mul_comm (r ^ 2) 100, ← Nat.mul_assoc]
  unfold budget
  have cancel : r ^ 2 * 100 ≤ r ^ 2 * (r * f) ↔ 100 ≤ r * f := Nat.mul_le_mul_left_iff pos
  rw [cube, split, ← cancel]
  omega

def total (g : Nat → Nat → Nat) : List (Nat × Nat) → Nat
  | [] => 0
  | (e, w) :: xs => g e w + total g xs

theorem square_gain (xs : List (Nat × Nat)) (a G : Nat)
    (h : ∀ p ∈ xs, G * p.1 ≤ p.2 ∧ p.2 ≤ a) :
    G ^ 2 * total (fun e _ => e ^ 2) xs ≤ a * total (fun _ w => w) xs := by
  induction xs with
  | nil => simp [total]
  | cons p xs ih =>
    obtain ⟨e, w⟩ := p
    obtain ⟨gain, cap⟩ := h (e, w) (by simp)
    rw [total, total, Nat.mul_add, Nat.mul_add, ← Nat.mul_pow, Nat.pow_two]
    exact Nat.add_le_add (Nat.mul_le_mul (Nat.le_trans gain cap) gain)
      (ih fun p hp => h p (List.mem_cons_of_mem _ hp))

theorem tail (xs : List (Nat × Nat)) (a b r f d : Nat)
    (hb : 2 ≤ b) (hr : 100 ≤ r) (hf : 0 < f)
    (h : ∀ p ∈ xs, b ^ (3 * (r ^ 3 * f)) * p.1 ≤ p.2 ∧ p.2 ≤ a)
    (mass : a * total (fun _ w => w) xs ≤ b ^ (400 * r ^ 2) * d) :
    b ^ (2 * (r ^ 3 * f)) * total (fun e _ => e ^ 2) xs ≤ d := by
  have exp := (budget_iff r f (by omega)).mpr (Nat.le_trans hr (Nat.le_mul_of_pos_right _ hf))
  have gain := Nat.le_trans (square_gain xs a _ h) mass
  rw [← Nat.pow_mul, Nat.mul_right_comm 3 _ 2] at gain
  have bpos : 0 < b := by omega
  have positive : 0 < b ^ (400 * r ^ 2) := Nat.pow_pos bpos
  apply (Nat.mul_le_mul_left_iff positive).mp
  rw [← Nat.mul_assoc, ← Nat.pow_add]
  exact Nat.le_trans (Nat.mul_le_mul_right _ (Nat.pow_le_pow_right bpos exp)) gain

/-- The rank bound cannot simply be removed from this exponent argument.
The example concerns only the arithmetic step. -/
theorem boundary : budget 100 1 ∧ ¬ budget 99 1 ∧ ¬ budget 100 0 := by
  unfold budget
  decide

#print axioms budget_iff
#print axioms square_gain
#print axioms tail
#print axioms boundary

end Tail54
