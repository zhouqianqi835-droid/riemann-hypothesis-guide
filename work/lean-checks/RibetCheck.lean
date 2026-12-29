import Std

/- A one-row case of RibetMethod.lean lines 150–206.
   Work in endomorphisms of integer columns. Take π and B₁ to be identities.
   B has rows (2,1) and (1,2), so P(X) = det(B − XI) = 3 − 4X + X².
   The relation B Y = Y R forces Y P(R) = 0 when Y is linear.
   The calculation below only uses intertwining, since each coefficient
   acts on the output of Y. The counterexample uses linear maps. -/

namespace RibetCheck

abbrev Vec := Int × Int

def B (v : Vec) : Vec := (2 * v.1 + v.2, v.1 + 2 * v.2)

def combine (v w z : Vec) : Vec :=
  (3 * v.1 - 4 * w.1 + z.1, 3 * v.2 - 4 * w.2 + z.2)

theorem cayleyHamilton (v : Vec) : combine v (B v) (B (B v)) = (0, 0) := by
  apply Prod.ext <;> simp [combine, B] <;> omega

theorem rightAction (Y R : Vec → Vec) (h : ∀ v, B (Y v) = Y (R v)) (v : Vec) :
    combine (Y v) (Y (R v)) (Y (R (R v))) = (0, 0) := by
  rw [← h (R v), ← h v]
  exact cayleyHamilton _

def column (v : Vec) : Vec := (v.1, v.1)
def diag (v : Vec) : Vec := (3 * v.1, 0)

theorem orderMatters :
    (∀ v, B (column v) = column (diag v)) ∧
    combine (column (1, 0)) (diag (column (1, 0))) (diag (diag (column (1, 0)))) ≠ (0, 0) := by
  constructor
  · intro v
    apply Prod.ext <;> simp [B, column, diag] <;> omega
  · decide

#print axioms cayleyHamilton
#print axioms rightAction
#print axioms orderMatters

end RibetCheck
