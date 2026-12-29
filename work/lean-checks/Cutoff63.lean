/- SeriesPeriod 309–352. A two-point version of shifting the quotient.
   Simultaneously flipping both arguments fixes the integrand. -/
namespace Cutoff63
theorem swap (a b c d p q : Int) (diag : a=d) (offDiag : b=c) :
    p*(a+b)+q*(c+d) = p*(a+c)+q*(b+d) ∧ a+b=c+d := by
  subst c
  subst d
  exact ⟨rfl, Int.add_comm _ _⟩

theorem failsWithoutInvariance :
    (1: Int)*(1+2)+0*(3+4) ≠ 1*(1+3)+0*(2+4) := by decide

#print axioms swap
#print axioms failsWithoutInvariance
end Cutoff63
