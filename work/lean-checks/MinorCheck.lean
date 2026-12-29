import Std

/- SharpMinors.lean 232–271 and BlockFittingBound.lean 75–82.
For diagonal entries 2^u, 2^v and modulus 2^n, omit zero determinants.
Each column can use its original row or its own modulus row.
The exponents encode normalized valuations. The finite count below
checks one actual kernel independently of this encoding. -/
namespace MinorCheck

def leastMinor (u v n : Nat) :=
  min (min (u + v) (u + n)) (min (n + v) (n + n))

theorem diagonal (u v n : Nat) :
    leastMinor u v n = min u n + min v n := by
  unfold leastMinor
  omega

theorem belowModulus (u v n b : Nat) (h : leastMinor u v n ≤ b) (hb : b < n) :
    u + v ≤ b := by
  rw [diagonal] at h
  omega

def residues := [0, 1, 2, 3]
def solutions := (residues.flatMap fun x => residues.map fun y => (x, y)).filter
  fun (x, y) => 2 * x % 4 == 0 && 8 * y % 4 == 0

theorem mixedRows :
    solutions.length = 2 ^ leastMinor 1 3 2 ∧
    leastMinor 1 3 2 < min (1 + 3) (2 + 2) := by decide

theorem equalityFails :
    leastMinor 0 3 2 = 2 ∧ ¬ (0 + 3 ≤ 2) := by decide

#print axioms diagonal
#print axioms belowModulus
#print axioms mixedRows
#print axioms equalityFails
end MinorCheck
