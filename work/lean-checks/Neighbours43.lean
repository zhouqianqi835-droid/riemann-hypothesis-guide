import Std

/- Independent finite check of Lib/Shimura/CongruenceRelation/HeckeNeighbours.lean
   265–274, 815–846 and 1027–1032. In F₂² take W = span (1,0).
   Count by enumerating vectors, without appealing to the fibre formula.
   The five subspaces are zero, the three lines and the plane. -/
namespace Neighbours43

inductive Space where
  | zero | horizontal | vertical | diagonal | plane
  deriving DecidableEq

open Space
abbrev Vec := Bool × Bool

def vectors : Space → List Vec
  | zero => [(false,false)]
  | horizontal => [(false,false), (true,false)]
  | vertical => [(false,false), (false,true)]
  | diagonal => [(false,false), (true,true)]
  | plane => [(false,false), (true,false), (false,true), (true,true)]

def dim : Space → Nat
  | zero => 0
  | plane => 2
  | _ => 1

def weight (A : Space) := 2 ^ (2 - dim A)

def joinW : Space → Space
  | zero | horizontal => horizontal
  | _ => plane

def fibre (r : Vec → Bool) (A : Space) (b : Bool) : Nat :=
  ((vectors A).filter (fun v => r v == b)).length

def count (r : Vec → Bool) (A : Space) (b : Bool) := weight A * fibre r A b

theorem total (A : Space) : weight A * (vectors A).length = 4 := by
  cases A <;> decide +kernel

-- Second projection kills W. Check the exact counts on both targets,
-- including the empty fibre of zero above true.
theorem formula (A : Space) (b : Bool) :
    count Prod.snd A b =
      if joinW A = horizontal then (if b then 0 else 4) else 2 := by
  cases A <;> cases b <;> decide +kernel

theorem weighted (A B : Space) (b : Bool) (h : joinW A = joinW B) :
    count Prod.snd A b = count Prod.snd B b := by
  rw [formula, formula, h]

-- The visibility of W matters even when the total weight stays constant.
-- First projection sees (1,0), and the weighted fibres above true differ.
theorem visible_counterexample :
    joinW zero = joinW horizontal ∧
    count Prod.fst zero true = 0 ∧ count Prod.fst horizontal true = 2 ∧
    count Prod.fst zero true ≠ count Prod.fst horizontal true := by
  decide +kernel

-- Even for the correct reduction the unweighted fibre sizes need not agree.
theorem unweighted_counterexample :
    joinW vertical = joinW plane ∧
    fibre Prod.snd vertical true = 1 ∧ fibre Prod.snd plane true = 2 ∧
    fibre Prod.snd vertical true ≠ fibre Prod.snd plane true := by
  decide +kernel

#print axioms total
#print axioms formula
#print axioms weighted
#print axioms visible_counterexample
#print axioms unweighted_counterexample
end Neighbours43
