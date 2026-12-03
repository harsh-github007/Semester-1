/* Original syllabus-based practice, not an NYU exam or a prediction of final scope. */
const MOCKS = {
  "derivatives": [
    {
      "title": "A European put worth less than exercising it",
      "points": 12,
      "lesson": 35,
      "source": "Mixed Ch 11 + 15 · Twist: BSM gives a price below the option's exercise value. Is BSM wrong, or is that allowed?",
      "words": "Exercise value (intrinsic value) of a put is K − S. A European put can only be exercised at expiry, so today it is worth the present value of what it will pay, which can be less than K − S. An American put can be exercised now, so it is always worth at least K − S.",
      "warmup": "r = 10%, T = 1, K = 100, S = 1 (almost worthless stock). The put will pay about 99 in a year, worth about 100e^(−0.1) − 1 = $89.48 today, less than 99 now.",
      "question": "A non-dividend stock is $30. A 1-year European put has strike $50. r = 8%, σ = 20%. (a) Price the put with BSM. (b) Compare it with the exercise value K − S. Explain in words why a European put can be worth less than exercising it. (c) Use put-call parity to explain why the BSM put is close to K·e^(−rT) − S here. (d) What can you say about the American put with the same terms? Give a lower bound for its early-exercise premium.",
      "hint": "Deep in the money: the call is almost worthless, so parity gives p ≈ K·e^(−rT) − S.",
      "steps": [
        "(a) d1 = [ln(30/50) + (0.08 + 0.02)(1)]/0.20 = −2.054, d2 = −2.254. p = 50e^(−0.08)N(2.254) − 30N(2.054) = $16.20.",
        "(b) Exercise value = 50 − 30 = $20. BSM gives $16.20, which is less. Nothing is wrong: the European holder must wait a year to receive $50, and $50 in a year is worth only $46.16 today. Waiting costs interest on K.",
        "(c) Parity: p = c + K·e^(−rT) − S. The call (K = 50 on a $30 stock) is worth only $0.04, so p ≈ 46.16 − 30 = $16.16.",
        "(d) The American put can be exercised now, so it is worth at least $20. Early-exercise premium ≥ 20 − 16.20 = $3.80. For such a deep put, early exercise right away is likely optimal: you collect $50 now and earn interest on it."
      ],
      "rubric": [
        "3: BSM put price",
        "3: comparison with intrinsic and the reason",
        "3: parity explanation",
        "3: American bound and premium"
      ],
      "reading": "Hull: Properties of stock options (early exercise of puts); The Black-Scholes-Merton model (pricing formulas)."
    },
    {
      "title": "Get delta and gamma from a tree and compare with BSM",
      "points": 13,
      "lesson": 15,
      "source": "Mixed Ch 13 + 15 + 19 · Twist: the Greeks are read off the tree, then checked against BSM, and you must explain the gap.",
      "words": "On a tree, delta is the change in option value divided by the change in stock price between two nodes. Gamma is how much delta changes from the lower to the upper node, divided by the change in stock price. More steps make the tree closer to BSM.",
      "warmup": "At the up node delta is 0.9 and at the down node 0.3. The stock is 120 there and 85 there. Gamma ≈ (0.9 − 0.3)/(120 − 85) = 0.017.",
      "question": "A non-dividend stock is $100, σ = 20%, r = 5%. Use a two-step CRR tree for a 1-year European call with strike $100. (a) Find u, d and p, and price the call. (b) Find delta at time 0 and at both 6-month nodes. (c) Estimate gamma from the tree. (d) BSM gives c = $10.45, Δ = 0.637, Γ = 0.0188. Explain why the tree price and gamma differ so much, and what you would change.",
      "hint": "Δt = 0.5. Gamma ≈ (Δ_up − Δ_down)/[(S·u² − S·d²)/2], using the midpoints of the stock ranges at the 6-month nodes.",
      "steps": [
        "(a) u = e^(0.2√0.5) = 1.1519, d = 0.8681, p = (e^(0.025) − 0.8681)/(1.1519 − 0.8681) = 0.5539.",
        "Final prices 132.69, 100, 75.36. Payoffs 32.69, 0, 0. Up node = e^(−0.025)(0.5539 × 32.69) = 17.66. Down node = 0. Today = e^(−0.025)(0.5539 × 17.66) = $9.54.",
        "(b) Δ₀ = (17.66 − 0)/(115.19 − 86.81) = 0.622. Δ_up = (32.69 − 0)/(132.69 − 100) = 1.000. Δ_down = 0/(100 − 75.36) = 0.",
        "(c) Γ ≈ (1.000 − 0)/[(132.69 − 75.36)/2] = 1/28.66 = 0.0349.",
        "(d) The price is $0.91 too low and gamma is almost double. With only 3 final prices, the payoff (which only pays at the top node) is very lumpy: delta jumps straight from 0 to 1. Use many more steps (say 50 to 100). Price and delta converge quickly; gamma, a second difference, converges slowest."
      ],
      "rubric": [
        "4: u, d, p and the tree price",
        "3: three deltas",
        "3: tree gamma",
        "3: explanation of the gap and the fix"
      ],
      "reading": "Hull: Binomial trees (delta, increasing the number of steps); The Greek letters (calculating Greeks from trees appears in Hull's numerical procedures chapter)."
    },
    {
      "title": "The forward price has no drift in the risk-neutral world",
      "points": 12,
      "lesson": 36,
      "source": "Mixed Ch 14 + 15 · Twist: Itô shows the forward price is the risk-neutral expected price, yet the chance of ending above it is less than 50%.",
      "words": "The forward price is F = S·e^(r(T − t)). It is what you agree today to pay at T. In the risk-neutral world the stock grows at r, so the expected future price equals F. But expected is not the same as the typical (median) outcome.",
      "warmup": "S = 100, r = 3%, T = 1: F = 100e^(0.03) = $103.05.",
      "question": "A non-dividend stock follows dS = μS dt + σS dz. Let F = S·e^(r(T − t)) be the forward price for delivery at T. (a) Use Itô's lemma to find the process for F. (b) What does F's drift become in the risk-neutral world? What does that say about E*[S_T]? (c) With S = 50, r = 5%, σ = 25%, T = 1, find F and the risk-neutral probability that S_T ends above F. (d) The answer to (c) is below 50% even though F is the expected value. Explain why.",
      "hint": "F_S = e^(r(T − t)), F_SS = 0, F_t = −rS·e^(r(T − t)) = −rF. For (c), ln S_T is normal with mean ln S + (r − σ²/2)T.",
      "steps": [
        "(a) dF = [e^(r(T−t))μS − rF]dt + e^(r(T−t))σS dz = (μ − r)F dt + σF dz.",
        "(b) Risk-neutral: μ = r, so dF = σF dz with zero drift. F today equals its expected value at T, and at T, F_T = S_T. So E*[S_T] = F₀ = S·e^(rT).",
        "(c) F = 50e^(0.05) = $52.56. P*(S_T > F) = N([ln(S/F) + (r − σ²/2)T]/(σ√T)) = N(−σ√T/2) = N(−0.125) = 45.0%.",
        "(d) S_T is lognormal, skewed to the right. A few very high outcomes pull the mean up, so the median (e^(−σ²T/2) × F) is below the mean. More than half the outcomes end below F, balanced by a long tail above."
      ],
      "rubric": [
        "3: Itô for F",
        "3: zero drift and E*[S_T]",
        "3: F and the probability",
        "3: mean vs median explanation"
      ],
      "reading": "Hull: Wiener processes and Itô's lemma (application to forward contracts); BSM chapter (lognormal distribution)."
    },
    {
      "title": "Find the strike where the call's delta is exactly 0.5",
      "points": 13,
      "lesson": 16,
      "source": "Mixed Ch 15 + 19 · Twist: 'at the money' in delta terms is not K = S. You solve for the strike, then show delta is not the probability of exercise.",
      "words": "Call delta is N(d1). It equals 0.5 when d1 = 0. Many people think delta is the probability the call finishes in the money, but that probability (risk-neutral) is N(d2), which is smaller.",
      "warmup": "d1 = 0 means ln(S/K) + (r + σ²/2)T = 0, so K = S·e^((r + σ²/2)T). With S = 100, r = 0, σ = 20%, T = 1: K = 100e^(0.02) = $102.02.",
      "question": "A non-dividend stock is $80, r = 4%, σ = 30%, T = 6 months. (a) Find the strike K at which the call's delta is 0.5. (b) Price that call and its put. (c) What is the risk-neutral probability that this call is exercised? Why is it not 0.5? (d) A trader buys 1,000 of these calls and sells 500 shares. Explain in a sentence what risk is left right after the trade.",
      "hint": "Set d1 = 0. Then d2 = −σ√T, so N(d2) = N(−0.2121).",
      "steps": [
        "(a) K = 80e^((0.04 + 0.045)(0.5)) = 80e^(0.0425) = $83.47.",
        "(b) d1 = 0, d2 = −0.3 × 0.7071 = −0.2121. c = 80 × 0.5 − 83.47e^(−0.02)N(−0.2121) = 40 − 81.82 × 0.4160 = $5.96. Put (parity) = c + K·e^(−rT) − S = 5.96 + 81.82 − 80 = $7.78.",
        "(c) N(d2) = N(−0.2121) = 41.6%. Delta also includes how much the call pays when it is exercised (more when S ends far above K), not just whether it is exercised. N(d1) is the probability under a different measure (using the stock as the unit), which tilts toward high S.",
        "(d) Delta is zero (1,000 × 0.5 − 500), but gamma and vega are positive: the trader gains from big moves in either direction and from rising volatility, and loses theta each day."
      ],
      "rubric": [
        "3: strike solved from d1 = 0",
        "4: call and put prices",
        "4: probability of exercise and why it is not delta",
        "2: remaining risk"
      ],
      "reading": "Hull: The Black-Scholes-Merton model (N(d2) as exercise probability); The Greek letters (delta)."
    },
    {
      "title": "How big a daily move does a delta hedger need to break even?",
      "points": 12,
      "lesson": 26,
      "source": "Mixed Ch 19 + 14 · Twist: you combine theta and gamma to find a break-even stock move, then compare it with the one-day standard deviation from the stock process.",
      "words": "A delta-hedged position still gains or loses: change ≈ ½Γ(ΔS)² + ΘΔt. If you are long the option (long gamma, negative theta), you win on big moves and lose time value on quiet days. The break-even move is where these two cancel.",
      "warmup": "Γ = 0.05, Θ = −0.02 per day. Break-even: ½ × 0.05 × (ΔS)² = 0.02, so ΔS = √0.8 = $0.89.",
      "question": "A non-dividend stock is $60, r = 3%, σ = 25%. You buy one 3-month at-the-money European call (K = 60) and delta-hedge it. (a) Find gamma and theta (per calendar day). (b) Find the daily stock move that makes the hedged position break even for the day. (c) Compare it with the one-day standard deviation of the stock, S·σ·√(1/365). Why are they so close? (d) If you think the stock will actually be more volatile than 25%, should you be long or short this hedged call? Explain.",
      "hint": "Γ = φ(d1)/(Sσ√T). Θ = −Sφ(d1)σ/(2√T) − rK·e^(−rT)N(d2). Break-even ΔS = √(−2Θ_day/Γ).",
      "steps": [
        "d1 = [0 + (0.03 + 0.03125)(0.25)]/(0.25 × 0.5) = 0.1225, d2 = −0.0025. φ(d1) = 0.3960.",
        "(a) Γ = 0.3960/(60 × 0.25 × 0.5) = 0.0528. Θ = −60 × 0.3960 × 0.25/(2 × 0.5) − 0.03 × 60e^(−0.0075) × N(−0.0025) = −5.94 − 0.89 = −6.83 a year, or −0.0187 a day.",
        "(b) ½ × 0.0528 × (ΔS)² = 0.0187, so ΔS = √(2 × 0.0187/0.0528) = $0.84.",
        "(c) One-day standard deviation = 60 × 0.25 × √(1/365) = $0.785. They are nearly equal because BSM prices the option so that, at volatility σ, the expected gamma gain ½ΓS²σ²Δt pays for theta (from the BSM equation Θ + ½σ²S²Γ ≈ 0 for an at-the-money option when r is small).",
        "(d) Long. If actual moves are bigger than the 25% the option price assumes, typical daily moves beat the $0.84 break-even more often, and the gamma gains outweigh the theta cost."
      ],
      "rubric": [
        "4: gamma and daily theta",
        "3: break-even move",
        "3: comparison with the one-day standard deviation",
        "2: long or short volatility view"
      ],
      "reading": "Hull: The Greek letters (relationship between delta, theta and gamma); Wiener processes (variance grows with time)."
    },
    {
      "title": "A tree that lets you make free money",
      "points": 13,
      "lesson": 15,
      "source": "Mixed Ch 13 + 11 · Twist: the tree itself is broken. You must spot it from p, find the arbitrage, and state the rule a tree must follow.",
      "words": "In a one-step tree, the risk-neutral probability is p = (e^(rΔt) − d)/(u − d). It is only a real probability (between 0 and 1) if d < e^(rΔt) < u. If the risk-free investment beats the stock even in the up state, nobody should hold the stock.",
      "warmup": "S = 100, up 110 or down 95, r = 0: p = (1 − 0.95)/(1.10 − 0.95) = 0.333. Fine, between 0 and 1.",
      "question": "A stock is $50. In 1 year it will be $54 or $45. The continuously compounded risk-free rate is 20% (a high-inflation country). (a) Compute p from the usual formula. What is wrong? (b) Find an arbitrage using only the stock and the risk-free asset, with cash flows in both states. (c) A 1-year call with K = 50 trades at $1.50. Show that the usual tree formula gives a meaningless price. (d) State the condition on u, d and r for a tree to be arbitrage-free, and find the range of r that would make this tree valid.",
      "hint": "e^(0.2) = 1.2214, so 50 grows to 61.07 risk-free. Compare with 54 and 45.",
      "steps": [
        "(a) u = 1.08, d = 0.90, e^(0.2) = 1.2214. p = (1.2214 − 0.90)/(1.08 − 0.90) = 1.786. A probability above 1 is impossible: the tree has an arbitrage.",
        "(b) Short the stock (+50) and invest at 20%: after 1 year you have 50e^(0.2) = $61.07. Buy back the share at 54 (profit $7.07) or at 45 (profit $16.07). Riskless profit in both states with zero cost today.",
        "(c) Call payoffs 4 and 0. Formula: e^(−0.2)(1.786 × 4 + (−0.786) × 0) = $5.85, using a 'probability' of 1.786 and −0.786 for the two states. This number means nothing; no price for the call fixes the stock arbitrage.",
        "(d) Need d < e^(rΔt) < u: 0.90 < e^r < 1.08, so ln 0.90 < r < ln 1.08, which is −10.5% < r < 7.70%. The safe asset must grow by less than the stock's up move and more than its down move."
      ],
      "rubric": [
        "3: p computed and the problem identified",
        "4: arbitrage with both states",
        "2: why the call price is meaningless",
        "4: no-arbitrage condition and range of r"
      ],
      "reading": "Hull: Binomial trees (no-arbitrage argument, risk-neutral probability)."
    },
    {
      "title": "Is a simple Wiener process a good model for an interest rate?",
      "points": 12,
      "lesson": 36,
      "source": "Mixed Ch 14 · Twist: the variable is an interest rate, so you must judge the model, solve for a drift, and use Itô on a bond-like function.",
      "words": "A generalized Wiener process dx = a dt + b dz can go below zero with some probability. For a stock price that is impossible in real life, which is why stocks use geometric Brownian motion. For interest rates it is possible but usually unlikely, so the probability of going negative tells you if the model is reasonable.",
      "warmup": "dx = 0 dt + 0.01 dz, start at 0.02, 1 year: P(x < 0) = N(−0.02/0.01) = N(−2) = 2.3%.",
      "question": "A short-term interest rate follows dr = 0.001 dt + 0.01 dz, r measured as a decimal per year, time in years. Today r = 3%. (a) What is the probability that r is negative in 5 years? (b) What drift a would make this probability at most 1%? (c) Use Itô's lemma to find the process for G = e^(−2r) (the price of a $1 payment in 2 years if the rate stayed at r). (d) Suggest a change to the model that keeps r positive, and say what you would give up.",
      "hint": "r₅ ~ N(0.03 + 5a, 0.01² × 5). For (c), G_r = −2G, G_rr = 4G.",
      "steps": [
        "(a) r₅ has mean 0.03 + 0.005 = 0.035 and sd 0.01√5 = 0.02236. P(r₅ < 0) = N(−0.035/0.02236) = N(−1.565) = 5.9%.",
        "(b) Need (0.03 + 5a)/0.02236 ≥ 2.326, so 0.03 + 5a ≥ 0.0520 and a ≥ 0.0044 (0.44% per year).",
        "(c) dG = (−2G × 0.001 + ½ × 4G × 0.0001)dt + (−2G × 0.01)dz = −0.0018G dt − 0.02G dz.",
        "(d) Make the volatility proportional to r, e.g. dr = a·r dt + b·r dz (like a stock), so r can never hit zero. You give up normally distributed rates and the simple closed-form probabilities, and you rule out negative rates, which have happened in Europe and Japan."
      ],
      "rubric": [
        "3: probability negative",
        "3: drift solved backwards",
        "3: Itô for e^(−2r)",
        "3: model change and trade-off"
      ],
      "reading": "Hull: Wiener processes and Itô's lemma (generalized Wiener process, Itô's lemma). Hull's interest-rate models chapter covers this further."
    },
    {
      "title": "Gamma-vega neutral, and when the answer explodes",
      "points": 13,
      "lesson": 26,
      "source": "Mixed Ch 19 · Twist: you solve two Greek equations together, then change one input and get huge, unstable positions you must explain.",
      "words": "To set two Greeks (gamma and vega) to zero you need two different traded options, and you solve two equations. Shares then fix delta, since shares have no gamma or vega. If the two options have nearly proportional Greeks, the equations are almost the same, and the solution needs huge offsetting positions.",
      "warmup": "Gamma −10, one option with gamma 0.5: buy 20. Two Greeks need two options.",
      "question": "A book is delta neutral with gamma −5,000 and vega −8,000. Option 1 has delta 0.6, gamma 0.5, vega 2.0. Option 2 has delta 0.5, gamma 0.8, vega 1.2. (a) How many of each option make the book gamma and vega neutral? (b) How many shares then make it delta neutral? (c) Suppose instead option 2's vega were 3.0. Solve again. (d) Explain why the answer in (c) is so extreme and why a trader would not do it.",
      "hint": "0.5w₁ + 0.8w₂ = 5,000 and 2.0w₁ + 1.2w₂ = 8,000. Multiply the first equation by 4 and subtract.",
      "steps": [
        "(a) From 2w₁ + 3.2w₂ = 20,000 minus 2w₁ + 1.2w₂ = 8,000: 2w₂ = 12,000, so w₂ = 6,000. Then w₁ = (5,000 − 4,800)/0.5 = 400. Buy 400 of option 1 and 6,000 of option 2.",
        "(b) Delta added = 400 × 0.6 + 6,000 × 0.5 = 3,240. Sell 3,240 shares.",
        "(c) 0.5w₁ + 0.8w₂ = 5,000 and 2w₁ + 3.0w₂ = 8,000. From the first, w₁ = 10,000 − 1.6w₂. Then 20,000 − 3.2w₂ + 3.0w₂ = 8,000, so w₂ = 60,000 and w₁ = −86,000.",
        "(d) Option 2's gamma-to-vega ratio (0.8 : 3.0) is now almost the same as option 1's (0.5 : 2.0), so the two options are nearly the same hedge. Telling them apart needs huge opposite positions (sell 86,000, buy 60,000). Small errors in the Greeks would then cause large losses, and trading costs would be enormous. Pick hedging options with clearly different gamma-to-vega ratios (for example different maturities)."
      ],
      "rubric": [
        "4: both option quantities",
        "2: shares for delta",
        "4: second solution",
        "3: why it is unstable"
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
