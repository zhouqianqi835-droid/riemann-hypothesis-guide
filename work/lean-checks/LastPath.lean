import Std

/- LastPath.lean 76–169. At one place write μ for an entry of the
highest weight, including its determinant exponent. The formula below
is hcParameter in Lib/GLn/SchurModule/SchurOrthogonality.lean 88–89.
Assume the ordered comparisons obtained from the tail counts in
LastPath 90–104. This checks their arithmetic and one interior strip
equation, leaving sorting and representation theory as premises. -/

namespace LastPath

def doubled (rank pos : Nat) (μ : Int) : Int :=
  2 * μ + rank - 1 - 2 * pos

-- Consecutive larger entries a,b,c surround the smaller entries u,v.
-- Of the a-b columns of height q+1, u-b remain at that height.
-- Another b-v arrive from height q+2 by losing their bottom box.
theorem interiorStrip (n q : Nat) (a b c u v : Int)
    (h₀ : doubled (n+1) (q+1) b ≤ doubled n q u)
    (h₁ : doubled n q u ≤ doubled (n+1) q a)
    (h₂ : doubled (n+1) (q+2) c ≤ doubled n (q+1) v)
    (h₃ : doubled n (q+1) v ≤ doubled (n+1) (q+1) b) :
    (b ≤ u ∧ u ≤ a) ∧ (c ≤ v ∧ v ≤ b) ∧
    (u-b).toNat ≤ (a-b).toNat ∧ (b-v).toNat ≤ (b-c).toNat ∧
    (u-v).toNat = (u-b).toNat + (b-v).toNat := by
  unfold doubled at *
  omega

-- With zero highest weights in ranks 1 and 2 the doubled entries
-- strictly interlace (-1 < 0 < 1), although both weight bounds tie.
theorem strictDoesNotTransfer :
    ∃ a b u : Int,
      doubled 2 1 b < doubled 1 0 u ∧ doubled 1 0 u < doubled 2 0 a ∧
      ¬ (b < u ∧ u < a) := by
  exact ⟨0, 0, 0, by decide⟩

#print axioms interiorStrip
#print axioms strictDoesNotTransfer

end LastPath
