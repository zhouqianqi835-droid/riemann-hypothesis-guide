import Std

/- HighestVectorsAndFiltration.lean 495–528 and 582–621.
For one noncompact letter (a,b), u,v are the two entries of Λ, ra,rb
the compact 2ρ counts and sa,sb the noncompact counts. Other coordinates
cancel in the change of compact Casimir. The word selection, gap, count
bounds and full Casimir lower estimate are inputs from the source.
The negative examples test the arithmetic implications alone. They make
no assertion that a representation supplies a corresponding highest vector. -/
namespace RigidityWeight

def term (u r : Int) : Int := u * (u + r)

def gain (u v ra rb : Int) : Int :=
  term (u + 1) ra + term (v - 1) rb - (term u ra + term v rb)

theorem expansion (u v ra rb : Int) :
    gain u v ra rb = 2 * (u - v) + 2 + (ra - rb) := by
  unfold gain term
  grind

theorem firstStep (n : Nat) (hn : 1 ≤ n)
    (a b u v ra rb sa sb : Int)
    (ha : 2 * u = a + sa - ra) (hb : 2 * v = b + sb - rb)
    (hsa : -(n : Int) ≤ sa) (hsb : sb ≤ (n : Int))
    (gap : 1000 * (n : Int)^3 ≤ a - b ∨ 1000 * (n : Int)^3 ≤ b - a)
    (lower : -(n : Int)^3 - 2 ≤ a - b) :
    1000 * (n : Int)^3 ≤ a - b ∧ 4 * (n : Int) + 2 ≤ gain u v ra rb := by
  have hc : n ≤ n^3 := by
    have h := Nat.mul_le_mul (Nat.mul_le_mul hn hn) (Nat.le_refl n)
    simpa [Nat.pow_succ] using h
  have hci : (n : Int) ≤ (n : Int)^3 := by
    simpa using Int.ofNat_le.mpr hc
  rw [expansion]
  omega

-- Given the first-step lower bound and an upper bound on commutator
-- squares, the extra two yield the cross-term estimate. Integer values
-- can also represent real rational data after clearing denominators.
theorem crossTerm (n base N C R : Int)
    (low : (base + 4*n + 2) * N ≤ base*N + 2*C + R)
    (high : R ≤ 4*n*N) : N ≤ C := by
  rw [Int.add_mul, Int.add_mul] at low
  omega

-- Two indices of opposite signs have compact counts 0 and 0.
-- At l=(4001,−4001), noncompact counts (1,−1) give Λ=(2001,−2001).
theorem largePositive :
    1000 * (2 : Int)^3 ≤ 4001 - (-4001) ∧
    gain 2001 (-2001) 0 0 = 8006 := by decide

-- Reversing the letter keeps separation but violates the full lower bound.
theorem gapAlone :
    1000 * (2 : Int)^3 ≤ 4001 - (-4001) ∧
    (-4001 : Int) - 4001 < -(2 : Int)^3 - 2 ∧
    gain (-2001) 2001 0 0 = -8002 ∧ gain (-2001) 2001 0 0 < 4*2+2 := by decide

-- At l=(−1,1), noncompact counts (−1,1) give Λ=(−1,1).
theorem lowerAlone :
    -(2 : Int)^3 - 2 ≤ (-1 : Int) - 1 ∧
    (1 : Int) - (-1) < 1000 * (2 : Int)^3 ∧
    gain (-1) 1 0 0 = -2 ∧ gain (-1) 1 0 0 < 4*2+2 := by decide

theorem noSpareTwo :
    let n : Int := 2
    let N : Int := 1
    let C : Int := 0
    let R := 4*n*N
    (4*n)*N ≤ 2*C + R ∧ R ≤ 4*n*N ∧ ¬ N ≤ C := by decide

#print axioms expansion
#print axioms firstStep
#print axioms crossTerm
#print axioms largePositive
#print axioms gapAlone
#print axioms lowerAlone
#print axioms noSpareTwo
end RigidityWeight
