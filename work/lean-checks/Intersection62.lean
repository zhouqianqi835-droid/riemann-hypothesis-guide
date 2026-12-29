/- Gain 702–783. Two sublattices of the integers, 4Z and 6Z.
   The quotient of 4Z by the intersection is detected modulo 6. -/
namespace Intersection62

theorem both (x : Int) :
    (x % 4 = 0 ∧ x % 6 = 0) ↔ x % 12 = 0 := by omega

theorem kernel (x y : Int) :
    (4*x) % 6 = (4*y) % 6 ↔ (x-y) % 3 = 0 := by omega

theorem reverse (x y : Int) :
    (6*x) % 4 = (6*y) % 4 ↔ (x-y) % 2 = 0 := by omega

theorem strict : 3 ∣ (6:Nat) ∧ (3:Nat) ≠ 6 ∧ 2 ∣ (4:Nat) ∧ (2:Nat) ≠ 4 := by decide
#print axioms both
#print axioms kernel
#print axioms reverse
#print axioms strict
end Intersection62
