/**
 * FinVantage Pro - Complete Core Calculators Configuration Dataset
 */
const CALCULATORS_CONFIG = {
    sip: {
        title: "SIP Calculator",
        description: "Estimate returns of systematic investment plans with compounding intervals.",
        category: "investment",
        inputs: [
            { id: "monthly", label: "Monthly Investment (₹)", type: "number", min: 500, max: 1000000, value: 25000 },
            { id: "rate", label: "Expected Return Rate (% p.a.)", type: "number", min: 1, max: 30, value: 12 },
            { id: "years", label: "Time Period (Years)", type: "number", min: 1, max: 40, value: 15 }
        ],
        outputs: [
            { id: "invested", label: "Invested Capital" },
            { id: "gain", label: "Estimated Gains" },
            { id: "total", label: "Future Value Target" }
        ],
        calculate: (inputs) => {
            const P = inputs.monthly;
            const i = inputs.rate / 12 / 100;
            const n = inputs.years * 12;
            const total = P * (((Math.pow(1 + i, n) - 1) / i) * (1 + i));
            const invested = P * n;
            return { invested, gain: total - invested, total };
        }
    },
    lumpsum: {
        title: "Lump Sum Calculator",
        description: "Compute wealth compounding milestones for one-time deep investments.",
        category: "investment",
        inputs: [
            { id: "amount", label: "Principal Investment (₹)", type: "number", min: 1000, max: 10000000, value: 500000 },
            { id: "rate", label: "Expected Return Rate (% p.a.)", type: "number", min: 1, max: 30, value: 12 },
            { id: "years", label: "Time Period (Years)", type: "number", min: 1, max: 40, value: 10 }
        ],
        outputs: [
            { id: "invested", label: "Invested Capital" },
            { id: "gain", label: "Estimated Gains" },
            { id: "total", label: "Future Value Target" }
        ],
        calculate: (inputs) => {
            const P = inputs.amount;
            const r = inputs.rate / 100;
            const n = inputs.years;
            const total = P * Math.pow(1 + r, n);
            return { invested: P, gain: total - P, total };
        }
    },
    emi: {
        title: "EMI Calculator",
        description: "Analyze debt configurations, monthly outlays, and full interest liabilities.",
        category: "loan",
        inputs: [
            { id: "loan", label: "Loan Principal Amount (₹)", type: "number", min: 100000, max: 50000000, value: 5000000 },
            { id: "rate", label: "Interest Rate (% p.a.)", type: "number", min: 5, max: 24, value: 8.5 },
            { id: "years", label: "Tenure (Years)", type: "number", min: 1, max: 30, value: 20 }
        ],
        outputs: [
            { id: "emi", label: "Equated Monthly EMI" },
            { id: "principal", label: "Principal Repayment" },
            { id: "interest", label: "Cumulative Interest Payable" },
            { id: "total", label: "Total Debt Cost" }
        ],
        calculate: (inputs) => {
            const P = inputs.loan;
            const r = inputs.rate / 12 / 100;
            const n = inputs.years * 12;
            const emi = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
            const total = emi * n;
            return { emi, principal: P, interest: total - P, total };
        }
    },
    fd: {
        title: "FD - Fixed Deposit Calculator",
        description: "Calculate standard bank fixed deposit safe asset returns with quarterly compounding.",
        category: "investment",
        inputs: [
            { id: "principal", label: "Principal Deposit (₹)", type: "number", min: 1000, max: 20000000, value: 100000 },
            { id: "rate", label: "Rate of Interest (% p.a.)", type: "number", min: 2, max: 15, value: 7.1 },
            { id: "years", label: "Tenure (Years)", type: "number", min: 1, max: 25, value: 5 }
        ],
        outputs: [
            { id: "invested", label: "Invested Value" },
            { id: "gain", label: "Interest Earned" },
            { id: "total", label: "Maturity Proceeds" }
        ],
        calculate: (inputs) => {
            const P = inputs.principal;
            const r = inputs.rate / 100;
            const t = inputs.years;
            const n = 4; // Quarterly Compounding standard
            const total = P * Math.pow(1 + (r / n), n * t);
            return { invested: P, gain: total - P, total };
        }
    },
    rd: {
        title: "RD - Recurring Deposit Calculator",
        description: "Evaluate traditional uniform recurring savings deposits compiled quarterly.",
        category: "investment",
        inputs: [
            { id: "monthly", label: "Monthly Deposit Amount (₹)", type: "number", min: 500, max: 1000000, value: 10000 },
            { id: "rate", label: "Rate of Interest (% p.a.)", type: "number", min: 2, max: 15, value: 6.8 },
            { id: "quarters", label: "Tenure (Quarters - 4 per yr)", type: "number", min: 1, max: 40, value: 12 }
        ],
        outputs: [
            { id: "invested", label: "Invested Value" },
            { id: "gain", label: "Accumulated Interest" },
            { id: "total", label: "Maturity Proceeds" }
        ],
        calculate: (inputs) => {
            const P = inputs.monthly;
            const R = inputs.rate / 100;
            const n = 4; 
            const totalQuarters = inputs.quarters;
            let total = 0;
            let invested = 0;
            for(let i = totalQuarters; i > 0; i--) {
                invested += P * 3;
                total += (P * 3) * Math.pow(1 + (R / n), i);
            }
            return { invested, gain: total - invested, total };
        }
    },
    ppf: {
        title: "PPF Calculator",
        description: "Examine Public Provident Fund long-term sovereign tax-free interest scaling.",
        category: "retirement",
        inputs: [
            { id: "annual", label: "Annual Contribution (₹ Max 1.5L)", type: "number", min: 500, max: 150000, value: 150000 },
            { id: "years", label: "Duration (Years - Min 15)", type: "number", min: 15, max: 50, value: 15 }
        ],
        outputs: [
            { id: "invested", label: "Invested Capital" },
            { id: "gain", label: "Sovereign Interest" },
            { id: "total", label: "Tax-Free Maturity" }
        ],
        calculate: (inputs) => {
            const P = inputs.annual;
            const r = 0.071; // Constant sovereign PPF index rate assumption
            const n = inputs.years;
            let total = 0;
            for(let i=0; i<n; i++) {
                total = (total + P) * (1 + r);
            }
            const invested = P * n;
            return { invested, gain: total - invested, total };
        }
    },
    compound: {
        title: "Compound Interest Engine",
        description: "Analyze customizable compound interest tracking curves across intervals.",
        category: "investment",
        inputs: [
            { id: "principal", label: "Initial Capital (₹)", type: "number", min: 1000, max: 100000000, value: 100000 },
            { id: "rate", label: "Interest Rate (% p.a.)", type: "number", min: 1, max: 100, value: 10 },
            { id: "years", label: "Duration (Years)", type: "number", min: 1, max: 50, value: 10 },
            { id: "freq", label: "Compounding Frequency", type: "select", options: [{val:1, label:"Annually"}, {val:2, label:"Half-Yearly"}, {val:4, label:"Quarterly"}, {val:12, label:"Monthly"}], value: 12 }
        ],
        outputs: [
            { id: "invested", label: "Principal Asset" },
            { id: "gain", label: "Compounded Return" },
            { id: "total", label: "Net Asset Value" }
        ],
        calculate: (inputs) => {
            const P = inputs.principal;
            const r = inputs.rate / 100;
            const t = inputs.years;
            const n = inputs.freq;
            const total = P * Math.pow(1 + (r / n), n * t);
            return { invested: P, gain: total - P, total };
        }
    },
    simple: {
        title: "Simple Interest Calculator",
        description: "Basic debt instrument interest projections without compounding structures.",
        category: "loan",
        inputs: [
            { id: "principal", label: "Principal (₹)", type: "number", min: 500, max: 50000000, value: 50000 },
            { id: "rate", label: "Rate of Interest (% p.a.)", type: "number", min: 1, max: 50, value: 8 },
            { id: "years", label: "Duration (Years)", type: "number", min: 1, max: 30, value: 5 }
        ],
        outputs: [
            { id: "invested", label: "Base Capital" },
            { id: "gain", label: "Interest Yield" },
            { id: "total", label: "Total Valuation" }
        ],
        calculate: (inputs) => {
            const P = inputs.principal;
            const r = inputs.rate / 100;
            const t = inputs.years;
            const gain = P * r * t;
            return { invested: P, gain, total: P + gain };
        }
    },
    retirement: {
        title: "Retirement Target System",
        description: "Chart long-term cost expansions to compute sustainable post-retirement capital reserves.",
        category: "retirement",
        inputs: [
            { id: "age", label: "Current Age (Years)", type: "number", min: 18, max: 65, value: 30 },
            { id: "retire", label: "Target Retirement Age", type: "number", min: 40, max: 75, value: 60 },
            { id: "expense", label: "Current Monthly Expenses (₹)", type: "number", min: 10000, max: 1000000, value: 50000 },
            { id: "inflation", label: "Expected Inflation (% p.a.)", type: "number", min: 2, max: 15, value: 6 }
        ],
        outputs: [
            { id: "futureExpense", label: "Monthly Cost at Retirement" },
            { id: "total", label: "Target Corpus (20X Reserve)" }
        ],
        calculate: (inputs) => {
            const yearsToRetire = inputs.retire - inputs.age;
            const futureExpense = inputs.expense * Math.pow(1 + (inputs.inflation / 100), yearsToRetire);
            const corpus = futureExpense * 12 * 20; 
            return { futureExpense, total: corpus };
        }
    },
    inflation: {
        title: "Inflation Impact Calculator",
        description: "Evaluate purchasing power degradation of currency over macro horizons.",
        category: "retirement",
        inputs: [
            { id: "amount", label: "Current Value (₹)", type: "number", min: 1000, max: 100000000, value: 100000 },
            { id: "rate", label: "Inflation Rate (% Real)", type: "number", min: 1, max: 20, value: 6 },
            { id: "years", label: "Time Horizon (Years)", type: "number", min: 1, max: 40, value: 20 }
        ],
        outputs: [
            { id: "invested", label: "Current Worth" },
            { id: "gain", label: "Purchasing Power Cost" },
            { id: "total", label: "Future Adjusted Equivalent" }
        ],
        calculate: (inputs) => {
            const P = inputs.amount;
            const inf = inputs.rate / 100;
            const t = inputs.years;
            const total = P * Math.pow(1 + inf, t);
            return { invested: P, gain: total - P, total };
        }
    },
    networth: {
        title: "Net Worth Registry Desk",
        description: "Aggregate system liquid assets against tracking liabilities for systemic financial standing.",
        category: "investment",
        inputs: [
            { id: "assets", label: "Total Assets (Investments, Cash, Property) (₹)", type: "number", min: 0, max: 1000000000, value: 2500000 },
            { id: "liabilities", label: "Total Liabilities (Loans, Cards Outstanding) (₹)", type: "number", min: 0, max: 500000000, value: 500000 }
        ],
        outputs: [
            { id: "total", label: "Net Asset Worth Valuation" }
        ],
        calculate: (inputs) => {
            return { total: inputs.assets - inputs.liabilities };
        }
    },
    emergency: {
        title: "Emergency Fund Planner",
        description: "Determine risk-adjusted structural reserves required for contingency security.",
        category: "investment",
        inputs: [
            { id: "expense", label: "Essential Monthly Outlays (₹)", type: "number", min: 5000, max: 1000000, value: 40000 },
            { id: "months", label: "Coverage Window (Months)", type: "number", min: 3, max: 24, value: 6 }
        ],
        outputs: [
            { id: "total", label: "Target Buffer Capital Requirement" }
        ],
        calculate: (inputs) => {
            return { total: inputs.expense * inputs.months };
        }
    },
    goal: {
        title: "Target Goal Architecture",
        description: "Calculate necessary monthly asset velocity metrics to reach custom capital pools.",
        category: "investment",
        inputs: [
            { id: "target", label: "Target Capital Corpus (₹)", type: "number", min: 10000, max: 500000000, value: 2000000 },
            { id: "years", label: "Timeframe Boundaries (Years)", type: "number", min: 1, max: 30, value: 5 },
            { id: "rate", label: "Asset Growth Rate Expected (% p.a.)", type: "number", min: 1, max: 25, value: 12 }
        ],
        outputs: [
            { id: "total", label: "Required Monthly Contribution Rate" }
        ],
        calculate: (inputs) => {
            const FV = inputs.target;
            const i = inputs.rate / 12 / 100;
            const n = inputs.years * 12;
            const reqMonthly = FV / (((Math.pow(1 + i, n) - 1) / i) * (1 + i));
            return { total: reqMonthly };
        }
    },
    fire: {
        title: "FIRE Engine (Independence Analytics)",
        description: "Compute the hyper-exact threshold to permanently transition out of mandatory labor.",
        category: "retirement",
        inputs: [
            { id: "expenses", label: "Annual Lifestyle Costs (₹)", type: "number", min: 50000, max: 20000000, value: 600000 },
            { id: "savings", label: "Current Total Retained Assets (₹)", type: "number", min: 0, max: 500000000, value: 2000000 }
        ],
        outputs: [
            { id: "invested", label: "Current Capital Base" },
            { id: "gain", label: "FIRE Capital Target (25X)" },
            { id: "total", label: "Deficit to Independence" }
        ],
        calculate: (inputs) => {
            const target = inputs.expenses * 25;
            const deficit = Math.max(0, target - inputs.savings);
            return { invested: inputs.savings, gain: target, total: deficit };
        }
    },
    savingsgrowth: {
        title: "Savings Cascade Simulator",
        description: "Model growth trajectories of stable cash accounts with minor regular infusions.",
        category: "investment",
        inputs: [
            { id: "initial", label: "Initial Cash (₹)", type: "number", min: 0, max: 10000000, value: 50000 },
            { id: "monthly", label: "Monthly Savings Flow (₹)", type: "number", min: 0, max: 500000, value: 5000 },
            { id: "rate", label: "Account Yield Interest (% p.a.)", type: "number", min: 1, max: 12, value: 4 },
            { id: "years", label: "Timeline Scope (Years)", type: "number", min: 1, max: 30, value: 5 }
        ],
        outputs: [
            { id: "invested", label: "Total Principal Pumped" },
            { id: "total", label: "Final Consolidated Balance" }
        ],
        calculate: (inputs) => {
            const P = inputs.initial;
            const M = inputs.monthly;
            const r = inputs.rate / 12 / 100;
            const n = inputs.years * 12;
            let total = P * Math.pow(1 + r, n);
            let principal = P + (M * n);
            for(let i = 1; i <= n; i++) {
                total += M * Math.pow(1 + r, n - i);
            }
            return { invested: principal, total };
        }
    },
    creditcard: {
        title: "Credit Card Debt Spiral Tool",
        description: "Analyze the long-term systemic damage of minimum-only credit card balance financing.",
        category: "loan",
        inputs: [
            { id: "balance", label: "Outstanding Credit Card Debt (₹)", type: "number", min: 5000, max: 2000000, value: 100000 },
            { id: "rate", label: "Card APR Interest Rate (% p.a.)", type: "number", min: 12, max: 48, value: 42 },
            { id: "pay", label: "Fixed Monthly Payment Applied (₹)", type: "number", min: 1000, max: 200000, value: 5000 }
        ],
        outputs: [
            { id: "total", label: "Months to Absolute Liquidation" }
        ],
        calculate: (inputs) => {
            let bal = inputs.balance;
            const r = inputs.rate / 12 / 100;
            const p = inputs.pay;
            let months = 0;
            if (p <= bal * r) return { total: 999 }; // Indefinite debt trap trigger escape metric
            while(bal > 0 && months < 360) {
                bal = (bal * (1 + r)) - p;
                months++;
            }
            return { total: months };
        }
    },
    affordability: {
        title: "Home Purchase Affordability Index",
        description: "Evaluate conservative purchase limits based on disposable tracking income.",
        category: "realestate",
        inputs: [
            { id: "income", label: "Net Monthly Take-Home (₹)", type: "number", min: 20000, max: 5000000, value: 150000 },
            { id: "emis", label: "Existing Non-Mortgage EMIs (₹)", type: "number", min: 0, max: 1000000, value: 15000 }
        ],
        outputs: [
            { id: "total", label: "Maximum Sustainable Monthly Mortgage EMI Allowable" }
        ],
        calculate: (inputs) => {
            const maxEMI = (inputs.income * 0.4) - inputs.emis;
            return { total: Math.max(0, maxEMI) };
        }
    },
    rentvsbuy: {
        title: "Mortgage Purchase vs Rental Optimizer",
        description: "Examine complex economic equations pitting rental strategies against property acquisition.",
        category: "realestate",
        inputs: [
            { id: "price", label: "Target Property Purchase Value (₹)", type: "number", min: 1000000, max: 100000000, value: 8000000 },
            { id: "rent", label: "Comparable Monthly Rental Alternative (₹)", type: "number", min: 5000, max: 500000, value: 25000 },
            { id: "growth", label: "Expected Property Capital Growth (% p.a.)", type: "number", min: 1, max: 15, value: 5 }
        ],
        outputs: [
            { id: "total", label: "Net Financial Acquisition Index Ratio" }
        ],
        calculate: (inputs) => {
            const ratio = (inputs.price / (inputs.rent * 12));
            return { total: ratio }; // Price-to-Rent indexing standards apply here
        }
    },
    sipvsfd: {
        title: "SIP vs Fixed Deposit Matrix",
        description: "Contrast premium volatile equities systematic frameworks with guaranteed debt yields.",
        category: "investment",
        inputs: [
            { id: "monthly", label: "Monthly Deployment Velocity (₹)", type: "number", min: 1000, max: 1000000, value: 20000 },
            { id: "years", label: "Term Framework (Years)", type: "number", min: 1, max: 25, value: 10 }
        ],
        outputs: [
            { id: "invested", label: "Equated Mutual Capital Pool" },
            { id: "gain", label: "SIP Projected Pool (12% Target)" },
            { id: "total", label: "FD Projected Pool (7% Target)" }
        ],
        calculate: (inputs) => {
            const P = inputs.monthly;
            const n = inputs.years * 12;
            const iSIP = 0.12 / 12;
            const iFD = 0.07 / 12;
            const sip = P * (((Math.pow(1 + iSIP, n) - 1) / iSIP) * (1 + iSIP));
            const fd = P * (((Math.pow(1 + iFD, n) - 1) / iFD) * (1 + iFD));
            return { invested: P * n, gain: sip, total: fd };
        }
    },
    mfreturns: {
        title: "Mutual Fund Absolute Analytics",
        description: "Project compounding fund gains using variable expense ratio metrics.",
        category: "investment",
        inputs: [
            { id: "amount", label: "Initial Allocation (₹)", type: "number", min: 5000, max: 20000000, value: 200000 },
            { id: "rate", label: "Gross Annual Asset Growth (% p.a.)", type: "number", min: 1, max: 35, value: 15 },
            { id: "ter", label: "Total Expense Ratio (TER % p.a.)", type: "number", min: 0.1, max: 3, value: 1.2 },
            { id: "years", label: "Holding Window (Years)", type: "number", min: 1, max: 30, value: 8 }
        ],
        outputs: [
            { id: "invested", label: "Invested Value" },
            { id: "total", label: "Net Asset Settlement Value" }
        ],
        calculate: (inputs) => {
            const P = inputs.amount;
            const netRate = (inputs.rate - inputs.ter) / 100;
            const total = P * Math.pow(1 + netRate, inputs.years);
            return { invested: P, total };
        }
    },
    stockaverage: {
        title: "Equity Cost Down Average Calculator",
        description: "Determine true mean cost basis when executing laddered purchases of specific stocks.",
        category: "investment",
        inputs: [
            { id: "p1", label: "Tranche 1 Share Cost Entry (₹)", type: "number", min: 1, max: 500000, value: 1500 },
            { id: "q1", label: "Tranche 1 Units Acquired", type: "number", min: 1, max: 100000, value: 100 },
            { id: "p2", label: "Tranche 2 Share Cost Entry (₹)", type: "number", min: 1, max: 500000, value: 1200 },
            { id: "q2", label: "Tranche 2 Units Acquired", type: "number", min: 1, max: 100000, value: 150 }
        ],
        outputs: [
            { id: "invested", label: "Total Capital Expended" },
            { id: "total", label: "Weighted Average Share Cost Base" }
        ],
        calculate: (inputs) => {
            const totalCost = (inputs.p1 * inputs.q1) + (inputs.p2 * inputs.q2);
            const totalQty = inputs.q1 + inputs.q2;
            return { invested: totalCost, total: totalCost / totalQty };
        }
    },
    cagr: {
        title: "CAGR - Compound Annual Growth Engine",
        description: "Evaluate smooth geometric annualized investment vector performance over time.",
        category: "investment",
        inputs: [
            { id: "initial", label: "Beginning Initial Valuation (₹)", type: "number", min: 100, max: 100000000, value: 100000 },
            { id: "final", label: "Terminal Final Liquidity Value (₹)", type: "number", min: 100, max: 500000000, value: 250000 },
            { id: "years", label: "Absolute Time Elapsed (Years)", type: "number", min: 0.1, max: 40, value: 5 }
        ],
        outputs: [
            { id: "total", label: "Computed CAGR Percentage Return" }
        ],
        calculate: (inputs) => {
            const cagr = (Math.pow((inputs.final / inputs.initial), (1 / inputs.years)) - 1) * 100;
            return { total: cagr };
        }
    },
    swp: {
        title: "SWP - Systematic Withdrawal Engine",
        description: "Model targeted periodic systemic retirement decumulation without crashing remaining assets.",
        category: "retirement",
        inputs: [
            { id: "corpus", label: "Consolidated Total Capital Base (₹)", type: "number", min: 100000, max: 500000000, value: 10000000 },
            { id: "withdraw", label: "Monthly Systemic Withdrawal (₹)", type: "number", min: 1000, max: 5000000, value: 50000 },
            { id: "rate", label: "Residual Portfolio Yield Growth (% p.a.)", type: "number", min: 1, max: 25, value: 8 },
            { id: "years", label: "Decumulation Term Target (Years)", type: "number", min: 1, max: 40, value: 15 }
        ],
        outputs: [
            { id: "invested", label: "Total Liquidity Swept Over Window" },
            { id: "total", label: "Residual Portfolio Asset Value Balance" }
        ],
        calculate: (inputs) => {
            let bal = inputs.corpus;
            const w = inputs.withdraw;
            const r = inputs.rate / 12 / 100;
            const months = inputs.years * 12;
            let totalWithdrawn = 0;
            for(let i = 0; i < months; i++) {
                bal = bal - w;
                totalWithdrawn += w;
                bal = bal * (1 + r);
                if(bal <= 0) { bal = 0; break; }
            }
            return { invested: totalWithdrawn, total: bal };
        }
    },
    stepupsip: {
        title: "Step-Up SIP Planner",
        description: "Incorporate organic progressive annual contribution raises to scale your savings matrix.",
        category: "investment",
        inputs: [
            { id: "initial", label: "Initial Base Monthly Contribution (₹)", type: "number", min: 1000, max: 1000000, value: 15000 },
            { id: "step", label: "Annual Step-Up Raise Increment (%)", type: "number", min: 1, max: 50, value: 10 },
            { id: "rate", label: "Expected Market Growth Return (% p.a.)", type: "number", min: 1, max: 30, value: 12 },
            { id: "years", label: "Accumulation Timeline Horizon (Years)", type: "number", min: 1, max: 35, value: 15 }
        ],
        outputs: [
            { id: "invested", label: "Total Consolidated Capital Invested" },
            { id: "total", label: "Terminal Compound Wealth Matrix Target" }
        ],
        calculate: (inputs) => {
            let total = 0;
            let invested = 0;
            let currentMonthly = inputs.initial;
            const stepFactor = 1 + (inputs.step / 100);
            const r = inputs.rate / 12 / 100;
            for(let yr = 1; yr <= inputs.years; yr++) {
                for(let m = 0; m < 12; m++) {
                    invested += currentMonthly;
                    total = (total + currentMonthly) * (1 + r);
                }
                currentMonthly *= stepFactor;
            }
            return { invested, total };
        }
    },
    taxsaving: {
        title: "Tax Optimization Arbitrage Tool",
        description: "Compute instant risk-free returns derived exclusively from smart regulatory deductions.",
        category: "investment",
        inputs: [
            { id: "deductions", label: "Eligible Optimization Deductions Utilized (₹)", type: "number", min: 0, max: 500000, value: 150000 },
            { id: "bracket", label: "Personal Marginal Income Tax Bracket (%)", type: "number", min: 5, max: 39, value: 30 }
        ],
        outputs: [
            { id: "total", label: "Instant Net Liquid Tax Shield Arbitrage Realized" }
        ],
        calculate: (inputs) => {
            return { total: inputs.deductions * (inputs.bracket / 100) };
        }
    }
};

/**
 * Wealth Principles & Rules Dataset
 */
const WEALTH_RULES_CONFIG = [
    { title: "The 50/30/20 Allocation Rule", desc: "Partition net income pools systematically into structured liquidity tracks.", example: "Income: ₹1,000,000 -> Needs: ₹500K, Wants: ₹300K, Savings/Investments: ₹200K allocation." },
    { title: "The Classical Rule of 72", desc: "Divide 72 by your real net interest rate metrics to estimate capital duplication timelines.", example: "At 12% p.a. market compounding return, your underlying wealth profile doubles every 6 years." },
    { title: "100 Minus Age Asset Architecture", desc: "Vary risk allocation vectors directly based on life expectancy models.", example: "Age 30: 70% high-alpha volatile equities exposure, 30% secured debt stabilization instruments." },
    { title: "The Safe 4% Capital Drawdown Rule", desc: "Draw down asset pools safely inside retirement windows without degrading core capital.", example: "Corpus: ₹40,000,000 -> Sustainable risk-insulated annual distribution boundary is ₹1.6M." }
];

/**
 * Framework Engine Core Orchestrator Instance
 */
class FinVantageEngine {
    constructor() {
        this.activeCalcKey = null;
        this.activeChartInstance = null;
        this.heroChartInstance = null;
        this.taxChartInstance = null;
        
        this.initDOMReferences();
        this.initEventPipelines();
        this.mountDynamicModules();
        this.renderHeroVisualization();
        this.executeTaxAnalysisSuite();
    }

    initDOMReferences() {
        this.themeToggle = document.getElementById("theme-toggle");
        this.searchField = document.getElementById("calc-search");
        this.categoryFilters = document.getElementById("category-filters");
        this.calcContainer = document.getElementById("calculators-container");
        this.rulesContainer = document.getElementById("rules-container");
        
        // Modal Interface Handles
        this.modal = document.getElementById("calculator-modal");
        this.modalTitle = document.getElementById("modal-title");
        this.modalInputs = document.getElementById("modal-inputs-form");
        this.modalOutputs = document.getElementById("modal-outputs-display");
        this.closeModalBtn = document.getElementById("close-modal");
        this.overlay = document.querySelector(".modal-overlay");
        this.pdfExportBtn = document.getElementById("btn-export-pdf");
    }

    initEventPipelines() {
        // Theme Lifecycle Hook
        this.themeToggle.addEventListener("click", () => this.toggleThemeContext());
        
        // Dynamic Filter Framework
        this.searchField.addEventListener("input", () => this.filterCalculatorsGrid());
        this.categoryFilters.addEventListener("click", (e) => this.handleCategoryFiltering(e));
        
        // Modal Lifecycle Management
        this.closeModalBtn.addEventListener("click", () => this.deactivateModal());
        this.overlay.addEventListener("click", () => this.deactivateModal());
        this.pdfExportBtn.addEventListener("click", () => this.executeClientPDFGeneration());

        // Indian Tax Analytics Engine Hooks
        const taxInputs = ["tax-gross-salary", "tax-hra", "tax-80c", "tax-80d", "tax-home-loan"];
        taxInputs.forEach(id => {
            document.getElementById(id).addEventListener("input", () => this.executeTaxAnalysisSuite());
        });

        // FAQ Interactive Handlers
        document.querySelectorAll(".faq-trigger").forEach(btn => {
            btn.addEventListener("click", (e) => {
                const content = e.currentTarget.nextElementSibling;
                content.style.maxHeight = content.style.maxHeight ? null : `${content.scrollHeight}px`;
            });
        });
    }

    toggleThemeContext() {
        const currentTheme = document.documentElement.getAttribute("data-theme");
        const nextTheme = currentTheme === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", nextTheme);
        showToast(`Switched interface metrics to ${nextTheme} lighting matrix.`);
        this.refreshAllActiveCharts();
    }

    mountDynamicModules() {
        // Clear containers safely
        this.calcContainer.innerHTML = "";
        
        // Render operational calculator nodes
        Object.entries(CALCULATORS_CONFIG).forEach(([key, cfg]) => {
            const node = document.createElement("div");
            node.className = "glass-card calc-card";
            node.setAttribute("data-key", key);
            node.setAttribute("data-category", cfg.category);
            node.innerHTML = `
                <div class="calc-card-meta">
                    <h3>${cfg.title}</h3>
                    <p>${cfg.description}</p>
                </div>
                <div class="calc-card-footer">
                    <span class="calc-category-badge">${cfg.category}</span>
                    <svg class="action-arrow" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"></path></svg>
                </div>
            `;
            node.addEventListener("click", () => this.activateModalWorkspace(key));
            this.calcContainer.appendChild(node);
        });

        // Inject wealth optimization rule components
        this.rulesContainer.innerHTML = "";
        WEALTH_RULES_CONFIG.forEach(rule => {
            const node = document.createElement("div");
            node.className = "glass-card rule-card";
            node.innerHTML = `
                <h3>${rule.title}</h3>
                <p>${rule.desc}</p>
                <div class="rule-example-box">
                    <strong>Deployment Standard:</strong> ${rule.example}
                </div>
            `;
            this.rulesContainer.appendChild(node);
        });
    }

    filterCalculatorsGrid() {
        const query = this.searchField.value.toLowerCase();
        const activeTag = this.categoryFilters.querySelector(".filter-tag.active").getAttribute("data-category");
        
        document.querySelectorAll(".calc-card").forEach(card => {
            const key = card.getAttribute("data-key");
            const cat = card.getAttribute("data-category");
            const data = CALCULATORS_CONFIG[key];
            const matchesQuery = data.title.toLowerCase().includes(query) || data.description.toLowerCase().includes(query);
            const matchesCat = activeTag === "all" || cat === activeTag;

            if(matchesQuery && matchesCat) {
                card.style.display = "flex";
            } else {
                card.style.display = "none";
            }
        });
    }

    handleCategoryFiltering(e) {
        if(!e.target.classList.contains("filter-tag")) return;
        this.categoryFilters.querySelectorAll(".filter-tag").forEach(t => t.classList.remove("active"));
        e.target.classList.add("active");
        this.filterCalculatorsGrid();
    }

    activateModalWorkspace(key) {
        this.activeCalcKey = key;
        const cfg = CALCULATORS_CONFIG[key];
        this.modalTitle.innerText = cfg.title;
        
        // Assemble UI inputs
        this.modalInputs.innerHTML = "";
        cfg.inputs.forEach(input => {
            const wrap = document.createElement("div");
            wrap.className = "input-group";
            wrap.innerHTML = `<label for="mod-in-${input.id}">${input.label}</label>`;
            
            if(input.type === "select") {
                const sel = document.createElement("select");
                sel.id = `mod-in-${input.id}`;
                input.options.forEach(opt => {
                    sel.innerHTML += `<option value="${opt.val}">${opt.label}</option>`;
                });
                sel.value = input.value;
                wrap.appendChild(sel);
            } else {
                const inp = document.createElement("input");
                inp.type = input.type;
                inp.id = `mod-in-${input.id}`;
                inp.value = input.value;
                wrap.appendChild(inp);
            }
            this.modalInputs.appendChild(wrap);
        });

        // Add contextual dynamic reactive execution layers to inputs
        cfg.inputs.forEach(input => {
            document.getElementById(`mod-in-${input.id}`).addEventListener("input", () => this.evaluateActiveWorkspaceCalculations());
        });

        this.evaluateActiveWorkspaceCalculations();
        this.modal.classList.add("active");
    }

    deactivateModal() {
        this.modal.classList.remove("active");
        this.activeCalcKey = null;
    }

    evaluateActiveWorkspaceCalculations() {
        if(!this.activeCalcKey) return;
        const cfg = CALCULATORS_CONFIG[this.activeCalcKey];
        const inputVals = {};
        
        cfg.inputs.forEach(input => {
            const element = document.getElementById(`mod-in-${input.id}`);
            inputVals[input.id] = parseFloat(element.value) || 0;
        });

        const outputs = cfg.calculate(inputVals);
        
        // Clear and draw outputs
        this.modalOutputs.innerHTML = "";
        Object.entries(outputs).forEach(([outKey, val]) => {
            const meta = cfg.outputs.find(o => o.id === outKey) || { label: outKey };
            const node = document.createElement("div");
            node.className = "output-metric-card";
            
            // Contextual output formatting formatting rules (Currency vs indices vs timelines)
            let formattedVal = formatCurrencyINR(val);
            if(outKey === "total" && this.activeCalcKey === "creditcard") formattedVal = `${Math.round(val)} Months`;
            if(outKey === "total" && this.activeCalcKey === "cagr") formattedVal = `${val.toFixed(2)}%`;
            if(outKey === "total" && this.activeCalcKey === "rentvsbuy") formattedVal = `${val.toFixed(1)}x Index`;

            node.innerHTML = `
                <p>${meta.label}</p>
                <h5>${formattedVal}</h5>
            `;
            this.modalOutputs.appendChild(node);
        });

        this.renderWorkspaceVisualizations(outputs);
    }

    renderWorkspaceVisualizations(outputs) {
        const ctx = document.getElementById("modalWorkspaceChart").getContext("2d");
        if(this.activeChartInstance) this.activeChartInstance.destroy();

        const isDark = document.documentElement.getAttribute("data-theme") === "dark";
        const textColor = isDark ? "#9CA3AF" : "#64748B";

        // Build data packets based on metrics returned
        let labels = Object.keys(outputs).map(k => k.toUpperCase());
        let data = Object.values(outputs);

        if(outputs.invested && outputs.gain) {
            labels = ["Principal Core", "Compounded Yield Value"];
            data = [outputs.invested, outputs.gain];
        }

        this.activeChartInstance = new Chart(ctx, {
            type: outputs.invested && outputs.gain ? 'pie' : 'bar',
            data: {
                labels: labels,
                datasets: [{
                    data: data,
                    backgroundColor: ['#3B82F6', '#8B5CF6', '#EC4899'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: { labels: { color: textColor, font: { family: 'Plus Jakarta Sans' } } }
                }
            }
        });
    }

    executeTaxAnalysisSuite() {
        const salary = parseFloat(document.getElementById("tax-gross-salary").value) || 0;
        const hra = parseFloat(document.getElementById("tax-hra").value) || 0;
        const sec80C = Math.min(150000, parseFloat(document.getElementById("tax-80c").value) || 0);
        const sec80D = parseFloat(document.getElementById("tax-80d").value) || 0;
        const homeLoan = parseFloat(document.getElementById("tax-home-loan").value) || 0;

        // Old Regime Framework Calculations
        const oldStandardDeduction = 50000;
        const totalOldDeductions = oldStandardDeduction + hra + sec80C + sec80D + homeLoan;
        const taxableOldIncome = Math.max(0, salary - totalOldDeductions);
        let oldTax = this.computeOldRegimeTaxComponents(taxableOldIncome);

        // New Regime Framework Calculations (FY 2026-27 update patterns)
        const newStandardDeduction = 75000;
        const taxableNewIncome = Math.max(0, salary - newStandardDeduction);
        let newTax = this.computeNewRegimeTaxComponents(taxableNewIncome);

        // Update indicators elements
        document.getElementById("tax-old-value").innerText = formatCurrencyINR(oldTax);
        document.getElementById("tax-old-eff").innerText = `Effective Rate: ${((oldTax/salary)*100 || 0).toFixed(1)}%`;

        document.getElementById("tax-new-value").innerText = formatCurrencyINR(newTax);
        document.getElementById("tax-new-eff").innerText = `Effective Rate: ${((newTax/salary)*100 || 0).toFixed(1)}%`;

        const verdict = document.getElementById("tax-verdict");
        if(newTax < oldTax) {
            verdict.className = "optimization-verdict text-emerald";
            verdict.style.borderLeftColor = "#10B981";
            verdict.innerText = `Optimization Recommendation: Transition to the New Regime to realize net savings of ${formatCurrencyINR(oldTax - newTax)}.`;
        } else if (oldTax < newTax) {
            verdict.className = "optimization-verdict text-blue";
            verdict.style.borderLeftColor = "#3B82F6";
            verdict.innerText = `Optimization Recommendation: Maintain Old Regime configurations to optimize deductions and save ${formatCurrencyINR(newTax - oldTax)}.`;
        } else {
            verdict.innerText = "Tax liability models equate symmetrically across both pathways.";
        }

        this.renderTaxComparisonCharts(oldTax, newTax);
    }

    computeOldRegimeTaxComponents(income) {
        if(income <= 500000) return 0; // Tax rebate allocation via section 87A
        let tax = 0;
        if(income > 1000000) { tax += (income - 1000000) * 0.30; income = 1000000; }
        if(income > 500000) { tax += (income - 500000) * 0.20; income = 500000; }
        if(income > 250000) { tax += (income - 250000) * 0.05; }
        return tax * 1.04; // Surcharge & Cess components
    }

    computeNewRegimeTaxComponents(income) {
        // Formulated for progressive adjustments inside FY 2026-27 parameters
        if(income <= 700000) return 0; 
        let tax = 0;
        if(income > 1500000) { tax += (income - 1500000) * 0.30; income = 1500000; }
        if(income > 1200000) { tax += (income - 1200000) * 0.20; income = 1200000; }
        if(income > 900000) { tax += (income - 900000) * 0.15; income = 900000; }
        if(income > 600000) { tax += (income - 600000) * 0.10; income = 600000; }
        if(income > 300000) { tax += (income - 300000) * 0.05; }
        return tax * 1.04;
    }

    renderTaxComparisonCharts(oldTax, newTax) {
        const ctx = document.getElementById("taxComparisonChart").getContext("2d");
        if(this.taxChartInstance) this.taxChartInstance.destroy();

        const isDark = document.documentElement.getAttribute("data-theme") === "dark";

        this.taxChartInstance = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Old Regime Liabilities', 'New Regime Outlays'],
                datasets: [{
                    label: 'Net Owed Tax Vector',
                    data: [oldTax, newTax],
                    backgroundColor: ['rgba(239, 68, 68, 0.85)', 'rgba(16, 185, 129, 0.85)'],
                    borderRadius: 8
                }]
            },
            options: {
                responsive: true,
                scales: {
                    y: { grid: { color: isDark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.05)" } }
                }
            }
        });
    }

    renderHeroVisualization() {
        const ctx = document.getElementById("heroPreviewChart").getContext("2d");
        this.heroChartInstance = new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['2026', '2028', '2030', '2032', '2034', '2036'],
                datasets: [{
                    label: 'Alpha Wealth Vector Scenario',
                    data: [1000000, 2400000, 5600000, 11000000, 23000000, 48000000],
                    borderColor: '#3B82F6',
                    backgroundColor: 'rgba(59, 130, 246, 0.1)',
                    fill: true,
                    tension: 0.4
                }]
            },
            options: { responsive: true, plugins: { legend: { display: false } } }
        });
    }

    executeClientPDFGeneration() {
        const target = document.getElementById("pdf-export-target");
        const options = {
            margin: 1,
            filename: `FinVantage_Pro_Model_Report.pdf`,
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2, useCORS: true },
            jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
        };
        html2pdf().from(target).set(options).save().then(() => {
            showToast("Report exported successfully to localized PDF container.");
        });
    }

    refreshAllActiveCharts() {
        this.executeTaxAnalysisSuite();
        if(this.activeCalcKey) this.evaluateActiveWorkspaceCalculations();
    }
}

/**
 * Global Utility Primitives
 */
function formatCurrencyINR(number) {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0
    }).format(number);
}

function showToast(message) {
    const container = document.getElementById("toast-container");
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerText = message;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 4000);
}

// Instantiate UI Ecosystem on DOM Content Loaded
document.addEventListener("DOMContentLoaded", () => {
    window.FinVantageWorkspace = new NavigationalMatrixHub();
    window.FinCoreEngineInstance = new FinVantageEngine();
});

class NavigationalMatrixHub {
    constructor() {
        this.interceptInternalAnchorNavigations();
    }
    interceptInternalAnchorNavigations() {
        document.querySelectorAll('.nav-link').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
                this.classList.add('active');
            });
        });
    }
}