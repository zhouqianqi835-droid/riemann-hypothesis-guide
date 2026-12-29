import Std

/- Model IntegralSections.lean 47–68 and 377–387 for degree one.
For a prime power D, the polynomial (a + bX)/D takes an integral value
at an integer node x exactly when D divides a + bx. A unit difference
modulo D has the inverse witness u in the Bézout equation below. -/
namespace SectionsCheck

theorem recover_linear (D a b x y u v : Int)
    (unitDiff : u * (x - y) + v * D = 1)
    (hx : D ∣ a + b * x) (hy : D ∣ a + b * y) :
    D ∣ a ∧ D ∣ b := by
  have hdiff : D ∣ b * (x - y) := by
    rw [Int.mul_sub]
    have h := Int.dvd_sub hx hy
    rwa [show a + b * x - (a + b * y) = b * x - b * y by omega] at h
  have hb : D ∣ b := by
    have h₁ : D ∣ b * (u * (x - y)) := by
      rw [Int.mul_left_comm]
      exact Int.dvd_mul_of_dvd_right hdiff
    have h₂ : D ∣ b * (v * D) :=
      Int.dvd_mul_of_dvd_right (Int.dvd_mul_of_dvd_right (Int.dvd_refl D))
    have h := Int.dvd_add h₁ h₂
    rwa [← Int.mul_add, unitDiff, Int.mul_one] at h
  have ha := Int.dvd_sub hx (Int.dvd_mul_of_dvd_left hb (c := x))
  rw [show a + b * x - b * x = a by omega] at ha
  exact ⟨ha, hb⟩

-- All odd nodes have the same residue modulo two. The polynomial
-- (1 + X)/2 is integral on every such node although neither coefficient is.
theorem nonunit_difference_counterexample :
    ∃ a b : Int, (∀ i : Int, (2 : Int) ∣ a + b * (2 * i + 1)) ∧
      ¬ (2 : Int) ∣ a ∧ ¬ (2 : Int) ∣ b := by
  refine ⟨1, 1, ?_, by decide, by decide⟩
  intro i
  exact ⟨i + 1, by omega⟩

#print axioms recover_linear
#print axioms nonunit_difference_counterexample

end SectionsCheck
