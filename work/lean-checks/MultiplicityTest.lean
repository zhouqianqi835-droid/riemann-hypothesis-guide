import Std

/-!
# A common test for one joint eigensystem

Finite diagonal model for HeckeEigensystems 306–336 and EqualMultiplicities
346–394. Each list entry represents a basis vector in the good space.
Its joint readings are binary, with arbitrarily many possible coordinates.
We assume this diagonal description and equality of traces for all tests.
We prove separation using products of coordinate tests and their complements.
For binary readings these are the normalized linear factors in the source.
-/

namespace MultiplicityTest

variable {ι : Type}

inductive Test (ι : Type) where
  | one
  | read (x : ι)
  | compl (t : Test ι)
  | mul (s t : Test ι)

def value (p : ι → Bool) : Test ι → Bool
  | .one => true
  | .read x => p x
  | .compl t => !(value p t)
  | .mul s t => value p s && value p t

def tr (xs : List (ι → Bool)) (t : Test ι) : Nat :=
  (xs.filter fun p => value p t).length

theorem selector (q : ι → Bool) (F : List (ι → Bool)) :
    ∃ t : Test ι, value q t = true ∧
      ∀ d ∈ F, value d t = true → d = q := by
  induction F with
  | nil => exact ⟨.one, rfl, by simp⟩
  | cons e F ih =>
    obtain ⟨t, ht, h⟩ := ih
    by_cases he : e = q
    · subst e
      refine ⟨t, ht, ?_⟩
      intro d hd hdv
      rcases List.mem_cons.mp hd with rfl | hmem
      · rfl
      · exact h d hmem hdv
    have hex : ∃ x, e x ≠ q x := by
      apply Classical.byContradiction
      intro hn
      exact he (funext fun x => Classical.byContradiction fun hx => hn ⟨x, hx⟩)
    obtain ⟨x, hx⟩ := hex
    let f : Test ι := if q x then .read x else .compl (.read x)
    have hqf : value q f = true := by cases hqx : q x <;> simp [f, hqx, value]
    have hef : value e f = false := by
      cases hqx : q x <;> cases hex : e x <;> simp_all [f, value]
    refine ⟨.mul t f, by simp [value, ht, hqf], ?_⟩
    intro d hd hdv
    rcases List.mem_cons.mp hd with rfl | hmem
    · simp [value, hef] at hdv
    · exact h d hmem (Bool.and_eq_true _ _ |>.mp hdv).1

theorem multiplicity [DecidableEq (ι → Bool)] (xs ys : List (ι → Bool))
    (matchAll : ∀ t : Test ι, tr xs t = tr ys t) (q : ι → Bool) :
    (xs.filter (· == q)).length = (ys.filter (· == q)).length := by
  obtain ⟨t, ht, h⟩ := selector q (xs ++ ys)
  have recover (zs : List (ι → Bool)) (hz : ∀ d ∈ zs, d ∈ xs ++ ys) :
      tr zs t = (zs.filter (· == q)).length := by
    unfold tr
    apply congrArg List.length
    apply List.filter_congr
    intro d hd
    by_cases he : d = q
    · simp [he, ht]
    · have hzero : value d t ≠ true := fun hdv => he (h d (hz d hd) hdv)
      simp [he, hzero]
  rw [← recover xs (by simp_all), ← recover ys (by simp_all), matchAll]

/-- Even matching the dimensions and both coordinate traces misses
the difference between the two joint spectra. -/
theorem single_tests_fail :
    let xs : List (Bool → Bool) := [fun _ => true, fun _ => false]
    let ys : List (Bool → Bool) := [id, Bool.not]
    tr xs .one = tr ys .one ∧
    tr xs (.read true) = tr ys (.read true) ∧
    tr xs (.read false) = tr ys (.read false) ∧
    tr xs (.mul (.read true) (.read false)) = 1 ∧
    tr ys (.mul (.read true) (.read false)) = 0 := by
  decide

#print axioms selector
#print axioms multiplicity
#print axioms single_tests_fail

end MultiplicityTest
