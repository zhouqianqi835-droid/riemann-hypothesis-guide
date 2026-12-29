/- StandardLines 386–448. Compare the coefficient tests on the
   two standard lattices and on consecutive strings. -/
namespace Middle65

theorem gap (i s : Nat) :
    (2*i < s ∧ ¬ (2*i+1 < s)) ↔ s = 2*i+1 := by omega

theorem shorter (i s : Nat) :
    2*i+1 < s ↔ 2*i < s-1 := by omega

theorem scale (i s : Nat) (h : i < s-1) :
    (s : Int) - i = 1 + (((s-1 : Nat) : Int) - i) := by omega

#print axioms gap
#print axioms shorter
#print axioms scale
end Middle65
