export interface SimpleInterestInput {
  principal: number;
  rateTier: string;
  years: number;
}

export interface SimpleInterestResult {
  interestLow: number;
  interestHigh: number;
  totalValueLow: number;
  totalValueHigh: number;
  yearlyBreakdown: { year: number; interestLow: number; interestHigh: number; balanceLow: number; balanceHigh: number }[];
}

const RATE_TIERS: Record<string, [number, number]> = {
  'high-yield-savings': [0.035, 0.05],
  'cd-short': [0.04, 0.055],
  'cd-long': [0.045, 0.06],
  'treasury-bill': [0.04, 0.055],
  'corporate-bond': [0.05, 0.07],
  'personal-loan': [0.08, 0.14],
  'auto-loan': [0.05, 0.09],
  'custom-low': [0.02, 0.04],
  'custom-moderate': [0.05, 0.08],
  'custom-high': [0.10, 0.18],
};

export function calculateSimpleInterest(input: SimpleInterestInput): SimpleInterestResult {
  const tier = RATE_TIERS[input.rateTier];
  const rateLow = tier ? tier[0] : 0.03;
  const rateHigh = tier ? tier[1] : 0.05;

  const interestLow = input.principal * rateLow * input.years;
  const interestHigh = input.principal * rateHigh * input.years;

  const totalValueLow = input.principal + interestLow;
  const totalValueHigh = input.principal + interestHigh;

  const yearlyBreakdown: SimpleInterestResult['yearlyBreakdown'] = [];
  for (let y = 1; y <= input.years; y++) {
    yearlyBreakdown.push({
      year: y,
      interestLow: input.principal * rateLow * y,
      interestHigh: input.principal * rateHigh * y,
      balanceLow: input.principal + input.principal * rateLow * y,
      balanceHigh: input.principal + input.principal * rateHigh * y,
    });
  }

  return { interestLow, interestHigh, totalValueLow, totalValueHigh, yearlyBreakdown };
}
