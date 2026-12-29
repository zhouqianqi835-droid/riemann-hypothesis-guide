import Std

/- Two lifts in NormOfChain.lean 352–408. Model the positive scalar
   identities by natural numbers after the determinant step. R and S are
   the two series determinants, q the common twist factor. This checks
   the algebra only. No analytic or representation hypothesis is proved. -/
namespace Chain

def single (d A q R : Nat) := (A * q) ^ d * R
def volume (d c q R S : Nat) := (c * q ^ 2) ^ d * (R * S)

theorem two_lift (d A B p q R S : Nat) :
    volume d (p * (A * B)) q R S =
    p ^ d * (single d A q R * single d B q S) := by
  unfold volume single
  rw [Nat.pow_two]
  simp only [Nat.mul_pow]
  ac_rfl

-- p models the residual correction after cancelling the fixed constants.
-- For d = 2 the pair factor 3 must multiply the product twice.
theorem once_fails :
    volume 2 (3 * (2 * 5)) 2 7 11 ≠
      3 * (single 2 2 2 7 * single 2 5 2 11) := by decide

#print axioms two_lift
#print axioms once_fails

end Chain
