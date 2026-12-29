import Std

/- ContinuousCocycles.lean 680–719. Model the algebraic reflection step.
Continuity in the source uses open fibres, automatic on finite discrete groups. -/
namespace TransferCheck

def Crossed {G M : Type} [Mul G] [Add M] (act : G → M → M) (f : G → M) :=
  ∀ g h, f (g * h) = f g + act g (f h)

theorem reflect {G M N : Type} [Mul G] [Add M] [Add N]
    (act : G → M → M) (act' : G → N → N) (i : M → N)
    (inj : ∀ x y, i x = i y → x = y)
    (add : ∀ x y, i (x + y) = i x + i y)
    (equiv : ∀ g x, i (act g x) = act' g (i x))
    (f : G → M) (h : Crossed act' (i ∘ f)) : Crossed act f := by
  intro g k
  apply inj
  rw [add, equiv]
  exact h g k

/- C₂ acts trivially on ℤ/4 and ℤ/2. Reduction is additive and onto,
but the identity cocycle C₂ → ℤ/2 has no lift through reduction. -/
def red (x : Fin 4) : Fin 2 := ⟨x.val % 2, by omega⟩

theorem missesCocycle :
    (∀ x y, red (x + y) = red x + red y) ∧
    (∀ y, ∃ x, red x = y) ∧
    (∀ x y : Fin 2, id (x + y) = id x + id y) ∧
    ¬ ∃ f : Fin 2 → Fin 4, (∀ x y, f (x + y) = f x + f y) ∧ red ∘ f = id := by
  refine ⟨by decide, by decide, fun _ _ => rfl, ?_⟩
  rintro ⟨f, h, lift⟩
  have h0 : f 0 = 0 :=
    (by decide : ∀ a : Fin 4, a = a + a → a = 0) (f 0) (h 0 0)
  have double : f 1 + f 1 = 0 := (h 1 1).symm.trans h0
  have odd : red (f 1) = 1 := congrFun lift 1
  exact (by decide : ∀ a : Fin 4, a + a = 0 → red a ≠ 1) (f 1) double odd

#print axioms reflect
#print axioms missesCocycle
end TransferCheck
