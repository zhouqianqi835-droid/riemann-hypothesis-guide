/- ColumnLattice 181–237. The arithmetic after proving that
   (p²+q²)/4 is a rational algebraic integer. -/
namespace Trace61

theorem square (p : Int) : p*p % 4 = 0 ∨ p*p % 4 = 1 := by
  let a := p / 2
  have h : p = 2*a ∨ p = 2*a+1 := by unfold a; omega
  rcases h with h | h
  · left
    have e : p*p = 4*(a*a) := by rw [h]; grind
    omega
  · right
    have e : p*p = 4*(a*a+a)+1 := by rw [h]; grind
    omega

theorem traceEven (p q m : Int) (h : p*p + q*q = 4*m) :
    p % 2 = 0 ∧ q % 2 = 0 := by
  have hp := square p
  have hq := square q
  have even (x : Int) (hx : x*x % 4 = 0) : x % 2 = 0 := by
    by_cases bad : x % 2 = 0
    · exact bad
    let a := x / 2
    have he : x = 2*a+1 := by unfold a; omega
    have eq : x*x = 4*(a*a+a)+1 := by rw [he]; grind
    omega
  exact ⟨even p (by omega), even q (by omega)⟩

theorem twoInsufficient : ((1:Int)*1+1*1)%2 = 0 ∧ (1:Int)%2 ≠ 0 := by decide

#print axioms square
#print axioms traceEven
#print axioms twoInsufficient
end Trace61
