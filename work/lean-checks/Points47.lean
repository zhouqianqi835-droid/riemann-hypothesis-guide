import Std

/-!
# Excluding spans by pullback

Source is Lib/Cohomology/PointClass/LinearIndependence.lean, lines 528–536
and 626–646. The index type represents distinct point classes. For each
finite list of competitors, the geometry supplies a pullback that detects
the chosen image and kills the others by naturality. This standalone check
takes that separation as input and proves the finite combination step.
It assumes only the operations and identities used in that argument.
-/

namespace Points47

variable {I K V W : Type} [Zero V] [Add V] [Zero W] [Add W]

def combination (image : I → V) (scale : K → V → V) : List (I × K) → V
  | [] => 0
  | (i, a) :: tail => scale a (image i) + combination image scale tail

structure Pullback (scale : K → V → V) (action : K → W → W) where
  map : V → W
  zero : map 0 = 0
  add : ∀ v w, map (v + w) = map v + map w
  scalar : ∀ a v, map (scale a v) = action a (map v)
  scaleZero : ∀ a, action a 0 = 0
  addZero : (0 : W) + 0 = 0

variable {scale : K → V → V} {action : K → W → W}

theorem killed_sum (p : Pullback scale action) (image : I → V)
    (terms : List (I × K)) (kill : ∀ t ∈ terms, p.map (image t.1) = 0) :
    p.map (combination image scale terms) = 0 := by
  induction terms with
  | nil => exact p.zero
  | cons head tail ih =>
    obtain ⟨i, a⟩ := head
    have here : p.map (image i) = 0 := kill (i, a) (List.mem_cons_self ..)
    have rest := ih (fun t ht => kill t (List.mem_cons_of_mem _ ht))
    rw [combination, p.add, p.scalar, here, p.scaleZero, rest, p.addZero]

theorem outside_span (image : I → V) (z : I)
    (separate : ∀ ts : List (I × K), (∀ t ∈ ts, t.1 ≠ z) →
      ∃ p : Pullback scale action, p.map (image z) ≠ 0 ∧
        ∀ t ∈ ts, p.map (image t.1) = 0)
    (terms : List (I × K)) (different : ∀ t ∈ terms, t.1 ≠ z) :
    combination image scale terms ≠ image z := by
  obtain ⟨p, survives, kill⟩ := separate terms different
  intro relation
  apply survives
  rw [← relation]
  exact killed_sum p image terms kill

def identityPull : Pullback Int.mul Int.mul where
  map := id
  zero := rfl
  add _ _ := rfl
  scalar _ _ := rfl
  scaleZero := Int.mul_zero
  addZero := rfl

/-- Without killing competing terms, even a pullback detecting both
images permits the second image to span the first. -/
theorem survival_alone_fails :
    let image : Bool → Int := fun _ => 1
    let terms : List (Bool × Int) := [(false, 1)]
    (∀ t ∈ terms, t.1 ≠ true) ∧
    (∀ i, identityPull.map (image i) ≠ 0) ∧
    combination image Int.mul terms = image true := by
  refine ⟨?_, fun _ => (by decide : (1 : Int) ≠ 0), rfl⟩
  intro t ht
  obtain rfl := List.eq_of_mem_singleton ht
  exact Bool.false_ne_true

#print axioms killed_sum
#print axioms outside_span
#print axioms survival_alone_fails

end Points47
