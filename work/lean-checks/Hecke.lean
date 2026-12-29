import Std

namespace Hecke

-- CharacterLiftNorm, lines 383–419. The hyperplane index in rank n
-- is the geometric sum with n terms.
def hyperplaneIndex (q : Nat) : Nat → Nat
  | 0 => 0
  | n + 1 => hyperplaneIndex q n + q ^ n

private theorem telescope (q n : Nat) (hq : 1 < q) :
    (q - 1) * hyperplaneIndex q n + 1 = q ^ n := by
  induction n with
  | zero => simp [hyperplaneIndex]
  | succ n ih =>
    rw [hyperplaneIndex, Nat.mul_add, Nat.add_right_comm, ih,
        Nat.add_comm (q ^ n), ← Nat.succ_mul, Nat.succ_eq_add_one,
        Nat.sub_add_cancel (Nat.le_of_lt hq),
        Nat.pow_succ, Nat.mul_comm q]

-- In rank n+1, multiply both sides of the twist identity by
-- q times (q^(n+1) - 1). The unscaled local factor is then q^n.
theorem twistLocalFactor (q n : Nat) (hq : 1 < q) :
    (q - 1) * hyperplaneIndex q (n + 1) * q ^ (n + 1) =
    (q ^ (n + 1) - 1) * (q ^ n * q) := by
  have h : (q - 1) * hyperplaneIndex q (n + 1) = q ^ (n + 1) - 1 := by
    exact Nat.eq_sub_of_add_eq (telescope q (n + 1) hq)
  rw [h, Nat.pow_succ]

-- A nonzero vector stabilizer in rank four has index 80 over F₃.
-- Substituting this for the hyperplane index 40 doubles the result.
theorem vectorIndexFails :
    hyperplaneIndex 3 4 = 40 ∧
    (3 - 1) * (3 ^ 4 - 1) * 3 ^ 4 ≠
    (3 ^ 4 - 1) * (3 ^ 3 * 3 : Nat) := by
  decide

#print axioms twistLocalFactor
#print axioms vectorIndexFails

end Hecke
