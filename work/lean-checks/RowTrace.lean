import Std

/-!
# Linear coefficient after a lift

A rational model of RowsFromEigensystems 241–326 and 370–380. Keep a polynomial
modulo X² as its constant and actual linear coefficient. Supply the product
identity in this quotient and monicity in the reversed convention. This checks
the coefficient calculation for every string length. It assumes the scalar
character identity and does not model attachment, avatars or limits.
-/

namespace RowTrace

structure Terms where
  c : Rat
  l : Rat
deriving DecidableEq

def mul (a b : Terms) : Terms :=
  ⟨a.c * b.c, a.c * b.l + a.l * b.c⟩

def geom (q : Rat) : Nat → Rat
  | 0 => 0
  | t + 1 => geom q t + q ^ t

def lift (q α β b₀ b₁ : Rat) : Nat → Terms
  | 0 => ⟨b₀, -(β * b₁)⟩
  | t + 1 => mul (lift q α β b₀ b₁ t) ⟨1, -(q ^ t * α)⟩

theorem coefficients (q α β b₀ b₁ : Rat) (t : Nat) :
    lift q α β b₀ b₁ t = ⟨b₀, -(β * b₁ + geom q t * α * b₀)⟩ := by
  induction t with
  | zero => simp [lift, geom, Rat.add_zero]
  | succ t ih =>
    rw [lift, ih, geom]
    simp [mul]
    grind

/-- ν is the W character value. The factor δ models q^t / ν_V. -/
theorem normalized (q ν δ b₀ b₁ s₁ : Rat) (t : Nat) (hν : ν ≠ 0)
    (h : lift q ν (δ * ν) b₀ b₁ t = ⟨1, -s₁⟩) :
    b₀ = 1 ∧ s₁ / ν = δ * b₁ + geom q t := by
  rw [coefficients] at h
  have hb : b₀ = 1 := congrArg Terms.c h
  have hs := congrArg Terms.l h
  refine ⟨hb, ?_⟩
  have hs' : s₁ = (δ * b₁ + geom q t) * ν := by
    simp only at hs
    grind
  rw [hs', Rat.mul_div_cancel hν]

/-- Without the constant equation the geometric term is multiplied by b₀.
For q=3, ν=2, δ=5, b₁=7 and t=2 the missing factor changes 39 to 43. -/
theorem failure :
    lift 3 2 (5 * 2) 2 7 2 = ⟨2, -86⟩ ∧
    (86 : Rat) / 2 ≠ 5 * 7 + geom 3 2 := by
  rw [coefficients]
  simp [geom]
  grind

#print axioms coefficients
#print axioms normalized
#print axioms failure

end RowTrace
