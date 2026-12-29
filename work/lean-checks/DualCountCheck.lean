import Std

/-!
TateIndexFormula.lean 319–373. Write k = ℓ−1 and I = [C : sB].
Use a common positive denominator d for q_C = c/d and index(t) = a/d.
Then q_N = a^k/d^k and q_B = b/d^(k+1). The check starts after
exactness and the cyclotomic calculation supply the numerator relations.
-/

namespace DualCountCheck

theorem combine (k I a b c : Nat) (hC : c = I * a) (hB : b = c * a ^ k) :
    I ^ k * b = c ^ (k + 1) := by
  rw [hB, Nat.mul_left_comm, ← Nat.mul_pow, ← hC, Nat.pow_succ, Nat.mul_comm]

/- Take B=C=ℤ/2 with addition XOR and ℓ=2. Both σ and j are the identity.
The norm is doubling, so s=0. The maps are given by their complete tables. -/
def sigma (x : Bool) := x
def j (x : Bool) := x
def s (x : Bool) := x ^^ sigma x
def delta (x : Bool) := sigma x ^^ x

theorem other_conditions :
    (∀ x y, j (x ^^ y) = (j x ^^ j y) ∧
      s (x ^^ y) = (s x ^^ s y) ∧ sigma (x ^^ y) = (sigma x ^^ sigma y)) ∧
    (∀ x, sigma (sigma x) = x ∧ s (j x) = (x ^^ x)) ∧
    (∀ x y, j x = j y → x = y) ∧
    (∀ x, delta x = false ↔ ∃ y, j y = x) := by decide

theorem exactness_fails :
    ∃ x, s x = false ∧ ¬ ∃ y, delta y = x := by decide

def elems := [false, true]
def kerSize (f : Bool → Bool) := (elems.filter fun x => !(f x)).length
def indexSize (f : Bool → Bool) := elems.length / (elems.map f).eraseDups.length

/-- Doubling has index two and kernel size two, so both q values are one.
The predicted equation fails with k=1. -/
theorem formula_fails :
    let twice := fun x : Bool => x ^^ x
    let q := indexSize twice / kerSize twice
    indexSize twice = 2 ∧ kerSize twice = 2 ∧ q = 1 ∧
      indexSize s = 2 ∧ (indexSize s) ^ 1 * q ≠ q ^ 2 := by decide

#print axioms combine
#print axioms other_conditions
#print axioms exactness_fails
#print axioms formula_fails

end DualCountCheck
