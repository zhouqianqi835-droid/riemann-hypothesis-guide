import Std

/-!
CrystallineFrobenius.lean 94–112, 245–259.
Write valuations additively. Each predicate represents the finite valuations
attained by nonzero images from one ideal. Zero images are automatically
divisible. A product has valuation equal to the sum for each choice.
The model uses natural values and does not construct a valuation ring.
-/

namespace Frobenius50

inductive Attains : List (Nat → Prop) → Nat → Prop
  | nil : Attains [] 0
  | cons {P : Nat → Prop} {L : List (Nat → Prop)} {x n : Nat} :
      P x → Attains L n → Attains (P :: L) (x + n)

def Good (d : Nat) (P : Nat → Prop) : Prop := ∀ n, P n → d ≤ n

theorem bad_product (L : List (Nat → Prop)) (d : Nat)
    (bad : ∀ P ∈ L, ¬ Good d P) :
    ∃ n, Attains L n ∧ n ≤ L.length * d := by
  induction L with
  | nil => exact ⟨0, .nil, by simp⟩
  | cons P L ih =>
    have h : ∃ x, P x ∧ x < d := by
      apply Classical.byContradiction
      intro no
      exact bad P (by simp) (fun x hx => Nat.le_of_not_lt fun lt => no ⟨x, hx, lt⟩)
    obtain ⟨x, hx, lt⟩ := h
    obtain ⟨n, hn, le⟩ := ih (fun Q mem => bad Q (List.mem_cons_of_mem _ mem))
    refine ⟨x + n, .cons hx hn, ?_⟩
    rw [List.length_cons, Nat.succ_mul]
    omega

theorem uniform_factor (L : List (Nat → Prop)) (d : Nat) (positive : 0 < d)
    (high : ∀ n, Attains L n → (L.length + 1) * d ≤ n) :
    ∃ P ∈ L, Good d P := by
  apply Classical.byContradiction
  intro none
  obtain ⟨n, hn, le⟩ := bad_product L d (fun P mem good => none ⟨P, mem, good⟩)
  have h := high n hn
  rw [Nat.succ_mul] at h
  omega

-- In a product of two valuation rings one cannot choose the same
-- ideal on both cells. Model the two principal ideals by lower bounds.
def Above (a b : Nat × Nat) : Prop := b.1 ≤ a.1 ∧ b.2 ≤ a.2

theorem incomparable :
    (∀ a b : Nat × Nat, Above a (3, 0) → Above b (0, 3) →
      Above (a.1 + b.1, a.2 + b.2) (3, 3)) ∧
    ¬ Above (3, 0) (1, 1) ∧ ¬ Above (0, 3) (1, 1) := by
  refine ⟨?_, by simp [Above], by simp [Above]⟩
  intro a b ha hb
  simp only [Above] at *
  omega

#print axioms bad_product
#print axioms uniform_factor
#print axioms incomparable

end Frobenius50
