import Std

/-!
Source: grh/src/Lib/Shimura/ThetaModuli/ThetaFamilyRigidity.lean:177–220,
New.ThetaObject.pairing_pow_smul_adjoint. The defect F at lines 190–200 has
F (b-1) + F (b+1) = 2 • F b. The two initial values are separate inputs
(lines 201–208), from the beta law and its transpose using oddness.
We isolate the two-sided propagation step at lines 209–216. Replace
2 • u by u + u. The proof works even with torsion in the target, using
only the two identities for addition at zero. It does not establish
the Picard identities or the input values in the geometric setting.
-/

namespace Rigidity44

theorem propagate {A : Type} [Zero A] [Add A]
    (left : ∀ x : A, 0 + x = x) (right : ∀ x : A, x + 0 = x)
    (F : Int → A) (recurrence : ∀ b, F (b - 1) + F (b + 1) = F b + F b)
    (atZero : F 0 = 0) (atOne : F 1 = 0) (b : Int) : F b = 0 := by
  have pos (n : Nat) : F n = 0 ∧ F (n + 1 : Int) = 0 := by
    induction n with
    | zero => exact ⟨atZero, atOne⟩
    | succ n ih =>
      have h := recurrence (n + 1)
      rw [show (n : Int) + 1 - 1 = n by omega, ih.1, ih.2, left, left] at h
      exact ⟨ih.2, h⟩
  have neg (n : Nat) : F (-(n : Int)) = 0 ∧ F (-(n : Int) + 1) = 0 := by
    induction n with
    | zero => exact ⟨atZero, atOne⟩
    | succ n ih =>
      have h := recurrence (-(n : Int))
      rw [ih.1, ih.2, right, right] at h
      rw [show -(↑(n+1) : Int) = -↑n - 1 by omega,
          show -(n : Int) - 1 + 1 = -↑n by omega]
      exact ⟨h, ih.1⟩
  by_cases hb : 0 ≤ b
  · exact (show (b.toNat : Int) = b by omega) ▸ (pos b.toNat).1
  · exact (show -((-b).toNat : Int) = b by omega) ▸ (neg (-b).toNat).1

-- One initial value cannot replace two: the identity sequence survives.
theorem missingOne :
    ∃ F : Int → Int, (∀ b, F (b - 1) + F (b + 1) = F b + F b) ∧
      F 0 = 0 ∧ F (-1) ≠ 0 := by
  refine ⟨id, ?_, rfl, by decide⟩
  intro b
  simp only [id]
  omega

-- Propagating only to the right misses defects supported on negative inputs.
theorem missingBackward :
    ∃ F : Int → Int, (∀ b, 1 ≤ b → F (b - 1) + F (b + 1) = F b + F b) ∧
      F 0 = 0 ∧ F 1 = 0 ∧ F (-1) ≠ 0 := by
  refine ⟨fun b => if b < 0 then 1 else 0, ?_, by decide, by decide, by decide⟩
  intro b hb
  simp [show ¬ b - 1 < 0 by omega, show ¬ b + 1 < 0 by omega, show ¬ b < 0 by omega]

#print axioms propagate
#print axioms missingOne
#print axioms missingBackward

end Rigidity44
