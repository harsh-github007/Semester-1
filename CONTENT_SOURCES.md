# Course sources and ongoing updates

## Supplied snapshot

The user supplied `Finals Study Pack - Unzipped/Finals`, prepared October 30, 2026, and identified this as their first NYU term. The supplied pack contains 64 teaching, reading, spreadsheet and planning files. With the user’s authorization, the repository includes 40 PDFs and two exam photos; the library manifest lists those 42 published files. Other pack formats remain local. The reading shelf is an inventory, not a claim that every page has been exhaustively reviewed.

The source study plan and Bloomberg requirements note establish the course organization, known missing uploads and certification tracking. Course dates are snapshot facts and must be checked against current course announcements. Exact exam dates and the Valuation exam/project route are not confirmed here.

## Valuation exam preparation

`Valuation/05 Exam Preparation/FRE6103_EXAM_01_Midterm_2025.pdf` contains the 2025A question paper on PDF pages 1–2 and key on pages 3–4. The seven practice questions map to:

| Source | Practice skill |
|---|---|
| Q1 | Shift/subtract a cash-flow series; derive with MBE/GVE |
| Q2 | Lintner cash-flow CAPM, covariance risk price, values, weights, return moments |
| Q3 | Cholesky factor and row-oriented inverse transformation |
| Q4 | Standard deviation vs standard error; quadratic sample-size scaling |
| Q5 | Critique price-level correlation and propose a better analysis |
| Q6 | Mean-reverting stochastic process with a mixture of jump sizes |
| Q7 | Capital vs cash and risk-adjusted performance |

New questions use changed inputs and original explanations. The source permits two hours, calculator and supplied formula sheet; those historical rules are not asserted for the current final.

Source-key nuances are explicitly handled:

- Q3's answer-key point allocation differs from the question paper. Practice follows the paper (15 points) for a 100-point total.
- Q6 uses inconsistent mean/intensity symbols and compressed exponential-sampling notation. Practice uses μ for mean, π for Poisson intensity, and −ln(U)/λ for the exponential draw, with separate jump arrival and size draws.
- Q7 names Sharpe/dollarized Sharpe. Practice states that course wording and distinguishes it from return-on-economic-capital/RAROC conventions rather than treating them as identical.
- Q5 does not justify a general rule that return correlation must be negative. Practice asks students to inspect returns and avoid inventing results without data.

## Books

- **John C. Hull, Options, Futures, and Other Derivatives, 8th edition**: contents verified for topic links, including Chapters 2–5 (futures/hedging/rates/prices), 7 (swaps), 9–12 (options/trees), 13–14 (processes/BSM), 18–19 (Greeks/smiles), 21 (VaR), 23–24 (credit). The pack notes the course references the 11th edition. Match topics, not exercise numbers across editions.
- **David C. Shimko, Valuation Principles excerpts**: Chapters 1–2 include the MBE/GVE and cash-flow patterns. The supplied excerpts use different chapter-numbering versions: one contents list calls Simulation Chapter 3, another actual excerpt calls it Chapter 5. Reading links therefore prioritize titles. The Chapters 3–4 excerpt also covers payment-frequency and rate conventions.
- **Ivo Welch, Corporate Finance, 4th-edition preview**: supplied filename says 2016, but the internal title/copyright text says May 2017. The app avoids presenting the filename date as verified publication history. The contents cover time value, NPV, risk/return, CAPM and capital structure.

Books remain intact in the local shelf. Beginner analogies and practice explanations are original teaching aids, not assertions that every term's curriculum is fully covered.

## Bloomberg certification

Source: `Bloomberg/01 Instructions and Requirements/FRE5500_NOTES_02_Requirements.md`.

The snapshot says at least 70% on **each** of four required tests by December 14, 2026, with correct class enrollment and recorded score reporting. The app’s lesson completion and practice scores never count as official certification results. The four conventional BMC topic labels are used for tracking; verify actual required tests in the course instructions/platform.

## Known coverage gaps

- Risk: syllabus available; RMN1–RMNA lecture decks missing.
- Derivatives: some later options/BSM topics are syllabus-derived pending later lecture uploads.
- Valuation: later course material and final exam/project scope can change.
- Original printable PDFs predate the new beginner and practice features.
- Existing external resource links are preserved; changing availability and paid/audit access are not guaranteed.

## When new PDFs arrive

1. Add PDFs through **Course materials → Add new PDFs**, choosing the subject. They are stored locally in that browser.
2. Keep the original outside the browser and record its course, date/week and whether it replaces an earlier version.
3. For a curriculum update, compare its contents with the existing lessons, identify new topics and changed conventions, and revise lessons, examples, practice and this source map. Adding a file alone does not do this automatically.
4. Do not change existing lesson IDs when reordering lessons. Add new IDs and update validated backup limits and coverage tests if extending the catalog.
5. Re-run tests, review affected visuals and increment the service-worker cache version.

## Syllabus-first preparation map

`syllabus.html` maps the actual syllabi to exam questions, introductory lessons and further study. Derivatives syllabus page 1 explicitly emphasizes transfer to unfamiliar problems and uses the textbook as reference/practice. The revised Valuation syllabi (both supplied versions) were checked on pages 2–3; the later-term topics remain in the coverage map even when absent from the historical midterm. Risk syllabus sections 4 and 6–9 establish module coverage and report/presentation assessment. Its introduction mentions RMNB while the detailed list ends at RMNA; that ambiguity is preserved for confirmation.

## Supplied Derivatives paper

Two user-supplied photographs show the October 17, 2026 Introduction to Derivatives midterm: five questions, 8 points each, two hours. Originals are included as `FRE6073_Midterm_2026_Page_1.jpeg` and `Page_2.jpeg`, published with the user’s authorization.

The five worked preparation questions cover growing discrete dividends, index futures loss/spot recovery, interest-bearing margin calls, coupon-bond forward value and a six-year par swap. Solutions are independently derived; no instructor key was provided. Assumptions are explicit: year-three dividend precedes delivery, constant futures pricing rates, one-day accrual of 1/365 with interest before settlement, dirty bond price and standard single-curve swap valuation. Alternative conventions can change answers. Changed-scenario drills support the syllabus's emphasis on transfer rather than memorized copies.

The page does not infer the final's scope from this midterm. The syllabus's later options, Wiener process, BSM derivation and Greeks remain separate required study areas, with depth gaps identified.

## Interactive concept experiments

Four original teaching simulations use deliberately small illustrative values: annual-compounded present value, long European call/put expiry cash flows, one-year continuous-financing stock-forward replication with a six-month known dividend, and a zero-interest futures margin ledger. Each states its assumptions and includes an explained prediction check. They supplement the source-specific exam walkthroughs; they do not replace their rate and timing conventions.

## November 1 print and mock-final revision

The five printable study editions are generated from current app lessons, beginner scaffolds and practice data, with paper labs instead of interactive controls. The full guide bundles the four subject editions; personal browser notes are not exported.

`assets/mock-data.js` contains two original 100-point practice papers. Derivatives was rewritten on Dec 3 2026 to cover only the confirmed final chapters (Hull 11, 13, 14, 15, 19) with twist-style, mixed-chapter questions, after the instructor said the final uses unseen conceptual questions. Valuation follows the revised FRE 6103 outline, retaining historical midterm reasoning styles and adding later topics: cash-flow option risk adjustments, implied densities, real options, capital budgeting/financing and corporate risk. Each question names its mapping and assumptions. Question weights and the suggested 120-minute limit are practice design choices, not official final rules. These papers sample the syllabus; they are not comprehensive coverage or a predicted exam.

The 32 Bloomberg warm-ups and four market cases are original exercises. No actual BMC test questions were supplied. They should support completion of the official modules, not be presented as replicas of the official tests or a readiness guarantee.

All 42 user-authorized PDFs/photos are now indexed in a bundled browser script generated from the material manifest. This removes the runtime JSON-fetch dependency, while the source manifest remains checked into the repository.
