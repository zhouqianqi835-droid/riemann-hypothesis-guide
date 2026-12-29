/- ShortColumns 449–470. A single three-cycle on integer coordinates.
   T(a,b,c)=(b,c,a). The explicit preimage avoids scalar division here. -/
namespace Cycle63
theorem cycle (a b c : Int) :
    a+b+c = 0 ↔ ∃ x y z : Int, a=x-y ∧ b=y-z ∧ c=z-x := by
  constructor
  · intro h
    exact ⟨a+b,b,0,by omega,by omega,by omega⟩
  · rintro ⟨x,y,z,h₁,h₂,h₃⟩
    omega

#print axioms cycle
end Cycle63
