/* Original syllabus-based practice, not an NYU exam or a prediction of final scope. */
const MOCKS = {
  "derivatives": [
    {
      "title": "A European put worth less than exercising it",
      "points": 12,
      "lesson": 35,
      "source": "Mixed Ch 11 + 15 · Midterm style: one paragraph, one answer, hidden twist.",
      "words": "Exercise value (intrinsic value) of a put is K − S. A European put can only be exercised at expiry, so today it is worth the present value of what it will pay, which can be less than K − S. An American put can be exercised now, so it is always worth at least K − S.",
      "warmup": "r = 10%, T = 1, K = 100, S = 1 (almost worthless stock). The put will pay about 99 in a year, worth about 100e^(−0.1) − 1 = $89.48 today, less than 99 now.",
      "question": "A non-dividend stock is $30. A one-year European put with strike $50 is priced by Black-Scholes with r = 8% and σ = 20%. An American put with the same terms is also available. Find the smallest possible early-exercise premium (American minus European) for this put.",
      "hint": "Deep in the money: the call is almost worthless, so parity gives p ≈ K·e^(−rT) − S.",
      "steps": [
        "d1 = [ln(30/50) + 0.10]/0.20 = −2.054, d2 = −2.254.",
        "European put = 50e^(−0.08)N(2.254) − 30N(2.054) = $16.20, less than the exercise value 50 − 30 = $20.",
        "The American put can be exercised now, so it is worth at least $20.",
        "Minimum premium = 20 − 16.20 = $3.80. A deep European put sits below intrinsic because the $50 arrives a year later."
      ],
      "rubric": [
        "4: BSM put",
        "4: American ≥ intrinsic",
        "4: premium $3.80"
      ],
      "reading": "Hull: Properties of stock options (early exercise of puts); The Black-Scholes-Merton model (pricing formulas)."
    },
    {
      "title": "Get delta and gamma from a tree and compare with BSM",
      "points": 13,
      "lesson": 15,
      "source": "Mixed Ch 13 + 15 + 19 · Midterm style: one paragraph, one answer, hidden twist.",
      "words": "On a tree, delta is the change in option value divided by the change in stock price between two nodes. Gamma is how much delta changes from the lower to the upper node, divided by the change in stock price. More steps make the tree closer to BSM.",
      "warmup": "At the up node delta is 0.9 and at the down node 0.3. The stock is 120 there and 85 there. Gamma ≈ (0.9 − 0.3)/(120 − 85) = 0.017.",
      "question": "A non-dividend stock is $100, σ = 20% and r = 5%. Using a two-step Cox–Ross–Rubinstein tree for a one-year European call with strike $100, estimate the call's gamma today from the deltas at the two 6-month nodes.",
      "hint": "Δt = 0.5. Gamma ≈ (Δ_up − Δ_down)/[(S·u² − S·d²)/2], using the midpoints of the stock ranges at the 6-month nodes.",
      "steps": [
        "u = 1.1519, d = 0.8681, p = 0.5539. Final prices 132.69, 100, 75.36; payoffs 32.69, 0, 0.",
        "Δ_up = (32.69 − 0)/(132.69 − 100) = 1.000. Δ_down = 0.",
        "Γ ≈ (1 − 0)/[(132.69 − 75.36)/2] = 0.0349.",
        "BSM gives 0.0188 (tree price $9.54 vs BSM $10.45): with 2 steps the tree is far too coarse for gamma."
      ],
      "rubric": [
        "4: tree set up",
        "4: node deltas",
        "5: gamma 0.0349"
      ],
      "reading": "Hull: Binomial trees (delta, increasing the number of steps); The Greek letters (calculating Greeks from trees appears in Hull's numerical procedures chapter)."
    },
    {
      "title": "The forward price has no drift in the risk-neutral world",
      "points": 12,
      "lesson": 36,
      "source": "Mixed Ch 14 + 15 · Midterm style: one paragraph, one answer, hidden twist.",
      "words": "The forward price is F = S·e^(r(T − t)). It is what you agree today to pay at T. In the risk-neutral world the stock grows at r, so the expected future price equals F. But expected is not the same as the typical (median) outcome.",
      "warmup": "S = 100, r = 3%, T = 1: F = 100e^(0.03) = $103.05.",
      "question": "A non-dividend stock is $50, the risk-free rate is 5% and volatility is 25%. Let F be the one-year forward price. What is the risk-neutral probability that the stock ends the year above F?",
      "hint": "F_S = e^(r(T − t)), F_SS = 0, F_t = −rS·e^(r(T − t)) = −rF. Then ln S_T is normal with mean ln S + (r − σ²/2)T.",
      "steps": [
        "F = 50e^(0.05) = $52.56.",
        "Itô: F has zero drift in the risk-neutral world, so E*[S_T] = F.",
        "P*(S_T > F) = N([ln(S/F) + (r − σ²/2)T]/(σ√T)) = N(−σ√T/2) = N(−0.125).",
        "= 45.0%: below 50% because the lognormal mean is above its median."
      ],
      "rubric": [
        "3: F",
        "3: zero-drift argument",
        "6: probability 45.0%"
      ],
      "reading": "Hull: Wiener processes and Itô's lemma (application to forward contracts); BSM chapter (lognormal distribution)."
    },
    {
      "title": "Find the strike where the call's delta is exactly 0.5",
      "points": 13,
      "lesson": 16,
      "source": "Mixed Ch 15 + 19 · Midterm style: one paragraph, one answer, hidden twist.",
      "words": "Call delta is N(d1). It equals 0.5 when d1 = 0. Many people think delta is the probability the call finishes in the money, but that probability (risk-neutral) is N(d2), which is smaller.",
      "warmup": "d1 = 0 means ln(S/K) + (r + σ²/2)T = 0, so K = S·e^((r + σ²/2)T). With S = 100, r = 0, σ = 20%, T = 1: K = 100e^(0.02) = $102.02.",
      "question": "A non-dividend stock is $80, r = 4%, σ = 30%. For a 6-month European call, find the strike at which the call's delta is exactly 0.5, and the call's price at that strike.",
      "hint": "Set d1 = 0. Then d2 = −σ√T, so N(d2) = N(−0.2121).",
      "steps": [
        "Delta = N(d1) = 0.5 means d1 = 0: K = 80e^((0.04 + 0.045)(0.5)) = $83.47.",
        "d2 = −0.3√0.5 = −0.2121, N(d2) = 0.4160.",
        "c = 80 × 0.5 − 83.47e^(−0.02) × 0.4160 = 40 − 34.04.",
        "= $5.96. Delta 0.5 does not mean a 50% chance of exercise: N(d2) = 41.6%."
      ],
      "rubric": [
        "5: strike $83.47",
        "3: d2",
        "5: price $5.96"
      ],
      "reading": "Hull: The Black-Scholes-Merton model (N(d2) as exercise probability); The Greek letters (delta)."
    },
    {
      "title": "How big a daily move does a delta hedger need to break even?",
      "points": 12,
      "lesson": 26,
      "source": "Mixed Ch 19 + 14 · Midterm style: one paragraph, one answer, hidden twist.",
      "words": "A delta-hedged position still gains or loses: change ≈ ½Γ(ΔS)² + ΘΔt. If you are long the option (long gamma, negative theta), you win on big moves and lose time value on quiet days. The break-even move is where these two cancel.",
      "warmup": "Γ = 0.05, Θ = −0.02 per day. Break-even: ½ × 0.05 × (ΔS)² = 0.02, so ΔS = √0.8 = $0.89.",
      "question": "A non-dividend stock is $60, r = 3%, σ = 25%. You buy one 3-month at-the-money European call and delta hedge it. How large a stock move (up or down) in one day makes the hedged position break even for that day?",
      "hint": "Γ = φ(d1)/(Sσ√T). Θ = −Sφ(d1)σ/(2√T) − rK·e^(−rT)N(d2). Break-even ΔS = √(−2Θ_day/Γ).",
      "steps": [
        "d1 = 0.1225, φ(d1) = 0.3960. Γ = 0.3960/(60 × 0.25 × 0.5) = 0.0528.",
        "Θ = −60 × 0.3960 × 0.25/(2 × 0.5) − 0.03 × 60e^(−0.0075)N(d2) = −6.83 a year = −0.0187 a day.",
        "Break even: ½Γ(ΔS)² = 0.0187.",
        "ΔS = √(2 × 0.0187/0.0528) = $0.84, close to the one-day standard deviation 60 × 0.25 × √(1/365) = $0.785."
      ],
      "rubric": [
        "4: gamma",
        "4: daily theta",
        "4: $0.84"
      ],
      "reading": "Hull: The Greek letters (relationship between delta, theta and gamma); Wiener processes (variance grows with time)."
    },
    {
      "title": "A tree that lets you make free money",
      "points": 13,
      "lesson": 15,
      "source": "Mixed Ch 13 + 11 · Midterm style: one paragraph, one answer, hidden twist.",
      "words": "In a one-step tree, the risk-neutral probability is p = (e^(rΔt) − d)/(u − d). It is only a real probability (between 0 and 1) if d < e^(rΔt) < u. If the risk-free investment beats the stock even in the up state, nobody should hold the stock.",
      "warmup": "S = 100, up 110 or down 95, r = 0: p = (1 − 0.95)/(1.10 − 0.95) = 0.333. Fine, between 0 and 1.",
      "question": "A stock is $50. In one year it will be $54 or $45. The continuously compounded risk-free rate is 20%. Find the riskless profit per share, one year from now, that can be locked in with zero initial investment, in the worst case.",
      "hint": "e^(0.2) = 1.2214, so 50 grows to 61.07 risk-free. Compare with 54 and 45.",
      "steps": [
        "e^(0.2) = 1.2214 > u = 1.08, so p = (1.2214 − 0.9)/0.18 = 1.786 > 1: the tree has an arbitrage.",
        "Short one share (+$50) and invest at 20%: 50e^(0.2) = $61.07 in a year.",
        "Buy back at 54 (profit 7.07) or at 45 (profit 16.07).",
        "Worst case profit = $7.07 per share. A tree needs d < e^(rΔt) < u, here −10.5% < r < 7.70%."
      ],
      "rubric": [
        "4: spot the broken tree",
        "5: arbitrage trades",
        "4: $7.07"
      ],
      "reading": "Hull: Binomial trees (no-arbitrage argument, risk-neutral probability)."
    },
    {
      "title": "Is a simple Wiener process a good model for an interest rate?",
      "points": 12,
      "lesson": 36,
      "source": "Mixed Ch 14 · Midterm style: one paragraph, one answer, hidden twist.",
      "words": "A generalized Wiener process dx = a dt + b dz can go below zero with some probability. For a stock price that is impossible in real life, which is why stocks use geometric Brownian motion. For interest rates it is possible but usually unlikely, so the probability of going negative tells you if the model is reasonable.",
      "warmup": "dx = 0 dt + 0.01 dz, start at 0.02, 1 year: P(x < 0) = N(−0.02/0.01) = N(−2) = 2.3%.",
      "question": "A short-term interest rate follows dr = a dt + 0.01 dz (r as a decimal per year, time in years) and is 3% today. Find the smallest drift a such that the probability that r is negative in 5 years is at most 1%.",
      "hint": "r₅ ~ N(0.03 + 5a, 0.01² × 5). Set (0.03 + 5a)/sd equal to the 1% z-value 2.326.",
      "steps": [
        "r₅ ~ N(0.03 + 5a, 0.01² × 5), sd = 0.02236.",
        "Need (0.03 + 5a)/0.02236 ≥ 2.326.",
        "0.03 + 5a ≥ 0.0520.",
        "a ≥ 0.0044, i.e. 0.44% a year. (With a = 0.001 the probability is 5.9%.)"
      ],
      "rubric": [
        "4: distribution after 5 years",
        "4: inequality",
        "4: a ≥ 0.0044"
      ],
      "reading": "Hull: Wiener processes and Itô's lemma (generalized Wiener process, Itô's lemma). Hull's interest-rate models chapter covers this further."
    },
    {
      "title": "Gamma-vega neutral, and when the answer explodes",
      "points": 13,
      "lesson": 26,
      "source": "Mixed Ch 19 · Midterm style: one paragraph, one answer, hidden twist.",
      "words": "To set two Greeks (gamma and vega) to zero you need two different traded options, and you solve two equations. Shares then fix delta, since shares have no gamma or vega. If the two options have nearly proportional Greeks, the equations are almost the same, and the solution needs huge offsetting positions.",
      "warmup": "Gamma −10, one option with gamma 0.5: buy 20. Two Greeks need two options.",
      "question": "A delta-neutral book has gamma −5,000 and vega −8,000. Option 1 has delta 0.6, gamma 0.5, vega 2.0. Option 2 has delta 0.5, gamma 0.8, vega 1.2. After trading the two options to make the book gamma and vega neutral, how many shares must be traded to make it delta neutral again?",
      "hint": "0.5w₁ + 0.8w₂ = 5,000 and 2.0w₁ + 1.2w₂ = 8,000. Multiply the first equation by 4 and subtract.",
      "steps": [
        "0.5w₁ + 0.8w₂ = 5,000 and 2.0w₁ + 1.2w₂ = 8,000.",
        "Subtract: 2w₂ = 12,000, so w₂ = 6,000; w₁ = 400.",
        "Delta added = 400 × 0.6 + 6,000 × 0.5 = 3,240.",
        "Sell 3,240 shares. (If option 2's vega were 3.0 the answer explodes to −86,000 and +60,000 options: nearly proportional Greeks make the hedge unstable.)"
      ],
      "rubric": [
        "4: two equations",
        "5: option quantities",
        "4: sell 3,240 shares"
      ],
      "reading": "Hull: The Greek letters (making a portfolio gamma and vega neutral)."
    }
  ],
  "valuation": [
    {
      "title": "Derive an increasing cash-flow value",
      "points": 12,
      "lesson": 0,
      "source": "Revised syllabus week 1; historical midterm derivation style.",
      "words": "GVE links today’s value to the next cash flow and remaining value. A perpetuity continues indefinitely; the discount rate here is positive and per year.",
      "warmup": "A flat $10 perpetuity beginning next year is worth 10/r. Use a shifted stream to handle payments that grow by a fixed dollar amount.",
      "question": "Cash flows at years 1, 2, 3, … are $10, $20, $30, … forever. Derive V using a shift and GVE, then evaluate it at r = 10% annually. Explain why using the same rate for uncertain future cash flows needs an additional assumption.",
      "hint": "After the first year, the remaining stream is the original stream plus $10 each year.",
      "steps": [
        "Let Vnext value the stream 20,30,40,… one year later. Relative to 10,20,30,… it adds a $10 perpetuity, so Vnext = V + 10/r.",
        "GVE: (1 + r)V = 10 + Vnext = 10 + V + 10/r.",
        "Therefore rV = 10 + 10/r and V = 10(1 + r)/r².",
        "At r = 0.10, V = 10 × 1.1/0.01 = $1,100. The first payment is at year 1 and r > 0 ensures convergence.",
        "For uncertain cash flows, their risk and timing must be priced consistently. A risk-free rate applied to raw expected risky cash flows generally omits a risk adjustment."
      ],
      "rubric": [
        "4: shifted stream",
        "3: GVE and formula",
        "3: value, timing and domain",
        "2: risk limitation"
      ],
      "reading": "Shimko Valuation Principles Chapters 1–2 and Lecture 1."
    },
    {
      "title": "Bootstrap and check interest-rate sensitivity",
      "points": 12,
      "lesson": 3,
      "source": "Revised syllabus weeks 2–3: bonds, zero curve and interest-rate risk.",
      "words": "Bootstrapping finds each discount factor from traded cash flows. Duration is a first-order approximation, not an exact prediction for large yield moves.",
      "warmup": "A one-year zero paying $100 at 4% annually costs 100/1.04. That gives D1 = 1/1.04.",
      "question": "The one-year annual spot rate is 4%. A two-year annual-coupon bond with face $100 and coupon 5% costs $100. Derive D2 and the two-year annually compounded spot rate. Separately a bond portfolio is worth $20,000 with modified duration 4.2. Estimate its value change if its yield rises by 0.50 percentage points. State what you are ignoring.",
      "hint": "Price = 5D1 + 105D2. For duration, convert 0.50 percentage points to 0.005.",
      "steps": [
        "D1 = 1/1.04 = 0.96153846.",
        "100 = 5D1 + 105D2, so D2 = (100 - 5/1.04)/105 = 0.90659341.",
        "Two-year spot rate z2 = D2^(-1/2) - 1 = 5.02525% annually.",
        "Approximate change = -modified duration × value × yield change = -4.2 × 20,000 × 0.005 = -$420; estimated new value $19,580.",
        "The approximation ignores convexity and changes in cash flows; a single yield shift also does not capture arbitrary curve twists or spread changes."
      ],
      "rubric": [
        "4: bootstrapping setup",
        "3: D2 and spot rate",
        "3: duration calculation",
        "2: limitations"
      ],
      "reading": "Valuation bond/interest-rate lecture; zero-coupon term-structure mini-project topics."
    },
    {
      "title": "Price an option using a cash-flow risk adjustment",
      "points": 12,
      "lesson": 12,
      "source": "Revised syllabus weeks 6 and 9: Lintner CAPM and option valuation.",
      "words": "An option’s cash flow is nonlinear. Compute its own covariance with the market before applying the supplied cash-flow pricing model.",
      "warmup": "A call paying max(X - 100, 0) on asset cash flows 70 and 130 pays 0 and 30, not -30 and 30.",
      "question": "There are two equally likely physical states. Market cash flow XM is 80 or 120; asset cash flow X is 70 or 130 in the same states. A call pays Y = max(X - 100, 0). Use V(Y) = [E(Y) - A Cov(Y,XM)]/(1 + rf), with A = 0.01 and rf = 5%. Find the call’s expected cash flow, covariance, risk-adjusted value and value if the covariance charge were wrongly omitted. Explain the difference.",
      "hint": "Covariance is the average of the products of deviations from each variable’s mean.",
      "steps": [
        "Y is 0 in the low state and 30 in the high state. E(Y) = 15; E(XM) = 100.",
        "Cov(Y,XM) = 0.5(-15)(-20) + 0.5(15)(20) = 300.",
        "Risk charge = 0.01 × 300 = 3. Call value = (15 - 3)/1.05 = $11.4286.",
        "Ignoring risk gives 15/1.05 = $14.2857, an overstatement of $2.8571 in this stipulated model.",
        "The option pays in the high-market state, so the model charges for positive market covariance. This is a given one-period model, not an assertion that physical probabilities equal risk-neutral probabilities."
      ],
      "rubric": [
        "2: payoffs and mean",
        "4: covariance",
        "3: adjusted price",
        "3: comparison and interpretation"
      ],
      "reading": "Valuation Lecture 6 and revised syllabus week 9; follow your instructor’s notation and calibration."
    },
    {
      "title": "Audit a multivariate simulation",
      "points": 12,
      "lesson": 10,
      "source": "Revised syllabus weeks 4–5; historical midterm computational style.",
      "words": "Cholesky creates correlated draws. Standard error measures uncertainty in an estimated mean; it is different from the standard deviation of individual outcomes.",
      "warmup": "For C = [[a,0],[b,c]], CCᵀ = [[a²,ab],[ab,b²+c²]]. With observations in rows, transform independent draws using Cᵀ.",
      "question": "Find a lower-triangular C for covariance matrix [[9,6],[6,20]]. State the transformation from independent standard-normal rows U to correlated rows W and its inverse. A separate simulation gives payoff standard deviation s = 24 from n = 144 independent draws. With maxerr = 2SE, find its maxerr and the number of draws needed for maxerr no greater than 1, keeping s unchanged.",
      "hint": "Match a², ab and b² + c². Then use SE = s/sqrt(n).",
      "steps": [
        "a = 3, b = 2, c = 4. Thus C = [[3,0],[2,4]]. Check CCᵀ = [[9,6],[6,20]].",
        "For row observations W = UCᵀ; recover U = W(Cᵀ)^(-1), after subtracting means if needed.",
        "SE = 24/sqrt(144) = 2. Therefore maxerr = 4.",
        "Need 2 × 24/sqrt(n) ≤ 1, so n ≥ 48² = 2,304.",
        "Independence and unchanged outcome spread are assumptions. More draws reduce sampling error, not model bias or the underlying payoff risk."
      ],
      "rubric": [
        "4: Cholesky and check",
        "3: row transformation and inverse",
        "3: error and sample size",
        "2: limitations"
      ],
      "reading": "Valuation simulation lecture and Cholesky spreadsheet; historical maxerr convention is specified explicitly."
    },
    {
      "title": "Read a probability clue from option prices",
      "points": 12,
      "lesson": 17,
      "source": "Revised syllabus week 10: implied probability distributions.",
      "words": "A butterfly combines calls at three equally spaced strikes. Call-price curvature contains information about risk-neutral probabilities, not directly real-world probabilities.",
      "warmup": "A long butterfly buys the low-strike call, sells two middle-strike calls and buys the high-strike call. Its payoff is never negative.",
      "question": "Same-expiry European calls on a non-dividend stock have prices C(90) = 16, C(100) = 9, C(110) = 4. The expiry discount factor is D = 0.95. Find the cost of the 90/100/110 butterfly, its maximum terminal payoff, and a centered finite-difference estimate of the risk-neutral density near strike 100 using fQ(K) ≈ [C(K-h) - 2C(K) + C(K+h)]/(D h²), h = 10. Interpret fQ × h carefully. What fails if C(100) were 11 instead?",
      "hint": "Positive curvature is required by no arbitrage. A density has units of probability per dollar.",
      "steps": [
        "Butterfly cost = 16 - 2 × 9 + 4 = $2.",
        "The payoff rises from 0 at S = 90 to $10 at S = 100 and falls to 0 at S = 110; outside that range it is zero.",
        "Density estimate = 2/(0.95 × 100) = 0.0210526 per dollar.",
        "Multiplying by a $10 interval gives roughly 0.2105, or 21.05%, only if a local constant-density approximation is reasonable. This coarse estimate is not an exact interval probability.",
        "If the middle call were 11, butterfly cost would be -$2 while terminal payoff remains nonnegative. That violates convexity and allows an arbitrage under frictionless trading.",
        "These are pricing-measure probabilities. Risk premia and the finite strike spacing prevent reading them as a precise real-world forecast."
      ],
      "rubric": [
        "3: cost and payoff",
        "3: density calculation",
        "3: careful interpretation",
        "3: convexity violation"
      ],
      "reading": "Valuation implied-density and volatility-surface lectures; the formula is supplied to make the exercise self-contained."
    },
    {
      "title": "Compare committing now with waiting",
      "points": 14,
      "lesson": 18,
      "source": "Revised syllabus week 11: contracts and real options.",
      "words": "An option to invest lets you reject a bad outcome. A risk-neutral probability is given here; do not substitute physical forecasts without changing the model.",
      "warmup": "If next year’s project asset is worth 80 and investment costs 100, an optional investment pays 0 because you can decline.",
      "question": "Next year a project asset will be worth 160 or 80. Treat these as market-consistent asset values with risk-neutral probabilities 0.5 each. The annual risk-free growth factor is 1.05. You can either pay 100 now to own the asset next year, or hold a free right to pay 100 next year after seeing its value. Find immediate-investment NPV, the value of waiting and the incremental flexibility value. Explain why using this method for a nontraded business needs care.",
      "hint": "Discount the asset value for the commit-now case; discount max(asset value - investment cost, 0) for the waiting case.",
      "steps": [
        "Asset PV = (0.5 × 160 + 0.5 × 80)/1.05 = $114.2857.",
        "Immediate-investment NPV = 114.2857 - 100 = $14.2857.",
        "Waiting payoffs are $60 in the high state and $0 in the low state.",
        "Waiting value = (0.5 × 60 + 0.5 × 0)/1.05 = $28.5714.",
        "Incremental value relative to committing now = 28.5714 - 14.2857 = $14.2857. It includes the ability to avoid bad investment and defer the expenditure.",
        "For a nontraded project, replication may be unavailable. Justify the pricing probabilities/risk adjustment, possible competition and any cost of waiting. The supplied assumptions make this toy model calculable."
      ],
      "rubric": [
        "3: asset PV and immediate NPV",
        "4: contingent payoffs and option value",
        "3: incremental comparison",
        "4: assumptions and nontraded limitation"
      ],
      "reading": "Valuation real-options-in-energy lecture; Welch capital budgeting and option intuition."
    },
    {
      "title": "Connect financing assumptions to capital budgeting",
      "points": 14,
      "lesson": 23,
      "source": "Revised syllabus weeks 11–12: capital budgeting and capital structure.",
      "words": "WACC weights financing costs by market values. The tax adjustment here assumes deductible interest and a usable corporate tax shield.",
      "warmup": "If 60% of funding is equity and 40% is debt, multiply each financing cost by its weight; do not average them equally.",
      "question": "A company has market equity value 600 and debt 400. Its cost of equity is 12%, pre-tax cost of debt is 6%, and corporate tax rate is 25%. Under a stable target financing mix and comparable project risk, calculate after-tax WACC. A project costs 100 now and pays one unlevered after-tax cash flow of 109 next year. Find NPV and IRR, and explain the decision at this rate. Why can you not keep the same component costs while increasing debt indefinitely to make value rise?",
      "hint": "WACC = wE ke + wD kd(1 - tax). One-period IRR solves cost = future cash/(1 + IRR).",
      "steps": [
        "Equity and debt weights are 0.6 and 0.4. After-tax debt cost is 6% × 0.75 = 4.5%.",
        "WACC = 0.6 × 12% + 0.4 × 4.5% = 9%.",
        "NPV = -100 + 109/1.09 = 0. IRR = 109/100 - 1 = 9%.",
        "The project exactly earns the assumed required return: it is financially break-even at these inputs, not a strictly positive-NPV opportunity.",
        "Higher leverage changes equity/debt risk and their required returns. Distress costs, tax-shield limits and financing constraints can alter value.",
        "Use cash flows and discount rates consistently. Do not subtract interest again from the unlevered cash flow when discounting at WACC."
      ],
      "rubric": [
        "4: weights and WACC",
        "3: NPV",
        "2: IRR",
        "2: break-even decision",
        "3: leverage and consistency"
      ],
      "reading": "Welch Corporate Finance: capital budgeting, financing and capital structure. This is a syllabus extension, not a historical midterm replica."
    },
    {
      "title": "Trace losses and choose a risk response",
      "points": 12,
      "lesson": 14,
      "source": "Revised syllabus: corporate bonds/CDOs and later corporate risk management.",
      "words": "A tranche absorbs losses according to seniority. A risk measure summarizes a distribution; it does not remove exposure.",
      "warmup": "If the equity tranche absorbs the first $5 of loss, a $3 pool loss never reaches mezzanine or senior investors.",
      "question": "A $100 debt pool has equity 5, mezzanine 10 and senior 85. Allocate a realized $12 pool loss. Separately a company’s annual loss distribution is 0 with probability 90%, 10 with probability 8%, and 40 with probability 2% (all in $m). Find expected loss, 95% VaR as the smallest loss with cumulative probability at least 95%, and ES as the average of the worst 5%, splitting the mass at the VaR threshold as needed. Give one reason management should examine stress scenarios as well.",
      "hint": "The worst 5% includes all of the 2% at loss 40 and 3 percentage points from the loss-10 outcomes.",
      "steps": [
        "Equity loses 5, mezzanine loses 7, senior loses 0. Remaining tranche values under this simple loss-only allocation are 0, 3 and 85.",
        "Expected loss = 0.90 × 0 + 0.08 × 10 + 0.02 × 40 = $1.6m.",
        "Cumulative probability is 90% at 0 and 98% at 10, so 95% VaR = $10m.",
        "Worst-5% average = (0.02 × 40 + 0.03 × 10)/0.05 = $22m.",
        "Stress testing can examine losses beyond an estimated distribution, correlation breakdowns, illiquidity and funding pressures. It complements a quantified limit rather than proving the model correct."
      ],
      "rubric": [
        "3: waterfall",
        "2: expected loss",
        "2: VaR",
        "3: ES",
        "2: stress rationale"
      ],
      "reading": "Valuation corporate bonds/CDOs lecture; later corporate-risk-management syllabus topic. Risk course assessment remains report/presentation based."
    }
  ]
};
