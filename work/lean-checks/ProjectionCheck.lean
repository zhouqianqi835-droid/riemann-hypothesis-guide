import Std

/- A coordinate model of DenominatorBound.lean, lines 706–737 and 1094–1104.
   Work in a common eigenbasis. A mask selects a set of basis vectors.
   The Hecke zero locus is allowed to contain more than the weak systems.
   The pairing need only read a coordinate when tested on a basis vector. -/
namespace ProjectionCheck

variable {I : Type}

def project (s : I → Bool) (y : I → Int) (i : I) : Int :=
  if s i then y i else 0

def unitVec [DecidableEq I] (i j : I) : Int := if i = j then 1 else 0

def supported (s : I → Bool) (v : I → Int) : Prop :=
  ∀ i, v i ≠ 0 → s i = true

def falseLocus (imageE z killed : I → Bool) (i : I) : Bool :=
  imageE i && !z i && killed i

def orthogonal (dot : (I → Int) → (I → Int) → Int)
    (s : I → Bool) (y : I → Int) : Prop :=
  ∀ v, supported s v → dot v y = 0

theorem weakAgreement [DecidableEq I]
    (dot : (I → Int) → (I → Int) → Int)
    (hcoord : ∀ i y, dot (unitVec i) y = y i)
    (t imageE z weak killed : I → Bool)
    (hsub : ∀ i, t i = true → imageE i = true)
    (hkill : ∀ i, weak i = true → killed i = true)
    (y : I → Int) (hy : orthogonal dot (falseLocus imageE z killed) y) :
    ∀ i, weak i = true → project t y i = project t (project z y) i := by
  intro i hi
  cases ht : t i with
  | false => simp [project, ht]
  | true =>
    cases hz : z i with
    | true => simp [project, hz]
    | false =>
      have hu : supported (falseLocus imageE z killed) (unitVec i) := by
        intro j hj
        have hij : i = j := by
          by_cases h : i = j
          · exact h
          · exact False.elim (hj (by simp [unitVec, h]))
        subst j
        simp [falseLocus, hsub i ht, hz, hkill i hi]
      have hzero : y i = 0 := (hcoord i y).symm.trans (hy _ hu)
      simp [project, ht, hz, hzero]

-- Every diagonal test supported on the weak systems now gives the same answer.
theorem diagonalAgreement (a b s : I → Int) (weak : I → Bool)
    (hs : supported weak s) (h : ∀ i, weak i = true → a i = b i) :
    (fun i => s i * a i) = (fun i => s i * b i) := by
  funext i
  by_cases hz : s i = 0
  · simp [hz]
  · rw [h i (hs i hz)]

-- In two dimensions select the second type, project onto the first axis, and
-- let the second axis be a weak system killed by the Hecke test.
def dot2 (x y : Bool → Int) := x false * y false + x true * y true

theorem coordinate2 (i : Bool) (y : Bool → Int) : dot2 (unitVec i) y = y i := by
  cases i <;> simp [dot2, unitVec]

theorem withoutOrthogonality :
    let t : Bool → Bool := id
    let imageE : Bool → Bool := fun _ => true
    let killed : Bool → Bool := fun _ => true
    let z : Bool → Bool := fun i => !i
    let weak : Bool → Bool := id
    let y : Bool → Int := unitVec true
    (∀ i, t i = true → imageE i = true) ∧ (∀ i, weak i = true → killed i = true) ∧
    ¬orthogonal dot2 (falseLocus imageE z killed) y ∧
    ∃ i, weak i = true ∧ project t y i ≠ project t (project z y) i := by
  refine ⟨fun _ _ => rfl, fun _ _ => rfl, ?_, true, rfl, by decide⟩
  intro h
  have hu : supported (falseLocus (fun _ => true) (fun i : Bool => !i) (fun _ => true))
      (unitVec true) := by
    intro i
    cases i <;> decide
  exact (by decide : dot2 (unitVec true) (unitVec true) ≠ 0) (h _ hu)

#print axioms weakAgreement
#print axioms diagonalAgreement
#print axioms coordinate2
#print axioms withoutOrthogonality

end ProjectionCheck
