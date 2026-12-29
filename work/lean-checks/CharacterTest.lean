import Std

/-!
# Chapter 210. The scalar average and its trace

Standalone finite model of SchurOrthogonality 278–317 and the two tests
in WeylCharacterFormula 591–624. Take the eight signed permutations of
two coordinates. Each matrix and its negative induce the same conjugation.
Average the four distinct conjugations, with equal weights, on integer
matrices. We clear all denominators. This checks the finite algebra only.
The compact Haar integral and the general scalar commutant are outside
this model.
-/

namespace CharacterTest

structure Mat where
  a : Int
  b : Int
  c : Int
  d : Int
  deriving DecidableEq

def scalar (z : Int) : Mat := ⟨z, 0, 0, z⟩

def add (x y : Mat) : Mat :=
  ⟨x.a + y.a, x.b + y.b, x.c + y.c, x.d + y.d⟩

def trace (x : Mat) : Int := x.a + x.d

def mul (x y : Mat) : Mat :=
  ⟨x.a*y.a + x.b*y.c, x.a*y.b + x.b*y.d,
   x.c*y.a + x.d*y.c, x.c*y.b + x.d*y.d⟩

-- Conjugation by diag(1,−1) and by the interchange matrix.
def reflect (x : Mat) : Mat := ⟨x.a, -x.b, -x.c, x.d⟩
def swap (x : Mat) : Mat := ⟨x.d, x.c, x.b, x.a⟩

def total (x : Mat) : Mat :=
  add (add x (reflect x)) (add (swap x) (reflect (swap x)))

/-- A scalar commutant check for the two generators. -/
theorem invariant_scalar (x : Mat) (hf : reflect x = x) (hs : swap x = x) :
    x = scalar x.a := by
  cases x
  simp [reflect, swap, scalar] at *
  omega

/-- Four times the average is twice the trace times the identity. -/
theorem schur (x : Mat) : total x = scalar (2 * trace x) := by
  have hf : reflect (total x) = total x := by
    simp [total, reflect, swap, add]
    omega
  have hs : swap (total x) = total x := by
    simp [total, reflect, swap, add]
    omega
  have ht : trace (total x) = 4 * trace x := by
    simp [total, reflect, swap, add, trace]
    omega
  rw [invariant_scalar _ hf hs] at ht ⊢
  simp [scalar, trace] at ht ⊢
  omega

/-- For the first axis, the four (1,1) coefficients are 1,1,0,0
up to signs. Their squared sum equals the first diagonal test.
The trace test yields this same factor times the character. -/
def axis : Mat := ⟨1, 0, 0, 0⟩

theorem two_tests (k : Mat) :
    (total axis).a = 2 ∧ trace (mul (total axis) k) = (total axis).a * trace k := by
  rw [schur]
  simp [scalar, trace, mul, axis]
  omega

/-- Counting each conjugation with mass one gives the wrong probability
formula. In dimension two that formula would require 2 B₁₁ = 1. -/
theorem counting_fails : 2 * (total axis).a ≠ trace axis := by decide

/-- Averaging only the two diagonal conjugations leaves a nonscalar
projection sum even though it is invariant under this subgroup. -/
theorem reducible_fails : reflect (add axis (reflect axis)) = add axis (reflect axis) ∧
    (add axis (reflect axis)).a ≠ (add axis (reflect axis)).d := by decide

#print axioms invariant_scalar
#print axioms schur
#print axioms two_tests
#print axioms counting_fails
#print axioms reducible_fails

end CharacterTest
