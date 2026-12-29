/- SemilocalDensityBounds 103–165. Accounting for exponents
   after squaring. The two analytic bounds are separate inputs. -/
namespace Density68
theorem enough (n mu : Nat) (rank : 2 * mu + 1 ≤ n) :
    ∃ spare : Nat, n = 2 * mu + 1 + spare := by
  exact ⟨n - (2 * mu + 1), by omega⟩

theorem boundary (mu : Nat) : ¬ (2 * mu + 1 ≤ 2 * mu) := by omega
#print axioms enough
#print axioms boundary
end Density68
