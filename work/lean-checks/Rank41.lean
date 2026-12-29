import Std

/-!
# Removing two disjoint strings of characters

Multiplicity model for AllRanks.lean 303–333 (especially 324–327) and 490–499.
Assume the two trace differences already agree constituent by constituent.
Each table row records an irreducible type. We count its multiplicity weighted
by its dimension, which is one for an added character. Rows may have
multiplicity greater than one within a single string.

The proof checks nonnegativity and the remaining rank. It takes decomposition
and the constituent equations as inputs. It does not prove the representation
theorem, convergence of traces or the separate local Bézout argument.
-/

namespace Rank41

structure Row where
  left : Nat
  right : Nat
  extraL : Nat
  extraR : Nat

def balanced (x : Row) : Prop :=
  x.left + x.extraR = x.right + x.extraL

def separated (x : Row) : Prop :=
  x.extraL = 0 ∨ x.extraR = 0

def realizes (f : Row → Nat) (x : Row) : Prop :=
  x.left = f x + x.extraL ∧ x.right = f x + x.extraR

def residual (x : Row) : Nat := x.left - x.extraL

def total (xs : List Row) (f : Row → Nat) : Nat := (xs.map f).sum

theorem cancel (xs : List Row) (n t : Nat)
    (size : total xs Row.left = n + t)
    (extra : total xs Row.extraL = t)
    (agree : ∀ x ∈ xs, balanced x)
    (apart : ∀ x ∈ xs, separated x) :
    (∀ x ∈ xs, realizes residual x) ∧ total xs residual = n := by
  have h : ∀ x ∈ xs, realizes residual x := by
    intro x hx
    have eq := agree x hx
    have sep := apart x hx
    unfold balanced at eq
    unfold separated at sep
    unfold realizes residual
    omega
  have sumEq : ∀ ys : List Row, (∀ x ∈ ys, realizes residual x) →
      total ys Row.left = total ys residual + total ys Row.extraL := by
    intro ys
    induction ys with
    | nil => simp [total]
    | cons x ys ih =>
      intro hy
      have head := (hy x (by simp)).1
      have tail := ih (fun y hmem => hy y (List.mem_cons_of_mem _ hmem))
      simp only [total, List.map_cons, List.sum_cons] at tail ⊢
      omega
  have := sumEq xs h
  exact ⟨h, by omega⟩

/-- For n = 1 and t = 2 the two extra strings are [A,B] and [A,C].
The lifts are [B,B,B] and [B,B,C]. Both formal differences are 2B − A.
No actual table of nonnegative residual multiplicities has this difference. -/
def overlap : List Row :=
  [⟨0, 0, 1, 1⟩, ⟨3, 2, 1, 0⟩, ⟨0, 1, 0, 1⟩]

theorem overlapFails :
    total overlap Row.left = 1 + 2 ∧ total overlap Row.right = 1 + 2 ∧
    total overlap Row.extraL = 2 ∧ total overlap Row.extraR = 2 ∧
    (∀ x ∈ overlap, balanced x) ∧
    (∃ x ∈ overlap, x.extraL ≠ x.extraR) ∧
    ¬ ∃ f : Row → Nat, ∀ x ∈ overlap, realizes f x := by
  refine ⟨rfl, rfl, rfl, rfl, ?_, ⟨⟨3, 2, 1, 0⟩, by simp [overlap], by decide⟩, ?_⟩
  · simp [overlap, balanced]
  · rintro ⟨f, hf⟩
    have impossible : 0 = f ⟨0, 0, 1, 1⟩ + 1 := (hf ⟨0, 0, 1, 1⟩ (by simp [overlap])).1
    omega

#print axioms cancel
#print axioms overlapFails

end Rank41
