/- New/Main.lean 28–end. The ordered comparison after reflection.
   The partner can be a zero of a different function. -/
namespace Reflect68
theorem onLine {X : Type} (le : X → X → Prop) (mid : X) (mirror : X → X)
    (antisymm : ∀ a b, le a b → le b a → a = b)
    (reverse : ∀ x, le (mirror x) mid → le mid x)
    (zero dualZero : X → Prop)
    (partner : ∀ x, zero x → dualZero (mirror x))
    (bound : ∀ x, zero x → le x mid)
    (dualBound : ∀ x, dualZero x → le x mid)
    (x : X) (hx : zero x) : x = mid :=
  antisymm _ _ (bound x hx) (reverse x (dualBound _ (partner x hx)))
#print axioms onLine
end Reflect68
