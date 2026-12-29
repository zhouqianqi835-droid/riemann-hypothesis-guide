import Std

/- LargeSideConstantTerm.lean 273–358 and 520–524, FiniteTateIntegral.lean 128–140.
   Integer model of the step from full Poisson equality to the two Tate sums.
   Each list stands for contributions at nonzero indices, possibly signed.
   Assume the full equality after Levi translation with a common nonzero
   factor, and assume the finite factor kills each value at zero. The
   ordinary side has one more power of the module d. No convergence,
   character identity or Poisson formula is proved by this model. -/
namespace LineTerms

def full (zeroAt : Int) (terms : List Int) : Int := zeroAt + terms.sum

theorem remove_zero_terms (d common : Int) (hc : common ≠ 0)
    (a b : List Int) (a₀ b₀ fa fb ka kb : Int)
    (poisson : common * (full a₀ a * d) = common * full b₀ b)
    (ordinary : a₀ = fa * ka) (dual : b₀ = fb * kb)
    (ha : fa = 0) (hb : fb = 0) :
    a.sum * d = b.sum := by
  have hz : common * (full a₀ a * d - full b₀ b) = 0 := by
    rw [Int.mul_sub, poisson, Int.sub_self]
  have h : full a₀ a * d = full b₀ b := by
    have := (Int.mul_eq_zero.mp hz).resolve_left hc
    omega
  simpa [full, ordinary, dual, ha, hb] using h

/- For d>0 and x≥1 cross multiplication in A d^(1−x) = B (1/d)^x
   gives the polynomial identity below, which also holds for arbitrary d. -/
theorem reflected_power (d : Int) (a b : List Int)
    (hs : a.sum * d = b.sum) (x : Nat) (hx : 1 ≤ x) :
    a.sum * d ^ x = b.sum * d ^ (x - 1) ∧
    (1 : Int) - x + x = 1 := by
  constructor
  · obtain ⟨n, rfl⟩ : ∃ n, x = n + 1 := ⟨x - 1, by omega⟩
    rw [Int.pow_succ, ← hs, Int.mul_comm (d ^ n), ← Int.mul_assoc]
    rfl
  · omega

/- Keeping either single zero contribution spoils the uncorrected identity. -/
theorem lost_correction :
    full 0 [3] * 2 = full 1 [5] ∧ (3 : Int) * 2 ≠ 5 ∧
    full 1 [3] * 2 = full 0 [8] ∧ (3 : Int) * 2 ≠ 8 := by
  decide

#print axioms remove_zero_terms
#print axioms reflected_power
#print axioms lost_correction

end LineTerms
