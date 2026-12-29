/- Standalone check of the quantifiers in LabelCompatibility.lean 80–107,
425–427 and 499–513. The predicates stand for the tame exponent relation,
finite type, jumps and polynomial annihilation. No field theory is assumed. -/
namespace Label40

def Labelled {G : Type} (exponent : G → Nat → Prop) (P : G → Nat → Prop) : Prop :=
  ∀ s a, exponent s a → P s a

theorem extract {G : Type} {exponent kills : G → Nat → Prop}
    {finiteType jumps : Prop}
    (witness : ∃ s, exponent s 1)
    (key : Labelled exponent (fun s a => finiteType ∧ jumps ∧ kills s a)) :
    finiteType ∧ jumps ∧ Labelled exponent kills := by
  obtain ⟨s, hs⟩ := witness
  obtain ⟨hf, hj, _⟩ := key s 1 hs
  exact ⟨hf, hj, fun t a h => (key t a h).2.2⟩

-- Retain only the necessary nonzero-level condition. Even a nonempty
-- carrier gives no witnesses at level zero.
def atLevel (level : Nat) (_ : Unit) (_ : Nat) : Prop := level ≠ 0

theorem zeroLevel :
    Labelled (atLevel 0) (fun _ _ => False ∧ True ∧ True) ∧
    ¬ (False ∧ True ∧ Labelled (atLevel 0) (fun _ _ => True)) := by
  exact ⟨fun _ _ h => (h rfl).elim, fun h => h.1⟩

#print axioms extract
#print axioms zeroLevel

end Label40
