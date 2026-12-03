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
   "source": "Hull Ch 11 · Twist: each call on its own looks fine. The arbitrage is in the gap between two strikes.",
   "words": "A call with a lower strike is worth more, because you pay less to buy the stock. But it cannot be worth more by more than the strike gap (in today's money), because at expiry the two payoffs never differ by more than K2 − K1.",
   "warmup": "Calls with strikes 40 and 45, r = 0. Whatever happens, the K = 40 call pays at most $5 more than the K = 45 call. So c(40) − c(45) can be at most $5.",
   "question": "A non-dividend stock is $60 and r = 5% (continuous). One-year European calls trade at $9.00 (strike $55) and $3.80 (strike $60). (a) Check each call against its own lower bound S − K·e^(−rT). (b) Show that the pair breaks a no-arbitrage rule. (c) Set up the arbitrage and find the smallest profit at expiry. (d) If both calls were American, would the trade still be safe? What do you do if the call you sold is exercised early?",
   "hint": "At expiry, c(55) − c(60) is between 0 and 5. So today c(55) − c(60) ≤ 5e^(−0.05). Sell the rich spread.",
   "steps": [
    "(a) Bounds: 60 − 55e^(−0.05) = 7.68 and 60 − 60e^(−0.05) = 2.93. Both quotes are above their bounds, so neither call on its own is mispriced.",
    "(b) Payoff of c(55) − c(60) at expiry is 0 if S_T ≤ 55, S_T − 55 if 55 < S_T < 60, and 5 if S_T ≥ 60. It is never above 5, so today it must cost at most 5e^(−0.05) = $4.756. The market spread is 9.00 − 3.80 = $5.20. Too wide.",
    "(c) Sell the 55 call (+9.00), buy the 60 call (−3.80), invest the $5.20 for one year: 5.20e^(0.05) = $5.4666.",
    "At expiry the worst case is S_T ≥ 60, when you lose 5 on the spread. Smallest profit = 5.4666 − 5 = $0.47. If S_T ≤ 55 you keep the whole $5.47.",
    "(d) Still safe. If the 55 call is exercised against you early, exercise your 60 call at the same time: you pay out at most 60 − 55 = $5 and you already hold more than $5.20 in cash. For American calls the rule is C(55) − C(60) ≤ 5, and $5.20 breaks it too."
   ],
   "rubric": [
    "1: single-option bounds checked",
    "2: spread bound with the payoff argument",
    "3: arbitrage trades and minimum profit",
    "2: American case and early-exercise response"
   ],
   "reading": "Hull: Properties of stock options (effect of strike, bounds). Hull's trading-strategies chapter shows the bull spread payoff."
  },
  {
   "title": "Find the volatility hidden in a one-step tree",
   "points": 8,
   "lesson": 15,
   "source": "Hull Ch 13 · Twist: the option price is given; you solve for the tree's step size u and then the volatility.",
   "words": "In a Cox–Ross–Rubinstein tree, u = e^(σ√Δt) and d = 1/u. A bigger σ means a wider tree and a more valuable option. So if you know the option price you can work back to σ. That σ is the tree's 'implied volatility'.",
   "warmup": "S = 100, u = 1.2, d = 1/1.2, r = 0. p = (1 − d)/(u − d) = 1/(u + 1) = 0.4545. A K = 100 call pays 20 or 0: value 0.4545 × 20 = $9.09.",
   "question": "A non-dividend stock is $100. A one-step, 3-month tree uses u and d = 1/u. The interest rate is 0. A 3-month European call with strike $100 trades at $6.00. (a) Show that p = 1/(u + 1) in this tree. (b) Find u, and the annual volatility σ it implies. (c) Value a 3-month put with strike $100 and a 3-month call with strike $105 on the same tree. (d) A trader says 'the K = 105 call is worth more if the stock is more likely to go up'. Explain what is right and wrong in that statement.",
   "hint": "With r = 0, p = (1 − d)/(u − d). Put d = 1/u and simplify. The call is p × 100(u − 1). Set equal to 6 and solve for u.",
   "steps": [
    "(a) p = (1 − 1/u)/(u − 1/u) = [(u − 1)/u]/[(u² − 1)/u] = 1/(u + 1).",
    "(b) Call = 100(u − 1)/(u + 1) = 6, so u − 1 = 0.06u + 0.06 and u = 1.06/0.94 = 1.1277. d = 0.8868, p = 0.47.",
    "σ = ln u/√Δt = ln(1.1277)/0.5 = 24.0% a year.",
    "(c) Put K = 100: with r = 0 parity gives p = c = $6.00 (check: 0.53 × 11.32 = 6.00). Call K = 105: up price 112.77, payoff 7.77, value 0.47 × 7.77 = $3.65.",
    "(d) Right that the price depends on how far the stock can move (σ, so u). Wrong that it depends on the real chance of going up. The 0.47 is not anyone's belief. It comes from no-arbitrage, and real-world beliefs are already in the $100 stock price."
   ],
   "rubric": [
    "1: p = 1/(u + 1) shown",
    "3: u and σ solved backwards",
    "2: put and second call valued",
    "2: real vs risk-neutral probability explained"
   ],
   "reading": "Hull: Binomial trees (matching volatility with u and d, risk-neutral valuation)."
  },
  {
   "title": "Why the average stock return isn't the typical return",
   "points": 8,
   "lesson": 36,
   "source": "Hull Ch 14 · Twist: two different 'growth rates' of the same stock, and you must say which number answers which question.",
   "words": "If dS = μS dt + σS dz, then Itô gives d ln S = (μ − σ²/2)dt + σ dz. So S's expected value grows at μ, but ln S (and the median price) grows only at μ − σ²/2. Volatility drags the typical outcome down.",
   "warmup": "μ = 10%, σ = 20%: ln S grows at 10% − 2% = 8% a year. After 1 year from $100, median price = 100e^(0.08) = $108.33 and expected price = 100e^(0.10) = $110.52.",
   "question": "A stock is $100 and follows dS = 0.12S dt + 0.30S dz. (a) Use Itô's lemma to find the process for ln S. (b) Find the expected price and the median price after 10 years. (c) What is the probability that after 10 years the stock is below today's $100? (d) A fund says 'the stock returns 12% a year on average, so after 10 years you will almost surely have more than you started with.' Explain what is wrong, using your numbers.",
   "hint": "G = ln S: G_S = 1/S, G_SS = −1/S², G_t = 0. After 10 years, ln S_T is normal with mean ln 100 + (μ − σ²/2) × 10 and standard deviation σ√10.",
   "steps": [
    "(a) dG = (μ − σ²/2)dt + σ dz = (0.12 − 0.045)dt + 0.30 dz = 0.075 dt + 0.30 dz.",
    "(b) Expected price = 100e^(0.12×10) = $332.01. Median price = 100e^(0.075×10) = $211.70.",
    "(c) ln S₁₀ − ln 100 ~ N(0.75, 0.30² × 10), standard deviation 0.9487. P(S₁₀ < 100) = N(−0.75/0.9487) = N(−0.79) = 21.5%.",
    "(d) The 12% is the growth of the average outcome, which is pulled up by a few huge winners. Half of all outcomes are below $211.70, and there is still about a 1 in 5 chance of ending below $100. With σ = 30% the volatility drag σ²/2 = 4.5% a year is large."
   ],
   "rubric": [
    "2: Itô process for ln S",
    "2: expected vs median price",
    "2: probability of a loss",
    "2: explanation of the volatility drag"
   ],
   "reading": "Hull: Wiener processes and Itô's lemma (the lognormal property); Black-Scholes-Merton chapter (expected return)."
  },
  {
   "title": "Find the implied volatility with only two BSM calculations",
   "points": 8,
   "lesson": 16,
   "source": "Hull Ch 15 · Twist: BSM normally gives a price from σ. Here the price is given and you must find σ by hand.",
   "words": "Implied volatility is the σ that makes BSM equal the market price. There is no formula for it, but you can guess, see if the price is too high or low, and adjust. Vega (how much the price moves per unit of σ) tells you how far to adjust.",
   "warmup": "If a call is worth $5 at σ = 20% and its vega is 25 (dollars per 1.00 of σ), then a price of $6 needs about σ = 0.20 + 1/25 = 24%.",
   "question": "A non-dividend stock is $100, r = 5% and a 6-month European call with strike $100 trades at $8.00. (a) Price the call by BSM at σ = 20%. Is the implied volatility above or below 20%? (b) Compute vega at σ = 20% and use one Newton step to estimate the implied volatility. (c) Check your estimate with BSM. (d) What is the implied volatility of the 6-month put with strike $100, and why don't you need to calculate it?",
   "hint": "Vega = S√T·φ(d1) where φ(x) = e^(−x²/2)/√(2π). Newton: σ₁ = σ₀ + (market − model)/vega.",
   "steps": [
    "(a) At σ = 0.20: d1 = [0 + (0.05 + 0.02)(0.5)]/0.1414 = 0.2475, d2 = 0.1061. c = 100N(0.2475) − 100e^(−0.025)N(0.1061) = $6.89. That is below $8, so the implied volatility is above 20%.",
    "(b) φ(0.2475) = 0.3869. Vega = 100 × 0.7071 × 0.3869 = 27.36. σ₁ = 0.20 + (8.00 − 6.89)/27.36 = 0.2406, about 24.1%.",
    "(c) BSM at σ = 24.06%: c = $8.00. The estimate is right to two decimals (exact implied volatility 24.05%).",
    "(d) Also 24.05%. Put-call parity, c − p = S − K·e^(−rT), holds for any σ and doesn't involve σ. So the σ that fits the call also fits the matching put (put price = 8.00 − 100 + 100e^(−0.025) = $5.53). If the call and put showed different implied vols, parity would be broken."
   ],
   "rubric": [
    "2: BSM price at 20% and direction",
    "3: vega and Newton step",
    "1: check",
    "2: put implied vol from parity"
   ],
   "reading": "Hull: The Black-Scholes-Merton model (implied volatilities); The Greek letters (vega)."
  },
  {
   "title": "Hedge sold puts using calls, not shares",
   "points": 8,
   "lesson": 26,
   "source": "Hull Ch 19 · Twist: the hedge instrument is another option, so you match deltas, then see what happens to gamma.",
   "words": "To be delta neutral you need the total delta to be 0. Normally you use shares (delta 1). Any traded instrument with a known delta works: you just need more units when its delta is smaller.",
   "warmup": "Position delta −300. A call with delta 0.6: buy 300/0.6 = 500 calls.",
   "question": "A dealer has sold 1,000 European puts with strike $50 on a non-dividend stock at $50. r = 5%, σ = 25%, T = 6 months. The dealer cannot short or buy the stock but can trade 6-month calls with strike $55. (a) Find the delta of one put and of the dealer's position. (b) How many K = 55 calls make the position delta neutral? (c) Find the gamma of the position before and after the hedge. (d) Is the hedged position safer than a share hedge would be? Explain using gamma.",
   "hint": "Put delta = N(d1) − 1. Call delta = N(d1) at K = 55. Gamma = φ(d1)/(Sσ√T) for both.",
   "steps": [
    "(a) Put: d1 = [0 + (0.05 + 0.03125)(0.5)]/0.1768 = 0.2298, delta = N(0.2298) − 1 = −0.4091. Short 1,000 puts: delta = +409.1.",
    "(b) K = 55 call: d1 = [ln(50/55) + 0.040625]/0.1768 = −0.3093, delta = 0.3785. To get −409.1 you sell, not buy: you need negative delta, so sell 409.1/0.3785 = 1,081 calls.",
    "Check of direction: the short puts gain when the stock rises (delta +409), so you need something that loses when the stock rises: short calls.",
    "(c) Gamma of one put = φ(0.2298)/(50 × 0.25 × 0.7071) = 0.0440; of one K = 55 call = 0.0430. Before: −1,000 × 0.0440 = −44.0. After selling 1,081 calls: −44.0 − 46.5 = −90.5.",
    "(d) Worse for gamma. Short puts and short calls are both short gamma, so the hedged book now has about double the gamma risk. A share hedge (gamma 0) would leave −44. To cut gamma you would need to buy options, not sell them."
   ],
   "rubric": [
    "2: put delta and position delta",
    "2: number of calls with the correct direction",
    "2: gamma before and after",
    "2: comparison with the share hedge"
   ],
   "reading": "Hull: The Greek letters (delta hedging, gamma)."
  }
 ],
 "B": [
  {
   "title": "When interest rates are negative, the early-exercise rules flip",
   "points": 8,
   "lesson": 35,
   "source": "Hull Ch 11 · Twist: the usual rule 'never exercise an American call on a non-dividend stock early' depends on r > 0. Change the sign and see what breaks.",
   "words": "The reason you never exercise an American call early (no dividends) is that paying K later is better than paying K now, since money earns interest. If r is negative, paying K later is worse, so that argument fails. The reverse happens for puts.",
   "warmup": "r = +5%, T = 1, S = 100, K = 80: call floor = 100 − 80e^(−0.05) = 23.90, above the 20 you'd get by exercising. With r positive, holding beats exercising.",
   "question": "A non-dividend stock is $100. The continuously compounded rate is −1% (negative). Options expire in 1 year. (a) Find the lower bound for a European call with strike $80 and compare it with the exercise value. (b) An American call with strike $80 trades at $19.50. Is there an arbitrage? (c) Find the lower bound for a European put with strike $110 and compare it with the exercise value. (d) Explain, in two or three lines, which early-exercise rule from the chapter flips when r < 0, and why.",
   "hint": "Use the same formulas: c ≥ S − K·e^(−rT), p ≥ K·e^(−rT) − S. With r = −0.01, e^(−rT) = e^(0.01) > 1.",
   "steps": [
    "(a) c ≥ 100 − 80e^(0.01) = 100 − 80.80 = $19.20. Exercise value is 100 − 80 = $20. So the European call can be worth less than exercising, which never happens when r > 0.",
    "(b) Yes. An American call can be exercised now for $20, so it must be worth at least $20. Buy it for $19.50, exercise, and sell the share: +$0.50 today with no risk.",
    "(c) p ≥ 110e^(0.01) − 100 = $11.11. Exercise value is 110 − 100 = $10. The put's floor is above its exercise value.",
    "(d) With r > 0: never exercise a non-dividend American call early, but early exercise of a deep American put can be optimal. With r < 0 this swaps: receiving K later (put) is better than now, so you never exercise the put early, while paying K now rather than later (call) can be worth it, so early exercise of the call can be optimal."
   ],
   "rubric": [
    "2: call bound vs exercise value",
    "2: arbitrage on the American call",
    "2: put bound vs exercise value",
    "2: explanation of which rule flips"
   ],
   "reading": "Hull: Properties of stock options (early exercise of calls and puts)."
  },
  {
   "title": "An American currency call that you exercise early",
   "points": 8,
   "lesson": 15,
   "source": "Hull Ch 13 · Twist: a call with no dividends in sight is exercised early, because a currency behaves like a stock with a dividend yield.",
   "words": "Holding a foreign currency earns the foreign interest rate r_f, just like a stock paying a dividend yield. So in the tree the growth factor is a = e^((r − r_f)Δt). If r_f is high, holding the currency through a call loses that interest, which can make early exercise worthwhile.",
   "warmup": "r = 2%, r_f = 8%, Δt = 0.5: a = e^(−0.03) = 0.9704. The currency is expected (risk-neutrally) to fall, because it already pays you 8%.",
   "question": "The pound is worth $1.30. Volatility is 15%, the US rate is 2% and the UK rate is 8% (both continuous). Use a two-step CRR tree (1 year, Δt = 0.5) for a 1-year call on £1 with strike $1.25. (a) Find u, d, a and p. (b) Value the European call. (c) Value the American call and say where early exercise happens. (d) Explain why early exercise of a call can be optimal here, and say what this means for the 'never exercise a call early' rule.",
   "hint": "u = e^(0.15√0.5), d = 1/u, a = e^((0.02 − 0.08)(0.5)). At each node compare holding with S − 1.25.",
   "steps": [
    "(a) u = e^(0.1061) = 1.1119, d = 0.8994, a = e^(−0.03) = 0.9704, p = (0.9704 − 0.8994)/(1.1119 − 0.8994) = 0.3344.",
    "Prices: after 6 months 1.4455 or 1.1692; at 1 year 1.6072, 1.3000 or 1.0515. Call payoffs: 0.3572, 0.0500, 0.",
    "(b) European: up node e^(−0.01)(0.3344 × 0.3572 + 0.6656 × 0.05) = 0.1512; down node e^(−0.01)(0.3344 × 0.05) = 0.0166; today e^(−0.01)(0.3344 × 0.1512 + 0.6656 × 0.0166) = $0.0610.",
    "(c) American: at the up node exercising gives 1.4455 − 1.25 = 0.1955 > 0.1512, so exercise early. Today: e^(−0.01)(0.3344 × 0.1955 + 0.6656 × 0.0166) = $0.0756, above 1.30 − 1.25 = 0.05, so hold today. American call = $0.0756.",
    "(d) Exercising early swaps $1.25 for £1 that then earns 8% instead of 2%. When the call is deep in the money that extra interest beats the time value you give up. The 'never exercise a call early' rule is only for assets that pay nothing; a currency always pays r_f."
   ],
   "rubric": [
    "2: u, d, a and p with the currency growth factor",
    "2: European value",
    "2: American value and early-exercise node",
    "2: reason, linked to dividends"
   ],
   "reading": "Hull: Binomial trees (options on currencies; American options)."
  },
  {
   "title": "Find the power of S that has no drift",
   "points": 8,
   "lesson": 36,
   "source": "Hull Ch 14 · Twist: you use Itô's lemma in reverse: choose the function so that its drift is zero.",
   "words": "For G = S^n, Itô gives dG = n[μ + (n − 1)σ²/2]G dt + nσG dz. The drift is the dt term. If you pick n to make it zero, G has no tendency to rise or fall: its expected future value equals today's value.",
   "warmup": "n = 2, μ = 5%, σ = 20%: drift rate of S² = 2(0.05 + 0.02) = 14%. So S² grows faster than twice S's growth because of the σ² term.",
   "question": "A stock follows dS = 0.04S dt + 0.40S dz. (a) Use Itô's lemma to find the process for G = S^n. (b) Find the value of n (other than 0) for which G has zero drift, and give G's volatility. (c) With S₀ = 64, what is E[G_T] for that n, for any T? Check your answer using E[S_T^n] = S₀^n·exp(n(μ − σ²/2)T + n²σ²T/2). (d) S itself is expected to grow 4% a year, but this function of S is not expected to grow at all. Explain why, in plain words.",
   "hint": "G_S = nS^(n−1), G_SS = n(n − 1)S^(n−2). Set μ + (n − 1)σ²/2 = 0.",
   "steps": [
    "(a) dG = [nS^(n−1)·μS + ½n(n − 1)S^(n−2)σ²S²]dt + nS^(n−1)σS dz = n[μ + (n − 1)σ²/2]G dt + nσG dz.",
    "(b) Zero drift when 0.04 + (n − 1)(0.08) = 0, so n − 1 = −0.5 and n = 0.5. G = √S, with volatility nσ = 0.5 × 0.40 = 20%.",
    "(c) E[√S_T] = √64 = 8 for every T. Check: exponent = 0.5(0.04 − 0.08)T + 0.25 × 0.16T/2 = −0.02T + 0.02T = 0, so E[S_T^0.5] = 8e^0 = 8.",
    "(d) The square root is curved downward (concave). Big rises in S add less to √S than equal falls take away. With 40% volatility that loss from curvature exactly cancels S's 4% growth. This is Jensen's inequality: E[√S] < √E[S]."
   ],
   "rubric": [
    "3: Itô process for S^n",
    "2: n and volatility",
    "1: expected value check",
    "2: concavity explanation"
   ],
   "reading": "Hull: Wiener processes and Itô's lemma (Itô's lemma; end-of-chapter questions on S^n)."
  },
  {
   "title": "Build a call from two digital contracts",
   "points": 8,
   "lesson": 16,
   "source": "Hull Ch 15 · Twist: you take BSM apart into two simpler contracts, then use the pieces to price a payoff you have not seen.",
   "words": "An asset-or-nothing contract pays the share S_T if S_T > K. A cash-or-nothing contract pays a fixed amount if S_T > K. A call pays S_T − K when S_T > K, so call = asset-or-nothing − K × (cash-or-nothing paying $1). BSM's two terms are exactly these: S·N(d1) and K·e^(−rT)·N(d2).",
   "warmup": "If P(S_T > K) = 0.4 in the risk-neutral world, r = 0, a contract paying $10 when S_T > K is worth 0.4 × 10 = $4.",
   "question": "A non-dividend stock is $40, r = 6%, σ = 35%, T = 6 months, K = $42. (a) Price an asset-or-nothing call (pays S_T if S_T > 42). (b) Price a cash-or-nothing call that pays $42 if S_T > 42. (c) Show that (a) − (b) is the BSM call price. (d) A 'gap' call pays S_T − 40 if S_T > 42 (it is triggered at 42 but pays relative to 40). Price it, and explain why it is worth more than the ordinary K = 42 call.",
   "hint": "Asset-or-nothing = S·N(d1). Cash-or-nothing paying Q = Q·e^(−rT)·N(d2). For the gap call, use the trigger 42 in d1 and d2 but subtract 40·e^(−rT)·N(d2).",
   "steps": [
    "d1 = [ln(40/42) + (0.06 + 0.06125)(0.5)]/(0.35 × 0.7071) = 0.0478, d2 = 0.0478 − 0.2475 = −0.1997. N(d1) = 0.5191, N(d2) = 0.4209.",
    "(a) Asset-or-nothing = 40 × 0.5191 = $20.76.",
    "(b) Cash-or-nothing = 42e^(−0.03) × 0.4209 = $17.15.",
    "(c) 20.76 − 17.15 = $3.61, which is exactly c = S·N(d1) − K·e^(−rT)·N(d2) from BSM.",
    "(d) Gap call = 20.76 − 40e^(−0.03) × 0.4209 = $4.43. Whenever it pays, it pays $2 more than the K = 42 call (S_T − 40 instead of S_T − 42). Extra value = 2e^(−0.03) × 0.4209 = $0.82 = 4.43 − 3.61."
   ],
   "rubric": [
    "1: d1, d2 and their N values",
    "2: asset-or-nothing value",
    "2: cash-or-nothing value and the identity with BSM",
    "3: gap call price and reasoning"
   ],
   "reading": "Hull: The Black-Scholes-Merton model (risk-neutral valuation; understanding N(d1) and N(d2)). Hull's exotic options chapter defines binary and gap options."
  },
  {
   "title": "Insure a stock portfolio by selling shares",
   "points": 8,
   "lesson": 26,
   "source": "Hull Ch 19 · Twist: nobody sells the put you want, so you build it yourself from its delta, and then the market moves.",
   "words": "A put on your portfolio protects you from falls. If you can't buy one, you can copy it: a put has a negative delta, so holding (portfolio + put) is the same as holding less of the portfolio and more cash. As the market falls, the put's delta grows, so you sell more.",
   "warmup": "A put has delta −0.3 per unit. Holding 1,000 units plus 1,000 puts has delta 1,000 × (1 − 0.3) = 700. So keep 700 units and hold the rest in cash.",
   "question": "A fund holds $90 million in an index at 1,000 (so 90,000 units). The index pays a 2% dividend yield, r = 4%, σ = 20%. The fund wants a floor at 950 in one year. (a) Find the delta of a 1-year European put on the index with strike 950. (b) What share of the portfolio (and how many dollars) should be sold today to copy the put? (c) What would buying 90,000 real puts cost? (d) The index falls to 950 straight away. What is the new put delta, and how many more units must be sold? Why does this strategy make crashes worse for the market?",
   "hint": "With a dividend yield q: d1 = [ln(S/K) + (r − q + σ²/2)T]/(σ√T), put delta = e^(−qT)[N(d1) − 1].",
   "steps": [
    "(a) d1 = [ln(1000/950) + (0.04 − 0.02 + 0.02)(1)]/0.20 = 0.4565. Put delta = e^(−0.02)(N(0.4565) − 1) = −0.3176.",
    "(b) Sell 31.76% of the portfolio: 0.3176 × 90,000 = 28,585 units, about $28.6 million, and put it in cash.",
    "(c) Put price = 950e^(−0.04)N(−d2) − 1000e^(−0.02)N(−d1) = 46.39 per unit. 90,000 puts cost $4.18 million.",
    "(d) At 950: d1 = (0 + 0.04)/0.20 = 0.20, delta = e^(−0.02)(N(0.20) − 1) = −0.4124. Units to have sold = 0.4124 × 90,000 = 37,117, so sell 8,532 more units (about $8.1 million at 950).",
    "Copying a put means selling after prices fall. If many funds do this at once, their selling pushes prices down further, which triggers more selling. This feedback is one explanation of the October 1987 crash."
   ],
   "rubric": [
    "2: put delta with the dividend yield",
    "2: amount to sell today",
    "1: cost of buying real puts",
    "3: rebalancing after the fall and the crash feedback"
   ],
   "reading": "Hull: The Greek letters (portfolio insurance; creating options synthetically)."
  }
 ],
 "C": [
  {
   "title": "Which dividend makes early exercise possible?",
   "points": 8,
   "lesson": 35,
   "source": "Hull Ch 11 · Twist: instead of checking a given dividend, you solve for the smallest dividend that makes early exercise worth considering, with two dividend dates.",
   "words": "Exercising an American call just before a dividend gets you the dividend but makes you pay K early, losing the interest on K. Early exercise can only be optimal if the dividend is bigger than that lost interest: D > K(1 − e^(−r × time to the next dividend or expiry)).",
   "warmup": "K = 40, r = 6%, the next date (expiry) is 3 months after the dividend: lost interest = 40(1 − e^(−0.015)) = $0.60. A $0.50 dividend is too small; never exercise early.",
   "question": "A stock pays dividends in 2 months and in 5 months. An American call on it has strike $50 and expires in 6 months. r = 6%. (a) Find the smallest first dividend that could make exercise just before the 2-month date optimal. (b) Find the smallest second dividend that could make exercise just before the 5-month date optimal. (c) Both dividends are actually $0.50. When, if ever, might the call be exercised early? (d) Would these dividends make early exercise of an American put on the same stock more or less likely? Explain.",
   "hint": "After the first dividend, the next date is the second dividend (3 months later). After the second dividend, the next date is expiry (1 month later).",
   "steps": [
    "(a) Lost interest by paying K at 2 months instead of 5 months = 50(1 − e^(−0.06×0.25)) = $0.744. The first dividend must be above $0.744.",
    "(b) Lost interest from 5 months to 6 months = 50(1 − e^(−0.06/12)) = $0.249. The second dividend must be above $0.249.",
    "(c) $0.50 < $0.744, so never exercise before the first dividend. $0.50 > $0.249, so exercise just before the 5-month dividend can be optimal if the call is deep enough in the money. It is a necessary condition, not a guarantee.",
    "(d) Less likely. A dividend makes the stock drop, which helps a put holder. Exercising the put before the dividend would give up that drop, so the put holder prefers to wait until after the dividend."
   ],
   "rubric": [
    "2: first-dividend threshold",
    "2: second-dividend threshold",
    "2: conclusion for $0.50 dividends",
    "2: effect on the put"
   ],
   "reading": "Hull: Properties of stock options (early exercise with dividends). Black's approximation in the BSM chapter uses the same dates."
  },
  {
   "title": "Price a chooser option on a two-step tree",
   "points": 8,
   "lesson": 15,
   "source": "Hull Ch 13 · Twist: the holder makes a decision half-way through the tree, so the value at the middle nodes is the better of two different options.",
   "words": "A chooser option lets you decide later whether it will be a call or a put. At the decision date you will pick whichever is worth more, so at those nodes the value is max(call value, put value). Before that, you work back as usual.",
   "warmup": "At a node a call is worth $3 and a put is worth $5. A chooser deciding at that node is worth $5.",
   "question": "A non-dividend stock is $50. Each 6-month step it moves up 20% or down 20%. r = 5% (continuous). A chooser option with strike $50 expires in 1 year. After 6 months the holder must say whether it is a European call or a European put. (a) Find p. (b) Value the call and the put at both 6-month nodes. (c) Value the chooser today. (d) A straddle (one call plus one put, K = 50, 1 year) is worth $10.84 on this tree. Explain why the chooser is worth less than the straddle but more than either option alone.",
   "hint": "p = (e^(0.025) − 0.8)/(1.2 − 0.8). At the up node (60) and the down node (40), find c and p one step from expiry, take the larger, then discount back.",
   "steps": [
    "(a) p = (1.0253 − 0.8)/0.4 = 0.5633. Discount per step e^(−0.025) = 0.9753.",
    "(b) Up node S = 60: final prices 72 or 48. Call = 0.9753 × 0.5633 × 22 = 12.09. Put = 0.9753 × 0.4367 × 2 = 0.85.",
    "Down node S = 40: final prices 48 or 32. Call = 0 (both below 50). Put = 0.9753(0.5633 × 2 + 0.4367 × 18) = 8.77.",
    "(c) Holder picks the call at 60 (12.09) and the put at 40 (8.77). Chooser = 0.9753(0.5633 × 12.09 + 0.4367 × 8.77) = $10.37.",
    "(d) The straddle pays on both sides at expiry; the chooser gives up one side at 6 months. Then the stock can still cross 50 (from 60 to 48, or from 40 to 48), where the straddle still pays and the chooser does not. But the chooser is worth more than a call or put alone because it keeps the better one in every state."
   ],
   "rubric": [
    "1: risk-neutral p",
    "3: call and put at both middle nodes",
    "2: chooser value",
    "2: comparison with the straddle and single options"
   ],
   "reading": "Hull: Binomial trees (working backwards). Hull's exotic options chapter defines chooser options."
  },
  {
   "title": "Find the correlation from the variance of a sum",
   "points": 8,
   "lesson": 36,
   "source": "Hull Ch 14 · Twist: two Wiener processes, and the missing number is the correlation, found backwards from the combined variance.",
   "words": "If two generalized Wiener processes are correlated, their sum is still a generalized Wiener process. Drifts add. Variances add plus a cross term: var(x₁ + x₂) = var₁ + var₂ + 2ρ·sd₁·sd₂ per year.",
   "warmup": "Two independent processes with variance rates 1 and 4: sum has variance rate 5. If perfectly correlated: (1 + 2)² = 9.",
   "question": "Two divisions' cash flows (in $ millions) follow dx₁ = 2 dt + 2 dz₁ and dx₂ = 1 dt + 3 dz₂. The total x₁ + x₂ has a variance rate of 16 per year. (a) Find the correlation ρ between dz₁ and dz₂. (b) The total starts at 5. What is the probability it is negative after 2 years? (c) What would the variance rate of the total be if ρ = −1? What does that tell you? (d) Find the drift and variance rate of the difference x₁ − x₂.",
   "hint": "16 = 2² + 3² + 2ρ(2)(3). For the difference, the cross term changes sign.",
   "steps": [
    "(a) 16 = 4 + 9 + 12ρ, so ρ = 0.25.",
    "(b) Drift of total = 3 a year. After 2 years: mean 5 + 6 = 11, variance 16 × 2 = 32, sd 5.657. P = N(−11/5.657) = N(−1.944) = 2.6%.",
    "(c) ρ = −1: variance rate = 4 + 9 − 12 = 1. The two divisions' shocks mostly cancel. This is diversification: combining negatively correlated risks can almost remove the risk.",
    "(d) Drift = 2 − 1 = 1. Variance rate = 4 + 9 − 2 × 0.25 × 6 = 10."
   ],
   "rubric": [
    "2: correlation solved backwards",
    "3: probability using the combined process",
    "1: perfect negative correlation",
    "2: drift and variance of the difference"
   ],
   "reading": "Hull: Wiener processes and Itô's lemma (correlated processes; generalized Wiener process)."
  },
  {
   "title": "The company moves its dividend date: who gains?",
   "points": 8,
   "lesson": 16,
   "source": "Hull Ch 15 · Twist: the dividend amount stays the same, but its date moves past expiry, and you must say which option holders win or lose.",
   "words": "In BSM with a known dividend, you subtract the present value of dividends paid before expiry from S. A dividend paid after expiry does not count: the option is gone by then.",
   "warmup": "S = 50, a $2 dividend at 3 months, r = 5%: PV = 2e^(−0.0125) = 1.975, so price options with S = 48.02.",
   "question": "A stock is $50, r = 5%, σ = 30%. A $2.00 dividend was due in 3 months. 6-month European options with strike $50 trade. (a) Price the call and the put with the dividend in 3 months. (b) The company announces the dividend will instead be paid in 7 months. Price the call and the put again (assume S stays at $50). (c) By how much does each option change, and why do they move in opposite directions? (d) Check that both sets of prices satisfy put-call parity with dividends.",
   "hint": "(a) uses S − PV(D) = 50 − 2e^(−0.05×0.25). In (b) the dividend is after expiry, so use S = 50.",
   "steps": [
    "(a) S* = 50 − 1.9752 = 48.0248. BSM with S*: call = $3.73, put = $4.47.",
    "(b) No dividend before expiry: S* = 50. Call = $4.82, put = $3.58.",
    "(c) Call rises by $1.09, put falls by $0.89. Before, the stock was expected to drop $2 on the ex-date during the option's life. That drop hurts calls and helps puts. Moving it outside the option's life removes the drop.",
    "(d) Parity: c + K·e^(−rT) + PV(D) = p + S. (a): 3.728 + 48.765 + 1.975 = 54.47 and 4.469 + 50 = 54.47 ✓. (b): 4.817 + 48.765 = 53.58 and 3.583 + 50 = 53.58 ✓."
   ],
   "rubric": [
    "2: prices with the dividend",
    "2: prices without the dividend",
    "2: changes and the direction explained",
    "2: parity check in both cases"
   ],
   "reading": "Hull: The Black-Scholes-Merton model (dividends)."
  },
  {
   "title": "Get theta from the Black-Scholes equation, not the theta formula",
   "points": 8,
   "lesson": 26,
   "source": "Hull Ch 19 · Twist: you are not allowed to use the theta formula. You must get theta from the other Greeks, then estimate a rate shock with rho.",
   "words": "Every derivative on a non-dividend stock satisfies Θ + rSΔ + ½σ²S²Γ = rΠ. If you know the price Π, delta and gamma, this one equation gives theta. Rho is the change in value when r changes.",
   "warmup": "Π = 10, Δ = 0.5, Γ = 0.02, S = 100, r = 5%, σ = 20%: Θ = 0.5 − 2.5 − ½ × 0.04 × 10,000 × 0.02 = −6.0 per year.",
   "question": "A non-dividend stock is $100. r = 5%, σ = 20%. A 1-year European call has strike $100. (a) Price the call and find its delta and gamma. (b) Use the BSM differential equation to find theta per year and per calendar day. (c) Check (b) with Hull's theta formula. (d) Find rho and estimate the call price if r rises to 6%. Compare with the exact BSM price at 6%.",
   "hint": "Θ = rΠ − rSΔ − ½σ²S²Γ. Rho of a call = K·T·e^(−rT)·N(d2), per 1.00 change in r; multiply by 0.01 for one percentage point.",
   "steps": [
    "(a) d1 = (0 + 0.07)/0.20 = 0.35, d2 = 0.15. c = 100N(0.35) − 100e^(−0.05)N(0.15) = $10.45. Δ = N(0.35) = 0.6368. Γ = φ(0.35)/(100 × 0.20) = 0.3752/20 = 0.01876.",
    "(b) Θ = 0.05 × 10.45 − 0.05 × 100 × 0.6368 − ½ × 0.04 × 10,000 × 0.01876 = 0.523 − 3.184 − 3.752 = −6.41 per year, or −6.41/365 = −0.0176 per day.",
    "(c) Hull's formula: Θ = −Sφ(d1)σ/(2√T) − rK·e^(−rT)N(d2) = −3.752 − 2.662 = −6.41. Same.",
    "(d) Rho = 100 × 1 × e^(−0.05) × N(0.15) = 53.23. A 1-point rise: ≈ +0.53, so c ≈ $10.98. Exact BSM at r = 6%: $10.99 (change +0.54). Close, because the price is nearly straight in r."
   ],
   "rubric": [
    "2: price, delta and gamma",
    "3: theta from the PDE",
    "1: check with the formula",
    "2: rho estimate vs exact"
   ],
   "reading": "Hull: The Greek letters (theta, the relation between delta, theta and gamma, rho)."
  }
 ]
};
