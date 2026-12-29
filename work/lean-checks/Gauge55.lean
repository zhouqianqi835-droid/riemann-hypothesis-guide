import Init

/- Lengths.lean 321–366 and TwoGauges.lean 130–138.
   Take two integer hyperbolic pairs, trivial involution and pivot 1.
   No middle coordinates are needed for this restricted identity. -/
namespace Gauge55

structure V where
  x : Int
  y : Int
  u : Int
  v : Int

def pair (z w : V) : Int :=
  z.x * w.u + z.y * w.v + z.u * w.x + z.v * w.y

def CongrOne (z z' : V) := z'.y = z.y ∧ z'.u = z.u ∧ z'.v = z.v
def CongrTwo (w w' : V) := w'.u = w.u ∧ w'.v = w.v

theorem recover (z z' w w' : V)
    (hz : CongrOne z z') (hw : CongrTwo w w')
    (ho : w.u = 0 ∧ w.v = 0) (hd : z.u = 0) (hn : z.v = 1) :
    pair z' w' - pair z w = w'.y - w.y := by
  simp [pair, hz.2.1, hz.2.2, hw.1, hw.2, ho.1, ho.2, hd, hn]

def correct (w' f : V) (c : Int) : V :=
  ⟨w'.x - c * f.x, w'.y - c * f.y, w'.u - c * f.u, w'.v - c * f.v⟩

theorem restore (z z' w w' f : V)
    (hz : CongrOne z z') (hw : CongrTwo w w')
    (ho : w.u = 0 ∧ w.v = 0) (hd : z.u = 0) (hn : z.v = 1)
    (hf : CongrOne ⟨0,1,0,0⟩ f) :
    CongrOne w (correct w' f (pair z' w' - pair z w)) := by
  rw [recover z z' w w' hz hw ho hd hn]
  simp [CongrOne, correct, hf.1, hf.2.1, hf.2.2, hw.1, hw.2]
  omega

theorem missingNormalization :
    ∃ z z' w w' f : V, CongrOne z z' ∧ CongrTwo w w' ∧
      (w.u = 0 ∧ w.v = 0) ∧ z.u = 0 ∧ z.v ≠ 1 ∧
      CongrOne ⟨0,1,0,0⟩ f ∧ pair z' w' - pair z w ≠ w'.y - w.y ∧
      ¬ CongrOne w (correct w' f (pair z' w' - pair z w)) := by
  refine ⟨⟨0,0,0,2⟩, ⟨4,0,0,2⟩, ⟨0,0,0,0⟩, ⟨3,1,0,0⟩, ⟨0,1,0,0⟩, ?_⟩
  simp [CongrOne, CongrTwo, pair, correct]

#print axioms recover
#print axioms restore
#print axioms missingNormalization

end Gauge55
