import Std

/- Extracted from Lib/General/Geometry/LineBundles.lean 608–616 and 638–662.
At a single ring point over the overlap, let g = g_ab and h = g_ba.
The cocycle gives h * g = 1. The dual in M ⊗ L⁻¹ contributes h,
and the section of L contributes g. The last hypothesis is the
fibre agreement at index b. This checks the product calculation only.
Regularity, landing, the fpqc map and descent are outside this check. -/
namespace Geometry45

theorem overlap {R : Type} [Mul R] [OfNat R 1]
    (assoc : ∀ x y z : R, (x * y) * z = x * (y * z))
    (comm : ∀ x y : R, x * y = y * x)
    (unit : ∀ x : R, 1 * x = x)
    (g h ua ub ub' sa sb : R)
    (reverse : h * g = 1) (dual : ua = h * ub)
    (sectionRule : sa = g * sb) (fibre : ub = ub') :
    ua * sa = ub' * sb := by
  rw [dual, sectionRule, assoc, ← assoc ub g sb, comm ub g,
    assoc g ub sb, ← assoc h g, reverse, unit, fibre]

/-- At ub = sb = 1 modulo five, replacing h by g breaks the product identity. -/
theorem wrongDirection :
    let g : Fin 5 := 2
    let h : Fin 5 := 3
    h * g = 1 ∧ (h * 1) * (g * 1) = 1 ∧
      (g * 1) * (g * 1) = 4 ∧ (g * 1) * (g * 1) ≠ 1 := by
  decide

/- Lines 168–205 and 678. Model one component of H0 as a dependent
function on test points. Only the prescribed zero outside the open
is used to extend equality there. -/
theorem normalizedExt {T : Type} {R : T → Type} (zero : ∀ t, R t)
    (inside : T → Prop) (s t : ∀ x, R x)
    (agree : ∀ x, inside x → s x = t x)
    (hs : ∀ x, ¬inside x → s x = zero x)
    (ht : ∀ x, ¬inside x → t x = zero x) : s = t := by
  funext x
  by_cases hx : inside x
  · exact agree x hx
  · exact (hs x hx).trans (ht x hx).symm

/-- Raw values with one observed point can disagree at the other. -/
theorem offChart :
    ∃ s t : Bool → Nat, s true = t true ∧ s ≠ t := by
  refine ⟨fun _ => 0, fun x => if x then 0 else 1, rfl, ?_⟩
  intro h
  exact Nat.zero_ne_one (congrFun h false)

#print axioms overlap
#print axioms wrongDirection
#print axioms normalizedExt
#print axioms offChart

end Geometry45
