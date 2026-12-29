/- Weights 77–82, 478 and 523–545.
   Count columns reaching two consecutive rows at the endpoint. -/
namespace Keep64

theorem row (next nextNext kept keptNext totalNext : Nat)
    (col : next = nextNext + totalNext) (bound : keptNext ≤ totalNext) :
    (next + kept) - (nextNext + keptNext) =
      kept + (totalNext - keptNext) := by omega

theorem loss (a b : Nat) (h : b ≤ a) : a - (a-b) = b := by omega

#print axioms row
#print axioms loss
end Keep64
