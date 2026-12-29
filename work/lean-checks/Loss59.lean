/- Moments 1187–1249. The additive error and its quantifier.
   Use integral units after clearing a common positive denominator.
   Projection loss and the input estimate are explicit assumptions. -/
namespace Loss59

theorem combine {U : Type} (dim before after : U → Nat) (unitErr : Nat)
    (near : ∀ u, dim u ≤ before u + unitErr)
    (loss : ∀ u, before u ≤ after u + 4 * unitErr) :
    ∀ u, dim u ≤ after u + 5 * unitErr := by
  intro u
  have := near u
  have := loss u
  omega

theorem kernelBound {U : Type} (dim after : U → Nat) (budget : Nat)
    (near : ∀ u, dim u ≤ after u + budget)
    (ker : U) (zero : after ker = 0) : dim ker ≤ budget := by
  have := near ker
  omega

-- Keep n coordinate axes and throw away one. A coordinate subspace
-- takes k kept axes and may include the lost axis. All such subspaces
-- satisfy the same additive bound, including the lost line.
def size (k : Nat) (lost : Bool) := k + (if lost then 1 else 0)
def retained (k : Nat) (_ : Bool) := k

theorem additive (k : Nat) (lost : Bool) :
    size k lost ≤ retained k lost + 1 := by
  cases lost <;> simp [size, retained]

theorem noUniformHalf :
    ¬ (∀ k lost, size k lost ≤ 2 * retained k lost) := by
  intro h
  have := h 0 true
  simp [size, retained] at this

#print axioms combine
#print axioms kernelBound
#print axioms additive
#print axioms noUniformHalf
end Loss59
