import Std

/- A finite model of New.IsSampleTotal.mul_eq_mul_of_bijOn.
   Rows are y, columns x. M counts the matched moves from y to m x.
   All columns are eligible. The row and column counts are assumed
   constant here, even at points with zero value. -/
namespace OrbitTrace38

def Agree (m f g : Nat) : Prop := m ≠ 0 → f = g

private theorem move (m f g : Nat) (h : Agree m f g) : m * f = m * g := by
  by_cases hm : m = 0
  · simp [hm]
  · rw [h hm]

theorem compareTotals (w v u t f g h k a b e l c d : Nat)
    (row₁ : w*a + v*b = c) (row₂ : w*e + v*l = c)
    (col₁ : u*a + t*e = d) (col₂ : u*b + t*l = d)
    (ha : Agree a h f) (hb : Agree b h g)
    (he : Agree e k f) (hl : Agree l k g) :
    (u*h + t*k)*c = d*(w*f + v*g) := by
  calc
    _ = u*w*(a*h) + u*v*(b*h) + (t*w*(e*k) + t*v*(l*k)) := by
      rw [Nat.add_mul]
      conv => lhs; lhs; rw [← row₁]
      conv => lhs; rhs; rw [← row₂]
      simp only [Nat.mul_add]
      ac_rfl
    _ = _ := by
      rw [move _ _ _ ha, move _ _ _ hb, move _ _ _ he, move _ _ _ hl]
      conv => rhs; rw [Nat.mul_add]
      conv => rhs; lhs; rw [← col₁]
      conv => rhs; rhs; rw [← col₂]
      simp only [Nat.add_mul]
      ac_rfl

-- Unit samples, identity incidence matrix. The second diagonal
-- move joins 3 to 2, while the first still preserves 1.
theorem withoutAgreement :
    (1*1 + 1*0 = 1 ∧ 1*0 + 1*1 = 1) ∧
    (1*1 + 1*0 = 1 ∧ 1*0 + 1*1 = 1) ∧
    Agree 1 1 1 ∧ Agree 0 1 2 ∧ Agree 0 3 1 ∧ ¬ Agree 1 3 2 ∧
    (1*1 + 1*3)*1 ≠ 1*(1*1 + 1*2) := by
  simp [Agree]

#print axioms compareTotals
#print axioms withoutAgreement

end OrbitTrace38
