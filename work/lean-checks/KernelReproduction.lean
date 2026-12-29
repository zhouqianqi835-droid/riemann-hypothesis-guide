import Std

/- KernelFixes.lean 163–177 and 594–621.
For the eight symmetries of a square acting on the plane, take x = (1,0).
With counting measure the square sum of C(g) = ⟨x,gx⟩ is 4. Work over
integers with the scaled kernel K = 4e, so the common denominator cancels.
This tests reproduction and fixation after coefficient comparison.
It does not prove rigidity or any analytic claim about the unitary group. -/

namespace KernelReproduction

structure Mat where
  a : Int
  b : Int
  c : Int
  d : Int
  deriving DecidableEq

def mul (x y : Mat) : Mat :=
  ⟨x.a*y.a + x.b*y.c, x.a*y.b + x.b*y.d,
   x.c*y.a + x.d*y.c, x.c*y.b + x.d*y.d⟩

-- Orthogonal matrices have inverse equal to transpose.
def tr (x : Mat) : Mat := ⟨x.a,x.c,x.b,x.d⟩
def idM : Mat := ⟨1,0,0,1⟩
def r : Mat := ⟨0,-1,1,0⟩
def s : Mat := ⟨0,1,1,0⟩
def square : List Mat :=
  [idM, r, ⟨-1,0,0,-1⟩, tr r, s, ⟨-1,0,0,1⟩, ⟨0,-1,-1,0⟩, ⟨1,0,0,-1⟩]

def total (f : Mat → Int) : Int := (square.map f).sum
def coeff (g : Mat) : Int := g.a
def kernel (g : Mat) : Int := coeff (tr g)

theorem model :
    square.Nodup ∧
    (∀ g ∈ square, mul (tr g) g = idM ∧ mul g (tr g) = idM) ∧
    total (fun g => coeff g * coeff g) = 4 := by decide

def left (f : Mat → Int) (g : Mat) : Int :=
  total fun y => f y * kernel (mul (tr y) g)
def right (f : Mat → Int) (g : Mat) : Int :=
  total fun y => f y * kernel (mul g (tr y))
def smear (α : Mat → Int) (g : Mat) : Int :=
  total fun y => α (tr y) * coeff (mul g y)

-- Evaluating the smear at g⁻¹ reproduces precisely the left convolution.
theorem order (α : Mat → Int) (g : Mat) :
    smear α (tr g) = left (α ∘ tr) g := by
  unfold smear left
  congr 1
  funext y
  simp [coeff, kernel, tr, mul, Int.mul_comm]

-- The integrated action on x is the weighted first column.
def orbitSum (f : Mat → Int) : Int × Int :=
  (total fun y => f y * y.a, total fun y => f y * y.c)

theorem fixation (f : Mat → Int) (h : ∀ g ∈ square, left f g = kernel g) :
    orbitSum f = (1,0) := by
  have he := h idM (by decide)
  have hr := h r (by decide)
  apply Prod.ext
  · simpa [orbitSum, left, kernel, coeff, tr, mul, idM] using he
  · simpa [orbitSum, left, kernel, coeff, tr, mul, r] using hr

-- r and s have equal first columns but different first rows.
def f (y : Mat) : Int := if y = idM ∨ y = r then 1 else if y = s then -1 else 0
def α := f ∘ tr

theorem reproducing :
    (∀ g ∈ square, smear α g = coeff g ∧ left f g = kernel g) ∧
    orbitSum f = (1,0) := by decide

theorem wrongOrder :
    (∀ g ∈ square, right α g = kernel g) ∧
    left α r = -2 ∧ kernel r = 0 ∧
    orbitSum α = (1,-2) ∧ orbitSum α ≠ (1,0) := by decide

#print axioms model
#print axioms order
#print axioms fixation
#print axioms reproducing
#print axioms wrongOrder
end KernelReproduction
