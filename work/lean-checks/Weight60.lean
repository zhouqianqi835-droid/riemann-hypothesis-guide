/- AmplitudeSums 717–799. Two orbits with two presentations each.
   Each row of weights has total m, clearing a common denominator.
   Values can have either sign. The orbit action preserves the kernel. -/
namespace Weight60

structure Weights where
  a : Int
  b : Int
  c : Int
  d : Int

abbrev normalized (w : Weights) (m : Int) := w.a + w.b = m ∧ w.c + w.d = m

def apply (w : Weights) (x y z t : Int) :=
  w.a*x + w.b*y + (w.c*z + w.d*t)

theorem regroup {w : Weights} {m : Int} (h : normalized w m) (x z : Int) :
    apply w x x z z = m*x + m*z := by
  unfold apply
  rw [← Int.add_mul, ← Int.add_mul, h.1, h.2]

theorem change {u v : Weights} {m : Int} (hu : normalized u m) (hv : normalized v m)
    {x y z t : Int} (h₁ : x = y) (h₂ : z = t) :
    apply u x y z t = apply v x y z t := by
  subst y
  subst t
  exact (regroup hu x z).trans (regroup hv x z).symm

-- Equality of the grand totals is too weak, even for invariant values.
theorem wrongTotals :
    let u : Weights := ⟨2,0,0,0⟩
    let v : Weights := ⟨1,0,1,0⟩
    apply u 1 1 1 1 = apply v 1 1 1 1 ∧ apply u 3 3 5 5 ≠ apply v 3 3 5 5 := by
  decide

-- Normalization alone does not compensate for a noninvariant kernel.
theorem wrongKernel :
    let u : Weights := ⟨1,0,1,0⟩
    let v : Weights := ⟨0,1,0,1⟩
    normalized u 1 ∧ normalized v 1 ∧ apply u 3 4 5 5 ≠ apply v 3 4 5 5 := by
  decide

#print axioms regroup
#print axioms change
#print axioms wrongTotals
#print axioms wrongKernel
end Weight60
