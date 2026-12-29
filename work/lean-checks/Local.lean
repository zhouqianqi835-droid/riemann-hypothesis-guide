import Std

namespace Checkpoint03.Local

/- LocalDivisibility.lean 407–414, 494–526.
At a fixed prime and embedding, model a finite family by Fin n → V.
change l x y means an allowed integral matrix takes x to y within cost l.
We assume preservation of the two submodules and the local input bound.
No matrix or p-adic theory from the source library is asserted here. -/
def FamilyBound {V : Type}
    (change : ∀ {n : Nat}, Nat → (Fin n → V) → (Fin n → V) → Prop)
    (l : Nat) (M S : V → Prop) : Prop :=
  ∀ (n : Nat) (x : Fin n → V), (∀ i, M (x i)) →
    ∃ y, change l x y ∧ ∀ i, S (y i)

theorem simultaneousRestriction {V T C : Type}
    (change : ∀ {n : Nat}, Nat → (Fin n → V) → (Fin n → V) → Prop)
    (M R : V → Prop) (admissible : T → C → Prop)
    (good : T → C → V → Prop) (budget : Nat → Prop)
    (closed : ∀ {n l : Nat} {x y : Fin n → V}, change l x y →
      (∀ i, M (x i) ∧ R (x i)) → ∀ i, M (y i) ∧ R (y i))
    (input : ∃ l S, budget l ∧ FamilyBound change l M S ∧
      ∀ t c, admissible t c → ∀ v, S v → R v → good t c v) :
    ∃ l S, budget l ∧ (∀ v, S v → M v ∧ R v) ∧
      FamilyBound change l (fun v => M v ∧ R v) S ∧
      ∀ t c, admissible t c → ∀ v, S v → good t c v := by
  obtain ⟨l, S, hl, bound, gauge⟩ := input
  refine ⟨l, fun v => (M v ∧ R v) ∧ S v, hl, fun _ hv => hv.1, ?_, ?_⟩
  · intro n x hx
    obtain ⟨y, hxy, hy⟩ := bound n x (fun i => (hx i).1)
    exact ⟨y, hxy, fun i => ⟨closed hxy hx i, hy i⟩⟩
  · exact fun t c h v hv => gauge t c h v hv.2 hv.1.2

/- LocalDivisibility.lean 503–509. The two twist tests on F₂² require
different coordinates to vanish. Each admits a nonzero vector, hence a
line. Their intersection cannot contain a line. This finite example only
tests the quantifier order, without modeling the source representations. -/
def passes (t : Bool) (v : Bool × Bool) : Prop :=
  (if t then v.1 else v.2) = false

theorem separateChoicesFail :
    (∀ t : Bool, ∃ v, v ≠ (false, false) ∧ passes t v) ∧
    ¬ (∃ v, v ≠ (false, false) ∧ ∀ t : Bool, passes t v) := by
  constructor
  · intro t
    cases t
    · exact ⟨(true, false), by decide, rfl⟩
    · exact ⟨(false, true), by decide, rfl⟩
  · rintro ⟨⟨a,b⟩, hne, h⟩
    have ha : a = false := h true
    have hb : b = false := h false
    exact hne (by rw [ha, hb])

/- LocalDivisibility.lean 218–242, 382–398. Gauge exponents expressed
in common integer units. The larger exponent bounds the sum by the
ultrametric inequality. The scalar subtracts the collision payment. -/
theorem enlargedImage (loss gain collisions payment marked raw combined : Int)
    (nonneg : 0 ≤ loss) (paid : collisions ≤ payment)
    (hm : marked ≤ 2 * loss - gain)
    (hr : raw ≤ collisions + loss - gain)
    (hu : combined ≤ max marked (raw - payment)) :
    combined ≤ 2 * loss - gain := by omega

#print axioms simultaneousRestriction
#print axioms separateChoicesFail
#print axioms enlargedImage

end Checkpoint03.Local
