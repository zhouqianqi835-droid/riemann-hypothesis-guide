import Std

/- Cases.lean 503–520, at a place with degree l and unique predecessor
   of degree m. The loss block has length n. The outgoing count may be
   further limited by the next place. -/
def count (p n l next : Nat) := min ((l - n) / p) next

theorem degreeFits (p n l m next : Nat) (h : (m - n) / p ≤ n) :
    p * count p n l next + count p n m l ≤ l := by
  have hout : p * count p n l next ≤ l - n :=
    Nat.le_trans (Nat.mul_le_mul_left p (Nat.min_le_left _ _)) (Nat.mul_div_le _ _)
  have hin : count p n m l ≤ n :=
    Nat.le_trans (Nat.min_le_left _ _) h
  have cap : count p n m l ≤ l := Nat.min_le_right _ _
  omega

/- A two-place cycle at p=13 with both degrees 26. The incoming quotient
   already fits within n. Dropping the reservation on the outgoing side
   uses the whole degree before the incoming contribution. -/
theorem unreservedOverfills :
    ∃ p n l : Nat, 13 ≤ p ∧ (l - n) / p ≤ n ∧
      p * count p n l l + count p n l l ≤ l ∧
      l < p * count p 0 l l + count p 0 l l := by
  exact ⟨13, 2, 26, by decide⟩

#print axioms degreeFits
#print axioms unreservedOverfills
