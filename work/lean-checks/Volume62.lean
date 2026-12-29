/- Discriminants 514–531. Integer two-dimensional model of a basis
   change. The Gram determinant squares the index factor. -/
namespace Volume62

def det (a b c d : Int) := a*d-b*c
def gram (a b c d : Int) := (a*a+c*c)*(b*b+d*d) - (a*b+c*d)*(a*b+c*d)

theorem square (a b c d : Int) : gram a b c d = det a b c d * det a b c d := by
  unfold gram det
  grind

theorem change (a b c d u v w t : Int) :
    gram (a*u+b*w) (a*v+b*t) (c*u+d*w) (c*v+d*t) =
      gram a b c d * (det u v w t * det u v w t) := by
  have h : det (a*u+b*w) (a*v+b*t) (c*u+d*w) (c*v+d*t) =
      det a b c d * det u v w t := by
    unfold det
    grind
  rw [square, h, square]
  grind

theorem exampleIndex : gram 2 1 0 3 = 36 ∧ det 2 1 0 3 = 6 := by decide
#print axioms square
#print axioms change
#print axioms exampleIndex
end Volume62
