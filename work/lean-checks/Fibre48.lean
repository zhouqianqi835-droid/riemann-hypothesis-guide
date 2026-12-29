import Std

/-!
# Correcting a pair of chart representatives

Lib/Cohomology/ProperBaseChange/LineCharts.lean, lines 218–289, especially 250–276.
Start after the polynomial replacement and subtraction of the first chart term.
The remaining pair x has the desired residue and difference ϖ^(k+1) z.
Here lower and step act by ϖ^k and ϖ on the overlap, and scale by ϖ on pairs.
The finite module and Noetherian argument supply stabilization in the source.
This check isolates its use and the final lift from a pair with zero difference.
-/

namespace Fibre48

def Stabilizes {P D : Type} (δ : P → D) (lower step : D → D) (F : D → Prop) : Prop :=
  ∀ z, F z → (∃ x, δ x = step (lower z)) → ∃ v, δ v = lower z

theorem commonResidue {P D A R : Type} [Sub P] [Sub D] [Zero D]
    (δ : P → D) (lower step : D → D) (F : D → Prop)
    (scale : P → P) (res : P → R) (base : A → P)
    (subMap : ∀ x y, δ (x - y) = δ x - δ y)
    (cancel : ∀ d : D, d - d = 0)
    (linear : ∀ v, δ (scale v) = step (δ v))
    (preserve : ∀ x v, res (x - scale v) = res x)
    (exact : ∀ u, δ u = 0 → ∃ a, base a = u)
    (stable : Stabilizes δ lower step F)
    (x : P) (z : D) (hz : F z) (defect : δ x = step (lower z)) :
    ∃ a v, base a = x - scale v ∧
      res (base a) = res x := by
  obtain ⟨v, hv⟩ := stable z hz ⟨x, defect⟩
  have hzero : δ (x - scale v) = 0 := by
    rw [subMap, defect, linear, hv, cancel]
  obtain ⟨a, ha⟩ := exact _ hzero
  exact ⟨a, v, ha, by rw [ha, preserve]⟩

-- At k = 0 the image 2ℤ contains 2 but misses 1.
-- The zero kernel is covered by the base, yet no base point has odd residue.
theorem failureAtZero :
    let δ := fun x : Int => 2 * x
    let scale := fun x : Int => 2 * x
    let res := fun x : Int => x % 2
    let base := fun _ : Unit => (0 : Int)
    (∀ x y, δ (x - y) = δ x - δ y) ∧
    (∀ d : Int, d - d = 0) ∧
    (∀ v, δ (scale v) = scale (δ v)) ∧
    (∀ x v, res (x - scale v) = res x) ∧
    (∀ u, δ u = 0 → ∃ a, base a = u) ∧
    δ 1 = scale (id 1) ∧
    ¬ Stabilizes δ id scale (fun _ => True) ∧
    ¬ ∃ a, res (base a) = res 1 := by
  dsimp
  refine ⟨by intros; omega, by intros; omega, ?_, by intros; omega, ?_, ?_, ?_, ?_⟩
  · intros; rfl
  · intro u hu
    exact ⟨(), by omega⟩
  · rfl
  · intro h
    obtain ⟨v, hv⟩ := h 1 trivial ⟨1, rfl⟩
    change 2 * v = 1 at hv
    omega
  · rintro ⟨a, ha⟩
    omega

#print axioms commonResidue
#print axioms failureAtZero

end Fibre48
