import Std

/-!
# One twist for two finite families

Model FitTwistsExist 391–403 and 482–512. Index j denotes power j+1.
Rows are indexed by a lift and an eigensystem. Each line already has
an associated lift. The joint twisting theorem is an explicit premise.
This checks the order of choices and the diagonal specialization only.
-/

namespace TwistFamily

abbrev Index (m a b : Nat) := (Fin m × Fin a) ⊕ Fin b

theorem diagonal {m a b : Nat} {X : Type} (power : X → Nat → X)
    (liftOf : Fin b → Fin m)
    (R : Index m a b → Type)
    (eligible : ∀ i, R i → Prop)
    (short : ∀ i, R i → X → Prop)
    (good : X → Prop)
    (supply : ∀ i, ∃ r, eligible i r)
    (joint : ∀ r : ∀ i, R i, (∀ i, eligible i (r i)) →
      ∃ τ, ∀ j : Fin m, good (power τ (j.val + 1)) ∧
        ∀ i, short i (r i) (power τ (j.val + 1))) :
    ∃ τ, ∀ j : Fin m, good (power τ (j.val + 1)) ∧
      (∀ q : Fin a, ∃ r, eligible (.inl (j, q)) r ∧
        short (.inl (j, q)) r (power τ (j.val + 1))) ∧
      (∀ p : Fin b, liftOf p = j → ∃ r, eligible (.inr p) r ∧
        short (.inr p) r (power τ (j.val + 1))) := by
  let r := fun i => Classical.choose (supply i)
  have hr : ∀ i, eligible i (r i) := fun i => Classical.choose_spec (supply i)
  obtain ⟨τ, hτ⟩ := joint r hr
  refine ⟨τ, fun j => ?_⟩
  obtain ⟨hg, hs⟩ := hτ j
  exact ⟨hg, fun q => ⟨_, hr (.inl (j, q)), hs (.inl (j, q))⟩,
    fun p _ => ⟨_, hr (.inr p), hs (.inr p)⟩⟩

/-- In the cyclic group of order three written additively, require
the first and second powers to have exponent one. The first needs
seed one and the second needs seed two. -/
def passes (τ : Fin 3) (j : Fin 2) : Bool :=
  (τ.val * (j.val + 1)) % 3 == 1

theorem separateFails :
    (∀ j : Fin 2, ∃ τ : Fin 3, passes τ j = true) ∧
    ¬ (∃ τ : Fin 3, ∀ j : Fin 2, passes τ j = true) := by
  decide

#print axioms diagonal
#print axioms separateFails

end TwistFamily
