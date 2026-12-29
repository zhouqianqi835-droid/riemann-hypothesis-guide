import Init

/-!
# The last head entry

Gains.lean 618–619, 637–642 and 685–690, with 914–917 and 955–959.
Each table row stores a residue and its inverse. Check the root coefficient
M⁻¹(p/q − 1) = −ξp and its rescaling by p⁻¹, where
ξ = M⁻¹(p⁻¹ − q⁻¹). These finite rings model only the scalar algebra.
No assertion about a place, a measure or Parseval is made here.
-/

namespace Gain56

def diff (m a b : Nat) := (a % m + m - b % m) % m

def freq (m mi pi qi : Nat) := mi * diff m pi qi % m

def checkTable (m : Nat) (rows : List (Nat × Nat)) : Bool :=
  rows.all fun M =>
    M.1 * M.2 % m == 1 &&
    rows.all fun p =>
      rows.all fun q =>
        let ξ := freq m M.2 p.2 q.2
        let twist := M.2 * diff m (p.1 * q.2) 1 % m
        twist == diff m 0 (ξ * p.1) &&
        twist * p.2 % m == diff m 0 ξ

set_option maxHeartbeats 1000000 in
theorem coefficients :
    checkTable 5 [(1,1),(2,3),(3,2),(4,4)] = true ∧
    checkTable 8 [(1,1),(3,3),(5,5),(7,7)] = true := by
  decide

-- M = 1, p = 2, q = 1 modulo 5. The sign matters.
theorem signed_unit_example :
    freq 5 1 3 1 = 2 ∧ 2 * 3 % 5 = 1 ∧
    diff 5 2 1 = diff 5 0 (2 * 2) ∧ diff 5 2 1 ≠ 2 * 2 % 5 := by
  decide

-- M = p = 1, q = 3 modulo 8. Different units give a nonzero nonunit ξ.
theorem distinct_insufficient :
    1 ≠ (3 : Nat) ∧ 1 * 1 % 8 = 1 ∧ 3 * 3 % 8 = 1 ∧
    freq 8 1 1 3 ≠ 0 ∧ ∀ z : Nat, freq 8 1 1 3 * z % 8 ≠ 1 := by
  refine ⟨by decide, by decide, by decide, by decide, ?_⟩
  intro z
  change 6 * z % 8 ≠ 1
  omega

#print axioms coefficients
#print axioms signed_unit_example
#print axioms distinct_insufficient

end Gain56
