import Std

/-!
TopFloor.lean 217–280, finite counting version. Work on the fixer, using
the test g βᵢ ∈ K for βᵢ = l₀ lᵢ⁻¹. Quotient closure is restricted to two
products with the same g. The resulting quotient is βᵢ⁻¹ βⱼ = lᵢ lⱼ⁻¹.
We assume the common mass of the translated tests and a pointwise bound.
In the source these use right invariance, left invariance of the scaled
tensor under the intersection, and positivity of a matrix-weighted sum.
This model uses natural weights and finite sums in place of Haar integrals.
-/

namespace Top57

variable {I G : Type}

def selected (hit : G → I → Bool) (c : I → Nat) (g : G) (i : I) : Nat :=
  if hit g i then c i else 0

def row (hit : G → I → Bool) (c : I → Nat) (is : List I) (g : G) : Nat :=
  (is.map (selected hit c g)).sum

theorem separatedRow (hit : G → I → Bool) (sameCoset : I → I → Prop)
    (quotient : ∀ g i j, hit g i → hit g j → sameCoset i j)
    (sep : ∀ i j, sameCoset i j → i = j)
    (c : I → Nat) (g : G) (b : Nat) (active : ∀ i, hit g i → c i ≤ b)
    (is : List I) (distinct : is.Nodup) : row hit c is g ≤ b := by
  induction is with
  | nil => simp [row]
  | cons i tail ih =>
    obtain ⟨fresh, rest⟩ := List.nodup_cons.mp distinct
    by_cases hi : hit g i = true
    · have off : ∀ j ∈ tail, selected hit c g j = 0 := by
        intro j hj
        have miss : hit g j ≠ true := fun h =>
          fresh ((sep i j (quotient g i j hi h)).symm ▸ hj)
        simp [selected, miss]
      have zero : (tail.map (selected hit c g)).sum = 0 := by
        clear ih rest fresh distinct
        induction tail with
        | nil => rfl
        | cons j js ih =>
          simp only [List.map_cons, List.sum_cons]
          rw [off j (by simp), Nat.zero_add]
          exact ih fun k hk => off k (List.mem_cons_of_mem _ hk)
      simp only [row, List.map_cons, List.sum_cons, zero, Nat.add_zero]
      simpa [selected, hi] using active i hi
    · simpa [row, selected, hi] using ih rest

theorem fiberBound (hit : G → I → Bool) (sameCoset : I → I → Prop)
    (quotient : ∀ g i j, hit g i → hit g j → sameCoset i j)
    (sep : ∀ i j, sameCoset i j → i = j)
    (c : I → Nat) (b : G → Nat) (active : ∀ g i, hit g i → c i ≤ b g)
    (is : List I) (distinct : is.Nodup) (gs : List G) (mass : Nat)
    (translated : ∀ i, (gs.map (fun g => selected hit c g i)).sum = mass * c i) :
    mass * (is.map c).sum ≤ (gs.map b).sum := by
  have count (js : List I) : mass * (js.map c).sum = (gs.map (row hit c js)).sum := by
    induction js with
    | nil =>
      clear translated
      induction gs with
      | nil => rfl
      | cons g gs ih =>
        rw [List.map_cons, List.sum_cons, show row hit c [] g = 0 from rfl, Nat.zero_add, ih]
    | cons i js ih =>
      simp only [List.map_cons, List.sum_cons, Nat.mul_add, ← translated i, ih]
      clear translated ih
      induction gs with
      | nil => rfl
      | cons g gs ih =>
        simp only [List.map_cons, List.sum_cons]
        have step : row hit c (i :: js) g = selected hit c g i + row hit c js g := rfl
        rw [step, ← ih]
        omega
  rw [count]
  clear count translated
  induction gs with
  | nil => exact Nat.le_refl 0
  | cons g gs ih =>
    exact Nat.add_le_add (separatedRow hit sameCoset quotient sep c g (b g)
      (active g) is distinct) ih

-- The group is C₂ × C₂. The subgroup K has zero second coordinate.
-- Two distinct representatives (false,false) and (true,false) both lie in K.
def points : List (Bool × Bool) :=
  [(false,false), (true,false), (false,true), (true,true)]

def rep (i : Bool) := (i,false)
def test (g : Bool × Bool) (i : Bool) := g.2 == (rep i).2
def related (i j : Bool) : Prop := (rep i).2 = (rep j).2
def weight (g : Bool × Bool) : Nat := if g.2 then 0 else 1

theorem overlap :
    [false,true].Nodup ∧ rep false ≠ rep true ∧
    (∀ g i j, test g i → test g j → related i j) ∧
    (¬ ∀ i j, related i j → i = j) ∧
    (∀ g i, test g i → 1 ≤ weight g) ∧
    (∀ i, (points.map (fun g => selected test (fun _ => 1) g i)).sum = 2 * 1) ∧
    (points.map weight).sum < 2 * ([false,true].map (fun _ => 1)).sum := by
  refine ⟨by decide, by decide, fun _ _ _ _ _ => rfl, ?_, ?_, ?_, by decide⟩
  · intro sep
    exact Bool.false_ne_true (sep false true rfl)
  · rintro ⟨a,b⟩ i
    cases b <;> simp [test, rep, weight]
  · intro i
    cases i <;> decide

#print axioms separatedRow
#print axioms fiberBound
#print axioms overlap

end Top57
