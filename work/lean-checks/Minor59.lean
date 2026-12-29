/- PositiveType 153–205. A complete two by two example over F₂.
   We count signs before dividing by the four choices of v. -/
namespace Minor59

structure Vec where
  x : Bool
  y : Bool

structure Mat where
  a : Bool
  b : Bool
  c : Bool
  d : Bool

def total (f : Vec → Int) :=
  f ⟨false,false⟩ + f ⟨false,true⟩ + f ⟨true,false⟩ + f ⟨true,true⟩

def row (m : Mat) (u : Vec) : Vec :=
  ⟨(u.x && m.a) ^^ (u.y && m.c), (u.x && m.b) ^^ (u.y && m.d)⟩

def sign (r v : Vec) : Int :=
  if (r.x && v.x) ^^ (r.y && v.y) then -1 else 1

def zeroRow (r : Vec) : Int := if r.x || r.y then 0 else 1

theorem filterRow (r : Vec) : total (sign r) = 4 * zeroRow r := by
  obtain ⟨x,y⟩ := r
  cases x <;> cases y <;> decide

def singular (m : Mat) : Bool := (m.a && m.d) == (m.b && m.c)
def count (m : Mat) := total (fun u => zeroRow (row m u))
def sumSigns (m : Mat) := total (fun u => total (sign (row m u)))

theorem countBySigns (m : Mat) : sumSigns m = 4 * count m := by
  unfold sumSigns count
  simp only [filterRow]
  simp only [total, Int.mul_add]

theorem detTest (m : Mat) : singular m = true ↔ 2 ≤ count m := by
  obtain ⟨a,b,c,d⟩ := m
  cases a <;> cases b <;> cases c <;> cases d <;> decide

-- Counting the kernel gives an upper bound for twice the indicator.
-- At the zero matrix there are four witnesses, so equality fails.
theorem slack : 2 < count ⟨false,false,false,false⟩ := by decide

#print axioms filterRow
#print axioms countBySigns
#print axioms detTest
#print axioms slack
end Minor59
