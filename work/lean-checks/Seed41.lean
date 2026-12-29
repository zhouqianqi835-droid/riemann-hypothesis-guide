/- A model of KillingPolynomials.lean 337–359 and 464–476.
   For two different row indices, a conjugated diagonal unit is an outer
   product. Its entries aa, ab, bb are u*r, u*s, v*s respectively.
   The model keeps precisely the two zero-product rules needed below.
   Summing the aa entries over the diagonal units gives 1. -/
namespace Seed41

structure Arithmetic (K : Type) where
  zero : K
  one : K
  add : K → K → K
  mul : K → K → K
  distinct : one ≠ zero
  plus : add zero zero = zero
  left : ∀ x, mul zero x = zero
  right : ∀ x, mul x zero = zero
  factors : ∀ x y, mul x y = zero → x = zero ∨ y = zero

structure Column (K : Type) where
  u : K
  v : K
  r : K
  s : K

variable {K : Type} (A : Arithmetic K)

def total : List (Column K) → K
  | [] => A.zero
  | t :: ts => A.add (A.mul t.u t.r) (total ts)

def block (t : Column K) : Prop :=
  A.mul t.u t.s = A.zero ∧ A.mul t.u t.r = A.mul t.v t.s

theorem allZero (ts : List (Column K)) (h : ∀ t ∈ ts, block A t) :
    total A ts = A.zero := by
  induction ts with
  | nil => rfl
  | cons t ts ih =>
    obtain ⟨ho, hd⟩ := h t (by simp)
    have hz : A.mul t.u t.r = A.zero := by
      cases A.factors t.u t.s ho with
      | inl hu => rw [hu, A.left]
      | inr hs => rw [hd, hs, A.right]
    rw [total, hz, ih (fun x hx => h x (by simp [hx])), A.plus]

theorem labelsSeparate {I J : Type} (c : I → J)
    (units : ∀ a b, a ≠ b → ∃ ts : List (Column K), total A ts = A.one ∧
      (c a = c b → ∀ t ∈ ts, block A t)) :
    ∀ a b, c a = c b → a = b := by
  intro a b hab
  by_cases h : a = b
  · exact h
  obtain ⟨ts, hs, ht⟩ := units a b h
  exact False.elim (A.distinct (hs.symm.trans (allZero A ts (ht hab))))

/- The scalar family z I on two coordinates satisfies the aggregate
   block equations even at the identity. Both rows have the same label.
   The equations on individual diagonal units are essential here. -/
def scalar (z : Nat) (i j : Bool) : Nat := if i = j then z else 0

theorem scalarCounterexample :
    (∀ z, scalar z false true = 0 ∧ scalar z false false = scalar z true true) ∧
    scalar 1 false false = 1 ∧
    ∃ c : Bool → Unit, (∀ j, ∃ i, c i = j) ∧ ¬ (∀ a b, c a = c b → a = b) := by
  refine ⟨fun _ => ⟨rfl, rfl⟩, rfl, fun _ => (), fun _ => ⟨false, rfl⟩, ?_⟩
  intro h
  exact Bool.false_ne_true (h false true rfl)

#print axioms allZero
#print axioms labelsSeparate
#print axioms scalarCounterexample
end Seed41
