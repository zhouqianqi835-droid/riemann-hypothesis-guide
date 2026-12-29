import Std

/- FunctionalEquation.lean 362–440. Model magnitudes by rational numbers.
   t stands for twice the argument, so 1−x is represented by 2−t.
   A and D package the branch modulus, scale power and gamma integral.
   Q is the ramified weight. V is the common nonzero volume factor.
   The analytic inputs give two identities for ONE Z, and nonvanishing
   of the factors on the indicated domains. This check tests the quotient,
   the cancellation in the norm equation and the integer deduction.
   It does not prove analyticity, convergence or the analytic inputs. -/
namespace AnalyticExtension

private theorem product_ne {x y : Rat} (hx : x ≠ 0) (hy : y ≠ 0) : x * y ≠ 0 :=
  fun hz => (Rat.mul_eq_zero.mp hz).elim hx hy

private theorem cancel_volume {a d q v : Rat} (hq : q ≠ 0) (hv : v ≠ 0)
    (u : Rat) :
    (u * (d * v)) / (q * (a * v)) * q = u * (d / a) := by
  rw [Rat.div_def, Rat.div_def, Rat.inv_mul_rev q, Rat.inv_mul_rev a]
  rw [Rat.mul_assoc, Rat.mul_assoc _ q⁻¹, Rat.inv_mul_cancel _ hq, Rat.mul_one]
  rw [← Rat.mul_assoc _ v⁻¹, Rat.mul_assoc u, Rat.mul_assoc d,
      Rat.mul_inv_cancel _ hv, Rat.mul_one, Rat.mul_assoc]

theorem extension (k : Nat) (A D Q L Z : Int → Rat) (V : Rat)
    (vol : V ≠ 0)
    (ordinary : ∀ t, -2 * (k : Int) < t → A t ≠ 0)
    (dual : ∀ t, 2 ≤ t → D t ≠ 0)
    (residue : ∀ t, Q t ≠ 0)
    (euler : ∀ t, 2 ≤ t → L t ≠ 0)
    (sides : ∀ t, 2 ≤ t →
      Z t = L t * (Q t * (A t * V)) ∧
      Z (2 - t) = (L t * Q t) * (D t * V)) :
    ∃ F : Int → Rat,
      (∀ t, -2 * (k : Int) < t → F t * (Q t * (A t * V)) = Z t) ∧
      (∀ t, 2 ≤ t → F t = L t) ∧
      (∀ t, 2 ≤ t → t < 2 * ((k : Int) + 1) →
        F (2 - t) * Q (2 - t) = (L t * Q t) * (D t / A (2 - t))) ∧
      ∀ j : Int, -(k : Int) < j → F (2 * j) ≠ 0 := by
  let F (t : Int) := Z t / (Q t * (A t * V))
  have denom (t : Int) (ht : -2 * (k : Int) < t) :=
    product_ne (residue t) (product_ne (ordinary t ht) vol)
  have right (t : Int) (ht : 2 ≤ t) : F t = L t := by
    unfold F
    rw [(sides t ht).1, Rat.mul_div_cancel (denom t (by omega))]
  have reflection (t : Int) (ht : 2 ≤ t) (hu : t < 2 * ((k : Int) + 1)) :
      F (2 - t) * Q (2 - t) = (L t * Q t) * (D t / A (2 - t)) := by
    unfold F
    rw [(sides t ht).2]
    exact cancel_volume (residue _) vol _
  refine ⟨F, fun t ht => Rat.div_mul_cancel (denom t ht), right, reflection, ?_⟩
  intro j hj
  by_cases positive : 0 < j
  · rw [right _ (by omega)]
    exact euler _ (by omega)
  · let t := 2 - 2 * j
    have lo : 2 ≤ t := by omega
    have hi : t < 2 * ((k : Int) + 1) := by omega
    have ratio : D t / A (2 - t) ≠ 0 := by
      intro hz
      have h := Rat.div_mul_cancel (a := D t) (ordinary (2 - t) (by omega))
      rw [hz, Rat.zero_mul] at h
      exact dual t lo h.symm
    have ne := product_ne (product_ne (euler t lo) (residue t)) ratio
    rw [← reflection t lo hi, show 2 - t = 2 * j by omega] at ne
    intro hz
    rw [hz, Rat.zero_mul] at ne
    exact ne rfl

/- With A, D, Q and V all one, this polynomial can serve as both Z and L.
   The branch identities and right-hand nonvanishing allow a central zero.
   This is a counterexample to a stronger deduction from these hypotheses,
   without making any assertion about zeros of a particular L-function. -/
def sample (t : Int) : Rat := ((t - 1) * (t - 1) : Int)

theorem center_example :
    (∀ t : Int, sample (2 - t) = sample t) ∧
    (∀ t : Int, 2 ≤ t → sample t ≠ 0) ∧ sample 1 = 0 := by
  refine ⟨fun t => ?_, fun t ht => ?_, by decide⟩
  · unfold sample
    rw [show 2 - t - 1 = -(t - 1) by omega, Int.neg_mul_neg]
  · unfold sample
    rw [Ne, Rat.intCast_eq_zero_iff, Int.mul_eq_zero]
    omega

#print axioms extension
#print axioms center_example
end AnalyticExtension
