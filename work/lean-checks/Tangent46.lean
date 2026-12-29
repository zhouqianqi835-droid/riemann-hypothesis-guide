import Std

/-!
# Two successive applications of the kernel endomorphism

In Lib/Shimura/Deformation/TangentBound.lean 385–406, γ acts on the
coordinate algebra of the finite kernel. Write p for inclusion after the
zero-section map o, and E for multiplication by the image of ε. Lines
391–398 give γ(s) = E(d) + p(s) for some d. Lines 399–406 compare γ ∘ γ
with p ∘ γ. This extraction assumes the splitting, additivity, compatibility
with E and the projection identities. It checks the calculation alone.
The scheme-theoretic construction of these data is outside this check.
-/

namespace Tangent46

structure Data {S : Type} [Add S] (E γ p : S → S) : Prop where
  addE : ∀ x y, E (x + y) = E x + E y
  addγ : ∀ x y, γ (x + y) = γ x + γ y
  addp : ∀ x y, p (x + y) = p x + p y
  commγ : ∀ x, γ (E x) = E (γ x)
  commp : ∀ x, p (E x) = E (p x)
  fixes : ∀ x, γ (p x) = p x
  idem : ∀ x, p (p x) = p x
  split : ∀ x, ∃ d, γ x = E d + p x

theorem second_application {S : Type} [Add S] [Zero S] {E γ p : S → S}
    (h : Data E γ p) (hz : ∀ s : S, 0 + s = s)
    (hsq : ∀ s : S, E (E s) = 0) : γ ∘ γ = p ∘ γ := by
  funext s
  obtain ⟨d, hd⟩ := h.split s
  obtain ⟨u, hu⟩ := h.split d
  change γ (γ s) = p (γ s)
  rw [hd, h.addγ, h.addp, h.commγ, h.commp, h.fixes, h.idem,
      hu, h.addE, hsq, hz]

/- The additive group of (ℤ/8)[t]/(t²), written in coordinates (a,b)
for a + bt. Here E doubles both entries, γ substitutes 2t for t and p
sets t to zero. E is nilpotent of order three. -/
abbrev Z := Fin 8
abbrev S := Z × Z

local instance : Add S := ⟨fun x y => (x.1+y.1, x.2+y.2)⟩
local instance : Zero S := ⟨(0,0)⟩

def E (x : S) : S := (2*x.1, 2*x.2)
def γ (x : S) : S := (x.1, 2*x.2)
def p (x : S) : S := (x.1, 0)

private theorem distrib : ∀ x y : Z, 2*(x+y) = 2*x + 2*y := by decide
private theorem zeros : ∀ x : Z, 0+x = x ∧ x+0 = x := by decide

theorem finite_data : Data E γ p where
  addE x y := Prod.ext (distrib x.1 y.1) (distrib x.2 y.2)
  addγ x y := Prod.ext rfl (distrib x.2 y.2)
  addp _ _ := rfl
  commγ _ := rfl
  commp _ := rfl
  fixes _ := rfl
  idem _ := rfl
  split x := ⟨(0,x.2), Prod.ext (zeros x.1).1.symm (zeros (2*x.2)).2.symm⟩

theorem nilpotent_counterexample :
    Data E γ p ∧ (∀ s : S, 0 + s = s) ∧ (∀ s, E (E (E s)) = 0) ∧
    E (E (0,1)) ≠ 0 ∧ γ ∘ γ ≠ p ∘ γ := by
  refine ⟨finite_data, fun x => Prod.ext (zeros x.1).1 (zeros x.2).1, ?_, by decide, ?_⟩
  · have h : ∀ x : Z, 2*(2*(2*x)) = 0 := by decide
    exact fun x => Prod.ext (h x.1) (h x.2)
  · intro eq
    exact (by decide : γ (γ (0,1)) ≠ p (γ (0,1))) (congrFun eq (0,1))

#print axioms second_application
#print axioms nilpotent_counterexample
end Tangent46
