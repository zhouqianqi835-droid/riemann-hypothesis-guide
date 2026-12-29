import Std

/- Model the coefficient recovery in FrobeniusCongruence.lean 230–251
over the integers. For x = X² + higher terms and P = R − 1, table i j
stands for [X^(2i)] x^j. The diagonal is one and entries j > i vanish.
The row equation below takes those two facts as given. -/
namespace FrobeniusCheck

def lower (c : Nat → Int) (row : Nat → Int) : Nat → Int
  | 0 => 0
  | n + 1 => lower c row n + c n * row n

theorem lower_dvd (π : Int) (c row : Nat → Int) (i : Nat)
    (h : ∀ j < i, π ∣ c j) : π ∣ lower c row i := by
  induction i with
  | zero => exact Int.dvd_zero π
  | succ n ih =>
    exact Int.dvd_add (ih (fun j hj => h j (by omega)))
      (Int.dvd_mul_of_dvd_left (h n (by omega)))

theorem recover (π : Int) (q : Nat) (c : Nat → Int) (table : Nat → Nat → Int)
    (low : ∀ i, 2 * i < q → π ∣ lower c (table i) i + c i)
    (degree : ∀ i, q ≤ 2 * i → c i = 0) (i : Nat) : π ∣ c i := by
  induction i using Nat.strongRecOn with
  | ind i ih =>
    by_cases hi : 2 * i < q
    · have hs := Int.dvd_sub (low i hi) (lower_dvd π c (table i) i ih)
      rwa [show lower c (table i) i + c i - lower c (table i) i = c i by omega] at hs
    · rw [degree i (by omega)]
      exact Int.dvd_zero π

-- With x = X² and P = X⁴ the first visible term is X⁸.
-- All rows below q = 7 vanish but the coefficient at i = 4 is a unit.
theorem degree_counterexample :
    ∃ c : Nat → Int, (∀ i, 2 * i < 7 → (7 : Int) ∣ lower c (fun _ => 0) i + c i) ∧
      ¬ (7 : Int) ∣ c 4 := by
  refine ⟨fun i => if i = 4 then 1 else 0, ?_, by decide⟩
  intro i hi
  have : i = 0 ∨ i = 1 ∨ i = 2 ∨ i = 3 := by omega
  rcases this with rfl | rfl | rfl | rfl <;> decide

#print axioms recover
#print axioms degree_counterexample

end FrobeniusCheck
