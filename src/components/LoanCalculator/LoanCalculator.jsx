import "./LoanCalculator.css";
import { formatInr } from "../../currency";

export default function LoanCalculator({
  amount,
  rate,
  months,
  onAmountChange,
  onRateChange,
  onMonthsChange,
  result,
}) {
  return (
    <section className="loan-calculator">
      <header>
        <h1>Loan EMI calculator</h1>
        <p>Enter the loan details to see the monthly installment.</p>
      </header>

      <label>
        Loan amount (₹)
        <input
          type="number"
          min="1"
          step="1"
          value={amount}
          onChange={(event) => onAmountChange(event.target.value)}
        />
      </label>

      <label>
        Annual interest rate (%)
        <input
          type="number"
          min="0"
          max="100"
          step="0.01"
          value={rate}
          onChange={(event) => onRateChange(event.target.value)}
        />
      </label>

      <label>
        Tenure (months)
        <input
          type="number"
          min="1"
          max="600"
          step="1"
          value={months}
          onChange={(event) => onMonthsChange(event.target.value)}
        />
      </label>

      {result.error ? (
        <p className="error" role="alert">
          {result.error}
        </p>
      ) : (
        <dl className="results">
          <div className="emi">
            <dt>Monthly EMI</dt>
            <dd>{formatInr(result.emi)}</dd>
          </div>
          <div>
            <dt>Total interest</dt>
            <dd>{formatInr(result.totalInterest)}</dd>
          </div>
          <div>
            <dt>Total payment</dt>
            <dd>{formatInr(result.totalPayment)}</dd>
          </div>
        </dl>
      )}
    </section>
  );
}
