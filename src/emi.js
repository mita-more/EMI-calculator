export function calculateEmi(principal, annualRatePercent, months) {
    const P = Number(principal);
    const annual = Number(annualRatePercent);
    const n = Number(months);
  
    if (!Number.isFinite(P) || P <= 0) {
      return { error: "Enter a loan amount greater than 0." };
    }
    if (!Number.isFinite(annual) || annual < 0 || annual > 100) {
      return { error: "Enter an interest rate between 0 and 100." };
    }
    if (!Number.isInteger(n) || n < 1 || n > 600) {
      return { error: "Enter tenure as whole months, from 1 to 600." };
    }
  
    if (annual === 0) {
      const emi = P / n;
      return { emi, totalInterest: 0, totalPayment: P };
    }
  
    const r = annual / 12 / 100;
    const growth = Math.pow(1 + r, n);
    const emi = (P * r * growth) / (growth - 1);
    const totalPayment = emi * n;
    const totalInterest = totalPayment - P;
  
    return { emi, totalInterest, totalPayment };
  }