import Std

/- Finite integer model of Scale.lean 39–51. A term records its total
degree and its signed contribution to the unscaled jet, with the operator
coefficient and the factorial already included. -/
namespace Vacuum

def jetSum (a : Int) : List (Nat × Int) → Int
  | [] => 0
  | (k, b) :: ts => a ^ k * b + jetSum a ts

theorem extractScale (a : Int) (l : Nat) (ts : List (Nat × Int))
    (h : ∀ t ∈ ts, t.1 = l) :
    jetSum a ts = a ^ l * jetSum 1 ts := by
  induction ts with
  | nil => simp [jetSum]
  | cons t ts ih =>
    obtain ⟨k, b⟩ := t
    have hk : k = l := h (k,b) (by simp)
    have ht : ∀ t ∈ ts, t.1 = l := fun t hm => h t (by simp [hm])
    simp [jetSum, hk, ih ht, Int.mul_add, Int.one_pow]

theorem scaleGain (p : Int) (m l : Nat) (ts : List (Nat × Int))
    (h : ∀ t ∈ ts, t.1 = l) :
    p ^ (m*l) ∣ jetSum (p ^ m) ts := by
  rw [extractScale _ l ts h, Int.pow_mul]
  exact ⟨_, rfl⟩

-- A degree bound alone does not justify extracting the top power.
theorem mixedDegree :
    ∃ ts : List (Nat × Int), (∀ t ∈ ts, t.1 ≤ 2) ∧
      jetSum 2 ts ≠ (2 : Int)^2 * jetSum 1 ts ∧ ¬ (2 : Int)^2 ∣ jetSum 2 ts := by
  refine ⟨[(1, 1), (2, 1)], ?_, ?_⟩
  · simp
  · decide

#print axioms extractScale
#print axioms scaleGain
#print axioms mixedDegree
end Vacuum
