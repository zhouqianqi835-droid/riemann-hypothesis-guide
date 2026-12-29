import Std

/- Follow one orbit, writing T r for a thick letter r steps BACK.
Negative indices therefore name letters beyond the current one.
No assumption on the period or on distinctness of the letters is needed. -/
namespace CutCheck

def Sparse (T : Int → Prop) (J : Nat) : Prop :=
  ∀ (r : Int) (s t : Nat), 1 ≤ s → s ≤ J → 1 ≤ t → t ≤ J →
    T r → T (r - s) → ¬ T (r - s - t)

def Cut (T : Int → Prop) (J r : Nat) : Prop :=
  ∀ n : Nat, 1 ≤ n → n ≤ J → ¬ T ((r : Int) - n)

def Nearest (T : Int → Prop) (J l : Nat) : Prop :=
  0 < l ∧ Cut T J l ∧ ∀ a, 0 < a → a < l → ¬ Cut T J a

variable {T : Int → Prop} {J r l : Nat}

/-- A thick letter with another thick letter soon after it has J thin predecessors. -/
theorem cutEarlier (h : Sparse T J) (ht : T r) (hn : ¬ Cut T J r) :
    Cut T J (r + (J + 1)) := by
  intro n hn₁ hn₂ hprev
  apply hn
  intro t ht₁ ht₂ hnext
  let a : Int := ↑(r + (J + 1)) - (n : Int)
  let s := J + 1 - n
  have he : a - s = r := by unfold a s; omega
  have hh := h a s t (by unfold s; omega) (by unfold s; omega) ht₁ ht₂ hprev
  rw [he] at hh
  exact hh ht hnext

/-- Every letter has a strict earlier cut within 2J+1. -/
theorem existsCut (h : Sparse T J) : ∃ l, 0 < l ∧ l ≤ 2 * J + 1 ∧ Cut T J l := by
  classical
  by_cases hc : Cut T J (J + 1)
  · exact ⟨J + 1, by omega, by omega, hc⟩
  unfold Cut at hc
  simp only [Classical.not_forall, Classical.not_not] at hc
  obtain ⟨n, hn₁, hn₂, hthick⟩ := hc
  let r := J + 1 - n
  have hr : 0 < r ∧ r ≤ J := by unfold r; omega
  have ht : T r := by
    rw [show (r : Int) = ↑(J + 1) - (n : Int) by unfold r; omega]
    exact hthick
  by_cases hcr : Cut T J r
  · exact ⟨r, hr.1, by omega, hcr⟩
  · exact ⟨_, by omega, by omega, cutEarlier h ht hcr⟩

/-- The only possible thick positions after the nearest strict cut. -/
theorem positions (h : Sparse T J) (hc : Nearest T J l) (hr : r < l)
    (ht : T r) : r = 0 ∨ r + (J + 1) = l := by
  by_cases h0 : r = 0
  · exact Or.inl h0
  have hnear : J < l - r := by
    apply Classical.byContradiction
    intro hle
    apply hc.2.1 (l - r) (by omega) (by omega)
    rw [show (l : Int) - ↑(l - r) = r by omega]
    exact ht
  have earlier := cutEarlier h ht (hc.2.2 r (by omega) hr)
  have hfar : ¬ r + (J + 1) < l := fun hh ↦ hc.2.2 _ (by omega) hh earlier
  omega

/-- A period-three orbit shows that 2J cannot replace 2J+1 even under sparsity. -/
def thick (r : Int) : Prop := r % 3 ≠ 2

theorem sharp : Sparse thick 1 ∧ Nearest thick 1 3 := by
  constructor
  · intro r s t hs₁ hs₂ ht₁ ht₂
    unfold thick
    omega
  · refine ⟨by decide, ?_, ?_⟩
    · intro n hn hn'
      unfold thick
      omega
    · intro a ha ha' hc
      have hh := hc 1 (by decide) (by decide)
      unfold thick at hh
      omega

/-- Without the sparse hypothesis a single fixed thick letter leaves no cuts. -/
theorem noCut : ¬ Sparse (fun _ ↦ True) 1 ∧ ∀ r, ¬ Cut (fun _ ↦ True) 1 r := by
  exact ⟨fun h ↦ h 0 1 1 (by decide) (by decide) (by decide) (by decide) trivial trivial trivial,
    fun _ h ↦ h 1 (by decide) (by decide) trivial⟩

#print axioms existsCut
#print axioms positions
#print axioms sharp
#print axioms noCut
end CutCheck
