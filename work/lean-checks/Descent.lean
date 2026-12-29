import Std

/- VanishingDescends.lean 83–139 and 153–183, ConeImage.lean 396–471.
   A discrete check of the deduction after choosing a single upper test.
   At height j the ranks are 2(k+j) and 2j, so the index is j−k.
   T packages all admissible tests, including vectors, completions and points.
   Z records constant-term values and F models the product of the other
   factors by integers. The premises supply zero propagation to constant
   terms, the uniform lift, the consequence of analytic continuation for
   that lift, and nonvanishing in the open window. Integer samples alone
   would never justify the analytic premise. No analytic theorem is tested. -/
namespace Descent

def atIndex (k j : Nat) : Int := (2 * (j : Int)) - (2 * ((k : Int) + j)) / 2 + 1

theorem strict_window (k j : Nat) :
    atIndex k j = (j : Int) - k + 1 ∧ -(k : Int) < atIndex k j := by
  unfold atIndex
  omega

theorem descend {T : Type} (k : Nat) (I : Nat → T → Int)
    (Z : Nat → T → Int → Int) (F : Nat → Int → Int)
    (constantTerm : ∀ j, (∀ u, I (j+1) u = 0) → ∀ u, Z j u (atIndex k j) = 0)
    (lift : ∀ j t, ∃ u, ∀ x : Int, 1 ≤ x → Z j u x = F j x * I j t)
    (continued : ∀ j u t, (∀ x : Int, 1 ≤ x → Z j u x = F j x * I j t) →
      ∀ x : Int, -(k : Int) < x → Z j u x = F j x * I j t)
    (factor : ∀ j x, -(k : Int) < x → F j x ≠ 0)
    (top : ∀ t, I (2*k+1) t = 0) : ∀ t, I 0 t = 0 := by
  have step (j : Nat) (above : ∀ u, I (j+1) u = 0) (t : T) : I j t = 0 := by
    obtain ⟨u, h⟩ := lift j t
    have inside := (strict_window k j).2
    have hz := constantTerm j above u
    rw [continued j u t h _ inside] at hz
    exact (Int.mul_eq_zero.mp hz).resolve_left (factor j _ inside)
  have down (m : Nat) (vanish : ∀ t, I m t = 0) : ∀ t, I 0 t = 0 := by
    induction m with
    | zero => exact vanish
    | succ j ih => exact ih (step j vanish)
  exact down _ top

/- At k = 1 the lowest evaluation is 0. The functions x/u with u > 0
   all vanish there and can each hit 1 at a chosen positive integer.
   Clear denominators. A different u at each x gives no common identity. -/
theorem pointwise_is_insufficient :
    atIndex 1 0 = 0 ∧
    (∀ u : Int, 0 < u → atIndex 1 0 ≠ 1 * u) ∧
    (∀ x : Int, 1 ≤ x → ∃ u : Int, 0 < u ∧ x = 1 * u) ∧
    ¬ (∃ u : Int, 0 < u ∧ ∀ x : Int, 1 ≤ x → x = 1 * u) := by
  refine ⟨by decide, ?_, fun x hx => ⟨x, hx, by simp⟩, ?_⟩
  · intro u hu
    unfold atIndex
    omega
  · rintro ⟨u, _, h⟩
    have h1 := h 1 (by decide)
    have h2 := h 2 (by decide)
    omega

#print axioms strict_window
#print axioms descend
#print axioms pointwise_is_insufficient
end Descent
