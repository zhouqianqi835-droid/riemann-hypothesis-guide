import Std

/- A cyclic model for RowsAndColumnsFromLabels 325–344 and 568–598.
   An exponent x stands for g^x where g has order N. Exponent zero
   represents the multiplicative identity. No Galois or lattice theorem
   is used here. These are small examples, outside the full data. -/
namespace InertiaType

def power (N k x : Nat) := x * k % N

def conjugate (q rank : Nat) (i : Fin rank) := q ^ i.val % (q ^ rank - 1)

-- For q = 19 the Frobenius orbit has exponents 1, 19, 361 modulo 6858.
-- The exponent 381 = 1 + 19 + 361 is the product of the three roots
-- in this notation. Raising each root to power 381 gives this product.
theorem commonPower :
    (∀ i : Fin 3, power 6858 381 (conjugate 19 3 i) = 381 ∧
       power 6858 (19 ^ 3) (conjugate 19 3 i) = conjugate 19 3 i) ∧
    power 6858 18 381 = 0 ∧
    (∀ i : Fin 18, i.val > 0 → power 6858 i.val 381 ≠ 0) := by
  decide

-- Apply the fifth-power map repeatedly, reducing exponents each time.
def iterateFive (x : Nat) : Nat → Nat
  | 0 => x % 6858
  | u + 1 => power 6858 5 (iterateFive x u)

theorem bounded (x u : Nat) : iterateFive x u < 6858 := by
  cases u <;> exact Nat.mod_lt _ (by decide : 0 < 6858)

theorem cancelFive {x y : Nat} (hx : x < 6858) (hy : y < 6858)
    (h : power 6858 5 x = power 6858 5 y) : x = y := by
  unfold power at h
  omega

theorem separated (i j : Fin 3) (u : Nat)
    (h : iterateFive (conjugate 19 3 i) u = iterateFive (conjugate 19 3 j) u) : i = j := by
  induction u with
  | zero =>
    have base : ∀ a b : Fin 3, iterateFive (conjugate 19 3 a) 0 =
        iterateFive (conjugate 19 3 b) 0 → a = b := by decide
    exact base i j h
  | succ u ih =>
    exact ih (cancelFive (bounded _ u) (bounded _ u) h)

-- With q = 3 and rank two, the primitive orbit modulo 8 is 1,3.
-- A common nonidentity fourth power exists, but two squarings
-- collapse the conjugates. The common power alone cannot prove separation.
theorem collision :
    conjugate 3 2 0 ≠ conjugate 3 2 1 ∧
    (∀ i : Fin 2, power 8 4 (conjugate 3 2 i) = 4 ∧
       power 8 (3 ^ 2) (conjugate 3 2 i) = conjugate 3 2 i) ∧
    power 8 (2 ^ 2) (conjugate 3 2 0) = power 8 (2 ^ 2) (conjugate 3 2 1) := by
  decide

#print axioms commonPower
#print axioms separated
#print axioms collision

end InertiaType
