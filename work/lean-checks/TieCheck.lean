import Std

/- OnePrime 812–827 and TiedTraces 684–718.
   Test the shift argument for integer-valued additive functionals on weights.
   The full operators and the source of their shift invariance are not modeled.
   A lift at the shifted index is x − k up to a multiple of m. -/
namespace TieCheck

theorem quadratic (m k x y : Int) (h : m ∣ y - (x - k)) :
    m ∣ y * (y + k) - x * (x + k) + 2*k*x := by
  obtain ⟨d, hd⟩ := h
  exact ⟨d * (x+y), by grind⟩

theorem shift_loss {I : Type} (m k : Int) (shift : I → I) (x : I → Int)
    (lift : ∀ i, m ∣ x (shift i) - (x i - k))
    (C : (I → Int) → Int)
    (add : ∀ f g, C (fun i => f i + g i) = C f + C g)
    (scale : ∀ (r : Int) f, C (fun i => r * f i) = r * C f)
    (inv : ∀ f, C (fun i => f (shift i)) = C f) :
    m ∣ 2*k*C x := by
  let f (i : I) := x i * (x i + k)
  have h : ∀ i, ∃ d, f (shift i) - f i + 2*k*x i = m*d :=
    fun i => quadratic m k _ _ (lift i)
  let d := fun i => Classical.choose (h i)
  have eq : (fun i => f (shift i) + 2*k*x i) = (fun i => f i + m*d i) := by
    funext i
    have hd : f (shift i) - f i + 2*k*x i = m*d i := Classical.choose_spec (h i)
    omega
  have he := congrArg C eq
  rw [add (fun i => f (shift i)) (fun i => 2*k*x i),
      add f (fun i => m*d i), inv, scale, scale] at he
  exact ⟨C d, by omega⟩

/- At m=8, k=1 sum the centered lifts on the whole orbit.
   A full turn changes no sum. Omitting 2 would require divisibility by 8. -/
def centered (m i : Nat) : Int :=
  if 2*i ≤ m then (i : Int) else (i : Int) - m

def orbit8 (f : Fin 8 → Int) : Int :=
  f 0 + f 1 + f 2 + f 3 + f 4 + f 5 + f 6 + f 7

def back1 (i : Fin 8) : Fin 8 := i + 7

theorem need_two :
    (∀ i, (8 : Int) ∣ centered 8 (back1 i) - (centered 8 i - 1)) ∧
    (∀ f, orbit8 (fun i => f (back1 i)) = orbit8 f) ∧
    (8 : Int) ∣ 2*orbit8 (fun i => centered 8 i) ∧
    ¬ (8 : Int) ∣ orbit8 (fun i => centered 8 i) := by
  refine ⟨by decide, ?_, by decide, by decide⟩
  intro f
  change f 7 + f 0 + f 1 + f 2 + f 3 + f 4 + f 5 + f 6 = _
  unfold orbit8
  omega

/- At m=9, k=3!=6 sum over the orbit of 1.
   Even after retaining the 2, the shift factor cannot simply be dropped. -/
def orbit9 (f : Fin 9 → Int) : Int := f 1 + f 4 + f 7
def back6 (i : Fin 9) : Fin 9 := i + 3

theorem need_shift :
    (∀ i, (9 : Int) ∣ centered 9 (back6 i) - (centered 9 i - 6)) ∧
    (∀ f, orbit9 (fun i => f (back6 i)) = orbit9 f) ∧
    (9 : Int) ∣ 2*6*orbit9 (fun i => centered 9 i) ∧
    ¬ (9 : Int) ∣ 2*orbit9 (fun i => centered 9 i) := by
  refine ⟨by decide, ?_, by decide, by decide⟩
  intro f
  change f 4 + f 7 + f 1 = _
  unfold orbit9
  omega

#print axioms quadratic
#print axioms shift_loss
#print axioms need_two
#print axioms need_shift
end TieCheck
