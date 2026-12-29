import Std

/- Lib/Shimura/ThetaGroup.lean 516–529, especially h_commute and apply hΨ.injective.
   Model the endomorphisms as functions, retaining only that the scalar map
   commutes with ΨU. This proves intertwining on every input, hence on X 0.
   The common translation and proportionality at 518–522 are hypotheses here. -/
namespace Theta44

def power {X : Type} (f : X → X) : Nat → X → X
  | 0 => id
  | n+1 => fun x => f (power f n x)

theorem self_comm {X : Type} (f : X → X) (n : Nat) (x : X) :
    power f n (f x) = f (power f n x) := by
  induction n with
  | zero => rfl
  | succ n h => exact congrArg f h

theorem intertwines {X : Type} (p u scalar : X → X) (n : Nat)
    (inj : ∀ x y, p x = p y → x = y)
    (central : ∀ x, scalar (p (u x)) = p (u (scalar x)))
    (compare : ∀ x, power p n x = scalar (power (p ∘ u) n x)) (x : X) :
    power p n (u x) = u (power p n x) := by
  apply inj
  calc
    p (power p n (u x)) = power p n (p (u x)) := (self_comm p n _).symm
    _ = scalar (power (p ∘ u) n ((p ∘ u) x)) := compare _
    _ = scalar (p (u (power (p ∘ u) n x))) :=
      congrArg scalar (self_comm (p ∘ u) n x)
    _ = p (u (scalar (power (p ∘ u) n x))) := central _
    _ = p (u (power p n x)) := by rw [compare x]

-- On two bits take a projection and an involutive shear. The scalar is
-- identity and both squared maps coincide. Dropping injectivity fails even
-- with a bijective u. This is a test of the inference, not of the geometry.
abbrev Bits := Bool × Bool
def project (x : Bits) : Bits := (x.1, false)
def shear (x : Bits) : Bits := (x.1, xor x.1 x.2)

theorem cancellation_needed :
    (∀ x, shear (shear x) = x) ∧
    (∀ x, id (project (shear x)) = project (shear (id x))) ∧
    (∀ x, power project 2 x = id (power (project ∘ shear) 2 x)) ∧
    (∃ x y, project x = project y ∧ x ≠ y) ∧
    (∃ x, power project 2 (shear x) ≠ shear (power project 2 x)) := by
  exact ⟨by rintro ⟨a,b⟩; cases a <;> cases b <;> rfl, fun _ => rfl, fun _ => rfl,
         ⟨(false,false), (false,true), rfl, by decide⟩, ⟨(true,false), by decide⟩⟩

#print axioms intertwines
#print axioms cancellation_needed
end Theta44
