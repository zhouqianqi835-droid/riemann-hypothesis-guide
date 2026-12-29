import Std

/-!
# Checking the exponent of a twist

Lib/PadicComparison/HodgeTate/GaloisWeight.lean, lines 79–106, 209–221 and 236–265.
Model nonzero factors in an infinite cyclic group by integer exponents.
Here g is the exponent of χ(g), m records the old μ factor, and x the
argument. The square for the first component forces a compensating scale
s on the module. Each contraction contributes one such scale.

This checks the orientation and iteration under those assumptions. It
does not construct the thickening, the character, or the Ext comparison.
-/

namespace Weight49

def commutes (m g s : Int) : Prop :=
  ∀ x : Int, m + x = (m + g) + (s + x)

theorem inverse_scale (m g s : Int) : commutes m g s ↔ s = -g := by
  constructor
  · intro eq
    have := eq 0
    omega
  · intro eq x
    omega

def contracted (s x : Int) : Nat → Int
  | 0 => x
  | h + 1 => s + contracted s x h

theorem twist_weight (m g s x : Int) (h : Nat) (square : commutes m g s) :
    contracted s x h = x - (h : Int) * g := by
  have scale := (inverse_scale m g s).mp square
  induction h with
  | zero => simp [contracted]
  | succ h ih =>
    rw [contracted, ih, Int.natCast_succ, Int.add_mul, Int.one_mul]
    omega

theorem forward_sign_fails :
    commutes 3 1 (-1) ∧ ¬ commutes 3 1 1 ∧
    contracted (-1) 0 2 = -2 ∧ contracted (-1) 0 2 ≠ 2 := by
  rw [inverse_scale, inverse_scale]
  decide

#print axioms inverse_scale
#print axioms twist_weight
#print axioms forward_sign_fails

end Weight49
