import Std

/- New/Determinant/Exchange/MatchingPartners.lean 424–492
   The proof cuts a row function into finitely many pieces (449–469).
   It then recovers from the column function the sum of the pieces moved
   and weighted by the determinant character (470–488). Check the inference
   at 489–492 abstractly. Assume those two decompositions, additivity of Λ,
   and invariance of Λ on each weighted move. No assumptions about topology
   or coset representatives are derived here. The list enumerates the pieces.
   See EquivariantDifference.lean 248–268 for the theta application.
-/
namespace Matching

variable {I V W Y : Type}

def total [Zero V] [Add V] (f : I → V) : List I → V
  | [] => 0
  | q :: qs => f q + total f qs

theorem recover_value [Zero V] [Add V] [Zero W] [Add W]
    (Λ : V → W) (add : ∀ x y, Λ (x + y) = Λ x + Λ y)
    (recover : Y → V) (column : Y) (row : V)
    (qs : List I) (piece weightedMove : I → V)
    (cut : row = total piece qs)
    (sectionEq : recover column = total weightedMove qs)
    (invariant : ∀ q ∈ qs, Λ (weightedMove q) = Λ (piece q)) :
    Λ (recover column) = Λ row := by
  rw [sectionEq, cut]
  clear sectionEq cut
  induction qs with
  | nil => rfl
  | cons q qs ih =>
    rw [total, total, add, add, invariant q (by simp)]
    exact congrArg (Λ (piece q) + ·) (ih fun i hi => invariant i (by simp [hi]))

#print axioms recover_value

/- Two positions and a character of order two. The second piece moves to
   the first position with weight −1. The recovered column records x − y.
   The signed functional respects that move. Ordinary addition respects
   the swap alone but does not descend through the recovered column.
-/
abbrev Row := Int × Int

local instance : Zero Row := ⟨(0, 0)⟩
local instance : Add Row := ⟨fun x y => (x.1 + y.1, x.2 + y.2)⟩

@[simp] theorem fst_add (p q : Row) : (p + q).1 = p.1 + q.1 := rfl
@[simp] theorem snd_add (p q : Row) : (p + q).2 = p.2 + q.2 := rfl
@[simp] theorem fst_zero : (0 : Row).1 = 0 := rfl
@[simp] theorem snd_zero : (0 : Row).2 = 0 := rfl

def pieces (p : Row) (q : Bool) : Row :=
  if q then (0, p.2) else (p.1, 0)

def shifted (p : Row) (q : Bool) : Row :=
  if q then (-p.2, 0) else (p.1, 0)

def signed (p : Row) := p.1 - p.2
def plain (p : Row) := p.1 + p.2
def recoverInt (c : Int) : Row := (c, 0)

theorem signed_descends (p : Row) :
    signed (recoverInt (p.1 - p.2)) = signed p := by
  have add : ∀ x y, signed (x + y) = signed x + signed y := by
    intro x y
    simp [signed]
    omega
  apply recover_value signed add recoverInt _ _ [false, true] (pieces p) (shifted p)
  · apply Prod.ext <;> simp [total, pieces]
  · apply Prod.ext <;> simp [total, shifted, recoverInt, Int.sub_eq_add_neg]
  · intro q _
    cases q <;> simp [signed, pieces, shifted]

theorem unweighted_fails :
    (∀ x y : Int, plain (y, x) = plain (x, y)) ∧
    ∃ p r : Row,
      total (shifted p) [false, true] = recoverInt 0 ∧
      total (shifted r) [false, true] = recoverInt 0 ∧
      plain p ≠ plain r := by
  exact ⟨fun x y => Int.add_comm y x, (1, 1), (0, 0), by decide⟩

#print axioms signed_descends
#print axioms unweighted_fails

end Matching
