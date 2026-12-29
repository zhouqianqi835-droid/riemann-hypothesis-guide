import Std

namespace Spanning

-- SpanningForms 635–655, 682–699. The pairing formula has one β
-- for all twists, input forms, points and dual vectors. Let d stand
-- for dualHook times N. Only the scalar identities below are used.
theorem commonScale {K : Type} [Zero K] [One K] [Mul K] [Div K]
    (one_ne : (1 : K) ≠ 0)
    (one_mul : ∀ x : K, 1 * x = x)
    (zero_mul : ∀ x : K, 0 * x = 0)
    (divide : ∀ x y : K, y ≠ 0 → x / y * y = x)
    (d β : K) (hd : d ≠ 0) :
    ∃ s : K, s ≠ 0 ∧ (s * β = 0 ∨ s * β = d) := by
  by_cases h : β = 0
  · exact ⟨1, one_ne, Or.inl ((one_mul β).trans h)⟩
  · have eq := divide d β h
    refine ⟨d / β, ?_, Or.inr eq⟩
    intro hz
    rw [hz, zero_mul] at eq
    exact hd eq.symm

-- SpanningForms 738–763, 773–792. Express spanning by the universal
-- property of subspaces. The image of every short input after scaling
-- passes the combined integrality and size tests (700–736, 789–792).
-- Closure under inverse scaling is used for subspaces only.
def Spans {V : Type} (subspace : (V → Prop) → Prop) (basisSet : V → Prop) :=
  ∀ W : V → Prop, subspace W → (∀ v, basisSet v → W v) → ∀ v, W v

theorem scaledImageSpans {K U V : Type} [Zero K]
    (source : (U → Prop) → Prop) (target : (V → Prop) → Prop)
    (short : U → Prop) (good : V → Prop)
    (r : U → V) (scale : K → V → V)
    (onto : ∀ y, ∃ x, r x = y)
    (linear : ∀ W, target W → source (fun x => W (r x)))
    (unscale : ∀ W, target W → ∀ s, s ≠ 0 → ∀ y, W (scale s y) → W y)
    (spanning : Spans source short)
    (s : K) (hs : s ≠ 0)
    (tests : ∀ x, short x → good (scale s (r x))) :
    Spans target good := by
  intro W hW contains y
  obtain ⟨x, rfl⟩ := onto y
  apply spanning _ (linear W hW) _ x
  intro u hu
  exact unscale W hW s hs _ (contains _ (tests u hu))

-- Individual normalizations for β = 1 and β = 2 with d = 2 exist.
-- No single nonzero scale can normalize both, even allowing the zero branch.
theorem varyingFactor :
    (∀ b : Bool, ∃ s : Int, s ≠ 0 ∧ s * (if b then 1 else 2) = 2) ∧
    ¬ (∃ s : Int, s ≠ 0 ∧ ∀ b : Bool,
      s * (if b then 1 else 2) = 0 ∨ s * (if b then 1 else 2) = 2) := by
  constructor
  · intro b
    cases b
    · exact ⟨1, by decide⟩
    · exact ⟨2, by decide⟩
  · rintro ⟨s, hs, h⟩
    have h₁ := h true
    have h₂ := h false
    simp at h₁ h₂
    omega

#print axioms commonScale
#print axioms scaledImageSpans
#print axioms varyingFactor

end Spanning
