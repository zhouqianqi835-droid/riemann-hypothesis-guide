import Std

/-!
# Chapter 238. The extra copy of the line

A standalone instance of Lib/Adelic/TraceFormula/LineCount.lean, lines 202–245.
Take n = 2 and q = 3, so d = 1. Use integer weights on the nine residue
vectors. This tests the double count only, without adelic or operator inputs.
-/
namespace LineTest

abbrev Weight := Nat → Nat → Int

/-- Sum over all residues twice, once for each coordinate. -/
def grid (f : Weight) : Int :=
  let row := fun a => f a 0 + f a 1 + f a 2
  row 0 + row 1 + row 2

/-- The forms normalized at (1,0) are exactly (1,t) for t = 0,1,2. -/
def sliceSum (f : Weight) (t : Nat) : Int :=
  grid fun a b => if (a + t * b) % 3 = 1 then f a b else 0

def pairs (f : Weight) : Int := sliceSum f 0 + sliceSum f 1 + sliceSum f 2

def nonzeroSum (f : Weight) : Int := grid f - f 0 0

/-- The distinguished vector contributes three times, its double never,
and each off-line vector once. This computes the exact error term. -/
theorem imbalance (f : Weight) :
    pairs f - (f 1 0 + nonzeroSum f) = f 1 0 - f 2 0 := by
  simp [pairs, sliceSum, grid, nonzeroSum]
  omega

theorem lineCount (f : Weight) (constantOnLine : f 1 0 = f 2 0) :
    pairs f = f 1 0 + nonzeroSum f := by
  have := imbalance f
  omega

/-- Dropping constancy on nonzero multiples breaks the formula. -/
def spike : Weight := fun a b => if a = 2 ∧ b = 0 then 1 else 0

theorem varyingWeights :
    pairs spike = 0 ∧ spike 1 0 + nonzeroSum spike = 1 := by decide

/-- Even for constant weights the extra term cannot be discarded. -/
theorem extraCopy :
    pairs (fun _ _ => 1) = 9 ∧ nonzeroSum (fun _ _ => 1) = 8 := by decide

#print axioms imbalance
#print axioms lineCount
#print axioms varyingWeights
#print axioms extraCopy
end LineTest
