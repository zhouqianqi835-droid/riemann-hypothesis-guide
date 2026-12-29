import Std

/- Independent integer models for SortedExponents.lean 365–375 and 402–419.
   The first abstracts the identities of D = U w - ξ(w) and U = U d seen by S.
   The second checks only the scalar arithmetic after the common factor cancels. -/
namespace Swap39

theorem extendFromKernel {V : Type} (l S : V → Int) (D U : V → V) (χ : Int)
    (image : ∀ z, l (D z) = 0)
    (commuteAfterS : ∀ z, S (D (U z)) = S (U (D z)))
    (eigenOnKernel : ∀ z, l z = 0 → S (U z) = χ * S z) (z : V) :
    (S ∘ D) (U z) = χ * (S ∘ D) z :=
  (commuteAfterS z).trans (eigenOnKernel (D z) (image z))

theorem forcedRatio (q a b : Int) (eqn : q * a = q * b + (q - 1) * a) :
    a = q * b := by
  rw [Int.sub_mul, Int.one_mul] at eqn
  omega

theorem freeCorrection :
    ∃ q a b c : Int, q > 1 ∧ 0 < a ∧ a < b ∧
      q * a = q * b + (q - 1) * c ∧ a ≠ q * b :=
  ⟨2, 1, 2, -2, by decide⟩

#print axioms extendFromKernel
#print axioms forcedRatio
#print axioms freeCorrection
end Swap39
