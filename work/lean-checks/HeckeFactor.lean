import Std

/-!
Finite scalar check for Lib/Weil/Unramified/HeckeTransfer.lean 159–194 and 428–451.
After the two subspace sums have been evaluated and the nonzero Frobenius
scalars cancelled, the common residue rank is r, with r ≤ n and m = n + k.
We assume those inputs and model the remaining identity over integers. The
Boolean records the *same* integrality test for a matrix and its transpose.
No assertion about local fields, the Weil action or convergence is made here.
-/

namespace HeckeFactor

/-- First factor followed by the product at the next argument. -/
def segment (q : Int) : Nat → Int → Int
  | 0, _ => 1
  | j+1, x => (1 - x) * segment q j (q * x)

theorem splitSegment (q : Int) (k l : Nat) (x : Int) :
    segment q (k+l) x = segment q k x * segment q l (q^k * x) := by
  induction k generalizing x with
  | zero => simp [segment]
  | succ k ih =>
    rw [Nat.succ_add]
    simp only [segment, ih, Int.pow_succ, Int.mul_assoc]

def value (integral : Bool) (q : Int) (width rank : Nat) (x : Int) : Int :=
  if integral then segment q (width-rank) x else 0

theorem transfer (integral : Bool) (q x : Int) (m n k r : Nat)
    (size : m = n + k) (rankBound : r ≤ n) :
    value integral q m r x =
      segment q k x * value integral q n r (q^k * x) := by
  have delta : m - r = k + (n - r) := by omega
  cases integral <;> simp [value, delta, splitSegment q k]

-- With q = 2, k = 1 and a one-dimensional source kernel, dropping
-- the q^k shift gives 4 instead of 6 at x = -1.
theorem exampleValues :
    value true 2 3 1 (-1) = 6 ∧ segment 2 1 (-1) * value true 2 2 1 (-1) = 4 := by
  decide

theorem missingShift :
    value true 2 3 1 (-1) ≠ segment 2 1 (-1) * value true 2 2 1 (-1) := by
  decide

-- A fictitious rank above the width makes truncated subtraction
-- lose the extra dimension. This shows why rankBound is used.
theorem impossibleRank :
    value true 2 3 3 (-1) ≠ segment 2 1 (-1) * value true 2 2 3 (2 * (-1)) := by
  decide

-- An integral matrix and its transpose must pass the same test.
theorem mismatchedSupport :
    value false 2 3 1 (-1) ≠ segment 2 1 (-1) * value true 2 2 1 (2 * (-1)) := by
  decide

#print axioms splitSegment
#print axioms transfer
#print axioms exampleValues
#print axioms missingShift
#print axioms impossibleRank
#print axioms mismatchedSupport

end HeckeFactor
