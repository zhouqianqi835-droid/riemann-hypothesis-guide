import Std

/-!
# Positive rank and the two surviving terms

Standalone integer model of Lib/LocalGL/Green/HallAlgebra.lean, lines 937–961
and 986–997. Each row w represents one stable subspace after Mackey expansion.
The pairing, conjugation and block calculations are inputs. We assume the
vanishing in the interior (cuspidality, line 533) and the two endpoint products
(zero block, lines 722–732). This only checks the resulting finite sums.
-/

namespace Hall40

def total (f : Nat → Int) : Nat → Int
  | 0 => 0
  | n + 1 => total f n + f n

theorem positive_split (d : Nat) (hd : d ≠ 0) (t : Nat → Nat → Int)
    (vanish : ∀ p q, p + q = d → p ≠ 0 → q ≠ 0 → t p q = 0) :
    total (fun p => t p (d - p)) (d + 1) = t d 0 + t 0 d := by
  have prefixSum (n : Nat) (hn : n < d) :
      total (fun p => t p (d - p)) (n + 1) = t 0 d := by
    induction n with
    | zero => simp [total]
    | succ m ih =>
      rw [total, ih (by omega), vanish (m+1) (d-(m+1)) (by omega) (by omega) (by omega),
        Int.add_zero]
  rw [total, show total (fun p => t p (d - p)) d = t 0 d from by
    simpa [Nat.sub_add_cancel (show 1 ≤ d by omega)] using prefixSum (d-1) (by omega)]
  simp [Int.add_comm]

theorem skew_sum (d n : Nat) (hd : d ≠ 0) (t : Nat → Nat → Nat → Int)
    (F H DF DH : Nat → Int)
    (vanish : ∀ w p q, p + q = d → p ≠ 0 → q ≠ 0 → t w p q = 0)
    (left : ∀ w, t w d 0 = DF w * H w) (right : ∀ w, t w 0 d = F w * DH w) :
    total (fun w => total (fun p => t w p (d - p)) (d + 1)) n =
      total (fun w => DF w * H w) n + total (fun w => F w * DH w) n := by
  induction n with
  | zero => rfl
  | succ m ih =>
    rw [total, ih, positive_split d hd (t m) (vanish m), left, right]
    simp only [total]
    omega

-- At d = 0 the two endpoints coincide, even with interior vanishing.
theorem zero_rank_failure :
    ∃ t : Nat → Nat → Int,
      (∀ p q, p + q = 0 → p ≠ 0 → q ≠ 0 → t p q = 0) ∧
      total (fun p => t p (0 - p)) (0 + 1) ≠ t 0 0 + t 0 0 := by
  refine ⟨fun _ _ => 1, ?_, by decide⟩
  intros
  omega

#print axioms positive_split
#print axioms skew_sum
#print axioms zero_rank_failure

end Hall40
