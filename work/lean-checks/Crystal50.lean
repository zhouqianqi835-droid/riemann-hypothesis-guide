import Std

/-!
# Reflecting divisibility through the Witt lift

Lib/PadicComparison/Crystalline/ComparisonMap.lean, lines 407–435.
Take s and t to be multiplication by p and f to be κ. Only the
injectivity half of the comparison modulo powers is modeled here.
The Witt lift, its surjectivity modulo p and passage to completions
are separate ingredients.
-/

namespace Crystal50

def power {A : Type} (s : A → A) : Nat → A → A
  | 0 => id
  | n + 1 => fun a => s (power s n a)

theorem reflectPower {A B : Type} (s : A → A) (t : B → B) (f : A → B)
    (comm : ∀ x, f (s x) = t (f x))
    (regular : ∀ u v, t u = t v → u = v)
    (reflectOne : ∀ x y, f x = t y → ∃ z, x = s z)
    (n : Nat) (x : A) (y : B) (h : f x = power t n y) :
    ∃ z, x = power s n z := by
  induction n generalizing x with
  | zero => exact ⟨x, rfl⟩
  | succ n ih =>
    rw [power] at h
    obtain ⟨u, rfl⟩ := reflectOne x _ h
    rw [comm] at h
    obtain ⟨v, hv⟩ := ih u (regular _ _ h)
    exact ⟨v, congrArg s hv⟩

-- Nat with doubling maps to residues modulo two, where doubling is zero.
def double (x : Nat) := 2 * x
def vanish (_ : Fin 2) : Fin 2 := 0
def reduce (x : Nat) : Fin 2 := ⟨x % 2, by omega⟩

theorem withoutRegularity :
    (∀ x, reduce (double x) = vanish (reduce x)) ∧
    (∀ x y, reduce x = vanish y → ∃ z, x = double z) ∧
    (vanish 0 = vanish 1 ∧ (0 : Fin 2) ≠ 1) ∧
    reduce 2 = power vanish 2 0 ∧ ¬ (∃ z, 2 = power double 2 z) := by
  refine ⟨?_, ?_, by decide, by decide, ?_⟩
  · intro x
    apply Fin.ext
    change (2 * x) % 2 = 0
    omega
  · intro x y h
    have hx : x % 2 = 0 := congrArg Fin.val h
    exact ⟨x / 2, by unfold double; omega⟩
  · rintro ⟨z, hz⟩
    change 2 = 2 * (2 * z) at hz
    omega

#print axioms reflectPower
#print axioms withoutRegularity

end Crystal50
