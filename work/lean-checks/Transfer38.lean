import Std

/- Scalar model of IwahoriCompatibility.lean, mul_sub_one_eq_smul_sub_one.
   Restrict to a common eigenline with T = z. Integers model the indicated
   scalar identities in characteristic zero. The original proof works
   entrywise with Vandermonde and does not assume a basis of eigenlines. -/
namespace Transfer38

def Test (f z a c d : Int) (b : Nat) : Prop :=
  (f * z^b - a * z^b) * (f * z^b - c) * (f * z^b - d) = 0

theorem scalarThree {f z a c d : Int} (hf : f ≠ 0) (hz : z ≠ 0)
    (horder : z^6 ≠ 1) (h : ∀ b, Test f z a c d b) :
    f * (z - 1) = a * (z - 1) := by
  have roots (b : Nat) : f = a ∨ f * z^b = c ∨ f * z^b = d := by
    have hb := h b
    simp only [Test, Int.mul_eq_zero, Int.sub_eq_zero] at hb
    have hn : z^b ≠ 0 := Int.pow_ne_zero hz
    grind [Int.eq_of_mul_eq_mul_right]
  have h0 := roots 0
  have h1 := roots 1
  have h2 := roots 2
  have hne : z ≠ 1 := by intro he; simp [he] at horder
  have hsq : z^2 ≠ 1 := by
    intro he
    apply horder
    rw [show (6 : Nat) = 2 * 3 from rfl, Int.pow_mul, he]
    decide
  have h12 : z ≠ z^2 := by
    intro he
    apply hne
    exact Int.eq_of_mul_eq_mul_left hz (by rw [Int.pow_succ, Int.pow_one] at he; rw [Int.mul_one]; exact he.symm)
  have h01' : f * z^1 ≠ f * z^0 := fun e => hne (by simpa [Int.pow_one] using Int.eq_of_mul_eq_mul_left hf e)
  have h02' : f * z^2 ≠ f * z^0 := fun e => hsq (by simpa [Int.pow_one] using Int.eq_of_mul_eq_mul_left hf e)
  have h12' : f * z^1 ≠ f * z^2 := fun e => h12 (by simpa [Int.pow_one] using Int.eq_of_mul_eq_mul_left hf e)
  clear roots h
  grind

theorem orderTwo :
    (-1 : Int)^6 = 1 ∧ (∀ b, Test 1 (-1) 2 1 (-1) b) ∧
      (1 : Int) * (-1 - 1) ≠ 2 * (-1 - 1) := by
  refine ⟨by decide, fun b => ?_, by decide⟩
  have sign : (-1 : Int)^b = 1 ∨ (-1 : Int)^b = -1 := by
    induction b with
    | zero => decide
    | succ b ih => rw [Int.pow_succ]; grind
  rcases sign with hs | hs <;> unfold Test <;> rw [hs] <;> decide

#print axioms scalarThree
#print axioms orderTwo

end Transfer38
