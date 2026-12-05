/* One clean page for the Valuation (FRE 6103) makeup midterm, Thu Dec 10 2026: weeks 1–6 only.
   Worked examples follow the question types of the 2025A, 2026A and 2026B midterms, with new numbers.
   Every number is re-checked in tests/midterm.test.cjs. Practice problems come from MAKEUP.sets. */
const MIDTERM = {
 weeks: [
  {set: 'A', n: 1, day: 'Sat Dec 5', title: 'Present value and the GVE',
   big: 'Value today = (cash next year + value next year − risk charge) ÷ (1 + r). Every pattern of payments is solved with this one balance.',
   examples: [
    {title: 'Value a stock with the GVE', q: 'A stock will pay a $4 dividend and be worth $120 next year. r = 8% and the risk charge kσ = $2. What is it worth today?',
     steps: ['Write the GVE: V₀ = (E[C₁] + E[V₁] − kσ)/(1 + r).', 'Top: 4 + 120 − 2 = 122.', 'Divide: 122/1.08 = 112.96.'],
     answer: 'V₀ = $112.96'},
    {title: 'Exam type: value a series by shift-and-subtract', q: 'Payments are {0, 1, 3, 6, 10, 15, …} (the triangular series), first payment in one period. Find V₀ for a rate r, then at r = 10%.',
     steps: ['Call V₀ = PV{0,1,3,6,…} and V₁ = PV{1,3,6,10,…} (what is left after one payment).', 'Subtract term by term: V₁ − V₀ = PV{1,2,3,4,…} = (1 + r)/r².', 'GVE with no risk: rV₀ = (V₁ − V₀) + C₁ = (1 + r)/r² + 0.', 'So V₀ = (1 + r)/r³. At 10%: 1.1/0.001 = 1,100.'],
     answer: 'V₀ = (1 + r)/r³ = $1,100 at 10%'}
   ]},
  {set: 'B', n: 2, day: 'Sat Dec 5', title: 'Loans, bonds and inflation',
   big: 'A bond or loan price is each payment × its discount factor, added up. Nominal rate ≈ real rate + inflation.',
   examples: [
    {title: 'Price a bond at two yields', q: 'A 3-year bond pays a 5% annual coupon on $100 face. Price it at a 6% yield and at a 4% yield.',
     steps: ['Payments: 5, 5, 105.', 'At 6%: 5/1.06 + 5/1.06² + 105/1.06³ = 4.717 + 4.450 + 88.160 = 97.33.', 'At 4%: 5/1.04 + 5/1.04² + 105/1.04³ = 102.78.', 'Check: yield above coupon → price below 100; yield below coupon → above 100.'],
     answer: '$97.33 at 6% · $102.78 at 4%'},
    {title: 'Exam type: TIPS breakeven inflation', q: 'The 10-year Treasury yields 4.40% and the 10-year TIPS yields 1.90%. What 10-year annual inflation is implied? Is it the market’s true inflation forecast?',
     steps: ['Simple: 4.40% − 1.90% = 2.50% a year.', 'Exact: 1.044/1.019 − 1 = 2.45% a year (either is accepted).', 'It is only implied CPI inflation, because TIPS are indexed to CPI.', 'If true inflation runs above CPI, TIPS will not show it, even if everyone expects it.'],
     answer: '2.50% (exact 2.45%) · only CPI inflation'}
   ]},
  {set: 'C', n: 3, day: 'Sun Dec 6', title: 'Default and credit spreads',
   big: 'Expected loss = probability of default × loss given default. Price = expected payoff ÷ (1 + r). The extra yield is the credit spread.',
   examples: [
    {title: 'Price a risky one-year bond', q: 'A 1-year zero pays $100 unless it defaults. Default probability 4%, recovery 40%, r = 5%. Find the price, the yield and the spread.',
     steps: ['Loss given default = 1 − 0.40 = 60%. Expected loss = 0.04 × 0.60 = 2.4%.', 'Expected payoff = 100 × (1 − 0.024) = 97.60.', 'Price = 97.60/1.05 = 92.95.', 'Yield = 100/92.95 − 1 = 7.58%. Spread = 7.58% − 5% = 2.58%.'],
     answer: 'Price $92.95 · yield 7.58% · spread 2.58%'},
    {title: 'Default over several years (hazard rate)', q: 'A firm defaults at a constant rate λ = 3% a year (exponential default time). What is the chance it survives 5 years? The chance it defaults by then?',
     steps: ['Survival to t = e^(−λt).', 'λt = 0.03 × 5 = 0.15.', 'e^(−0.15) = 0.8607.', 'Default by year 5 = 1 − 0.8607 = 13.93%.'],
     answer: 'Survive 86.07% · default 13.93%'}
   ]},
  {set: 'D', n: 4, day: 'Sun Dec 6', title: 'Simulation error and Cholesky',
   big: 'SE = s/√n and maxerr = 2·SE. To make correlated random numbers, multiply independent ones by the Cholesky matrix.',
   examples: [
    {title: 'Exam type: simulation error', q: '400 simulated paths have sample SD 30. Find the standard error and maxerr. How many paths give maxerr 1.00?',
     steps: ['SE = 30/√400 = 30/20 = 1.5.', 'maxerr = 2 × 1.5 = 3.0.', 'Need 2s/√n = 1 → √n = 60 → n = 3,600 paths.', 'Going backwards (exam style): from maxerr, SE = maxerr/2, then s = SE × √n.'],
     answer: 'SE 1.5 · maxerr 3.0 · 3,600 paths'},
    {title: 'Exam type: 2×2 Cholesky', q: 'Find the Cholesky matrix C of [[25, 15], [15, 34]]. Turn independent normals u = (1, 1) into correlated w.',
     steps: ['c₁₁ = √25 = 5.', 'c₂₁ = 15/5 = 3.', 'c₂₂ = √(34 − 3²) = √25 = 5. C = [[5, 0], [3, 5]].', 'w = u·Cᵀ: w₁ = 5 × 1 = 5; w₂ = 3 × 1 + 5 × 1 = 8. Back again: U = W(Cᵀ)⁻¹.'],
     answer: 'C = [[5, 0], [3, 5]] · w = (5, 8)'}
   ]},
  {set: 'E', n: 5, day: 'Mon Dec 7', title: 'Random walks and mean reversion',
   big: 'Stocks follow GBM (never negative). Rates and spreads mean-revert: each step closes a fraction κ of the gap to μ.',
   examples: [
    {title: 'Exam type: mean reversion', q: 'Sₜ₊₁ = Sₜ + κ(μ − Sₜ) + σz with S₀ = 80, μ = 100, κ = 0.25, σ = 5. Find E[S₁], E[S₃], SD of S₁ and the long-run SD. Does it rise or fall?',
     steps: ['E[S₁] = 80 + 0.25 × (100 − 80) = 85.', 'E[S₃] = μ + (S₀ − μ)(1 − κ)³ = 100 − 20 × 0.75³ = 91.56.', 'SD of S₁ = σ = 5. Long-run SD = σ/√(κ(2 − κ)) = 5/√0.4375 = 7.56 (finite).', 'It rises, because S₀ < μ. It can go negative, and it is not used for stock prices.'],
     answer: '85 · 91.56 · SD 5 · long-run 7.56 · rises'},
    {title: 'GBM stock price in one year', q: 'S₀ = 50, drift α = 10%, volatility σ = 20%. Find E[ln S₁], E[S₁] and the median of S₁.',
     steps: ['E[ln S₁] = ln 50 + (α − σ²/2) = 3.912 + (0.10 − 0.02) = 3.992.', 'E[S₁] = 50 × e^0.10 = 55.26.', 'Median = e^(E[ln S₁]) = 50 × e^0.08 = 54.16.', 'The median is below the mean because of the −σ²/2 term.'],
     answer: 'E[ln S₁] 3.992 · mean $55.26 · median $54.16'}
   ]},
  {set: 'F', n: 6, day: 'Mon Dec 7', title: 'Portfolios, Sharpe and Lintner CAPM',
   big: 'Lintner (rf = 0): Vᵢ = μᵢ − λ·Cov(i, market). The exam gives V₁, so first back out λ, then fill every box.',
   examples: [
    {title: 'Exam type: the Lintner table (15 points every year)', q: 'Two assets, rf = 0. Expected payoffs 30 and 80. Covariance [[36, 12], [12, 100]]. V₁ = 27. Fill in λ, V₂, market value, weights, % returns and % SDs.',
     steps: ['Row sums = Cov with market: 36 + 12 = 48 and 12 + 100 = 112. Var(market) = all four added = 160.', 'λ = (30 − 27)/48 = 0.0625. V₂ = 80 − 0.0625 × 112 = 73. Market = 27 + 73 = 100. Weights 27% and 73%.', 'Returns: 30/27 − 1 = 11.11%; 80/73 − 1 = 9.59%; market 110/100 − 1 = 10.00%.', 'SDs: √36/27 = 22.22%; √100/73 = 13.70%; market √160/100 = 12.65%.'],
     answer: 'λ 0.0625 · V₂ 73 · M 100 · 27/73% · 11.11%, 9.59%, 10.00% · 22.22%, 13.70%, 12.65%'},
    {title: 'Two-asset portfolio and Sharpe ratio', q: '60% in A (σ 20%) and 40% in B (σ 30%), correlation 0.2. The portfolio mean is 8% and rf = 2%. Find its SD and Sharpe ratio.',
     steps: ['σp² = 0.6² × 0.2² + 0.4² × 0.3² + 2 × 0.6 × 0.4 × 0.2 × 0.2 × 0.3.', '= 0.0144 + 0.0144 + 0.00576 = 0.03456.', 'σp = √0.03456 = 18.59%.', 'Sharpe = (8% − 2%)/18.59% = 0.32.'],
     answer: 'σp 18.59% · Sharpe 0.32'}
   ]}
 ],
 theory: [
  ['Why does V₀ = E[C]/(1 + r + π) fail?', 'It fails in high-risk cases, because it assumes risk is proportional to value (a zero-cost or negative-value bet breaks it). Fix: subtract a dollar risk charge from the expected value and discount at the risk-free rate: V₀ = (E[C] − kσ)/(1 + r).'],
  ['Mean reversion facts', 'Not for security prices. Expected value falls when S₀ > μ. Long-run variance is finite. It can go negative. SD of S₁ = σ.'],
  ['Correlating two different distributions', 'Turn each into a normal first: u = its CDF value, z = N⁻¹(u). Then compute the correlation of the normals.'],
  ['Percent return or Sharpe ratio?', 'Use percent returns when cash is scarce. Use the Sharpe ratio when risk capacity is scarce.'],
  ['What is “capital” for a bank?', 'Equity on the balance sheet and a measure of risk capacity. Regulators require enough to cover risk, so depositors are protected. Return on capital works like a Sharpe ratio.'],
  ['Correlation of price levels', 'Spurious: levels are not independent draws. Correlate price changes instead.'],
  ['Comparing simulation methods', 'maxerr = 2 × SD of the repeated averages/√(repeats). Moment matching gave most of the gain, about as much as regression (control variates).']
 ]
};
