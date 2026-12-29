# How could volume rule out a zero?

An interactive reading guide to the [readable Lean edition of GRH for Dirichlet L-functions](https://github.com/lsernau/grh-lean/tree/72fead102f663d5c7a407964a13dc0cf9d977207/grh). Follow a hypothetical zero through prime-counting estimates, short vectors and a comparison of volumes. Then follow the implications back to the critical line.

**[Download the offline guide](https://github.com/zhouqianqi835-droid/riemann-hypothesis-guide/raw/refs/heads/main/outputs/Riemann-guide.html)** (about 26 MB). Save the HTML file and open it in a current browser with JavaScript enabled. It includes the source, equations and interactive examples. You do not need Lean to read it.

## Where to start

- **First pass** — Read the eight overview steps. They organize the argument by the problem each step solves.
- **Follow a dependency** — Open “How the arguments fit together” for 59 sections. Each chapter links to the calculation it picks up, source lines and two sets of notes.
- **See the conclusion** — Jump to chapter 1033 for the common volume bound and 1034 for reflection and the five exported claims.

The [text edition](outputs/Checkpoint/UNDERSTANDING.md), [coverage table](outputs/Checkpoint/Coverage.csv), [review exchanges](outputs/Checkpoint/COMPARISON.md) and [progress log](outputs/Checkpoint/PROGRESS.md) are also available in the repository. GitHub may truncate large previews.

## Source and credit

The [upstream README](https://github.com/lsernau/grh-lean/tree/72fead102f663d5c7a407964a13dc0cf9d977207/grh/README.md) credits **Levent Alpöge, working with Claude**, for the proof and credits Claude with the Lean text and documentation for this edition. The source is Luke Sernau’s [grh-lean repository at commit 72fead1](https://github.com/lsernau/grh-lean/commit/72fead102f663d5c7a407964a13dc0cf9d977207), specifically the `grh/` directory. See [Alpöge’s account](https://alpo.ge/remark.pdf) for the background.

The [preserved source](work/grh-lean/grh) is © 2026 Anthropic, PBC, distributed under [Apache 2.0](work/grh-lean/grh/LICENSE). Its [NOTICE](work/grh-lean/grh/NOTICE), [Mathlib attribution](work/grh-lean/grh/ATTRIBUTION.md) and [bibliography](work/grh-lean/grh/REFERENCES.md) are included. The source tree is unchanged. The guide uses [KaTeX](https://github.com/KaTeX/KaTeX) to render formulas.

The commentary, examples and review notes are a separate AI-assisted study produced with OpenAI Codex. The two readers were separate AI agent runs. The guide is an interpretation and may contain errors.

## What was checked

Two sets of notes cover all 803 files under `grh/src` (477,124 physical lines). The guide contains 1,034 chapters and 1,113 interactive examples. Coverage measures which source lines were read. It does not measure correctness.

The study includes [150 standalone Lean checks](work/lean-checks), finite examples, and a static comparison of the solution’s import graph and declared theorem names and types with the comparison targets. The [upstream verification report](https://github.com/lsernau/grh-lean/tree/72fead102f663d5c7a407964a13dc0cf9d977207/grh/README.md#checks) describes the authors’ checks. **This study did not rebuild the full project or independently replay it through the Lean kernel.** It assumes the reported formal verification when explaining the argument.

## How to cite

For the mathematical work, cite the [pinned readable edition](https://github.com/lsernau/grh-lean/tree/72fead102f663d5c7a407964a13dc0cf9d977207/grh) and credit Alpöge and Claude as above. For this guide, use GitHub’s **Cite this repository** button or the [citation metadata](CITATION.cff). When referring to an explanation, include its chapter number and the guide commit.

## Reproduce the study checks

From a clean Git checkout with Node.js and Git installed, run

```sh
node work/check-source.cjs
node work/check-study.cjs
```

To regenerate the guide, run

```sh
npm ci --prefix work/math-renderer
node work/index.cjs
node work/build.cjs
node work/check-study.cjs
```

To rerun the standalone examples with Lean 4.35.0, run `node work/lean-test.cjs /path/to/lean` before rebuilding the guide. For the optional browser suite, install Playwright and run `node work/browser-test.cjs` with `CHROME_PATH` and `PLAYWRIGHT_MODULE` set if needed.
