import Std

/- TorsionValues.lean 329–366. Model the logarithms of positive norms
by integers in a common scale. Quartic growth becomes multiplication
by four. Assume the repeated norm supplied by torsion and periodicity.
This checks the recurrence argument independently of the curve. -/
namespace DoublingCheck

theorem strict_growth (v : Nat → Int) (step : ∀ n, v (n+1) = 4 * v n)
    (pos : 0 < v 0) (i j : Nat) (lt : i < j) : v i < v j := by
  have allPos (n : Nat) : 0 < v n := by
    induction n with
    | zero => exact pos
    | succ n ih => rw [step]; omega
  induction j with
  | zero => omega
  | succ j ih =>
    have h := allPos j
    rw [step]
    by_cases e : i = j
    · subst i
      omega
    · have := ih (by omega)
      omega

theorem repeated_norm (v : Nat → Int) (step : ∀ n, v (n+1) = 4 * v n)
    (i j : Nat) (lt : i < j) (same : v i = v j) : v 0 = 0 := by
  by_cases h : 0 < v 0
  · have := strict_growth v step h i j lt
    omega
  by_cases h' : v 0 < 0
  · have hneg : ∀ n, -v (n+1) = 4 * -v n := by
      intro n
      rw [step]
      omega
    have := strict_growth (fun n => -v n) hneg (by change 0 < -v 0; omega) i j lt
    change -v i < -v j at this
    omega
  omega

-- A nonunit initial norm can obey the same law if no repeat is required.
theorem growth_alone :
    ∃ v : Nat → Int, (∀ n, v (n+1) = 4 * v n) ∧ v 0 ≠ 0 := by
  refine ⟨fun n => 4 ^ n, ?_, by decide⟩
  intro n
  exact (Int.pow_succ 4 n).trans (Int.mul_comm _ _)

-- Doubling.lean 230–243. For c=1 and w=(1,-1) over F₇, the
-- discriminant vanishes and both quartics vanish on a nonzero pair.
theorem bad_reduction :
    ∃ c x y : Int, (c^4 - 64) % 7 = 0 ∧ x % 7 ≠ 0 ∧
      (x^2 - y^2)^2 % 7 = 0 ∧ (x*y*(4*x^2 + c^2*x*y + 4*y^2)) % 7 = 0 :=
  ⟨1, 1, -1, by decide⟩

#print axioms repeated_norm
#print axioms growth_alone
#print axioms bad_reduction

end DoublingCheck
