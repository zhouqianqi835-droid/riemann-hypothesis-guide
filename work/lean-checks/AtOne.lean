import Std

/- ContinuationAtOne.lean 869–949. For a rational unit z = (x + iy)/d
   clear the positive denominator d² in the local inequality. The endpoint
   argument takes analytic factorization, right continuity and comparison
   of prime densities as premises. No convergence or density theorem is
   verified here. -/
namespace AtOne

def Local (d x y : Int) : Prop :=
  -3 * (d*d) ≤ 4*d*x + (x*x - y*y)

theorem local_bound (d x y : Int) (unit : x*x + y*y = d*d) :
    Local d x y := by
  have id : 3*(d*d) + 4*d*x + (x*x - y*y) = 2*((x+d)*(x+d)) := by
    rw [show y*y = d*d - x*x by omega]
    grind
  have pos : 0 ≤ (x+d)*(x+d) := by
    by_cases h : 0 ≤ x+d
    · exact Int.mul_nonneg h h
    · exact Int.mul_nonneg_of_nonpos_of_nonpos (by omega) (by omega)
  unfold Local
  omega

/- I indexes the primes retained in the comparison. The two signed means
   are −m and −n by the analytic order argument for ψ and ψ².
   At order zero, equality with the right limit identifies the endpoint
   with the nonzero analytic factor. -/
theorem endpoint {I V : Type} [Zero V] (d x y : I → Int)
    (unit : ∀ i, x i * x i + y i * y i = d i * d i)
    (m n : Nat) (value factor : V)
    (compare : (∀ i, Local (d i) (x i) (y i)) →
      -3 ≤ 4 * (-(m : Int)) + (-(n : Int)))
    (limit : m = 0 → value = factor) (ne : factor ≠ 0) :
    m = 0 ∧ value ≠ 0 := by
  have bound := compare fun i => local_bound _ _ _ (unit i)
  have zero : m = 0 := by omega
  exact ⟨zero, (limit zero).symm ▸ ne⟩

/- If the square has mean +1, the constant sample z = −1 saturates
   the same bound with first mean −1. A first order zero remains
   compatible with the inequality. This is only an arithmetic model. -/
theorem square_mean_example :
    Local 1 (-1) 0 ∧ 4 * (-1 : Int) + 1 = -3 ∧
    (∃ m : Nat, m ≠ 0 ∧ -3 ≤ 4 * (-(m : Int)) + 1) := by
  exact ⟨by unfold Local; decide, by decide, 1, by decide, by decide⟩

#print axioms local_bound
#print axioms endpoint
#print axioms square_mean_example
end AtOne
