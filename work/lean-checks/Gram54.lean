import Init

/-!
# From two matched frames to two fixers

New/Spanning/Bessel/GramSection.lean, lines 673–688.
Model the action on points by permutations. The transporter g comes from
Witt in the source. Here it is supplied. We stop before resolving each
fixer into unipotent and compact factors.
-/

namespace Gram54

structure Perm (X : Type) where
  act : X → X
  undo : X → X
  left : ∀ x, undo (act x) = x
  right : ∀ x, act (undo x) = x

variable {X I : Type}

def Perm.rev (p : Perm X) : Perm X := ⟨p.undo, p.act, p.right, p.left⟩

def Perm.after (p q : Perm X) : Perm X where
  act x := p.act (q.act x)
  undo x := q.undo (p.undo x)
  left x := by rw [p.left, q.left]
  right x := by rw [q.right, p.right]

def Fixes (p : Perm X) (F : I → X) := ∀ i, p.act (F i) = F i

theorem fixes_rev {p : Perm X} {F : I → X} (h : Fixes p F) : Fixes p.rev F := by
  intro i
  exact (congrArg p.undo (h i)).symm.trans (p.left (F i))

def SameOrbit (F : I → X) (γ s : Perm X) :=
  ∃ L R : Perm X, Fixes L F ∧ Fixes R F ∧ ∀ x, γ.act x = L.act (s.act (R.undo x))

theorem two_frames (F : I → X) (γ s g : Perm X) (first : Fixes g F)
    (second : ∀ i, g.act (γ.act (F i)) = s.act (F i)) : SameOrbit F γ s := by
  let h := s.rev.after (g.after γ)
  have rightFix : Fixes h F := by
    intro i
    change s.undo (g.act (γ.act (F i))) = F i
    rw [second, s.left]
  refine ⟨g.rev, h.rev, fixes_rev first, fixes_rev rightFix, ?_⟩
  intro x
  change γ.act x = g.undo (s.act (s.undo (g.act (γ.act x))))
  rw [s.right, g.left]

def stay : Perm Bool := ⟨id, id, fun _ => rfl, fun _ => rfl⟩
def flip : Perm Bool := ⟨Bool.not, Bool.not, Bool.not_not, Bool.not_not⟩
def singlePoint (_ : Unit) := false

theorem first_only_fails : Fixes stay singlePoint ∧ ¬ SameOrbit singlePoint flip stay := by
  refine ⟨fun _ => rfl, ?_⟩
  rintro ⟨L, R, hL, hR, eq⟩
  have hf : R.undo false = false := fixes_rev hR ()
  have hl : L.act false = false := hL ()
  have bad : true = L.act (R.undo false) := eq false
  rw [hf, hl] at bad
  contradiction

#print axioms fixes_rev
#print axioms two_frames
#print axioms first_only_fails

end Gram54
