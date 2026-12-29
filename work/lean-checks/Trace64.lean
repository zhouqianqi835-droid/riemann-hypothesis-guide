/- PoincareMap 102–125, 215–257. Finite sum model after invariance
   has identified every translated integral with the same value. -/
namespace Trace64
def total (f : Nat → Int) : Nat → Int
  | 0 => 0
  | n+1 => total f n + f n

theorem trace (f : Nat → Int) (z : Int) (n : Nat)
    (same : ∀ i, i < n → f i = z) : total f n = (n : Int) * z := by
  induction n with
  | zero => simp [total]
  | succ n ih =>
    rw [total, same n (by omega), ih (fun i h => same i (by omega))]
    simp [Int.add_mul]

#print axioms trace
end Trace64
