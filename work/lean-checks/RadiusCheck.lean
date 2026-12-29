import Std

/-!
RadiusLemma.lean 50–54 and 379–400, the arithmetic of one approximation step.
Write a for v_p(n!), v for v_p(n+1), and a+v for v_p((n+1)!).
This check takes additivity and the bounds as inputs. It does not compute
valuations or construct the formal series or its evaluation map.
-/

namespace RadiusCheck

/-- The old exponent splits into the new constant term exponent
and the cost v+1 of extracting the next coefficient. -/
theorem split_weight (n a v : Nat) (ha : a ≤ n) (hb : a + v ≤ n + 1) :
    n - a + 2 = n + 1 - (a + v) + v + 1 := by
  omega

/-- After replacing the Frobenius image of z by p² X, the tail has
exactly the next weight. Here W = p^(v+1) times the old row entry,
decomposed as s + p² X times the next row entry w. -/
theorem weighted_step (n a v : Nat) (ha : a ≤ n) (hb : a + v ≤ n + 1)
    (p X y s w : Int) (h : p ^ (v + 1) * y = s + p ^ 2 * X * w) :
    p ^ (n - a + 2) * y =
      p ^ (n + 1 - (a + v)) * s + X * (p ^ (n + 1 - (a + v) + 2) * w) := by
  rw [split_weight n a v ha hb, Nat.add_assoc, Int.pow_add, Int.mul_assoc, h,
      Int.pow_add]
  grind

/-- Keeping a ≤ n but dropping the next bound permits truncation.
These are abstract increments, not actual factorial valuations. -/
theorem next_bound_matters :
    ∃ n a v : Nat, a ≤ n ∧ n + 1 < a + v ∧
      n - a + 2 ≠ n + 1 - (a + v) + v + 1 := by
  exact ⟨2, 1, 3, by decide⟩

#print axioms split_weight
#print axioms weighted_step
#print axioms next_bound_matters

end RadiusCheck
