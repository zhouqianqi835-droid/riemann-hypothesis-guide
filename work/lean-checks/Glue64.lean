/- LiftLawsModuloN 860–935. For p paired steps, an old scale reappears
   on moving each later Up past the prefix. Count its multiplicity. -/
namespace Glue64

def times (l : Nat) : Nat → Nat
  | 0 => 0
  | p+1 => times l p + if l < 2*p+2 then 1 else 0

theorem count (l p : Nat) : times l p = p - l/2 := by
  induction p with
  | zero => simp [times]
  | succ p ih =>
    rw [times, ih]
    split <;> omega

#print axioms count
end Glue64
