import Std

/- Integer tests of New/OneLift/FalseLifts/BottomOfTower.lean 1273–1367,
1426–1455. At a bad center one nonzero residue row gives a nonempty
family of translated forms. Assume its sum is zero and each shear fixes
the test so all pairings agree. Only additivity of the pairing is used.
The adelic shear lift, equivariance and the chosen-place annihilation
hypothesis are inputs, as are the conjugate-linear pairing laws over ℂ.
Here the forms have two integer coordinates and the output is integral. -/
namespace TowerBottom

abbrev Form := Int × Int

def total : List Form → Form
  | [] => (0, 0)
  | (a, b) :: xs => (a + (total xs).1, b + (total xs).2)

theorem badClass (B : Form → Int) (y : Form) (xs : List Form)
    (hadd : ∀ a b c d : Int, B (a + c, b + d) = B (a,b) + B (c,d))
    (hne : xs ≠ []) (hsum : total xs = (0, 0))
    (hfix : ∀ z ∈ xs, B z = B y) : B y = 0 := by
  have hzero : B (0,0) = 0 := by
    have h := hadd 0 0 0 0
    simp only [Int.add_zero] at h
    omega
  have count (zs : List Form) (hz : ∀ z ∈ zs, B z = B y) :
      B (total zs) = (zs.length : Int) * B y := by
    induction zs with
    | nil => simp [total, hzero]
    | cons z zs ih =>
      obtain ⟨a,b⟩ := z
      have ht := ih (fun z h => hz z (by simp [h]))
      have hh := hz (a,b) (by simp)
      simp only [total, hadd, hh, ht, List.length_cons, Int.natCast_add,
        Int.natCast_one, Int.add_mul, Int.one_mul, Int.add_comm]
  have h := count xs hfix
  rw [hsum, hzero] at h
  exact (Int.mul_eq_zero.mp h.symm).resolve_left (by simp [hne])

/- Rank one over F₃ with row λ = 1. The allowed columns give nonzero
determinants 1+v. The twist-place block action scales by the inverse
character, which for the nontrivial sign character is the same sign. -/
def det (v : Nat) : Nat := (1 + v) % 3

def twist (χ : Nat → Int) (y : Form) : List Form :=
  ([0,1,2].filter fun v => det v != 0).map fun v =>
    (χ (det v) * y.1, χ (det v) * y.2)

def sign (s : Nat) : Int := if s = 1 then 1 else -1

theorem twistSum (y : Form) : total (twist sign y) = (0, 0) := by
  change total [(1 * y.1, 1 * y.2), (-1 * y.1, -1 * y.2)] = _
  simp [total, Int.add_right_neg]

theorem twistKills (B : Form → Int) (y : Form)
    (hadd : ∀ a b c d : Int, B (a + c, b + d) = B (a,b) + B (c,d))
    (hfix : ∀ z ∈ twist sign y, B z = B y) : B y = 0 :=
  badClass B y (twist sign y) hadd (by intro h; cases h) (twistSum y) hfix

-- The subgroup having a zero sum alone allows cancellation between
-- unequal tests. With trivial character all tests agree but the sum survives.
theorem missingFixation :
    total (twist sign (1,0)) = (0,0) ∧
    (twist sign (1,0)).map Prod.fst = [1,-1] ∧ (1 : Int) ≠ 0 := by decide

theorem trivialCharacter :
    total (twist (fun _ => 1) (1,0)) = (2,0) ∧
    (twist (fun _ => 1) (1,0)).map Prod.fst = [1,1] := by decide

#print axioms badClass
#print axioms twistSum
#print axioms twistKills
#print axioms missingFixation
#print axioms trivialCharacter

end TowerBottom
