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
   "source": "Hull Ch 11 · Twist: parity is usually used to find a price. Here you use the prices to find the dividend, then trade on it.",
   "words": "Put-call parity says a call plus cash equals a put plus the stock. If the stock pays a dividend D before expiry, the call holder misses it, so parity becomes c + K·e^(−rT) + PV(D) = p + S. Any number you don't know in that line can be solved for.",
   "warmup": "No dividend: S = 42, K = 40, r = 4%, T = 0.5, p = 1.50. Parity gives c = p + S − K·e^(−rT) = 1.50 + 42 − 39.21 = $4.29.",
   "question": "A stock trades at $42 and will pay one dividend in 3 months. European options with strike $40 and 6 months to expiry are quoted: call $3.60, put $1.50. The continuously compounded risk-free rate is 4%. (a) What dividend amount (paid at 3 months) is the market pricing in? (b) The company then announces the dividend will be $1.00, and the option prices do not move. Is there an arbitrage? Give every trade and the profit at expiry. (c) Would your trade in (b) still be riskless if the options were American? Explain in one or two lines.",
   "hint": "Rearrange parity for PV(D) = S − c + p − K·e^(−rT). In (b), compare c − p with what parity says it should be. The expensive side is the one you sell.",
   "steps": [
    "PV(K) = 40e^(−0.04×0.5) = $39.2079.",
    "(a) PV(D) = 42 − 3.60 + 1.50 − 39.2079 = $0.6921. The dividend paid at 3 months is 0.6921 × e^(0.04×0.25) = $0.699, about 70 cents.",
    "(b) With D = $1.00, PV(D) = e^(−0.01) = $0.9900. Parity needs c − p = 42 − 0.9900 − 39.2079 = $1.8020, but the market has c − p = $2.10. The call is too expensive compared with the put.",
    "Trades today: sell the call (+3.60), buy the put (−1.50), buy the stock (−42.00). Net −39.90, so borrow $39.90: $0.9900 for 3 months (the $1.00 dividend repays it) and $38.9100 for 6 months.",
    "At expiry the stock + long put − short call is worth exactly $40 whatever happens (you sell the stock at 40 through the put or the call). Repay 38.9100e^(0.02) = $39.6960. Riskless profit = $0.3040 per share, which equals (2.10 − 1.8020)e^(0.02).",
    "(c) No. With American options the call you sold could be exercised early, for example just before the $1.00 dividend, and the put could be exercised early too. For American options parity is only a range, S − D − K ≤ C − P ≤ S − K·e^(−rT), so the trade is no longer locked in."
   ],
   "rubric": [
    "2: implied dividend solved backwards from parity",
    "2: correct comparison showing the call side is rich",
    "3: complete trades, borrowing split around the dividend, profit at expiry",
    "1: why American options break the exact parity"
   ],
   "reading": "Hull: Properties of stock options (put-call parity with dividends; American options)."
  },
  {
   "title": "Price a knock-out call on a tree (a call with negative delta)",
   "points": 8,
   "lesson": 15,
   "source": "Hull Ch 13 · Twist: the payoff depends on the path, so the recombining tree has to be split into paths. You will also meet a call whose delta is negative.",
   "words": "A knock-out (barrier) option dies, worth zero, if the stock ever touches the barrier. Two paths can end at the same price but one touched the barrier and one did not, so you must follow each path. Risk-neutral pricing still works: probability of a path × payoff, discounted.",
   "warmup": "One step: S = 100, u = 1.1, d = 0.9, r = 0, so p = 0.5. Call K = 95 pays 15 or 0, worth 0.5 × 15 = $7.50. If the call dies when S reaches 110, it pays 0 in both states and is worth $0.",
   "question": "A non-dividend stock is $100. Each 6-month step it moves up 10% (u = 1.1) or down 10% (d = 0.9). The continuously compounded rate is 4%. A 1-year European call with strike $95 is knocked out (becomes worthless) if the stock is ever at $110 or above at any node. (a) List the four paths, the final price on each, and the payoff. (b) Value the knock-out call. (c) Value the ordinary call with the same strike and explain the difference. (d) Find the delta of the knock-out call at time 0 and explain why it is negative.",
   "hint": "p = (e^(0.04×0.5) − 0.9)/(1.1 − 0.9). Paths uu and ud both visit 110 after the first step. Only the down-then-up path can pay.",
   "steps": [
    "Δt = 0.5, a = e^(0.02) = 1.0202, p = (1.0202 − 0.9)/0.2 = 0.6010, 1 − p = 0.3990.",
    "(a) uu: 100→110→121, knocked out, pays 0. ud: 100→110→99, knocked out at 110, pays 0. du: 100→90→99, never touched 110, pays 99 − 95 = $4. dd: 100→90→81, pays 0.",
    "(b) Only path du pays. Value = e^(−0.04) × (1 − p) × p × 4 = 0.9608 × 0.3990 × 0.6010 × 4 = $0.9216.",
    "(c) Ordinary call: payoffs 26 at 121 and 4 at 99 (two paths). Value = e^(−0.04)[p² × 26 + 2p(1 − p) × 4] = $10.87. The knock-out is much cheaper because every path that goes up first, which is where most of the call's value is, gets killed.",
    "(d) After 6 months: up node (110) value = 0 (dead). Down node (90) value = e^(−0.02) × p × 4 = $2.3564. Delta = (0 − 2.3564)/(110 − 90) = −0.118.",
    "Delta is negative because a rise in the stock brings it closer to the barrier, which lowers the option's value. A hedger who is short this call would short about 0.118 shares, not buy shares like for a normal call."
   ],
   "rubric": [
    "2: all four paths with knock-out status and payoffs",
    "2: knock-out value from path probabilities",
    "2: ordinary call value and the reason for the gap",
    "2: delta at time 0 with the sign explained"
   ],
   "reading": "Hull: Binomial trees (risk-neutral valuation, delta). Barrier options appear in Hull's exotic options chapter; only the tree method is needed here."
  },
  {
   "title": "How much cash does a company need? A Wiener process solved backwards",
   "points": 8,
   "lesson": 36,
   "source": "Hull Ch 14 · Twist: the process is not a stock price, and you solve for the starting value instead of a probability.",
   "words": "A generalized Wiener process dx = a dt + b dz has a constant drift a and constant volatility b. Over T years the change in x is normal with mean aT and variance b²T. Variance (not standard deviation) grows in proportion to time.",
   "warmup": "dx = 1 dt + 2 dz, start at 5, one year. x₁ ~ N(6, 4), so standard deviation 2, and P(x₁ < 0) = N(−6/2) = N(−3) = 0.13%.",
   "question": "A company's cash, in $ millions, follows dx = 0.4 dt + 3 dz with time in years. (a) If the company starts with $4M, what is the probability that cash is negative at the end of 2 years? (b) How much cash must it start with so that this probability is at most 1%? (c) Suppose after 1 year the cash is $2M. What is the probability it is negative one year later? Why do you not need to know where it started? (d) Use Itô's lemma to find the process followed by G = x². Which term would you miss if you used ordinary calculus?",
   "hint": "Over 2 years: mean change 0.8, variance 9 × 2 = 18. For (b), set (x₀ + 0.8)/√18 = 2.326. For (d), G_x = 2x, G_xx = 2, G_t = 0.",
   "steps": [
    "(a) x₂ ~ N(4 + 0.8, 18): mean 4.8, standard deviation √18 = 4.2426. P(x₂ < 0) = N(−4.8/4.2426) = N(−1.131) = 12.9%.",
    "(b) Need (x₀ + 0.8)/4.2426 ≥ 2.326, so x₀ ≥ 2.326 × 4.2426 − 0.8 = $9.07M.",
    "(c) Starting from 2 for one year: mean 2.4, standard deviation 3. P = N(−2.4/3) = N(−0.8) = 21.2%.",
    "The Markov property: only today's value matters for the future. How the cash got to $2M does not change the next year's distribution.",
    "(d) Itô: dG = (G_x·a + G_t + ½G_xx·b²)dt + G_x·b dz = (2x × 0.4 + ½ × 2 × 9)dt + 2x × 3 dz = (0.8x + 9)dt + 6x dz.",
    "Ordinary calculus would give drift 0.8x only. The extra +9 is the ½·b²·G_xx term: randomness itself pushes the average of x² up, because squaring makes big moves count more."
   ],
   "rubric": [
    "2: mean and variance over 2 years and the probability",
    "2: starting cash solved backwards with the 1% z-value",
    "2: conditional probability and the Markov property",
    "2: Itô process for x² including the extra drift term"
   ],
   "reading": "Hull: Wiener processes and Itô's lemma (generalized Wiener process, Markov property, Itô's lemma)."
  },
  {
   "title": "Work backwards from a 95% price range to σ, μ and an option price",
   "points": 8,
   "lesson": 16,
   "source": "Hull Ch 15 · Twist: you are given the lognormal range and must recover the inputs, then price an option and compare real-world and risk-neutral probabilities.",
   "words": "Under the stock model, ln S_T is normal with mean ln S₀ + (μ − σ²/2)T and standard deviation σ√T. A 95% range for ln S_T is mean ± 1.96 × σ√T. Taking e^ of both ends gives the range for S_T, which is lopsided (stretches further up than down).",
   "warmup": "S₀ = 40, μ = 16%, σ = 20%, T = 0.5: ln S_T has mean ln 40 + (0.16 − 0.02)(0.5) = 3.759 and sd 0.1414. 95% range: e^(3.759 ± 0.277) = $32.5 to $56.6.",
   "question": "A stock trades at $50 and pays no dividends. An analyst using the lognormal model says the 95% confidence interval for the price in one year is $32.00 to $90.00. (a) Find the volatility σ and the expected return μ the analyst is using. (b) Find the expected price and the median price in one year. Why are they different, and why is the range not centred on $50? (c) With r = 5% and the σ from (a), price a 1-year European call with strike $55. (d) What is the probability the call is exercised in the risk-neutral world and in the analyst's real world? Which one is used for pricing, and why?",
   "hint": "Take logs of the two ends. Their midpoint is the mean of ln S_T, and half their distance is 1.96σ. Then μ = (midpoint − ln 50) + σ²/2.",
   "steps": [
    "ln 32 = 3.4657 and ln 90 = 4.4998. Midpoint = 3.9828, half-width = 0.5171 = 1.96σ, so σ = 26.4%.",
    "(a) 3.9828 − ln 50 = 3.9828 − 3.9120 = 0.0708 = μ − σ²/2. So μ = 0.0708 + 0.0348 = 10.55%.",
    "(b) Expected price = 50e^(0.1055) = $55.57. Median = e^(3.9828) = $53.67. The mean is above the median because the lognormal has a long right tail: prices cannot fall below 0 but can rise a lot. On a log scale the range is symmetric, so in dollars it stretches further up ($40 above 50) than down ($18 below).",
    "(c) d1 = [ln(50/55) + (0.05 + 0.0348)(1)]/0.2638 = −0.0399, d2 = −0.3037. c = 50N(−0.0399) − 55e^(−0.05)N(−0.3037) = $4.29.",
    "(d) Risk-neutral: P(S_T > 55) = N(d2) = 38.1%. Real world: replace r with μ, d2 = [ln(50/55) + (0.1055 − 0.0348)]/0.2638 = −0.0931, P = N(−0.0931) = 46.3%.",
    "Pricing uses the risk-neutral 38.1% with discounting at r. The option can be hedged with the stock, so investors' views about μ drop out. Using 46.3% with the risk-free rate would overprice the call."
   ],
   "rubric": [
    "2: σ and μ recovered from the interval",
    "2: mean vs median with the lognormal explanation",
    "2: BSM call price",
    "2: both probabilities and why the risk-neutral one prices the option"
   ],
   "reading": "Hull: The Black-Scholes-Merton model (lognormal property, expected return, risk-neutral valuation)."
  },
  {
   "title": "Delta hedge with futures instead of shares",
   "points": 8,
   "lesson": 26,
   "source": "Hull Ch 19 · Twist: the hedge uses futures contracts, which move more than the stock, so the share count must be scaled. Then gamma moves the hedge.",
   "words": "Delta tells you how many shares make a position insensitive to small stock moves. A futures price is F = S·e^(rT), so one futures contract moves e^(rT) times as much as one share. You therefore need fewer futures than shares. Gamma tells you how fast delta changes when the stock moves.",
   "warmup": "A position has delta −1,000. Futures with 1 year to delivery, r = 5%: each futures moves e^(0.05) = 1.0513 per $1 stock move, so hold 1,000/1.0513 = 951 long futures (share-sized).",
   "question": "A bank has sold 10,000 European calls (one share each) on a non-dividend stock. S = $80, K = $85, r = 5%, σ = 25%, T = 6 months. (a) Find the delta of one call and of the bank's position. (b) How many shares does the bank buy to be delta neutral? (c) The bank instead hedges with 3-month futures on the stock, each on one share. How many futures does it go long, and why is the number smaller? (d) Find the position's gamma. If the stock jumps to $82, roughly how many more shares (or share-equivalents) must be bought, and what does this tell you about being short gamma?",
   "hint": "d1 = [ln(80/85) + (0.05 + 0.03125)(0.5)]/(0.25√0.5). Futures needed = shares needed × e^(−r × 0.25). Gamma = φ(d1)/(Sσ√T).",
   "steps": [
    "d1 = [ln(0.9412) + 0.040625]/0.17678 = −0.1131. Delta of one call = N(−0.1131) = 0.4550.",
    "(a) Position delta = −10,000 × 0.4550 = −4,550. (b) Buy 4,550 shares.",
    "(c) Futures needed = 4,550 × e^(−0.05×0.25) = 4,493 long futures. A futures price F = S·e^(0.05×0.25) moves 1.0126 for every $1 in the stock, so each futures does a little more hedging work than a share.",
    "(d) φ(d1) = e^(−0.1131²/2)/√(2π) = 0.3964. Gamma of one call = 0.3964/(80 × 0.25 × 0.7071) = 0.0280. Position gamma = −10,000 × 0.0280 = −280.",
    "A $2 rise changes the position delta by about −280 × 2 = −561. The bank must buy about 561 more shares (exact recalculation at $82: N(d1) = 0.5106, so 556 more).",
    "Short gamma means the hedger buys after the price rises and sells after it falls: buy high, sell low. That is the cost of hedging a sold option, paid for by the option premium (positive theta)."
   ],
   "rubric": [
    "2: d1 and delta of one call and the position",
    "1: shares for the stock hedge",
    "2: futures count with the e^(−rT) adjustment and the reason",
    "3: gamma, rebalancing amount and the buy-high sell-low explanation"
   ],
   "reading": "Hull: The Greek letters (delta hedging, hedging with futures, gamma)."
  }
 ],
 "E": [
  {
   "title": "Which American option quotes are impossible?",
   "points": 8,
   "lesson": 35,
   "source": "Hull Ch 11 · Twist: you are not asked to compute a bound but to judge several quotes at once, then decide which arguments survive a large dividend.",
   "words": "No-arbitrage rules do not need a model. Two key ones: an American option is worth at least as much as the European one with the same terms (it has every right the European has, plus more), and a longer-dated American option is worth at least as much as a shorter one (you can always choose to act early).",
   "warmup": "An American put with K = 50 on a stock at 45 trades at $4. Exercising it right now gives 50 − 45 = $5, so $4 is impossible: buy it and exercise for $1 free.",
   "question": "A non-dividend stock is $30 and r = 6%. Quotes, all with strike $28: 1-year American call $4.50, 1-year American put $1.20, 6-month American call $4.80, 1-year European call $4.60. (a) Check the 1-year American pair against S − K ≤ C − P ≤ S − K·e^(−rT). (b) Find the arbitrage between the two American calls and explain what you do if the one you sold is exercised early. (c) Find the arbitrage between the 1-year American and European calls. (d) Now suppose the stock pays a large dividend in 4 months. Which of the arguments in (b) and (c) still hold? Explain.",
   "hint": "S − K·e^(−rT) = 30 − 28e^(−0.06). In (b) and (c), buy the one that should be worth more but is cheaper.",
   "steps": [
    "(a) S − K = 2.00. S − K·e^(−0.06) = 30 − 26.3694 = 3.6306. C − P = 4.50 − 1.20 = 3.30, which is inside [2.00, 3.63]. No arbitrage from this pair.",
    "(b) The 1-year American call ($4.50) is cheaper than the 6-month one ($4.80), but it has every right the 6-month call has and more time. Buy the 1-year, sell the 6-month: +$0.30 today.",
    "If the 6-month call is exercised against you, exercise your 1-year call at the same moment: you receive a share for $28 and deliver it for $28. Net zero, keep the $0.30. If it is never exercised, you still hold the 1-year call (worth ≥ 0).",
    "(c) An American call can never be worth less than the European call, since it can always be held to expiry. $4.50 < $4.60, so buy the American and sell the European: +$0.10 today. Hold the American to expiry and its payoff exactly covers the European's.",
    "(d) Both still hold, because neither argument used the 'no dividends' fact. (b) uses only 'longer American has all the rights of shorter American'. (c) uses only 'American has all the rights of European'.",
    "What does change with a dividend: the American call may now be worth more than the European (early exercise just before the dividend can pay), and the bound in (a) becomes S − D − K ≤ C − P. So the check in (a) would need redoing."
   ],
   "rubric": [
    "2: American parity range computed and checked",
    "2: calendar arbitrage with what to do on early exercise",
    "2: American vs European arbitrage",
    "2: which arguments survive a dividend and why"
   ],
   "reading": "Hull: Properties of stock options (American vs European, early exercise, bounds)."
  },
  {
   "title": "Back out the interest rate from a one-step tree",
   "points": 8,
   "lesson": 15,
   "source": "Hull Ch 13 · Twist: the option price is given and the risk-free rate is unknown. Then you are asked whether a real-world probability changes anything.",
   "words": "In a one-step tree the option price depends on S, the two future prices, the strike and r. It does not depend on the real chance of going up. If you know the price, you can solve for whichever input is missing.",
   "warmup": "Stock 40 goes to 48 or 34, r = 0, so p = (40 − 34)/(48 − 34) = 0.4286. Call K = 42 pays 6 or 0: value 0.4286 × 6 = $2.57.",
   "question": "A stock is $40. In 6 months it will be either $48 or $34. A 6-month European call with strike $42 trades at $3.00. (a) What continuously compounded risk-free rate makes this price arbitrage-free? (b) Using that rate, value a 6-month European put with strike $42 and check it with put-call parity. (c) Show how to replicate the put with shares and a bond. (d) A friend says the stock has an 80% chance of going up, so the call should cost more. Explain why the friend is wrong.",
   "hint": "c = e^(−0.5r)·p·6 with p = (40e^(0.5r) − 34)/14. Multiply out: c = (6/14)(40 − 34e^(−0.5r)). Solve for e^(−0.5r).",
   "steps": [
    "(a) c = e^(−0.5r) × (40e^(0.5r) − 34)/14 × 6 = (3/7)(40 − 34e^(−0.5r)). Set equal to 3: 40 − 34e^(−0.5r) = 7, so e^(−0.5r) = 33/34 and r = 2 ln(34/33) = 5.97%.",
    "Risk-neutral p = (40 × 34/33 − 34)/14 = 0.5152.",
    "(b) Put payoffs: 0 if 48, 8 if 34. Put = (33/34) × (1 − 0.5152) × 8 = $3.7647. Parity: p = c + K·e^(−0.5r) − S = 3.00 + 42 × 33/34 − 40 = $3.7647. They match.",
    "(c) Delta of the put = (0 − 8)/(48 − 34) = −0.5714. Short 0.5714 shares (+22.86) and hold a bond worth 3.7647 + 22.86 = $26.62 today. Check at 48: −27.43 + 27.43 = 0. At 34: −19.43 + 27.43 = 8.",
    "(d) The call can be copied exactly with shares and a bond, and that copy costs $3.00 whatever the chance of going up. If the call cost more, you would sell it and buy the copy for free money. The 80% belief is already in today's $40 stock price."
   ],
   "rubric": [
    "3: risk-free rate solved backwards",
    "2: put value and parity check",
    "1: replicating portfolio",
    "2: why the real-world probability does not matter"
   ],
   "reading": "Hull: Binomial trees (no-arbitrage argument, risk-neutral valuation, real world vs risk-neutral world)."
  },
  {
   "title": "Flip an exchange rate with Itô's lemma",
   "points": 8,
   "lesson": 36,
   "source": "Hull Ch 14 · Twist: Itô on 1/S, applied to a currency. The answer surprises most students: the drift is not just −μ.",
   "words": "An exchange rate can be quoted either way: dollars per euro (S) or euros per dollar (1/S). If S follows geometric Brownian motion, Itô's lemma tells you the process for 1/S. Because 1/S is curved, randomness adds a drift term.",
   "warmup": "G = S²: G_S = 2S, G_SS = 2. Itô adds ½ × 2 × σ²S² = σ²S² to the drift. So dG = (2μ + σ²)G dt + 2σG dz.",
   "question": "The dollar price of one euro, S, follows dS = 0.02 S dt + 0.10 S dz. Today S = 1.10. (a) Use Itô's lemma to find the process for Y = 1/S (euros per dollar). (b) What are the expected growth rate and volatility of Y? (c) Find E[S₁] and E[Y₁] one year from now, and compare E[Y₁] with 1/E[S₁]. (d) A US investor expects the euro to rise 2% a year. Does a European investor therefore expect the dollar to fall 2% a year? Explain.",
   "hint": "Y = S^(−1): Y_S = −1/S², Y_SS = 2/S³, Y_t = 0. Put these into dY = (Y_S·μS + Y_t + ½Y_SS·σ²S²)dt + Y_S·σS dz and write everything in terms of Y.",
   "steps": [
    "(a) Y_S·μS = −μ/S = −μY. ½Y_SS·σ²S² = ½ × (2/S³) × σ²S² = σ²/S = σ²Y. Y_S·σS dz = −σY dz.",
    "So dY = (−μ + σ²)Y dt − σY dz = (−0.02 + 0.01)Y dt − 0.10Y dz = −0.01Y dt − 0.10Y dz.",
    "(b) Y also follows geometric Brownian motion, with expected growth rate −1% a year (not −2%) and volatility 10% (the minus sign on dz does not change the size of the risk).",
    "(c) E[S₁] = 1.10e^(0.02) = 1.1222. E[Y₁] = (1/1.10)e^(−0.01) = 0.9000. But 1/E[S₁] = 0.8911. So E[1/S] > 1/E[S].",
    "(d) No. The European investor expects the dollar to fall only 1% a year. The σ² term (here 0.01) makes the expected value of 1/S higher than 1 over the expected value of S. This is Jensen's inequality, and in currencies it is called Siegel's paradox."
   ],
   "rubric": [
    "3: Itô's lemma applied correctly to 1/S",
    "1: growth rate and volatility of Y",
    "2: both expectations and the comparison",
    "2: explanation of why the drifts are not mirror images"
   ],
   "reading": "Hull: Wiener processes and Itô's lemma (Itô's lemma, the lognormal property). Hull's chapter on options on currencies uses the same idea."
  },
  {
   "title": "Find the strike where the call and put cost the same",
   "points": 8,
   "lesson": 16,
   "source": "Hull Ch 15 · Twist: instead of pricing at a given strike, you first find the strike from a condition, then price, then change the dividend.",
   "words": "Put-call parity says c − p = S − K·e^(−rT) (no dividends). So the call and put cost the same exactly when K = S·e^(rT), the forward price. At that strike BSM simplifies nicely: d1 = σ√T/2 and d2 = −σ√T/2.",
   "warmup": "S = 100, r = 0, T = 1, σ = 20%. Equal-price strike K = 100. d1 = 0.1, d2 = −0.1, call = 100[N(0.1) − N(−0.1)] = 100 × 0.0797 = $7.97. Quick rule 0.4 × 100 × 0.2 = $8.",
   "question": "A non-dividend stock trades at $60. r = 4%, σ = 30%, T = 9 months. (a) At what strike are the European call and put worth the same? (b) Price both with Black-Scholes at that strike. (c) Compare with the quick rule 0.4·S·σ·√T and say when the rule works. (d) Now the stock is expected to pay a $1.50 dividend in 4 months. What is the new equal-price strike, and does the option price go up or down?",
   "hint": "c − p = S − K·e^(−rT) = 0. With a dividend, replace S by S − PV(D).",
   "steps": [
    "(a) K = 60e^(0.04×0.75) = 60e^(0.03) = $61.83.",
    "(b) σ√T = 0.30 × 0.8660 = 0.2598. d1 = [ln(60/61.83) + (0.04 + 0.045)(0.75)]/0.2598 = 0.1299, d2 = −0.1299.",
    "c = 60N(0.1299) − 61.83e^(−0.03)N(−0.1299) = 60[N(0.1299) − N(−0.1299)] = $6.20. The put is also $6.20 (check: K·e^(−rT) = 60, so p = 60N(0.1299) − 60N(−0.1299)).",
    "(c) 0.4 × 60 × 0.2598 = $6.24, very close. The rule comes from N(x) − N(−x) ≈ 0.8x for small x, so it works when the strike equals the forward price and σ√T is small (under about 0.5).",
    "(d) S − PV(D) = 60 − 1.5e^(−0.04/3) = 58.52. New K = 58.52e^(0.03) = $60.30. Both options now cost about 0.4 × 58.52 × 0.2598 = $6.08 by the quick rule (exact BSM $6.05). The price is a bit lower because the stock you are effectively pricing on is smaller."
   ],
   "rubric": [
    "2: equal-price strike from parity",
    "3: BSM prices at that strike",
    "1: quick-rule comparison and when it works",
    "2: dividend-adjusted strike and price direction"
   ],
   "reading": "Hull: The Black-Scholes-Merton model (pricing formulas, put-call parity, dividends)."
  },
  {
   "title": "Estimate an overnight loss from a table of Greeks",
   "points": 8,
   "lesson": 26,
   "source": "Hull Ch 19 · Twist: no Black-Scholes calculation. You are given the Greeks and must combine them for a scenario, then fix the biggest risk with one option.",
   "words": "Greeks add up across a portfolio. For a small move, change in value ≈ delta × ΔS + ½ × gamma × (ΔS)² + vega × Δσ + theta × Δt. Stock has delta 1 and no gamma, vega or theta, so it can fix delta only.",
   "warmup": "Delta 100, gamma 10, stock up $2: change ≈ 100 × 2 + ½ × 10 × 4 = $220.",
   "question": "An options desk's book has delta −200, gamma −50, vega −800 (dollars per 1 percentage point of volatility) and theta +300 (dollars per day). (a) Overnight (1 day), the stock rises $3 and implied volatility rises 2 points. Estimate the change in the book's value and say which Greek causes most of it. (b) A traded option has delta 0.55, gamma 0.05, vega 0.20 per point and theta −0.03 per day. How many must the desk buy or sell to be gamma neutral? (c) After (b), what are the new delta, vega and theta? How many shares make it delta neutral? (d) Redo the scenario in (a) for the hedged book. What risk is left, and why can't shares remove it?",
   "hint": "Each Greek times its own move: delta × 3, ½ gamma × 9, vega × 2, theta × 1. For gamma neutral, −50 + 0.05w = 0.",
   "steps": [
    "(a) Delta: −200 × 3 = −600. Gamma: ½ × (−50) × 9 = −225. Vega: −800 × 2 = −1,600. Theta: +300 × 1 = +300. Total ≈ −$2,125. Vega is the biggest piece.",
    "(b) −50 + 0.05w = 0 gives w = 1,000. Buy 1,000 options.",
    "(c) New delta = −200 + 1,000 × 0.55 = +350. New vega = −800 + 1,000 × 0.20 = −600. New theta = 300 − 1,000 × 0.03 = +270 per day. Sell 350 shares to bring delta to 0.",
    "(d) Hedged book: delta 0, gamma 0, so the $3 move costs nothing. Change ≈ −600 × 2 + 270 = −$930. The loss is smaller but still there, all from vega.",
    "Shares have no vega (or gamma), so they can only fix delta. To remove vega as well as gamma you need a second, different traded option and solve two equations together."
   ],
   "rubric": [
    "3: Taylor estimate with all four terms and the main driver named",
    "1: options needed for gamma neutral",
    "2: new Greeks and shares for delta neutral",
    "2: hedged scenario and why vega remains"
   ],
   "reading": "Hull: The Greek letters (Taylor series expansion, gamma neutral, vega)."
  }
 ]
});
