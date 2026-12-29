import Init

/- Depth.lean 890–913. Abstract the unit group, stable product membership,
   and the two tests on the inverse of a unit. The head construction and
   the all-floor matrix estimate are inputs, as in this final proof step. -/
namespace Depth56

variable {r j : Nat} {U : Type} {stable : Fin r → U → Prop}
  {smallS smallG : U → Prop} {levelOK bounded : Prop}

def Good (stable : Fin r → U → Prop) (small : U → Prop) (a : Fin r) : Prop :=
  ∃ c, stable a c ∧ small c

theorem assemble
    (level : j ≠ 0 → levelOK)
    (heads : ∀ a : Fin r, a.val < j → levelOK → Good stable smallS a)
    (transfer : j ≠ 0 → ∀ c, smallS c → smallG c)
    (tail : ∀ a : Fin r, j ≤ a.val → Good stable smallG a) :
    ∀ a, Good stable smallG a := by
  intro a
  cases Nat.lt_or_ge a.val j with
  | inl h =>
    have pos := Nat.ne_of_gt (Nat.lt_of_le_of_lt (Nat.zero_le _) h)
    obtain ⟨c, hc, hs⟩ := heads a h (level pos)
    exact ⟨c, hc, transfer pos c hs⟩
  | inr h => exact tail a h

theorem far
    (level : j ≠ 0 → levelOK)
    (heads : ∀ a : Fin r, a.val < j → levelOK → Good stable smallS a)
    (transfer : j ≠ 0 → ∀ c, smallS c → smallG c)
    (descend : (∀ a, Good stable smallG a) → bounded)
    (remote : ¬ bounded) :
    ∃ a : Fin r, j ≤ a.val ∧ ¬ Good stable smallG a := by
  apply Classical.byContradiction
  intro h
  apply remote
  apply descend
  apply assemble level heads transfer
  intro a ha
  exact Classical.byContradiction fun bad => h ⟨a, ha, bad⟩

theorem emptyHead (tail : ∀ a : Fin r, 0 ≤ a.val → Good stable smallG a) :
    ∀ a, Good stable smallG a :=
  assemble (levelOK := False) (smallS := fun _ => False)
    (fun h => h rfl) (fun _ h => False.elim (Nat.not_lt_zero _ h))
    (fun h => False.elim (h rfl)) tail

-- Two indices with a cut at one. Both have a stable candidate, but only
-- the candidate at the tail passes the target test. Let bounded mean
-- that the first index passes, so the all-floor implication still holds.
def hit (a : Fin 2) (c : Nat) := a.val = c
def loose (_ : Nat) := True
def tight (c : Nat) := 1 ≤ c

theorem missingTransfer :
    (1 ≠ (0 : Nat) → True) ∧
    (∀ a : Fin 2, a.val < 1 → True → Good hit loose a) ∧
    (∀ a : Fin 2, 1 ≤ a.val → Good hit tight a) ∧
    ((∀ a, Good hit tight a) → Good hit tight 0) ∧
    ¬ Good hit tight 0 ∧
    ¬ (1 ≠ (0 : Nat) → ∀ c, loose c → tight c) := by
  refine ⟨fun _ => trivial, fun a _ _ => ⟨a.val, rfl, trivial⟩,
    fun a h => ⟨a.val, rfl, h⟩, fun h => h 0, ?_, ?_⟩
  · rintro ⟨c, hc, ht⟩
    change 0 = c at hc
    exact Nat.not_succ_le_self 0 (hc.symm ▸ ht : tight 0)
  · intro h
    exact Nat.not_succ_le_self 0 (h (by decide) 0 trivial)

#print axioms assemble
#print axioms far
#print axioms emptyHead
#print axioms missingTransfer

end Depth56
