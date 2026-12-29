import Std

/- TraceLimit.lean 373–408. Test the last separation step over the integers.
A diagonal matrix with entries x,y pairs with diag(1,1) and diag(1,-1)
by x+y and x-y. These tests form the image of the two sign characters.
A vanishing neighbourhood in this discrete model means eventual equality. -/
namespace Limit42

structure Mat where
  a : Int
  b : Int
  c : Int
  d : Int
deriving DecidableEq

def mulTrace (M N : Mat) : Int :=
  (M.a * N.a + M.b * N.c) + (M.c * N.b + M.d * N.d)

def diag (x y : Int) : Mat := ⟨x, 0, 0, y⟩

def EventuallyZero (v : Nat → Int) : Prop := ∃ N, ∀ n ≥ N, v n = 0

theorem detectDiagonal (x y : Int) (r : Nat → Mat)
    (fixed : ∀ i, r i = diag x y)
    (hp : EventuallyZero (fun i => mulTrace (r i) (diag 1 1)))
    (hm : EventuallyZero (fun i => mulTrace (r i) (diag 1 (-1)))) :
    diag x y = diag 0 0 := by
  obtain ⟨a, ha⟩ := hp
  obtain ⟨b, hb⟩ := hm
  have plus := ha (a + b) (by omega)
  have minus := hb (a + b) (by omega)
  simp [fixed, diag, mulTrace] at plus minus
  have hx : x = 0 := by omega
  have hy : y = 0 := by omega
  rw [hx, hy]

/- U(n) = [[1,n],[0,1]] represents the additive integer group.
The nonzero matrix U(1)-U(0) lies in its span yet pairs to zero with
every upper triangular matrix, including every U(n). -/
def unipotent (n : Int) : Mat := ⟨1, n, 0, 1⟩
def sub (M N : Mat) : Mat := ⟨M.a-N.a, M.b-N.b, M.c-N.c, M.d-N.d⟩

theorem upperRadical :
    ∃ M, M = sub (unipotent 1) (unipotent 0) ∧ M ≠ diag 0 0 ∧
      ∀ a b d : Int, mulTrace M ⟨a, b, 0, d⟩ = 0 := by
  refine ⟨⟨0,1,0,0⟩, rfl, by decide, ?_⟩
  intro a b d
  simp [mulTrace]

#print axioms detectDiagonal
#print axioms upperRadical

end Limit42
