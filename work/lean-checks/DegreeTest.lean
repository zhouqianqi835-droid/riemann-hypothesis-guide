import Std

/-!
# Chapter 219. Why low representatives suffice

Standalone integer model of FormalDegree 273–287 and 462–471.
The coefficients and scale here are integers. The source works over ℂ.
Both support bounds and both transformation laws are hypotheses.
The model does not derive the cone bounds or evaluate an orbital integral.
-/

namespace DegreeTest

variable {I W : Type}

def Covered (step : W → I → I) (low : I → Prop) (p : I → Int) : Prop :=
  ∀ i, p i ≠ 0 → ∃ w, low (step w i)

def Signed (step : W → I → I) (rev : W → Bool) (p : I → Int) : Prop :=
  ∀ w i, p (step w i) = if rev w then -p i else p i

/-- A mismatch would have to survive at some low representative. -/
theorem extend (step : W → I → I) (rev : W → Bool) (low : I → Prop)
    (p q : I → Int) (c : Int)
    (sp : Signed step rev p) (sq : Signed step rev q)
    (cp : Covered step low p) (cq : Covered step low q)
    (agree : ∀ i, low i → p i = c * q i) :
    ∀ i, p i = c * q i := by
  intro i
  have transport (w : W) (hw : low (step w i)) : p i = c * q i := by
    have h := agree _ hw
    rw [sp w i, sq w i] at h
    cases hr : rev w <;> simp [hr, Int.mul_neg] at h <;> omega
  by_cases hp : p i = 0
  · by_cases hq : q i = 0
    · simp [hp, hq]
    · obtain ⟨w, hw⟩ := cq i hq
      exact transport w hw
  · obtain ⟨w, hw⟩ := cp i hp
    exact transport w hw

/-- The common coefficient one fixes the scale of the whole comparison. -/
theorem normalize (p q : I → Int) (c : Int)
    (prop : ∀ i, p i = c * q i) (b : I) (hp : p b = 1) (hq : q b = 1) :
    c = 1 ∧ p = q := by
  have hc : c = 1 := by simpa [hp, hq] using (prop b).symm
  exact ⟨hc, funext fun i => by simpa [hc] using prop i⟩

-- Two disjoint pairs. Reversal swaps the two entries in each pair.
abbrev Point := Bool × Bool

def turn (w : Bool) (i : Point) : Point := (i.1, if w then !i.2 else i.2)
def lowPair (i : Point) : Prop := i = (false, false)
def qBoth (i : Point) : Int := if i.2 then -1 else 1
def pFirst (i : Point) : Int := if i.1 then 0 else qBoth i

/-- Only the first support is covered. Equal low coefficients and an
identical distinguished coefficient still leave an unseen disagreement. -/
theorem uncovered :
    Signed turn id pFirst ∧ Signed turn id qBoth ∧
    Covered turn lowPair pFirst ∧ ¬ Covered turn lowPair qBoth ∧
    (∀ i, lowPair i → pFirst i = 1 * qBoth i) ∧
    pFirst (false,false) = 1 ∧ qBoth (false,false) = 1 ∧
    pFirst (true,false) ≠ qBoth (true,false) := by
  unfold Signed Covered lowPair
  simp [Prod.forall, Bool.forall_bool, Bool.exists_bool, turn, pFirst, qBoth]

#print axioms extend
#print axioms normalize
#print axioms uncovered

end DegreeTest
