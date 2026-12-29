import Std

/-!
# Two distinct diagonal entries allow every radical translate

A rational model of CoprimeFactors 664–676. The triangular matrix (a,x,b)
has first row (a,x) and second row (0,b). For a,b nonzero it is invertible.
The two linear factors of the diagonal matrix are coprime exactly when a ≠ b.
This checks the conjugation step only. No adelic embedding or integration is modeled.
-/

namespace TraceFactors

structure Tri where
  a : Rat
  x : Rat
  b : Rat
deriving DecidableEq

def mul (u v : Tri) : Tri :=
  ⟨u.a * v.a, u.a * v.x + u.x * v.b, u.b * v.b⟩

def n (s : Rat) : Tri := ⟨1, s, 1⟩
def diag (a b : Rat) : Tri := ⟨a, 0, b⟩

theorem inverse (s : Rat) : mul (n s) (n (-s)) = diag 1 1 := by
  simp [mul, n, diag]
  grind

theorem criterion (a b s t : Rat) :
    mul (mul (n s) (diag a b)) (n (-s)) = mul (diag a b) (n t) ↔
      (b - a) * s = a * t := by
  simp [mul, n, diag]
  grind

theorem fill (a b : Rat) (h : a ≠ b) (t : Rat) :
    ∃ s, mul (mul (n s) (diag a b)) (n (-s)) = mul (diag a b) (n t) := by
  have hd : b - a ≠ 0 := by grind
  refine ⟨a * t / (b - a), (criterion ..).mpr ?_⟩
  rw [Rat.mul_comm, Rat.div_mul_cancel hd]

/-- With repeated root 1, no conjugate of the identity gives n(1). -/
theorem failure :
    ¬ ∃ s, mul (mul (n s) (diag 1 1)) (n (-s)) = mul (diag 1 1) (n 1) := by
  simp [criterion]
  grind

#print axioms inverse
#print axioms criterion
#print axioms fill
#print axioms failure

end TraceFactors
