import Std

/- A counting model for SiegelTopBound.lean 574–615 and 665–698.
   Work over one fixed left class, top pairing and rational column.
   pair i records (right class, γ). pos is the congruence class of the
   inverse projected translate. A i b is the second selected coordinate.
   The hypotheses abstract class rigidity (476–506), injectivity of the
   triples and the consequence of dividing the congruences at 604–605.
   No groups, integrals, or positivity statements are formalized here. -/
namespace Link58

variable {I P R L C : Type}

def Selected (pair : I → P) (pos : P → L) (A : I → C → C) (x : I × C) :
    L × C × C :=
  (pos (pair x.1), x.2, A x.1 x.2)

theorem selected_injective
    (pair : I → P) (red : I → R) (pos : P → L) (A : I → C → C)
    (triples : ∀ i j, pair i = pair j → red i = red j → i = j)
    (separate : ∀ i j, pos (pair i) = pos (pair j) → pair i = pair j)
    (divide : ∀ i j b, A i b = A j b → red i = red j)
    (x y : I × C) (h : Selected pair pos A x = Selected pair pos A y) :
    x = y := by
  obtain ⟨i, b⟩ := x
  obtain ⟨j, c⟩ := y
  obtain ⟨hp, hc⟩ := Prod.mk.inj h
  obtain ⟨hb, ha⟩ := Prod.mk.inj hc
  change b = c at hb
  subst c
  have hij := triples i j (separate i j hp) (divide i j b ha)
  rw [hij]

-- Two different pairs can share a reduction. Distinct position cosets
-- permit reusing the same matrix coordinate in the two different groups.
theorem repeated_reduction_ok (x y : Bool × Unit)
    (h : Selected id id (fun _ b => b) x = Selected id id (fun _ b => b) y) :
    x = y :=
  selected_injective id (fun _ => ()) id (fun _ b => b)
    (fun _ _ hpair _ => hpair) (fun _ _ hp => hp) (fun _ _ _ _ => rfl) x y h

-- Drop only separation. Both logical inputs concerning reductions still
-- hold, but the two labels now claim the same single coordinate.
theorem collision_without_separation :
    ∃ (pair : Bool → Bool) (red : Bool → Unit) (pos : Bool → Unit)
      (A : Bool → Unit → Unit),
      (∀ i j, pair i = pair j → red i = red j → i = j) ∧
      (∀ i j b, A i b = A j b → red i = red j) ∧
      pair false ≠ pair true ∧
      Selected pair pos A (false, ()) = Selected pair pos A (true, ()) :=
  ⟨id, fun _ => (), fun _ => (), fun _ b => b,
   fun _ _ hp _ => hp, fun _ _ _ _ => rfl, Bool.false_ne_true, rfl⟩

#print axioms selected_injective
#print axioms repeated_reduction_ok
#print axioms collision_without_separation

end Link58
