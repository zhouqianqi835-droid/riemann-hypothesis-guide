import Std

/-!
# Isolating a leading row term after column substitution

Lib/GLn/SchurModule/MinorBasis.lean 394–410. The substitution records
the sum of adjacent exponents in both positions. A colliding exponent n
distinct from γ with n i ≤ γ i must be larger in highest-index-first order.
This implication needs no finite-support assumption. The order witness
below makes sense for arbitrary sequences without asserting a total order
on them. This checks the combinatorics, not the polynomial argument.
-/

namespace Minor51

def merge (i : Nat) (u : Nat → Nat) (a : Nat) : Nat :=
  (if i + 1 = a then u i else 0) + ((if i = a then u (i+1) else 0) + u a)

def below (u v : Nat → Nat) : Prop :=
  ∃ j, u j < v j ∧ ∀ a > j, u a = v a

theorem collision {i : Nat} {n γ : Nat → Nat}
    (same : merge i n = merge i γ) (bound : n i ≤ γ i) (distinct : n ≠ γ) :
    below γ n := by
  have total : n (i+1) + n i = γ (i+1) + γ i := by
    simpa [merge] using congrFun same i
  have off (a : Nat) (ha : i ≠ a) (hb : i+1 ≠ a) : n a = γ a := by
    simpa [merge, ha, hb] using congrFun same a
  have strict : γ (i+1) < n (i+1) := by
    apply Nat.lt_of_not_ge
    intro rev
    apply distinct
    funext a
    by_cases ha : i = a
    · subst a
      omega
    by_cases hb : i + 1 = a
    · subst a
      omega
    exact off a ha hb
  exact ⟨i+1, strict, fun a ha => (off a (by omega) (by omega)).symm⟩

def spike (k a : Nat) : Nat := if k = a then 1 else 0

theorem bound_matters :
    merge 0 (spike 0) = merge 0 (spike 1) ∧ spike 0 ≠ spike 1 ∧
    ¬ below (spike 1) (spike 0) := by
  refine ⟨?_, ?_, ?_⟩
  · funext a
    simp [merge, spike]
    omega
  · intro h
    have h0 := congrFun h 0
    simp [spike] at h0
  · rintro ⟨j, lt, above⟩
    by_cases h : j = 0
    · subst j
      have h1 := above 1 (by decide)
      simp [spike] at h1
    · simp [spike, Ne.symm h] at lt

#print axioms collision
#print axioms bound_matters

end Minor51
