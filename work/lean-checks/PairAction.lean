import Std

/- Integer 2 × 2 model of DualPair/Kronecker.lean 32–46 and
DualPair/WeilAction.lean 113–142, 263–283. Entries are listed row first.
The arguments gi and hi stand for supplied inverses. The representation
test uses reverse order for the source inverse of a product. We test
inverse substitution on functions as in the rational-point law, without
modeling adeles, determinant characters or the Weil representation. -/
namespace PairAction

structure Mat where
  a : Int
  b : Int
  c : Int
  d : Int
  deriving DecidableEq, Repr

def tr (x : Mat) : Mat := ⟨x.a, x.c, x.b, x.d⟩

def mul (x y : Mat) : Mat :=
  ⟨x.a*y.a + x.b*y.c, x.a*y.b + x.b*y.d,
   x.c*y.a + x.d*y.c, x.c*y.b + x.d*y.d⟩

def row (p q r s : Int) (x : Mat) : Int :=
  p*r*x.a + p*s*x.b + q*r*x.c + q*s*x.d

def kron (h k x : Mat) : Mat :=
  ⟨row h.a h.b k.a k.b x, row h.a h.b k.c k.d x,
   row h.c h.d k.a k.b x, row h.c h.d k.c k.d x⟩

def act (gi h x : Mat) : Mat := mul (mul h x) gi
def pull (g hi : Mat) (f : Mat → Int) (x : Mat) : Int := f (act g hi x)

theorem rowFirst (gi h x : Mat) : kron h (tr gi) x = act gi h x := by
  simp [kron, tr, row, act, mul]
  all_goals grind

theorem associative (x y z : Mat) : mul (mul x y) z = mul x (mul y z) := by
  simp [mul]
  all_goals grind

theorem compose (gi h ki l x : Mat) :
    act gi h (act ki l x) = act (mul ki gi) (mul h l) x := by
  simp only [act, associative]

theorem pullCompose (g hi k li : Mat) (f : Mat → Int) (x : Mat) :
    pull g hi (pull k li f) x = pull (mul g k) (mul li hi) f x := by
  simp only [pull, compose]

def unitMat : Mat := ⟨1,0,0,1⟩
def g : Mat := ⟨0,-1,1,0⟩
def gi : Mat := tr g
def h : Mat := ⟨0,1,1,0⟩
def x : Mat := ⟨1,2,3,4⟩

theorem orthogonal :
    mul g gi = unitMat ∧ mul gi g = unitMat ∧ tr h = h ∧ mul h h = unitMat := by
  decide

theorem omittedTranspose :
    act gi h x = ⟨-4,3,-2,1⟩ ∧ kron h gi x = ⟨4,-3,2,-1⟩ ∧
    kron h gi x ≠ act gi h x := by decide

theorem wrongSubstitution :
    pull g h Mat.a x = 4 ∧ (act gi h x).a = -4 ∧
    pull g h Mat.a x ≠ (act gi h x).a := by decide

theorem wrongOrder :
    act h unitMat (act gi unitMat x) = ⟨1,-2,3,-4⟩ ∧
    act (mul h gi) unitMat x = ⟨-1,2,-3,4⟩ ∧
    act (mul h gi) unitMat x ≠ act h unitMat (act gi unitMat x) := by decide

#print axioms rowFirst
#print axioms associative
#print axioms compose
#print axioms pullCompose
#print axioms orthogonal
#print axioms omittedTranspose
#print axioms wrongSubstitution
#print axioms wrongOrder
end PairAction
