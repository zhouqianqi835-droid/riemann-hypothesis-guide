import Std

/- PeriodMap.lean 330–364. Fix one g. The operators scaleV and scaleX
   stand for multiplication by χ(g)^(-h) and ε(χ(g⁻¹))^h respectively.
   The calculation starts after the lifts and semilinear identities are supplied.
   The finite tests concern this implication only. -/
namespace Period49

structure Diagram (V X T P : Type) where
  J : V → T
  B : X → T
  restrict : X → P
  act : V → V
  twist : T → T
  pull : X → X
  scaleV : V → V
  scaleX : X → X

variable {V X T P : Type} (D : Diagram V X T P)

def Diagram.compatible (d : Diagram V X T P) (v : V) (ξ : X) : Prop :=
  d.J v = d.B ξ ∧
  d.J (d.act v) = d.twist (d.J v) ∧
  d.twist (d.B ξ) = d.B (d.pull ξ) ∧
  d.restrict (d.pull ξ) = d.restrict (d.scaleX ξ) ∧
  d.B (d.scaleX ξ) = d.J (d.scaleV v)

def InjectiveMap {A B : Type} (f : A → B) : Prop := ∀ x y, f x = f y → x = y

theorem weight (v : V) (ξ : X) (h : D.compatible v ξ)
    (hJ : InjectiveMap D.J) (hr : InjectiveMap D.restrict) :
    D.act v = D.scaleV v := by
  obtain ⟨hv, ht, hb, hx, hs⟩ := h
  apply hJ
  calc
    _ = D.twist (D.J v) := ht
    _ = D.twist (D.B ξ) := congrArg D.twist hv
    _ = D.B (D.pull ξ) := hb
    _ = D.B (D.scaleX ξ) := congrArg D.B (hr _ _ hx)
    _ = _ := hs

-- In each model B is identity and the chosen overall lift exists.
def collapseJ : Diagram Bool Unit Unit Unit :=
  ⟨fun _ => (), id, id, Bool.not, id, id, id, id⟩

def collapseRestriction : Diagram Bool Bool Bool Unit :=
  ⟨id, id, fun _ => (), Bool.not, Bool.not, Bool.not, id, id⟩

theorem lose_J :
    collapseJ.compatible false () ∧ InjectiveMap collapseJ.restrict ∧
    ¬ InjectiveMap collapseJ.J ∧ collapseJ.act false ≠ collapseJ.scaleV false := by
  refine ⟨⟨rfl, rfl, rfl, rfl, rfl⟩, fun _ _ h => h, ?_, by decide⟩
  intro h
  exact Bool.false_ne_true (h false true rfl)

theorem lose_restriction :
    collapseRestriction.compatible false false ∧ InjectiveMap collapseRestriction.J ∧
    ¬ InjectiveMap collapseRestriction.restrict ∧
    collapseRestriction.act false ≠ collapseRestriction.scaleV false := by
  refine ⟨⟨rfl, rfl, rfl, rfl, rfl⟩, fun _ _ h => h, ?_, by decide⟩
  intro h
  exact Bool.false_ne_true (h false true rfl)

#print axioms weight
#print axioms lose_J
#print axioms lose_restriction
end Period49
