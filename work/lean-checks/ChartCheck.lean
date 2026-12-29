import Std

/- Model of Kisin/Bicommutant.lean 270–280. The tested family in that proof
consists of S-linear maps preserving the integral image. Cancellation alone
works for any family of maps. -/
namespace ChartCheck

def Commutes {A : Type} (mul : A → A → A) (test : (A → A) → Prop) (u : A) :=
  ∀ G, test G → ∀ x, G (mul u x) = mul u (G x)

theorem cancel {A : Type} {mul : A → A → A} {test : (A → A) → Prop}
    (assoc : ∀ x y z, mul (mul x y) z = mul x (mul y z))
    {u v : A} (hv : Commutes mul test v) (hvu : Commutes mul test (mul v u))
    (regular : ∀ x y, mul v x = mul v y → x = y) :
    Commutes mul test u := by
  intro G hG x
  apply regular
  rw [← hv G hG, ← assoc, hvu G hG, assoc]

/- Take B = F₂³ with coordinatewise operations, S = {(a,b,b)}, and
the entire ring as integral image. Test all additive S-linear maps.
Multiplication by a nonzero v can erase a failure of commutation. -/
abbrev B := Bool × Bool × Bool

def mul (x y : B) : B := (x.1 && y.1, x.2.1 && y.2.1, x.2.2 && y.2.2)
def add (x y : B) : B := (xor x.1 y.1, xor x.2.1 y.2.1, xor x.2.2 y.2.2)
def linear (G : B → B) :=
  (∀ x y, G (add x y) = add (G x) (G y)) ∧
  (∀ a b x, G (mul (a,b,b) x) = mul (a,b,b) (G x))
def swap (x : B) : B := (x.1,x.2.2,x.2.1)
def v : B := (true,false,false)
def u : B := (true,true,false)

theorem swapLinear : linear swap := by
  constructor <;> intros <;> rfl

theorem nonzeroInsufficient :
    v ≠ (false,false,false) ∧ mul v u = v ∧
    Commutes mul linear v ∧ Commutes mul linear (mul v u) ∧ ¬ Commutes mul linear u := by
  have hv : Commutes mul linear v := fun _ h ↦ h.2 true false
  refine ⟨by decide, rfl, hv, hv, fun h ↦ ?_⟩
  have he := h swap swapLinear (true,true,true)
  exact (by decide : swap (mul u (true,true,true)) ≠ mul u (swap (true,true,true))) he

#print axioms cancel
#print axioms swapLinear
#print axioms nonzeroInsufficient
end ChartCheck
