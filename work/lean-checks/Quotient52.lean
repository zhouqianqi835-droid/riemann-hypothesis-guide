-- MovingTheQuotient.lean 46–81, R = G = Λ = C₂, i = id, all measures counting.
-- false represents 0. Complement is the nonidentity translation.
namespace Quotient52

def cutoff (b : Bool → Nat) := ∀ x, b x + b (!x) = 1
def diagonal (f : Bool → Bool → Nat) := ∀ s x, f (!s) (!x) = f s x

def onG (b : Bool → Nat) (f : Bool → Bool → Nat) :=
  b false * (f false false + f true false) + b true * (f false true + f true true)

def onR (b : Bool → Nat) (f : Bool → Bool → Nat) :=
  b false * (f false false + f false true) + b true * (f true false + f true true)

theorem swap (b : Bool → Nat) (f : Bool → Bool → Nat) (hb : cutoff b) (hf : diagonal f) :
    onG b f = onR b f ∧ onG b f = f false false + f false true := by
  have hd : f true true = f false false := hf false false
  have ho : f true false = f false true := hf false true
  have hw : b false + b true = 1 := hb false
  unfold onG onR
  constructor
  · rw [ho]
  · rw [hd, ho, Nat.add_comm (f false true) (f false false), ← Nat.add_mul, hw, Nat.one_mul]

def point (x : Bool) : Nat := if x then 0 else 1
def row (s _ : Bool) := point s

theorem failedSwap : cutoff point ∧ ¬diagonal row ∧ onG point row = 1 ∧ onR point row = 2 := by
  refine ⟨?_, ?_, rfl, rfl⟩
  · intro x
    cases x <;> rfl
  · intro h
    exact Nat.zero_ne_one (h false false)

#print axioms swap
#print axioms failedSwap
end Quotient52

