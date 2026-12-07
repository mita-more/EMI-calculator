import { useMemo, useState } from "react";
import { calculateEmi } from "./emi";
import LoanCalculator from "./components/LoanCalculator/LoanCalculator.jsx";
import CircleChart from "./components/CircleChart/CircleChart.jsx";
import "./App.css";

export default function App() {
  const [amount, setAmount] = useState("500000");
  const [rate, setRate] = useState("8.5");
  const [months, setMonths] = useState("240");

  const result = useMemo(
    () => calculateEmi(amount, rate, months),
    [amount, rate, months]
  );

  return (
    <main className="app">
      <LoanCalculator
        amount={amount}
        rate={rate}
        months={months}
        onAmountChange={setAmount}
        onRateChange={setRate}
        onMonthsChange={setMonths}
        result={result}
      />
      <CircleChart
        principal={Number(amount) || 0}
        interest={result.totalInterest ?? 0}
        ready={!result.error}
      />
    </main>
  );
}
