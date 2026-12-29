import Std

namespace Recovery

/-- Every point of the parameterized image is a translate of a chosen
representative by an operator value plus an allowed modulus term. -/
def Covers {U V : Type} [Add V] (f : U → V) (Y z : V → V)
    {k : Nat} (rep : Fin k → U) : Prop :=
  ∀ x : U, ∃ (i : Fin k) (y t : U),
    f x = f (rep i) + (Y (f y) + z (f t))

/-- Transport a cover through a possibly noninjective additive map f.
The source uses the operator A after preweighting by b. The weights
need no inverse since b y itself is an admissible witness. -/
theorem transport {U V : Type} [Add U] [Add V] (f : U → V)
    (A b z : U → U) (Y z' : V → V)
    (add : ∀ x y, f (x + y) = f x + f y)
    (intertwine : ∀ x, f (A x) = Y (f x))
    (scale : ∀ x, f (z x) = z' (f x))
    {k : Nat} (rep : Fin k → U)
    (cover : Covers id (fun x => A (b x)) z rep) :
    Covers f Y z' rep := by
  intro x
  obtain ⟨i, y, t, h⟩ := cover x
  change x = rep i + (A (b y) + z t) at h
  refine ⟨i, b y, t, ?_⟩
  simpa only [add, intertwine, scale] using congrArg f h

/-- On the integers, identity plus the modulus 2 needs one representative.
The zero operator still preserves the whole image of id. Dropping the
intertwining identity makes even the best one-point cover fail. -/
theorem stability_alone_fails :
    (∀ x : Int, ∃ y : Int, (fun _ : Int => (0 : Int)) (id x) = id y) ∧
    Covers (id : Int → Int) id (fun t => 2 * t) (fun _ : Fin 1 => 0) ∧
    ¬ ∃ rep : Fin 1 → Int,
      Covers (id : Int → Int) (fun _ => 0) (fun t => 2 * t) rep := by
  refine ⟨fun _ => ⟨0, rfl⟩, fun x => ⟨0, x, 0, by simp⟩, ?_⟩
  rintro ⟨rep, h⟩
  obtain ⟨i, _, t, heq⟩ := h (rep 0 + 1)
  have hi : i = 0 := by omega
  simp only [hi, id_eq, Int.zero_add] at heq
  omega

#print axioms transport
#print axioms stability_alone_fails

end Recovery
