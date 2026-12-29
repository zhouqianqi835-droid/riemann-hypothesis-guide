import Std

/- Chapter 207. Integer polynomial tests for the two-by-two identities in
Lib/DiscreteSeries/Holomorphic/HighestVectorExtension.lean 538–619 and
MaximalCompactMinors.lean 255–308, with both indices in one block.
Assume x already has its lower unipotent and upper triangular factors.
Write d and e for the two diagonal powers on the boundary. Only the
relation e = s^(r+1) d is used, with order gap r+1. The tests do not
construct a chart, integrate on the circle or prove analytic continuation. -/
namespace MinorCircle

abbrev Mat := (Int × Int) × (Int × Int)

def mul (x y : Mat) : Mat :=
  ((x.1.1 * y.1.1 + x.1.2 * y.2.1, x.1.1 * y.1.2 + x.1.2 * y.2.2),
   (x.2.1 * y.1.1 + x.2.2 * y.2.1, x.2.1 * y.1.2 + x.2.2 * y.2.2))

def det (x : Mat) : Int := x.1.1 * x.2.2 - x.1.2 * x.2.1
def diag (d e : Int) : Mat := ((d, 0), (0, e))
def lower (l : Int) : Mat := ((1, 0), (l, 1))
def upper (a b c : Int) : Mat := ((a, b), (0, c))
def curve (l s : Int) (gap : Nat) : Mat := lower (s ^ gap * l)

theorem boundary (a b c l s d e : Int) (r : Nat) (h : e = s ^ (r+1) * d) :
    mul (diag d e) (mul (lower l) (upper a b c)) =
      mul (curve l s (r+1)) (mul (diag d e) (upper a b c)) := by
  subst e
  simp [mul, curve, diag, lower, upper, Int.add_mul, Int.mul_add, Int.mul_assoc,
    Int.mul_comm, Int.mul_left_comm]

theorem centre (l : Int) (r : Nat) : curve l 0 (r+1) = diag 1 1 := by
  simp [curve, lower, diag, Int.pow_succ]

-- For weights (p+q,q) with p,q natural, q full levels and p singleton
-- levels remain. When a and c are nonzero these are the ordinary minors
-- in the finite formula of MinorProducts.lean 73–103.
def minors (p q : Nat) (x : Mat) : Int := det x ^ q * x.1.1 ^ p

theorem character (a b c l : Int) (p q : Nat) :
    minors p q (mul (lower l) (upper a b c)) = a ^ (p+q) * c ^ q := by
  have hdet : det (mul (lower l) (upper a b c)) = a * c := by
    simp only [det, mul, lower, upper, Int.one_mul, Int.zero_mul, Int.mul_zero,
      Int.add_zero, Int.mul_add]
    rw [show a * (l * b) = b * (l * a) by ac_rfl]
    omega
  rw [minors, hdet, Int.mul_pow, Int.pow_add]
  simp only [mul, lower, upper, Int.one_mul, Int.zero_mul, Int.add_zero]
  ac_rfl

-- With equal orders the lower entry would persist at the centre.
theorem zeroGap : curve 2 0 0 ≠ diag 1 1 := by decide

-- Reversing the weight to (0,1) selects the bottom-right minor.
-- The same lower factor now changes the result despite determinant one.
theorem wrongWeight :
    let x := mul (lower 2) (upper 1 3 1)
    det x = 1 ∧ x.2.2 = 7 ∧ x.2.2 ≠ (upper 1 3 1).2.2 := by decide

-- Even the compact permutation swapping the axes has no such split
-- with nonzero first pivot. It need not lie in the identity chart.
theorem noGlobalSplit :
    ¬ ∃ a b c l : Int, a ≠ 0 ∧
      mul (lower l) (upper a b c) = ((0,1),(1,0)) := by
  rintro ⟨a,b,c,l,ha,h⟩
  exact ha (by simpa [mul, lower, upper] using congrArg (fun x : Mat => x.1.1) h)

#print axioms boundary
#print axioms centre
#print axioms character
#print axioms zeroGap
#print axioms wrongWeight
#print axioms noGlobalSplit

end MinorCircle
