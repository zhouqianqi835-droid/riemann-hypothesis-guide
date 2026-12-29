import Std

/- LocalCorrespondence.lean 536–545 and 723–804.
The abstract test assumes Howe's implication for linear subspaces and the
projected identities supplied by analysis. The concrete test uses the cyclic
group of order three with counting measure, acting by rotation on three
coordinates and fixing a fourth. It tests projection and inversion only.
Neither test proves the analytic inputs or constructs Fock space. -/
namespace LocalProjection

-- The three kinds of row outputs are collected in the predicate row.
-- The operations on P and B stand for addition and scalar multiplication.
theorem recover {P V B D K : Type}
    (q : P → V) (smear : B → V) (phi : P)
    (add : P → P → P) (scale : K → P → P)
    (column : D → P → P) (row : P → Prop)
    (howe : ∀ G : P → Prop,
      (∀ x y, G x → G y → G (add x y)) →
      (∀ k x, G x → G (scale k x)) →
      (∀ d x, G x → G (column d x)) →
      G phi → (∀ x, row x → G x) → ∀ x, G x)
    (zero : V) (zeroB : B) (addB : B → B → B) (scaleB : K → B → B)
    (bumpDeriv : D → B → B)
    (hz : smear zeroB = zero)
    (ha : ∀ x y a b, q x = smear a → q y = smear b → q (add x y) = smear (addB a b))
    (hs : ∀ k x b, q x = smear b → q (scale k x) = smear (scaleB k b))
    (diff : ∀ d x b, q x = smear b → q (column d x) = smear (bumpDeriv d b))
    (fix : ∃ b, q phi = smear b)
    (kill : ∀ x, row x → q x = zero) :
    ∀ x, ∃ b, q x = smear b := by
  apply howe (fun x => ∃ b, q x = smear b)
  · rintro x y ⟨a, hx⟩ ⟨b, hy⟩
    exact ⟨_, ha x y a b hx hy⟩
  · rintro k x ⟨b, hx⟩
    exact ⟨_, hs k x b hx⟩
  · rintro d x ⟨b, hx⟩
    exact ⟨_, diff d x b hx⟩
  · exact fix
  · exact fun x hx => ⟨zeroB, (kill x hx).trans hz.symm⟩

structure Vec where
  a : Int
  b : Int
  c : Int
  d : Int
  deriving DecidableEq

structure Weight where
  e : Int
  g : Int
  gg : Int
  deriving DecidableEq

def proj (v : Vec) : Vec := ⟨v.a, v.b, v.c, 0⟩
def rot (v : Vec) : Vec := ⟨v.c, v.a, v.b, v.d⟩
def inv (w : Weight) : Weight := ⟨w.e, w.gg, w.g⟩
def combine (w : Weight) (f : Vec → Int) (v : Vec) : Int :=
  w.e * f v + w.g * f (rot v) + w.gg * f (rot (rot v))
def act (w : Weight) (v : Vec) : Vec :=
  ⟨combine w Vec.a v, combine w Vec.b v, combine w Vec.c v, combine w Vec.d v⟩
def phi : Vec := ⟨1,0,0,7⟩
def smear (w : Weight) : Vec := act (inv w) (proj phi)
def witness (v : Vec) : Weight := ⟨v.a, v.c, v.b⟩

theorem rotation (v : Vec) :
    rot (rot (rot v)) = v ∧ proj (rot v) = rot (proj v) ∧ proj (proj v) = proj v :=
  ⟨rfl, rfl, rfl⟩

theorem exactWeight (v : Vec) : proj v = smear (witness v) := by
  simp [smear, act, combine, witness, inv, rot, proj, phi]

def target : Vec := ⟨2,3,5,11⟩

theorem inversionMatters :
    witness target = ⟨2,5,3⟩ ∧ smear (witness target) = ⟨2,3,5,0⟩ ∧
    act (witness target) (proj phi) = ⟨2,5,3,0⟩ ∧
    act (witness target) (proj phi) ≠ proj target := by decide

theorem projectionMatters : ¬ ∃ w, target = smear w := by
  rintro ⟨w, hw⟩
  have := congrArg Vec.d hw
  simp [target, smear, act, combine, rot, proj, phi] at this

theorem noUniversalWeight : ¬ ∃ w, ∀ v, proj v = smear w := by
  rintro ⟨w, hw⟩
  exact (by decide : proj phi ≠ proj target) ((hw phi).trans (hw target).symm)

theorem massOneDoesNotFix :
    let w : Weight := ⟨0,1,0⟩
    w.e + w.g + w.gg = 1 ∧ smear w = ⟨0,0,1,0⟩ ∧ smear w ≠ proj phi := by decide

#print axioms recover
#print axioms rotation
#print axioms exactWeight
#print axioms inversionMatters
#print axioms projectionMatters
#print axioms noUniversalWeight
#print axioms massOneDoesNotFix
end LocalProjection
