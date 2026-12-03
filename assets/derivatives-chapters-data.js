/* Original final-exam practice for Hull Ch 11, 13, 14, 15 and 19 (scope from Ansh, Nov 25 2026).
   Rewritten Dec 3 2026: Prof. Gupta said the final uses unseen conceptual questions, not textbook or
   assignment problems, so every question in Papers A, B and C now has one twist (solve backwards,
   a rule that flips, a familiar tool in a new place, or an "explain why").
   Same format as the Oct 17 midterm (5 questions × 8 points, 2 hours). Not an official exam.
   Papers D and E are in derivatives-twist-data.js. Numbers are checked in tests/chapters.test.cjs. */
const CHAPTER_FINAL = {
 "A": [
  {
   "title": "Catch a call spread that is too wide",
   "points": 8,
   "lesson": 35,
   "source": "Hull Ch 11 · Midterm style: one paragraph, one answer, hidden twist.",
   "words": "A call with a lower strike is worth more, because you pay less to buy the stock. But it cannot be worth more by more than the strike gap (in today's money), because at expiry the two payoffs never differ by more than K2 − K1.",
   "warmup": "Calls with strikes 40 and 45, r = 0. Whatever happens, the K = 40 call pays at most $5 more than the K = 45 call. So c(40) − c(45) can be at most $5.",
   "question": "A non-dividend stock trades at $60 and the continuously compounded risk-free rate is 5%. One-year European calls on the stock trade at $9.00 (strike $55) and $3.80 (strike $60). Each call is above its own no-arbitrage lower bound. Find the minimum riskless profit per share, at expiry, that a trader can lock in with these two calls and the risk-free asset.",
   "hint": "At expiry, c(55) − c(60) is between 0 and 5. So today c(55) − c(60) ≤ 5e^(−0.05). Sell the rich spread.",
   "steps": [
    "Single bounds: 60 − 55e^(−0.05) = 7.68 < 9.00 and 60 − 60e^(−0.05) = 2.93 < 3.80. Neither call alone is mispriced.",
    "The spread c(55) − c(60) pays at most 60 − 55 = 5 at expiry, so today it can cost at most 5e^(−0.05) = $4.756. Market spread = 9.00 − 3.80 = $5.20. Too wide.",
    "Sell the 55 call, buy the 60 call, invest $5.20 at 5%: worth 5.20e^(0.05) = $5.4666 in a year.",
    "Worst case (S_T ≥ 60) you pay 5 on the spread. Minimum profit = 5.4666 − 5 = $0.47 per share."
   ],
   "rubric": [
    "2: recognise single bounds hold but the spread bound fails",
    "3: correct trades",
    "3: minimum profit $0.47"
   ],
   "reading": "Hull: Properties of stock options (effect of strike, bounds). Hull's trading-strategies chapter shows the bull spread payoff."
  },
  {
   "title": "Find the volatility hidden in a one-step tree",
   "points": 8,
   "lesson": 15,
   "source": "Hull Ch 13 · Midterm style: one paragraph, one answer, hidden twist.",
   "words": "In a Cox–Ross–Rubinstein tree, u = e^(σ√Δt) and d = 1/u. A bigger σ means a wider tree and a more valuable option. So if you know the option price you can work back to σ. That σ is the tree's 'implied volatility'.",
   "warmup": "S = 100, u = 1.2, d = 1/1.2, r = 0. p = (1 − d)/(u − d) = 1/(u + 1) = 0.4545. A K = 100 call pays 20 or 0: value 0.4545 × 20 = $9.09.",
   "question": "A non-dividend stock is $100. Over the next 3 months it will either rise by a factor u or fall by a factor d = 1/u. The risk-free rate is 0. A 3-month European call with strike $100 trades at $6.00. Using this one-step tree, what should a 3-month European call with strike $105 on the same stock cost?",
   "hint": "With r = 0 and d = 1/u, p = 1/(u + 1). Use the $6.00 price to find u first.",
   "steps": [
    "With r = 0: p = (1 − d)/(u − d) = 1/(u + 1).",
    "K = 100 call: 100(u − 1)/(u + 1) = 6, so u = 1.06/0.94 = 1.1277 (σ = ln u/√0.25 = 24.0% a year) and p = 0.47.",
    "K = 105 call pays 112.77 − 105 = 7.77 in the up state, 0 in the down state.",
    "Price = 0.47 × 7.77 = $3.65."
   ],
   "rubric": [
    "2: p in terms of u",
    "3: u solved backwards from the $6 price",
    "3: K = 105 call price $3.65"
   ],
   "reading": "Hull: Binomial trees (matching volatility with u and d, risk-neutral valuation)."
  },
  {
   "title": "Why the average stock return isn't the typical return",
   "points": 8,
   "lesson": 36,
   "source": "Hull Ch 14 · Midterm style: one paragraph, one answer, hidden twist.",
   "words": "If dS = μS dt + σS dz, then Itô gives d ln S = (μ − σ²/2)dt + σ dz. So S's expected value grows at μ, but ln S (and the median price) grows only at μ − σ²/2. Volatility drags the typical outcome down.",
   "warmup": "μ = 10%, σ = 20%: ln S grows at 10% − 2% = 8% a year. After 1 year from $100, median price = 100e^(0.08) = $108.33 and expected price = 100e^(0.10) = $110.52.",
   "question": "A stock is $100 and follows geometric Brownian motion with expected return 12% a year and volatility 30% a year. What is the probability that the stock is below $100 after 10 years?",
   "hint": "G = ln S: G_S = 1/S, G_SS = −1/S², G_t = 0. After 10 years, ln S_T is normal with mean ln 100 + (μ − σ²/2) × 10 and standard deviation σ√10.",
   "steps": [
    "Itô: d ln S = (μ − σ²/2)dt + σ dz = 0.075 dt + 0.30 dz.",
    "After 10 years ln S₁₀ − ln 100 ~ N(0.75, 0.09 × 10), sd = 0.9487.",
    "P(S₁₀ < 100) = N(−0.75/0.9487) = N(−0.79) = 21.5%.",
    "Note: E[S₁₀] = 100e^(1.2) = $332 but the median is only 100e^(0.75) = $212. The volatility drag σ²/2 = 4.5% a year is why the chance of a loss is still about 1 in 5."
   ],
   "rubric": [
    "3: drift of ln S is μ − σ²/2",
    "2: distribution after 10 years",
    "3: probability 21.5%"
   ],
   "reading": "Hull: Wiener processes and Itô's lemma (the lognormal property); Black-Scholes-Merton chapter (expected return)."
  },
  {
   "title": "Find the implied volatility with only two BSM calculations",
   "points": 8,
   "lesson": 16,
   "source": "Hull Ch 15 · Midterm style: one paragraph, one answer, hidden twist.",
   "words": "Implied volatility is the σ that makes BSM equal the market price. There is no formula for it, but you can guess, see if the price is too high or low, and adjust. Vega (how much the price moves per unit of σ) tells you how far to adjust.",
   "warmup": "If a call is worth $5 at σ = 20% and its vega is 25 (dollars per 1.00 of σ), then a price of $6 needs about σ = 0.20 + 1/25 = 24%.",
   "question": "A non-dividend stock is $100 and the continuously compounded risk-free rate is 5%. A 6-month European call with strike $100 trades at $8.00. Starting from σ = 20% and taking one Newton step using vega, estimate the implied volatility of a 6-month European put with strike $100 on the same stock.",
   "hint": "Price the call at 20%, find vega = S√T·φ(d1), step σ₁ = σ₀ + (8 − model)/vega. Then think about what put-call parity says about the put.",
   "steps": [
    "At σ = 20%: d1 = 0.035/0.1414 = 0.2475, d2 = 0.1061, c = $6.89 (below $8, so implied vol > 20%).",
    "Vega = 100 × 0.7071 × φ(0.2475) = 100 × 0.7071 × 0.3869 = 27.36.",
    "σ₁ = 0.20 + (8.00 − 6.89)/27.36 = 24.06% (exact 24.05%).",
    "Put-call parity holds for every σ, so the put with the same K and T has the same implied volatility: about 24.1%. (Put price = 8.00 − 100 + 100e^(−0.025) = $5.53.)"
   ],
   "rubric": [
    "2: BSM price at 20%",
    "3: vega and Newton step",
    "3: put implied vol equals call implied vol, via parity"
   ],
   "reading": "Hull: The Black-Scholes-Merton model (implied volatilities); The Greek letters (vega)."
  },
  {
   "title": "Hedge sold puts using calls, not shares",
   "points": 8,
   "lesson": 26,
   "source": "Hull Ch 19 · Midterm style: one paragraph, one answer, hidden twist.",
   "words": "To be delta neutral you need the total delta to be 0. Normally you use shares (delta 1). Any traded instrument with a known delta works: you just need more units when its delta is smaller.",
   "warmup": "Position delta −300. A call with delta 0.6: buy 300/0.6 = 500 calls.",
   "question": "A dealer has sold 1,000 European puts with strike $50 on a non-dividend stock trading at $50 (r = 5%, σ = 25%, 6 months to expiry). The dealer cannot trade the stock, so it makes the position delta neutral using 6-month European calls with strike $55. What is the gamma of the dealer's position after the hedge?",
   "hint": "First decide whether the dealer must buy or sell the calls. Short puts have positive delta.",
   "steps": [
    "Put: d1 = 0.2298, delta = N(0.2298) − 1 = −0.4091. Short 1,000 puts: delta = +409.1.",
    "K = 55 call: d1 = −0.3093, delta = 0.3785. To offset +409.1, SELL 409.1/0.3785 = 1,081 calls.",
    "Gamma: put 0.0440, call 0.0430 (φ(d1)/(Sσ√T)).",
    "Position gamma = −1,000 × 0.0440 − 1,081 × 0.0430 = −90.5, about double the −44 before the hedge. Delta hedging with sold options adds gamma risk."
   ],
   "rubric": [
    "2: position delta",
    "3: sell (not buy) 1,081 calls",
    "3: gamma −90.5"
   ],
   "reading": "Hull: The Greek letters (delta hedging, gamma)."
  }
 ],
 "B": [
  {
   "title": "When interest rates are negative, the early-exercise rules flip",
   "points": 8,
   "lesson": 35,
   "source": "Hull Ch 11 · Midterm style: one paragraph, one answer, hidden twist.",
   "words": "The reason you never exercise an American call early (no dividends) is that paying K later is better than paying K now, since money earns interest. If r is negative, paying K later is worse, so that argument fails. The reverse happens for puts.",
   "warmup": "r = +5%, T = 1, S = 100, K = 80: call floor = 100 − 80e^(−0.05) = 23.90, above the 20 you'd get by exercising. With r positive, holding beats exercising.",
   "question": "The continuously compounded risk-free rate is −1% a year. A non-dividend stock trades at $100. A one-year American call on the stock with strike $80 is quoted at $19.50, while the matching one-year European call trades at its no-arbitrage lower bound. Find the riskless profit per call available today, and the price of the European call.",
   "hint": "With r < 0, K·e^(−rT) is larger than K. Compare each option with what you get by exercising now.",
   "steps": [
    "European lower bound: c ≥ 100 − 80e^(0.01) = $19.20, below the exercise value of $20. This only happens when r < 0.",
    "So the European call at its bound is $19.20.",
    "The American call can be exercised now for 100 − 80 = $20, so it must be worth at least $20.",
    "Buy the American call at $19.50 and exercise immediately: riskless profit $0.50 per call. With r < 0, early exercise of a call on a non-dividend stock can be optimal (paying K now is cheaper than later)."
   ],
   "rubric": [
    "2: European bound with negative rate",
    "1: European price",
    "2: American must be ≥ intrinsic",
    "3: arbitrage profit $0.50 and why"
   ],
   "reading": "Hull: Properties of stock options (early exercise of calls and puts)."
  },
  {
   "title": "An American currency call that you exercise early",
   "points": 8,
   "lesson": 15,
   "source": "Hull Ch 13 · Midterm style: one paragraph, one answer, hidden twist.",
   "words": "Holding a foreign currency earns the foreign interest rate r_f, just like a stock paying a dividend yield. So in the tree the growth factor is a = e^((r − r_f)Δt). If r_f is high, holding the currency through a call loses that interest, which can make early exercise worthwhile.",
   "warmup": "r = 2%, r_f = 8%, Δt = 0.5: a = e^(−0.03) = 0.9704. The currency is expected (risk-neutrally) to fall, because it already pays you 8%.",
   "question": "The pound is worth $1.30. Its volatility is 15% a year, the US risk-free rate is 2% and the UK risk-free rate is 8% (both continuously compounded). Using a two-step Cox–Ross–Rubinstein tree, value a one-year American call option to buy £1 for $1.25.",
   "hint": "Δt = 0.5, a = e^((r − r_f)Δt). Check early exercise at every node.",
   "steps": [
    "u = e^(0.15√0.5) = 1.1119, d = 0.8994, a = e^(−0.03) = 0.9704, p = 0.3344.",
    "Final prices 1.6072, 1.3000, 1.0515; payoffs 0.3572, 0.05, 0.",
    "Up node (1.4455): hold = e^(−0.01)(0.3344 × 0.3572 + 0.6656 × 0.05) = 0.1512, exercise = 0.1955. Exercise early. Down node: 0.0166.",
    "Today: e^(−0.01)(0.3344 × 0.1955 + 0.6656 × 0.0166) = $0.0756 (European would be $0.0610). The high UK rate acts like a dividend yield, which is why exercising the call early pays."
   ],
   "rubric": [
    "2: u, d, a, p with the currency growth factor",
    "2: final payoffs",
    "2: early exercise at the up node",
    "2: American value $0.0756"
   ],
   "reading": "Hull: Binomial trees (options on currencies; American options)."
  },
  {
   "title": "Find the power of S that has no drift",
   "points": 8,
   "lesson": 36,
   "source": "Hull Ch 14 · Midterm style: one paragraph, one answer, hidden twist.",
   "words": "For G = S^n, Itô gives dG = n[μ + (n − 1)σ²/2]G dt + nσG dz. The drift is the dt term. If you pick n to make it zero, G has no tendency to rise or fall: its expected future value equals today's value.",
   "warmup": "n = 2, μ = 5%, σ = 20%: drift rate of S² = 2(0.05 + 0.02) = 14%. So S² grows faster than twice S's growth because of the σ² term.",
   "question": "A stock price follows dS = 0.04S dt + 0.40S dz and is currently $64. For some power n ≠ 0, the variable G = Sⁿ has zero drift. Find n, and the expected value of G in 5 years.",
   "hint": "Itô: dG = n[μ + (n − 1)σ²/2]G dt + nσG dz.",
   "steps": [
    "G_S = nS^(n−1), G_SS = n(n − 1)S^(n−2). Itô: dG = n[μ + (n − 1)σ²/2]G dt + nσG dz.",
    "Zero drift: 0.04 + (n − 1)(0.08) = 0, so n = 0.5. G = √S.",
    "With no drift, E[G_T] = G₀ = √64 = 8 for every T, including 5 years.",
    "Check: E[S_T^0.5] = 8·exp(0.5(0.04 − 0.08)T + 0.25 × 0.16T/2) = 8e^0 = 8. S grows 4% a year but √S does not grow at all, because √ is concave (Jensen)."
   ],
   "rubric": [
    "3: Itô for Sⁿ",
    "3: n = 0.5",
    "2: E[G] = 8"
   ],
   "reading": "Hull: Wiener processes and Itô's lemma (Itô's lemma; end-of-chapter questions on S^n)."
  },
  {
   "title": "Build a call from two digital contracts",
   "points": 8,
   "lesson": 16,
   "source": "Hull Ch 15 · Midterm style: one paragraph, one answer, hidden twist.",
   "words": "An asset-or-nothing contract pays the share S_T if S_T > K. A cash-or-nothing contract pays a fixed amount if S_T > K. A call pays S_T − K when S_T > K, so call = asset-or-nothing − K × (cash-or-nothing paying $1). BSM's two terms are exactly these: S·N(d1) and K·e^(−rT)·N(d2).",
   "warmup": "If P(S_T > K) = 0.4 in the risk-neutral world, r = 0, a contract paying $10 when S_T > K is worth 0.4 × 10 = $4.",
   "question": "A non-dividend stock is $40, the continuously compounded risk-free rate is 6% and volatility is 35%. A 6-month contract pays S_T − 40 if S_T > 42 at expiry, and nothing otherwise. What is it worth today?",
   "hint": "Split it: an asset-or-nothing payoff (S_T if S_T > 42) minus a cash payment of 40 if S_T > 42. Use K = 42 in d1 and d2.",
   "steps": [
    "d1 = [ln(40/42) + (0.06 + 0.06125)(0.5)]/0.2475 = 0.0478, d2 = −0.1997. N(d1) = 0.5191, N(d2) = 0.4209.",
    "Asset-or-nothing (pays S_T if S_T > 42) = 40 × 0.5191 = $20.76.",
    "Cash part: 40e^(−0.03) × 0.4209 = $16.34.",
    "Value = 20.76 − 16.34 = $4.43. (An ordinary K = 42 call is $3.61; this pays $2 more whenever it pays, worth 2e^(−0.03) × 0.4209 = $0.82.)"
   ],
   "rubric": [
    "2: d1, d2 with the trigger 42",
    "2: asset-or-nothing part",
    "2: cash part",
    "2: value $4.43"
   ],
   "reading": "Hull: The Black-Scholes-Merton model (risk-neutral valuation; understanding N(d1) and N(d2)). Hull's exotic options chapter defines binary and gap options."
  },
  {
   "title": "Insure a stock portfolio by selling shares",
   "points": 8,
   "lesson": 26,
   "source": "Hull Ch 19 · Midterm style: one paragraph, one answer, hidden twist.",
   "words": "A put on your portfolio protects you from falls. If you can't buy one, you can copy it: a put has a negative delta, so holding (portfolio + put) is the same as holding less of the portfolio and more cash. As the market falls, the put's delta grows, so you sell more.",
   "warmup": "A put has delta −0.3 per unit. Holding 1,000 units plus 1,000 puts has delta 1,000 × (1 − 0.3) = 700. So keep 700 units and hold the rest in cash.",
   "question": "A fund holds $90 million in an index currently at 1,000 (90,000 units). The index has a dividend yield of 2%, volatility 20%, and r = 4%. The fund copies a one-year European put with strike 950 by selling index units and holding cash. The index then falls immediately to 950. How many additional index units must the fund sell?",
   "hint": "Put delta with a dividend yield = e^(−qT)[N(d1) − 1]. Units held in cash = |delta| × 90,000.",
   "steps": [
    "At 1,000: d1 = [ln(1000/950) + 0.04]/0.20 = 0.4565, put delta = e^(−0.02)(N(0.4565) − 1) = −0.3176. Units sold: 0.3176 × 90,000 = 28,585.",
    "At 950: d1 = 0.04/0.20 = 0.20, delta = e^(−0.02)(N(0.20) − 1) = −0.4124.",
    "Units that should now be sold: 0.4124 × 90,000 = 37,117.",
    "Additional units to sell = 37,117 − 28,585 = 8,532 (about $8.1 million). Synthetic puts sell into a falling market, which can deepen a crash."
   ],
   "rubric": [
    "3: initial delta with dividend yield",
    "3: new delta at 950",
    "2: 8,532 more units"
   ],
   "reading": "Hull: The Greek letters (portfolio insurance; creating options synthetically)."
  }
 ],
 "C": [
  {
   "title": "Which dividend makes early exercise possible?",
   "points": 8,
   "lesson": 35,
   "source": "Hull Ch 11 · Midterm style: one paragraph, one answer, hidden twist.",
   "words": "Exercising an American call just before a dividend gets you the dividend but makes you pay K early, losing the interest on K. Early exercise can only be optimal if the dividend is bigger than that lost interest: D > K(1 − e^(−r × time to the next dividend or expiry)).",
   "warmup": "K = 40, r = 6%, the next date (expiry) is 3 months after the dividend: lost interest = 40(1 − e^(−0.015)) = $0.60. A $0.50 dividend is too small; never exercise early.",
   "question": "A stock will pay a dividend D₁ in 2 months and D₂ in 5 months. An American call on the stock has strike $50 and expires in 6 months. The continuously compounded risk-free rate is 6%. Find the smallest D₁ and the smallest D₂ for which early exercise just before that dividend could be optimal. If both dividends are $0.50, when (if ever) could the call be exercised early?",
   "hint": "Compare each dividend with the interest lost by paying K early, until the next dividend date or expiry.",
   "steps": [
    "Before the 2-month dividend, the next date is 5 months: lost interest = 50(1 − e^(−0.06×0.25)) = $0.744. Need D₁ > $0.744.",
    "Before the 5-month dividend, the next date is expiry (1 month): lost interest = 50(1 − e^(−0.005)) = $0.249. Need D₂ > $0.249.",
    "$0.50 < $0.744, so never just before the first dividend.",
    "$0.50 > $0.249, so exercise just before the 5-month dividend can be optimal (if deep enough in the money)."
   ],
   "rubric": [
    "3: first threshold",
    "3: second threshold",
    "2: conclusion for $0.50 dividends"
   ],
   "reading": "Hull: Properties of stock options (early exercise with dividends). Black's approximation in the BSM chapter uses the same dates."
  },
  {
   "title": "Price a chooser option on a two-step tree",
   "points": 8,
   "lesson": 15,
   "source": "Hull Ch 13 · Midterm style: one paragraph, one answer, hidden twist.",
   "words": "A chooser option lets you decide later whether it will be a call or a put. At the decision date you will pick whichever is worth more, so at those nodes the value is max(call value, put value). Before that, you work back as usual.",
   "warmup": "At a node a call is worth $3 and a put is worth $5. A chooser deciding at that node is worth $5.",
   "question": "A non-dividend stock is $50. Each 6 months it goes up 20% or down 20%, and the continuously compounded risk-free rate is 5%. An option with strike $50 expires in one year. After 6 months, its holder must choose whether it becomes a European call or a European put. What is the option worth today?",
   "hint": "At each 6-month node the holder takes max(call, put). Then discount back one step.",
   "steps": [
    "p = (e^(0.025) − 0.8)/0.4 = 0.5633. Discount factor per step 0.9753.",
    "At 60: call = 0.9753 × 0.5633 × 22 = 12.09, put = 0.9753 × 0.4367 × 2 = 0.85. Choose the call.",
    "At 40: call = 0, put = 0.9753(0.5633 × 2 + 0.4367 × 18) = 8.77. Choose the put.",
    "Today = 0.9753(0.5633 × 12.09 + 0.4367 × 8.77) = $10.37 (less than a straddle at $10.84, more than the call or put alone)."
   ],
   "rubric": [
    "1: p",
    "2: values at the up node",
    "2: values at the down node",
    "3: chooser value $10.37"
   ],
   "reading": "Hull: Binomial trees (working backwards). Hull's exotic options chapter defines chooser options."
  },
  {
   "title": "Find the correlation from the variance of a sum",
   "points": 8,
   "lesson": 36,
   "source": "Hull Ch 14 · Midterm style: one paragraph, one answer, hidden twist.",
   "words": "If two generalized Wiener processes are correlated, their sum is still a generalized Wiener process. Drifts add. Variances add plus a cross term: var(x₁ + x₂) = var₁ + var₂ + 2ρ·sd₁·sd₂ per year.",
   "warmup": "Two independent processes with variance rates 1 and 4: sum has variance rate 5. If perfectly correlated: (1 + 2)² = 9.",
   "question": "Two divisions' cash positions (in $ millions) follow dx₁ = 2 dt + 2 dz₁ and dx₂ = 1 dt + 3 dz₂. The combined cash x₁ + x₂ is observed to have a variance rate of 16 per year, and today it is 5. What is the probability that the combined cash is negative after 2 years?",
   "hint": "Variance rate of a sum = 2² + 3² + 2ρ(2)(3). You don't need ρ itself to answer, but find it as a check.",
   "steps": [
    "16 = 4 + 9 + 12ρ gives ρ = 0.25 (the hidden correlation).",
    "Drift of the total = 2 + 1 = 3 a year.",
    "After 2 years: mean 5 + 6 = 11, variance 16 × 2 = 32, sd 5.657.",
    "P = N(−11/5.657) = N(−1.944) = 2.6%."
   ],
   "rubric": [
    "2: correlation from the variance",
    "2: combined drift",
    "2: mean and variance after 2 years",
    "2: probability 2.6%"
   ],
   "reading": "Hull: Wiener processes and Itô's lemma (correlated processes; generalized Wiener process)."
  },
  {
   "title": "The company moves its dividend date: who gains?",
   "points": 8,
   "lesson": 16,
   "source": "Hull Ch 15 · Midterm style: one paragraph, one answer, hidden twist.",
   "words": "In BSM with a known dividend, you subtract the present value of dividends paid before expiry from S. A dividend paid after expiry does not count: the option is gone by then.",
   "warmup": "S = 50, a $2 dividend at 3 months, r = 5%: PV = 2e^(−0.0125) = 1.975, so price options with S = 48.02.",
   "question": "A stock is $50, r = 5% and σ = 30%. A $2.00 dividend was due in 3 months, but the company has just moved it to 7 months from now. The stock price stays at $50. By how much does the price of a 6-month European call with strike $50 change?",
   "hint": "Only dividends paid before expiry are subtracted from S in BSM.",
   "steps": [
    "Before: S* = 50 − 2e^(−0.0125) = 48.0248. BSM call = $3.73.",
    "After: the dividend is paid after expiry, so S* = 50. BSM call = $4.82.",
    "Change = +$1.09. (The put falls by $0.89, from $4.47 to $3.58.)",
    "Reason: the stock no longer drops by $2 on an ex-date during the option's life, which helps calls and hurts puts."
   ],
   "rubric": [
    "3: call with the dividend",
    "3: call without it",
    "2: change +$1.09"
   ],
   "reading": "Hull: The Black-Scholes-Merton model (dividends)."
  },
  {
   "title": "Get theta from the Black-Scholes equation, not the theta formula",
   "points": 8,
   "lesson": 26,
   "source": "Hull Ch 19 · Midterm style: one paragraph, one answer, hidden twist.",
   "words": "Every derivative on a non-dividend stock satisfies Θ + rSΔ + ½σ²S²Γ = rΠ. If you know the price Π, delta and gamma, this one equation gives theta. Rho is the change in value when r changes.",
   "warmup": "Π = 10, Δ = 0.5, Γ = 0.02, S = 100, r = 5%, σ = 20%: Θ = 0.5 − 2.5 − ½ × 0.04 × 10,000 × 0.02 = −6.0 per year.",
   "question": "A non-dividend stock is $100, r = 5% and σ = 20%. A one-year European call with strike $100 costs $10.45, has delta 0.6368 and gamma 0.01876. Without using the theta formula, find the call's theta per calendar day.",
   "hint": "Every derivative satisfies Θ + rSΔ + ½σ²S²Γ = rΠ.",
   "steps": [
    "Θ = rΠ − rSΔ − ½σ²S²Γ.",
    "= 0.05 × 10.45 − 0.05 × 100 × 0.6368 − ½ × 0.04 × 10,000 × 0.01876 = 0.523 − 3.184 − 3.752.",
    "Θ = −6.41 per year (matches Hull's theta formula).",
    "Per calendar day: −6.41/365 = −0.0176."
   ],
   "rubric": [
    "3: the BSM equation rearranged",
    "3: −6.41 per year",
    "2: per-day theta"
   ],
   "reading": "Hull: The Greek letters (theta, the relation between delta, theta and gamma, rho)."
  }
 ]
};
