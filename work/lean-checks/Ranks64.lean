/- LabelsAndIndexTypes 247–280, Parameters 172 and Columns 658–667.
   Cancel the common jt after passing to the arithmetic of the two ranks. -/
namespace Ranks64

theorem remaining (k m j a : Nat) (hm : 2 ≤ m) (hj : j < m) :
    k + m - 1 + a = k + (a+j) + (m-1-j) := by omega

theorem terminal (k m a : Nat) (hm : 2 ≤ m) :
    k + m - 1 + a + 1 = k + (a+m) := by omega

theorem notAnotherString (k m a : Nat) (hm : 2 ≤ m) :
    k + m - 1 + a ≠ k + (a+m) + (m-1-m) := by omega

#print axioms remaining
#print axioms terminal
#print axioms notAnotherString
end Ranks64
