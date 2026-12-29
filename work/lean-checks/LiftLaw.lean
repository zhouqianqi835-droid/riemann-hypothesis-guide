import Std

/-!
Finite model for Lib/Weil/Lift.lean 947–969 and
Lib/Weil/DualPair/ThetaLiftConvergence.lean 523–545.
Use counting measure on two points on either side and Gaussian integer
values. The transpose follows by finite distribution and reordering.
The adjoint follows from that bilinear identity and both conjugations.
The original uses rapid inputs, integrability and Fubini, plus arrow
hypotheses to identify formLift with the lift on functions. This finite
calculation does not establish those inputs or the existence of arrows.
-/

namespace LiftLaw

abbrev G := Int × Int
def plus (z w : G) : G := (z.1 + w.1, z.2 + w.2)
def times (z w : G) : G := (z.1*w.1 - z.2*w.2, z.1*w.2 + z.2*w.1)
def bar (z : G) : G := (z.1, -z.2)
abbrev Vec := Bool → G
abbrev Kernel := Bool → Bool → G

def dual (x : Vec) : Vec := fun i => bar (x i)
def dot (x y : Vec) : G :=
  plus (times (x false) (y false)) (times (x true) (y true))
def inner (x y : Vec) : G := dot (dual x) y
-- The first argument of K is the integration variable.
def lift (K : Kernel) (y : Vec) : Vec := fun j => dot (fun i => K i j) y
def swap (K : Kernel) : Kernel := fun j i => K i j
def descent (K : Kernel) (x : Vec) := dual (lift (swap K) (dual x))

theorem transpose (K : Kernel) (y x : Vec) :
    dot x (lift K y) = dot y (lift (swap K) x) := by
  apply Prod.ext <;> simp [dot, plus, times, lift, swap] <;> grind

theorem barPair (x y : Vec) : bar (dot (dual x) y) = inner y x := by
  apply Prod.ext <;> simp [bar, dot, dual, plus, times, inner] <;> grind

theorem barDot (y t : Vec) : bar (dot y t) = inner y (dual t) := by
  apply Prod.ext <;> simp [bar, dot, dual, plus, times, inner] <;> grind

theorem adjoint (K : Kernel) (y x : Vec) :
    inner (lift K y) x = inner y (descent K x) := by
  rw [← barPair, transpose, barDot]
  rfl

-- In usual output-row notation the matrix is [[1+i,2],[-i,1]].
def exampleKernel : Kernel
  | false, false => (1, 1)
  | true, false => (2, 0)
  | false, true => (0, -1)
  | true, true => (1, 0)
def source : Vec := fun i => if i then (0, 2) else (1, 0)
def target : Vec := fun j => if j then (2, 0) else (0, 1)
def reverse := lift (swap exampleKernel)

theorem values :
    lift exampleKernel source false = (1, 5) ∧
    lift exampleKernel source true = (0, 1) ∧
    descent exampleKernel target false = (1, 3) ∧
    descent exampleKernel target true = (2, 2) ∧
    inner (lift exampleKernel source) target = (5, -1) ∧
    inner source (descent exampleKernel target) = (5, -1) := by decide

theorem transposeAlone :
    inner source (reverse target) = (3, -5) ∧
    inner source (reverse target) ≠ inner (lift exampleKernel source) target := by decide

theorem missingOuter :
    inner source (reverse (dual target)) = (-3, -7) ∧
    inner source (reverse (dual target)) ≠ inner (lift exampleKernel source) target := by decide

theorem missingInner :
    inner source (dual (reverse target)) = (-5, -3) ∧
    inner source (dual (reverse target)) ≠ inner (lift exampleKernel source) target := by decide

#print axioms transpose
#print axioms barPair
#print axioms barDot
#print axioms adjoint
#print axioms values
#print axioms transposeAlone
#print axioms missingOuter
#print axioms missingInner

end LiftLaw
