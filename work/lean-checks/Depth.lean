import Std

/- Finite counting step in Depth.lean, after replacing each real cost by
its natural floor. The list records one entry per monomial, including ties. -/
namespace DepthCountCheck

def countAt (costs : List Nat) (threshold : Nat) : Nat :=
  (costs.filter (fun c => threshold ≤ c)).length

def levels (r : Nat → Nat) : Nat → Nat
  | 0 => 0
  | m + 1 => levels r m + r (m + 1)

def capped (costs : List Nat) (m : Nat) : Nat :=
  (costs.map (fun c => min c m)).sum

theorem step (costs : List Nat) (m : Nat) :
    capped costs (m + 1) = capped costs m + countAt costs (m + 1) := by
  induction costs with
  | nil => rfl
  | cons c cs ih =>
    simp only [capped, List.map_cons, List.sum_cons] at ih ⊢
    rw [ih]
    by_cases h : m + 1 ≤ c <;> simp [countAt, h] <;> omega

theorem rank_bound (costs : List Nat) (rank : Nat → Nat)
    (detect : ∀ d, rank (d + 1) ≤ countAt costs (d + 1)) (m : Nat) :
    levels rank m ≤ capped costs m ∧ capped costs m ≤ costs.sum := by
  constructor
  · induction m with
    | zero => exact Nat.zero_le _
    | succ m ih =>
      rw [levels, step]
      exact Nat.add_le_add ih (detect m)
  · clear detect
    induction costs with
    | nil => exact Nat.le_refl _
    | cons c cs ih =>
      simp only [capped, List.map_cons, List.sum_cons] at ih ⊢
      exact Nat.add_le_add (Nat.min_le_left _ _) ih

-- Counting the depth-zero layer too breaks the bound even with exact detection.
theorem zero_layer_counterexample :
    ∃ costs : List Nat, ∃ m : Nat,
      costs.sum < countAt costs 0 + levels (countAt costs) m := by
  exact ⟨[0, 1, 1, 3], 3, by decide⟩

#print axioms rank_bound
#print axioms zero_layer_counterexample

end DepthCountCheck
