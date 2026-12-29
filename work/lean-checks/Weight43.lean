import Std

/-!
# Trace obstruction in dimension two

Source: Lib/Shimura/Transfer/WeightOccurs.lean, lines 47–61 and 303–352.
The first lemma there compares all positive power traces over ℂ and concludes
nilpotence by the characteristic polynomial. In the second application,
writing P for the normalized Hecke combination and B for the test operator,
every positive power of BP is still a left multiple of P. Nullity for all
such multiples would give vanishing traces. Yet every power acts nontrivially
on the test vector.

This independent special case uses explicit integral 2 × 2 matrices. It checks
the left multiple and trace argument, with the trace implication supplied as
a hypothesis. Two powers suffice in this dimension. No geometric or trace
formula hypotheses are proved here.
-/

namespace Weight43

structure Mat where
  a : Int
  b : Int
  c : Int
  d : Int

def mul (X Y : Mat) : Mat :=
  ⟨X.a*Y.a + X.b*Y.c, X.a*Y.b + X.b*Y.d,
   X.c*Y.a + X.d*Y.c, X.c*Y.b + X.d*Y.d⟩

def pow (X : Mat) : Nat → Mat
  | 0 => ⟨1, 0, 0, 1⟩
  | n+1 => mul (pow X n) X

def tr (X : Mat) : Int := X.a + X.d

def act (X : Mat) (v : Int × Int) : Int × Int :=
  (X.a*v.1 + X.b*v.2, X.c*v.1 + X.d*v.2)

theorem square_eq_zero (X : Mat) (h : tr X = 0) (hh : tr (mul X X) = 0) :
    mul X X = ⟨0, 0, 0, 0⟩ := by
  rcases X with ⟨a,b,c,d⟩
  simp only [tr, mul] at h hh ⊢
  have hd : d = -a := by omega
  subst d
  rw [Int.neg_mul_neg, Int.mul_comm c b] at hh
  have hz : a*a + b*c = 0 := by omega
  rw [Int.neg_mul_neg, Int.mul_comm c b, hz, Int.mul_neg, Int.neg_mul,
    Int.mul_comm b a, Int.mul_comm c a]
  simp
  omega

theorem assoc (X Y Z : Mat) : mul (mul X Y) Z = mul X (mul Y Z) := by
  simp only [mul]
  congr 1 <;> grind

theorem first (X : Mat) : pow X 1 = X := by
  cases X
  simp [pow, mul]

theorem trace_obstruction (B P : Mat) (v : Int × Int)
    (survive : ∀ k, act (pow (mul B P) k) v ≠ (0,0))
    (null : Mat → Prop)
    (trace_of_null : ∀ k, null (pow (mul B P) (k+1)) →
      tr (pow (mul B P) (k+1)) = 0) :
    ¬ ∀ C, null (mul C P) := by
  intro every
  have all_tr (k : Nat) : tr (pow (mul B P) (k+1)) = 0 := by
    apply trace_of_null
    rw [pow, ← assoc]
    exact every _
  have h := all_tr 0
  have hh := all_tr 1
  rw [first] at h
  rw [pow, first] at hh
  apply survive 2
  rw [pow, first, square_eq_zero _ h hh]
  simp [act]

/-- The diagonal matrix with entries 1 and −1 has trace zero but fixes a
nonzero vector under every power, so testing only the first trace fails. -/
def D : Mat := ⟨1,0,0,-1⟩

theorem first_trace_insufficient :
    tr D = 0 ∧ tr (pow D 2) = 2 ∧ ∀ k, act (pow D k) (1,0) ≠ (0,0) := by
  refine ⟨by decide, by decide, ?_⟩
  have corner (k : Nat) : (pow D k).a = 1 := by
    induction k with
    | zero => rfl
    | succ k ih => simp [pow, mul, D] at ih ⊢; exact ih
  intro k
  simp [act, corner]

#print axioms square_eq_zero
#print axioms trace_obstruction
#print axioms first_trace_insufficient

end Weight43
