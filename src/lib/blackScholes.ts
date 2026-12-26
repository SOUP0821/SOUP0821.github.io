// Analytical Black-Scholes-Merton European option pricer + Greeks
// Mirrors the formulas verified in github.com/SOUP0821/options-desk

export interface BsmInput {
  spot: number;
  strike: number;
  rate: number;      // continuous risk-free rate (decimal, e.g. 0.0411)
  divYield: number;  // continuous dividend yield (decimal, e.g. 0.005)
  vol: number;       // annualized volatility (decimal, e.g. 0.1505)
  years: number;     // time to expiry in years (e.g. 31 / 365)
}

export interface BsmResult {
  callPrice: number;
  putPrice: number;
  callDelta: number;
  putDelta: number;
  gamma: number;
  vegaPerPoint: number;
  callThetaPerDay: number;
  putThetaPerDay: number;
  callRhoPerPoint: number;
  putRhoPerPoint: number;
}

function erf(x: number): number {
  const sign = x < 0 ? -1 : 1;
  const ax = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * ax);
  const y =
    1 -
    (((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) *
      t) *
      Math.exp(-ax * ax);
  return sign * y;
}

function normCdf(x: number): number {
  return 0.5 * (1 + erf(x / Math.SQRT2));
}

function normPdf(x: number): number {
  return Math.exp(-0.5 * x * x) / Math.sqrt(2 * Math.PI);
}

export function priceBsm(input: BsmInput): BsmResult {
  const S = Math.max(0.01, input.spot);
  const K = Math.max(0.01, input.strike);
  const r = input.rate;
  const q = input.divYield;
  const sigma = Math.max(0.001, input.vol);
  const T = Math.max(1 / 3650, input.years);

  const sqrtT = Math.sqrt(T);
  const d1 = (Math.log(S / K) + (r - q + 0.5 * sigma * sigma) * T) / (sigma * sqrtT);
  const d2 = d1 - sigma * sqrtT;

  const discR = Math.exp(-r * T);
  const discQ = Math.exp(-q * T);

  const nd1 = normCdf(d1);
  const nd2 = normCdf(d2);
  const nmd1 = normCdf(-d1);
  const nmd2 = normCdf(-d2);
  const pdfD1 = normPdf(d1);

  const callPrice = S * discQ * nd1 - K * discR * nd2;
  const putPrice = K * discR * nmd2 - S * discQ * nmd1;

  const callDelta = discQ * nd1;
  const putDelta = discQ * (nd1 - 1);
  const gamma = (discQ * pdfD1) / (S * sigma * sqrtT);
  const vega = S * discQ * pdfD1 * sqrtT;

  const term1 = -(S * discQ * pdfD1 * sigma) / (2 * sqrtT);
  const callThetaYear = term1 - r * K * discR * nd2 + q * S * discQ * nd1;
  const putThetaYear = term1 + r * K * discR * nmd2 - q * S * discQ * nmd1;

  const callRho = K * T * discR * nd2;
  const putRho = -K * T * discR * nmd2;

  return {
    callPrice,
    putPrice,
    callDelta,
    putDelta,
    gamma,
    vegaPerPoint: vega / 100,
    callThetaPerDay: callThetaYear / 365,
    putThetaPerDay: putThetaYear / 365,
    callRhoPerPoint: callRho / 100,
    putRhoPerPoint: putRho / 100,
  };
}
