import Std

namespace FirstPath

-- FirstPath 231–270. Z has the target level. The predicate allowed selects source tests.
-- The forward map incorporates conjugation at the source. The candidate
-- test is the conjugate of its output, initially in an ambient space U.
theorem transposeOnto {Z U T K : Type} [Zero Z] [Zero U] [Zero K]
    (forward : Z → U) (test : U → T) (allowed : T → Prop)
    (back : T → Z) (pair : Z → Z → K) (mass : U → K)
    (imageCriterion : (∀ z, (∀ t, allowed t → pair z (back t) = 0) → z = 0) →
      ∀ z, ∃ t, allowed t ∧ back t = z)
    (level : ∀ z, allowed (test (forward z)))
    (swap : ∀ z, mass (forward z) = pair z (back (test (forward z))))
    (definite : ∀ u, mass u = 0 → u = 0)
    (injectiveAtZero : ∀ z, forward z = 0 → z = 0) :
    ∀ z, ∃ t, allowed t ∧ back t = z := by
  apply imageCriterion
  intro z orth
  apply injectiveAtZero
  apply definite
  rw [swap]
  exact orth _ (level z)

-- The identity forward map on one coordinate satisfies the transpose
-- identity, but allowing only the zero test loses the nonzero target.
theorem missingLevel :
    let forward : Nat → Nat := id
    let test : Nat → Nat := id
    let allowed := fun t : Nat => t = 0
    let back : Nat → Nat := id
    let pair := fun z w : Nat => z * w
    let mass := fun u : Nat => u * u
    ((∀ z, (∀ t, allowed t → pair z (back t) = 0) → z = 0) →
      ∀ z, ∃ t, allowed t ∧ back t = z) ∧
    (∀ z, mass (forward z) = pair z (back (test (forward z)))) ∧
    (∀ u, mass u = 0 → u = 0) ∧
    (∀ z, forward z = 0 → z = 0) ∧
    (¬ allowed (test (forward 1))) ∧
    ¬ (∀ z, ∃ t, allowed t ∧ back t = z) := by
  dsimp
  refine ⟨?_, fun _ => rfl, ?_, fun _ h => h, by decide, ?_⟩
  · intro h
    have bad := h 1 (by simp)
    contradiction
  · intro u hu
    exact (Nat.mul_eq_zero.mp hu).elim id id
  · intro h
    obtain ⟨t, ht, ht'⟩ := h 1
    omega

#print axioms transposeOnto
#print axioms missingLevel

end FirstPath
