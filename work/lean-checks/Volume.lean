import Std

/-!
# Chapter 8. The signed covolume comparison

This is a standalone arithmetic check of New/Reduction/MainInequality.lean,
lines 87–156. The parameters represent the real quantities after casting
the dimensions. The geometric estimates are hypotheses. This file does
not construct the family of forms, prove its estimates, or check GRH.

Write d for targetDim, n for the independent family size, M for mainAmount,
L for loss, I for indexPerDim, m for the lift count, R for totalRemainder,
and B for f a log⁵ b. We retain the sign of m R throughout.
-/

namespace VolumeCheck

open Std Lean.Grind

section

variable {K : Type} [CommRing K] [LE K] [LT K] [LawfulOrderLT K]
  [IsLinearOrder K] [OrderedRing K]

/-- Lines 130–141. Enlarge only the nonnegative M + L term.
The lower estimate costs 3L. The upper estimate adds L and twice I. -/
theorem cancelMain {d n M L I X : K}
    (hsize : n ≤ d) (hsign : 0 ≤ M + L)
    (hlong : d * (M - 3 * L) ≤ n * (M - X + L) + 2 * (d * I)) :
    n * X ≤ d * (4 * L + 2 * I) := by
  have hmain := OrderedRing.mul_le_mul_of_nonneg_right hsize hsign
  grind

/-- Lines 142–156. The source's absolute bound on 2E implies both budget
hypotheses below. Multiplying by d first avoids taking absolute values
in the ordered ring, even if E is negative. -/
theorem removeDimension {d n X E B : K}
    (hd : 0 < d) (hhalf : d ≤ n * 2)
    (hweighted : n * X ≤ d * E)
    (hB : 0 ≤ B) (hbudget : 2 * E ≤ B) :
    X ≤ B := by
  have hn : 0 < n := by grind
  have hfirst := OrderedRing.mul_le_mul_of_nonneg_left hbudget (Std.le_of_lt hd)
  have hsecond := OrderedRing.mul_le_mul_of_nonneg_right hhalf hB
  have hscaled : n * X ≤ n * B := by grind
  have hstrict : B < X → n * B < n * X :=
    fun h => OrderedRing.mul_lt_mul_of_pos_left h hn
  grind

/-- Lines 91–156. The missing share s stands for 4/b². The two
inequalities involving s express the rank estimate and s ≤ 1/2
without division. The covolume and index inputs are combined as in
the invocation of integral_forms_long on lines 132–134. -/
theorem signedComparison {d n M L I m R B s : K}
    (hd : 0 < d) (hsize : n ≤ d)
    (hmany : (1 - s) * d ≤ n) (hshare : 2 * s ≤ 1)
    (hM : 0 ≤ M) (hL : 0 < L)
    (hlong : d * (M - 3 * L) ≤ n * (M - m * R + L) + 2 * (d * I))
    (hB : 0 ≤ B) (hbudget : 2 * (4 * L + 2 * I) ≤ B) :
    m * R ≤ B := by
  have hsmall := OrderedRing.mul_le_mul_of_nonneg_right hshare (Std.le_of_lt hd)
  have hhalf : d ≤ n * 2 := by grind
  have hsign : 0 ≤ M + L := by grind
  exact removeDimension hd hhalf (cancelMain hsize hsign hlong) hB hbudget

end

/-- A negative remainder satisfies the comparison while defeating both
the replacement n X ≤ d X and an attempted two-sided conclusion.
Here d = 2, n = 1, M = 1, L = 1, I = 0, X = m R = -20 and B = 8.
The missing share is one half. This is an arithmetic example only. -/
theorem negativeRemainder :
    let d : Int := 2
    let n : Int := 1
    let X : Int := -20
    let B : Int := 8
    0 < d ∧ n ≤ d ∧ d ≤ n * 2 ∧
    d * (1 - 3 * 1) ≤ n * (1 - X + 1) + 2 * (d * 0) ∧
    2 * (4 * 1 + 2 * 0) ≤ B ∧ X ≤ B ∧
    ¬ (n * X ≤ d * X) ∧ ¬ (-B ≤ X) := by decide

#print axioms signedComparison
#print axioms negativeRemainder

end VolumeCheck
