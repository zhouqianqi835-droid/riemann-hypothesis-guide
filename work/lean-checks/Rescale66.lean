/- SeesawIdentity 624–657. Once scalar arithmetic has given the
   two branch identities, choose one unit before all twists. -/
namespace Rescale66

theorem uniform {S T X Y : Type} (one unit : S)
    (valid : S → Prop) (ok : valid one) (ok' : valid unit)
    (a : T → X → Y) (b : S → T → X → Y)
    (pzero : Prop)
    (zero : pzero → ∀ t x, a t x = b one t x)
    (regular : ¬pzero → ∀ t x, a t x = b unit t x) :
    ∃ u, valid u ∧ ∀ t x, a t x = b u t x := by
  by_cases h : pzero
  · exact ⟨one, ok, zero h⟩
  · exact ⟨unit, ok', regular h⟩

theorem budget (r m : Nat) (h : m = 2*r+2) :
    4*(r+1) = 2*m ∧ 4*(r+1) + m = 3*m := by omega

#print axioms uniform
#print axioms budget
end Rescale66
