/- Sum 153–207, 248–305. Algebra of the estimate in a positive
   integer model after clearing denominators. -/
namespace Budget62

theorem combine (a b c d g h k : Nat) (h1 : a*g^k ≤ c)
    (h2 : b*h^k ≤ d) (z : Nat) (gain : z^2 ≤ g*h) : a*b*z^(2*k) ≤ c*d := by
  have hh : (z^2)^k ≤ (g*h)^k := Nat.pow_le_pow_left gain k
  rw [Nat.pow_mul]
  apply Nat.le_trans (Nat.mul_le_mul_left (a*b) hh)
  rw [Nat.mul_pow]
  calc
    a*b*(g^k*h^k) = (a*g^k)*(b*h^k) := by ac_rfl
    _ ≤ c*d := Nat.mul_le_mul h1 h2

theorem cost (l : Nat) : 4 + (l + 2) = l + 6 := by omega
theorem equalLow : (16:Nat) - (0 + 6) = 10 ∧ (10:Nat) - 1 ≥ 4 := by decide
#print axioms combine
#print axioms cost
#print axioms equalLow
end Budget62
