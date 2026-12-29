import Std

/-!
Two bilinear calculations from CupProductBound.lean 299–403.
Integers model the two inputs, multiplication models the pairing.
The variables stand for first components. For example ga is g applied to a,
whereas ga + c is the first component of g applied to its extension lift.
Weights are absorbed into the entries. We test the identities after inserting
equivariance and the cocycle laws, without modeling period rings, continuity,
Frobenius solvability or any cohomology group.
-/

namespace CupCheck

def cochain (a b gb c d correction : Int) : Int :=
  c * gb - a * (gb + d - b) + correction

/-- Frobenius difference of the cochain corrected by (g - 1)y.
The inputs pu, pv are φa, φb. The correction difference is
(g - 1)(w * (pv - z) + a * (z - b)), using (φ - 1)y from the path.
The four terms below are second start, first start, first end, second end. -/
theorem four_moves (a b w z pu pv ga gb gw gz gpv c d r : Int) :
    cochain pu pv gpv c d
      (r + gw * (gpv - gz) + ga * (gz - gb) - w * (pv - z) - a * (z - b)) -
    cochain a b gb c d r =
      (gw + c - w) * (gpv - gz) - (pu - w) * (gpv + d - pv) -
      (w - a) * (gz + d - z) + (ga + c - a) * (gz - gb) := by
  unfold cochain
  grind

/-- Here ch, dh are g applied to the h-cocycle values.
The correction r at g plus s at translated h gives r + s at gh. -/
theorem cup_decomposition (a b ga gb ghb c d ch dh r s : Int) :
    c * dh =
      (ga + c - a) * (ghb + dh - gb) +
      (cochain ga gb ghb ch dh s -
       cochain a b ghb (c + ch) (d + dh) (r + s) +
       cochain a b gb c d r) := by
  unfold cochain
  grind

/-- With zero base components, the four path terms vanish while
the cocycle product of differences is one. This only tests whether
one can drop that term from the scalar identity. -/
theorem extra_term :
    ∃ a b w z pu pv c d : Int,
      (w + c - w) * (pv - z) = 0 ∧
      (pu - w) * (pv + d - pv) = 0 ∧
      (w - a) * (z + d - z) = 0 ∧
      (a + c - a) * (z - b) = 0 ∧
      (a + c - a) * (b + d - b) = 1 ∧
      c * d ≠ cochain a b b c d 0 - cochain a b b (c + c) (d + d) 0 +
        cochain a b b c d 0 := by
  exact ⟨0, 0, 0, 0, 0, 0, 1, 1, by decide⟩

#print axioms four_moves
#print axioms cup_decomposition
#print axioms extra_term

end CupCheck
