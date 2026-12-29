import Std

/- MultiplicativeNorm.lean 455–460 and 558–570.
   The supremum estimate is an input. Replace sqrt T by b and ρS by error.
   Assume the order split, the square comparison and strict error reduction
   when b < S. This checks only the last inference, without theta theory. -/
namespace Norm46

theorem closeBound {α : Type} [LE α] [LT α] [Max α] [Mul α]
    (s b err t : α)
    (split : s ≤ b ∨ b < s)
    (square : s ≤ b → s * s ≤ t)
    (below : b < s → err < s)
    (maxStrict : b < s → err < s → ¬ s ≤ max b err)
    (bound : s ≤ max b err) : s * s ≤ t := by
  cases split with
  | inl h => exact square h
  | inr h => exact False.elim (maxStrict h (below h) bound)

theorem naturalCase (s b err : Nat)
    (below : b < s → err < s)
    (bound : s ≤ max b err) : s * s ≤ b * b := by
  apply closeBound s b err (b * b) (by omega)
    (fun h => Nat.mul_le_mul h h) below _ bound
  omega

-- At factor one, sizes 2 and 0 exchanged by the shift give product zero.
def size (x : Bool) : Nat := if x then 2 else 0

theorem equalityFails :
    (∀ x, size x * size (!x) = 0) ∧
    (∀ x, size x ≤ max (size (!x)) (1 * 2)) ∧
    (1 * 2 ≤ 2) ∧ (2 ≤ max 0 (1 * 2)) ∧ ¬ 2 * 2 ≤ (0 : Nat) := by
  decide

#print axioms closeBound
#print axioms naturalCase
#print axioms equalityFails
end Norm46
