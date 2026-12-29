import Std

/-!
Finite sum model of GluingMaps.lean 997–1051 and 1067–1088.
An integer measurement stands for the integral with a complementary test.
We assume the pairing formula, vanishing on a zero test, and separation of
good forms by these measurements. We use separation of two inputs directly,
which in the source follows by linearity from separation at zero.
No claims about Haar integration, the Fock model or complex adjoints.
-/
namespace PeriodInjection

variable {I Y Z P : Type}

def readings (choices : List I) (weight : I → Int)
    (measure : Y → I → Z → Int) (y : Y) (test : I → Z) : Int :=
  (choices.map fun i => weight i * measure y i (test i)).sum

private theorem isolate [DecidableEq I] (choices : List I) (i : I)
    (f : I → Int) (nd : choices.Nodup) :
    (choices.map fun k => if k = i then f k else 0).sum =
      if i ∈ choices then f i else 0 := by
  induction choices with
  | nil => simp
  | cons a xs ih =>
    obtain ⟨ha, hs⟩ := List.nodup_cons.mp nd
    by_cases h : a = i
    · subst a
      simp [ih hs, ha]
    · simp [ih hs, h, Ne.symm h]

theorem period_injective [DecidableEq I] [Zero Z] (choices : List I)
    (nd : choices.Nodup) (all : ∀ i, i ∈ choices)
    (weight : I → Int) (hw : ∀ i, weight i ≠ 0)
    (measure : Y → I → Z → Int) (zero : ∀ y i, measure y i 0 = 0)
    (detect : ∀ x y, (∀ i z, measure x i z = measure y i z) → x = y)
    (period : Y → P) (pair : (I → Z) → P → Int)
    (identity : ∀ y test, pair test (period y) = readings choices weight measure y test) :
    ∀ x y, period x = period y → x = y := by
  intro x y h
  apply detect x y
  intro i z
  let test : I → Z := fun k => if k = i then z else 0
  have single (u : Y) : pair test (period u) = weight i * measure u i z := by
    rw [identity, readings]
    have term : (fun k => weight k * measure u k (test k)) =
        fun k => if k = i then weight k * measure u k z else 0 := by
      funext k
      by_cases hk : k = i <;> simp [test, hk, zero]
    rw [term, isolate choices i (fun k => weight k * measure u k z) nd, ite_eq_left (all i)]
  apply Int.eq_of_mul_eq_mul_left (hw i)
  rw [← single x, ← single y, h]

theorem twist_ne_zero {T : Type} (period : Y → I → Int)
    (inj : ∀ x y, period x = period y → x = y)
    (witness : ∃ x y : Y, x ≠ y)
    (factor : T → Int) (composite : T → Y → I → Int)
    (seesaw : ∀ t y i, factor t * composite t y i = period y i) :
    ∀ t, factor t ≠ 0 := by
  intro t ht
  obtain ⟨x, y, hxy⟩ := witness
  apply hxy
  apply inj
  funext i
  rw [← seesaw t x i, ← seesaw t y i, ht, Int.zero_mul, Int.zero_mul]

/-- A singleton source models dimension zero. Even an injective period
and the seesaw identity allow the twist factor to be zero. -/
theorem singleton_source :
    ∃ (period : Unit → Bool → Int) (factor : Int) (composite : Unit → Bool → Int),
      (∀ x y, period x = period y → x = y) ∧
      (∀ y i, factor * composite y i = period y i) ∧ factor = 0 := by
  exact ⟨fun _ _ => 0, 0, fun _ _ => 0, by intros; rfl, by intros; rfl, rfl⟩

/-- A zero choice weight hides the sole informative measurement.
All tests give identical readings on two different inputs. -/
theorem missing_weight :
    ∃ measure : Int → Unit → Int → Int,
      (∀ y i, measure y i 0 = 0) ∧
      (∀ x y, (∀ i z, measure x i z = measure y i z) → x = y) ∧
      (∀ test, readings [()] (fun _ => 0) measure 0 test =
               readings [()] (fun _ => 0) measure 1 test) ∧ (0 : Int) ≠ 1 := by
  refine ⟨fun y _ z => y * z, by simp, ?_, by simp [readings], by decide⟩
  intro x y h
  simpa using h () 1

#print axioms period_injective
#print axioms twist_ne_zero
#print axioms singleton_source
#print axioms missing_weight

end PeriodInjection
