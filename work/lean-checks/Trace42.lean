import Std

/- Pseudorepresentations.lean 431–438, 480–508, 598–613.
   Integral scalar model. Index m here is the source's m+1.
   For y² = l y the moments p m = τ(y^(m+1)) are l^m * τ(y).
   This checks the Newton step after the trace identity is supplied. -/
namespace Trace42

def newton (p : Nat → Int) : Nat → Nat → Int
  | 0, _ => 1
  | j+1, m => p m * newton p j 0 - j * newton p j (m+1)

def factors (t l : Int) : Nat → Int
  | 0 => 1
  | j+1 => (t - j * l) * factors t l j

theorem scaled {p : Nat → Int} {t l : Int} (hp : ∀ m, p m = l^m * t)
    (d m : Nat) : newton p (d+1) m = l^m * factors t l (d+1) := by
  induction d generalizing m with
  | zero => simp [newton, factors, hp]
  | succ d ih =>
    rw [newton, hp, ih 0, ih (m+1), Int.pow_zero, Int.pow_succ]
    conv => rhs; rw [factors]
    clear hp ih
    generalize l^m = a
    grind

theorem bounded {p : Nat → Int} {t l : Int} (hp : ∀ m, p m = l^m * t)
    (d : Nat) (h : newton p (d+1) 0 = 0) : ∃ j : Nat, j ≤ d ∧ t = j * l := by
  rw [scaled hp, Int.pow_zero, Int.one_mul] at h
  clear hp
  induction d with
  | zero => exact ⟨0, by decide, by simpa [factors] using h⟩
  | succ d ih =>
    rw [factors, Int.mul_eq_zero, Int.sub_eq_zero] at h
    cases h with
    | inl e => exact ⟨d+1, Nat.le_refl _, e⟩
    | inr e =>
      obtain ⟨j, hj, he⟩ := ih e
      exact ⟨j, Nat.le.step hj, he⟩

theorem squareZero {p : Nat → Int} {t : Int} (hp : ∀ m, p m = (0:Int)^m * t)
    (d : Nat) (h : newton p (d+1) 0 = 0) : t = 0 := by
  obtain ⟨_, _, he⟩ := bounded hp d h
  simpa using he

-- A one-dimensional scalar -1 has vanishing second Newton expression
-- but is not idempotent. Taking l = 1 would give a false multiplicity.
theorem missingScaling :
    let p := fun m : Nat => (-1 : Int)^(m+1)
    newton p 2 0 = 0 ∧ p 1 ≠ 1^1 * p 0 ∧
    ¬ ∃ j : Nat, j ≤ 1 ∧ p 0 = j * (1 : Int) := by
  refine ⟨by decide, by decide, ?_⟩
  rintro ⟨j, _, he⟩
  simp at he

#print axioms scaled
#print axioms bounded
#print axioms squareZero
#print axioms missingScaling

end Trace42
