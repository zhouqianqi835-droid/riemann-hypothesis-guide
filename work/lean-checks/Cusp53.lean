/- Standalone model of CuspKernel.lean 245–253. The zero endomorphism is
   the constant map at z. The source obtains injectivity using a phase estimate. -/
namespace Cusp53
def iter {V : Type} (S : V → V) : Nat → V → V
  | 0, v => v
  | n + 1, v => S (iter S n v)

theorem collapse {V : Type} (S : V → V) (z : V)
    (inj : ∀ x y, S x = S y → x = y) (n : Nat)
    (nil : ∀ x, iter S n x = z) (v : V) : v = z := by
  have cancel (k : Nat) : ∀ x y, iter S k x = iter S k y → x = y := by
    induction k with
    | zero => exact fun _ _ h => h
    | succ k ih => exact fun x y h => ih x y (inj _ _ h)
  exact cancel n v z ((nil v).trans (nil z).symm)

theorem nilAloneFails :
    ∃ S : Bool → Bool, S false = false ∧ (∀ x, iter S 2 x = false) ∧
      (¬ ∀ x y, S x = S y → x = y) ∧ (∃ v : Bool, v ≠ false) := by
  exact ⟨fun _ => false, rfl, fun _ => rfl,
    fun h => Bool.noConfusion (h true false rfl), true, by decide⟩

#print axioms collapse
#print axioms nilAloneFails
end Cusp53
