import Std

/- A finite model of QuadraticTwist.lean 674–787. Natural scores stand
   for nonnegative masses. Detection and per-character budgets are inputs.
   A strict finite budget gap replaces the analytic divergence argument. -/
namespace Twist

variable {D C S : Type}

def total (xs : List D) (f : D → Nat) : Nat :=
  (xs.map f).sum

private theorem term_le {x : D} {xs : List D} (hx : x ∈ xs) (f : D → Nat) :
    f x ≤ total xs f := by
  induction xs with
  | nil => simp at hx
  | cons y ys ih =>
    rw [List.mem_cons] at hx
    change f x ≤ f y + total ys f
    rcases hx with rfl | h
    · omega
    · have := ih h
      omega

private theorem total_add (xs : List D) (f g : D → Nat) :
    total xs (fun d => f d + g d) = total xs f + total xs g := by
  induction xs with
  | nil => rfl
  | cons y ys ih =>
    simp only [total, List.map_cons, List.sum_cons] at ih ⊢
    omega

private theorem combined (ds : List D) (cs : List C) (score : D → C → Nat)
    (budget : Nat) (mean : ∀ c ∈ cs, total ds (fun d => score d c) ≤ budget) :
    total ds (fun d => total cs (score d)) ≤ cs.length * budget := by
  induction cs with
  | nil =>
    clear mean
    induction ds with
    | nil => simp [total]
    | cons d ds ih => simpa [total] using ih
  | cons c cs ih =>
    change total ds (fun d => score d c + total cs (score d)) ≤ _
    rw [total_add, List.length_cons, Nat.succ_mul, Nat.add_comm _ budget]
    exact Nat.add_le_add (mean c (by simp)) (ih (fun x hx => mean x (by simp [hx])))

private theorem cheap (ds : List D) (f : D → Nat) (charge : Nat)
    (gap : total ds f < ds.length * charge) : ∃ d ∈ ds, f d < charge := by
  induction ds with
  | nil => simp [total] at gap
  | cons d ds ih =>
    by_cases h : f d < charge
    · exact ⟨d, by simp, h⟩
    · rw [List.length_cons, Nat.succ_mul] at gap
      change f d + total ds f < _ at gap
      obtain ⟨x, hx, hsmall⟩ := ih (by omega)
      exact ⟨x, by simp [hx], hsmall⟩

theorem simultaneous (ds : List D) (cs : List C) (score : D → C → Nat)
    (zeroInBox : D → C → S → Prop) (charge budget : Nat)
    (detect : ∀ d ∈ ds, ∀ c ∈ cs, ∀ s, zeroInBox d c s → charge ≤ score d c)
    (mean : ∀ c ∈ cs, total ds (fun d => score d c) ≤ budget)
    (gap : cs.length * budget < ds.length * charge) :
    ∃ d ∈ ds, ∀ c ∈ cs, ∀ s, ¬ zeroInBox d c s := by
  obtain ⟨d, hd, small⟩ := cheap ds _ charge
    (Nat.lt_of_le_of_lt (combined ds cs score budget mean) gap)
  refine ⟨d, hd, ?_⟩
  intro c hc s hz
  exact Nat.not_le_of_lt small
    (Nat.le_trans (detect d hd c hc s hz) (term_le hc (score d)))

-- Each character loses only one of two primes. Their union loses both.
theorem individual_not_simultaneous :
    (∀ c : Bool, ∃ d : Bool, d ≠ c) ∧ ¬ (∃ d : Bool, ∀ c : Bool, d ≠ c) := by
  decide

#print axioms simultaneous
#print axioms individual_not_simultaneous

end Twist
