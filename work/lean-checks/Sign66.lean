/- FiniteMultiplier 58–140 and FiniteCocycle 355–396.
   Check the integer obstruction after algebraic integrality. -/
namespace Sign66

theorem power (z : Int) (hz : z % 4 = 1) (n : Nat) : z^n % 4 = 1 := by
  induction n with
  | zero => rw [Int.pow_zero]; decide
  | succ n ih =>
    rw [Int.pow_succ, Int.mul_emod, ih, hz]
    decide

theorem impossible (z : Int) (hz : z % 4 = 1) (a b : Nat) :
    (z^a + z^b) % 4 ≠ 0 := by
  rw [Int.add_emod, power z hz a, power z hz b]
  decide

#print axioms power
#print axioms impossible
end Sign66
