import Init

/-!
# What a twist selected for one test point proves

This standalone check isolates the quantifier order and multiplicity argument in
New/Reduction/Zeros/Criterion.lean, lines 37–91. Paths here are relative to
grh/src. It does not import the original project. The analytic inputs are
hypotheses of the theorem below, so checking it does not establish those inputs.
-/

namespace AnalyticCheck

variable {Character Point Prime Scale : Type}

/-- A finite enumeration of characters replaces the original sum over a Fintype.
The proof needs coverage, but does not need to exclude repeated entries. -/
def total (cs : List Character) (order : Character → Nat) : Nat :=
  (cs.map order).sum

theorem total_zero_of_each_zero (cs : List Character) (order : Character → Nat)
    (h : ∀ χ, order χ = 0) : total cs order = 0 := by
  induction cs with
  | nil => rfl
  | cons χ cs ih =>
      simp only [total, List.map_cons, List.sum_cons, h χ, Nat.zero_add]
      exact ih

theorem each_zero_of_total_zero (cs : List Character) (order : Character → Nat)
    (h : total cs order = 0) (χ : Character) (mem : χ ∈ cs) : order χ = 0 := by
  induction cs with
  | nil => simp at mem
  | cons c cs ih =>
      have split : order c + total cs order = 0 := by
        simpa only [total, List.map_cons, List.sum_cons] using h
      cases List.mem_cons.mp mem with
      | inl same => subst χ; omega
      | inr tail => exact ih (by omega) tail

/-- The numerator uses signed subtraction, as in
New/Reduction/Zeros/PrimeError.lean 387–404 and 414–418. Natural subtraction
would also give zero when the twisted order is strictly larger. -/
def numerator (cs : List Character) (u t : Character → Nat) : Int :=
  (total cs u : Int) - (total cs t : Int)

/-- A threshold can be chosen separately for each prime. In the application
Scale is the real line and estimate d x means R_d(x) ≤ x^(β−1). -/
def eventuallyAt [LE Scale] (estimate : Scale → Prop) : Prop :=
  ∃ threshold : Scale, ∀ x, threshold ≤ x → estimate x

/-!
Fix β > 1/2 and the progression. Interpret right s as Re s > β and
band ρ s as Re s ≥ β together with |Im s| ≤ |Im ρ|. The only geometry needed
is that this band includes ρ and every real point to the right of β.

* Criterion 47–56 supplies select. A single suitable prime must work for
  every character in the band. Different test points may use different primes.
* PrimeError 414–441 supplies continuation and the residue formula. The
  implications realSign and clearDenominator encode the sign and cancellation
  consequences of that formula. At 1 the residue is separately zero. Above 1
  realSign also uses entire nonvanishing (Criterion 65–74). Clearing the
  denominator is allowed only away from 1 in the right half-plane.
* Lib/Analytic/Landau.lean 217–259 is represented by landau. The change from
  x to exp v in Criterion 75–77 is included in that hypothesis.
* Lib/Analytic/EntireLFunction.lean 172–175 and Criterion 83–91 supply recover.
-/
theorem nonvanishing_of_band [LE Scale]
    (cs : List Character) (cover : ∀ χ, χ ∈ cs)
    (right realPoint : Point → Prop) (one : Point) (band : Point → Point → Prop)
    (selfBand : ∀ ρ, right ρ → band ρ ρ)
    (realBand : ∀ ρ, right ρ → ∀ x, realPoint x → right x → band ρ x)
    (eligible polar : Prime → Prop) (estimate : Prime → Scale → Prop)
    (u : Point → Character → Nat) (t : Prime → Point → Character → Nat)
    (nonnegativeResidue zeroResidue : Prime → Point → Prop)
    (nonvanishing : Character → Point → Prop)
    (select : ∀ ρ, right ρ → ρ ≠ one →
      ∃ d, eligible d ∧ ∀ χ s, band ρ s → t d s χ = 0)
    (continuation : ∀ d, eligible d → polar d)
    (bound : ∀ d, eligible d → eventuallyAt (estimate d))
    (realSign : ∀ d, eligible d → ∀ x, realPoint x → right x →
      total cs (t d x) = 0 → nonnegativeResidue d x)
    (landau : ∀ d, polar d → eventuallyAt (estimate d) →
      (∀ x, realPoint x → right x → nonnegativeResidue d x) →
      ∀ s, right s → zeroResidue d s)
    (clearDenominator : ∀ d, eligible d → ∀ s, right s → s ≠ one →
      zeroResidue d s → numerator cs (u s) (t d s) = 0)
    (recover : ∀ χ s, s ≠ one → u s χ = 0 → nonvanishing χ s) :
    ∀ ρ, right ρ → ρ ≠ one → ∀ χ, nonvanishing χ ρ := by
  intro ρ hρ hne
  obtain ⟨d, hd, htwist⟩ := select ρ hρ hne
  have noTwist (s : Point) (hs : band ρ s) : total cs (t d s) = 0 :=
    total_zero_of_each_zero cs _ (fun χ => htwist χ s hs)
  have sign (x : Point) (hx : realPoint x) (hr : right x) : nonnegativeResidue d x :=
    realSign d hd x hx hr (noTwist x (realBand ρ hρ x hx hr))
  have atTest : zeroResidue d ρ :=
    landau d (continuation d hd) (bound d hd) sign ρ hρ
  have equalOrders := clearDenominator d hd ρ hρ hne atTest
  unfold numerator at equalOrders
  rw [noTwist ρ (selfBand ρ hρ)] at equalOrders
  have hu : total cs (u ρ) = 0 := by omega
  intro χ
  exact recover χ ρ hne (each_zero_of_total_zero cs _ hu χ (cover χ))

/-- A counterexample to recovering individual orders from a zero numerator
alone. One untwisted zero and one twisted zero cancel. These are formal
multiplicities, with no assertion that such a pair of L-functions exists. -/
theorem cancellation_example :
    ∃ u t : Unit → Nat, numerator [()] u t = 0 ∧ u () ≠ 0 ∧ t () ≠ 0 := by
  exact ⟨fun _ => 1, fun _ => 1, by decide, by decide, by decide⟩

#print axioms nonvanishing_of_band
#print axioms cancellation_example

end AnalyticCheck
