import Std

/- KummerMaps 692–718 and TrianglePrimes 585–601.
   Model one cyclic coordinate modulo q = ℓ^ν by natural representatives.
   The input sum is the doubled reciprocity relation on a suffix.
   Each pair records a Kummer value and a normalized tame value.
   The comparison with the chosen generator is a multiple m.
   Arithmetic here assumes reciprocity and the generator comparison.
   It does not construct Galois elements or primes. -/
namespace TriangleCheck

def pairing : List (Nat × Nat) → Nat
  | [] => 0
  | (a, z) :: tail => (2 * a) * z + pairing tail

theorem laterTerms (q : Nat) (tail : List (Nat × Nat))
    (zero : ∀ p ∈ tail, p.1 % q = 0) : pairing tail % q = 0 := by
  induction tail with
  | nil => simp [pairing]
  | cons p tail ih =>
    obtain ⟨a, z⟩ := p
    have ha : a % q = 0 := zero (a, z) (by simp)
    have ht := ih (fun r hr => zero r (by simp [hr]))
    have hz : (2 * a) * z % q = 0 := by
      rw [Nat.mul_mod, Nat.mul_mod 2 a, ha]
      simp
    rw [pairing, Nat.add_mod, hz, ht]
    simp

theorem tameAnnihilation (q a z n m : Nat) (tail : List (Nat × Nat))
    (reciprocity : pairing ((a,z) :: tail) % q = 0)
    (triangle : ∀ p ∈ tail, p.1 % q = 0)
    (loss : ∃ k, n % q = (2 * a * k) % q) :
    (n * (m * z)) % q = 0 := by
  obtain ⟨k, hk⟩ := loss
  have hz : 2 * a * z % q = 0 := by
    rw [pairing, Nat.add_mod, laterTerms q tail triangle, Nat.add_zero,
      Nat.mod_mod] at reciprocity
    exact reciprocity
  rw [Nat.mul_mod, hk, ← Nat.mul_mod]
  have regroup : 2 * a * k * (m * z) = k * m * (2 * a * z) := by ac_rfl
  rw [regroup, Nat.mul_mod, hz]
  simp

-- The factor two in the reciprocity law cannot be cancelled modulo eight.
-- Here a itself is twice the separator value one.
theorem missingTwo :
    pairing [(2,2)] % 8 = 0 ∧ 2 ∣ (2 : Nat) ∧ (2 * 2) % 8 ≠ 0 := by
  decide

-- A later nonzero Kummer value can cancel the first summand.
theorem missingTriangle :
    pairing [(2,1),(2,1)] % 8 = 0 ∧ (2 * 2) ∣ (4 : Nat) ∧ (4 * 1) % 8 ≠ 0 := by
  decide

#print axioms laterTerms
#print axioms tameAnnihilation
#print axioms missingTwo
#print axioms missingTriangle

end TriangleCheck
