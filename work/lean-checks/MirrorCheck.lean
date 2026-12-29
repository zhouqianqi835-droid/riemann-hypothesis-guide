import Std

/- Mirror.lean 551–577.  T indexes scalar parameters and H indexes arguments.
   c is conjugation by the distinguished inertia element, z scales by ζ.
   d scales by ζ² − 1.  We assume the two conjugation laws, the swap law
   obtained by polarization, and the relevant instance of additivity.
   The target can be a finite group.  We use only cancellation there. -/
namespace MirrorCheck

theorem vanish {T H A : Type} [Add A] [Sub A] [Zero A]
    (cancel : ∀ a b r : A, a + r = b + r → a = b)
    (diff : ∀ a : A, a - a = 0)
    (F : T → H → H → A) (c : H → H) (z d : T → T)
    (swap : ∀ t x y, F t x y + F t y x = 0)
    (left : ∀ t x y, F t (c x) y = F (z t) x y)
    (right : ∀ t y x, F (z t) y (c x) = F t y x)
    (linear : ∀ t x y, F (d t) x y = F (z (z t)) x y - F t x y)
    (onto : ∀ t, ∃ s, d s = t) (t : T) (x y : H) : F t x y = 0 := by
  obtain ⟨s, rfl⟩ := onto t
  have h := swap (z s) (c x) y
  rw [left, right] at h
  have eq := cancel _ _ _ (h.trans (swap s x y).symm)
  rw [linear, eq, diff]

-- At ζ = −1, even ζ − 1 is invertible modulo 3, but ζ² − 1 is zero.
abbrev K := Fin 3
abbrev V := K × K
def negV (x : V) : V := (-x.1, -x.2)
def area (t : K) (x y : V) : K := t * (x.1 * y.2 - x.2 * y.1)

theorem failedWithoutOnto :
    (∀ t : K, ∃ s : K, (-1 - 1) * s = t) ∧
    (¬ ∀ t : K, ∃ s : K, ((-1) * (-1) - 1) * s = t) ∧
    (∀ t x, area t x x = 0) ∧
    (∀ t x y, area t x y + area t y x = 0) ∧
    (∀ t x y, area t (negV x) y = area (-t) x y) ∧
    (∀ t y x, area (-t) y (negV x) = area t y x) ∧
    (∀ t x y, area 0 x y = area (- -t) x y - area t x y) ∧
    area 1 (1,0) (0,1) ≠ 0 := by
  simp only [Prod.forall]
  decide +kernel

#print axioms vanish
#print axioms failedWithoutOnto

end MirrorCheck
