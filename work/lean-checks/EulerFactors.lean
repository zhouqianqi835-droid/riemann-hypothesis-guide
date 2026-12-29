import Std

/- EulerProduct 271–298 and ContinuationAtOne 815–834.
   Finite rational model at one. Each list entry stands for a local
   norm q and a real rational coefficient a. Assume both erasure
   identities and the relation F = G L_T at a comparison point.
   The argument tests the algebra only. It does not prove analyticity,
   convergence, or identify any value with a right limit. -/
namespace EulerFactors

def correction : List (Rat × Rat) → Rat
  | [] => 1
  | (q, a) :: xs => (1 - a / q) * correction xs

def admissible (xs : List (Rat × Rat)) : Prop :=
  ∀ p ∈ xs, 1 < p.1 ∧ -1 ≤ p.2 ∧ p.2 ≤ 1

theorem correction_pos (xs : List (Rat × Rat)) (h : admissible xs) :
    0 < correction xs := by
  induction xs with
  | nil => decide
  | cons p xs ih =>
    obtain ⟨q,a⟩ := p
    have hp : 1 < q ∧ -1 ≤ a ∧ a ≤ 1 := h (q,a) (by simp)
    have hq : 0 < q := by grind
    have ht : admissible xs := fun x hx => h x (by simp [hx])
    have hstep : 0 < 1 - a / q := by
      have hdiv : a / q < 1 := by
        rw [Rat.div_lt_iff hq]
        grind
      grind
    exact Rat.mul_pos hstep (ih ht)

theorem switch (S T : List (Rat × Rat)) (hs : admissible S) (ht : admissible T)
    (E LS LT F G : Rat) (hg : G ≠ 0)
    (es : LS = E * correction S) (et : LT = E * correction T)
    (fact : F = G * LT) :
    F * correction S / (G * correction T) = LS ∧
      (LS = 0 ↔ LT = 0) := by
  have sp := correction_pos S hs
  have tp := correction_pos T ht
  have den : G * correction T ≠ 0 := by grind
  constructor
  · grind
  · grind

-- Omitting the denominator at q = 2, a = 1 multiplies by 1/2.
-- Inverting this correction would give 4 in place of 1.
theorem reversed_ratio :
    let S : List (Rat × Rat) := [(2,1)]
    let T : List (Rat × Rat) := []
    2 * correction S / correction T = 1 ∧
    2 * correction T / correction S = 4 := by decide +kernel

-- Without the coefficient bound the finite correction can vanish.
theorem singular :
    let T : List (Rat × Rat) := [(2,2)]
    correction T = 0 ∧ 1 * correction T = 3 * correction T ∧
      1 * correction [] ≠ 3 * correction [] := by decide +kernel

#print axioms correction_pos
#print axioms switch
#print axioms reversed_ratio
#print axioms singular
end EulerFactors
