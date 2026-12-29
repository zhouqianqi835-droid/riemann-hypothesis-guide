/-
Standalone finite model of BlockPeriods.lean 107–133, 174–178, 197–202.
For C₂ with trivial target the nonidentity element acts on the source by
(x,y) ↦ (x,-y). Work over integers, checking twice the normalized mean
so no division is necessary. A is first-coordinate projection.
-/
namespace Period52

abbrev Pair := Int × Int

def evaluate (r v : Pair) : Int := r.1 * v.1 + r.2 * v.2
def A : Pair := (1,0)
def reflect (v : Pair) : Pair := (v.1,-v.2)

def Intertwines (act : Pair → Pair) (r : Pair) : Prop :=
  ∀ v, evaluate r (act v) = evaluate r v

theorem span (r : Pair) (h : Intertwines reflect r) :
    ∃ c : Int, ∀ v, evaluate r v = c * evaluate A v := by
  have hz := h (0,1)
  simp [evaluate, reflect] at hz
  have hr : r.2 = 0 := by omega
  exact ⟨r.1, fun v => by simp [evaluate, A, hr]⟩

def twiceMean (act : Pair → Pair) (r v : Pair) :=
  evaluate r v + evaluate r (act v)

theorem commonScalar (r : Pair) :
    ∃ c : Int, ∀ v, twiceMean reflect r v = 2 * (c * evaluate A v) := by
  refine ⟨r.1, fun v => ?_⟩
  simp [twiceMean, evaluate, reflect, A, Int.mul_neg]
  omega

-- Dropping multiplicity one, let C₂ act trivially also on the source.
theorem noScalar :
    Intertwines id (0,1) ∧
    ¬ ∃ c : Int, ∀ v, twiceMean id (0,1) v = 2 * (c * evaluate A v) := by
  refine ⟨fun _ => rfl, ?_⟩
  rintro ⟨c,h⟩
  have bad := h (0,1)
  simp [twiceMean, evaluate, A] at bad

#print axioms span
#print axioms commonScalar
#print axioms noScalar

end Period52
