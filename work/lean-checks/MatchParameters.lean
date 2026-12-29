import Std

/- ExchangeData.lean 658–699. The local argument after the modulus support,
weight and local powers have been established. The unit represents a trivial
character. The two unit laws suffice. No arithmetic of places is modeled. -/
namespace MatchParameters

theorem exactSupport {Place Character : Type} (unit : Character)
    (combine : Character → Character → Character)
    (left : ∀ x, combine unit x = x) (right : ∀ x, combine x unit = x)
    (chosen extra modulus : Place → Prop) (base twist : Place → Character)
    (places : ∀ w, modulus w ↔ chosen w ∨ extra w)
    (separate : ∀ w, extra w → ¬ chosen w)
    (baseExact : ∀ w, base w ≠ unit ↔ chosen w)
    (twistExact : ∀ w, twist w ≠ unit ↔ extra w) :
    ∀ w, combine (base w) (twist w) ≠ unit ↔ modulus w := by
  intro w
  rw [places]
  by_cases h : extra w
  · have hb : base w = unit := by
      apply Classical.byContradiction
      intro hn
      exact separate w h ((baseExact w).mp hn)
    rw [hb, left, twistExact]
    simp [h]
  · have ht : twist w = unit := by
      apply Classical.byContradiction
      intro hn
      exact h ((twistExact w).mp hn)
    rw [ht, right, baseExact]
    simp [h]

-- Overlap at a single place. Two nontrivial order-two characters cancel.
theorem overlap :
    let base : Unit → Bool := fun _ => true
    let twist : Unit → Bool := fun _ => true
    (∀ w, base w ≠ false ↔ True) ∧
    (∀ w, twist w ≠ false ↔ True) ∧
    ¬ (∀ w, Bool.xor (base w) (twist w) ≠ false ↔ True ∨ True) := by
  simp

-- Disjoint supports alone do not turn containment in Q into equality.
-- Here the chosen place is false and Q contains only true.
theorem containmentOnly :
    let base : Bool → Bool := Bool.not
    let twist : Bool → Bool := fun _ => false
    (∀ w, base w ≠ false ↔ w = false) ∧
    (∀ w, twist w ≠ false → w = true) ∧
    (∀ w : Bool, w = true → ¬ w = false) ∧
    ¬ (∀ w, Bool.xor (base w) (twist w) ≠ false ↔ w = false ∨ w = true) := by
  decide

#print axioms exactSupport
#print axioms overlap
#print axioms containmentOnly
end MatchParameters
