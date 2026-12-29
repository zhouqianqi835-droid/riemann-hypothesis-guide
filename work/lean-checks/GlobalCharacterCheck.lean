import Std

/- ExistenceTheorem.lean, QZChar.commutator_le_commutator_ker (731–774).
The finite cyclic image supplies a lift g whose nonnegative powers represent
all cosets. Check the central-kernel argument separately, with this exact
representation as the hypothesis. No finite or topological API is assumed. -/
namespace GlobalCharacterCheck

variable {G : Type}

def powers (mul : G → G → G) (e g : G) : Nat → G
  | 0 => e
  | n + 1 => mul g (powers mul e g n)

def GeneratedModulo (mul : G → G → G) (e : G) (N : G → Prop) : Prop :=
  ∃ g, ∀ x, ∃ z n, N z ∧ x = mul z (powers mul e g n)

def Central (mul : G → G → G) (N : G → Prop) : Prop :=
  ∀ z, N z → ∀ x, mul z x = mul x z

theorem central_cyclic (mul : G → G → G) (e : G) (N : G → Prop)
    (assoc : ∀ x y z, mul (mul x y) z = mul x (mul y z))
    (left : ∀ x, mul e x = x)
    (central : Central mul N) (gen : GeneratedModulo mul e N) :
    ∀ x y, mul x y = mul y x := by
  obtain ⟨g, hg⟩ := gen
  have add (m n : Nat) :
      mul (powers mul e g m) (powers mul e g n) = powers mul e g (m + n) := by
    induction m with
    | zero => simp [powers, left]
    | succ m ih => rw [powers, assoc, ih, Nat.succ_add, powers]
  intro x y
  obtain ⟨a, m, ha, rfl⟩ := hg x
  obtain ⟨b, n, hb, rfl⟩ := hg y
  have move (u v : G) (hu : N u) (i j : Nat) :
      mul (mul v (powers mul e g i)) (mul u (powers mul e g j)) =
        mul (mul v u) (powers mul e g (i + j)) := by
    rw [assoc, ← assoc (powers mul e g i), ← central u hu, assoc u, add, assoc v]
  rw [move b a hb, move a b ha, central a ha b, Nat.add_comm]

/- The upper unitriangular 3-by-3 matrices over F₂ have a central
projection kernel but quotient F₂ × F₂. Removing cyclicity loses
commutativity even for this finite group. -/
abbrev H := Bool × Bool × Bool
def unitH : H := (false, false, false)
def prod (x y : H) : H :=
  (x.1 ^^ y.1, x.2.1 ^^ y.2.1, x.2.2 ^^ y.2.2 ^^ (x.1 && y.2.1))
def inv (x : H) : H := (x.1, x.2.1, x.2.2 ^^ (x.1 && x.2.1))
def proj (x : H) := (x.1, x.2.1)
def kernel (x : H) := proj x = (false, false)

set_option maxRecDepth 4096 in
set_option maxHeartbeats 2000000 in
theorem counterexample :
    (∀ x y z, prod (prod x y) z = prod x (prod y z)) ∧
    (∀ x, prod unitH x = x) ∧ (∀ x, prod x unitH = x) ∧
    (∀ x, prod (inv x) x = unitH ∧ prod x (inv x) = unitH) ∧
    (∀ x y, proj (prod x y) =
      ((proj x).1 ^^ (proj y).1, (proj x).2 ^^ (proj y).2)) ∧
    (∀ y, ∃ x, proj x = y) ∧ Central prod kernel ∧
    ¬ GeneratedModulo prod unitH kernel ∧ ¬ (∀ x y, prod x y = prod y x) := by
  have assoc : ∀ x y z, prod (prod x y) z = prod x (prod y z) := by
    rintro ⟨a,b,c⟩ ⟨d,e,f⟩ ⟨i,j,k⟩
    revert a b c d e f i j k
    decide
  have left : ∀ x, prod unitH x = x := by rintro ⟨a,b,c⟩; revert a b c; decide
  have right : ∀ x, prod x unitH = x := by rintro ⟨a,b,c⟩; revert a b c; decide
  have central : Central prod kernel := by
    rintro ⟨a,b,c⟩ hn ⟨d,e,f⟩
    unfold kernel at hn
    revert a b c d e f
    decide
  have bad : ¬ (∀ x y, prod x y = prod y x) := by
    intro h
    exact (by decide : prod (true,false,false) (false,true,false) ≠
      prod (false,true,false) (true,false,false)) (h _ _)
  exact ⟨assoc, left, right, by rintro ⟨a,b,c⟩; revert a b c; decide,
    by rintro ⟨a,b,c⟩ ⟨d,e,f⟩; revert a b c d e f; decide, fun y => ⟨(y.1,y.2,false), rfl⟩,
    central, fun gen => bad (central_cyclic prod unitH kernel assoc left central gen), bad⟩

#print axioms central_cyclic
#print axioms counterexample

end GlobalCharacterCheck
