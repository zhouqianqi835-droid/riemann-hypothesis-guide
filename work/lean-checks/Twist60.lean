/- Climbing 549–628. Model term-dependent twists using the three
   nontrivial real characters of the group of pairs of bits. -/
namespace Twist60

inductive Term where
  | first | second | both

def flips (i : Term) (x y : Bool) : Bool :=
  match i with
  | .first => x
  | .second => y
  | .both => x ^^ y

def val (i : Term) (x y : Bool) : Int := if flips i x y then -1 else 1

theorem translation (i : Term) (a b x y : Bool) :
    val i (a ^^ x) (b ^^ y) = val i a b * val i x y := by
  cases i <;> cases a <;> cases b <;> cases x <;> cases y <;> decide

theorem individual : ∀ i, ∃ a b, flips i a b = true := by
  intro i
  cases i
  · exact ⟨true, false, rfl⟩
  · exact ⟨false, true, rfl⟩
  · exact ⟨true, false, rfl⟩

theorem noCommon : ¬ ∃ a b, ∀ i, flips i a b = true := by
  rintro ⟨a,b,h⟩
  have ha : a = true := h .first
  have hb : b = true := h .second
  have hc : a ^^ b = true := h .both
  subst a
  subst b
  contradiction

def total (f : Bool → Bool → Int) := f false false + f false true + f true false + f true true

theorem shift (f : Bool → Bool → Int) (a b : Bool) :
    total (fun x y => f (a ^^ x) (b ^^ y)) = total f := by
  cases a <;> cases b <;> simp [total] <;> omega

theorem vanish (i : Term) : total (val i) = 0 := by
  obtain ⟨a,b,h⟩ := individual i
  have ht := shift (val i) a b
  have hn : val i a b = -1 := by simp [val,h]
  have neg (x y : Bool) : val i (a ^^ x) (b ^^ y) = -val i x y := by
    rw [translation, hn, Int.neg_mul, Int.one_mul]
  simp only [total, neg] at ht
  unfold total
  omega

#print axioms translation
#print axioms individual
#print axioms noCommon
#print axioms shift
#print axioms vanish
end Twist60
