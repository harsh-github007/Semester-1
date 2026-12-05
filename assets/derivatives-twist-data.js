/* Twist papers D and E for the Derivatives final (Hull Ch 11, 13, 14, 15, 19).
   Added Dec 3 2026 after Prof. Gupta wrote that final questions will not come from the textbook or
   assignments and will test conceptual understanding on questions students have not seen.
   Every question is original and has one twist: something is solved backwards, a rule is bent,
   or a familiar tool is used somewhere new. Numbers are checked in tests/chapters.test.cjs. */
Object.assign(CHAPTER_FINAL, {
 "D": [
  {
   "title": "Find the hidden dividend from put-call parity",
   "points": 8,
   "lesson": 35,
   "source": "Hull Ch 11 · Midterm style: one paragraph, one answer, hidden twist.",
   "words": "Put-call parity says a call plus cash equals a put plus the stock. If the stock pays a dividend D before expiry, the call holder misses it, so parity becomes c + K·e^(−rT) + PV(D) = p + S. Any number you don't know in that line can be solved for.",
   "warmup": "No dividend: S = 42, K = 40, r = 4%, T = 0.5, p = 1.50. Parity gives c = p + S − K·e^(−rT) = 1.50 + 42 − 39.21 = $4.29.",
   "question": "A stock trades at $42 and will pay one dividend in 3 months. European options with strike $40 and 6 months to expiry are quoted: call $3.60, put $1.50. The continuously compounded risk-free rate is 4%. The company then announces the dividend will be $1.00, and the option prices do not change. Calculate the riskless profit per share at expiry from the arbitrage.",
   "hint": "Parity with a dividend: c + K·e^(−rT) + PV(D) = p + S. First see what dividend the quotes imply.",
   "steps": [
    "Implied PV(D) = 42 − 3.60 + 1.50 − 40e^(−0.02) = 0.6921, a dividend of about $0.70. The market is underpricing the dividend.",
    "With D = $1.00, PV(D) = 0.9900. Parity needs c − p = 42 − 0.9900 − 39.2079 = 1.8020, but c − p = 2.10. The call side is rich.",
    "Sell the call, buy the put, buy the stock: net −39.90. Borrow 0.9900 for 3 months (repaid by the dividend) and 38.9100 for 6 months.",
    "At expiry the package is worth exactly $40. Repay 38.9100e^(0.02) = 39.6960. Profit = $0.3040 per share."
   ],
   "rubric": [
    "2: implied dividend",
    "2: parity check with $1.00",
    "2: trades",
    "2: profit $0.304"
   ],
   "reading": "Hull: Properties of stock options (put-call parity with dividends; American options)."
  },
  {
   "title": "Price a knock-out call on a tree (a call with negative delta)",
   "points": 8,
   "lesson": 15,
   "source": "Hull Ch 13 · Midterm style: one paragraph, one answer, hidden twist.",
   "words": "A knock-out (barrier) option dies, worth zero, if the stock ever touches the barrier. Two paths can end at the same price but one touched the barrier and one did not, so you must follow each path. Risk-neutral pricing still works: probability of a path × payoff, discounted.",
   "warmup": "One step: S = 100, u = 1.1, d = 0.9, r = 0, so p = 0.5. Call K = 95 pays 15 or 0, worth 0.5 × 15 = $7.50. If the call dies when S reaches 110, it pays 0 in both states and is worth $0.",
   "question": "A non-dividend stock is $100. Every 6 months it rises 10% or falls 10%, and the continuously compounded risk-free rate is 4%. A one-year European call with strike $95 becomes worthless if the stock price is ever at $110 or above at any node. What is this call worth today?",
   "hint": "Follow each of the four paths; paths that go up first touch $110.",
   "steps": [
    "p = (e^(0.02) − 0.9)/0.2 = 0.6010.",
    "Paths: uu (121) and ud (99) both touch 110 at 6 months: knocked out. dd ends at 81: pays 0.",
    "Only down-then-up pays: 99 − 95 = $4.",
    "Value = e^(−0.04) × (1 − p) × p × 4 = $0.92 (an ordinary call would be $10.87; this call even has a negative delta, −0.118)."
   ],
   "rubric": [
    "2: p",
    "3: correct knock-out paths",
    "3: value $0.92"
   ],
   "reading": "Hull: Binomial trees (risk-neutral valuation, delta). Barrier options appear in Hull's exotic options chapter; only the tree method is needed here."
  },
  {
   "title": "How much cash does a company need? A Wiener process solved backwards",
   "points": 8,
   "lesson": 36,
   "source": "Hull Ch 14 · Midterm style: one paragraph, one answer, hidden twist.",
   "words": "A generalized Wiener process dx = a dt + b dz has a constant drift a and constant volatility b. Over T years the change in x is normal with mean aT and variance b²T. Variance (not standard deviation) grows in proportion to time.",
   "warmup": "dx = 1 dt + 2 dz, start at 5, one year. x₁ ~ N(6, 4), so standard deviation 2, and P(x₁ < 0) = N(−6/2) = N(−3) = 0.13%.",
   "question": "A company's cash position, in $ millions, follows dx = 0.4 dt + 3 dz with time in years. What is the smallest starting cash the company needs so that the probability of negative cash at the end of 2 years is at most 1%?",
   "hint": "Over 2 years: mean change 0.8, variance 9 × 2 = 18. The 1% point of a standard normal is −2.326.",
   "steps": [
    "x₂ ~ N(x₀ + 0.8, 18), sd = √18 = 4.2426.",
    "Need P(x₂ < 0) = N(−(x₀ + 0.8)/4.2426) ≤ 0.01.",
    "So (x₀ + 0.8)/4.2426 ≥ 2.326.",
    "x₀ ≥ 2.326 × 4.2426 − 0.8 = $9.07 million. (With only $4M the probability would be 12.9%.)"
   ],
   "rubric": [
    "3: distribution after 2 years",
    "2: inequality set up",
    "3: $9.07 million"
   ],
   "reading": "Hull: Wiener processes and Itô's lemma (generalized Wiener process, Markov property, Itô's lemma)."
  },
  {
   "title": "Work backwards from a 95% price range to σ, μ and an option price",
   "points": 8,
   "lesson": 16,
   "source": "Hull Ch 15 · Midterm style: one paragraph, one answer, hidden twist.",
   "words": "Under the stock model, ln S_T is normal with mean ln S₀ + (μ − σ²/2)T and standard deviation σ√T. A 95% range for ln S_T is mean ± 1.96 × σ√T. Taking e^ of both ends gives the range for S_T, which is lopsided (stretches further up than down).",
   "warmup": "S₀ = 40, μ = 16%, σ = 20%, T = 0.5: ln S_T has mean ln 40 + (0.16 − 0.02)(0.5) = 3.759 and sd 0.1414. 95% range: e^(3.759 ± 0.277) = $32.5 to $56.6.",
   "question": "A non-dividend stock trades at $50. An analyst using the lognormal model says the 95% confidence interval for the price in one year is $32.00 to $90.00. The risk-free rate is 5%. Using the analyst's volatility, find the Black-Scholes price of a one-year European call with strike $55.",
   "hint": "Take logs of both ends: half the distance is 1.96σ√T.",
   "steps": [
    "ln 32 = 3.4657, ln 90 = 4.4998. Half-width 0.5171 = 1.96σ, so σ = 26.4%. (Midpoint 3.9828 gives μ = 10.55%, not needed for pricing.)",
    "d1 = [ln(50/55) + (0.05 + 0.0348)]/0.2638 = −0.0399.",
    "d2 = −0.3037.",
    "c = 50N(−0.0399) − 55e^(−0.05)N(−0.3037) = $4.29. μ never enters the price."
   ],
   "rubric": [
    "3: σ from the interval",
    "2: d1 and d2",
    "3: call price $4.29"
   ],
   "reading": "Hull: The Black-Scholes-Merton model (lognormal property, expected return, risk-neutral valuation)."
  },
  {
   "title": "Delta hedge with futures instead of shares",
   "points": 8,
   "lesson": 26,
   "source": "Hull Ch 19 · Midterm style: one paragraph, one answer, hidden twist.",
   "words": "Delta tells you how many shares make a position insensitive to small stock moves. A futures price is F = S·e^(rT), so one futures contract moves e^(rT) times as much as one share. You therefore need fewer futures than shares. Gamma tells you how fast delta changes when the stock moves.",
   "warmup": "A position has delta −1,000. Futures with 1 year to delivery, r = 5%: each futures moves e^(0.05) = 1.0513 per $1 stock move, so hold 1,000/1.0513 = 951 long futures (share-sized).",
   "question": "A bank has sold 10,000 European calls (one share each) on a non-dividend stock: S = $80, K = $85, r = 5%, σ = 25%, 6 months to expiry. It delta hedges using 3-month futures contracts on the stock, each on one share. How many futures contracts must it hold, and should it be long or short?",
   "hint": "A futures price F = S·e^(r × 0.25) moves e^(0.0125) for every $1 in S.",
   "steps": [
    "d1 = [ln(80/85) + 0.040625]/0.17678 = −0.1131, call delta = N(−0.1131) = 0.4550.",
    "Position delta = −10,000 × 0.4550 = −4,550, so the bank needs +4,550 of stock exposure.",
    "Each futures has delta e^(0.05×0.25) = 1.0126 per share.",
    "Long 4,550/1.0126 = 4,493 futures contracts."
   ],
   "rubric": [
    "2: call delta",
    "2: position delta",
    "2: futures delta e^(rT)",
    "2: long 4,493"
   ],
   "reading": "Hull: The Greek letters (delta hedging, hedging with futures, gamma)."
  }
 ],
 "E": [
  {
   "title": "Which American option quotes are impossible?",
   "points": 8,
   "lesson": 35,
   "source": "Hull Ch 11 · Midterm style: one paragraph, one answer, hidden twist.",
   "words": "No-arbitrage rules do not need a model. Two key ones: an American option is worth at least as much as the European one with the same terms (it has every right the European has, plus more), and a longer-dated American option is worth at least as much as a shorter one (you can always choose to act early).",
   "warmup": "An American put with K = 50 on a stock at 45 trades at $4. Exercising it right now gives 50 − 45 = $5, so $4 is impossible: buy it and exercise for $1 free.",
   "question": "A non-dividend stock is $30 and the continuously compounded risk-free rate is 6%. All options have strike $28. Quotes: one-year American call $4.50, one-year American put $1.20, six-month American call $4.80, one-year European call $4.60. Find the total riskless profit available today from all the arbitrages in these quotes.",
   "hint": "Check three rules: S − K ≤ C − P ≤ S − K·e^(−rT); longer American ≥ shorter American; American ≥ European.",
   "steps": [
    "C − P = 3.30 lies in [S − K, S − K·e^(−rT)] = [2.00, 3.63]: no arbitrage from the American pair.",
    "Six-month American call ($4.80) > one-year American call ($4.50): buy the one-year, sell the six-month. +$0.30. If the short call is exercised, exercise yours.",
    "European call ($4.60) > American call with the same terms ($4.50): buy American, sell European. +$0.10.",
    "But both trades need the same one-year American call: buy 2 of them. Total riskless profit today = 0.30 + 0.10 = $0.40."
   ],
   "rubric": [
    "2: parity range check",
    "3: calendar arbitrage",
    "3: American vs European arbitrage and total $0.40"
   ],
   "reading": "Hull: Properties of stock options (American vs European, early exercise, bounds)."
  },
  {
   "title": "Back out the interest rate from a one-step tree",
   "points": 8,
   "lesson": 15,
   "source": "Hull Ch 13 · Midterm style: one paragraph, one answer, hidden twist.",
   "words": "In a one-step tree the option price depends on S, the two future prices, the strike and r. It does not depend on the real chance of going up. If you know the price, you can solve for whichever input is missing.",
   "warmup": "Stock 40 goes to 48 or 34, r = 0, so p = (40 − 34)/(48 − 34) = 0.4286. Call K = 42 pays 6 or 0: value 0.4286 × 6 = $2.57.",
   "question": "A stock is $40. In 6 months it will be either $48 or $34. A 6-month European call with strike $42 trades at $3.00. Assuming no arbitrage, what is the price of a 6-month European put with strike $42?",
   "hint": "The risk-free rate is not given. Use the call price to find it first.",
   "steps": [
    "c = (3/7)(40 − 34e^(−0.5r)) = 3 gives e^(−0.5r) = 33/34, r = 2 ln(34/33) = 5.97%.",
    "p = (40 × 34/33 − 34)/14 = 0.5152.",
    "Put pays 8 if the stock falls to 34: put = (33/34)(1 − 0.5152) × 8 = $3.7647.",
    "Check with parity: 3.00 + 42 × 33/34 − 40 = $3.7647."
   ],
   "rubric": [
    "3: rate solved backwards",
    "2: risk-neutral p",
    "3: put $3.76"
   ],
   "reading": "Hull: Binomial trees (no-arbitrage argument, risk-neutral valuation, real world vs risk-neutral world)."
  },
  {
   "title": "Flip an exchange rate with Itô's lemma",
   "points": 8,
   "lesson": 36,
   "source": "Hull Ch 14 · Midterm style: one paragraph, one answer, hidden twist.",
   "words": "An exchange rate can be quoted either way: dollars per euro (S) or euros per dollar (1/S). If S follows geometric Brownian motion, Itô's lemma tells you the process for 1/S. Because 1/S is curved, randomness adds a drift term.",
   "warmup": "G = S²: G_S = 2S, G_SS = 2. Itô adds ½ × 2 × σ²S² = σ²S² to the drift. So dG = (2μ + σ²)G dt + 2σG dz.",
   "question": "The dollar price of one euro, S, follows dS = 0.02S dt + 0.10S dz and is currently $1.10. What is the expected number of euros that one dollar will buy in one year?",
   "hint": "You need E[1/S₁], not 1/E[S₁]. Use Itô on Y = 1/S.",
   "steps": [
    "Y = 1/S: Y_S = −1/S², Y_SS = 2/S³.",
    "dY = (−μ + σ²)Y dt − σY dz = −0.01Y dt − 0.10Y dz.",
    "E[Y₁] = (1/1.10)e^(−0.01) = €0.9000.",
    "Not 1/E[S₁] = 1/(1.10e^(0.02)) = 0.8911: the σ² term (Jensen / Siegel's paradox) adds about 1% a year."
   ],
   "rubric": [
    "3: Itô for 1/S",
    "2: drift −μ + σ²",
    "3: €0.9000"
   ],
   "reading": "Hull: Wiener processes and Itô's lemma (Itô's lemma, the lognormal property). Hull's chapter on options on currencies uses the same idea."
  },
  {
   "title": "Find the strike where the call and put cost the same",
   "points": 8,
   "lesson": 16,
   "source": "Hull Ch 15 · Midterm style: one paragraph, one answer, hidden twist.",
   "words": "Put-call parity says c − p = S − K·e^(−rT) (no dividends). So the call and put cost the same exactly when K = S·e^(rT), the forward price. At that strike BSM simplifies nicely: d1 = σ√T/2 and d2 = −σ√T/2.",
   "warmup": "S = 100, r = 0, T = 1, σ = 20%. Equal-price strike K = 100. d1 = 0.1, d2 = −0.1, call = 100[N(0.1) − N(−0.1)] = 100 × 0.0797 = $7.97. Quick rule 0.4 × 100 × 0.2 = $8.",
   "question": "A stock is $60, r = 4% and σ = 30%. It will pay a $1.50 dividend in 4 months. A 9-month European call and a 9-month European put have the same strike K and the same price. Find K and that common price.",
   "hint": "Parity with dividends: c − p = S − PV(D) − K·e^(−rT).",
   "steps": [
    "c = p means K·e^(−rT) = S − PV(D) = 60 − 1.5e^(−0.04/3) = 58.52.",
    "K = 58.52e^(0.03) = $60.30.",
    "At this strike d1 = σ√T/2 = 0.1299, d2 = −0.1299.",
    "c = p = 58.52[N(0.1299) − N(−0.1299)] = $6.05 (quick rule 0.4 × 58.52 × 0.2598 = 6.08)."
   ],
   "rubric": [
    "3: parity condition with the dividend",
    "2: K = $60.30",
    "3: price $6.05"
   ],
   "reading": "Hull: The Black-Scholes-Merton model (pricing formulas, put-call parity, dividends)."
  },
  {
   "title": "Estimate an overnight loss from a table of Greeks",
   "points": 8,
   "lesson": 26,
   "source": "Hull Ch 19 · Midterm style: one paragraph, one answer, hidden twist.",
   "words": "Greeks add up across a portfolio. For a small move, change in value ≈ delta × ΔS + ½ × gamma × (ΔS)² + vega × Δσ + theta × Δt. Stock has delta 1 and no gamma, vega or theta, so it can fix delta only.",
   "warmup": "Delta 100, gamma 10, stock up $2: change ≈ 100 × 2 + ½ × 10 × 4 = $220.",
   "question": "An options book has delta −200, gamma −50, vega −800 (per 1 volatility point) and theta +300 (per day). The desk makes it gamma neutral with a traded option (delta 0.55, gamma 0.05, vega 0.20 per point, theta −0.03 per day) and delta neutral with the stock. Overnight the stock rises $3 and implied volatility rises 2 points. Estimate the change in the hedged book's value.",
   "hint": "Hedge first, then apply ΔΠ ≈ ΔΔS + ½Γ(ΔS)² + vega·Δσ + Θ·Δt to the new Greeks.",
   "steps": [
    "Gamma neutral: −50 + 0.05w = 0, so buy w = 1,000 options.",
    "New delta = −200 + 550 = 350, so sell 350 shares. New vega = −800 + 200 = −600. New theta = 300 − 30 = 270.",
    "Change ≈ 0 + 0 + (−600)(2) + 270(1).",
    "= −$930 (unhedged it would have been about −$2,125). The vega risk is left because shares have no vega."
   ],
   "rubric": [
    "2: options for gamma neutral",
    "3: new Greeks and shares",
    "3: −$930"
   ],
   "reading": "Hull: The Greek letters (Taylor series expansion, gamma neutral, vega)."
  }
 ]
});
