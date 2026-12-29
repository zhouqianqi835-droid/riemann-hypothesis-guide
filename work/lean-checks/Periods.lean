import Std

/- ChowlaSelberg.lean 631–642. Work in additive notation for the
valuation of each chosen representative b(c) at a fixed prime.
The list enumerates the classes. Permutation encodes bijective squaring.
The second statement models a group of order two by residues mod 2. -/
namespace PeriodsCheck

theorem balanced {C : Type} (xs : List C) (sq : C → C) (b : C → Int)
    (permutation : (xs.map sq).Perm xs) :
    (xs.map (fun c => b (sq c) - b c)).sum = 0 := by
  have diff (ys : List C) :
      (ys.map (fun c => b (sq c) - b c)).sum =
      ((ys.map sq).map b).sum - (ys.map b).sum := by
    induction ys with
    | nil => simp
    | cons a ys ih =>
      simp only [List.map_cons, List.sum_cons, ih]
      omega
  have permSum {ys zs : List Int} (h : ys.Perm zs) : ys.sum = zs.sum := by
    induction h with
    | nil => rfl
    | cons _ _ ih => simp [ih]
    | swap => simp only [List.sum_cons]; omega
    | trans _ _ h₁ h₂ => exact h₁.trans h₂
  rw [diff, permSum (permutation.map b), Int.sub_self]

-- Doubling sends both residues to zero. The two differences still
-- represent 0 and 1, but their sum cannot vanish for any such lifts.
theorem even_counterexample (u v : Int) (hu : u % 2 = 0) (hv : v % 2 = 1) :
    (u - u) % 2 = 0 ∧ (u - v) % 2 = 1 ∧ (u - u) + (u - v) ≠ 0 := by
  omega

#print axioms balanced
#print axioms even_counterexample

end PeriodsCheck

