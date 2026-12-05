# JiGUU Maths Style Rulebook (all classes 7–12)

Set by the owner (a maths teacher) on 2026-12-05. Read this file **before every Maths chapter**.
It applies to every question of every Maths chapter in Classes 7, 8, 9, 10, 11 and 12.

> **Simple maths in simple steps. No shortcut. No lengthy explanation.**
> Write exactly what a good teacher writes on the board and what a student writes in the copy.

## Gold example (owner's handwritten Class 9 Ex 2.3 Q4(i))

```
(i) 12x² − 7x + 1
Solution:
By splitting the middle term:          ← method caption (theme colour)
= 12x² − 4x − 3x + 1
= (12x² − 4x) − (3x − 1)               ← grouping / sign-change step, never skipped
= 4x(3x − 1) − 1(3x − 1)
Taking common factor:                  ← method caption (theme colour)
= (3x − 1)(4x − 1)
✓ Final Answer: (3x − 1)(4x − 1)
```

## Rules

1. **Restate the question part first** (`(i) 12x² − 7x + 1`), then **Solution:**.
2. **Method caption** before the step it introduces, in the chapter theme colour, normal weight (not bold), slightly smaller: `<span class="method">By splitting the middle term:</span><br/>`.
   Examples: "By splitting the middle term:", "Using identity (a + b)² = a² + 2ab + b²:", "Taking common factor:",
   "Putting x = 2:", "Transposing 5 to RHS:", "By Factor Theorem:", "Using product rule:", "Dividing both sides by 3:".
   Short, one line, ends with a colon. Only where the method changes, not on every line.
3. **One step per line.** Never join two steps on one line, never jump from the setup to the answer.
4. **Never skip the step where students go wrong**: grouping into brackets, sign change when a minus is taken outside,
   squaring a negative, moving a term to the other side, cancelling, LCM of fractions.
5. **No side working or extra explanation**: no "12 × 1 = 12, −4 + (−3) = −7", no "Note:", no tips, no summaries,
   no paragraphs. (Owner: it confuses weak students.)
6. **Every answer ends in the green box**: `<div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">…</span></div>`.
7. **Notebook notation**: powers raised (x², y³), never `^`; true minus `−`; stacked fractions with `.frac`; `×` not `*`.
8. **Geometry / proofs**: Given / To prove / Proof, one statement per line, reason in brackets: `AB = DE  (Given)`.
   Lines like "In ΔABC and ΔABD:" are method captions (`.method`). Keep every figure (svg) exactly as it is.
   End with the result in the Final Answer box (or "Hence proved").
9. **Word problems**: "Let … = x" on its own line, then the equation, then solve one step per line, then answer with units.
10. **Verify questions**: LHS = … on its own lines, RHS = … on its own lines, then `∴ LHS = RHS`.
11. Maths has **no voice** anywhere.
12. Do not change the question text, numbering, tabs, MCQs or the Overview unless asked.

## Card layout (Classes 10–12 chapter files `math-ch*.ts`, `c11-math-*.ts`, `c12-math-*.ts`)

Keep the existing card structure; only the lines inside `sol-step` change:

```html
<div class="sol-box">
  <div class="sol-title">💡 Solution:</div>
  <div class="sol-step">
    <div><span class="method">By splitting the middle term:</span></div>
    <div>= 12x² − 4x − 3x + 1</div>
    <div>= (12x² − 4x) − (3x − 1)</div>
  </div>
  <div class="ans-box"><span class="ans-label">✓ Final Answer: </span><span class="ans-val">…</span></div>
</div>
```

One `<div>` per step. Powers may be `<sup>`. Every sol-box ends with an ans-box. Examples and Theorems tabs follow the same rules as the exercises.

## Colours (fixed, every class)

| Part | Colour |
|---|---|
| Question line | chapter theme colour |
| "Solution:" | chapter theme colour |
| Steps | pure white `#FFFFFF` |
| Method caption `.method` | chapter theme colour, not bold, 0.88em |
| Final Answer box | green |

## Checks before a chapter is called done

1. `npm run maths:check -- <file>` passes (no `^`, every sub-part has Solution + Final Answer box, no two `=` steps on one line,
   captions use `.method`, no Note/Tip boxes).
2. An independent audit reads only this rulebook and the chapter and checks every question line by line.
3. `npm run content:build` then `npm run content:check`.
4. Owner checks the chapter in Expo Go before the next chapter starts.

## Order

Class 9 → 10 → 11 → 12 → 7 → 8, chapter by chapter. Pilot: Class 9 Chapter 2.
