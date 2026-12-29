import Std

/-!
# Point classes under the line-product map

Lib/Cohomology/PointClass/ProjectiveNonvanishing.lean, lines 879–924.
This integer model starts after off-weight vanishing has reduced the product
formula to its sole surviving term. The integer maps stand for restriction,
cup with η and comparison on the product. The hypotheses supply their
zero tests and the pullback formula. The model checks cancellation of the
signed coefficient and the successor argument. It assumes the geometric
inputs and makes no claim to compute cohomology.
-/

namespace Line47

def detectsZero (f : Int → Int) : Prop := ∀ x, f x = 0 ↔ x = 0

def weighted (n d : Nat) (negative : Bool) (v : Int) : Int :=
  (if negative then -1 else 1) * (n : Int) * ((d : Int) + 1) * v

theorem coefficient (n d : Nat) (negative : Bool) (hn : n ≠ 0) :
    detectsZero (weighted n d negative) := by
  have h₁ : (d : Int) + 1 ≠ 0 := by omega
  intro v
  cases negative <;> simp [weighted, Int.mul_eq_zero, h₁, hn]

theorem key_iff (n d : Nat) (negative : Bool) (hn : n ≠ 0)
    (restrict cup compare : Int → Int)
    (hr : detectsZero restrict) (hη : detectsZero cup) (hc : detectsZero compare)
    (ξ pulled : Int)
    (formula : pulled = weighted n d negative (compare (cup ξ))) :
    pulled = 0 ↔ restrict ξ = 0 := by
  rw [formula, coefficient n d negative hn, hc, hη, hr]

theorem successor (n d : Nat) (negative : Bool) (hn : n ≠ 0)
    (restrict cup compare pull : Int → Int)
    (hr : detectsZero restrict) (hη : detectsZero cup) (hc : detectsZero compare)
    (hp : pull 0 = 0) (ξ next : Int)
    (formula : pull next = weighted n d negative (compare (cup ξ)))
    (ih : restrict ξ ≠ 0) : next ≠ 0 := by
  intro h
  apply ih
  apply (key_iff n d negative hn restrict cup compare hr hη hc ξ _ formula).mp
  exact (congrArg pull h).trans hp

/-- With multiplicity zero even identity maps and a nonzero lower class
permit a vanishing successor. Only the multiplicity hypothesis fails. -/
theorem zero_multiplicity :
    ∃ (n d : Nat) (negative : Bool) (restrict cup compare pull : Int → Int) (ξ next : Int),
      n = 0 ∧ detectsZero restrict ∧ detectsZero cup ∧ detectsZero compare ∧
      pull 0 = 0 ∧ pull next = weighted n d negative (compare (cup ξ)) ∧
      restrict ξ ≠ 0 ∧ next = 0 := by
  exact ⟨0, 2, true, id, id, id, id, 1, 0, rfl, fun _ => Iff.rfl, fun _ => Iff.rfl,
    fun _ => Iff.rfl, rfl, by decide, by decide, rfl⟩

#print axioms coefficient
#print axioms key_iff
#print axioms successor
#print axioms zero_multiplicity

end Line47
