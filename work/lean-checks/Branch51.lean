import Std

/-!
# A scalar test for intertwiners

Lib/GLn/Branching/IntegralMap.lean, lines 403–457.
Use two integral coordinates on each side. The distinguished target row x
and source vector v select the first coordinate. The lower triangular
eigenrow calculation is supplied in its scalar form. The full orbit law
tests xT after a source action against the corresponding twisted target
row applied to T. Each orbit is indexed by two tests.

We check detection and proportionality with denominators cleared. We do
not derive either orbit hypothesis for Schur matrices or prove density.
-/

namespace Branch51

abbrev Vec := Bool → Int
abbrev Mat := Bool → Vec

def dot (r v : Vec) : Int := r false * v false + r true * v true

def col (T : Mat) (j : Bool) : Vec := fun i => T i j

def value (T : Mat) : Int := T false false

def separates (u : Bool → Vec) : Prop :=
  ∀ r : Vec, (∀ g, dot r (u g) = 0) → ∀ j, r j = 0

structure Tests where
  lower : Bool → Vec
  eigen : Bool → Int
  rows : Bool → Vec
  source : Bool → Bool → Vec
  twist : Bool → Int

structure Laws (p : Tests) (T : Mat) : Prop where
  lower : ∀ g, dot (T false) (p.lower g) = p.eigen g * value T
  full : ∀ g j, dot (T false) (p.source g j) = p.twist g * dot (p.rows g) (col T j)

theorem detect {p : Tests} {T : Mat} (h : Laws p T)
    (cyclic : separates p.lower) (spans : separates p.rows)
    (nz : ∀ g, p.twist g ≠ 0) (zero : value T = 0) :
    ∀ i j, T i j = 0 := by
  have top : ∀ j, T false j = 0 := cyclic _ (by simp [h.lower, zero])
  intro i j
  change col T j i = 0
  apply spans (col T j) _ i
  intro g
  have eq : p.twist g * dot (p.rows g) (col T j) = 0 := by
    rw [← h.full]
    simp [dot, top]
  simpa only [dot, Int.mul_comm] using (Int.mul_eq_zero.mp eq).resolve_left (nz g)

def difference (T B : Mat) : Mat :=
  fun i j => value B * T i j - value T * B i j

theorem closed {p : Tests} {T B : Mat} (hT : Laws p T) (hB : Laws p B) :
    Laws p (difference T B) := by
  constructor
  · intro g
    have t := hT.lower g
    have b := hB.lower g
    unfold dot value at t b
    simp only [dot, value, difference]
    grind
  · intro g j
    have t := hT.full g j
    have b := hB.full g j
    simp only [dot, col] at t b
    simp only [dot, col, difference]
    grind

theorem proportional {p : Tests} {T B : Mat} (hT : Laws p T) (hB : Laws p B)
    (cyclic : separates p.lower) (spans : separates p.rows)
    (nz : ∀ g, p.twist g ≠ 0) :
    ∀ i j, value B * T i j = value T * B i j := by
  have zero : value (difference T B) = 0 := by
    simp [value, difference, Int.mul_comm]
  intro i j
  have eq := detect (closed hT hB) cyclic spans nz zero i j
  unfold difference at eq
  omega

/- The full tests are identity and swap. The lower tests both fix v.
Identity and swap both intertwine, but their first entries cannot detect
the swap. The full tests still separate and both twists are units. -/

def basis (i j : Bool) : Int := if i = j then 1 else 0

def swap (i : Bool) : Vec := basis (!i)

def bad : Tests where
  lower := fun _ => basis false
  eigen := fun _ => 1
  rows := basis
  source := fun g j => basis (xor g j)
  twist := fun _ => 1

theorem missing_cyclicity :
    Laws bad basis ∧ Laws bad swap ∧ separates bad.rows ∧
    (∀ g, bad.twist g ≠ 0) ∧ ¬ separates bad.lower ∧
    value basis = 1 ∧ value swap = 0 ∧
    value basis * swap false true ≠ value swap * basis false true := by
  refine ⟨⟨by decide, by decide⟩, ⟨by decide, by decide⟩, ?_, by decide, ?_, by decide⟩
  · intro r h j
    cases j
    · simpa [dot, bad, basis] using h false
    · simpa [dot, bad, basis] using h true
  · intro h
    have eq := h (basis true) (by decide) true
    contradiction

#print axioms detect
#print axioms closed
#print axioms proportional
#print axioms missing_cyclicity

end Branch51
