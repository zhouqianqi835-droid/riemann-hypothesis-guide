import Std

/- GeneralTheorem 337–365 and 427–445. Integer coordinates model only
the substitution identity. Costs are nonnegative integers in fixed units.
We assume the lifted points and the joint estimate for the substituted
tests. Neither p-adic roots nor the selection theorem are derived here. -/
namespace PowerCheck

def shift {d : Nat} (j : Nat) (y : Fin d → Int) : Fin d → Int :=
  fun u => (1 + y u) ^ j - 1

theorem common_powers {n d m a b ε : Nat}
    (cost : Fin n → (Fin d → Int) → Nat) (β : Fin n → Nat)
    (x : Fin n → Fin d → Int) (lift : Fin n × Fin m → Fin d → Int)
    (good : (Fin d → Int) → Prop)
    (base : ∀ i, cost i (x i) ≤ β i + a)
    (preimage : ∀ p, shift (p.2.val + 1) (lift p) = x p.1)
    (joint : ∃ z, good z ∧ ∀ p : Fin n × Fin m,
      let test := fun y => cost p.1 (shift (p.2.val + 1) y)
      test (fun u => z u - 1) ≤ test (lift p) + b)
    (budget : a + b ≤ ε) :
    ∃ z, good z ∧ ∀ i (j : Fin m),
      cost i (fun u => z u ^ (j.val + 1) - 1) ≤ β i + ε := by
  obtain ⟨z, hz, h⟩ := joint
  refine ⟨z, hz, fun i j => ?_⟩
  have heq : shift (j.val + 1) (fun u => z u - 1) =
      (fun u => z u ^ (j.val + 1) - 1) := by
    funext u
    unfold shift
    rw [show 1 + (z u - 1) = z u by omega]
  have htest := h (i, j)
  change cost i (shift (j.val + 1) _) ≤ cost i (shift (j.val + 1) (lift (i, j))) + b at htest
  rw [heq, preimage (i, j)] at htest
  have hb := base i
  simp only at htest
  omega

/- For candidates 2, 3 the test accepts shifted values 1, 8.
Exponent one needs 2 while exponent two needs 3. -/
def passes (z j : Fin 2) : Bool :=
  let t := (z.val + 2) ^ (j.val + 1) - 1
  t == 1 || t == 8

theorem separate_fails :
    (∀ j, ∃ z, passes z j = true) ∧ ¬ (∃ z, ∀ j, passes z j = true) := by
  decide

#print axioms common_powers
#print axioms separate_fails
end PowerCheck
