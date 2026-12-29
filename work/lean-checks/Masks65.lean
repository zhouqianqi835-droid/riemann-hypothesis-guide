/- Grading 354–366, ConstantTerm 581–602. The entries used by the
   shared Fourier coefficient are visible in both quotients. -/
namespace Masks65

theorem shared (a b : Int) :
    max 0 b < a ↔ 0 < a ∧ b < a := by omega

theorem visible (a b d : Int) (bound : d ≤ max b 0)
    (pos : 0 < a) (lower : b < a) : d < a := by omega

theorem remaining (a b : Int) (neg : b < a)
    (outside : ¬ (0 < a ∧ b < a)) : a ≤ 0 ∧ 0 < -b := by omega

#print axioms shared
#print axioms visible
#print axioms remaining
end Masks65
