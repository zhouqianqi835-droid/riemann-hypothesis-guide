import Std

/-!
# Three increments and a vanishing weighted sum

Finite integer model of TraceComparison 113–173 and 219–221.
One row represents a triple. Its three increments sum to the same shift,
and its weight stands for the integrated kernel contribution.
Permutation invariance models cyclic integration. The collapse identity
is a separate input from idempotence (OrbitalUnfolding 619–645).
This checks the cancellation, leaving the analytic hypotheses to the source.
-/

namespace TraceComparison

structure Row where
  a : Int
  b : Int
  c : Int
  weight : Int

def rotate (r : Row) : Row := ⟨r.b, r.c, r.a, r.weight⟩

def integral (xs : List Row) (f : Row → Int) : Int :=
  (xs.map fun r => f r * r.weight).sum

theorem telescope (xs : List Row) (shift : Int)
    (hs : ∀ r ∈ xs, r.a + r.b + r.c = shift) :
    integral xs Row.a + integral xs Row.b + integral xs Row.c =
      shift * integral xs (fun _ => 1) := by
  induction xs with
  | nil => simp [integral]
  | cons r xs ih =>
    have h := hs r (by simp)
    have ht := ih (fun p hp => hs p (by simp [hp]))
    unfold integral at ht ⊢
    simp only [List.map_cons, List.sum_cons, Int.one_mul, Int.mul_add]
    have hh : r.a * r.weight + r.b * r.weight + r.c * r.weight = shift * r.weight := by
      rw [← Int.add_mul, ← Int.add_mul, h]
    simp only [Int.one_mul] at ht
    omega

theorem invariant {xs ys : List Row} (h : xs.Perm ys) (f : Row → Int) :
    integral xs f = integral ys f := by
  unfold integral
  induction h with
  | nil => rfl
  | cons _ _ ih => simp [ih]
  | swap => simp only [List.map_cons, List.sum_cons]; omega
  | trans _ _ ih₁ ih₂ => exact ih₁.trans ih₂

theorem vanish (xs : List Row) (shift : Int)
    (hs : ∀ r ∈ xs, r.a + r.b + r.c = shift)
    (hr : (xs.map rotate).Perm xs)
    (collapse : integral xs Row.a + integral xs Row.b = integral xs Row.a)
    (hne : shift ≠ 0) :
    integral xs (fun _ => 1) = 0 := by
  have hba : integral xs Row.b = integral xs Row.a := by
    simpa [integral, Function.comp_def, rotate] using
      invariant hr Row.a
  have hcb : integral xs Row.c = integral xs Row.b := by
    simpa [integral, Function.comp_def, rotate] using
      invariant hr Row.b
  have ht := telescope xs shift hs
  have hzero : shift * integral xs (fun _ => 1) = 0 := by omega
  exact (Int.mul_eq_zero.mp hzero).resolve_left hne

/-- Three rotating rows of shift one have equal increment integrals.
Without collapse the total weight can be nonzero. -/
def sample : List Row := [⟨1,0,0,1⟩, ⟨0,0,1,1⟩, ⟨0,1,0,1⟩]

theorem rotation_alone :
    (∀ r ∈ sample, r.a + r.b + r.c = 1) ∧
    (sample.map rotate).Perm sample ∧
    integral sample Row.a + integral sample Row.b ≠ integral sample Row.a ∧
    integral sample (fun _ => 1) = 3 := by
  refine ⟨?_, ?_, by decide, by decide⟩
  · simp [sample]
  · exact List.perm_append_comm (l₁ := sample.tail) (l₂ := [⟨1,0,0,1⟩])

#print axioms telescope
#print axioms invariant
#print axioms vanish
#print axioms rotation_alone

end TraceComparison
