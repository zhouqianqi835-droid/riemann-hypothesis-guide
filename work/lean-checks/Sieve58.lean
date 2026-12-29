/- GlobalSieve 265–295, 440–467. A finite analogue on C₂ × C₂.
   A row records the values with fixed visible coordinate. Translation
   in the second (omitted) coordinate swaps the two values of each row.
   The four unnormalized Fourier coefficients have signs ++, +−, −+, −−.
   Only the first two are retained here (trivial omitted character).
   We use integers to clear the common normalization factor 4. -/

namespace Sieve58

structure Table where
  a : Int
  b : Int
  c : Int
  d : Int

def invariant (g : Table) : Prop := g.a = g.b ∧ g.c = g.d
def mass (g : Table) := g.a + g.b + g.c + g.d
def visible (g : Table) := g.a + g.b - g.c - g.d
def omitted (g : Table) := g.a - g.b + g.c - g.d
def mixed (g : Table) := g.a - g.b - g.c + g.d

theorem support (g : Table) :
    invariant g ↔ omitted g = 0 ∧ mixed g = 0 := by
  unfold invariant omitted mixed
  omega

theorem inversion (g : Table) :
    4 * g.a = mass g + visible g + omitted g + mixed g := by
  unfold mass visible omitted mixed
  omega

-- A two-sided majorant on the visible nonzero transform suffices.
theorem oneSided (g : Table) (h : invariant g) (budget : Int)
    (hbudget : -budget ≤ visible g ∧ visible g ≤ budget) :
    4 * g.a ≤ mass g + budget := by
  obtain ⟨h₁, h₂⟩ := (support g).mp h
  rw [inversion, h₁, h₂]
  omega

-- A point mass respects nonnegativity and the visible budget 1.
-- Keeping just the two visible coefficients gives 2, while 4 is needed.
theorem failureWithoutInvariance :
    ∃ g : Table, (0 ≤ g.a ∧ 0 ≤ g.b ∧ 0 ≤ g.c ∧ 0 ≤ g.d) ∧
      ¬ invariant g ∧ (-1 ≤ visible g ∧ visible g ≤ 1) ∧
      mass g + 1 < 4 * g.a := by
  refine ⟨⟨1, 0, 0, 0⟩, ?_⟩
  unfold invariant visible mass
  decide

#print axioms support
#print axioms inversion
#print axioms oneSided
#print axioms failureWithoutInvariance

end Sieve58
