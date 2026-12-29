import Init

/- RealShells.lean 88–115 and its use at 452–457.
   Work in integral ticks with 'unit' ticks per unit of height. B t means all
   entries satisfy the threshold t. The threshold R represents T^(99 n).
   This checks only the discrete shell argument, independent of the analysis. -/
namespace Band55

def height (unit i : Nat) : Nat := unit * 2 ^ i

def LeastShell (B : Nat → Prop) (unit i : Nat) : Prop :=
  B (height unit i) ∧ ∀ j, B (height unit j) → i ≤ j

theorem outside {B : Nat → Prop} {unit i R : Nat}
    (mono : ∀ {x y}, x ≤ y → B x → B y)
    (positive : 0 < unit) (shell : LeastShell B unit i)
    (floor : unit ≤ R) (half : 2 * R ≤ height unit i) : ¬ B R := by
  intro inside
  cases i with
  | zero =>
    have twice : R < R + R := Nat.lt_add_of_pos_right (Nat.lt_of_lt_of_le positive floor)
    have eq : 2 * R = R + R := (Nat.mul_comm _ _).trans (Nat.mul_two R)
    have base : height unit 0 = unit := Nat.mul_one _
    exact Nat.not_le_of_lt twice (Nat.le_trans
      (Nat.le_trans (Nat.le_of_eq eq.symm) half)
      (Nat.le_trans (Nat.le_of_eq base) floor))
  | succ j =>
    have step : height unit (j+1) = height unit j * 2 := by
      exact (Nat.mul_assoc unit (2 ^ j) 2).symm
    have previous : R ≤ height unit j := Nat.le_of_mul_le_mul_right
      (Nat.le_trans (Nat.le_of_eq (Nat.mul_comm R 2))
        (Nat.le_trans half (Nat.le_of_eq step))) (by decide)
    exact Nat.not_succ_le_self j (shell.2 j (mono previous inside))

abbrev fits (entry bound : Nat) : Prop := entry ≤ bound

theorem fits_mono (entry : Nat) {x y : Nat} (h : x ≤ y) :
    fits entry x → fits entry y := fun hx => Nat.le_trans hx h

-- Without leastness the same entry fits at height 2 and at threshold 1.
theorem upper_only :
    fits 1 (height 1 1) ∧ 1 ≤ (1 : Nat) ∧ 2 * 1 ≤ height 1 1 ∧
    fits 1 1 ∧ ¬ LeastShell (fits 1) 1 1 := by
  refine ⟨by decide, by decide, by decide, by decide, fun h => ?_⟩
  exact Nat.not_succ_le_self 0 (h.2 0 (by decide))

-- With two ticks per unit, R = 1 represents one half. Index zero
-- has no earlier shell, even when the entry fits this small ball.
theorem below_one :
    0 < (2 : Nat) ∧ LeastShell (fits 1) 2 0 ∧ 2 * 1 ≤ height 2 0 ∧
    fits 1 1 ∧ ¬ (2 ≤ (1 : Nat)) := by
  exact ⟨by decide, ⟨by decide, fun j _ => Nat.zero_le j⟩,
    by decide, by decide, by decide⟩

#print axioms outside
#print axioms fits_mono
#print axioms upper_only
#print axioms below_one

end Band55
