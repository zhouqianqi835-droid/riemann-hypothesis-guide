import Std

/-!
Scalar model of ThreeExchanges.lean 741–790, after the analytic identities.
Use signed integers with denominators cleared. Assume a common translate
count N, two scalar factors a and b per twist and an exact quotient c.
The squared norms are modeled by squares of real integers. L₁₂ groups
the first two products and L₃ gives the last. No kernel, character,
nonvanishing of L-values or field-division theorem is tested here.
-/
namespace TripleExchange

theorem normalize {T I G : Type} (N A B : Int) (hN : N ≠ 0)
    (a b c L₁₂ L₃ : T → Int) (X : T → I → G → Int) (F : I → G → Int)
    (firstTwo : ∀ t, a t ^ 2 * L₁₂ t = A)
    (third : ∀ t, b t ^ 2 * L₃ t = B)
    (quotient : ∀ t, N * c t = b t * a t)
    (combined : ∀ t i g, b t * a t * X t i g = N * F i g) :
    ∀ t, N ^ 2 * c t ^ 2 * (L₁₂ t * L₃ t) = A * B ∧
      ∀ i g, c t * X t i g = F i g := by
  intro t
  constructor
  · calc
      _ = (N * c t) ^ 2 * (L₁₂ t * L₃ t) := by rw [Int.mul_pow]
      _ = a t ^ 2 * L₁₂ t * (b t ^ 2 * L₃ t) := by
        rw [quotient, Int.mul_pow]
        ac_rfl
      _ = _ := by rw [firstTwo, third]
  · intro i g
    apply Int.eq_of_mul_eq_mul_left hN
    rw [← Int.mul_assoc, quotient, combined]

/-- One twist, one point and two choices. Both pointwise scalars have
the prescribed square 1. No scalar works across both choices. -/
theorem equal_squares_do_not_give_uniformity :
    ∃ X : Bool → Int,
      (∀ i, ∃ c : Int, c ^ 2 = 1 ∧ c * X i = 1) ∧
      ¬ ∃ c : Int, ∀ i, c * X i = 1 := by
  refine ⟨fun i => if i then -1 else 1, ?_, ?_⟩
  · intro i
    cases i
    · exact ⟨1, by decide⟩
    · exact ⟨-1, by decide⟩
  · rintro ⟨c, hc⟩
    have h : c = 1 := by simpa using hc false
    subst c
    have := hc true
    simp at this

/-- With N = 2, a = 2, b = 3 and both L factors one, using N only
once in the squared formula would turn 36 into 18. -/
theorem need_square_of_count :
    ∃ N a b c : Int, N ≠ 0 ∧ N * c = b * a ∧
      N ^ 2 * c ^ 2 = a ^ 2 * b ^ 2 ∧ N * c ^ 2 ≠ a ^ 2 * b ^ 2 :=
  ⟨2, 2, 3, 3, by decide⟩

#print axioms normalize
#print axioms equal_squares_do_not_give_uniformity
#print axioms need_square_of_count

end TripleExchange
