import Std

/-!
# Detecting η through one component of the line formula

Lib/Cohomology/ProjectiveLine/ConstantLineFormula.lean, lines 309–358,
435–446 and 468–497. A Boolean family models the two summands, with
η indexed by false. The input identities express evaluation at one
and compatibility with composition. Geometry supplies propagation of
vanishing to the generic point, the tilted line formula and two distinct
point classes. This check isolates the implication for a field class.
-/

namespace Compare48

variable {V W E F T : Type} [Zero V] [Zero W] [Zero E] [Zero F]

def singleFalse (v : V) : Bool → V
  | false => v
  | true => 0

def Detects {A B : Type} (f : A → B) : Prop :=
  ∀ x y, f x = f y → x = y

structure Evaluation (line : (Bool → V) → W) (generic : E) (T : Type) where
  atOne : T → V
  covers : ∀ v, ∃ t, atOne t = v
  compose : E → T → W
  zero : ∀ t, compose 0 t = 0
  formula : ∀ t, line (singleFalse (atOne t)) = compose generic t

variable {line : (Bool → V) → W} {generic : E}

theorem kills_all (ev : Evaluation line generic T) (vanishes : generic = 0) :
    ∀ v, line (singleFalse v) = 0 := by
  intro v
  obtain ⟨t, rfl⟩ := ev.covers v
  exact (ev.formula t).trans ((congrArg (fun e => ev.compose e t) vanishes).trans (ev.zero t))

theorem survives (inj : Detects line) {v w : V} (distinct : v ≠ w) :
    ¬ ∀ y, line (singleFalse y) = 0 := by
  intro kills
  have h := inj _ _ ((kills v).trans (kills w).symm)
  exact distinct (congrFun h false)

theorem field_nonzero (ev : Evaluation line generic T) (inj : Detects line)
    {v w : V} (distinct : v ≠ w) (fieldClass : F)
    (spread : fieldClass = 0 → generic = 0) : fieldClass ≠ 0 := by
  intro h
  exact survives inj distinct (kills_all ev (spread h))

/-- Projection onto the other coordinate is surjective and loses η.
Evaluation and propagation hold even when the field class vanishes. -/
theorem surjectivity_insufficient :
    ∃ (L : (Bool → Int) → Int) (e f v w : Int),
      Nonempty (Evaluation L e Int) ∧ (f = 0 → e = 0) ∧ v ≠ w ∧
      (∀ z, ∃ x, L x = z) ∧ ¬ Detects L ∧ f = 0 := by
  refine ⟨fun x => x true, 0, 0, 1, 0,
    ⟨⟨id, fun v => ⟨v, rfl⟩, Int.mul, Int.zero_mul,
      fun t => (Int.zero_mul t).symm⟩⟩,
    id, by decide, fun z => ⟨fun _ => z, rfl⟩, ?_, rfl⟩
  intro inj
  exact survives inj (by decide : (1 : Int) ≠ 0) (fun _ => rfl)

#print axioms kills_all
#print axioms survives
#print axioms field_nonzero
#print axioms surjectivity_insufficient

end Compare48
