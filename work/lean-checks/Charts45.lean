import Std

/-!
Extracted cancellation in Lib/General/Geometry/EtaleCharts.lean 838–882.
The restrictions p and q of the tensor map are functions here. The hypotheses
package the two properties supplied there by the unramified diagonal element.
Equal restrictions normalize its image to one (860–863). Agreement on the
coordinates makes the two actions on its image equal (864–882). This check
assumes those properties and does not construct the tensor element.
-/
namespace Charts45

def UnitWitness {C : Type} (mul : C → C → C) (one e : C) : Prop :=
  ∃ r, mul e r = one

theorem chartEquality {R C I : Type} (mul : C → C → C) (one : C)
    (assoc : ∀ a b c, mul (mul a b) c = mul a (mul b c))
    (rightId : ∀ a, mul a one = a)
    (p q : R → C) (x : I → R) (e : C)
    (normalized : p = q → e = one)
    (balanced : (∀ i, p (x i) = q (x i)) → ∀ s, mul (p s) e = mul (q s) e) :
    p = q ↔ UnitWitness mul one e ∧ ∀ i, p (x i) = q (x i) := by
  constructor
  · intro h
    exact ⟨⟨one, (rightId e).trans (normalized h)⟩, fun i => congrFun h (x i)⟩
  · rintro ⟨⟨r, hr⟩, hx⟩
    funext s
    calc
      p s = mul (p s) (mul e r) := by rw [hr, rightId]
      _ = mul (mul (p s) e) r := (assoc _ _ _).symm
      _ = mul (mul (q s) e) r := by rw [balanced hx s]
      _ = q s := by rw [assoc, hr, rightId]

/- On the product of two copies of the two-element field, the two
projections agree on every diagonal pair. Multiplication is Boolean AND.
A zero witness satisfies balancing even at the off-diagonal pair (true,false).
This models the cancellation step only. -/
def p : Bool × Bool → Bool := Prod.fst
def q : Bool × Bool → Bool := Prod.snd
def x (i : Bool) := (i, i)

theorem missingUnit :
    (p = q → false = true) ∧
    (∀ s, (p s && false) = (q s && false)) ∧
    (∀ i, p (x i) = q (x i)) ∧
    ¬ UnitWitness Bool.and true false ∧ p ≠ q := by
  have different : p ≠ q := fun h => Bool.noConfusion (congrFun h (true, false) : true = false)
  refine ⟨fun h => (different h).elim, ?_, fun _ => rfl, ?_, different⟩
  · intro s
    simp
  · rintro ⟨r, hr⟩
    exact Bool.noConfusion (show false = true from hr)

#print axioms chartEquality
#print axioms missingUnit

end Charts45
