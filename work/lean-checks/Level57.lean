/-
StandardLevel 763–850. Scalar integer model of the visible star column.
Assume the lower action preserves that column and admits the identity.
The third coordinate stands for other entries, known to be divisible
at the identity when the visible column passes. This isolates the box
test. It does not construct a unitary group or compute a Haar measure.
-/
namespace Level57

abbrev Column := Int × Int

def chart (τ v β : Int) : Column := (v, β - τ * v * v)

def passes (g : Int) (c : Column) : Prop := g ∣ c.1 ∧ g ∣ c.2

theorem clearCorrection (g τ v β : Int) :
    passes g (chart τ v β) ↔ g ∣ v ∧ g ∣ β := by
  change g ∣ v ∧ g ∣ β - τ * v * v ↔ _
  constructor
  · rintro ⟨hv, h⟩
    have hc : g ∣ τ * v * v := Int.dvd_mul_of_dvd_right hv
    exact ⟨hv, by simpa using Int.dvd_add h hc⟩
  · rintro ⟨hv, h⟩
    exact ⟨hv, Int.dvd_sub h (Int.dvd_mul_of_dvd_right hv)⟩

def reaches {S : Type} (move : S → Column → Column) (other : S → Int)
    (g τ v β : Int) : Prop :=
  ∃ s, passes g (move s (chart τ v β)) ∧ g ∣ other s

theorem box {S : Type} (e : S) (move : S → Column → Column) (other : S → Int)
    (g τ v β : Int) (fixed : ∀ s c, move s c = c)
    (integral : passes g (chart τ v β) → g ∣ other e) :
    reaches move other g τ v β ↔ g ∣ v ∧ g ∣ β := by
  rw [← clearCorrection g τ]
  constructor
  · rintro ⟨s, hs, _⟩
    rwa [fixed] at hs
  · intro h
    exact ⟨e, by rwa [fixed], integral h⟩

-- Translation of the central entry by an arbitrary integer keeps the
-- first entry and admits zero, yet can hide a nondivisible β.
theorem changedColumn :
    reaches (fun s c => (c.1, c.2 + s)) (fun _ : Int => 0) 3 1 3 1 ∧
      ¬ (3 : Int) ∣ 1 := by
  exact ⟨⟨-1, by unfold passes chart; decide, by decide⟩, by decide⟩

#print axioms clearCorrection
#print axioms box
#print axioms changedColumn

end Level57
