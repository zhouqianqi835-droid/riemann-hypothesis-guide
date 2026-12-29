import Std

/- New/OneLift/FalseLifts/HyperbolicPlaneStep.lean 60–95, 319–362, 380–477.
   Model norms by natural numbers and clear denominators in a finite weighted
   translate inequality. The source instead uses real norms on an adelic group.
   We assume boundedness from the preceding zero descent and the transferred
   inequality with its strict mass bound when both exponent tests pass.
   This does not establish analytic boundedness, Hecke transfer or the q-binomial
   mass estimate for the original kernels. -/
namespace PlaneStep

-- In units of log base √q, d is the exponent of the reciprocal root norm.
def budget (r n : Nat) := r + 2 * (n - r - 1)

-- m = r + 2p, n = m + k. The first test excludes a vanishing prefactor.
-- The second makes the transferred root small enough for contraction.
def passes (r n p : Nat) : Prop :=
  ∃ k, n = r + 2*p + k ∧
    r + 2*p + 2*k ≤ budget r n ∧
    2*(r + 2*p + 1) + k ≤ budget r n

theorem sharp (r n p : Nat) (hr : r < n) :
    passes r n p ↔ 0 < p ∧ 2*r + 2*p + 3 < n := by
  unfold passes budget
  constructor
  · rintro ⟨k, hk, h₁, h₂⟩
    omega
  · intro h
    exact ⟨n - (r + 2*p), by omega, by omega, by omega⟩

variable {X : Type}
abbrev Terms (X : Type) := List (Nat × (X → X))

def mass : Terms X → Nat
  | [] => 0
  | (c, _) :: t => c + mass t

def weighted (f : X → Nat) (x : X) : Terms X → Nat
  | [] => 0
  | (c, g) :: t => c * f (g x) + weighted f x t

theorem majorize (t : Terms X) (f : X → Nat) (x : X) {B : Nat}
    (hb : ∀ y, f y ≤ B) : weighted f x t ≤ mass t * B := by
  induction t with
  | nil => simp [weighted, mass]
  | cons a t ih =>
    obtain ⟨c, g⟩ := a
    rw [weighted, mass, Nat.add_mul]
    exact Nat.add_le_add (Nat.mul_le_mul_left c (hb (g x))) ih

-- D clears denominators. The isolated identity term has been added back.
def contracts (f : X → Nat) : Prop :=
  ∃ (D : Nat) (t : Terms X), mass t < 2*D ∧ ∀ x, 2*D * f x ≤ weighted f x t

theorem maximum (f : X → Nat) (hc : contracts f) (B : Nat)
    (hb : ∀ y, f y ≤ B) : ∀ x, f x = 0 := by
  obtain ⟨D, t, hm, hi⟩ := hc
  induction B with
  | zero => intro x; exact Nat.eq_zero_of_le_zero (hb x)
  | succ B ih =>
    apply ih
    intro x
    have h := Nat.le_trans (hi x) (majorize t f x hb)
    have hlt := Nat.mul_lt_mul_of_pos_right hm (Nat.succ_pos B)
    have hne : f x ≠ B + 1 := by
      intro he
      rw [he] at h
      exact Nat.not_le_of_gt hlt h
    exact Nat.le_of_lt_succ (Nat.lt_of_le_of_ne (hb x) hne)

theorem tower (r n : Nat) (hr : r < n) (F : Nat → X → Nat)
    (bottom : ∀ x, F 0 x = 0)
    (bound : ∀ p, (∀ x, F p x = 0) → ∃ B, ∀ x, F (p+1) x ≤ B)
    (transfer : ∀ p, passes r n p → contracts (F p))
    (p : Nat) (gap : 2*r + 2*p + 3 < n) : ∀ x, F p x = 0 := by
  induction p with
  | zero => exact bottom
  | succ p ih =>
    obtain ⟨B, hb⟩ := bound p (ih (by omega))
    exact maximum _ (transfer _ ((sharp _ _ _ hr).2 ⟨by omega, gap⟩)) B hb

-- At equality in the rank bound the second exponent exceeds the budget by one.
-- At the bottom even a large gap cannot repair the first test.
example : ¬ passes 2 9 1 := by rw [sharp _ _ _ (by decide)]; decide
example : passes 2 10 1 := by rw [sharp _ _ _ (by decide)]; decide
example : ¬ passes 2 100 0 := by rw [sharp _ _ _ (by decide)]; decide

-- Dropping boundedness allows a nonzero solution with strict mass.
theorem growth : contracts (fun i : Nat => 2^i) ∧ (2:Nat)^0 ≠ 0 := by
  refine ⟨⟨2, [(2, id), (1, Nat.succ)], by decide, ?_⟩, by decide⟩
  intro i
  simp [weighted, Nat.pow_succ]
  omega

-- At mass 2D a nonzero constant satisfies the inequality.
example : ∃ t : Terms Unit, mass t = 2 ∧
    ∀ x, 2 * 1 ≤ weighted (fun _ => 1) x t := by
  exact ⟨[(1,id), (1,id)], rfl, fun _ => Nat.le_refl _⟩

#print axioms sharp
#print axioms maximum
#print axioms tower
#print axioms growth
end PlaneStep
