/- Gain 60–98, Cut 492–517. Work after the rank computations.
   w is the dimension of the common link after imposing the z tests. -/
namespace Coranks62

theorem bound (k w i h r : Nat) (hw : w ≤ k)
    (inter : h + i = k+1) (cut : w + r = h) (hr : r ≤ 2) :
    k-w ≤ i+1 := by omega

theorem equalLinks (k w r : Nat) (h : w + r = k+1)
    (hr : r = 1 ∨ r = 2) : k-w = r-1 ∧ k-w ≤ 1 := by omega

theorem distinctCounts : (5:Nat)+1-6 = 0 ∧ (5:Nat)-4 = 1 ∧ 4+2 = (6:Nat) := by decide

#print axioms bound
#print axioms equalLinks
#print axioms distinctCounts
end Coranks62
