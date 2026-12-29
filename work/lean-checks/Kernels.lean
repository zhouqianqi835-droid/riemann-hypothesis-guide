import Std

namespace KernelModel

-- For a principal ideal in Z with positive generator m, test natural
-- membership by divisibility. See DefiniteKernelSize lines 330–355.
theorem all_multipliers_iff (m M : Nat) :
    (∀ q : Nat, m ∣ q * M ^ 2) ↔ m ∣ M ^ 2 := by
  constructor
  · intro h
    simpa using h 1
  · intro h q
    exact Nat.dvd_mul_left_of_dvd h q

-- With M = 15, q = 7 and p = 2 the coprimality test still passes.
theorem single_multiplier_insufficient :
    Nat.gcd 2 7 = 1 ∧ 7 ∣ 7 * 15 ^ 2 ∧ ¬ 7 ∣ 15 ^ 2 := by
  decide

#print axioms all_multipliers_iff
#print axioms single_multiplier_insufficient

end KernelModel
