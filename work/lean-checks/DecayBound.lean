import Std

/-!
A discrete model of Lib/Weil/DualPair/KernelDecay.lean, lines 302–362.
Take positive integer heights H and r (the other height), and nonnegative
integer constants. The kernel norm is represented by a fraction u / d.
M is a bound for the moment of order N+A, Y controls moderate growth,
J controls integration at small height, and C includes the short-pair
constant and |Z|^(N+A). Assume the two analytic estimates after clearing
denominators. This checks the combination of powers only. It does not
construct a short pair, bound a Fock moment or justify any integral.
-/

namespace DecayBound

theorem combine (u d H r N A Y M C J : Nat)
    (_hd : 0 < d) (hH : 0 < H) (hr : 1 ≤ r)
    (small : H ≤ 2 → u ≤ d * J * Y * (r * H)^A * M)
    (large : 2 < H → u * H^(N+A) ≤ d * C * Y * (r * H)^A * (2*r)^(N+A) * M) :
    u * H^N ≤ d * (C+J) * Y * 2^(N+A) * M * r^(N+2*A) := by
  have gain : u * H^(N+A) ≤ d * (C+J) * Y * (r * H)^A * (2*r)^(N+A) * M := by
    by_cases h : H ≤ 2
    · have hpow := Nat.pow_le_pow_left (Nat.le_trans h (Nat.le_mul_of_pos_right 2 hr)) (N+A)
      calc
        _ ≤ (d * J * Y * (r * H)^A * M) * (2*r)^(N+A) := Nat.mul_le_mul (small h) hpow
        _ = d * J * Y * (r * H)^A * (2*r)^(N+A) * M := by ac_rfl
        _ ≤ _ := by
          exact Nat.mul_le_mul_right _ (Nat.mul_le_mul_right _ (Nat.mul_le_mul_right _
            (Nat.mul_le_mul_right _ (Nat.mul_le_mul_left _ (Nat.le_add_left _ _)))))
    · exact Nat.le_trans (large (Nat.lt_of_not_ge h)) (Nat.mul_le_mul_right _ (Nat.mul_le_mul_right _
        (Nat.mul_le_mul_right _ (Nat.mul_le_mul_right _
          (Nat.mul_le_mul_left _ (Nat.le_add_right _ _))))))
  apply Nat.le_of_mul_le_mul_right _ (Nat.pow_pos hH (n := A))
  calc
    _ = u * H^(N+A) := by rw [Nat.pow_add, Nat.mul_assoc]
    _ ≤ _ := gain
    _ = _ := by
      rw [Nat.two_mul A]
      simp only [Nat.mul_pow, Nat.pow_add]
      ac_rfl

-- At N=A=1, C=Y=M=d=1, J=0, r=4 and H=8 the large estimate
-- is saturated. Lowering the other height exponent by one fails.
theorem cannot_lower :
    32 * 8^(1+1) ≤ (4*8)^1 * (2*4)^(1+1) ∧
    32 * 8^1 > 2^(1+1) * 4^(1+2*1-1) := by decide

-- At fixed r=1, N=A=1 and H=8, using only a first difference
-- gives no bound with the same constants as a second difference.
theorem insufficient_order :
    2 * 8^1 ≤ (1*8)^1 * (2*1)^1 ∧
    2 * 8^1 > 2^(1+1) * 1^(1+2*1) := by decide

#print axioms combine
#print axioms cannot_lower
#print axioms insufficient_order

end DecayBound
